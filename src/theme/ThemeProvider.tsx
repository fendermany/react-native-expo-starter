import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { useColorScheme } from 'react-native';
import { DarkTheme, DefaultTheme, type Theme } from '@react-navigation/native';

import { darkPalette, lightPalette, type Palette } from './index';

type Mode = 'light' | 'dark';

interface ThemeContextValue {
  mode: Mode;
  palette: Palette;
  navigationTheme: Theme;
  toggle: () => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const systemScheme = useColorScheme();
  const [override, setOverride] = useState<Mode | null>(null);

  const mode: Mode = override ?? (systemScheme === 'dark' ? 'dark' : 'light');

  const value = useMemo<ThemeContextValue>(() => {
    const palette = mode === 'dark' ? darkPalette : lightPalette;
    const base = mode === 'dark' ? DarkTheme : DefaultTheme;

    const navigationTheme: Theme = {
      ...base,
      colors: {
        ...base.colors,
        background: palette.background,
        card: palette.card,
        text: palette.text,
        primary: palette.primary,
        border: palette.border,
      },
    };

    return {
      mode,
      palette,
      navigationTheme,
      toggle: () => setOverride(mode === 'dark' ? 'light' : 'dark'),
    };
  }, [mode]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
