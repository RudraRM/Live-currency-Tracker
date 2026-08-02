/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        grotesk: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        void: {
          950: '#05060a',
          900: '#0a0c14',
          800: '#11141f',
          700: '#181c2b',
        },
        flux: {
          cyan: '#4df0ff',
          violet: '#8b5cf6',
          lime: '#c8ff4d',
          magenta: '#ff4dd8',
        },
      },
      boxShadow: {
        glass: '0 8px 40px -12px rgba(0,0,0,0.9), inset 0 1px 0 0 rgba(255,255,255,0.06)',
        brutal: '6px 6px 0 0 rgba(77,240,255,0.85)',
        'brutal-sm': '3px 3px 0 0 rgba(77,240,255,0.85)',
      },
      backgroundImage: {
        'grid-fade':
          'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
      },
      backgroundSize: {
        grid: '56px 56px',
      },
      keyframes: {
        drift: {
          '0%, 100%': { transform: 'translate3d(0,0,0) scale(1)' },
          '50%': { transform: 'translate3d(4%, -6%, 0) scale(1.12)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        drift: 'drift 18s ease-in-out infinite',
        shimmer: 'shimmer 1.8s infinite',
        marquee: 'marquee 40s linear infinite',
      },
    },
  },
  plugins: [],
};
