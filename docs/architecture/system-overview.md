# System Architecture Overview

本文描述 InsightBoard AI 的整体技术架构。非技术读者建议先阅读[项目全景介绍](../overview/project-overview.md)。

## 架构目标

当前 Agent Lab 采用单仓库、前后端一体的 Next.js 架构，优先保证实现简单、边界清晰、运行过程可观察并且可以快速部署。

核心目标：

- AI 负责理解意图，不负责执行任意代码或查询；
- 业务数据计算必须可验证、可重复；
- API Key 和高权限凭据仅存在于服务端；
- 前端只接收并渲染后端验证后的数据；
- 没有 OpenAI Key 时仍能通过规则式 fallback 完成演示；
- Agent Lab 完成后能够平滑演进到真实上传与持久化。

## 系统组成

```text
单页浏览器 UI
  ├── Workspace：提问、Profile、Schema、Dashboard
  ├── Agent Lab：Events、Tool Calls、Action Trace
  └── Docs Notes：概念与面试说明
          │
          │ POST /api/agent/run
          ▼
Agent Runtime
  ├── 创建 runId、记录生命周期和错误
  ├── 加载默认 Profile 与内置 Mock Dataset
  └── 调用 BIAnalystAgent
          │
          ▼
BIAnalystAgent
  ├── 调用 schema / chart / insight / dashboard Skills
  ├── 使用 OpenAI Structured Outputs 或规则式 fallback
  ├── 校验 Dashboard Plan
  └── 输出 Events + Action Trace + A2UI-style Blocks
          │
          ▼
前端受控 Renderer
  └── KPI / Chart / Insight / Table + ECharts
```

Vercel 负责托管 Next.js 应用和 Route Handlers。OpenAI 负责自然语言到结构化计划的转换，但不是运行必需条件。当前不接入 Supabase；Supabase Postgres 与 Storage 属于后续产品化架构。

## 关键数据流

### 当前 Agent Run

```text
用户问题 + profileId
→ POST /api/agent/run
→ Runtime 加载 Profile 和内置 Mock Dataset
→ BIAnalystAgent 选择并调用 Skills
→ OpenAI 或 fallback 生成 Dashboard Plan
→ Zod、字段白名单和业务规则校验
→ 确定性代码聚合数据并生成 Blocks
→ 返回 Events、Action Trace、Blocks 和安全的 Debug 摘要
```

### 生成图表

```text
用户问题 + profile + dataset schema
→ Agent 调用 chartSkill
→ OpenAI 或 fallback 生成 chartPlan
→ Schema 校验
→ 字段白名单和类型校验
→ 后端根据真实数据聚合
→ 后端生成 ECharts option
→ 前端渲染
→ 生成或展示洞察解释
```

### 生成仪表盘

```text
用户分析目标 + profile + dataset schema
→ Agent 调用 dashboardSkill
→ OpenAI 或 fallback 生成 dashboardPlan
→ 逐个校验 chartPlan
→ 批量执行聚合
→ 生成多张图表配置
→ 保存 dashboard 与 charts
→ 返回完整仪表盘
```

## AI 与程序的职责边界

| 能力 | AI | Agent / Skills / Runtime | 前端 |
|---|---:|---:|---:|
| 理解自然语言意图 | ✓ | 组织输入与 fallback |  |
| 根据 Profile 调整分析重点 | 提议 | 校验与应用 | 展示 |
| 推荐图表类型和候选字段 | ✓ | 校验字段真实存在 |  |
| 选择和调用 Skills |  | ✓ |  |
| 执行数据聚合 |  | ✓ |  |
| 生成可执行 SQL | 禁止 | 当前不需要 |  |
| 生成 ECharts option |  | ✓ |  |
| 记录 Runtime Events |  | ✓ | 展示 |
| 渲染受控 UI Blocks |  | 生成受控数据 | ✓ |
| 访问服务端密钥 | 禁止直接暴露 | 仅服务端 | 禁止 |

AI 输出始终被视为不可信输入。即使使用 Structured Outputs，后端仍必须执行运行时校验和业务规则校验。Agent Lab 展示的是行动理由摘要、工具调用和观察结果，不请求或暴露模型的私有思维链。

## 计划中的代码分层

```text
app/
  page.tsx                  # Agent Lab 单页入口
  api/agent/run/            # 当前唯一核心 Route Handler

components/
  workspace/                # 输入、Profile、Schema、Dashboard
  agent-lab/                # Events、Trace、Tool Calls、Debug Views
  a2ui/                     # 受控 Block Renderer

lib/
  ai/                       # Prompt、Schema、OpenAI 调用
  agent/                    # BIAnalystAgent 与任务编排
  runtime/                  # Run 生命周期与 Events
  skills/                   # schema、chart、insight、dashboard Skills
  chart/                    # 聚合与 ECharts option
  profile/                  # 用户 Profile
  mock/                     # 内置电商数据

types/                      # Agent、Event、Block、Chart、Dataset、Profile
```

核心领域模型应使用 TypeScript 明确定义，例如 `UserProfile`、`DatasetField`、`ChartPlan`、`DashboardPlan`、`AgentEvent`、`ActionTraceStep` 和 `A2UIBlock`。

## 安全和可靠性规则

- `OPENAI_API_KEY` 与 `SUPABASE_SERVICE_ROLE_KEY` 不得进入浏览器代码。
- AI 只能引用数据集 schema 中存在的字段。
- 图表类型、聚合方式、时间粒度和排序方式必须使用白名单。
- AI 不得直接生成或执行任意 SQL、JavaScript 或 ECharts 代码。
- UI Blocks 必须使用 discriminated union 和运行时 Schema 校验，前端不得执行 Blocks 中的代码。
- 数据聚合结果应由确定性代码产生，相同输入应得到相同结果。
- 错误响应不能泄露密钥、内部 Prompt 或敏感数据。
- 完整 Prompt、原始工具输入和 Debug Payload 只能在开发模式下返回。
- 运行轨迹只记录可公开的行动摘要，不保存或展示私有 chain-of-thought。
- 后续加入上传时，再补充文件限制、恶意内容处理、Storage 和 RLS 规则。

## 当前 Agent Lab 的简化选择

- 只实现一个主页面和一个核心 Agent API。
- 使用内置电商 Mock 数据，不做 CSV 上传和数据库。
- 使用一个 BIAnalystAgent，不做多 Agent 协作。
- 用轻量 Runtime 记录 Events，不引入生产级 LangGraph。
- 使用 AG-UI/A2UI 的核心思想，但不声称完整实现协议或 SDK。
- 图表布局使用固定或规则生成的网格，不做拖拽编辑器。
- 先用 TypeScript 完成聚合逻辑，产品化后再评估数据库聚合或分析引擎。

## 尚待实现时确认的问题

- Dashboard Plan、AgentEvent、ActionTraceStep 和 A2UIBlock 的正式 Zod Schema；
- Profile 如何稳定影响规划结果；
- fallback planner 与 OpenAI planner 的一致输出契约；
- Runtime Events 是一次性响应还是流式返回；
- Debug 面板在生产 Demo 中展示到什么程度；
- 图表解释由规则、AI 或二者组合生成；
- Agent Lab 完成后，CSV、Supabase 和多页面能力的接入顺序。

这些问题在确定实现方案后，应记录到[决策记录](../process/decision-log.md)。

## 相关文档

- [AI 工作流](./ai-workflow.md)
- [API 设计](./api-design.md)
- [数据库设计](./database-design.md)
- [项目简报](../product/project-brief.md)
