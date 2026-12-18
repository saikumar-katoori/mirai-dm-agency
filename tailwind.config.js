const colorVar = (token) =>
  `color-mix(in srgb, var(${token}) calc(<alpha-value> * 100%), transparent)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        mirai: {
          bg: colorVar('--color-bg'),
          surface: colorVar('--color-surface'),
          elevated: colorVar('--color-elevated'),
          text: colorVar('--color-text'),
          muted: colorVar('--color-text-muted'),
          subtle: colorVar('--color-text-subtle'),
          burgundy: colorVar('--color-burgundy'),
          deep: colorVar('--color-burgundy-deep'),
          accent: colorVar('--color-burgundy-accent'),
          border: 'var(--color-border)',
        },
      },
      fontFamily: {
        display: 'var(--font-display)',
        sans: 'var(--font-sans)',
        mono: 'var(--font-mono)',
      },
      transitionTimingFunction: {
        editorial: 'var(--ease-editorial)',
      },
    },
  },
  plugins: [],
};
