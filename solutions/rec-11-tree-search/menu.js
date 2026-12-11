export function findById(node, id) {
  if (node.id === id) return node;
  for (const child of node.children ?? []) {
    const found = findById(child, id);
    if (found) return found; // stop at the first match
  }
  return null;
}

export function pathTo(node, id) {
  if (node.id === id) return [node.label];
  for (const child of node.children ?? []) {
    const path = pathTo(child, id);
    if (path) return [node.label, ...path];
  }
  return null;
}

export function filterTree(node, predicate) {
  const { children = [], ...rest } = node;
  const kept = children.map((child) => filterTree(child, predicate)).filter(Boolean);
  if (kept.length > 0) return { ...rest, children: kept };
  return predicate(node) ? rest : null;
}
