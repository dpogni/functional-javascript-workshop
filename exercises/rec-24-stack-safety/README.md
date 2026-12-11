# 24 · Too deep for recursion: explicit stacks and trampolines

**Stage:** 6 · Real-world recursion · **Level:** Advanced · **Topic:** Stack overflow, converting recursion to iteration, trampolines · **File:** `deep.js`

**Builds on:** everything so far, especially flatten (5) and tree depth (10).  
**New here:** what to do when recursion goes **too deep**. Every call
uses a stack frame, and JavaScript engines allow roughly 10,000 of them.
Past that:

```
RangeError: Maximum call stack size exceeded
```

Data nested 100,000 levels deep is rare but real: a long linked list, a
degenerate tree, a deeply nested JSON file from an untrusted source. Two
standard fixes, and "what if the input is very deep?" is a favourite
follow-up to every recursion question:

1. **An explicit stack.** Do what the call stack did, with an array you
   control: push work, pop work, loop until it's empty.
2. **A trampoline.** Instead of making the recursive call, *return a
   function that would make it*; a loop keeps calling the returned functions
   until it gets a value. The stack never grows.

## Your task

In `deep.js` (loops are the point here), each one must handle input nested
**100,000** levels deep:

- `flattenDeep(items)`: flatten every level of nesting (like exercise 5 with
  no depth limit), keeping the same left-to-right order, with an **explicit
  stack** instead of recursion.
- `maxDepth(tree)`: the depth of a `{ value, children }` tree (as in
  exercise 10: a single node is `1`), with an explicit stack.
- `trampoline(fn)`: returns a function that calls `fn(...args)`, then, as
  long as the result is a **function**, calls it (with no arguments) and
  continues with *its* result. Returns the first non-function result.
- `sumTo(n)`: `1 + 2 + … + n`, written as a recursive function made safe by
  your `trampoline`: `sumTo(1_000_000)` must work.

## Check it

Press **▶ Run tests**, or `npm run check rec-24`.

<details><summary>Hint</summary>

`flattenDeep`: a stack of items still to visit. Push the input's items in
**reverse**, so the first item is popped first. Pop one: an array? push its
items (reversed) back on. Otherwise append it to the output.

`maxDepth`: a stack of `[node, depth]` pairs, starting with `[tree, 1]`;
track the largest depth you pop.

```js
const sumTo = trampoline(function go(n, total = 0) {
  return n === 0 ? total : () => go(n - 1, total + n);   // a thunk, not a call
});
```
</details>

<details><summary>Topics to read</summary>

- [Call stack (MDN)](https://developer.mozilla.org/en-US/docs/Glossary/Call_stack)
- ["Too much recursion" (MDN)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Too_much_recursion)
- [Trampoline (computing)](https://en.wikipedia.org/wiki/Trampoline_(computing))
- [Tail call](https://en.wikipedia.org/wiki/Tail_call)
</details>

<details><summary>Full explainer (spoilers)</summary>

```js
export function flattenDeep(items) {
  const out = [];
  const stack = [...items].reverse();
  while (stack.length > 0) {
    const item = stack.pop();
    if (Array.isArray(item)) {
      for (let i = item.length - 1; i >= 0; i--) stack.push(item[i]);
    } else {
      out.push(item);
    }
  }
  return out;
}

export function maxDepth(tree) {
  let deepest = 0;
  const stack = [[tree, 1]];
  while (stack.length > 0) {
    const [node, depth] = stack.pop();
    deepest = Math.max(deepest, depth);
    for (const child of node.children) stack.push([child, depth + 1]);
  }
  return deepest;
}

export function trampoline(fn) {
  return (...args) => {
    let result = fn(...args);
    while (typeof result === 'function') result = result();
    return result;
  };
}

export const sumTo = trampoline(function go(n, total = 0) {
  return n === 0 ? total : () => go(n - 1, total + n);
});
```

**The explicit stack *is* the call stack.** A recursive call pushes "what's
left to do" and returns to it later; the array does the same, but it lives
on the heap, which holds millions of entries. Pushing children in reverse
keeps the left-to-right order a recursive version would give. Swap the stack
for a queue (`shift` instead of `pop`) and you have breadth-first search.

**Per-node state goes in the stack entries.** Recursion kept `depth` in each
frame's parameters; here each entry carries it: `[node, depth]`. Any
recursive function can be converted this way, though "work after the
children return" (post-order, like `filterTree` in exercise 11) needs extra
bookkeeping (push a marker, or push the node twice).

**Trampolines need tail calls.** `go` returns a *thunk* (a function that will
make the next call) instead of making it, so each `go` returns before the
next one runs: the stack stays one frame deep. This only works when the
recursive call is the **last** thing the function does (a *tail call*),
which is why `sumTo` carries a running `total` instead of computing
`n + sumTo(n - 1)` after the call returns. The catch: functions can't be the
final answer of a trampolined function.

**Why not just rely on tail-call optimization?** ES2015 specifies proper
tail calls, but only Safari implements them. In Chrome, Node and Firefox,
`return go(n - 1)` still grows the stack.

**When to bother.** For data you control and know to be shallow (UI trees,
config, most JSON), plain recursion is clearer, and that's the right
default. Reach for these when depth is unbounded or comes from user input:
parsers, linked lists, graph searches, and anything an attacker could nest
on purpose.
</details>
