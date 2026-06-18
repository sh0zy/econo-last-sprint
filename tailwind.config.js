/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // 文字色（ピュアブラックを避け、落ち着いた藍墨）
        ink: {
          DEFAULT: '#16223d',
          soft: '#42506e',
          faint: '#8693ac',
        },
        navy: {
          50: '#eff2f8',
          100: '#dde3ef',
          200: '#c2cbe0',
          500: '#34507f',
          600: '#28406b',
          700: '#1d3157',
          800: '#152844',
          900: '#0e1c33',
        },
        brand: {
          50: '#eef5ff',
          100: '#dcebff',
          200: '#bdd8ff',
          300: '#90bcff',
          400: '#5b97f6',
          500: '#2f7be0',
          600: '#1f63c2',
          700: '#1a4f9c',
        },
        mint: {
          50: '#ecfbf4',
          100: '#d2f6e6',
          200: '#a8edcf',
          400: '#34d3a3',
          500: '#16b487',
          600: '#0d8e6b',
          700: '#0c6f55',
        },
        gold: {
          400: '#e8b94b',
          500: '#d99e2b',
        },
        paper: '#f4f6fb',
      },
      fontFamily: {
        // 日本語は端末標準の上質なゴシックを優先（Capacitor/Androidでも美しく表示）
        sans: [
          '"Hiragino Sans"',
          '"Hiragino Kaku Gothic ProN"',
          '"Noto Sans JP"',
          '"Yu Gothic"',
          'YuGothic',
          'Meiryo',
          'system-ui',
          'sans-serif',
        ],
        display: ['"Fraunces Variable"', '"Fraunces"', 'Georgia', 'serif'],
      },
      letterSpacing: {
        eyebrow: '0.22em',
      },
      boxShadow: {
        soft: '0 1px 2px rgba(16,29,51,0.04), 0 6px 18px -6px rgba(16,29,51,0.10)',
        card: '0 2px 6px rgba(16,29,51,0.05), 0 18px 40px -16px rgba(16,29,51,0.18)',
        lift: '0 18px 44px -16px rgba(31,99,194,0.55)',
        mint: '0 18px 40px -18px rgba(13,142,107,0.6)',
        ring: '0 0 0 4px rgba(47,123,224,0.12)',
      },
      borderRadius: {
        '2.5xl': '1.25rem',
        '4xl': '2rem',
      },
      keyframes: {
        'pop-in': {
          '0%': { transform: 'scale(0.85)', opacity: '0' },
          '60%': { transform: 'scale(1.04)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        'fade-up': {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        reveal: {
          '0%': { transform: 'translateY(16px)', opacity: '0', filter: 'blur(2px)' },
          '100%': { transform: 'translateY(0)', opacity: '1', filter: 'blur(0)' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%, 60%': { transform: 'translateX(-5px)' },
          '40%, 80%': { transform: 'translateX(5px)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        'glow-pulse': {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '0.85' },
        },
        sheen: {
          '0%': { transform: 'translateX(-120%)' },
          '100%': { transform: 'translateX(220%)' },
        },
      },
      animation: {
        'pop-in': 'pop-in 0.4s cubic-bezier(0.2,0.7,0.2,1)',
        'fade-up': 'fade-up 0.35s ease-out',
        reveal: 'reveal 0.6s cubic-bezier(0.2,0.7,0.2,1) forwards',
        shake: 'shake 0.4s ease-in-out',
        float: 'float 5s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 4s ease-in-out infinite',
        sheen: 'sheen 1.1s ease-out',
      },
    },
  },
  plugins: [],
}
