import { act, render, screen, fireEvent } from '@testing-library/react';
import SearchResults from '@ex/34-review-effect-deps/SearchResults.jsx';

// A fake search API whose requests finish only when the test says so.
function fakeApi() {
  const requests = [];
  const search = vi.fn((query, options) => {
    let resolve;
    const promise = new Promise((res) => {
      resolve = res;
    });
    requests.push({ query, options, resolve });
    return promise;
  });
  return { search, requests };
}

const TEAS = [
  { id: 1, name: 'Green tea' },
  { id: 2, name: 'Black tea' },
  { id: 3, name: 'Mint tea' },
];
const finish = (request, data) => act(async () => request.resolve(data));
const names = () => screen.queryAllByRole('listitem').map((li) => li.textContent);

describe('34 · Code review: search results', () => {
  test('searches once on mount with the query and options', () => {
    const api = fakeApi();
    render(<SearchResults query="tea" search={api.search} />);
    expect(api.search).toHaveBeenCalledTimes(1);
    expect(api.search).toHaveBeenCalledWith('tea', { inStockOnly: false, limit: 20 });
  });

  test('shows the results when they arrive', async () => {
    const api = fakeApi();
    render(<SearchResults query="tea" search={api.search} />);
    await finish(api.requests[0], TEAS);
    expect(names()).toEqual(['Green tea', 'Black tea', 'Mint tea']);
  });

  test('does not search again just because results arrived', async () => {
    const api = fakeApi();
    render(<SearchResults query="tea" search={api.search} />);
    await finish(api.requests[0], TEAS);
    expect(api.search).toHaveBeenCalledTimes(1);
  });

  test('typing in Highlight does not search again', async () => {
    const api = fakeApi();
    render(<SearchResults query="tea" search={api.search} />);
    await finish(api.requests[0], TEAS);
    fireEvent.change(screen.getByLabelText('Highlight'), { target: { value: 'mint' } });
    fireEvent.change(screen.getByLabelText('Highlight'), { target: { value: 'gre' } });
    expect(api.search).toHaveBeenCalledTimes(1);
    expect(screen.getByText('Green tea').tagName).toBe('MARK');
  });

  test('toggling "In stock only" searches again, once', async () => {
    const api = fakeApi();
    render(<SearchResults query="tea" search={api.search} />);
    await finish(api.requests[0], TEAS);
    fireEvent.click(screen.getByLabelText('In stock only'));
    expect(api.search).toHaveBeenCalledTimes(2);
    expect(api.search).toHaveBeenLastCalledWith('tea', { inStockOnly: true, limit: 20 });
    await finish(api.requests[1], [TEAS[0]]);
    expect(names()).toEqual(['Green tea']);
    expect(api.search).toHaveBeenCalledTimes(2);
  });

  test('a new query searches again, once', async () => {
    const api = fakeApi();
    const { rerender } = render(<SearchResults query="tea" search={api.search} />);
    await finish(api.requests[0], TEAS);
    rerender(<SearchResults query="coffee" search={api.search} />);
    expect(api.search).toHaveBeenCalledTimes(2);
    expect(api.requests[1].query).toBe('coffee');
  });

  test('a slow response for an old query never replaces the new results', async () => {
    const api = fakeApi();
    const { rerender } = render(<SearchResults query="tea" search={api.search} />);
    rerender(<SearchResults query="coffee" search={api.search} />);
    const coffeeRequest = api.requests.find((r) => r.query === 'coffee');
    await finish(coffeeRequest, [{ id: 9, name: 'Espresso' }]);
    await finish(api.requests[0], TEAS); // the tea search answers last
    expect(names()).toEqual(['Espresso']);
  });
});
