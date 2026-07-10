# Next Actions

当前已完成：

- 本地项目创建；
- 项目成功运行；
- Git 仓库创建；
- 初始代码已提交；
- 项目文档已按总览、产品、架构、开发和过程分类；
- 已补充非技术项目全景介绍和系统架构总览；
- 已明确“当前 Agent Lab + 长期 BI 产品”的双层边界。
- 已完成三张 Pencil 设计稿并确认为第一版 UI 实现基准；
- 已确定 light theme token、业务组件命名和 shadcn/ui 基础组件约定。

接下来建议按顺序做这些事情。

---

## 1. 检查并提交文档工作台

任务：

- [x] 添加并分类 docs 文档；
- [x] 补充 README 和文档导航；
- [x] 补充 AGENTS.md 项目上下文；
- [ ] 人工快速阅读项目全景介绍；
- [x] 提交 commit。

推荐 commit message：

```bash
git add .
git commit -m "docs: add project planning documents"
git push
```

---

## 2. 开始阶段 1：创建 Agent Lab 单页骨架

任务：

- [x] 确认第一版 UI 设计基准；
- [x] 记录 `docs/ui-design.md`；
- [x] 删除 Next.js 默认首页内容；
- [x] 改成 InsightBoard AI Agent Lab；
- [x] 创建 Workspace / Agent Lab / Docs Notes 视图或 Tabs；
- [x] 添加 Prompt 输入框；
- [x] 添加 Profile、Dataset Schema、Dashboard、Agent Timeline 空状态。

---

## 3. 创建类型、Mock 数据和 Profile

任务：

- [x] 创建 `types/dataset.ts`
- [x] 创建 `types/profile.ts`
- [x] 创建 `types/chart.ts`
- [x] 创建 `types/a2ui.ts`
- [x] 创建 `types/agent.ts`
- [x] 准备至少 30 条电商订单 Mock 数据
- [x] 创建默认 User Profile

---

## 4. 创建 Agent Lab 组件与领域目录

任务：

- [x] `components/workspace`
- [x] `components/agent-lab`
- [x] `components/a2ui`
- [x] `lib/mock`
- [x] `lib/profile`
- [x] `lib/skills`
- [ ] `lib/agent`
- [ ] `lib/runtime`
- [x] `lib/chart`
- [ ] `lib/ai`

---

## 5. 实现第一批静态 UI Blocks

任务：

- [x] 定义 `A2UIBlock` discriminated union
- [x] 创建 `A2UIRenderer`
- [x] 创建 KPI、Chart、Insight、Table Block 组件
- [x] 使用 Mock Blocks 渲染 Dashboard
- [x] 接入 ECharts line、bar、pie

---

## 6. 完成阶段 3：Typed Skills 与规则式 Dashboard

任务：

- [x] 按 `docs/superpowers/plans/2026-07-10-typed-skills-rule-based-dashboard.md` 执行；
- [x] 创建 `lib/skills` 目录和 Skill 契约；
- [x] 实现 `schemaSkill`、`chartSkill`、`insightSkill` 和 `dashboardSkill`；
- [x] 创建 `skillRegistry`；
- [x] 用 rule-based planner 生成受控 A2UI Blocks；
- [x] 保持 OpenAI、Runtime、API 和部署工作在后续阶段。

---

## 7. 完成阶段 4：BIAnalystAgent、Runtime 与 Events

任务：

- [x] 按 `docs/superpowers/plans/2026-07-10-bi-analyst-agent-runtime-events.md` 执行；
- [x] 创建 `lib/runtime` 并实现 `createAgentRuntime`；
- [x] 创建 `lib/agent` 并实现 `BIAnalystAgent`；
- [x] 创建 `POST /api/agent/run`；
- [x] 前端点击“运行 Agent”时调用 API；
- [x] Timeline 展示真实运行事件；
- [x] 保持 OpenAI、Action Trace 深化和部署在后续阶段。

---

## 8. 当前暂不启动的工作

目标：

在 Agent Lab 完成前，不启动以下产品化工作：

产出：

- CSV 上传
- Supabase
- 登录注册
- `/datasets` 与 `/dashboards` 多页面后台
- 多 Agent
- 完整 AG-UI / A2UI SDK
- 生产级 LangGraph
