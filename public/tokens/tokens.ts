// becker-ds — TypeScript tokens
// Usage: import { tokens, themes } from 'becker-ds/tokens'

export const primitives = {
  neutral: {
    black:     '#000000',
    900:       '#0D0F12',
    800:       '#11212B',
    700:       '#1A2A35',
    600:       '#2A3A45',
    500:       '#4A5A65',
    400:       '#7A8A95',
    300:       '#AABAC5',
    200:       '#D5DFE5',
    100:       '#EDF2F5',
    50:        '#F7FAFB',
    white:     '#FFFFFF',
    cream:     '#F5F0E8',
    creamDark: '#E8E0D0',
  },
  blue: {
    slateDark:    '#0D1B2A',
    slate:        '#1C3248',
    slateMid:     '#2A4A65',
    electric:     '#0090D6',
    electricMuted:'#005581',
    sky:          '#5BB8E8',
  },
  green: { vivid: '#399646', deep: '#2A7D39' },
  red:   { vivid: '#D83726', deep: '#992313' },
  orange:{ gold: '#FBAC42', goldDeep: '#CE8F36', burnt: '#C96A1A' },
} as const;

export type Theme = 'midnight-blueprint' | 'light-field' | 'raw-light';

export type ThemeTokens = {
  bg: { base: string; surface: string; elevated: string };
  text: { primary: string; secondary: string; muted: string; inverse: string; onAccent: string };
  accent: { energy: string; energySubtle: string; data: string; dataSubtle: string; positive: string; negative: string };
  border: { default: string; subtle: string; strong: string; accent: string };
};

export const themes: Record<Theme, ThemeTokens> = {
  'midnight-blueprint': {
    bg:     { base: '#0D1B2A', surface: '#1C3248', elevated: '#2A4A65' },
    text:   { primary: '#F5F0E8', secondary: '#AABAC5', muted: '#7A8A95', inverse: '#0D0F12', onAccent: '#0D0F12' },
    accent: { energy: '#FBAC42', energySubtle: '#CE8F36', data: '#0090D6', dataSubtle: '#005581', positive: '#399646', negative: '#D83726' },
    border: { default: '#2A4A65', subtle: '#1C3248', strong: '#7A8A95', accent: '#FBAC42' },
  },
  'light-field': {
    bg:     { base: '#F5F0E8', surface: '#E8E0D0', elevated: '#FFFFFF' },
    text:   { primary: '#11212B', secondary: '#4A5A65', muted: '#7A8A95', inverse: '#F5F0E8', onAccent: '#FFFFFF' },
    accent: { energy: '#C96A1A', energySubtle: '#FBAC42', data: '#005581', dataSubtle: '#5BB8E8', positive: '#2A7D39', negative: '#992313' },
    border: { default: '#D5DFE5', subtle: '#EDF2F5', strong: '#4A5A65', accent: '#C96A1A' },
  },
  'raw-light': {
    bg:     { base: '#FFFFFF', surface: '#F7FAFB', elevated: '#EDF2F5' },
    text:   { primary: '#0D0F12', secondary: '#4A5A65', muted: '#7A8A95', inverse: '#FFFFFF', onAccent: '#FFFFFF' },
    accent: { energy: '#C96A1A', energySubtle: '#FBAC42', data: '#005581', dataSubtle: '#5BB8E8', positive: '#2A7D39', negative: '#992313' },
    border: { default: '#D5DFE5', subtle: '#EDF2F5', strong: '#1A2A35', accent: '#C96A1A' },
  },
};

export const typography = {
  fonts: {
    headline: "'Roboto Slab', 'Clarendon', Georgia, serif",
    mono:     "'Roboto Mono', 'Courier Prime', 'Courier New', monospace",
    body:     "'Inter', system-ui, -apple-system, sans-serif",
  },
  scale: {
    '2xs': '9px',  xs: '11px', sm: '13px',
    md: '16px',    lg: '20px', xl: '24px',
    '2xl': '32px', '3xl': '40px', '4xl': '48px',
    '5xl': '56px', '6xl': '72px', '7xl': '96px',
  },
  weight: {
    light: 300, regular: 400, medium: 500,
    semibold: 600, bold: 700, black: 900,
  },
} as const;

export const spacing = {
  0: '0px',   1: '4px',   2: '8px',   3: '12px',
  4: '16px',  5: '20px',  6: '24px',  8: '32px',
  10: '40px', 12: '48px', 16: '64px', 20: '80px',
  24: '96px', 32: '128px', 64: '256px',
} as const;

export const radius = {
  none: '0px', sm: '2px', md: '4px', lg: '8px',
  xl: '12px',  '2xl': '16px', pill: '9999px',
} as const;

export const tokens = { primitives, themes, typography, spacing, radius } as const;
export default tokens;
