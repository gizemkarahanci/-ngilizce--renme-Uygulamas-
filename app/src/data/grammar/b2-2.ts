import type { GrammarTopic } from '../../types'

const B2_2: GrammarTopic[] = [
  // ───────────── 5. Third Conditional ─────────────
  {
    id: "third-conditional",
    level: "B2",
    title: "Üçüncü Tip Koşul Cümleleri",
    titleEn: "Third Conditional",
    summary: "Geçmişte olmamış durumları hayal edip “öyle olsaydı, böyle olurdu” demek için If + had V3, would have V3 yapısını öğrenin.",
    keyPoints: [
      "Yapı: If + had + V3, would have + V3.",
      "Geçmişte gerçekleşmemiş, artık değiştirilemeyecek durumlar için kullanılır.",
      "Türkçedeki “-saydı, -ırdı / -mış olurdu” yapısının karşılığıdır.",
      "would have yerine could have (yapabilirdi) ve might have (belki olurdu) da gelebilir.",
      "If cümlesinde “would” kullanılmaz: “If I would have known” yanlıştır.",
    ],
    sections: [
      {
        heading: "Yapı ve anlam",
        text: "Üçüncü tip koşul, geçmişe dönük bir hayaldir. Olan oldu; biz ise “farklı olsaydı ne olurdu” diye düşünürüz. Genellikle pişmanlık, eleştiri ya da rahatlama anlatır. If cümlesinde Past Perfect (had + V3), ana cümlede would have + V3 kullanılır.",
        table: {
          head: ["If cümlesi", "Ana cümle"],
          rows: [
            ["If + had + V3", "would have + V3"],
            ["If I had studied,", "I would have passed."],
            ["If she hadn't missed the bus,", "she wouldn't have been late."],
            ["If we had left earlier,", "we would have caught the train."],
          ],
        },
        examples: [
          { en: "If I had studied harder, I would have passed the exam.", tr: "Daha çok çalışsaydım sınavı geçerdim." },
          { en: "If you had told me, I would have helped you.", tr: "Bana söyleseydin sana yardım ederdim." },
          { en: "If it hadn't rained, we would have had a picnic.", tr: "Yağmur yağmasaydı piknik yapardık." },
          { en: "She wouldn't have got lost if she had taken a map.", tr: "Yanına harita alsaydı kaybolmazdı." },
        ],
        tip: "Gerçekte ne olduğunu bulmak için cümleyi tersine çevirin: “If I had studied, I would have passed” = Çalışmadım ve geçemedim.",
      },
      {
        heading: "Kısaltmalar ve “'d” karışıklığı",
        text: "Konuşmada “had” ve “would” ikisi de “'d” olarak kısaltılır. If cümlesindeki “'d” = had, ana cümledeki “'d” = would. Ayrıca “would have” konuşmada “would've” ya da hızlı söylendiğinde “woulda” gibi duyulur. Yazıda “would of” yazmak büyük bir hatadır.",
        table: {
          head: ["Tam hali", "Kısa hali"],
          rows: [
            ["If I had known", "If I'd known"],
            ["I would have come", "I'd have come / I would've come"],
            ["I would not have come", "I wouldn't have come"],
            ["If you had not called", "If you hadn't called"],
          ],
        },
        examples: [
          { en: "If I'd known about the party, I'd have come.", tr: "Partiden haberim olsaydı gelirdim." },
          { en: "If he hadn't been so rude, she wouldn't have left.", tr: "O kadar kaba olmasaydı kız gitmezdi." },
          { en: "We would've won if our best player hadn't been injured.", tr: "En iyi oyuncumuz sakatlanmasaydı kazanırdık." },
        ],
      },
      {
        heading: "could have ve might have",
        text: "Ana cümlede “would have” yerine başka modallar da kullanılabilir. “could have + V3” geçmişte var olan ama kullanılmayan bir imkânı (yapabilirdi), “might have + V3” ise bir ihtimali (belki olurdu) anlatır.",
        table: {
          head: ["Yapı", "Anlam", "Örnek"],
          rows: [
            ["would have + V3", "kesin sonuç", "I would have gone."],
            ["could have + V3", "imkân, yetenek", "I could have gone."],
            ["might have + V3", "ihtimal", "I might have gone."],
          ],
        },
        examples: [
          { en: "If I had had more money, I could have bought a bigger flat.", tr: "Daha çok param olsaydı daha büyük bir daire alabilirdim." },
          { en: "If you had asked her, she might have said yes.", tr: "Ona sorsaydın belki evet derdi." },
          { en: "If the ambulance had arrived sooner, they could have saved him.", tr: "Ambulans daha erken gelseydi onu kurtarabilirlerdi." },
          { en: "If we had taken a taxi, we might have arrived on time.", tr: "Taksiye binseydik belki zamanında varırdık." },
        ],
      },
      {
        heading: "Karışık koşul cümleleri (mixed conditionals)",
        text: "Bazen geçmişteki bir durumun sonucu bugün hâlâ sürer. Bu durumda if cümlesi üçüncü tip (had + V3), ana cümle ikinci tip (would + V1) olur. Tam tersi de mümkündür: bugünkü bir özellik geçmişteki bir sonucu etkilemiş olabilir.",
        table: {
          head: ["Tür", "Örnek", "Anlam"],
          rows: [
            ["Geçmiş koşul → şimdiki sonuç", "If I had taken the job, I would live in Paris now.", "İşi kabul etseydim şimdi Paris'te yaşıyor olurdum."],
            ["Şimdiki koşul → geçmiş sonuç", "If I spoke Italian, I would have understood him.", "İtalyanca bilseydim onu anlardım."],
          ],
        },
        examples: [
          { en: "If I hadn't missed the flight, I would be in Rome now.", tr: "Uçağı kaçırmasaydım şimdi Roma'da olurdum." },
          { en: "If she had gone to bed earlier, she wouldn't be so tired today.", tr: "Daha erken yatsaydı bugün bu kadar yorgun olmazdı." },
          { en: "If he weren't so shy, he would have asked her out.", tr: "Bu kadar utangaç olmasaydı ona çıkma teklif ederdi." },
        ],
        tip: "Ana cümlede “now, today” gibi şimdiki zaman ifadeleri görürseniz karışık koşul olabileceğini düşünün.",
      },
    ],
    mistakes: [
      { wrong: "If I would have known, I would have helped.", right: "If I had known, I would have helped.", note: "If cümlesinde “would” kullanılmaz; Past Perfect gelir." },
      { wrong: "If I had studied, I would passed.", right: "If I had studied, I would have passed.", note: "Ana cümlede “would have + V3” gerekir, “have” unutulmamalı." },
      { wrong: "I would of called you.", right: "I would have called you.", note: "“would've” telaffuzu “would of” gibi duyulur ama yazıda her zaman “have” kullanılır." },
      { wrong: "If you told me yesterday, I would have come.", right: "If you had told me yesterday, I would have come.", note: "Geçmişe dair hayalde if cümlesi Past Simple değil Past Perfect olmalıdır." },
    ],
    questions: [
      { type: "choice", prompt: "If I ___ the alarm, I wouldn't have been late.", options: ["heard", "had heard", "would hear", "have heard"], answer: "had heard", explanation: "Üçüncü tip koşul: If + had + V3." },
      { type: "choice", prompt: "If she had asked me, I ___ her.", options: ["would help", "will help", "would have helped", "had helped"], answer: "would have helped", explanation: "Ana cümle: would have + V3." },
      { type: "choice", prompt: "Gerçekte ne oldu? “If we had left earlier, we would have caught the train.”", options: ["Erken çıktık ve treni yakaladık.", "Erken çıkmadık ve treni kaçırdık.", "Erken çıkacağız ve treni yakalayacağız.", "Erken çıktık ama treni kaçırdık."], answer: "Erken çıkmadık ve treni kaçırdık.", explanation: "Üçüncü tip koşul, gerçekte olmayan bir durumu anlatır." },
      { type: "choice", prompt: "If you had tried harder, you ___ won. (belki)", options: ["might have", "would", "might", "had"], answer: "might have", explanation: "İhtimal anlatmak için might have + V3." },
      { type: "choice", prompt: "If I hadn't lost my job, I ___ so worried now.", options: ["wouldn't have been", "wouldn't be", "won't be", "hadn't been"], answer: "wouldn't be", explanation: "“now” şimdiki sonucu gösterir: karışık koşul, would + V1." },
      { type: "choice", prompt: "Which sentence is correct?", options: ["If he had driven carefully, he wouldn't have crashed.", "If he would have driven carefully, he wouldn't crash.", "If he drove carefully, he wouldn't have crash.", "If he had drive carefully, he wouldn't have crashed."], answer: "If he had driven carefully, he wouldn't have crashed.", explanation: "Doğru yapı: If + had + V3, would(n't) have + V3." },
      { type: "fill", prompt: "If it ___ (not / rain), we would have gone to the beach.", answers: ["hadn't rained", "had not rained"], tr: "Yağmur yağmasaydı plaja giderdik.", form: true, explanation: "Olumsuz Past Perfect: hadn't + V3." },
      { type: "fill", prompt: "I would have bought it if I ___ had enough money.", answers: ["had"], tr: "Yeterince param olsaydı onu alırdım.", explanation: "If + had + V3: had had (yeterli param olsaydı)." },
      { type: "fill", prompt: "If you had called me, I ___ (come) to pick you up.", answers: ["would have come", "would've come", "could have come", "could've come"], tr: "Beni arasaydın seni almaya gelirdim.", form: true, explanation: "Ana cümle: would have + V3 (come - came - come)." },
      { type: "order", prompt: "Bilseydim sana söylerdim.", words: ["If", "I", "had", "known", "I", "would", "have", "told", "you"], explanation: "If + had + V3, would have + V3." },
      { type: "order", prompt: "Otobüsü kaçırmasaydı geç kalmazdı.", words: ["If", "she", "hadn't", "missed", "the", "bus", "she", "wouldn't", "have", "been", "late"], explanation: "Olumsuz üçüncü tip koşul." },
      { type: "order", prompt: "Daha erken gelseydik onu görebilirdik.", words: ["If", "we", "had", "come", "earlier", "we", "could", "have", "seen", "him"], explanation: "could have + V3: geçmişteki kullanılmamış imkân." },
    ],
  },

  // ───────────── 6. Wish / If only ─────────────
  {
    id: "wish",
    level: "B2",
    title: "Keşke: Wish ve If only",
    titleEn: "Wish / If only (present, past, would)",
    summary: "Bugünkü, geçmişteki ve başkalarının davranışlarıyla ilgili dileklerinizi ve pişmanlıklarınızı wish ve if only ile anlatmayı öğrenin.",
    keyPoints: [
      "Bugün için keşke: wish + Past Simple (I wish I had a car).",
      "Geçmiş için keşke: wish + Past Perfect (I wish I had gone).",
      "Başkasının davranışından şikâyet: wish + would (I wish he would stop).",
      "Yetenek için: wish + could (I wish I could swim).",
      "“If only” aynı yapıları kullanır ama daha güçlü bir duygu taşır.",
    ],
    sections: [
      {
        heading: "Bugünkü durumlar: wish + Past Simple",
        text: "Şu anki durumdan memnun değilsek ve farklı olmasını istiyorsak “wish + Past Simple” kullanırız. Zaman geçmiş görünse de anlam şimdiki zamandır; tıpkı ikinci tip koşul cümlelerindeki gibi. Resmi dilde “be” fiili tüm şahıslarla “were” olabilir.",
        table: {
          head: ["Gerçek durum", "Dilek"],
          rows: [
            ["I don't have a car.", "I wish I had a car."],
            ["I live in a small flat.", "I wish I lived in a bigger flat."],
            ["She isn't here.", "I wish she was / were here."],
            ["I can't speak Spanish.", "I wish I could speak Spanish."],
          ],
        },
        examples: [
          { en: "I wish I had more free time.", tr: "Keşke daha fazla boş vaktim olsa." },
          { en: "I wish I knew the answer.", tr: "Keşke cevabı bilsem." },
          { en: "I wish it weren't so cold today.", tr: "Keşke bugün hava bu kadar soğuk olmasa." },
          { en: "She wishes she could play the guitar.", tr: "Keşke gitar çalabilse diyor." },
        ],
        tip: "Türkçede “keşke ... olsa” deriz ve fiil şimdiki zamanda kalır. İngilizcede ise bir adım geri gideriz: bugün için Past Simple.",
      },
      {
        heading: "Geçmişteki pişmanlıklar: wish + Past Perfect",
        text: "Geçmişte yaptığımız ya da yapmadığımız bir şeyden pişmanlık duyuyorsak “wish + had + V3” kullanırız. Türkçedeki “keşke ... saydım / -masaydım” yapısının karşılığıdır.",
        table: {
          head: ["Gerçek durum", "Pişmanlık"],
          rows: [
            ["I didn't study.", "I wish I had studied."],
            ["I said something stupid.", "I wish I hadn't said that."],
            ["We didn't go to the concert.", "I wish we had gone to the concert."],
          ],
        },
        examples: [
          { en: "I wish I had listened to my parents.", tr: "Keşke ailemi dinleseydim." },
          { en: "I wish I hadn't eaten so much.", tr: "Keşke bu kadar çok yemeseydim." },
          { en: "He wishes he had taken that job.", tr: "Keşke o işi kabul etseydim diyor." },
          { en: "I wish you had told me the truth.", tr: "Keşke bana doğruyu söyleseydin." },
        ],
      },
      {
        heading: "Şikâyet ve rahatsızlık: wish + would",
        text: "Başka birinin davranışından rahatsızsak ve değişmesini istiyorsak “wish + kişi + would + V1” kullanırız. Bu yapı genellikle şikâyet tonu taşır. Kendimiz için kullanılmaz: “I wish I would...” yanlıştır. Değiştirilemeyecek durumlar için de kullanılmaz.",
        examples: [
          { en: "I wish you would stop interrupting me.", tr: "Keşke sözümü kesmeyi bıraksan." },
          { en: "I wish my neighbours wouldn't play loud music at night.", tr: "Keşke komşularım gece yüksek sesle müzik çalmasa." },
          { en: "I wish it would stop raining.", tr: "Keşke yağmur dursa." },
          { en: "I wish he would answer his phone.", tr: "Keşke telefonunu açsa." },
        ],
        tip: "Kendiniz için “would” değil “could” kullanın: “I wish I could come” (Keşke gelebilsem).",
      },
      {
        heading: "If only: daha güçlü bir “keşke”",
        text: "“If only” wish ile aynı yapıları kullanır ama daha duygusal ve vurguludur. Türkçedeki “Ah keşke...” ifadesine benzer. Genellikle tek başına, ünlem gibi kullanılır.",
        table: {
          head: ["Zaman", "Yapı", "Örnek"],
          rows: [
            ["Şimdi", "If only + Past Simple", "If only I were taller!"],
            ["Geçmiş", "If only + Past Perfect", "If only I had known!"],
            ["Şikâyet", "If only + would", "If only he would listen!"],
          ],
        },
        examples: [
          { en: "If only I had more money!", tr: "Ah, keşke daha çok param olsa!" },
          { en: "If only we hadn't missed the plane!", tr: "Ah, keşke uçağı kaçırmasaydık!" },
          { en: "If only she would call me!", tr: "Ah, keşke beni arasa!" },
        ],
      },
    ],
    mistakes: [
      { wrong: "I wish I have a bigger house.", right: "I wish I had a bigger house.", note: "Bugünkü dilekler için wish + Past Simple kullanılır." },
      { wrong: "I wish I didn't say that yesterday.", right: "I wish I hadn't said that yesterday.", note: "Geçmişteki pişmanlık için Past Perfect gerekir." },
      { wrong: "I wish I would be rich.", right: "I wish I were rich.", note: "“wish + would” kendimiz için kullanılmaz; durum bildiren fiillerle de kullanılmaz." },
      { wrong: "I wish I can drive.", right: "I wish I could drive.", note: "Yetenek dileklerinde “can” yerine “could” kullanılır." },
    ],
    questions: [
      { type: "choice", prompt: "I wish I ___ how to cook. (Şu an bilmiyorum.)", options: ["know", "knew", "had known", "would know"], answer: "knew", explanation: "Bugünkü durum için wish + Past Simple." },
      { type: "choice", prompt: "I wish I ___ to the party last night. It was great!", options: ["went", "had gone", "would go", "have gone"], answer: "had gone", explanation: "Geçmişteki pişmanlık: wish + had + V3." },
      { type: "choice", prompt: "I wish you ___ leaving your clothes on the floor!", options: ["stopped", "would stop", "had stopped", "stop"], answer: "would stop", explanation: "Başkasının davranışından şikâyet: wish + would." },
      { type: "choice", prompt: "I wish I ___ speak Japanese.", options: ["can", "could", "would", "will"], answer: "could", explanation: "Yetenek dileği: wish + could." },
      { type: "choice", prompt: "If only I ___ so much money last month!", options: ["didn't spend", "hadn't spent", "wouldn't spend", "don't spend"], answer: "hadn't spent", explanation: "“last month” geçmiş: If only + Past Perfect." },
      { type: "choice", prompt: "Which sentence is correct?", options: ["I wish I would be taller.", "I wish I were taller.", "I wish I am taller.", "I wish I had been taller now."], answer: "I wish I were taller.", explanation: "Bugünkü durum: wish + were/was. “wish + would” kendimiz için kullanılmaz." },
      { type: "fill", prompt: "I wish I ___ (not / eat) that pizza. I feel sick now.", answers: ["hadn't eaten", "had not eaten"], tr: "Keşke o pizzayı yemeseydim. Şimdi midem bulanıyor.", form: true, explanation: "Geçmişteki pişmanlık: hadn't + V3." },
      { type: "fill", prompt: "I wish it ___ (be) summer. I hate winter.", answers: ["was", "were"], tr: "Keşke yaz olsa. Kıştan nefret ederim.", form: true, explanation: "Bugünkü dilek: was ya da were." },
      { type: "fill", prompt: "I wish my brother ___ borrow my things without asking.", answers: ["wouldn't", "would not"], tr: "Keşke erkek kardeşim eşyalarımı sormadan almasa.", explanation: "Şikâyet: wish + kişi + wouldn't + V1." },
      { type: "order", prompt: "Keşke daha çok boş vaktim olsa.", words: ["I", "wish", "I", "had", "more", "free", "time"], explanation: "wish + Past Simple." },
      { type: "order", prompt: "Keşke ona doğruyu söyleseydim.", words: ["I", "wish", "I", "had", "told", "her", "the", "truth"], explanation: "wish + had + V3." },
      { type: "order", prompt: "Keşke yağmur dursa.", words: ["I", "wish", "it", "would", "stop", "raining"], explanation: "Değişmesini istediğimiz rahatsız edici durum: wish + would." },
    ],
  },

  // ───────────── 7. Modals of Deduction ─────────────
  {
    id: "modals-deduction",
    level: "B2",
    title: "Çıkarım Modalları: Şimdi ve Geçmiş",
    titleEn: "Modals of Deduction: Present & Past",
    summary: "Kanıtlara dayanarak “olmalı, olabilir, olamaz” demek için must, might, could, can't yapılarını hem şimdi hem geçmiş için öğrenin.",
    keyPoints: [
      "must = kesin olmalı (%95), can't = kesinlikle olamaz (%95).",
      "might / may / could = olabilir, belki (%50).",
      "Şimdi: modal + V1 / be + V-ing (She must be tired).",
      "Geçmiş: modal + have + V3 (She must have been tired).",
      "Olumsuz kesin çıkarımda “mustn't” değil “can't” kullanılır.",
    ],
    sections: [
      {
        heading: "Ne kadar eminiz?",
        text: "Çıkarım modalları bir şeyi kesin bilmediğimizde, ipuçlarından yola çıkarak tahmin yürütmek için kullanılır. Türkçedeki “-malı / -meli” (yorgun olmalı), “olabilir” ve “olamaz” ifadelerinin karşılığıdır. Seçeceğimiz modal, ne kadar emin olduğumuza bağlıdır.",
        table: {
          head: ["Emin olma derecesi", "Modal", "Türkçe"],
          rows: [
            ["Neredeyse kesin evet", "must", "-malı / -meli"],
            ["Mümkün", "might / may / could", "olabilir, belki"],
            ["Mümkün değil (olumsuz)", "might not / may not", "olmayabilir"],
            ["Neredeyse kesin hayır", "can't / couldn't", "olamaz"],
          ],
        },
        examples: [
          { en: "He's been working for twelve hours. He must be exhausted.", tr: "On iki saattir çalışıyor. Çok yorgun olmalı." },
          { en: "Take an umbrella. It might rain later.", tr: "Şemsiye al. Sonra yağmur yağabilir." },
          { en: "That can't be Ali. He's in Germany this week.", tr: "O Ali olamaz. Bu hafta Almanya'da." },
          { en: "She may not know about the meeting.", tr: "Toplantıdan haberi olmayabilir." },
        ],
      },
      {
        heading: "Şimdiki zaman için çıkarım",
        text: "Şu anki bir durum hakkında tahmin yürütürken modal + V1 kullanılır. Şu anda devam eden bir eylem için modal + be + V-ing kullanılır.",
        table: {
          head: ["Yapı", "Örnek", "Türkçe"],
          rows: [
            ["must + V1", "She must know him.", "Onu tanıyor olmalı."],
            ["might + be + V-ing", "They might be sleeping.", "Uyuyor olabilirler."],
            ["can't + be", "It can't be true.", "Bu doğru olamaz."],
            ["could + be", "The keys could be in the car.", "Anahtarlar arabada olabilir."],
          ],
        },
        examples: [
          { en: "The lights are on. They must be at home.", tr: "Işıklar yanıyor. Evde olmalılar." },
          { en: "He isn't answering. He might be driving.", tr: "Cevap vermiyor. Araba kullanıyor olabilir." },
          { en: "You can't be hungry! You've just had lunch.", tr: "Aç olamazsın! Daha yeni öğle yemeği yedin." },
          { en: "She speaks perfect French. She must be French.", tr: "Mükemmel Fransızca konuşuyor. Fransız olmalı." },
        ],
        tip: "“must” in tersi “mustn't” değildir! “mustn't” yasak anlamı taşır. Kesin olumsuz çıkarım için “can't” kullanın: “He can't be at home.”",
      },
      {
        heading: "Geçmiş için çıkarım: modal + have + V3",
        text: "Geçmişte olmuş bir şey hakkında tahmin yürütürken modal + have + V3 kullanılır. Türkçedeki “-mış olmalı”, “-mış olabilir”, “-mış olamaz” yapılarına karşılık gelir.",
        table: {
          head: ["Yapı", "Örnek", "Türkçe"],
          rows: [
            ["must have + V3", "She must have forgotten.", "Unutmuş olmalı."],
            ["might / may / could have + V3", "He might have missed the bus.", "Otobüsü kaçırmış olabilir."],
            ["might not / may not have + V3", "They may not have heard.", "Duymamış olabilirler."],
            ["can't / couldn't have + V3", "She can't have seen us.", "Bizi görmüş olamaz."],
          ],
        },
        examples: [
          { en: "The ground is wet. It must have rained last night.", tr: "Yer ıslak. Dün gece yağmur yağmış olmalı." },
          { en: "I can't find my wallet. I might have left it at the café.", tr: "Cüzdanımı bulamıyorum. Kafede bırakmış olabilirim." },
          { en: "He can't have stolen the money. He was with me all day.", tr: "Parayı o çalmış olamaz. Bütün gün benimleydi." },
          { en: "She didn't come to the party. She may not have received the invitation.", tr: "Partiye gelmedi. Davetiyeyi almamış olabilir." },
        ],
        tip: "Geçmiş için “must” in Past Simple hali yoktur. “He musted” ya da “He must went” denmez; her zaman “must have + V3” kullanılır.",
      },
      {
        heading: "could have: iki farklı anlam",
        text: "“could have + V3” iki anlama gelebilir: (1) Geçmişe dair bir ihtimal (“-mış olabilir”) ve (2) geçmişte var olan ama gerçekleşmemiş bir imkân (“-abilirdi”). Bağlam hangi anlamın kastedildiğini gösterir. İkinci anlam “Modals Past” konusunda ayrıca ele alınır.",
        examples: [
          { en: "Where's Ayşe? — She could have gone home early.", tr: "Ayşe nerede? — Eve erken gitmiş olabilir." },
          { en: "You could have been killed! Why were you driving so fast?", tr: "Ölebilirdin! Neden o kadar hızlı kullanıyordun?" },
          { en: "The thief could have entered through the window.", tr: "Hırsız pencereden girmiş olabilir." },
        ],
      },
    ],
    mistakes: [
      { wrong: "He mustn't be at home. His car isn't here.", right: "He can't be at home. His car isn't here.", note: "Kesin olumsuz çıkarım için “can't” kullanılır; “mustn't” yasak bildirir." },
      { wrong: "She must forgot her keys.", right: "She must have forgotten her keys.", note: "Geçmiş çıkarım: must + have + V3." },
      { wrong: "They might have went home.", right: "They might have gone home.", note: "“have” den sonra V3 gelir: go - went - gone." },
      { wrong: "It can't have be easy.", right: "It can't have been easy.", note: "“have” dan sonra “be” değil V3 hali “been” gelir." },
    ],
    questions: [
      { type: "choice", prompt: "She has three jobs. She ___ be very busy.", options: ["must", "can't", "mustn't", "needn't"], answer: "must", explanation: "Kanıta dayalı kesin olumlu çıkarım: must." },
      { type: "choice", prompt: "That ___ be Mehmet. He's on holiday in Spain.", options: ["must", "can't", "might", "should"], answer: "can't", explanation: "Kesin olumsuz çıkarım: can't." },
      { type: "choice", prompt: "The streets are wet. It ___ during the night.", options: ["must rain", "must have rained", "can't have rained", "must rained"], answer: "must have rained", explanation: "Geçmişe dair kesin çıkarım: must have + V3." },
      { type: "choice", prompt: "I'm not sure where Jack is. He ___ in the library.", options: ["must be", "can't be", "might be", "must have been"], answer: "might be", explanation: "Emin değiliz, ihtimal: might be." },
      { type: "choice", prompt: "She ___ the email. She replied to it an hour ago.", options: ["can't have read", "must have read", "might not read", "mustn't have read"], answer: "must have read", explanation: "Cevap verdiğine göre okumuş olmalı: must have read." },
      { type: "choice", prompt: "He ___ the exam. He didn't study at all and it was very difficult.", options: ["must have passed", "can't have passed", "must pass", "can't pass"], answer: "can't have passed", explanation: "Geçmişe dair kesin olumsuz çıkarım: can't have + V3." },
      { type: "fill", prompt: "I can't find my phone. I might ___ left it in the taxi.", answers: ["have"], tr: "Telefonumu bulamıyorum. Takside bırakmış olabilirim.", explanation: "Geçmiş ihtimal: might have + V3." },
      { type: "fill", prompt: "You ___ be serious! That's impossible. (olamaz)", answers: ["can't", "cannot"], tr: "Ciddi olamazsın! Bu imkânsız.", explanation: "Kesin olumsuz çıkarım: can't." },
      { type: "fill", prompt: "They didn't answer the door. They must have ___ (go) out.", answers: ["gone"], tr: "Kapıyı açmadılar. Dışarı çıkmış olmalılar.", form: true, explanation: "must have + V3: gone." },
      { type: "order", prompt: "Çok yorgun olmalı.", words: ["She", "must", "be", "very", "tired"], explanation: "Şimdiki zaman çıkarımı: must + be." },
      { type: "order", prompt: "Otobüsü kaçırmış olabilir.", words: ["He", "might", "have", "missed", "the", "bus"], explanation: "Geçmiş ihtimal: might have + V3." },
      { type: "order", prompt: "Bizi görmüş olamazlar.", words: ["They", "can't", "have", "seen", "us"], explanation: "Geçmişe dair kesin olumsuz çıkarım: can't have + V3." },
    ],
  },

  // ───────────── 8. Modals Past ─────────────
  {
    id: "modals-past",
    level: "B2",
    title: "Geçmişe Dair Modallar: Should have, Could have...",
    titleEn: "Should have / Could have / Would have / Needn't have",
    summary: "Geçmişteki hatalar, kaçırılan fırsatlar ve gereksiz yapılan işler hakkında konuşmak için modal + have + V3 yapılarını öğrenin.",
    keyPoints: [
      "should have + V3 = yapmalıydın (ama yapmadın): eleştiri, pişmanlık.",
      "could have + V3 = yapabilirdin (imkân vardı ama kullanılmadı).",
      "would have + V3 = yapardım (ama bir şey engel oldu).",
      "needn't have + V3 = yaptın ama gerek yoktu.",
      "didn't need to + V1 = gerek yoktu (yapılıp yapılmadığı belirsiz ya da yapılmadı).",
    ],
    sections: [
      {
        heading: "should have / shouldn't have: eleştiri ve pişmanlık",
        text: "Geçmişte doğru olanı yapmadığımızı ya da yanlış bir şey yaptığımızı söylemek için kullanılır. Türkçedeki “-malıydım / -mamalıydım” yapısının karşılığıdır. Kendimiz için pişmanlık, başkası için eleştiri anlatır. “ought to have + V3” aynı anlamdadır ama daha resmidir.",
        table: {
          head: ["Yapı", "Örnek", "Gerçekte ne oldu?"],
          rows: [
            ["should have + V3", "I should have studied.", "Çalışmadım."],
            ["shouldn't have + V3", "You shouldn't have shouted.", "Bağırdın."],
            ["ought to have + V3", "We ought to have booked.", "Rezervasyon yapmadık."],
          ],
        },
        examples: [
          { en: "I should have listened to your advice.", tr: "Tavsiyeni dinlemeliydim." },
          { en: "You shouldn't have spent all your money.", tr: "Bütün paranı harcamamalıydın." },
          { en: "We should have left earlier. Now we're stuck in traffic.", tr: "Daha erken çıkmalıydık. Şimdi trafikte sıkıştık." },
          { en: "She shouldn't have said that to her boss.", tr: "Patronuna bunu söylememeliydi." },
        ],
        tip: "Birisi size hediye verdiğinde “You shouldn't have!” (Zahmet etmeseydin!) demek çok yaygın ve kibar bir tepkidir.",
      },
      {
        heading: "could have: kaçırılan fırsatlar ve imkânlar",
        text: "“could have + V3” geçmişte mümkün olan ama gerçekleşmeyen bir şeyi anlatır: “-abilirdin / -abilirdim”. Bazen hafif bir sitem içerir. Olumsuz “couldn't have + V3” ise bir şeyin imkânsız olduğunu, ya da “daha iyisi olamazdı” anlamını verir.",
        examples: [
          { en: "You could have told me you were coming!", tr: "Geleceğini bana söyleyebilirdin!" },
          { en: "I could have become a doctor, but I chose music.", tr: "Doktor olabilirdim ama müziği seçtim." },
          { en: "Be careful! You could have fallen.", tr: "Dikkat et! Düşebilirdin." },
          { en: "The holiday was perfect. It couldn't have been better.", tr: "Tatil mükemmeldi. Daha iyi olamazdı." },
        ],
      },
      {
        heading: "would have: gerçekleşmemiş niyetler",
        text: "“would have + V3” geçmişte yapmak isteyip bir engel yüzünden yapamadığımız şeyleri anlatır. Genellikle bir “but” cümlesi ya da gizli bir koşul vardır. Üçüncü tip koşul cümlelerinin ana cümlesidir.",
        examples: [
          { en: "I would have called you, but my phone was dead.", tr: "Seni arardım ama telefonumun şarjı bitmişti." },
          { en: "She would have come to the wedding, but she was ill.", tr: "Düğüne gelirdi ama hastaydı." },
          { en: "I wouldn't have bought it without your advice.", tr: "Senin tavsiyen olmasaydı onu almazdım." },
          { en: "We would have helped if we had known.", tr: "Bilseydik yardım ederdik." },
        ],
      },
      {
        heading: "needn't have ve didn't need to",
        text: "Bu iki yapı Türkçede ikisi de “gerek yoktu” diye çevrilir ama anlamları farklıdır. “needn't have + V3”: yaptık ama sonradan gereksiz olduğunu anladık. “didn't need to + V1”: gerek yoktu, genellikle de yapmadık (ya da yapıp yapmadığımız önemli değil).",
        table: {
          head: ["Yapı", "Örnek", "Anlam"],
          rows: [
            ["needn't have + V3", "I needn't have cooked. They had already eaten.", "Yemek yaptım ama gerek yokmuş."],
            ["didn't need to + V1", "I didn't need to cook. They had already eaten.", "Yemek yapmama gerek yoktu (yapmadım)."],
          ],
        },
        examples: [
          { en: "You needn't have brought a present, but thank you!", tr: "Hediye getirmene gerek yoktu ama teşekkürler!" },
          { en: "We needn't have hurried. The train was 20 minutes late.", tr: "Acele etmemize gerek yokmuş. Tren 20 dakika gecikti." },
          { en: "I didn't need to take a taxi because my friend gave me a lift.", tr: "Taksiye binmeme gerek kalmadı çünkü arkadaşım beni arabayla bıraktı." },
          { en: "She didn't need to work on Saturday, so she slept late.", tr: "Cumartesi çalışması gerekmiyordu, o yüzden geç saate kadar uyudu." },
        ],
        tip: "“needn't have” in arkasından her zaman bir pişmanlık ya da boşa gitmiş bir çaba vardır: “Şemsiye aldım ama yağmur yağmadı” → “I needn't have taken an umbrella.”",
      },
    ],
    mistakes: [
      { wrong: "I should studied more.", right: "I should have studied more.", note: "Geçmişe dair eleştiri: should + have + V3." },
      { wrong: "You should have came earlier.", right: "You should have come earlier.", note: "“have” dan sonra V3 gelir: come - came - come." },
      { wrong: "I needn't have to buy milk.", right: "I needn't have bought milk.", note: "Kalıp: needn't have + V3. “have to” eklenmez." },
      { wrong: "I could call you, but I forgot.", right: "I could have called you, but I forgot.", note: "Geçmişte kullanılmamış bir imkân için “could have + V3” gerekir." },
    ],
    questions: [
      { type: "choice", prompt: "I failed the test. I ___ harder.", options: ["should study", "should have studied", "must have studied", "needn't have studied"], answer: "should have studied", explanation: "Geçmişteki pişmanlık: should have + V3." },
      { type: "choice", prompt: "You ___ me! I would have helped you.", options: ["could have asked", "must have asked", "can't have asked", "needn't have asked"], answer: "could have asked", explanation: "Kullanılmamış bir imkân, sitem: could have + V3." },
      { type: "choice", prompt: "I ___ to the party, but I had to work.", options: ["would go", "would have gone", "should go", "must have gone"], answer: "would have gone", explanation: "Gerçekleşmemiş niyet: would have + V3." },
      { type: "choice", prompt: "We ___ so much food. Only half the guests came.", options: ["didn't need to make", "needn't have made", "shouldn't make", "couldn't have made"], answer: "needn't have made", explanation: "Yemeği yaptık ama gereksiz çıktı: needn't have + V3." },
      { type: "choice", prompt: "You ___ so fast. You could have had an accident.", options: ["shouldn't have driven", "needn't drive", "couldn't drive", "wouldn't have driven"], answer: "shouldn't have driven", explanation: "Geçmişteki yanlış davranışı eleştirme: shouldn't have + V3." },
      { type: "choice", prompt: "My friend picked me up, so I ___ a taxi.", options: ["needn't have taken", "didn't need to take", "shouldn't have taken", "couldn't have taken"], answer: "didn't need to take", explanation: "Gerek yoktu ve taksiye binmedim: didn't need to + V1." },
      { type: "fill", prompt: "You should ___ (tell) me earlier!", answers: ["have told"], tr: "Bana daha önce söylemeliydin!", form: true, explanation: "should have + V3: told." },
      { type: "fill", prompt: "The film was boring. We ___ have gone to the cinema. (gitmemeliydik)", answers: ["shouldn't", "should not"], tr: "Film sıkıcıydı. Sinemaya gitmemeliydik.", explanation: "Olumsuz eleştiri: shouldn't have + V3." },
      { type: "fill", prompt: "I ___ have bought a new dress. Nobody dressed up at the party. (gerek yokmuş)", answers: ["needn't", "need not"], tr: "Yeni elbise almama gerek yokmuş. Partide kimse şık giyinmemişti.", explanation: "Yapıldı ama gereksizdi: needn't have + V3." },
      { type: "order", prompt: "Daha erken çıkmalıydık.", words: ["We", "should", "have", "left", "earlier"], explanation: "should have + V3." },
      { type: "order", prompt: "Seni arardım ama telefonumun şarjı bitmişti.", words: ["I", "would", "have", "called", "you", "but", "my", "phone", "was", "dead"], explanation: "would have + V3 + but: gerçekleşmemiş niyet." },
      { type: "order", prompt: "Kendini yaralayabilirdin.", words: ["You", "could", "have", "hurt", "yourself"], explanation: "could have + V3: gerçekleşmemiş bir ihtimal." },
    ],
  },
]

export default B2_2
