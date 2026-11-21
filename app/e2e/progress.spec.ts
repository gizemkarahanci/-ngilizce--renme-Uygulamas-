import { expect, test, type Page } from '@playwright/test'
import { GRAMMAR, isReady } from '../src/data/grammar/index'
import type { GrammarTopic, Question } from '../src/types'

// Puanlama, XP, seri ve ilerleme kaydı testleri.
// Gramer dersi quizi soruları veri dosyasındaki sırayla sorduğu için doğru/yanlış cevap verilebilir.

const XP = 10

// Google Fonts testte engellenir: ağ kopukluğu testi bozmasın.
test.beforeEach(async ({ page }) => {
  await page.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.fulfill({ status: 200, contentType: 'text/css', body: '' }))
})
const pctOf = (c: number, t: number) => (t ? Math.round((c / t) * 100) : 0)
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

// Testte kullanılacak konu: içinde 1 kelimelik "order" sorusu olmayan ilk hazır A1 konusu
const topic: GrammarTopic = GRAMMAR.filter(isReady).find(
  (t) => t.level === 'A1' && t.questions!.every((q) => q.type !== 'order' || q.words.length > 1),
)!
const QS = topic.questions!
const N = QS.length

async function xpPill(page: Page) {
  return Number((await page.locator('aside.sidebar .stat-pill[title="Toplam XP"]').innerText()).replace(/\D/g, ''))
}
async function streakPill(page: Page) {
  return Number((await page.locator('aside.sidebar .stat-pill[title="Günlük seri"]').innerText()).replace(/\D/g, ''))
}

async function answer(page: Page, q: Question, correct: boolean) {
  if (q.type === 'choice') {
    const i = correct ? q.options.indexOf(q.answer) : q.options.findIndex((o) => o !== q.answer)
    await page.locator('.option').nth(i).click()
  } else if (q.type === 'fill') {
    await page.locator('.fill-input').fill(correct ? q.answers[0] : 'zzzqqq')
  } else {
    const words = correct ? q.words : q.words.slice(0, 1) // yanlış: eksik cümle
    for (const w of words) {
      await page.locator('.order-bank .chip:not([disabled])').filter({ hasText: new RegExp(`^${esc(w)}$`) }).first().click()
    }
  }
  await page.getByRole('button', { name: 'Kontrol et', exact: true }).click()
  if (correct) await expect(page.locator('.quiz-footer.ok')).toContainText(`+${XP} XP`)
  else await expect(page.locator('.quiz-footer.bad')).toContainText('Doğru cevap:')
  await page.locator('.quiz-footer .btn.primary').click()
}

// Dersi baştan açar (aynı adrese tekrar gitmek sayfayı yenilemediği için önce ana sayfaya döner)
async function openLesson(page: Page) {
  await page.goto('/#/')
  await page.goto(`/#/gramer/${topic.id}`)
  await expect(page.locator('.lesson-head')).toBeVisible()
}

// İlk `k` soruyu doğru, kalanını yanlış cevaplar
async function takeLessonQuiz(page: Page, k: number) {
  await openLesson(page)
  await page.getByRole('button', { name: 'Teste başla' }).first().click()
  for (let i = 0; i < N; i++) {
    await expect(page.locator('.quiz-count')).toHaveText(`${i + 1}/${N}`)
    await answer(page, QS[i], i < k)
  }
  await expect(page.locator('.result')).toBeVisible()
}

test.describe('puanlama ve ilerleme', () => {
  test('tüm cevaplar doğru: %100, XP verilir, konu tamamlanır', async ({ page }) => {
    await page.goto('/')
    expect(await xpPill(page)).toBe(0)
    expect(await streakPill(page)).toBe(0)

    await takeLessonQuiz(page, N)
    await expect(page.locator('.result-score')).toHaveText('100%')
    await expect(page.locator('.result')).toContainText(`${N} sorudan ${N} doğru · +${N * XP} XP`)
    await expect(page.locator('.review')).toHaveCount(0)
    expect(await xpPill(page)).toBe(N * XP)
    expect(await streakPill(page)).toBe(1)
  })

  test('tüm cevaplar yanlış: %0, XP yok, konu tamamlanmaz', async ({ page }) => {
    await takeLessonQuiz(page, 0)
    await expect(page.locator('.result-score')).toHaveText('0%')
    await expect(page.locator('.result')).toContainText('Tamamlamak için en az %60')
    await expect(page.locator('.review-item')).toHaveCount(N)
    expect(await xpPill(page)).toBe(0)
    expect(await streakPill(page)).toBe(0)
    await openLesson(page)
    await expect(page.locator('.lh-best')).toHaveText('En iyi skorun: %0')
  })

  test('%60 sınırı: bir eksik geçmez, tam sınır geçer', async ({ page }) => {
    const pass = Array.from({ length: N + 1 }, (_, k) => k).find((k) => pctOf(k, N) >= 60)!
    await takeLessonQuiz(page, pass - 1)
    await expect(page.locator('.result')).toContainText('Tamamlamak için en az %60')
    await takeLessonQuiz(page, pass)
    await expect(page.locator('.result-score')).toHaveText(`${pctOf(pass, N)}%`)
    await expect(page.locator('.result')).not.toContainText('Tamamlamak için en az %60')
  })

  test('ilerleme sayfa yenilenince korunur', async ({ page }) => {
    await takeLessonQuiz(page, N)
    expect(await xpPill(page)).toBe(N * XP)

    await page.reload()
    await expect(page.locator('main.main')).not.toBeEmpty()
    expect(await xpPill(page)).toBe(N * XP)
    expect(await streakPill(page)).toBe(1)

    await openLesson(page)
    await expect(page.locator('.lh-best')).toHaveText('En iyi skorun: %100')

    // En iyi skor düşük skorla ezilmez
    await takeLessonQuiz(page, 0)
    await page.reload()
    await openLesson(page)
    await expect(page.locator('.lh-best')).toHaveText('En iyi skorun: %100')
    expect(await xpPill(page)).toBe(N * XP)
  })

  test('gramer haritasında konu tamamlandı (✓) görünür', async ({ page }) => {
    await takeLessonQuiz(page, N)
    await page.reload()
    await page.goto('/')
    await page.evaluate((l) => sessionStorage.setItem('mk-grammar-level', l), topic.level)
    await page.goto('/#/gramer')
    await expect(page.locator(`a.topic-card.done[href="#/gramer/${topic.id}"]`)).toBeVisible()
  })
})
