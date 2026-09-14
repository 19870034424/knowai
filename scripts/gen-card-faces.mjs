// 生成 Lanyard 吊牌正/背面卡面 PNG（src/assets/lanyard/card-front.png / card-back.png）
// 黑卡设计：正面 = KnowAI 寄语卡（引句 + 全程通行证 + 永久免费章）；背面 = 36 站路线速览。
// 改动后重跑：node scripts/gen-card-faces.mjs
import { createCanvas } from "@napi-rs/canvas";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT = join(import.meta.dirname, "..", "src", "assets", "lanyard");
mkdirSync(OUT, { recursive: true });

const FONT = `"Microsoft YaHei","Noto Sans SC",sans-serif`;
const MONO = `"Consolas","Courier New",monospace`;

// 黑卡配色：炭黑底 + 奶油字
const C = {
  bg: "#1c1c1c",
  text: "#f7f4ed",
  sub: "rgba(247,244,237,0.62)",
  faint: "rgba(247,244,237,0.42)",
  frame1: "rgba(247,244,237,0.85)",
  frame2: "rgba(247,244,237,0.3)",
  rule: "rgba(247,244,237,0.35)",
  quoteMark: "rgba(247,244,237,0.16)",
  stamp: "rgba(247,244,237,0.68)",
  stampRing: "rgba(247,244,237,0.62)",
};

// 圆形印章（微旋转、双圈、中间文字）
function drawStamp(x, cx, cy, r, line1, line2) {
  x.save();
  x.translate(cx, cy);
  x.rotate((-11 * Math.PI) / 180);
  x.strokeStyle = C.stampRing;
  x.lineWidth = 3;
  x.beginPath();
  x.arc(0, 0, r, 0, Math.PI * 2);
  x.stroke();
  x.lineWidth = 1.2;
  x.beginPath();
  x.arc(0, 0, r - 8, 0, Math.PI * 2);
  x.stroke();
  x.fillStyle = C.stamp;
  x.textAlign = "center";
  x.font = `600 ${Math.round(r * 0.42)}px ${FONT}`;
  x.fillText(line1, 0, -4);
  x.font = `${Math.round(r * 0.2)}px ${MONO}`;
  x.fillText(line2, 0, Math.round(r * 0.34));
  x.restore();
}

function draw(side) {
  const c = createCanvas(660, 1000);
  const x = c.getContext("2d");

  x.fillStyle = C.bg;
  x.fillRect(0, 0, 660, 1000);
  x.strokeStyle = C.frame1;
  x.lineWidth = 2;
  x.strokeRect(26, 26, 608, 948);
  x.strokeStyle = C.frame2;
  x.lineWidth = 1;
  x.strokeRect(40, 40, 580, 920);

  if (side === "front") {
    // 顶部：品牌 + 编号
    x.fillStyle = C.faint;
    x.font = `20px ${FONT}`;
    x.textAlign = "left";
    x.fillText("K N O W A I · 出品", 72, 106);
    x.textAlign = "right";
    x.font = `20px ${MONO}`;
    x.fillText("No. 2026-001", 588, 106);

    // 大引号
    x.fillStyle = C.quoteMark;
    x.font = `600 150px ${FONT}`;
    x.textAlign = "left";
    x.fillText("\u201C", 62, 268);

    // 寄语
    x.fillStyle = C.text;
    x.font = `600 58px ${FONT}`;
    x.fillText("读书和思考，", 96, 356);
    x.fillText("是应对 AI 时代", 96, 442);
    x.fillText("最好的\u201C护城河\u201D。", 96, 528);

    // 落款
    x.fillStyle = C.sub;
    x.font = `26px ${FONT}`;
    x.textAlign = "right";
    x.fillText("—— KnowAI 寄语", 588, 614);

    // 全程通行证
    x.textAlign = "center";
    x.fillStyle = C.text;
    x.font = `600 46px ${FONT}`;
    x.fillText("全程通行证", 330, 742);
    x.fillStyle = C.faint;
    x.font = `24px ${MONO}`;
    x.fillText("A L L   A C C E S S", 330, 790);

    // 永久免费章（右下角）
    drawStamp(x, 500, 866, 86, "永久免费", "FREE · FOREVER");

    // 底部小字（左）
    x.textAlign = "left";
    x.fillStyle = C.faint;
    x.font = `18px ${MONO}`;
    x.fillText("KNOWAI.SITE", 72, 946);
  } else {
    // 背面：36 站路线速览
    x.textAlign = "left";
    x.fillStyle = C.sub;
    x.font = `20px ${FONT}`;
    x.fillText("R O U T E · 路线速览", 72, 106);

    x.fillStyle = C.text;
    x.font = `600 170px ${FONT}`;
    x.fillText("36", 64, 286);
    x.fillStyle = C.sub;
    x.font = `32px ${FONT}`;
    x.fillText("站 · 走完 Agent 全链路", 296, 262);
    x.fillStyle = C.rule;
    x.fillRect(72, 322, 96, 2);

    const parts = [
      ["01", "公式与 Harness"], ["02", "上下文工程"], ["03", "记忆与知识库"],
      ["04", "工具"], ["05", "Coding Agent"], ["06", "评估"],
      ["07", "后训练"], ["08", "持续进化"], ["09", "实时交互"],
      ["10", "多 Agent 协作"], ["11", "结语"],
    ];
    parts.forEach((p, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const px = 96 + col * 268;
      const py = 418 + row * 62;
      x.fillStyle = C.faint;
      x.font = `20px ${MONO}`;
      x.fillText(p[0], px, py);
      x.fillStyle = C.text;
      x.font = `25px ${FONT}`;
      x.fillText(p[1], px + 46, py);
    });

    x.textAlign = "center";
    x.fillStyle = C.faint;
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
