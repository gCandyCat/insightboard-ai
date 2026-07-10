# Collaboration Protocol

这个文档用于保证 ChatGPT、Codex、Cursor 和开发者在长期项目中保持一致上下文。

---

## 协作原则

1. 作品主线不变：InsightBoard AI 智能 BI 仪表盘生成平台；
2. 每次只推进一个小目标；
3. 重要决策必须记录到 `docs/process/decision-log.md`；
4. 新对话必须带上下文交接；
5. 代码、文档、聊天分工明确。

---

## 主工作流

```txt
确认当前阶段
  ↓
明确本次目标
  ↓
拆任务
  ↓
设计方案
  ↓
生成代码 / 伪代码 / 目录结构
  ↓
本地执行
  ↓
反馈报错或结果
  ↓
debug
  ↓
阶段总结
  ↓
记录到文档
  ↓
进入下一阶段
```

---

## 对话标签

建议使用：

- `[规划]`：讨论方向；
- `[实现]`：写代码；
- `[报错]`：debug；
- `[学习]`：补基础；
- `[复盘]`：阶段总结；
- `[文档]`：生成 README 或 docs。

---

## 新对话上下文模板

```txt
项目：InsightBoard AI

定位：
智能 BI 仪表盘生成平台。用户上传电商销售 CSV 后，可以通过自然语言自动生成图表、仪表盘和数据洞察。

技术路线：
Next.js + TypeScript + Tailwind + shadcn/ui + ECharts
Next.js Route Handlers 做后端 API
OpenAI Structured Outputs 做自然语言到图表配置
Vercel 部署

当前里程碑：
InsightBoard AI Agent Lab。
使用内置电商 Mock 数据，完成单页 Workspace、Profile、Dataset Schema、typed Skills、BIAnalystAgent、Runtime Events、Action Trace、A2UI-style Blocks 和 ECharts Dashboard。
没有 OpenAI Key 时使用规则式 fallback。

长期产品愿景：
Agent Lab 完成后，再加入 CSV 上传、Supabase、登录、多页面数据集与仪表盘管理和持久化。

关键决策：
1. 当前 Agent Lab 与长期 BI 产品使用双层边界。
2. 当前不做 CSV、Supabase、登录和多页面后台。
3. AI 不直接生成图表或 UI 代码，而是生成结构化 plan。
4. 后端负责校验字段、聚合数据、生成 ECharts option 和受控 Blocks。
5. Runtime 只展示行动摘要、工具调用和观察结果，不暴露私有思维链。
6. 当前和长期业务场景都使用电商销售数据。

当前阶段：
【填写当前阶段】

当前已经完成：
【填写已完成内容】

当前问题：
【填写本次问题】
```

## 文档入口

- 非技术项目说明：`docs/overview/project-overview.md`
- 产品范围与计划：`docs/product/`
- 技术架构：`docs/architecture/`
- 开发与排错：`docs/development/`
- 决策和当前任务：`docs/process/`
