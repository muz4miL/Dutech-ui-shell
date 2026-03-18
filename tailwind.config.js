/** @type {import('tailwindcss').Config} */
module.exports = {
  // NativeWind v4 preset enables React Native-compatible utility generation
  presets: [require('nativewind/preset')],
  content: [
    './App.{js,jsx,ts,tsx}',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Design-system brand colors used throughout the app
        brand: {
          DEFAULT: '#4f46e5', // indigo-600
          light: '#818cf8',   // indigo-400
          dark: '#3730a3',    // indigo-800
        },
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '24px',
      },
    },
  },
  plugins: [],
};
