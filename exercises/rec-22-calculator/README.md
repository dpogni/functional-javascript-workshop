# 22 · A calculator: recursive descent parsing

**Stage:** 6 · Real-world recursion · **Level:** Advanced · **Topic:** Mutual recursion, grammars, precedence and associativity · **File:** `calc.js` · ★ Interview problem

**Builds on:** recursion that follows a grammar (21).  
**New here:** **parsing**, and **mutual recursion**: functions that call
each other in a cycle. Parentheses can nest without limit, which is exactly
the kind of structure recursion handles naturally. "Build a calculator" is a
classic onsite question, and recursive descent is how real parsers
(TypeScript's included) are written by hand.

The grammar, from lowest to highest precedence:

```
expression = term   (('+' | '-') term)*
term       = factor (('*' | '/') factor)*
factor     = ('+' | '-') factor  |  number  |  '(' expression ')'
```

Each rule becomes one function. `factor` calls `expression` for the inside of
parentheses, which calls `term`, which calls `factor`: a cycle.

## Your task

Write `evaluate(expression)` in `calc.js`. It returns the value of an
arithmetic expression string with:

- numbers: `12`, `3.5`, `.5`
- `+ - * /` with the usual precedence: `2 + 3 * 4` is `14`
- **left associativity**: `8 - 3 - 2` is `3` (not 7), `8 / 4 / 2` is `1`
- parentheses, nested to any depth, and **unary** minus / plus:
  `-(2 + 3) * 2` is `-10`, `2 * -3` is `-6`, `--4` is `4`
- any amount of whitespace

On invalid input (`''`, `'2 +'`, `'(1'`, `'1)'`, `'2 3'`, `'2 * x'`, `'()'`)
throw a **`SyntaxError`**. No `eval` or `Function`.

## Check it

Press **▶ Run tests**, or `npm run check rec-22`.

<details><summary>Hint</summary>

First split the string into tokens (numbers and single characters), then
walk them with a position `pos` shared by the three functions:

```js
function expression() {
  let value = term();
  while (peek() === '+' || peek() === '-') {
    const op = next();
    const right = term();
    value = op === '+' ? value + right : value - right;   // a loop = left to right
  }
  return value;
}
// term(): the same with * and /, calling factor()
// factor(): a unary sign → apply it to factor(); a number → return it;
//           '(' → const v = expression(); then require ')'
```

After parsing the top-level expression, every token must be used up,
otherwise (`'2 3'`) it's a syntax error.
</details>

<details><summary>Topics to read</summary>

- [Recursive descent parser](https://en.wikipedia.org/wiki/Recursive_descent_parser)
- [Operator precedence (MDN)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Operator_precedence): precedence and associativity
- [`SyntaxError`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SyntaxError)
</details>

<details><summary>Full explainer (spoilers)</summary>

```js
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

  function expression() {
    let value = term();
    while (peek() === '+' || peek() === '-') {
      const op = next();
      const right = term();
      value = op === '+' ? value + right : value - right;
    }
    return value;
  }

  function term() {
    let value = factor();
    while (peek() === '*' || peek() === '/') {
      const op = next();
      const right = factor();
      value = op === '*' ? value * right : value / right;
    }
    return value;
  }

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
```

**Precedence comes from the call structure.** `expression` only ever
combines whole `term`s, and `term` combines whole `factor`s, so in
`2 + 3 * 4` the `3 * 4` is finished inside `term` before `+` sees it. Lower
precedence = higher up in the grammar. Adding `^` (power) means one more
level between `term` and `factor`.

**Associativity comes from loop vs. recursion.** The `while` loop folds left
to right: `((8 - 3) - 2)`. Writing
`expression = term '-' expression` recursively would give `8 - (3 - 2)`,
which is wrong. Right-associative operators (`^`: `2^3^2 = 2^9`) *do* use
recursion on the right.

**Mutual recursion** happens only at `(`: `factor → expression → term →
factor`. Each `(` adds three stack frames, so `((((…))))` nested thousands
deep would overflow the stack, a real limit that parsers for user input guard
against with a depth counter.

**Errors are part of the grammar.** Every place a token is *required*
(an operand after `+`, a `)` after the inner expression, nothing after the
end) either finds it or throws. Checking `pos < tokens.length` at the end is
what rejects `'2 3'` and `'1)'`.

**Follow-ups:** variables (`factor` looks up identifiers in a scope),
functions (`max(1, 2)`), building an **AST** instead of computing values (so
you can evaluate it later or print it), and the alternative algorithm,
Dijkstra's **shunting-yard**, which uses explicit stacks instead of
recursion.
</details>
