import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "2026-08-14-d2",
  issue: 254,
  date: "2026-08-14",
  category: "model",
  isHot: true,
  hotScore: 89,
  title: "智谱发布 GLM-5.3：编程能力提升 50%，自称最强开源模型，两周后开放权重",
  excerpt:
    "智谱 8 月 14 日发布 GLM-5.3，基座未换、全靠后训练 Scaling 把编程能力较 GLM-5.2 提升 50%，Terminal-Bench 3.0 等公开基准取得开源第一，并宣布两周后开放模型权重。",
  tags: ["智谱", "GLM-5.3", "开源", "编程"],
  sources: [
    { name: "凤凰科技", url: "https://tech.ifeng.com/c/8va8wGjtXir" },
    { name: "新浪财经", url: "https://finance.sina.com.cn/roll/2026-08-14/doc-ininhhrt9416210.shtml" },
    { name: "雷峰网", url: "https://www.leiphone.com/category/yanxishe/TfPPSAIdcR2ijWkU.html" },
  ],
  editorComment:
    "「底座不换，只靠后训练涨 50%」是这代模型竞争最值得读的信号——它说明头部玩家的基座模型能力已经远超实际释放出的水平，差距正在从「预训练」转移到「后训练工程」和「评测造势」。两周后再开源权重，也把「先发布、后开源」变成了国产旗舰的标准动作。",
  body: `## 发布要点

- 智谱 8 月 14 日正式发布 GLM-5.3，基座模型未变
- 通过极致后训练 Scaling 提升智能上界，编程能力较 GLM-5.2 提升 50%
- 自称「编程能力最强的开源模型」，编程与智能体能力接近 Claude Fable 5

## 基准表现

- Terminal-Bench 3.0：从 4.6 提升至 28.3
- DeepSWE v1.1：从 46.2 提升至 66.9
- Agents' Last Exam：从 23.8 提升至 28.5
- 自研 Z.ai Code Bench High 档 31.4%，超过 Claude Opus 4.8 的 29.5%，且 token 消耗更少

## 安全与工具

- 白盒代码审查、漏洞发现等安全任务表现持平 Mythos 5
- 联合清华、奇安信、腾讯玄武，在 269 个项目中找出 2436 个漏洞，最早可追溯约 45 年前
- 上线编程工具 ZCode、效率工具 AutoClaw；权重将在两周后开放

> 开源第一不再靠「更大的底座」，而靠「把底座榨得更干」——后训练正在成为新的护城河。`,
};

export default entry;
