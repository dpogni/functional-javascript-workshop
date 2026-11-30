import { render, screen, renderHook, within } from '@testing-library/react';
import { LocaleProvider, useLocale, Greeting } from '@ex/r2-05-locale-context/locale.jsx';

const Page = () => (
  <main>
    <section>
      <Greeting name="Ada" />
    </section>
  </main>
);

describe('5 · Context basics: locale', () => {
  test("useLocale is 'en' without a provider", () => {
    expect(renderHook(() => useLocale()).result.current).toBe('en');
  });

  test('useLocale returns the provider value', () => {
    const { result } = renderHook(() => useLocale(), {
      wrapper: ({ children }) => <LocaleProvider locale="fr">{children}</LocaleProvider>,
    });
    expect(result.current).toBe('fr');
  });

  test('Greeting renders in each language, even deeply nested', () => {
    const { rerender } = render(
      <LocaleProvider locale="fr">
        <Page />
      </LocaleProvider>
    );
    expect(screen.getByText('Bonjour, Ada !')).toBeInTheDocument();
    rerender(
      <LocaleProvider locale="es">
        <Page />
      </LocaleProvider>
    );
    expect(screen.getByText('Hola, Ada!')).toBeInTheDocument();
  });

  test('English without a provider, and for unknown locales', () => {
    const { rerender } = render(<Greeting name="Ada" />);
    expect(screen.getByText('Hello, Ada!')).toBeInTheDocument();
    rerender(
      <LocaleProvider locale="xx">
        <Greeting name="Ada" />
      </LocaleProvider>
    );
    expect(screen.getByText('Hello, Ada!')).toBeInTheDocument();
  });

  test('the nearest provider wins', () => {
    render(
      <LocaleProvider locale="fr">
        <div data-testid="outer">
          <Greeting name="A" />
        </div>
        <LocaleProvider locale="es">
          <div data-testid="inner">
            <Greeting name="B" />
          </div>
        </LocaleProvider>
      </LocaleProvider>
    );
    expect(within(screen.getByTestId('outer')).getByText('Bonjour, A !')).toBeInTheDocument();
    expect(within(screen.getByTestId('inner')).getByText('Hola, B!')).toBeInTheDocument();
  });
});
