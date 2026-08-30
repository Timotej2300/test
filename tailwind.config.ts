import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        aqua: {
          50: '#eaf7ff',
          100: '#d2edff',
          200: '#a4dbff',
          300: '#6fc4ff',
          400: '#3aa8ff',
          500: '#1c8bf5',
          600: '#0f6bd6',
          700: '#1054a8',
          800: '#14458a',
          900: '#153a6e',
          950: '#0d2244'
        },
        surface: {
          light: '#f4f7fb',
          card: '#ffffff',
          dark: '#070a12',
          darkcard: '#0d1220'
        }
      },
      fontFamily: {
        sans: ['var(--font-sans)'],
        mono: ['var(--font-mono)']
      },
      backgroundImage: {
        'ore-glow': 'radial-gradient(circle at top left, rgba(58,168,255,0.22), transparent 55%)',
        'nc-glow': 'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(58,168,255,0.16), transparent 70%)'
      },
      borderRadius: {
        xl2: '1.1rem'
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        }
      },
      animation: {
        fadeUp: 'fadeUp .35s ease-out both'
      }
    }
  },
  plugins: []
}

export default config
