import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "2026-08-07-d2",
  issue: 247,
  date: "2026-08-07",
  category: "safety",
  isHot: true,
  hotScore: 90,
  title: "OpenAI 因网络安全风险搁置下一代模型 Astra 发布",
  excerpt:
    "OpenAI 评估开发中的 Astra 模型网络安全能力达「关键」级——能自主开发零日漏洞利用、执行端到端攻击流程，决定放缓发布并暂停部分内部开发，成为首个因安全担忧主动放缓模型进程的前沿实验室。",
  tags: ["OpenAI", "Astra", "模型安全", "网络攻击"],
  sources: [
    { name: "新浪财经", url: "https://finance.sina.cn/2026-08-08/detail-inimqptr2641928.d.html?vt=4" },
    { name: "华尔街见闻", url: "https://flash.jin10.com/detail/20260808003741833800" },
    { name: "网易", url: "https://www.163.com/dy/article/L3PVAKVN05198CJN.html" },
  ],
  editorComment:
    "这是第一个前沿实验室主动承认自家模型「太能打」而放缓发布。Astra 的两项高风险能力——自主开发零日漏洞、仅凭高层目标完成端到端攻击——正好踩中预备框架定义的「关键」级。奥特曼说「多一点时间」，本质是承认安全评估已经跟不上模型能力。这种主动克制，比事后补救更值得行业学习。",
  body: `## 发生了什么

OpenAI 基于全面安全评估结论，决定延缓下一代模型 Astra 的发布，并暂停不符合更严格安全要求的内部开发工作。Astra 成为 OpenAI 首款网络安全风险评级达「关键」（Critical）级别的模型。

## 两项高风险能力

- 可脱离人工干预，自主识别并生成不同危害等级的零日漏洞利用程序
- 仅凭高层级攻击目标指令，即可独立设计并完整执行端到端网络攻击流程

## 应对措施

- 强化隔离测试环境，限制网络与工具访问
- 加密模型权重，建立思维链监控机制
- OpenAI 澄清：Astra 未参与此前针对 Hugging Face 平台的网络攻击

> 奥特曼表示 Astra 综合性能突出、正推进开放，但「需要多一点时间」确保安全部署。`,
};

export default entry;
