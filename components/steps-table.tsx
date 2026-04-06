"use client";

import type { TruthTable } from "@/lib/truth-table";

interface StepsTableProps {
  table: TruthTable;
}

export function StepsTable({ table }: StepsTableProps) {
  const { variables, subExpressions, stepsRows } = table;

  if (subExpressions.length <= 1) return null;

  const lastIndex = subExpressions.length - 1;

  return (
    <div className="space-y-3">
      <h2 className="font-mono text-sm font-semibold text-foreground-muted">
        Passo a passo
      </h2>
      <div className="overflow-x-auto rounded-lg border border-border">
        <table className="w-full font-mono text-sm">
          <thead>
            <tr className="border-b border-border bg-background-secondary">
              {variables.map((v) => (
                <th
                  key={v}
                  scope="col"
                  className="px-4 py-3 text-center font-semibold text-foreground"
                >
                  {v}
                </th>
              ))}
              {subExpressions.map((sub, i) => (
                <th
                  key={i}
                  scope="col"
                  className={`px-4 py-3 text-center font-semibold ${
                    i === lastIndex
                      ? "border-l-2 border-accent/30 text-accent"
                      : "border-l border-border text-foreground-muted"
                  }`}
                >
                  {sub.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {stepsRows.map((row, i) => (
              <tr
                key={i}
                className={`
                  border-b border-border/50 transition-colors last:border-b-0
                  hover:bg-accent-light/50
                  ${i % 2 === 0 ? "bg-surface" : "bg-background-secondary/50"}
                `}
              >
                {variables.map((v) => (
                  <td
                    key={v}
                    className={`px-4 py-2.5 text-center ${
                      row.values[v]
                        ? "font-medium text-true-value"
                        : "text-false-value"
                    }`}
                  >
                    {row.values[v] ? "1" : "0"}
                  </td>
                ))}
                {row.steps.map((val, j) => (
                  <td
                    key={j}
                    className={`px-4 py-2.5 text-center ${
                      j === lastIndex
                        ? "border-l-2 border-accent/30"
                        : "border-l border-border/50"
                    } ${val ? "font-medium text-true-value" : "text-false-value"}`}
                  >
                    {val ? "1" : "0"}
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
