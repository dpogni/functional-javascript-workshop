// TODO: implement UnitsProvider, useUnits, UnitsToggle and Distance (see README.md)

export function UnitsProvider({ initialUnits = 'metric', children }) {
  return children;
}

export function useUnits() {
  return { units: 'metric', toggleUnits: () => {} };
}

export function UnitsToggle() {
  return <button>Toggle</button>;
}

export function Distance({ km }) {
  return <span>{km}</span>;
}
