import { crawl, fetchAllPages } from '@ex/rec-23-async-recursion/crawl.js';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// A fake folder API: children of each id, with a little latency. Records what was fetched.
function fakeApi(tree, { latency = 5, failOn } = {}) {
  const api = {
    calls: [],
    inFlight: 0,
    maxInFlight: 0,
    async fetchChildren(id) {
      api.calls.push(id);
      api.inFlight++;
      api.maxInFlight = Math.max(api.maxInFlight, api.inFlight);
      // Later siblings answer sooner, so the order things finish in differs from pre-order.
      await sleep(latency + (10 - (id % 10)));
      api.inFlight--;
      if (id === failOn) throw new Error(`could not load ${id}`);
      return tree[id] ?? [];
    },
  };
  return api;
}

const TREE = { 1: [2, 3, 4], 2: [5, 6], 4: [7], 7: [8, 9, 10] };

describe('23 · Async recursion', () => {
  test('crawl returns every id in depth-first pre-order', async () => {
    const api = fakeApi(TREE);
    await expect(crawl(1, api.fetchChildren)).resolves.toEqual([1, 2, 5, 6, 3, 4, 7, 8, 9, 10]);
  });

  test('crawl: a single node', async () => {
    const api = fakeApi({});
    await expect(crawl(42, api.fetchChildren)).resolves.toEqual([42]);
    expect(api.calls).toEqual([42]);
  });

  test('crawl fetches each node once', async () => {
    const api = fakeApi(TREE);
    await crawl(1, api.fetchChildren);
    expect([...api.calls].sort((a, b) => a - b)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  });

  test('crawl loads siblings in parallel', async () => {
    const api = fakeApi(TREE);
    await crawl(1, api.fetchChildren);
    expect(api.maxInFlight).toBeGreaterThanOrEqual(3);
  });

  test('crawl rejects if a fetch fails', async () => {
    const api = fakeApi(TREE, { failOn: 7 });
    await expect(crawl(1, api.fetchChildren)).rejects.toThrow('could not load 7');
  });

  test('fetchAllPages follows the cursor until next is null', async () => {
    const pages = {
      null: { items: ['a', 'b'], next: 'p2' },
      p2: { items: ['c'], next: 'p3' },
      p3: { items: [], next: 'p4' },
      p4: { items: ['d', 'e'], next: null },
    };
    const cursors = [];
    const fetchPage = async (cursor) => {
      cursors.push(cursor);
      await sleep(2);
      return pages[cursor];
    };
    await expect(fetchAllPages(fetchPage)).resolves.toEqual(['a', 'b', 'c', 'd', 'e']);
    expect(cursors).toEqual([null, 'p2', 'p3', 'p4']);
  });

  test('fetchAllPages: a single page, and errors', async () => {
    await expect(fetchAllPages(async () => ({ items: [1], next: null }))).resolves.toEqual([1]);
    const failing = async (cursor) => {
      if (cursor === 'two') throw new Error('page 2 failed');
      return { items: [1], next: 'two' };
    };
    await expect(fetchAllPages(failing)).rejects.toThrow('page 2 failed');
  });
});
