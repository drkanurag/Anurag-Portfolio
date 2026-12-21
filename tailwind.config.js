/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class', '[data-theme="dark"]'],
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'surface-base': 'rgb(var(--surface-base) / <alpha-value>)',
        'surface-card': 'rgb(var(--surface-card) / <alpha-value>)',
        'surface-elevated': 'rgb(var(--surface-elevated) / <alpha-value>)',
        'surface-glass': 'var(--surface-glass)',
        'text-primary': 'rgb(var(--text-primary) / <alpha-value>)',
        'text-muted': 'rgb(var(--text-muted) / <alpha-value>)',
        'primary-container': 'rgb(var(--accent) / <alpha-value>)',
        'on-accent': 'rgb(var(--on-accent) / <alpha-value>)',
        'accent-secondary': 'rgb(var(--accent-secondary) / <alpha-value>)',
        'accent-success': 'rgb(var(--accent-success) / <alpha-value>)',
        'accent-warning': 'rgb(var(--accent-warning) / <alpha-value>)',
        'accent-danger': 'rgb(var(--accent-danger) / <alpha-value>)',
        'border-glass': 'rgb(var(--border) / <alpha-value>)',
        'surface-container-lowest': 'rgb(var(--surface-base) / <alpha-value>)',
        'surface-container-low': 'rgb(var(--surface-elevated) / <alpha-value>)',
        'surface-container': 'rgb(var(--surface-card) / <alpha-value>)',
        'surface-container-high': 'rgb(var(--surface-elevated) / <alpha-value>)',
        'outline-variant': 'rgb(var(--border) / <alpha-value>)',
        secondary: 'rgb(var(--accent-secondary) / <alpha-value>)',
        tertiary: 'rgb(var(--accent-success) / <alpha-value>)',
        'tertiary-container': 'rgb(var(--accent-success) / <alpha-value>)',
        'secondary-container': 'rgb(var(--accent-secondary) / <alpha-value>)',
        primary: 'rgb(var(--accent) / <alpha-value>)',
        'primary-fixed': 'rgb(var(--accent-secondary) / <alpha-value>)',
        'accent-purple': 'rgb(var(--accent-secondary) / <alpha-value>)',
        error: 'rgb(var(--accent-danger) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'ui-monospace', 'monospace'],
      },
      backgroundImage: {
        'engineering-grid':
          'linear-gradient(to right, rgb(var(--accent-secondary) / 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgb(var(--accent-secondary) / 0.06) 1px, transparent 1px)',
      },
      boxShadow: {
        card: '0 12px 32px -12px rgb(var(--shadow-color) / 0.25)',
        glow: '0 0 24px rgb(var(--accent) / 0.18)',
      },
    },
  },
  plugins: [],
};
