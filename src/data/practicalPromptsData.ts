/**
 * KnowAI · 实战指令库数据
 * 面向 AI 编程、Agent 协作、架构优化、红队推演与深度研究的高杠杆实战 Prompt。
 * 每条指令均支持 {{变量}} 实时填空、触发时机说明、杠杆原理与「只读探索」安全护栏。
 */

export type PracticalPromptCategory =
  | "开工对齐"
  | "极限破局"
  | "红队推演"
  | "工程复盘"
  | "学习写作";

export type WorkflowStage = "探索" | "对齐" | "验真" | "执行" | "复盘";

export interface PromptVariable {
  key: string;
  label: string;
  placeholder: string;
  example: string;
}

export interface PracticalPromptItem {
  id: string;
  serial: string;
  title: string;
  tagline: string;
  category: PracticalPromptCategory;
  stage: WorkflowStage;
  whenToUse: string;
  whyItWorks: string;
  modelTip: string;
  supportsGuardrail: boolean;
  template: string;
  variables: PromptVariable[];
  tags: string[];
  isCustom?: boolean;
}

export const READONLY_GUARDRAIL_TEXT =
  "\n\n【执行边界】先基于真实代码、日志或事实充分探索，给出带证据、收益评估和验证方法的方案，在我明确确认之前，暂时不要修改任何代码或文件。";

export const PRACTICAL_CATEGORIES: ("全部" | PracticalPromptCategory)[] = [
  "全部",
  "开工对齐",
  "极限破局",
  "红队推演",
  "工程复盘",
  "学习写作",
];

export const practicalPromptsData: PracticalPromptItem[] = [
  {
    id: "100x-first-principles",
    serial: "01",
    title: "一句话把系统优化 100 倍",
    tagline: "用极端量级目标逼 AI 跳出局部修补，回归第一性原理重审架构",
    category: "极限破局",
    stage: "探索",
    whenToUse:
      "性能遇到瓶颈、Token/服务器成本过高、或者 AI 每次只给“加缓存/改两行代码”这类小修小补方案时。",
    whyItWorks:
      "优化 10% 只会触发局部微调，优化 100 倍则会迫使模型质疑既有前提、重新审视数据结构、调用链路以及某些工作本身是否还有存在必要。",
    modelTip: "建议强推理模型做方案探索，再换另一个模型对照真实代码独立验真。",
    supportsGuardrail: true,
    template:
      "我希望在不增加资源、不牺牲任何功能、正确性、稳定性和可维护性的前提下，把这个系统的{{target_metric}}提升100倍。\n\n请从第一性原理出发，重新审视整个系统。允许质疑所有现有的架构、技术选型和实现方式，甚至可以思考某些工作本身是否还有存在的必要。基于真实的代码和运行数据，寻找这个系统真正的极限。\n\n请先充分探索，给我一份有证据、有量化收益评估、有验证方法的方案。",
    variables: [
      {
        key: "target_metric",
        label: "核心优化能力 / 指标",
        placeholder: "如：首屏加载速度 / 接口吞吐量 / 检索精度",
        example: "页面切换与首屏渲染性能",
      },
    ],
    tags: ["第一性原理", "性能极限", "架构重审"],
  },
  {
    id: "align-then-3-options",
    serial: "02",
    title: "先反问对齐，再出 3 版方案",
    tagline: "在 Agent 动手写第一行代码前，先对齐隐含偏好与设计取舍",
    category: "开工对齐",
    stage: "对齐",
    whenToUse:
      "开始一个新功能、页面改版或需求边界还比较模糊时，防止 AI 靠脑补一口气写出南辕北辙的代码。",
    whyItWorks:
      "把“猜测需求”变成“显式澄清”，同时要求给出 3 版有差异的方案（保守 / 平衡 / 激进），让你一眼看清权衡空间。",
    modelTip: "适合任何编码 Agent 的开场第一句，配合 Plan 模式效果最佳。",
    supportsGuardrail: true,
    template:
      "我要做的是：{{task_goal}}。\n\n先不要直接动手。请先针对需求里不清晰的地方、隐含假设和关键取舍向我提出 3～5 个高价值澄清问题，对齐我的偏好后，再给出 3 版差异清晰的方案（说明各自的改动范围、优缺点和推荐理由），等我拍板后再实施。",
    variables: [
      {
        key: "task_goal",
        label: "你要做的事情",
        placeholder: "简述你想实现的功能或改造目标",
        example: "重构提示词中心，兼顾实用指令与 AI 编程方法论",
      },
    ],
    tags: ["需求澄清", "多方案对比", "防返工"],
  },
  {
    id: "challenge-problem-definition",
    serial: "03",
    title: "先质疑我的问题定义",
    tagline: "防止把“症状”当成“原因”、把“手段”误认为“目标”",
    category: "开工对齐",
    stage: "对齐",
    whenToUse:
      "你隐约觉得自己是在“头疼医头”，或者想确认当前想做的方案是不是走了弯路时。",
    whyItWorks:
      "大模型默认迎合用户的既定前提；显式授权它反驳你的提问方式，往往能省掉一整轮无用开发。",
    modelTip: "在立项、架构评审或复杂 Bug 定位前使用收益最高。",
    supportsGuardrail: true,
    template:
      "我当前想解决的问题是：{{current_problem}}。\n\n不要默认我提出的问题定义就是正确的。请先分析我真正想解决的底层需求，判断我有没有把症状误认为原因、把手段误认为目标。如果存在更本质、更值得优先解决的问题，请直接指出来并给出理由。",
    variables: [
      {
        key: "current_problem",
        label: "当前问题描述",
        placeholder: "描述你现在想解决的问题或准备采用的手段",
        example: "我想给所有按钮加防抖来解决页面切换卡顿的问题",
      },
    ],
    tags: ["问题重定义", "底层需求", "去迎合"],
  },
  {
    id: "red-team-falsification",
    serial: "04",
    title: "最强反对者红队证伪",
    tagline: "先假设当前最合理的方案是错的，主动寻找反例与崩溃边界",
    category: "红队推演",
    stage: "验真",
    whenToUse:
      "架构方案刚定稿、核心代码刚写完、或 AI 自信满满地告诉你“这个方案非常完美”时。",
    whyItWorks:
      "对抗性视角会迫使模型跳出确认偏误，专门挖掘并发竞争、空值边界、安全风险、维护陷阱与隐蔽假设。",
    modelTip: "最推荐把 A 模型生成的方案，交给独立的 B 模型跑这条红队指令。",
    supportsGuardrail: true,
    template:
      "针对当前方案（{{proposal_scope}}），先假设你现在认为最合理的方案其实是错误的。\n\n请站在“最强反对者”的角度，基于真实代码和运行约束，系统性寻找能够推翻它的证据、反例、性能悬崖、安全漏洞和极端边界情况。列出最致命的 5 个风险点后，再重新评估有没有更稳妥的解法。",
    variables: [
      {
        key: "proposal_scope",
        label: "待挑战的方案/模块",
        placeholder: "如：当前的缓存失效策略 / 数据库迁移方案",
        example: "基于 localStorage 的客户端主题与收藏持久化方案",
      },
    ],
    tags: ["红队测试", "边界检查", "证伪思维"],
  },
  {
    id: "second-third-order-effects",
    serial: "05",
    title: "二三阶连锁影响推演",
    tagline: "不只看眼前改动的直接结果，推演上下游与长期演化副作用",
    category: "红队推演",
    stage: "验真",
    whenToUse:
      "准备改公共组件、底层数据结构、路由协议、API 契约或核心配置前。",
    whyItWorks:
      "多数线上事故不是改错当前函数，而是触发了未曾预料的二阶/三阶耦合副作用。显式分层推演能提前暴露隐藏依赖。",
    modelTip: "配合全局代码搜索使用，让 Agent 先查所有引用点再推演。",
    supportsGuardrail: true,
    template:
      "我计划做这个改动：{{planned_change}}。\n\n不要只看这个改动最直接的一阶效果。请基于当前代码库的真实依赖关系，推演它可能引发的二阶、三阶连锁反应：包括隐蔽的调用方回归、性能/内存侧影响、状态一致性问题、以及未来 3 个月继续迭代时会带来的维护成本，并给出缓解措施。",
    variables: [
      {
        key: "planned_change",
        label: "计划进行的改动",
        placeholder: "描述准备修改的模块、字段或协议",
        example: "把全局 Tailwind 颜色映射改为 CSS 变量并开启路由懒加载",
      },
    ],
    tags: ["影响评估", "系统思维", "防回归"],
  },
  {
    id: "root-cause-no-bandaid",
    serial: "06",
    title: "根因排查，严禁打补丁",
    tagline: "禁止用 try-catch 或 setTimeout 掩盖表象，必须追查到底层机制",
    category: "工程复盘",
    stage: "执行",
    whenToUse:
      "修一个反复复现的 Bug、偶发竞态、样式错乱或构建报错时。",
    whyItWorks:
      "AI 面对报错时极易采用“加判空、加延迟、suppress 警告”的止痛药写法。强制输出因果链能逼它定位真正根因。",
    modelTip: "附上完整报错堆栈和复现步骤，要求先解释因果链再动代码。",
    supportsGuardrail: true,
    template:
      "现在遇到了这个问题：{{bug_symptom}}。\n\n严禁使用加兜底判断、加 setTimeout、吞掉异常或绕过报错等“打补丁”方式修复。请先顺着真实代码执行路径，还原从触发条件到故障现象的完整因果链，证明真正的根因是什么，再给出从源头根治的最小改动方案和验证方式。",
    variables: [
      {
        key: "bug_symptom",
        label: "故障现象 / 报错信息",
        placeholder: "粘贴报错信息或具体异常表现",
        example: "暗色模式下始终深色的 Footer 容器里 text-white 变成了深色字",
      },
    ],
    tags: ["根因分析", "反补丁", "精准排错"],
  },
  {
    id: "cognitive-load-audit",
    serial: "07",
    title: "新接手工程师认知成本审计",
    tagline: "用“明天来接手的陌生高手”视角，揪出过度抽象与隐晦代码",
    category: "工程复盘",
    stage: "复盘",
    whenToUse:
      "一个模块迭代了多轮、或者连续让 AI 改了十几次后开始觉得代码越来越难看懂时。",
    whyItWorks:
      "比“帮我重构一下”具体 10 倍——以认知负荷作为唯一标尺，精准定位命名混乱、隐式状态、碎片抽象和冗余兼容层。",
    modelTip: "限定具体目录或 3～5 个核心文件，避免范围太大流于表面。",
    supportsGuardrail: true,
    template:
      "假设明天有一个完全不了解这个项目、但工程能力很强的工程师来接手 `{{target_scope}}`。\n\n请评估他理解这部分代码需要付出的认知成本，具体指出：哪些地方命名混乱、抽象过度、职责不清、存在隐式副作用，或者必须读完好几个无关文件才能看懂。按“收益/改动风险比”排序，给出清晰的简化方案。",
    variables: [
      {
        key: "target_scope",
        label: "审计目录 / 文件",
        placeholder: "如：src/pages/Home.tsx 或 src/hooks/",
        example: "src/pages/AIPrompts.tsx 和 src/entry.css",
      },
    ],
    tags: ["代码简化", "认知负荷", "可维护性"],
  },
  {
    id: "distill-bugs-to-rules",
    serial: "08",
    title: "复盘近期返工，沉淀为 Rule / Skill",
    tagline: "把反复交学费的共性踩坑，变成永久生效的项目规则或自动化检查",
    category: "工程复盘",
    stage: "复盘",
    whenToUse:
      "刚结束一轮大版本迭代、或者发现自己最近反复在纠正 AI 同类错误时。",
    whyItWorks:
      "卡兹克实战核心心法：单次修 Bug 只解决这一次，把共性根因提炼成 Rule / Skill / Lint 规则才能让后续每次协作都自动避坑。",
    modelTip: "可配合 `git log` 一起让 Agent 审查最近提交记录。",
    supportsGuardrail: true,
    template:
      "请结合最近{{time_window}}的提交记录、Bug 修复、返工和对话里的纠正记录做一次全面复盘。\n\n不要只罗列发生了什么，请提炼背后的共性根因：哪些错误本可以在写代码前就避免？请把可预防的共性问题沉淀成 3～5 条具体、可执行、可验证的项目规则（Rule）或 Agent Skill 草案，避免以后反复支付同样的成本。",
    variables: [
      {
        key: "time_window",
        label: "复盘时间范围",
        placeholder: "如：最近 7 天 / 本次主题改版期间",
        example: "最近 7 天",
      },
    ],
    tags: ["复盘沉淀", "工程规则", "Skill 化"],
  },
  {
    id: "halve-codebase-keep-features",
    serial: "09",
    title: "代码瘦身 50%，功能零损失",
    tagline: "用减法视角清理死代码、重复逻辑与历史包袱",
    category: "极限破局",
    stage: "探索",
    whenToUse:
      "项目越堆越重、AI 频繁生成重复样式或相似工具函数、构建变慢时。",
    whyItWorks:
      "“删代码”往往比“加代码”带来更高的长期生产力。明确 50% 的挑战目标能把藏在角落的冗余全部翻出来。",
    modelTip: "要求每条删除建议都附带“引用检索证据”，保证零误删。",
    supportsGuardrail: true,
    template:
      "假设必须在保持全部现有功能和用户体验完全不变的前提下，把 `{{target_area}}` 的代码量与复杂度压缩一半。\n\n请基于真实代码依赖分析：哪些逻辑重复了、哪些抽象层毫无价值、哪些兼容代码已成死代码、哪些配置可以合并收敛？按安全等级分批列出可删减与合并清单，并附验证方式。",
    variables: [
      {
        key: "target_area",
        label: "目标模块或目录",
        placeholder: "如：src/components/ 或整个样式层",
        example: "src/components/ 和 src/entry.css",
      },
    ],
    tags: ["做减法", "删冗余", "架构瘦身"],
  },
  {
    id: "cross-domain-ideation",
    serial: "10",
    title: "跨领域类比破局",
    tagline: "跳出本行业惯性，借用其他成熟领域的经典解法解决当前难题",
    category: "极限破局",
    stage: "探索",
    whenToUse:
      "设计交互、信息架构或算法策略陷入同质化，怎么想都还是老一套模板时。",
    whyItWorks:
      "跨行业类比（如出版排版、建筑制图、操作系统调度、航空检查单）能瞬间打开非共识的高质感设计思路。",
    modelTip: "拿到 3～5 个跨界隐喻后，挑最贴合的 1 个继续深挖落地细节。",
    supportsGuardrail: false,
    template:
      "我现在卡在一个设计/工程问题上：{{stuck_problem}}。\n\n请不要给我本行业最常见的标准答案。请从 3 个完全不同的成熟领域（例如：建筑制图、实体出版物、操作系统内核、游戏 HUD 或工业设计）中寻找类似问题的经典解法，提炼它们的底层机制，并翻译成可以直接落到我这个项目里的具体方案。",
    variables: [
      {
        key: "stuck_problem",
        label: "卡住的问题",
        placeholder: "描述你觉得方案过于平庸或卡壳的地方",
        example: "如何把几十条干枯的 Prompt 列表做成让人愿意反复打开使用的工作台",
      },
    ],
    tags: ["跨界启发", "破除平庸", "产品设计"],
  },
  {
    id: "socratic-6-questions",
    serial: "11",
    title: "苏格拉底 6 问理清混乱想法",
    tagline: "脑子一团乱麻时，让 AI 每次只问 1 个关键问题帮你理清真需求",
    category: "开工对齐",
    stage: "对齐",
    whenToUse:
      "你想做一个新点子、面临职业/产品重大抉择，或脑中有很多碎片想法说不清楚时。",
    whyItWorks:
      "严禁 AI 一次甩 10 个问卷，强制一问一答逐步剥离“事实、解释、情绪、目标”，往往第 4 问你自己就想透了。",
    modelTip: "非常适合在移动端语音输入或散步时进行多轮对话。",
    supportsGuardrail: false,
    template:
      "我的困惑是：{{my_confusion}}。\n\n先不要给建议。请对我进行一次苏格拉底式问诊，通过最多 6 个问题，帮我找到真正值得回答的核心问题。\n\n请严格遵守：\n1. 每次只问一个问题，根据我的回答决定下一问，不要一次性甩整套问卷；\n2. 优先帮我区分哪些是可验证的事实、哪些是我的主观解释或隐含前提；\n3. 等我确认重新定义后的核心问题，再给出你的判断、理由和最小下一步行动。",
    variables: [
      {
        key: "my_confusion",
        label: "你的具体困惑",
        placeholder: "尽量具体描述发生了什么、你怎么理解、卡在哪里",
        example: "我想做一个 AI 学习站，但不知道该偏工具导航、系统教程还是每日热点",
      },
    ],
    tags: ["苏格拉底提问", "理清思路", "需求收敛"],
  },
  {
    id: "independent-code-verifier",
    serial: "12",
    title: "独立验真官（对照源码逐条核查）",
    tagline: "不轻信上一段总结或方案，强制回溯原始代码与实测数据核查真伪",
    category: "红队推演",
    stage: "验真",
    whenToUse:
      "另一个模型刚给出了一份很长的优化方案、性能宣称或重构 PR，准备合并之前。",
    whyItWorks:
      "探索模型擅长大胆发散但也容易“编造前提”或忽略边界；独立的怀疑派验真步骤是高质量 AI 编程的核心防线。",
    modelTip: "强烈建议新开一个干净上下文窗口（或换一家模型）执行此 Prompt。",
    supportsGuardrail: true,
    template:
      "下面是一份待核查的方案/改动说明：\n{{plan_to_verify}}\n\n请你扮演完全独立的“技术验真官”，不要相信其中的任何断言。请直接对照仓库里的真实源码、类型定义和运行逻辑，逐条核查：\n1. 哪些前提与真实代码不符？\n2. 哪些收益估算缺乏证据或过于乐观？\n3. 哪些边界情况会被破坏？\n\n输出一份「通过项 / 存疑项 / 致命问题」清单。",
    variables: [
      {
        key: "plan_to_verify",
        label: "待验真的方案或改动摘要",
        placeholder: "粘贴上一轮模型给出的方案要点或 diff 描述",
        example: "将 74 个 SVG 封面改为单共享 IntersectionObserver 懒挂载并拆分路由 chunk",
      },
    ],
    tags: ["多模型验真", "代码审查", "反幻觉"],
  },
  {
    id: "git-legacy-archaeology",
    serial: "13",
    title: "Git 历史考古与幽灵代码清理",
    tagline: "看懂“为什么当初这么写”，安全清理不再需要的历史妥协",
    category: "工程复盘",
    stage: "复盘",
    whenToUse:
      "看到一段怪异代码不敢删，或想在重构前搞清楚历史上下文与设计演变时。",
    whyItWorks:
      "盲目删除旧代码容易踩回历史坑；让 Agent 先结合 git blame / log 还原当时的约束条件，再判断约束今天是否依然成立。",
    modelTip: "适用于具备终端权限的编码 Agent（可直接跑 git log / blame）。",
    supportsGuardrail: true,
    template:
      "请对 `{{target_file}}` 做一次 Git 历史考古分析。\n\n通过查看它的关键提交历史，回答三个问题：\n1. 当初引入这些复杂逻辑或特殊处理，是为了解决什么历史问题？\n2. 当时的前置约束在今天的架构里是否还存在？\n3. 哪些属于已经失效的“幽灵兼容代码”，现在可以安全清理？",
    variables: [
      {
        key: "target_file",
        label: "目标文件或模块路径",
        placeholder: "如：src/entry.css 或 src/utils/dailyApi.ts",
        example: "src/entry.css",
      },
    ],
    tags: ["Git 考古", "技术债", "安全清理"],
  },
  {
    id: "feynman-3-rounds",
    serial: "14",
    title: "费曼 3 轮法彻底吃透硬核概念",
    tagline: "通俗类比 → 反问考你揪漏洞 → 划清边界留 5 行小抄",
    category: "学习写作",
    stage: "探索",
    whenToUse:
      "遇到晦涩的 AI/工程新概念（如 KV Cache、Speculative Decoding、CRDT、MCP），不想只停留在“看懂名词”时。",
    whyItWorks:
      "看懂解释只是“流畅度错觉”，第 2 轮反过来出题考你才能暴露真实理解盲区，第 3 轮 5 行小抄便于长期复查。",
    modelTip: "按 3 轮节奏一步步互动，不要让模型一口气全说完。",
    supportsGuardrail: false,
    template:
      "帮我彻底搞懂「{{concept_name}}」。请通过 3 轮互动带我真正学透，每次只推进 1 轮，等我回复再进入下一轮：\n\n- 第 1 轮：用生活化类比把它的核心矛盾和工作机制讲透，禁止堆砌晦涩术语；\n- 第 2 轮：出 2 道带陷阱的场景题考我，根据我的回答精准揪出我理解中的模糊点或误区；\n- 第 3 轮：明确指出它的适用边界和代价，并帮我总结一份 5 行以内的极简小抄。",
    variables: [
      {
        key: "concept_name",
        label: "想吃透的概念",
        placeholder: "如：KV Cache / Agent Loop / MCP / React Fiber",
        example: "KV Cache 与推测解码（Speculative Decoding）",
      },
    ],
    tags: ["费曼学习法", "互动教学", "防假懂"],
  },
  {
    id: "hv-analysis-report",
    serial: "15",
    title: "横纵分析法深度调研报告",
    tagline: "纵向拉时间线看演进规律 + 横向拉竞品矩阵看本质差异",
    category: "学习写作",
    stage: "探索",
    whenToUse:
      "快速吃透一个新产品、开源框架、技术赛道或选型对比，拒绝零散碎片信息。",
    whyItWorks:
      "单看现状容易盲人摸象，单看历史容易脱离现实；纵横交叉直接定位“它为什么演化成今天这样，以及下一步会去哪”。",
    modelTip: "搭配联网搜索或深度研究模式使用效果极佳。",
    supportsGuardrail: false,
    template:
      "请用「横纵分析法」帮我深度调研：{{research_topic}}。\n\n输出结构要求：\n1. **纵向演进线**：按关键节点梳理它从早期到今天解决了什么核心瓶颈、每次范式转变的驱动力是什么；\n2. **横向对比矩阵**：挑选 3～4 个同期代表性方案，从核心理念、适用场景、工程代价、致命短板 4 个维度横向对照；\n3. **交叉洞察与选型结论**：直接告诉我什么场景该选谁、哪些宣传噱头可以忽略。",
    variables: [
      {
        key: "research_topic",
        label: "调研主题 / 产品 / 技术",
        placeholder: "如：AI 编程 Agent 架构 / 向量数据库选型",
        example: "主流 Coding Agent 的 Context Engineering 与沙箱架构",
      },
    ],
    tags: ["横纵分析", "技术选型", "深度调研"],
  },
  {
    id: "de-ai-writing-editor",
    serial: "16",
    title: "去 AI 味深度审稿与改写",
    tagline: "清剿“赋能/抓手/本质上/不仅如此”等八股腔，恢复真人表达节奏",
    category: "学习写作",
    stage: "复盘",
    whenToUse:
      "技术文章、产品介绍、文档或公众号初稿写完，读起来总觉得端着架子、像机器翻译时。",
    whyItWorks:
      "正向描述“写得自然点”几乎无效，明确给出“禁用黑名单 + 删空话规则 + 保留具体事实与个人视角”才能立竿见影。",
    modelTip: "把草稿或零散笔记直接贴进来，要求先标出 AI 味重灾区再改写。",
    supportsGuardrail: false,
    template:
      "请帮我把下面这段文字做「去 AI 味」审稿和改写：\n\n{{draft_text}}\n\n改写铁律：\n1. 严格禁用：说白了、本质上、赋能、抓手、闭环、总而言之、不仅如此、值得注意的是、首先/其次/最后等八股连接词；\n2. 删掉所有正确的废话和教科书式宏观铺垫，第一句直接切入真实痛点或核心结论；\n3. 保留所有具体数字、代码细节和真实体验，绝不凭空编造没发生过的经历；\n4. 语气像“有见识的同行在面对面认真聊一件有意思的事”，长短句交替有呼吸感。",
    variables: [
      {
        key: "draft_text",
        label: "待改写的文稿 / 笔记",
        placeholder: "粘贴你的文章段落、README 或产品介绍",
        example: "总而言之，通过全面赋能前端架构，我们在本质上实现了性能的跨越式提升，不仅如此，还为用户带来了极致体验。",
      },
    ],
    tags: ["去 AI 味", "技术写作", "审稿改写"],
  },
  {
    id: "tiered-code-review-2-rounds",
    serial: "17",
    title: "分级代码审查员（高/中/低 + 2 轮封顶）",
    tagline: "严格按事故风险分级，说不出复现路径不报、不挑风格、最多审两轮防止没完没了",
    category: "红队推演",
    stage: "验真",
    whenToUse:
      "每次完成重要功能或准备合并 PR 之前，请独立模型（如 GPT / Codex）做上线前最后把关。",
    whyItWorks:
      "卡兹克 Agent Cast 场景 4 原版精华：强制“高/中/低”风险分级与“必须说清怎么发生”，同时限定最多 2 轮（第 1 轮找问题、第 2 轮只复核修复是否引入新高/中风险），彻底终结无休止返工。",
    modelTip: "建议派给逻辑最严谨的模型（如 GPT / Codex），且明确它只给线索、不拥有阻断或强改权。",
    supportsGuardrail: true,
    template:
      "你是代码审查员，只针对「{{review_scope}}」的这次改动，按高、中、低三个级别列出潜在问题，不决定能不能合并。\n\n审查铁律：\n1. 提出疑点前，先在项目里核对调用方、原有设计取舍、文档和已有检查，不要没查上下文就猜，也不要把既定设计当新问题报；\n2. 严格分级：\n   - [高] 会算错钱、丢数据、越权、发错消息、破坏对外约定或导致上线事故；\n   - [中] 明确的行为缺陷、漏改同类位置、状态/恢复漏洞，或与任务目标明显冲突；\n   - [低] 可改进之处、测试偏弱、需多个小概率条件凑齐的边角，仅供参考；\n3. 每条必须写清在当前项目实际用法下“怎么发生”，说不出怎么发生的不报，不报纯代码风格；同一根因合并为一条并列全同类位置；\n4. 最多审两轮：第二轮只复核已修项是否修全、修法是否引入新的高/中风险，不翻旧账、不报低风险。\n\n输出格式（无问题直接写“没有发现问题”）：\n编号. [高/中/低] 文件:行号 与问题描述\n怎么发生：……\n后果与同类位置：……",
    variables: [
      {
        key: "review_scope",
        label: "本次审查的改动目标 / PR 范围",
        placeholder: "如：提示词中心重构与本地收藏持久化改动",
        example: "最近一次提交的主题切换与路由懒加载改动",
      },
    ],
    tags: ["代码审查", "Agent Cast", "风险分级"],
  },
  {
    id: "double-blind-dual-proposals",
    serial: "18",
    title: "双盲独立方案协同（多模型各出一条路）",
    tagline: "只给第二模型原始需求与约束、严禁透漏主控草稿，用两份 Token 买两条独立思路",
    category: "开工对齐",
    stage: "探索",
    whenToUse:
      "架构选型、数据存储方案、新产品方向或你自己还没想清楚最优解的大需求。",
    whyItWorks:
      "如果把模型 A 的草稿直接丢给模型 B，模型 B 极易顺着 A 的思路走；双盲独立思考后再由主控对照源码核实、取长补短，方案完整性大幅提升。",
    modelTip: "典型搭配：Claude 主控 + Gemini 独立出方案（或任意两家思维风格互补的模型）。",
    supportsGuardrail: true,
    template:
      "关于这个需求：「{{raw_requirement}}」，背景与约束如下：{{constraints}}。\n\n请按「双盲独立方案」模式协同：\n1. 你先独立产出一份方案；\n2. 同时调用 {{partner_agent}} 独立产出一份方案——注意：给对方派任务时，只传我的原始需求、必要背景和硬约束，绝对不要附带你的草稿、结论或倾向；\n3. 两份方案都出来后，由你对照真实代码与运行事实逐条核实对方结论（标明推测的必须先查证）；\n4. 最终合并成一份方案交给我，并清楚列出：① 两份达成一致的地方；② 你采纳了对方哪些观点；③ 哪些没有采纳及理由；④ 两边各有道理需要我拍板的分歧点。",
    variables: [
      {
        key: "raw_requirement",
        label: "你的原始需求",
        placeholder: "用大白话写出你真正想达成的目标",
        example: "设计一套支持多主题切换且零卡顿的前端样式架构",
      },
      {
        key: "constraints",
        label: "硬约束与背景",
        placeholder: "如：现有技术栈、预算、兼容性或禁止项",
        example: "基于 React 18 + Tailwind v3 + Rsbuild，不引入重型 UI 框架，必须保留全部原动画",
      },
      {
        key: "partner_agent",
        label: "协同的第二模型 / Agent",
        placeholder: "如：Gemini / GPT / DeepSeek",
        example: "Gemini",
      },
    ],
    tags: ["双盲方案", "多模型协同", "Agent Cast"],
  },
  {
    id: "ux-copy-advisor-review",
    serial: "19",
    title: "界面文案与交互顾问（专治“不写人话”）",
    tagline: "请最擅长表达的模型当顾问，清剿工程师腔和多余解释，只留让人秒懂的界面文字",
    category: "学习写作",
    stage: "验真",
    whenToUse:
      "前端页面做完初版，觉得空状态提示、按钮文案、引导说明太啰嗦或像说明书时。",
    whyItWorks:
      "工程模型写 UI 文案常把内部实现逻辑直接暴露给用户；把“受众 + 目标 + 当前文案”交给人味更强的顾问模型精修，再对照真实功能核实，体验瞬间高级一个档次。",
    modelTip: "卡兹克实战标配：Claude 做前端视觉初版 → 请 Gemini 当文案与交互顾问改一遍 → 主控核实功能一致性后采纳。",
    supportsGuardrail: true,
    template:
      "请你担任这个页面的「界面文案与交互顾问」。\n\n- 目标读者：{{target_user}}\n- 用户来到这一页要完成的事：{{user_goal}}\n- 当前的文案与交互描述：\n{{current_ux_copy}}\n\n请帮我做一轮精修：\n1. 删掉所有“开发者自嗨式”的冗长解释、技术黑话和多余次要标签，让不懂技术的人扫一眼就知道发生了什么、下一步点哪里；\n2. 指出交互流程里让人犹豫或多余的摩擦点，给出更自然的精简改法；\n3. 严格对照现有真实功能，禁止瞎编不存在的能力或夸大承诺；\n4. 用「原版 → 改后 → 改动理由」逐条列出。",
    variables: [
      {
        key: "target_user",
        label: "这页给谁看",
        placeholder: "如：第一次接触 AI 编程的开发者 / 普通产品经理",
        example: "想高效用 AI 写代码、但不想看长篇文档的开发者",
      },
      {
        key: "user_goal",
        label: "要让人做成什么",
        placeholder: "如：3 秒内找到合适指令、填完变量并复制去用",
        example: "快速挑到顺手的实战指令，填完变量一键复制给 Agent",
      },
      {
        key: "current_ux_copy",
        label: "当前文案与交互",
        placeholder: "粘贴当前页面上的标题、空状态提示或按钮文案",
        example: "空状态：“选中对话里的一段话，点侧边问，就能在这儿顺便问一句，不打断它正在做的事。”",
      },
    ],
    tags: ["UX 文案", "交互精修", "可沟通性"],
  },
  {
    id: "agent-cast-install-and-dispatch",
    serial: "20",
    title: "Agent Cast 调度 Skill 安装与 5 场景派活",
    tagline: "一句话给当前主控 Agent 装上跨产品调度能力，不用在多个窗口疯狂复制粘贴",
    category: "开工对齐",
    stage: "执行",
    whenToUse:
      "你想在自己习惯的官方客户端（Claude Code / Codex / Antigravity / 国产 Agent 等）里，直接顺嘴指挥电脑上的其他 Agent 协同干活时。",
    whyItWorks:
      "薄层 Skill + ACP/CLI 适配，不造重轮子、保留各家原生 Harness 与会话续接，把多模型管理经验沉淀为可自定义的场景 Markdown 文件。",
    modelTip: "把下面指令直接发给你的主控 Agent，安装后不到 1 秒即可扫描本机可用助手。",
    supportsGuardrail: false,
    template:
      "帮我安装并配置这个多 Agent 调度 Skill：https://github.com/KKKKhazix/khazix-skills/tree/main/agent-cast\n\n安装完成后请自动扫描我本机已安装的 Agent（包括御三家及支持 ACP / CLI 的国产或开源 Agent），列出可用助手清单与 5 个默认协同场景（各出一份方案 / 帮我看方案 / 派活 / 审改动 / 随便问），并按我的偏好配置：\n- 接下来的协同任务：{{dispatch_task}}",
    variables: [
      {
        key: "dispatch_task",
        label: "装好后要顺手试跑的第一句派活（选填）",
        placeholder: "如：前端让 Claude 做、后端交给 GPT，或者让 Gemini 独立出一份方案",
        example: "以后所有的代码审查默认找 GPT，界面文案顾问默认找 Gemini",
      },
    ],
    tags: ["Agent Cast", "Skill 安装", "多 Agent 调度"],
  },
  {
    id: "claude-md-collaboration-charter",
    serial: "21",
    title: "项目协作宪章（CLAUDE.md / AGENTS.md 模板）",
    tagline: "明确“先问清单”、改全与核实铁律、纠正变硬检查，以及多模型派活边界",
    category: "工程复盘",
    stage: "复盘",
    whenToUse:
      "新建项目、或者发现 Agent 经常“改不全、漏同类、没验收就喊做完、反复犯同类错”时，放入仓库根目录作为常驻规则。",
    whyItWorks:
      "把高风险操作收束进明确的“先问清单”，其余直接闭环推到底；每被纠正一次就把规则升级为类型/测试硬拦，从根源消灭反复返工和屎山代码。",
    modelTip: "根据你使用的主力工具保存为 `CLAUDE.md`、`AGENTS.md` 或 `GEMINI.md`，只写做什么/不做什么，保持精炼。",
    supportsGuardrail: false,
    template:
      "# {{project_name}} · Agent 协作规则\n\n## 角色与决策边界\n- 我定目标和方向，你负责想全、做全、做准并亲自核实结果。\n- 【先问清单】仅以下动作执行前必须先问我：删数据、停服、花钱、对外发消息/公开发表、改产品方向、轮换密钥、修改权限。清单之外直接闭环做完，不中断请示。\n- 汇报简短说人话：先说做成了什么、用户会看到什么变化；数字与状态必须本次实测核对过，不主动堆长篇排查过程。\n\n## 改全与核实\n- 动手前列全同类位置（代码、文案、文档、测试、配置、桌面与移动端、深浅色），同一规则改一处就一起改全。\n- 交付前按用户真实路径跑一遍（跑构建/测试、看真实页面与深浅色、查 0 报错），禁止没看到结果就喊完成。\n- 每被纠正一次或审查退回一条，尽量在同一次改动里加类型/测试/结构约束硬拦，减少纯文字规则腐化。\n\n## 多模型派活边界\n- 大方案：自己出一份，同时让 {{advisor_model}} 只拿原始需求双盲独立出一份，核实后合并。\n- 独立模块（接口定死的后端/算法/性能）与合并前代码审查（高/中/低分级，最多 2 轮）：派给 {{worker_model}}；几十行小修与联调自己直接做。",
    variables: [
      {
        key: "project_name",
        label: "项目名称",
        placeholder: "如：KnowAI",
        example: "KnowAI",
      },
      {
        key: "advisor_model",
        label: "军师 / 文案顾问模型",
        placeholder: "如：Gemini",
        example: "Gemini",
      },
      {
        key: "worker_model",
        label: "后端执行 / 代码审查模型",
        placeholder: "如：GPT / Codex",
        example: "GPT / Codex",
      },
    ],
    tags: ["CLAUDE.md", "工程规范", "规则硬拦"],
  },
];
