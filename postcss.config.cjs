module.exports = {
  plugins: {
    tailwindcss: {
      content: ['./*.html', './src/**/*.vue'],
      theme: {
        extend: {
          colors: {
            paper: 'var(--paper)',
            ink: 'var(--ink)',
            rule: 'var(--rule)',
            muted: 'var(--muted)',
          },
          fontFamily: { display: ['"Archivo Narrow"', 'sans-serif'] },
        },
      },
    },
    autoprefixer: {},
  },
}
