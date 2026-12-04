/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        editorial: ['"Instrument Sans"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Crimson Text"', '"Baskervville"', 'Georgia', 'serif'],
        subhead: ['"Baskervville"', '"Crimson Text"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        navy: {
          950: '#060F1D',
          900: '#0B192C',
          800: '#1E3E62',
          700: '#2A4E7A',
          600: '#386399',
          100: '#E8F1FC',
          50: '#F4F8FD'
        },
        gold: {
          500: '#D4AF37',
          600: '#B89726',
          100: '#FBF5DC'
        },
        atelier: {
          stone: '#DADAD2',
          sand: '#EAE6DD',
          parchment: '#F5F2EC',
          ivory: '#FCFBF9',
          hairline: '#D3D3CA',
          border: '#DFDCD4',
          ink: '#141413',
          charcoal: '#212121',
          umber: '#41413F',
          muted: '#636262',
          taupe: '#B0A38B',
          bronze: '#AB8C52',
          'bronze-dark': '#806430',
          'bronze-light': '#E8D4AE',
          olive: '#868154',
        }
      },
      boxShadow: {
        'card': '0 1px 2px rgba(11, 25, 44, 0.04), 0 4px 12px rgba(11, 25, 44, 0.03)',
        'card-hover': '0 4px 12px rgba(11, 25, 44, 0.06), 0 12px 28px -4px rgba(37, 99, 235, 0.08)',
        'elevated': '0 20px 50px -12px rgba(11, 25, 44, 0.22), 0 4px 16px -4px rgba(11, 25, 44, 0.08)',
      },
    },
  },
  plugins: [],
}
