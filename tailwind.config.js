/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        parchment: {
          DEFAULT: '#fffdf5',
          dark: '#f5ede0',
        },
        brown: {
          DEFAULT: '#3d2b1a',
          light: '#6b4c30',
          muted: '#8c6e52',
        },
        gold: {
          DEFAULT: '#c17f3b',
          light: '#d9a05a',
          pale: '#f0dbb8',
        },
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
        body: ['var(--font-lora)', 'Georgia', 'serif'],
      },
      boxShadow: {
        card: '0 2px 12px rgba(61, 43, 26, 0.08)',
        'card-hover': '0 6px 24px rgba(61, 43, 26, 0.14)',
        modal: '0 8px 48px rgba(61, 43, 26, 0.24)',
      },
      borderRadius: {
        journal: '0.75rem',
      },
      keyframes: {
        backdropFadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        modalSlideUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.4' },
        },
      },
      animation: {
        'backdrop-in': 'backdropFadeIn 200ms ease-out forwards',
        'modal-in': 'modalSlideUp 280ms cubic-bezier(0.22, 1, 0.36, 1) forwards',
        shimmer: 'shimmer 1.8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
