import type { GrammarTopic } from "../../types"

const C1_5: GrammarTopic[] = [
  // ───────────── 13. Advanced modals ─────────────
  {
    id: "advanced-modals",
    level: "C1",
    title: "İleri Düzey Kipler",
    titleEn: "Advanced Modals (needn't have vs didn't need to, may well, be bound to, be to)",
    summary: "needn't have ile didn't need to farkı, may well, be bound to ve be to gibi ince anlamlı kip yapılarını öğrenin.",
    keyPoints: [
      "needn't have + V3: yaptın ama gerek yokmuş. didn't need to: gerek yoktu (genelde yapılmadı).",
      "may / might / could well + V1: büyük ihtimalle; may as well: … yapsak da olur.",
      "be bound to / be sure to: kesinlikle olacak.",
      "be to + V1: resmî plan veya talimat (The President is to visit Ankara).",
      "must have / can't have / should have + V3: geçmişle ilgili çıkarım ve eleştiri.",
    ],
    sections: [
      {
        heading: "needn't have vs didn't need to",
        text: "Bu iki yapı Türkçede aynı şekilde “gerek yoktu” diye çevrilse de anlamları farklıdır. “Needn't have + V3”, bir şeyi YAPTIĞINIZI ama sonradan gereksiz olduğunu anladığınızı gösterir (boşuna yaptın). “Didn't need to + V1” ise bir şeyin gerekli olmadığını söyler ve genellikle o şey yapılmamıştır.",
        table: {
          head: ["Yapı", "Yapıldı mı?", "Örnek", "Türkçe"],
          rows: [
            ["needn't have + V3", "Evet (boşuna)", "You needn't have bought flowers.", "Çiçek almana gerek yoktu (ama aldın)."],
            ["didn't need to + V1", "Genelde hayır", "I didn't need to buy flowers.", "Çiçek almama gerek yoktu (almadım)."],
          ],
        },
        examples: [
          { en: "You needn't have cooked — I've already eaten.", tr: "Yemek yapmana gerek yoktu, ben zaten yedim." },
          { en: "We needn't have hurried; the train was late anyway.", tr: "Acele etmemize gerek yokmuş, tren zaten gecikti." },
          { en: "I didn't need to take a taxi because Ali gave me a lift.", tr: "Taksiye binmeme gerek kalmadı çünkü Ali beni arabayla bıraktı." },
          { en: "She didn't need to study much; the exam was easy.", tr: "Çok çalışmasına gerek yoktu, sınav kolaydı." },
        ],
        tip: "“Boşuna yaptım” demek istiyorsanız needn't have + V3 kullanın: I needn't have worried = Boşuna endişelenmişim.",
      },
      {
        heading: "may well, might well, could well ve may as well",
        text: "“Well” eklemek ihtimali güçlendirir: “may well + V1” = “büyük ihtimalle, pekâlâ … olabilir”. “May as well / might as well + V1” ise tamamen farklı bir anlam taşır: “Daha iyi bir seçenek olmadığı için … yapsak da olur”. Ayrıca “may / might well have + V3” geçmişteki güçlü bir olasılığı anlatır.",
        table: {
          head: ["Yapı", "Anlam", "Örnek"],
          rows: [
            ["may / might / could well + V1", "büyük ihtimalle", "Prices may well rise again."],
            ["may / might well have + V3", "geçmişte büyük ihtimalle", "She may well have forgotten."],
            ["may / might as well + V1", "… yapsak da olur", "We might as well go home."],
          ],
        },
        examples: [
          { en: "Prices may well rise again next year.", tr: "Fiyatlar gelecek yıl pekâlâ yeniden artabilir." },
          { en: "You could well be right about that.", tr: "Bu konuda pekâlâ haklı olabilirsin." },
          { en: "The bus has gone. We might as well walk.", tr: "Otobüs gitti. Yürüsek de olur." },
          { en: "She may well have forgotten about the meeting.", tr: "Toplantıyı büyük ihtimalle unutmuş olabilir." },
        ],
      },
      {
        heading: "be bound to / be sure to / be certain to",
        text: "Bu yapılar konuşanın bir şeyin kesinlikle olacağından emin olduğunu gösterir. Türkçedeki “mutlaka, kesin, … -ecek gibi” anlamına gelir. “Be bound to” hem olumlu hem olumsuz sonuçlar için kullanılır ve konuşma dilinde çok yaygındır. Olumsuz kesinlik için “be bound not to” yerine genellikle “be unlikely to” veya “won't” tercih edilir.",
        examples: [
          { en: "It's bound to rain — it's a bank holiday.", tr: "Kesin yağmur yağacak, resmî tatil çünkü." },
          { en: "You're bound to feel nervous before your first interview.", tr: "İlk mülakatından önce gergin hissetmen çok doğal." },
          { en: "She's sure to win; she's the best player.", tr: "Kesin kazanır; en iyi oyuncu o." },
          { en: "There are bound to be problems at the beginning.", tr: "Başlangıçta mutlaka sorunlar olacaktır." },
        ],
        tip: "“be bound to” ile “be bound by” karıştırılmamalı: “bound by a contract” = bir sözleşmeyle bağlı.",
      },
      {
        heading: "be to + V1: resmî plan ve talimat",
        text: "“Be to + V1” resmî düzenlemeler, planlar ve talimatlar için kullanılır. Haberlerde çok yaygındır (başlıklarda “be” düşer: “PM to visit Ankara”). Talimat anlamında “You are to …” = “… yapmanız gerekiyor”, “You are not to …” = “… yapmanız yasak” anlamındadır. Koşul cümlelerinde “If we are to …” = “Eğer … yapacaksak / yapmak istiyorsak”.",
        table: {
          head: ["İşlev", "Örnek", "Türkçe"],
          rows: [
            ["Resmî plan", "The President is to visit Ankara next week.", "Cumhurbaşkanı gelecek hafta Ankara’yı ziyaret edecek."],
            ["Talimat", "You are to report to reception at 9.", "Saat 9’da resepsiyona gelmeniz gerekiyor."],
            ["Yasak", "You are not to leave this room.", "Bu odadan çıkmanız yasak."],
            ["Koşul", "If we are to win, we must train harder.", "Kazanacaksak daha çok çalışmalıyız."],
          ],
        },
        examples: [
          { en: "The President is to visit Ankara next week.", tr: "Cumhurbaşkanı gelecek hafta Ankara’yı ziyaret edecek." },
          { en: "You are not to leave the building without permission.", tr: "İzinsiz binadan ayrılmanız yasaktır." },
          { en: "If we are to finish on time, we need more staff.", tr: "Zamanında bitireceksek daha fazla personele ihtiyacımız var." },
          { en: "All employees are to attend the safety training.", tr: "Tüm çalışanların güvenlik eğitimine katılması gerekmektedir." },
        ],
      },
      {
        heading: "Geçmişe yönelik çıkarım ve eleştiri",
        text: "Modal + have + V3 yapısı geçmişle ilgili tahmin, çıkarım ve eleştiri bildirir. C1 düzeyinde bu yapıları ince anlam farklarıyla birlikte kullanabilmek gerekir.",
        table: {
          head: ["Yapı", "Anlam", "Örnek"],
          rows: [
            ["must have + V3", "kesin öyle olmuş", "She must have left early."],
            ["can't / couldn't have + V3", "imkânsız, olamaz", "He can't have seen us."],
            ["might / could have + V3", "olmuş olabilir", "They might have got lost."],
            ["should have + V3", "yapmalıydın (eleştiri)", "You should have told me."],
            ["could have + V3", "yapabilirdin (ama yapmadın)", "You could have called me!"],
          ],
        },
        examples: [
          { en: "The lights are off. They must have gone to bed.", tr: "Işıklar kapalı. Kesin yatmışlardır." },
          { en: "He can't have stolen it; he was with me all day.", tr: "Onu çalmış olamaz; bütün gün benimleydi." },
          { en: "You should have told me you were ill.", tr: "Hasta olduğunu bana söylemeliydin." },
          { en: "You could have hurt yourself!", tr: "Kendine zarar verebilirdin!" },
        ],
      },
    ],
    mistakes: [
      { wrong: "I needn't to go to work yesterday.", right: "I didn't need to go to work yesterday.", note: "Needn't’tan sonra to gelmez; geçmişte gereksizlik için didn't need to kullanılır." },
      { wrong: "You needn't have buy so much food.", right: "You needn't have bought so much food.", note: "needn't have kalıbından sonra V3 gelir." },
      { wrong: "It's bound to raining tonight.", right: "It's bound to rain tonight.", note: "be bound to + yalın fiil." },
      { wrong: "He mustn't have seen the message.", right: "He can't have seen the message.", note: "Geçmişte imkânsızlık çıkarımı için mustn't have değil can't have kullanılır." },
      { wrong: "We may well go home; there's nothing to do here.", right: "We may as well go home; there's nothing to do here.", note: "“Yapsak da olur” anlamı may as well ile verilir; may well “büyük ihtimalle” demektir." },
    ],
    questions: [
      { type: "choice", prompt: "You ___ brought a gift — but thank you, it's lovely!", options: ["didn't need to", "needn't have", "mustn't have", "can't have"], answer: "needn't have", explanation: "Hediye getirildi ama gerek yoktu: needn't have + V3." },
      { type: "choice", prompt: "I ___ wait long; the doctor saw me immediately.", options: ["needn't have", "didn't need to", "mustn't", "needn't to"], answer: "didn't need to", explanation: "Bekleme gerekmedi ve beklenmedi: didn't need to." },
      { type: "choice", prompt: "Don't worry about the test. You're ___ pass.", options: ["bound to", "bound by", "due", "about"], answer: "bound to", explanation: "be bound to = kesinlikle … olacak." },
      { type: "choice", prompt: "The film has already started. We ___ go home.", options: ["may well", "might as well", "must", "are bound to"], answer: "might as well", explanation: "Daha iyi seçenek yok: might as well = … yapsak da olur." },
      { type: "choice", prompt: "The Prime Minister ___ meet European leaders next month.", options: ["is to", "is bound", "must have", "needn't"], answer: "is to", explanation: "Resmî plan: be to + V1." },
      { type: "choice", prompt: "She ___ forgotten; she never forgets anything.", options: ["must have", "can't have", "should have", "needn't have"], answer: "can't have", explanation: "İmkânsızlık çıkarımı: can't have + V3." },
      { type: "fill", prompt: "Interest rates may ___ go up again this year.", answers: ["well"], tr: "Faiz oranları bu yıl yine artabilir (oldukça olası).", explanation: "may well = büyük ihtimalle." },
      { type: "fill", prompt: "Students are not ___ use their phones during the exam.", answers: ["to"], tr: "Öğrenciler sınav sırasında telefonlarını kullanmayacak (resmî kural).", explanation: "Yasak bildiren resmî yapı: be not to + V1." },
      { type: "fill", prompt: "We needn't have ___ a table; the restaurant was empty. (book)", answers: ["booked"], tr: "Masa ayırtmamıza gerek yokmuş; restoran boştu.", form: true, explanation: "needn't have + V3 (booked)." },
      { type: "order", prompt: "Endişelenmene gerek yoktu.", words: ["You", "needn't", "have", "worried"], explanation: "Boşuna endişelendin: needn't have + V3." },
      { type: "order", prompt: "Başlangıçta mutlaka sorunlar olacaktır.", words: ["There", "are", "bound", "to", "be", "problems", "at", "the", "beginning"], explanation: "There are bound to be … = mutlaka … olacaktır." },
      { type: "order", prompt: "Kazanacaksak daha çok çalışmalıyız.", words: ["If", "we", "are", "to", "win,", "we", "must", "work", "harder"], explanation: "If + be to: amaç bildiren koşul." },
    ],
  },

  // ───────────── 14. Whatever / however ─────────────
  {
    id: "whatever-however",
    level: "C1",
    title: "Whatever, Whoever, However ve No Matter",
    titleEn: "Whatever / Whoever / However / No matter + wh-",
    summary: "“Ne olursa olsun, kim olursa olsun, ne kadar … olursa olsun” anlamlarını -ever ekli kelimeler ve no matter + wh- yapısıyla anlatın.",
    keyPoints: [
      "whatever, whoever, whichever, wherever, whenever = ne / kim / hangisi / nerede / ne zaman … olursa olsun.",
      "however + sıfat/zarf + özne + fiil = ne kadar … olursa olsun.",
      "no matter + what / who / where / how = -ever ile aynı anlam.",
      "-ever kelimeleri “… -en her şey / herkes” anlamında da kullanılır: Take whatever you want.",
      "Gelecek anlamında bile -ever ve no matter cümlelerinde will yerine geniş zaman kullanılır.",
    ],
    sections: [
      {
        heading: "-ever kelimeleri: “… olursa olsun”",
        text: "Soru kelimelerine -ever eklendiğinde “fark etmez, … olursa olsun” anlamı ortaya çıkar. Türkçedeki “ne …-rsa …-sın / kim …-rsa” yapılarına karşılık gelir. Bu cümleler genellikle bir yan cümle oluşturur ve virgülle ana cümleden ayrılır.",
        table: {
          head: ["Kelime", "Anlam", "Örnek"],
          rows: [
            ["whatever", "ne … olursa olsun", "Whatever happens, I'll support you."],
            ["whoever", "kim … olursa olsun", "Whoever calls, tell them I'm busy."],
            ["whichever", "hangisi … olursa olsun", "Whichever you choose, you won't regret it."],
            ["wherever", "nereye / nerede … olursa olsun", "Wherever you go, I'll follow."],
            ["whenever", "ne zaman … olursa olsun", "Call me whenever you need help."],
          ],
        },
        examples: [
          { en: "Whatever happens, I'll support you.", tr: "Ne olursa olsun seni destekleyeceğim." },
          { en: "Whoever calls, tell them I'm in a meeting.", tr: "Kim ararsa arasın, toplantıda olduğumu söyle." },
          { en: "Whichever route you take, it'll take about an hour.", tr: "Hangi yolu seçersen seç, yaklaşık bir saat sürer." },
          { en: "Wherever I go, I always take a book with me.", tr: "Nereye gidersem gideyim yanıma hep bir kitap alırım." },
        ],
        tip: "Bu cümlelerde gelecek anlamı olsa bile will kullanılmaz: Whatever happens (will happen değil), I'll support you.",
      },
      {
        heading: "however + sıfat / zarf",
        text: "“However” bu yapıda “ama, ancak” anlamındaki bağlaç değildir; “ne kadar … olursa olsun” anlamına gelir. Ardından mutlaka bir sıfat veya zarf gelir, sonra özne ve fiil. Türkçedeki “ne kadar …-sa da” yapısına karşılık gelir. Ayrıca “however” tek başına “nasıl olursa olsun” anlamı da taşıyabilir.",
        table: {
          head: ["Yapı", "Örnek", "Türkçe"],
          rows: [
            ["however + sıfat + özne + be", "However tired you are, finish this.", "Ne kadar yorgun olursan ol, bunu bitir."],
            ["however + zarf + özne + fiil", "However hard I try, I can't sleep.", "Ne kadar uğraşırsam uğraşayım uyuyamıyorum."],
            ["however + much/many", "However much it costs, I'll buy it.", "Fiyatı ne olursa olsun alacağım."],
            ["however + özne + fiil", "Do it however you like.", "İstediğin şekilde yap."],
          ],
        },
        examples: [
          { en: "However hard I try, I can't remember her name.", tr: "Ne kadar uğraşırsam uğraşayım adını hatırlayamıyorum." },
          { en: "However tired you are, you should brush your teeth.", tr: "Ne kadar yorgun olursan ol dişlerini fırçalamalısın." },
          { en: "However much it costs, I'm going to buy it.", tr: "Ne kadara olursa olsun onu alacağım." },
          { en: "You can decorate the room however you like.", tr: "Odayı istediğin gibi dekore edebilirsin." },
        ],
      },
      {
        heading: "no matter + wh-",
        text: "“No matter what / who / where / when / how / which” yapısı, -ever kelimeleriyle aynı anlamı taşır ve konuşma dilinde çok yaygındır. “No matter how” tıpkı however gibi ardından sıfat veya zarf alır. “No matter what” ayrıca cümlenin sonunda tek başına da kullanılabilir: “I'll be there, no matter what.”",
        table: {
          head: ["-ever", "no matter + wh-"],
          rows: [
            ["Whatever you do, …", "No matter what you do, …"],
            ["Wherever you are, …", "No matter where you are, …"],
            ["However hard it is, …", "No matter how hard it is, …"],
            ["Whoever you ask, …", "No matter who you ask, …"],
          ],
        },
        examples: [
          { en: "No matter what you say, I won't change my mind.", tr: "Ne dersen de fikrimi değiştirmeyeceğim." },
          { en: "No matter how hard it is, don't give up.", tr: "Ne kadar zor olursa olsun pes etme." },
          { en: "No matter where you are, you can reach me on this number.", tr: "Nerede olursan ol bu numaradan bana ulaşabilirsin." },
          { en: "I'll be there for you, no matter what.", tr: "Ne olursa olsun yanında olacağım." },
        ],
        tip: "“No matter” tek başına cümle başlatmaz; mutlaka ardından bir soru kelimesi gelir: “No matter you say” yanlıştır, doğrusu “No matter what you say”.",
      },
      {
        heading: "“… -en her şey / herkes” anlamı",
        text: "-ever kelimeleri sadece “fark etmez” anlamında değil, “anything that / anyone who / any place where” anlamında da kullanılır. Bu durumda cümlenin öznesi ya da nesnesi olabilir. Türkçedeki “ne istersen, kim gelirse, nereye istersen” yapılarına karşılık gelir.",
        table: {
          head: ["Uzun", "-ever"],
          rows: [
            ["Take anything that you want.", "Take whatever you want."],
            ["Anyone who finishes first wins.", "Whoever finishes first wins."],
            ["Sit in any place that you like.", "Sit wherever you like."],
          ],
        },
        examples: [
          { en: "Take whatever you want from the fridge.", tr: "Buzdolabından ne istersen al." },
          { en: "Whoever finishes first wins a prize.", tr: "Kim önce bitirirse ödül kazanır." },
          { en: "Sit wherever you like.", tr: "İstediğin yere otur." },
          { en: "Come whenever it suits you.", tr: "Ne zaman uygunsan gel." },
        ],
      },
      {
        heading: "Vurgu için whatever ve -ever soruları",
        text: "“Whatever” olumsuz cümlelerde “no / any + isim”den sonra gelerek “hiç, hiçbir” anlamını güçlendirir (whatsoever ile aynı). Ayrıca “Whatever / Whoever / However” soru başında şaşkınlık bildirir: “How on earth …?” anlamına gelir. Günlük konuşmada tek başına “Whatever.” demek ise ilgisizlik ve hatta kabalık ifade eder.",
        examples: [
          { en: "I have no interest whatever in politics.", tr: "Siyasete hiçbir ilgim yok." },
          { en: "However did you manage to fix it?", tr: "Bunu nasıl tamir edebildin, inanılmaz?" },
          { en: "Whoever told you such a ridiculous story?", tr: "Bu saçma hikâyeyi sana kim anlattı ki?" },
          { en: "Whatever made you say that?", tr: "Seni bunu söylemeye ne itti?" },
        ],
      },
    ],
    mistakes: [
      { wrong: "Whatever will happen, I'll be there.", right: "Whatever happens, I'll be there.", note: "-ever cümleciklerinde gelecek anlamında geniş zaman kullanılır." },
      { wrong: "No matter you do, she won't forgive you.", right: "No matter what you do, she won't forgive you.", note: "No matter’dan sonra mutlaka bir wh- kelimesi gelir." },
      { wrong: "However I try hard, I can't do it.", right: "However hard I try, I can't do it.", note: "However’dan hemen sonra sıfat veya zarf gelir." },
      { wrong: "Who ever finishes first, wins.", right: "Whoever finishes first wins.", note: "Whoever bitişik yazılır ve özne cümlesinden sonra virgül gelmez." },
      { wrong: "No matter how much is it expensive, I'll buy it.", right: "No matter how expensive it is, I'll buy it.", note: "No matter how + sıfat + özne + fiil (soru düzeni kullanılmaz)." },
    ],
    questions: [
      { type: "choice", prompt: "___ you do, don't tell her the secret.", options: ["Whatever", "However", "Whoever", "Wherever"], answer: "Whatever", explanation: "“Ne yaparsan yap” → Whatever you do." },
      { type: "choice", prompt: "___ hard he works, he never gets promoted.", options: ["Whatever", "However", "Whenever", "No matter"], answer: "However", explanation: "However + zarf (hard) + özne + fiil = ne kadar … olursa olsun." },
      { type: "choice", prompt: "___ wins the election will face serious problems.", options: ["Whoever", "Whatever", "Wherever", "However"], answer: "Whoever", explanation: "“Seçimi kim kazanırsa” → Whoever (kişi)." },
      { type: "choice", prompt: "No matter ___ you go, you'll find friendly people.", options: ["wherever", "where", "what", "how"], answer: "where", explanation: "No matter + wh- kelimesi (ever eki almaz): no matter where." },
      { type: "choice", prompt: "Whatever ___, I'll always love you.", options: ["will happen", "happens", "happening", "happened will"], answer: "happens", explanation: "-ever cümlesinde gelecek anlamı için geniş zaman." },
      { type: "choice", prompt: "There are two cakes. You can have ___ you like.", options: ["whichever", "whoever", "however", "wherever"], answer: "whichever", explanation: "Sınırlı seçenek arasından seçim: whichever." },
      { type: "fill", prompt: "No matter ___ expensive it is, I'm going to buy it.", answers: ["how"], tr: "Ne kadar pahalı olursa olsun, onu alacağım.", explanation: "No matter how + sıfat = ne kadar … olursa olsun." },
      { type: "fill", prompt: "You can call me ___ you need help — day or night.", answers: ["whenever"], tr: "Yardıma ihtiyacın olduğunda beni arayabilirsin, gece gündüz fark etmez.", explanation: "“Ne zaman ihtiyacın olursa” → whenever." },
      { type: "fill", prompt: "I'll support you, no matter ___.", answers: ["what"], tr: "Ne olursa olsun seni destekleyeceğim.", explanation: "Cümle sonunda tek başına: no matter what = ne olursa olsun." },
      { type: "order", prompt: "Ne kadar uğraşırsam uğraşayım uyuyamıyorum.", words: ["However", "hard", "I", "try,", "I", "can't", "sleep"], explanation: "However + zarf + özne + fiil." },
      { type: "order", prompt: "Buzdolabından ne istersen al.", words: ["Take", "whatever", "you", "want", "from", "the", "fridge"], explanation: "whatever = anything that." },
      { type: "order", prompt: "Ne dersen de fikrimi değiştirmeyeceğim.", words: ["No", "matter", "what", "you", "say,", "I", "won't", "change", "my", "mind"], explanation: "No matter what + özne + fiil." },
    ],
  },

  // ───────────── 15. Hypothetical past ─────────────
  {
    id: "hypothetical-past",
    level: "C1",
    title: "Hayalî Anlam Taşıyan Geçmiş Zaman",
    titleEn: "Hypothetical Meaning: It's high time, as if / as though, suppose, would rather + past",
    summary: "It's high time, would rather, as if, suppose ve if only gibi yapılarda geçmiş zamanın şimdiki hayalî durumları anlattığını öğrenin.",
    keyPoints: [
      "It's (high / about) time + özne + past simple: … yapmanın vakti çoktan geldi.",
      "would rather + özne + past simple (şimdi) / past perfect (geçmiş).",
      "as if / as though + past: gerçek olmayan benzetme; present: gerçek olabilir.",
      "suppose / supposing / what if + past: hayalî olasılık.",
      "Bu yapılarda geçmiş zaman, zamanı değil gerçek dışılığı gösterir.",
    ],
    sections: [
      {
        heading: "Geçmiş zaman neden şimdiyi anlatır?",
        text: "İngilizcede bazı yapılarda past simple, geçmişteki bir olayı değil, şimdiki ya da gelecekteki HAYALÎ bir durumu anlatır. Bunu Type 2 koşul cümlelerinden (If I had money…) zaten biliyorsunuz. Aynı mantık wish, if only, it's time, would rather, as if ve suppose yapılarında da geçerlidir. Geçmiş anlamı vermek için ise bir adım daha geri gideriz: past perfect.",
        table: {
          head: ["Yapı", "Şimdi / gelecek (hayalî)", "Geçmiş (hayalî)"],
          rows: [
            ["wish / if only", "I wish I knew.", "I wish I had known."],
            ["would rather", "I'd rather you stayed.", "I'd rather you had stayed."],
            ["as if", "He acts as if he owned the place.", "He looked as if he had seen a ghost."],
            ["suppose", "Suppose you lost your job…", "Suppose you had lost your job…"],
            ["It's time", "It's time we left.", "—"],
          ],
        },
        examples: [
          { en: "If only I knew the answer!", tr: "Keşke cevabı bilsem!" },
          { en: "I wish I had listened to my parents.", tr: "Keşke ailemi dinleseydim." },
          { en: "It's time we went home.", tr: "Eve gitme vakti geldi." },
        ],
      },
      {
        heading: "It's (high / about) time …",
        text: "“It's time + özne + past simple” bir şeyin yapılması gerektiğini, hatta biraz geç kalındığını anlatır. “High” veya “about” eklemek vurguyu ve eleştiri tonunu artırır: “… vakti çoktan geldi de geçiyor”. Genel bir ifade için ise “It's time to + V1” kullanılır; bu yapıda eleştiri tonu yoktur.",
        table: {
          head: ["Yapı", "Anlam", "Örnek"],
          rows: [
            ["It's time to + V1", "… zamanı (nötr)", "It's time to go."],
            ["It's time + özne + past", "… vakti geldi", "It's time we went."],
            ["It's high / about time + özne + past", "… vakti çoktan geldi (eleştiri)", "It's high time you found a job."],
          ],
        },
        examples: [
          { en: "It's time to go. The taxi is waiting.", tr: "Gitme zamanı. Taksi bekliyor." },
          { en: "It's high time you found a job.", tr: "Artık bir iş bulmanın vakti çoktan geldi." },
          { en: "It's about time the government did something about traffic.", tr: "Hükümetin trafik konusunda bir şeyler yapmasının vakti geldi de geçiyor." },
          { en: "It's time we had a serious talk.", tr: "Ciddi bir konuşma yapmamızın vakti geldi." },
        ],
        tip: "It's time yapısında fiil past simple olsa da anlam şimdiki zamandır. “It's high time you go” yanlıştır; doğrusu “It's high time you went”.",
      },
      {
        heading: "would rather / would sooner",
        text: "“Would rather” tercih bildirir. Özne aynıysa ardından yalın fiil gelir: “I'd rather stay home.” Özne farklıysa (başka birinin ne yapmasını tercih ettiğimizi söylüyorsak) past simple kullanılır: “I'd rather you stayed.” Geçmişe yönelik bir tercih veya pişmanlık için past perfect kullanılır. “Would sooner” aynı anlamdadır ama daha az yaygındır.",
        table: {
          head: ["Durum", "Yapı", "Örnek"],
          rows: [
            ["Aynı özne", "would rather + V1", "I'd rather stay at home tonight."],
            ["Farklı özne (şimdi/gelecek)", "would rather + özne + past", "I'd rather you didn't smoke here."],
            ["Farklı özne (geçmiş)", "would rather + özne + past perfect", "I'd rather you hadn't told him."],
            ["Karşılaştırma", "would rather … than …", "I'd rather walk than take the bus."],
          ],
        },
        examples: [
          { en: "I'd rather stay at home tonight.", tr: "Bu akşam evde kalmayı tercih ederim." },
          { en: "I'd rather you didn't smoke in here.", tr: "Burada sigara içmemeni tercih ederim." },
          { en: "She'd rather we came tomorrow.", tr: "Yarın gelmemizi tercih ediyor." },
          { en: "I'd rather you hadn't told him about the party.", tr: "Keşke ona partiden bahsetmeseydin." },
        ],
        tip: "“I'd rather you didn't” kibar bir reddetme kalıbıdır: “Can I open the window?” “I'd rather you didn't.” = “Açmasan daha iyi olur.”",
      },
      {
        heading: "as if / as though",
        text: "“As if / as though” bir benzetme yapar: “… -mış gibi”. Benzetme gerçek ya da muhtemelse present tense kullanılır. Gerçek dışıysa (öyle olmadığını biliyorsak) past simple kullanılır ve resmî üslupta “were” tüm öznelerle gelir. Geçmiş bir olaya yapılan benzetmede ise past perfect kullanılır.",
        table: {
          head: ["Anlam", "Yapı", "Örnek"],
          rows: [
            ["Gerçek olabilir", "as if + present", "It looks as if it's going to rain."],
            ["Gerçek dışı (şimdi)", "as if + past", "He talks as if he were the boss."],
            ["Gerçek dışı / önceki olay", "as if + past perfect", "She looked as if she had seen a ghost."],
          ],
        },
        examples: [
          { en: "It looks as if it's going to rain.", tr: "Yağmur yağacak gibi görünüyor." },
          { en: "He talks as if he were the boss, but he isn't.", tr: "Patronmuş gibi konuşuyor ama değil." },
          { en: "She looked as though she had seen a ghost.", tr: "Hayalet görmüş gibi görünüyordu." },
          { en: "Don't treat me as if I were a child.", tr: "Bana çocukmuşum gibi davranma." },
        ],
      },
      {
        heading: "suppose / supposing / what if",
        text: "Bu ifadeler hayalî bir durumu tartışmaya açar: “Diyelim ki…, Farz et ki…, Ya … -rsa?”. Daha uzak, hayalî bir olasılık için past simple; geçmişte olmamış bir durum için past perfect kullanılır. Gerçekçi bir olasılık için ise present tense de kullanılabilir.",
        examples: [
          { en: "Suppose you won a million pounds. What would you do?", tr: "Diyelim ki bir milyon sterlin kazandın. Ne yapardın?" },
          { en: "Supposing she said no, how would you feel?", tr: "Farz et ki hayır dedi, nasıl hissederdin?" },
          { en: "What if we had missed the plane?", tr: "Ya uçağı kaçırsaydık?" },
          { en: "Suppose they had never met — how different life would be!", tr: "Diyelim ki hiç tanışmamışlardı, hayat ne kadar farklı olurdu!" },
        ],
      },
    ],
    mistakes: [
      { wrong: "It's high time you go to bed.", right: "It's high time you went to bed.", note: "It's (high) time + özne + past simple kullanılır." },
      { wrong: "I'd rather you don't tell anyone.", right: "I'd rather you didn't tell anyone.", note: "Farklı özneyle would rather + past simple gelir." },
      { wrong: "I'd rather to walk.", right: "I'd rather walk.", note: "Aynı özneyle would rather’dan sonra to kullanılmaz." },
      { wrong: "He behaves as if he is a king. (gerçek dışı)", right: "He behaves as if he were a king.", note: "Gerçek dışı benzetmelerde past (were) kullanılır." },
      { wrong: "I'd rather you didn't told him yesterday.", right: "I'd rather you hadn't told him yesterday.", note: "Geçmişteki bir olay için past perfect kullanılır." },
    ],
    questions: [
      { type: "choice", prompt: "It's high time you ___ a decision.", options: ["make", "made", "will make", "making"], answer: "made", explanation: "It's high time + özne + past simple." },
      { type: "choice", prompt: "I'd rather you ___ your phone at the dinner table.", options: ["don't use", "didn't use", "not use", "won't use"], answer: "didn't use", explanation: "Farklı özneyle would rather + past simple." },
      { type: "choice", prompt: "He spends money as if he ___ a millionaire.", options: ["is", "were", "will be", "has been"], answer: "were", explanation: "Gerçek dışı benzetme: as if + were." },
      { type: "choice", prompt: "I'd rather ___ at home than go to that party.", options: ["stay", "to stay", "stayed", "staying"], answer: "stay", explanation: "Aynı özneyle would rather + yalın fiil." },
      { type: "choice", prompt: "She looked as though she ___ all night.", options: ["cries", "cried", "had been crying", "would cry"], answer: "had been crying", explanation: "Daha önce olmuş, süren bir eyleme benzetme: past perfect continuous." },
      { type: "choice", prompt: "___ you lost your job tomorrow, what would you do?", options: ["Suppose", "Unless", "It's time", "As if"], answer: "Suppose", explanation: "Hayalî bir durum: Suppose + past, would …" },
      { type: "fill", prompt: "It's about time the council ___ the roads. (repair)", answers: ["repaired"], tr: "Belediyenin yolları onarmasının vakti geldi de geçiyor.", form: true, explanation: "It's about time + özne + past simple." },
      { type: "fill", prompt: "I'd rather you ___ told me the truth from the start.", answers: ["had"], tr: "Keşke bana baştan gerçeği söyleseydin.", explanation: "Geçmişe yönelik tercih: would rather + past perfect." },
      { type: "fill", prompt: "It looks ___ if it's going to snow.", answers: ["as"], tr: "Kar yağacak gibi görünüyor.", explanation: "as if + present: gerçek olabilecek bir benzetme." },
      { type: "order", prompt: "Eve gitmemizin vakti geldi.", words: ["It's", "time", "we", "went", "home"], explanation: "It's time + özne + past simple." },
      { type: "order", prompt: "Burada sigara içmemeni tercih ederim.", words: ["I'd", "rather", "you", "didn't", "smoke", "here"], explanation: "would rather + farklı özne + past simple." },
      { type: "order", prompt: "Bana çocukmuşum gibi davranma.", words: ["Don't", "treat", "me", "as", "if", "I", "were", "a", "child"], explanation: "Gerçek dışı benzetme: as if + were." },
    ],
  },
]

export default C1_5
