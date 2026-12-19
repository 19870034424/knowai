/**
 * KnowAI · AI 编程实战方法论与工程工作流
 * 深度整合多模型管理学（Claude / GPT / Gemini 协同）、Agent Cast 调度架构、
 * 改全与规则硬拦（CLAUDE.md 工程治本法）及高频验证工作流，并直接联动实战指令。
 */

export interface CodingMethodStep {
  num: string;
  title: string;
  detail: string;
}

export interface ModelRoleCard {
  name: string;
  role: string;
  strengths: string;
  weaknesses: string;
  bestFor: string;
}

export interface QuickScenarioItem {
  no: string;
  name: string;
  say: string;
  note: string;
}

export interface AICodingMethod {
  id: string;
  serial: string;
  title: string;
  enTitle: string;
  badge: string;
  summary: string;
  painPoint: string;
  modelMatrix?: ModelRoleCard[];
  quickScenarios?: QuickScenarioItem[];
  installCommand?: string;
  sourceLink?: { label: string; url: string };
  steps: CodingMethodStep[];
  doList: string[];
  dontList: string[];
  relatedPromptIds: string[];
}

export const aiCodingMethodsData: AICodingMethod[] = [
  {
    id: "multi-model-relay",
    serial: "M01",
    title: "三模型管理学：让 Claude、GPT 和 Gemini 完美协同",
    enTitle: "Claude · GPT · Gemini Synergy",
    badge: "核心心法",
    summary:
      "未来不太可能出现全能的“版本答案”模型——每个顶级模型都有鲜明偏科。用好 AI 本质上是管理学问题：搞清三个“同事”的性格，把合适的人放在合适的位置上，人类只出现两次：提需求，和拍板。",
    painPoint:
      "硬逼单个模型从头干到尾：让 GPT 写文案和前端审美灾难，让 Gemini 管大工程容易粗心幻觉，让 Claude 单扛复杂后端又可能漏边角或额度吃紧。",
    modelMatrix: [
      {
        name: "Gemini",
        role: "军师 · 创意与文案顾问",
        strengths: "可沟通性第一、脑子活、文案和交互人味极强、适合发散破局",
        weaknesses: "相对粗心、幻觉率偏高、原生 Harness 较弱",
        bestFor: "独立头脑风暴、双盲出大方案、界面文案与交互体验精修",
      },
      {
        name: "Claude",
        role: "总指挥 · 前端审美与统筹验收",
        strengths: "审美王中王、Harness 工具调用最顺手、统筹拆解与沟通平衡极佳",
        weaknesses: "偶发改不全/漏细节、额度受限（没 Claude 可用 Gemini 平替主控）",
        bestFor: "承接人类模糊需求、前端视觉动效、拆分派活、汇总核实与验收",
      },
      {
        name: "GPT (Codex)",
        role: "硬核执行 · 代码审查守门员",
        strengths: "干活极度严谨细致、后端/算法/查 Bug/代码审查与浏览器操控顶配",
        weaknesses: "沟通生硬信息过密、审美较弱、太听话不主动质疑错误前提",
        bestFor: "接口已定死的独立后端/算法模块、上线前分级 Code Review、复杂浏览器操作",
      },
    ],
    steps: [
      {
        num: "01",
        title: "大方案双盲独立出",
        detail:
          "小事主控直接干；架构/选型等大方案让 Claude 自己出一份，同时让 Gemini 只拿原始需求（不给草稿）独立出一份，再由主控对照代码核实合并。",
      },
      {
        num: "02",
        title: "前端视觉 + 军师精修文案",
        detail:
          "Claude 做完前端页面和交互初版后，把“给谁用、要做成什么、当前文案”交给 Gemini 润色去机器味，主控核实功能一致后再采纳。",
      },
      {
        num: "03",
        title: "按颗粒度派活 + 分级审查",
        detail:
          "只把接口定死的成块后端/算法/性能模块派给独立工作树的 GPT（几十行小修和联调主控自己做）；合并前统一过 GPT 高/中/低分级审查（最多 2 轮）。",
      },
    ],
    doList: [
      "重视“可沟通性”：由最懂人话的主控站在中间对上翻译、对下派活，保护你的注意力",
      "任何顾问或审查模型给出的问题都是“线索”而非圣旨，主控必须回真实源码二次核实",
    ],
    dontList: [
      "把主控草稿直接喂给第二模型，导致两份 Token 只买回同一条思考路径",
      "把 5 分钟的小改动也开工作树派活，导致沟通验收成本大于干活本身",
    ],
    relatedPromptIds: [
      "double-blind-dual-proposals",
      "ux-copy-advisor-review",
      "tiered-code-review-2-rounds",
      "100x-first-principles",
    ],
  },
  {
    id: "agent-cast-orchestration",
    serial: "M07",
    title: "Agent Cast：用薄层 Skill 打通多 Agent 协同",
    enTitle: "Lightweight Multi-Agent Skill",
    badge: "开源落地",
    summary:
      "不想在三个窗口间疯狂复制粘贴，也不想学复杂的重型编排软件？直接在你习惯的官方 Agent 上挂一层极薄的 Skill（Skill.md + 中台脚本 + 可自定义场景 .md），保留各家原生 Harness 与会话续接，顺嘴一句话就能跨产品派活。",
    painPoint:
      "道理都懂但落不了地：手动切窗口拷贝上下文累到崩溃，重型多 Agent 编排工具又太复杂、容易丢掉官方客户端原本极好的缓存与工具链。",
    installCommand:
      "帮我安装这个 skill：https://github.com/KKKKhazix/khazix-skills/tree/main/agent-cast",
    sourceLink: {
      label: "GitHub · KKKKhazix/khazix-skills/agent-cast (MIT)",
      url: "https://github.com/KKKKhazix/khazix-skills/tree/main/agent-cast",
    },
    quickScenarios: [
      {
        no: "01",
        name: "各出一份方案",
        say: "这个需求你自己出一份方案，同时让 Gemini 也独立出一份方案。",
        note: "双盲独立探索，只传原始需求与约束，不传草稿，完成后对照合成。",
      },
      {
        no: "02",
        name: "帮我看方案",
        say: "先别急着做，让 GPT 看看这个方案有没有什么问题。",
        note: "顾问角色自查真实代码与配置，指出事实出入、风险与无法核实项。",
      },
      {
        no: "03",
        name: "派活并行",
        say: "前端让 Claude 做，后端交给 GPT，你负责交互文案与最终验收。",
        note: "明确目标/边界/验收标准与独立工作目录，交回后主控读 diff 跑测试合入。",
      },
      {
        no: "04",
        name: "审改动",
        say: "让 GPT 来审一下刚才的改动。",
        note: "高/中/低分级 + 必须说清怎么发生 + 最多 2 轮复核，绝不无休止返工。",
      },
      {
        no: "05",
        name: "随便问",
        say: "卡住了，问问 Gemini 怎么看。",
        note: "打破单一模型思维死胡同，三句话点透盲区。",
      },
    ],
    steps: [
      {
        num: "01",
        title: "一句话安装与自动扫描",
        detail:
          "把安装指令发给当前主控 Agent（不限 Claude Code / Codex / Antigravity / 国产模型），不到 1 秒自动扫描本机已安装的助手与默认场景。",
      },
      {
        num: "02",
        title: "ACP 协议 + CLI 自由混搭",
        detail:
          "不仅支持御三家互调，还通过 ACP 协议和 CLI 适配 DeepSeek、GLM、MiniMax、Qwen、Kimi 等国产与开源 Agent，凑不齐御三家也能组队。",
      },
      {
        num: "03",
        title: "把个人经验写成场景 .md",
        detail:
          "每个协同场景就是一个带 frontmatter 的轻量 Markdown（写清何时用、默认找谁、读写权限、最多几轮、回来如何核实），随时增删或换默认模型。",
      },
    ],
    doList: [
      "把每个新出的细分强模型当成“新入职同事”，专门招进某个具体场景发挥长板",
      "用原生客户端继续干活，把精力留在思考需求与做决策上",
    ],
    dontList: [
      "为了多模型协同去重造各家官方已经卷到极致的上下文/缓存/工具 Harness",
      "把代码审查轮次设为无上限，放任模型第 3、4 轮不断生造极端边角问题",
    ],
    relatedPromptIds: [
      "agent-cast-install-and-dispatch",
      "tiered-code-review-2-rounds",
      "double-blind-dual-proposals",
    ],
  },
  {
    id: "claude-md-hard-guards",
    serial: "M08",
    title: "改全、核实与规则硬拦：CLAUDE.md 工程治本法",
    enTitle: "Exhaustive Fixes & Hard Guards",
    badge: "防屎山核心",
    summary:
      "AI 最常被纠正的毛病不是不会写，而是“改不全、漏同类、没看结果就说做完、下次还犯同样的错”。用「先问清单 + 全量同类核查 + 把纠正升级为代码硬检查」三板斧，才能让项目越迭代越稳。",
    painPoint:
      "改完 A 忘了改并列的 B、移动端/暗色模式漏测、或者在提示词里写了 200 条文字注意项，结果模型照样忘。",
    steps: [
      {
        num: "01",
        title: "划清「先问清单」，其余闭环推到底",
        detail:
          "只有删数据、停服、花钱、对外发消息、换密钥、改权限和换产品方向才停下来请示；其余功能调整与修复直接做完并核实。",
      },
      {
        num: "02",
        title: "动手前列全同类，交付前走真实路径",
        detail:
          "同一事实往往分布在代码、文案、文档、配置、桌面/手机与深浅色里；改一处前先全局搜同类，改完亲自从入口点进去看标题、地址栏与返回结果。",
      },
      {
        num: "03",
        title: "纠正一次 → 变成测试或结构硬拦",
        detail:
          "每次纠正或审查退回，优先写成类型/守卫测试（报错写清怎么改），其次改接口结构让错的写法写不出来；实在做不到才留文字规则，已被检查守住的文字规则直接删掉。",
      },
    ],
    doList: [
      "规则文件只写“做什么/不做什么”，不写流水账历史事件，保持极简高信噪比",
      "新仓库第一个 PR 就配上合并前自动跑的类型检查与核心测试",
    ],
    dontList: [
      "被指出一处遗漏只修那一行，不顺手把同仓库里所有同类位置一次补齐",
      "把本该用 Lint/类型/测试守住的约束全堆成几千字散文规则",
    ],
    relatedPromptIds: [
      "claude-md-collaboration-charter",
      "distill-bugs-to-rules",
      "root-cause-no-bandaid",
    ],
  },
  {
    id: "plan-first-alignment",
    serial: "M02",
    title: "Plan First：先对齐边界，再写第一行代码",
    enTitle: "Align Before Implementation",
    badge: "防返工铁律",
    summary:
      "AI 写代码的速度极快，真正浪费时间的从来不是打字，而是方向偏差后的反复推倒重来。花 2 分钟前置对齐，能省掉 2 小时返工。",
    painPoint:
      "一句话模糊需求丢给 Agent，它兴冲冲改完 15 个文件，结果核心交互、命名或审美完全不是你要的。",
    steps: [
      {
        num: "01",
        title: "先反问澄清",
        detail:
          "让 Agent 主动提出 3～5 个关键歧义点，暴露隐含假设（比如要不要兼容旧数据、动不动视觉特效）。",
      },
      {
        num: "02",
        title: "强制多方案对照",
        detail:
          "要求给 2～3 版改动幅度不同的方案（轻量改 / 彻底重构），用选项替代开放猜测。",
      },
      {
        num: "03",
        title: "明确“不要做什么”",
        detail:
          "划出清晰红线（例如“不要砍动画”“不要改外部 API 契约”），比笼统说“做好一点”有效 10 倍。",
      },
    ],
    doList: [
      "先给参考案例、截图或明确的反面清单（不要什么）",
      "大改动前让 Agent 列出涉及的文件清单与验证计划",
    ],
    dontList: [
      "需求还没想清楚就催着 Agent 直接全自动改代码",
      "一次性把 5 个不相关的大需求揉在同一条指令里",
    ],
    relatedPromptIds: [
      "align-then-3-options",
      "challenge-problem-definition",
      "socratic-6-questions",
    ],
  },
  {
    id: "context-engineering",
    serial: "M03",
    title: "上下文工程：保高信噪比，拒绝文档脑腐",
    enTitle: "Context Engineering",
    badge: "效率倍增",
    summary:
      "大模型表现断崖式下滑，80% 不是模型变笨了，而是上下文窗口里塞满了过期的报错、无关日志和废弃方案。",
    painPoint:
      "聊到后面 AI 开始忘记前面定好的规则、反复改回旧 Bug、甚至凭空幻觉不存在的文件路径。",
    steps: [
      {
        num: "01",
        title: "精准投喂而非全盘倾倒",
        detail:
          "只给当前任务直接相关的文件、精确行号、报错堆栈与设计约束，不把无关历史记录带入新任务。",
      },
      {
        num: "02",
        title: "按里程碑压缩或新开会话",
        detail:
          "每完成一个独立模块并 commit 后，主动压缩上下文或开新会话，以最新仓库代码为唯一真相源。",
      },
      {
        num: "03",
        title: "把稳定规范外置到仓库文件",
        detail:
          "把技术栈约定、目录结构、禁止事项写进 `AGENTS.md` / `CLAUDE.md` 或 Rules，避免每次重复口头嘱咐。",
      },
    ],
    doList: [
      "始终让 Agent 以当前磁盘上的真实代码为准，而不是记忆",
      "发现对话反复兜圈子时果断总结现状、开启新会话",
    ],
    dontList: [
      "让过期草稿和废弃架构文档继续留在项目里误导 Agent",
      "在出现大量失败调试日志后继续在同一会话做新需求",
    ],
    relatedPromptIds: [
      "cognitive-load-audit",
      "distill-bugs-to-rules",
      "git-legacy-archaeology",
    ],
  },
  {
    id: "verification-loop",
    serial: "M04",
    title: "验证闭环：给 Agent 装上“眼睛”和“尺子”",
    enTitle: "Closed-Loop Verification",
    badge: "质量保障",
    summary:
      "有没有客观反馈闭环，决定了 AI 编程是“抽盲盒”还是“工程交付”。让 Agent 自己跑编译、单测、浏览器真机截图和基准对比，能拦住 90% 的低级问题。",
    painPoint:
      "AI 口头汇报“已经全部修好了”，结果一刷新页面白屏、暗色模式字看不清、或者控制台满屏报错。",
    steps: [
      {
        num: "01",
        title: "构建与类型检查兜底",
        detail:
          "每次改动必跑 `build` / `tsc` / `lint`，把语法、类型和打包体积变化变成即时客观反馈。",
      },
      {
        num: "02",
        title: "真实浏览器与双色验收",
        detail:
          "前端改动不仅看源码，必须在真实浏览器里检查浅色/深色模式、控制台 0 报错、网络 0 失败请求以及截图对比。",
      },
      {
        num: "03",
        title: "用真实数据说话",
        detail:
          "性能优化前后对比真实的包体积、挂载节点数和耗时指标，而不是靠感觉“好像快了”。",
      },
    ],
    doList: [
      "定义清晰的完成标准（Done Criteria），例如 0 console error + 截图核对",
      "要求修 Bug 时先复现或证明根因，修完再复测原场景",
    ],
    dontList: [
      "只看代码 diff 不跑构建就直接认定修改成功",
      "接受“应该没问题了”这类没有实测证据的结论",
    ],
    relatedPromptIds: [
      "root-cause-no-bandaid",
      "independent-code-verifier",
      "second-third-order-effects",
    ],
  },
  {
    id: "git-safety-net",
    serial: "M05",
    title: "Git 安全网与多分支并行实验",
    enTitle: "Branching & Checkpoints",
    badge: "零翻车习惯",
    summary:
      "敢让 AI 大刀阔斧重构的前提，是拥有“随时 1 秒无损回退”的安全网。用分支和细粒度提交，把探索风险降为零。",
    painPoint:
      "想大胆试一种新设计或大改架构，但怕改坏了退不回去，导致束手束脚或者直接把好代码覆盖掉。",
    steps: [
      {
        num: "01",
        title: "大改前锁定基线",
        detail:
          "保持 `main` 干净并打上基线标签（如 `baseline-original`），所有实验都在独立分支进行。",
      },
      {
        num: "02",
        title: "多方案分分支并排对比",
        detail:
          "拿不准选哪套主题或架构时，开不同分支分别实现（如 `theme/aihot`、`theme/leibox`、`theme/fusion`），眼见为实再定夺。",
      },
      {
        num: "03",
        title: "每个可用节点立即 Commit",
        detail:
          "每完成一个可运行的小阶段就做一次原子提交，就算下一步改砸了，一条 `git reset` 立刻满血复活。",
      },
    ],
    doList: [
      "大改前先确认 `git status` 干净再动手",
      "把“功能改动”和“纯重构/换肤”拆成独立提交，方便回滚",
    ],
    dontList: [
      "在未提交的脏工作区上让 Agent 连续做 10 轮全局修改",
      "一次性把所有实验改动混在同一个分支里无法拆分",
    ],
    relatedPromptIds: [
      "halve-codebase-keep-features",
      "git-legacy-archaeology",
      "second-third-order-effects",
    ],
  },
  {
    id: "distill-into-skills",
    serial: "M06",
    title: "复利工程：把重复 3 遍的事沉淀为 Skill / Rule",
    enTitle: "Compound Engineering",
    badge: "长期复利",
    summary:
      "普通用法是每次从零和 AI 磨合；高手用法是把每次踩过的坑、验证过的好流程，沉淀成可复用的 Prompt 模板、项目规则和 Agent Skill。",
    painPoint:
      "每次开新需求都要重新教 AI 你的审美标准、代码风格、提交习惯和避坑清单，精力被重复消耗。",
    steps: [
      {
        num: "01",
        title: "识别重复信号",
        detail:
          "只要同一句纠正、同一种调研格式或同一套检查流程你手动输入了第 3 遍，就立刻触发沉淀。",
      },
      {
        num: "02",
        title: "抽离变量与固定骨架",
        detail:
          "把具体业务词抽成 `{{变量}}`，把经过验证的约束、输出格式和防错护栏固化为模板。",
      },
      {
        num: "03",
        title: "定期做减法与迭代",
        detail:
          "随着模型能力跃升，定期淘汰过时的繁琐限制，只保留真正有高信息密度的核心品味与边界规则。",
      },
    ],
    doList: [
      "把好用的个人实战指令收藏并不断按真实反馈微调",
      "区分“项目级规则（Rule）”和“跨项目通用能力（Skill）”",
    ],
    dontList: [
      "网上收藏 500 条从不打开的泛泛提示词却不维护自己的 10 条高频指令",
      "规则越堆越长彼此冲突，从来不做清理",
    ],
    relatedPromptIds: [
      "distill-bugs-to-rules",
      "de-ai-writing-editor",
      "cross-domain-ideation",
    ],
  },
];
