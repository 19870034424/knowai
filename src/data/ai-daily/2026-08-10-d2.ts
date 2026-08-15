import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "2026-08-10-d2",
  issue: 250,
  date: "2026-08-10",
  category: "model",
  isHot: true,
  hotScore: 86,
  title: "Meta 开源 Muse Glimmer：300 亿参数可在单机本地运行",
  excerpt:
    "Meta 发布基于闭源模型 Spark 1.2 的轻量级开源版本 Muse Glimmer，300 亿参数、Apache 2.0 许可，可在单张消费级 GPU 的 PC/Mac 上本地运行，支持工具调用、代码编写调试等代理任务；旗舰 Muse Spark 1.2 权重也将开放。",
  tags: ["Meta", "开源", "Muse Glimmer", "本地运行"],
  sources: [
    { name: "Engadget", url: "https://www.engadget.com/2233312/metas-open-source-muse-glimmer-model-can-run-on-a-single-computer/" },
    { name: "网易", url: "https://www.163.com/dy/article/L41P96E80511BLFD.html" },
  ],
  editorComment:
    "Meta 这步棋是把「个人超智能」从云端拉到本地。300 亿参数 + Apache 2.0 + 单机可跑，指向一个明确方向：Agent 不需要永远挂在云端，隐私和自主性可以用本地模型解决。扎克伯格的公开信再谈「去中心化」，本质是在开源阵营重新抢话语权。",
  body: `## 模型规格

- 基于 Meta 闭源模型 Spark 1.2 的轻量级开源版本
- 300 亿参数，Apache 2.0 许可证，权重已在 Hugging Face 开放下载
- 可在单张消费级 GPU 的 PC/Mac 上本地运行
- 支持工具调用、代码编写调试、文件管理等代理任务
- 训练数据覆盖 100 多种语言，支持文本与图像多模态输入

## 战略背景

- Meta 同时宣布将开放旗舰模型 Muse Spark 1.2 的权重
- 扎克伯格发布公开信，强调「去中心化」和「个人赋能」的开源战略

> 本地可跑的 Agent 模型，是「个人超智能」生态的基石。`,
};

export default entry;
