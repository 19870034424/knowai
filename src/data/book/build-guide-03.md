# AI Agent 构建指南（三）｜上下文工程：Agent 如何调用大模型

## 1 引子：上下文决定 Agent 能力的上限

上一篇我们把上下文比作 Agent 的"眼睛"——Agent 只能基于它看到的信息做决策。这一篇深入这双眼睛的工程层面：上下文在技术上到底长什么样、如何送给模型、又如何被管理。所谓上下文，就是每次调用模型时，模型实际"看到"的全部信息——不仅包含之前聊了什么（对话历史），还包含开发者预先写好的行为规则（系统提示词）、模型可以使用的外部功能说明（工具定义）等。从 Harness 工程的视角看，上下文工程是"上下文与工具"层面的核心实现——它决定了 Agent 在每个决策点能看到什么信息、以什么样的结构看到这些信息。

大语言模型在标准测试中成绩亮眼，但到了实际业务场景中却常常让人失望。原因并不神秘：模型的能力是通用的，但要执行具体任务就需要背景信息——你们的产品架构、业务规则、内部约定——而这些模型根本不知道。想象一位天才工程师加入你的团队：他理论功底深厚、编程能力卓越，但对你们的产品架构、业务逻辑、技术债务、团队规范一无所知；更糟的是，关键架构决策散落在不同成员的记忆中，代码库也缺乏文档。这位天才即便智力超群，也难以发挥真正的价值——这恰恰是当前 AI Agent 面临的困境。

以一个 Coding Agent 为例，同样是"帮我修复这个 bug"的指令，Agent 拿到的上下文质量直接决定了它能否完成任务：

| 信息类别 | 包含什么 | 缺少时会怎样 |
|-|-|-|
| 实时代码上下文 | 代码库目录结构、模块职责、核心数据结构定义、团队代码规范 | 写出的代码语法正确但风格格格不入，甚至引入架构冲突 |
| 流程规范 | Git 分支策略、提交规范、代码审查流程、CI/CD 管线要求 | 可能直接往主分支提交未经测试的代码 |
| 环境信息 | 开发环境配置、测试数据库连接、staging 部署方式、密钥管理 | 本地能跑通的修复，到测试环境立刻崩溃 |

这三类信息构成了 Agent 有效工作的最低信息需求。模型本身的智力只是基础，**上下文的质量才是 Agent 能力的真正上限**——一个中等能力的模型配上精心组织的上下文，往往能胜过一个顶级模型在信息匮乏下的盲目摸索。

上下文工程因此成为利用现有模型开发高效 Agent 的关键。它不仅仅是往提示词里塞更多信息的技术问题，而是要系统性地设计、组织和提供 AI 完成任务所需的全部背景知识。它首先是一个技术问题，但更根本的是一个组织问题：大多数团队的关键知识都是隐性的——架构决策只有老员工记得，业务规则靠口口相传，重要背景锁在私聊记录里。如果团队本身就是一个信息黑洞，再好的 Agent 也无计可施。像 Linux 内核这样的开源项目是很好的范例：分布在全球的开发者协作三十多年，靠的是高度透明、文档驱动的沟通文化——所有讨论公开进行，每个决策都有记录，任何新加入者都能通过阅读历史理解代码的演化逻辑。这种工作方式天然对 AI 友好：信息是公开的、可检索的、结构化的。AI Agent 就像一个永远的新员工：给足背景信息，它能干得很好；什么都不告诉它，再聪明也是白搭。构建 AI 原生团队，首先是一场文档化运动，而不只是部署新工具。

OpenAI 研究员翁家翌曾精辟地总结："人和模型一样，最重要的是 Context。"他以自身经历举例——自己在 OpenAI 的工作也没有那么难，换一个人，只要有他所有的 context，也是能干的。同样的道理适用于 Agent：决定 Agent 能力上限的不是模型参数量，而是它在每个决策点能获得多少、多精准的上下文。他还指出，团队合作中最大的问题也是 context 的不一致，而 AI 短时间内无法取代人的最大原因也是 context——因为 AI 跟人并不在同一个环境里面。这恰恰是上下文工程要解决的核心问题：如何把 Agent 需要的背景信息系统性地、结构化地送到模型面前。

那么，这些上下文信息在技术上到底是以什么形式送给大模型的？

## 2 Agent 如何调用大模型：理解 API 的上下文结构

本节以 OpenAI 的 Chat Completions API 为例（Anthropic、Google 等厂商的 API 结构大同小异），拆解 Agent 每次调用大模型时的完整请求构成。理解这个结构，是掌握后续所有上下文工程技术的基础。

### 2.1 消息的四种角色

大模型 API 的核心是一个消息列表（messages），列表中的每条消息都有一个角色（role）标识，模型根据角色来理解每条消息的含义和来源。

| 角色 | 谁写的 | 含义 |
|-|-|-|
| system | 开发者 | 系统提示词：定义 Agent 的身份、行为规则、约束条件，模型视其为最高优先级指令；通常只有一条，放在列表最前 |
| user | 终端用户 | 用户输入，Agent 需要响应的请求 |
| assistant | 模型 | 模型之前的回复，包括文本回复和工具调用请求；多轮对话中会被放回列表，让模型"记住"自己说过什么 |
| tool | Agent 框架 | 工具执行结果；每条 tool 消息通过 tool_call_id 与对应的工具调用请求关联 |

此外，工具定义（tools）作为请求的独立字段（而非消息），告诉模型有哪些工具可以使用、每个工具接受什么参数。

### 2.2 单轮对话：最简单的 API 调用

我们先看一个不涉及工具调用的最简单场景——用户问"Hello, who are you?"（这里用本地部署的 Qwen3-0.6B 小模型作为示例，后文会解释为什么小模型也值得玩味）：

```json
// ═══ 请求：由 Agent 框架构造 ═══
{
  "model": "Qwen3-0.6B",
  "messages": [
    { "role": "system",
      "content": "You are a helpful coding assistant. Follow user instructions." },
    { "role": "user",
      "content": "Hello, who are you?" }
  ]
}

// ═══ 响应：API 返回 ═══
{
  "choices": [{
    "message": {
      "role": "assistant",
      "content": "Hi! I'm a coding assistant. I can help you write code, debug issues, and explain technical concepts. How can I help?"
    }
  }]
}
```

这个请求只包含两条消息：一条 system（开发者写的规则）和一条 user（用户的输入），模型返回一条 assistant 消息作为回复。这就是大模型 API 最基本的交互模式，也是最重要的一条性质：**每次调用都是无状态的**——模型不会"记住"之前的对话，所有它需要的信息，必须在请求的消息列表中完整提供。

### 2.3 带工具调用的多轮交互：Agent 的核心循环

真正的 Agent 场景远比单轮问答复杂。当用户问"What's the current time and weather in Vancouver?"时，模型无法凭自身知识回答（它不知道"现在"是什么时候），需要调用外部工具。下面完整展示这个过程中 Agent 框架与模型之间的每一步交互。

第一次 API 调用——Agent 框架发送初始请求，消息列表里只有 system 和 user，同时附上两个工具定义：get_current_time(timezone) 和 get_weather(city, unit)。模型返回的不是最终回复，而是工具调用请求：

```json
{
  "choices": [{
    "message": {
      "role": "assistant",
      "content": null,
      "tool_calls": [
        { "id": "call_abc123", "type": "function",
          "function": { "name": "get_current_time",
                        "arguments": "{\"timezone\": \"America/Vancouver\"}" } },
        { "id": "call_def456", "type": "function",
          "function": { "name": "get_weather",
                        "arguments": "{\"city\": \"Vancouver\", \"unit\": \"celsius\"}" } }
      ]
    }
  }]
}
```

注意，模型并没有直接回答用户的问题，而是返回了两个工具调用请求——它判断"当前时间"和"天气"需要通过工具获取，而且两者之间没有依赖关系，可以并行调用。模型只是发出了调用请求，真正执行工具的是 Agent 框架。这是理解 Agent 架构的关键：**模型负责决策（调用什么工具、传什么参数），Agent 框架负责执行（实际调用 API、运行代码）。**

Agent 框架执行完两个工具后，发起第二次 API 调用——把完整的对话历史加上工具执行结果一起送给模型：

```json
{
  "model": "Qwen3-0.6B",
  "messages": [
    { "role": "system", "content": "You are a helpful assistant. Use the provided tools to get real-time information when needed." },
    { "role": "user", "content": "What's the current time and weather in Vancouver?" },
    { "role": "assistant", "content": null,
      "tool_calls": [
        { "id": "call_abc123", "function": { "name": "get_current_time", "arguments": "{\"timezone\": \"America/Vancouver\"}" } },
        { "id": "call_def456", "function": { "name": "get_weather", "arguments": "{\"city\": \"Vancouver\", \"unit\": \"celsius\"}" } }
      ] },
    { "role": "tool", "tool_call_id": "call_abc123",
      "content": "{\"timezone\": \"America/Vancouver\", \"datetime\": \"2025-09-13T05:18:47\", \"day_of_week\": \"Saturday\"}" },
    { "role": "tool", "tool_call_id": "call_def456",
      "content": "{\"city\": \"Vancouver\", \"temperature\": 13.2, \"unit\": \"celsius\", \"conditions\": \"clear\", \"humidity\": 93}" }
  ],
  "tools": [ /* 与第一次调用相同的工具定义，省略 */ ]
}
```

这里有三个关键细节。第一，第二次请求包含了第一次的全部对话历史——system 消息、user 消息、第一次的 assistant 回复（包含工具调用），以及新增的 tool 结果。这正是"每次调用都是无状态的"的直接体现：模型不会记住上一次对话，Agent 框架必须每次都把完整历史送回去。第二，第一次的 assistant 消息被原样放回消息列表——这让模型能"看到"自己之前做了什么决策。第三，tool 消息通过 tool_call_id 与对应的工具调用关联——模型据此知道哪个结果对应哪个调用。

这一次，模型根据工具结果生成最终回复："It's currently 5:18 AM on Saturday, September 13, 2025 in Vancouver. Weather: 13.2°C with clear skies and 93% humidity." 它没有再返回 tool_calls，而是直接给出文本——它判断已经有了足够的信息。如果模型认为还需要更多信息（比如用户追问"那东京呢？"），它会再次返回 tool_calls，框架再执行、再送回结果，如此循环。这个"请求 → 工具调用 → 执行 → 送回结果 → 再请求"的循环，就是上一篇介绍的 ReAct 循环在 API 层面的具体实现。

![图 1 两轮工具调用的完整交互序列](/guide-img/03-1.png)

### 2.4 用代码实现 Agent 的核心循环

理解了 JSON 结构之后，用 Python 把上面的交互过程串起来。以下是一个最简的 Agent 实现——核心就是一个 while 循环：

```python
from openai import OpenAI
client = OpenAI()

# 工具定义：get_current_time(timezone) / get_weather(city, unit)，结构同上节 JSON

# 工具执行函数（此处为演示用的固定返回；真实实现需解析 arguments 并调用实际 API）
def execute_tool(name, arguments):
    if name == "get_current_time":
        return '{"datetime": "2025-09-13T05:18:47", "day_of_week": "Saturday"}'
    elif name == "get_weather":
        return '{"temperature": 13.2, "unit": "celsius", "conditions": "clear", "humidity": 93}'

# 初始消息列表
messages = [
    {"role": "system", "content": "You are a helpful assistant. Use tools to get real-time information when needed."},
    {"role": "user", "content": "What's the current time and weather in Vancouver?"},
]

# Agent 核心循环
# 生产代码需要在这里加 max_iterations 上限：Agent 可能陷入重复调用同一工具的死循环
while True:
    response = client.chat.completions.create(
        model="Qwen3-0.6B", messages=messages, tools=tools
    )
    assistant_message = response.choices[0].message

    # 把模型回复追加进消息列表（无论是文本还是工具调用）
    messages.append(assistant_message)

    # 没有工具调用 = 模型已给出最终回复
    if not assistant_message.tool_calls:
        print(assistant_message.content)
        break

    # 执行模型请求的每个工具，把结果追加进消息列表
    for tool_call in assistant_message.tool_calls:
        result = execute_tool(tool_call.function.name, tool_call.function.arguments)
        messages.append({
            "role": "tool",
            "tool_call_id": tool_call.id,
            "content": result,
        })
```

这段代码的核心逻辑只有一个 while 循环和一个判断：模型返回了 tool_calls 就执行工具并继续循环，没有就输出结果并退出。整个过程中，messages 列表不断增长——每一轮都会追加模型的回复和工具的执行结果。跟踪这个列表的变化，Agent 的全部秘密就展现在眼前：

```text
初始（第 1 次调用前）：
  [system, user]
第 1 次调用后（模型返回工具调用，框架执行并追加结果）：
  [system, user, assistant(tool_calls), tool, tool]
第 2 次调用后（模型返回最终回复，循环结束）：
  [system, user, assistant(tool_calls), tool, tool, assistant(最终回复)]
```

从这个过程可以清楚地看到：**Agent 框架的核心工作就是管理这个 messages 列表**——在合适的时机往里追加消息，然后把整个列表送给模型。本系列后续所有的上下文工程技术，本质上都是在优化这个列表的内容和结构。

顺带说一句上面反复出现的 Qwen3-0.6B。用一个六亿参数的超小模型演示并非随意：具备思维链思考和工具调用能力的模型并不一定需要很大的参数量，在合理的提示词设计和系统架构下，0.6B 模型也能展现出可用的工具调用能力，在苹果 M2 芯片上甚至能以超过每秒 100 个 token 的速度生成响应。亲手部署一个本地小模型、直接观察 API 层面看不到的原始 token 流（思维链、特殊标记、工具调用格式），是建立 Agent 直觉的绝佳练习——你会直观地看到，模型每一次"思考"和"调用工具"，都只是这段 token 流中的一部分。

### 2.5 静态前缀 + 轨迹：上下文的完整构成

把上面的例子抽象出来，Agent 每次调用模型时，上下文的完整构成可以画成一张图：上半部分在整个对话过程中保持不变，下半部分随着交互不断增长。

上半部分是**静态前缀**：System Prompt（系统提示词）+ Tool Definitions（工具定义）。下半部分是**对话历史 / 轨迹**：user 消息、assistant 回复、tool 结果交替追加，一轮比一轮长。这正是上一篇讲的"上下文五个组成部分"在 API 层面的具体样子——系统提示词和工具定义构成静态前缀，用户消息、模型回复和工具执行结果构成动态增长的消息历史；"Agent 的上下文 = 静态前缀 + 轨迹"这句话，落到代码里就是那个不断变长的 messages 列表。

这个结构是后续所有优化技术的基础——理解了这个结构，就能理解为什么"前面不能动、后面可以压缩"：静态前缀的不变性可以被推理引擎的缓存机制利用（同样的前缀不必重复计算），而不断膨胀的轨迹则是压缩技术的主战场。

![图 2 上下文的完整构成：静态前缀 + 动态轨迹](/guide-img/03-2.png)

本系列后续将围绕这个结构的每一层展开：如何利用静态前缀的不变性加速推理（KV Cache 与提示缓存）、如何设计好的系统提示词（提示工程）、如何防范外部内容对上下文的劫持（提示注入防御）、如何按需加载专业知识（Agent Skills）、如何在对话末尾注入动态状态信息（Agent 状态栏）、以及如何在历史膨胀时进行智能压缩（压缩策略）。

## 3 本篇小结

**上下文的质量是 Agent 能力的真正上限。** 模型智力只是基础；实时代码上下文、流程规范、环境信息这三类背景信息缺一不可。上下文工程既是技术问题，更是组织问题——AI 原生团队首先是一场文档化运动。

**API 的核心是一个无状态的消息列表。** 四种角色（system / user / assistant / tool）加上独立的工具定义字段，构成了模型每次推理能看到的全部信息；模型不记任何东西，框架每轮重发完整历史。

**模型决策、框架执行。** 模型返回 tool_calls 只是"请求"，真正跑工具的是 Agent 框架；"请求 → 调用 → 执行 → 送回 → 再请求"的循环就是 ReAct 在 API 层面的实现。

**上下文 = 静态前缀 + 轨迹。** 前缀不变、利于缓存；轨迹增长、需要压缩。接下来几篇的所有技术，都是围绕这个结构做文章。

下一篇我们看第一个优化：如何利用静态前缀的不变性，让重复的上下文不再重复计算——KV Cache 友好的上下文设计。