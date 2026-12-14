import { useEffect, useMemo } from 'react';
import { ThemeContext } from './ThemeContext';
import { useLocalStorage } from '../hooks/useLocalStorage';

// Provides the current theme ("light" | "dark") to the whole app.
// The theme is applied as <html data-theme="dark">, and CSS variables do the rest.
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useLocalStorage('taskflow-theme', 'light');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const value = useMemo(
    () => ({
      theme,
      toggleTheme: () => setTheme((current) => (current === 'light' ? 'dark' : 'light')),
    }),
    [theme, setTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
