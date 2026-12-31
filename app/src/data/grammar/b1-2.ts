import type { GrammarTopic } from '../../types'

const B1_2: GrammarTopic[] = [
  // ───────────── Used to / Would ─────────────
  {
    id: "used-to",
    level: "B1",
    title: "Eski Alışkanlıklar: Used to / Would ve Be/Get Used to",
    titleEn: "Used to / Would & Be / Get Used to",
    summary: "Geçmişteki alışkanlıkları “used to” ve “would” ile, bir şeye alışık olmayı ise “be/get used to + -ing” ile anlatırız.",
    keyPoints: [
      "used to + yalın fiil = eskiden ...rdı (artık değil).",
      "Olumsuz ve soru: didn't use to / Did you use to...? (d yok).",
      "would + yalın fiil sadece tekrarlanan eylemler için; durumlar için kullanılmaz.",
      "be used to + -ing / isim = bir şeye alışık olmak.",
      "get used to + -ing / isim = bir şeye alışmak (süreç).",
    ],
    sections: [
      {
        heading: "used to: eskiden ...rdı",
        text: "“used to + yalın fiil” geçmişte düzenli olarak yapılan ama artık yapılmayan alışkanlıkları ya da artık geçerli olmayan durumları anlatır. Türkçedeki “eskiden ...rdı / ...rdım” yapısının tam karşılığıdır. Bütün öznelerle aynıdır.",
        table: {
          head: ["", "Yapı", "Örnek"],
          rows: [
            ["Olumlu", "used to + V1", "I used to smoke."],
            ["Olumsuz", "didn't use to + V1", "I didn't use to like coffee."],
            ["Soru", "Did + özne + use to + V1?", "Did you use to live here?"],
          ],
        },
        examples: [
          { en: "I used to play football every weekend.", tr: "Eskiden her hafta sonu futbol oynardım." },
          { en: "She used to have long hair.", tr: "Eskiden uzun saçları vardı." },
          { en: "We didn't use to have a car.", tr: "Eskiden arabamız yoktu." },
          { en: "Did you use to wear glasses?", tr: "Eskiden gözlük takar mıydın?" },
        ],
        tip: "Olumsuz ve soru cümlelerinde “did” geçmişi zaten gösterdiği için “use to” yazılır, “used to” değil.",
      },
      {
        heading: "would: geçmişteki tekrarlanan eylemler",
        text: "“would + yalın fiil” de geçmişteki tekrarlanan eylemleri anlatabilir; özellikle anılar anlatılırken kullanılır. Ancak would sadece eylemler (her yaz giderdik, akşamları okurdu) için kullanılır; durumlar (sahip olmak, yaşamak, sevmek, olmak) için kullanılmaz. Durumlar için used to gerekir.",
        table: {
          head: ["", "used to", "would"],
          rows: [
            ["Tekrarlanan eylem", "✓ We used to go to the beach.", "✓ We would go to the beach."],
            ["Durum (be, have, live, like)", "✓ I used to have a dog.", "✗ I would have a dog."],
          ],
        },
        examples: [
          { en: "Every summer we would visit my grandparents in the village.", tr: "Her yaz köyde dedemle ninemi ziyaret ederdik." },
          { en: "My father would read us a story every night.", tr: "Babam her gece bize hikâye okurdu." },
          { en: "I used to live in Bursa.", tr: "Eskiden Bursa'da yaşardım." },
          { en: "He used to be very shy.", tr: "Eskiden çok utangaçtı." },
        ],
      },
      {
        heading: "be used to + -ing: alışık olmak",
        text: "“be used to” tamamen farklı bir yapıdır: “bir şeye alışık olmak” demektir. Arkasından isim ya da fiil-ing gelir. “to” burada bir edattır, bu yüzden yalın fiil gelmez. be fiili zamana göre değişir (am/is/are/was/were).",
        examples: [
          { en: "I'm used to getting up early.", tr: "Erken kalkmaya alışığım." },
          { en: "She isn't used to the cold weather.", tr: "Soğuk havaya alışık değil." },
          { en: "Are you used to driving on the left?", tr: "Soldan araba sürmeye alışık mısın?" },
          { en: "We were used to the noise.", tr: "Gürültüye alışkındık." },
        ],
        tip: "“I'm used to work” yanlıştır. Doğrusu “I'm used to working” (çalışmaya alışığım).",
      },
      {
        heading: "get used to: alışmak",
        text: "“get used to” alışma sürecini anlatır: “alışmak”. Yine arkasından isim ya da fiil-ing gelir. Her zamanla kullanılabilir: I'm getting used to, I got used to, I'll get used to, I can't get used to.",
        examples: [
          { en: "I'm getting used to my new job.", tr: "Yeni işime alışıyorum." },
          { en: "It took me a year to get used to living in London.", tr: "Londra'da yaşamaya alışmam bir yıl sürdü." },
          { en: "Don't worry, you'll get used to it.", tr: "Merak etme, alışırsın." },
          { en: "I can't get used to the food here.", tr: "Buradaki yemeklere alışamıyorum." },
        ],
      },
      {
        heading: "Üçünü karşılaştıralım",
        table: {
          head: ["Yapı", "Anlam", "Örnek"],
          rows: [
            ["used to + V1", "eskiden ...rdı", "I used to work at night."],
            ["be used to + V-ing", "...maya alışık olmak", "I'm used to working at night."],
            ["get used to + V-ing", "...maya alışmak", "I'm getting used to working at night."],
          ],
        },
        text: "Bu üç yapı birbirine çok benzer göründüğü için sık karıştırılır. Ayırt etmenin en kolay yolu: önünde be/get var mı, arkasından V1 mi -ing mi geliyor?",
        examples: [
          { en: "I used to work at night.", tr: "Eskiden gece çalışırdım." },
          { en: "I'm used to working at night.", tr: "Gece çalışmaya alışığım." },
          { en: "I'm getting used to working at night.", tr: "Gece çalışmaya alışıyorum." },
        ],
      },
    ],
    mistakes: [
      { wrong: "I use to play tennis when I was young.", right: "I used to play tennis when I was young.", note: "Olumlu cümlede “used to” yazılır." },
      { wrong: "Did you used to live here?", right: "Did you use to live here?", note: "did'den sonra “use to” gelir." },
      { wrong: "I'm used to wake up early.", right: "I'm used to waking up early.", note: "be used to'dan sonra fiil -ing alır." },
      { wrong: "When I was a child, I would have a cat.", right: "When I was a child, I used to have a cat.", note: "“have” bir durumdur; durumlar için would kullanılmaz." },
      { wrong: "I usually used to go there.", right: "I used to go there. / I usually went there.", note: "“used to” zaten alışkanlık anlamı taşır; usually ile birlikte gereksizdir." },
    ],
    questions: [
      { type: "choice", prompt: "I ___ smoke, but I stopped five years ago.", options: ["used to", "am used to", "use to", "was used to"], answer: "used to", explanation: "Eskiden yapılan ama artık yapılmayan alışkanlık: used to + V1." },
      { type: "choice", prompt: "Did you ___ have a bike when you were a child?", options: ["used to", "use to", "using to", "be used to"], answer: "use to", explanation: "Soruda did'den sonra “use to”." },
      { type: "choice", prompt: "She has lived in Norway for years, so she's used to ___ cold winters.", options: ["have", "having", "had", "has"], answer: "having", explanation: "be used to + -ing." },
      { type: "choice", prompt: "Hangisi YANLIŞTIR?", options: ["We would go fishing every Sunday.", "My grandmother would tell us stories.", "I would live in a small flat.", "I used to live in a small flat."], answer: "I would live in a small flat.", explanation: "“live” bir durumdur; geçmiş durumlar için would değil used to kullanılır." },
      { type: "choice", prompt: "It was hard at first, but I soon got used to ___ on the left.", options: ["drive", "driving", "drove", "be driving"], answer: "driving", explanation: "get used to + -ing." },
      { type: "choice", prompt: "There ___ a cinema here, but now it's a supermarket.", options: ["would be", "used to be", "is used to be", "was used to"], answer: "used to be", explanation: "Geçmişteki durum: used to be." },
      { type: "fill", prompt: "I didn't ___ to like vegetables, but now I love them.", answers: ["use"], tr: "Eskiden sebze sevmezdim ama şimdi bayılıyorum.", explanation: "didn't + use to." },
      { type: "fill", prompt: "He isn't used to ___ (work) at weekends.", answers: ["working"], tr: "Hafta sonları çalışmaya alışkın değil.", form: true, explanation: "be used to + -ing." },
      { type: "fill", prompt: "Don't worry. You'll soon ___ used to the new system.", answers: ["get"], tr: "Merak etme. Yakında yeni sisteme alışırsın.", explanation: "Alışma süreci: get used to." },
      { type: "order", prompt: "Eskiden çok kitap okurdum.", words: ["I", "used", "to", "read", "a", "lot", "of", "books"], explanation: "used to + V1." },
      { type: "order", prompt: "Erken kalkmaya alışkın değilim.", words: ["I'm", "not", "used", "to", "getting", "up", "early"], explanation: "be used to + -ing, olumsuz." },
      { type: "order", prompt: "Yeni şehrime alışıyorum.", words: ["I'm", "getting", "used", "to", "my", "new", "city"], explanation: "get used to + isim, süreç: am getting used to." },
    ],
  },

  // ───────────── Zero & First Conditional ─────────────
  {
    id: "zero-first-conditional",
    level: "B1",
    title: "Koşul Cümleleri: Type 0 ve Type 1",
    titleEn: "Zero & First Conditional",
    summary: "Her zaman doğru olan genel gerçekler için Zero Conditional, gelecekte gerçekleşmesi muhtemel durumlar için First Conditional kullanılır.",
    keyPoints: [
      "Zero: If + Present Simple, Present Simple (genel gerçek).",
      "First: If + Present Simple, will + V1 (gerçek olasılık).",
      "if cümlesinde will KULLANILMAZ: If it rains (If it will rain değil).",
      "unless = if ... not (-medikçe, -mezse).",
      "if cümlesi başta ise virgül konur, sonda ise konmaz.",
    ],
    sections: [
      {
        heading: "Zero Conditional: genel gerçekler",
        text: "Her zaman doğru olan bilimsel gerçekler, kurallar ve alışkanlıklar için kullanılır. Her iki tarafta da Present Simple vardır. Burada “if” neredeyse “when” (-dığında) anlamındadır.",
        table: {
          head: ["If cümlesi", "Ana cümle"],
          rows: [
            ["If + Present Simple", "Present Simple"],
            ["If you heat ice,", "it melts."],
            ["If I drink coffee at night,", "I can't sleep."],
          ],
        },
        examples: [
          { en: "If you heat water to 100 degrees, it boils.", tr: "Suyu 100 dereceye ısıtırsan kaynar." },
          { en: "If I don't eat breakfast, I get a headache.", tr: "Kahvaltı yapmazsam başım ağrır." },
          { en: "Plants die if they don't get water.", tr: "Bitkiler su almazsa ölür." },
          { en: "If you press this button, the machine stops.", tr: "Bu düğmeye basarsan makine durur." },
        ],
      },
      {
        heading: "First Conditional: gerçek olasılıklar",
        text: "Gelecekte gerçekleşmesi mümkün, gerçekçi durumları ve sonuçlarını anlatır. if cümlesinde Present Simple, ana cümlede will + V1 kullanılır. Türkçedeki “-ırsa ... -acak” yapısına karşılık gelir.",
        table: {
          head: ["If cümlesi", "Ana cümle"],
          rows: [
            ["If + Present Simple", "will / won't + V1"],
            ["If it rains tomorrow,", "we'll stay at home."],
            ["If you don't hurry,", "you'll miss the bus."],
          ],
        },
        examples: [
          { en: "If it rains tomorrow, we'll stay at home.", tr: "Yarın yağmur yağarsa evde kalacağız." },
          { en: "If you study hard, you'll pass the exam.", tr: "Çok çalışırsan sınavı geçersin." },
          { en: "I'll call you if I have time.", tr: "Vaktim olursa seni ararım." },
          { en: "If she doesn't come, I won't go either.", tr: "O gelmezse ben de gitmem." },
        ],
        tip: "Türkçede “yağarsa” dediğimiz yerde gelecek anlamı olsa da İngilizcede if'ten sonra will kullanılmaz: “If it rains” (If it will rain değil).",
      },
      {
        heading: "Ana cümlede başka yapılar",
        text: "First Conditional'da ana cümlede will yerine can, may, might, should veya emir cümlesi de kullanılabilir.",
        examples: [
          { en: "If you're tired, go to bed.", tr: "Yorgunsan yat." },
          { en: "If you finish early, you can leave.", tr: "Erken bitirirsen gidebilirsin." },
          { en: "If it's sunny, we might go to the beach.", tr: "Güneşli olursa belki plaja gideriz." },
          { en: "If you see Ali, tell him to call me.", tr: "Ali'yi görürsen beni aramasını söyle." },
        ],
      },
      {
        heading: "unless = if ... not",
        text: "“unless” “-medikçe, -mezse” anlamına gelir ve “if ... not” ile aynıdır. unless zaten olumsuz anlam taşıdığı için arkasından gelen fiil olumlu olur.",
        table: {
          head: ["if ... not", "unless"],
          rows: [
            ["If you don't hurry, you'll be late.", "Unless you hurry, you'll be late."],
            ["I won't go if you don't come.", "I won't go unless you come."],
          ],
        },
        examples: [
          { en: "You'll fail unless you study.", tr: "Çalışmazsan kalırsın." },
          { en: "Unless it rains, we'll have a picnic.", tr: "Yağmur yağmazsa piknik yapacağız." },
          { en: "Don't call me unless it's urgent.", tr: "Acil olmadıkça beni arama." },
        ],
        tip: "“Unless you don't...” çift olumsuzdur ve yanlıştır.",
      },
      {
        heading: "Virgül ve cümle sırası",
        text: "if cümlesi başa veya sona gelebilir; anlam değişmez. if cümlesi baştaysa iki cümlenin arasına virgül konur, sondaysa genelde virgül kullanılmaz.",
        examples: [
          { en: "If you need help, call me.", tr: "Yardıma ihtiyacın olursa beni ara." },
          { en: "Call me if you need help.", tr: "Yardıma ihtiyacın olursa beni ara." },
          { en: "If I see her, I'll give her the message.", tr: "Onu görürsem mesajı veririm." },
        ],
      },
    ],
    mistakes: [
      { wrong: "If it will rain, we will stay at home.", right: "If it rains, we will stay at home.", note: "if cümlesinde gelecek anlamı olsa bile Present Simple kullanılır." },
      { wrong: "Unless you don't hurry, you'll miss the train.", right: "Unless you hurry, you'll miss the train.", note: "unless zaten olumsuz anlamlıdır; arkasına not gelmez." },
      { wrong: "If you will heat ice, it melts.", right: "If you heat ice, it melts.", note: "Genel gerçeklerde her iki tarafta Present Simple vardır." },
      { wrong: "If I see him I tell him.", right: "If I see him, I'll tell him.", note: "Gelecekteki tek bir olay için ana cümlede will gerekir; ayrıca if başta ise virgül konur." },
    ],
    questions: [
      { type: "choice", prompt: "If you mix red and white, you ___ pink.", options: ["get", "will got", "got", "getting"], answer: "get", explanation: "Genel gerçek: Zero Conditional, iki tarafta Present Simple." },
      { type: "choice", prompt: "If it ___ tomorrow, we'll cancel the match.", options: ["will rain", "rains", "rained", "raining"], answer: "rains", explanation: "if cümlesinde will kullanılmaz: Present Simple." },
      { type: "choice", prompt: "If you don't leave now, you ___ the train.", options: ["miss", "will miss", "missed", "would miss"], answer: "will miss", explanation: "First Conditional: ana cümlede will + V1." },
      { type: "choice", prompt: "I won't help you ___ you say sorry.", options: ["if", "unless", "when", "because"], answer: "unless", explanation: "“Özür dilemezsen” = unless you say sorry." },
      { type: "choice", prompt: "Hangisi doğrudur?", options: ["If I will see her, I'll tell her.", "If I see her, I tell her tomorrow.", "If I see her, I'll tell her.", "If I saw her, I'll tell her."], answer: "If I see her, I'll tell her.", explanation: "If + Present Simple, will + V1." },
      { type: "choice", prompt: "If you're hungry, ___ a sandwich.", options: ["you make", "make", "made", "making"], answer: "make", explanation: "Ana cümle emir cümlesi olabilir: make." },
      { type: "fill", prompt: "If she ___ (not / come) soon, we'll leave without her.", answers: ["doesn't come", "does not come"], tr: "Birazdan gelmezse onsuz çıkacağız.", form: true, explanation: "if cümlesinde olumsuz Present Simple." },
      { type: "fill", prompt: "If you heat butter, it ___ (melt).", answers: ["melts"], tr: "Tereyağını ısıtırsan erir.", form: true, explanation: "Genel gerçek: Present Simple, it ile -s." },
      { type: "fill", prompt: "You'll get wet ___ you take an umbrella.", answers: ["unless"], tr: "Şemsiye almazsan ıslanırsın.", explanation: "“Şemsiye almazsan” = unless you take." },
      { type: "order", prompt: "Vaktim olursa sana yardım ederim.", words: ["I'll", "help", "you", "if", "I", "have", "time"], explanation: "will + V1 ... if + Present Simple." },
      { type: "order", prompt: "Kahve içersem uyuyamam.", words: ["If", "I", "drink", "coffee", "I", "can't", "sleep"], explanation: "Genel durum: Zero Conditional." },
      { type: "order", prompt: "Acele etmezsen geç kalacaksın.", words: ["You'll", "be", "late", "unless", "you", "hurry"], explanation: "unless + olumlu fiil = if you don't hurry." },
    ],
  },

  // ───────────── Second Conditional ─────────────
  {
    id: "second-conditional",
    level: "B1",
    title: "Koşul Cümleleri: Type 2",
    titleEn: "Second Conditional",
    summary: "Şimdi ya da gelecekte gerçek dışı, hayali veya pek olası olmayan durumları anlatmak için If + Past Simple, would + V1 kullanılır.",
    keyPoints: [
      "Yapı: If + Past Simple, would + V1.",
      "Geçmiş zaman kullanılır ama anlam şimdi / gelecektir.",
      "Hayali veya pek olası olmayan durumlar içindir.",
      "If I were you, I'd ... = Senin yerinde olsam ... (tavsiye).",
      "would yerine could / might da kullanılabilir.",
    ],
    sections: [
      {
        heading: "Yapı ve anlam",
        text: "Second Conditional, gerçekte olmayan veya olma ihtimali çok düşük durumları hayal ederken kullanılır. if cümlesinde Past Simple, ana cümlede would + V1 vardır. Fiil geçmiş zamanda olsa da anlam şimdi ya da gelecektir. Türkçedeki “-sa(m) ... -ır(dım)” yapısına karşılık gelir: “Zengin olsam dünyayı gezerdim.”",
        table: {
          head: ["If cümlesi", "Ana cümle"],
          rows: [
            ["If + Past Simple", "would / wouldn't + V1"],
            ["If I had more money,", "I would buy a house."],
            ["If she lived closer,", "we'd see her more often."],
          ],
        },
        examples: [
          { en: "If I won the lottery, I would travel around the world.", tr: "Piyango çıksa dünyayı gezerdim." },
          { en: "If I had a car, I'd drive to work.", tr: "Arabam olsa işe arabayla giderdim." },
          { en: "If he spoke English, he would get a better job.", tr: "İngilizce konuşabilse daha iyi bir iş bulurdu." },
          { en: "What would you do if you lost your job?", tr: "İşini kaybetsen ne yapardın?" },
        ],
      },
      {
        heading: "First mü, Second mı?",
        text: "Seçim, durumu ne kadar olası gördüğünüze bağlıdır. Gerçekçi bir ihtimal ise First, hayali veya çok düşük bir ihtimal ise Second Conditional kullanılır.",
        table: {
          head: ["First (olası)", "Second (hayali / düşük ihtimal)"],
          rows: [
            ["If I have time, I'll call you.", "If I had time, I'd call you. (ama vaktim yok)"],
            ["If it's sunny tomorrow, we'll go out.", "If I were taller, I'd play basketball."],
          ],
        },
        examples: [
          { en: "If I get the job, I'll move to Ankara.", tr: "İşi alırsam Ankara'ya taşınacağım. (mümkün)" },
          { en: "If I got the job, I'd move to Ankara.", tr: "İşi alsam Ankara'ya taşınırdım. (pek sanmıyorum)" },
          { en: "If I were a bird, I would fly.", tr: "Kuş olsaydım uçardım." },
        ],
      },
      {
        heading: "were ve If I were you",
        text: "Second Conditional'da be fiili için bütün öznelerle “were” kullanılabilir (If I were, If she were). Günlük dilde “was” da duyulur ama özellikle “If I were you” (Senin yerinde olsam) kalıbında “were” standarttır. Bu kalıp tavsiye vermek için çok kullanılır.",
        examples: [
          { en: "If I were you, I'd see a doctor.", tr: "Senin yerinde olsam doktora giderdim." },
          { en: "If I were you, I wouldn't buy that car.", tr: "Senin yerinde olsam o arabayı almazdım." },
          { en: "If she were here, she would know what to do.", tr: "Burada olsaydı ne yapacağını bilirdi." },
          { en: "If it weren't so expensive, I'd buy it.", tr: "Bu kadar pahalı olmasaydı alırdım." },
        ],
        tip: "“Senin yerinde olsam” = “If I were you”. Bu kalıbı ezberleyin; tavsiye vermenin en doğal yollarından biridir.",
      },
      {
        heading: "could ve might",
        text: "Ana cümlede would yerine “could” (-ebilirdi) veya “might” (belki ...rdı) kullanılabilir. if cümlesinde de “could” (yapabilseydim) kullanılabilir.",
        examples: [
          { en: "If I had more time, I could learn Spanish.", tr: "Daha çok vaktim olsa İspanyolca öğrenebilirdim." },
          { en: "If you asked him, he might help you.", tr: "Ona sorsan belki sana yardım ederdi." },
          { en: "If I could speak Chinese, I'd work in Beijing.", tr: "Çince konuşabilseydim Pekin'de çalışırdım." },
        ],
        tip: "if cümlesinde would kullanılmaz: “If I would have money” yanlıştır; doğrusu “If I had money”.",
      },
    ],
    mistakes: [
      { wrong: "If I would have money, I would buy a car.", right: "If I had money, I would buy a car.", note: "if cümlesinde would değil Past Simple kullanılır." },
      { wrong: "If I am you, I would apologise.", right: "If I were you, I would apologise.", note: "Hayali durumda “If I were you” kalıbı kullanılır." },
      { wrong: "If I had a car, I will drive to work.", right: "If I had a car, I would drive to work.", note: "Past Simple'lı if cümlesiyle ana cümlede would kullanılır." },
      { wrong: "If I knew the answer, I would told you.", right: "If I knew the answer, I would tell you.", note: "would'dan sonra fiilin yalın hali gelir." },
    ],
    questions: [
      { type: "choice", prompt: "If I ___ rich, I would buy an island.", options: ["am", "was being", "were", "will be"], answer: "were", explanation: "Hayali durum: If + Past Simple (were)." },
      { type: "choice", prompt: "If she had more time, she ___ a new language.", options: ["will learn", "would learn", "learns", "learned"], answer: "would learn", explanation: "Second Conditional ana cümlesi: would + V1." },
      { type: "choice", prompt: "___, I'd talk to the manager.", options: ["If I am you", "If I were you", "If I will be you", "If I would be you"], answer: "If I were you", explanation: "Tavsiye kalıbı: If I were you." },
      { type: "choice", prompt: "What ___ you do if you found a wallet in the street?", options: ["will", "would", "do", "did"], answer: "would", explanation: "Hayali durum sorusu: What would you do if...?" },
      { type: "choice", prompt: "Hangisi doğrudur?", options: ["If I would know his number, I would call him.", "If I knew his number, I would call him.", "If I know his number, I would call him.", "If I knew his number, I will call him."], answer: "If I knew his number, I would call him.", explanation: "If + Past Simple, would + V1." },
      { type: "choice", prompt: "I don't have a car. If I ___ one, I'd drive you home.", options: ["have", "had", "would have", "will have"], answer: "had", explanation: "Gerçek dışı durum (arabam yok): if + Past Simple." },
      { type: "fill", prompt: "If we lived by the sea, we ___ (go) swimming every day.", answers: ["would go", "'d go", "we'd go"], tr: "Deniz kenarında yaşasaydık her gün yüzmeye giderdik.", form: true, explanation: "Ana cümle: would + V1." },
      { type: "fill", prompt: "If he ___ (not / work) so much, he would be happier.", answers: ["didn't work", "did not work"], tr: "Bu kadar çok çalışmasa daha mutlu olurdu.", form: true, explanation: "if cümlesinde olumsuz Past Simple." },
      { type: "fill", prompt: "If I ___ fly, I would visit every country in the world.", answers: ["could"], tr: "Uçabilseydim dünyadaki her ülkeyi gezerdim.", explanation: "Hayali yetenek: If I could..." },
      { type: "order", prompt: "Senin yerinde olsam daha erken yatardım.", words: ["If", "I", "were", "you", "I'd", "go", "to", "bed", "earlier"], explanation: "If I were you + would + V1." },
      { type: "order", prompt: "Daha çok param olsa yeni bir telefon alırdım.", words: ["If", "I", "had", "more", "money", "I", "would", "buy", "a", "new", "phone"], explanation: "If + Past Simple, would + V1." },
      { type: "order", prompt: "Piyango çıksa ne yapardın?", words: ["What", "would", "you", "do", "if", "you", "won", "the", "lottery"], explanation: "What would you do if + Past Simple." },
    ],
  },

  // ───────────── Future Time Clauses ─────────────
  {
    id: "future-time-clauses",
    level: "B1",
    title: "Gelecek Zaman Bağlaçları",
    titleEn: "Future Time Clauses (when, as soon as, until, before...)",
    summary: "Gelecekten bahsederken when, as soon as, until, before, after gibi bağlaçlardan sonra will değil Present Simple kullanılır.",
    keyPoints: [
      "when / as soon as / until / before / after / once + Present Simple (will yok).",
      "Ana cümlede will, going to, emir veya can kullanılır.",
      "Bitmiş olmayı vurgulamak için Present Perfect de kullanılabilir: when I've finished.",
      "until = -e kadar; by the time = -dığında (o zamana kadar).",
    ],
    sections: [
      {
        heading: "Temel kural: bağlaçtan sonra will yok",
        text: "Gelecekteki bir olayı zaman bağlacıyla (when, as soon as, before, after, until) anlatırken, bağlaçtan sonraki cümlede Present Simple kullanılır; will kullanılmaz. Ana cümlede ise will, going to veya emir cümlesi gelir. Türkçede “geldiğinde”, “bitirince” gibi eklerle yaptığımız şeyi İngilizce Present Simple ile yapar.",
        table: {
          head: ["Zaman cümlesi (Present Simple)", "Ana cümle (will / emir)"],
          rows: [
            ["When I get home,", "I'll call you."],
            ["As soon as the film ends,", "we'll leave."],
            ["Before you go out,", "close the windows."],
          ],
        },
        examples: [
          { en: "I'll call you when I get home.", tr: "Eve varınca seni ararım." },
          { en: "We'll start the meeting as soon as everyone arrives.", tr: "Herkes gelir gelmez toplantıya başlayacağız." },
          { en: "Please turn off the lights before you leave.", tr: "Çıkmadan önce lütfen ışıkları kapat." },
          { en: "After I finish university, I'm going to travel.", tr: "Üniversiteyi bitirdikten sonra seyahat edeceğim." },
        ],
        tip: "Bu kural First Conditional'daki “if” kuralıyla aynıdır: if, when, as soon as... sonrasında will kullanmayın.",
      },
      {
        heading: "Bağlaçlar ve anlamları",
        table: {
          head: ["Bağlaç", "Türkçe", "Örnek"],
          rows: [
            ["when", "-dığında, -ınca", "When I see her, I'll tell her."],
            ["as soon as", "-ır -maz", "As soon as I hear, I'll let you know."],
            ["until / till", "-ene kadar", "Wait here until I come back."],
            ["before", "-meden önce", "Have breakfast before you leave."],
            ["after", "-dıktan sonra", "After we eat, we'll go for a walk."],
            ["once", "-dıktan sonra / bir kez ...ınca", "Once you understand it, it's easy."],
          ],
        },
        text: "Bu bağlaçların hepsi gelecek anlamında Present Simple ile kullanılır.",
        examples: [
          { en: "I'll wait until you're ready.", tr: "Sen hazır olana kadar beklerim." },
          { en: "As soon as I get the results, I'll email you.", tr: "Sonuçları alır almaz sana e-posta atarım." },
          { en: "Once you sign the form, we'll send the card.", tr: "Formu imzaladıktan sonra kartı göndereceğiz." },
        ],
      },
      {
        heading: "when mi, if mi?",
        text: "“when” bir şeyin olacağından emin olduğumuzu gösterir; “if” ise olup olmayacağının belli olmadığını gösterir.",
        examples: [
          { en: "When I see John, I'll give him the book.", tr: "John'u gördüğümde kitabı ona vereceğim. (Onu kesin göreceğim.)" },
          { en: "If I see John, I'll give him the book.", tr: "John'u görürsem kitabı ona veririm. (Görüp görmeyeceğim belli değil.)" },
          { en: "When the baby wakes up, we'll go out.", tr: "Bebek uyanınca dışarı çıkacağız." },
        ],
      },
      {
        heading: "Present Perfect ile",
        text: "Bir eylemin önce tamamen bitmesi gerektiğini vurgulamak için bağlaçtan sonra Present Perfect de kullanılabilir. Anlam yine gelecektir.",
        examples: [
          { en: "I'll go out when I've finished my homework.", tr: "Ödevimi bitirdiğimde dışarı çıkacağım." },
          { en: "You can use the computer after I've sent this email.", tr: "Bu e-postayı gönderdikten sonra bilgisayarı kullanabilirsin." },
          { en: "Don't leave until you've signed the contract.", tr: "Sözleşmeyi imzalamadan gitme." },
        ],
        tip: "until zaten “-e kadar” demektir; “until ... not” gibi Türkçe kaynaklı olumsuz yapılar kurmayın: “Wait until I come” (Ben gelene kadar bekle).",
      },
    ],
    mistakes: [
      { wrong: "I'll call you when I will arrive.", right: "I'll call you when I arrive.", note: "when'den sonra gelecek anlamında Present Simple kullanılır." },
      { wrong: "As soon as she will finish, we'll leave.", right: "As soon as she finishes, we'll leave.", note: "as soon as'ten sonra will kullanılmaz." },
      { wrong: "Wait here until I will come back.", right: "Wait here until I come back.", note: "until'den sonra Present Simple." },
      { wrong: "I'll wait until you don't come.", right: "I'll wait until you come.", note: "Türkçedeki “sen gelmeyene kadar” mantığı İngilizcede kullanılmaz; until olumlu fiil alır." },
    ],
    questions: [
      { type: "choice", prompt: "I'll send you a message when I ___ at the airport.", options: ["will arrive", "arrive", "arrived", "am going to arrive"], answer: "arrive", explanation: "when'den sonra Present Simple." },
      { type: "choice", prompt: "As soon as the rain ___, we'll go out.", options: ["stops", "will stop", "stopped", "is going to stop"], answer: "stops", explanation: "as soon as + Present Simple." },
      { type: "choice", prompt: "We ___ dinner after the guests arrive.", options: ["have", "will have", "had", "would have"], answer: "will have", explanation: "Ana cümlede will kullanılır." },
      { type: "choice", prompt: "Don't open the door ___ I tell you.", options: ["until", "after", "as soon", "while"], answer: "until", explanation: "“Ben söyleyene kadar” = until I tell you." },
      { type: "choice", prompt: "Hangisi doğrudur?", options: ["Before you will leave, turn off the TV.", "Before you leave, turn off the TV.", "Before you left, turn off the TV.", "Before you leaving, turn off the TV."], answer: "Before you leave, turn off the TV.", explanation: "before + Present Simple, ana cümle emir." },
      { type: "choice", prompt: "___ I see her (onu kesin göreceğim), I'll give her your message.", options: ["If", "When", "Unless", "Until"], answer: "When", explanation: "Olay kesin olduğu için when." },
      { type: "fill", prompt: "I'll stay here until you ___ (come) back.", answers: ["come"], tr: "Sen dönene kadar burada kalacağım.", form: true, explanation: "until + Present Simple." },
      { type: "fill", prompt: "When she ___ (get) her salary, she'll buy a new laptop.", answers: ["gets"], tr: "Maaşını alınca yeni bir dizüstü bilgisayar alacak.", form: true, explanation: "when + Present Simple, she ile -s." },
      { type: "fill", prompt: "I'll call you as ___ as I land.", answers: ["soon"], tr: "İner inmez seni arayacağım.", explanation: "as soon as = -ır -maz." },
      { type: "order", prompt: "Eve varınca sana mesaj atarım.", words: ["I'll", "text", "you", "when", "I", "get", "home"], explanation: "Ana cümle will, when + Present Simple." },
      { type: "order", prompt: "Gitmeden önce bana haber ver.", words: ["Let", "me", "know", "before", "you", "leave"], explanation: "Emir + before + Present Simple." },
      { type: "order", prompt: "Raporu bitirir bitirmez ona göndereceğim.", words: ["I'll", "send", "it", "to", "him", "as", "soon", "as", "I", "finish", "the", "report"], explanation: "as soon as + Present Simple." },
    ],
  },

  // ───────────── Gerund & Infinitive ─────────────
  {
    id: "gerund-infinitive",
    level: "B1",
    title: "-ing mi, to mu? (Gerund & Infinitive)",
    titleEn: "Gerunds & Infinitives",
    summary: "Bazı fiillerden sonra -ing (enjoy doing), bazılarından sonra to + V1 (want to do) gelir; bu kalıpları fiille birlikte öğrenmek gerekir.",
    keyPoints: [
      "enjoy, finish, mind, avoid, suggest, keep + -ing.",
      "want, decide, hope, plan, need, agree, promise + to + V1.",
      "Edatlardan sonra (in, at, of, about, without) her zaman -ing gelir.",
      "Amaç bildirmek için to + V1: I went out to buy milk.",
      "like, love, start, begin her ikisini de alabilir; stop, remember, try anlam değiştirir.",
    ],
    sections: [
      {
        heading: "-ing alan fiiller",
        text: "Bazı fiillerden sonra başka bir fiil gelecekse o fiil -ing alır. Bu fiillerin listesini ezberlemek en iyi yoldur. Türkçede “yüzmekten hoşlanırım”, “yemeyi bitirdim” gibi isim-fiillerle anlattığımız şeylerin bir kısmı İngilizcede -ing ile yapılır.",
        table: {
          head: ["Fiil", "Anlam", "Örnek"],
          rows: [
            ["enjoy", "-mekten hoşlanmak", "I enjoy cooking."],
            ["finish", "-meyi bitirmek", "Have you finished eating?"],
            ["mind", "sakınca görmek", "Do you mind waiting?"],
            ["avoid", "-mekten kaçınmak", "She avoids driving at night."],
            ["suggest", "önermek", "He suggested going by train."],
            ["keep", "-meye devam etmek", "Keep trying!"],
            ["can't stand", "-meye dayanamamak", "I can't stand waiting."],
          ],
        },
        examples: [
          { en: "I enjoy reading before bed.", tr: "Yatmadan önce okumaktan hoşlanırım." },
          { en: "Would you mind opening the window?", tr: "Pencereyi açar mısınız? (Pencereyi açmanızın sakıncası var mı?)" },
          { en: "He keeps making the same mistake.", tr: "Aynı hatayı yapıp duruyor." },
          { en: "We've finished painting the room.", tr: "Odayı boyamayı bitirdik." },
        ],
      },
      {
        heading: "to + V1 alan fiiller",
        text: "Genellikle istek, karar, plan ve gelecek anlamı taşıyan fiiller to + V1 alır.",
        table: {
          head: ["Fiil", "Anlam", "Örnek"],
          rows: [
            ["want", "istemek", "I want to leave."],
            ["decide", "karar vermek", "They decided to move."],
            ["hope", "ummak", "I hope to see you soon."],
            ["plan", "planlamak", "We're planning to travel."],
            ["need", "ihtiyaç duymak", "You need to rest."],
            ["promise", "söz vermek", "He promised to call."],
            ["would like", "istemek (kibar)", "I'd like to order."],
          ],
        },
        examples: [
          { en: "She decided to study medicine.", tr: "Tıp okumaya karar verdi." },
          { en: "I'd like to book a table for two.", tr: "İki kişilik masa ayırtmak istiyorum." },
          { en: "They agreed to help us.", tr: "Bize yardım etmeyi kabul ettiler." },
          { en: "Don't forget to lock the door.", tr: "Kapıyı kilitlemeyi unutma." },
        ],
        tip: "Gelecek ya da istek anlamı varsa (want, hope, plan, decide) genellikle to + V1 gelir. Bu kesin bir kural değildir ama iyi bir ipucudur.",
      },
      {
        heading: "Edatlardan sonra -ing ve -ing özne olarak",
        text: "Bir edattan (in, on, at, of, about, for, without, before, after) sonra fiil gelirse her zaman -ing alır. Ayrıca -ing'li fiil cümlenin öznesi olabilir: Türkçedeki “Yüzmek sağlıklıdır” cümlesi İngilizcede “Swimming is healthy” olur.",
        examples: [
          { en: "I'm interested in learning Japanese.", tr: "Japonca öğrenmekle ilgileniyorum." },
          { en: "She left without saying goodbye.", tr: "Hoşça kal demeden gitti." },
          { en: "Thank you for helping me.", tr: "Bana yardım ettiğin için teşekkürler." },
          { en: "Smoking is bad for your health.", tr: "Sigara içmek sağlığa zararlıdır." },
          { en: "I'm thinking about changing my job.", tr: "İşimi değiştirmeyi düşünüyorum." },
        ],
        tip: "“look forward to” kalıbındaki to bir edattır: “I look forward to hearing from you.” (hear değil).",
      },
      {
        heading: "Amaç bildiren to + V1",
        text: "Bir şeyi neden yaptığımızı (amaç) söylemek için to + V1 kullanılır. Türkçedeki “-mek için” yapısının karşılığıdır. Burada “for + V1” kullanmak Türklerin en sık yaptığı hatalardandır.",
        examples: [
          { en: "I went to the shop to buy some bread.", tr: "Ekmek almak için markete gittim." },
          { en: "She's saving money to buy a car.", tr: "Araba almak için para biriktiriyor." },
          { en: "We came here to see you.", tr: "Buraya seni görmek için geldik." },
        ],
      },
      {
        heading: "Anlamı değişen fiiller: stop, remember, try",
        text: "like, love, hate, start, begin gibi fiiller -ing ve to + V1 ile neredeyse aynı anlamı verir. Ama stop, remember, forget ve try ile anlam değişir.",
        table: {
          head: ["Yapı", "Anlam"],
          rows: [
            ["stop smoking", "sigara içmeyi bırakmak"],
            ["stop to smoke", "sigara içmek için durmak"],
            ["remember locking the door", "kapıyı kilitlediğimi hatırlamak (geçmiş)"],
            ["remember to lock the door", "kapıyı kilitlemeyi unutmamak (gelecek)"],
            ["try opening the window", "(çözüm olarak) pencereyi açmayı denemek"],
            ["try to open the window", "pencereyi açmaya çalışmak (zor)"],
          ],
        },
        examples: [
          { en: "I stopped eating sugar last year.", tr: "Geçen yıl şeker yemeyi bıraktım." },
          { en: "We stopped to have lunch.", tr: "Öğle yemeği yemek için durduk." },
          { en: "Remember to buy milk!", tr: "Süt almayı unutma!" },
          { en: "I remember meeting her in Izmir.", tr: "Onunla İzmir'de tanıştığımı hatırlıyorum." },
        ],
      },
    ],
    mistakes: [
      { wrong: "I enjoy to swim.", right: "I enjoy swimming.", note: "enjoy'dan sonra -ing gelir." },
      { wrong: "I want going home.", right: "I want to go home.", note: "want'tan sonra to + V1 gelir." },
      { wrong: "I came here for learning English.", right: "I came here to learn English.", note: "Amaç bildirirken “for + -ing” değil “to + V1” kullanılır." },
      { wrong: "I'm interested in learn Spanish.", right: "I'm interested in learning Spanish.", note: "Edattan (in) sonra fiil -ing alır." },
      { wrong: "I look forward to see you.", right: "I look forward to seeing you.", note: "look forward to'daki to bir edattır; -ing gelir." },
    ],
    questions: [
      { type: "choice", prompt: "I really enjoy ___ in the sea.", options: ["swim", "to swim", "swimming", "swam"], answer: "swimming", explanation: "enjoy + -ing." },
      { type: "choice", prompt: "They decided ___ a new car.", options: ["buying", "to buy", "buy", "bought"], answer: "to buy", explanation: "decide + to + V1." },
      { type: "choice", prompt: "Would you mind ___ the door?", options: ["close", "to close", "closing", "closed"], answer: "closing", explanation: "mind + -ing." },
      { type: "choice", prompt: "I went to the bank ___ some money.", options: ["for getting", "to get", "for get", "getting"], answer: "to get", explanation: "Amaç: to + V1 (-mek için)." },
      { type: "choice", prompt: "He stopped ___ a coffee on his way to work.", options: ["to buy", "buying", "buy", "bought"], answer: "to buy", explanation: "Kahve almak için durdu: stop + to + V1 (amaç)." },
      { type: "choice", prompt: "She's good at ___ problems.", options: ["solve", "to solve", "solving", "solved"], answer: "solving", explanation: "Edattan (at) sonra -ing." },
      { type: "fill", prompt: "I'm looking forward to ___ (see) you.", answers: ["seeing"], tr: "Seni görmeyi dört gözle bekliyorum.", form: true, explanation: "look forward to + -ing." },
      { type: "fill", prompt: "We need ___ (leave) now or we'll be late.", answers: ["to leave"], tr: "Şimdi çıkmamız lazım, yoksa geç kalacağız.", form: true, explanation: "need + to + V1." },
      { type: "fill", prompt: "___ (learn) a language takes time.", answers: ["Learning"], tr: "Dil öğrenmek zaman alır.", form: true, explanation: "Cümlenin öznesi olan fiil -ing alır." },
      { type: "order", prompt: "Bana yardım ettiğin için teşekkürler.", words: ["Thank", "you", "for", "helping", "me"], explanation: "for (edat) + -ing." },
      { type: "order", prompt: "Kapıyı kilitlemeyi unutma.", words: ["Don't", "forget", "to", "lock", "the", "door"], explanation: "forget + to + V1 (yapılacak iş)." },
      { type: "order", prompt: "Sigara içmeyi iki yıl önce bıraktı.", words: ["He", "stopped", "smoking", "two", "years", "ago"], explanation: "stop + -ing = bırakmak." },
    ],
  },
]

export default B1_2
