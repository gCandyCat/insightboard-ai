import type { InsightBlock } from "@/types";
import { BlockLabel } from "@/components/workspace/block-label";

export type InsightBlockViewProps = {
  block: InsightBlock;
};

function insightDotClass(tone: InsightBlock["items"][number]["tone"]) {
  const classes = {
    positive: "bg-blue-400",
    neutral: "bg-emerald-400",
    warning: "bg-amber-400",
  } satisfies Record<InsightBlock["items"][number]["tone"], string>;

  return classes[tone];
}

export function InsightBlockView({ block }: InsightBlockViewProps) {
  return (
    <div className="rounded-control border border-border bg-muted-surface p-4">
      <BlockLabel>InsightBlock</BlockLabel>
      <h3 className="mt-3 text-base font-semibold text-text-primary">
        {block.title}
      </h3>
      <div className="mt-4 space-y-3">
        {block.items.map((item) => (
          <div key={item.id} className="flex gap-3">
            <span
              className={`mt-2 h-2 w-2 shrink-0 rounded-full ${insightDotClass(item.tone)}`}
            />
            <p className="text-sm leading-6 text-text-secondary">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
