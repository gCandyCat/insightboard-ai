# API Design

项目使用 Next.js Route Handlers 实现后端 API。

当前 Agent Lab 只实现一个核心业务接口：`POST /api/agent/run`。数据集、图表和仪表盘 CRUD 接口属于后续产品化设计，不应在当前里程碑提前实现。

---

## Current Agent Lab API

### POST /api/agent/run

用途：运行一次 BIAnalystAgent，把自然语言问题转换成可观察的运行事件和受控仪表盘 Blocks。

请求：

```json
{
  "message": "帮我生成一个管理层销售仪表盘",
  "profileId": "founder"
}
```

当前 `profileId` 可选，默认加载内置 Profile。数据集固定为内置电商 Mock 数据，不接受客户端传入任意数据源。

响应：

```ts
type AgentRunResponse = {
  runId: string;
  events: AgentEvent[];
  trace: ActionTraceStep[];
  blocks: A2UIBlock[];
  debug?: SafeDebugSummary;
};
```

约束：

- 服务端加载 Profile、Mock Dataset 和 Dataset Schema；
- OpenAI 只生成结构化 Plan，不生成 ECharts 或 React 代码；
- OpenAI 不可用或输出校验失败时使用规则式 fallback；
- 服务端校验 Plan、字段、聚合方式与 Blocks；
- `trace` 只包含可公开的行动摘要，不包含私有 chain-of-thought；
- `debug` 仅开发环境可用，不包含密钥、完整系统 Prompt 或不受控原始数据。

---

## Health API

### GET /api/health

用途：检查后端接口是否可用。

响应示例：

```json
{
  "ok": true,
  "message": "InsightBoard API is running"
}
```

---

## Future Productization APIs

以下接口是长期产品化设计，不属于当前 Agent Lab 验收范围。

## Dataset APIs

### GET /api/datasets

用途：获取数据集列表。

### POST /api/datasets/upload

用途：上传 CSV，解析字段，保存 dataset。

请求：

- multipart/form-data
- file: CSV 文件

响应示例：

```json
{
  "datasetId": "uuid",
  "name": "orders.csv",
  "rowCount": 1000,
  "schema": [
    {
      "name": "order_date",
      "type": "date",
      "sampleValues": ["2025-01-01", "2025-01-02"]
    },
    {
      "name": "sales",
      "type": "number",
      "sampleValues": [1200, 980]
    }
  ]
}
```

### GET /api/datasets/[id]

用途：获取单个数据集详情。

### DELETE /api/datasets/[id]

用途：删除数据集。

---

## AI APIs（未来可拆分）

### POST /api/ai/generate-chart

用途：自然语言生成单图表。

请求示例：

```json
{
  "question": "展示各地区销售额对比",
  "datasetSchema": [
    { "name": "region", "type": "string" },
    { "name": "sales", "type": "number" }
  ]
}
```

响应示例：

```json
{
  "chartPlan": {
    "title": "各地区销售额对比",
    "chartType": "bar",
    "dimension": { "field": "region" },
    "metrics": [
      { "field": "sales", "aggregation": "sum" }
    ],
    "reason": "适合用柱状图对比不同地区的销售额。"
  }
}
```

### POST /api/ai/generate-dashboard

用途：自然语言生成完整仪表盘。

### POST /api/ai/explain-chart

用途：解释单个图表。

### POST /api/ai/modify-chart

用途：根据用户追问修改图表。

---

## Chart APIs

### POST /api/charts

用途：保存生成的图表。

### GET /api/charts/[id]

用途：获取图表详情。

### PATCH /api/charts/[id]

用途：更新图表标题、配置或解释。

### DELETE /api/charts/[id]

用途：删除图表。

---

## Dashboard APIs

### GET /api/dashboards

用途：获取仪表盘列表。

### POST /api/dashboards

用途：保存仪表盘。

### GET /api/dashboards/[id]

用途：获取仪表盘详情。

### PATCH /api/dashboards/[id]

用途：更新仪表盘名称、描述或布局。
