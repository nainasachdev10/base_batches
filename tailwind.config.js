/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pixel: {
          blue: '#4A90E2',
          light: '#E6F3FF',
          pink: '#FFE6F3',
          purple: '#E6E6FF',
          green: '#4CAF50',
          red: '#FF6B6B',
          gold: '#FFD700',
          heart: '#FF69B4',
        }
      },
      fontFamily: {
        pixel: ['Press Start 2P', 'monospace'],
      },
      dropShadow: {
        'pixel': '0 0 8px #4A90E2',
        'gold': '0 0 8px #FFD700',
        'green': '0 0 8px #4CAF50',
        'red': '0 0 8px #FF6B6B',
      },
      backgroundImage: {
        'gradient-sky': 'linear-gradient(180deg, #E6F3FF 0%, #FFE6F3 50%, #E6E6FF 100%)',
      },
    },
  },
  plugins: [],
}