import type { GrammarTopic } from '../../types'

const A2_1: GrammarTopic[] = [
  // ───────────── 1. Past Simple: was / were ─────────────
  {
    id: "past-simple-be",
    level: "A2",
    title: "Geçmiş Zamanda Olmak Fiili",
    titleEn: "Past Simple: was / were",
    summary: "am / is / are fiilinin geçmiş hali olan was ve were ile “-dim, -din, -di” anlamı veren cümleler kurarız.",
    keyPoints: [
      "I / he / she / it → was",
      "you / we / they → were",
      "Olumsuz: wasn't (was not), weren't (were not)",
      "Soru: Was / Were özneden önce gelir: Were you at home?",
      "Zaman ifadeleri: yesterday, last week, two days ago, in 2010",
    ],
    sections: [
      {
        heading: "was / were ne demek?",
        text: "Şimdiki zamanda kullandığımız am / is / are fiilinin geçmiş halidir. Türkçedeki “-dım, -dın, -dı” (evdeydim, yorgundun, hastaydı) ekleriyle aynı işi görür. Kural çok basit: am ve is → was, are → were olur.",
        table: {
          head: ["Özne", "Şimdiki zaman", "Geçmiş zaman", "Türkçe"],
          rows: [
            ["I", "am", "was", "-dım / -dim"],
            ["He / She / It", "is", "was", "-dı / -di"],
            ["You", "are", "were", "-dın / -din"],
            ["We", "are", "were", "-dık / -dik"],
            ["They", "are", "were", "-lardı / -lerdi"],
          ],
        },
        examples: [
          { en: "I was tired yesterday.", tr: "Dün yorgundum." },
          { en: "She was at work this morning.", tr: "Bu sabah işteydi." },
          { en: "We were in Antalya last summer.", tr: "Geçen yaz Antalya'daydık." },
          { en: "The tickets were very expensive.", tr: "Biletler çok pahalıydı." },
        ],
        tip: "“you” tekil de olsa çoğul da olsa her zaman “were” alır: You were late. (Geç kaldın / Geç kaldınız.)",
      },
      {
        heading: "Olumsuz cümle: wasn't / weren't",
        text: "Olumsuz yapmak için was veya were'den sonra “not” ekleriz. Konuşmada neredeyse her zaman kısa hallerini kullanırız: wasn't ve weren't. Türkçedeki “değildim, değildi” anlamını verir.",
        table: {
          head: ["Uzun hali", "Kısa hali", "Örnek"],
          rows: [
            ["was not", "wasn't", "He wasn't at home."],
            ["were not", "weren't", "They weren't hungry."],
          ],
        },
        examples: [
          { en: "I wasn't hungry, so I didn't eat.", tr: "Aç değildim, bu yüzden yemedim." },
          { en: "The film wasn't very good.", tr: "Film pek iyi değildi." },
          { en: "We weren't at the party.", tr: "Partide değildik." },
          { en: "My parents weren't happy about it.", tr: "Annemle babam bundan memnun değildi." },
        ],
      },
      {
        heading: "Soru cümlesi ve kısa cevaplar",
        text: "Soru sormak için was / were'ü öznenin önüne alırız (tıpkı Is she...? / Are you...? gibi). Kısa cevaplarda yine was / were kullanırız; olumlu kısa cevapta kısaltma yapılmaz.",
        table: {
          head: ["Soru", "Olumlu cevap", "Olumsuz cevap"],
          rows: [
            ["Was I right?", "Yes, you were.", "No, you weren't."],
            ["Was he at school?", "Yes, he was.", "No, he wasn't."],
            ["Were you tired?", "Yes, I was.", "No, I wasn't."],
            ["Were they late?", "Yes, they were.", "No, they weren't."],
          ],
        },
        examples: [
          { en: "Were you at home last night?", tr: "Dün gece evde miydin?" },
          { en: "Was the hotel nice?", tr: "Otel güzel miydi?" },
          { en: "Where were you yesterday?", tr: "Dün neredeydin?" },
          { en: "How was your weekend?", tr: "Hafta sonun nasıldı?" },
        ],
        tip: "“Were you...?” sorusuna “Yes, I was.” diye cevap verilir. Soruda were olsa da cevapta özne I olduğu için was kullanılır.",
      },
      {
        heading: "Geçmiş zaman ifadeleri",
        text: "was / were genellikle geçmişi gösteren bir zaman ifadesiyle kullanılır. “ago” Türkçedeki “önce” demektir ve süreden SONRA gelir: two days ago (iki gün önce).",
        table: {
          head: ["İfade", "Türkçe"],
          rows: [
            ["yesterday / yesterday morning", "dün / dün sabah"],
            ["last night / last week / last year", "dün gece / geçen hafta / geçen yıl"],
            ["three days ago / a month ago", "üç gün önce / bir ay önce"],
            ["in 2015 / in May", "2015'te / mayısta"],
          ],
        },
        examples: [
          { en: "It was very cold last night.", tr: "Dün gece hava çok soğuktu." },
          { en: "I was in London two years ago.", tr: "İki yıl önce Londra'daydım." },
          { en: "My grandfather was a teacher.", tr: "Dedem öğretmendi." },
          { en: "There were a lot of people at the concert.", tr: "Konserde çok insan vardı." },
        ],
        tip: "“Vardı” demek için there was (tekil) ve there were (çoğul) kullanılır: There was a problem. / There were two problems.",
      },
    ],
    mistakes: [
      { wrong: "They was at home.", right: "They were at home.", note: "They, we ve you ile her zaman “were” kullanılır." },
      { wrong: "I were tired.", right: "I was tired.", note: "I ile “was” kullanılır. Türkçede ek değişse de İngilizcede I → was." },
      { wrong: "Did you be at school?", right: "Were you at school?", note: "was / were ile soru yaparken “did” kullanılmaz; was / were başa gelir." },
      { wrong: "I was in Paris before two years.", right: "I was in Paris two years ago.", note: "“...önce” için “ago” kullanılır ve süreden sonra gelir." },
      { wrong: "I born in 1995.", right: "I was born in 1995.", note: "“Doğdum” İngilizcede “was born” kalıbıyla söylenir; was / were unutulmamalı." },
    ],
    questions: [
      { type: "choice", prompt: "I ___ at the cinema last night.", options: ["was", "were", "am"], answer: "was", explanation: "I ile geçmiş zamanda “was” kullanılır; “last night” geçmişi gösterir." },
      { type: "choice", prompt: "My friends ___ very helpful yesterday.", options: ["was", "were", "are"], answer: "were", explanation: "My friends = they, çoğul olduğu için “were”." },
      { type: "choice", prompt: "___ you at school yesterday?", options: ["Was", "Were", "Did"], answer: "Were", explanation: "You ile soru yaparken “Were” başa gelir. was / were ile “did” kullanılmaz." },
      { type: "choice", prompt: "“Was the exam difficult?” — “No, it ___.”", options: ["wasn't", "weren't", "didn't"], answer: "wasn't", explanation: "Özne “it” olduğu için olumsuz kısa cevap “No, it wasn't.”" },
      { type: "choice", prompt: "There ___ two cats in the garden.", options: ["was", "were", "is"], answer: "were", explanation: "“two cats” çoğul olduğu için “there were”." },
      { type: "choice", prompt: "Doğru cümle hangisi?", options: ["I was in Rome three years ago.", "I was in Rome before three years.", "I were in Rome three years ago."], answer: "I was in Rome three years ago.", explanation: "“...önce” için süreden sonra “ago” gelir ve I ile “was” kullanılır." },
      { type: "fill", prompt: "We ___ (not) at home on Sunday.", answers: ["weren't", "were not"], tr: "Pazar günü evde değildik.", form: true, hint: "olumsuz", explanation: "We ile olumsuz geçmiş: weren't / were not." },
      { type: "fill", prompt: "Where ___ Ali last night?", answers: ["was"], tr: "Ali dün gece neredeydi?", explanation: "Ali = he, tekil olduğu için “was”." },
      { type: "fill", prompt: "The weather ___ terrible yesterday.", answers: ["was"], tr: "Dün hava berbattı.", explanation: "The weather = it, tekil olduğu için “was”." },
      { type: "order", prompt: "Dün gece neredeydin?", words: ["Where", "were", "you", "last", "night"], explanation: "Soru kelimesi + were + özne + zaman ifadesi." },
      { type: "order", prompt: "Film çok iyi değildi.", words: ["The", "film", "wasn't", "very", "good"], explanation: "Özne + wasn't + sıfat." },
      { type: "order", prompt: "Geçen yaz İzmir'deydik.", words: ["We", "were", "in", "Izmir", "last", "summer"], explanation: "We ile were kullanılır; zaman ifadesi genellikle sona gelir." },
    ],
  },

  // ───────────── 2. Past Simple ─────────────
  {
    id: "past-simple",
    level: "A2",
    title: "Geçmiş Zaman (Di'li Geçmiş)",
    titleEn: "Past Simple (regular & irregular verbs)",
    summary: "Geçmişte başlayıp bitmiş olayları anlatmak için fiilin ikinci halini (V2) kullanırız.",
    keyPoints: [
      "Düzenli fiiller -ed alır: work → worked, play → played",
      "Düzensiz fiiller ezberlenir: go → went, see → saw, buy → bought",
      "Olumsuz: didn't + fiilin yalın hali (I didn't go)",
      "Soru: Did + özne + fiilin yalın hali (Did you go?)",
      "Fiil tüm öznelerde aynıdır: I went, she went, they went",
    ],
    sections: [
      {
        heading: "Ne zaman kullanılır?",
        text: "Geçmişte belli bir zamanda olup bitmiş eylemleri anlatırken kullanılır. Türkçedeki “-dı, -di” (gittim, aldım, gördü) ekinin karşılığıdır. Güzel haber: fiil öznelere göre değişmez. I, you, he, she, they... hepsiyle aynı hali kullanılır.",
        examples: [
          { en: "I watched a film last night.", tr: "Dün gece bir film izledim." },
          { en: "She called me yesterday.", tr: "Dün beni aradı." },
          { en: "We went to Bodrum in July.", tr: "Temmuzda Bodrum'a gittik." },
          { en: "They bought a new car last month.", tr: "Geçen ay yeni bir araba aldılar." },
        ],
        tip: "Şimdiki geniş zamandaki “he works” gibi -s eki geçmiş zamanda yoktur: He worked (He workeds değil).",
      },
      {
        heading: "Düzenli fiiller ve -ed yazım kuralları",
        text: "Fiillerin çoğu sonuna -ed alarak geçmiş zamana geçer. Ancak bazı yazım kurallarına dikkat etmek gerekir.",
        table: {
          head: ["Kural", "Örnek"],
          rows: [
            ["Çoğu fiil: + ed", "work → worked, watch → watched"],
            ["-e ile bitiyorsa: + d", "live → lived, like → liked"],
            ["Ünsüz + y: y düşer, + ied", "study → studied, try → tried"],
            ["Ünlü + y: + ed", "play → played, stay → stayed"],
            ["Kısa fiil, ünsüz-ünlü-ünsüz: son harf ikilenir", "stop → stopped, plan → planned"],
          ],
        },
        examples: [
          { en: "I studied English for two hours.", tr: "İki saat İngilizce çalıştım." },
          { en: "We stayed at a small hotel.", tr: "Küçük bir otelde kaldık." },
          { en: "The bus stopped in front of the school.", tr: "Otobüs okulun önünde durdu." },
          { en: "He lived in Germany for five years.", tr: "Beş yıl Almanya'da yaşadı." },
        ],
      },
      {
        heading: "Düzensiz fiiller",
        text: "En sık kullanılan fiillerin birçoğu düzensizdir; -ed almaz, tamamen farklı bir şekle girer. Bunları ezberlemek gerekir. İyi haber: en önemli 20-30 tanesini öğrenirsen günlük konuşmanın büyük kısmını karşılarsın.",
        table: {
          head: ["Yalın hal (V1)", "Geçmiş (V2)", "Türkçe"],
          rows: [
            ["go", "went", "gitmek"],
            ["have", "had", "sahip olmak / yemek"],
            ["see", "saw", "görmek"],
            ["buy", "bought", "satın almak"],
            ["eat", "ate", "yemek"],
            ["make", "made", "yapmak"],
            ["take", "took", "almak / götürmek"],
            ["come", "came", "gelmek"],
            ["get", "got", "almak / olmak"],
            ["write", "wrote", "yazmak"],
          ],
        },
        examples: [
          { en: "I saw your brother at the market.", tr: "Kardeşini pazarda gördüm." },
          { en: "We had breakfast at nine.", tr: "Dokuzda kahvaltı yaptık." },
          { en: "She made a cake for my birthday.", tr: "Doğum günüm için pasta yaptı." },
          { en: "They came home very late.", tr: "Eve çok geç geldiler." },
        ],
        tip: "Düzensiz fiilleri gruplar halinde ezberlemek kolaylaştırır: buy-bought, bring-brought, think-thought, fight-fought hepsi “-ought” ile biter.",
      },
      {
        heading: "Olumsuz cümle: didn't",
        text: "Olumsuz cümlede “did not” (kısaca didn't) kullanırız ve fiil YALIN haline döner. Geçmiş zaman bilgisini artık “did” taşıdığı için fiile tekrar -ed eklemeyiz veya V2 kullanmayız.",
        table: {
          head: ["Özne", "Yardımcı fiil", "Fiil (yalın)", "Devamı"],
          rows: [
            ["I / You / He / She / We / They", "didn't (did not)", "go", "to work yesterday."],
            ["She", "didn't", "call", "me."],
          ],
        },
        examples: [
          { en: "I didn't sleep well last night.", tr: "Dün gece iyi uyumadım." },
          { en: "He didn't go to work yesterday.", tr: "Dün işe gitmedi." },
          { en: "We didn't see the film.", tr: "Filmi görmedik." },
          { en: "They didn't like the food.", tr: "Yemeği beğenmediler." },
        ],
      },
      {
        heading: "Soru cümlesi: Did...?",
        text: "Soru yaparken “Did” cümlenin başına gelir, fiil yine yalın haldedir. Soru kelimesi varsa en başa o gelir: What did you do? Kısa cevaplar: Yes, I did. / No, I didn't.",
        table: {
          head: ["(Soru kelimesi)", "Did", "Özne", "Fiil (yalın)", "Devamı"],
          rows: [
            ["—", "Did", "you", "enjoy", "the party?"],
            ["Where", "did", "she", "go", "last weekend?"],
            ["What", "did", "they", "buy", "?"],
          ],
        },
        examples: [
          { en: "Did you enjoy the concert?", tr: "Konserden keyif aldın mı?" },
          { en: "Did she call you? — Yes, she did.", tr: "Seni aradı mı? — Evet, aradı." },
          { en: "What did you do at the weekend?", tr: "Hafta sonu ne yaptın?" },
          { en: "Where did you buy that jacket?", tr: "O ceketi nereden aldın?" },
        ],
      },
    ],
    mistakes: [
      { wrong: "I didn't went to school.", right: "I didn't go to school.", note: "didn't'ten sonra fiil yalın halde kalır; geçmiş bilgisi zaten did'de var." },
      { wrong: "Did you saw him?", right: "Did you see him?", note: "Did ile soru yaparken fiil yalın haldedir: see." },
      { wrong: "I goed to the market.", right: "I went to the market.", note: "go düzensiz bir fiildir; geçmiş hali “went”." },
      { wrong: "She studyed all night.", right: "She studied all night.", note: "Ünsüz + y ile biten fiillerde y düşer, -ied eklenir." },
      { wrong: "Where you went yesterday?", right: "Where did you go yesterday?", note: "Soru cümlesinde “did” gerekir; Türkçedeki gibi sadece tonla soru yapılmaz." },
    ],
    questions: [
      { type: "choice", prompt: "We ___ a great time at the party.", options: ["have", "had", "haved"], answer: "had", explanation: "have düzensiz bir fiildir; geçmiş hali “had”." },
      { type: "choice", prompt: "She ___ to Ankara last week.", options: ["goes", "went", "goed", "go"], answer: "went", explanation: "“last week” geçmişi gösterir; go → went." },
      { type: "choice", prompt: "I didn't ___ the email.", options: ["see", "saw", "seen"], answer: "see", explanation: "didn't'ten sonra fiil yalın halde kullanılır." },
      { type: "choice", prompt: "___ you call your mother yesterday?", options: ["Do", "Did", "Were"], answer: "Did", explanation: "Geçmiş zamanda normal fiillerle soru “Did” ile yapılır." },
      { type: "choice", prompt: "Hangisinin yazımı doğru?", options: ["stoped", "stopped", "stopt"], answer: "stopped", explanation: "Kısa fiil ünsüz-ünlü-ünsüz ile bitiyorsa son harf ikilenir: stop → stopped." },
      { type: "choice", prompt: "What ___ you do last weekend?", options: ["did", "do", "were"], answer: "did", explanation: "Soru kelimesinden sonra “did” + özne + yalın fiil gelir." },
      { type: "fill", prompt: "He ___ (study) medicine at university.", answers: ["studied"], tr: "Üniversitede tıp okudu.", form: true, hint: "study", explanation: "Ünsüz + y: y düşer, -ied eklenir: studied." },
      { type: "fill", prompt: "They ___ (not / like) the hotel.", answers: ["didn't like", "did not like"], tr: "Oteli beğenmediler.", form: true, hint: "olumsuz", explanation: "Olumsuz: didn't + yalın fiil." },
      { type: "fill", prompt: "I ___ (buy) a new phone last month.", answers: ["bought"], tr: "Geçen ay yeni bir telefon aldım.", form: true, hint: "buy", explanation: "buy düzensizdir: buy → bought." },
      { type: "order", prompt: "Dün ne yedin?", words: ["What", "did", "you", "eat", "yesterday"], explanation: "Soru kelimesi + did + özne + yalın fiil." },
      { type: "order", prompt: "Dün gece iyi uyumadım.", words: ["I", "didn't", "sleep", "well", "last", "night"], explanation: "Özne + didn't + yalın fiil + zarf + zaman." },
      { type: "order", prompt: "Geçen yıl Roma'yı ziyaret ettik.", words: ["We", "visited", "Rome", "last", "year"], explanation: "visit düzenli bir fiil: visited." },
    ],
  },

  // ───────────── 3. Past Continuous ─────────────
  {
    id: "past-continuous",
    level: "A2",
    title: "Geçmişte Süren Zaman",
    titleEn: "Past Continuous (and when / while)",
    summary: "Geçmişte belli bir anda devam etmekte olan eylemleri was / were + fiil-ing ile anlatırız.",
    keyPoints: [
      "Yapı: was / were + fiil-ing (I was reading)",
      "Türkçedeki “-yordu” anlamı: okuyordum, uyuyordu",
      "Uzun eylem past continuous, araya giren kısa eylem past simple",
      "when + kısa eylem (past simple), while + uzun eylem (past continuous)",
    ],
    sections: [
      {
        heading: "Ne zaman kullanılır?",
        text: "Geçmişte belli bir anda devam etmekte olan bir eylemi anlatırız. Türkçedeki “-yordu” ekinin karşılığıdır: Dün saat 8'de yemek yiyordum. Eylem o anda başlamış ama bitmemişti.",
        table: {
          head: ["Özne", "was / were", "Fiil + ing"],
          rows: [
            ["I / He / She / It", "was", "working"],
            ["You / We / They", "were", "working"],
          ],
        },
        examples: [
          { en: "At 8 o'clock I was having dinner.", tr: "Saat 8'de akşam yemeği yiyordum." },
          { en: "It was raining all morning.", tr: "Bütün sabah yağmur yağıyordu." },
          { en: "The children were playing in the garden.", tr: "Çocuklar bahçede oynuyordu." },
          { en: "What were you doing at midnight?", tr: "Gece yarısı ne yapıyordun?" },
        ],
      },
      {
        heading: "Olumsuz ve soru",
        text: "Olumsuzda was / were'den sonra not gelir (wasn't / weren't). Soruda was / were başa geçer. Yani tıpkı was / were cümleleri gibi; sadece arkasına -ing'li fiil eklenir.",
        table: {
          head: ["", "Örnek"],
          rows: [
            ["Olumlu", "She was sleeping."],
            ["Olumsuz", "She wasn't sleeping."],
            ["Soru", "Was she sleeping?"],
            ["Kısa cevap", "Yes, she was. / No, she wasn't."],
          ],
        },
        examples: [
          { en: "I wasn't listening, sorry.", tr: "Dinlemiyordum, kusura bakma." },
          { en: "They weren't working yesterday afternoon.", tr: "Dün öğleden sonra çalışmıyorlardı." },
          { en: "Were you driving at the time?", tr: "O sırada araba mı kullanıyordun?" },
          { en: "Why was he crying?", tr: "Neden ağlıyordu?" },
        ],
      },
      {
        heading: "Kesintiye uğrayan eylem: when",
        text: "Geçmişte uzun süren bir eylem devam ederken araya kısa bir olay girer. Uzun eylem past continuous, kısa olay past simple olur. “when” genellikle kısa olayın önüne gelir.",
        table: {
          head: ["Uzun eylem (past continuous)", "when", "Kısa olay (past simple)"],
          rows: [
            ["I was cooking", "when", "the phone rang."],
            ["We were walking home", "when", "it started to rain."],
          ],
        },
        examples: [
          { en: "I was cooking when the phone rang.", tr: "Telefon çaldığında yemek pişiriyordum." },
          { en: "She was taking a shower when the lights went out.", tr: "Işıklar gittiğinde duş alıyordu." },
          { en: "When I arrived, they were having lunch.", tr: "Ben vardığımda öğle yemeği yiyorlardı." },
          { en: "We were watching TV when you called.", tr: "Sen aradığında televizyon izliyorduk." },
        ],
        tip: "Türkçede “-dığında ... -yordu” kalıbını düşün: “Telefon çaldığında (past simple) yemek yapıyordum (past continuous).”",
      },
      {
        heading: "while: “-irken”",
        text: "“while” Türkçedeki “-irken” demektir ve genellikle uzun süren eylemin önüne gelir. İki eylem aynı anda devam ediyorsa ikisi de past continuous olabilir.",
        examples: [
          { en: "While I was walking to work, I saw an old friend.", tr: "İşe yürürken eski bir arkadaşımı gördüm." },
          { en: "Someone stole his bag while he was sleeping.", tr: "O uyurken biri çantasını çaldı." },
          { en: "While my mother was cooking, my father was cleaning.", tr: "Annem yemek yaparken babam temizlik yapıyordu." },
          { en: "I was reading while she was watching TV.", tr: "O televizyon izlerken ben kitap okuyordum." },
        ],
        tip: "Cümle when / while ile başlıyorsa iki cümlenin arasına virgül koyulur: While I was walking, I saw him. Ortada ise virgül gerekmez.",
      },
      {
        heading: "Hangisini seçmeli?",
        text: "Bitmiş, tamamlanmış ve sırayla olan eylemler için past simple; arka planda devam eden, “o sırada süren” eylemler için past continuous kullanırız. Hikâye anlatırken arka planı past continuous ile kurarız.",
        table: {
          head: ["Past Simple", "Past Continuous"],
          rows: [
            ["I watched a film. (izledim, bitti)", "I was watching a film. (izliyordum, devam ediyordu)"],
            ["He got up, washed and left.", "The sun was shining and birds were singing."],
          ],
        },
        examples: [
          { en: "The sun was shining and people were swimming in the sea.", tr: "Güneş parlıyordu ve insanlar denizde yüzüyordu." },
          { en: "I opened the door, turned on the light and sat down.", tr: "Kapıyı açtım, ışığı yaktım ve oturdum." },
          { en: "He was running for the bus when he fell.", tr: "Otobüse koşarken düştü." },
        ],
      },
    ],
    mistakes: [
      { wrong: "I was cook when he arrived.", right: "I was cooking when he arrived.", note: "was / were'den sonra fiil -ing almalıdır." },
      { wrong: "While I watched TV, the phone was ringing.", right: "While I was watching TV, the phone rang.", note: "Uzun süren eylem past continuous, araya giren kısa olay past simple olmalı." },
      { wrong: "They was playing football.", right: "They were playing football.", note: "They ile “were” kullanılır." },
      { wrong: "When the phone was ringing, I was cooking.", right: "When the phone rang, I was cooking.", note: "Telefonun çalması kısa bir olaydır; past simple ile anlatılır." },
    ],
    questions: [
      { type: "choice", prompt: "At 10 pm last night I ___ a book.", options: ["read", "was reading", "were reading"], answer: "was reading", explanation: "Belli bir anda devam eden eylem: I + was + fiil-ing." },
      { type: "choice", prompt: "They ___ football when it started to rain.", options: ["were playing", "was playing", "played"], answer: "were playing", explanation: "Uzun eylem (oynuyorlardı) past continuous; They ile were." },
      { type: "choice", prompt: "I was having a shower when the doorbell ___.", options: ["was ringing", "rang", "rings"], answer: "rang", explanation: "Araya giren kısa olay past simple: rang." },
      { type: "choice", prompt: "___ I was walking home, I met my teacher.", options: ["When", "While", "During"], answer: "While", explanation: "“-irken” anlamında, uzun eylemin önünde “while” kullanılır." },
      { type: "choice", prompt: "What ___ you doing at 7 o'clock yesterday?", options: ["was", "were", "did"], answer: "were", explanation: "You ile were: What were you doing?" },
      { type: "choice", prompt: "Doğru cümle hangisi?", options: ["She was sleeping when I got home.", "She slept when I was getting home.", "She was sleep when I got home."], answer: "She was sleeping when I got home.", explanation: "Uzun eylem (uyuyordu) past continuous, kısa olay (eve geldim) past simple." },
      { type: "fill", prompt: "We ___ (not / listen) to the teacher.", answers: ["weren't listening", "were not listening"], tr: "Öğretmeni dinlemiyorduk.", form: true, hint: "olumsuz", explanation: "We ile olumsuz: weren't + fiil-ing." },
      { type: "fill", prompt: "It ___ (snow) when we left the house.", answers: ["was snowing"], tr: "Evden çıktığımızda kar yağıyordu.", form: true, hint: "snow", explanation: "Arka plandaki uzun eylem: was snowing." },
      { type: "fill", prompt: "My phone rang ___ I was driving.", answers: ["while", "when"], tr: "Araba kullanırken telefonum çaldı.", explanation: "Uzun eylemin önüne genellikle “while” gelir; “when” de kabul edilir." },
      { type: "order", prompt: "Sen aradığında yemek yiyordum.", words: ["I", "was", "eating", "when", "you", "called"], explanation: "Uzun eylem past continuous + when + kısa olay past simple." },
      { type: "order", prompt: "Saat sekizde ne yapıyordun?", words: ["What", "were", "you", "doing", "at", "eight"], explanation: "Soru kelimesi + were + özne + fiil-ing." },
      { type: "order", prompt: "Çocuklar bahçede oynuyordu.", words: ["The", "children", "were", "playing", "in", "the", "garden"], explanation: "children çoğul olduğu için were + playing." },
    ],
  },

  // ───────────── 4. Quantifiers ─────────────
  {
    id: "quantifiers-basic",
    level: "A2",
    title: "Miktar Belirten Sözcükler",
    titleEn: "Much / Many / A lot of / How much / How many",
    summary: "Sayılabilen ve sayılamayan isimlerle “çok” ve “ne kadar / kaç tane” demeyi öğreniriz.",
    keyPoints: [
      "many + sayılabilen çoğul isim (many books)",
      "much + sayılamayan isim (much water)",
      "a lot of her ikisiyle de kullanılır, özellikle olumlu cümlelerde",
      "How many → kaç tane? / How much → ne kadar? (ve fiyat)",
    ],
    sections: [
      {
        heading: "Sayılabilen ve sayılamayan isimler",
        text: "Türkçede “çok kitap” da “çok su” da deriz. İngilizcede ise önce ismin sayılabilir olup olmadığına bakmak gerekir. Sayılabilen isimlerin çoğulu vardır (one apple, two apples). Sayılamayan isimler ise sıvılar, maddeler ve soyut kavramlardır; çoğul -s almazlar.",
        table: {
          head: ["Sayılabilen (countable)", "Sayılamayan (uncountable)"],
          rows: [
            ["apple / apples", "water"],
            ["book / books", "money"],
            ["friend / friends", "time"],
            ["chair / chairs", "information, advice, furniture"],
          ],
        },
        examples: [
          { en: "I have three friends in London.", tr: "Londra'da üç arkadaşım var." },
          { en: "I need some money.", tr: "Biraz paraya ihtiyacım var." },
          { en: "Can you give me some advice?", tr: "Bana biraz tavsiye verebilir misin?" },
        ],
        tip: "Dikkat: information, advice, furniture, news Türkçede sayılabilir gibi görünse de İngilizcede sayılamaz. “an advice” veya “informations” denmez.",
      },
      {
        heading: "much / many / a lot of",
        text: "many sayılabilen çoğul isimlerle, much sayılamayan isimlerle kullanılır. much ve many çoğunlukla olumsuz cümlelerde ve sorularda kullanılır. Olumlu cümlede “a lot of” çok daha doğal duyulur ve her iki isim türüyle de kullanılır.",
        table: {
          head: ["", "Sayılabilen", "Sayılamayan"],
          rows: [
            ["Olumlu", "a lot of books", "a lot of water"],
            ["Olumsuz", "not many books", "not much water"],
            ["Soru", "Are there many books?", "Is there much water?"],
          ],
        },
        examples: [
          { en: "There are a lot of tourists in Istanbul.", tr: "İstanbul'da çok turist var." },
          { en: "We don't have much time.", tr: "Çok zamanımız yok." },
          { en: "She doesn't have many friends here.", tr: "Burada çok arkadaşı yok." },
          { en: "Do you drink much coffee?", tr: "Çok kahve içer misin?" },
        ],
        tip: "“I have much money.” dilbilgisel olarak yanlış sayılmaz ama çok resmî ve doğal olmayan bir cümledir. Günlük konuşmada “I have a lot of money.” deriz.",
      },
      {
        heading: "How many? / How much?",
        text: "“Kaç tane?” diye sormak için How many + çoğul isim, “ne kadar?” diye sormak için How much + sayılamayan isim kullanırız. How much aynı zamanda fiyat sormak için kullanılır.",
        table: {
          head: ["Soru", "Kullanım", "Örnek"],
          rows: [
            ["How many...?", "sayılabilen çoğul", "How many brothers do you have?"],
            ["How much...?", "sayılamayan", "How much sugar do you want?"],
            ["How much is / are...?", "fiyat", "How much is this bag?"],
          ],
        },
        examples: [
          { en: "How many people were at the meeting?", tr: "Toplantıda kaç kişi vardı?" },
          { en: "How much water do you drink a day?", tr: "Günde ne kadar su içiyorsun?" },
          { en: "How much is this jacket?", tr: "Bu ceket ne kadar?" },
          { en: "How much are these shoes?", tr: "Bu ayakkabılar ne kadar?" },
        ],
      },
      {
        heading: "Kısa cevaplar: not many, not much, a lot",
        text: "Sorulara kısa cevap verirken isim tekrarlanmayabilir. Bu durumda “a lot of” değil, sadece “a lot” denir.",
        examples: [
          { en: "How many emails did you get? — A lot.", tr: "Kaç e-posta aldın? — Çok." },
          { en: "Do you have much homework? — Not much.", tr: "Çok ödevin var mı? — Pek yok." },
          { en: "Were there many people? — Not many.", tr: "Çok insan var mıydı? — Pek yoktu." },
          { en: "She talks a lot.", tr: "Çok konuşur." },
        ],
      },
    ],
    mistakes: [
      { wrong: "How much books do you have?", right: "How many books do you have?", note: "books sayılabilen çoğul isim olduğu için “How many”." },
      { wrong: "There isn't many milk.", right: "There isn't much milk.", note: "milk sayılamaz, bu yüzden “much”." },
      { wrong: "Can you give me some informations?", right: "Can you give me some information?", note: "information sayılamaz, çoğul -s almaz." },
      { wrong: "How many is this T-shirt?", right: "How much is this T-shirt?", note: "Fiyat sorarken her zaman “How much” kullanılır." },
      { wrong: "I have a lot of friend.", right: "I have a lot of friends.", note: "a lot of'tan sonra sayılabilen isim çoğul olmalı." },
    ],
    questions: [
      { type: "choice", prompt: "How ___ brothers and sisters do you have?", options: ["much", "many", "a lot"], answer: "many", explanation: "brothers and sisters sayılabilen çoğul; How many." },
      { type: "choice", prompt: "We don't have ___ milk. Can you buy some?", options: ["many", "much", "a lot"], answer: "much", explanation: "milk sayılamaz; olumsuz cümlede much." },
      { type: "choice", prompt: "There are ___ cars on the road today.", options: ["much", "a lot of", "a lot"], answer: "a lot of", explanation: "Olumlu cümlede ve isimden önce “a lot of”." },
      { type: "choice", prompt: "How ___ is this watch?", options: ["many", "much", "lot"], answer: "much", explanation: "Fiyat sorarken How much kullanılır." },
      { type: "choice", prompt: "Hangisi sayılamayan bir isimdir?", options: ["chair", "advice", "apple", "friend"], answer: "advice", explanation: "advice (tavsiye) sayılamaz; “an advice” denmez." },
      { type: "choice", prompt: "She didn't eat ___ vegetables.", options: ["much", "many", "a lot"], answer: "many", explanation: "vegetables sayılabilen çoğul; olumsuzda many." },
      { type: "fill", prompt: "How ___ time do we have?", answers: ["much"], tr: "Ne kadar zamanımız var?", explanation: "time sayılamaz; How much." },
      { type: "fill", prompt: "There weren't ___ people at the party.", answers: ["many", "a lot of"], tr: "Partide çok insan yoktu.", explanation: "people sayılabilen çoğul; olumsuzda many (a lot of da olur)." },
      { type: "fill", prompt: "“Do you watch much TV?” — “Not ___.”", answers: ["much"], tr: "“Çok televizyon izler misin?” — “Pek değil.”", explanation: "TV izleme miktarı sayılamaz; kısa cevap “Not much.”" },
      { type: "order", prompt: "Kaç tane kitabın var?", words: ["How", "many", "books", "do", "you", "have"], explanation: "How many + çoğul isim + do + özne + fiil." },
      { type: "order", prompt: "Çok zamanımız yok.", words: ["We", "don't", "have", "much", "time"], explanation: "time sayılamaz; olumsuzda much." },
      { type: "order", prompt: "Bu ayakkabılar ne kadar?", words: ["How", "much", "are", "these", "shoes"], explanation: "Fiyat: How much + are (çoğul) + isim." },
    ],
  },

  // ───────────── 5. Comparatives ─────────────
  {
    id: "comparatives",
    level: "A2",
    title: "Karşılaştırma Sıfatları",
    titleEn: "Comparative Adjectives",
    summary: "İki şeyi karşılaştırırken “daha” anlamı için sıfata -er ekler ya da önüne more koyarız.",
    keyPoints: [
      "Kısa sıfatlar: + er (cheap → cheaper)",
      "Uzun sıfatlar (2+ hece): more + sıfat (more expensive)",
      "-y ile biten sıfatlar: -ier (happy → happier)",
      "Düzensizler: good → better, bad → worse, far → further",
      "Karşılaştırılan şeyden önce “than” gelir (= -den / -dan)",
    ],
    sections: [
      {
        heading: "Temel yapı: sıfat + er + than",
        text: "Türkçede “Ali, Mehmet'ten daha uzun.” deriz. İngilizcede “daha” anlamını sıfatın sonuna eklenen -er verir, “-den / -dan” anlamını ise “than” verir. Sıralama Türkçenin tersidir: Ali is taller than Mehmet.",
        table: {
          head: ["Sıfat", "Karşılaştırma", "Türkçe"],
          rows: [
            ["tall", "taller than", "-den daha uzun"],
            ["cheap", "cheaper than", "-den daha ucuz"],
            ["old", "older than", "-den daha yaşlı / eski"],
            ["fast", "faster than", "-den daha hızlı"],
          ],
        },
        examples: [
          { en: "My brother is taller than me.", tr: "Ağabeyim benden daha uzun." },
          { en: "The bus is cheaper than the train.", tr: "Otobüs trenden daha ucuz." },
          { en: "Today is colder than yesterday.", tr: "Bugün dünden daha soğuk." },
          { en: "This box is smaller than that one.", tr: "Bu kutu şundan daha küçük." },
        ],
      },
      {
        heading: "Yazım kuralları",
        text: "Kısa sıfatlara -er eklerken bazı küçük yazım değişiklikleri olur.",
        table: {
          head: ["Kural", "Örnek"],
          rows: [
            ["Çoğu kısa sıfat: + er", "small → smaller, long → longer"],
            ["-e ile bitiyorsa: + r", "nice → nicer, large → larger"],
            ["Ünsüz + y: y düşer, + ier", "happy → happier, easy → easier, busy → busier"],
            ["Ünsüz-ünlü-ünsüz: son harf ikilenir", "big → bigger, hot → hotter, thin → thinner"],
          ],
        },
        examples: [
          { en: "This exercise is easier than the last one.", tr: "Bu alıştırma bir öncekinden daha kolay." },
          { en: "Summer in Adana is hotter than in Istanbul.", tr: "Adana'da yaz İstanbul'dakinden daha sıcak." },
          { en: "Their house is bigger than ours.", tr: "Onların evi bizimkinden daha büyük." },
          { en: "She looks happier these days.", tr: "Bu aralar daha mutlu görünüyor." },
        ],
      },
      {
        heading: "Uzun sıfatlar: more + sıfat",
        text: "İki veya daha fazla heceli sıfatların çoğu (-y ile bitenler hariç) -er almaz; önlerine “more” gelir. “Daha az” demek için “less” kullanılır.",
        table: {
          head: ["Sıfat", "Karşılaştırma"],
          rows: [
            ["expensive", "more expensive"],
            ["beautiful", "more beautiful"],
            ["interesting", "more interesting"],
            ["comfortable", "more comfortable"],
          ],
        },
        examples: [
          { en: "This phone is more expensive than mine.", tr: "Bu telefon benimkinden daha pahalı." },
          { en: "The book is more interesting than the film.", tr: "Kitap filmden daha ilginç." },
          { en: "Is English more difficult than Turkish?", tr: "İngilizce Türkçeden daha mı zor?" },
          { en: "This chair is less comfortable than the sofa.", tr: "Bu sandalye kanepeden daha az rahat." },
        ],
        tip: "Ya -er ya more: ikisi birlikte kullanılmaz. “more cheaper” yanlıştır, doğrusu “cheaper”.",
      },
      {
        heading: "Düzensiz sıfatlar",
        text: "Birkaç çok sık kullanılan sıfat tamamen düzensizdir. Bunlar ezberlenmelidir.",
        table: {
          head: ["Sıfat", "Karşılaştırma", "Türkçe"],
          rows: [
            ["good", "better", "daha iyi"],
            ["bad", "worse", "daha kötü"],
            ["far", "further / farther", "daha uzak"],
          ],
        },
        examples: [
          { en: "Your English is better than mine.", tr: "Senin İngilizcen benimkinden daha iyi." },
          { en: "The weather today is worse than yesterday.", tr: "Bugün hava dünden daha kötü." },
          { en: "The airport is further than the station.", tr: "Havalimanı istasyondan daha uzak." },
        ],
      },
      {
        heading: "Karşılaştırmayı güçlendirmek: much / a bit",
        text: "Farkın büyük olduğunu söylemek için “much / a lot” (çok daha), küçük olduğunu söylemek için “a bit / a little” (biraz daha) kullanırız. “very” karşılaştırma sıfatıyla kullanılmaz.",
        examples: [
          { en: "The train is much faster than the bus.", tr: "Tren otobüsten çok daha hızlı." },
          { en: "This hotel is a bit cheaper.", tr: "Bu otel biraz daha ucuz." },
          { en: "I feel a lot better today.", tr: "Bugün kendimi çok daha iyi hissediyorum." },
          { en: "Her new flat is a little bigger than the old one.", tr: "Yeni dairesi eskisinden biraz daha büyük." },
        ],
        tip: "“very better” yanlıştır. “Çok daha iyi” için “much better” veya “a lot better” deriz.",
      },
    ],
    mistakes: [
      { wrong: "She is more tall than me.", right: "She is taller than me.", note: "Kısa sıfatlar -er alır; more kullanılmaz." },
      { wrong: "This car is more cheaper.", right: "This car is cheaper.", note: "-er ve more birlikte kullanılmaz." },
      { wrong: "My bag is heavier from yours.", right: "My bag is heavier than yours.", note: "“-den / -dan” anlamında “than” kullanılır; from değil." },
      { wrong: "Today is very hotter than yesterday.", right: "Today is much hotter than yesterday.", note: "Karşılaştırma sıfatını güçlendirmek için very değil much / a lot kullanılır." },
      { wrong: "His English is gooder than mine.", right: "His English is better than mine.", note: "good düzensizdir: good → better." },
    ],
    questions: [
      { type: "choice", prompt: "A plane is ___ than a car.", options: ["fast", "faster", "more fast"], answer: "faster", explanation: "fast kısa bir sıfat: + er → faster." },
      { type: "choice", prompt: "This hotel is ___ than the other one.", options: ["expensiver", "more expensive", "most expensive"], answer: "more expensive", explanation: "Uzun sıfatlar more ile karşılaştırılır." },
      { type: "choice", prompt: "My test results were ___ than last year.", options: ["better", "gooder", "more good"], answer: "better", explanation: "good düzensizdir: better." },
      { type: "choice", prompt: "Elephants are bigger ___ horses.", options: ["from", "that", "than"], answer: "than", explanation: "Karşılaştırmada “-den” anlamını “than” verir." },
      { type: "choice", prompt: "Hangisinin yazımı doğru?", options: ["easyer", "easier", "more easy"], answer: "easier", explanation: "Ünsüz + y: y düşer, -ier eklenir." },
      { type: "choice", prompt: "The film was ___ than the book.", options: ["very worse", "much worse", "more bad"], answer: "much worse", explanation: "bad → worse; güçlendirmek için much kullanılır." },
      { type: "fill", prompt: "It's ___ (hot) today than yesterday.", answers: ["hotter"], tr: "Bugün hava dünden daha sıcak.", form: true, hint: "hot", explanation: "Ünsüz-ünlü-ünsüz: son harf ikilenir → hotter." },
      { type: "fill", prompt: "Maths is ___ (difficult) than art for me.", answers: ["more difficult"], tr: "Matematik benim için resimden daha zor.", form: true, hint: "difficult", explanation: "Uzun sıfat: more difficult." },
      { type: "fill", prompt: "My sister is ___ (happy) now than before.", answers: ["happier"], tr: "Kız kardeşim şimdi eskisinden daha mutlu.", form: true, hint: "happy", explanation: "happy → happier." },
      { type: "order", prompt: "Ankara İstanbul'dan daha küçük.", words: ["Ankara", "is", "smaller", "than", "Istanbul"], explanation: "Özne + is + sıfat-er + than + karşılaştırılan." },
      { type: "order", prompt: "Bu kitap o kitaptan daha ilginç.", words: ["This", "book", "is", "more", "interesting", "than", "that", "one"], explanation: "Uzun sıfat: more interesting than." },
      { type: "order", prompt: "Bugün kendimi çok daha iyi hissediyorum.", words: ["I", "feel", "much", "better", "today"], explanation: "much + better = çok daha iyi." },
    ],
  },
]

export default A2_1
