import vue from '@vitejs/plugin-vue'

export default {
  base: './',
  plugins: [vue()],
  build: { rollupOptions: { input: ['index.html', 'privacy.html'] } },
}
