import type { TableBlock } from "@/types";
import { BlockLabel } from "@/components/workspace/block-label";

export type TableBlockViewProps = {
  block: TableBlock;
};

export function TableBlockView({ block }: TableBlockViewProps) {
  return (
    <div className="rounded-control border border-border bg-muted-surface p-4">
      <BlockLabel>TableBlock</BlockLabel>
      <h3 className="mt-3 text-base font-semibold text-text-primary">
        {block.title}
      </h3>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-80 text-left text-sm">
          <thead className="text-xs font-semibold uppercase text-text-muted">
            <tr>
              {block.columns.map((column) => (
                <th key={column} className="border-b border-border px-3 py-2">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="text-text-secondary">
            {block.rows.map((row, rowIndex) => (
              <tr key={rowIndex} className="border-b border-border last:border-0">
                {block.columns.map((column) => (
                  <td key={column} className="px-3 py-2">
                    {row[column]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
