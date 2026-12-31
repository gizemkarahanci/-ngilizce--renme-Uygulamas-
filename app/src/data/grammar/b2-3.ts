import type { GrammarTopic } from '../../types'

const B2_3: GrammarTopic[] = [
  // ───────────── 9. Future Continuous & Future Perfect ─────────────
  {
    id: "future-continuous-perfect",
    level: "B2",
    title: "Gelecekte Süreklilik ve Gelecekte Tamamlanmışlık",
    titleEn: "Future Continuous & Future Perfect",
    summary: "Gelecekte belli bir anda devam ediyor olacak ve belli bir zamana kadar bitmiş olacak eylemleri anlatmayı öğrenin.",
    keyPoints: [
      "Future Continuous: will be + V-ing = (o saatte) yapıyor olacağım.",
      "Future Perfect: will have + V3 = (o zamana kadar) yapmış olacağım.",
      "Future Perfect ile genellikle “by” (-e kadar) kullanılır: by 2030, by Friday.",
      "Future Continuous kibar soru için de kullanılır: Will you be using the car?",
      "Future Perfect Continuous: will have been + V-ing = (o zamana kadar) ne kadar süredir yapıyor olacağım.",
    ],
    sections: [
      {
        heading: "Future Continuous: will be + V-ing",
        text: "Gelecekte belirli bir anda devam ediyor olacak bir eylemi anlatır. Türkçedeki “-iyor olacağım” yapısının birebir karşılığıdır. Zihninizde gelecekteki bir anın fotoğrafını çektiğinizi düşünün: o fotoğrafta ne yapıyor olacaksınız?",
        table: {
          head: ["Olumlu", "Olumsuz", "Soru"],
          rows: [
            ["I will be working.", "I won't be working.", "Will you be working?"],
            ["She'll be sleeping.", "She won't be sleeping.", "Will she be sleeping?"],
            ["They'll be travelling.", "They won't be travelling.", "Will they be travelling?"],
          ],
        },
        examples: [
          { en: "This time tomorrow, I'll be lying on the beach.", tr: "Yarın bu saatte kumsalda uzanıyor olacağım." },
          { en: "Don't call me at 8. I'll be having dinner.", tr: "Beni saat 8'de arama. Akşam yemeği yiyor olacağım." },
          { en: "At midnight, we will be flying over the Atlantic.", tr: "Gece yarısı Atlantik'in üzerinden uçuyor olacağız." },
          { en: "In ten years, people will be driving electric cars.", tr: "On yıl sonra insanlar elektrikli araba kullanıyor olacak." },
        ],
        tip: "Future Continuous ile en sık kullanılan zaman ifadeleri: this time tomorrow, this time next week, at 10 o'clock tomorrow, in a few years' time.",
      },
      {
        heading: "Future Continuous ile kibar sorular ve planlar",
        text: "Future Continuous, birinin planlarını kibarca sormak için de kullanılır. “Will you be using the car tonight?” sorusu, “Will you use the car?” sorusundan daha naziktir; çünkü karşı tarafı bir şey yapmaya zorlamıyor, sadece planını soruyorsunuz. Ayrıca zaten planlanmış, rutin olarak gerçekleşecek olaylar için de kullanılır.",
        examples: [
          { en: "Will you be using your laptop this afternoon?", tr: "Bu öğleden sonra dizüstü bilgisayarını kullanıyor olacak mısın?" },
          { en: "Will you be coming to the meeting tomorrow?", tr: "Yarınki toplantıya geliyor olacak mısınız?" },
          { en: "I'll be seeing Selin at work, so I can give her the book.", tr: "Selin'i işte göreceğim, kitabı ona verebilirim." },
          { en: "The train will be arriving at platform 3 shortly.", tr: "Tren birazdan 3. perona varacak." },
        ],
      },
      {
        heading: "Future Perfect: will have + V3",
        text: "Gelecekteki belirli bir zamandan önce tamamlanmış olacak bir eylemi anlatır. Türkçedeki “-mış olacağım” yapısının karşılığıdır. Genellikle “by” (-e kadar, -e gelindiğinde) ya da “by the time” (-dığında, -e kadar) ile kullanılır.",
        table: {
          head: ["Olumlu", "Olumsuz", "Soru"],
          rows: [
            ["I will have finished.", "I won't have finished.", "Will you have finished?"],
            ["She'll have left.", "She won't have left.", "Will she have left?"],
            ["They'll have arrived.", "They won't have arrived.", "Will they have arrived?"],
          ],
        },
        examples: [
          { en: "I will have finished the report by Friday.", tr: "Raporu cumaya kadar bitirmiş olacağım." },
          { en: "By the time you get home, I'll have cooked dinner.", tr: "Sen eve geldiğinde akşam yemeğini pişirmiş olacağım." },
          { en: "By 2030, they will have built the new airport.", tr: "2030'a kadar yeni havalimanını inşa etmiş olacaklar." },
          { en: "Hurry up! The film will have started by the time we get there.", tr: "Acele et! Oraya vardığımızda film başlamış olacak." },
        ],
        tip: "“by the time” dan sonra gelecek zaman değil Present Simple kullanılır: “By the time you arrive” (By the time you will arrive değil).",
      },
      {
        heading: "Future Perfect Continuous ve karşılaştırma",
        text: "Gelecekteki bir ana kadar bir eylemin ne kadar süredir devam ediyor olacağını vurgulamak için “will have been + V-ing” kullanılır. Genellikle “for + süre” ile birlikte gelir. Üç yapıyı karşılaştırmak farkı netleştirir.",
        table: {
          head: ["Yapı", "Örnek", "Anlam"],
          rows: [
            ["will be + V-ing", "At 5, I'll be working.", "Saat 5'te çalışıyor olacağım (eylem sürüyor)."],
            ["will have + V3", "By 5, I'll have finished.", "Saat 5'e kadar bitirmiş olacağım (eylem bitti)."],
            ["will have been + V-ing", "By 5, I'll have been working for 8 hours.", "Saat 5'te 8 saattir çalışıyor olacağım (süre)."],
          ],
        },
        examples: [
          { en: "Next month, I'll have been living here for ten years.", tr: "Gelecek ay burada on yıldır yaşıyor olacağım." },
          { en: "By the end of the year, she will have been teaching for 20 years.", tr: "Yıl sonunda 20 yıldır öğretmenlik yapıyor olacak." },
          { en: "By the time he retires, he'll have been working at the bank for 35 years.", tr: "Emekli olduğunda 35 yıldır bankada çalışıyor olacak." },
        ],
      },
    ],
    mistakes: [
      { wrong: "This time tomorrow I will lie on the beach.", right: "This time tomorrow I will be lying on the beach.", note: "Gelecekte belli bir anda devam eden eylem için will be + V-ing kullanılır." },
      { wrong: "I will finish the project until Monday.", right: "I will have finished the project by Monday.", note: "“-e kadar bitirmiş olmak” için “until” değil “by” kullanılır. “until” bir durumun o ana kadar sürdüğünü anlatır." },
      { wrong: "By the time you will arrive, we will have eaten.", right: "By the time you arrive, we will have eaten.", note: "Zaman bağlaçlarından sonra “will” kullanılmaz." },
      { wrong: "I will have finish it by 6.", right: "I will have finished it by 6.", note: "Future Perfect yapısında “have” dan sonra V3 gelir." },
    ],
    questions: [
      { type: "choice", prompt: "Don't phone me at 9 tonight. I ___ my favourite series.", options: ["will watch", "will be watching", "will have watched", "watch"], answer: "will be watching", explanation: "Gelecekte belirli bir anda devam eden eylem: will be + V-ing." },
      { type: "choice", prompt: "By the end of this month, I ___ all my exams.", options: ["will be taking", "will have taken", "take", "am taking"], answer: "will have taken", explanation: "“by the end of” → o zamana kadar tamamlanmış olacak: will have + V3." },
      { type: "choice", prompt: "___ the car this evening? I need to go to the shops.", options: ["Will you be using", "Will you have used", "Do you use", "Have you used"], answer: "Will you be using", explanation: "Birinin planını kibarca sormak için Future Continuous." },
      { type: "choice", prompt: "By the time we ___, the concert will have finished.", options: ["will arrive", "arrive", "will have arrived", "are arriving at"], answer: "arrive", explanation: "“by the time” dan sonra Present Simple kullanılır." },
      { type: "choice", prompt: "In June, they ___ married for 25 years.", options: ["will be", "will have been", "will be being", "are"], answer: "will have been", explanation: "Gelecekteki bir ana kadar süre: will have been." },
      { type: "choice", prompt: "I'll finish the report ___ Friday at the latest.", options: ["until", "by", "since", "for"], answer: "by", explanation: "“-e kadar (en geç)” anlamında “by” kullanılır." },
      { type: "fill", prompt: "This time next week, we ___ (fly) to New York.", answers: ["will be flying"], tr: "Haftaya bu saatlerde New York’a uçuyor olacağız.", form: true, explanation: "this time next week → Future Continuous." },
      { type: "fill", prompt: "By 2035, scientists will ___ found a cure. (bulmuş olacaklar)", answers: ["have"], tr: "2035’e kadar bilim insanları bir tedavi bulmuş olacak.", explanation: "Future Perfect: will have + V3." },
      { type: "fill", prompt: "Next year, I'll have been ___ (work) here for a decade.", answers: ["working"], tr: "Gelecek yıl burada on yıldır çalışıyor olacağım.", form: true, explanation: "Future Perfect Continuous: will have been + V-ing." },
      { type: "order", prompt: "Yarın bu saatte çalışıyor olacağım.", words: ["This", "time", "tomorrow", "I", "will", "be", "working"], explanation: "will be + V-ing." },
      { type: "order", prompt: "Cumaya kadar raporu bitirmiş olacak.", words: ["She", "will", "have", "finished", "the", "report", "by", "Friday"], explanation: "will have + V3 + by." },
      { type: "order", prompt: "Sen geldiğinde yemeği pişirmiş olacağım.", words: ["I", "will", "have", "cooked", "dinner", "by", "the", "time", "you", "arrive"], explanation: "by the time + Present Simple." },
    ],
  },

  // ───────────── 10. Causative ─────────────
  {
    id: "causative",
    level: "B2",
    title: "Ettirgen Yapı: Have / Get Something Done",
    titleEn: "Causative: Have / Get Something Done",
    summary: "Bir işi kendiniz yapmayıp başkasına yaptırdığınızı anlatmak için have/get + nesne + V3 yapısını öğrenin.",
    keyPoints: [
      "have + nesne + V3 = bir şeyi yaptırmak (I had my hair cut).",
      "get + nesne + V3 aynı anlamdadır ama daha günlük bir dildir.",
      "Zamanı “have / get” taşır: I'm having, I had, I'll have, I've had...",
      "Kötü bir olay için de kullanılır: I had my bag stolen (çantam çalındı).",
      "have + kişi + V1 / get + kişi + to V1 = birine bir şey yaptırmak.",
    ],
    sections: [
      {
        heading: "Yapı ve anlam",
        text: "Türkçede “saçımı kestirdim” derken işi bizim değil, kuaförün yaptığını anlarız. İngilizcede “I cut my hair” dersek saçımızı kendimiz kestiğimiz anlaşılır. Bir işi profesyonele yaptırdığımızı söylemek için have + nesne + V3 kullanırız. Kelime sırası çok önemlidir: nesne her zaman V3'ten önce gelir.",
        table: {
          head: ["Kendim yaptım", "Başkasına yaptırdım"],
          rows: [
            ["I cut my hair.", "I had my hair cut."],
            ["I repaired my car.", "I had my car repaired."],
            ["She painted her house.", "She had her house painted."],
            ["We cleaned the carpets.", "We got the carpets cleaned."],
          ],
        },
        examples: [
          { en: "I had my hair cut yesterday.", tr: "Dün saçımı kestirdim." },
          { en: "We're having our kitchen redecorated.", tr: "Mutfağımızı yeniden dekore ettiriyoruz." },
          { en: "You should get your eyes tested.", tr: "Gözlerini kontrol ettirmelisin." },
          { en: "She has her nails done every two weeks.", tr: "İki haftada bir manikür yaptırıyor." },
        ],
        tip: "Kelime sırasını karıştırırsanız anlam değişir: “I had cut my hair” Past Perfect'tir (saçımı kesmiştim). Ettirgen yapı: “I had my hair cut.”",
      },
      {
        heading: "Tüm zamanlarda ettirgen yapı",
        text: "Ettirgen yapıda V3 hiç değişmez; zamanı ve kişiyi “have / get” fiili gösterir. Bu yüzden have'i, normal bir fiil gibi her zamana göre çekimleriz.",
        table: {
          head: ["Zaman", "Örnek"],
          rows: [
            ["Present Simple", "I have my car serviced every year."],
            ["Present Continuous", "I'm having my car serviced today."],
            ["Past Simple", "I had my car serviced last week."],
            ["Present Perfect", "I've just had my car serviced."],
            ["Future (will / going to)", "I'm going to have my car serviced."],
            ["Modal", "I must have my car serviced."],
          ],
        },
        examples: [
          { en: "Have you had your passport renewed yet?", tr: "Pasaportunu yenilettin mi?" },
          { en: "I'm going to get my phone screen replaced.", tr: "Telefonumun ekranını değiştirteceğim." },
          { en: "Where do you usually have your suits made?", tr: "Takım elbiselerini genelde nerede diktiriyorsun?" },
          { en: "We need to get the roof fixed before winter.", tr: "Kıştan önce çatıyı tamir ettirmemiz gerekiyor." },
        ],
      },
      {
        heading: "Başımıza gelen kötü olaylar",
        text: "Aynı yapı, istemediğimiz ve başkası tarafından bize yapılan kötü olayları anlatmak için de kullanılır. Bu durumda Türkçeye genellikle edilgen olarak çevrilir: “Çantam çalındı.”",
        examples: [
          { en: "I had my wallet stolen on the metro.", tr: "Metroda cüzdanım çalındı." },
          { en: "He had his car broken into last night.", tr: "Dün gece arabasına hırsız girdi." },
          { en: "She had her flight cancelled at the last minute.", tr: "Uçuşu son dakikada iptal edildi." },
        ],
      },
      {
        heading: "Birine bir şey yaptırmak: have sb do / get sb to do",
        text: "İşi yapan kişiyi söylemek istediğimizde farklı bir kalıp kullanırız. “have + kişi + V1” genellikle bir hizmet ya da görev için kullanılır. “get + kişi + to V1” ise birini bir şeyi yapmaya ikna etmek anlamı taşır. Dikkat: get ile “to” vardır, have ile yoktur.",
        table: {
          head: ["Kalıp", "Örnek", "Türkçe"],
          rows: [
            ["have + kişi + V1", "I'll have the receptionist call you.", "Resepsiyon görevlisine sizi aratacağım."],
            ["get + kişi + to V1", "I got my brother to help me.", "Kardeşimi bana yardım etmeye ikna ettim."],
            ["have / get + nesne + V3", "I had the documents translated.", "Belgeleri tercüme ettirdim."],
          ],
        },
        examples: [
          { en: "The manager had his assistant book a table.", tr: "Müdür asistanına masa ayırttı." },
          { en: "I finally got my son to clean his room.", tr: "Sonunda oğluma odasını temizletebildim." },
          { en: "Can you get someone to look at my computer?", tr: "Bilgisayarıma birine baktırabilir misin?" },
          { en: "I'll have the porter take your bags to your room.", tr: "Çantalarınızı görevliye odanıza taşıtacağım." },
        ],
        tip: "“get” bazen ikna ya da çaba anlamı katar: “I got him to agree” (Onu kabul etmeye razı ettim).",
      },
    ],
    mistakes: [
      { wrong: "I cut my hair at the hairdresser's.", right: "I had my hair cut at the hairdresser's.", note: "İşi başkası yaptıysa ettirgen yapı gerekir; aksi halde kendiniz kesmiş olursunuz." },
      { wrong: "I had cut my hair yesterday.", right: "I had my hair cut yesterday.", note: "Nesne (my hair) V3'ten önce gelmelidir." },
      { wrong: "I'm going to have repaired my car.", right: "I'm going to have my car repaired.", note: "Sıra: have + nesne + V3." },
      { wrong: "I got the mechanic check the engine.", right: "I got the mechanic to check the engine.", note: "get + kişi + to V1. (have + kişi + V1 ise “to” almaz.)" },
    ],
    questions: [
      { type: "choice", prompt: "I don't cut my own hair. I ___ every month.", options: ["have cut my hair", "have my hair cut", "cut my hair", "had cut my hair"], answer: "have my hair cut", explanation: "Ettirgen yapı: have + nesne + V3." },
      { type: "choice", prompt: "We're ___ our house painted next week.", options: ["have", "having", "had", "get"], answer: "having", explanation: "Present Continuous ile planlanmış gelecek: are having." },
      { type: "choice", prompt: "She had her bag ___ while she was on holiday.", options: ["steal", "stole", "stolen", "stealing"], answer: "stolen", explanation: "Kötü bir olay için de have + nesne + V3: stolen." },
      { type: "choice", prompt: "I got my friend ___ me with the move.", options: ["help", "helped", "to help", "helping"], answer: "to help", explanation: "get + kişi + to V1." },
      { type: "choice", prompt: "I'll have my secretary ___ you the details.", options: ["send", "to send", "sent", "sending"], answer: "send", explanation: "have + kişi + V1 (to yok)." },
      { type: "choice", prompt: "Which sentence means someone else repaired the car?", options: ["I repaired my car.", "I had repaired my car.", "I had my car repaired.", "I was repairing my car."], answer: "I had my car repaired.", explanation: "have + nesne + V3 işin başkasına yaptırıldığını gösterir." },
      { type: "fill", prompt: "You should get your teeth ___ (check) regularly.", answers: ["checked"], tr: "Dişlerini düzenli olarak kontrol ettirmelisin.", form: true, explanation: "get + nesne + V3." },
      { type: "fill", prompt: "Have you ___ your car serviced recently?", answers: ["had", "got", "gotten"], tr: "Son zamanlarda arabanı servise verdin mi?", explanation: "Present Perfect ettirgen: have had / have got + nesne + V3." },
      { type: "fill", prompt: "I need to ___ my suit cleaned before the wedding.", answers: ["have", "get"], tr: "Düğünden önce takım elbisemi temizletmem lazım.", explanation: "Yaptırmak: have / get + nesne + V3." },
      { type: "order", prompt: "Dün saçımı kestirdim.", words: ["I", "had", "my", "hair", "cut", "yesterday"], explanation: "have + nesne + V3." },
      { type: "order", prompt: "Mutfağımızı yeniletiyoruz.", words: ["We", "are", "having", "our", "kitchen", "renovated"], explanation: "Present Continuous: are having + nesne + V3." },
      { type: "order", prompt: "Metroda cüzdanım çalındı.", words: ["I", "had", "my", "wallet", "stolen", "on", "the", "metro"], explanation: "Kötü bir olay: had + nesne + V3." },
    ],
  },

  // ───────────── 11. Non-defining Relative Clauses ─────────────
  {
    id: "non-defining-relative",
    level: "B2",
    title: "Tanımlamayan Sıfat Cümlecikleri",
    titleEn: "Non-defining Relative Clauses & “which” Referring to a Whole Clause",
    summary: "Bir isme ek bilgi eklemek için virgüllü sıfat cümleciklerini ve bütün bir cümleye gönderme yapan “which” kullanımını öğrenin.",
    keyPoints: [
      "Tanımlamayan cümlecik ek bilgi verir ve virgüllerle ayrılır.",
      "Bu cümleciklerde “that” kullanılmaz; who, which, whose, where, when kullanılır.",
      "İlgi zamiri (who / which) bu cümleciklerde atılamaz.",
      "“, which” bütün bir cümleye gönderme yapabilir: He passed, which surprised us.",
      "Edatlı yapılar: of whom, of which, in which (some of whom, most of which).",
    ],
    sections: [
      {
        heading: "Tanımlayan ve tanımlamayan cümlecik farkı",
        text: "Tanımlayan cümlecik (defining) hangi kişiden ya da şeyden bahsettiğimizi belirler; onu çıkarırsak cümle anlamsızlaşır. Tanımlamayan cümlecik (non-defining) ise zaten bilinen bir isme ek bilgi verir; çıkarsak da cümle anlamını korur. Tanımlamayan cümlecik her zaman virgüllerle ayrılır ve konuşmada küçük bir duraklamayla söylenir.",
        table: {
          head: ["Tür", "Örnek", "Anlam"],
          rows: [
            ["Tanımlayan", "My brother who lives in Paris is a chef.", "Paris'te yaşayan erkek kardeşim (başka kardeşlerim de var)."],
            ["Tanımlamayan", "My brother, who lives in Paris, is a chef.", "Erkek kardeşim (tek kardeşim) Paris'te yaşıyor ve aşçı."],
          ],
        },
        examples: [
          { en: "My mother, who is 70, still works every day.", tr: "70 yaşındaki annem hâlâ her gün çalışıyor." },
          { en: "İstanbul, which has over 15 million people, is Turkey's largest city.", tr: "15 milyondan fazla nüfusa sahip İstanbul, Türkiye'nin en büyük şehridir." },
          { en: "Our teacher, whose husband is American, speaks perfect English.", tr: "Kocası Amerikalı olan öğretmenimiz mükemmel İngilizce konuşuyor." },
          { en: "We stayed at the Grand Hotel, where my parents had their honeymoon.", tr: "Ailemin balayını geçirdiği Grand Otel'de kaldık." },
        ],
        tip: "Özel isimlerden (İstanbul, Ahmet, the Eiffel Tower) ve “my mother” gibi zaten tek olan kişilerden sonra gelen cümlecikler hemen hemen her zaman tanımlamayan türdendir ve virgül gerektirir.",
      },
      {
        heading: "Hangi ilgi zamirleri kullanılır?",
        text: "Tanımlamayan cümleciklerde “that” kullanılamaz ve ilgi zamiri hiçbir zaman atılamaz. Kişiler için who (nesne konumunda resmi dilde whom), nesneler için which, sahiplik için whose, yer için where, zaman için when kullanılır.",
        table: {
          head: ["Zamir", "Ne için?", "Örnek"],
          rows: [
            ["who", "kişi", "Ali, who works with me, is from İzmir."],
            ["whom", "kişi (nesne, resmi)", "The director, whom I met yesterday, was very kind."],
            ["which", "nesne, hayvan", "My car, which is ten years old, still runs well."],
            ["whose", "sahiplik", "Elif, whose sister is a doctor, wants to study medicine."],
            ["where", "yer", "Antalya, where I grew up, is very hot in summer."],
            ["when", "zaman", "In 2010, when I finished school, I moved to Ankara."],
          ],
        },
        examples: [
          { en: "The Eiffel Tower, which was built in 1889, is visited by millions every year.", tr: "1889'da inşa edilen Eyfel Kulesi her yıl milyonlarca kişi tarafından ziyaret ediliyor." },
          { en: "My boss, who I really respect, is retiring next month.", tr: "Çok saygı duyduğum patronum gelecek ay emekli oluyor." },
          { en: "I'll call you on Sunday, when I'll have more time.", tr: "Seni pazar günü ararım, o zaman daha çok vaktim olur." },
          { en: "Mr Yılmaz, whose son is in my class, is a pilot.", tr: "Oğlu benim sınıfımda olan Bay Yılmaz pilottur." },
        ],
      },
      {
        heading: "Bütün cümleye gönderme yapan “which”",
        text: "Virgülden sonra gelen “which” bazen tek bir isme değil, önceki cümlenin tamamına gönderme yapar. Türkçede bunu genellikle “bu da...” ya da “ki bu...” ile çeviririz. Bu kullanımda “what” ya da “that” kullanılamaz; sadece “which” doğrudur.",
        examples: [
          { en: "He didn't call me back, which was really annoying.", tr: "Beni geri aramadı, bu da gerçekten sinir bozucuydu." },
          { en: "She passed all her exams, which surprised everyone.", tr: "Bütün sınavlarını geçti, bu herkesi şaşırttı." },
          { en: "The train was cancelled, which meant we had to take a bus.", tr: "Tren iptal edildi, bu da otobüse binmek zorunda kaldığımız anlamına geliyordu." },
          { en: "It rained all weekend, which ruined our plans.", tr: "Bütün hafta sonu yağmur yağdı, bu da planlarımızı mahvetti." },
        ],
        tip: "“He was late, what made me angry” yanlıştır. Bütün cümleye gönderme yapan yapı her zaman “, which” ile kurulur.",
      },
      {
        heading: "some of whom, most of which: miktar ifadeleri",
        text: "Bir grubun bir kısmı hakkında ek bilgi verirken “miktar + of + whom / which” kalıbı kullanılır. Kişiler için “whom”, nesneler için “which” gelir. Burada “who” ya da “them” kullanmak yanlıştır. Bu yapı yazılı ve resmi dilde çok yaygındır.",
        table: {
          head: ["Kalıp", "Örnek"],
          rows: [
            ["some of whom", "I have many cousins, some of whom live abroad."],
            ["most of which", "He has 300 books, most of which he has read."],
            ["all of whom", "Fifty people applied, all of whom were qualified."],
            ["none of which", "She gave me three options, none of which I liked."],
          ],
        },
        examples: [
          { en: "I invited ten friends, most of whom came.", tr: "On arkadaşımı davet ettim, çoğu geldi." },
          { en: "We visited several museums, two of which were free.", tr: "Birkaç müze gezdik, ikisi ücretsizdi." },
          { en: "She has two brothers, both of whom are engineers.", tr: "İki erkek kardeşi var, ikisi de mühendis." },
        ],
      },
    ],
    mistakes: [
      { wrong: "My father, that is a doctor, works in Ankara.", right: "My father, who is a doctor, works in Ankara.", note: "Tanımlamayan (virgüllü) cümleciklerde “that” kullanılmaz." },
      { wrong: "He forgot my birthday, what made me sad.", right: "He forgot my birthday, which made me sad.", note: "Bütün cümleye gönderme yapmak için “which” kullanılır." },
      { wrong: "I have two sisters, both of them are teachers.", right: "I have two sisters, both of whom are teachers.", note: "Virgülden sonra iki cümleyi birleştirirken “of whom” gerekir. (Ya da iki ayrı cümle kurulmalı.)" },
      { wrong: "Paris which I visited last year is beautiful.", right: "Paris, which I visited last year, is beautiful.", note: "Özel isimlerden sonra gelen ek bilgi virgüllerle ayrılmalıdır." },
    ],
    questions: [
      { type: "choice", prompt: "My grandmother, ___ is 90, lives with us.", options: ["that", "who", "which", "whose"], answer: "who", explanation: "Kişi için “who”; virgüllü cümlecikte “that” kullanılmaz." },
      { type: "choice", prompt: "Ankara, ___ is the capital of Turkey, is in Central Anatolia.", options: ["that", "where", "which", "what"], answer: "which", explanation: "Şehir (nesne) öznesi konumunda: which." },
      { type: "choice", prompt: "He lost his job, ___ was a shock to everyone.", options: ["that", "what", "which", "who"], answer: "which", explanation: "Bütün cümleye gönderme: “, which”." },
      { type: "choice", prompt: "I spoke to Ahmet, ___ wife works at the hospital.", options: ["who", "whose", "whom", "which"], answer: "whose", explanation: "Sahiplik (Ahmet'in karısı): whose." },
      { type: "choice", prompt: "There were 40 students, most of ___ passed the exam.", options: ["them", "who", "whom", "which"], answer: "whom", explanation: "Kişiler için miktar ifadesi: most of whom." },
      { type: "choice", prompt: "We went to Bodrum, ___ we stayed for a week.", options: ["which", "where", "when", "that"], answer: "where", explanation: "Yer bildiren cümlecik: where." },
      { type: "fill", prompt: "She bought a new laptop, ___ cost her a fortune.", answers: ["which"], tr: "Yeni bir dizüstü bilgisayar aldı, bu ona bir servete mal oldu.", explanation: "Nesne için virgüllü cümlecik: which." },
      { type: "fill", prompt: "In 2015, ___ I graduated, I moved to London.", answers: ["when"], tr: "2015’te, mezun olduğumda, Londra’ya taşındım.", explanation: "Zaman için: when." },
      { type: "fill", prompt: "He has written five novels, two of ___ have won prizes.", answers: ["which"], tr: "Beş roman yazdı, bunlardan ikisi ödül kazandı.", explanation: "Nesneler için miktar ifadesi: two of which." },
      { type: "order", prompt: "Doktor olan babam Ankara'da çalışıyor.", words: ["My", "father", "who", "is", "a", "doctor", "works", "in", "Ankara"], explanation: "Tanımlamayan cümlecik: My father, who is a doctor, works in Ankara. (Yazarken virgülleri unutmayın.)" },
      { type: "order", prompt: "Sınavı geçti, bu da herkesi şaşırttı.", words: ["She", "passed", "the", "exam", "which", "surprised", "everyone"], explanation: "Bütün cümleye gönderme yapan which: She passed the exam, which surprised everyone." },
      { type: "order", prompt: "İki kardeşim var, ikisi de öğretmen.", words: ["I", "have", "two", "sisters", "both", "of", "whom", "are", "teachers"], explanation: "both of whom: I have two sisters, both of whom are teachers." },
    ],
  },

  // ───────────── 12. Contrast Linkers ─────────────
  {
    id: "contrast-linkers",
    level: "B2",
    title: "Zıtlık Bağlaçları",
    titleEn: "Although / Despite / In spite of / However / Whereas",
    summary: "“-e rağmen” ve “oysa” anlamı veren bağlaçların her birinin hangi yapıyla kullanıldığını öğrenerek zıtlıkları doğru ifade edin.",
    keyPoints: [
      "although / even though / though + tam cümle (özne + fiil).",
      "despite / in spite of + isim ya da V-ing (cümle değil).",
      "despite the fact that / in spite of the fact that + tam cümle.",
      "however iki ayrı cümleyi bağlar: nokta veya noktalı virgülden sonra gelir ve virgül alır.",
      "whereas / while iki şeyi karşılaştırır: “oysa, -ken”.",
    ],
    sections: [
      {
        heading: "although, even though, though",
        text: "Bu bağlaçlardan sonra her zaman tam bir cümle (özne + fiil) gelir. “Although” Türkçedeki “-e rağmen / -dığı halde” anlamını verir. “Even though” daha güçlü bir vurgu taşır (-diği halde bile). “Though” daha günlük konuşmada kullanılır ve cümle sonunda “yine de” anlamına da gelebilir.",
        examples: [
          { en: "Although it was raining, we went for a walk.", tr: "Yağmur yağmasına rağmen yürüyüşe çıktık." },
          { en: "Even though he's a millionaire, he lives in a small flat.", tr: "Milyoner olduğu halde küçük bir dairede yaşıyor." },
          { en: "We enjoyed the trip, although the hotel was terrible.", tr: "Otel berbat olsa da geziden keyif aldık." },
          { en: "The food was cold. It was tasty, though.", tr: "Yemek soğuktu. Yine de lezzetliydi." },
        ],
        tip: "Türkçedeki “ama” alışkanlığıyla “Although it was cold, but we went out” demeyin. Although ve but aynı cümlede birlikte kullanılmaz.",
      },
      {
        heading: "despite ve in spite of",
        text: "Bu iki ifade aynı anlama gelir (-e rağmen) ama ardından cümle değil, isim ya da V-ing gelir. “In spite of” üç kelimedir, “despite” tek kelimedir ve “of” almaz. Arkadan tam bir cümle getirmek istiyorsanız “the fact that” eklemelisiniz.",
        table: {
          head: ["Bağlaç", "Sonra ne gelir?", "Örnek"],
          rows: [
            ["although", "özne + fiil", "Although it rained, we played."],
            ["despite", "isim", "Despite the rain, we played."],
            ["in spite of", "V-ing", "In spite of feeling ill, she went to work."],
            ["despite the fact that", "özne + fiil", "Despite the fact that it rained, we played."],
          ],
        },
        examples: [
          { en: "Despite the traffic, we arrived on time.", tr: "Trafiğe rağmen zamanında vardık." },
          { en: "In spite of being tired, he finished the report.", tr: "Yorgun olmasına rağmen raporu bitirdi." },
          { en: "She got the job despite having no experience.", tr: "Hiç deneyimi olmamasına rağmen işi aldı." },
          { en: "In spite of the fact that he was injured, he kept playing.", tr: "Sakatlanmış olmasına rağmen oynamaya devam etti." },
        ],
        tip: "“Despite of” diye bir ifade yoktur. Ya “despite” ya da “in spite of” deyin.",
      },
      {
        heading: "however ve nevertheless",
        text: "“However” (ancak, bununla birlikte) iki ayrı cümleyi birbirine bağlar. Genellikle ikinci cümlenin başında, noktadan veya noktalı virgülden sonra gelir ve ardından virgül konur. “Nevertheless” ve “on the other hand” da benzer şekilde kullanılır; bunlar daha resmidir ve yazı dilinde yaygındır.",
        examples: [
          { en: "The plan was good. However, it was too expensive.", tr: "Plan iyiydi. Ancak çok pahalıydı." },
          { en: "He studied very hard. However, he didn't pass the exam.", tr: "Çok çalıştı. Ancak sınavı geçemedi." },
          { en: "The weather was awful. Nevertheless, we enjoyed our holiday.", tr: "Hava berbattı. Yine de tatilimizin keyfini çıkardık." },
          { en: "The job is well paid; however, the hours are long.", tr: "İşin maaşı iyi; ancak çalışma saatleri uzun." },
        ],
      },
      {
        heading: "whereas ve while: karşılaştırma",
        text: "“Whereas” ve “while” iki farklı kişiyi, şeyi ya da durumu karşılaştırırken kullanılır. Türkçedeki “oysa, -ken” anlamını verir. Ardından tam bir cümle gelir.",
        examples: [
          { en: "My sister loves cooking, whereas I prefer eating out.", tr: "Kız kardeşim yemek yapmayı sever, oysa ben dışarıda yemeyi tercih ederim." },
          { en: "While some people enjoy winter, others find it depressing.", tr: "Bazı insanlar kıştan hoşlanırken, diğerleri onu iç karartıcı bulur." },
          { en: "The north of the country is rainy, whereas the south is dry.", tr: "Ülkenin kuzeyi yağışlı, oysa güneyi kurak." },
        ],
        tip: "“while” aynı zamanda “-iken” (zaman) anlamına da gelir. Bağlamdan hangisinin kastedildiğini anlayabilirsiniz.",
      },
    ],
    mistakes: [
      { wrong: "Although it was late, but we continued working.", right: "Although it was late, we continued working.", note: "“Although” ve “but” aynı cümlede birlikte kullanılmaz." },
      { wrong: "Despite of the rain, we went out.", right: "Despite the rain, we went out.", note: "“despite” edat almaz; “in spite of” ise “of” ile kullanılır." },
      { wrong: "Despite it was cold, she didn't wear a coat.", right: "Although it was cold, she didn't wear a coat.", note: "“despite” tan sonra tam cümle gelmez; ya “although” ya da “despite the cold” kullanılmalı." },
      { wrong: "He is rich, however he is not happy.", right: "He is rich. However, he is not happy.", note: "“however” iki cümleyi virgülle bağlayamaz; önüne nokta ya da noktalı virgül, arkasına virgül gelir." },
    ],
    questions: [
      { type: "choice", prompt: "___ the bad weather, the match wasn't cancelled.", options: ["Although", "Despite", "However", "Even though"], answer: "Despite", explanation: "Arkada isim (the bad weather) var: despite." },
      { type: "choice", prompt: "___ she was very tired, she stayed up to watch the film.", options: ["Despite", "In spite of", "Although", "However"], answer: "Although", explanation: "Arkada tam cümle (she was very tired) var: although." },
      { type: "choice", prompt: "In spite of ___ hard, he failed the test.", options: ["he studied", "studying", "study", "to study"], answer: "studying", explanation: "in spite of + V-ing." },
      { type: "choice", prompt: "The hotel was beautiful. ___, the staff were unfriendly.", options: ["Although", "Despite", "However", "Whereas"], answer: "However", explanation: "İki ayrı cümleyi bağlayan, virgül alan bağlaç: However." },
      { type: "choice", prompt: "I like tea, ___ my husband prefers coffee.", options: ["whereas", "despite", "however", "in spite of"], answer: "whereas", explanation: "İki kişiyi karşılaştırma: whereas (oysa)." },
      { type: "choice", prompt: "Despite ___ he had a ticket, they didn't let him in.", options: ["of", "that", "the fact that", "although"], answer: "the fact that", explanation: "despite + the fact that + tam cümle." },
      { type: "fill", prompt: "In ___ of the noise, the baby slept well.", answers: ["spite"], tr: "Gürültüye rağmen bebek iyi uyudu.", explanation: "in spite of + isim." },
      { type: "fill", prompt: "___ though he's 80, he still goes jogging every day.", answers: ["Even"], tr: "80 yaşında olmasına rağmen hâlâ her gün koşuya çıkıyor.", explanation: "Even though + tam cümle (vurgulu “-diği halde”)." },
      { type: "fill", prompt: "She got the job ___ having no experience. (tek kelime)", answers: ["despite"], tr: "Hiç deneyimi olmamasına rağmen işi aldı.", explanation: "despite + V-ing." },
      { type: "order", prompt: "Yağmura rağmen dışarı çıktık.", words: ["We", "went", "out", "despite", "the", "rain"], explanation: "despite + isim." },
      { type: "order", prompt: "Yorgun olmasına rağmen çalışmaya devam etti.", words: ["Although", "she", "was", "tired", "she", "kept", "working"], explanation: "although + tam cümle: Although she was tired, she kept working." },
      { type: "order", prompt: "Ben kahveyi severim oysa kardeşim çayı tercih eder.", words: ["I", "like", "coffee", "whereas", "my", "brother", "prefers", "tea"], explanation: "whereas iki şeyi karşılaştırır." },
    ],
  },
]

export default B2_3
