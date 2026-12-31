import { expect, test, type Page } from '@playwright/test'
import { GRAMMAR, isReady } from '../src/data/grammar'
import { REGULAR } from '../src/data/verbs'
import { verbQuestion } from '../src/lib/quizgen'

// Boşluk doldurma sorusunda ne yazılacağı belli olmalı: cümlenin Türkçesi, açık bir görev ve istenince ilk harf.
const topic = GRAMMAR.filter(isReady).find((t) => t.questions!.some((q) => q.type === 'fill' && q.answers[0] === 'enough'))!

async function open(page: Page) {
  await page.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.fulfill({ status: 200, contentType: 'text/css', body: '' }))
  await page.goto('/')
}

test('her gramer boşluk sorusunun Türkçesi var, parantezli olanlar işaretli', () => {
  const fills = GRAMMAR.flatMap((t) => t.questions ?? []).filter((q) => q.type === 'fill')
  expect(fills.length).toBeGreaterThan(250)
  for (const q of fills) {
    expect.soft(q.tr, q.prompt).toBeTruthy()
    expect.soft(q.prompt.split('___').length, q.prompt).toBe(2)
    if (q.form) expect.soft(q.prompt).toMatch(/\([a-z]/)
  }
})

test('fiil sorusu hangi halin istendiğini söyler', () => {
  const v = REGULAR.find((x) => x.v1 === 'return')!
  for (let i = 0; i < 20; i++) {
    const q = verbQuestion(v, REGULAR, 'context')
    expect(q.type === 'fill' && q.ask).toMatch(/“return” fiilinin V[23]/)
    expect(q.type === 'fill' && q.tr).toBe(q.type === 'fill' && q.ask!.includes('V2') ? v.ex2tr : v.ex3tr)
  }
})

test('boşluk sorusunda Türkçe anlam görünür, ilk harf istenince açılır @mobil', async ({ page }) => {
  await open(page)
  await page.goto(`/#/gramer/${topic.id}`)
  await page.getByRole('button', { name: /test/i }).first().click()
  for (const q of topic.questions!) {
    if (q.type === 'fill') {
      await expect(page.locator('.fill-tr')).toContainText(q.tr!)
      await expect(page.locator('.letter-hint')).toHaveCount(0)
      await page.getByRole('button', { name: 'İlk harfi göster' }).focus()
      await page.keyboard.press('Enter')
      await expect(page.locator('.fill-input')).toBeFocused()
      await expect(page.locator('.letter-hint')).toHaveText(q.answers[0][0] + ' _'.repeat(q.answers[0].length - 1))
      await page.locator('.fill-input').fill(q.answers[0])
    } else if (q.type === 'choice') await page.locator('.option').first().click()
    else await page.locator('.order-bank .chip').first().click()
    await page.getByRole('button', { name: 'Kontrol et' }).click()
    if (q.type === 'fill') await expect(page.locator('.quiz-footer.ok')).toBeVisible()
    await page.getByRole('button', { name: /Devam|Sonuçları gör/ }).click()
  }
  await expect(page.locator('.result')).toBeVisible()
})

test('kelime ipucu yalnızca istenince açılır @mobil', async ({ page }) => {
  await open(page)
  await page.goto('/#/etkinlikler/baglam/A1')
  await expect(page.locator('.fill-tr')).toBeVisible()
  await expect(page.locator('.hint')).toHaveCount(0)
  await page.getByRole('button', { name: 'İpucu göster' }).click()
  await expect(page.locator('.hint')).toBeVisible()
  await expect(page.locator('.fill-input')).toBeFocused()
  await page.locator('.fill-input').fill('zz')
  await page.getByRole('button', { name: 'Kontrol et' }).click()
  await page.getByRole('button', { name: 'Devam' }).click()
  await expect(page.locator('.hint')).toHaveCount(0) // sonraki soruda yine kapalı
})
