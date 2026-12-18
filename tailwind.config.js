/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: { deep: '#071B33', DEFAULT: '#102C4E' },
        brand: { orange: '#F47B20', 'orange-dark': '#D96A14' },
        surface: '#F4F6F8',
        ink: '#1E293B',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 10px 30px -12px rgba(7, 27, 51, 0.25)',
        soft: '0 4px 18px -6px rgba(7, 27, 51, 0.18)',
      },
    },
  },
  plugins: [],
};
