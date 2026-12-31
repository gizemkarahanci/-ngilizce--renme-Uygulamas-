import type { GrammarTopic } from "../../types"

const C1_1: GrammarTopic[] = [
  // ───────────── 1. Inversion ─────────────
  {
    id: "inversion",
    level: "C1",
    title: "Olumsuz Zarflardan Sonra Devrik Yapı",
    titleEn: "Inversion after Negative Adverbials",
    summary: "Never, not only, hardly gibi ifadeler cümle başına geldiğinde yardımcı fiil öznenin önüne geçer ve cümle vurgulu, resmî bir hava kazanır.",
    keyPoints: [
      "Olumsuz ya da kısıtlayıcı bir ifade cümle başına gelirse soru düzeni kullanılır: yardımcı fiil + özne.",
      "Yardımcı fiil yoksa do / does / did eklenir: Rarely does he smile.",
      "Hardly / Scarcely … when, No sooner … than kalıplarında genellikle past perfect kullanılır.",
      "Only after / Only when / Not until ile devrik yapı ana cümlede olur, yan cümlede değil.",
      "Bu yapılar resmî yazıda, konuşmalarda ve hikâye anlatımında etkileyicidir; günlük konuşmada daha az kullanılır.",
    ],
    sections: [
      {
        heading: "Devrik yapı nedir?",
        text: "İngilizcede normal cümle düzeni özne + fiildir. Ancak “never, rarely, not only” gibi olumsuz ya da kısıtlayıcı bir ifadeyi vurgu için cümlenin en başına aldığımızda, cümlenin geri kalanı soru cümlesi gibi kurulur: önce yardımcı fiil, sonra özne gelir. Bu bir soru değildir; sadece vurguyu güçlendiren resmî bir üsluptur. Türkçede bu etkiyi genellikle “Hayatımda hiç…”, “Asla…” gibi vurgulu ifadelerle veririz.",
        table: {
          head: ["Normal cümle", "Devrik cümle"],
          rows: [
            ["I have never seen such chaos.", "Never have I seen such chaos."],
            ["He rarely smiles.", "Rarely does he smile."],
            ["I seldom eat out.", "Seldom do I eat out."],
            ["She little knew the truth.", "Little did she know the truth."],
          ],
        },
        examples: [
          { en: "Never have I seen such chaos.", tr: "Hayatımda hiç böyle bir kargaşa görmedim." },
          { en: "Rarely does he smile at work.", tr: "İş yerinde nadiren gülümser." },
          { en: "Seldom do we get a chance like this.", tr: "Böyle bir fırsatı nadiren yakalarız." },
          { en: "Little did she know what was waiting for her.", tr: "Onu neyin beklediğinden hiç haberi yoktu." },
        ],
        tip: "Yardımcı fiil yoksa (geniş zaman veya geçmiş zaman), tıpkı soru cümlesinde olduğu gibi do / does / did eklenir ve ana fiil yalın hâle döner: Rarely does he smile (smiles değil).",
      },
      {
        heading: "Olumsuz ve kısıtlayıcı ifadeler listesi",
        text: "Devrik yapı tetikleyen en yaygın ifadeler aşağıdadır. Özellikle “Under no circumstances” ve “On no account” yasak ve uyarı metinlerinde çok sık karşınıza çıkar. “Little” bu yapıda “hiç, hiç de” anlamı taşır ve neredeyse her zaman “Little did … know / realise” kalıbıyla kullanılır.",
        table: {
          head: ["İfade", "Anlamı", "Örnek başlangıç"],
          rows: [
            ["Never / Never before", "asla / daha önce hiç", "Never before has…"],
            ["Rarely / Seldom", "nadiren", "Rarely do…"],
            ["Little", "hiç (farkında olmamak)", "Little did he know…"],
            ["At no time", "hiçbir zaman", "At no time did…"],
            ["Under no circumstances", "hiçbir koşulda", "Under no circumstances should…"],
            ["On no account", "kesinlikle, hiçbir şekilde", "On no account must…"],
            ["In no way", "hiçbir şekilde", "In no way is…"],
            ["Nowhere", "hiçbir yerde", "Nowhere else can…"],
          ],
        },
        examples: [
          { en: "At no time did the manager mention a pay rise.", tr: "Müdür hiçbir zaman zamdan bahsetmedi." },
          { en: "Under no circumstances should you share your password.", tr: "Şifrenizi hiçbir koşulda paylaşmamalısınız." },
          { en: "On no account must this door be left open.", tr: "Bu kapı kesinlikle açık bırakılmamalıdır." },
          { en: "Nowhere else can you find such fresh fish.", tr: "Bu kadar taze balığı başka hiçbir yerde bulamazsınız." },
        ],
      },
      {
        heading: "Not only … but (also)",
        text: "“Not only” cümle başına geldiğinde ilk cümlecik devrik olur, “but (also)” ile başlayan ikinci kısım ise normal düzende kalır. Türkçedeki “Sadece … değil, aynı zamanda …” yapısının vurgulu karşılığıdır. “also” genellikle öznenin ardına, fiilin önüne yerleşir.",
        table: {
          head: ["Normal", "Devrik"],
          rows: [
            ["She is talented and hard-working.", "Not only is she talented, but she is also hard-working."],
            ["He lost his job and his house.", "Not only did he lose his job, but he also lost his house."],
          ],
        },
        examples: [
          { en: "Not only is she talented, but she is also hard-working.", tr: "Sadece yetenekli değil, aynı zamanda çalışkan da." },
          { en: "Not only did he lose his job, but he also lost his house.", tr: "Sadece işini değil, evini de kaybetti." },
          { en: "Not only does this app save time, but it also reduces costs.", tr: "Bu uygulama sadece zaman kazandırmakla kalmıyor, maliyetleri de düşürüyor." },
        ],
        tip: "Devrik yapı sadece “Not only” cümle başındaysa gerekir. “She is not only talented but also hard-working.” cümlesi de tamamen doğrudur ve devrik değildir.",
      },
      {
        heading: "Hardly / Scarcely … when ve No sooner … than",
        text: "Bu kalıplar bir olayın hemen ardından başka bir olayın gerçekleştiğini anlatır: “… yapar yapmaz …”. İlk olay past perfect ile devrik kurulur, ikinci olay past simple ile gelir. Dikkat: Hardly, Scarcely ve Barely “when” ile; No sooner ise “than” ile kullanılır. Bunları karıştırmak çok yaygın bir hatadır.",
        table: {
          head: ["Kalıp", "Bağlaç", "Örnek"],
          rows: [
            ["Hardly had + özne + V3", "when", "Hardly had I sat down when the phone rang."],
            ["Scarcely had + özne + V3", "when", "Scarcely had we left when it began to snow."],
            ["Barely had + özne + V3", "when", "Barely had she arrived when the meeting started."],
            ["No sooner had + özne + V3", "than", "No sooner had he paid than he regretted it."],
          ],
        },
        examples: [
          { en: "Hardly had I sat down when the phone rang.", tr: "Oturur oturmaz telefon çaldı." },
          { en: "Scarcely had we left the house when it began to snow.", tr: "Evden çıkar çıkmaz kar yağmaya başladı." },
          { en: "No sooner had he paid than he regretted it.", tr: "Parayı öder ödemez pişman oldu." },
          { en: "No sooner had the film started than the power went off.", tr: "Film başlar başlamaz elektrikler kesildi." },
        ],
      },
      {
        heading: "Only + zaman ifadesi ve Not until",
        text: "“Only after, Only when, Only if, Only by, Only then” ve “Not until” ile başlayan cümlelerde devrik yapı yan cümlede değil, ANA cümlede olur. Yani önce zaman ifadesi normal düzende söylenir, ardından gelen ana cümle devrik kurulur. “Only then” tek başına bir zarf olduğu için hemen ardından devrik yapı gelir.",
        table: {
          head: ["Yan cümle (normal)", "Ana cümle (devrik)"],
          rows: [
            ["Only after I had read the contract", "did I understand the risks."],
            ["Only when the guests left", "could we relax."],
            ["Not until she called me", "did I realise something was wrong."],
            ["Only by working together", "can we solve this problem."],
          ],
        },
        examples: [
          { en: "Only after I had read the contract did I understand the risks.", tr: "Riskleri ancak sözleşmeyi okuduktan sonra anladım." },
          { en: "Only when the guests left could we finally relax.", tr: "Ancak misafirler gittiğinde rahatlayabildik." },
          { en: "Not until she called me did I realise something was wrong.", tr: "O beni arayana kadar bir şeylerin ters gittiğini fark etmedim." },
          { en: "Only then did I understand why she had left.", tr: "Neden gittiğini ancak o zaman anladım." },
        ],
        tip: "Türkçedeki “ancak … -ınca / -dıktan sonra” yapısı, Only when / Only after için iyi bir ipucudur. “Ancak” kelimesini duyduğunuzda devrik yapıyı düşünün.",
      },
    ],
    mistakes: [
      { wrong: "Never I have seen such a mess.", right: "Never have I seen such a mess.", note: "Never cümle başına gelince yardımcı fiil (have) öznenin önüne geçmelidir." },
      { wrong: "Rarely he goes to the cinema.", right: "Rarely does he go to the cinema.", note: "Yardımcı fiil olmayan geniş zamanda does eklenir ve fiil yalın hâle döner: go." },
      { wrong: "Hardly had I arrived than it started to rain.", right: "Hardly had I arrived when it started to rain.", note: "Hardly / Scarcely ile when kullanılır; than sadece No sooner ile gelir." },
      { wrong: "Only when I saw her I understood.", right: "Only when I saw her did I understand.", note: "Only when ile devrik yapı ana cümlede olur: did I understand." },
      { wrong: "Not only she is clever, but also kind.", right: "Not only is she clever, but she is also kind.", note: "Not only başa gelince ilk cümlecik devrik olmalıdır: is she." },
    ],
    questions: [
      { type: "choice", prompt: "Never ___ such a beautiful sunset.", options: ["I have seen", "have I seen", "I saw", "did I saw"], answer: "have I seen", explanation: "Never başa gelince yardımcı fiil özneden önce gelir: have I seen." },
      { type: "choice", prompt: "Hardly had we arrived ___ it started to rain.", options: ["than", "when", "that", "then"], answer: "when", explanation: "Hardly … when kalıbı kullanılır. Than sadece No sooner ile gelir." },
      { type: "choice", prompt: "No sooner had she sat down ___ the phone rang.", options: ["when", "than", "that", "as"], answer: "than", explanation: "No sooner … than kalıbıdır: “… yapar yapmaz”." },
      { type: "choice", prompt: "Not only ___ late, but he also forgot the documents.", options: ["he was", "was he", "did he", "he did"], answer: "was he", explanation: "Not only başta olduğu için ilk cümlecik devrik olur. Fiil “be” olduğu için was başa gelir." },
      { type: "choice", prompt: "Only after the meeting ___ the truth.", options: ["I realised", "did I realise", "I did realise", "realised I"], answer: "did I realise", explanation: "Only after ile ana cümle devrik olur; geçmiş zamanda did + özne + yalın fiil." },
      { type: "choice", prompt: "Under no circumstances ___ the door unlocked.", options: ["you should leave", "should you leave", "you leave", "leave you"], answer: "should you leave", explanation: "Under no circumstances olumsuz bir ifadedir, ardından devrik yapı gelir: should you." },
      { type: "fill", prompt: "Little ___ she know that her life was about to change.", answers: ["did"], tr: "Hayatının değişmek üzere olduğunu hiç bilmiyordu.", explanation: "Little did + özne + know kalıbı “hiç haberi yoktu” anlamı verir." },
      { type: "fill", prompt: "Rarely ___ he complain about anything; he is very patient.", answers: ["does"], tr: "Nadiren bir şeyden şikâyet eder; çok sabırlıdır.", explanation: "Geniş zamanda, he öznesiyle does kullanılır: Rarely does he complain." },
      { type: "fill", prompt: "Not until I got home ___ I notice that my wallet was missing.", answers: ["did"], tr: "Cüzdanımın kayıp olduğunu ancak eve varınca fark ettim.", explanation: "Not until ile ana cümle devrik olur: did I notice." },
      { type: "order", prompt: "Hiç bu kadar yorgun hissetmemiştim.", words: ["Never", "had", "I", "felt", "so", "tired"], explanation: "Never + had + özne + V3: past perfect ile devrik yapı." },
      { type: "order", prompt: "Bu kapıyı hiçbir şekilde açmamalısınız.", words: ["On", "no", "account", "should", "you", "open", "this", "door"], explanation: "On no account + should + özne + fiil." },
      { type: "order", prompt: "Sorunu ancak o zaman anladım.", words: ["Only", "then", "did", "I", "understand", "the", "problem"], explanation: "Only then zarfından hemen sonra devrik yapı gelir: did I understand." },
    ],
  },

  // ───────────── 2. Conditional inversion ─────────────
  {
    id: "conditional-inversion",
    level: "C1",
    title: "Devrik Koşul Cümleleri",
    titleEn: "Inverted Conditionals",
    summary: "Resmî İngilizcede “if” atılarak should, were ve had öznenin önüne alınır: Should you need…, Were I you…, Had I known….",
    keyPoints: [
      "If düşer, yardımcı fiil (should / were / had) özneden önce gelir.",
      "Should you … = If you (happen to) …: gerçek, olası durumlar (Type 1).",
      "Were I … / Were he to … = If I were / If he did …: hayalî şimdi ve gelecek (Type 2).",
      "Had I … = If I had …: geçmişteki hayalî durumlar (Type 3).",
      "Olumsuzda kısaltma yapılmaz: Had I not known (Hadn't I known değil).",
    ],
    sections: [
      {
        heading: "Neden devrik koşul?",
        text: "Devrik koşul cümleleri anlamı değiştirmez; sadece cümleyi daha resmî, daha akıcı ve daha kibar yapar. İş e-postalarında, resmî mektuplarda, haber dilinde ve akademik metinlerde sıkça görülür. Kural basittir: “if” kelimesini sileriz ve cümledeki yardımcı fiili (should, were veya had) öznenin önüne taşırız. Bu yapı sadece bu üç yardımcı fiille kurulur.",
        table: {
          head: ["Tür", "Normal", "Devrik"],
          rows: [
            ["Type 1", "If you need help, …", "Should you need help, …"],
            ["Type 2", "If I were you, …", "Were I you, …"],
            ["Type 2 (gelecek)", "If she accepted the offer, …", "Were she to accept the offer, …"],
            ["Type 3", "If I had known, …", "Had I known, …"],
          ],
        },
        examples: [
          { en: "Should you need any help, please contact us.", tr: "Herhangi bir yardıma ihtiyacınız olursa lütfen bizimle iletişime geçin." },
          { en: "Were I you, I would accept the offer.", tr: "Yerinde olsam teklifi kabul ederdim." },
          { en: "Had I known about the traffic, I would have left earlier.", tr: "Trafikten haberim olsaydı daha erken çıkardım." },
        ],
      },
      {
        heading: "Should + özne + V1 (olası durumlar)",
        text: "“Should” ile kurulan devrik koşul, gerçekleşme ihtimali olan ama pek de beklenmeyen durumlar için kullanılır. Türkçedeki “olur da …-rsa”, “…-mesi durumunda” anlamına yakındır. Ana cümlede genellikle emir kipi, will veya bir rica bulunur. Bu yapı özellikle müşteri hizmetleri, otel ve şirket yazışmalarında standarttır.",
        examples: [
          { en: "Should you have any questions, do not hesitate to call me.", tr: "Herhangi bir sorunuz olursa beni aramaktan çekinmeyin." },
          { en: "Should the flight be delayed, we will inform all passengers.", tr: "Uçuşun gecikmesi durumunda tüm yolcuları bilgilendireceğiz." },
          { en: "Should anything go wrong, call this number.", tr: "Olur da bir şey ters giderse bu numarayı arayın." },
          { en: "Should you decide to cancel, a fee will be charged.", tr: "İptal etmeye karar verirseniz bir ücret alınacaktır." },
        ],
        tip: "Should'dan sonra fiil her zaman yalın hâldedir: Should you need (needs veya needed değil).",
      },
      {
        heading: "Were + özne (hayalî şimdi ve gelecek)",
        text: "Type 2 koşullarda “were” başa alınır. Fiil “be” ise doğrudan “Were I / Were he” deriz. Başka bir fiil varsa “were + özne + to + V1” kalıbı kullanılır. “Were it not for …” ise çok yaygın bir sabit ifadedir ve “… olmasaydı” anlamına gelir.",
        table: {
          head: ["Normal", "Devrik"],
          rows: [
            ["If I were rich, …", "Were I rich, …"],
            ["If the company moved abroad, …", "Were the company to move abroad, …"],
            ["If it weren't for your help, …", "Were it not for your help, …"],
          ],
        },
        examples: [
          { en: "Were I rich, I would travel the world.", tr: "Zengin olsaydım dünyayı gezerdim." },
          { en: "Were the company to move abroad, hundreds of jobs would be lost.", tr: "Şirket yurt dışına taşınacak olsa yüzlerce kişi işini kaybederdi." },
          { en: "Were it not for your help, I would never finish on time.", tr: "Senin yardımın olmasa asla zamanında bitiremem." },
          { en: "Were she here, she would know what to do.", tr: "O burada olsaydı ne yapacağını bilirdi." },
        ],
      },
      {
        heading: "Had + özne + V3 (geçmişteki hayalî durumlar)",
        text: "Type 3 koşullarda “had” başa alınır. Geçmişte gerçekleşmemiş bir durumu ve onun hayalî sonucunu anlatır. “Had it not been for …” ise “Eğer … olmasaydı (geçmişte)” anlamında sabit bir kalıptır ve “But for …” ile aynı anlamı taşır.",
        examples: [
          { en: "Had I known you were coming, I would have cooked something.", tr: "Geleceğini bilseydim bir şeyler pişirirdim." },
          { en: "Had they left earlier, they wouldn't have missed the train.", tr: "Daha erken çıksalardı treni kaçırmazlardı." },
          { en: "Had it not been for the rain, the match would have finished.", tr: "Yağmur olmasaydı maç tamamlanırdı." },
          { en: "Had she studied harder, she might have passed.", tr: "Daha çok çalışsaydı geçebilirdi." },
        ],
      },
      {
        heading: "Olumsuz devrik koşullar",
        text: "Olumsuz yapıda “not” öznenin ardına gelir ve kısaltma KULLANILMAZ. “Hadn't I known” veya “Weren't it for” gibi biçimler yanlıştır, çünkü kısaltılmış hâller soru cümlesi gibi algılanır.",
        table: {
          head: ["Normal", "Devrik (doğru)", "Yanlış"],
          rows: [
            ["If I hadn't seen it, …", "Had I not seen it, …", "Hadn't I seen it, …"],
            ["If it weren't for him, …", "Were it not for him, …", "Weren't it for him, …"],
            ["If you don't receive it, …", "Should you not receive it, …", "Shouldn't you receive it, …"],
          ],
        },
        examples: [
          { en: "Had I not seen it with my own eyes, I wouldn't have believed it.", tr: "Kendi gözlerimle görmeseydim inanmazdım." },
          { en: "Should you not receive the email, check your spam folder.", tr: "E-postayı almazsanız gereksiz klasörünüzü kontrol edin." },
          { en: "Were it not for the noise, this would be a perfect flat.", tr: "Gürültü olmasa bu mükemmel bir daire olurdu." },
        ],
        tip: "Devrik koşul cümlesi genellikle virgülle ayrılır ve çoğunlukla cümlenin başında yer alır.",
      },
    ],
    mistakes: [
      { wrong: "Hadn't I missed the bus, I would have been on time.", right: "Had I not missed the bus, I would have been on time.", note: "Devrik koşulda olumsuz kısaltma kullanılmaz: Had I not." },
      { wrong: "Should you needed help, call me.", right: "Should you need help, call me.", note: "Should'dan sonra fiil yalın hâlde gelir." },
      { wrong: "Would I know the answer, I would tell you.", right: "Were I to know the answer, I would tell you.", note: "Devrik koşul sadece should, were ve had ile kurulur; would veya did ile kurulmaz." },
      { wrong: "Had I know the answer, I would have said it.", right: "Had I known the answer, I would have said it.", note: "Had'den sonra fiilin üçüncü hâli (V3) gelir: known." },
      { wrong: "Was I you, I would apologise.", right: "Were I you, I would apologise.", note: "Hayalî koşulda tüm öznelerle were kullanılır; devrik yapıda was kullanılmaz." },
    ],
    questions: [
      { type: "choice", prompt: "___ you need further information, please contact our office.", options: ["Should", "Would", "Had", "Did"], answer: "Should", explanation: "Olası bir durum (Type 1) için Should + özne + V1 kullanılır." },
      { type: "choice", prompt: "___ I known about the problem, I would have helped.", options: ["Should", "Were", "Had", "If"], answer: "Had", explanation: "Geçmişteki hayalî durum (Type 3): Had + özne + V3." },
      { type: "choice", prompt: "___ I in your position, I would resign.", options: ["Was", "Were", "Had", "Should"], answer: "Were", explanation: "If I were in your position = Were I in your position." },
      { type: "choice", prompt: "___ it not been for the doctor, he would have died.", options: ["Were", "Should", "Had", "Has"], answer: "Had", explanation: "Geçmiş için sabit kalıp: Had it not been for … (… olmasaydı)." },
      { type: "choice", prompt: "Which sentence is correct?", options: ["Hadn't I seen it, I wouldn't believe it.", "Had I not seen it, I wouldn't have believed it.", "Had not I seen it, I wouldn't have believed it.", "If had I not seen it, I wouldn't have believed it."], answer: "Had I not seen it, I wouldn't have believed it.", explanation: "Olumsuz devrik koşul: Had + özne + not + V3; kısaltma yoktur ve if kullanılmaz." },
      { type: "choice", prompt: "Were the government ___ taxes, people would protest.", options: ["raise", "to raise", "raising", "raised"], answer: "to raise", explanation: "Be dışındaki fiillerde Type 2 devrik yapı: Were + özne + to + V1." },
      { type: "fill", prompt: "___ it not for your support, I would give up.", answers: ["Were"], tr: "Desteğin olmasa vazgeçerdim.", explanation: "Şimdiki hayalî durum: Were it not for … (… olmasa)." },
      { type: "fill", prompt: "Should the meeting ___ cancelled, we will let you know.", answers: ["be"], tr: "Toplantı iptal edilirse size haber vereceğiz.", explanation: "Should + özne + yalın fiil; edilgen olduğu için be cancelled." },
      { type: "fill", prompt: "Had they ___ the instructions, they wouldn't have made that mistake. (read)", answers: ["read"], tr: "Talimatları okusalardı o hatayı yapmazlardı.", form: true, explanation: "Had + özne + V3. Read fiilinin üçüncü hâli de read'dir." },
      { type: "order", prompt: "Geleceğini bilseydim seni havaalanında karşılardım.", words: ["Had", "I", "known", "you", "were", "coming,", "I", "would", "have", "met", "you", "at", "the", "airport"], explanation: "Had I known … , I would have + V3." },
      { type: "order", prompt: "Herhangi bir sorunuz olursa lütfen bize e-posta gönderin.", words: ["Should", "you", "have", "any", "questions,", "please", "email", "us"], explanation: "Should + özne + V1, ardından emir cümlesi." },
      { type: "order", prompt: "Yerinde olsam o işi kabul etmezdim.", words: ["Were", "I", "you,", "I", "wouldn't", "accept", "that", "job"], explanation: "Were I you = If I were you." },
    ],
  },

  // ───────────── 3. Mixed conditionals ─────────────
  {
    id: "mixed-conditionals",
    level: "C1",
    title: "Karma Koşul Cümleleri",
    titleEn: "Mixed Conditionals",
    summary: "Koşul ve sonucun farklı zamanlara ait olduğu durumlarda Type 2 ve Type 3 yapılarını karıştırarak kurduğumuz koşul cümleleri.",
    keyPoints: [
      "Geçmiş koşul → şimdiki sonuç: If + past perfect, would + V1.",
      "Şimdiki / kalıcı durum → geçmiş sonuç: If + past simple, would have + V3.",
      "Her iki yarı da gerçekte olanın tersini anlatır.",
      "now, today, still gibi zaman ifadeleri hangi yarının şimdiye ait olduğunu gösterir.",
      "Devrik yapı da kullanılabilir: Had I taken the job, I would be living in London now.",
    ],
    sections: [
      {
        heading: "Neden karma koşul?",
        text: "Klasik Type 2 cümleler tamamen şimdi/gelecek ile, Type 3 cümleler ise tamamen geçmişle ilgilidir. Ancak gerçek hayatta geçmişteki bir olay bugünü etkiler ya da kalıcı bir özelliğimiz geçmişteki bir olayın sonucunu belirler. Bu durumlarda iki yapıyı karıştırırız. Önce her yarının hangi zamana ait olduğunu sorun, sonra o zamana uygun yapıyı seçin.",
        table: {
          head: ["Tür", "Koşul (if)", "Sonuç", "Zaman"],
          rows: [
            ["Type 2", "If + past simple", "would + V1", "şimdi → şimdi"],
            ["Type 3", "If + past perfect", "would have + V3", "geçmiş → geçmiş"],
            ["Karma A", "If + past perfect", "would + V1", "geçmiş → şimdi"],
            ["Karma B", "If + past simple", "would have + V3", "şimdi (kalıcı) → geçmiş"],
          ],
        },
        examples: [
          { en: "If I had saved money, I would be rich now.", tr: "Para biriktirmiş olsaydım şimdi zengin olurdum." },
          { en: "If I were braver, I would have spoken to her yesterday.", tr: "Daha cesur biri olsaydım dün onunla konuşurdum." },
          { en: "If we had booked earlier, we wouldn't be standing in this queue.", tr: "Daha erken rezervasyon yapsaydık şu an bu kuyrukta beklemiyor olurduk." },
        ],
      },
      {
        heading: "Geçmiş koşul → şimdiki sonuç",
        text: "Geçmişte yaptığımız ya da yapmadığımız bir şeyin bugünkü etkisini anlatırız. Koşul kısmı past perfect (had + V3), sonuç kısmı would + V1 olur. Sonuç kısmında genellikle “now, today, still” gibi şimdiki zaman ifadeleri bulunur. Devam eden bir durum için “would be + -ing” de kullanılabilir.",
        examples: [
          { en: "If I had taken that job, I would be living in London now.", tr: "O işi kabul etseydim şu an Londra'da yaşıyor olurdum." },
          { en: "If she hadn't missed the flight, she would be here with us.", tr: "Uçağı kaçırmasaydı şimdi burada bizimle olurdu." },
          { en: "If you had listened to me, you wouldn't have this problem now.", tr: "Beni dinleseydin şimdi bu sorunun olmazdı." },
          { en: "If he had studied medicine, he would be a doctor today.", tr: "Tıp okusaydı bugün doktor olurdu." },
        ],
        tip: "Kendinize şunu sorun: “Pişmanlık geçmişte mi, etkisi bugün mü?” Cevap evetse: If + had + V3, would + V1.",
      },
      {
        heading: "Şimdiki (kalıcı) durum → geçmiş sonuç",
        text: "Bu türde koşul, zamana bağlı olmayan kalıcı bir durumdur: kişilik, yetenek, kimlik, genel gerçekler. Bu kalıcı durumun farklı olması geçmişteki bir sonucu değiştirirdi. Koşul kısmı past simple (veya were), sonuç kısmı would have + V3 olur.",
        examples: [
          { en: "If I spoke Japanese, I would have understood the instructions.", tr: "Japonca bilsem talimatları anlardım (o zaman anlayabilirdim)." },
          { en: "If he weren't so lazy, he would have finished the project last week.", tr: "Bu kadar tembel olmasaydı projeyi geçen hafta bitirirdi." },
          { en: "If she didn't love him, she wouldn't have married him.", tr: "Onu sevmeseydi onunla evlenmezdi." },
          { en: "If I weren't afraid of heights, I would have climbed the tower with you.", tr: "Yükseklik korkum olmasaydı kuleye seninle tırmanırdım." },
        ],
      },
      {
        heading: "Devrik karma koşullar",
        text: "Karma koşullar da resmî üslupta devrik kurulabilir. Geçmiş koşul için “Had + özne + V3”, kalıcı durum için “Were + özne” kullanılır. Sonuç kısmı aynı kalır.",
        table: {
          head: ["Normal", "Devrik"],
          rows: [
            ["If I had accepted the offer, I would be a manager now.", "Had I accepted the offer, I would be a manager now."],
            ["If she were more careful, she wouldn't have crashed.", "Were she more careful, she wouldn't have crashed."],
          ],
        },
        examples: [
          { en: "Had I accepted the offer, I would be a manager now.", tr: "Teklifi kabul etseydim şu an müdür olurdum." },
          { en: "Were she more careful, she wouldn't have crashed the car.", tr: "Daha dikkatli biri olsaydı arabayı çarpmazdı." },
          { en: "Had it not rained all night, the roads wouldn't be so dangerous now.", tr: "Bütün gece yağmur yağmasaydı yollar şimdi bu kadar tehlikeli olmazdı." },
        ],
        tip: "Sonuç kısmında could ve might da kullanılabilir: If I had trained harder, I might be in the team now.",
      },
    ],
    mistakes: [
      { wrong: "If I studied harder at school, I would have a better job now.", right: "If I had studied harder at school, I would have a better job now.", note: "Okul yılları geçmişte kaldı; koşul kısmı past perfect olmalı. Past simple kullanılırsa anlam “şimdi daha çok çalışsam” olur." },
      { wrong: "If I would have taken the job, I would be rich now.", right: "If I had taken the job, I would be rich now.", note: "If cümleciğinde would kullanılmaz; geçmiş koşul için had + V3." },
      { wrong: "If I had been born in England, I would have spoken English fluently now.", right: "If I had been born in England, I would speak English fluently now.", note: "Doğum geçmişte, akıcı konuşma şimdi; sonuç kısmı would + V1 olmalıdır." },
      { wrong: "If I had won the lottery, I would have been rich now.", right: "If I had won the lottery, I would be rich now.", note: "“now” sonucun şimdiye ait olduğunu gösterir; would + V1 kullanılır." },
    ],
    questions: [
      { type: "choice", prompt: "If I had taken the job in Paris, I ___ in France now.", options: ["would live", "would be living", "would have lived", "will live"], answer: "would be living", explanation: "Geçmiş koşul → şimdiki sonuç. “now” ile devam eden durum: would be living." },
      { type: "choice", prompt: "If he ___ so shy, he would have asked her out years ago.", options: ["isn't", "weren't", "hadn't been", "wouldn't be"], answer: "weren't", explanation: "Utangaçlık kalıcı bir özelliktir (şimdi de öyle) → If + past simple, would have + V3." },
      { type: "choice", prompt: "If you ___ to my advice, you wouldn't be in trouble now.", options: ["listened", "had listened", "would listen", "have listened"], answer: "had listened", explanation: "Tavsiye geçmişte verildi, sonuç şimdi: If + past perfect, would + V1." },
      { type: "choice", prompt: "If I spoke German, I ___ the job in Berlin last year.", options: ["would get", "will get", "would have got", "had got"], answer: "would have got", explanation: "Kalıcı durum (Almanca bilmemek) → geçmiş sonuç: would have + V3." },
      { type: "choice", prompt: "Which sentence shows a past condition with a present result?", options: ["If I had eaten breakfast, I wouldn't be hungry now.", "If I ate breakfast, I wouldn't be hungry.", "If I had eaten breakfast, I wouldn't have been hungry.", "If I eat breakfast, I won't be hungry."], answer: "If I had eaten breakfast, I wouldn't be hungry now.", explanation: "Kahvaltı geçmişte (had eaten), açlık şimdi (wouldn't be … now)." },
      { type: "choice", prompt: "___ I accepted their offer, I would be working in Dubai now.", options: ["Had", "Were", "Should", "If"], answer: "Had", explanation: "Devrik karma koşul: Had + özne + V3 = If I had accepted." },
      { type: "fill", prompt: "If she hadn't missed the bus, she ___ be here by now.", answers: ["would", "could"], tr: "Otobüsü kaçırmasaydı şimdiye burada olurdu.", explanation: "Geçmiş koşul → şimdiki sonuç: would (veya could) + V1." },
      { type: "fill", prompt: "If I ___ afraid of flying, I would have visited you in Australia.", answers: ["weren't", "wasn't", "were not", "was not"], tr: "Uçmaktan korkmasaydım seni Avustralya’da ziyaret ederdim.", explanation: "Kalıcı korku şimdi de geçerli → If + past simple (were/was not)." },
      { type: "fill", prompt: "If we had bought that house, we ___ have a garden now.", answers: ["would", "could"], tr: "O evi alsaydık şimdi bir bahçemiz olurdu.", explanation: "Geçmişteki karar, bugünkü sonuç: would + V1." },
      { type: "order", prompt: "Daha erken yatsaydım şimdi yorgun olmazdım.", words: ["If", "I", "had", "gone", "to", "bed", "earlier,", "I", "wouldn't", "be", "tired", "now"], explanation: "If + had + V3, would + V1 + now." },
      { type: "order", prompt: "Daha dikkatli biri olsaydı o hatayı yapmazdı.", words: ["If", "he", "were", "more", "careful,", "he", "wouldn't", "have", "made", "that", "mistake"], explanation: "Kalıcı özellik (past simple) → geçmiş sonuç (would have + V3)." },
      { type: "order", prompt: "O işi kabul etseydim şimdi İstanbul'da yaşıyor olurdum.", words: ["If", "I", "had", "accepted", "that", "job,", "I", "would", "be", "living", "in", "Istanbul", "now"], explanation: "Geçmiş koşul → şimdiki devam eden sonuç: would be + -ing." },
    ],
  },
]

export default C1_1
