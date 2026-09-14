// 生成 Lanyard 吊牌正/背面卡面 PNG（src/assets/lanyard/card-front.png / card-back.png）
// 设计：大会通行证风。正面 = 系列名 + 撕裂线 + 全程通行证 + 条形码；
//       背面 = 持卡人 + QR（直达 /docs）+ 「永久免费」圆章。
// 改动后重跑：node scripts/gen-card-faces.mjs
import { createCanvas } from "@napi-rs/canvas";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import QRCode from "qrcode";

const OUT = join(import.meta.dirname, "..", "src", "assets", "lanyard");
mkdirSync(OUT, { recursive: true });

const FONT = `"Microsoft YaHei","Noto Sans SC",sans-serif`;
const MONO = `"Consolas","Courier New",monospace`;
const INK = "#1c1c1c";
const PAPER = "#fcfbf8";

// 装饰条形码：确定性伪随机宽度的竖条（非真实编码，纯物件感）
function drawBarcode(x, cx, cy, w, h) {
  let seed = 42;
  const rand = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };
  x.save();
  x.fillStyle = INK;
  let px = cx - w / 2;
  while (px < cx + w / 2 - 2) {
    const bw = rand() < 0.3 ? 4 : rand() < 0.6 ? 2.5 : 1.5;
    x.fillRect(px, cy - h / 2, bw, h);
    px += bw + (rand() < 0.4 ? 3 : 2);
  }
  x.restore();
}

// 撕裂线：虚线 + 两端半圆冲孔（票据齿孔感）
function drawPerforation(x, y, left, right) {
  x.save();
  x.strokeStyle = "rgba(28,28,28,0.45)";
  x.lineWidth = 1.5;
  x.setLineDash([7, 6]);
  x.beginPath();
  x.moveTo(left, y);
  x.lineTo(right, y);
  x.stroke();
  x.setLineDash([]);
  // 冲孔：用纸色圆盖住边框
  x.fillStyle = PAPER;
  x.beginPath();
  x.arc(left, y, 14, 0, Math.PI * 2);
  x.arc(right, y, 14, 0, Math.PI * 2);
  x.fill();
  x.strokeStyle = "rgba(28,28,28,0.5)";
  x.lineWidth = 1;
  x.beginPath();
  x.arc(left, y, 14, 0, Math.PI * 2);
  x.stroke();
  x.beginPath();
  x.arc(right, y, 14, 0, Math.PI * 2);
  x.stroke();
  x.restore();
}

// 圆形印章（微旋转、双圈、中间文字）
function drawStamp(x, cx, cy, r, line1, line2) {
  x.save();
  x.translate(cx, cy);
  x.rotate((-11 * Math.PI) / 180);
  x.strokeStyle = "rgba(28,28,28,0.62)";
  x.lineWidth = 3;
  x.beginPath();
  x.arc(0, 0, r, 0, Math.PI * 2);
  x.stroke();
  x.lineWidth = 1.2;
  x.beginPath();
  x.arc(0, 0, r - 8, 0, Math.PI * 2);
  x.stroke();
  x.fillStyle = "rgba(28,28,28,0.68)";
  x.textAlign = "center";
  x.font = `600 ${Math.round(r * 0.42)}px ${FONT}`;
  x.fillText(line1, 0, -4);
  x.font = `${Math.round(r * 0.2)}px ${MONO}`;
  x.fillText(line2, 0, Math.round(r * 0.34));
  x.restore();
}

function drawQR(x, text, cx, cy, sizePx) {
  const qr = QRCode.create(text, { errorCorrectionLevel: "M" });
  const n = qr.modules.size;
  const quiet = 2; // 静区（模块数）
  const cell = sizePx / (n + quiet * 2);
  const ox = cx - sizePx / 2 - quiet * cell;
  const oy = cy - sizePx / 2 - quiet * cell;
  x.fillStyle = INK;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (qr.modules.data[r * n + c]) {
        x.fillRect(ox + (c + quiet) * cell, oy + (r + quiet) * cell, cell + 0.5, cell + 0.5);
      }
    }
  }
}

function draw(side) {
  const c = createCanvas(660, 1000);
  const x = c.getContext("2d");

  x.fillStyle = PAPER;
  x.fillRect(0, 0, 660, 1000);
  x.strokeStyle = "rgba(28,28,28,0.8)";
  x.lineWidth = 2;
  x.strokeRect(26, 26, 608, 948);
  x.strokeStyle = "rgba(28,28,28,0.28)";
  x.lineWidth = 1;
  x.strokeRect(40, 40, 580, 920);

  if (side === "front") {
    // 顶部：品牌 + 编号
    x.fillStyle = "rgba(28,28,28,0.55)";
    x.font = `20px ${FONT}`;
    x.textAlign = "left";
    x.fillText("K N O W A I · 出品", 72, 106);
    x.textAlign = "right";
    x.font = `20px ${MONO}`;
    x.fillText("No. 2026-001", 588, 106);

    // 标题
    x.fillStyle = INK;
    x.textAlign = "left";
    x.font = `600 78px ${FONT}`;
    x.fillText("AI Agent", 68, 248);
    x.fillText("构建指南", 68, 346);

    // 撕裂线
    drawPerforation(x, 430, 26, 634);

    // 票根区：通行证
    x.fillStyle = "rgba(28,28,28,0.55)";
    x.font = `22px ${FONT}`;
    x.textAlign = "center";
    x.fillText("此 卡 即 通 行 证", 330, 500);
    x.fillStyle = INK;
    x.font = `600 64px ${FONT}`;
    x.fillText("全程通行", 330, 578);
    x.fillStyle = "rgba(28,28,28,0.6)";
    x.font = `26px ${MONO}`;
    x.fillText("A L L   A C C E S S", 330, 628);

    // 条形码 + 说明
    drawBarcode(x, 330, 770, 470, 84);
    x.fillStyle = "rgba(28,28,28,0.5)";
    x.font = `19px ${FONT}`;
    x.fillText("36 篇 · 11 部分 · 免费阅读", 330, 896);

    x.textAlign = "right";
    x.fillStyle = "rgba(28,28,28,0.45)";
    x.font = `18px ${MONO}`;
    x.fillText("KNOWAI.SITE", 588, 946);
  } else {
    // 背面：持卡人
    x.fillStyle = "rgba(28,28,28,0.55)";
    x.font = `22px ${FONT}`;
    x.textAlign = "left";
    x.fillText("持 卡 人", 72, 128);
    x.fillStyle = INK;
    x.font = `600 62px ${FONT}`;
    x.fillText("每一位读者", 68, 212);
    x.fillStyle = "rgba(28,28,28,0.35)";
    x.fillRect(72, 258, 96, 2);

    // QR：直达全部篇目
    drawQR(x, "https://knowai.site/docs", 330, 470, 300);
    x.textAlign = "center";
    x.fillStyle = "rgba(28,28,28,0.6)";
    x.font = `24px ${FONT}`;
    x.fillText("扫码进入 · 全部 36 篇", 330, 690);

    // 印章：永久免费
    drawStamp(x, 486, 806, 92, "永久免费", "FREE · FOREVER");

    // 落款
    x.textAlign = "center";
    x.fillStyle = "rgba(28,28,28,0.45)";
    x.font = `19px ${MONO}`;
    x.fillText("K N O W A I . S I T E", 330, 936);
  }

  const png = c.toBuffer("image/png");
  const file = join(OUT, `card-${side}.png`);
  writeFileSync(file, png);
  console.log(`✓ ${file} (${(png.length / 1024).toFixed(1)} KB)`);
}

draw("front");
draw("back");
