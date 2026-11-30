import { useState } from 'react';
import { render, screen, fireEvent, renderHook, within } from '@testing-library/react';
import { UnitsProvider, useUnits, UnitsToggle, Distance } from '@ex/r2-08-units-provider/units.jsx';

describe('8 · Units provider (metric / imperial)', () => {
  test('metric by default; initialUnits is respected', () => {
    const { unmount } = render(
      <UnitsProvider>
        <Distance km={5} />
      </UnitsProvider>
    );
    expect(screen.getByText('5 km')).toBeInTheDocument();
    unmount();
    render(
      <UnitsProvider initialUnits="imperial">
        <Distance km={5} />
      </UnitsProvider>
    );
    expect(screen.getByText('3.1 mi')).toBeInTheDocument();
  });

  test('UnitsToggle switches every Distance and its own label', () => {
    render(
      <UnitsProvider>
        <UnitsToggle />
        <Distance km={10} />
        <div>
          <Distance km={42.195} />
        </div>
      </UnitsProvider>
    );
    const button = screen.getByRole('button', { name: 'Switch to imperial' });
    fireEvent.click(button);
    expect(screen.getByText('6.2 mi')).toBeInTheDocument();
    expect(screen.getByText('26.2 mi')).toBeInTheDocument();
    expect(button).toHaveTextContent('Switch to metric');
    fireEvent.click(button);
    expect(screen.getByText('10 km')).toBeInTheDocument();
  });

  test('sibling providers are independent', () => {
    render(
      <>
        <div data-testid="a">
          <UnitsProvider>
            <UnitsToggle />
            <Distance km={1} />
          </UnitsProvider>
        </div>
        <div data-testid="b">
          <UnitsProvider>
            <Distance km={1} />
          </UnitsProvider>
        </div>
      </>
    );
    fireEvent.click(within(screen.getByTestId('a')).getByRole('button'));
    expect(within(screen.getByTestId('a')).getByText('0.6 mi')).toBeInTheDocument();
    expect(within(screen.getByTestId('b')).getByText('1 km')).toBeInTheDocument();
  });

  test('useUnits throws a helpful error outside a provider', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => renderHook(() => useUnits())).toThrow(/UnitsProvider/);
    spy.mockRestore();
  });

  test('toggleUnits keeps the same identity across re-renders', () => {
    const seen = [];
    function Spy() {
      seen.push(useUnits().toggleUnits);
      return null;
    }
    function Parent() {
      const [n, setN] = useState(0);
      return (
        <>
          <button onClick={() => setN(n + 1)}>rerender</button>
          <UnitsProvider>
            <Spy />
            <UnitsToggle />
          </UnitsProvider>
        </>
      );
    }
    render(<Parent />);
    fireEvent.click(screen.getByText('rerender'));
    fireEvent.click(screen.getByText('Switch to imperial'));
    expect(seen.length).toBeGreaterThanOrEqual(3);
    expect(new Set(seen).size).toBe(1);
  });
});
