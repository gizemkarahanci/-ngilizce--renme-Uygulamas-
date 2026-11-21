import { defineConfig, devices } from '@playwright/test'

// Çalıştırma: `npm run test:e2e` (önce build alır, sonra bilgisayarda kurulu Chrome ile test eder).
export default defineConfig({
  testDir: '.',
  timeout: 120_000,
  fullyParallel: true,
  workers: 4,
  retries: 1, // paralel Chrome'larda nadiren görülen zamanlama takılmalarına karşı; tekrar geçen test "flaky" olarak raporlanır
  reporter: [['list'], ['html', { outputFolder: 'report', open: 'never' }]],
  outputDir: 'results',
  use: {
    baseURL: 'http://127.0.0.1:4173',
    channel: 'chrome', // kurulu Chrome kullanılır, tarayıcı indirilmez
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'masaustu', use: { ...devices['Desktop Chrome'], channel: 'chrome' } },
    { name: 'mobil', use: { ...devices['Pixel 7'], channel: 'chrome' }, grep: /@mobil/ },
  ],
  webServer: {
    command: 'node serve.mjs',
    url: 'http://127.0.0.1:4173',
    reuseExistingServer: false,
  },
})
