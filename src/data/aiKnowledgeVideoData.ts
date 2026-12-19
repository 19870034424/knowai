/** 站内互动课件，与概念讲解共用详情页。 */

import { AIKnowledgeVideoItem } from "../types";

export const aiKnowledgeVideoData: AIKnowledgeVideoItem[] = [
  {
    id: "harness",
    title: "轻松理解 Harness",
    description: "了解工具调用、状态管理和反馈如何让智能体稳定地完成任务。",
    category: "Agent",
    imageUrl: "/imgs/harness.png",
    htmlUrl: "/harness/index.html",
  },
  {
    id: "evaluation",
    title: "轻松理解模型评估",
    description: "从评测基准、测试样本和指标入手，学会解读模型的成绩。",
    category: "模型评估",
    imageUrl: "/imgs/evaluation.webp",
    htmlUrl: "/evaluation/index.html",
  },
  {
    id: "skills",
    title: "轻松理解 Skills",
    description:
      "了解智能体如何读取技能说明，并在任务中复用已有流程。",
    category: "Agent",
    imageUrl: "/imgs/skill.webp",
    htmlUrl: "/skills/index.html",
  },
  {
    id: "prompt-cache",
    title: "轻松理解 Prompt Cache",
    description:
      "通过缓存提示词的中间计算结果，降低大模型推理成本与响应延迟。",
    category: "提示词",
    imageUrl: "/imgs/prompt-cache.webp",
    htmlUrl: "/prompt-cache/index.html",
  },
];
