module.exports = {
  content: ['./app/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        royal: {
          DEFAULT: '#0047ff',
          dark: '#050a16',
          surface: '#091226',
          card: 'rgba(11, 21, 45, 0.75)',
        },
        lime: {
          neon: '#d7fc04',
          soft: '#f0fd71',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
};
