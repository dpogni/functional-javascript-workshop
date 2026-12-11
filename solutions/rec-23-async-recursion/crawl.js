export async function crawl(id, fetchChildren) {
  const children = await fetchChildren(id);
  // Siblings load in parallel; Promise.all keeps their results in order.
  const subtrees = await Promise.all(children.map((child) => crawl(child, fetchChildren)));
  return [id, ...subtrees.flat()];
}

export async function fetchAllPages(fetchPage, cursor = null) {
  const page = await fetchPage(cursor);
  if (page.next === null) return page.items;
  return [...page.items, ...(await fetchAllPages(fetchPage, page.next))];
}
