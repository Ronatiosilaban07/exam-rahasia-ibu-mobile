/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      fontFamily: {
        jakarta: ['Jakarta_Regular'],
        'jakarta-medium': ['Jakarta_Medium'],
        'jakarta-semibold': ['Jakarta_SemiBold'],
        'jakarta-bold': ['Jakarta_Bold'],
      },
    },
  },
  plugins: [],
};
