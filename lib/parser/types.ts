export enum TokenType {
  VARIABLE,
  NOT,
  AND,
  OR,
  XOR,
  IMPLIES,
  BICONDITIONAL,
  POSTFIX_NOT,
  LPAREN,
  RPAREN,
  TRUE,
  FALSE,
  EOF,
}

export interface Token {
  type: TokenType;
  value: string;
  position: number;
}

export type ASTNode =
  | { kind: "variable"; name: string }
  | { kind: "literal"; value: boolean }
  | { kind: "not"; operand: ASTNode }
  | { kind: "binary"; operator: BinaryOp; left: ASTNode; right: ASTNode };

export type BinaryOp = "and" | "or" | "xor" | "implies" | "biconditional";

export interface ParseResult {
  ast: ASTNode;
  variables: string[];
}

export class ParseError extends Error {
  position: number;

  constructor(message: string, position: number) {
    super(message);
    this.name = "ParseError";
    this.position = position;
  }
}
