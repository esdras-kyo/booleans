"use client";

import type { TruthTable as TruthTableData } from "@/lib/truth-table";

interface TruthTableProps {
  table: TruthTableData;
}

export function TruthTable({ table }: TruthTableProps) {
  return (
    <div className="overflow-x-auto rounded-lg border border-border">
      <table className="w-full font-mono text-xs sm:text-sm">
        <thead>
          <tr className="border-b border-border bg-background-secondary">
            {table.variables.map((v) => (
              <th
                key={v}
                scope="col"
                className="px-2.5 py-2.5 text-center font-semibold text-foreground sm:px-4 sm:py-3"
              >
                {v}
              </th>
            ))}
            <th
              scope="col"
              className="whitespace-nowrap border-l-2 border-accent/30 px-2.5 py-2.5 text-center font-semibold text-accent sm:px-4 sm:py-3"
            >
              {table.formattedExpression}
            </th>
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, i) => (
            <tr
              key={i}
              className={`
                border-b border-border/50 transition-colors last:border-b-0
                hover:bg-accent-light/50
                ${i % 2 === 0 ? "bg-surface" : "bg-background-secondary/50"}
              `}
            >
              {table.variables.map((v) => (
                <td
                  key={v}
                  className={`px-2.5 py-2 text-center sm:px-4 sm:py-2.5 ${
                    row.values[v]
                      ? "font-medium text-true-value"
                      : "text-false-value"
                  }`}
                >
                  {row.values[v] ? "1" : "0"}
                </td>
              ))}
              <td
                className={`border-l-2 border-accent/30 px-2.5 py-2 text-center sm:px-4 sm:py-2.5 ${
                  row.result
                    ? "font-medium text-true-value"
                    : "text-false-value"
                }`}
              >
                {row.result ? "1" : "0"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
