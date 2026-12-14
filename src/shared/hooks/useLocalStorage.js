import { useEffect, useState } from 'react';
import { storage } from '../lib/storage';

// Works like useState, but the value is also saved in localStorage,
// so it survives a page reload. Used for the theme setting.
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => storage.load(key, initialValue));

  useEffect(() => {
    storage.save(key, value);
  }, [key, value]);

  return [value, setValue];
}
