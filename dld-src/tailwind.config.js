module.exports = {
  content: [__dirname + '/app.jsx', __dirname + '/data.js', __dirname + '/shell.html'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Leelawadee UI', 'Noto Sans Thai', 'Thonburi', 'Tahoma', 'sans-serif'],
      },
      colors: {
        // The shared dark look of the MED Library apps: page #0b1220, cards #151f32
        slate: { 800: '#1b2740', 900: '#151f32', 950: '#0b1220' },
        lipid: {
          50: '#f0fdfa',
          100: '#ccfbf1',
          200: '#99f6e4',
          300: '#5eead4',
          400: '#2dd4bf',
          500: '#14b8a6',
          600: '#0d9488',
          700: '#0f766e',
          800: '#115e59',
          900: '#134e4a',
          950: '#042f2e',
        }
      }
    },
  },
};
