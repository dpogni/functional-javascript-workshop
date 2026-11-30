import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const UnitsContext = createContext(null);
const KM_TO_MI = 0.621371;

export function UnitsProvider({ initialUnits = 'metric', children }) {
  const [units, setUnits] = useState(initialUnits);
  const toggleUnits = useCallback(() => setUnits((u) => (u === 'metric' ? 'imperial' : 'metric')), []);
  const value = useMemo(() => ({ units, toggleUnits }), [units, toggleUnits]);
  return <UnitsContext.Provider value={value}>{children}</UnitsContext.Provider>;
}

export function useUnits() {
  const ctx = useContext(UnitsContext);
  if (ctx === null) throw new Error('useUnits must be used inside a <UnitsProvider>');
  return ctx;
}

export function UnitsToggle() {
  const { units, toggleUnits } = useUnits();
  return <button onClick={toggleUnits}>{units === 'metric' ? 'Switch to imperial' : 'Switch to metric'}</button>;
}

export function Distance({ km }) {
  const { units } = useUnits();
  return <span>{units === 'metric' ? `${km} km` : `${(km * KM_TO_MI).toFixed(1)} mi`}</span>;
}
