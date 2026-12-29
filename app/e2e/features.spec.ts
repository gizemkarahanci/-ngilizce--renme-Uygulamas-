import { expect, test, type Page } from '@playwright/test'
import A1 from '../src/data/words/a1'
import { SCENARIOS } from '../src/data/travel/index'
import type { Question } from '../src/types'

// Oyunlar, Profil, seyahat quizi, AI Sohbet (sahte Gemini) ve seslendirme (sahte ses motoru) testleri.

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

// A1 kelimeleri: İngilizce -> Türkçe (uygulama gibi ilk görüleni tutar)
const TR = new Map<string, string>()
for (const c of A1) for (const [en, tr] of c.words) if (![...TR.keys()].some((k) => k.toLowerCase() === en.toLowerCase())) TR.set(en, tr)

// Tarayıcının ses motorunu taklit eder; okunan metinler window.__spoken içinde toplanır.
async function fakeSpeech(page: Page, withVoices = true) {
  await page.addInitScript((withVoices) => {
    const w = window as unknown as Record<string, unknown>
    const spoken: { text: string; rate: number; voice?: string }[] = []
    w.__spoken = spoken
    const voices = withVoices
      ? [
          { name: 'Test Voice US', lang: 'en-US', default: true, localService: true, voiceURI: 'us' },
          { name: 'Test Voice GB', lang: 'en-GB', default: false, localService: true, voiceURI: 'gb' },
          { name: 'Test Ses TR', lang: 'tr-TR', default: false, localService: true, voiceURI: 'tr' },
        ]
      : []
    class FakeUtterance {
      text: string; rate = 1; lang = ''; voice: { name: string } | null = null; onend: (() => void) | null = null
      constructor(t: string) { this.text = t }
    }
    w.SpeechSynthesisUtterance = FakeUtterance
    Object.defineProperty(window, 'speechSynthesis', {
      configurable: true,
      value: {
        getVoices: () => voices,
        speak: (u: FakeUtterance) => { spoken.push({ text: u.text, rate: u.rate, voice: u.voice?.name }); setTimeout(() => u.onend?.(), 5) },
        cancel: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
      },
    })
  }, withVoices)
}
const spoken = (page: Page) => page.evaluate(() => (window as unknown as { __spoken: { text: string; rate: number; voice?: string }[] }).__spoken)

async function xp(page: Page) {
  return Number((await page.locator('aside.sidebar .stat-pill[title="Toplam XP"]').innerText()).replace(/\D/g, ''))
}

test.beforeEach(async ({ page }) => {
  await page.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.fulfill({ status: 200, contentType: 'text/css', body: '' }))
})

// ───────────── Oyunlar ─────────────

test('eşleştirme oyunu: doğru/yanlış eşleştirme, hata sayısı, puan ve XP', async ({ page }) => {
  await page.goto('/#/etkinlikler/eslestirme/A1')
  await expect(page.locator('.match')).toBeVisible({ timeout: 20_000 })
  const left = page.locator('.match-col').nth(0)
  const right = page.locator('.match-col').nth(1)

  // 1 bilerek yanlış eşleştirme
  const firstEn = (await left.locator('button').first().innerText()).trim()
  const wrongTr = (await right.locator('button').allInnerTexts()).map((t) => t.trim()).find((t) => t !== TR.get(firstEn))!
  await left.locator('button').first().click()
  await right.getByRole('button', { name: wrongTr, exact: true }).click()
  await expect(page.locator('.match-head')).toContainText('Hata: 1')
  await expect(page.locator('.match-tile.wrong')).toHaveCount(0)

  // tüm turları doğru tamamla
  for (let round = 1; round <= 3; round++) {
    await expect(page.locator('.match-head')).toContainText(`Tur ${round}/3`)
    const ens = (await left.locator('button:not([disabled])').allInnerTexts()).map((t) => t.trim())
    for (const en of ens) {
      await left.getByRole('button', { name: en, exact: true }).click()
      await right.getByRole('button', { name: TR.get(en)!, exact: true }).click()
      await expect(left.getByRole('button', { name: en, exact: true })).toBeDisabled()
    }
  }
  await expect(page.locator('.result')).toBeVisible()
  await expect(page.locator('.result')).toContainText('18 sorudan 17 doğru')
  await expect(page.locator('.result-score')).toHaveText('94%')
  expect(await xp(page)).toBe(18 * 5) // doğru eşleşme başına 5 XP
  await expect(page.locator('.result')).toContainText(`+${18 * 5} XP`) // sonuç ekranı kazanılan XP'yi doğru göstermeli
})

test('hızlı tur: doğru cevaplar sayılır, 60 saniye sonunda biter', async ({ page }) => {
  await page.clock.install()
  await page.goto('/#/etkinlikler/hizli-tur/A1')
  await expect(page.locator('.speed')).toBeVisible({ timeout: 20_000 })
  for (let i = 1; i <= 10; i++) {
    const en = (await page.locator('.speed-card h2').innerText()).trim()
    const shown = (await page.locator('.speed-tr').innerText()).trim()
    const truth = TR.get(en) === shown
    await page.getByRole('button', { name: truth ? /Doğru/ : /Yanlış/ }).click()
    await expect(page.locator('.speed-score')).toContainText(`✅ ${i}`)
  }
  // klavye ile 1 yanlış cevap
  const en = (await page.locator('.speed-card h2').innerText()).trim()
  const shown = (await page.locator('.speed-tr').innerText()).trim()
  await page.keyboard.press(TR.get(en) === shown ? 'ArrowLeft' : 'ArrowRight')
  await expect(page.locator('.speed-score')).toContainText('✅ 10')
  await expect(page.locator('.speed-score')).toContainText('/ 11')

  await page.clock.runFor(61_000)
  await expect(page.locator('.result')).toBeVisible()
  await expect(page.getByText('60 saniyede 11 cevap, 10 doğru.')).toBeVisible()
  expect(await xp(page)).toBe(10 * 3) // doğru cevap başına 3 XP
  await expect(page.locator('.result')).toContainText(`+${10 * 3} XP`) // sonuç ekranı kazanılan XP'yi doğru göstermeli
})

// ───────────── Seyahat quizi + klavye kısayolları ─────────────

async function answerCorrect(page: Page, q: Question) {
  if (q.type === 'choice') {
    await page.keyboard.press(String(q.options.indexOf(q.answer) + 1)) // 1-9 tuşu ile seçim
  } else if (q.type === 'fill') {
    await page.locator('.fill-input').fill(q.answers[0])
  } else {
    for (const w of q.words) {
      await page.locator('.order-bank .chip:not([disabled])').filter({ hasText: new RegExp(`^${esc(w)}$`) }).first().click()
    }
  }
  await page.locator('.quiz-prompt').click() // odak input'tan çıksın
  await page.keyboard.press('Enter') // kontrol et
  await expect(page.locator('.quiz-footer.ok')).toBeVisible()
  await page.keyboard.press('Enter') // devam
}

test('seyahat quizi: klavyeyle hepsi doğru, skor kaydedilir', async ({ page }) => {
  const s = SCENARIOS[0]
  await page.goto(`/#/seyahat/${s.id}`)
  await page.getByRole('button', { name: '✏️ Test' }).click()
  for (let i = 0; i < s.quiz.length; i++) {
    await expect(page.locator('.quiz-count')).toHaveText(`${i + 1}/${s.quiz.length}`)
    await answerCorrect(page, s.quiz[i])
  }
  await expect(page.locator('.result-score')).toHaveText('100%')
  expect(await xp(page)).toBe(s.quiz.length * 10)
  await page.reload()
  await expect(page.locator('.scene-text')).toContainText('Test skorun: %100')
})

// ───────────── Profil ─────────────

test('profil: isim, avatar, seviye ve günlük hedef kaydedilir', async ({ page }) => {
  await page.goto('/#/profil')
  const nameInput = page.locator('.field input')
  await nameInput.fill('A')
  await page.getByRole('button', { name: 'Kaydet' }).click()
  await expect(page.locator('.profile-head h1')).toHaveText('Misafir') // 2 harften kısa kabul edilmez

  await nameInput.fill('Test Kullanıcı')
  await page.getByRole('button', { name: 'Kaydet' }).click()
  await expect(page.getByRole('button', { name: '✓ Kaydedildi' })).toBeVisible()
  await expect(page.locator('.profile-head h1')).toHaveText('Test Kullanıcı')

  await page.locator('.avatar-opt', { hasText: '🐼' }).click()
  await page.locator('.chip-filter button', { hasText: /^B1$/ }).click()
  await page.locator('.chip-filter button', { hasText: '100 XP' }).click()

  await page.reload()
  await expect(page.locator('.profile-head h1')).toHaveText('Test Kullanıcı')
  await expect(page.locator('aside.sidebar .user-card')).toContainText('🐼')
  await expect(page.locator('aside.sidebar .user-card')).toContainText('Seviye B1')
  await expect(page.locator('.chip-filter button.active', { hasText: '100 XP' })).toBeVisible()
  await expect(page.locator('.avatar-opt.sel')).toHaveText('🐼')
})

async function seedXp(page: Page, amount: number) {
  await page.evaluate((amount) => {
    const d = new Date()
    const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
    const guest = (JSON.parse(localStorage.getItem('mk-users') ?? '[]') as { id: string }[]).find((u) => u.id.startsWith('misafir'))!
    localStorage.setItem(`mk-progress-${guest.id}`, JSON.stringify({ days: { [k]: { xp: amount, lessons: 0, words: 0, activities: 0 } }, grammar: {}, known: [], activities: {}, travel: {}, verbs: {} }))
  }, amount)
  await page.reload()
  await expect.poll(() => xp(page)).toBe(amount)
}

test('profil: ilerlemeyi sıfırla (iptal edilirse dokunmaz)', async ({ page }) => {
  await page.goto('/#/profil')
  await seedXp(page, 50)

  page.once('dialog', (d) => d.dismiss())
  await page.getByRole('button', { name: 'İlerlemeyi sıfırla' }).click()
  expect(await xp(page)).toBe(50)

  page.once('dialog', (d) => d.accept())
  await page.getByRole('button', { name: 'İlerlemeyi sıfırla' }).click()
  await expect.poll(() => xp(page)).toBe(0)
  await page.reload()
  expect(await xp(page)).toBe(0)
})

test('profil: hesabı sil, yeni Misafir hesabıyla devam eder', async ({ page }) => {
  await page.goto('/#/profil')
  await page.locator('.field input').fill('Silinecek')
  await page.getByRole('button', { name: 'Kaydet' }).click()
  await seedXp(page, 40)

  page.once('dialog', (d) => d.accept())
  await page.getByRole('button', { name: 'Hesabı sil' }).click()
  await expect(page.locator('input[type=password]')).toHaveCount(0)
  await page.goto('/#/profil')
  await expect(page.locator('.profile-head h1')).toHaveText('Misafir')
  expect(await xp(page)).toBe(0)
})

// ───────────── Seslendirme ─────────────

test('seslendirme: 🔊 butonu İngilizce sesle okur', async ({ page }) => {
  await fakeSpeech(page)
  const s = SCENARIOS[0]
  await page.goto(`/#/seyahat/${s.id}`)
  await page.getByRole('button', { name: '🗣️ Söyleyeceklerin' }).click()
  await page.getByRole('button', { name: `Dinle: ${s.phrases[0].en}`, exact: true }).click()
  await expect.poll(() => spoken(page)).toHaveLength(1)
  const [u] = await spoken(page)
  expect(u.text).toBe(s.phrases[0].en)
  expect(u.voice).toBe('Test Voice US') // Türkçe ses asla seçilmez
})

test('seslendirme: diyaloğun tümünü sırayla okur', async ({ page }) => {
  await fakeSpeech(page)
  const s = SCENARIOS[0]
  await page.goto(`/#/seyahat/${s.id}`)
  await page.getByRole('button', { name: '▶ Tümünü dinle' }).first().click()
  // satırlar arasında 350 ms bekleme var
  await expect.poll(async () => (await spoken(page)).length, { timeout: 20_000 }).toBe(s.dialogs[0].lines.length)
  expect((await spoken(page)).map((u) => u.text)).toEqual(s.dialogs[0].lines.map((l) => l.en))
  await expect(page.getByRole('button', { name: '▶ Tümünü dinle' }).first()).toBeVisible()
})

test('seslendirme ayarları: ses ve hız seçimi kullanılır, kaydedilir', async ({ page }) => {
  await fakeSpeech(page)
  await page.goto('/#/profil')
  await expect(page.locator('.voice-opt')).toHaveCount(2) // yalnızca İngilizce sesler
  await page.locator('.voice-opt', { hasText: 'Test Voice GB' }).locator('input').check()
  await page.locator('input.range').fill('1.1')
  await page.getByRole('button', { name: '▶ Seçili sesi dene' }).click()
  await expect.poll(() => spoken(page)).toHaveLength(1)
  const [u] = await spoken(page)
  expect(u.voice).toBe('Test Voice GB')
  expect(u.rate).toBeCloseTo(1.1)
  await page.reload()
  await expect(page.locator('.voice-opt.sel')).toContainText('Test Voice GB')
})

test('seslendirme: İngilizce ses yoksa kullanıcı uyarılır', async ({ page }) => {
  await fakeSpeech(page, false)
  await page.goto(`/#/seyahat/${SCENARIOS[0].id}`)
  const dialog = page.waitForEvent('dialog')
  await page.locator('.speak-btn').first().click()
  const d = await dialog
  expect(d.message()).toContain('İngilizce ses bulunamadı')
  await d.accept()
})

// ───────────── AI Sohbet (sahte Gemini, internete çıkmaz) ─────────────

const FAKE_KEY = 'AIzaTEST_' + 'x'.repeat(30)

async function fakeGemini(page: Page, opts: { fail?: number } = {}) {
  const requests: { url: string; key: string | null; body: unknown }[] = []
  await page.route('https://generativelanguage.googleapis.com/**', async (route) => {
    const req = route.request()
    requests.push({ url: req.url(), key: req.headers()['x-goog-api-key'] ?? null, body: req.postDataJSON?.() ?? null })
    if (req.url().includes('/models?')) {
      return route.fulfill({ json: { models: [
        { name: 'models/gemini-1.5-flash', supportedGenerationMethods: ['generateContent'] },
        { name: 'models/gemini-2.5-flash', supportedGenerationMethods: ['generateContent'] },
        { name: 'models/gemini-2.5-flash-image', supportedGenerationMethods: ['generateContent'] },
        { name: 'models/text-embedding-004', supportedGenerationMethods: ['embedContent'] },
      ] } })
    }
    if (opts.fail) return route.fulfill({ status: opts.fail, json: { error: { message: 'quota' } } })
    const body = req.postDataJSON() as { contents: { parts: { text: string }[] }[] }
    const last = body.contents.at(-1)!.parts[0].text
    const reply = /goes/.test(last)
      ? { reply: 'Nice! Which school?', translation: 'Güzel! Hangi okul?', corrections: [{ wrong: 'I goes', right: 'I go', explanation: 'I ile fiil yalın kullanılır.' }], suggestions: ['A big school.', 'Near my home.'] }
      : { reply: 'Hello! How are you today?', translation: 'Merhaba! Bugün nasılsın?', corrections: [], suggestions: ['I am fine, thanks.', 'I am tired.'] }
    return route.fulfill({ json: { candidates: [{ content: { parts: [{ text: JSON.stringify(reply) }] } }] } })
  })
  return requests
}

test('AI sohbet: anahtar doğrulama, sohbet, düzeltme, XP ve geçmiş', async ({ page }) => {
  const requests = await fakeGemini(page)
  await page.goto('/#/sohbet')

  await page.locator('input[type=password]').fill('kisa')
  await page.getByRole('button', { name: 'Doğrula ve kaydet' }).click()
  await expect(page.locator('.form-error')).toContainText('çok kısa')
  expect(requests).toHaveLength(0)

  await page.locator('input[type=password]').fill(FAKE_KEY)
  await page.getByRole('button', { name: 'Doğrula ve kaydet' }).click()
  await page.getByRole('button', { name: '⚙️ Ayarlar' }).click()
  await expect(page.locator('.settings-bar')).toContainText('gemini-2.5-flash') // en yeni flash, image değil
  await expect(page.locator('.settings-bar')).not.toContainText('image')
  await page.getByRole('button', { name: '⚙️ Ayarlar' }).click()

  await page.getByRole('button', { name: '▶ Sohbeti başlat' }).click()
  await expect(page.locator('.cmsg.ai').last()).toContainText('Hello! How are you today?')
  expect(await xp(page)).toBe(0) // başlatma mesajı XP vermez

  await page.getByRole('button', { name: '🇹🇷 Türkçesi' }).click()
  await expect(page.locator('.ctr')).toHaveText('Merhaba! Bugün nasılsın?')

  await page.locator('.sugg', { hasText: 'I am fine, thanks.' }).click()
  await expect(page.locator('.chat-input input')).toHaveValue('I am fine, thanks.')
  await page.locator('.chat-input input').press('Enter')
  await expect(page.locator('.chk.ok')).toHaveText('✓ Hatasız!')
  expect(await xp(page)).toBe(5)

  await page.locator('.chat-input input').fill('I goes to school')
  await page.getByRole('button', { name: 'Gönder ➤' }).click()
  await expect(page.locator('.chk.bad')).toContainText('1 düzeltme')
  await expect(page.locator('.chk.bad')).toContainText('I go')
  await expect(page.locator('.chat-stats')).toContainText('2 mesaj')
  await expect(page.locator('.chat-stats')).toContainText('1 düzeltme')
  expect(await xp(page)).toBe(8)

  // istekler: anahtar header'da, seviye sistem mesajında
  const gen = requests.filter((r) => r.url.includes(':generateContent'))
  expect(gen).toHaveLength(3)
  expect(gen.every((r) => r.key === FAKE_KEY && r.url.includes('gemini-2.5-flash'))).toBe(true)
  expect(JSON.stringify(gen[0].body)).toContain('CEFR A1')

  await page.reload()
  await expect(page.locator('.cmsg.me')).toHaveCount(2)
  await expect(page.locator('.chk.bad')).toContainText('I go')
})

for (const rejects of [false, true]) {
  test(`AI sohbet: hızlı cevap için düşük düşünme düzeyi${rejects ? ' (model reddederse ayarsız dener)' : ''}`, async ({ page }) => {
    await fakeGemini(page)
    const levels: (string | undefined)[] = []
    await page.route('**/v1beta/models?*', (route) => route.fulfill({ json: { models: [
      { name: 'models/gemini-3.8-flash', supportedGenerationMethods: ['generateContent'] },
    ] } }))
    await page.route('**/*:generateContent', (route) => {
      const level = route.request().postDataJSON().generationConfig.thinkingConfig?.thinkingLevel
      levels.push(level)
      if (rejects && level) return route.fulfill({ status: 400, json: { error: { message: 'Thinking level is not supported for this model.' } } })
      return route.fallback()
    })
    await page.goto('/#/sohbet')
    await page.locator('input[type=password]').fill(FAKE_KEY)
    await page.getByRole('button', { name: 'Doğrula ve kaydet' }).click()
    await page.getByRole('button', { name: '▶ Sohbeti başlat' }).click()
    await expect(page.locator('.cmsg.ai').last()).toContainText('Hello! How are you today?')
    expect(levels).toEqual(rejects ? ['LOW', undefined] : ['LOW'])
  })
}

test('AI sohbet: eski kayıtlı anahtar kendiliğinden hızlı Flash-Lite modeline geçer', async ({ page }) => {
  await fakeGemini(page)
  await page.route('**/v1beta/models?*', (route) => route.fulfill({ json: { models: [
    'gemini-3.8-flash', 'gemini-3.1-flash-lite', 'gemini-3.5-flash-lite', 'gemini-2.5-flash-lite', 'gemini-4-flash-lite-preview',
  ].map((n) => ({ name: `models/${n}`, supportedGenerationMethods: ['generateContent'] })) } }))
  await page.goto('/#/sohbet')
  await page.locator('input[type=password]').fill(FAKE_KEY)
  await page.getByRole('button', { name: 'Doğrula ve kaydet' }).click()
  await expect(page.getByRole('button', { name: '▶ Sohbeti başlat' })).toBeVisible()
  // uygulamanın önceki sürümünün kaydettiği biçim
  await page.evaluate((key) => {
    const k = Object.keys(localStorage).find((x) => x.startsWith('mk-gemini-'))!
    localStorage.setItem(k, JSON.stringify({ key, model: 'gemini-3.8-flash' }))
  }, FAKE_KEY)
  await page.reload()
  await page.getByRole('button', { name: '⚙️ Ayarlar' }).click()
  await expect(page.locator('.settings-bar b')).toHaveText('gemini-3.5-flash-lite')
  await page.getByRole('button', { name: '⚙️ Ayarlar' }).click()
  const req = page.waitForRequest('**/*:generateContent')
  await page.getByRole('button', { name: '▶ Sohbeti başlat' }).click()
  const sent = await req
  expect(sent.url()).toContain('gemini-3.5-flash-lite')
  expect(sent.headers()['x-goog-api-key']).toBe(FAKE_KEY)
  expect(sent.postDataJSON().generationConfig.thinkingConfig.thinkingLevel).toBe('MINIMAL')
  await expect(page.locator('.cmsg.ai').last()).toContainText('Hello! How are you today?')
})

for (const allBusy of [false, true]) {
  test(`AI sohbet: model yoğunken (503) ${allBusy ? 'hepsi yoğunsa Türkçe hata gösterir' : 'başka model cevap verir'}`, async ({ page }) => {
    await fakeGemini(page)
    await page.route('**/v1beta/models?*', (route) => route.fulfill({ json: { models: [
      'gemini-3.8-flash', 'gemini-3.1-flash-lite', 'gemini-3.5-flash-lite', 'gemini-3.6-flash',
    ].map((n) => ({ name: `models/${n}`, supportedGenerationMethods: ['generateContent'] })) } }))
    const tried: string[] = []
    await page.route('**/*:generateContent', (route) => {
      const model = route.request().url().match(/models\/(.+):/)![1]
      tried.push(model)
      if (allBusy || model !== 'gemini-3.8-flash') return route.fulfill({ status: 503, json: { error: { message: 'high demand' } } })
      return route.fallback()
    })
    await page.goto('/#/sohbet')
    await page.locator('input[type=password]').fill(FAKE_KEY)
    await page.getByRole('button', { name: 'Doğrula ve kaydet' }).click()
    await page.locator('.chat-input input').fill('Hello there')
    await page.getByRole('button', { name: 'Gönder ➤' }).click()
    if (allBusy) {
      await expect(page.locator('.chat-error')).toContainText('çok yoğun')
      await expect(page.locator('.chat-input input')).toHaveValue('Hello there')
    } else {
      await expect(page.locator('.cmsg.ai').last()).toContainText('Hello! How are you today?')
      await expect(page.locator('.chat-error')).toHaveCount(0)
    }
    expect(tried).toEqual(['gemini-3.5-flash-lite', 'gemini-3.1-flash-lite', 'gemini-3.8-flash'])
  })
}

test('AI sohbet: limit dolunca hata gösterir, mesaj kaybolmaz', async ({ page }) => {
  await fakeGemini(page, { fail: 429 })
  await page.goto('/#/sohbet')
  await page.locator('input[type=password]').fill(FAKE_KEY)
  await page.getByRole('button', { name: 'Doğrula ve kaydet' }).click()
  await page.locator('.chat-input input').fill('Hello there')
  await page.getByRole('button', { name: 'Gönder ➤' }).click()
  await expect(page.locator('.chat-error')).toContainText('limiti doldu')
  await expect(page.locator('.chat-input input')).toHaveValue('Hello there')
  await expect(page.locator('.cmsg.me')).toHaveCount(0)
  expect(await xp(page)).toBe(0)
})

test('AI sohbet: anahtarı sil', async ({ page }) => {
  await fakeGemini(page)
  await page.goto('/#/sohbet')
  await page.locator('input[type=password]').fill(FAKE_KEY)
  await page.getByRole('button', { name: 'Doğrula ve kaydet' }).click()
  await page.getByRole('button', { name: '⚙️ Ayarlar' }).click()
  page.once('dialog', (d) => d.accept())
  await page.getByRole('button', { name: 'Anahtarı sil' }).click()
  await expect(page.locator('input[type=password]')).toBeVisible()
  await page.reload()
  await expect(page.locator('input[type=password]')).toBeVisible()
})
