// 优化 Lanyard 的 card.glb：把内嵌的 2.29MB PNG 贴图重编码为 WebP（three.js 支持 EXT_texture_webp）。
// 用法：node scripts/optimize-card-glb.mjs
// 原始 GLB 可从 git 历史取回（本脚本就地覆盖 src/assets/lanyard/card.glb）。
import { createCanvas, loadImage } from "@napi-rs/canvas";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DIR = join(import.meta.dirname, "..", "src", "assets", "lanyard");
const GLB = join(DIR, "card.glb");

const QUALITY = 85;
const MAX_EDGE = 1678; // 保持原始分辨率

const buf = readFileSync(GLB);
const jsonLen = buf.readUInt32LE(12);
const json = JSON.parse(buf.slice(20, 20 + jsonLen).toString("utf8"));
const binStart = 20 + jsonLen + 8;
const binLen = buf.readUInt32LE(20 + jsonLen);

// --- 1. 取出内嵌贴图并编码为 WebP ---
const imgIndex = json.images.findIndex((im) => im.mimeType === "image/png");
if (imgIndex < 0) {
  console.log("贴图已是 WebP（或非 PNG），无需优化，跳过。");
  process.exit(0);
}
const bv = json.bufferViews[json.images[imgIndex].bufferView];
const pngOff = binStart + (bv.byteOffset || 0);
const png = buf.slice(pngOff, pngOff + bv.byteLength);
const srcImg = await loadImage(png);

const scale = Math.min(1, MAX_EDGE / Math.max(srcImg.width, srcImg.height));
const w = Math.round(srcImg.width * scale);
const h = Math.round(srcImg.height * scale);
const canvas = createCanvas(w, h);
const ctx = canvas.getContext("2d");
ctx.imageSmoothingEnabled = true;
ctx.imageSmoothingQuality = "high";
ctx.drawImage(srcImg, 0, 0, w, h);
const webp = canvas.toBuffer("image/webp", QUALITY);
console.log(`贴图：${srcImg.width}x${srcImg.height} PNG ${(png.length / 1024 / 1024).toFixed(2)}MB → ${w}x${h} WebP ${(webp.length / 1024).toFixed(0)}KB`);

// --- 2. 重建 BIN：按 bufferViews 顺序重新拼接（4 字节对齐）---
// 注意：必须保留 bufferView 的其它字段（byteStride / target / buffer），
// 否则交错顶点数据会被解析错乱，导致模型不渲染。
const views = json.bufferViews.map((v) => {
  const start = binStart + (v.byteOffset || 0);
  return { ...v, bytes: buf.slice(start, start + v.byteLength) };
});
views[json.images[imgIndex].bufferView] = {
  ...views[json.images[imgIndex].bufferView],
  bytes: webp,
};

const chunks = [];
let offset = 0;
views.forEach((v) => {
  const pad = (4 - (offset % 4)) % 4;
  if (pad) {
    chunks.push(Buffer.alloc(pad));
    offset += pad;
  }
  v.byteOffset = offset;
  v.byteLength = v.bytes.length;
  chunks.push(v.bytes);
  offset += v.bytes.length;
});
const newBin = Buffer.concat(chunks);

// --- 3. 更新 JSON（bufferViews 仅改偏移与长度，其余字段原样保留）---
json.bufferViews = views.map(({ bytes, ...rest }) => {
  void bytes;
  return rest;
});
json.buffers[0].byteLength = newBin.length;
json.images[imgIndex].mimeType = "image/webp";
json.extensionsUsed = [...new Set([...(json.extensionsUsed || []), "EXT_texture_webp"])];
json.textures = json.textures.map((t) => ({
  ...t,
  extensions: { ...(t.extensions || {}), EXT_texture_webp: { source: imgIndex } },
}));
// 核心 source 删除（仅通过扩展提供）
json.textures.forEach((t) => delete t.source);

const jsonStr = JSON.stringify(json);
const jsonPad = (4 - (Buffer.byteLength(jsonStr) % 4)) % 4;
const jsonChunk = Buffer.from(jsonStr + " ".repeat(jsonPad));

const header = Buffer.alloc(12);
header.write("glTF", 0);
header.writeUInt32LE(2, 4);
header.writeUInt32LE(12 + 8 + jsonChunk.length + 8 + newBin.length, 8);

const jsonHeader = Buffer.alloc(8);
jsonHeader.writeUInt32LE(jsonChunk.length, 0);
jsonHeader.write("JSON", 4);

const binHeader = Buffer.alloc(8);
binHeader.writeUInt32LE(newBin.length, 0);
binHeader.write("BIN\0", 4);

const outBuf = Buffer.concat([header, jsonHeader, jsonChunk, binHeader, newBin]);

writeFileSync(GLB, outBuf);
console.log(`GLB：${(buf.length / 1024 / 1024).toFixed(2)}MB → ${(outBuf.length / 1024 / 1024).toFixed(2)}MB`);
