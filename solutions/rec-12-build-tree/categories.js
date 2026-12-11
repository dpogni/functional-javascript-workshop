export function buildTree(rows) {
  // Index children by parent once, so the build is O(n).
  const byParent = new Map();
  for (const row of rows) {
    if (!byParent.has(row.parentId)) byParent.set(row.parentId, []);
    byParent.get(row.parentId).push(row);
  }
  const build = (parentId) =>
    (byParent.get(parentId) ?? []).map((row) => ({ id: row.id, name: row.name, children: build(row.id) }));
  return build(null);
}

export function toRows(roots, parentId = null, out = []) {
  for (const node of roots) {
    out.push({ id: node.id, parentId, name: node.name });
    toRows(node.children, node.id, out);
  }
  return out;
}
