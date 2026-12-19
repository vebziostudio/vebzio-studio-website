import type { Config } from 'tailwindcss';

export default {
  darkMode: 'class',
  content: [
    './index.html',
    './pricing.html',
    './privacy.html',
    './terms.html',
    './admin.html',
    './404.html',
    './pricing/**/*.html',
    './about/**/*.html',
    './contact/**/*.html',
    './services/**/*.html',
    './solutions/**/*.html',
    './projects/**/*.html',
    './insights/**/*.html',
    './src/**/*.{ts,js,html}'
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Plus Jakarta Sans Variable"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Inter Variable"', '"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono Variable"', '"JetBrains Mono"', 'ui-monospace', 'monospace']
      },
      colors: {
        brand: {
          50: '#EEF2FF',
          100: '#E0E7FF',
          200: '#C7D2FE',
          400: '#818CF8',
          500: '#6366F1',
          600: '#4F46E5',
          700: '#4338CA',
          900: '#312E81'
        },
        emerald: {
          400: '#34D399',
          500: '#10B981',
          600: '#059669'
        },
        slate: {
          950: '#090D16'
        }
      },
      boxShadow: {
        card: '0 10px 30px -10px rgba(15, 23, 42, 0.08), 0 4px 10px -6px rgba(15, 23, 42, 0.04)',
        glow: '0 20px 45px -12px rgba(79, 70, 229, 0.25)'
      }
    }
  },
  plugins: []
} satisfies Config;

