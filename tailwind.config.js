/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#F5EFE6',
        surface: {
          DEFAULT: '#FBF8F3',
          50: '#EDE4D5',
          100: '#E5D9C6',
        },
        accent: {
          terracotta: '#B4532A',
          sage: '#3F624D',
          ochre: '#9B6A2F',
          espresso: '#221D18',
        },
        muted: '#5C5147',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['Fira Code', 'JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};
