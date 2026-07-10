import type { Aggregation, ChartPlan, EcommerceOrder } from "@/types";

export type ChartDatasetRow = {
  name: string;
  value: number;
};

export type ChartDataset = {
  title: string;
  chartType: ChartPlan["chartType"];
  metricLabel: string;
  rows: ChartDatasetRow[];
};

type Accumulator = {
  values: number[];
};

function formatDimensionValue(value: EcommerceOrder[keyof EcommerceOrder], timeGroup?: string) {
  if (timeGroup === "month" && typeof value === "string") {
    return value.slice(0, 7);
  }

  return String(value);
}

function readMetricValue(
  order: EcommerceOrder,
  field: keyof EcommerceOrder,
  aggregation: Aggregation,
) {
  if (aggregation === "count") {
    return 1;
  }

  const value = order[field];
  return typeof value === "number" ? value : 0;
}

function aggregateValues(values: readonly number[], aggregation: Aggregation) {
  if (values.length === 0) {
    return 0;
  }

  if (aggregation === "count") {
    return values.length;
  }

  if (aggregation === "avg") {
    return values.reduce((total, value) => total + value, 0) / values.length;
  }

  if (aggregation === "min") {
    return Math.min(...values);
  }

  if (aggregation === "max") {
    return Math.max(...values);
  }

  return values.reduce((total, value) => total + value, 0);
}

export function buildChartDataset(
  plan: ChartPlan,
  orders: readonly EcommerceOrder[],
): ChartDataset {
  const metric = plan.metrics[0];
  const metricLabel = metric?.label ?? metric?.field ?? "value";

  if (!plan.dimension || !metric) {
    const value = aggregateValues(
      orders.map((order) =>
        readMetricValue(order, metric?.field ?? "sales", metric?.aggregation ?? "count"),
      ),
      metric?.aggregation ?? "count",
    );

    return {
      title: plan.title,
      chartType: plan.chartType,
      metricLabel,
      rows: [{ name: plan.title, value }],
    };
  }

  const groups = new Map<string, Accumulator>();

  for (const order of orders) {
    const dimensionValue = formatDimensionValue(
      order[plan.dimension.field],
      plan.dimension.timeGroup,
    );
    const group = groups.get(dimensionValue) ?? { values: [] };
    group.values.push(readMetricValue(order, metric.field, metric.aggregation));
    groups.set(dimensionValue, group);
  }

  const rows = Array.from(groups.entries()).map(([name, accumulator]) => ({
    name,
    value: Number(aggregateValues(accumulator.values, metric.aggregation).toFixed(2)),
  }));

  if (plan.sort) {
    rows.sort((left, right) =>
      plan.sort?.direction === "asc"
        ? left.value - right.value
        : right.value - left.value,
    );
  } else if (plan.dimension.timeGroup) {
    rows.sort((left, right) => left.name.localeCompare(right.name));
  }

  return {
    title: plan.title,
    chartType: plan.chartType,
    metricLabel,
    rows,
  };
}
