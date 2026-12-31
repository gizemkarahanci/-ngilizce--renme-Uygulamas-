import type { GrammarTopic } from '../../types'

const A2_3: GrammarTopic[] = [
  // ───────────── 11. Must / Have to ─────────────
  {
    id: "must-have-to",
    level: "A2",
    title: "Zorunluluk ve Yasak",
    titleEn: "Must / Have to / Don't have to / Mustn't",
    summary: "Zorunlulukları must ve have to ile, yasakları mustn't ile, gereksizliği don't have to ile anlatırız.",
    keyPoints: [
      "must / have to + yalın fiil = -meli, -mak zorunda",
      "mustn't = yasak (yapmamalısın, yapma!)",
      "don't have to = gerek yok (istersen yaparsın)",
      "Geçmiş zamanda sadece had to kullanılır",
      "he / she / it ile has to, doesn't have to",
    ],
    sections: [
      {
        heading: "must ve have to: zorunluluk",
        text: "İkisi de “-meli / -malı, -mak zorunda” anlamı verir ve arkalarından fiilin yalın hali gelir. Küçük bir fark vardır: must çoğunlukla konuşanın kendi düşündüğü zorunluluktur, have to ise dışarıdan gelen kurallardır (yasa, iş, okul). Günlük konuşmada have to daha sık kullanılır.",
        table: {
          head: ["must", "have to"],
          rows: [
            ["I / You / He / She / We / They must go.", "I / You / We / They have to go."],
            ["(must hiç değişmez)", "He / She / It has to go."],
            ["Kişisel karar: I must call my mum.", "Dış kural: I have to wear a uniform at work."],
          ],
        },
        examples: [
          { en: "I must study harder this year.", tr: "Bu yıl daha çok çalışmalıyım." },
          { en: "You must try this cake. It's delicious!", tr: "Bu pastayı mutlaka denemelisin. Çok lezzetli!" },
          { en: "I have to get up at six every day.", tr: "Her gün altıda kalkmak zorundayım." },
          { en: "She has to wear glasses for driving.", tr: "Araba kullanırken gözlük takmak zorunda." },
        ],
      },
      {
        heading: "mustn't ve don't have to: büyük fark!",
        text: "Olumlu halleri benzer olsa da olumsuz halleri TAMAMEN farklıdır. mustn't bir yasaktır: “yapmamalısın, yapma”. don't have to ise zorunluluğun olmadığını söyler: “yapmana gerek yok, istersen yaparsın”.",
        table: {
          head: ["Yapı", "Anlam", "Örnek"],
          rows: [
            ["mustn't", "Yasak — yapma!", "You mustn't smoke here."],
            ["don't have to", "Gerek yok — zorunlu değil", "You don't have to come."],
            ["doesn't have to", "Gerek yok (he / she / it)", "He doesn't have to work on Sundays."],
          ],
        },
        examples: [
          { en: "You mustn't use your phone during the exam.", tr: "Sınav sırasında telefonunu kullanmamalısın. (yasak)" },
          { en: "You don't have to bring anything. We have everything.", tr: "Bir şey getirmene gerek yok. Her şeyimiz var." },
          { en: "We mustn't be late for the flight.", tr: "Uçağa geç kalmamalıyız." },
          { en: "She doesn't have to wear a uniform at her school.", tr: "Okulunda üniforma giymek zorunda değil." },
        ],
        tip: "Kolay hatırlamak için: mustn't = KIRMIZI ışık (yasak), don't have to = serbest (sen bilirsin).",
      },
      {
        heading: "Soru cümlesi",
        text: "have to ile soru yaparken do / does kullanılır: Do you have to...? Must ile soru (Must I...?) dilbilgisel olarak doğrudur ama resmî ve eski duyulur; günlük dilde have to tercih edilir.",
        table: {
          head: ["Soru", "Kısa cevap"],
          rows: [
            ["Do you have to work tomorrow?", "Yes, I do. / No, I don't."],
            ["Does he have to pay?", "Yes, he does. / No, he doesn't."],
            ["What time do we have to leave?", "—"],
          ],
        },
        examples: [
          { en: "Do you have to work on Saturdays?", tr: "Cumartesileri çalışmak zorunda mısın?" },
          { en: "Does she have to take the exam again?", tr: "Sınava tekrar girmek zorunda mı?" },
          { en: "What time do we have to be at the airport?", tr: "Havalimanında saat kaçta olmamız gerekiyor?" },
        ],
      },
      {
        heading: "Geçmiş zaman: had to",
        text: "must'ın geçmiş hali yoktur. Geçmişteki zorunlulukları anlatmak için “had to” (zorunda kaldım / zorundaydım) kullanırız. Olumsuzu “didn't have to” (gerek yoktu), sorusu “Did you have to...?” şeklindedir.",
        examples: [
          { en: "I had to work late yesterday.", tr: "Dün geç saate kadar çalışmak zorunda kaldım." },
          { en: "We had to wait for two hours at the airport.", tr: "Havalimanında iki saat beklemek zorunda kaldık." },
          { en: "I didn't have to pay for the ticket. It was free.", tr: "Bilet için para ödemem gerekmedi. Ücretsizdi." },
          { en: "Did you have to show your passport?", tr: "Pasaportunu göstermek zorunda kaldın mı?" },
        ],
        tip: "Gelecek için “will have to” kullanılır: You will have to wait. (Beklemek zorunda kalacaksın.)",
      },
    ],
    mistakes: [
      { wrong: "You must to wear a seatbelt.", right: "You must wear a seatbelt.", note: "must'tan sonra “to” gelmez; doğrudan yalın fiil gelir." },
      { wrong: "He have to go now.", right: "He has to go now.", note: "he / she / it ile “has to” kullanılır." },
      { wrong: "You mustn't come if you are busy.", right: "You don't have to come if you are busy.", note: "Gerek yok anlamı için don't have to; mustn't yasak bildirir." },
      { wrong: "I musted work yesterday.", right: "I had to work yesterday.", note: "must'ın geçmiş hali yoktur; had to kullanılır." },
      { wrong: "Does she has to pay?", right: "Does she have to pay?", note: "does ile soru yapıldığında “have” yalın kalır." },
    ],
    questions: [
      { type: "choice", prompt: "You ___ smoke in the hospital. It's forbidden.", options: ["mustn't", "don't have to", "have to"], answer: "mustn't", explanation: "Yasak olduğu için mustn't." },
      { type: "choice", prompt: "It's Sunday tomorrow, so I ___ get up early.", options: ["mustn't", "don't have to", "must"], answer: "don't have to", explanation: "Erken kalkmaya gerek yok: don't have to." },
      { type: "choice", prompt: "My father ___ work on Saturdays.", options: ["have to", "has to", "must to"], answer: "has to", explanation: "He (my father) ile has to." },
      { type: "choice", prompt: "Yesterday I ___ take the bus because my car broke down.", options: ["must", "had to", "have to"], answer: "had to", explanation: "Geçmiş zorunluluk: had to." },
      { type: "choice", prompt: "___ you have to wear a uniform at school?", options: ["Do", "Are", "Must"], answer: "Do", explanation: "have to ile soru: Do you have to...?" },
      { type: "choice", prompt: "“You don't have to pay.” ne demek?", options: ["Ödemen yasak.", "Ödemene gerek yok.", "Ödemek zorundasın."], answer: "Ödemene gerek yok.", explanation: "don't have to = gerek yok, zorunlu değil." },
      { type: "fill", prompt: "Students ___ use their phones in the exam. It's not allowed.", answers: ["mustn't", "must not"], tr: "Öğrenciler sınavda telefonlarını kullanmamalı. Bu yasak.", explanation: "İzin verilmiyor, yani yasak: mustn't." },
      { type: "fill", prompt: "She ___ (not) have to cook tonight. They're eating out.", answers: ["doesn't", "does not"], tr: "Bu akşam yemek yapmasına gerek yok. Dışarıda yiyorlar.", form: true, hint: "olumsuz", explanation: "She ile olumsuz: doesn't have to." },
      { type: "fill", prompt: "We had ___ wait for an hour.", answers: ["to"], tr: "Bir saat beklemek zorunda kaldık.", explanation: "Kalıp: had to + yalın fiil." },
      { type: "order", prompt: "Her gün erken kalkmak zorundayım.", words: ["I", "have", "to", "get", "up", "early", "every", "day"], explanation: "Özne + have to + yalın fiil." },
      { type: "order", prompt: "Burada park etmemelisin.", words: ["You", "mustn't", "park", "here"], explanation: "Yasak: mustn't + yalın fiil." },
      { type: "order", prompt: "Bilet almana gerek yok.", words: ["You", "don't", "have", "to", "buy", "a", "ticket"], explanation: "Gerek yok: don't have to." },
    ],
  },

  // ───────────── 12. Should ─────────────
  {
    id: "should",
    level: "A2",
    title: "Tavsiye Vermek: Should",
    titleEn: "Should / Shouldn't (advice)",
    summary: "Tavsiye vermek, fikir belirtmek ve doğru olanı söylemek için should / shouldn't + yalın fiil kullanırız.",
    keyPoints: [
      "should + yalın fiil = -meli / -malı (tavsiye)",
      "shouldn't = -memeli / -mamalı",
      "Tüm öznelerde aynı: I should, she should",
      "Tavsiye istemek: What should I do? / Should I...?",
      "must'tan daha yumuşaktır; zorunluluk değil, öneridir",
    ],
    sections: [
      {
        heading: "should ile tavsiye",
        text: "Birine tavsiye verirken ya da bir şeyin iyi / doğru olduğunu düşündüğümüzü söylerken should kullanırız. Türkçedeki “-meli / -malı” ya da “-sen iyi olur” anlamına gelir. should hiç değişmez ve arkasından yalın fiil gelir.",
        table: {
          head: ["", "Örnek"],
          rows: [
            ["Olumlu", "You should see a doctor."],
            ["Olumsuz", "You shouldn't (should not) eat so much sugar."],
            ["Soru", "Should I call him?"],
            ["Kısa cevap", "Yes, you should. / No, you shouldn't."],
          ],
        },
        examples: [
          { en: "You look tired. You should go to bed early.", tr: "Yorgun görünüyorsun. Erken yatmalısın." },
          { en: "You should visit Cappadocia. It's amazing.", tr: "Kapadokya'yı ziyaret etmelisin. Muhteşem bir yer." },
          { en: "He should drink more water.", tr: "Daha çok su içmeli." },
          { en: "We should leave now, or we'll be late.", tr: "Şimdi çıkmalıyız, yoksa geç kalacağız." },
        ],
      },
      {
        heading: "shouldn't: yapmasan iyi olur",
        text: "Bir şeyin iyi bir fikir olmadığını söylemek için shouldn't kullanırız. Yasak değildir, sadece tavsiyedir.",
        examples: [
          { en: "You shouldn't work so hard.", tr: "Bu kadar çok çalışmamalısın." },
          { en: "Children shouldn't watch TV all day.", tr: "Çocuklar bütün gün televizyon izlememeli." },
          { en: "You shouldn't drive when you're tired.", tr: "Yorgunken araba kullanmamalısın." },
          { en: "We shouldn't spend all our money.", tr: "Bütün paramızı harcamamalıyız." },
        ],
        tip: "should = tavsiye (öneri), must = güçlü zorunluluk. “You should wear a coat.” (Mont giysen iyi olur.) ile “You must wear a helmet.” (Kask takmak zorundasın.) arasındaki farka dikkat et.",
      },
      {
        heading: "Tavsiye istemek",
        text: "Birinden fikir veya tavsiye isterken “Should I...?” ya da “What / Where / Which ... should I...?” kalıplarını kullanırız.",
        examples: [
          { en: "What should I do?", tr: "Ne yapmalıyım?" },
          { en: "Should I take an umbrella?", tr: "Şemsiye almalı mıyım?" },
          { en: "Which dress should I wear tonight?", tr: "Bu akşam hangi elbiseyi giymeliyim?" },
          { en: "Where should we go for dinner?", tr: "Akşam yemeğine nereye gitmeliyiz?" },
        ],
      },
      {
        heading: "Fikir belirtmek: I think / I don't think",
        text: "Tavsiyeyi daha kibar yapmak için “I think you should...” deriz. Olumsuz tavsiyede “I think you shouldn't” yerine “I don't think you should...” çok daha doğaldır.",
        examples: [
          { en: "I think you should apologise to her.", tr: "Bence ondan özür dilemelisin." },
          { en: "I don't think you should buy that car.", tr: "Bence o arabayı almamalısın." },
          { en: "Do you think I should tell him the truth?", tr: "Sence ona gerçeği söylemeli miyim?" },
        ],
        tip: "Tavsiye vermenin başka bir kibar yolu: “Why don't you...?” (Neden ... yapmıyorsun?) Why don't you take a break? (Biraz mola versene?)",
      },
    ],
    mistakes: [
      { wrong: "You should to see a doctor.", right: "You should see a doctor.", note: "should'dan sonra “to” gelmez." },
      { wrong: "She shoulds study more.", right: "She should study more.", note: "should hiçbir öznede -s almaz." },
      { wrong: "Do I should call her?", right: "Should I call her?", note: "Soru yaparken should başa gelir; do kullanılmaz." },
      { wrong: "I think you shouldn't go.", right: "I don't think you should go.", note: "Olumsuz fikir belirtirken olumsuzluk “think” kısmına gelir." },
    ],
    questions: [
      { type: "choice", prompt: "You have a bad cough. You ___ see a doctor.", options: ["should", "shouldn't", "should to"], answer: "should", explanation: "Tavsiye: should + yalın fiil." },
      { type: "choice", prompt: "You ___ eat so much fast food. It's unhealthy.", options: ["should", "shouldn't", "don't should"], answer: "shouldn't", explanation: "Olumsuz tavsiye: shouldn't." },
      { type: "choice", prompt: "___ I bring anything to the party?", options: ["Do", "Should", "Am"], answer: "Should", explanation: "Tavsiye sorusu: Should I...?" },
      { type: "choice", prompt: "He should ___ more vegetables.", options: ["eats", "eat", "to eat"], answer: "eat", explanation: "should'dan sonra yalın fiil gelir." },
      { type: "choice", prompt: "Hangisi en doğal?", options: ["I don't think you should go.", "I think you shouldn't to go.", "I don't think you should to go."], answer: "I don't think you should go.", explanation: "Olumsuz fikir: I don't think + should + yalın fiil." },
      { type: "choice", prompt: "“You should wear a coat.” ne demek?", options: ["Mont giymek zorundasın.", "Mont giysen iyi olur.", "Mont giymemelisin."], answer: "Mont giysen iyi olur.", explanation: "should tavsiye bildirir, zorunluluk değil." },
      { type: "fill", prompt: "What ___ I do? I've lost my passport.", answers: ["should"], tr: "Ne yapmalıyım? Pasaportumu kaybettim.", explanation: "Tavsiye istemek: What should I do?" },
      { type: "fill", prompt: "You ___ (not) drink coffee before bed.", answers: ["shouldn't", "should not"], tr: "Yatmadan önce kahve içmemelisin.", form: true, hint: "olumsuz", explanation: "Olumsuz tavsiye: shouldn't." },
      { type: "fill", prompt: "I don't think you ___ buy that phone. It's too expensive.", answers: ["should"], tr: "Bence o telefonu almamalısın. Çok pahalı.", explanation: "I don't think + should." },
      { type: "order", prompt: "Daha çok su içmelisin.", words: ["You", "should", "drink", "more", "water"], explanation: "Özne + should + yalın fiil." },
      { type: "order", prompt: "Şemsiye almalı mıyım?", words: ["Should", "I", "take", "an", "umbrella"], explanation: "Soru: Should + özne + yalın fiil." },
      { type: "order", prompt: "Bence ondan özür dilemelisin.", words: ["I", "think", "you", "should", "apologise", "to", "her"], explanation: "I think + you should + fiil." },
    ],
  },

  // ───────────── 13. Could / Be able to ─────────────
  {
    id: "could-able",
    level: "A2",
    title: "Geçmişte Yetenek: Could / Be Able To",
    titleEn: "Could / Be able to (past ability)",
    summary: "Geçmişteki yetenekleri could / couldn't ile, belli bir durumda başarılan şeyleri was / were able to ile anlatırız.",
    keyPoints: [
      "could = can'in geçmişi: -ebiliyordum (genel yetenek)",
      "couldn't = -emiyordum / -emedim",
      "be able to = can ile aynı anlam; tüm zamanlarda kullanılabilir",
      "Belli bir olayda başarılan şey: was / were able to (managed to)",
      "Gelecek: will be able to (can'in gelecek hali yoktur)",
    ],
    sections: [
      {
        heading: "could: geçmişteki genel yetenek",
        text: "could, can'in geçmiş halidir. Geçmişte genel olarak yapabildiğimiz şeyleri anlatır. Türkçedeki “-ebiliyordum / -abiliyordum” anlamına gelir. could tüm öznelerde aynıdır ve yalın fiil alır.",
        table: {
          head: ["", "Şimdi (can)", "Geçmiş (could)"],
          rows: [
            ["Olumlu", "I can swim.", "I could swim when I was five."],
            ["Olumsuz", "I can't swim.", "I couldn't swim when I was a child."],
            ["Soru", "Can you swim?", "Could you swim when you were young?"],
          ],
        },
        examples: [
          { en: "I could read when I was four.", tr: "Dört yaşındayken okuyabiliyordum." },
          { en: "My grandmother could speak three languages.", tr: "Babaannem üç dil konuşabiliyordu." },
          { en: "Could you ride a bike when you were a child?", tr: "Çocukken bisiklet sürebiliyor muydun?" },
          { en: "He could run very fast when he was young.", tr: "Gençken çok hızlı koşabiliyordu." },
        ],
      },
      {
        heading: "couldn't: yapamadım / yapamıyordum",
        text: "couldn't hem genel bir yeteneğin olmadığını hem de belli bir durumda bir şeyi yapamadığımızı anlatır. Olumsuz cümlelerde couldn't her durumda kullanılabilir.",
        examples: [
          { en: "I couldn't sleep last night because of the noise.", tr: "Gürültü yüzünden dün gece uyuyamadım." },
          { en: "We couldn't find a parking space.", tr: "Park yeri bulamadık." },
          { en: "She couldn't come to the meeting.", tr: "Toplantıya gelemedi." },
          { en: "I couldn't understand what he said.", tr: "Ne dediğini anlayamadım." },
        ],
        tip: "“Could you ...?” aynı zamanda kibar bir rica kalıbıdır: Could you help me, please? (Bana yardım edebilir misiniz, lütfen?) Burada geçmiş anlamı yoktur.",
      },
      {
        heading: "be able to",
        text: "be able to, can ile aynı anlamdadır (yapabilmek), ama “be” fiili sayesinde her zamanda kullanılabilir. Özellikle can'in olmadığı yerlerde gereklidir: gelecek zaman (will be able to), present perfect veya başka bir yardımcı fiilden sonra.",
        table: {
          head: ["Zaman", "Yapı", "Örnek"],
          rows: [
            ["Şimdi", "am / is / are able to", "I'm able to work from home."],
            ["Geçmiş", "was / were able to", "She was able to fix the car."],
            ["Gelecek", "will be able to", "You'll be able to speak English soon."],
            ["Olumsuz", "wasn't / weren't able to", "We weren't able to come."],
          ],
        },
        examples: [
          { en: "I'll be able to help you tomorrow.", tr: "Yarın sana yardım edebileceğim." },
          { en: "He wasn't able to finish the race.", tr: "Yarışı bitiremedi." },
          { en: "Will you be able to come to the wedding?", tr: "Düğüne gelebilecek misin?" },
          { en: "I'd like to be able to play the guitar.", tr: "Gitar çalabilmek isterdim." },
        ],
      },
      {
        heading: "Belli bir durumda başarmak: was able to",
        text: "Önemli bir ayrıntı: Geçmişte TEK bir olayda, belli bir durumda bir şeyi başardığımızı söylerken olumlu cümlede could yerine “was / were able to” (veya managed to) kullanırız. could genel yetenek içindir.",
        table: {
          head: ["Genel yetenek (could)", "Tek olayda başarmak (was able to)"],
          rows: [
            ["I could swim well as a child.", "The sea was rough, but I was able to swim to the beach."],
            ["She could speak French.", "She was able to get tickets for the concert."],
          ],
        },
        examples: [
          { en: "The fire was big, but everyone was able to escape.", tr: "Yangın büyüktü ama herkes kaçmayı başardı." },
          { en: "After three hours, we were able to find the hotel.", tr: "Üç saat sonra oteli bulabildik." },
          { en: "I managed to finish the report on time.", tr: "Raporu zamanında bitirmeyi başardım." },
        ],
        tip: "Olumsuzda bu ayrım yoktur: “I couldn't find it.” ve “I wasn't able to find it.” ikisi de doğrudur.",
      },
    ],
    mistakes: [
      { wrong: "I could to swim when I was six.", right: "I could swim when I was six.", note: "could'dan sonra “to” gelmez." },
      { wrong: "I will can help you tomorrow.", right: "I will be able to help you tomorrow.", note: "will ile can birlikte kullanılmaz; will be able to denir." },
      { wrong: "She coulded speak English.", right: "She could speak English.", note: "could zaten geçmiş halidir; -ed almaz." },
      { wrong: "He was able speak Arabic.", right: "He was able to speak Arabic.", note: "be able kalıbında “to” unutulmamalı." },
      { wrong: "After a long search, I could find my keys.", right: "After a long search, I was able to find my keys.", note: "Tek bir olayda başarılan şey için olumlu cümlede was able to (veya managed to) kullanılır." },
    ],
    questions: [
      { type: "choice", prompt: "When I was ten, I ___ play the piano.", options: ["can", "could", "was able"], answer: "could", explanation: "Geçmişteki genel yetenek: could." },
      { type: "choice", prompt: "I ___ sleep last night. It was too hot.", options: ["couldn't", "can't", "wasn't able"], answer: "couldn't", explanation: "Geçmişte yapamamak: couldn't." },
      { type: "choice", prompt: "Don't worry. You'll ___ speak English well soon.", options: ["can", "be able to", "could"], answer: "be able to", explanation: "Gelecek zamanda will be able to kullanılır." },
      { type: "choice", prompt: "The traffic was terrible, but we ___ arrive on time.", options: ["could", "were able to", "can"], answer: "were able to", explanation: "Tek bir olayda başarılan şey: were able to." },
      { type: "choice", prompt: "___ you swim when you were a child?", options: ["Could", "Were", "Did"], answer: "Could", explanation: "Geçmişteki yetenek sorusu: Could you...?" },
      { type: "choice", prompt: "Doğru cümle hangisi?", options: ["She was able to fix the car.", "She was able fix the car.", "She could to fix the car."], answer: "She was able to fix the car.", explanation: "Kalıp: was able to + yalın fiil." },
      { type: "fill", prompt: "My grandfather ___ speak Greek. He grew up in Thessaloniki.", answers: ["could"], tr: "Dedem Yunanca konuşabilirdi. Selanik’te büyümüş.", explanation: "Geçmişteki genel yetenek: could." },
      { type: "fill", prompt: "I'm sorry, I wasn't able ___ call you yesterday.", answers: ["to"], tr: "Üzgünüm, dün seni arayamadım.", explanation: "be able to kalıbında “to” gerekir." },
      { type: "fill", prompt: "We ___ (not) find the restaurant, so we went home.", answers: ["couldn't", "could not"], tr: "Restoranı bulamadık, o yüzden eve gittik.", form: true, hint: "olumsuz", explanation: "Olumsuz geçmiş yetenek: couldn't." },
      { type: "order", prompt: "Beş yaşındayken okuyabiliyordum.", words: ["I", "could", "read", "when", "I", "was", "five"], explanation: "could + yalın fiil + when cümlesi." },
      { type: "order", prompt: "Yarın sana yardım edebileceğim.", words: ["I", "will", "be", "able", "to", "help", "you", "tomorrow"], explanation: "Gelecek: will be able to + fiil." },
      { type: "order", prompt: "Ne dediğini anlayamadım.", words: ["I", "couldn't", "understand", "what", "he", "said"], explanation: "couldn't + yalın fiil." },
    ],
  },

  // ───────────── 14. Adverbs of Manner ─────────────
  {
    id: "adverbs-manner",
    level: "A2",
    title: "Durum Zarfları",
    titleEn: "Adverbs of Manner (quickly, well, hard)",
    summary: "Bir eylemin NASIL yapıldığını anlatmak için sıfata genellikle -ly ekleyerek zarf yaparız.",
    keyPoints: [
      "Sıfat ismi niteler, zarf fiili niteler: a slow car / He drives slowly",
      "Çoğu zarf: sıfat + ly (quick → quickly)",
      "Düzensizler: good → well, fast → fast, hard → hard",
      "Zarf genellikle fiilden (veya nesneden) sonra gelir",
      "be, look, feel, sound, taste gibi fiillerden sonra sıfat kullanılır",
    ],
    sections: [
      {
        heading: "Sıfat mı, zarf mı?",
        text: "Türkçede “yavaş araba” ve “yavaş sürüyor” deriz; ikisinde de “yavaş” aynıdır. İngilizcede ise sıfat (adjective) bir ismi, zarf (adverb) bir fiili niteler. Zarflar “Nasıl?” sorusuna cevap verir: Nasıl sürüyor? → Yavaşça (slowly).",
        table: {
          head: ["Sıfat + isim", "Fiil + zarf"],
          rows: [
            ["He is a careful driver.", "He drives carefully."],
            ["She is a quiet girl.", "She speaks quietly."],
            ["It was an easy test.", "I passed the test easily."],
          ],
        },
        examples: [
          { en: "She is a slow eater. She eats slowly.", tr: "Yavaş yemek yiyen biri. Yavaş yer." },
          { en: "Please speak clearly.", tr: "Lütfen anlaşılır konuşun." },
          { en: "He closed the door quietly.", tr: "Kapıyı sessizce kapattı." },
          { en: "The children played happily in the park.", tr: "Çocuklar parkta mutlu mutlu oynadı." },
        ],
      },
      {
        heading: "Zarf yapma kuralları",
        text: "Çoğu zaman sıfata -ly ekleriz, ama birkaç yazım kuralına dikkat etmek gerekir.",
        table: {
          head: ["Kural", "Örnek"],
          rows: [
            ["Çoğu sıfat: + ly", "quick → quickly, bad → badly, careful → carefully"],
            ["Ünsüz + y: y düşer, + ily", "easy → easily, happy → happily"],
            ["-le ile bitiyorsa: e düşer, + y", "terrible → terribly, gentle → gently"],
            ["-ic ile bitiyorsa: + ally", "automatic → automatically"],
          ],
        },
        examples: [
          { en: "She sings beautifully.", tr: "Çok güzel şarkı söylüyor." },
          { en: "He did badly in the exam.", tr: "Sınavda kötü yaptı." },
          { en: "We won the match easily.", tr: "Maçı kolayca kazandık." },
          { en: "Hold the baby gently.", tr: "Bebeği nazikçe tut." },
        ],
      },
      {
        heading: "Düzensiz zarflar: well, fast, hard, late",
        text: "Bazı zarflar -ly almaz. En önemlisi good → well'dir. fast, hard, late ve early ise sıfatla aynı şekildedir.",
        table: {
          head: ["Sıfat", "Zarf", "Örnek"],
          rows: [
            ["good", "well", "She speaks English well."],
            ["fast", "fast", "He runs fast."],
            ["hard", "hard", "They work hard."],
            ["late", "late", "I got up late."],
            ["early", "early", "We arrived early."],
          ],
        },
        examples: [
          { en: "You did very well in the test.", tr: "Sınavda çok iyi yaptın." },
          { en: "My father works very hard.", tr: "Babam çok sıkı çalışır." },
          { en: "Don't drive so fast!", tr: "Bu kadar hızlı sürme!" },
          { en: "The train arrived late.", tr: "Tren geç geldi." },
        ],
        tip: "Dikkat: hardly ve lately farklı anlamlara gelir! hardly = neredeyse hiç (I hardly know him.), lately = son zamanlarda.",
      },
      {
        heading: "Zarfın yeri ve sıfat alan fiiller",
        text: "Durum zarfı genellikle fiilden sonra gelir. Fiilin bir nesnesi varsa zarf nesneden sonra gelir; fiil ile nesnenin arasına girmez. Ayrıca be, look, feel, sound, taste, smell gibi durum bildiren fiillerden sonra zarf değil SIFAT kullanılır.",
        table: {
          head: ["Doğru", "Yanlış"],
          rows: [
            ["She speaks English well.", "She speaks well English."],
            ["He opened the box carefully.", "He opened carefully the box."],
            ["You look tired.", "You look tiredly."],
            ["This soup tastes good.", "This soup tastes well."],
          ],
        },
        examples: [
          { en: "He plays the guitar very well.", tr: "Gitarı çok iyi çalıyor." },
          { en: "She read the letter quickly.", tr: "Mektubu hızlıca okudu." },
          { en: "You sound happy today.", tr: "Bugün sesin mutlu geliyor." },
          { en: "This cake smells delicious.", tr: "Bu pasta çok güzel kokuyor." },
        ],
        tip: "“I'm well.” (İyiyim.) sağlık için kullanılabilir; burada well bir sıfattır ve “sağlıklı” demektir.",
      },
    ],
    mistakes: [
      { wrong: "She speaks English very good.", right: "She speaks English very well.", note: "Fiili nitelediği için zarf gerekir: well." },
      { wrong: "He drives very careful.", right: "He drives very carefully.", note: "Fiil (drive) zarfla nitelenir: carefully." },
      { wrong: "I speak well English.", right: "I speak English well.", note: "Zarf fiil ile nesne arasına girmez; nesneden sonra gelir." },
      { wrong: "He works hardly.", right: "He works hard.", note: "hard'ın zarf hali de hard'dır. hardly “neredeyse hiç” demektir." },
      { wrong: "You look beautifully.", right: "You look beautiful.", note: "look, feel, sound gibi fiillerden sonra sıfat kullanılır." },
    ],
    questions: [
      { type: "choice", prompt: "He speaks Turkish very ___.", options: ["good", "well", "goodly"], answer: "well", explanation: "good'un zarf hali well'dir." },
      { type: "choice", prompt: "Please drive ___. The road is icy.", options: ["careful", "carefully", "carefuly"], answer: "carefully", explanation: "drive fiilini nitelediği için zarf: carefully." },
      { type: "choice", prompt: "She is a ___ runner.", options: ["quick", "quickly", "quicker"], answer: "quick", explanation: "runner bir isim; isimden önce sıfat gelir." },
      { type: "choice", prompt: "They worked ___ all day.", options: ["hardly", "hard", "harder than"], answer: "hard", explanation: "hard'ın zarf hali yine hard'dır; hardly “neredeyse hiç” demektir." },
      { type: "choice", prompt: "This pizza tastes ___!", options: ["wonderful", "wonderfully", "wonder"], answer: "wonderful", explanation: "taste gibi duyu fiillerinden sonra sıfat kullanılır." },
      { type: "choice", prompt: "Doğru cümle hangisi?", options: ["She plays the piano beautifully.", "She plays beautifully the piano.", "She beautifully the piano plays."], answer: "She plays the piano beautifully.", explanation: "Zarf nesneden sonra gelir." },
      { type: "fill", prompt: "We won the game ___ (easy).", answers: ["easily"], tr: "Maçı kolayca kazandık.", form: true, hint: "easy", explanation: "Ünsüz + y: y düşer, -ily eklenir." },
      { type: "fill", prompt: "The singer sang ___ (terrible) last night.", answers: ["terribly"], tr: "Şarkıcı dün gece berbat söyledi.", form: true, hint: "terrible", explanation: "-le ile biten sıfatlarda e düşer, y eklenir: terribly." },
      { type: "fill", prompt: "The baby is sleeping. Please talk ___ (quiet).", answers: ["quietly"], tr: "Bebek uyuyor. Lütfen sessizce konuş.", form: true, hint: "quiet", explanation: "talk fiilini nitelediği için zarf: quietly." },
      { type: "order", prompt: "İngilizceyi çok iyi konuşuyor.", words: ["She", "speaks", "English", "very", "well"], explanation: "Fiil + nesne + zarf." },
      { type: "order", prompt: "Kapıyı yavaşça açtı.", words: ["He", "opened", "the", "door", "slowly"], explanation: "Zarf nesneden sonra gelir." },
      { type: "order", prompt: "Bugün yorgun görünüyorsun.", words: ["You", "look", "tired", "today"], explanation: "look'tan sonra sıfat kullanılır." },
    ],
  },

  // ───────────── 15. Too / Enough ─────────────
  {
    id: "too-enough",
    level: "A2",
    title: "Fazla ve Yeterli: Too / Enough",
    titleEn: "Too / Enough",
    summary: "Bir şeyin gereğinden fazla olduğunu too ile, yeterli olup olmadığını enough ile anlatırız.",
    keyPoints: [
      "too + sıfat = fazla / aşırı (olumsuz bir sonuç var): too expensive",
      "sıfat + enough = yeterince: old enough",
      "enough + isim = yeterli ... : enough money",
      "too much + sayılamayan, too many + sayılabilen çoğul",
      "Kalıp: too / enough + (for someone) + to + fiil",
    ],
    sections: [
      {
        heading: "too + sıfat: gereğinden fazla",
        text: "too, Türkçedeki “fazla, çok fazla, aşırı” anlamına gelir ve her zaman bir PROBLEM olduğunu ima eder. very ise sadece “çok” demektir; problem olduğunu göstermez. too sıfattan veya zarftan ÖNCE gelir.",
        table: {
          head: ["very (sadece çok)", "too (fazla — sorun var)"],
          rows: [
            ["This bag is very expensive, but I'll buy it.", "This bag is too expensive. I can't buy it."],
            ["The tea is very hot. Nice!", "The tea is too hot. I can't drink it."],
          ],
        },
        examples: [
          { en: "This coat is too big for me.", tr: "Bu mont bana fazla büyük." },
          { en: "It's too cold to go swimming.", tr: "Yüzmeye gitmek için hava fazla soğuk." },
          { en: "You're driving too fast!", tr: "Çok hızlı sürüyorsun!" },
          { en: "I'm too tired to cook tonight.", tr: "Bu akşam yemek yapamayacak kadar yorgunum." },
        ],
        tip: "“too + sıfat + to + fiil” kalıbı Türkçede “... -amayacak kadar ...” demektir: too tired to walk = yürüyemeyecek kadar yorgun.",
      },
      {
        heading: "sıfat + enough: yeterince",
        text: "enough “yeterli / yeterince” demektir. Sıfat veya zarfla kullanıldığında enough onlardan SONRA gelir. Olumsuzu “not ... enough” (yeterince ... değil) şeklindedir.",
        table: {
          head: ["Yapı", "Örnek", "Türkçe"],
          rows: [
            ["sıfat + enough", "She's old enough to drive.", "Araba kullanacak yaşta."],
            ["not + sıfat + enough", "The room isn't big enough.", "Oda yeterince büyük değil."],
            ["zarf + enough", "He didn't run fast enough.", "Yeterince hızlı koşmadı."],
          ],
        },
        examples: [
          { en: "Is the water warm enough for swimming?", tr: "Su yüzmek için yeterince sıcak mı?" },
          { en: "He isn't tall enough to play basketball.", tr: "Basketbol oynayacak kadar uzun değil." },
          { en: "You're not old enough to watch this film.", tr: "Bu filmi izleyecek yaşta değilsin." },
          { en: "I didn't study hard enough.", tr: "Yeterince sıkı çalışmadım." },
        ],
      },
      {
        heading: "enough + isim",
        text: "enough bir isimle kullanıldığında isimden ÖNCE gelir. Hem sayılabilen çoğul hem sayılamayan isimlerle kullanılır.",
        examples: [
          { en: "We don't have enough chairs for everyone.", tr: "Herkese yetecek kadar sandalyemiz yok." },
          { en: "Do you have enough money for the ticket?", tr: "Bilet için yeterli paran var mı?" },
          { en: "There isn't enough time to finish it today.", tr: "Bugün bitirmek için yeterli zaman yok." },
          { en: "I didn't get enough sleep last night.", tr: "Dün gece yeterince uyumadım." },
        ],
        tip: "Sıra kuralı: sıfat + enough (big enough), ama enough + isim (enough money).",
      },
      {
        heading: "too much / too many",
        text: "İsimlerle “fazla” demek için too much (sayılamayan) ve too many (sayılabilen çoğul) kullanırız. Bir fiilden sonra tek başına “too much” da kullanılabilir: You talk too much.",
        table: {
          head: ["too much + sayılamayan", "too many + sayılabilen çoğul"],
          rows: [
            ["too much sugar", "too many people"],
            ["too much noise", "too many mistakes"],
            ["too much work", "too many cars"],
          ],
        },
        examples: [
          { en: "There's too much sugar in this coffee.", tr: "Bu kahvede çok fazla şeker var." },
          { en: "There were too many people at the beach.", tr: "Plajda çok fazla insan vardı." },
          { en: "You made too many mistakes in your essay.", tr: "Kompozisyonunda çok fazla hata yaptın." },
          { en: "He works too much.", tr: "Çok fazla çalışıyor." },
        ],
      },
    ],
    mistakes: [
      { wrong: "She is enough old to drive.", right: "She is old enough to drive.", note: "enough sıfattan sonra gelir." },
      { wrong: "We don't have money enough.", right: "We don't have enough money.", note: "enough isimden önce gelir." },
      { wrong: "This film is too good! I love it.", right: "This film is very good! I love it.", note: "too olumsuz bir sonuç bildirir; sadece “çok” demek için very kullanılır." },
      { wrong: "There are too much cars in the city.", right: "There are too many cars in the city.", note: "cars sayılabilen çoğul: too many." },
      { wrong: "I'm too tired for walk.", right: "I'm too tired to walk.", note: "Fiilden önce “to” kullanılır: too + sıfat + to + fiil." },
    ],
    questions: [
      { type: "choice", prompt: "I can't carry this box. It's ___ heavy.", options: ["too", "enough", "very much"], answer: "too", explanation: "Sorun var (taşıyamıyorum): too heavy." },
      { type: "choice", prompt: "He isn't ___ to reach the top shelf.", options: ["tall enough", "enough tall", "too tall"], answer: "tall enough", explanation: "enough sıfattan sonra gelir." },
      { type: "choice", prompt: "Do we have ___ to make a cake?", options: ["eggs enough", "enough eggs", "too eggs"], answer: "enough eggs", explanation: "enough isimden önce gelir." },
      { type: "choice", prompt: "There's ___ traffic in this city.", options: ["too many", "too much", "enough too"], answer: "too much", explanation: "traffic sayılamaz: too much." },
      { type: "choice", prompt: "I ate ___ biscuits. Now I feel sick.", options: ["too much", "too many", "enough"], answer: "too many", explanation: "biscuits sayılabilen çoğul: too many." },
      { type: "choice", prompt: "Doğru cümle hangisi?", options: ["The soup is too hot to eat.", "The soup is too hot for eat.", "The soup is hot too to eat."], answer: "The soup is too hot to eat.", explanation: "Kalıp: too + sıfat + to + fiil." },
      { type: "fill", prompt: "This T-shirt is too small. It isn't big ___.", answers: ["enough"], tr: "Bu tişört çok küçük. Yeterince büyük değil.", explanation: "Yeterince büyük değil: big enough." },
      { type: "fill", prompt: "You can't watch this film. You're ___ young.", answers: ["too"], tr: "Bu filmi izleyemezsin. Yaşın fazla küçük.", explanation: "Fazla genç (sorun var): too young." },
      { type: "fill", prompt: "There are ___ many people here. Let's go somewhere else.", answers: ["too"], tr: "Burada fazla insan var. Başka bir yere gidelim.", explanation: "Çok fazla insan: too many." },
      { type: "order", prompt: "Araba kullanacak yaşta değilsin.", words: ["You", "aren't", "old", "enough", "to", "drive"], explanation: "not + sıfat + enough + to + fiil." },
      { type: "order", prompt: "Yeterli zamanımız yok.", words: ["We", "don't", "have", "enough", "time"], explanation: "enough + isim." },
      { type: "order", prompt: "Yürüyemeyecek kadar yorgunum.", words: ["I'm", "too", "tired", "to", "walk"], explanation: "too + sıfat + to + fiil." },
    ],
  },
]

export default A2_3
