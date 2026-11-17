import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "2026-08-14-d1",
  issue: 254,
  date: "2026-08-14",
  category: "model",
  isHot: true,
  hotScore: 91,
  title: "谷歌发布 Gemini 3.7 Flash：三周迭代轻量模型，但旗舰 3.5 Pro 仍缺席",
  excerpt:
    "谷歌 8 月 14 日发布轻量模型 Gemini 3.7 Flash，距上代仅 3 周，编程基准 DeepSWE 从 49% 升至 65.3%、速度约 340 token/秒。外界焦点仍在迟迟未发布的旗舰 Gemini 3.5 Pro。",
  tags: ["Gemini", "谷歌", "Flash", "编程"],
  sources: [
    { name: "搜狐", url: "https://www.sohu.com/a/1062978756_122014422" },
    { name: "韩国经济日报（khan）", url: "https://www.khan.co.kr/article/202608141021001" },
    { name: "香港新城财经", url: "https://www.metroradio.com.hk/news/details.aspx?CategoryName=finance&NewsID=20260814053711" },
  ],
  editorComment:
    "这是谷歌第三次在「轻量 Flash」上快速迭代，却始终不交出旗舰。3 周一代的速度说明它的轻量模型产线已经高度成熟，但旗舰 3.5 Pro 一再跳票、核心人才又出走，让「能快速出小模型」反而放大了「做不出大模型」的尴尬。",
  body: `## 发布要点

- 8 月 14 日发布轻量模型 Gemini 3.7 Flash，距上代 3.6 Flash 仅 3 周
- 主打编程与智能体任务：DeepSWE v1.1 基准从 49.0% 提升至 65.3%
- 响应速度约 340 token/秒，属当前最快梯队
- 年底前促销价：输入 0.75 美元、输出 3.75 美元/百万 token，均为上代一半

## 产品落地

- 已接入 Gemini API、AI Studio、Vertex AI
- 谷歌 AI 生产力智能体 Gemini Spark 将由 3.7 Flash 提供支持

## 关注焦点

- 旗舰模型 Gemini 3.5 Pro 仍无发布日期，市场对其路线图存疑
- 谷歌 AI 业务近期换帅，Jeff Dean 等核心人才离职
- 谷歌 I/O 上海站透露 Gemini 4 已进入预训练阶段，并推介 TPU 8t/8i 算力

> 小模型越迭代越快，旗舰越难产，两者的反差正在成为谷歌 AI 故事里最刺眼的裂缝。`,
};

export default entry;
