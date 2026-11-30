import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ProductDetails from '@ex/r2-29-product-details-fetch/ProductDetails.jsx';

function fakeApi() {
  const requests = [];
  const fetchProduct = vi.fn((id, options = {}) => {
    let resolve;
    let reject;
    const promise = new Promise((res, rej) => {
      resolve = res;
      reject = rej;
    });
    requests.push({ id, signal: options.signal, resolve, reject });
    return promise;
  });
  return { fetchProduct, requests };
}
const finish = (r, data) => act(async () => r.resolve(data));
const fail = (r, message) => act(async () => r.reject(new Error(message)));
const LAMP = { name: 'Desk lamp', price: 40, stock: 12 };
const CHAIR = { name: 'Chair', price: 90, stock: 3 };
const status = () => screen.queryByRole('status');
const alert = () => screen.queryByRole('alert');
const heading = () => screen.queryByRole('heading', { level: 2 });

describe('29 · Data fetching with refresh: product details', () => {
  test('loads with Loading…, then shows the product', async () => {
    const api = fakeApi();
    render(<ProductDetails productId="p1" fetchProduct={api.fetchProduct} />);
    expect(status()).toHaveTextContent('Loading…');
    expect(api.requests[0].signal).toBeInstanceOf(AbortSignal);
    await finish(api.requests[0], LAMP);
    expect(heading()).toHaveTextContent('Desk lamp');
    expect(screen.getByText('In stock: 12')).toBeInTheDocument();
    expect(status()).not.toBeInTheDocument();
  });

  test('Refresh keeps the current data visible while updating', async () => {
    const user = userEvent.setup();
    const api = fakeApi();
    render(<ProductDetails productId="p1" fetchProduct={api.fetchProduct} />);
    await finish(api.requests[0], LAMP);
    await user.click(screen.getByRole('button', { name: 'Refresh' }));
    expect(api.requests[1].id).toBe('p1');
    expect(heading()).toHaveTextContent('Desk lamp');
    expect(status()).toHaveTextContent('Updating…');
    await finish(api.requests[1], { ...LAMP, stock: 7 });
    expect(screen.getByText('In stock: 7')).toBeInTheDocument();
    expect(status()).not.toBeInTheDocument();
  });

  test('a failed refresh keeps the old data and shows an alert', async () => {
    const user = userEvent.setup();
    const api = fakeApi();
    render(<ProductDetails productId="p1" fetchProduct={api.fetchProduct} />);
    await finish(api.requests[0], LAMP);
    await user.click(screen.getByRole('button', { name: 'Refresh' }));
    await fail(api.requests[1], 'Timeout');
    expect(heading()).toHaveTextContent('Desk lamp');
    expect(alert()).toHaveTextContent("Couldn't refresh: Timeout");
  });

  test('a failed first load shows an error with Retry', async () => {
    const user = userEvent.setup();
    const api = fakeApi();
    render(<ProductDetails productId="p1" fetchProduct={api.fetchProduct} />);
    await fail(api.requests[0], 'Not found');
    expect(alert()).toHaveTextContent('Could not load product: Not found');
    await user.click(screen.getByRole('button', { name: 'Retry' }));
    expect(status()).toHaveTextContent('Loading…');
    await finish(api.requests[1], LAMP);
    expect(heading()).toHaveTextContent('Desk lamp');
  });

  test('a new productId clears the old product and ignores its late response', async () => {
    const api = fakeApi();
    const { rerender } = render(<ProductDetails productId="p1" fetchProduct={api.fetchProduct} />);
    await finish(api.requests[0], LAMP);
    rerender(<ProductDetails productId="p2" fetchProduct={api.fetchProduct} />);
    expect(status()).toHaveTextContent('Loading…');
    expect(heading()).not.toBeInTheDocument();
    rerender(<ProductDetails productId="p3" fetchProduct={api.fetchProduct} />);
    expect(api.requests[1].signal.aborted).toBe(true);
    await finish(api.requests[2], CHAIR);
    await finish(api.requests[1], LAMP);
    expect(heading()).toHaveTextContent('Chair');
  });

  test('a superseded refresh is ignored; unmount aborts', async () => {
    const user = userEvent.setup();
    const api = fakeApi();
    const { unmount } = render(<ProductDetails productId="p1" fetchProduct={api.fetchProduct} />);
    await finish(api.requests[0], LAMP);
    await user.click(screen.getByRole('button', { name: 'Refresh' }));
    await user.click(screen.getByRole('button', { name: 'Refresh' }));
    await finish(api.requests[2], { ...LAMP, stock: 2 });
    await finish(api.requests[1], { ...LAMP, stock: 99 });
    expect(screen.getByText('In stock: 2')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Refresh' }));
    unmount();
    expect(api.requests[3].signal.aborted).toBe(true);
  });
});
