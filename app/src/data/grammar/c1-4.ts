import type { GrammarTopic } from "../../types"

const C1_4: GrammarTopic[] = [
  // ───────────── 10. Ellipsis & substitution ─────────────
  {
    id: "ellipsis-substitution",
    level: "C1",
    title: "Eksiltme ve Yerine Koyma",
    titleEn: "Ellipsis & Substitution (so, not, do so, one)",
    summary: "Tekrardan kaçınmak için so, not, do so, one gibi kelimelerle yerine koyma ve gereksiz kısımları atarak eksiltme yapmayı öğrenin.",
    keyPoints: [
      "think, hope, expect, suppose, be afraid + so / not: I think so. I hope not.",
      "do / do so / did tekrar eden fiil öbeğinin yerini alır.",
      "one / ones tekrar eden sayılabilen ismin yerini alır.",
      "Yardımcı fiilden sonra fiil öbeği atılabilir: I haven't finished, but she has.",
      "to tek başına kalabilir: I'd love to. You don't have to.",
    ],
    sections: [
      {
        heading: "so ve not ile cümle yerine koyma",
        text: "Bir önceki cümlenin tamamını tekrar etmemek için “so” (olumlu) ve “not” (olumsuz) kullanırız. Bu yapı özellikle think, hope, expect, suppose, believe, guess, imagine, be afraid ve seem / appear fiilleriyle yaygındır. Türkçede “Sanırım öyle / Umarım değildir” derken yaptığımız şeyin aynısıdır.",
        table: {
          head: ["Fiil", "Olumlu", "Olumsuz"],
          rows: [
            ["think", "I think so.", "I don't think so."],
            ["hope", "I hope so.", "I hope not."],
            ["be afraid", "I'm afraid so.", "I'm afraid not."],
            ["expect / suppose", "I expect so. / I suppose so.", "I don't expect so. / I suppose not."],
            ["seem / appear", "It seems so.", "It seems not."],
          ],
        },
        examples: [
          { en: "“Will it rain tomorrow?” “I hope not.”", tr: "“Yarın yağmur yağacak mı?” “Umarım yağmaz.”" },
          { en: "“Is the shop still open?” “I think so.”", tr: "“Dükkân hâlâ açık mı?” “Sanırım öyle.”" },
          { en: "“Did we miss the train?” “I'm afraid so.”", tr: "“Treni kaçırdık mı?” “Maalesef evet.”" },
          { en: "“Is he coming?” “I don't think so.”", tr: "“O geliyor mu?” “Sanmıyorum.”" },
        ],
        tip: "think ve expect ile olumsuzluk genellikle fiile yapılır: “I don't think so” (I think not çok resmîdir). hope ve be afraid ile ise “not” kullanılır: “I hope not” (I don't hope so yanlıştır).",
      },
      {
        heading: "do, do so ve did ile fiil yerine koyma",
        text: "Daha önce geçen bir fiil öbeğini tekrarlamak yerine “do / does / did” kullanırız. “Do so” ise daha resmîdir ve özellikle yazı dilinde, planlanmış bir eylemi tekrar etmemek için kullanılır. “So do I / Neither do I” kalıpları da bu yerine koymanın bir türüdür.",
        table: {
          head: ["Uzun", "Kısa"],
          rows: [
            ["She speaks French better than I speak French.", "She speaks French better than I do."],
            ["He promised to call, and he called.", "He promised to call, and he did."],
            ["Please leave the room. If you leave the room, close the door.", "Please leave the room. If you do so, close the door."],
            ["I like jazz and she likes jazz too.", "I like jazz and so does she."],
          ],
        },
        examples: [
          { en: "She speaks French better than I do.", tr: "Fransızcayı benden daha iyi konuşuyor." },
          { en: "He said he would call, and he did.", tr: "Arayacağını söyledi ve aradı." },
          { en: "Passengers may leave the train; those who do so must take their luggage.", tr: "Yolcular trenden inebilir; inenler bagajlarını almalıdır." },
          { en: "“I don't eat meat.” “Neither do I.”", tr: "“Ben et yemem.” “Ben de.”" },
        ],
      },
      {
        heading: "one ve ones ile isim yerine koyma",
        text: "Sayılabilen bir ismi tekrar etmemek için tekilde “one”, çoğulda “ones” kullanırız. Genellikle bir sıfat veya “the, this, which” gibi belirleyicilerle birlikte gelir. Sayılamayan isimlerle one kullanılmaz; bunun yerine ismi atarız veya “some” deriz.",
        table: {
          head: ["Durum", "Örnek"],
          rows: [
            ["Tekil", "I don't like this shirt. I prefer the blue one."],
            ["Çoğul", "These shoes are too small. Do you have bigger ones?"],
            ["Soru", "Which one do you want?"],
            ["Sayılamayan (one yok)", "I need some water. Is there any (water) left?"],
          ],
        },
        examples: [
          { en: "I don't like this shirt. I prefer the blue one.", tr: "Bu gömleği beğenmedim. Mavi olanı tercih ederim." },
          { en: "These shoes are too small. Do you have bigger ones?", tr: "Bu ayakkabılar çok küçük. Daha büyükleri var mı?" },
          { en: "My old phone was better than this new one.", tr: "Eski telefonum bu yenisinden daha iyiydi." },
          { en: "“Which cake would you like?” “The one with strawberries.”", tr: "“Hangi pastayı istersin?” “Çilekli olanı.”" },
        ],
      },
      {
        heading: "Yardımcı fiilden sonra eksiltme",
        text: "Cümle tekrarlanmak yerine sadece yardımcı fiille bitirilebilir. Bu, İngilizcenin en doğal özelliklerinden biridir. Ayrıca “to” tek başına kalabilir; buna “to-infinitive eksiltmesi” denir: “I'd love to (go).” Türkçede genellikle fiili tekrar ederiz veya “öyle, evet” deriz.",
        table: {
          head: ["Tam cümle", "Eksiltilmiş"],
          rows: [
            ["I haven't finished, but she has finished.", "I haven't finished, but she has."],
            ["He can swim, but I can't swim.", "He can swim, but I can't."],
            ["“Will you come?” “I'd love to come.”", "“Will you come?” “I'd love to.”"],
            ["You can leave if you want to leave.", "You can leave if you want to."],
          ],
        },
        examples: [
          { en: "I haven't finished yet, but she has.", tr: "Ben henüz bitirmedim ama o bitirdi." },
          { en: "“Are you coming to the party?” “I'd love to, but I can't.”", tr: "“Partiye geliyor musun?” “Çok isterdim ama gelemem.”" },
          { en: "You don't have to help if you don't want to.", tr: "İstemiyorsan yardım etmek zorunda değilsin." },
          { en: "She said she would phone, but she hasn't yet.", tr: "Arayacağını söyledi ama henüz aramadı." },
        ],
        tip: "“I'd love to” veya “I don't want to” derken “to”yu atmayın: “I'd love.” veya “I don't want.” tek başına yanlıştır.",
      },
      {
        heading: "Günlük konuşmada baştan eksiltme",
        text: "Gayriresmî konuşmada cümlenin başındaki özne ve yardımcı fiil sık sık atılır. Bu yazışmalarda, mesajlarda ve sohbetlerde çok doğaldır ama resmî yazıda kullanılmaz. Ayrıca “and, but, or” ile bağlanan cümlelerde ortak özne veya fiil tekrar edilmez.",
        examples: [
          { en: "(Have you) Seen my keys anywhere?", tr: "Anahtarlarımı bir yerde gördün mü?" },
          { en: "(It) Sounds good to me.", tr: "Bana uyar." },
          { en: "(I) Told you so!", tr: "Ben sana söylemiştim!" },
          { en: "She went to the market and (she) bought some fruit.", tr: "Pazara gitti ve biraz meyve aldı." },
        ],
      },
    ],
    mistakes: [
      { wrong: "I don't hope so.", right: "I hope not.", note: "hope ile olumsuzluk not ile yapılır." },
      { wrong: "I think it.", right: "I think so.", note: "Cümlenin yerini tutan kelime it değil so’dur." },
      { wrong: "I'd love but I'm busy.", right: "I'd love to, but I'm busy.", note: "Fiil atılsa bile to kalmalıdır." },
      { wrong: "I prefer the red.", right: "I prefer the red one.", note: "Sayılabilen tekil isim yerine sıfattan sonra one kullanılır." },
      { wrong: "Can I have some milk? I need a cold one.", right: "Can I have some milk? I need some cold milk.", note: "Sayılamayan isimlerle one kullanılmaz." },
    ],
    questions: [
      { type: "choice", prompt: "“Is it going to snow tonight?” “I hope ___.”", options: ["no", "not", "don't", "so not"], answer: "not", explanation: "hope ile olumsuz kısa cevap: I hope not." },
      { type: "choice", prompt: "“Has the meeting been cancelled?” “I'm afraid ___.”", options: ["so", "it", "yes", "that"], answer: "so", explanation: "Olumlu ama istenmeyen cevap: I'm afraid so." },
      { type: "choice", prompt: "These glasses are dirty. Can you bring me some clean ___?", options: ["one", "ones", "it", "them"], answer: "ones", explanation: "Çoğul sayılabilen isim yerine ones." },
      { type: "choice", prompt: "She works harder than her brother ___.", options: ["works", "does", "is", "do"], answer: "does", explanation: "Fiil öbeği yerine yardımcı fiil: does." },
      { type: "choice", prompt: "“Would you like to join us for dinner?” “I'd love ___.”", options: ["it", "to", "so", "one"], answer: "to", explanation: "to-infinitive eksiltmesi: I'd love to." },
      { type: "choice", prompt: "Students may use a dictionary. Those who ___ must not share it.", options: ["do so", "do it so", "so do", "make so"], answer: "do so", explanation: "Resmî fiil yerine koyma: do so." },
      { type: "fill", prompt: "“Is the museum open on Mondays?” “I don't think ___.”", answers: ["so"], tr: "“Müze pazartesileri açık mı?” “Sanmıyorum.”", explanation: "think ile olumsuz: I don't think so." },
      { type: "fill", prompt: "I haven't read the book, but my sister ___.", answers: ["has"], tr: "Ben kitabı okumadım ama kız kardeşim okudu.", explanation: "Present perfect yardımcı fiili: has (read the book)." },
      { type: "fill", prompt: "My old laptop was faster than this new ___.", answers: ["one"], tr: "Eski dizüstü bilgisayarım bu yenisinden daha hızlıydı.", explanation: "Tekil sayılabilen isim (laptop) yerine one." },
      { type: "order", prompt: "Gelmek isterdim ama çok meşgulüm.", words: ["I'd", "love", "to,", "but", "I'm", "too", "busy"], explanation: "to tek başına kalır: I'd love to." },
      { type: "order", prompt: "Ben henüz bitirmedim ama o bitirdi.", words: ["I", "haven't", "finished", "yet,", "but", "she", "has"], explanation: "Yardımcı fiilden sonra fiil öbeği atılır." },
      { type: "order", prompt: "Kırmızı olanı tercih ederim.", words: ["I", "prefer", "the", "red", "one"], explanation: "Sıfat + one." },
    ],
  },

  // ───────────── 11. Future in the past ─────────────
  {
    id: "future-in-past",
    level: "C1",
    title: "Geçmişte Gelecek",
    titleEn: "Future in the Past (was going to, would, was about to)",
    summary: "Geçmişteki bir andan bakıldığında gelecekte olan şeyleri anlatmak için was going to, would, was about to ve was to yapılarını kullanın.",
    keyPoints: [
      "was / were going to: geçmişteki plan; çoğu zaman gerçekleşmemiştir.",
      "would: geçmişten bakılan gelecek; dolaylı anlatım ve hikâyelerde.",
      "was about to / was on the point of: tam … üzereydi.",
      "was to + V1: kaderde olan gelecek; was to have + V3: gerçekleşmemiş plan.",
      "Past continuous geçmişteki ayarlanmış planları anlatır: She was leaving the next day.",
    ],
    sections: [
      {
        heading: "Geçmişte gelecek nedir?",
        text: "Bazen geçmişteki bir ana dönüp o andan sonra olacak şeyleri anlatırız. Bu durumda normal gelecek yapıları (will, be going to, be about to) bir “geçmiş” adım geri gider: will → would, am going to → was going to, is about to → was about to. Türkçede bunu “-acaktı, -ecekti” ekiyle anlatırız.",
        table: {
          head: ["Şimdiden bakış", "Geçmişten bakış"],
          rows: [
            ["I'm going to call her.", "I was going to call her."],
            ["I think it will rain.", "I thought it would rain."],
            ["The film is about to start.", "The film was about to start."],
            ["I'm meeting Tom tomorrow.", "I was meeting Tom the next day."],
          ],
        },
        examples: [
          { en: "I was going to call you, but I forgot.", tr: "Seni arayacaktım ama unuttum." },
          { en: "I knew she would understand.", tr: "Anlayacağını biliyordum." },
          { en: "The film was about to start when my phone rang.", tr: "Film başlamak üzereydi ki telefonum çaldı." },
        ],
      },
      {
        heading: "was / were going to — gerçekleşmeyen planlar",
        text: "“Was going to” geçmişteki bir niyeti veya planı anlatır. Çoğu zaman bu plan gerçekleşmemiştir ve cümle “but” ile devam eder. Bu yapı özür dilerken ve açıklama yaparken çok kullanışlıdır. Ayrıca geçmişteki bir tahmini de anlatabilir: It was going to be a long night.",
        examples: [
          { en: "We were going to go to the beach, but it rained.", tr: "Plaja gidecektik ama yağmur yağdı." },
          { en: "I was going to tell you, but I didn't get the chance.", tr: "Sana söyleyecektim ama fırsatım olmadı." },
          { en: "She was going to study law, but she changed her mind.", tr: "Hukuk okuyacaktı ama fikrini değiştirdi." },
          { en: "It was clear that it was going to be a long night.", tr: "Uzun bir gece olacağı belliydi." },
        ],
        tip: "Türkçedeki “-acaktım ama …” kalıbını duyduğunuzda “was going to … but …” yapısını düşünün.",
      },
      {
        heading: "would — geçmişten bakılan gelecek",
        text: "“Would” geçmişteki bir düşünce, beklenti veya söz açısından geleceği anlatır. Özellikle think, know, hope, promise, say gibi fiillerden sonra (dolaylı anlatım) ve hikâye anlatımında kullanılır. Hikâyelerde “Little did he know that …” gibi, sonradan olacakları önceden haber vermek için de kullanılır.",
        examples: [
          { en: "She promised she would be back by ten.", tr: "Saat ona kadar döneceğine söz verdi." },
          { en: "I hoped the weather would improve.", tr: "Havanın düzeleceğini umuyordum." },
          { en: "In 1990 he moved to London, where he would spend the rest of his life.", tr: "1990’da Londra’ya taşındı; hayatının geri kalanını orada geçirecekti." },
          { en: "Nobody knew then that she would become a famous writer.", tr: "O zamanlar kimse onun ünlü bir yazar olacağını bilmiyordu." },
        ],
      },
      {
        heading: "was about to / was on the point of",
        text: "Bu yapılar geçmişte bir şeyin olmak üzere olduğunu, yani çok yakın bir gelecekte olacağını anlatır. Genellikle “when” ile başka bir olayın araya girdiğini gösteririz. “Was on the point of + -ing” daha resmîdir. “Was due to + V1” ise programlanmış, saati belli olayları anlatır.",
        table: {
          head: ["Yapı", "Anlam", "Örnek"],
          rows: [
            ["was about to + V1", "… üzereydi", "I was about to leave when she arrived."],
            ["was on the point of + -ing", "tam … üzereydi (resmî)", "He was on the point of giving up."],
            ["was due to + V1", "… yapılması planlanmıştı", "The train was due to arrive at six."],
          ],
        },
        examples: [
          { en: "I was about to leave when she arrived.", tr: "Tam çıkmak üzereydim ki o geldi." },
          { en: "He was on the point of giving up when he found the answer.", tr: "Tam pes etmek üzereyken cevabı buldu." },
          { en: "The train was due to arrive at six, but it was late.", tr: "Trenin altıda gelmesi gerekiyordu ama gecikti." },
          { en: "We were just about to eat when the doorbell rang.", tr: "Tam yemek yemek üzereydik ki kapı zili çaldı." },
        ],
      },
      {
        heading: "was to + V1 ve was to have + V3",
        text: "“Was to + V1” resmî ve edebî bir yapıdır; geçmişten bakıldığında “kaderde olan”, sonradan gerçekleşen bir olayı anlatır. “Was to have + V3” ise planlanmış ama GERÇEKLEŞMEMİŞ bir şeyi anlatır. Ayrıca past continuous, geçmişteki ayarlanmış planları anlatabilir.",
        table: {
          head: ["Yapı", "Anlam", "Örnek"],
          rows: [
            ["was to + V1", "olacaktı (ve oldu)", "He was to become president."],
            ["was to have + V3", "olacaktı (ama olmadı)", "She was to have married him."],
            ["past continuous", "ayarlanmış plan", "They were flying to Rome the next day."],
          ],
        },
        examples: [
          { en: "He left his village at 15. He was never to return.", tr: "15 yaşında köyünden ayrıldı. Bir daha asla geri dönmeyecekti." },
          { en: "That meeting was to change my life forever.", tr: "O buluşma hayatımı sonsuza dek değiştirecekti." },
          { en: "The bridge was to have been finished last year.", tr: "Köprünün geçen yıl bitirilmiş olması gerekiyordu (ama bitmedi)." },
          { en: "She was flying to Rome the next morning, so she went to bed early.", tr: "Ertesi sabah Roma’ya uçacaktı, bu yüzden erken yattı." },
        ],
        tip: "“was never to + V1” hikâyelerde çok etkileyicidir: “They said goodbye. They were never to meet again.” = Bir daha asla karşılaşmayacaklardı.",
      },
    ],
    mistakes: [
      { wrong: "I will call you yesterday, but I forgot.", right: "I was going to call you yesterday, but I forgot.", note: "Geçmişteki gerçekleşmemiş plan için was going to kullanılır." },
      { wrong: "She said she will come.", right: "She said she would come.", note: "Geçmiş zamanlı ana cümleden sonra will → would olur." },
      { wrong: "I was about leaving when he called.", right: "I was about to leave when he called.", note: "be about to + yalın fiil kullanılır." },
      { wrong: "The concert was to have start at eight.", right: "The concert was to have started at eight.", note: "was to have kalıbında fiilin üçüncü hâli gelir." },
    ],
    questions: [
      { type: "choice", prompt: "We ___ visit you last weekend, but our car broke down.", options: ["will", "were going to", "are going to", "would have"], answer: "were going to", explanation: "Geçmişteki gerçekleşmemiş plan: were going to." },
      { type: "choice", prompt: "I knew you ___ like this restaurant.", options: ["will", "would", "are going to", "were"], answer: "would", explanation: "Geçmişteki bir düşünceden bakılan gelecek: would." },
      { type: "choice", prompt: "I was ___ to go to bed when the phone rang.", options: ["about", "going", "due", "point"], answer: "about", explanation: "was about to = tam … üzereydi." },
      { type: "choice", prompt: "He left home at 18 and ___ never to see his parents again.", options: ["was", "would", "is", "had"], answer: "was", explanation: "Kaderde olan gelecek: was (never) to + V1." },
      { type: "choice", prompt: "The plane was ___ to land at 9:15, but it was delayed.", options: ["about", "due", "point", "going"], answer: "due", explanation: "Programlanmış saat: was due to." },
      { type: "choice", prompt: "Which sentence shows a plan that did NOT happen?", options: ["She was to become a famous actress.", "She was to have opened a café, but she ran out of money.", "She would become a doctor.", "She was about to leave."], answer: "She was to have opened a café, but she ran out of money.", explanation: "was to have + V3 gerçekleşmemiş planı anlatır." },
      { type: "fill", prompt: "I ___ going to buy that dress, but someone else bought it first.", answers: ["was"], tr: "O elbiseyi alacaktım ama benden önce başkası aldı.", explanation: "I ile geçmiş plan: was going to." },
      { type: "fill", prompt: "He promised that he ___ help me with the move.", answers: ["would"], tr: "Taşınmama yardım edeceğine söz verdi.", explanation: "Geçmişteki söz: promised that … would." },
      { type: "fill", prompt: "She was on the point of ___ the job when they offered her a raise. (quit)", answers: ["quitting"], tr: "Tam işten ayrılmak üzereyken ona zam teklif ettiler.", form: true, explanation: "was on the point of + -ing." },
      { type: "order", prompt: "Sana söyleyecektim ama unuttum.", words: ["I", "was", "going", "to", "tell", "you,", "but", "I", "forgot"], explanation: "was going to + V1, but …" },
      { type: "order", prompt: "Tam çıkmak üzereydik ki yağmur başladı.", words: ["We", "were", "about", "to", "leave", "when", "it", "started", "to", "rain"], explanation: "were about to + V1 + when …" },
      { type: "order", prompt: "Geç kalacağını biliyordum.", words: ["I", "knew", "you", "would", "be", "late"], explanation: "knew + would: geçmişten bakılan gelecek." },
    ],
  },

  // ───────────── 12. Nominalisation ─────────────
  {
    id: "nominalisation",
    level: "C1",
    title: "İsimleştirme ve Resmî Üslup",
    titleEn: "Nominalisation & Formal Style",
    summary: "Fiil ve sıfatları isme dönüştürerek akademik ve resmî İngilizcede daha yoğun, nesnel ve profesyonel cümleler kurmayı öğrenin.",
    keyPoints: [
      "İsimleştirme: fiil veya sıfatı isme çevirmek (decide → decision, important → importance).",
      "Resmî yazıda fikirler isimlerle anlatılır: The rise in prices led to …",
      "Phrasal verb yerine tek kelimelik resmî fiil tercih edilir: find out → discover.",
      "Kişisel ifadeler yerine nesnel yapılar: It could be argued that …",
      "Resmî yazıda kısaltma (don't, can't) kullanılmaz.",
    ],
    sections: [
      {
        heading: "İsimleştirme nedir?",
        text: "İsimleştirme (nominalisation), bir fiili veya sıfatı isim hâline getirip cümlenin merkezine koymaktır. Günlük konuşmada fiillerle anlatırız: “Prices rose quickly, so people were worried.” Akademik ve resmî yazıda ise aynı bilgiyi isimlerle veririz: “The rapid rise in prices caused widespread concern.” Böylece cümle daha kısa, daha yoğun ve daha nesnel olur. Türkçede de resmî dilde “-me, -ma, -ış” ekleriyle benzer bir şey yaparız: “fiyatların artması → fiyat artışı”.",
        table: {
          head: ["Günlük (fiil ağırlıklı)", "Resmî (isim ağırlıklı)"],
          rows: [
            ["Prices rose quickly, so people were worried.", "The rapid rise in prices caused widespread concern."],
            ["The government decided to cut taxes.", "The government's decision to cut taxes…"],
            ["Because the company failed, many people lost their jobs.", "The company's failure led to many job losses."],
          ],
        },
        examples: [
          { en: "The rapid rise in prices caused widespread concern.", tr: "Fiyatlardaki hızlı artış geniş çaplı endişeye yol açtı." },
          { en: "The government's decision to cut taxes was criticised.", tr: "Hükümetin vergileri düşürme kararı eleştirildi." },
          { en: "The company's failure led to hundreds of job losses.", tr: "Şirketin batması yüzlerce kişinin işini kaybetmesine yol açtı." },
        ],
      },
      {
        heading: "İsim yapan ekler",
        text: "İsimleştirme için en sık kullanılan ekleri bilmek, hem kelime dağarcığınızı genişletir hem de yazınızı güçlendirir. Bazı fiillerin isim hâli fiille aynıdır (increase, change, rise, decline).",
        table: {
          head: ["Ek", "Fiil / Sıfat", "İsim"],
          rows: [
            ["-tion / -sion", "decide, reduce, expand", "decision, reduction, expansion"],
            ["-ment", "develop, improve, achieve", "development, improvement, achievement"],
            ["-ance / -ence", "perform, depend, exist", "performance, dependence, existence"],
            ["-ity", "able, possible, responsible", "ability, possibility, responsibility"],
            ["-ness", "aware, effective, weak", "awareness, effectiveness, weakness"],
            ["-al", "approve, refuse, arrive", "approval, refusal, arrival"],
            ["aynı biçim", "increase, decline, change", "an increase, a decline, a change"],
          ],
        },
        examples: [
          { en: "There has been a significant improvement in sales.", tr: "Satışlarda kayda değer bir iyileşme oldu." },
          { en: "Public awareness of climate change is growing.", tr: "Kamuoyunun iklim değişikliği konusundaki farkındalığı artıyor." },
          { en: "His refusal to cooperate delayed the project.", tr: "İş birliği yapmayı reddetmesi projeyi geciktirdi." },
          { en: "The expansion of the airport will create jobs.", tr: "Havalimanının genişletilmesi istihdam yaratacak." },
        ],
        tip: "İsimleştirmede hangi edatın geleceğine dikkat edin: an increase IN, a reduction IN, a decision TO, the cause OF, a demand FOR, an effect ON.",
      },
      {
        heading: "Cümle dönüşümü adım adım",
        text: "Bir cümleyi isimleştirirken: (1) ana fiili isme çevirin, (2) özneyi iyelik (’s) veya “of” ile isme bağlayın, (3) zarfı sıfata çevirin (rapidly → rapid), (4) “because, so” gibi bağlaçların yerine “lead to, result in, cause, due to” gibi ifadeler kullanın.",
        table: {
          head: ["Adım", "Önce", "Sonra"],
          rows: [
            ["Fiil → isim", "the population grew", "the growth of the population"],
            ["Zarf → sıfat", "grew rapidly", "rapid growth"],
            ["Bağlaç → fiil/edat", "because …, so …", "… led to … / due to …"],
            ["Tam cümle", "Because the population grew rapidly, there were not enough houses.", "Rapid population growth led to a housing shortage."],
          ],
        },
        examples: [
          { en: "Rapid population growth led to a housing shortage.", tr: "Hızlı nüfus artışı konut sıkıntısına yol açtı." },
          { en: "The flight was cancelled due to the pilot's illness.", tr: "Uçuş pilotun hastalığı nedeniyle iptal edildi." },
          { en: "Careful planning resulted in the success of the event.", tr: "Dikkatli planlama etkinliğin başarılı olmasını sağladı." },
          { en: "The introduction of the new law caused a lot of debate.", tr: "Yeni yasanın getirilmesi büyük tartışmalara neden oldu." },
        ],
      },
      {
        heading: "Resmî kelime seçimi",
        text: "Resmî yazıda phrasal verb’ler ve günlük kelimeler yerine genellikle Latin kökenli tek kelimelik fiiller tercih edilir. Bu, e-postalarda, raporlarda ve sınav kompozisyonlarında üslubunuzu hemen yükseltir.",
        table: {
          head: ["Günlük", "Resmî", "Türkçe"],
          rows: [
            ["find out", "discover / ascertain", "öğrenmek, tespit etmek"],
            ["put off", "postpone", "ertelemek"],
            ["look into", "investigate", "incelemek, araştırmak"],
            ["get better", "improve", "iyileşmek"],
            ["go up / go down", "increase / decrease", "artmak / azalmak"],
            ["need", "require", "gerektirmek"],
            ["get", "obtain / receive", "elde etmek / almak"],
            ["help", "assist", "yardımcı olmak"],
          ],
        },
        examples: [
          { en: "The meeting has been postponed until further notice.", tr: "Toplantı ikinci bir duyuruya kadar ertelendi." },
          { en: "The police are investigating the incident.", tr: "Polis olayı soruşturuyor." },
          { en: "Applicants are required to submit two references.", tr: "Adayların iki referans sunması gerekmektedir." },
          { en: "Please do not hesitate to contact us should you require assistance.", tr: "Yardıma ihtiyaç duymanız hâlinde bizimle iletişime geçmekten çekinmeyin." },
        ],
      },
      {
        heading: "Nesnel ve temkinli üslup",
        text: "Akademik yazıda “I think, I'm sure” gibi kişisel ifadeler yerine nesnel yapılar ve temkinli dil (hedging) kullanılır. Bu, iddialarınızı daha güvenilir ve profesyonel gösterir. Ayrıca kısaltmalar (don't, it's), “a lot of, really, stuff” gibi günlük kelimeler ve ünlem işaretleri resmî yazıda kullanılmaz.",
        table: {
          head: ["Kişisel / kesin", "Nesnel / temkinli"],
          rows: [
            ["I think this is wrong.", "It could be argued that this is incorrect."],
            ["This proves that…", "This suggests that…"],
            ["Everybody knows that…", "It is widely accepted that…"],
            ["A lot of people…", "A significant number of people…"],
          ],
        },
        examples: [
          { en: "It could be argued that social media has done more harm than good.", tr: "Sosyal medyanın yarardan çok zarar getirdiği ileri sürülebilir." },
          { en: "The results suggest that the treatment may be effective.", tr: "Sonuçlar tedavinin etkili olabileceğine işaret ediyor." },
          { en: "It is widely accepted that exercise improves mental health.", tr: "Egzersizin ruh sağlığını iyileştirdiği genel kabul görmektedir." },
          { en: "A significant number of participants reported side effects.", tr: "Katılımcıların önemli bir kısmı yan etkiler bildirdi." },
        ],
        tip: "Temkinli dil için faydalı kelimeler: may, might, tend to, appear to, seem to, it is likely that, to some extent.",
      },
    ],
    mistakes: [
      { wrong: "There was an increase of prices.", right: "There was an increase in prices.", note: "increase / rise / reduction isimleri in edatıyla kullanılır." },
      { wrong: "The decision of cutting jobs was unpopular.", right: "The decision to cut jobs was unpopular.", note: "decision isminden sonra to + V1 gelir." },
      { wrong: "The rapidly growth of cities causes problems.", right: "The rapid growth of cities causes problems.", note: "İsimden önce zarf değil sıfat gelir." },
      { wrong: "We need to look into this stuff a lot.", right: "This matter requires further investigation.", note: "Resmî yazıda phrasal verb ve günlük kelimeler yerine resmî karşılıklar tercih edilir." },
      { wrong: "The effect of the new law to small businesses was huge.", right: "The effect of the new law on small businesses was significant.", note: "effect isminden sonra on edatı gelir." },
    ],
    questions: [
      { type: "choice", prompt: "What is the noun form of “achieve”?", options: ["achievation", "achievement", "achievance", "achievity"], answer: "achievement", explanation: "achieve + -ment = achievement." },
      { type: "choice", prompt: "There has been a sharp ___ in unemployment.", options: ["rise", "rising", "risen", "arise"], answer: "rise", explanation: "rise hem fiil hem isimdir: a sharp rise in …" },
      { type: "choice", prompt: "The ___ growth of the city has caused traffic problems.", options: ["rapidly", "rapid", "rapidity", "rapidness"], answer: "rapid", explanation: "İsimden (growth) önce sıfat gelir." },
      { type: "choice", prompt: "Choose the most formal version: “We put off the meeting.”", options: ["We put the meeting off.", "The meeting was postponed.", "We moved the meeting to later.", "The meeting got put off."], answer: "The meeting was postponed.", explanation: "Phrasal verb yerine resmî fiil (postpone) ve edilgen yapı." },
      { type: "choice", prompt: "His ___ to sign the contract surprised everyone.", options: ["refuse", "refusing", "refusal", "refusement"], answer: "refusal", explanation: "refuse fiilinin isim hâli refusal’dır." },
      { type: "choice", prompt: "Which sentence is the most appropriate for an academic essay?", options: ["I think social media is really bad.", "It could be argued that social media has negative effects.", "Social media is totally bad, isn't it?", "Everyone knows social media is bad!"], answer: "It could be argued that social media has negative effects.", explanation: "Nesnel ve temkinli bir yapı akademik üsluba uygundur." },
      { type: "fill", prompt: "The heavy rain resulted ___ severe flooding.", answers: ["in"], tr: "Şiddetli yağmur büyük sellere yol açtı.", explanation: "result in = … ile sonuçlanmak." },
      { type: "fill", prompt: "There has been a significant reduction ___ crime this year.", answers: ["in"], tr: "Bu yıl suçta önemli bir azalma oldu.", explanation: "a reduction in + isim." },
      { type: "fill", prompt: "The new policy had a positive effect ___ employee morale.", answers: ["on"], tr: "Yeni politikanın çalışanların morali üzerinde olumlu bir etkisi oldu.", explanation: "an effect on + isim." },
      { type: "order", prompt: "Fiyatlardaki artış büyük endişeye yol açtı.", words: ["The", "increase", "in", "prices", "caused", "great", "concern"], explanation: "İsimleştirme: prices increased → the increase in prices." },
      { type: "order", prompt: "Toplantı bir sonraki haftaya ertelendi.", words: ["The", "meeting", "has", "been", "postponed", "until", "next", "week"], explanation: "Resmî fiil postpone ve edilgen yapı." },
      { type: "order", prompt: "Hükümetin kararı büyük tartışmaya neden oldu.", words: ["The", "government's", "decision", "caused", "a", "lot", "of", "debate"], explanation: "decide → decision; iyelik ile özne bağlanır." },
    ],
  },
]

export default C1_4
