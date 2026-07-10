import type { EChartsOption } from "echarts";
import type { A2UIBlock, ChartPlan, EcommerceOrder } from "@/types";
import { buildChartDataset } from "./aggregate";

export type DashboardChartOption = {
  blockId: string;
  title: string;
  option: EChartsOption;
};

export type ChartOptionViewport = "wide" | "compact";

export type ChartOptionBuildConfig = {
  viewport?: ChartOptionViewport;
};

const palette = ["#4f46e5", "#06b6d4", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];

function baseTextStyle() {
  return {
    fontFamily:
      "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif",
    color: "#475569",
  };
}

export function buildEChartsOption(
  plan: ChartPlan,
  orders: readonly EcommerceOrder[],
  config: ChartOptionBuildConfig = {},
): EChartsOption {
  const dataset = buildChartDataset(plan, orders);
  const viewport = config.viewport ?? "wide";

  if (plan.chartType === "pie") {
    const isCompact = viewport === "compact";

    return {
      color: palette,
      tooltip: {
        trigger: "item",
      },
      legend: {
        bottom: isCompact ? 4 : 0,
        left: "center",
        itemWidth: isCompact ? 12 : 14,
        itemHeight: isCompact ? 8 : 10,
        textStyle: baseTextStyle(),
      },
      series: [
        {
          name: dataset.metricLabel,
          type: "pie",
          radius: isCompact ? ["34%", "56%"] : ["42%", "68%"],
          center: isCompact ? ["50%", "36%"] : ["50%", "42%"],
          data: dataset.rows,
          label: {
            show: !isCompact,
            color: "#475569",
            formatter: "{b}",
          },
          labelLine: {
            show: !isCompact,
          },
        },
      ],
    };
  }

  return {
    color: palette,
    grid: {
      top: 24,
      right: 16,
      bottom: 36,
      left: 52,
    },
    tooltip: {
      trigger: "axis",
    },
    xAxis: {
      type: "category",
      data: dataset.rows.map((row) => row.name),
      axisLabel: {
        color: "#64748b",
      },
      axisLine: {
        lineStyle: {
          color: "#cbd5e1",
        },
      },
    },
    yAxis: {
      type: "value",
      axisLabel: {
        color: "#64748b",
      },
      splitLine: {
        lineStyle: {
          color: "#e2e8f0",
        },
      },
    },
    series: [
      {
        name: dataset.metricLabel,
        type: plan.chartType === "line" ? "line" : "bar",
        data: dataset.rows.map((row) => row.value),
        smooth: plan.chartType === "line",
        areaStyle:
          plan.chartType === "line"
            ? {
                opacity: 0.12,
              }
            : undefined,
        barMaxWidth: plan.chartType === "bar" ? 34 : undefined,
      },
    ],
  };
}

export function createDashboardChartOptions(
  blocks: readonly A2UIBlock[],
  orders: readonly EcommerceOrder[],
): DashboardChartOption[] {
  return blocks
    .filter((block): block is Extract<A2UIBlock, { type: "chart" }> => block.type === "chart")
    .map((block) => ({
      blockId: block.id,
      title: block.title,
      option: buildEChartsOption(block.plan, orders),
    }));
}
