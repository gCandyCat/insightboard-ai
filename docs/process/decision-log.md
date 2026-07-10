# Decision Log

用于记录项目重要决策。所有会影响架构、范围、实现方式的选择，都应记录到这里。

---

## 2026-07-07：三张设计稿作为第一版 UI 实现基准

### 决策

`pencil/workspace.pen`、`pencil/agent-lab.pen` 和 `pencil/docs-notes.pen` 作为 InsightBoard AI Agent Lab 第一版 UI 实现基准。

对应预览图位于 `pencil/previews/`。

业务组件命名以设计稿标注为准，light theme token 记录在 `docs/ui-design.md`。基础组件使用 shadcn/ui，不自建 `Button`、`Card`、`Tabs`、`Textarea` 等原子组件。

### 原因

- 设计稿已经覆盖 Workspace、Agent Lab、Docs Notes 三个视图；
- 组件标签可以直接指导前端拆分；
- 统一 light theme token 能减少实现时的样式偏差；
- 使用 shadcn/ui 可以避免重复维护基础组件系统，让开发重点放在 Agent Lab 业务组件上。

### 影响

- 阶段 1 首页实现应优先还原设计稿结构；
- 业务组件应使用 `ProfilePanel`、`DatasetSchemaPanel`、`PromptInput`、`AgentTimeline`、`A2UIRenderer`、`TraceViewer` 等清晰命名；
- `components/ui` 只放 shadcn/ui 生成或兼容的基础组件；
- 后续如果设计稿或 token 变化，需要同步更新 `docs/ui-design.md`。

---

## 2026-07-06：采用“当前 Agent Lab + 长期 BI 产品”的双层边界

### 决策

保留 InsightBoard AI 的长期产品愿景，但把当前交付里程碑收缩为 **InsightBoard AI Agent Lab**。

当前里程碑只做单页、内置电商 Mock 数据、User Profile、typed Skills、BIAnalystAgent、轻量 Runtime、可公开 Action Trace、AG-UI-style Events、A2UI-style Blocks、ECharts、OpenAI Structured Outputs 和规则式 fallback。

CSV 上传、Supabase、登录、多页面数据集与仪表盘管理、保存仪表盘等能力移动到 Agent Lab 完成后的产品化阶段。

### 原因

- 同时实现完整 BI 产品和 Agent Runtime 会让第一阶段范围过大；
- 当前学习目标是理解 Prompt、Profile、Skill、Agent、Runtime、Events 和 Generative UI 的关系；
- 使用 Mock 数据可以避免上传、认证、数据库迁移等工作分散注意力；
- 小型 Agent Lab 更容易在 7–10 天内形成能运行、能观察、能讲解的作品；
- Agent Lab 的结构化 Plan、后端校验和受控 Renderer 可以继续复用于长期产品。

### 影响

- 当前只实现 `/api/agent/run` 一个核心业务接口；
- 无 `OPENAI_API_KEY` 时必须使用规则式 fallback；
- 当前不安装或接入 Supabase；
- 路线图先完成 Agent Lab，再进入 CSV 与持久化；
- 对外介绍必须区分当前可用能力与长期愿景。

---

## 2026-07-06：运行轨迹只展示可公开行动摘要

### 决策

Agent Lab 不请求、不保存、不展示模型的私有 chain-of-thought。

页面中的 ReAct-style Trace 只展示简短行动理由、工具调用、受控输入摘要、观察结果和最终状态。文档优先使用 `Action Trace` 或“行动轨迹”描述这一能力。

### 原因

- 用户真正需要的是可观察的执行步骤，而不是模型的内部推理文本；
- 原始推理可能包含不稳定、冗余或不适合公开的信息；
- 工具调用和结果摘要更适合调试、审计和产品解释。

### 影响

- `ActionTraceStep` 使用应用定义的字段，不直接保存自由格式思维链；
- 完整 Prompt、原始工具参数和 Debug Payload 仅限开发模式；
- 生产响应必须过滤密钥、内部指令和敏感数据。

---

## 2026-07-06：项目文档按读者与职责分类

### 决策

项目文档不再平铺在 `docs/` 根目录，而是分为：

- `overview/`：面向非技术读者的项目全景说明；
- `product/`：产品定位、范围和路线图；
- `architecture/`：系统、AI、API 和数据库设计；
- `development/`：开发基础和问题排查；
- `process/`：决策、Prompt、协作和当前行动。

`docs/README.md` 作为统一导航入口，`overview/project-overview.md` 作为非技术读者的完整介绍。

### 原因

- 原有文档全部平铺，随着项目扩展会难以查找；
- README、项目简报和 Agent 指令承担了部分重复职责；
- 缺少一份能让非技术读者理解项目价值、使用流程和专业名词的文档；
- 按读者和职责分类后，更容易判断信息应该维护在哪里。

### 影响

- 根 README 只保留简洁项目介绍和关键文档入口；
- 非技术说明、产品事实、技术设计和过程记录分别维护；
- 新增文档时应先判断所属类别，避免重新堆积到 `docs/` 根目录。

---

## 2026-07-06：项目主题确定为智能 BI 仪表盘生成

### 决策

项目主题确定为：

> InsightBoard AI：智能 BI 仪表盘生成平台

统一业务场景为：

> 电商销售数据分析

### 原因

- 更贴近前端优势：Dashboard、图表、布局、交互都是前端主战场；
- AI 可见度高：自然语言直接生成图表和仪表盘；
- 比智能运维根因分析更容易做出稳定 Demo；
- 更适合作为前端开发者的 AI 全栈作品集项目。

### 影响

- 当前 Agent Lab 围绕内置电商数据、Agent Runtime 和结构化 Dashboard 展开；
- 后续产品化阶段再加入 CSV、字段推断和仪表盘保存；
- 不做复杂 AIOps、日志分析、链路追踪等能力。

---

## 2026-07-06：第一版采用作品优先路线（由 Agent Lab 边界进一步收缩）

### 决策

第一版以完成可展示作品为主，同时穿插学习后端基础。

### 原因

- 项目主目标是作品集展示；
- 不希望一开始被服务器、Nginx、复杂权限和运维问题拖慢；
- 先完成产品闭环，再逐步加深后端理解。

### 影响

- 第一版不单独搭 Express / NestJS 服务；
- 使用 Next.js Route Handlers 承担基础后端 API；
- 后端学习围绕项目实际任务穿插。

---

## 2026-07-06：第一版部署使用 Vercel

### 决策

使用 Vercel 部署 Next.js 项目。

### 原因

- 对 Next.js 支持友好；
- 不需要自行配置服务器、Nginx、SSL；
- Git 推送后可自动部署；
- 适合快速展示作品。

### 影响

- 前后端同仓库；
- API 通过 Next.js Route Handlers 实现；
- 线上环境变量在 Vercel 中配置。

---

## 2026-07-06：产品化阶段数据库使用 Supabase Postgres

### 决策

产品化阶段使用 Supabase Postgres 作为云端主数据库。根据后续的 Agent Lab 边界决策，当前里程碑不接入数据库。

### 原因

- Supabase 提供完整 Postgres；
- 支持 Table Editor、SQL Editor；
- 后续可扩展 Auth、Storage、RLS；
- 比自建数据库更适合后续产品化落地。

### 影响

- 产品化阶段的数据集、图表、仪表盘、消息记录保存到 Supabase；
- SQLite 仅作为后端学习内容，不作为产品化线上主库。

---

## 2026-07-06：SQLite 用于学习，不作为产品化线上主库

### 决策

SQLite 可作为本地学习 SQL、CRUD、聚合查询的工具，但不作为产品化阶段的生产数据库。

### 原因

- SQLite 简单、适合本地学习；
- 但产品化阶段需要云端持久化、多用户扩展、权限隔离；
- Postgres 更接近真实后端协作环境。

### 影响

- 后续可以开一个学习支线：SQLite 基础；
- 正式项目表结构仍以 Supabase Postgres 为准。

---

## 2026-07-06：AI 不直接生成 ECharts 代码

### 决策

AI 不直接返回 ECharts option 或 JS 代码，而是返回结构化 chart plan。

### 原因

- 直接让 AI 生成图表代码不稳定；
- 不方便校验字段；
- 容易产生不存在字段或不安全逻辑；
- 结构化 chart plan 更适合工程化。

### 影响

AI 工作流为：

```txt
用户自然语言
  ↓
AI 输出 chart plan
  ↓
后端校验字段
  ↓
后端聚合数据
  ↓
后端生成 ECharts option
  ↓
前端渲染
```

---

## 2026-07-06：使用 InsightBoard AI 作为项目名

### 决策

项目名采用：

> InsightBoard AI

仓库名采用：

> insightboard-ai

### 原因

- Board 直接指向 dashboard / 看板；
- 比 InsightFlow 更贴合 BI 仪表盘生成；
- 面试介绍成本低。

### 影响

README、docs、页面文案统一使用 InsightBoard AI。
