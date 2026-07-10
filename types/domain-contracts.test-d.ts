import type {
  A2UIBlock,
  ActionTraceStep,
  AgentEvent,
  AgentRunRequest,
  AgentRunResponse,
  DatasetField,
  EcommerceOrder,
  UserProfile,
} from "./index";
import {
  ecommerceDataset,
  ecommerceDatasetSchema,
  ecommerceOrders,
} from "../lib/mock/ecommerce";
import {
  mockAgentEvents,
  mockDashboardBlocks,
  mockSkillSummaries,
} from "../lib/mock/agent-lab";
import { defaultUserProfile } from "../lib/profile";
import type {
  A2UIRendererProps,
  ChartBlockViewProps,
  InsightBlockViewProps,
  KpiBlockViewProps,
  TableBlockViewProps,
} from "../components/a2ui";
import type { EChartProps } from "../components/chart";
import {
  buildChartDataset,
  buildEChartsOption,
  createDashboardChartOptions,
} from "../lib/chart";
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
  createRuleBasedDashboard,
  dashboardSkill,
  insightSkill,
  schemaSkill,
  skillRegistry,
} from "../lib/skills";
import { runBIAnalystAgent } from "../lib/agent";
import { createAgentRuntime } from "../lib/runtime";

const order: EcommerceOrder = ecommerceOrders[0];
const field: DatasetField = ecommerceDatasetSchema[0];
const profile: UserProfile = defaultUserProfile;

const event: AgentEvent = {
  id: "event-test",
  type: "agent_started",
  title: "Agent started",
  summary: "Runtime context initialized.",
  timestamp: "2026-07-08T00:00:00.000Z",
};

const agentRunRequest: AgentRunRequest = {
  question: "帮我分析这份电商销售数据，生成一个管理层仪表盘",
};

const block: A2UIBlock = {
  id: "kpi-test",
  type: "kpi",
  title: "Sales",
  value: 1280000,
  formattedValue: "¥128万",
  trend: {
    direction: "up",
    label: "+12.4%",
  },
};

const agentRunResponse: AgentRunResponse = {
  runId: "run-test",
  status: "completed",
  events: [event],
  trace: [],
  blocks: [block],
};

order.order_date satisfies string;
field.name satisfies keyof EcommerceOrder;
profile.preferences.primaryMetrics satisfies readonly string[];
event.type satisfies AgentEvent["type"];
agentRunRequest.question satisfies string;
agentRunResponse.status satisfies "completed" | "failed";
agentRunResponse.events[0] satisfies AgentEvent;
agentRunResponse.blocks[0] satisfies A2UIBlock;
block.type satisfies A2UIBlock["type"];

ecommerceOrders.length satisfies number;
ecommerceDatasetSchema.length satisfies number;
mockAgentEvents[0] satisfies AgentEvent;
mockDashboardBlocks[0] satisfies A2UIBlock;
mockSkillSummaries[0].name satisfies string;

const rendererProps: A2UIRendererProps = {
  blocks: mockDashboardBlocks,
};

const kpiViewProps: KpiBlockViewProps = {
  block,
};

const chartViewProps: ChartBlockViewProps = {
  block: {
    id: "chart-test",
    type: "chart",
    title: "Sales trend",
    chartType: "line",
    plan: {
      title: "Sales trend",
      chartType: "line",
      dimension: {
        field: "order_date",
        timeGroup: "month",
      },
      metrics: [
        {
          field: "sales",
          aggregation: "sum",
        },
      ],
      reason: "Trend requests should use a line chart.",
    },
  },
};

const insightViewProps: InsightBlockViewProps = {
  block: {
    id: "insight-test",
    type: "insight",
    title: "Insight",
    items: [
      {
        id: "insight-item-test",
        tone: "positive",
        text: "Sales increased.",
      },
    ],
  },
};

const tableViewProps: TableBlockViewProps = {
  block: {
    id: "table-test",
    type: "table",
    title: "Rows",
    columns: ["category", "sales"],
    rows: [
      {
        category: "电子产品",
        sales: 128000,
      },
    ],
  },
};

rendererProps.blocks satisfies readonly A2UIBlock[];
kpiViewProps.block.type satisfies "kpi";
chartViewProps.block.type satisfies "chart";
insightViewProps.block.type satisfies "insight";
tableViewProps.block.type satisfies "table";

const chartDataset = buildChartDataset(chartViewProps.block.plan, ecommerceOrders);
const chartOption = buildEChartsOption(chartViewProps.block.plan, ecommerceOrders);
const compactChartOption = buildEChartsOption(
  chartViewProps.block.plan,
  ecommerceOrders,
  { viewport: "compact" },
);
const dashboardChartOptions = createDashboardChartOptions(mockDashboardBlocks, ecommerceOrders);

const echartProps: EChartProps = {
  option: chartOption,
  height: 224,
};

chartDataset.rows[0].name satisfies string;
chartDataset.rows[0].value satisfies number;
dashboardChartOptions[0].option satisfies typeof chartOption;
compactChartOption satisfies typeof chartOption;
echartProps.height satisfies number;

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

const schemaMissingResult = schemaSkill.run({
  dataset: ecommerceDataset,
  requestedFields: ["sales", "profit", "not_a_real_field" as never],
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
const ruleBasedDashboard = createRuleBasedDashboard(skillContext);
const runtime = createAgentRuntime("run-test");
const runtimeEvent = runtime.recordEvent({
  type: "agent_started",
  title: "agent_started",
  summary: "Runtime context initialized.",
  label: "事件",
});
runtime.recordTrace({
  action: "初始化运行上下文",
  rationale: "使用默认用户画像和内置电商数据作为演示输入。",
  observation: "已加载 mock ecommerce dataset。",
});

runtime.runTool("schemaSkill", "检查字段与语义类型", () => schemaResult);

const agentRun = runBIAnalystAgent(agentRunRequest);

schemaResult satisfies SkillResult<SchemaSkillOutput>;
schemaMissingResult.output.missingFieldNames[0] satisfies string;
chartResult satisfies SkillResult<ChartSkillOutput>;
insightResult satisfies SkillResult<InsightSkillOutput>;
dashboardResult satisfies SkillResult<DashboardSkillOutput>;
dashboardResult.output.blocks[0] satisfies A2UIBlock;
ruleBasedDashboard.blocks[0] satisfies A2UIBlock;
ruleBasedDashboard.summaries[0] satisfies string;
runtime.runId satisfies string;
runtimeEvent satisfies AgentEvent;
runtime.getEvents()[0] satisfies AgentEvent;
runtime.getTrace()[0] satisfies ActionTraceStep;
agentRun.status satisfies "completed" | "failed";
agentRun.events[0] satisfies AgentEvent;
agentRun.blocks[0] satisfies A2UIBlock;
skillRegistry.schemaSkill.name satisfies SkillName;
skillRegistry.dashboardSkill.name satisfies SkillName;
