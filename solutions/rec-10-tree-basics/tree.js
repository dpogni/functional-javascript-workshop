export function countNodes(node) {
  let count = 1;
  for (const child of node.children) count += countNodes(child);
  return count;
}

export function sumValues(node) {
  let total = node.value;
  for (const child of node.children) total += sumValues(child);
  return total;
}

export function maxDepth(node) {
  let deepest = 0;
  for (const child of node.children) deepest = Math.max(deepest, maxDepth(child));
  return 1 + deepest;
}

export function leaves(node) {
  if (node.children.length === 0) return [node.value];
  return node.children.flatMap(leaves);
}
