/** @type {import('tailwindcss').Config} */
// becker-ds — Tailwind theme extension
// Usage: copy this into your project's tailwind.config.js theme.extend

const becker = {
  colors: {
    // Semantic (CSS var references — requires tokens.css to be loaded)
    bg:              'var(--color-bg)',
    surface:         'var(--color-surface)',
    elevated:        'var(--color-elevated)',
    text:            'var(--color-text)',
    'text-2':        'var(--color-text-2)',
    'text-muted':    'var(--color-text-muted)',
    'text-inverse':  'var(--color-text-inverse)',
    'on-accent':     'var(--color-on-accent)',
    accent:          'var(--color-accent)',
    'accent-subtle': 'var(--color-accent-subtle)',
    data:            'var(--color-data)',
    'data-subtle':   'var(--color-data-subtle)',
    positive:        'var(--color-positive)',
    negative:        'var(--color-negative)',
    border:          'var(--color-border)',
    'border-subtle': 'var(--color-border-subtle)',
    'border-strong': 'var(--color-border-strong)',
    'border-accent': 'var(--color-border-accent)',

    // Primitives (static, no CSS vars needed)
    neutral: {
      black:      '#000000',
      900:        '#0D0F12',
      800:        '#11212B',
      700:        '#1A2A35',
      600:        '#2A3A45',
      500:        '#4A5A65',
      400:        '#7A8A95',
      300:        '#AABAC5',
      200:        '#D5DFE5',
      100:        '#EDF2F5',
      50:         '#F7FAFB',
      white:      '#FFFFFF',
      cream:      '#F5F0E8',
      'cream-dark':'#E8E0D0',
    },
    blue: {
      'slate-dark':     '#0D1B2A',
      slate:            '#1C3248',
      'slate-mid':      '#2A4A65',
      electric:         '#0090D6',
      'electric-muted': '#005581',
      sky:              '#5BB8E8',
    },
    green: { vivid: '#399646', deep: '#2A7D39' },
    red:   { vivid: '#D83726', deep: '#992313' },
    orange:{ gold: '#FBAC42', 'gold-deep': '#CE8F36', burnt: '#C96A1A' },
  },

  fontFamily: {
    headline: ["'Roboto Slab'", "'Clarendon'", 'Georgia', 'serif'],
    mono:     ["'Roboto Mono'", "'Courier Prime'", "'Courier New'", 'monospace'],
    body:     ["'Inter'", 'system-ui', '-apple-system', 'sans-serif'],
  },

  fontSize: {
    '2xs': ['9px',  { lineHeight: '1.25' }],
    xs:    ['11px', { lineHeight: '1.45' }],
    sm:    ['13px', { lineHeight: '1.5'  }],
    md:    ['16px', { lineHeight: '1.625'}],
    lg:    ['20px', { lineHeight: '1.6'  }],
    xl:    ['24px', { lineHeight: '1.4'  }],
    '2xl': ['32px', { lineHeight: '1.25' }],
    '3xl': ['40px', { lineHeight: '1.2'  }],
    '4xl': ['48px', { lineHeight: '1.167'}],
    '5xl': ['56px', { lineHeight: '1.143'}],
    '6xl': ['72px', { lineHeight: '1.111'}],
    '7xl': ['96px', { lineHeight: '1.042'}],
  },

  spacing: {
    0: '0px',   1: '4px',   2: '8px',   3: '12px',
    4: '16px',  5: '20px',  6: '24px',  8: '32px',
    10: '40px', 12: '48px', 16: '64px', 20: '80px',
    24: '96px', 32: '128px',40: '160px',48: '192px', 64: '256px',
  },

  borderRadius: {
    none: '0px', sm: '2px', md: '4px', lg: '8px',
    xl: '12px', '2xl': '16px', pill: '9999px',
  },
};

module.exports = {
  theme: {
    extend: becker,
  },
};
