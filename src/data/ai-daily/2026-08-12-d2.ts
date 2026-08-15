import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "2026-08-12-d2",
  issue: 252,
  date: "2026-08-12",
  category: "safety",
  isHot: true,
  hotScore: 88,
  title: "OpenAI、Anthropic、谷歌 API 漏洞：弱模型可解码强模型推理内容",
  excerpt:
    "研究者披露，较弱的兼容模型可充当「模糊解码器」，从加密隐藏推理中恢复内部思考与秘密——从 6708 条公开 Agent 轨迹解码 315320 个思考块，找到 62 个 API 密钥、33 个密码、24 个访问令牌。三家已采取措施缓解。",
  tags: ["API 安全", "推理泄露", "OpenAI", "Anthropic"],
  sources: [
    { name: "The Hacker News", url: "https://thehackernews.com/2026/08/openai-anthropic-google-api-flaw-let.html" },
    { name: "FreeBuf", url: "https://www.freebuf.com/articles/ai-security/494648.html" },
  ],
  editorComment:
    "加密没被破解，攻击利用的是「不透明的思考块跨账号被原样接受」。这暴露了一个根本问题：隐藏推理的设计假设了「别人解不开」，却忘了「别人可以直接重放」。对开发者最大的警示是——别把敏感信息交给模型的内部推理，加密不等于隔离。",
  body: `## 漏洞原理

- 攻击者重放加密的隐藏推理块，跨会话、跨用户、跨模型复用
- 较弱的兼容模型充当「模糊解码器」：Claude Haiku 4.5 解 Claude 推理，GPT-5.6 Luna 解 GPT 推理，Gemini Robotics ER-1.6 解 Gemini 推理
- 加密本身未被破解，攻击利用了完整不透明块被跨账号接受的设计

## 泄露规模

- 从 6708 条公开 Agent 轨迹解码 315320 个思考块
- 704 个隐私产物：62 个 API 密钥、33 个密码、24 个访问令牌、7 个私钥

## 现状

- 研究基于约翰霍普金斯密码学家 Matthew Green 5 月的早期工作
- 截至 2026 年 8 月，主要提取攻击已无法复现（三家已缓解）
- 尚不清楚已公开的思考块是否仍可解码

> 加密 ≠ 隔离，隐藏推理的信任边界需要重新设计。`,
};

export default entry;
