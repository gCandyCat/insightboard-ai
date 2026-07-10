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
- [ ] 提交 commit。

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
- [ ] 删除 Next.js 默认首页内容；
- [ ] 改成 InsightBoard AI Agent Lab；
- [ ] 创建 Workspace / Agent Lab / Docs Notes 视图或 Tabs；
- [ ] 添加 Prompt 输入框；
- [ ] 添加 Profile、Dataset Schema、Dashboard、Agent Timeline 空状态。

---

## 3. 创建类型、Mock 数据和 Profile

任务：

- [ ] 创建 `types/dataset.ts`
- [ ] 创建 `types/profile.ts`
- [ ] 创建 `types/chart.ts`
- [ ] 创建 `types/a2ui.ts`
- [ ] 创建 `types/agent.ts`
- [ ] 准备至少 30 条电商订单 Mock 数据
- [ ] 创建默认 User Profile

---

## 4. 创建 Agent Lab 组件与领域目录

任务：

- [ ] `components/workspace`
- [ ] `components/agent-lab`
- [ ] `components/a2ui`
- [ ] `lib/mock`
- [ ] `lib/profile`
- [ ] `lib/skills`
- [ ] `lib/agent`
- [ ] `lib/runtime`
- [ ] `lib/chart`
- [ ] `lib/ai`

---

## 5. 实现第一批静态 UI Blocks

任务：

- [ ] 定义 `A2UIBlock` discriminated union
- [ ] 创建 `A2UIRenderer`
- [ ] 创建 KPI、Chart、Insight、Table Block 组件
- [ ] 使用 Mock Blocks 渲染 Dashboard
- [ ] 接入 ECharts line、bar、pie

---

## 6. 当前暂不启动的工作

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
