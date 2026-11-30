import { useEffect, useRef, useState } from 'react';

export default function ProductDetails({ productId, fetchProduct }) {
  const [state, setState] = useState({ status: 'loading', data: null, error: null });
  const [refreshCount, setRefreshCount] = useState(0);
  const loadedId = useRef(null); // which product `data` belongs to

  useEffect(() => {
    const controller = new AbortController();
    let ignore = false;
    const isRefresh = loadedId.current === productId;
    setState((s) => (isRefresh ? { ...s, status: 'refreshing', error: null } : { status: 'loading', data: null, error: null }));

    fetchProduct(productId, { signal: controller.signal }).then(
      (data) => {
        if (ignore) return;
        loadedId.current = productId;
        setState({ status: 'ready', data, error: null });
      },
      (error) => {
        if (ignore) return;
        setState((s) => (isRefresh ? { status: 'ready', data: s.data, error } : { status: 'error', data: null, error }));
      }
    );

    return () => {
      ignore = true;
      controller.abort();
    };
  }, [productId, fetchProduct, refreshCount]);

  const { status, data, error } = state;

  if (status === 'loading') return <p role="status">Loading…</p>;
  if (status === 'error') {
    return (
      <div role="alert">
        <p>Could not load product: {error.message}</p>
        <button onClick={() => setRefreshCount((n) => n + 1)}>Retry</button>
      </div>
    );
  }

  return (
    <article>
      <h2>{data.name}</h2>
      <p>In stock: {data.stock}</p>
      <button onClick={() => setRefreshCount((n) => n + 1)}>Refresh</button>
      {status === 'refreshing' && <p role="status">Updating…</p>}
      {error && <p role="alert">Couldn't refresh: {error.message}</p>}
    </article>
  );
}
