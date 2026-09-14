// 生成 Lanyard 吊牌正/背面卡面 PNG（src/assets/lanyard/card-front.png / card-back.png）
// 文案或版式改动后重跑：node scripts/gen-card-faces.mjs
import { createCanvas } from "@napi-rs/canvas";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT = join(import.meta.dirname, "..", "src", "assets", "lanyard");
mkdirSync(OUT, { recursive: true });

const FONT = `"Microsoft YaHei","Noto Sans SC",sans-serif`;
const MONO = `"Consolas","Courier New",monospace`;

function draw(side) {
  const c = createCanvas(660, 1000);
  const x = c.getContext("2d");

  x.fillStyle = "#1c1c1c";
  x.fillRect(0, 0, 660, 1000);
  x.strokeStyle = "rgba(247,244,237,0.85)";
  x.lineWidth = 2;
  x.strokeRect(26, 26, 608, 948);
  x.strokeStyle = "rgba(247,244,237,0.28)";
  x.lineWidth = 1;
  x.strokeRect(40, 40, 580, 920);

  if (side === "front") {
    x.fillStyle = "rgba(247,244,237,0.55)";
    x.font = `20px ${FONT}`;
    x.textAlign = "left";
    x.fillText("K N O W A I · 专 栏 系 列", 72, 108);

    x.fillStyle = "#f7f4ed";
    x.font = `600 76px ${FONT}`;
    x.fillText("AI Agent", 68, 250);
    x.fillText("构建指南", 68, 348);

    x.fillStyle = "rgba(247,244,237,0.4)";
    x.fillRect(72, 400, 64, 2);

    x.fillStyle = "rgba(247,244,237,0.75)";
    x.font = `26px ${FONT}`;
    x.fillText("从一条公式出发，", 72, 462);
    x.fillText("走完 Agent 的整条旅程。", 72, 502);

    x.strokeStyle = "rgba(247,244,237,0.25)";
    x.strokeRect(68, 560, 524, 210);
    x.fillStyle = "rgba(247,244,237,0.85)";
    x.font = `30px ${MONO}`;
    x.fillText("Agent = LLM", 100, 626);
    x.fillStyle = "rgba(247,244,237,0.6)";
    x.fillText("+ 上下文", 100, 684);
    x.fillText("+ 工具", 100, 740);

    x.fillStyle = "rgba(247,244,237,0.5)";
    x.font = `20px ${FONT}`;
    x.fillText("36 篇 · 11 部分 · 免费阅读", 72, 872);
    x.textAlign = "right";
    x.font = `18px ${MONO}`;
    x.fillText("BUILD GUIDE", 588, 872);
  } else {
    x.textAlign = "center";
    x.fillStyle = "#f7f4ed";
    x.font = `600 200px ${FONT}`;
    x.fillText("36", 330, 330);
    x.fillStyle = "rgba(247,244,237,0.6)";
    x.font = `34px ${FONT}`;
    x.fillText("篇 · 走完 Agent 全链路", 330, 402);

    x.fillStyle = "rgba(247,244,237,0.35)";
    x.fillRect(180, 460, 300, 2);

    const parts = [
      ["01", "公式与 Harness"], ["02", "上下文工程"], ["03", "记忆与知识库"],
      ["04", "工具"], ["05", "Coding Agent"], ["06", "评估"],
      ["07", "后训练"], ["08", "持续进化"], ["09", "实时交互"],
      ["10", "多 Agent 协作"], ["11", "结语"],
    ];
    parts.forEach((p, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const px = 110 + col * 260;
      const py = 530 + row * 58;
      x.textAlign = "left";
      x.fillStyle = "rgba(247,244,237,0.4)";
      x.font = `20px ${MONO}`;
      x.fillText(p[0], px, py);
      x.fillStyle = "rgba(247,244,237,0.85)";
      x.font = `24px ${FONT}`;
      x.fillText(p[1], px + 44, py);
    });

    x.textAlign = "center";
    x.fillStyle = "rgba(247,244,237,0.45)";
    x.font = `19px ${MONO}`;
    x.fillText("K N O W A I", 330, 918);
  }

  const png = c.toBuffer("image/png");
  const file = join(OUT, `card-${side}.png`);
  writeFileSync(file, png);
  console.log(`✓ ${file} (${(png.length / 1024).toFixed(1)} KB)`);
}

draw("front");
draw("back");
