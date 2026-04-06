import { parse, evaluate, formatExpression } from "@/lib/parser";
import type { ASTNode } from "@/lib/parser";

export interface TruthTableRow {
  values: Record<string, boolean>;
  result: boolean;
}

export interface SubExpression {
  label: string;
  ast: ASTNode;
}

export interface StepsRow {
  values: Record<string, boolean>;
  steps: boolean[];
}

export type Classification = "tautologia" | "contradição" | "contingência";

export interface TruthTable {
  expression: string;
  formattedExpression: string;
  variables: string[];
  rows: TruthTableRow[];
  subExpressions: SubExpression[];
  stepsRows: StepsRow[];
  classification: Classification;
  ast: ASTNode;
}

const MAX_VARIABLES = 10;

function extractSubExpressions(ast: ASTNode): SubExpression[] {
  const subs: SubExpression[] = [];
  const seen = new Set<string>();

  function walk(node: ASTNode) {
    if (node.kind === "variable" || node.kind === "literal") return;

    if (node.kind === "not") {
      walk(node.operand);
    } else if (node.kind === "binary") {
      walk(node.left);
      walk(node.right);
    }

    const label = formatExpression(node);
    if (!seen.has(label)) {
      seen.add(label);
      subs.push({ label, ast: node });
    }
  }

  walk(ast);
  return subs;
}

export function generateTruthTable(expression: string): TruthTable {
  const { ast, variables } = parse(expression);

  if (variables.length > MAX_VARIABLES) {
    throw new Error(
      `Variáveis demais (${variables.length}). O máximo é ${MAX_VARIABLES}.`
    );
  }

  const n = variables.length;
  const totalRows = n === 0 ? 1 : Math.pow(2, n);
  const rows: TruthTableRow[] = [];
  const subExpressions = extractSubExpressions(ast);
  const stepsRows: StepsRow[] = [];

  for (let i = 0; i < totalRows; i++) {
    const values: Record<string, boolean> = {};
    for (let j = 0; j < n; j++) {
      values[variables[j]] = Boolean((i >> (n - 1 - j)) & 1);
    }
    rows.push({
      values,
      result: evaluate(ast, values),
    });
    stepsRows.push({
      values,
      steps: subExpressions.map((sub) => evaluate(sub.ast, values)),
    });
  }

  const allTrue = rows.every((r) => r.result);
  const allFalse = rows.every((r) => !r.result);
  const classification: Classification = allTrue
    ? "tautologia"
    : allFalse
      ? "contradição"
      : "contingência";

  return {
    expression,
    formattedExpression: formatExpression(ast),
    variables,
    rows,
    subExpressions,
    stepsRows,
    classification,
    ast,
  };
}
