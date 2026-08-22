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
          50: '#effcfd',
          100: '#d6f7fa',
          200: '#aeeef5',
          300: '#78e0eb',
          400: '#3cc9da',
          500: '#1aa9bf',
          600: '#15879e',
          700: '#186c80',
          800: '#1b5769',
          900: '#1a4959',
          950: '#0f2f38'
        },
        surface: {
          light: '#f6f9fa',
          card: '#ffffff',
          dark: '#0b1416',
          darkcard: '#101c1f'
        }
      },
      fontFamily: {
        sans: ['var(--font-sans)'],
        mono: ['var(--font-mono)']
      },
      backgroundImage: {
        'ore-glow': 'radial-gradient(circle at top left, rgba(60,201,218,0.18), transparent 55%)'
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
