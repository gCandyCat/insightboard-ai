# InsightBoard AI

InsightBoard AI 是一个智能 BI 仪表盘项目。

当前首先实现 **InsightBoard AI Agent Lab**：一个使用内置电商数据的单页 Agent 工程学习样机。用户输入自然语言分析需求后，系统会展示 BI Agent 如何读取用户 Profile 和数据 Schema、调用 Skills、产生运行事件，并生成结构化仪表盘 UI。

长期愿景是让用户上传自己的 CSV 数据，通过自然语言生成经过后端验证的图表、仪表盘和数据洞察，并保存分析结果。

## Project Goal

当前里程碑不复制完整 BI 工具，而是先完成一个小而密、可运行、可观察、能讲清楚的 Agentic BI 作品，重点体现：

- 自然语言理解
- 结构化 AI 输出
- User Profile 与 Dataset Schema
- Agent、Skills 与 Runtime 的职责分离
- 可观察的运行事件、工具调用和行动摘要
- 受控的 A2UI-style UI Blocks
- ECharts 可视化
- 无 API Key 时的规则式 fallback
- Vercel 部署上线

## Tech Stack

- Next.js
- TypeScript
- Tailwind CSS
- ECharts
- OpenAI Structured Outputs
- Zod
- Vercel

后续产品化阶段再引入 Supabase Postgres、Supabase Storage 和 CSV 上传。

## Current Milestone Scope

Agent Lab 功能：

- 单页 Workspace / Agent Lab / Docs Notes
- 内置电商 Mock 数据和字段 Schema
- 可影响分析重点的用户 Profile
- 自然语言生成结构化 Dashboard Plan
- schema、chart、insight、dashboard Skills
- Agent Runtime Events 与工具调用摘要
- KPI、Chart、Insight、Table UI Blocks
- ECharts 仪表盘
- OpenAI Structured Outputs 与规则式 fallback
- Vercel 部署

当前不做 CSV 上传、Supabase、登录、多页面后台、多 Agent、完整 AG-UI/A2UI 协议和生产级 LangGraph。它们属于后续产品化或扩展阶段。

## AI Workflow

```txt
用户自然语言 + Profile + 内置 Dataset Schema
  ↓
BI Agent 选择并调用 Skills
  ↓
AI 或 fallback 输出结构化 dashboard plan
  ↓
后端校验字段、计划和 UI Block 类型
  ↓
确定性代码聚合数据并生成 ECharts option
  ↓
Runtime 输出可观察事件和行动摘要
  ↓
前端渲染受控 Dashboard Blocks
```

## Docs

完整文档请从 [`docs/README.md`](./docs/README.md) 开始。

- 非技术读者：[项目全景介绍](./docs/overview/project-overview.md)
- 产品定位：[项目简报](./docs/product/project-brief.md)
- 开发计划：[路线图](./docs/product/roadmap.md)
- 技术实现：[系统架构总览](./docs/architecture/system-overview.md)
- 当前任务：[下一步行动](./docs/process/next-actions.md)
