/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#FBF8EE',
          100: '#F7F1D8',
          200: '#EEDFA8',
          300: '#F2D58A', // Champagne gold
          400: '#FFD76A', // Warm golden yellow
          500: '#D4AF37', // Metallic gold (Primary accent)
          600: '#B89327',
          700: '#8C6E1B',
          800: '#66501F', // Subtle dark gold (Borders)
          900: '#3D3012',
          DEFAULT: '#D4AF37',
          metallic: '#D4AF37',
          champagne: '#F2D58A',
          highlight: '#FFD76A',
          dark: '#66501F',
          muted: '#A68832',
        },
        primary: {
          50: '#FBF8EE',
          100: '#F7F1D8',
          200: '#EEDFA8',
          300: '#F2D58A',
          400: '#FFD76A',
          500: '#D4AF37',
          600: '#B89327',
          700: '#8C6E1B',
          800: '#66501F',
          900: '#3D3012',
          DEFAULT: '#D4AF37',
        },
        luxury: {
          black: '#050505',       // Primary background
          charcoal: '#101010',    // Secondary background
          card: '#151515',        // Card background
          cardHover: '#1B1B1B',
          border: '#66501F',       // Borders
          borderSubtle: 'rgba(212, 175, 55, 0.22)',
          text: '#F5F5F5',        // Primary text
          muted: '#B5B0A5',       // Secondary text
        },
        dark: {
          bg: '#050505',
          charcoal: '#101010',
          card: '#151515',
          border: '#66501F',
          text: '#F5F5F5',
          muted: '#B5B0A5',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        display: ['"Cinzel"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'Poppins', 'sans-serif'],
        mono: ['"Fira Code"', 'monospace'],
      },
      boxShadow: {
        'gold-sm': '0 2px 10px rgba(212, 175, 55, 0.15)',
        'gold-md': '0 4px 20px rgba(212, 175, 55, 0.25)',
        'gold-lg': '0 10px 30px rgba(212, 175, 55, 0.3)',
        'gold-glow': '0 0 25px rgba(212, 175, 55, 0.35)',
        'gold-card': '0 15px 35px -15px rgba(0, 0, 0, 0.8), 0 0 1px 1px rgba(212, 175, 55, 0.15)',
        'gold-card-hover': '0 25px 50px -15px rgba(0, 0, 0, 0.9), 0 0 25px rgba(212, 175, 55, 0.25)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 8s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      }
    },
  },
  plugins: [],
}
