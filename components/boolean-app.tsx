"use client";

import { useState, useMemo, useDeferredValue } from "react";
import { ExpressionInput } from "./expression-input";
import { TruthTable } from "./truth-table";
import { StepsTable } from "./steps-table";
import { VariableLegend } from "./variable-legend";
import { OperatorHelp } from "./operator-help";
import { ClassificationBadge } from "./classification-badge";
import { generateTruthTable } from "@/lib/truth-table";
import type { TruthTable as TruthTableData } from "@/lib/truth-table";

export function BooleanApp() {
  const [expression, setExpression] = useState("");
  const deferredExpression = useDeferredValue(expression);

  const truthTable = useMemo<TruthTableData | null>(() => {
    const trimmed = deferredExpression.trim();
    if (!trimmed) return null;

    try {
      return generateTruthTable(trimmed);
    } catch {
      return null;
    }
  }, [deferredExpression]);

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
        <div className="mb-12 text-center">
          <h1 className="font-mono text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            booleans
          </h1>
          <p className="mt-3 text-lg text-foreground-muted">
            Expressão booleana em tabela verdade
          </p>
        </div>

        <div className="mb-4">
          <ExpressionInput
            value={expression}
            onChange={setExpression}
          />
        </div>

        <div className="mb-8">
          <OperatorHelp />
        </div>

        {truthTable && (
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <VariableLegend
                  variables={truthTable.variables}
                  rowCount={truthTable.rows.length}
                />
                <ClassificationBadge classification={truthTable.classification} />
              </div>
              <TruthTable table={truthTable} />
            </div>
            <StepsTable table={truthTable} />
          </div>
        )}
      </div>
    </main>
  );
}
