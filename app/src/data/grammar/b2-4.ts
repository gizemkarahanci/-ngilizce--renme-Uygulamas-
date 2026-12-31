import type { GrammarTopic } from '../../types'

const B2_4: GrammarTopic[] = [
  // ───────────── 13. Purpose & Result ─────────────
  {
    id: "purpose-result",
    level: "B2",
    title: "Amaç ve Sonuç Bağlaçları",
    titleEn: "So that / In order to / So as to / Therefore",
    summary: "Bir şeyi neden yaptığınızı (amaç) ve bir durumun neye yol açtığını (sonuç) doğru bağlaçlarla anlatmayı öğrenin.",
    keyPoints: [
      "Amaç: to / in order to / so as to + V1 (-mek için).",
      "Olumsuz amaç: in order not to / so as not to + V1 (“not to” tek başına pek kullanılmaz).",
      "so that + özne + can / could / will / would + V1.",
      "Sonuç: so (bu yüzden), therefore, as a result, consequently.",
      "Amaç için “for + V1” kullanılmaz: “for buy” değil “to buy”.",
    ],
    sections: [
      {
        heading: "to, in order to, so as to",
        text: "Bir eylemin amacını belirtmek için en basit yol “to + V1” dir: Türkçedeki “-mek için”. “In order to” ve “so as to” aynı anlamdadır ama daha resmidir. Olumsuz amaç (-memek için) söylerken “in order not to” ya da “so as not to” kullanılır; tek başına “not to” bu anlamda doğal değildir.",
        table: {
          head: ["Yapı", "Örnek", "Türkçe"],
          rows: [
            ["to + V1", "I went to the shop to buy milk.", "Süt almak için markete gittim."],
            ["in order to + V1", "She saved money in order to travel.", "Seyahat etmek için para biriktirdi."],
            ["so as to + V1", "He left early so as to avoid the traffic.", "Trafiğe yakalanmamak için erken çıktı."],
            ["in order not to + V1", "I whispered in order not to wake the baby.", "Bebeği uyandırmamak için fısıldadım."],
            ["so as not to + V1", "We took a taxi so as not to be late.", "Geç kalmamak için taksiye bindik."],
          ],
        },
        examples: [
          { en: "I'm learning English to get a better job.", tr: "Daha iyi bir iş bulmak için İngilizce öğreniyorum." },
          { en: "The government raised taxes in order to reduce the deficit.", tr: "Hükümet açığı azaltmak için vergileri artırdı." },
          { en: "She wrote it down so as not to forget.", tr: "Unutmamak için not aldı." },
          { en: "We spoke quietly in order not to disturb anyone.", tr: "Kimseyi rahatsız etmemek için sessizce konuştuk." },
        ],
        tip: "Türkçedeki “için” kelimesini “for” diye çevirmek çok yaygın bir hatadır. Fiilden önce “for” gelmez: “I came here for learn” yanlış, “I came here to learn” doğrudur. “for” isimden önce gelir: “I came here for a holiday.”",
      },
      {
        heading: "so that: farklı bir özneyle amaç",
        text: "Amaç cümlesinin öznesi ana cümlenin öznesinden farklıysa ya da amaç cümlesinde bir modal gerekiyorsa “so that” kullanılır. Ardından özne + can / will (şimdiki ve gelecek için) ya da could / would (geçmiş için) gelir. Konuşmada “that” çoğu zaman düşer.",
        table: {
          head: ["Zaman", "Yapı", "Örnek"],
          rows: [
            ["Şimdi / gelecek", "so that + özne + can / will", "I'll write it down so that I won't forget."],
            ["Geçmiş", "so that + özne + could / would", "I gave her my number so that she could call me."],
          ],
        },
        examples: [
          { en: "Speak louder so that everyone can hear you.", tr: "Herkes seni duyabilsin diye daha yüksek sesle konuş." },
          { en: "I left the door open so that the cat could get in.", tr: "Kedi içeri girebilsin diye kapıyı açık bıraktım." },
          { en: "She's saving money so that her children can go to university.", tr: "Çocukları üniversiteye gidebilsin diye para biriktiriyor." },
          { en: "We set off early so that we wouldn't miss the ferry.", tr: "Vapuru kaçırmayalım diye erken yola çıktık." },
        ],
      },
      {
        heading: "Sonuç bildiren bağlaçlar: so, therefore, as a result",
        text: "Bir durumun sonucunu anlatırken “so” en günlük olanıdır ve virgülden sonra cümle ortasında gelir. “Therefore”, “as a result” ve “consequently” daha resmidir; genellikle yeni bir cümlenin başında, ardından virgülle kullanılır. Türkçedeki “bu yüzden, bu nedenle, sonuç olarak” ifadelerinin karşılığıdır.",
        table: {
          head: ["Bağlaç", "Üslup", "Örnek"],
          rows: [
            ["so", "günlük", "It was raining, so we stayed in."],
            ["therefore", "resmi", "Sales fell. Therefore, the company cut costs."],
            ["as a result", "nötr / resmi", "He didn't study. As a result, he failed."],
            ["consequently", "çok resmi", "The road was blocked. Consequently, deliveries were delayed."],
          ],
        },
        examples: [
          { en: "I was hungry, so I made a sandwich.", tr: "Acıkmıştım, bu yüzden bir sandviç yaptım." },
          { en: "The flight was delayed. As a result, we missed our connection.", tr: "Uçuş rötar yaptı. Sonuç olarak aktarmayı kaçırdık." },
          { en: "The product is cheaper; therefore, more people can buy it.", tr: "Ürün daha ucuz; bu nedenle daha çok insan onu satın alabilir." },
          { en: "There was a power cut. Consequently, the exam was postponed.", tr: "Elektrik kesintisi oldu. Bu nedenle sınav ertelendi." },
        ],
        tip: "“so” amaç değil sonuç bildirir: “I studied, so I passed” (Çalıştım, bu yüzden geçtim). Amaç için “so that” gerekir: “I studied so that I could pass” (Geçebilmek için çalıştım).",
      },
      {
        heading: "so ... that ve such ... that",
        text: "Bir şeyin derecesini ve bunun sonucunu anlatmak için “so + sıfat/zarf + that” ya da “such + (a/an) + sıfat + isim + that” kullanılır. Türkçedeki “o kadar ... ki” yapısının karşılığıdır.",
        examples: [
          { en: "The film was so boring that I fell asleep.", tr: "Film o kadar sıkıcıydı ki uyuyakaldım." },
          { en: "It was such a hot day that we went swimming.", tr: "O kadar sıcak bir gündü ki yüzmeye gittik." },
          { en: "He spoke so fast that nobody understood him.", tr: "O kadar hızlı konuştu ki kimse onu anlamadı." },
          { en: "They are such nice people that everyone likes them.", tr: "O kadar iyi insanlar ki herkes onları seviyor." },
        ],
      },
    ],
    mistakes: [
      { wrong: "I went to the bank for withdraw money.", right: "I went to the bank to withdraw money.", note: "Amaç bildirirken fiilden önce “for” değil “to” kullanılır." },
      { wrong: "I left early for not to miss the bus.", right: "I left early so as not to miss the bus.", note: "Olumsuz amaç: so as not to / in order not to + V1." },
      { wrong: "I'll send you the file so that you check it.", right: "I'll send you the file so that you can check it.", note: "“so that” ten sonra genellikle bir modal (can / could / will / would) gelir." },
      { wrong: "She joined a gym so as lose weight.", right: "She joined a gym so as to lose weight.", note: "“so as to” ve “in order to” kalıplarında “to” unutulmamalıdır." },
    ],
    questions: [
      { type: "choice", prompt: "I'm saving money ___ buy a new car.", options: ["for", "to", "so that", "for to"], answer: "to", explanation: "Amaç: to + V1. “for” fiilden önce gelmez." },
      { type: "choice", prompt: "We whispered ___ wake the children.", options: ["so as not to", "not for", "so that not", "in order to not"], answer: "so as not to", explanation: "Olumsuz amaç: so as not to + V1." },
      { type: "choice", prompt: "I gave him a map ___ he wouldn't get lost.", options: ["in order to", "so that", "so as to", "to"], answer: "so that", explanation: "Ardından özne + would geliyor: so that." },
      { type: "choice", prompt: "The roads were icy. ___, many schools were closed.", options: ["So that", "In order to", "As a result", "Although"], answer: "As a result", explanation: "Sonuç bildiren, cümle başında virgülle kullanılan bağlaç: As a result." },
      { type: "choice", prompt: "It was ___ a difficult exam that nobody finished it.", options: ["so", "such", "too", "very"], answer: "such", explanation: "such + a + sıfat + isim + that." },
      { type: "choice", prompt: "She took notes ___ she could remember everything later.", options: ["so that", "therefore", "in order to", "so as to"], answer: "so that", explanation: "Özne + could geliyor: so that." },
      { type: "fill", prompt: "He moved to London in ___ to find a better job.", answers: ["order"], tr: "Daha iyi bir iş bulmak için Londra’ya taşındı.", explanation: "in order to + V1." },
      { type: "fill", prompt: "The music was ___ loud that I couldn't sleep.", answers: ["so"], tr: "Müzik o kadar yüksekti ki uyuyamadım.", explanation: "so + sıfat + that." },
      { type: "fill", prompt: "Please close the window so that the room ___ get cold. (soğumasın)", answers: ["won't", "will not", "doesn't", "does not"], tr: "Oda soğumasın diye lütfen pencereyi kapat.", explanation: "so that + özne + won't + V1." },
      { type: "order", prompt: "Süt almak için markete gittim.", words: ["I", "went", "to", "the", "shop", "to", "buy", "some", "milk"], explanation: "Amaç: to + V1." },
      { type: "order", prompt: "Geç kalmamak için taksiye bindik.", words: ["We", "took", "a", "taxi", "so", "as", "not", "to", "be", "late"], explanation: "Olumsuz amaç: so as not to." },
      { type: "order", prompt: "Herkes seni duyabilsin diye yüksek sesle konuş.", words: ["Speak", "loudly", "so", "that", "everyone", "can", "hear", "you"], explanation: "so that + özne + can + V1." },
    ],
  },

  // ───────────── 14. Gerund / Infinitive: change of meaning ─────────────
  {
    id: "gerund-infinitive-meaning",
    level: "B2",
    title: "Anlamı Değişen Fiiller: -ing mi, to mu?",
    titleEn: "Verbs That Change Meaning (remember / stop / try / regret + -ing or to)",
    summary: "remember, forget, stop, try, regret gibi fiillerin arkasından -ing ya da to geldiğinde anlamın nasıl tamamen değiştiğini öğrenin.",
    keyPoints: [
      "remember / forget + V-ing = geçmişte yapılmış bir şeyi hatırlamak / unutmak.",
      "remember / forget + to V1 = yapılması gereken bir şeyi hatırlamak / unutmak.",
      "stop + V-ing = bir şeyi bırakmak; stop + to V1 = bir şeyi yapmak için durmak.",
      "try + to V1 = yapmaya çabalamak; try + V-ing = denemek (işe yarar mı diye).",
      "regret + V-ing = yaptığına pişman olmak; regret + to V1 = üzülerek bildirmek.",
    ],
    sections: [
      {
        heading: "Genel mantık: -ing geriye, to ileriye bakar",
        text: "Bu fiillerde basit bir kural çoğu zaman işe yarar: V-ing genellikle önce olmuş, zaten yaşanmış bir eylemi gösterir. “to + V1” ise henüz yapılmamış, ileride yapılacak bir eylemi gösterir. Bu mantığı aklınızda tutarsanız remember, forget ve regret çok kolaylaşır.",
        table: {
          head: ["Fiil", "+ V-ing", "+ to V1"],
          rows: [
            ["remember", "yaptığını hatırlamak", "yapmayı (yapması gerektiğini) hatırlamak"],
            ["forget", "yaptığını unutmak", "yapmayı unutmak"],
            ["regret", "yaptığına pişman olmak", "üzülerek bildirmek"],
            ["stop", "yapmayı bırakmak", "yapmak için durmak"],
            ["try", "denemek (çözüm olarak)", "yapmaya çalışmak"],
            ["go on", "aynı şeye devam etmek", "başka bir şeye geçmek"],
          ],
        },
        examples: [
          { en: "I remember meeting her at a party.", tr: "Onunla bir partide tanıştığımı hatırlıyorum." },
          { en: "Remember to lock the door.", tr: "Kapıyı kilitlemeyi unutma." },
          { en: "I regret telling him my secret.", tr: "Ona sırrımı söylediğime pişmanım." },
          { en: "We regret to inform you that the flight has been cancelled.", tr: "Uçuşun iptal edildiğini üzülerek bildiririz." },
        ],
        tip: "“Remember / forget + V-ing”: anı (önce yaptım, sonra hatırlıyorum). “Remember / forget + to V1”: görev (önce hatırlarım, sonra yaparım).",
      },
      {
        heading: "remember ve forget",
        text: "“I remember locking the door” dediğinizde kapıyı kilitlemiş olduğunuzu, o anı hatırladığınızı söylersiniz. “I remembered to lock the door” dediğinizde ise kilitlemeniz gerektiğini hatırladınız ve kilitlediniz. “forget + V-ing” genellikle “I'll never forget...” kalıbında, unutulmaz anılar için kullanılır.",
        examples: [
          { en: "I don't remember saying that.", tr: "Bunu söylediğimi hatırlamıyorum." },
          { en: "Did you remember to buy bread?", tr: "Ekmek almayı hatırladın mı?" },
          { en: "I'll never forget seeing the sea for the first time.", tr: "Denizi ilk kez gördüğüm anı asla unutmayacağım." },
          { en: "I forgot to call my mum yesterday.", tr: "Dün annemi aramayı unuttum." },
        ],
      },
      {
        heading: "stop ve go on",
        text: "“stop + V-ing” bir eylemi ya da alışkanlığı bırakmak anlamına gelir. “stop + to V1” ise başka bir şey yapmak amacıyla yaptığınız işe ara vermek demektir; buradaki “to” aslında amaç bildirir (-mek için). “go on + V-ing” aynı şeye devam etmek, “go on + to V1” bir işi bitirip yeni bir işe geçmek anlamına gelir.",
        examples: [
          { en: "He stopped smoking last year.", tr: "Geçen yıl sigarayı bıraktı." },
          { en: "We stopped to buy some water.", tr: "Su almak için durduk." },
          { en: "Please stop talking and listen.", tr: "Lütfen konuşmayı kesin ve dinleyin." },
          { en: "She went on working until midnight.", tr: "Gece yarısına kadar çalışmaya devam etti." },
          { en: "After university, he went on to become a famous lawyer.", tr: "Üniversiteden sonra ünlü bir avukat oldu." },
        ],
        tip: "“I stopped to smoke” = Sigara içmek için durdum (sigara içtim!). “I stopped smoking” = Sigarayı bıraktım. Bu fark hayati önemde!",
      },
      {
        heading: "try ve need",
        text: "“try + to V1” zor bir şeyi yapmak için çaba göstermek anlamına gelir; başarılı olup olmadığınız belli değildir. “try + V-ing” ise bir sorunu çözmek için bir yöntemi denemek, “bakalım işe yarayacak mı” demektir. “need + V-ing” ise edilgen bir anlam taşır: “The car needs washing” = Arabanın yıkanması gerekiyor.",
        table: {
          head: ["Yapı", "Örnek", "Türkçe"],
          rows: [
            ["try + to V1", "I tried to open the window, but it was stuck.", "Pencereyi açmaya çalıştım ama sıkışmıştı."],
            ["try + V-ing", "If you're hot, try opening the window.", "Sıcaksan pencereyi açmayı dene."],
            ["need + to V1", "I need to wash the car.", "Arabayı yıkamam gerekiyor."],
            ["need + V-ing", "The car needs washing.", "Arabanın yıkanması gerekiyor."],
          ],
        },
        examples: [
          { en: "I tried to call you, but your phone was off.", tr: "Seni aramaya çalıştım ama telefonun kapalıydı." },
          { en: "If you can't sleep, try drinking warm milk.", tr: "Uyuyamıyorsan ılık süt içmeyi dene." },
          { en: "Try restarting your computer.", tr: "Bilgisayarını yeniden başlatmayı dene." },
          { en: "Your hair needs cutting.", tr: "Saçının kesilmesi gerekiyor." },
        ],
      },
    ],
    mistakes: [
      { wrong: "Don't forget calling me when you arrive.", right: "Don't forget to call me when you arrive.", note: "Yapılacak bir görev için “forget + to V1” kullanılır." },
      { wrong: "I stopped to smoke two years ago. (Sigarayı bıraktım anlamında)", right: "I stopped smoking two years ago.", note: "Alışkanlığı bırakmak “stop + V-ing” ile anlatılır." },
      { wrong: "I remember to meet him in 2015.", right: "I remember meeting him in 2015.", note: "Geçmişteki bir anıyı hatırlamak: remember + V-ing." },
      { wrong: "I regret to tell her the truth. (Söylediğime pişmanım anlamında)", right: "I regret telling her the truth.", note: "Yapılmış bir şeyden pişmanlık: regret + V-ing. “regret to” resmi bildirimler içindir." },
    ],
    questions: [
      { type: "choice", prompt: "Did you remember ___ the lights before you left?", options: ["turning off", "to turn off", "turn off", "turned off"], answer: "to turn off", explanation: "Yapılması gereken görev: remember + to V1." },
      { type: "choice", prompt: "I clearly remember ___ my keys on the table. Where are they?", options: ["to put", "putting", "put", "to putting"], answer: "putting", explanation: "Geçmişte yapılmış bir şeyin anısı: remember + V-ing." },
      { type: "choice", prompt: "He was so tired that he stopped ___ a coffee.", options: ["having", "to have", "have", "had"], answer: "to have", explanation: "Kahve içmek için durdu: stop + to V1 (amaç)." },
      { type: "choice", prompt: "My doctor told me to stop ___ so much sugar.", options: ["eating", "to eat", "eat", "eaten"], answer: "eating", explanation: "Bir alışkanlığı bırakmak: stop + V-ing." },
      { type: "choice", prompt: "The printer isn't working. Have you tried ___ it off and on again?", options: ["to switch", "switching", "switch", "switched"], answer: "switching", explanation: "Bir çözüm yolunu denemek: try + V-ing." },
      { type: "choice", prompt: "We regret ___ you that your application was unsuccessful.", options: ["informing", "to inform", "inform", "informed"], answer: "to inform", explanation: "Resmi, üzücü bir haberi bildirmek: regret + to V1." },
      { type: "fill", prompt: "I'll never forget ___ (see) the Northern Lights.", answers: ["seeing"], tr: "Kuzey Işıkları’nı gördüğümü asla unutmayacağım.", form: true, explanation: "Unutulmaz bir anı: forget + V-ing." },
      { type: "fill", prompt: "I tried ___ (lift) the box, but it was too heavy.", answers: ["to lift"], tr: "Kutuyu kaldırmaya çalıştım ama çok ağırdı.", form: true, explanation: "Zor bir şeyi yapmaya çabalamak: try + to V1." },
      { type: "fill", prompt: "I regret not ___ (study) harder at school.", answers: ["studying"], tr: "Okulda daha çok çalışmadığıma pişmanım.", form: true, explanation: "Geçmişteki bir şeye pişmanlık: regret + (not) V-ing." },
      { type: "order", prompt: "Annemi aramayı unuttum.", words: ["I", "forgot", "to", "call", "my", "mum"], explanation: "Yapılması gereken görevi unutmak: forget + to V1." },
      { type: "order", prompt: "Geçen yıl sigarayı bıraktı.", words: ["He", "stopped", "smoking", "last", "year"], explanation: "Alışkanlığı bırakmak: stop + V-ing." },
      { type: "order", prompt: "Onunla tanıştığımı hatırlamıyorum.", words: ["I", "don't", "remember", "meeting", "her"], explanation: "Geçmişteki bir anı: remember + V-ing." },
    ],
  },

  // ───────────── 15. Would rather / Had better / It's time ─────────────
  {
    id: "would-rather-had-better",
    level: "B2",
    title: "Would rather, Had better ve It's time",
    titleEn: "Would rather / Had better / It's time",
    summary: "Tercih, güçlü tavsiye ve “artık ... zamanı geldi” anlamlarını veren üç önemli kalıbı ve arkalarından gelen yapıları öğrenin.",
    keyPoints: [
      "would rather + V1 = -meyi tercih ederim (I'd rather stay).",
      "would rather + başka özne + Past Simple = birinin bir şey yapmasını tercih etmek.",
      "had better + V1 = -sen iyi olur (uyarı içeren tavsiye); olumsuzu had better not.",
      "It's time + to V1 = -me zamanı; It's (high) time + özne + Past Simple = artık ... gerekiyor.",
      "Hepsinin kısa hali 'd ile yapılır: I'd rather, you'd better.",
    ],
    sections: [
      {
        heading: "would rather: tercih bildirmek",
        text: "“would rather” (kısa hali 'd rather) bir şeyi başka bir şeye tercih ettiğimizi söyler. Arkasından “to” almadan yalın fiil gelir. Karşılaştırma için “than” kullanılır. Olumsuz hali “would rather not + V1” dir.",
        table: {
          head: ["Yapı", "Örnek", "Türkçe"],
          rows: [
            ["would rather + V1", "I'd rather stay at home.", "Evde kalmayı tercih ederim."],
            ["would rather + V1 + than + V1", "I'd rather walk than take the bus.", "Otobüse binmektense yürümeyi tercih ederim."],
            ["would rather not + V1", "I'd rather not talk about it.", "Bu konuda konuşmamayı tercih ederim."],
            ["would rather + have + V3", "I'd rather have stayed at home.", "Evde kalmayı tercih ederdim (ama kalmadım)."],
          ],
        },
        examples: [
          { en: "I'd rather have tea, please.", tr: "Ben çay alayım, lütfen. (Çayı tercih ederim.)" },
          { en: "She'd rather work from home than go to the office.", tr: "Ofise gitmektense evden çalışmayı tercih eder." },
          { en: "Would you rather go to the cinema or eat out?", tr: "Sinemaya mı gitmeyi tercih edersin, dışarıda yemeyi mi?" },
          { en: "I'd rather not drive tonight. I'm too tired.", tr: "Bu akşam araba kullanmasam daha iyi. Çok yorgunum." },
        ],
        tip: "“prefer” ile karıştırmayın: “I prefer to stay / I prefer staying” ama “I'd rather stay” (to yok!).",
      },
      {
        heading: "would rather + başka özne + Past Simple",
        text: "Başka bir kişinin bir şey yapmasını tercih ettiğimizi söylerken “would rather + özne + Past Simple” kullanılır. Fiil geçmiş zamanda olsa da anlam şimdiki ya da gelecek zamandır, tıpkı “wish” yapısındaki gibi. Türkçedeki “-mesini tercih ederim / -se daha iyi olur” anlamını verir.",
        examples: [
          { en: "I'd rather you didn't smoke in here.", tr: "Burada sigara içmemeni tercih ederim." },
          { en: "My parents would rather I studied medicine.", tr: "Ailem tıp okumamı tercih ederdi." },
          { en: "I'd rather you came tomorrow instead of today.", tr: "Bugün yerine yarın gelmeni tercih ederim." },
          { en: "Would you rather I called you later?", tr: "Seni daha sonra aramamı tercih eder misin?" },
        ],
      },
      {
        heading: "had better: güçlü tavsiye ve uyarı",
        text: "“had better” (kısa hali 'd better) “should” dan daha güçlüdür ve içinde bir uyarı barındırır: yapmazsan kötü bir şey olur. Biçimi geçmiş gibi görünse de anlamı şimdiki ya da gelecek zamandır. Arkasından yalın fiil gelir; olumsuzu “had better not + V1” dir.",
        table: {
          head: ["Yapı", "Örnek", "Türkçe"],
          rows: [
            ["had better + V1", "You'd better hurry.", "Acele etsen iyi olur."],
            ["had better not + V1", "You'd better not be late.", "Geç kalmasan iyi olur."],
          ],
        },
        examples: [
          { en: "You'd better take an umbrella. It's going to rain.", tr: "Şemsiye alsan iyi olur. Yağmur yağacak." },
          { en: "We'd better leave now, or we'll miss the train.", tr: "Şimdi çıksak iyi olur, yoksa treni kaçıracağız." },
          { en: "You'd better not tell anyone about this.", tr: "Bunu kimseye söylemesen iyi olur." },
          { en: "I'd better call my mum. She'll be worried.", tr: "Annemi arasam iyi olur. Endişelenecektir." },
        ],
        tip: "Olumsuz yaparken “not” u “better” dan sonra koyun: “You'd better not go” doğru, “You hadn't better go” yanlış.",
      },
      {
        heading: "It's time / It's high time",
        text: "“It's time + to V1” bir şeyin zamanının geldiğini söyler. “It's time + özne + Past Simple” ise bir şeyin aslında daha önce yapılmış olması gerektiğini, artık geç kalındığını ima eder. “high” ya da “about” eklemek bu eleştiriyi güçlendirir. Burada da fiil geçmiş zamandadır ama anlam şimdiki zamandır.",
        table: {
          head: ["Yapı", "Örnek", "Türkçe"],
          rows: [
            ["It's time + to V1", "It's time to go.", "Gitme zamanı."],
            ["It's time + for + kişi + to V1", "It's time for you to go to bed.", "Senin yatma zamanın geldi."],
            ["It's (high / about) time + özne + Past Simple", "It's high time you found a job.", "Artık bir iş bulmanın zamanı geldi de geçiyor."],
          ],
        },
        examples: [
          { en: "It's time to start the meeting.", tr: "Toplantıya başlama zamanı." },
          { en: "It's time we went home. It's getting late.", tr: "Artık eve gitmemiz lazım. Geç oluyor." },
          { en: "It's high time you cleaned your room!", tr: "Odanı temizlemenin vakti çoktan geldi!" },
          { en: "It's about time the government did something about it.", tr: "Hükümetin artık bu konuda bir şey yapmasının zamanı geldi." },
        ],
      },
    ],
    mistakes: [
      { wrong: "I'd rather to stay at home.", right: "I'd rather stay at home.", note: "“would rather” dan sonra “to” gelmez." },
      { wrong: "You had better to see a doctor.", right: "You had better see a doctor.", note: "“had better” dan sonra yalın fiil gelir." },
      { wrong: "You'd not better go out.", right: "You'd better not go out.", note: "Olumsuz: had better not + V1." },
      { wrong: "It's time we go home.", right: "It's time we went home.", note: "“It's time + özne” den sonra Past Simple kullanılır." },
      { wrong: "I'd rather you don't call me at work.", right: "I'd rather you didn't call me at work.", note: "Başka bir özne için would rather + Past Simple kullanılır." },
    ],
    questions: [
      { type: "choice", prompt: "I'd rather ___ at home tonight.", options: ["stay", "to stay", "staying", "stayed"], answer: "stay", explanation: "would rather + V1 (to yok)." },
      { type: "choice", prompt: "You'd better ___ late for the interview.", options: ["don't be", "not be", "not to be", "be not"], answer: "not be", explanation: "Olumsuz: had better not + V1." },
      { type: "choice", prompt: "It's high time you ___ a decision.", options: ["make", "made", "to make", "will make"], answer: "made", explanation: "It's high time + özne + Past Simple." },
      { type: "choice", prompt: "I'd rather you ___ my laptop without asking.", options: ["don't use", "didn't use", "not use", "won't use"], answer: "didn't use", explanation: "would rather + başka özne + Past Simple." },
      { type: "choice", prompt: "It's late. It's time ___ home.", options: ["going", "to go", "go", "went"], answer: "to go", explanation: "It's time + to V1." },
      { type: "choice", prompt: "She'd rather walk ___ take the bus.", options: ["that", "than", "then", "to"], answer: "than", explanation: "would rather A than B." },
      { type: "fill", prompt: "You'd ___ take a jacket. It's freezing outside.", answers: ["better"], tr: "Ceket alsan iyi olur. Dışarısı buz gibi.", explanation: "had better + V1 = -sen iyi olur." },
      { type: "fill", prompt: "I'd rather ___ talk about my ex. (konuşmamayı tercih ederim)", answers: ["not"], tr: "Eski sevgilim hakkında konuşmamayı tercih ederim.", explanation: "would rather not + V1." },
      { type: "fill", prompt: "It's about time the children ___ (go) to bed.", answers: ["went"], tr: "Çocukların yatma vakti geldi de geçiyor.", form: true, explanation: "It's about time + özne + Past Simple." },
      { type: "order", prompt: "Doktora gitsen iyi olur.", words: ["You'd", "better", "see", "a", "doctor"], explanation: "had better + V1." },
      { type: "order", prompt: "Otobüse binmektense yürümeyi tercih ederim.", words: ["I'd", "rather", "walk", "than", "take", "the", "bus"], explanation: "would rather + V1 + than + V1." },
      { type: "order", prompt: "Artık bir iş bulmanın zamanı geldi.", words: ["It's", "time", "you", "found", "a", "job"], explanation: "It's time + özne + Past Simple." },
    ],
  },

  // ───────────── 16. Articles: advanced ─────────────
  {
    id: "articles-advanced",
    level: "B2",
    title: "Tanımlıklar: İleri Kullanımlar",
    titleEn: "Articles: Advanced Uses",
    summary: "Genel anlamda zero article, “the + sıfat” ile topluluklar, kurumlar ve coğrafi isimlerde the kullanımını öğrenin.",
    keyPoints: [
      "Genel anlamda çoğul ve sayılamayan isimlerle “the” kullanılmaz: Dogs are loyal. Love is blind.",
      "the + sıfat = o gruptaki tüm insanlar: the rich, the poor, the elderly.",
      "Kurumlar amacıyla kullanılıyorsa “the” yok: go to school, be in hospital.",
      "Nehirler, denizler, sıradağlar, çoğul ülke adları “the” alır; çoğu ülke, şehir, göl ve tek dağ almaz.",
      "Öğünler, diller, sporlar ve “by + ulaşım aracı” “the” almaz.",
    ],
    sections: [
      {
        heading: "Zero article: genel anlam",
        text: "Türkçede “Kediler bağımsızdır” derken bütün kedileri kastederiz. İngilizcede genel anlamda konuşurken çoğul ve sayılamayan isimlerle hiçbir tanımlık kullanılmaz (zero article). Ancak belirli bir grubu ya da şeyi kastediyorsak “the” gelir. Türk öğrencilerin en sık hatası, genel anlamda “the” kullanmaktır.",
        table: {
          head: ["Genel (the yok)", "Belirli (the var)"],
          rows: [
            ["Cats are independent.", "The cats next door are noisy."],
            ["Money doesn't bring happiness.", "The money in my wallet is not mine."],
            ["I love music.", "I love the music in this film."],
            ["Life is short.", "The life of a soldier is hard."],
          ],
        },
        examples: [
          { en: "Children need love and attention.", tr: "Çocukların sevgiye ve ilgiye ihtiyacı vardır." },
          { en: "Coffee is grown in Brazil.", tr: "Kahve Brezilya'da yetiştirilir." },
          { en: "The coffee you made was delicious.", tr: "Yaptığın kahve çok lezzetliydi." },
          { en: "History is my favourite subject.", tr: "Tarih en sevdiğim derstir." },
        ],
        tip: "Kendinize sorun: “Hangi?” sorusunun bir cevabı var mı? “Hangi kahve? — Senin yaptığın.” Varsa “the”, yoksa (genel anlamdaysa) tanımlık yok.",
      },
      {
        heading: "the + sıfat: insan grupları",
        text: "Bazı sıfatlar “the” ile birlikte kullanıldığında o özelliğe sahip tüm insanları ifade eder. Bu yapı her zaman çoğuldur ve fiil de çoğul olur. Sona -s eklenmez: “the riches” değil “the rich”. Tek bir kişiden bahsederken “a rich man / a poor person” denir. Bazı milliyetlerde de aynı yapı kullanılır: the French, the British, the Japanese.",
        table: {
          head: ["Yapı", "Anlam"],
          rows: [
            ["the rich / the poor", "zenginler / yoksullar"],
            ["the young / the elderly", "gençler / yaşlılar"],
            ["the unemployed / the homeless", "işsizler / evsizler"],
            ["the injured / the dead", "yaralılar / ölüler"],
            ["the French / the Dutch", "Fransızlar / Hollandalılar"],
          ],
        },
        examples: [
          { en: "The rich should pay more taxes.", tr: "Zenginler daha fazla vergi ödemeli." },
          { en: "The government is building new homes for the homeless.", tr: "Hükümet evsizler için yeni evler inşa ediyor." },
          { en: "The injured were taken to hospital.", tr: "Yaralılar hastaneye kaldırıldı." },
          { en: "The French are famous for their cheese.", tr: "Fransızlar peynirleriyle ünlüdür." },
        ],
      },
      {
        heading: "Kurumlar: school, hospital, prison, church",
        text: "school, university, hospital, prison, church, bed, work gibi yerler asıl amacıyla kullanılıyorsa “the” almaz. Örneğin öğrenci olarak okula gidiyorsanız “go to school”, ama okula veli toplantısı için bir bina olarak gidiyorsanız “go to the school” dersiniz. Aynı mantık hastane (hasta olarak / ziyaretçi olarak) ve hapishane için de geçerlidir.",
        table: {
          head: ["Amacıyla (the yok)", "Bina olarak (the var)"],
          rows: [
            ["She's in hospital. (hasta)", "I went to the hospital to visit her."],
            ["He's in prison. (mahkûm)", "His lawyer went to the prison."],
            ["The kids are at school. (öğrenci)", "My mum went to the school for a meeting."],
            ["We go to church on Sundays. (ibadet)", "Tourists visited the church."],
          ],
        },
        examples: [
          { en: "My grandfather has been in hospital for a week.", tr: "Dedem bir haftadır hastanede yatıyor." },
          { en: "I'm going to bed. Good night!", tr: "Yatıyorum. İyi geceler!" },
          { en: "She goes to work by bus.", tr: "İşe otobüsle gider." },
          { en: "He went to the prison to interview a prisoner.", tr: "Bir mahkûmla röportaj yapmak için hapishaneye gitti." },
        ],
        tip: "“home” de tanımlık ve “to” almaz: “go home”, “at home”. “go to the home” ya da “go to home” yanlıştır.",
      },
      {
        heading: "Coğrafi isimler",
        text: "Coğrafi isimlerde “the” kullanımı kurallı ama ezber gerektirir. Genel olarak nehirler, denizler, okyanuslar, sıradağlar, çöller, ada grupları ve çoğul ya da “Republic / Kingdom / States” içeren ülke adları “the” alır. Kıtalar, çoğu ülke, şehirler, göller, tek dağlar ve tek adalar “the” almaz.",
        table: {
          head: ["the alır", "the almaz"],
          rows: [
            ["the Black Sea, the Atlantic", "Turkey, France, Asia"],
            ["the Nile, the Danube (nehirler)", "İstanbul, London (şehirler)"],
            ["the Alps, the Himalayas (sıradağlar)", "Mount Everest, Mount Ararat (tek dağ)"],
            ["the USA, the UK, the Netherlands", "Lake Van, Lake Geneva (göller)"],
            ["the Sahara, the Maldives", "Cyprus, Sicily (tek ada)"],
          ],
        },
        examples: [
          { en: "The Danube flows into the Black Sea.", tr: "Tuna Nehri Karadeniz'e dökülür." },
          { en: "We climbed Mount Erciyes last winter.", tr: "Geçen kış Erciyes Dağı'na tırmandık." },
          { en: "She lives in the Netherlands.", tr: "Hollanda'da yaşıyor." },
          { en: "Lake Van is the largest lake in Turkey.", tr: "Van Gölü Türkiye'nin en büyük gölüdür." },
        ],
      },
      {
        heading: "Diğer “the” almayan durumlar",
        text: "Öğünler (breakfast, lunch, dinner), diller (English, Turkish), sporlar (football, tennis), okul dersleri ve “by + ulaşım aracı” (by car, by train) genellikle “the” almaz. Ancak öğün ya da dil belirli hale gelirse “the” gelebilir: “The dinner we had last night was amazing.” Dil ile milliyet karışmasın: “the English” İngilizleri, “English” İngilizceyi anlatır.",
        examples: [
          { en: "We usually have dinner at 7.", tr: "Genellikle saat 7'de akşam yemeği yeriz." },
          { en: "He plays football every Saturday.", tr: "Her cumartesi futbol oynar." },
          { en: "I came here by train.", tr: "Buraya trenle geldim." },
          { en: "The lunch at the conference was terrible.", tr: "Konferanstaki öğle yemeği berbattı." },
        ],
      },
    ],
    mistakes: [
      { wrong: "The life is beautiful.", right: "Life is beautiful.", note: "Genel anlamda soyut kavramlarla “the” kullanılmaz." },
      { wrong: "The rich people is getting richer.", right: "The rich are getting richer.", note: "“the + sıfat” çoğuldur ve “people” eklenmez; fiil de çoğul olur." },
      { wrong: "My father is in the hospital. (hasta olarak, İngiliz İngilizcesi)", right: "My father is in hospital.", note: "Kurum asıl amacıyla kullanılıyorsa “the” gelmez. (Amerikan İngilizcesinde “in the hospital” da kullanılır.)" },
      { wrong: "I love the Turkish food.", right: "I love Turkish food.", note: "Genel anlamda sayılamayan isimlerle “the” kullanılmaz." },
      { wrong: "She lives in Netherlands.", right: "She lives in the Netherlands.", note: "Çoğul ülke adları “the” alır: the Netherlands, the Philippines." },
    ],
    questions: [
      { type: "choice", prompt: "___ is important for a healthy life.", options: ["The exercise", "An exercise", "Exercise", "A exercise"], answer: "Exercise", explanation: "Genel anlamda sayılamayan isim: tanımlık yok." },
      { type: "choice", prompt: "The government should do more to help ___.", options: ["the poor", "the poors", "poor", "a poor"], answer: "the poor", explanation: "the + sıfat = yoksullar (tüm grup), -s almaz." },
      { type: "choice", prompt: "My uncle had an accident and he's now in ___.", options: ["the hospital", "hospital", "a hospital", "hospitals"], answer: "hospital", explanation: "Hasta olarak hastanede: tanımlık yok (İngiliz İngilizcesi)." },
      { type: "choice", prompt: "We sailed across ___ Mediterranean.", options: ["a", "the", "—", "an"], answer: "the", explanation: "Denizler “the” alır." },
      { type: "choice", prompt: "She climbed ___ Kilimanjaro last year.", options: ["the Mount", "Mount", "a Mount", "the"], answer: "Mount", explanation: "Tek dağlar “the” almaz: Mount Kilimanjaro." },
      { type: "choice", prompt: "Which sentence is correct?", options: ["The elderly needs more support.", "The elderly need more support.", "Elderly need more support.", "The elderlies need more support."], answer: "The elderly need more support.", explanation: "the + sıfat çoğuldur: the elderly need." },
      { type: "fill", prompt: "___ Amazon is the largest river in the world by volume.", answers: ["The"], tr: "Amazon, su hacmi bakımından dünyanın en büyük nehridir.", explanation: "Nehir isimleri “the” alır." },
      { type: "fill", prompt: "I usually go to work ___ bus.", answers: ["by"], tr: "İşe genellikle otobüsle giderim.", explanation: "by + ulaşım aracı (tanımlıksız)." },
      { type: "fill", prompt: "The children are at ___ now. They'll be home at 3. (okul)", answers: ["school"], tr: "Çocuklar şu an okulda. 3’te evde olacaklar.", explanation: "Öğrenci olarak okulda: at school (the yok)." },
      { type: "order", prompt: "Zenginler daha fazla vergi ödemeli.", words: ["The", "rich", "should", "pay", "more", "taxes"], explanation: "the + sıfat = zenginler." },
      { type: "order", prompt: "Hayat kısa.", words: ["Life", "is", "short"], explanation: "Genel anlamda soyut isim: tanımlık yok." },
      { type: "order", prompt: "Hollanda'da yaşıyorlar.", words: ["They", "live", "in", "the", "Netherlands"], explanation: "Çoğul ülke adı: the Netherlands." },
    ],
  },
]

export default B2_4
