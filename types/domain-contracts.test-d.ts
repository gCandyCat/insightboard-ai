import type {
  A2UIBlock,
  AgentEvent,
  DatasetField,
  EcommerceOrder,
  UserProfile,
} from "./index";
import {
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

order.order_date satisfies string;
field.name satisfies keyof EcommerceOrder;
profile.preferences.primaryMetrics satisfies readonly string[];
event.type satisfies AgentEvent["type"];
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
