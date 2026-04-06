import type { ASTNode } from "./types";

export function evaluate(
  node: ASTNode,
  bindings: Record<string, boolean>
): boolean {
  switch (node.kind) {
    case "variable":
      return bindings[node.name];
    case "literal":
      return node.value;
    case "not":
      return !evaluate(node.operand, bindings);
    case "binary": {
      const l = evaluate(node.left, bindings);
      const r = evaluate(node.right, bindings);
      switch (node.operator) {
        case "and":
          return l && r;
        case "or":
          return l || r;
        case "xor":
          return l !== r;
        case "implies":
          return !l || r;
        case "biconditional":
          return l === r;
      }
    }
  }
}
