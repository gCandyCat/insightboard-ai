# InsightBoard AI Project Brief

## 项目定位

InsightBoard AI 是一个 Agentic BI 项目，采用两层交付边界。

### 当前里程碑：InsightBoard AI Agent Lab

一个使用内置电商 Mock 数据的单页 Agent 工程学习样机。它重点演示 BI Agent 如何读取用户 Profile 和 Dataset Schema、调用 Skills、管理一次运行过程，并把自然语言需求转换为经过验证的仪表盘 UI。

当前里程碑计划在 7–10 天内形成一个“小而密”的闭环：

- 能跑：本地与 Vercel 都能运行；
- 能看：同一页面能看到 Agent 过程、图表、事件和结构化 UI；
- 能讲：每个 AI 工程概念都有明确的代码位置和演示入口；
- 能扩展：后续可以在同一架构上加入真实数据上传与持久化。

### 长期产品愿景：InsightBoard AI

一个面向非技术用户的智能 BI 仪表盘生成平台。用户上传业务 CSV 数据后，可以通过自然语言生成图表、仪表盘和数据洞察，并保存分析结果。

长期愿景不等于当前开发范围。除非明确提出，否则当前 Agent Lab 不提前实现产品化功能。

## 作品集一句话

一个可观察的 Agentic BI 工作台，展示 BI Agent 如何通过 Profile、Skills、Runtime Events 和受控 UI Blocks，把自然语言问题转换成 ECharts 仪表盘。

## 英文描述

InsightBoard AI Agent Lab is an observable agentic BI workspace that turns natural language questions into validated dashboard UI through profiles, typed skills, runtime events, and controlled UI blocks.

## 当前里程碑的目标用户

| 用户类型 | 需求 | 项目体现 |
|---|---|---|
| AI 工程学习者 | 理解 Prompt、Agent、Skill 和 Runtime 的关系 | 单页展示完整执行链路 |
| 前端开发者 | 理解生成式 UI 如何安全落地 | A2UI-style Blocks + ECharts Renderer |
| 面试官 | 快速判断候选人的 AI 工程能力 | 可运行 Demo、事件流、工具摘要和架构说明 |
| 项目开发者 | 验证未来 BI 产品的技术主线 | Mock 数据上的最小 Agent 闭环 |

长期产品用户仍包括运营、产品经理、小团队负责人和不熟悉 SQL 的业务人员。

## 业务场景

当前与长期阶段都聚焦电商销售分析，使用订单日期、地区、品类、销售额、利润、数量和客户类型等字段。

当前 Agent Lab 使用内置 Mock 数据，避免文件上传、认证和数据库工作分散学习重点。

## 当前核心演示流程

```txt
用户输入自然语言分析需求
  ↓
系统读取 User Profile 和内置 Dataset Schema
  ↓
BI Agent 选择并调用 typed Skills
  ↓
OpenAI 或规则式 fallback 生成结构化 dashboard plan
  ↓
后端校验字段、计划和 UI Block 类型
  ↓
确定性代码聚合 Mock 数据并生成 ECharts option
  ↓
Runtime 记录事件、工具调用和可公开的行动摘要
  ↓
前端渲染 KPI、Chart、Insight、Table Blocks
```

## 当前里程碑范围

### P0 必须完成

- 一个主页面，包含 Workspace、Agent Lab 和 Docs Notes 视图；
- 30 条以上内置电商 Mock 数据；
- 可见的 Dataset Schema 和默认 User Profile；
- KPI、Chart、Insight、Table 等受控 UI Block 类型；
- ECharts 折线图、柱状图和饼图；
- `schemaSkill`、`chartSkill`、`insightSkill`、`dashboardSkill`；
- `BIAnalystAgent` 与小型 Agent Runtime；
- Runtime Events、工具调用输入输出摘要和可公开的行动轨迹；
- `POST /api/agent/run`；
- OpenAI Structured Outputs + Zod 校验；
- 没有 API Key 或模型输出失败时的规则式 fallback；
- Vercel 部署。

### P1 强烈建议完成

- 展示经过脱敏的结构化 Dashboard Plan；
- Profile 切换并影响分析重点；
- Prompt 版本或模板说明；
- 错误和 fallback 状态可视化；
- README 架构说明；
- Demo 截图或视频；
- 面试讲解笔记。

### 当前里程碑暂不做

- CSV 上传和字段上传流程；
- Supabase 数据持久化；
- 登录注册；
- 数据集与仪表盘管理页面；
- 多数据源和多表 Join；
- 多 Agent 协作；
- 实时数据流；
- 拖拽式仪表盘编辑器；
- 自定义 SQL 编辑器；
- 完整 AG-UI 协议；
- 完整 A2UI SDK；
- 生产级 LangGraph Runtime。

## 后续产品化范围

Agent Lab 完成并稳定后，再按优先级加入：

- CSV 上传、字段推断和数据预览；
- 数据集与仪表盘多页面流程；
- Supabase Storage 与 Postgres；
- 保存和重新打开仪表盘；
- 登录、数据隔离和权限策略；
- 更完整的对话式图表修改。
