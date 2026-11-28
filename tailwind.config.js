/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dossier: {
          bg: 'var(--bg)',
          surface: 'var(--surface)',
          'surface-elevated': 'var(--surface-elevated)',
          border: 'var(--border)',
          'border-subtle': 'var(--border-subtle)',
          muted: 'var(--text-muted)',
          secondary: 'var(--text-secondary)',
          primary: 'var(--text-primary)',
          accent: 'var(--accent)',
          'accent-glow': 'var(--accent-glow)',
          focus: 'var(--focus)',
        }
      },
      fontFamily: {
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['Geist', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      letterSpacing: {
        'tightest': '-0.035em',
        'tighter': '-0.02em',
        'widest-tech': '0.18em',
      }
    },
  },
  plugins: [],
}
