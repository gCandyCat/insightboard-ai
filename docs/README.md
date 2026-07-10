# InsightBoard AI 文档中心

这里是 InsightBoard AI 的项目文档入口。

如果你不熟悉软件开发，建议先阅读[项目全景介绍](./overview/project-overview.md)。它使用尽量通俗的语言介绍项目解决的问题、使用方式、核心概念和当前进度。

## 文档分类

### 项目总览

- [项目全景介绍](./overview/project-overview.md)：面向非技术读者，完整了解项目是什么、为什么做以及如何工作。

### 产品设计

- [项目简报](./product/project-brief.md)：产品定位、目标用户、业务场景和 MVP 范围。
- [开发路线图](./product/roadmap.md)：从静态页面到上线部署的阶段计划。
- [UI 设计基准](./ui-design.md)：第一版设计稿、组件命名、light theme token 和 shadcn/ui 约定。

### 技术架构

- [系统架构总览](./architecture/system-overview.md)：系统组成、数据流、安全边界和代码分层。
- [AI 工作流](./architecture/ai-workflow.md)：AI 如何把自然语言转换成结构化图表计划。
- [API 设计](./architecture/api-design.md)：前端与后端之间计划提供的接口。
- [数据库设计](./architecture/database-design.md)：数据集、图表、仪表盘和消息的数据模型。

### 开发指南

- [后端基础](./development/backend-basics.md)：结合本项目解释 API、HTTP、数据库和文件上传。
- [问题排查](./development/troubleshooting.md)：开发过程中的常见问题和解决方式。

### 项目过程

- [决策记录](./process/decision-log.md)：重要产品与技术决策及其原因。
- [Prompt 记录](./process/prompt-log.md)：AI Prompt 和 Schema 的迭代记录。
- [协作约定](./process/collaboration.md)：开发者与 AI coding agent 的协作方式。
- [下一步行动](./process/next-actions.md)：当前阶段可以直接执行的任务。

## 面向不同读者的阅读路径

### 我只想知道这个项目做什么

1. [项目全景介绍](./overview/project-overview.md)
2. [项目简报](./product/project-brief.md)

### 我要参与产品或设计讨论

1. [项目全景介绍](./overview/project-overview.md)
2. [项目简报](./product/project-brief.md)
3. [开发路线图](./product/roadmap.md)
4. [UI 设计基准](./ui-design.md)
5. [决策记录](./process/decision-log.md)

### 我要参与开发

1. 阅读项目根目录的 [`AGENTS.md`](../AGENTS.md)
2. [UI 设计基准](./ui-design.md)
3. [系统架构总览](./architecture/system-overview.md)
4. [AI 工作流](./architecture/ai-workflow.md)
5. [API 设计](./architecture/api-design.md)
6. [数据库设计](./architecture/database-design.md)
7. [下一步行动](./process/next-actions.md)

## 文档维护原则

- 产品范围变化时，更新 `product/` 和决策记录。
- UI 基准、组件命名或设计 token 变化时，更新 `ui-design.md` 和决策记录。
- 系统实现方式变化时，更新 `architecture/` 和决策记录。
- 当前阶段完成后，更新路线图和下一步行动。
- Prompt 或结构化输出发生变化时，更新 Prompt 记录。
- 文档应优先说明“为什么”，代码负责说明“具体怎么做”。
