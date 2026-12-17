/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: 'var(--bg-canvas)',
        surface: 'var(--bg-surface)',
        subtle: 'var(--border-subtle)',
        primary: {
          DEFAULT: 'var(--color-primary)',
          hover: 'var(--color-primary-hover)',
          soft: 'var(--color-primary-soft)',
        },
        accent: {
          blue: 'var(--color-accent-blue)',
        },
        ink: {
          DEFAULT: 'var(--text-main)',
          muted: 'var(--text-muted)',
        },
        status: {
          open: 'var(--status-open)',
          closed: 'var(--status-closed)',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '20px',
        chip: '16px',
      },
      boxShadow: {
        card: 'var(--shadow-card)',
      },
      keyframes: {
        'pop-in': {
          '0%': { opacity: '0', transform: 'scale(0.96) translateY(6px)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(0)' },
        },
        'cart-bounce': {
          '0%, 100%': { transform: 'scale(1)' },
          '40%': { transform: 'scale(1.22)' },
          '70%': { transform: 'scale(0.94)' },
        },
      },
      animation: {
        'pop-in': 'pop-in 0.2s ease-out forwards',
        'slide-up': 'slide-up 0.22s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'cart-bounce': 'cart-bounce 0.38s ease-out',
      },
    },
  },
  plugins: [],
};
