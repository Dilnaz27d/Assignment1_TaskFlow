import { createContext } from 'react';

// Context API is used for the theme because it is a simple UI setting
// that many components read but almost never change.
export const ThemeContext = createContext(null);
