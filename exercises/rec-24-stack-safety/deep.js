// Each of these must work on input nested 100,000 levels deep.

export function flattenDeep(items) {
  // TODO: an explicit stack instead of recursion
}

export function maxDepth(tree) {
  // TODO: an explicit stack instead of recursion
}

export function trampoline(fn) {
  // TODO
}

// TODO: make this safe with your trampoline (return a thunk instead of recursing).
export function sumTo(n) {
  return n === 0 ? 0 : n + sumTo(n - 1);
}
