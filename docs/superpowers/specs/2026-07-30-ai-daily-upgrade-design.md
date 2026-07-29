# AI 日报升级 — 设计规格

> 2026-07-30 | 基于 AIHOT 调研

## 目标

将现有 AI 日报从简单时间线列表升级为功能完整的 AI 行业日报页面，参考 AIHOT (aihot.virxact.com) 的信息架构，保持项目 Lovable 暖色调设计系统。

## 页面结构

```
标题区（48px 标题 + 副标题）
    ↓
今日热点区（横向滚动卡片，3-5 条热点）
    ↓
搜索框 + 分类筛选栏（6 大固定分类 Pill）
    ↓
时间线列表（日期分组，倒序）
    ├── 热点条目：来源 + 热度分 + 标题 + 摘要 + 标签 + 编辑点评
    └── 普通条目：日期 + 期号 + 标题 + 摘要 + 标签
```

## 数据模型

### DailyEntry 扩展字段

```typescript
export interface DailyEntry {
  // 现有字段（保留）
  id: string;
  issue: number;
  date: string;
  title: string;
  excerpt: string;
  tags: string[];
  body: string;
  // 新增字段
  category: string;           // 6 大分类之一
  isHot: boolean;             // 是否热点
  hotScore?: number;          // 热度分（热点必填）
  sources?: { name: string; url: string }[];  // 参考来源
  editorComment?: string;     // 编辑点评（热点必填）
}
```

### 分类枚举

| 分类 key | 中文名 | 图标 |
|----------|--------|------|
| model | 模型发布 | 🚀 |
| product | 产品更新 | 📦 |
| industry | 行业动态 | 📊 |
| safety | 安全/对齐 | 🛡️ |
| research | 论文研究 | 📄 |
| tools | 工具教程 | 🔧 |

## 组件设计

### HotTopics（新建）
- 横向滚动容器，桌面显示 3 条、移动端显示 1.5 条
- 每条热点卡片：分类标签 + 热度分 + 标题 + 编辑点评摘要
- 点击跳转到日报详情
- 无热点时整个区块不渲染

### SearchBar（新建）
- 搜索输入框，实时过滤时间线列表
- 匹配标题、摘要、标签、正文
- 无结果时显示空状态提示

### CategoryFilter（修改现有 PillFilter 或内联）
- 6 个固定分类 Pill + "全部"
- 选中态：暗色背景 (.btn-inset)
- 未选中态：透明 + border
- 与搜索框联动（AND 逻辑）

### 时间线条目（AIDaily 页面内联）
- 热点条目：带左侧高亮标记 + 编辑点评引用块
- 普通条目：现有样式保持
- 日期分隔：居中日期标签

## 设计约束（遵循现有系统）

- 背景 `#f7f4ed`，禁用纯白
- 卡片 `1px solid #eceae4` border，无 box-shadow
- 暗色筛选按钮使用 `.btn-inset`
- 最大字重 600
- 链接 hover 用 opacity 渐变
- 标题 ≥36px 使用负 letter-spacing

## Mock 数据

提供 10+ 条覆盖全部分类的 mock 日报数据，包含热点和非热点条目，数据外观参考 AIHOT 的真实内容风格。

## 文件清单

| 操作 | 文件 | 说明 |
|------|------|------|
| 修改 | `src/data/content.ts` | 扩展 DailyEntry 接口 + 更新 mock 数据 |
| 新建 | `src/components/HotTopics.tsx` | 热点横向滚动组件 |
| 新建 | `src/components/SearchBar.tsx` | 搜索输入组件 |
| 修改 | `src/components/PillFilter.tsx` | 支持分类筛选（若不适用则内联到页面） |
| 修改 | `src/pages/AIDaily.tsx` | 集成所有新组件，完整页面重构 |
| 修改 | `src/pages/AIDailyDetail.tsx` | 详情页展示增强（来源、编辑点评） |

## 不做

- 不接入外部 API/信源聚合（保持静态数据）
- 不做暗色主题切换（保持暖色调）
- 不做语音播报/播客
- 不做推送/订阅
- 不做收藏功能
- 不做 Agent API 接入
