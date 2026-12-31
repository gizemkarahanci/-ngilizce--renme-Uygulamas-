import type { GrammarTopic } from '../../types'

const A2_4: GrammarTopic[] = [
  // ───────────── 16. Possessive Pronouns ─────────────
  {
    id: "possessive-pronouns",
    level: "A2",
    title: "İyelik Zamirleri",
    titleEn: "Possessive Pronouns (mine, yours...)",
    summary: "“Benimki, seninki” gibi anlamlar için mine, yours, his, hers, ours, theirs zamirlerini kullanırız.",
    keyPoints: [
      "İyelik sıfatı + isim: my book / İyelik zamiri tek başına: mine",
      "mine, yours, his, hers, ours, theirs = benimki, seninki...",
      "İyelik zamirinden sonra isim gelmez: It's mine (mine book değil)",
      "Kime ait? → Whose is this? / Whose bag is this?",
      "İsimlerde 's: Ali's → Ali'ninki",
    ],
    sections: [
      {
        heading: "İyelik sıfatı ve iyelik zamiri",
        text: "my, your, his... gibi iyelik sıfatlarını zaten biliyorsun; bunlar her zaman bir isimden önce gelir (my car). İyelik zamirleri ise ismin yerini alır ve tek başına kullanılır. Türkçedeki “benimki, seninki, onunki” kelimelerinin karşılığıdır.",
        table: {
          head: ["Şahıs", "İyelik sıfatı + isim", "İyelik zamiri", "Türkçe"],
          rows: [
            ["I", "my car", "mine", "benimki"],
            ["you", "your car", "yours", "seninki / sizinki"],
            ["he", "his car", "his", "onunki (erkek)"],
            ["she", "her car", "hers", "onunki (kadın)"],
            ["we", "our car", "ours", "bizimki"],
            ["they", "their car", "theirs", "onlarınki"],
          ],
        },
        examples: [
          { en: "This isn't my phone. Mine is black.", tr: "Bu benim telefonum değil. Benimki siyah." },
          { en: "Is this pen yours?", tr: "Bu kalem senin mi?" },
          { en: "That house is ours.", tr: "O ev bizim." },
          { en: "Our car is old, but theirs is new.", tr: "Bizim arabamız eski ama onlarınki yeni." },
        ],
        tip: "“its” için iyelik zamiri neredeyse hiç kullanılmaz. Yazımda dikkat: yours, hers, ours, theirs kesme işareti ALMAZ (your's, her's yanlıştır).",
      },
      {
        heading: "Tekrarı önlemek",
        text: "İyelik zamirleri, aynı ismi tekrar etmemek için kullanılır. Türkçede de “Senin çantan benim çantamdan büyük” yerine “Senin çantan benimkinden büyük” deriz.",
        examples: [
          { en: "Your bag is bigger than mine.", tr: "Senin çantan benimkinden büyük." },
          { en: "I forgot my umbrella. Can I use yours?", tr: "Şemsiyemi unuttum. Seninkini kullanabilir miyim?" },
          { en: "Her English is better than his.", tr: "Onun (kadın) İngilizcesi onunkinden (erkek) daha iyi." },
          { en: "Their children are older than ours.", tr: "Onların çocukları bizimkilerden büyük." },
        ],
      },
      {
        heading: "Whose? — Kimin?",
        text: "Bir şeyin kime ait olduğunu sormak için “Whose” kullanırız. İki şekilde sorulabilir: Whose is this bag? veya Whose bag is this? Cevap genellikle iyelik zamiri veya 's ile verilir.",
        table: {
          head: ["Soru", "Cevap"],
          rows: [
            ["Whose is this?", "It's mine."],
            ["Whose keys are these?", "They're Ali's."],
            ["Whose car is that?", "It's theirs."],
          ],
        },
        examples: [
          { en: "Whose jacket is this? — It's hers.", tr: "Bu ceket kimin? — Onun (kadın)." },
          { en: "Whose are these shoes? — They're my brother's.", tr: "Bu ayakkabılar kimin? — Kardeşimin." },
          { en: "Whose idea was it? — It was ours.", tr: "Kimin fikriydi? — Bizimdi." },
        ],
        tip: "Whose ile Who's'u karıştırma! Whose = kimin, Who's = who is (kim). Okunuşları aynıdır.",
      },
      {
        heading: "İsimlerle 's ve a friend of mine",
        text: "Bir kişinin adıyla “-ninki” demek için ismin sonuna 's ekleriz: Ali's (Ali'ninki). Ayrıca “arkadaşlarımdan biri” demenin doğal yolu “a friend of mine”dır.",
        examples: [
          { en: "This isn't my book. It's Elif's.", tr: "Bu benim kitabım değil. Elif'in." },
          { en: "My house is near my parents'.", tr: "Benim evim annemlerinkine yakın." },
          { en: "A friend of mine lives in Canada.", tr: "Bir arkadaşım Kanada'da yaşıyor." },
          { en: "He's a colleague of ours.", tr: "O bizim bir iş arkadaşımız." },
        ],
      },
    ],
    mistakes: [
      { wrong: "This is mine book.", right: "This is my book.", note: "İsimden önce iyelik sıfatı (my) kullanılır; mine tek başına kullanılır." },
      { wrong: "That bag is her.", right: "That bag is hers.", note: "“Onunki” anlamı için hers kullanılır." },
      { wrong: "Is this your's?", right: "Is this yours?", note: "İyelik zamirlerinde kesme işareti yoktur." },
      { wrong: "Who's car is this?", right: "Whose car is this?", note: "“Kimin” = whose; who's = who is." },
      { wrong: "She is a friend of me.", right: "She is a friend of mine.", note: "Kalıp: a friend of mine / yours / his..." },
    ],
    questions: [
      { type: "choice", prompt: "This isn't your coffee. It's ___.", options: ["my", "mine", "me"], answer: "mine", explanation: "Arkasında isim yok; iyelik zamiri: mine." },
      { type: "choice", prompt: "Is this ___ bag?", options: ["your", "yours", "you"], answer: "your", explanation: "Arkasında isim (bag) var; iyelik sıfatı: your." },
      { type: "choice", prompt: "Those aren't Ayşe's keys. ___ are in her bag.", options: ["Her", "Hers", "She"], answer: "Hers", explanation: "“Onunkiler” anlamında hers." },
      { type: "choice", prompt: "___ phone is ringing?", options: ["Who's", "Whose", "Who"], answer: "Whose", explanation: "Kimin telefonu: Whose." },
      { type: "choice", prompt: "Their garden is smaller than ___.", options: ["our", "ours", "us"], answer: "ours", explanation: "“Bizimki” = ours." },
      { type: "choice", prompt: "Doğru yazım hangisi?", options: ["their's", "theirs", "theirs'"], answer: "theirs", explanation: "İyelik zamirlerinde kesme işareti kullanılmaz." },
      { type: "fill", prompt: "“Is this Mehmet's pen?” — “Yes, it's ___.”", answers: ["his"], tr: "“Bu Mehmet’in kalemi mi?” — “Evet, onunki.”", explanation: "Mehmet erkek; “onunki” = his." },
      { type: "fill", prompt: "We have our tickets. Do you have ___?", answers: ["yours"], tr: "Biletlerimiz bizde. Sizinkiler sizde mi?", explanation: "“Seninkiler” = yours." },
      { type: "fill", prompt: "A friend of ___ works at the airport. (benim)", answers: ["mine"], tr: "Bir arkadaşım havalimanında çalışıyor.", explanation: "Kalıp: a friend of mine." },
      { type: "order", prompt: "Bu kitap benim değil.", words: ["This", "book", "isn't", "mine"], explanation: "İsimden sonra değil, tek başına mine." },
      { type: "order", prompt: "Bu ceket kimin?", words: ["Whose", "jacket", "is", "this"], explanation: "Whose + isim + is + this." },
      { type: "order", prompt: "Senin araban onlarınkinden daha hızlı.", words: ["Your", "car", "is", "faster", "than", "theirs"], explanation: "theirs = onlarınki." },
    ],
  },

  // ───────────── 17. Conjunctions ─────────────
  {
    id: "conjunctions",
    level: "A2",
    title: "Bağlaçlar",
    titleEn: "And / But / Or / Because / So",
    summary: "Cümleleri birbirine bağlamak için and, but, or, because ve so bağlaçlarını kullanırız.",
    keyPoints: [
      "and = ve (ekleme)",
      "but = ama, fakat (zıtlık)",
      "or = veya, ya da (seçenek)",
      "because = çünkü (sebep) / so = bu yüzden (sonuç)",
      "Olumsuz cümlede “ne... ne...” için or kullanılır: I don't drink tea or coffee.",
    ],
    sections: [
      {
        heading: "and, but, or",
        text: "Bu üç bağlaç iki kelimeyi veya iki cümleyi birbirine bağlar. and bilgi ekler, but zıt bir bilgi verir, or seçenek sunar. Türkçedeki “ve, ama, veya” ile aynı şekilde kullanılır.",
        table: {
          head: ["Bağlaç", "Anlam", "Örnek"],
          rows: [
            ["and", "ve", "I like tea and coffee."],
            ["but", "ama / fakat", "It's small but comfortable."],
            ["or", "veya / ya da", "Would you like tea or coffee?"],
          ],
        },
        examples: [
          { en: "My sister is a doctor and my brother is a teacher.", tr: "Kız kardeşim doktor, erkek kardeşim de öğretmen." },
          { en: "The hotel was expensive but very nice.", tr: "Otel pahalıydı ama çok güzeldi." },
          { en: "We can go by bus or by taxi.", tr: "Otobüsle veya taksiyle gidebiliriz." },
          { en: "I called him, but he didn't answer.", tr: "Onu aradım ama cevap vermedi." },
        ],
        tip: "Olumsuz cümlelerde and yerine or kullanılır: I don't like tea or coffee. (Ne çay ne kahve severim.)",
      },
      {
        heading: "because: çünkü",
        text: "because bir şeyin SEBEBİNİ verir. Türkçede genellikle “-dığı için” veya “çünkü” ile karşılanır. because'tan sonra tam bir cümle (özne + fiil) gelir. “Why?” sorusunun cevabı genellikle because ile başlar.",
        examples: [
          { en: "I stayed at home because I was ill.", tr: "Hasta olduğum için evde kaldım." },
          { en: "She is happy because she passed the exam.", tr: "Sınavı geçtiği için mutlu." },
          { en: "Why are you late? — Because I missed the bus.", tr: "Neden geç kaldın? — Çünkü otobüsü kaçırdım." },
          { en: "We didn't go out because it was raining.", tr: "Yağmur yağdığı için dışarı çıkmadık." },
        ],
      },
      {
        heading: "so: bu yüzden",
        text: "so bir şeyin SONUCUNU verir. Türkçedeki “bu yüzden, o yüzden, bu nedenle” anlamındadır. because ile so aynı olayı farklı yönden anlatır: because sebebin önüne, so sonucun önüne gelir.",
        table: {
          head: ["because (sebep)", "so (sonuç)"],
          rows: [
            ["I went to bed early because I was tired.", "I was tired, so I went to bed early."],
            ["She took a taxi because she was late.", "She was late, so she took a taxi."],
          ],
        },
        examples: [
          { en: "It was cold, so I wore a coat.", tr: "Hava soğuktu, bu yüzden mont giydim." },
          { en: "I was hungry, so I made a sandwich.", tr: "Acıkmıştım, o yüzden sandviç yaptım." },
          { en: "The shop was closed, so we went home.", tr: "Dükkân kapalıydı, bu yüzden eve gittik." },
          { en: "He didn't study, so he failed the test.", tr: "Ders çalışmadı, bu yüzden sınavdan kaldı." },
        ],
        tip: "so'dan önce genellikle virgül konur: It was late, so we left. because'tan önce ise genellikle virgül konmaz.",
      },
      {
        heading: "Bağlaçları birlikte kullanmak",
        text: "Konuşmada ve yazıda bu bağlaçları birlikte kullanarak daha uzun ve akıcı cümleler kurabiliriz. Ancak aynı cümlede hem because hem so kullanılmaz.",
        examples: [
          { en: "I wanted to go out, but it was raining, so I stayed at home.", tr: "Dışarı çıkmak istedim ama yağmur yağıyordu, bu yüzden evde kaldım." },
          { en: "You can call me or send me a message.", tr: "Beni arayabilir ya da mesaj atabilirsin." },
          { en: "I love this city because the people are friendly and the food is great.", tr: "Bu şehri seviyorum çünkü insanlar cana yakın ve yemekler harika." },
        ],
      },
    ],
    mistakes: [
      { wrong: "Because I was tired, so I went to bed.", right: "Because I was tired, I went to bed.", note: "Aynı cümlede hem because hem so kullanılmaz; biri yeterli." },
      { wrong: "I don't like fish and meat.", right: "I don't like fish or meat.", note: "Olumsuz cümlede “ne... ne...” anlamı için or kullanılır." },
      { wrong: "I was hungry, because I ate a sandwich.", right: "I was hungry, so I ate a sandwich.", note: "Sandviç yemek sonuçtur; sonuç için so kullanılır." },
      { wrong: "I stayed home because of I was sick.", right: "I stayed home because I was sick.", note: "Cümleden önce because; “because of” isimden önce gelir (because of the rain)." },
    ],
    questions: [
      { type: "choice", prompt: "I like football ___ I don't like basketball.", options: ["and", "but", "so"], answer: "but", explanation: "Zıtlık var: but." },
      { type: "choice", prompt: "Do you want pasta ___ rice?", options: ["or", "but", "because"], answer: "or", explanation: "Seçenek sunuyoruz: or." },
      { type: "choice", prompt: "I was thirsty, ___ I drank some water.", options: ["because", "so", "but"], answer: "so", explanation: "Su içmek sonuçtur: so." },
      { type: "choice", prompt: "She didn't come to school ___ she was ill.", options: ["so", "because", "or"], answer: "because", explanation: "Hasta olması sebeptir: because." },
      { type: "choice", prompt: "He doesn't eat meat ___ fish.", options: ["and", "or", "but"], answer: "or", explanation: "Olumsuz cümlede “ne... ne...” için or." },
      { type: "choice", prompt: "Doğru cümle hangisi?", options: ["It was late, so we took a taxi.", "Because it was late, so we took a taxi.", "It was late, because we took a taxi."], answer: "It was late, so we took a taxi.", explanation: "Geç olması sebep, taksi sonuç: so. because ve so birlikte kullanılmaz." },
      { type: "fill", prompt: "My flat is small ___ very cosy.", answers: ["but"], tr: "Dairem küçük ama çok rahat.", explanation: "Zıtlık: küçük ama rahat." },
      { type: "fill", prompt: "I bought some bread ___ milk.", answers: ["and"], tr: "Biraz ekmek ve süt aldım.", explanation: "Ekleme: ve." },
      { type: "fill", prompt: "I'm learning English ___ I want to work abroad.", answers: ["because"], tr: "Yurt dışında çalışmak istediğim için İngilizce öğreniyorum.", explanation: "Sebep bildiriyor: because." },
      { type: "order", prompt: "Hava soğuktu, bu yüzden mont giydim.", words: ["It", "was", "cold", "so", "I", "wore", "a", "coat"], explanation: "Sebep + so + sonuç." },
      { type: "order", prompt: "Hasta olduğum için evde kaldım.", words: ["I", "stayed", "at", "home", "because", "I", "was", "ill"], explanation: "Sonuç + because + sebep." },
      { type: "order", prompt: "Onu aradım ama cevap vermedi.", words: ["I", "called", "him", "but", "he", "didn't", "answer"], explanation: "Zıtlık: but." },
    ],
  },

  // ───────────── 18. Would like ─────────────
  {
    id: "would-like",
    level: "A2",
    title: "Kibarca İstemek: Would Like",
    titleEn: "Would like / Want / Would you like...?",
    summary: "Bir şeyi kibarca istemek için would like, teklif etmek için Would you like...? kalıbını kullanırız.",
    keyPoints: [
      "would like = want'ın kibar hali (isterim / isterdim)",
      "Kısa hali: I'd like, she'd like",
      "would like + isim (a coffee) veya + to + fiil (to go)",
      "Teklif: Would you like some tea? / Davet: Would you like to come?",
      "like ≠ would like: I like coffee (genel olarak severim) / I'd like a coffee (şimdi istiyorum)",
    ],
    sections: [
      {
        heading: "want ve would like",
        text: "İkisi de “istemek” anlamına gelir ama would like daha kibardır. Restoranda, mağazada, otelde, yani yabancılarla konuşurken would like kullanmak çok daha doğaldır. want doğrudan ve bazen kaba duyulabilir.",
        table: {
          head: ["want (doğrudan)", "would like (kibar)"],
          rows: [
            ["I want a coffee.", "I'd like a coffee, please."],
            ["I want to see the menu.", "I'd like to see the menu, please."],
            ["Do you want some water?", "Would you like some water?"],
          ],
        },
        examples: [
          { en: "I'd like a table for two, please.", tr: "İki kişilik bir masa rica ediyorum." },
          { en: "We'd like to check in, please.", tr: "Giriş yapmak istiyoruz, lütfen." },
          { en: "My son wants a new bike for his birthday.", tr: "Oğlum doğum günü için yeni bir bisiklet istiyor." },
          { en: "She'd like to speak to the manager.", tr: "Müdürle görüşmek istiyor." },
        ],
        tip: "would like tüm öznelerde aynıdır ve -s almaz: She would like (She would likes değil).",
      },
      {
        heading: "Yapı: + isim veya + to + fiil",
        text: "would like'tan sonra ya bir isim ya da “to + fiil” gelir. Kısa hali: I'd, you'd, he'd, she'd, we'd, they'd. Olumsuzu “wouldn't like” olsa da kibarca reddetmek için genellikle “No, thank you.” denir.",
        table: {
          head: ["Özne", "would like", "İsim / to + fiil"],
          rows: [
            ["I", "'d like", "a glass of water."],
            ["She", "'d like", "to visit Paris."],
            ["We", "would like", "two tickets, please."],
          ],
        },
        examples: [
          { en: "I'd like the chicken, please.", tr: "Tavuk alayım, lütfen." },
          { en: "I'd like to book a room for three nights.", tr: "Üç gecelik bir oda ayırtmak istiyorum." },
          { en: "They'd like to buy a house by the sea.", tr: "Deniz kenarında bir ev almak istiyorlar." },
          { en: "I wouldn't like to live in a big city.", tr: "Büyük bir şehirde yaşamak istemezdim." },
        ],
      },
      {
        heading: "Teklif ve davet: Would you like...?",
        text: "Birine bir şey teklif ederken “Would you like + isim?”, bir yere davet ederken “Would you like to + fiil?” kullanırız. Cevap verirken: “Yes, please.” / “No, thank you.” veya davette “I'd love to!”",
        table: {
          head: ["Soru", "Olumlu cevap", "Olumsuz cevap"],
          rows: [
            ["Would you like some cake?", "Yes, please.", "No, thank you."],
            ["Would you like to come to dinner?", "Yes, I'd love to.", "I'd love to, but I'm busy."],
          ],
        },
        examples: [
          { en: "Would you like something to drink?", tr: "Bir şey içmek ister misiniz?" },
          { en: "Would you like to come to the cinema with us?", tr: "Bizimle sinemaya gelmek ister misin?" },
          { en: "Yes, I'd love to. What time?", tr: "Evet, çok isterim. Saat kaçta?" },
          { en: "What would you like to eat?", tr: "Ne yemek istersiniz?" },
        ],
        tip: "“Would you like...?” sorusuna “Yes, I would like.” diye cevap verilmez. Doğal cevap: “Yes, please.” veya “Yes, I'd love to.”",
      },
      {
        heading: "like mı, would like mı?",
        text: "Bu ikisi çok karıştırılır. like (sevmek) genel bir zevki anlatır. would like (istemek) ise şu anki veya belli bir isteği anlatır.",
        table: {
          head: ["like (genel olarak severim)", "would like (şimdi / belli bir istek)"],
          rows: [
            ["I like coffee. (Kahve severim.)", "I'd like a coffee. (Bir kahve istiyorum.)"],
            ["Do you like dancing? (Dans etmeyi sever misin?)", "Would you like to dance? (Dans etmek ister misin?)"],
          ],
        },
        examples: [
          { en: "Do you like Italian food?", tr: "İtalyan yemeklerini sever misin?" },
          { en: "Would you like to try this Italian restaurant?", tr: "Bu İtalyan restoranını denemek ister misin?" },
          { en: "I like travelling, and I'd like to visit Japan one day.", tr: "Seyahat etmeyi severim ve bir gün Japonya'yı ziyaret etmek isterim." },
        ],
      },
    ],
    mistakes: [
      { wrong: "I would like go home.", right: "I would like to go home.", note: "would like'tan sonra fiil gelirse “to” gerekir." },
      { wrong: "She would likes a tea.", right: "She would like a tea.", note: "would like hiçbir öznede -s almaz." },
      { wrong: "Do you like a drink?", right: "Would you like a drink?", note: "Teklif için Would you like kullanılır; Do you like “sever misin” demektir." },
      { wrong: "Would you like to come? — Yes, I would like.", right: "Would you like to come? — Yes, I'd love to.", note: "Kısa cevapta “I would like” denmez; “Yes, I'd love to.” veya “Yes, please.” denir." },
    ],
    questions: [
      { type: "choice", prompt: "Waiter: What would you like? — Customer: ___ the fish, please.", options: ["I like", "I'd like", "I liking"], answer: "I'd like", explanation: "Kibar sipariş: I'd like... (I like = severim)." },
      { type: "choice", prompt: "___ you like some more tea?", options: ["Do", "Would", "Are"], answer: "Would", explanation: "Teklif: Would you like...?" },
      { type: "choice", prompt: "I'd like ___ a room for tonight.", options: ["book", "to book", "booking"], answer: "to book", explanation: "would like + to + fiil." },
      { type: "choice", prompt: "“Would you like to come to my party?” — “___”", options: ["Yes, I'd love to.", "Yes, I would like.", "Yes, I like."], answer: "Yes, I'd love to.", explanation: "Davete olumlu doğal cevap: Yes, I'd love to." },
      { type: "choice", prompt: "“Do you like chocolate?” ne demek?", options: ["Çikolata ister misin?", "Çikolata sever misin?", "Çikolata aldın mı?"], answer: "Çikolata sever misin?", explanation: "like = sevmek (genel zevk)." },
      { type: "choice", prompt: "My mother ___ to visit Italy one day.", options: ["would like", "would likes", "like"], answer: "would like", explanation: "would like tüm öznelerde aynıdır." },
      { type: "fill", prompt: "I would like ___ speak to Mr Brown, please.", answers: ["to"], tr: "Bay Brown ile konuşmak istiyorum, lütfen.", explanation: "would like + to + fiil." },
      { type: "fill", prompt: "“Would you like some cake?” — “Yes, ___.”", answers: ["please"], tr: "“Biraz kek ister misin?” — “Evet, lütfen.”", explanation: "Teklife olumlu kısa cevap: Yes, please." },
      { type: "fill", prompt: "What ___ you like to drink?", answers: ["would"], tr: "Ne içmek istersiniz?", explanation: "Kibar soru: What would you like...?" },
      { type: "order", prompt: "Bir bardak su istiyorum, lütfen.", words: ["I'd", "like", "a", "glass", "of", "water", "please"], explanation: "I'd like + isim + please." },
      { type: "order", prompt: "Bizimle gelmek ister misin?", words: ["Would", "you", "like", "to", "come", "with", "us"], explanation: "Davet: Would you like to + fiil?" },
      { type: "order", prompt: "Bir gün Japonya'yı ziyaret etmek isterim.", words: ["I'd", "like", "to", "visit", "Japan", "one", "day"], explanation: "I'd like to + fiil." },
    ],
  },

  // ───────────── 19. Prepositions of Movement ─────────────
  {
    id: "prepositions-movement",
    level: "A2",
    title: "Hareket Edatları",
    titleEn: "Prepositions of Movement (into, across, through...)",
    summary: "Bir şeyin NEREYE ve NASIL hareket ettiğini to, into, out of, across, through, along, up, down gibi edatlarla anlatırız.",
    keyPoints: [
      "to = -e / -a (hedef), from = -den / -dan (başlangıç)",
      "into = içine, out of = içinden dışarı",
      "across = karşıdan karşıya, through = içinden geçerek",
      "along = boyunca, past = önünden geçip",
      "up / down = yukarı / aşağı, over / under = üstünden / altından",
    ],
    sections: [
      {
        heading: "to, from, into, out of",
        text: "Türkçede yön bildirmek için ek kullanırız (-e, -den, -in içine). İngilizcede bu işi fiilden sonra gelen edatlar yapar. to bir hedefe, from bir başlangıç noktasına işaret eder. into bir şeyin içine girmeyi, out of ise içinden çıkmayı anlatır.",
        table: {
          head: ["Edat", "Anlam", "Örnek"],
          rows: [
            ["to", "-e / -a", "I walked to the station."],
            ["from", "-den / -dan", "She came from the office."],
            ["into", "içine", "He jumped into the pool."],
            ["out of", "içinden dışarı", "She got out of the car."],
          ],
        },
        examples: [
          { en: "We drove from Ankara to Izmir.", tr: "Ankara'dan İzmir'e araba ile gittik." },
          { en: "The cat ran into the house.", tr: "Kedi eve (evin içine) koştu." },
          { en: "He took his phone out of his pocket.", tr: "Telefonunu cebinden çıkardı." },
          { en: "Get into the taxi, quickly!", tr: "Taksiye bin, çabuk!" },
        ],
        tip: "Ulaşım araçlarıyla: get into / get out of a car, taxi (küçük araçlar) ama get on / get off a bus, train, plane (büyük araçlar).",
      },
      {
        heading: "across, through, along, past",
        text: "Bu edatlar bir alanın veya bir şeyin nasıl geçildiğini anlatır. across bir yüzeyin bir tarafından öbür tarafına (köprü, yol, nehir), through içinden geçerek (tünel, orman, park), along bir çizgi boyunca (yol, sahil), past ise bir şeyin önünden geçip gitmeyi anlatır.",
        table: {
          head: ["Edat", "Anlam", "Örnek"],
          rows: [
            ["across", "karşıdan karşıya, üzerinden", "Walk across the road."],
            ["through", "içinden geçerek", "The train went through the tunnel."],
            ["along", "boyunca", "We walked along the beach."],
            ["past", "önünden geçip", "Go past the bank."],
          ],
        },
        examples: [
          { en: "They swam across the river.", tr: "Nehrin karşısına yüzdüler." },
          { en: "We drove through the forest.", tr: "Ormanın içinden geçerek araba sürdük." },
          { en: "She ran along the beach every morning.", tr: "Her sabah sahil boyunca koşardı." },
          { en: "Walk past the school and turn left.", tr: "Okulun önünden geçin ve sola dönün." },
        ],
      },
      {
        heading: "up, down, over, under, around",
        text: "up yukarı, down aşağı doğru hareketi anlatır. over bir şeyin üstünden aşmayı, under altından geçmeyi, around ise etrafında dönmeyi veya etrafı dolaşmayı anlatır.",
        table: {
          head: ["Edat", "Anlam", "Örnek"],
          rows: [
            ["up", "yukarı", "climb up the hill"],
            ["down", "aşağı", "walk down the stairs"],
            ["over", "üstünden (aşarak)", "jump over the wall"],
            ["under", "altından", "go under the bridge"],
            ["around", "etrafında / etrafını", "walk around the lake"],
          ],
        },
        examples: [
          { en: "We climbed up the mountain.", tr: "Dağa tırmandık." },
          { en: "Be careful when you go down the stairs.", tr: "Merdivenlerden inerken dikkatli ol." },
          { en: "The dog jumped over the fence.", tr: "Köpek çitin üstünden atladı." },
          { en: "The boat went under the bridge.", tr: "Tekne köprünün altından geçti." },
          { en: "We walked around the old town.", tr: "Eski şehri dolaştık." },
        ],
      },
      {
        heading: "Yol tarifinde hareket edatları",
        text: "Hareket edatları özellikle yol tarif ederken çok kullanılır. Fiil + edat kalıplarını birlikte öğrenmek en kolay yoldur: go along, go past, go across, turn left / right, go up / down.",
        examples: [
          { en: "Go along this street and turn right.", tr: "Bu sokak boyunca gidin ve sağa dönün." },
          { en: "Go across the bridge and walk past the museum.", tr: "Köprüden karşıya geçin ve müzenin önünden geçin." },
          { en: "Go through the park. The hotel is on the left.", tr: "Parkın içinden geçin. Otel solda." },
          { en: "Go down this road until you get to the station.", tr: "İstasyona varana kadar bu yoldan devam edin." },
        ],
        tip: "home kelimesiyle “to” kullanılmaz: go home, come home, get home (go to home yanlıştır).",
      },
    ],
    mistakes: [
      { wrong: "I went to home early.", right: "I went home early.", note: "home ile “to” kullanılmaz." },
      { wrong: "She went in the room and closed the door.", right: "She went into the room and closed the door.", note: "İçine girme hareketi için “into” daha doğrudur; “in” konum bildirir." },
      { wrong: "We walked across the forest.", right: "We walked through the forest.", note: "Ormanın İÇİNDEN geçiliyor; through kullanılır. across daha çok düz bir yüzey için." },
      { wrong: "Get off from the bus.", right: "Get off the bus.", note: "get off'tan sonra from kullanılmaz." },
      { wrong: "He got out the car.", right: "He got out of the car.", note: "“İçinden çıkmak” anlamında out of iki kelimedir; “of” unutulmamalı." },
    ],
    questions: [
      { type: "choice", prompt: "The children jumped ___ the swimming pool.", options: ["into", "out of", "along"], answer: "into", explanation: "Havuzun içine: into." },
      { type: "choice", prompt: "Look both ways before you walk ___ the road.", options: ["through", "across", "under"], answer: "across", explanation: "Yolun karşısına geçmek: across." },
      { type: "choice", prompt: "The train went ___ a long tunnel.", options: ["through", "across", "over"], answer: "through", explanation: "Tünelin içinden geçmek: through." },
      { type: "choice", prompt: "We had a nice walk ___ the river.", options: ["along", "into", "out of"], answer: "along", explanation: "Nehir boyunca: along." },
      { type: "choice", prompt: "She took the keys ___ her bag.", options: ["out of", "into", "past"], answer: "out of", explanation: "Çantanın içinden çıkarmak: out of." },
      { type: "choice", prompt: "Doğru cümle hangisi?", options: ["I went home after work.", "I went to home after work.", "I went at home after work."], answer: "I went home after work.", explanation: "home ile to kullanılmaz." },
      { type: "fill", prompt: "The horse jumped ___ the fence. (üstünden)", answers: ["over"], tr: "At çitin üstünden atladı.", explanation: "Bir şeyin üstünden aşmak: over." },
      { type: "fill", prompt: "Go ___ the bank and turn left. (önünden geçip)", answers: ["past"], tr: "Bankanın önünden geç ve sola dön.", explanation: "Bir yerin önünden geçip gitmek: past." },
      { type: "fill", prompt: "We climbed ___ the hill to see the view. (yukarı)", answers: ["up"], tr: "Manzarayı görmek için tepeye çıktık.", explanation: "Yukarı doğru hareket: up." },
      { type: "order", prompt: "Kedi masanın altından koştu.", words: ["The", "cat", "ran", "under", "the", "table"], explanation: "Altından geçmek: under." },
      { type: "order", prompt: "Arabadan indi.", words: ["She", "got", "out", "of", "the", "car"], explanation: "Arabadan inmek: get out of." },
      { type: "order", prompt: "Köprüden karşıya yürüdük.", words: ["We", "walked", "across", "the", "bridge"], explanation: "Karşıdan karşıya geçmek: across." },
    ],
  },

  // ───────────── 20. Subject & Object Questions ─────────────
  {
    id: "object-questions",
    level: "A2",
    title: "Özne ve Nesne Soruları",
    titleEn: "Subject & Object Questions (Who called you? / Who did you call?)",
    summary: "Who / What özneyi soruyorsa yardımcı fiil (do / does / did) kullanılmaz; nesneyi soruyorsa kullanılır.",
    keyPoints: [
      "Nesne sorusu: soru kelimesi + do / does / did + özne + fiil (Who did you call?)",
      "Özne sorusu: soru kelimesi + fiil, yardımcı fiil YOK (Who called you?)",
      "Özne sorularında fiil normal haldedir: Who lives here? / What happened?",
      "Who called you? = Seni kim aradı? / Who did you call? = Kimi aradın?",
    ],
    sections: [
      {
        heading: "İki farklı soru tipi",
        text: "Türkçede “Seni kim aradı?” ile “Sen kimi aradın?” sorularını ekler sayesinde kolayca ayırırız (kim / kimi). İngilizcede ikisi de “who” ile başlar. Farkı yardımcı fiil gösterir: özneyi soruyorsak “did” kullanmayız, nesneyi soruyorsak kullanırız.",
        table: {
          head: ["Cümle", "Soru", "Ne soruluyor?"],
          rows: [
            ["Ali called Ayşe.", "Who called Ayşe? — Ali.", "Özne (kim aradı?)"],
            ["Ali called Ayşe.", "Who did Ali call? — Ayşe.", "Nesne (kimi aradı?)"],
          ],
        },
        examples: [
          { en: "Who called you? — My mother called me.", tr: "Seni kim aradı? — Annem aradı." },
          { en: "Who did you call? — I called my mother.", tr: "Kimi aradın? — Annemi aradım." },
          { en: "Who saw the accident?", tr: "Kazayı kim gördü?" },
          { en: "Who did you see at the party?", tr: "Partide kimi gördün?" },
        ],
      },
      {
        heading: "Nesne soruları: yardımcı fiil var",
        text: "Cevap cümlenin NESNESİ ise (kimi, neyi, kime...), bildiğin normal soru yapısını kullanırız: soru kelimesi + do / does / did + özne + yalın fiil.",
        table: {
          head: ["Soru kelimesi", "Yardımcı fiil", "Özne", "Fiil"],
          rows: [
            ["Who", "did", "you", "meet?"],
            ["What", "do", "you", "want?"],
            ["What", "does", "she", "study?"],
          ],
        },
        examples: [
          { en: "What did you buy?", tr: "Ne aldın?" },
          { en: "Who do you live with?", tr: "Kiminle yaşıyorsun?" },
          { en: "What does your brother do?", tr: "Kardeşin ne iş yapıyor?" },
          { en: "Who did she invite to the wedding?", tr: "Düğüne kimi davet etti?" },
        ],
      },
      {
        heading: "Özne soruları: yardımcı fiil yok",
        text: "Cevap cümlenin ÖZNESİ ise (kim, ne), who / what doğrudan öznenin yerine geçer ve cümle sırası değişmez. do / does / did KULLANILMAZ. Fiil, olumlu cümledeki gibi çekimlenir: geçmişte V2, geniş zamanda he / she gibi -s alır.",
        table: {
          head: ["Soru kelimesi (özne)", "Fiil", "Devamı"],
          rows: [
            ["Who", "lives", "in that house?"],
            ["What", "happened", "?"],
            ["Who", "broke", "the window?"],
            ["Which team", "won", "the match?"],
          ],
        },
        examples: [
          { en: "What happened?", tr: "Ne oldu?" },
          { en: "Who wants a coffee?", tr: "Kim kahve ister?" },
          { en: "Who wrote this book?", tr: "Bu kitabı kim yazdı?" },
          { en: "What makes you happy?", tr: "Seni ne mutlu eder?" },
          { en: "How many people came to the meeting?", tr: "Toplantıya kaç kişi geldi?" },
        ],
        tip: "Özne sorularında who ve what tekil kabul edilir: Who lives here? (Who live here değil). Cevap çoğul olsa bile soru tekildir.",
      },
      {
        heading: "Nasıl ayırt ederim?",
        text: "Kendine şunu sor: Cevap, fiili YAPAN kişi/şey mi, yoksa fiilden ETKİLENEN kişi/şey mi? Yapan ise özne sorusu (did yok), etkilenen ise nesne sorusu (did var). Türkçede “kim” → özne, “kimi / neyi / kime” → nesne diye düşünebilirsin.",
        table: {
          head: ["Türkçe", "İngilizce", "Tip"],
          rows: [
            ["Kim kazandı?", "Who won?", "Özne"],
            ["Kimi gördün?", "Who did you see?", "Nesne"],
            ["Ne düştü?", "What fell?", "Özne"],
            ["Ne yedin?", "What did you eat?", "Nesne"],
          ],
        },
        examples: [
          { en: "Who told you that?", tr: "Bunu sana kim söyledi?" },
          { en: "What did he tell you?", tr: "Sana ne söyledi?" },
          { en: "Who loves you?", tr: "Seni kim seviyor?" },
          { en: "Who do you love?", tr: "Sen kimi seviyorsun?" },
        ],
        tip: "Who loves you? ile Who do you love? tamamen farklı sorulardır. Tek fark “do” kelimesi!",
      },
    ],
    mistakes: [
      { wrong: "Who did call you?", right: "Who called you?", note: "Özneyi (kim aradı) soruyorsak did kullanılmaz." },
      { wrong: "What did happen?", right: "What happened?", note: "What burada özne olduğu için did kullanılmaz." },
      { wrong: "Who you saw yesterday?", right: "Who did you see yesterday?", note: "Nesneyi (kimi) soruyorsak did + yalın fiil gerekir." },
      { wrong: "Who live in this flat?", right: "Who lives in this flat?", note: "Özne sorularında who tekil kabul edilir; fiil -s alır." },
      { wrong: "Who did break the vase?", right: "Who broke the vase?", note: "Vazoyu kıran kişiyi (özne) soruyoruz; did yok, fiil geçmiş halde." },
    ],
    questions: [
      { type: "choice", prompt: "“Kim aradı?” sorusunun doğru İngilizcesi hangisi?", options: ["Who called?", "Who did call?", "Who did you call?"], answer: "Who called?", explanation: "Özne sorusu: did kullanılmaz." },
      { type: "choice", prompt: "___ you meet at the conference?", options: ["Who met", "Who did", "Who"], answer: "Who did", explanation: "you özne, soru nesneyi soruyor: Who did you meet?" },
      { type: "choice", prompt: "What ___ at the end of the film?", options: ["happened", "did happen", "did it happen"], answer: "happened", explanation: "What özne; did kullanılmaz: What happened?" },
      { type: "choice", prompt: "Who ___ in that big house?", options: ["live", "lives", "does live"], answer: "lives", explanation: "Özne sorusu; who tekil kabul edilir: lives." },
      { type: "choice", prompt: "“Ali broke the window.” Kırılan şeyi sormak için hangisi doğru?", options: ["What did Ali break?", "What broke Ali?", "What Ali broke?"], answer: "What did Ali break?", explanation: "Nesneyi (pencere) soruyoruz: What did Ali break?" },
      { type: "choice", prompt: "“Ali broke the window.” Pencereyi kıran kişiyi sormak için hangisi doğru?", options: ["Who did break the window?", "Who broke the window?", "Who did Ali break?"], answer: "Who broke the window?", explanation: "Özneyi (Ali) soruyoruz: did kullanılmaz." },
      { type: "fill", prompt: "Who ___ (write) “Romeo and Juliet”?", answers: ["wrote"], tr: "“Romeo ve Juliet”i kim yazdı?", form: true, hint: "write", explanation: "Özne sorusu; geçmiş hali doğrudan kullanılır: wrote." },
      { type: "fill", prompt: "What ___ you have for breakfast this morning?", answers: ["did"], tr: "Bu sabah kahvaltıda ne yedin?", explanation: "Nesne sorusu: What did you have...?" },
      { type: "fill", prompt: "Which team ___ (win) the match last night?", answers: ["won"], tr: "Dün geceki maçı hangi takım kazandı?", form: true, hint: "win", explanation: "Özne sorusu; did yok, fiil geçmiş halde: won." },
      { type: "order", prompt: "Bunu sana kim söyledi?", words: ["Who", "told", "you", "that"], explanation: "Özne sorusu: Who + V2." },
      { type: "order", prompt: "Partide kimi gördün?", words: ["Who", "did", "you", "see", "at", "the", "party"], explanation: "Nesne sorusu: Who + did + özne + yalın fiil." },
      { type: "order", prompt: "Ne oldu?", words: ["What", "happened"], explanation: "Özne sorusu: What + happened." },
    ],
  },
]

export default A2_4
