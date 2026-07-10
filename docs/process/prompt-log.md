# Prompt Log

记录 Prompt 和 Schema 的迭代。Prompt 是 AI 项目的工程资产。

---

## dashboard-planner prompt v0

### 目标

把用户自然语言、User Profile 和内置 Dataset Schema 转换成结构化 dashboard plan。

### 输入

- 用户问题；
- 经过约束的 User Profile；
- Dataset Schema；
- 支持的图表、聚合方式和 UI Block 类型。

### 输出

```ts
{
  intent: string;
  dashboardTitle: string;
  charts: ChartPlan[];
  insightFocus: string[];
}
```

### 当前约束

- 只能使用 Dataset Schema 中存在的字段；
- 不生成 React、ECharts option、SQL 或其他可执行代码；
- 不输出私有思维过程；
- 只为图表选择提供简短理由；
- 输出失败时由规则式 planner 返回相同结构。

---

## generate-chart prompt v0

### 目标

把用户自然语言问题转换成结构化 chart plan。

### 输入

- 用户问题
- 数据集字段 schema
- 支持的图表类型
- 支持的聚合方式

### 约束

- 只能使用 datasetSchema 中存在的字段；
- 不允许编造字段；
- 不返回 SQL；
- 不返回 ECharts option；
- 只返回结构化 JSON；
- 需要说明选择图表类型的原因。

### 初始 Prompt 草稿

```txt
你是一个 BI 数据分析助手。
你的任务是根据用户问题和数据集字段，生成一个结构化图表计划。

要求：
1. 只能使用 datasetSchema 中存在的字段。
2. 不允许编造字段。
3. 不要返回 SQL。
4. 不要返回 ECharts option。
5. chartType 只能是 line、bar、pie、kpi、table。
6. aggregation 只能是 sum、avg、count、min、max。
7. 返回结果必须符合给定 JSON Schema。
8. 给出选择该图表类型的原因。
```

---

## 已知风险

- 模型可能引用不存在字段；
- 模型可能把中文业务词映射错；
- 模型可能选择不合适的图表；
- 模型可能忘记必要字段；
- 模型可能无法处理模糊问题。

---

## 改进方向

- 给字段增加 description；
- 增加字段别名；
- 增加图表推荐规则；
- 增加 few-shot examples；
- 后端增加校验和 fallback。
- 对齐 OpenAI planner 与 rule-based planner 的输出契约；
- 测试不同 Profile 是否只改变分析重点，而不会绕过字段和安全约束。
