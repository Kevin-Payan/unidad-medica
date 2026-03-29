/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
        playfair: ['"Playfair Display"', 'serif'],
      },
      colors: {
        navy: {
          50:  '#f0f4f9',
          100: '#d9e3ef',
          200: '#b3c8df',
          300: '#8daecf',
          400: '#6793be',
          500: '#4178ae',
          600: '#34608b',
          700: '#274869',
          800: '#1a3046',
          900: '#0d1823',
          950: '#070d12',
        },
      },
    },
  },
  plugins: [],
};
