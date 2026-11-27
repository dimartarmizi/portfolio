/** @type {import('tailwindcss').Config} */
import defaultTheme from 'tailwindcss/defaultTheme'

export default {
  content: [
    './index.html',
    './src/**/*.{vue,js}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#071223',
        panel: '#071a2a',
        muted: '#8aa0b0',
        accent: '#13f7d3',
      },
      fontFamily: {
        sans: ['"Titillium Web"', ...defaultTheme.fontFamily.sans],
      },
    },
  },
  plugins: [],
}
