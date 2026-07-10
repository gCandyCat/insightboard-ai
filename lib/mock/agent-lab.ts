import type { A2UIBlock, ActionTraceStep, AgentEvent, ChartPlan } from "@/types";

export type SkillSummary = {
  name: "schemaSkill" | "chartSkill" | "dashboardSkill" | "insightSkill";
  description: string;
  tone: "cyan" | "violet" | "indigo" | "emerald";
  status: "就绪";
};

export const mockSkillSummaries = [
  {
    name: "schemaSkill",
    description: "检查字段与语义类型",
    tone: "cyan",
    status: "就绪",
  },
  {
    name: "chartSkill",
    description: "生成受控图表计划",
    tone: "violet",
    status: "就绪",
  },
  {
    name: "dashboardSkill",
    description: "组织仪表盘区块",
    tone: "indigo",
    status: "就绪",
  },
  {
    name: "insightSkill",
    description: "提炼管理层洞察",
    tone: "emerald",
    status: "就绪",
  },
] as const satisfies readonly SkillSummary[];

export const mockAgentEvents = [
  {
    id: "evt-001",
    type: "agent_started",
    title: "agent_started",
    summary: "运行上下文已初始化",
    timestamp: "2026-07-08T09:00:00.000Z",
    label: "事件",
  },
  {
    id: "evt-002",
    type: "thinking",
    title: "thinking",
    summary: "正在规划管理层仪表盘",
    timestamp: "2026-07-08T09:00:00.150Z",
    label: "计划",
  },
  {
    id: "evt-003",
    type: "tool_call",
    title: "tool_call: schemaSkill",
    summary: "正在检查字段与语义类型",
    timestamp: "2026-07-08T09:00:00.278Z",
    label: "工具调用",
    metadata: {
      toolName: "schemaSkill",
    },
  },
  {
    id: "evt-004",
    type: "tool_result",
    title: "tool_result",
    summary: "已发现 7 个有效字段",
    timestamp: "2026-07-08T09:00:00.421Z",
    label: "观察",
  },
  {
    id: "evt-005",
    type: "tool_call",
    title: "tool_call: dashboardSkill",
    summary: "正在构建结构化仪表盘计划",
    timestamp: "2026-07-08T09:00:00.706Z",
    label: "工具调用",
    metadata: {
      toolName: "dashboardSkill",
    },
  },
  {
    id: "evt-006",
    type: "dashboard_ready",
    title: "dashboard_ready",
    summary: "已验证的 A2UI 区块已就绪",
    timestamp: "2026-07-08T09:00:01.024Z",
    label: "输出",
  },
] as const satisfies readonly AgentEvent[];

export const mockActionTrace = [
  {
    id: "trace-001",
    order: 1,
    action: "初始化运行上下文",
    rationale: "使用默认用户画像和内置电商数据作为演示输入。",
    observation: "已加载 founder profile 和 ecommerce_orders schema。",
  },
  {
    id: "trace-002",
    order: 2,
    action: "检查数据字段",
    rationale: "生成计划前先确认可用字段，避免引用不存在的列。",
    observation: "7 个字段均可用于当前 Agent Lab。",
    toolName: "schemaSkill",
  },
  {
    id: "trace-003",
    order: 3,
    action: "组织仪表盘区块",
    rationale: "管理层视角优先展示销售、利润、订单量、趋势和经营洞察。",
    observation: "输出 7 个受控 A2UI 区块。",
    toolName: "dashboardSkill",
  },
] as const satisfies readonly ActionTraceStep[];

const monthlySalesTrendPlan = {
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
  reason: "用户需要管理层仪表盘，折线图适合展示销售增长趋势。",
} as const satisfies ChartPlan;

const categorySalesPlan = {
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
  reason: "柱状图适合比较不同商品品类的销售贡献。",
  sort: {
    field: "sales",
    direction: "desc",
  },
} as const satisfies ChartPlan;

const regionSalesPlan = {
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
  reason: "饼图适合快速展示不同区域的销售占比。",
} as const satisfies ChartPlan;

export const mockDashboardBlocks: readonly A2UIBlock[] = [
  {
    id: "kpi-sales",
    type: "kpi",
    title: "销售总额",
    value: 1280000,
    formattedValue: "¥128万",
    trend: {
      direction: "up",
      label: "+12.4%",
    },
  },
  {
    id: "kpi-profit",
    type: "kpi",
    title: "利润总额",
    value: 246000,
    formattedValue: "¥24.6万",
    trend: {
      direction: "up",
      label: "+8.7%",
    },
  },
  {
    id: "kpi-orders",
    type: "kpi",
    title: "订单数",
    value: 4862,
    formattedValue: "4,862",
    trend: {
      direction: "up",
      label: "+5.2%",
    },
  },
  {
    id: "chart-monthly-sales",
    type: "chart",
    title: "月度销售趋势",
    chartType: "line",
    plan: monthlySalesTrendPlan,
    summary: "+18.6% 同比",
  },
  {
    id: "chart-category-sales",
    type: "chart",
    title: "品类销售额",
    chartType: "bar",
    plan: categorySalesPlan,
  },
  {
    id: "chart-region-sales",
    type: "chart",
    title: "区域销售额",
    chartType: "pie",
    plan: regionSalesPlan,
  },
  {
    id: "insight-management-summary",
    type: "insight",
    title: "AI 洞察",
    items: [
      {
        id: "insight-electronics",
        tone: "positive",
        text: "电子产品销售额领先，环比增长 18%。",
      },
      {
        id: "insight-east",
        tone: "neutral",
        text: "华东区域贡献了总销售额的 40%。",
      },
      {
        id: "insight-apparel-margin",
        tone: "warning",
        text: "服饰品类利润率有所下降，建议检查折扣力度。",
      },
    ],
  },
];
