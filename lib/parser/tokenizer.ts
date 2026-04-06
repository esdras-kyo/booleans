import { Token, TokenType, ParseError } from "./types";

const KEYWORDS: Record<string, TokenType> = {
  and: TokenType.AND,
  e: TokenType.AND,
  or: TokenType.OR,
  ou: TokenType.OR,
  not: TokenType.NOT,
  nao: TokenType.NOT,
  xor: TokenType.XOR,
  implies: TokenType.IMPLIES,
  iff: TokenType.BICONDITIONAL,
  biconditional: TokenType.BICONDITIONAL,
  true: TokenType.TRUE,
  false: TokenType.FALSE,
  t: TokenType.TRUE,
  f: TokenType.FALSE,
};

export function tokenize(input: string): Token[] {
  const tokens: Token[] = [];
  let pos = 0;

  while (pos < input.length) {
    const ch = input[pos];

    if (/\s/.test(ch)) {
      pos++;
      continue;
    }

    // Single-char tokens
    if (ch === "(") {
      tokens.push({ type: TokenType.LPAREN, value: "(", position: pos });
      pos++;
      continue;
    }
    if (ch === ")") {
      tokens.push({ type: TokenType.RPAREN, value: ")", position: pos });
      pos++;
      continue;
    }

    // NOT operators
    if (ch === "!" || ch === "~" || ch === "¬") {
      tokens.push({ type: TokenType.NOT, value: ch, position: pos });
      pos++;
      continue;
    }

    // AND: & or &&, also ∧ and ·
    if (ch === "&") {
      if (input[pos + 1] === "&") {
        tokens.push({ type: TokenType.AND, value: "&&", position: pos });
        pos += 2;
      } else {
        tokens.push({ type: TokenType.AND, value: "&", position: pos });
        pos++;
      }
      continue;
    }
    if (ch === "∧" || ch === "·" || ch === "*") {
      tokens.push({ type: TokenType.AND, value: ch, position: pos });
      pos++;
      continue;
    }

    // OR: | or ||, also ∨ and +
    if (ch === "|") {
      if (input[pos + 1] === "|") {
        tokens.push({ type: TokenType.OR, value: "||", position: pos });
        pos += 2;
      } else {
        tokens.push({ type: TokenType.OR, value: "|", position: pos });
        pos++;
      }
      continue;
    }
    if (ch === "∨") {
      tokens.push({ type: TokenType.OR, value: "∨", position: pos });
      pos++;
      continue;
    }
    if (ch === "+") {
      tokens.push({ type: TokenType.OR, value: "+", position: pos });
      pos++;
      continue;
    }

    // XOR: ^ and ⊕
    if (ch === "^") {
      tokens.push({ type: TokenType.XOR, value: "^", position: pos });
      pos++;
      continue;
    }
    if (ch === "⊕") {
      tokens.push({ type: TokenType.XOR, value: "⊕", position: pos });
      pos++;
      continue;
    }

    // IMPLIES: -> or =>  and  BICONDITIONAL: <-> or <=>
    if (ch === "<") {
      if (input[pos + 1] === "-" && input[pos + 2] === ">") {
        tokens.push({ type: TokenType.BICONDITIONAL, value: "<->", position: pos });
        pos += 3;
        continue;
      }
      if (input[pos + 1] === "=" && input[pos + 2] === ">") {
        tokens.push({ type: TokenType.BICONDITIONAL, value: "<=>", position: pos });
        pos += 3;
        continue;
      }
      throw new ParseError(`Caractere inesperado '<'`, pos);
    }

    if (ch === "-") {
      if (input[pos + 1] === ">") {
        tokens.push({ type: TokenType.IMPLIES, value: "->", position: pos });
        pos += 2;
        continue;
      }
      throw new ParseError(`Caractere inesperado '-'`, pos);
    }

    if (ch === "=") {
      if (input[pos + 1] === ">") {
        tokens.push({ type: TokenType.IMPLIES, value: "=>", position: pos });
        pos += 2;
        continue;
      }
      throw new ParseError(`Caractere inesperado '='`, pos);
    }

    // Unicode arrows
    if (ch === "→") {
      tokens.push({ type: TokenType.IMPLIES, value: "→", position: pos });
      pos++;
      continue;
    }
    if (ch === "↔") {
      tokens.push({ type: TokenType.BICONDITIONAL, value: "↔", position: pos });
      pos++;
      continue;
    }

    // Literals: 0 and 1
    if (ch === "0") {
      tokens.push({ type: TokenType.FALSE, value: "0", position: pos });
      pos++;
      continue;
    }
    if (ch === "1") {
      tokens.push({ type: TokenType.TRUE, value: "1", position: pos });
      pos++;
      continue;
    }

    // Postfix NOT: a' or a`
    if (ch === "'" || ch === "`") {
      tokens.push({ type: TokenType.POSTFIX_NOT, value: ch, position: pos });
      pos++;
      continue;
    }

    // Identifiers and keywords
    if (/[a-zA-ZÀ-ÿ]/.test(ch)) {
      const start = pos;
      while (pos < input.length && /[a-zA-ZÀ-ÿ0-9_]/.test(input[pos])) {
        pos++;
      }
      const word = input.slice(start, pos);
      const normalized = word.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      const keyword = KEYWORDS[normalized];
      if (keyword !== undefined) {
        tokens.push({ type: keyword, value: word, position: start });
      } else {
        tokens.push({ type: TokenType.VARIABLE, value: word, position: start });
      }
      continue;
    }

    throw new ParseError(`Caractere inesperado '${ch}'`, pos);
  }

  tokens.push({ type: TokenType.EOF, value: "", position: pos });
  return tokens;
}
