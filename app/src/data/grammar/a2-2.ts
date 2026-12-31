import type { GrammarTopic } from '../../types'

const A2_2: GrammarTopic[] = [
  // ───────────── 6. Superlatives ─────────────
  {
    id: "superlatives",
    level: "A2",
    title: "En Üstünlük Sıfatları",
    titleEn: "Superlative Adjectives",
    summary: "Bir grubun içinde “en” olanı anlatmak için the + sıfat-est veya the most + sıfat kullanırız.",
    keyPoints: [
      "Kısa sıfatlar: the + sıfat + est (the tallest)",
      "Uzun sıfatlar: the most + sıfat (the most beautiful)",
      "Düzensizler: good → the best, bad → the worst, far → the furthest",
      "Yer için “in”, grup için “of”: the best in the class, the best of all",
      "Önünde neredeyse her zaman “the” vardır",
    ],
    sections: [
      {
        heading: "Temel yapı: the + sıfat + est",
        text: "Türkçede sıfatın önüne “en” getiririz: en uzun, en ucuz. İngilizcede kısa sıfatlara -est eklenir ve önüne “the” gelir. Yazım kuralları karşılaştırma sıfatlarındakiyle aynıdır.",
        table: {
          head: ["Sıfat", "Karşılaştırma", "En üstünlük"],
          rows: [
            ["tall", "taller", "the tallest"],
            ["nice", "nicer", "the nicest"],
            ["happy", "happier", "the happiest"],
            ["big", "bigger", "the biggest"],
          ],
        },
        examples: [
          { en: "Ali is the tallest student in the class.", tr: "Ali sınıftaki en uzun öğrenci." },
          { en: "This is the cheapest restaurant in town.", tr: "Burası şehirdeki en ucuz restoran." },
          { en: "It was the happiest day of my life.", tr: "Hayatımın en mutlu günüydü." },
          { en: "Russia is the biggest country in the world.", tr: "Rusya dünyanın en büyük ülkesi." },
        ],
      },
      {
        heading: "Uzun sıfatlar: the most + sıfat",
        text: "İki veya daha fazla heceli sıfatların çoğunda -est yerine “the most” kullanırız. “En az” demek için “the least” kullanılır.",
        table: {
          head: ["Sıfat", "En üstünlük"],
          rows: [
            ["expensive", "the most expensive"],
            ["beautiful", "the most beautiful"],
            ["important", "the most important"],
            ["interesting", "the least interesting (en az ilginç)"],
          ],
        },
        examples: [
          { en: "This is the most expensive car in the shop.", tr: "Bu, dükkândaki en pahalı araba." },
          { en: "Cappadocia is one of the most beautiful places in Turkey.", tr: "Kapadokya Türkiye'nin en güzel yerlerinden biri." },
          { en: "Health is the most important thing.", tr: "Sağlık en önemli şeydir." },
          { en: "That was the least interesting lesson of the week.", tr: "Bu, haftanın en az ilginç dersiydi." },
        ],
        tip: "“...-in en ... birlerinden biri” kalıbı: one of the + en üstünlük + ÇOĞUL isim. One of the best restaurants (restaurant değil).",
      },
      {
        heading: "Düzensiz sıfatlar",
        text: "Karşılaştırmada düzensiz olan sıfatlar en üstünlükte de düzensizdir.",
        table: {
          head: ["Sıfat", "Karşılaştırma", "En üstünlük", "Türkçe"],
          rows: [
            ["good", "better", "the best", "en iyi"],
            ["bad", "worse", "the worst", "en kötü"],
            ["far", "further", "the furthest", "en uzak"],
          ],
        },
        examples: [
          { en: "She is my best friend.", tr: "O benim en iyi arkadaşım." },
          { en: "That was the worst film I have ever seen.", tr: "Gördüğüm en kötü filmdi." },
          { en: "Which planet is the furthest from the sun?", tr: "Hangi gezegen güneşe en uzak?" },
        ],
        tip: "İyelik sıfatı (my, your, his...) varsa “the” kullanılmaz: my best friend (my the best friend değil).",
      },
      {
        heading: "in mi, of mu?",
        text: "En üstünlükten sonra bir yer veya topluluk (sınıf, şehir, dünya, aile, takım) geliyorsa “in”, bir zaman dilimi veya bir grup kişi/şey geliyorsa genellikle “of” kullanılır.",
        table: {
          head: ["in + yer / topluluk", "of + zaman / grup"],
          rows: [
            ["the best player in the team", "the best day of my life"],
            ["the highest mountain in the world", "the youngest of the three brothers"],
            ["the oldest person in my family", "the coldest month of the year"],
          ],
        },
        examples: [
          { en: "Everest is the highest mountain in the world.", tr: "Everest dünyanın en yüksek dağı." },
          { en: "January is the coldest month of the year.", tr: "Ocak yılın en soğuk ayı." },
          { en: "He is the youngest of the three brothers.", tr: "Üç kardeşin en küçüğü o." },
          { en: "My grandmother is the oldest person in my family.", tr: "Babaannem ailemdeki en yaşlı kişi." },
        ],
      },
    ],
    mistakes: [
      { wrong: "He is the most tall boy in the class.", right: "He is the tallest boy in the class.", note: "Kısa sıfatlar -est alır; most kullanılmaz." },
      { wrong: "She is the best student of the school.", right: "She is the best student in the school.", note: "Yer veya topluluk için “in” kullanılır." },
      { wrong: "It's one of the best restaurant in Izmir.", right: "It's one of the best restaurants in Izmir.", note: "one of the + en üstünlük + çoğul isim." },
      { wrong: "This is most expensive hotel.", right: "This is the most expensive hotel.", note: "En üstünlük sıfatından önce “the” gerekir." },
      { wrong: "It was the baddest day.", right: "It was the worst day.", note: "bad düzensizdir: the worst." },
    ],
    questions: [
      { type: "choice", prompt: "The Nile is ___ river in the world.", options: ["the longest", "the longer", "the most long"], answer: "the longest", explanation: "long kısa sıfat: the longest." },
      { type: "choice", prompt: "This is ___ book I have ever read.", options: ["the most interesting", "the interestingest", "more interesting"], answer: "the most interesting", explanation: "Uzun sıfat: the most interesting." },
      { type: "choice", prompt: "She is ___ singer in the country.", options: ["the goodest", "the best", "the better"], answer: "the best", explanation: "good → better → the best." },
      { type: "choice", prompt: "He is the oldest ___ the four children.", options: ["in", "of", "than"], answer: "of", explanation: "Bir grup kişiyle “of” kullanılır." },
      { type: "choice", prompt: "Istanbul is one of the biggest ___ in Europe.", options: ["city", "cities", "citys"], answer: "cities", explanation: "one of the + en üstünlük + çoğul isim: cities." },
      { type: "choice", prompt: "Hangisinin yazımı doğru?", options: ["the hotest", "the hottest", "the most hot"], answer: "the hottest", explanation: "Ünsüz-ünlü-ünsüz: son harf ikilenir → the hottest." },
      { type: "fill", prompt: "It was ___ (bad) day of my holiday.", answers: ["the worst"], tr: "Tatilimin en kötü günüydü.", form: true, hint: "bad", explanation: "bad → the worst." },
      { type: "fill", prompt: "Who is the ___ (funny) person in your family?", answers: ["funniest"], tr: "Ailenizdeki en komik kişi kim?", form: true, hint: "funny", explanation: "Ünsüz + y: y düşer, -iest eklenir. “the” zaten cümlede var." },
      { type: "fill", prompt: "This is the most expensive shop ___ the city.", answers: ["in"], tr: "Burası şehirdeki en pahalı dükkân.", explanation: "Yer için “in” kullanılır." },
      { type: "order", prompt: "O benim en iyi arkadaşım.", words: ["She", "is", "my", "best", "friend"], explanation: "İyelik sıfatıyla “the” kullanılmaz: my best friend." },
      { type: "order", prompt: "Ağustos yılın en sıcak ayıdır.", words: ["August", "is", "the", "hottest", "month", "of", "the", "year"], explanation: "Zaman dilimi için “of”: of the year." },
      { type: "order", prompt: "Bu, şehirdeki en pahalı otel.", words: ["This", "is", "the", "most", "expensive", "hotel", "in", "the", "city"], explanation: "the most + uzun sıfat + isim + in + yer." },
    ],
  },

  // ───────────── 7. as ... as ─────────────
  {
    id: "as-as",
    level: "A2",
    title: "Eşitlik Karşılaştırması",
    titleEn: "(not) as ... as",
    summary: "İki şeyin eşit olduğunu “as + sıfat + as”, eşit olmadığını “not as + sıfat + as” ile söyleriz.",
    keyPoints: [
      "as + sıfat + as = ... kadar (as tall as = kadar uzun)",
      "not as + sıfat + as = ... kadar değil",
      "Sıfat yalın haldedir: as big as (as bigger as değil)",
      "the same as = ile aynı",
    ],
    sections: [
      {
        heading: "as ... as: “... kadar”",
        text: "İki şeyin bir özellik bakımından eşit olduğunu söylemek için sıfatı iki “as” arasına koyarız. Türkçedeki “... kadar” kalıbının karşılığıdır: Ali, Can kadar uzun. → Ali is as tall as Can.",
        table: {
          head: ["Özne", "Fiil", "as + sıfat + as", "Karşılaştırılan"],
          rows: [
            ["Ali", "is", "as tall as", "Can."],
            ["My room", "is", "as big as", "yours."],
            ["This phone", "is", "as expensive as", "a laptop."],
          ],
        },
        examples: [
          { en: "My sister is as tall as my father.", tr: "Kız kardeşim babam kadar uzun." },
          { en: "This test was as easy as the last one.", tr: "Bu sınav bir önceki kadar kolaydı." },
          { en: "Is Izmir as hot as Antalya in summer?", tr: "Yazın İzmir, Antalya kadar sıcak mı?" },
          { en: "The new hotel is as comfortable as the old one.", tr: "Yeni otel eskisi kadar rahat." },
        ],
        tip: "as ... as arasında sıfatın yalın hali kullanılır. Uzun sıfat da olsa “more” eklenmez: as beautiful as.",
      },
      {
        heading: "not as ... as: “... kadar değil”",
        text: "Olumsuz yaptığımızda iki şeyin eşit olmadığını, birinin “daha az” olduğunu söyleriz. Bu yapı, karşılaştırma sıfatını tersten söylemenin kibar ve doğal bir yoludur.",
        table: {
          head: ["not as ... as", "Aynı anlam (comparative)"],
          rows: [
            ["The bus isn't as fast as the train.", "The train is faster than the bus."],
            ["I'm not as old as you.", "You are older than me."],
            ["This film isn't as good as the book.", "The book is better than this film."],
          ],
        },
        examples: [
          { en: "The bus isn't as fast as the train.", tr: "Otobüs tren kadar hızlı değil." },
          { en: "I'm not as old as you think.", tr: "Düşündüğün kadar yaşlı değilim." },
          { en: "Today isn't as cold as yesterday.", tr: "Bugün dün kadar soğuk değil." },
          { en: "His new song isn't as popular as his old songs.", tr: "Yeni şarkısı eski şarkıları kadar popüler değil." },
        ],
      },
      {
        heading: "Zarflarla ve kalıp ifadelerle",
        text: "as ... as yapısı zarflarla da kullanılır (as fast as, as well as). Ayrıca çok sık kullanılan bazı kalıplar vardır: as soon as possible (mümkün olan en kısa sürede), as much as (… kadar çok).",
        examples: [
          { en: "I can't run as fast as you.", tr: "Senin kadar hızlı koşamam." },
          { en: "She speaks English as well as her teacher.", tr: "İngilizceyi öğretmeni kadar iyi konuşuyor." },
          { en: "Please call me as soon as possible.", tr: "Lütfen beni mümkün olan en kısa sürede ara." },
          { en: "Eat as much as you want.", tr: "İstediğin kadar ye." },
        ],
      },
      {
        heading: "the same as ve similar to",
        text: "İki şey tamamen aynıysa “the same as” (... ile aynı), birbirine benziyorsa “similar to” (... ile benzer), farklıysa “different from” (... -den farklı) kullanırız.",
        examples: [
          { en: "My phone is the same as yours.", tr: "Benim telefonum seninkiyle aynı." },
          { en: "Her dress is similar to mine.", tr: "Onun elbisesi benimkine benziyor." },
          { en: "British English is a bit different from American English.", tr: "İngiliz İngilizcesi Amerikan İngilizcesinden biraz farklı." },
        ],
        tip: "“the same with” değil, “the same as” denir. Türkçedeki “ile aynı” ifadesi bu hatayı sık yaptırır.",
      },
    ],
    mistakes: [
      { wrong: "He is as taller as his brother.", right: "He is as tall as his brother.", note: "as ... as arasında sıfat yalın kalır." },
      { wrong: "She is as beautiful than her mother.", right: "She is as beautiful as her mother.", note: "İkinci kelime de “as” olmalı; than sadece -er / more ile kullanılır." },
      { wrong: "My bag is the same with yours.", right: "My bag is the same as yours.", note: "“the same as” kalıbı kullanılır." },
      { wrong: "This film isn't so good like the first one.", right: "This film isn't as good as the first one.", note: "Yapı “not as ... as” şeklindedir; “like” kullanılmaz." },
    ],
    questions: [
      { type: "choice", prompt: "My brother is as ___ as me.", options: ["tall", "taller", "tallest"], answer: "tall", explanation: "as ... as arasında sıfat yalın haldedir." },
      { type: "choice", prompt: "The train isn't as cheap ___ the bus.", options: ["than", "as", "like"], answer: "as", explanation: "Yapı “not as ... as” şeklindedir." },
      { type: "choice", prompt: "“The film is better than the book.” Aynı anlamdaki cümle hangisi?", options: ["The book isn't as good as the film.", "The book is as good as the film.", "The film isn't as good as the book."], answer: "The book isn't as good as the film.", explanation: "Film daha iyiyse, kitap film kadar iyi değildir." },
      { type: "choice", prompt: "Your shoes are the same ___ mine.", options: ["with", "as", "like"], answer: "as", explanation: "“... ile aynı” = the same as." },
      { type: "choice", prompt: "I can't swim as ___ as my sister.", options: ["good", "well", "better"], answer: "well", explanation: "swim fiilini nitelediği için zarf kullanılır: as well as." },
      { type: "choice", prompt: "Doğru cümle hangisi?", options: ["Ankara is not as big as Istanbul.", "Ankara is not as bigger as Istanbul.", "Ankara is not big as than Istanbul."], answer: "Ankara is not as big as Istanbul.", explanation: "not as + yalın sıfat + as." },
      { type: "fill", prompt: "This exercise is ___ easy as the last one.", answers: ["as"], tr: "Bu alıştırma bir önceki kadar kolay.", explanation: "as + sıfat + as." },
      { type: "fill", prompt: "Please reply as ___ as possible.", answers: ["soon"], tr: "Lütfen mümkün olduğunca çabuk cevap verin.", explanation: "Kalıp: as soon as possible (mümkün olan en kısa sürede)." },
      { type: "fill", prompt: "Her car is similar ___ mine.", answers: ["to"], tr: "Onun arabası benimkine benziyor.", explanation: "“... ile benzer” = similar to." },
      { type: "order", prompt: "Bugün dün kadar sıcak değil.", words: ["Today", "isn't", "as", "hot", "as", "yesterday"], explanation: "not as + sıfat + as." },
      { type: "order", prompt: "Kız kardeşim annem kadar uzun.", words: ["My", "sister", "is", "as", "tall", "as", "my", "mother"], explanation: "as + sıfat + as = ... kadar." },
      { type: "order", prompt: "Senin kadar hızlı koşamam.", words: ["I", "can't", "run", "as", "fast", "as", "you"], explanation: "Zarfla: as fast as." },
    ],
  },

  // ───────────── 8. Be going to ─────────────
  {
    id: "going-to",
    level: "A2",
    title: "Gelecek Planları: Be Going To",
    titleEn: "Be going to (plans & predictions)",
    summary: "Önceden verilmiş kararları, planları ve şu anki kanıta dayanan tahminleri be going to + fiil ile anlatırız.",
    keyPoints: [
      "Yapı: am / is / are + going to + fiilin yalın hali",
      "Önceden kararlaştırılmış planlar: I'm going to buy a car.",
      "Gördüğümüz bir kanıta dayanan tahmin: Look! It's going to rain.",
      "Olumsuz: I'm not going to... / Soru: Are you going to...?",
    ],
    sections: [
      {
        heading: "Yapı",
        text: "be going to, “to be” fiili (am / is / are) + going to + fiilin yalın halinden oluşur. Türkçede “-ecek / -acak” veya “-meyi düşünüyorum / planlıyorum” anlamı verir.",
        table: {
          head: ["", "Örnek"],
          rows: [
            ["Olumlu", "I'm / You're / She's going to travel."],
            ["Olumsuz", "I'm not / You aren't / She isn't going to travel."],
            ["Soru", "Am I / Are you / Is she going to travel?"],
            ["Kısa cevap", "Yes, I am. / No, she isn't."],
          ],
        },
        examples: [
          { en: "I'm going to visit my grandparents this weekend.", tr: "Bu hafta sonu dedemleri ziyaret edeceğim." },
          { en: "She isn't going to come to the party.", tr: "Partiye gelmeyecek." },
          { en: "Are you going to watch the match?", tr: "Maçı izleyecek misin?" },
          { en: "What are you going to do after work?", tr: "İşten sonra ne yapacaksın?" },
        ],
      },
      {
        heading: "Planlar ve niyetler",
        text: "Konuşmadan ÖNCE verdiğimiz kararlardan, niyetlerimizden ve planlarımızdan bahsederken be going to kullanırız. Yani karar şu an verilmiyor, zaten kafamızda var.",
        examples: [
          { en: "I'm going to learn Spanish next year.", tr: "Seneye İspanyolca öğreneceğim." },
          { en: "We're going to move to a bigger flat.", tr: "Daha büyük bir daireye taşınacağız." },
          { en: "He's going to start a new job in May.", tr: "Mayısta yeni bir işe başlayacak." },
          { en: "I'm not going to eat sugar this month.", tr: "Bu ay şeker yemeyeceğim." },
        ],
        tip: "“I'm going to go...” doğru ve yaygındır, ama konuşmada çoğu zaman sadece “I'm going to the cinema tonight.” (present continuous) denir.",
      },
      {
        heading: "Kanıta dayalı tahminler",
        text: "Şu anda gördüğümüz ya da bildiğimiz bir şeye dayanarak yakın gelecek hakkında tahmin yaparken de be going to kullanırız: Kara bulutlar var → yağmur yağacak.",
        examples: [
          { en: "Look at those clouds! It's going to rain.", tr: "Şu bulutlara bak! Yağmur yağacak." },
          { en: "Be careful! You're going to fall.", tr: "Dikkat et! Düşeceksin." },
          { en: "She's pregnant. She's going to have a baby in June.", tr: "Hamile. Haziranda bebeği olacak." },
          { en: "We're late. We're going to miss the train.", tr: "Geç kaldık. Treni kaçıracağız." },
        ],
      },
      {
        heading: "Zaman ifadeleri",
        text: "Gelecek zaman cümlelerinde sık kullanılan ifadeler şunlardır. “next” ile “the” kullanılmaz: next week (the next week değil).",
        table: {
          head: ["İfade", "Türkçe"],
          rows: [
            ["tonight / tomorrow", "bu gece / yarın"],
            ["this weekend / this summer", "bu hafta sonu / bu yaz"],
            ["next week / next month / next year", "haftaya / gelecek ay / seneye"],
            ["in two days / in a month", "iki gün sonra / bir ay sonra"],
          ],
        },
        examples: [
          { en: "I'm going to call him tomorrow.", tr: "Yarın onu arayacağım." },
          { en: "They're going to get married next summer.", tr: "Gelecek yaz evlenecekler." },
          { en: "We're going to finish the project in two weeks.", tr: "Projeyi iki hafta sonra bitireceğiz." },
        ],
        tip: "Gelecekte “... sonra” için “in” kullanılır: in two days (iki gün sonra). “after two days” bu anlamda doğal değildir.",
      },
    ],
    mistakes: [
      { wrong: "I going to buy a new phone.", right: "I'm going to buy a new phone.", note: "am / is / are unutulmamalı: I'm going to." },
      { wrong: "She is going to visits her aunt.", right: "She is going to visit her aunt.", note: "going to'dan sonra fiil yalın haldedir." },
      { wrong: "Do you going to come?", right: "Are you going to come?", note: "Soru yaparken am / is / are başa gelir, do kullanılmaz." },
      { wrong: "We're going to travel the next month.", right: "We're going to travel next month.", note: "“next” ile “the” kullanılmaz." },
    ],
    questions: [
      { type: "choice", prompt: "I ___ going to study tonight.", options: ["am", "is", "do"], answer: "am", explanation: "I ile “am”: I'm going to." },
      { type: "choice", prompt: "Look at the sky! It ___ rain.", options: ["is going to", "going to", "goes to"], answer: "is going to", explanation: "Kanıta dayalı tahmin: It is going to rain." },
      { type: "choice", prompt: "They're going to ___ a new house.", options: ["buy", "buying", "bought"], answer: "buy", explanation: "going to'dan sonra fiil yalın haldedir." },
      { type: "choice", prompt: "___ she going to apply for the job?", options: ["Does", "Is", "Are"], answer: "Is", explanation: "She ile soru: Is she going to...?" },
      { type: "choice", prompt: "“Are you going to come?” — “No, I ___.”", options: ["don't", "am not", "won't"], answer: "am not", explanation: "Soru “Are you” ile başladığı için kısa cevap “No, I'm not / I am not.”" },
      { type: "choice", prompt: "We're going to visit Rome ___.", options: ["the next month", "next month", "last month"], answer: "next month", explanation: "next ile the kullanılmaz; gelecek zaman için last olmaz." },
      { type: "fill", prompt: "He ___ going to sell his car.", answers: ["is"], tr: "Arabasını satacak (satmayı planlıyor).", explanation: "He ile “is”." },
      { type: "fill", prompt: "We ___ (not) going to stay at a hotel.", answers: ["aren't", "are not"], tr: "Otelde kalmayacağız (öyle bir planımız yok).", form: true, hint: "olumsuz", explanation: "We ile olumsuz: aren't / are not." },
      { type: "fill", prompt: "What are you going ___ do this weekend?", answers: ["to"], tr: "Bu hafta sonu ne yapacaksın?", explanation: "Kalıp: going to + fiil." },
      { type: "order", prompt: "Seneye İngilizce öğreneceğim.", words: ["I'm", "going", "to", "learn", "English", "next", "year"], explanation: "I'm going to + yalın fiil + zaman." },
      { type: "order", prompt: "Bu akşam ne yapacaksın?", words: ["What", "are", "you", "going", "to", "do", "tonight"], explanation: "Soru kelimesi + are + özne + going to + fiil." },
      { type: "order", prompt: "Dikkat et! Düşeceksin.", words: ["Be", "careful", "You're", "going", "to", "fall"], explanation: "Görülen kanıta dayalı tahmin: You're going to fall." },
    ],
  },

  // ───────────── 9. Will ─────────────
  {
    id: "will",
    level: "A2",
    title: "Gelecek Zaman: Will",
    titleEn: "Will (decisions, promises, predictions)",
    summary: "Anlık kararlar, sözler, teklifler ve düşünceye dayalı tahminler için will + fiil kullanırız.",
    keyPoints: [
      "Yapı: will ('ll) + fiilin yalın hali, tüm öznelerde aynı",
      "Olumsuz: won't (will not)",
      "Konuşma anında verilen karar: I'll have the soup.",
      "Söz ve teklif: I'll help you. / I won't tell anyone.",
      "Fikre dayalı tahmin: I think it will be sunny tomorrow.",
    ],
    sections: [
      {
        heading: "Yapı",
        text: "will, tüm öznelerle aynı kalır ve arkasından fiilin yalın hali gelir. Konuşmada genellikle kısaltılır: I'll, you'll, she'll, we'll, they'll. Olumsuzu “won't”tur.",
        table: {
          head: ["", "Örnek"],
          rows: [
            ["Olumlu", "I'll / She'll / They'll help you."],
            ["Olumsuz", "I won't / She won't / They won't help you."],
            ["Soru", "Will you help me?"],
            ["Kısa cevap", "Yes, I will. / No, I won't."],
          ],
        },
        examples: [
          { en: "I'll call you later.", tr: "Seni sonra ararım." },
          { en: "She won't be at home tonight.", tr: "Bu akşam evde olmayacak." },
          { en: "Will you be here tomorrow?", tr: "Yarın burada olacak mısın?" },
          { en: "They'll arrive at about six.", tr: "Saat altı gibi varırlar." },
        ],
        tip: "won't = will not. “willn't” diye bir şey yoktur.",
      },
      {
        heading: "Anlık kararlar",
        text: "Konuşma sırasında, o anda verdiğimiz kararlar için will kullanırız. Önceden plan yoktur, karar o saniye verilir. Türkçede bu durumda çoğu zaman geniş zaman kullanırız: “Ben açarım.”",
        examples: [
          { en: "The phone is ringing. — I'll answer it.", tr: "Telefon çalıyor. — Ben açarım." },
          { en: "I'm cold. — I'll close the window.", tr: "Üşüyorum. — Pencereyi kapatayım." },
          { en: "What would you like? — I'll have a coffee, please.", tr: "Ne alırsınız? — Bir kahve alayım, lütfen." },
          { en: "It's late. I think I'll go home.", tr: "Geç oldu. Sanırım eve gideceğim." },
        ],
      },
      {
        heading: "Söz, teklif ve rica",
        text: "Söz verirken (promise), yardım teklif ederken (offer) ve birinden bir şey isterken (request) will kullanılır. Teklif sorularında “Shall I...?” da çok yaygındır.",
        examples: [
          { en: "I promise I won't be late.", tr: "Söz veriyorum, geç kalmayacağım." },
          { en: "Don't worry, I'll help you with your homework.", tr: "Merak etme, ödevine yardım ederim." },
          { en: "Will you open the door, please?", tr: "Kapıyı açar mısın, lütfen?" },
          { en: "Shall I carry your bag?", tr: "Çantanı taşıyayım mı?" },
        ],
      },
      {
        heading: "Fikre dayalı tahminler",
        text: "Gelecek hakkında kişisel düşüncemizi, tahminimizi söylerken will kullanırız. Genellikle I think, I'm sure, probably, maybe gibi ifadelerle birlikte gelir. Olumsuz tahminde “I don't think ... will” kalıbı daha doğaldır.",
        examples: [
          { en: "I think it will be sunny tomorrow.", tr: "Bence yarın hava güneşli olacak." },
          { en: "I'm sure you'll pass the exam.", tr: "Sınavı geçeceğinden eminim." },
          { en: "He'll probably be late again.", tr: "Muhtemelen yine geç kalacak." },
          { en: "I don't think they'll win.", tr: "Kazanacaklarını sanmıyorum." },
        ],
        tip: "“I think he won't come.” yerine “I don't think he will come.” demek çok daha doğaldır.",
      },
      {
        heading: "will mi, going to mu?",
        text: "Karar şu anda veriliyorsa will, önceden verilmişse going to. Tahmin bir düşünceye dayanıyorsa will, gözle görülen bir kanıta dayanıyorsa going to.",
        table: {
          head: ["will", "be going to"],
          rows: [
            ["Anlık karar: I'll buy some milk.", "Önceden plan: I'm going to buy a car."],
            ["Fikir: I think it'll rain.", "Kanıt: Look at the clouds! It's going to rain."],
            ["Söz / teklif: I'll help you.", "Niyet: I'm going to study medicine."],
          ],
        },
        examples: [
          { en: "We're out of bread. — Really? I'll get some.", tr: "Ekmek bitmiş. — Öyle mi? Ben alırım." },
          { en: "I know. I'm going to buy some on my way home.", tr: "Biliyorum. Eve dönerken alacağım." },
          { en: "I think Brazil will win the cup.", tr: "Bence kupayı Brezilya kazanacak." },
        ],
      },
    ],
    mistakes: [
      { wrong: "I will to call you tomorrow.", right: "I will call you tomorrow.", note: "will'den sonra “to” gelmez; doğrudan yalın fiil gelir." },
      { wrong: "She wills come.", right: "She will come.", note: "will tüm öznelerde aynıdır; -s almaz." },
      { wrong: "I think she won't come.", right: "I don't think she will come.", note: "Olumsuz tahminde “I don't think ... will” daha doğal." },
      { wrong: "I'm going to answer it! (telefon çalarken)", right: "I'll answer it!", note: "O anda verilen kararlar için will kullanılır." },
    ],
    questions: [
      { type: "choice", prompt: "“The phone's ringing.” — “___ get it.”", options: ["I'll", "I'm going to", "I am"], answer: "I'll", explanation: "O anda verilen karar: I'll get it." },
      { type: "choice", prompt: "I promise I ___ tell anyone.", options: ["don't", "won't", "am not"], answer: "won't", explanation: "Söz verirken will / won't kullanılır." },
      { type: "choice", prompt: "I think it ___ cold tomorrow.", options: ["will be", "will is", "is being"], answer: "will be", explanation: "Fikre dayalı tahmin: will + yalın fiil (be)." },
      { type: "choice", prompt: "___ you help me with this box, please?", options: ["Do", "Will", "Are"], answer: "Will", explanation: "Rica: Will you...?" },
      { type: "choice", prompt: "Hangisi doğru?", options: ["I don't think he'll come.", "I think he willn't come.", "I don't think he comes will."], answer: "I don't think he'll come.", explanation: "Olumsuz tahminde “I don't think + will” kalıbı kullanılır." },
      { type: "choice", prompt: "I've already decided. ___ study law.", options: ["I will", "I'm going to", "I'll to"], answer: "I'm going to", explanation: "Karar önceden verilmiş: going to." },
      { type: "fill", prompt: "Don't worry. I ___ help you.", answers: ["will"], tr: "Merak etme. Sana yardım edeceğim.", explanation: "Teklif / söz: will." },
      { type: "fill", prompt: "She ___ (not) be at the meeting tomorrow.", answers: ["won't", "will not"], tr: "Yarın toplantıda olmayacak.", form: true, hint: "olumsuz", explanation: "will'in olumsuzu: won't / will not." },
      { type: "fill", prompt: "___ I open the window? It's hot in here.", answers: ["Shall"], tr: "Pencereyi açayım mı? Burası sıcak.", explanation: "Teklif sorusu: Shall I...?" },
      { type: "order", prompt: "Seni yarın ararım.", words: ["I'll", "call", "you", "tomorrow"], explanation: "I'll + yalın fiil." },
      { type: "order", prompt: "Bence sınavı geçeceksin.", words: ["I", "think", "you", "will", "pass", "the", "exam"], explanation: "Fikre dayalı tahmin: I think + will." },
      { type: "order", prompt: "Söz veriyorum, geç kalmayacağım.", words: ["I", "promise", "I", "won't", "be", "late"], explanation: "Söz: won't + yalın fiil." },
    ],
  },

  // ───────────── 10. Present Continuous for Future ─────────────
  {
    id: "present-continuous-future",
    level: "A2",
    title: "Şimdiki Zamanla Gelecek Planları",
    titleEn: "Present Continuous for Future Arrangements",
    summary: "Tarihi, saati, yeri belli, ayarlanmış gelecek planlarını present continuous (am / is / are + -ing) ile anlatırız.",
    keyPoints: [
      "Yapı: am / is / are + fiil-ing + gelecek zaman ifadesi",
      "Kesinleşmiş, ayarlanmış planlar için: I'm meeting Ali at 6.",
      "Mutlaka bir zaman ifadesi (tonight, tomorrow...) ya da bağlam olur",
      "Türkçede de “Yarın İzmir'e gidiyorum.” deriz, mantık aynı",
    ],
    sections: [
      {
        heading: "Şimdiki zaman, gelecek anlam",
        text: "Türkçede “Yarın İzmir'e gidiyorum.” deriz; şimdiki zamanı gelecek için kullanırız. İngilizcede de aynısı geçerlidir: başka kişilerle ayarlanmış, takvime yazılmış, bileti alınmış planlar için present continuous kullanılır. Zaman ifadesi anlamı geleceğe çevirir.",
        table: {
          head: ["Özne", "am / is / are", "Fiil + ing", "Gelecek zaman"],
          rows: [
            ["I", "am", "meeting Ali", "tonight."],
            ["She", "is", "flying to Paris", "on Friday."],
            ["We", "are", "having a party", "next Saturday."],
          ],
        },
        examples: [
          { en: "I'm meeting my friends tonight.", tr: "Bu akşam arkadaşlarımla buluşuyorum." },
          { en: "She's flying to London on Monday.", tr: "Pazartesi Londra'ya uçuyor." },
          { en: "We're having dinner with my parents on Sunday.", tr: "Pazar günü annemlerle akşam yemeği yiyoruz." },
          { en: "They're getting married in June.", tr: "Haziranda evleniyorlar." },
        ],
      },
      {
        heading: "Olumsuz ve soru",
        text: "Yapı normal present continuous ile aynıdır. Gelecek planlarını sormak için çok kullanılan soru: “What are you doing tonight / this weekend?” (Bu akşam / hafta sonu ne yapıyorsun?)",
        table: {
          head: ["", "Örnek"],
          rows: [
            ["Olumsuz", "I'm not working tomorrow."],
            ["Soru", "Are you coming to the party?"],
            ["Bilgi sorusu", "What are you doing this weekend?"],
          ],
        },
        examples: [
          { en: "What are you doing this weekend?", tr: "Bu hafta sonu ne yapıyorsun?" },
          { en: "I'm not working tomorrow. It's a holiday.", tr: "Yarın çalışmıyorum. Tatil." },
          { en: "Are you coming to the party on Saturday?", tr: "Cumartesi partiye geliyor musun?" },
          { en: "When is he leaving?", tr: "Ne zaman ayrılıyor?" },
        ],
        tip: "“What are you doing tonight?” sorusu “Şu an ne yapıyorsun?” değil, “Bu akşam planın ne?” anlamındadır. Zaman ifadesine dikkat et.",
      },
      {
        heading: "Present continuous mu, going to mu?",
        text: "İkisi de planlar için kullanılır ve çoğu zaman ikisi de doğrudur. Fark şudur: present continuous, ayarlamaları yapılmış kesin planlar (randevu, bilet, rezervasyon) için daha doğaldır. going to ise daha çok niyet ve karar bildirir.",
        table: {
          head: ["Present continuous (ayarlanmış)", "be going to (niyet)"],
          rows: [
            ["I'm seeing the dentist at 4. (randevu var)", "I'm going to see a dentist. (karar verdim)"],
            ["We're flying to Rome on Friday. (bilet alındı)", "We're going to visit Rome one day. (niyet)"],
          ],
        },
        examples: [
          { en: "I'm seeing the doctor at three o'clock.", tr: "Saat üçte doktora gidiyorum. (randevum var)" },
          { en: "I'm going to be a doctor one day.", tr: "Bir gün doktor olacağım." },
          { en: "We're playing tennis tomorrow morning.", tr: "Yarın sabah tenis oynuyoruz." },
        ],
        tip: "Hava durumu gibi kontrol edemediğimiz şeyler için present continuous kullanılmaz: “It's raining tomorrow.” yanlış; doğrusu “It's going to rain tomorrow.”",
      },
      {
        heading: "Sık kullanılan fiiller",
        text: "Bu kullanım özellikle gitmek, gelmek, buluşmak, ayrılmak gibi hareket ve randevu bildiren fiillerle çok yaygındır: go, come, meet, see, leave, arrive, have (a party / dinner), fly, start.",
        examples: [
          { en: "My cousin is coming to visit next week.", tr: "Kuzenim haftaya ziyarete geliyor." },
          { en: "The train is leaving in ten minutes.", tr: "Tren on dakika sonra kalkıyor." },
          { en: "I'm starting my new job on Monday.", tr: "Pazartesi yeni işime başlıyorum." },
          { en: "We're going to the cinema tonight.", tr: "Bu akşam sinemaya gidiyoruz." },
        ],
      },
    ],
    mistakes: [
      { wrong: "I meet Ali tomorrow at 5.", right: "I'm meeting Ali tomorrow at 5.", note: "Ayarlanmış planlar için present simple değil, present continuous kullanılır." },
      { wrong: "It's snowing tomorrow.", right: "It's going to snow tomorrow.", note: "Hava gibi ayarlanamayan şeyler için present continuous ile gelecek anlatılmaz." },
      { wrong: "What do you do tonight?", right: "What are you doing tonight?", note: "“What do you do?” mesleği sorar. Akşam planı için present continuous gerekir." },
      { wrong: "We flying to Berlin on Friday.", right: "We're flying to Berlin on Friday.", note: "am / is / are unutulmamalı." },
    ],
    questions: [
      { type: "choice", prompt: "I ___ my aunt this evening. We've already arranged it.", options: ["visit", "am visiting", "visited"], answer: "am visiting", explanation: "Ayarlanmış plan: present continuous." },
      { type: "choice", prompt: "What ___ you doing on Saturday?", options: ["do", "are", "will"], answer: "are", explanation: "Gelecek plan sorusu: What are you doing...?" },
      { type: "choice", prompt: "She ___ to Berlin next Tuesday. She has her ticket.", options: ["is flying", "flies", "flying"], answer: "is flying", explanation: "Bilet alınmış, kesin plan: is flying." },
      { type: "choice", prompt: "Hangisi doğal DEĞİL?", options: ["It's raining tomorrow.", "We're having a party tomorrow.", "I'm seeing the dentist tomorrow."], answer: "It's raining tomorrow.", explanation: "Hava durumu ayarlanabilen bir plan değildir; “It's going to rain tomorrow.” denir." },
      { type: "choice", prompt: "“Are you coming to the meeting?” — “No, I ___.”", options: ["don't", "am not", "won't come"], answer: "am not", explanation: "Soru Are you ile başladığı için “No, I'm not / I am not.”" },
      { type: "choice", prompt: "We ___ dinner with Ayşe tonight.", options: ["are having", "have", "has"], answer: "are having", explanation: "Bu akşam için ayarlanmış plan: are having." },
      { type: "fill", prompt: "I ___ (not / work) tomorrow. It's my day off.", answers: ["am not working"], tr: "Yarın çalışmıyorum. İzin günüm.", form: true, hint: "olumsuz", explanation: "Olumsuz plan: am not + working." },
      { type: "fill", prompt: "My parents ___ (come) to visit us next week.", answers: ["are coming"], tr: "Annemle babam haftaya bizi ziyarete geliyor.", form: true, hint: "come", explanation: "Ayarlanmış plan: are coming." },
      { type: "fill", prompt: "When ___ you leaving for the airport?", answers: ["are"], tr: "Havalimanına ne zaman gidiyorsunuz?", explanation: "Soru: When are you leaving...?" },
      { type: "order", prompt: "Bu akşam arkadaşlarımla buluşuyorum.", words: ["I'm", "meeting", "my", "friends", "tonight"], explanation: "Ayarlanmış plan: I'm + fiil-ing + zaman." },
      { type: "order", prompt: "Bu hafta sonu ne yapıyorsun?", words: ["What", "are", "you", "doing", "this", "weekend"], explanation: "Plan sorusu: What are you doing + zaman?" },
      { type: "order", prompt: "Pazartesi yeni işime başlıyorum.", words: ["I'm", "starting", "my", "new", "job", "on", "Monday"], explanation: "Günlerle “on” kullanılır." },
    ],
  },
]

export default A2_2
