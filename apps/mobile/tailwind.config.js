/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './src/**/*.{ts,tsx}'],
  presets: [require('nativewind/preset')],
  // 'class' (not the default 'media') so NativeWind doesn't throw on web when the
  // page's color scheme changes. The app themes itself through useTheme anyway.
  darkMode: 'class',
  theme: {
    extend: {},
  },
  plugins: [],
};
