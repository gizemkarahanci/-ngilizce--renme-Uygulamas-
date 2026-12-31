import type { GrammarTopic } from '../../types'

const B1_1: GrammarTopic[] = [
  // ───────────── Present Perfect ─────────────
  {
    id: "present-perfect",
    level: "B1",
    title: "Yakın Geçmiş Zaman (Present Perfect)",
    titleEn: "Present Perfect",
    summary: "Geçmişte olan ama etkisi şimdiye uzanan olayları, deneyimleri ve yeni haberleri anlatmak için have/has + V3 kullanırız.",
    keyPoints: [
      "Yapı: have / has + fiilin 3. hali (V3).",
      "Ne zaman olduğu önemli değilse veya söylenmiyorsa kullanılır.",
      "Deneyim: ever (hiç) ve never (hiç ... değil) ile sık kullanılır.",
      "just = az önce, already = çoktan / zaten, yet = henüz (olumsuz ve soruda).",
      "Yesterday, last week, in 2010 gibi bitmiş zaman ifadeleriyle KULLANILMAZ.",
    ],
    sections: [
      {
        heading: "Yapı: have / has + V3",
        text: "Present Perfect, yardımcı fiil have/has ile fiilin üçüncü halinden (past participle) oluşur. He, she, it ile “has”, diğer öznelerle “have” kullanılır. Düzenli fiillerde V3, -ed ekli halle aynıdır (worked, visited); düzensiz fiillerin V3 halini ezberlemek gerekir (go → gone, see → seen, eat → eaten).",
        table: {
          head: ["", "Olumlu", "Olumsuz", "Soru"],
          rows: [
            ["I / You / We / They", "I have (I've) finished.", "I haven't finished.", "Have you finished?"],
            ["He / She / It", "She has (She's) finished.", "She hasn't finished.", "Has she finished?"],
          ],
        },
        examples: [
          { en: "I've lost my keys.", tr: "Anahtarlarımı kaybettim. (Şu an yoklar.)" },
          { en: "She has visited London three times.", tr: "Londra'yı üç kez ziyaret etti." },
          { en: "We haven't seen that film.", tr: "O filmi görmedik." },
          { en: "Has he called you?", tr: "Seni aradı mı?" },
        ],
        tip: "“She's” hem “she is” hem de “she has” olabilir. Arkasından V3 geliyorsa (She's gone) “has” demektir.",
      },
      {
        heading: "Deneyim: ever / never",
        text: "Hayatımız boyunca bir şeyi yapıp yapmadığımızı anlatırken Present Perfect kullanırız. Burada ne zaman olduğu önemli değildir; önemli olan deneyimin var olup olmadığıdır. Türkçedeki “Hiç ... -dın mı?” sorusu genelde “Have you ever ...?” ile karşılanır.",
        examples: [
          { en: "Have you ever been to Japan?", tr: "Hiç Japonya'ya gittin mi?" },
          { en: "I've never eaten sushi.", tr: "Hiç suşi yemedim." },
          { en: "She has worked in three different countries.", tr: "Üç farklı ülkede çalıştı." },
          { en: "This is the best book I've ever read.", tr: "Bu, şimdiye kadar okuduğum en iyi kitap." },
        ],
        tip: "“been to” = gidip dönmüş olmak, “gone to” = gitmiş ve hâlâ orada. “He has gone to Paris.” = Paris'e gitti (şu an orada).",
      },
      {
        heading: "Yeni haber ve şimdiki sonuç",
        text: "Az önce olmuş ve sonucu şu an görülen olayları anlatırken de Present Perfect kullanılır. Haberlerde bir olay ilk kez duyurulurken bu zaman tercih edilir; ayrıntılar verilmeye başlanınca Past Simple'a geçilir.",
        examples: [
          { en: "The prices have gone up.", tr: "Fiyatlar arttı." },
          { en: "Look! It has stopped raining.", tr: "Bak! Yağmur durdu." },
          { en: "Someone has broken the window.", tr: "Biri camı kırmış." },
          { en: "The president has arrived in Ankara.", tr: "Cumhurbaşkanı Ankara'ya geldi." },
        ],
      },
      {
        heading: "just, already, yet",
        text: "Bu üç zarf Present Perfect ile çok sık kullanılır. “just” (az önce) ve “already” (çoktan, zaten) have/has ile V3 arasına girer. “yet” ise olumsuz cümlede “henüz”, soruda “-dı mı (artık)” anlamı verir ve cümlenin sonuna gelir.",
        table: {
          head: ["Zarf", "Anlam", "Yeri", "Örnek"],
          rows: [
            ["just", "az önce, yeni", "have/has + just + V3", "I've just eaten."],
            ["already", "çoktan, zaten", "have/has + already + V3", "She's already left."],
            ["yet (olumsuz)", "henüz", "cümle sonu", "I haven't finished yet."],
            ["yet (soru)", "-dı mı (şimdiye kadar)", "cümle sonu", "Have you finished yet?"],
          ],
        },
        examples: [
          { en: "I've just had breakfast.", tr: "Az önce kahvaltı yaptım." },
          { en: "The film has already started.", tr: "Film çoktan başladı." },
          { en: "He hasn't replied yet.", tr: "Henüz cevap vermedi." },
          { en: "Have you booked the tickets yet?", tr: "Biletleri ayırttın mı?" },
        ],
      },
      {
        heading: "Ne zaman KULLANILMAZ?",
        text: "Geçmişte bitmiş, belli bir zaman söylüyorsak (yesterday, last year, in 2015, two days ago, when I was a child) Present Perfect kullanamayız; Past Simple gerekir. Türkçede “dün gördüm” ile “gördüm” aynı ekle kurulduğu için bu fark Türkler için zordur.",
        examples: [
          { en: "I saw him yesterday.", tr: "Onu dün gördüm." },
          { en: "I've seen him.", tr: "Onu gördüm. (zaman belirtilmemiş)" },
          { en: "We moved here in 2019.", tr: "Buraya 2019'da taşındık." },
        ],
        tip: "Soru “When...?” ile başlıyorsa cevap neredeyse her zaman Past Simple olur: “When did you arrive?”",
      },
    ],
    mistakes: [
      { wrong: "I have seen him yesterday.", right: "I saw him yesterday.", note: "Bitmiş bir zaman (yesterday) varsa Past Simple kullanılır." },
      { wrong: "Did you ever go to Italy?", right: "Have you ever been to Italy?", note: "Hayat boyu deneyim sorulurken Present Perfect kullanılır." },
      { wrong: "She have finished her work.", right: "She has finished her work.", note: "He / she / it ile “has” kullanılır." },
      { wrong: "I haven't yet finished.", right: "I haven't finished yet.", note: "“yet” genellikle cümlenin sonuna gelir." },
      { wrong: "I have went there.", right: "I have gone there. / I have been there.", note: "have/has'ten sonra V2 değil V3 gelir." },
    ],
    questions: [
      { type: "choice", prompt: "She ___ her phone. She can't find it anywhere.", options: ["has lost", "have lost", "lost yesterday", "is losing"], answer: "has lost", explanation: "Kaybetme geçmişte oldu ama sonucu şu an görülüyor; she ile “has” kullanılır." },
      { type: "choice", prompt: "Have you ___ been to Spain?", options: ["ever", "yet", "already", "since"], answer: "ever", explanation: "Deneyim sorarken “Have you ever...?” kalıbı kullanılır." },
      { type: "choice", prompt: "I ___ him last week.", options: ["have met", "met", "have meet", "has met"], answer: "met", explanation: "“last week” bitmiş bir zaman ifadesi olduğu için Past Simple gerekir." },
      { type: "choice", prompt: "“Is Tom here?” — “No, he's ___ to the bank. He'll be back soon.”", options: ["been", "gone", "went", "go"], answer: "gone", explanation: "Hâlâ bankada olduğu için “gone” kullanılır; “been” gidip dönmeyi anlatır." },
      { type: "choice", prompt: "We haven't decided ___.", options: ["already", "just", "yet", "ever"], answer: "yet", explanation: "Olumsuz cümlede “henüz” anlamı için cümle sonunda “yet” kullanılır." },
      { type: "choice", prompt: "Hangisi doğrudur?", options: ["I've already finished my homework.", "I've finished already yesterday.", "I already have finish my homework.", "I've finished my homework yet."], answer: "I've already finished my homework.", explanation: "“already” have ile V3 arasına girer; yesterday ile Present Perfect kullanılmaz." },
      { type: "fill", prompt: "They ___ (never / see) snow before.", answers: ["have never seen", "'ve never seen", "they've never seen"], tr: "Daha önce hiç kar görmediler.", form: true, hint: "have + never + V3", explanation: "they + have + never + seen (see fiilinin V3 hali)." },
      { type: "fill", prompt: "___ she finished the report yet?", answers: ["Has"], tr: "Raporu bitirdi mi?", explanation: "Soru cümlesinde she ile “Has” başa gelir." },
      { type: "fill", prompt: "I've ___ arrived. Give me a minute.", answers: ["just"], tr: "Daha yeni geldim. Bana bir dakika ver.", explanation: "“az önce” anlamı için have ile V3 arasına “just” gelir." },
      { type: "order", prompt: "Hiç bir ünlüyle tanıştın mı?", words: ["Have", "you", "ever", "met", "a", "famous", "person"], explanation: "Have + özne + ever + V3 ... yapısıyla deneyim sorulur." },
      { type: "order", prompt: "Henüz e-postalarımı kontrol etmedim.", words: ["I", "haven't", "checked", "my", "emails", "yet"], explanation: "Olumsuz Present Perfect + cümle sonunda yet." },
      { type: "order", prompt: "Tren az önce kalktı.", words: ["The", "train", "has", "just", "left"], explanation: "has + just + V3 (left)." },
    ],
  },

  // ───────────── For / Since ─────────────
  {
    id: "for-since",
    level: "B1",
    title: "Present Perfect ile For / Since",
    titleEn: "Present Perfect with For / Since / How long",
    summary: "Geçmişte başlayıp hâlâ devam eden durumları anlatırken süreyi “for”, başlangıç noktasını “since” ile veririz.",
    keyPoints: [
      "Türkçede “üç yıldır burada yaşıyorum” derken şimdiki zaman kullanırız; İngilizcede Present Perfect gerekir.",
      "for + süre: for two years, for a long time.",
      "since + başlangıç anı: since 2020, since Monday, since I was a child.",
      "Süre sorusu: How long have you...?",
    ],
    sections: [
      {
        heading: "Hâlâ devam eden durumlar",
        text: "Bir durum geçmişte başlamış ve şimdi hâlâ devam ediyorsa İngilizcede Present Perfect kullanılır. Türkçede bunu “-dır / -den beri” ile şimdiki ya da geniş zamanla söyleriz: “İstanbul'da beş yıldır yaşıyorum.” Bu yüzden Türkler sık sık “I live here for five years” gibi yanlış cümleler kurar. Doğrusu: “I have lived here for five years.”",
        examples: [
          { en: "I have lived in Istanbul for five years.", tr: "Beş yıldır İstanbul'da yaşıyorum." },
          { en: "She has worked here since 2018.", tr: "2018'den beri burada çalışıyor." },
          { en: "We have known each other for ages.", tr: "Birbirimizi uzun zamandır tanıyoruz." },
          { en: "He has been ill since Monday.", tr: "Pazartesiden beri hasta." },
        ],
        tip: "“-dır / -den beri” duyduğunuzda aklınıza hemen Present Perfect gelsin.",
      },
      {
        heading: "for mu, since mi?",
        text: "“for” bir zaman süresi (ne kadar süre) ile kullanılır: Türkçedeki “-dır” ekine benzer. “since” ise başlangıç noktası (ne zamandan beri) ile kullanılır: Türkçedeki “-den beri” yapısına karşılık gelir.",
        table: {
          head: ["for + süre (-dır)", "since + başlangıç (-den beri)"],
          rows: [
            ["for ten minutes", "since 9 o'clock"],
            ["for three days", "since Monday"],
            ["for two years", "since 2015"],
            ["for a long time", "since last summer"],
            ["for ages", "since I was a child"],
          ],
        },
        examples: [
          { en: "I've been here for two hours.", tr: "İki saattir buradayım." },
          { en: "I've been here since ten o'clock.", tr: "Saat ondan beri buradayım." },
          { en: "They have been married for twenty years.", tr: "Yirmi yıldır evliler." },
          { en: "I haven't seen her since the wedding.", tr: "Onu düğünden beri görmedim." },
        ],
      },
      {
        heading: "since + cümle",
        text: "“since” bir cümle de alabilir. Bu durumda since'ten sonraki cümle genellikle Past Simple'dır, çünkü başlangıç anı geçmişte bitmiş bir olaydır. Ana cümle ise Present Perfect olur.",
        examples: [
          { en: "I've known him since we were at school.", tr: "Onu okul yıllarımızdan beri tanıyorum." },
          { en: "She has lived alone since her son moved out.", tr: "Oğlu evden taşındığından beri yalnız yaşıyor." },
          { en: "It has rained a lot since we arrived.", tr: "Geldiğimizden beri çok yağmur yağdı." },
        ],
      },
      {
        heading: "How long...? ile soru",
        text: "Bir durumun ne kadar süredir devam ettiğini sormak için “How long + have/has + özne + V3?” kullanılır. Türkçedeki “Ne zamandır / Ne kadar süredir ...?” sorusunun karşılığıdır. Cevapta for ya da since kullanılır.",
        table: {
          head: ["Soru", "Cevap (for)", "Cevap (since)"],
          rows: [
            ["How long have you lived here?", "For six months.", "Since March."],
            ["How long has she had that car?", "For a year.", "Since last October."],
          ],
        },
        examples: [
          { en: "How long have you known Ayşe?", tr: "Ayşe'yi ne zamandır tanıyorsun?" },
          { en: "How long has he worked at the bank?", tr: "Ne kadar süredir bankada çalışıyor?" },
          { en: "How long have they been in London?", tr: "Ne zamandır Londra'dalar?" },
        ],
        tip: "“How long are you here?” yanlıştır (ya da “ne kadar kalacaksın” anlamına gelir). “Ne zamandır buradasın?” = “How long have you been here?”",
      },
      {
        heading: "Bitmiş süre: Past Simple + for",
        text: "“for” Past Simple ile de kullanılabilir; ama o zaman durum artık bitmiştir. Fark çok önemlidir: Present Perfect = hâlâ devam ediyor; Past Simple = bitti.",
        examples: [
          { en: "I have lived in Izmir for ten years.", tr: "On yıldır İzmir'de yaşıyorum. (hâlâ orada)" },
          { en: "I lived in Izmir for ten years.", tr: "İzmir'de on yıl yaşadım. (artık orada değil)" },
          { en: "He worked there for a month, then he quit.", tr: "Orada bir ay çalıştı, sonra bıraktı." },
        ],
      },
    ],
    mistakes: [
      { wrong: "I live here for three years.", right: "I have lived here for three years.", note: "Geçmişte başlayıp devam eden durumlarda Present Perfect gerekir; Türkçe gibi şimdiki zaman kullanılmaz." },
      { wrong: "I've worked here since three years.", right: "I've worked here for three years.", note: "Süre (three years) ile “for” kullanılır." },
      { wrong: "I've known her for 2015.", right: "I've known her since 2015.", note: "Başlangıç noktası (2015) ile “since” kullanılır." },
      { wrong: "How long do you work here?", right: "How long have you worked here?", note: "“Ne zamandır?” sorusu Present Perfect ile sorulur." },
      { wrong: "I am waiting here since 9.", right: "I have been waiting here since 9.", note: "“-den beri” yapısında şimdiki zaman değil perfect zaman kullanılır." },
    ],
    questions: [
      { type: "choice", prompt: "I've had this car ___ 2017.", options: ["for", "since", "from", "ago"], answer: "since", explanation: "2017 bir başlangıç noktasıdır, bu yüzden “since”." },
      { type: "choice", prompt: "She has been a teacher ___ twelve years.", options: ["since", "for", "during", "ago"], answer: "for", explanation: "“twelve years” bir süredir, bu yüzden “for”." },
      { type: "choice", prompt: "Doğru cümle hangisi? (Beş yıldır Ankara'da yaşıyorum.)", options: ["I live in Ankara for five years.", "I am living in Ankara since five years.", "I have lived in Ankara for five years.", "I lived in Ankara since five years."], answer: "I have lived in Ankara for five years.", explanation: "Hâlâ devam eden durum: Present Perfect + for + süre." },
      { type: "choice", prompt: "___ have you known each other?", options: ["How long", "How much", "When", "Since when long"], answer: "How long", explanation: "Süre sorusu “How long” ile yapılır." },
      { type: "choice", prompt: "I haven't eaten anything ___ breakfast.", options: ["for", "since", "ago", "before"], answer: "since", explanation: "“breakfast” başlangıç anıdır: kahvaltıdan beri." },
      { type: "choice", prompt: "My grandfather ___ in that house for forty years. He died in 2010.", options: ["has lived", "lived", "has been living", "lives"], answer: "lived", explanation: "Durum bitmiş (dedesi 2010'da öldü), bu yüzden Past Simple." },
      { type: "fill", prompt: "We've been friends ___ we were children.", answers: ["since"], tr: "Çocukluğumuzdan beri arkadaşız.", explanation: "since + cümle: çocukluğumuzdan beri." },
      { type: "fill", prompt: "He ___ (be) in hospital since Friday.", answers: ["has been", "'s been", "he's been"], tr: "Cumadan beri hastanede.", form: true, explanation: "Cumadan beri devam eden durum: has been." },
      { type: "fill", prompt: "I've waited ___ half an hour!", answers: ["for"], tr: "Yarım saattir bekliyorum!", explanation: "“half an hour” bir süredir: for." },
      { type: "order", prompt: "Ne zamandır İngilizce öğreniyorsun?", words: ["How", "long", "have", "you", "studied", "English"], explanation: "How long + have + özne + V3." },
      { type: "order", prompt: "Onu geçen yazdan beri görmedim.", words: ["I", "haven't", "seen", "him", "since", "last", "summer"], explanation: "Olumsuz Present Perfect + since + başlangıç anı." },
      { type: "order", prompt: "On yıldır bu şirkette çalışıyor.", words: ["She", "has", "worked", "for", "this", "company", "for", "ten", "years"], explanation: "has + V3 + for + süre." },
    ],
  },

  // ───────────── Present Perfect vs Past Simple ─────────────
  {
    id: "pp-vs-past",
    level: "B1",
    title: "Present Perfect mi, Past Simple mı?",
    titleEn: "Present Perfect vs Past Simple",
    summary: "Ne zaman olduğu belli ve bitmiş olaylar için Past Simple, zamanı belirsiz ya da şimdiye bağlı olaylar için Present Perfect kullanılır.",
    keyPoints: [
      "Past Simple: belli, bitmiş zaman (yesterday, in 2019, ago, last week).",
      "Present Perfect: zaman belirsiz, deneyim, sonucu şimdi önemli.",
      "“When...?” sorusu Past Simple ister.",
      "today, this week, this year: dönem bitmediyse Present Perfect de olur.",
      "Konuşma genelde Present Perfect ile başlar, ayrıntılarda Past Simple'a geçer.",
    ],
    sections: [
      {
        heading: "Temel fark",
        text: "Türkçede ikisi de çoğu zaman “-dı” ile çevrilir, bu yüzden seçim zor gelir. Kendinize şunu sorun: “Ne zaman olduğunu söylüyor muyum, ya da o zaman dilimi bitti mi?” Cevap evet ise Past Simple; zaman belirsizse veya şimdi ile bağlantı önemliyse Present Perfect.",
        table: {
          head: ["Present Perfect", "Past Simple"],
          rows: [
            ["Zaman belirsiz", "Zaman belli"],
            ["Şimdiyle bağlantılı", "Tamamen geçmişte kaldı"],
            ["ever, never, just, already, yet, so far", "yesterday, ago, last..., in 2010, when..."],
            ["I've lost my wallet.", "I lost my wallet last night."],
          ],
        },
        examples: [
          { en: "I've been to Rome.", tr: "Roma'ya gittim. (hayatımda bir kere, ne zaman olduğu önemli değil)" },
          { en: "I went to Rome in 2021.", tr: "2021'de Roma'ya gittim." },
          { en: "She has broken her arm.", tr: "Kolunu kırdı. (şu an kolu kırık)" },
          { en: "She broke her arm when she was ten.", tr: "On yaşındayken kolunu kırdı." },
        ],
      },
      {
        heading: "Haber verip ayrıntıya geçmek",
        text: "Bir konuyu açarken genelde Present Perfect kullanırız (zaman önemli değil, haber önemli). Karşı taraf ayrıntı sorduğunda ise (ne zaman, nerede, nasıl) Past Simple'a geçeriz, çünkü artık belli bir olaydan bahsediyoruz.",
        examples: [
          { en: "A: Have you ever been to Cappadocia? B: Yes, I have. I went there last spring.", tr: "A: Hiç Kapadokya'ya gittin mi? B: Evet, gittim. Geçen bahar oraya gittim." },
          { en: "I've lost my phone! I left it on the bus this morning.", tr: "Telefonumu kaybettim! Bu sabah otobüste unuttum." },
          { en: "Have you seen the new Bond film? — Yes, I saw it on Saturday.", tr: "Yeni Bond filmini gördün mü? — Evet, cumartesi izledim." },
        ],
        tip: "“When did...?” ile soru kuruyorsanız Past Simple kullanın. “When have you...?” neredeyse hiç kullanılmaz.",
      },
      {
        heading: "Bitmemiş zaman dilimleri: today, this week",
        text: "“today, this morning, this week, this year” gibi ifadeler dönem hâlâ devam ediyorsa Present Perfect ile kullanılır. Dönem bittiyse (ör. akşam olduysa ve “this morning” diyorsak) Past Simple kullanılır.",
        examples: [
          { en: "I've drunk three cups of coffee today.", tr: "Bugün üç fincan kahve içtim. (gün bitmedi)" },
          { en: "Have you seen Mehmet this week?", tr: "Bu hafta Mehmet'i gördün mü?" },
          { en: "I didn't sleep well last night.", tr: "Dün gece iyi uyumadım." },
          { en: "I missed the bus this morning.", tr: "Bu sabah otobüsü kaçırdım. (şu an öğleden sonra, sabah bitti)" },
        ],
      },
      {
        heading: "Ölen kişiler ve bitmiş dönemler",
        text: "Hayatta olmayan biri ya da tamamen bitmiş bir dönemden bahsediyorsak Present Perfect kullanamayız, çünkü o dönemin şimdiyle bağlantısı yoktur.",
        examples: [
          { en: "Shakespeare wrote 39 plays.", tr: "Shakespeare 39 oyun yazdı." },
          { en: "My favourite writer has written ten novels.", tr: "En sevdiğim yazar on roman yazdı. (hâlâ yaşıyor ve yazabilir)" },
          { en: "When I was at university, I read a lot.", tr: "Üniversitedeyken çok kitap okurdum / okudum." },
        ],
        tip: "“ago” her zaman Past Simple ister: “two days ago” = iki gün önce.",
      },
    ],
    mistakes: [
      { wrong: "I have finished it two days ago.", right: "I finished it two days ago.", note: "“ago” belli bir geçmiş zamanı gösterir, Present Perfect ile kullanılmaz." },
      { wrong: "When have you arrived?", right: "When did you arrive?", note: "“When” soruları Past Simple ile sorulur." },
      { wrong: "Did you ever eat Indian food?", right: "Have you ever eaten Indian food?", note: "Hayat boyu deneyim sorulurken Present Perfect kullanılır." },
      { wrong: "I didn't finish yet.", right: "I haven't finished yet.", note: "“yet” Present Perfect ile kullanılır (Amerikan İngilizcesinde gündelik olarak duyulsa da)." },
    ],
    questions: [
      { type: "choice", prompt: "I ___ my keys. I can't get into my house.", options: ["lost", "have lost", "was losing", "had lose"], answer: "have lost", explanation: "Sonuç şu an önemli (eve giremiyorum), zaman söylenmemiş: Present Perfect." },
      { type: "choice", prompt: "We ___ to Antalya last summer.", options: ["have gone", "have been", "went", "go"], answer: "went", explanation: "“last summer” belli bir geçmiş zaman: Past Simple." },
      { type: "choice", prompt: "When ___ your new job?", options: ["have you started", "did you start", "you started", "has you started"], answer: "did you start", explanation: "“When” soruları Past Simple ister." },
      { type: "choice", prompt: "“Have you ever ridden a horse?” — “Yes, I ___ one in Cappadocia two years ago.”", options: ["have ridden", "rode", "ride", "have rode"], answer: "rode", explanation: "Ayrıntıya geçildi (two years ago), bu yüzden Past Simple." },
      { type: "choice", prompt: "Leonardo da Vinci ___ many great paintings.", options: ["has painted", "painted", "has paint", "paints"], answer: "painted", explanation: "Ressam hayatta değil; dönem bitti: Past Simple." },
      { type: "choice", prompt: "I ___ a lot of work today, and it's only 2 p.m.", options: ["did", "have done", "do", "was doing"], answer: "have done", explanation: "“today” henüz bitmedi: Present Perfect." },
      { type: "fill", prompt: "She ___ (call) me three times yesterday.", answers: ["called"], tr: "Dün beni üç kez aradı.", form: true, explanation: "“yesterday” bitmiş zaman: Past Simple." },
      { type: "fill", prompt: "I ___ (never / try) Thai food.", answers: ["have never tried", "'ve never tried", "I've never tried"], tr: "Tayland yemeğini hiç denemedim.", form: true, explanation: "Hayat boyu deneyim: Present Perfect + never." },
      { type: "fill", prompt: "What time ___ you get home last night?", answers: ["did"], tr: "Dün gece eve saat kaçta vardın?", explanation: "“last night” ve “What time”: Past Simple soru, yardımcı fiil did." },
      { type: "order", prompt: "Bu yıl çok kitap okudum.", words: ["I", "have", "read", "a", "lot", "of", "books", "this", "year"], explanation: "“this year” bitmedi: Present Perfect." },
      { type: "order", prompt: "O filmi geçen hafta izledik.", words: ["We", "watched", "that", "film", "last", "week"], explanation: "“last week”: Past Simple." },
      { type: "order", prompt: "Raporu bitirdin mi?", words: ["Have", "you", "finished", "the", "report", "yet"], explanation: "Zaman belirtilmemiş, şimdiye bağlı soru: Present Perfect + yet." },
    ],
  },

  // ───────────── Present Perfect Continuous ─────────────
  {
    id: "pp-continuous",
    level: "B1",
    title: "Present Perfect Continuous",
    titleEn: "Present Perfect Continuous",
    summary: "Geçmişte başlayıp şimdiye kadar süren (ya da az önce biten) eylemlerin süresini ve sürekliliğini vurgulamak için have/has been + -ing kullanılır.",
    keyPoints: [
      "Yapı: have / has + been + fiil-ing.",
      "Eylemin süresine ve devamlılığına odaklanır: I've been waiting for an hour.",
      "Az önce bitmiş eylemin görünen izini açıklar: You're wet. Have you been running?",
      "Present Perfect Simple sonuca/miktara odaklanır: I've written three emails.",
      "know, like, own gibi durum fiilleri -ing almaz: I've known him for years.",
    ],
    sections: [
      {
        heading: "Yapı",
        text: "Present Perfect Continuous, have/has + been + fiil-ing şeklinde kurulur. Türkçede “bir saattir bekliyorum”, “sabahtan beri çalışıyorum” gibi cümlelerin karşılığıdır. Eylem hâlâ devam ediyor olabilir ya da az önce bitmiş olabilir.",
        table: {
          head: ["", "Olumlu", "Olumsuz", "Soru"],
          rows: [
            ["I / You / We / They", "I've been working.", "I haven't been working.", "Have you been working?"],
            ["He / She / It", "She's been working.", "She hasn't been working.", "Has she been working?"],
          ],
        },
        examples: [
          { en: "I've been waiting for you for an hour.", tr: "Bir saattir seni bekliyorum." },
          { en: "It has been raining since this morning.", tr: "Sabahtan beri yağmur yağıyor." },
          { en: "How long have you been learning English?", tr: "Ne zamandır İngilizce öğreniyorsun?" },
          { en: "They haven't been sleeping well lately.", tr: "Son zamanlarda iyi uyumuyorlar." },
        ],
      },
      {
        heading: "Süre ve devamlılık",
        text: "Bu zaman özellikle “ne kadar süredir” sorusunu ve eylemin kesintisiz devam ettiğini vurgular. for, since, all day, all morning, lately, recently gibi ifadelerle sık kullanılır.",
        examples: [
          { en: "She's been studying all day.", tr: "Bütün gün ders çalışıyor." },
          { en: "We've been living here since March.", tr: "Marttan beri burada yaşıyoruz." },
          { en: "I've been feeling tired recently.", tr: "Son zamanlarda kendimi yorgun hissediyorum." },
          { en: "He's been working on this project for six months.", tr: "Altı aydır bu proje üzerinde çalışıyor." },
        ],
        tip: "live ve work gibi fiillerde Simple ve Continuous neredeyse aynı anlamı verir: “I've lived / I've been living here for two years.”",
      },
      {
        heading: "Az önce biten eylemin izleri",
        text: "Şu an gördüğümüz bir sonucu, az önce süren bir eylemle açıklarken de bu zaman kullanılır. Eylem bitmiştir ama izleri ortadadır (ıslak saçlar, kırmızı gözler, yorgunluk).",
        examples: [
          { en: "Your eyes are red. Have you been crying?", tr: "Gözlerin kırmızı. Ağlıyor muydun?" },
          { en: "I'm out of breath because I've been running.", tr: "Nefes nefeseyim çünkü koşuyordum." },
          { en: "The ground is wet. It's been raining.", tr: "Yer ıslak. Yağmur yağıyormuş." },
          { en: "Sorry about the mess. We've been painting the kitchen.", tr: "Dağınıklık için kusura bakma. Mutfağı boyuyorduk." },
        ],
      },
      {
        heading: "Simple mı, Continuous mu?",
        text: "Present Perfect Simple eylemin sonucuna, tamamlanmasına veya miktarına (kaç tane, kaç kez) odaklanır. Present Perfect Continuous ise eylemin kendisine ve süresine odaklanır. Bir sayı ya da miktar varsa genellikle Simple kullanılır.",
        table: {
          head: ["Simple (sonuç / miktar)", "Continuous (süre / süreç)"],
          rows: [
            ["I've written five emails.", "I've been writing emails all morning."],
            ["She's read the book. (bitti)", "She's been reading the book. (bitmedi)"],
            ["I've painted the room. (bitti, hazır)", "I've been painting the room. (üstüm boyalı)"],
          ],
        },
        examples: [
          { en: "I've cleaned the house. It looks great.", tr: "Evi temizledim. Harika görünüyor." },
          { en: "I've been cleaning the house all day. I'm exhausted.", tr: "Bütün gün evi temizliyorum. Çok yorgunum." },
          { en: "He's drunk four cups of coffee.", tr: "Dört fincan kahve içti." },
        ],
        tip: "“How many / How much?” sorusu Simple, “How long?” sorusu genelde Continuous ile sorulur.",
      },
      {
        heading: "Durum fiilleri (stative verbs)",
        text: "know, believe, like, love, hate, want, own, belong, understand gibi durum bildiren fiiller -ing almaz. Bu fiillerle süre anlatırken Present Perfect Simple kullanılır.",
        examples: [
          { en: "I've known her since primary school.", tr: "Onu ilkokuldan beri tanıyorum." },
          { en: "He has had this car for ten years.", tr: "On yıldır bu arabası var." },
          { en: "We've always loved this city.", tr: "Bu şehri hep sevdik." },
        ],
      },
    ],
    mistakes: [
      { wrong: "I'm waiting for you since 3 o'clock.", right: "I've been waiting for you since 3 o'clock.", note: "“-den beri” süren eylem için Present Perfect Continuous gerekir." },
      { wrong: "I've been knowing him for years.", right: "I've known him for years.", note: "“know” durum fiilidir, -ing almaz." },
      { wrong: "I've been writing three letters today.", right: "I've written three letters today.", note: "Miktar (three letters) varsa Present Perfect Simple kullanılır." },
      { wrong: "She has being working all day.", right: "She has been working all day.", note: "Yapı have/has + been + -ing; “being” değil." },
    ],
    questions: [
      { type: "choice", prompt: "I'm tired because I ___ all night.", options: ["have been studying", "have studied", "am studying", "studied yesterday"], answer: "have been studying", explanation: "Yorgunluğun sebebi süren bir eylem: Present Perfect Continuous." },
      { type: "choice", prompt: "She ___ three cakes this morning.", options: ["has been baking", "has baked", "bakes", "is baking"], answer: "has baked", explanation: "Miktar (three cakes) var: Present Perfect Simple." },
      { type: "choice", prompt: "How long ___ for the bus?", options: ["are you waiting", "have you been waiting", "do you wait", "you have waited"], answer: "have you been waiting", explanation: "Ne kadar süredir: How long + Present Perfect Continuous." },
      { type: "choice", prompt: "I ___ Mehmet for fifteen years.", options: ["have been knowing", "have known", "am knowing", "know"], answer: "have known", explanation: "“know” durum fiilidir, Continuous yapılmaz." },
      { type: "choice", prompt: "“Why are your hands dirty?” — “I ___ in the garden.”", options: ["have been working", "have worked", "work", "had worked"], answer: "have been working", explanation: "Görünen iz (kirli eller) az önce süren eylemden: Continuous." },
      { type: "choice", prompt: "Hangisi doğrudur?", options: ["It has been snowing since Monday.", "It is snowing since Monday.", "It snows since Monday.", "It has snowing since Monday."], answer: "It has been snowing since Monday.", explanation: "has + been + -ing + since." },
      { type: "fill", prompt: "They ___ (play) tennis for two hours.", answers: ["have been playing", "'ve been playing", "they've been playing"], tr: "İki saattir tenis oynuyorlar.", form: true, explanation: "Süre vurgusu: have been playing." },
      { type: "fill", prompt: "He has ___ working here since January.", answers: ["been"], tr: "Ocaktan beri burada çalışıyor.", explanation: "has + been + -ing." },
      { type: "fill", prompt: "I've ___ (read) this book for a week, but I haven't finished it.", answers: ["been reading"], tr: "Bir haftadır bu kitabı okuyorum ama bitirmedim.", form: true, explanation: "Kitap bitmedi, süreç vurgulanıyor: been reading." },
      { type: "order", prompt: "Sabahtan beri yağmur yağıyor.", words: ["It", "has", "been", "raining", "since", "this", "morning"], explanation: "has been + -ing + since." },
      { type: "order", prompt: "Ne zamandır gitar çalıyorsun?", words: ["How", "long", "have", "you", "been", "playing", "the", "guitar"], explanation: "How long + have + özne + been + -ing." },
      { type: "order", prompt: "Son zamanlarda çok çalışıyorum.", words: ["I", "have", "been", "working", "a", "lot", "recently"], explanation: "recently ile Present Perfect Continuous." },
    ],
  },

  // ───────────── Past Perfect ─────────────
  {
    id: "past-perfect",
    level: "B1",
    title: "Miş'li Geçmiş: Past Perfect",
    titleEn: "Past Perfect",
    summary: "Geçmişteki bir olaydan daha önce olmuş başka bir olayı anlatmak için had + V3 kullanılır.",
    keyPoints: [
      "Yapı: had + V3 (tüm öznelerle aynı).",
      "Geçmişteki iki olaydan ÖNCE olanı gösterir.",
      "Sık kullanılan kelimeler: already, just, never, before, by the time, when, after.",
      "Olaylar sırayla anlatılıyorsa Past Simple yeterlidir.",
    ],
    sections: [
      {
        heading: "Yapı: had + V3",
        text: "Past Perfect, bütün öznelerle aynı şekilde “had + V3” olarak kurulur. Kısa hali “'d”dir (I'd, she'd). Türkçede çoğu zaman “-mıştı” ekiyle karşılanır: “Geldiğimde film başlamıştı.”",
        table: {
          head: ["Olumlu", "Olumsuz", "Soru"],
          rows: [
            ["I had (I'd) eaten.", "I hadn't eaten.", "Had you eaten?"],
            ["She had (She'd) left.", "She hadn't left.", "Had she left?"],
            ["They had (They'd) gone.", "They hadn't gone.", "Had they gone?"],
          ],
        },
        examples: [
          { en: "When I arrived, the film had started.", tr: "Vardığımda film başlamıştı." },
          { en: "She had never seen the sea before.", tr: "Daha önce hiç deniz görmemişti." },
          { en: "Had you met him before the party?", tr: "Partiden önce onunla tanışmış mıydın?" },
          { en: "We hadn't booked a table, so we couldn't get in.", tr: "Masa ayırtmamıştık, bu yüzden içeri giremedik." },
        ],
        tip: "“I'd” hem “I had” hem de “I would” olabilir. Arkasından V3 geliyorsa “had”, yalın fiil geliyorsa “would”dur.",
      },
      {
        heading: "Geçmişin geçmişi",
        text: "Geçmişte iki olay varsa ve hangisinin önce olduğunu açıkça göstermek istiyorsak, önce olanı Past Perfect, sonra olanı Past Simple ile söyleriz. when ile kurulan cümlelerde anlam tamamen değişebilir.",
        table: {
          head: ["Cümle", "Anlam"],
          rows: [
            ["When I arrived, the train left.", "Ben varınca tren kalktı. (önce ben vardım)"],
            ["When I arrived, the train had left.", "Vardığımda tren kalkmıştı. (önce tren kalktı)"],
          ],
        },
        examples: [
          { en: "I couldn't pay because I had lost my wallet.", tr: "Ödeyemedim çünkü cüzdanımı kaybetmiştim." },
          { en: "By the time we got to the station, the train had already left.", tr: "İstasyona vardığımızda tren çoktan kalkmıştı." },
          { en: "He was nervous because he had never flown before.", tr: "Gergindi çünkü daha önce hiç uçağa binmemişti." },
          { en: "After she had finished her homework, she went out.", tr: "Ödevini bitirdikten sonra dışarı çıktı." },
        ],
      },
      {
        heading: "by the time, before, after, already, just",
        text: "Bu zaman ifadeleri Past Perfect ile sık kullanılır. “by the time” = “-dığı zamana kadar / -dığında” anlamındadır ve yanındaki cümle Past Simple'dır. after ve before zaten sırayı gösterdiği için bu cümlelerde Past Simple da kullanılabilir.",
        examples: [
          { en: "By the time I got home, everyone had gone to bed.", tr: "Eve vardığımda herkes yatmıştı." },
          { en: "I had just sat down when the phone rang.", tr: "Tam oturmuştum ki telefon çaldı." },
          { en: "They had already eaten when we arrived.", tr: "Biz geldiğimizde onlar çoktan yemişlerdi." },
          { en: "After he left (had left), I went to sleep.", tr: "O gittikten sonra uyudum." },
        ],
      },
      {
        heading: "Ne zaman gerekmez?",
        text: "Olayları gerçekleştikleri sırayla anlatıyorsak Past Perfect'e gerek yoktur; Past Simple yeterlidir. Past Perfect'i sadece sıra karışabilecekse ya da “daha önce” vurgusu gerekiyorsa kullanın. Her geçmiş cümlede kullanmak yanlıştır.",
        examples: [
          { en: "I woke up, had a shower and left the house.", tr: "Uyandım, duş aldım ve evden çıktım." },
          { en: "I left the house. I had forgotten my umbrella.", tr: "Evden çıktım. Şemsiyemi unutmuştum." },
          { en: "She opened the door and saw her friend.", tr: "Kapıyı açtı ve arkadaşını gördü." },
        ],
        tip: "Türkçedeki “-mıştı” eki iyi bir ipucudur: “gitmişti, yemişti, bitirmişti” → had gone, had eaten, had finished.",
      },
    ],
    mistakes: [
      { wrong: "When I arrived, the film already started.", right: "When I arrived, the film had already started.", note: "Varıştan önce olan olay için Past Perfect gerekir." },
      { wrong: "I had went there before.", right: "I had gone there before.", note: "had'den sonra V3 gelir (went değil gone)." },
      { wrong: "Yesterday I had gone to the cinema.", right: "Yesterday I went to the cinema.", note: "Tek bir geçmiş olay varsa Past Simple kullanılır." },
      { wrong: "She has never seen snow before she moved to Erzurum.", right: "She had never seen snow before she moved to Erzurum.", note: "Geçmişteki bir andan öncesini anlatırken Present Perfect değil Past Perfect kullanılır." },
    ],
    questions: [
      { type: "choice", prompt: "When we got to the cinema, the film ___.", options: ["already started", "had already started", "has already started", "already starts"], answer: "had already started", explanation: "Film bizim varışımızdan önce başlamıştı: Past Perfect." },
      { type: "choice", prompt: "I was hungry because I ___ breakfast.", options: ["didn't have", "hadn't had", "haven't had", "don't have"], answer: "hadn't had", explanation: "Acıkmadan önceki durum: Past Perfect olumsuz." },
      { type: "choice", prompt: "She ___ Paris before, so she knew the city well.", options: ["has visited", "had visited", "visits", "was visiting"], answer: "had visited", explanation: "Geçmişteki bir andan önceki deneyim: had visited." },
      { type: "choice", prompt: "By the time the police arrived, the thief ___.", options: ["escaped", "had escaped", "has escaped", "escapes"], answer: "had escaped", explanation: "“By the time” + Past Simple; ana cümlede önce olan olay Past Perfect." },
      { type: "choice", prompt: "Hangi cümlede Past Perfect GEREKSİZ?", options: ["I got up, had breakfast and went to work.", "When I arrived, she had left.", "He had never flown before that trip.", "They had sold the house before I could buy it."], answer: "I got up, had breakfast and went to work.", explanation: "Olaylar sırasıyla anlatılıyor; Past Simple yeterli." },
      { type: "choice", prompt: "___ you ever been abroad before you got that job?", options: ["Have", "Had", "Did", "Were"], answer: "Had", explanation: "Geçmişteki bir andan önceki deneyim sorusu: Had + özne + V3." },
      { type: "fill", prompt: "He couldn't open the door because he ___ (lose) his key.", answers: ["had lost", "'d lost", "he'd lost"], tr: "Anahtarını kaybettiği için kapıyı açamadı.", form: true, explanation: "Kapıyı açamamadan önce anahtarı kaybetmişti: had lost." },
      { type: "fill", prompt: "We ___ (not / see) each other for years, so we talked all night.", answers: ["hadn't seen", "had not seen"], tr: "Yıllardır birbirimizi görmemiştik, o yüzden bütün gece konuştuk.", form: true, explanation: "Konuşmadan önceki uzun ayrılık: hadn't seen." },
      { type: "fill", prompt: "I had ___ sat down when the doorbell rang.", answers: ["just"], tr: "Tam oturmuştum ki kapı çaldı.", explanation: "“tam / henüz” anlamı: had just + V3." },
      { type: "order", prompt: "Eve vardığımda herkes uyumuştu.", words: ["When", "I", "got", "home", "everyone", "had", "gone", "to", "sleep"], explanation: "Önce olan (uyumak) Past Perfect, sonra olan (varmak) Past Simple." },
      { type: "order", prompt: "Daha önce hiç suşi yememişti.", words: ["She", "had", "never", "eaten", "sushi", "before"], explanation: "had + never + V3 + before." },
      { type: "order", prompt: "Toplantı bitmişti.", words: ["The", "meeting", "had", "finished"], explanation: "had + V3." },
    ],
  },
]

export default B1_1
