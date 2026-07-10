# Typed Skills and Rule-Based Dashboard Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build Stage 3 by turning the current mock dashboard into deterministic typed Skills that can generate valid A2UI dashboard blocks without OpenAI.

**Architecture:** `lib/skills/` owns small typed business capabilities: schema inspection, chart planning, insight generation, dashboard block assembly, and a registry. The rule-based planner is the public deterministic fallback surface for the future Agent Runtime and API; it consumes the existing ecommerce mock data, dataset schema, and default profile, then returns controlled `A2UIBlock[]`.

**Tech Stack:** Next.js App Router, TypeScript, Tailwind CSS, ECharts, existing mock ecommerce data, existing chart aggregation and option generation.

## Global Constraints

- Do not implement Agent Runtime, API routes, OpenAI, CSV upload, Supabase, auth, persistence, or multi-agent behavior in this slice.
- AI must not directly generate executable chart code.
- Skills return structured plans and controlled application data only.
- Backend/domain code validates field names against `DatasetSummary.fields`.
- Frontend continues to render only known `A2UIBlock` union variants.
- Rule-based generation must work when `OPENAI_API_KEY` is unavailable.
- Do not start the local dev server unless explicitly requested.
- Use TypeScript contracts and lightweight checks; run `node node_modules\typescript\bin\tsc --noEmit` and `node node_modules\eslint\bin\eslint.js .` before handoff.

---

## File Structure

- Create `lib/skills/types.ts`: shared Skill names, execution context, result envelope, and per-Skill input/output types.
- Create `lib/skills/schema-skill.ts`: verifies requested fields and exposes usable dataset fields.
- Create `lib/skills/chart-skill.ts`: converts a natural-language request, profile, and schema result into deterministic `ChartPlan[]`.
- Create `lib/skills/insight-skill.ts`: computes concise management insights from orders and chart plans.
- Create `lib/skills/dashboard-skill.ts`: assembles KPI, chart, insight, and table blocks from Skill outputs.
- Create `lib/skills/rule-based-dashboard-planner.ts`: public Stage 3 fallback function for future Agent/API use.
- Create `lib/skills/registry.ts`: typed registry of callable Skills.
- Create `lib/skills/index.ts`: exports the Stage 3 Skill public API.
- Modify `types/domain-contracts.test-d.ts`: adds compile-time contracts proving each Skill can be imported and called independently.
- Modify `lib/mock/agent-lab.ts`: replaces hardcoded `mockDashboardBlocks` construction with rule-based output while keeping mock events and skill summaries for the Stage 3 UI.
- Modify `docs/process/next-actions.md`: records Stage 3 as the active implementation plan.

---

### Task 1: Skill Contracts

**Files:**
- Create: `lib/skills/types.ts`
- Modify: `types/domain-contracts.test-d.ts`

**Interfaces:**
- Consumes: `A2UIBlock`, `ChartPlan`, `DashboardPlan`, `DatasetField`, `DatasetSummary`, `EcommerceOrder`, `UserProfile`.
- Produces: `SkillName`, `SkillExecutionContext`, `SkillResult<TOutput>`, `SchemaSkillInput`, `SchemaSkillOutput`, `ChartSkillInput`, `ChartSkillOutput`, `InsightSkillInput`, `InsightSkillOutput`, `DashboardSkillInput`, `DashboardSkillOutput`.

- [ ] **Step 1: Add failing Skill contract imports**

In `types/domain-contracts.test-d.ts`, add imports that do not exist yet:

```ts
import type {
  ChartSkillOutput,
  DashboardSkillOutput,
  InsightSkillOutput,
  SchemaSkillOutput,
  SkillExecutionContext,
  SkillName,
  SkillResult,
} from "../lib/skills";
import {
  chartSkill,
  dashboardSkill,
  insightSkill,
  schemaSkill,
  skillRegistry,
} from "../lib/skills";
```

Then add contract calls near the bottom of the file:

```ts
const skillContext: SkillExecutionContext = {
  question: "帮我生成一个管理层仪表盘",
  profile: defaultUserProfile,
  dataset: ecommerceDataset,
  orders: ecommerceOrders,
};

const schemaResult = schemaSkill.run({
  dataset: ecommerceDataset,
  requestedFields: ["order_date", "sales", "profit", "region", "category"],
});

const chartResult = chartSkill.run({
  context: skillContext,
  schema: schemaResult.output,
});

const insightResult = insightSkill.run({
  context: skillContext,
  charts: chartResult.output.charts,
});

const dashboardResult = dashboardSkill.run(skillContext);

schemaResult satisfies SkillResult<SchemaSkillOutput>;
chartResult satisfies SkillResult<ChartSkillOutput>;
insightResult satisfies SkillResult<InsightSkillOutput>;
dashboardResult satisfies SkillResult<DashboardSkillOutput>;
dashboardResult.output.blocks[0] satisfies A2UIBlock;
skillRegistry.schemaSkill.name satisfies SkillName;
```

- [ ] **Step 2: Run the failing type check**

Run:

```bash
node node_modules\typescript\bin\tsc --noEmit
```

Expected: FAIL with module/export errors for `../lib/skills`.

- [ ] **Step 3: Create shared Skill types**

Create `lib/skills/types.ts`:

```ts
import type {
  A2UIBlock,
  ChartPlan,
  DashboardPlan,
  DatasetField,
  DatasetSummary,
  EcommerceOrder,
  UserProfile,
} from "@/types";

export type SkillName =
  | "schemaSkill"
  | "chartSkill"
  | "insightSkill"
  | "dashboardSkill";

export type SkillExecutionContext = {
  question: string;
  profile: UserProfile;
  dataset: DatasetSummary;
  orders: readonly EcommerceOrder[];
};

export type SkillResult<TOutput> = {
  skillName: SkillName;
  summary: string;
  output: TOutput;
};

export type SkillDefinition<TInput, TOutput> = {
  name: SkillName;
  description: string;
  run: (input: TInput) => SkillResult<TOutput>;
};

export type SchemaSkillInput = {
  dataset: DatasetSummary;
  requestedFields?: readonly DatasetField["name"][];
};

export type SchemaSkillOutput = {
  datasetId: string;
  fields: readonly DatasetField[];
  validFieldNames: readonly DatasetField["name"][];
  missingFieldNames: readonly string[];
};

export type ChartSkillInput = {
  context: SkillExecutionContext;
  schema: SchemaSkillOutput;
};

export type ChartSkillOutput = {
  plan: DashboardPlan;
  charts: readonly ChartPlan[];
};

export type InsightItem = {
  id: string;
  tone: "positive" | "neutral" | "warning";
  text: string;
};

export type InsightSkillInput = {
  context: SkillExecutionContext;
  charts: readonly ChartPlan[];
};

export type InsightSkillOutput = {
  title: string;
  items: readonly InsightItem[];
};

export type DashboardSkillInput = SkillExecutionContext;

export type DashboardSkillOutput = {
  plan: DashboardPlan;
  blocks: readonly A2UIBlock[];
  summaries: readonly string[];
};
```

- [ ] **Step 4: Create temporary public exports**

Create `lib/skills/index.ts` with type exports only:

```ts
export type {
  ChartSkillInput,
  ChartSkillOutput,
  DashboardSkillInput,
  DashboardSkillOutput,
  InsightItem,
  InsightSkillInput,
  InsightSkillOutput,
  SchemaSkillInput,
  SchemaSkillOutput,
  SkillDefinition,
  SkillExecutionContext,
  SkillName,
  SkillResult,
} from "./types";
```

- [ ] **Step 5: Run type check**

Run:

```bash
node node_modules\typescript\bin\tsc --noEmit
```

Expected: FAIL because concrete Skill exports are still missing.

---

### Task 2: Schema Skill and Registry

**Files:**
- Create: `lib/skills/schema-skill.ts`
- Create: `lib/skills/registry.ts`
- Modify: `lib/skills/index.ts`
- Modify: `types/domain-contracts.test-d.ts`

**Interfaces:**
- Consumes: `SchemaSkillInput`.
- Produces: `schemaSkill`, `skillRegistry.schemaSkill`, and `SchemaSkillOutput`.

- [ ] **Step 1: Implement `schemaSkill`**

Create `lib/skills/schema-skill.ts`:

```ts
import type { DatasetField } from "@/types";
import type { SchemaSkillInput, SchemaSkillOutput, SkillDefinition } from "./types";

function isDatasetFieldName(
  fields: readonly DatasetField[],
  value: string,
): value is DatasetField["name"] {
  return fields.some((field) => field.name === value);
}

export const schemaSkill = {
  name: "schemaSkill",
  description: "Validate requested fields against the active dataset schema.",
  run(input: SchemaSkillInput) {
    const requestedFields = input.requestedFields ?? input.dataset.fields.map((field) => field.name);
    const validFieldNames = requestedFields.filter((fieldName) =>
      isDatasetFieldName(input.dataset.fields, fieldName),
    );
    const missingFieldNames = requestedFields.filter(
      (fieldName) => !isDatasetFieldName(input.dataset.fields, fieldName),
    );

    const output: SchemaSkillOutput = {
      datasetId: input.dataset.id,
      fields: input.dataset.fields,
      validFieldNames,
      missingFieldNames,
    };

    return {
      skillName: "schemaSkill",
      summary:
        missingFieldNames.length === 0
          ? `Validated ${validFieldNames.length} dataset fields.`
          : `Validated ${validFieldNames.length} fields and rejected ${missingFieldNames.length}.`,
      output,
    };
  },
} satisfies SkillDefinition<SchemaSkillInput, SchemaSkillOutput>;
```

- [ ] **Step 2: Implement the initial registry**

Create `lib/skills/registry.ts`:

```ts
import { schemaSkill } from "./schema-skill";

export const skillRegistry = {
  schemaSkill,
} as const;
```

- [ ] **Step 3: Export the concrete Skill**

Update `lib/skills/index.ts`:

```ts
export { schemaSkill } from "./schema-skill";
export { skillRegistry } from "./registry";
export type {
  ChartSkillInput,
  ChartSkillOutput,
  DashboardSkillInput,
  DashboardSkillOutput,
  InsightItem,
  InsightSkillInput,
  InsightSkillOutput,
  SchemaSkillInput,
  SchemaSkillOutput,
  SkillDefinition,
  SkillExecutionContext,
  SkillName,
  SkillResult,
} from "./types";
```

- [ ] **Step 4: Add missing-field contract**

In `types/domain-contracts.test-d.ts`, add:

```ts
const schemaMissingResult = schemaSkill.run({
  dataset: ecommerceDataset,
  requestedFields: ["sales", "profit", "not_a_real_field" as never],
});

schemaMissingResult.output.missingFieldNames[0] satisfies string;
```

- [ ] **Step 5: Run type check**

Run:

```bash
node node_modules\typescript\bin\tsc --noEmit
```

Expected: FAIL only because `chartSkill`, `insightSkill`, and `dashboardSkill` exports are still missing.

---

### Task 3: Chart and Insight Skills

**Files:**
- Create: `lib/skills/chart-skill.ts`
- Create: `lib/skills/insight-skill.ts`
- Modify: `lib/skills/registry.ts`
- Modify: `lib/skills/index.ts`

**Interfaces:**
- Consumes: `ChartSkillInput`, `InsightSkillInput`, `SkillExecutionContext`, and validated schema output.
- Produces: deterministic `DashboardPlan`, `ChartPlan[]`, and insight items.

- [ ] **Step 1: Implement field guard helpers inside `chart-skill.ts`**

Create `lib/skills/chart-skill.ts`:

```ts
import type { ChartPlan, DashboardPlan, DatasetField } from "@/types";
import type { ChartSkillInput, ChartSkillOutput, SkillDefinition } from "./types";

function hasField(fields: readonly DatasetField["name"][], fieldName: DatasetField["name"]) {
  return fields.includes(fieldName);
}

function requireField(fields: readonly DatasetField["name"][], fieldName: DatasetField["name"]) {
  if (!hasField(fields, fieldName)) {
    throw new Error(`Dataset field is unavailable: ${fieldName}`);
  }
}
```

- [ ] **Step 2: Add deterministic chart plan builder**

Append to `lib/skills/chart-skill.ts`:

```ts
function buildManagementCharts(validFieldNames: readonly DatasetField["name"][]): readonly ChartPlan[] {
  requireField(validFieldNames, "order_date");
  requireField(validFieldNames, "sales");
  requireField(validFieldNames, "profit");
  requireField(validFieldNames, "category");
  requireField(validFieldNames, "region");

  return [
    {
      title: "月度销售趋势",
      chartType: "line",
      dimension: {
        field: "order_date",
        label: "订单月份",
        timeGroup: "month",
      },
      metrics: [
        {
          field: "sales",
          aggregation: "sum",
          label: "销售额",
        },
      ],
      reason: "管理层仪表盘需要优先展示销售增长趋势。",
    },
    {
      title: "品类销售额",
      chartType: "bar",
      dimension: {
        field: "category",
        label: "品类",
      },
      metrics: [
        {
          field: "sales",
          aggregation: "sum",
          label: "销售额",
        },
      ],
      reason: "品类对比可以帮助识别主要收入来源。",
      sort: {
        field: "sales",
        direction: "desc",
      },
    },
    {
      title: "区域销售额",
      chartType: "pie",
      dimension: {
        field: "region",
        label: "区域",
      },
      metrics: [
        {
          field: "sales",
          aggregation: "sum",
          label: "销售额",
        },
      ],
      reason: "区域占比可以解释收入来源分布。",
    },
    {
      title: "品类利润表现",
      chartType: "bar",
      dimension: {
        field: "category",
        label: "品类",
      },
      metrics: [
        {
          field: "profit",
          aggregation: "sum",
          label: "利润",
        },
      ],
      reason: "利润视角可以补充销售额表现，避免只看收入。",
      sort: {
        field: "profit",
        direction: "desc",
      },
    },
  ];
}
```

- [ ] **Step 3: Export `chartSkill`**

Append to `lib/skills/chart-skill.ts`:

```ts
export const chartSkill = {
  name: "chartSkill",
  description: "Create deterministic chart plans from the request, profile, and schema.",
  run(input: ChartSkillInput) {
    const charts = buildManagementCharts(input.schema.validFieldNames);
    const plan: DashboardPlan = {
      intent: "generate_dashboard",
      dashboardTitle: "电商经营管理仪表盘",
      charts,
      summaryGoal: `${input.context.profile.role}需要快速理解销售增长、利润质量和区域表现。`,
    };

    const output: ChartSkillOutput = {
      plan,
      charts,
    };

    return {
      skillName: "chartSkill",
      summary: `Created ${charts.length} validated chart plans.`,
      output,
    };
  },
} satisfies SkillDefinition<ChartSkillInput, ChartSkillOutput>;
```

- [ ] **Step 4: Implement insight calculations**

Create `lib/skills/insight-skill.ts`:

```ts
import type { EcommerceOrder } from "@/types";
import type { InsightSkillInput, InsightSkillOutput, SkillDefinition } from "./types";

type GroupTotal = {
  name: string;
  sales: number;
  profit: number;
};

function sumOrders(orders: readonly EcommerceOrder[], field: "sales" | "profit" | "quantity") {
  return orders.reduce((total, order) => total + order[field], 0);
}

function groupByCategory(orders: readonly EcommerceOrder[]) {
  const groups = new Map<string, GroupTotal>();

  for (const order of orders) {
    const current = groups.get(order.category) ?? {
      name: order.category,
      sales: 0,
      profit: 0,
    };

    current.sales += order.sales;
    current.profit += order.profit;
    groups.set(order.category, current);
  }

  return Array.from(groups.values());
}

function groupSalesByRegion(orders: readonly EcommerceOrder[]) {
  const groups = new Map<string, number>();

  for (const order of orders) {
    groups.set(order.region, (groups.get(order.region) ?? 0) + order.sales);
  }

  return Array.from(groups.entries())
    .map(([name, sales]) => ({ name, sales }))
    .sort((left, right) => right.sales - left.sales);
}
```

- [ ] **Step 5: Export `insightSkill`**

Append to `lib/skills/insight-skill.ts`:

```ts
export const insightSkill = {
  name: "insightSkill",
  description: "Compute concise management insights from deterministic ecommerce data.",
  run(input: InsightSkillInput) {
    const totalSales = sumOrders(input.context.orders, "sales");
    const totalProfit = sumOrders(input.context.orders, "profit");
    const categoryGroups = groupByCategory(input.context.orders);
    const topCategory = [...categoryGroups].sort((left, right) => right.sales - left.sales)[0];
    const lowestMarginCategory = [...categoryGroups].sort(
      (left, right) => left.profit / left.sales - right.profit / right.sales,
    )[0];
    const topRegion = groupSalesByRegion(input.context.orders)[0];
    const profitMargin = totalProfit / totalSales;

    const output: InsightSkillOutput = {
      title: "AI 洞察",
      items: [
        {
          id: "insight-top-category",
          tone: "positive",
          text: `${topCategory.name}是销售额最高的品类，适合作为增长复盘重点。`,
        },
        {
          id: "insight-top-region",
          tone: "neutral",
          text: `${topRegion.name}区域销售额领先，需要继续观察区域集中度。`,
        },
        {
          id: "insight-margin-watch",
          tone: "warning",
          text: `${lowestMarginCategory.name}利润率低于其他品类，建议检查折扣和成本结构。`,
        },
      ],
    };

    return {
      skillName: "insightSkill",
      summary: `Computed ${output.items.length} insights with ${(profitMargin * 100).toFixed(1)}% total margin.`,
      output,
    };
  },
} satisfies SkillDefinition<InsightSkillInput, InsightSkillOutput>;
```

- [ ] **Step 6: Export and register chart/insight Skills**

Update `lib/skills/registry.ts`:

```ts
import { chartSkill } from "./chart-skill";
import { insightSkill } from "./insight-skill";
import { schemaSkill } from "./schema-skill";

export const skillRegistry = {
  schemaSkill,
  chartSkill,
  insightSkill,
} as const;
```

Update `lib/skills/index.ts`:

```ts
export { chartSkill } from "./chart-skill";
export { insightSkill } from "./insight-skill";
export { schemaSkill } from "./schema-skill";
export { skillRegistry } from "./registry";
export type {
  ChartSkillInput,
  ChartSkillOutput,
  DashboardSkillInput,
  DashboardSkillOutput,
  InsightItem,
  InsightSkillInput,
  InsightSkillOutput,
  SchemaSkillInput,
  SchemaSkillOutput,
  SkillDefinition,
  SkillExecutionContext,
  SkillName,
  SkillResult,
} from "./types";
```

- [ ] **Step 7: Run type check**

Run:

```bash
node node_modules\typescript\bin\tsc --noEmit
```

Expected: FAIL only because `dashboardSkill` is still missing.

---

### Task 4: Dashboard Skill and Rule-Based Planner

**Files:**
- Create: `lib/skills/dashboard-skill.ts`
- Create: `lib/skills/rule-based-dashboard-planner.ts`
- Modify: `lib/skills/registry.ts`
- Modify: `lib/skills/index.ts`
- Modify: `lib/mock/agent-lab.ts`
- Modify: `types/domain-contracts.test-d.ts`

**Interfaces:**
- Consumes: `DashboardSkillInput`.
- Produces: `dashboardSkill`, `createRuleBasedDashboard`, deterministic `DashboardSkillOutput`, and `A2UIBlock[]`.

- [ ] **Step 1: Implement KPI and table helpers**

Create `lib/skills/dashboard-skill.ts`:

```ts
import type { A2UIBlock, EcommerceOrder } from "@/types";
import { chartSkill } from "./chart-skill";
import { insightSkill } from "./insight-skill";
import { schemaSkill } from "./schema-skill";
import type { DashboardSkillInput, DashboardSkillOutput, SkillDefinition } from "./types";

function formatCurrency(value: number) {
  return `¥${(value / 10000).toFixed(1)}万`;
}

function sumOrders(orders: readonly EcommerceOrder[], field: "sales" | "profit" | "quantity") {
  return orders.reduce((total, order) => total + order[field], 0);
}

function buildKpiBlocks(orders: readonly EcommerceOrder[]): readonly A2UIBlock[] {
  const totalSales = sumOrders(orders, "sales");
  const totalProfit = sumOrders(orders, "profit");
  const totalQuantity = sumOrders(orders, "quantity");

  return [
    {
      id: "kpi-sales",
      type: "kpi",
      title: "销售总额",
      value: totalSales,
      formattedValue: formatCurrency(totalSales),
      trend: {
        direction: "up",
        label: "全年增长",
      },
    },
    {
      id: "kpi-profit",
      type: "kpi",
      title: "利润总额",
      value: totalProfit,
      formattedValue: formatCurrency(totalProfit),
      trend: {
        direction: "up",
        label: "利润为正",
      },
    },
    {
      id: "kpi-quantity",
      type: "kpi",
      title: "销售数量",
      value: totalQuantity,
      formattedValue: totalQuantity.toLocaleString("zh-CN"),
      trend: {
        direction: "flat",
        label: "订单样本",
      },
    },
  ];
}
```

- [ ] **Step 2: Add top category table helper**

Append to `lib/skills/dashboard-skill.ts`:

```ts
function buildTopCategoryRows(orders: readonly EcommerceOrder[]) {
  const groups = new Map<string, { category: string; sales: number; profit: number }>();

  for (const order of orders) {
    const current = groups.get(order.category) ?? {
      category: order.category,
      sales: 0,
      profit: 0,
    };

    current.sales += order.sales;
    current.profit += order.profit;
    groups.set(order.category, current);
  }

  return Array.from(groups.values())
    .sort((left, right) => right.sales - left.sales)
    .slice(0, 5)
    .map((row) => ({
      品类: row.category,
      销售额: formatCurrency(row.sales),
      利润: formatCurrency(row.profit),
      利润率: `${((row.profit / row.sales) * 100).toFixed(1)}%`,
    }));
}
```

- [ ] **Step 3: Export `dashboardSkill`**

Append to `lib/skills/dashboard-skill.ts`:

```ts
export const dashboardSkill = {
  name: "dashboardSkill",
  description: "Assemble deterministic A2UI dashboard blocks from typed Skill outputs.",
  run(input: DashboardSkillInput) {
    const schemaResult = schemaSkill.run({
      dataset: input.dataset,
      requestedFields: ["order_date", "sales", "profit", "quantity", "category", "region"],
    });
    const chartResult = chartSkill.run({
      context: input,
      schema: schemaResult.output,
    });
    const insightResult = insightSkill.run({
      context: input,
      charts: chartResult.output.charts,
    });

    const chartBlocks: readonly A2UIBlock[] = chartResult.output.charts.map((chart) => ({
      id: `chart-${chart.title}`,
      type: "chart",
      title: chart.title,
      chartType: chart.chartType === "pie" ? "pie" : chart.chartType === "bar" ? "bar" : "line",
      plan: chart,
      summary: chart.reason,
    }));

    const blocks: readonly A2UIBlock[] = [
      ...buildKpiBlocks(input.orders),
      ...chartBlocks,
      {
        id: "insight-management-summary",
        type: "insight",
        title: insightResult.output.title,
        items: insightResult.output.items,
      },
      {
        id: "table-top-categories",
        type: "table",
        title: "品类经营表现",
        columns: ["品类", "销售额", "利润", "利润率"],
        rows: buildTopCategoryRows(input.orders),
      },
    ];

    const output: DashboardSkillOutput = {
      plan: chartResult.output.plan,
      blocks,
      summaries: [schemaResult.summary, chartResult.summary, insightResult.summary],
    };

    return {
      skillName: "dashboardSkill",
      summary: `Generated ${blocks.length} controlled A2UI blocks.`,
      output,
    };
  },
} satisfies SkillDefinition<DashboardSkillInput, DashboardSkillOutput>;
```

- [ ] **Step 4: Add rule-based planner facade**

Create `lib/skills/rule-based-dashboard-planner.ts`:

```ts
import type { A2UIBlock, DatasetSummary, EcommerceOrder, UserProfile } from "@/types";
import { dashboardSkill } from "./dashboard-skill";

export type RuleBasedDashboardPlannerInput = {
  question: string;
  profile: UserProfile;
  dataset: DatasetSummary;
  orders: readonly EcommerceOrder[];
};

export type RuleBasedDashboardPlannerOutput = {
  blocks: readonly A2UIBlock[];
  summaries: readonly string[];
};

export function createRuleBasedDashboard(
  input: RuleBasedDashboardPlannerInput,
): RuleBasedDashboardPlannerOutput {
  const result = dashboardSkill.run(input);

  return {
    blocks: result.output.blocks,
    summaries: result.output.summaries,
  };
}
```

- [ ] **Step 5: Export and register dashboard Skill**

Update `lib/skills/registry.ts`:

```ts
import { chartSkill } from "./chart-skill";
import { dashboardSkill } from "./dashboard-skill";
import { insightSkill } from "./insight-skill";
import { schemaSkill } from "./schema-skill";

export const skillRegistry = {
  schemaSkill,
  chartSkill,
  insightSkill,
  dashboardSkill,
} as const;
```

Update `lib/skills/index.ts`:

```ts
export { chartSkill } from "./chart-skill";
export { dashboardSkill } from "./dashboard-skill";
export { insightSkill } from "./insight-skill";
export { createRuleBasedDashboard } from "./rule-based-dashboard-planner";
export type {
  RuleBasedDashboardPlannerInput,
  RuleBasedDashboardPlannerOutput,
} from "./rule-based-dashboard-planner";
export { schemaSkill } from "./schema-skill";
export { skillRegistry } from "./registry";
export type {
  ChartSkillInput,
  ChartSkillOutput,
  DashboardSkillInput,
  DashboardSkillOutput,
  InsightItem,
  InsightSkillInput,
  InsightSkillOutput,
  SchemaSkillInput,
  SchemaSkillOutput,
  SkillDefinition,
  SkillExecutionContext,
  SkillName,
  SkillResult,
} from "./types";
```

- [ ] **Step 6: Replace hardcoded dashboard blocks with rule-based output**

In `lib/mock/agent-lab.ts`, keep `mockSkillSummaries`, `mockAgentEvents`, and `mockActionTrace`, remove the local hardcoded `ChartPlan` constants and `mockDashboardBlocks` array, then add imports:

```ts
import { createRuleBasedDashboard } from "@/lib/skills";
import { ecommerceDataset, ecommerceOrders } from "@/lib/mock/ecommerce";
import { defaultUserProfile } from "@/lib/profile";
```

Add:

```ts
const ruleBasedDashboard = createRuleBasedDashboard({
  question: "帮我分析这份电商销售数据，生成一个管理层仪表盘",
  profile: defaultUserProfile,
  dataset: ecommerceDataset,
  orders: ecommerceOrders,
});

export const mockDashboardBlocks = ruleBasedDashboard.blocks;
```

- [ ] **Step 7: Add planner contract**

In `types/domain-contracts.test-d.ts`, add import:

```ts
import { createRuleBasedDashboard } from "../lib/skills";
```

Add contract:

```ts
const ruleBasedDashboard = createRuleBasedDashboard(skillContext);

ruleBasedDashboard.blocks[0] satisfies A2UIBlock;
ruleBasedDashboard.summaries[0] satisfies string;
skillRegistry.dashboardSkill.name satisfies SkillName;
```

- [ ] **Step 8: Run type check**

Run:

```bash
node node_modules\typescript\bin\tsc --noEmit
```

Expected: PASS.

---

### Task 5: Stage 3 Documentation and Verification

**Files:**
- Modify: `docs/process/next-actions.md`
- Optional Modify: `docs/product/roadmap.md` only if Stage 3 task wording changes during implementation.

**Interfaces:**
- Consumes: Stage 3 implementation state.
- Produces: documentation that points future agents to this plan and keeps the project boundary clear.

- [ ] **Step 1: Update current next actions**

In `docs/process/next-actions.md`, add a Stage 3 section after the completed Stage 2 notes:

```md
## 7. 阶段 3：Typed Skills 与规则式 Dashboard

任务：

- [ ] 按 `docs/superpowers/plans/2026-07-10-typed-skills-rule-based-dashboard.md` 执行；
- [ ] 创建 `lib/skills` 目录和 Skill 契约；
- [ ] 实现 `schemaSkill`、`chartSkill`、`insightSkill` 和 `dashboardSkill`；
- [ ] 创建 `skillRegistry`；
- [ ] 用 rule-based planner 生成受控 A2UI Blocks；
- [ ] 保持 OpenAI、Runtime、API 和部署工作在后续阶段。
```

- [ ] **Step 2: Run TypeScript verification**

Run:

```bash
node node_modules\typescript\bin\tsc --noEmit
```

Expected: PASS.

- [ ] **Step 3: Run lint verification**

Run:

```bash
node node_modules\eslint\bin\eslint.js .
```

Expected: PASS.

- [ ] **Step 4: Review the diff**

Run:

```bash
git diff -- docs/process/next-actions.md lib/skills types/domain-contracts.test-d.ts lib/mock/agent-lab.ts
```

Expected: diff includes only Stage 3 Skill/planner work and the next-actions update.

- [ ] **Step 5: Commit the Stage 3 implementation**

Run:

```bash
git add lib/skills types/domain-contracts.test-d.ts lib/mock/agent-lab.ts docs/process/next-actions.md
git commit -m "feat: add typed dashboard skills"
```

Expected: commit succeeds with Stage 3 implementation only.

## Self-Review

- This plan implements Stage 3 only: typed Skills and deterministic dashboard block generation.
- It does not add Agent Runtime, API routes, OpenAI, CSV upload, Supabase, auth, persistence, deployment, or multi-agent behavior.
- Every public Skill has typed input and output.
- The rule-based planner returns `A2UIBlock[]`, not React code or executable chart code.
- Chart rendering remains handled by the existing `components/a2ui` and `components/chart` layers.
- The future Stage 4 Runtime can call `dashboardSkill.run(...)` or `createRuleBasedDashboard(...)` without depending on UI components.
