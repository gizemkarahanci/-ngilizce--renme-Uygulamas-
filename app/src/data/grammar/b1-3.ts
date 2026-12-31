import type { GrammarTopic } from '../../types'

const B1_3: GrammarTopic[] = [
  // ───────────── Relative Clauses ─────────────
  {
    id: "relative-clauses",
    level: "B1",
    title: "Sıfat Cümlecikleri (Who, Which, That...)",
    titleEn: "Defining Relative Clauses (who, which, that, where, whose)",
    summary: "Kimden ya da neyden bahsettiğimizi belirtmek için ismin arkasına who, which, that, where veya whose ile başlayan bir cümlecik ekleriz.",
    keyPoints: [
      "who / that: insanlar için; which / that: nesne ve hayvanlar için.",
      "where: yerler için; whose: sahiplik (-in ... olduğu).",
      "Türkçede sıfat önce gelir (gördüğüm adam); İngilizcede cümlecik isimden sonra gelir (the man who I saw).",
      "Zamir nesne konumundaysa atılabilir: the book (that) I bought.",
      "Cümlecikte zamiri tekrar etmeyin: the man who I saw him ✗.",
    ],
    sections: [
      {
        heading: "Türkçeyle karşılaştırma",
        text: "Türkçede “dün tanıştığım adam”, “okuduğum kitap” derken açıklayıcı kısım ismin önüne gelir ve -dığı / -en ekleri kullanılır. İngilizcede ise önce isim söylenir, sonra who, which, that gibi bir kelimeyle açıklama eklenir: “the man who I met yesterday”. Kelime sırası tamamen terstir.",
        table: {
          head: ["Türkçe", "İngilizce"],
          rows: [
            ["Kapıda bekleyen kadın", "the woman who is waiting at the door"],
            ["Dün aldığım ayakkabılar", "the shoes (that) I bought yesterday"],
            ["Doğduğum şehir", "the city where I was born"],
            ["Arabası çalınan adam", "the man whose car was stolen"],
          ],
        },
        examples: [
          { en: "The woman who lives next door is a doctor.", tr: "Yan dairede oturan kadın doktor." },
          { en: "I've lost the book that you gave me.", tr: "Bana verdiğin kitabı kaybettim." },
          { en: "This is the restaurant where we had our first date.", tr: "Burası ilk randevumuza çıktığımız restoran." },
        ],
      },
      {
        heading: "who, which, that",
        text: "İnsanlar için “who”, nesneler ve hayvanlar için “which” kullanılır. “that” hem insanlar hem de nesneler için kullanılabilir ve konuşmada çok yaygındır.",
        table: {
          head: ["Zamir", "Kullanım", "Örnek"],
          rows: [
            ["who", "insanlar", "the teacher who helped me"],
            ["which", "nesneler, hayvanlar", "the car which broke down"],
            ["that", "insanlar ve nesneler", "the girl that I met / the film that we saw"],
          ],
        },
        examples: [
          { en: "A pilot is a person who flies planes.", tr: "Pilot, uçak uçuran kişidir." },
          { en: "The phone which I bought last week is broken.", tr: "Geçen hafta aldığım telefon bozuk." },
          { en: "Do you know the man that is talking to Ayşe?", tr: "Ayşe'yle konuşan adamı tanıyor musun?" },
          { en: "It's a film that everyone should see.", tr: "Herkesin görmesi gereken bir film." },
        ],
      },
      {
        heading: "where ve whose",
        text: "“where” bir yerde olan bir şeyi anlatırken kullanılır (-dığı yer). “whose” sahiplik bildirir ve arkasından mutlaka bir isim gelir: “whose car”, “whose father” (-in ... olduğu kişi).",
        examples: [
          { en: "That's the hospital where I was born.", tr: "Orası doğduğum hastane." },
          { en: "I want to live in a place where it's always sunny.", tr: "Her zaman güneşli olan bir yerde yaşamak istiyorum." },
          { en: "I have a friend whose brother is a famous actor.", tr: "Ağabeyi ünlü bir oyuncu olan bir arkadaşım var." },
          { en: "She's the student whose essay won the prize.", tr: "O, kompozisyonu ödül kazanan öğrenci." },
        ],
        tip: "whose (kimin) ile who's (who is) karıştırılmamalı: “the man whose dog barks” ama “Who's that?”",
      },
      {
        heading: "Zamir ne zaman atılabilir?",
        text: "Relative zamir cümleciğin öznesiyse atılamaz (the man who called me). Ama nesnesiyse, yani arkasından yeni bir özne geliyorsa (I, you, she...) atılabilir. Günlük konuşmada çoğu zaman atılır.",
        table: {
          head: ["Zamir özne (atılamaz)", "Zamir nesne (atılabilir)"],
          rows: [
            ["the woman who called me", "the woman (who) I called"],
            ["the bus that goes to Kadıköy", "the bus (that) I take every day"],
          ],
        },
        examples: [
          { en: "The cake (that) you made was delicious.", tr: "Yaptığın pasta çok lezzetliydi." },
          { en: "Is this the bag (which) you were looking for?", tr: "Aradığın çanta bu mu?" },
          { en: "The people (who) we met in Spain were very friendly.", tr: "İspanya'da tanıştığımız insanlar çok cana yakındı." },
        ],
        tip: "Cümlecikte zamiri tekrar etmeyin: “the book that I read it” yanlıştır; doğrusu “the book that I read”.",
      },
    ],
    mistakes: [
      { wrong: "The man which lives here is my uncle.", right: "The man who lives here is my uncle.", note: "İnsanlar için which değil who (veya that) kullanılır." },
      { wrong: "This is the film that I watched it yesterday.", right: "This is the film that I watched yesterday.", note: "that zaten nesneyi temsil eder; it tekrar edilmez." },
      { wrong: "The town which I was born is small.", right: "The town where I was born is small.", note: "Bir yerde olan şey için where kullanılır (veya “which I was born in”)." },
      { wrong: "I know a girl who her mother is a pilot.", right: "I know a girl whose mother is a pilot.", note: "Sahiplik için “who her” değil “whose” kullanılır." },
      { wrong: "The woman lives next door is friendly.", right: "The woman who lives next door is friendly.", note: "Zamir cümleciğin öznesiyse atılamaz." },
    ],
    questions: [
      { type: "choice", prompt: "The man ___ fixed my car was very helpful.", options: ["which", "who", "where", "whose"], answer: "who", explanation: "İnsan + özne: who." },
      { type: "choice", prompt: "This is the café ___ I met my wife.", options: ["which", "who", "where", "whose"], answer: "where", explanation: "Bir yerde olan olay: where." },
      { type: "choice", prompt: "I have a neighbour ___ dog barks all night.", options: ["who", "whose", "which", "that"], answer: "whose", explanation: "Sahiplik (komşunun köpeği): whose." },
      { type: "choice", prompt: "The laptop ___ I bought last month has already broken.", options: ["who", "where", "which", "whose"], answer: "which", explanation: "Nesne için which (veya that)." },
      { type: "choice", prompt: "Hangisi doğrudur?", options: ["The girl who I met her was nice.", "The girl I met was nice.", "The girl which I met was nice.", "The girl whose I met was nice."], answer: "The girl I met was nice.", explanation: "Zamir nesne olduğu için atılabilir; her tekrar edilmez." },
      { type: "choice", prompt: "Hangi cümlede relative zamir ATILAMAZ?", options: ["The book that I read was boring.", "The man who I saw was tall.", "The bus that goes to the airport is late.", "The film which we watched was long."], answer: "The bus that goes to the airport is late.", explanation: "that burada cümleciğin öznesi (goes'u yapan), atılamaz." },
      { type: "fill", prompt: "A dentist is a person ___ looks after your teeth.", answers: ["who", "that"], tr: "Dişçi, dişlerinize bakan kişidir.", explanation: "İnsan + özne: who / that." },
      { type: "fill", prompt: "Is this the street ___ you grew up?", answers: ["where"], tr: "Büyüdüğün sokak bu mu?", explanation: "Yer: where." },
      { type: "fill", prompt: "That's the singer ___ songs I love.", answers: ["whose"], tr: "Şarkılarını çok sevdiğim şarkıcı bu.", explanation: "Şarkıları sevdiğim şarkıcı: whose songs." },
      { type: "order", prompt: "Dün aldığım ceket çok rahat.", words: ["The", "jacket", "I", "bought", "yesterday", "is", "very", "comfortable"], explanation: "Nesne konumundaki zamir atılmış: the jacket (that) I bought." },
      { type: "order", prompt: "İngilizce konuşan birini arıyoruz.", words: ["We're", "looking", "for", "someone", "who", "speaks", "English"], explanation: "someone + who + fiil." },
      { type: "order", prompt: "Burası çalıştığım ofis.", words: ["This", "is", "the", "office", "where", "I", "work"], explanation: "Yer + where + cümle." },
    ],
  },

  // ───────────── Passive Intro ─────────────
  {
    id: "passive-intro",
    level: "B1",
    title: "Edilgen Yapı: Geniş ve Geçmiş Zaman",
    titleEn: "Passive Voice: Present & Past Simple",
    summary: "Eylemi kimin yaptığı değil, eylemin kendisi veya etkilenen şey önemliyse be + V3 ile edilgen (passive) cümle kurarız.",
    keyPoints: [
      "Present Simple Passive: am / is / are + V3.",
      "Past Simple Passive: was / were + V3.",
      "Yapanı söylemek istersek by kullanırız: by Orhan Pamuk.",
      "Türkçedeki -ıl / -ın ekleri gibidir: yapılır, yapıldı.",
      "Yapan belli değilse, önemsizse veya herkesçe biliniyorsa passive tercih edilir.",
    ],
    sections: [
      {
        heading: "Etken ve edilgen",
        text: "Etken (active) cümlede özne eylemi yapan kişidir. Edilgen (passive) cümlede ise eylemden etkilenen şey özne olur. Türkçede “Bu ev 1990'da yapıldı” derken kimin yaptığını söylemeyiz; İngilizce passive tam olarak budur: “This house was built in 1990.”",
        table: {
          head: ["Active", "Passive"],
          rows: [
            ["Someone cleans the office every day.", "The office is cleaned every day."],
            ["They built this bridge in 1973.", "This bridge was built in 1973."],
            ["Orhan Pamuk wrote this book.", "This book was written by Orhan Pamuk."],
          ],
        },
        examples: [
          { en: "English is spoken all over the world.", tr: "İngilizce dünyanın her yerinde konuşulur." },
          { en: "My bike was stolen last night.", tr: "Bisikletim dün gece çalındı." },
          { en: "The letters are delivered at ten.", tr: "Mektuplar saat onda dağıtılır." },
        ],
      },
      {
        heading: "Present Simple Passive: am / is / are + V3",
        text: "Genel gerçekler, düzenli olarak yapılan işler ve süreçler için kullanılır. be fiili öznenin tekil ya da çoğul olmasına göre değişir.",
        table: {
          head: ["", "Olumlu", "Olumsuz", "Soru"],
          rows: [
            ["Tekil", "It is made in Italy.", "It isn't made in Italy.", "Is it made in Italy?"],
            ["Çoğul", "They are made in Italy.", "They aren't made in Italy.", "Are they made in Italy?"],
          ],
        },
        examples: [
          { en: "Coffee is grown in Brazil.", tr: "Brezilya'da kahve yetiştirilir." },
          { en: "These phones are made in China.", tr: "Bu telefonlar Çin'de üretiliyor." },
          { en: "Breakfast is served from 7 to 10.", tr: "Kahvaltı 7'den 10'a kadar servis edilir." },
          { en: "Is service included in the bill?", tr: "Servis ücreti hesaba dahil mi?" },
        ],
        tip: "Passive cümlede fiil her zaman V3'tür; zamanı be fiili gösterir (is → şimdi, was → geçmiş).",
      },
      {
        heading: "Past Simple Passive: was / were + V3",
        text: "Geçmişte olan bir olayı, yapanı önemsemeden anlatırken kullanılır. Tekil öznelerle was, çoğul öznelerle were gelir.",
        table: {
          head: ["", "Olumlu", "Olumsuz", "Soru"],
          rows: [
            ["Tekil", "It was built in 1900.", "It wasn't built in 1900.", "When was it built?"],
            ["Çoğul", "They were invited.", "They weren't invited.", "Were they invited?"],
          ],
        },
        examples: [
          { en: "The Galata Tower was built in the 14th century.", tr: "Galata Kulesi 14. yüzyılda inşa edildi." },
          { en: "We were invited to the wedding.", tr: "Düğüne davet edildik." },
          { en: "The meeting was cancelled because of the snow.", tr: "Toplantı kar yüzünden iptal edildi." },
          { en: "Were you born in Izmir?", tr: "İzmir'de mi doğdun?" },
        ],
        tip: "“Doğmak” İngilizcede passive'dir: “I was born in 1995.” (I born ✗, I am born ✗).",
      },
      {
        heading: "by ile yapanı belirtmek",
        text: "Eylemi kimin yaptığı önemliyse veya yeni bilgi ise “by” ile ekleriz. Yapan kişi belli değilse, önemsizse ya da açıksa (people, someone, they) by kullanılmaz.",
        examples: [
          { en: "Hamlet was written by Shakespeare.", tr: "Hamlet, Shakespeare tarafından yazıldı." },
          { en: "The Mona Lisa was painted by Leonardo da Vinci.", tr: "Mona Lisa, Leonardo da Vinci tarafından yapıldı." },
          { en: "The thief was caught.", tr: "Hırsız yakalandı. (“by the police” eklemeye gerek yok, zaten belli.)" },
          { en: "This song is sung by children all over Turkey.", tr: "Bu şarkı Türkiye'nin her yerinde çocuklar tarafından söylenir." },
        ],
      },
    ],
    mistakes: [
      { wrong: "This car made in Germany.", right: "This car is made in Germany. / This car was made in Germany.", note: "Passive cümlede be fiili unutulmamalı." },
      { wrong: "I born in 1998.", right: "I was born in 1998.", note: "“Doğmak” passive yapıyla söylenir: was / were born." },
      { wrong: "The house was build in 2005.", right: "The house was built in 2005.", note: "Passive'de fiil V3 olmalı (build → built)." },
      { wrong: "The windows was cleaned yesterday.", right: "The windows were cleaned yesterday.", note: "Çoğul özneyle were kullanılır." },
      { wrong: "The book was written from Elif Şafak.", right: "The book was written by Elif Şafak.", note: "Yapanı belirtmek için “from” değil “by” kullanılır." },
    ],
    questions: [
      { type: "choice", prompt: "Rice ___ in many Asian countries.", options: ["grows", "is grown", "was grow", "are grown"], answer: "is grown", explanation: "Genel gerçek, edilgen: is + V3." },
      { type: "choice", prompt: "The Pyramids ___ thousands of years ago.", options: ["are built", "were built", "built", "was built"], answer: "were built", explanation: "Geçmiş + çoğul özne: were + V3." },
      { type: "choice", prompt: "My wallet ___ on the bus yesterday.", options: ["stole", "is stolen", "was stolen", "were stolen"], answer: "was stolen", explanation: "Geçmiş + tekil özne: was + V3." },
      { type: "choice", prompt: "This novel was written ___ Sabahattin Ali.", options: ["from", "by", "with", "of"], answer: "by", explanation: "Yapanı belirtmek için by." },
      { type: "choice", prompt: "Where ___ you born?", options: ["did", "are", "were", "was"], answer: "were", explanation: "born passive'dir; you ile were." },
      { type: "choice", prompt: "Hangisi doğrudur?", options: ["The emails are send every Monday.", "The emails sent every Monday.", "The emails are sent every Monday.", "The emails is sent every Monday."], answer: "The emails are sent every Monday.", explanation: "Çoğul özne + are + V3 (sent)." },
      { type: "fill", prompt: "The museum ___ (open) in 2010.", answers: ["was opened"], tr: "Müze 2010’da açıldı.", form: true, explanation: "Geçmiş, edilgen: was opened." },
      { type: "fill", prompt: "Spanish ___ (speak) in Mexico.", answers: ["is spoken"], tr: "Meksika’da İspanyolca konuşulur.", form: true, explanation: "Genel gerçek: is spoken." },
      { type: "fill", prompt: "We ___ (not / tell) about the changes.", answers: ["weren't told", "were not told"], tr: "Değişiklikler bize söylenmedi.", form: true, explanation: "Geçmiş, olumsuz edilgen: weren't told." },
      { type: "order", prompt: "Bu köprü 1973'te inşa edildi.", words: ["This", "bridge", "was", "built", "in", "1973"], explanation: "was + V3." },
      { type: "order", prompt: "Bu ayakkabılar İtalya'da üretilir.", words: ["These", "shoes", "are", "made", "in", "Italy"], explanation: "are + V3." },
      { type: "order", prompt: "Partiye davet edildin mi?", words: ["Were", "you", "invited", "to", "the", "party"], explanation: "Soru: Were + özne + V3." },
    ],
  },

  // ───────────── Modals of possibility ─────────────
  {
    id: "modals-possibility",
    level: "B1",
    title: "Olasılık: May / Might / Could",
    titleEn: "May / Might / Could (possibility)",
    summary: "Bir şeyin olabileceğini ama emin olmadığımızı söylemek için may, might veya could + V1 kullanırız.",
    keyPoints: [
      "may / might / could + V1 = olabilir, belki ...",
      "Olumsuz: may not / might not = olmayabilir.",
      "couldn't = kesinlikle olamaz (olasılık değil, imkânsızlık).",
      "Şimdi devam eden olasılık: might be + -ing.",
      "Eminsek: must (kesin öyle) / can't (kesin değil).",
    ],
    sections: [
      {
        heading: "Yapı ve anlam",
        text: "may, might ve could modal fiillerdir: bütün öznelerle aynı kalır, -s almaz, arkasından yalın fiil gelir. Türkçedeki “-ebilir” veya “belki ...” anlamını verir. Olasılık anlamında üçü de birbirine çok yakındır; might biraz daha düşük ihtimal gibi algılanabilir.",
        table: {
          head: ["Modal", "Anlam", "Örnek"],
          rows: [
            ["may", "olabilir (yaklaşık %50)", "It may rain later."],
            ["might", "olabilir, belki (biraz daha az emin)", "She might be at home."],
            ["could", "olabilir (bir ihtimal)", "The keys could be in the car."],
          ],
        },
        examples: [
          { en: "It might snow tonight.", tr: "Bu gece kar yağabilir." },
          { en: "I may be late tomorrow.", tr: "Yarın geç kalabilirim." },
          { en: "Don't touch that. It could be dangerous.", tr: "Ona dokunma. Tehlikeli olabilir." },
          { en: "We might go to Bodrum this summer.", tr: "Bu yaz belki Bodrum'a gideriz." },
        ],
        tip: "“maybe” bir zarftır ve cümle başına gelir: “Maybe I'll come.” = “I might come.” İkisi aynı anlamdadır, ama “I maybe come” yanlıştır.",
      },
      {
        heading: "Olumsuz: may not / might not",
        text: "“may not” ve “might not” (mightn't) “olmayabilir” anlamına gelir. Dikkat: “could not” olasılık anlamında kullanılmaz; “couldn't” bir şeyin imkânsız olduğunu söyler.",
        table: {
          head: ["Cümle", "Anlam"],
          rows: [
            ["He might not come.", "Gelmeyebilir."],
            ["It may not be true.", "Doğru olmayabilir."],
            ["It couldn't be true.", "Doğru olamaz. (imkânsız)"],
          ],
        },
        examples: [
          { en: "I might not have time to call you.", tr: "Seni aramaya vaktim olmayabilir." },
          { en: "She may not know the answer.", tr: "Cevabı bilmiyor olabilir." },
          { en: "The shop might not be open on Sunday.", tr: "Dükkân pazar günü açık olmayabilir." },
        ],
      },
      {
        heading: "Şimdi olan olasılıklar: might be + -ing",
        text: "Birinin şu anda ne yaptığını tahmin ederken may / might / could + be + -ing kullanılır.",
        examples: [
          { en: "She isn't answering. She might be driving.", tr: "Cevap vermiyor. Araba kullanıyor olabilir." },
          { en: "Don't call now. They may be sleeping.", tr: "Şimdi arama. Uyuyor olabilirler." },
          { en: "He could be working late tonight.", tr: "Bu akşam geç saate kadar çalışıyor olabilir." },
        ],
      },
      {
        heading: "Kesinlik derecesi: must / may / can't",
        text: "Tahminimizden ne kadar emin olduğumuzu modal seçimiyle gösteririz. “must” mantıksal bir çıkarımla “kesin öyle”, “can't” ise “kesin öyle değil” anlamı verir.",
        table: {
          head: ["Emin olma", "Modal", "Örnek"],
          rows: [
            ["%95 evet", "must", "He must be tired. He worked all day."],
            ["%50", "may / might / could", "He might be tired."],
            ["%95 hayır", "can't / couldn't", "He can't be tired. He slept all day."],
          ],
        },
        examples: [
          { en: "You must be hungry after that long trip.", tr: "O uzun yolculuktan sonra aç olmalısın." },
          { en: "That can't be Ali. He's in Germany.", tr: "O Ali olamaz. Almanya'da." },
          { en: "That might be Ali. He said he'd come.", tr: "O Ali olabilir. Geleceğini söylemişti." },
        ],
        tip: "“İmkânsız” anlamında “mustn't” değil “can't” kullanılır: “It can't be true.”",
      },
    ],
    mistakes: [
      { wrong: "It might rains tomorrow.", right: "It might rain tomorrow.", note: "Modal fiillerden sonra yalın fiil gelir; -s eklenmez." },
      { wrong: "She mights come.", right: "She might come.", note: "Modal fiiller -s almaz." },
      { wrong: "I maybe go to the party.", right: "I might go to the party. / Maybe I'll go to the party.", note: "maybe bir zarftır, fiil yerine kullanılamaz." },
      { wrong: "He might to be at work.", right: "He might be at work.", note: "Modal fiilden sonra to gelmez." },
      { wrong: "That mustn't be true.", right: "That can't be true.", note: "Mantıksal imkânsızlık için can't kullanılır; mustn't yasak bildirir." },
    ],
    questions: [
      { type: "choice", prompt: "Take an umbrella. It ___ rain later.", options: ["might", "must", "can't", "mights"], answer: "might", explanation: "Emin değiliz, ihtimal var: might." },
      { type: "choice", prompt: "She isn't in the office. She ___ be at lunch.", options: ["may", "can't", "mustn't", "shall"], answer: "may", explanation: "Bir ihtimal: may." },
      { type: "choice", prompt: "That ___ be Murat. He's on holiday in Spain.", options: ["might", "can't", "may", "could"], answer: "can't", explanation: "İmkânsız (İspanya'da): can't." },
      { type: "choice", prompt: "I'm not sure, but I ___ go to the concert.", options: ["might", "might to", "maybe", "may to"], answer: "might", explanation: "might + V1; to gelmez." },
      { type: "choice", prompt: "“Where's Selin?” — “I don't know. She ___ in the garden.”", options: ["might be", "might is", "must to be", "maybe is"], answer: "might be", explanation: "Tahmin: might + be." },
      { type: "choice", prompt: "Hangisi “Gelmeyebilir” anlamındadır?", options: ["He couldn't come.", "He might not come.", "He can't come.", "He mustn't come."], answer: "He might not come.", explanation: "might not = olmayabilir; couldn't / can't / mustn't farklı anlamlar verir." },
      { type: "fill", prompt: "Don't wait for me. I ___ be late. (olabilir)", answers: ["might", "may", "could"], tr: "Beni bekleme. Geç kalabilirim.", explanation: "Olasılık: might / may / could." },
      { type: "fill", prompt: "He's not answering. He might ___ sleeping.", answers: ["be"], tr: "Cevap vermiyor. Uyuyor olabilir.", explanation: "Şu an olan olasılık: might be + -ing." },
      { type: "fill", prompt: "You've been working for ten hours. You ___ be exhausted! (kesin)", answers: ["must"], tr: "On saattir çalışıyorsun. Çok yorgun olmalısın!", explanation: "Mantıksal kesinlik: must." },
      { type: "order", prompt: "Bu akşam belki dışarı çıkarız.", words: ["We", "might", "go", "out", "this", "evening"], explanation: "might + V1." },
      { type: "order", prompt: "Bu doğru olmayabilir.", words: ["This", "may", "not", "be", "true"], explanation: "may not + be." },
      { type: "order", prompt: "Anahtarlar arabada olabilir.", words: ["The", "keys", "could", "be", "in", "the", "car"], explanation: "could + be." },
    ],
  },

  // ───────────── Quantifiers ─────────────
  {
    id: "quantifiers",
    level: "B1",
    title: "Miktar Bildiren Sözcükler",
    titleEn: "Few / A few / Little / A little / Enough / Plenty of",
    summary: "Sayılabilen isimlerle few / a few, sayılamayan isimlerle little / a little kullanılır; enough yeterliliği, plenty of bolluğu anlatır.",
    keyPoints: [
      "a few + sayılabilen çoğul = birkaç (olumlu, yeterli).",
      "few + sayılabilen çoğul = çok az, neredeyse hiç (olumsuz).",
      "a little / little + sayılamayan = biraz / çok az.",
      "enough: isimden ÖNCE (enough money), sıfattan SONRA (old enough).",
      "plenty of = bol bol, fazlasıyla (her iki tür isimle).",
    ],
    sections: [
      {
        heading: "few / a few (sayılabilen)",
        text: "Sayılabilen çoğul isimlerle (friends, books, people) few ve a few kullanılır. Aradaki tek fark “a” kelimesidir ama anlam çok değişir. “a few” olumlu bir bakış açısıdır: “birkaç tane var, idare eder”. “few” olumsuzdur: “çok az var, yetersiz”.",
        table: {
          head: ["İfade", "Anlam", "Örnek"],
          rows: [
            ["a few", "birkaç (yeterli)", "I have a few friends here. (İyi, yalnız değilim.)"],
            ["few", "çok az, neredeyse hiç", "I have few friends here. (Kötü, yalnızım.)"],
          ],
        },
        examples: [
          { en: "I've got a few questions for you.", tr: "Sana birkaç sorum var." },
          { en: "Few people came to the meeting.", tr: "Toplantıya çok az kişi geldi." },
          { en: "We stayed in Rome for a few days.", tr: "Roma'da birkaç gün kaldık." },
          { en: "Very few students passed the exam.", tr: "Sınavı çok az öğrenci geçti." },
        ],
      },
      {
        heading: "little / a little (sayılamayan)",
        text: "Sayılamayan isimlerle (water, time, money, information) little ve a little kullanılır. Mantık aynıdır: “a little” = biraz (yeterli, olumlu); “little” = çok az (yetersiz, olumsuz).",
        table: {
          head: ["İfade", "Anlam", "Örnek"],
          rows: [
            ["a little", "biraz (yeterli)", "There's a little milk left. (Kahveye yeter.)"],
            ["little", "çok az, neredeyse hiç", "There's little milk left. (Yetmez.)"],
          ],
        },
        examples: [
          { en: "Could I have a little sugar, please?", tr: "Biraz şeker alabilir miyim, lütfen?" },
          { en: "We have little time, so let's hurry.", tr: "Çok az vaktimiz var, acele edelim." },
          { en: "She speaks a little German.", tr: "Biraz Almanca konuşuyor." },
          { en: "There's very little hope now.", tr: "Artık çok az umut var." },
        ],
        tip: "Günlük konuşmada “few / little” yerine genelde “not many / not much” denir: “I don't have many friends.”, “There isn't much time.”",
      },
      {
        heading: "enough",
        text: "“enough” “yeterli, yeterince” demektir. Konumu önemlidir: isimden ÖNCE, sıfat ve zarftan SONRA gelir. Arkasından “to + V1” veya “for + isim” gelebilir.",
        table: {
          head: ["Yapı", "Örnek", "Türkçe"],
          rows: [
            ["enough + isim", "We have enough chairs.", "Yeterince sandalyemiz var."],
            ["sıfat + enough", "He isn't old enough to drive.", "Araba sürecek yaşta değil."],
            ["zarf + enough", "You're not speaking loudly enough.", "Yeterince yüksek sesle konuşmuyorsun."],
          ],
        },
        examples: [
          { en: "I don't have enough money to buy a car.", tr: "Araba alacak kadar param yok." },
          { en: "Is the room big enough for six people?", tr: "Oda altı kişi için yeterince büyük mü?" },
          { en: "Have you had enough to eat?", tr: "Yeterince yedin mi?" },
          { en: "She didn't study hard enough.", tr: "Yeterince sıkı çalışmadı." },
        ],
        tip: "“enough big” yanlıştır; sıfattan sonra gelir: “big enough”.",
      },
      {
        heading: "plenty of / too many / too much",
        text: "“plenty of” “bol bol, fazlasıyla (ve bu iyi)” demektir; sayılabilen ve sayılamayan isimlerle kullanılır. “too many / too much” ise “gereğinden fazla (ve bu kötü)” anlamı verir.",
        table: {
          head: ["İfade", "İsim türü", "Örnek"],
          rows: [
            ["plenty of", "her ikisi", "There's plenty of food. / We have plenty of chairs."],
            ["too many", "sayılabilen", "There are too many cars in the city."],
            ["too much", "sayılamayan", "I drank too much coffee."],
          ],
        },
        examples: [
          { en: "Don't worry, we've got plenty of time.", tr: "Merak etme, bolca vaktimiz var." },
          { en: "There are plenty of good restaurants near here.", tr: "Buraya yakın bir sürü iyi restoran var." },
          { en: "You spend too much money on clothes.", tr: "Kıyafetlere çok fazla para harcıyorsun." },
        ],
      },
    ],
    mistakes: [
      { wrong: "I have a few money.", right: "I have a little money.", note: "money sayılamaz; a little kullanılır." },
      { wrong: "There is a little people here.", right: "There are a few people here.", note: "people sayılabilen çoğuldur; a few kullanılır." },
      { wrong: "He isn't enough old to vote.", right: "He isn't old enough to vote.", note: "enough sıfattan sonra gelir." },
      { wrong: "We don't have money enough.", right: "We don't have enough money.", note: "enough isimden önce gelir." },
      { wrong: "There are plenty cars.", right: "There are plenty of cars.", note: "plenty'den sonra of gerekir." },
    ],
    questions: [
      { type: "choice", prompt: "I need ___ minutes to get ready.", options: ["a little", "a few", "little", "much"], answer: "a few", explanation: "minutes sayılabilen çoğul; birkaç dakika: a few." },
      { type: "choice", prompt: "Could you give me ___ help with this box?", options: ["a few", "few", "a little", "many"], answer: "a little", explanation: "help sayılamaz; biraz: a little." },
      { type: "choice", prompt: "The film was terrible, so ___ people watched it.", options: ["few", "a few", "little", "a little"], answer: "few", explanation: "Olumsuz anlam (çok az kişi): few." },
      { type: "choice", prompt: "This coat isn't ___ for the winter.", options: ["enough warm", "warm enough", "enough warmly", "warmly enough"], answer: "warm enough", explanation: "Sıfat + enough." },
      { type: "choice", prompt: "Relax! We have ___ time before the train leaves.", options: ["plenty of", "few", "too many", "a few"], answer: "plenty of", explanation: "time sayılamaz; bol vakit: plenty of." },
      { type: "choice", prompt: "Hangisi doğrudur?", options: ["There isn't enough milk.", "There isn't milk enough.", "There isn't enough of milk.", "There aren't enough milk."], answer: "There isn't enough milk.", explanation: "enough + isim; milk sayılamaz, isn't." },
      { type: "fill", prompt: "There's ___ coffee left, so I can make one more cup. (biraz)", answers: ["a little"], tr: "Biraz kahve kalmış, bir fincan daha yapabilirim.", explanation: "Sayılamaz + olumlu anlam: a little." },
      { type: "fill", prompt: "He has very ___ patience. He gets angry quickly.", answers: ["little"], tr: "Sabrı çok az. Çabuk sinirlenir.", explanation: "Sayılamaz + olumsuz anlam: very little." },
      { type: "fill", prompt: "We don't have ___ chairs for all the guests.", answers: ["enough"], tr: "Bütün misafirlere yetecek kadar sandalyemiz yok.", explanation: "Yeterli: enough + isim." },
      { type: "order", prompt: "Bu yaz birkaç kitap okudum.", words: ["I", "read", "a", "few", "books", "this", "summer"], explanation: "a few + sayılabilen çoğul." },
      { type: "order", prompt: "Yeterince yaşlı değil.", words: ["He", "isn't", "old", "enough"], explanation: "Sıfat + enough." },
      { type: "order", prompt: "Buzdolabında bol yiyecek var.", words: ["There's", "plenty", "of", "food", "in", "the", "fridge"], explanation: "plenty of + isim." },
    ],
  },

  // ───────────── Reflexive Pronouns ─────────────
  {
    id: "reflexive-pronouns",
    level: "B1",
    title: "Dönüşlü Zamirler ve Each Other",
    titleEn: "Reflexive Pronouns (myself...) & each other",
    summary: "Eylemi yapan ve eylemden etkilenen aynı kişiyse myself, yourself gibi dönüşlü zamirler; karşılıklı eylemlerde each other kullanılır.",
    keyPoints: [
      "myself, yourself, himself, herself, itself, ourselves, yourselves, themselves.",
      "Özne ve nesne aynı kişiyse: I cut myself.",
      "Vurgu için: I did it myself (kendim yaptım).",
      "by myself = tek başıma, yardımsız.",
      "each other = birbirini (karşılıklı): They love each other.",
    ],
    sections: [
      {
        heading: "Dönüşlü zamirler",
        text: "Türkçedeki “kendi(m)” sözcüğünün karşılığıdır. Tekil öznelerde -self, çoğul öznelerde -selves eki alır.",
        table: {
          head: ["Özne", "Dönüşlü zamir", "Türkçe"],
          rows: [
            ["I", "myself", "kendim"],
            ["you (tekil)", "yourself", "kendin"],
            ["he", "himself", "kendisi (erkek)"],
            ["she", "herself", "kendisi (kadın)"],
            ["it", "itself", "kendisi (nesne, hayvan)"],
            ["we", "ourselves", "kendimiz"],
            ["you (çoğul)", "yourselves", "kendiniz"],
            ["they", "themselves", "kendileri"],
          ],
        },
        examples: [
          { en: "I cut myself while I was cooking.", tr: "Yemek yaparken elimi kestim." },
          { en: "She looked at herself in the mirror.", tr: "Aynada kendine baktı." },
          { en: "Help yourself to some cake!", tr: "Pastadan buyrun, alın!" },
          { en: "Did you enjoy yourselves at the party?", tr: "Partide eğlendiniz mi?" },
        ],
        tip: "“hisself” ve “theirselves” diye kelimeler yoktur; doğrusu himself ve themselves.",
      },
      {
        heading: "Ne zaman kullanılır?",
        text: "Özne ile nesne aynı kişiyse dönüşlü zamir kullanılır. Türkçede bazen -ın / -ıl gibi dönüşlülük ekleriyle anlatırız (yıkanmak, hazırlanmak); bunların bir kısmı İngilizcede dönüşlü zamir almaz: wash, shave, dress, relax, feel, concentrate, meet genelde zamirsiz kullanılır.",
        table: {
          head: ["Dönüşlü zamir alır", "Genelde almaz"],
          rows: [
            ["enjoy yourself, hurt yourself, introduce yourself", "wash, shave, get dressed"],
            ["teach yourself, blame yourself, look after yourself", "relax, feel, concentrate, meet"],
          ],
        },
        examples: [
          { en: "Let me introduce myself. I'm Deniz.", tr: "Kendimi tanıtayım. Ben Deniz." },
          { en: "Be careful! You'll hurt yourself.", tr: "Dikkat et! Kendine zarar vereceksin." },
          { en: "I got up, washed and got dressed.", tr: "Kalktım, yıkandım ve giyindim." },
          { en: "Just relax and enjoy the music.", tr: "Rahatla ve müziğin tadını çıkar." },
        ],
      },
      {
        heading: "Vurgu ve by myself",
        text: "Dönüşlü zamir “başkası değil, bizzat ben” vurgusu için de kullanılır. “by myself / by yourself” ise “tek başına, yalnız, yardımsız” anlamındadır (= on my own).",
        examples: [
          { en: "I painted the house myself.", tr: "Evi kendim boyadım." },
          { en: "The manager herself answered the phone.", tr: "Telefonu bizzat müdür açtı." },
          { en: "He lives by himself.", tr: "Tek başına yaşıyor." },
          { en: "Can you do it by yourself?", tr: "Bunu tek başına yapabilir misin?" },
        ],
      },
      {
        heading: "each other: birbirini",
        text: "“each other” karşılıklı eylemleri anlatır: A, B'ye; B de A'ya yapar. Türkçedeki “birbirini / birbirine” demektir. Dönüşlü zamirle karıştırmayın: “They looked at themselves” = herkes kendine baktı; “They looked at each other” = birbirlerine baktılar.",
        table: {
          head: ["Cümle", "Anlam"],
          rows: [
            ["They blamed themselves.", "Kendilerini suçladılar."],
            ["They blamed each other.", "Birbirlerini suçladılar."],
          ],
        },
        examples: [
          { en: "Ali and Zeynep love each other.", tr: "Ali ile Zeynep birbirlerini seviyor." },
          { en: "We've known each other since school.", tr: "Okuldan beri birbirimizi tanıyoruz." },
          { en: "They don't talk to each other any more.", tr: "Artık birbirleriyle konuşmuyorlar." },
        ],
        tip: "“one another” da aynı anlama gelir ama daha resmidir.",
      },
    ],
    mistakes: [
      { wrong: "He hurt hisself.", right: "He hurt himself.", note: "Doğru biçim himself'tir." },
      { wrong: "I washed myself and dressed myself.", right: "I washed and got dressed.", note: "wash ve dress genellikle dönüşlü zamir almaz." },
      { wrong: "We met ourselves at the station.", right: "We met at the station.", note: "Karşılıklı buluşma için zamir gerekmez; gerekiyorsa each other kullanılır." },
      { wrong: "They love themselves.", right: "They love each other.", note: "“Birbirlerini seviyorlar” demek istiyorsak each other kullanılır; themselves “kendilerini” demektir." },
      { wrong: "I feel myself tired.", right: "I feel tired.", note: "feel fiili dönüşlü zamir almaz." },
    ],
    questions: [
      { type: "choice", prompt: "She taught ___ to play the guitar.", options: ["her", "herself", "hers", "himself"], answer: "herself", explanation: "Özne ve nesne aynı kişi (she): herself." },
      { type: "choice", prompt: "Did you and your friends enjoy ___ in Antalya?", options: ["yourself", "yourselves", "ourselves", "themselves"], answer: "yourselves", explanation: "Çoğul you: yourselves." },
      { type: "choice", prompt: "Emre and Can help ___ with their homework.", options: ["themselves", "each other", "himself", "theirselves"], answer: "each other", explanation: "Karşılıklı yardım: each other." },
      { type: "choice", prompt: "The children made this cake by ___.", options: ["theirselves", "themselves", "them", "each other"], answer: "themselves", explanation: "by + dönüşlü zamir: themselves." },
      { type: "choice", prompt: "Hangisi doğrudur?", options: ["I feel myself very happy.", "I feel very happy.", "I feel me very happy.", "I myself feel very happy myself."], answer: "I feel very happy.", explanation: "feel dönüşlü zamir almaz." },
      { type: "choice", prompt: "The door closed by ___.", options: ["itself", "himself", "it", "its"], answer: "itself", explanation: "Nesne için itself." },
      { type: "fill", prompt: "Be careful with that knife! Don't cut ___. (sen)", answers: ["yourself"], tr: "O bıçağa dikkat et! Kendini kesme.", explanation: "Tekil you: yourself." },
      { type: "fill", prompt: "We built this house ___. Nobody helped us.", answers: ["ourselves"], tr: "Bu evi kendimiz yaptık. Kimse yardım etmedi.", explanation: "Vurgu, we: ourselves." },
      { type: "fill", prompt: "My parents phone ___ other every day.", answers: ["each"], tr: "Annemle babam birbirlerini her gün telefonla ararlar.", explanation: "Birbirlerini: each other." },
      { type: "order", prompt: "Kendimi tanıtayım.", words: ["Let", "me", "introduce", "myself"], explanation: "introduce + myself." },
      { type: "order", prompt: "Yıllardır birbirimizi tanıyoruz.", words: ["We", "have", "known", "each", "other", "for", "years"], explanation: "each other + Present Perfect." },
      { type: "order", prompt: "Tek başına yaşıyor.", words: ["She", "lives", "by", "herself"], explanation: "by herself = tek başına." },
    ],
  },
]

export default B1_3
