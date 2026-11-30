import { useEffect } from 'react';

export default function useBodyClass(className) {
  useEffect(() => {
    if (!className) return undefined;
    // If someone else already added it, it isn't ours to remove.
    const alreadyThere = document.body.classList.contains(className);
    if (!alreadyThere) document.body.classList.add(className);
    return () => {
      if (!alreadyThere) document.body.classList.remove(className);
    };
  }, [className]);
}
