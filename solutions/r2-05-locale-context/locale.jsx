import { createContext, useContext } from 'react';

// Without a provider, components get 'en'.
const LocaleContext = createContext('en');

const GREETINGS = {
  en: (name) => `Hello, ${name}!`,
  fr: (name) => `Bonjour, ${name} !`,
  es: (name) => `Hola, ${name}!`,
};

export function LocaleProvider({ locale, children }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  return useContext(LocaleContext);
}

export function Greeting({ name }) {
  const locale = useLocale();
  const greet = GREETINGS[locale] ?? GREETINGS.en;
  return <p>{greet(name)}</p>;
}
