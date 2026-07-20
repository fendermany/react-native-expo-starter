export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const radius = {
  sm: 6,
  md: 10,
  lg: 16,
  full: 999,
} as const;

export const typography = {
  h1: { fontSize: 28, fontWeight: '700' },
  h2: { fontSize: 22, fontWeight: '600' },
  body: { fontSize: 16, fontWeight: '400' },
  caption: { fontSize: 13, fontWeight: '400' },
} as const;

export interface Palette {
  background: string;
  card: string;
  text: string;
  textMuted: string;
  primary: string;
  border: string;
}

export const lightPalette: Palette = {
  background: '#ffffff',
  card: '#f7f7f9',
  text: '#1a1a1a',
  textMuted: '#6b6b70',
  primary: '#3a6df0',
  border: '#e4e4e8',
};

export const darkPalette: Palette = {
  background: '#0e0e11',
  card: '#1a1a20',
  text: '#f2f2f5',
  textMuted: '#9a9aa2',
  primary: '#5a86ff',
  border: '#2a2a32',
};
