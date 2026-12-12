import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContextValue';

/**
 * Custom hook to read and toggle the active Dark/Light theme.
 */
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used inside a ThemeProvider');
  }
  return context;
}
