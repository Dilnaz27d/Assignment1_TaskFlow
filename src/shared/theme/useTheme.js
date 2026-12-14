import { useContext } from 'react';
import { ThemeContext } from './ThemeContext';

// Custom hook: any component can read and change the theme.
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used inside <ThemeProvider>');
  }
  return context;
}
