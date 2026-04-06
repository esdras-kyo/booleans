import { tokenize } from "./tokenizer";
import { Token, TokenType, ASTNode, ParseResult, ParseError } from "./types";

class Parser {
  private tokens: Token[];
  private pos: number;

  constructor(tokens: Token[]) {
    this.tokens = tokens;
    this.pos = 0;
  }

  private current(): Token {
    return this.tokens[this.pos];
  }

  private advance(): Token {
    const token = this.tokens[this.pos];
    this.pos++;
    return token;
  }

  private expect(type: TokenType): Token {
    const token = this.current();
    if (token.type !== type) {
      const expected = TokenType[type];
      const got = token.type === TokenType.EOF ? "fim da expressão" : `'${token.value}'`;
      throw new ParseError(`Esperado ${expected}, encontrado ${got}`, token.position);
    }
    return this.advance();
  }

  parse(): ASTNode {
    const ast = this.parseBiconditional();
    if (this.current().type !== TokenType.EOF) {
      throw new ParseError(
        `Token inesperado '${this.current().value}'`,
        this.current().position
      );
    }
    return ast;
  }

  private parseBiconditional(): ASTNode {
    let left = this.parseImplies();
    while (this.current().type === TokenType.BICONDITIONAL) {
      this.advance();
      const right = this.parseImplies();
      left = { kind: "binary", operator: "biconditional", left, right };
    }
    return left;
  }

  private parseImplies(): ASTNode {
    const left = this.parseXor();
    if (this.current().type === TokenType.IMPLIES) {
      this.advance();
      const right = this.parseImplies(); // right-associative
      return { kind: "binary", operator: "implies", left, right };
    }
    return left;
  }

  private parseXor(): ASTNode {
    let left = this.parseOr();
    while (this.current().type === TokenType.XOR) {
      this.advance();
      const right = this.parseOr();
      left = { kind: "binary", operator: "xor", left, right };
    }
    return left;
  }

  private parseOr(): ASTNode {
    let left = this.parseAnd();
    while (this.current().type === TokenType.OR) {
      this.advance();
      const right = this.parseAnd();
      left = { kind: "binary", operator: "or", left, right };
    }
    return left;
  }

  private parseAnd(): ASTNode {
    let left = this.parseUnary();
    while (this.current().type === TokenType.AND) {
      this.advance();
      const right = this.parseUnary();
      left = { kind: "binary", operator: "and", left, right };
    }
    return left;
  }

  private parseUnary(): ASTNode {
    if (this.current().type === TokenType.NOT) {
      this.advance();
      const operand = this.parseUnary();
      return { kind: "not", operand };
    }
    return this.parsePostfix();
  }

  private parsePostfix(): ASTNode {
    let node = this.parsePrimary();
    while (this.current().type === TokenType.POSTFIX_NOT) {
      this.advance();
      node = { kind: "not", operand: node };
    }
    return node;
  }

  private parsePrimary(): ASTNode {
    const token = this.current();

    if (token.type === TokenType.VARIABLE) {
      this.advance();
      return { kind: "variable", name: token.value };
    }

    if (token.type === TokenType.TRUE) {
      this.advance();
      return { kind: "literal", value: true };
    }

    if (token.type === TokenType.FALSE) {
      this.advance();
      return { kind: "literal", value: false };
    }

    if (token.type === TokenType.LPAREN) {
      this.advance();
      const expr = this.parseBiconditional();
      this.expect(TokenType.RPAREN);
      return expr;
    }

    if (token.type === TokenType.EOF) {
      throw new ParseError("Fim inesperado da expressão", token.position);
    }

    throw new ParseError(`Token inesperado '${token.value}'`, token.position);
  }
}

function extractVariables(node: ASTNode): string[] {
  const vars = new Set<string>();
  function walk(n: ASTNode) {
    switch (n.kind) {
      case "variable":
        vars.add(n.name);
        break;
      case "literal":
        break;
      case "not":
        walk(n.operand);
        break;
      case "binary":
        walk(n.left);
        walk(n.right);
        break;
    }
  }
  walk(node);
  return [...vars].sort();
}

export function parse(input: string): ParseResult {
  const tokens = tokenize(input);
  const parser = new Parser(tokens);
  const ast = parser.parse();
  const variables = extractVariables(ast);
  return { ast, variables };
}
