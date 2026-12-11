export function flattenDeep(items) {
  const out = [];
  const stack = [...items].reverse(); // reversed, so the first item is popped first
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
  const stack = [[tree, 1]]; // each entry carries what a recursive call kept in its parameters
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

// A tail-recursive sum that returns a thunk instead of making the next call.
export const sumTo = trampoline(function go(n, total = 0) {
  return n === 0 ? total : () => go(n - 1, total + n);
});
