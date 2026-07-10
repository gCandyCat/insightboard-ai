# AI Workflow

## 核心原则

AI 不直接生成图表代码。

AI 负责理解用户意图，并输出结构化分析计划。BIAnalystAgent 负责任务编排，typed Skills 负责具体能力，Runtime 负责记录一次运行的生命周期。后端确定性代码负责校验、聚合和生成图表配置。

没有 `OPENAI_API_KEY` 或模型输出不合法时，系统必须使用相同输出契约的规则式 fallback，使 Agent Lab 仍然可以运行和演示。

---

## 当前 Agent Lab 运行流程

```txt
用户输入问题
  ↓
读取 User Profile、内置 Dataset 和 Dataset Schema
  ↓
BIAnalystAgent 选择并调用 Skills
  ↓
OpenAI Structured Outputs 或 fallback 返回 dashboard plan
  ↓
后端使用 Zod、字段白名单和业务规则校验
  ↓
Skills 基于 Mock 数据执行聚合
  ↓
确定性代码生成 ECharts option 和 A2UI-style Blocks
  ↓
Runtime 记录 Events、Tool Calls 和 Action Trace
  ↓
前端渲染 Dashboard 和 Agent Lab 面板
```

运行轨迹只包含可公开的行动理由摘要、工具名称、受控输入摘要和观察结果，不要求模型输出或展示私有 chain-of-thought。

---

## Chart Plan 示例

```json
{
  "intent": "generate_chart",
  "title": "各地区销售额对比",
  "chartType": "bar",
  "dimension": {
    "field": "region",
    "label": "地区"
  },
  "metrics": [
    {
      "field": "sales",
      "aggregation": "sum",
      "label": "销售额"
    }
  ],
  "filters": [],
  "sort": {
    "field": "sales",
    "direction": "desc"
  },
  "reason": "用户想比较不同地区的销售额，柱状图适合类别对比。"
}
```

---

## Dashboard Plan 示例

```json
{
  "intent": "generate_dashboard",
  "dashboardTitle": "销售经营分析仪表盘",
  "charts": [
    {
      "title": "月度销售额趋势",
      "chartType": "line",
      "dimension": {
        "field": "order_date",
        "timeGroup": "month"
      },
      "metrics": [
        {
          "field": "sales",
          "aggregation": "sum"
        }
      ]
    },
    {
      "title": "各地区销售额对比",
      "chartType": "bar",
      "dimension": {
        "field": "region"
      },
      "metrics": [
        {
          "field": "sales",
          "aggregation": "sum"
        }
      ]
    }
  ],
  "summaryGoal": "总结销售趋势、地区表现和品类贡献。"
}
```

## Agent 输出契约

当前 `/api/agent/run` 返回：

```ts
type AgentRunResult = {
  runId: string;
  events: AgentEvent[];
  trace: ActionTraceStep[];
  blocks: A2UIBlock[];
  debug?: SafeDebugSummary;
};
```

- `events` 表达 started、tool_call、tool_result、dashboard_ready、error 等运行状态；
- `trace` 是可公开的行动摘要，不是思维链；
- `blocks` 只能是应用白名单内的 KPI、Chart、Insight、Table；
- `debug` 只在开发模式返回，并且不得包含密钥、完整系统 Prompt 或敏感原始数据。

---

## 防幻觉机制

AI 返回结果后，后端必须检查：

- 字段是否存在；
- 字段类型是否匹配；
- chartType 是否在白名单；
- aggregation 是否在白名单；
- 是否请求了无法计算的业务指标；
- 是否引用了不存在的数据列。
- Block 类型是否在应用支持范围内；
- Profile 是否来自允许的配置；
- OpenAI 输出失败时 fallback 是否返回相同契约。

白名单示例：

```ts
const allowedChartTypes = ["line", "bar", "pie", "kpi", "table"];
const allowedAggregations = ["sum", "avg", "count", "min", "max"];
```

---

## 图表推荐规则

| 用户意图 | 数据结构 | 图表 |
|---|---|---|
| 趋势 | date + number | line |
| 对比 | category + number | bar |
| 占比 | category + number | pie |
| 总览 | single metric | kpi |
| 明细 | 多字段 | table |

---

## Prompt 设计原则

- 必须传入 dataset schema；
- 传入经过选择和限制的 User Profile 信息；
- 明确要求只能使用 schema 中存在的字段；
- 明确要求输出结构化 JSON；
- 不允许编造字段；
- 不允许返回 SQL；
- 不允许返回 ECharts 代码；
- 需要给出图表选择原因。
- 不要求模型输出隐藏推理过程；只返回简短、可展示的选择理由。
