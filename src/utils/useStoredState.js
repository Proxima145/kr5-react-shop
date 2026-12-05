import { useEffect, useState } from 'react';

export function useStoredState(key, initialValue, normalize) {
  const [value, setValue] = useState(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(key));
      return normalize(stored) ?? initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      if (value === initialValue) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // The app still works with in-memory state when storage is disabled.
    }
  }, [key, value, initialValue]);

  return [value, setValue];
}
