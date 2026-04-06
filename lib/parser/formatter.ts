import type { ASTNode, BinaryOp } from "./types";

const OPERATOR_SYMBOLS: Record<BinaryOp, string> = {
  and: "*",
  or: "+",
  xor: "⊕",
  implies: "→",
  biconditional: "↔",
};

const PRECEDENCE: Record<BinaryOp, number> = {
  biconditional: 1,
  implies: 2,
  xor: 3,
  or: 4,
  and: 5,
};

function needsParens(child: ASTNode, parentOp: BinaryOp, isRight: boolean): boolean {
  if (child.kind !== "binary") return false;
  const childPrec = PRECEDENCE[child.operator];
  const parentPrec = PRECEDENCE[parentOp];
  if (childPrec < parentPrec) return true;
  if (childPrec === parentPrec && isRight && parentOp === "implies") return false;
  return false;
}

function formatNode(node: ASTNode): string {
  switch (node.kind) {
    case "variable":
      return node.name;
    case "literal":
      return node.value ? "1" : "0";
    case "not": {
      const operand = node.operand;
      if (operand.kind === "binary") {
        return `(${formatNode(operand)})'`;
      }
      return `${formatNode(operand)}'`;
    }
    case "binary": {
      const symbol = OPERATOR_SYMBOLS[node.operator];
      let leftStr = formatNode(node.left);
      let rightStr = formatNode(node.right);

      if (needsParens(node.left, node.operator, false)) {
        leftStr = `(${leftStr})`;
      }
      if (needsParens(node.right, node.operator, true)) {
        rightStr = `(${rightStr})`;
      }

      return `${leftStr} ${symbol} ${rightStr}`;
    }
  }
}

export function formatExpression(node: ASTNode): string {
  return formatNode(node);
}
