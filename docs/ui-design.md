# UI Design Baseline

本文记录 InsightBoard AI Agent Lab 第一版 UI 设计基准，供后续前端实现时对照。

## 当前结论

`pencil/` 中的三张设计稿是第一版 UI 实现基准：

- `pencil/workspace.pen`
- `pencil/agent-lab.pen`
- `pencil/docs-notes.pen`

对应预览图：

- `pencil/previews/T9UFO6.png`：Workspace
- `pencil/previews/l1K5t.png`：Agent Lab
- `pencil/previews/AOSYG.png`：Docs Notes

页面类型是 desktop single-page web dashboard。实现时应在一个主页面中提供 Workspace、Agent Lab、Docs Notes 三个视图，而不是做成营销官网、移动 App 或传统多页面后台。

## 页面结构

### Workspace

Workspace 是默认视图，展示自然语言问题如何转换为受控 BI Dashboard。

主要模块：

- `ProfilePanel`
- `DatasetSchemaPanel`
- `SkillList`
- `PromptInput`
- `AgentTimeline`
- `A2UIRenderer`
- `KpiBlock`
- `ChartBlock`
- `InsightBlock`

### Agent Lab

Agent Lab 展示运行过程和可观察调试信息。

主要模块：

- `PromptViewer`
- `TraceViewer`
- `ToolCallViewer`
- `AGUIEventViewer`
- `A2UIJsonViewer`

### Docs Notes

Docs Notes 展示项目说明、Agent 流程和关键设计决策。

主要模块：

- `DocsSidebar`
- `DocsArticle`
- `DocsToc`

## 组件命名原则

业务组件命名以设计稿标注为准。

实现时建议按功能分组：

- `components/workspace/`
- `components/agent-lab/`
- `components/a2ui/`
- `components/docs-notes/`

组件名应保持清晰、可读、可面试讲解，不使用含糊名称如 `Panel1`、`DashboardCard2`、`WidgetBox`。

## Light theme tokens

第一版实现使用固定 light theme，不做 dark mode 自动切换。

| Token | Value | 用途 |
|---|---:|---|
| background | `#F8FAFC` | 页面背景 |
| card | `#FFFFFF` | 主卡片背景 |
| muted surface | `#F1F5F9` | 次级内容块、输入区、图表底色 |
| border | `#E2E8F0` | 卡片、输入框、分割边框 |
| primary | `#4F46E5` | 主按钮、当前状态强调 |
| accent | `#0891B2` | 组件标签、辅助强调 |
| success | `#059669` | 成功状态 |
| warning | `#D97706` | 警告状态 |
| error | `#DC2626` | 错误状态 |
| text primary | `#0F172A` | 标题、主要正文 |
| text secondary | `#475569` | 辅助说明文字 |
| text muted | `#64748B` | 弱提示、元信息 |

图表颜色可以在以上 token 基础上使用更饱和的可读色，但要保持克制，不做强霓虹发光。

## 基础组件约定

基础 UI 组件使用 shadcn/ui。

不要自建以下原子组件：

- `Button`
- `Card`
- `Tabs`
- `Textarea`
- `Badge`
- `Input`

业务组件可以组合 shadcn/ui 基础组件，但不要复制一套平行的基础组件系统。

## 实现边界

当前 UI 实现阶段优先还原静态结构和可演示状态。

不要在 UI 骨架阶段提前加入：

- CSV 上传
- 登录注册
- Supabase 持久化
- 多页面 Dataset / Dashboard 管理
- 拖拽式仪表盘编辑器
- 完整 AG-UI 协议
- 完整 A2UI SDK 集成

这些能力属于 Agent Lab 完成后的产品化阶段。
