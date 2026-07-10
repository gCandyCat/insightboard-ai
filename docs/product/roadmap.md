# Roadmap

## 当前状态

已完成：

- 本地创建 Next.js 项目
- 项目可以成功运行
- 代码仓库已创建
- 代码已推送至 Git 仓库

当前阶段：

> 阶段 5：Action Trace 与 Agent Lab 可观察性

上一阶段：

> 阶段 4：BIAnalystAgent、Runtime 与 Events（已完成）

---

## 阶段 0：项目工作台与文档初始化

目标：

- 建立项目长期记忆；
- 固化产品方向、技术路线、阶段计划；
- 为 Codex / Cursor / ChatGPT 提供统一上下文。

任务：

- [x] 创建分类清晰的 docs 目录
- [x] 添加面向非技术读者的项目全景介绍
- [x] 添加项目简报和路线图
- [x] 添加决策记录和 Prompt 记录
- [x] 添加系统架构、AI 工作流、API 和数据库设计
- [x] 添加后端基础与问题排查文档
- [x] 补充 README 项目介绍和文档入口
- [x] 补充 AGENTS.md 项目协作说明
- [x] 添加 docs 文档导航

验收标准：

- 文档文件已进入 Git；
- Codex / Cursor 能通过文档理解项目背景；
- README 能说明项目是什么、为什么做、用什么技术。

---

## 阶段 1：Agent Lab 单页骨架与分析背景

目标：

先完成单页工作台、内置数据和类型骨架，不接数据库、不接 AI、不上传文件。

任务：

- [x] 把默认首页改成 InsightBoard AI Agent Lab
- [x] 创建 Workspace / Agent Lab / Docs Notes 视图或 Tabs
- [x] 创建 Prompt 输入区、Profile 面板、Dataset Schema 面板
- [x] 定义 `EcommerceOrder`、`UserProfile`、`DatasetField` 等核心类型
- [x] 准备至少 30 条电商订单 Mock 数据
- [x] 创建默认 Profile
- [x] 展示 Dashboard 和 Agent Timeline 空状态

学习点：

- Next.js App Router
- 组件拆分
- Tailwind 布局
- TypeScript 领域类型
- Profile 和 Dataset Schema 的作用

验收标准：

- `pnpm dev` 正常运行；
- 一个页面可以看到三个主要区域；
- Profile 和 Dataset Schema 来自 typed Mock 数据；
- 页面初步具备 BI 工作台视觉结构。

---

## 阶段 2：A2UI-style Renderer 与 ECharts

目标：

先不接 Agent，使用受控 Mock Blocks 渲染真实 Dashboard。

任务：

- [x] 定义 `A2UIBlock` discriminated union
- [x] 实现 `A2UIRenderer`
- [x] 实现 KPI、Chart、Insight、Table Blocks
- [x] 实现数据聚合函数
- [x] 实现 ECharts option builder
- [x] 支持 line、bar、pie
- [x] 使用 Mock Blocks 组合完整 Dashboard

学习点：

- 数据聚合
- ECharts option
- React Client Component
- 生成式 UI 的受控渲染

验收标准：

- 首页 Workspace 能显示 KPI、line、bar、pie 和洞察；
- 图表数据来自 mock 数据，不是写死截图。
- Renderer 只接受白名单 Block 类型，不执行 Block 中的代码。

---

## 阶段 3：Typed Skills 与规则式 Dashboard

目标：

把 BI 能力拆成可测试的 typed Skills，在不依赖 OpenAI 的情况下生成 Dashboard Blocks。

任务：

- [x] 实现 `schemaSkill`
- [x] 实现 `chartSkill`
- [x] 实现 `insightSkill`
- [x] 实现 `dashboardSkill`
- [x] 创建 `skillRegistry`
- [x] 为每个 Skill 定义明确输入输出
- [x] 实现 rule-based dashboard planner

学习点：

- Agent 与 Skill 的职责边界
- 依赖倒置与 Registry
- 确定性数据聚合
- 可测试的业务能力

验收标准：

- 给定用户问题、Profile 和 Dataset，可以返回合法 Blocks；
- 每个 Skill 可以单独调用和测试；
- 不配置 OpenAI Key 也能生成 Dashboard。

---

## 阶段 4：BIAnalystAgent、Runtime 与 Events

目标：

通过一个核心 API 运行 BIAnalystAgent，并让前端看到执行生命周期。

任务：

- [x] 实现 `createAgentRuntime`
- [x] 定义 `AgentEvent` 类型
- [x] 实现 `BIAnalystAgent`
- [x] 实现 `POST /api/agent/run`
- [x] 记录 started、tool_call、tool_result、dashboard_ready 和 error
- [x] 前端调用 API 并展示 Events Timeline
- [x] 添加加载和错误状态

学习点：

- Route Handlers 与 POST API
- Agent 编排
- Runtime 生命周期
- 事件驱动 UI
- 前后端职责分离

验收标准：

- 输入问题后可以运行完整 Agent 流程；
- Timeline 能展示 Skills 调用与结果摘要；
- 出错时 Runtime 返回安全、可展示的错误事件。

---

## 阶段 5：Action Trace 与 Agent Lab 可观察性

目标：

让开发者和面试官看懂 Agent 为什么采取某个行动，同时避免暴露私有思维链。

任务：

- [ ] 定义 `ActionTraceStep`
- [ ] 记录简短行动理由、Skill 调用和 Observation 摘要
- [ ] 实现 Trace Viewer
- [ ] 实现 Tool Call Viewer
- [ ] 实现 A2UI JSON Viewer
- [ ] 区分开发 Debug 信息与生产响应
- [ ] 确认不请求、不保存、不展示私有 chain-of-thought

学习点：

- Agent 可观察性
- 安全的可解释性
- Debug 信息边界
- 工具调用审计

验收标准：

- Agent Lab 能查看 Events、Trace、Tool Calls 和 Blocks；
- Trace 足以解释执行步骤，但不包含隐藏推理；
- 生产模式不会返回完整 Prompt 或敏感 Debug 数据。

---

## 阶段 6：OpenAI Structured Outputs 与 Fallback

目标：

让 OpenAI 参与 Dashboard Plan 生成，同时保持系统可验证、可降级。

任务：

- [ ] 封装仅服务端可用的 OpenAI Client
- [ ] 设计 Dashboard Plan Zod / JSON Schema
- [ ] 编写 Dashboard Planner Prompt
- [ ] 传入 Profile 和 Dataset Schema
- [ ] 校验字段、图表类型和聚合方式
- [ ] 让 AI Planner 与 Rule-based Planner 返回相同契约
- [ ] 实现超时、错误和非法输出 fallback
- [ ] 展示 fallback 状态

学习点：

- Prompt 工程
- Structured Outputs
- Zod 与运行时校验
- API Key 管理
- AI 输出防幻觉
- Graceful degradation

验收标准：

- 有 Key 时 OpenAI 可以参与生成 Plan；
- 无 Key 或模型失败时项目仍可运行；
- AI 不能引用不存在字段或生成可执行代码。

---

## 阶段 7：部署与作品包装

目标：

完成可公开访问、可以演示和讲解的 Agent Lab。

任务：

- [ ] 连接 Vercel
- [ ] 配置服务端环境变量
- [ ] 部署 Production
- [ ] 检查无 Key fallback 与有 Key 模式
- [ ] 完善 README、架构图和面试笔记
- [ ] 添加 Demo 截图或视频
- [ ] 完成安全与 Debug 信息检查

学习点：

- 部署与环境变量
- Production / Development 边界
- Demo 叙事
- AI 工程方案表达

验收标准：

- 线上地址可访问；
- 一句话可以生成完整 Dashboard；
- 页面能解释 Agent、Skills、Runtime、Events 和 Blocks；
- README 和文档与实际代码一致。

---

## 阶段 8：产品化扩展（Agent Lab 完成后）

目标：

把验证过的 Agent 主线逐步扩展为面向真实用户的 InsightBoard AI 产品。

任务：

- [ ] CSV 上传、文件限制和字段类型推断
- [ ] 数据预览与数据集页面
- [ ] Supabase Storage 与 Postgres
- [ ] 保存并重新打开图表和仪表盘
- [ ] 数据集和仪表盘多页面流程
- [ ] 登录、数据隔离与 RLS
- [ ] 对话式修改图表

学习点：

- 文件上传与数据质量
- Postgres、Storage 和数据建模
- Auth、RLS 和权限边界
- 产品级错误处理

验收标准：

- 用户可以上传自己的 CSV；
- AI 基于上传 Schema 生成图表；
- 仪表盘可以保存和恢复；
- 用户数据之间有清晰的隔离边界。
