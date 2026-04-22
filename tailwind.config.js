/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        maroon: {
          50: '#fdf2f2',
          100: '#fde1e1',
          200: '#fac7c7',
          300: '#f49f9f',
          400: '#eb6c6c',
          500: '#de4444',
          600: '#c82d2d',
          700: '#a72222',
          800: '#800000', // Primary Maroon
          900: '#701010',
          950: '#3d0404',
        },
        burgundy: {
          50: '#fdf2f4',
          100: '#fbe4e9',
          200: '#f8c9d3',
          300: '#f29fb1',
          400: '#e96d8a',
          500: '#db4064',
          600: '#c02549',
          700: '#a11c3a',
          800: '#861a33', // Burgundy
          900: '#73192f',
          950: '#400a16',
        },
        gold: {
          50: '#fefce8',
          100: '#fef9c3',
          200: '#fef08a',
          300: '#fde047',
          400: '#facc15',
          500: '#eab308',
          600: '#ca8a04',
          700: '#a16207',
          800: '#854d0e',
          900: '#713f12',
          950: '#422006',
        },
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
  ],
}
