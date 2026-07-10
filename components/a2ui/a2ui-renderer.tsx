import type { A2UIBlock } from "@/types";
import { ChartBlockView } from "./chart-block";
import { InsightBlockView } from "./insight-block";
import { KpiBlockView } from "./kpi-block";
import { TableBlockView } from "./table-block";

export type A2UIRendererProps = {
  blocks: readonly A2UIBlock[];
};

export function A2UIRenderer({ blocks }: A2UIRendererProps) {
  const kpiBlocks = blocks.filter(
    (block): block is Extract<A2UIBlock, { type: "kpi" }> =>
      block.type === "kpi",
  );
  const chartBlocks = blocks.filter(
    (block): block is Extract<A2UIBlock, { type: "chart" }> =>
      block.type === "chart",
  );
  const insightBlocks = blocks.filter(
    (block): block is Extract<A2UIBlock, { type: "insight" }> =>
      block.type === "insight",
  );
  const tableBlocks = blocks.filter(
    (block): block is Extract<A2UIBlock, { type: "table" }> =>
      block.type === "table",
  );

  const [wideChart, ...compactCharts] = chartBlocks;

  return (
    <>
      {kpiBlocks.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {kpiBlocks.map((block) => (
            <KpiBlockView key={block.id} block={block} />
          ))}
        </div>
      ) : null}

      {wideChart ? (
        <div className="mt-4">
          <ChartBlockView block={wideChart} size="wide" />
        </div>
      ) : null}

      {compactCharts.length > 0 ? (
        <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-[1fr_220px]">
          {compactCharts.map((block) => (
            <ChartBlockView key={block.id} block={block} />
          ))}
        </div>
      ) : null}

      {insightBlocks.map((block) => (
        <div key={block.id} className="mt-4">
          <InsightBlockView block={block} />
        </div>
      ))}

      {tableBlocks.map((block) => (
        <div key={block.id} className="mt-4">
          <TableBlockView block={block} />
        </div>
      ))}
    </>
  );
}
