/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        abyss: {
          950: '#050B14',
          900: '#0A1628',
          800: '#0D1F35',
          700: '#123049',
          600: '#1B4262',
        },
        aqua: {
          400: '#5EEAD4',
          500: '#22D3EE',
          600: '#0EA5A4',
          700: '#0B8A8A',
        },
        amber: {
          400: '#F5B342',
        },
        coral: {
          400: '#F0725E',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      backgroundImage: {
        'depth-gradient': 'radial-gradient(120% 120% at 10% 0%, #123049 0%, #0A1628 45%, #050B14 100%)',
      },
      keyframes: {
        flow: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '200% 50%' },
        },
        rise: {
          '0%': { transform: 'translateY(6px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        ripple: {
          '0%': { transform: 'scale(0.9)', opacity: '0.6' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
      },
      animation: {
        flow: 'flow 6s linear infinite',
        rise: 'rise 0.6s ease-out both',
        ripple: 'ripple 2.4s ease-out infinite',
      },
    },
  },
  plugins: [],
}
