import type { DailyEntry } from "../types";

const entry: DailyEntry = {
  id: "2026-08-13-d2",
  issue: 253,
  date: "2026-08-13",
  category: "safety",
  isHot: true,
  hotScore: 91,
  title: "LiteLLM 投毒事件：40 分钟波及全球约 2500 家企业、泄露 195TB 数据",
  excerpt:
    "开源 AI API 网关 LiteLLM 被曝投毒，约 40 分钟攻击窗口内波及全球约 2500 家企业，泄露约 195TB 数据，含 43.4 万条 CI/CD 凭据（云密钥、SSH 密钥、K8s 密钥等），英伟达、AWS、三星、Salesforce 等受影响。",
  tags: ["供应链安全", "LiteLLM", "数据泄露", "CI/CD"],
  sources: [
    { name: "IT之家", url: "https://m.ithome.com/html/989142.htm" },
  ],
  editorComment:
    "这是 2026 年最大规模的 AI 供应链泄露。教训极其直接：你在 \`requirements.txt\` 里锁定了版本，但没锁定「信任」。当 AI 开发的基础设施（网关、SDK、插件）本身被投毒，整个 Agent 生态的凭据都可能在 40 分钟内被搜刮干净。供应链安全，是 AI 时代最被低估的短板。",
  body: `## 事件概要

开源 AI API 网关 LiteLLM 被曝投毒事件，在约 40 分钟攻击窗口内：

- 波及全球约 2500 家企业
- 泄露约 195TB 数据
- 约 43.4 万条 CI/CD 凭据：云密钥、代码仓库 Token、SSH 密钥、Kubernetes 密钥、AI 服务商密钥等

## 受影响企业

英伟达、AWS、三星、Salesforce、思科、西门子等。

## 警示

LiteLLM 作为连接多个 AI 服务商的统一网关，一旦被投毒，其下游所有集成方同时暴露。AI 供应链的「单点」风险，远超传统软件依赖。

> 锁定版本不等于锁定信任，AI 基础设施的供应链安全亟需补课。`,
};

export default entry;
