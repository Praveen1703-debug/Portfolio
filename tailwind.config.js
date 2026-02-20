/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
        mono: ['DM Mono', 'monospace'],
      },
      colors: {
        ink: {
          DEFAULT: '#0C0C0E',
          50: '#F4F3F0',
          100: '#E8E6E0',
          200: '#C8C5BC',
          300: '#9B9791',
          400: '#6B6A6E',
          500: '#3A3A3F',
          600: '#222226',
          700: '#18181C',
          800: '#111113',
          900: '#0C0C0E',
        },
        lime: {
          DEFAULT: '#CBFF47',
          dim: '#A8D93B',
        },
        violet: {
          DEFAULT: '#7B61FF',
          dim: '#5B41DF',
        },
        coral: {
          DEFAULT: '#FF6B47',
          dim: '#E0512E',
        },
        emerald: {
          DEFAULT: '#4ADE80',
        }
      },
      backgroundImage: {
        'grid-dark': "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
        'grid-light': "linear-gradient(rgba(0,0,0,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.05) 1px, transparent 1px)",
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
      backgroundSize: {
        'grid': '48px 48px',
      },
      animation: {
        'marquee': 'marquee 30s linear infinite',
        'float': 'float 5s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'gradient-x': 'gradient-x 8s ease infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'gradient-x': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        }
      },
      boxShadow: {
        'lime': '0 0 40px rgba(203,255,71,0.15)',
        'violet': '0 0 40px rgba(123,97,255,0.2)',
        'glow': '0 8px 32px rgba(0,0,0,0.4)',
      }
    },
  },
  plugins: [],
}
