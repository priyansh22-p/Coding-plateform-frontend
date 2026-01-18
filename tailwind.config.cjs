module.exports = {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {},
  },
  plugins: [require('daisyui')],
  daisyui: {
    themes: [
      {
        light: {
          'primary': '#c084fc',
          'secondary': '#60a5fa',
          'accent': '#f59e0b',
          'neutral': '#f3f4f6',
          'base-100': '#f8fafc',
          'info': '#7dd3fc',
          'success': '#86efac',
          'warning': '#fcd34d',
          'error': '#fda4af',
          '--rounded-box': '1rem'
        }
      },
      'dark'
    ]
  }
};