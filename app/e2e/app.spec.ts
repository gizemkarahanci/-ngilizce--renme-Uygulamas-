import { expect, test, type Page } from '@playwright/test'

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1']
const QUIZ_KINDS = ['kelime-testi', 'yazim', 'baglam', 'gramer-testi', 'bosluk', 'cumle-kurma', 'fiil-testi', 'seviye-sinavi']
const GAME_KINDS = ['eslestirme', 'hizli-tur']
const ROUTES = ['/', '/gramer', '/kelimeler', '/fiiller', '/etkinlikler', '/seyahat', '/sohbet', '/profil']

// Google Fonts testte engellenir: ağ kopukluğu testi bozmasın.
test.beforeEach(async ({ page }) => {
  await page.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.fulfill({ status: 200, contentType: 'text/css', body: '' }))
})

// Sayfadaki JS hatalarını ve console.error çıktılarını toplar.
function watchErrors(page: Page) {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`))
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`console: ${m.text()}`) })
  return errors
}

async function go(page: Page, route: string) {
  await page.goto(`/#${route}`)
  await expect(page.locator('main.main')).toBeVisible()
  await expect(page.locator('main.main')).not.toBeEmpty()
}

async function links(page: Page, selector: string) {
  await page.locator(selector).first().waitFor()
  return page.locator(selector).evaluateAll((els) => [...new Set(els.map((e) => e.getAttribute('href')!.replace(/^#/, '')))])
}

// Seviye sekmeli sayfalarda (gramer, kelimeler) her seviyenin linklerini toplar.
async function linksAllLevels(page: Page, route: string, storageKey: string, selector: string) {
  const all: string[] = []
  for (const level of LEVELS) {
    await go(page, '/')
    await page.evaluate(([k, v]) => sessionStorage.setItem(k, v), [storageKey, level])
    await go(page, route)
    all.push(...(await links(page, selector)))
  }
  return [...new Set(all)]
}

test('giriş ekranı yok, Misafir olarak açılıyor @mobil', async ({ page }) => {
  const errors = watchErrors(page)
  await page.goto('/')
  await expect(page.locator('main.main')).toBeVisible()
  await expect(page.locator('input[type=password]')).toHaveCount(0)
  await go(page, '/profil')
  await expect(page.getByText('Misafir').filter({ visible: true }).first()).toBeVisible()
  await expect(page.getByText('Çıkış yap')).toHaveCount(0)
  expect(errors).toEqual([])
})

for (const route of ROUTES) {
  test(`sayfa açılıyor: ${route} @mobil`, async ({ page }) => {
    const errors = watchErrors(page)
    await go(page, route)
    await page.waitForLoadState('networkidle')
    expect(errors).toEqual([])
  })
}

test('menü linkleri çalışıyor', async ({ page }) => {
  const errors = watchErrors(page)
  await go(page, '/')
  for (const route of ROUTES.slice(1, 7)) {
    await page.locator(`aside.sidebar a[href="#${route}"]`).click()
    await expect(page).toHaveURL(new RegExp(`#${route}$`))
    await expect(page.locator('main.main')).not.toBeEmpty()
  }
  expect(errors).toEqual([])
})

test('tema değiştirme', async ({ page }) => {
  await go(page, '/')
  const before = await page.evaluate(() => document.documentElement.dataset.theme)
  await page.locator('aside.sidebar button[aria-label="Temayı değiştir"]').click()
  const after = await page.evaluate(() => document.documentElement.dataset.theme)
  expect(after).not.toBe(before)
})

test('tüm gramer dersleri açılıyor', async ({ page }) => {
  const errors = watchErrors(page)
  const hrefs = await linksAllLevels(page, '/gramer', 'mk-grammar-level', 'a.topic-card')
  expect(hrefs.length).toBeGreaterThan(50)
  for (const h of hrefs) {
    await go(page, h)
    await expect(page.getByText('Gramer yolculuğuna dön')).toHaveCount(0)
  }
  expect(errors).toEqual([])
})

test('tüm seyahat senaryoları açılıyor', async ({ page }) => {
  const errors = watchErrors(page)
  await go(page, '/seyahat')
  const hrefs = await links(page, 'a.scenario-card')
  expect(hrefs.length).toBeGreaterThanOrEqual(20)
  for (const h of hrefs) {
    await go(page, h)
    await expect(page.locator('a.back')).toBeVisible()
  }
  expect(errors).toEqual([])
})

test('kelime kategorileri açılıyor', async ({ page }) => {
  const errors = watchErrors(page)
  const hrefs = await linksAllLevels(page, '/kelimeler', 'mk-vocab-level', 'a.deck-card')
  expect(hrefs.length).toBeGreaterThan(20)
  for (const h of hrefs) {
    await go(page, h)
    await expect(page.getByText('Kelimelere dön')).toHaveCount(0)
  }
  expect(errors).toEqual([])
})

// Bir quiz'i baştan sona çözer (hep ilk seçenek / "test" cevabı), sonuç ekranını bekler.
async function solveQuiz(page: Page) {
  await expect(page.locator('.quiz')).toBeVisible({ timeout: 20_000 })
  for (let i = 0; i < 60; i++) {
    if (await page.locator('.result').isVisible()) return
    if (await page.locator('.option').first().isVisible()) await page.locator('.option').first().click()
    else if (await page.locator('.fill-input').isVisible()) await page.locator('.fill-input').fill('test')
    else {
      const chips = page.locator('.order-bank .chip:not([disabled])')
      while (await chips.count()) await chips.first().click()
    }
    await page.getByRole('button', { name: 'Kontrol et', exact: true }).click()
    await page.locator('.quiz-footer .btn.primary').click()
  }
  await expect(page.locator('.result')).toBeVisible()
}

for (const level of LEVELS) {
  for (const kind of QUIZ_KINDS) {
    test(`etkinlik çözülüyor: ${kind} ${level}`, async ({ page }) => {
      const errors = watchErrors(page)
      await go(page, `/etkinlikler/${kind}/${level}`)
      await expect(page.getByText('Bu seviye için henüz soru yok')).toHaveCount(0)
      await solveQuiz(page)
      await expect(page.locator('.result-score')).toBeVisible()
      expect(errors).toEqual([])
    })
  }
  for (const kind of GAME_KINDS) {
    test(`oyun açılıyor: ${kind} ${level}`, async ({ page }) => {
      const errors = watchErrors(page)
      await go(page, `/etkinlikler/${kind}/${level}`)
      await expect(page.getByText('Etkinlik hazırlanıyor')).toHaveCount(0, { timeout: 20_000 })
      await expect(page.getByText('Etkinlik bulunamadı')).toHaveCount(0)
      expect(errors).toEqual([])
    })
  }
}
