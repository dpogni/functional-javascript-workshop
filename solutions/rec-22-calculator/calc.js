function tokenize(input) {
  const tokens = [];
  const pattern = /\s*(?:(\d+\.?\d*|\.\d+)|(\S))/gy;
  let match;
  while (pattern.lastIndex < input.length && (match = pattern.exec(input))) {
    if (match[1] !== undefined) tokens.push(Number(match[1]));
    else if (match[2] !== undefined) {
      if (!'+-*/()'.includes(match[2])) throw new SyntaxError(`Unexpected character "${match[2]}"`);
      tokens.push(match[2]);
    }
  }
  return tokens;
}

export function evaluate(input) {
  const tokens = tokenize(input);
  let pos = 0;
  const peek = () => tokens[pos];
  const next = () => tokens[pos++];

  // expression = term (('+' | '-') term)*
  function expression() {
    let value = term();
    while (peek() === '+' || peek() === '-') {
      const op = next();
      const right = term();
      value = op === '+' ? value + right : value - right; // the loop makes it left-associative
    }
    return value;
  }

  // term = factor (('*' | '/') factor)*
  function term() {
    let value = factor();
    while (peek() === '*' || peek() === '/') {
      const op = next();
      const right = factor();
      value = op === '*' ? value * right : value / right;
    }
    return value;
  }

  // factor = ('+' | '-') factor | number | '(' expression ')'
  function factor() {
    const token = next();
    if (token === '-') return -factor();
    if (token === '+') return factor();
    if (typeof token === 'number') return token;
    if (token === '(') {
      const value = expression();
      if (next() !== ')') throw new SyntaxError('Expected ")"');
      return value;
    }
    throw new SyntaxError(token === undefined ? 'Unexpected end of input' : `Unexpected "${token}"`);
  }

  const value = expression();
  if (pos < tokens.length) throw new SyntaxError(`Unexpected "${tokens[pos]}"`);
  return value;
}
