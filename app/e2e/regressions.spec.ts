import { expect, test, type Page } from '@playwright/test'
import { loadLevel } from '../src/data/words/index'
import { vocabQuestion } from '../src/lib/quizgen'
import { LEVEL_ORDER } from '../src/types'

// Bulunup düzeltilen hataların geri gelmediğini denetler.

test.beforeEach(async ({ page }) => {
  await page.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.fulfill({ status: 200, contentType: 'text/css', body: '' }))
})

const saved = (page: Page) => page.evaluate(() => JSON.parse(localStorage.getItem(Object.keys(localStorage).find((k) => k.startsWith('mk-progress-'))!)!))
async function openList(page: Page) {
  await page.goto('/#/kelimeler/A1/greetings')
  await page.getByRole('button', { name: '📋 Liste' }).click()
}

test('iki sekme birbirinin ilerlemesini silmez', async ({ page, context }) => {
  await openList(page)
  const other = await context.newPage()
  await openList(other)
  await other.locator('.check').nth(0).click()
  await other.locator('.check').nth(1).click()
  await expect(page.locator('.check.on')).toHaveCount(2)
  await page.locator('.check').nth(2).click()
  await expect(other.locator('.check.on')).toHaveCount(3)
  await page.reload()
  expect((await saved(page)).known).toHaveLength(3)
})

test('aynı kelimeyi yeniden işaretlemek XP kazandırmaz', async ({ page }) => {
  await openList(page)
  for (let i = 0; i < 5; i++) await page.locator('.check').first().click()
  await expect(page.locator('.check.on')).toHaveCount(1)
  const day = Object.values((await saved(page)).days)[0]
  expect(day).toMatchObject({ xp: 2, words: 1 })
})

test('testten çıkma düğmesi Enter ile çalışır', async ({ page }) => {
  await page.goto('/#/etkinlikler/gramer-testi/A1')
  await page.getByRole('button', { name: 'Testten çık' }).focus()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/#\/etkinlikler$/)
})

test('cümlede kelime: boşluk doğru kelimenin yerinde', async () => {
  const words = (await Promise.all(LEVEL_ORDER.map(loadLevel))).flat().flatMap((c) => c.words)
  const prompt = (en: string) => vocabQuestion(words.find((w) => w.en === en)!, words, 'context').prompt
  expect(prompt('a')).toBe('I have ___ dog.')
  // Kelime cümlede tek başına geçiyorsa boşluk başka bir kelimenin içinde açılmamalı
  for (const w of words) {
    if (!new RegExp(`(^|[^\\w])${w.en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^\\w])`, 'i').test(w.example)) continue
    expect.soft(vocabQuestion(w, words, 'context').prompt, w.en).not.toMatch(/[A-Za-z]___|___[A-Za-z]/)
  }
})

test('hızlı tur dar telefonda taşmaz', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 })
  await page.goto('/#/etkinlikler/hizli-tur/B2')
  await expect(page.locator('.speed-actions')).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
})
