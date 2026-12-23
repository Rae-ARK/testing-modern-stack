import { defineConfig } from '@playwright/test'
export default defineConfig({
  testDir: 'tests',
  workers: 1,
  use: {
    baseURL: 'http://127.0.0.1:4321/testing-modern-stack/',
    launchOptions: {
      executablePath: process.env.CHROMIUM_PATH,
      args: ['--enable-unsafe-swiftshader'],
    },
  },
  webServer: {
    command:
      'npm run preview -- --host 127.0.0.1 --port 4321 --strictPort --base /testing-modern-stack/',
    url: 'http://127.0.0.1:4321/testing-modern-stack/',
  },
})
