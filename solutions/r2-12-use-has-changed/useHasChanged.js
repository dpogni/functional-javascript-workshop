import { useEffect, useRef } from 'react';

// Can't be confused with any real value, including undefined.
const NOTHING = Symbol('nothing');

export default function useHasChanged(value) {
  const previous = useRef(NOTHING);
  const changed = previous.current !== NOTHING && !Object.is(previous.current, value);

  useEffect(() => {
    previous.current = value;
  });

  return changed;
}
