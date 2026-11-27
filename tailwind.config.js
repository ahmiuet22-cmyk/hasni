/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: {
          950: '#070D18',
          900: '#0B1528',
          850: '#0F1E38',
          800: '#142749',
          700: '#1B3563',
          600: '#254A8A',
        },
        pastel: {
          blue: {
            50: '#F0F6FC',
            100: '#E1EDF9',
            200: '#C7E0F7',
            300: '#A3CCF3',
            400: '#79B3EC',
            500: '#5498E4',
            600: '#3A7DCD',
          },
          cream: '#0B1528',
          ivory: '#0F1E38',
          vanilla: '#142749',
          gold: {
            light: '#FDEBB8',
            DEFAULT: '#F5CE66',
            dark: '#DFB15B',
          },
          softslate: '#94A3B8',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        cursive: ['"Great Vibes"', '"Dancing Script"', 'cursive'],
      },
      boxShadow: {
        'soft-glow': '0 8px 30px rgba(121, 179, 236, 0.15)',
        'gold-glow': '0 8px 30px rgba(223, 177, 91, 0.2)',
        'luxury': '0 20px 40px -15px rgba(58, 125, 205, 0.08), 0 0 15px rgba(245, 239, 225, 0.5)',
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 7s ease-in-out 2s infinite',
        'float-gentle': 'float 5s ease-in-out 1s infinite',
        'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
        'sparkle': 'sparkle 2.5s ease-in-out infinite',
        'drift': 'drift 25s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-12px) rotate(1.5deg)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.8', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.03)' },
        },
        sparkle: {
          '0%, 100%': { opacity: '0.2', transform: 'scale(0.8)' },
          '50%': { opacity: '1', transform: 'scale(1.2)' },
        },
        drift: {
          '0%': { transform: 'translateX(-5%)' },
          '100%': { transform: 'translateX(5%)' },
        }
      }
    },
  },
  plugins: [],
}
