import type { GrammarTopic } from "../../types"

const C1_2: GrammarTopic[] = [
  // ───────────── 4. Alternatives to if ─────────────
  {
    id: "if-alternatives",
    level: "C1",
    title: "If Yerine Kullanılan Bağlaçlar",
    titleEn: "Alternatives to if (unless, provided that, as long as, supposing, otherwise, but for)",
    summary: "Koşul anlatmak için if dışında unless, provided that, as long as, supposing, otherwise ve but for gibi daha ince anlamlı ifadeler kullanılır.",
    keyPoints: [
      "unless = if … not (… -medikçe, … -mezse); ardından olumlu fiil gelir.",
      "provided (that) / providing / as long as / on condition that = “şartıyla, yeter ki”.",
      "suppose / supposing / what if = “diyelim ki, ya … -rsa”; hayalî durumlar için past kullanılabilir.",
      "otherwise / or else = “aksi hâlde, yoksa”; yeni bir cümle ya da cümlecik başlatır.",
      "but for + isim = “… olmasaydı”; ardından fiil değil isim gelir.",
    ],
    sections: [
      {
        heading: "unless = if … not",
        text: "“Unless” bir koşulun olumsuz hâlini anlatır ve Türkçedeki “…-medikçe, …-mezse” eklerine karşılık gelir. Unless zaten olumsuz anlam taşıdığı için ardından gelen fiil olumlu olmalıdır. Gelecek anlamı olsa bile unless’ten sonra will kullanılmaz; tıpkı if’te olduğu gibi geniş zaman kullanılır.",
        table: {
          head: ["if … not", "unless"],
          rows: [
            ["If you don't hurry, you'll miss the train.", "Unless you hurry, you'll miss the train."],
            ["I won't go if she doesn't invite me.", "I won't go unless she invites me."],
            ["If it isn't urgent, don't call me.", "Unless it's urgent, don't call me."],
          ],
        },
        examples: [
          { en: "Unless you hurry, you'll miss the train.", tr: "Acele etmezsen treni kaçıracaksın." },
          { en: "I won't go to the party unless she invites me.", tr: "Beni davet etmedikçe partiye gitmem." },
          { en: "Don't call me unless it's urgent.", tr: "Acil olmadıkça beni arama." },
          { en: "Unless I'm mistaken, we've met before.", tr: "Yanılmıyorsam daha önce tanışmıştık." },
        ],
        tip: "Unless’ten sonra “not” kullanmayın: “Unless you don't hurry” yanlıştır, çift olumsuz olur.",
      },
      {
        heading: "provided (that), providing, as long as, on condition that",
        text: "Bu ifadeler sadece if’ten daha güçlü bir koşul bildirir: “ancak şu şart gerçekleşirse”. Türkçedeki “…mek şartıyla, yeter ki, …dığı sürece” anlamlarına gelir. “As long as / so long as” günlük konuşmada yaygındır; “provided that” ve “on condition that” daha resmîdir ve sözleşme dilinde sık görülür.",
        table: {
          head: ["İfade", "Üslup", "Türkçe"],
          rows: [
            ["as long as / so long as", "günlük + nötr", "…dığı sürece, yeter ki"],
            ["provided (that) / providing (that)", "nötr + resmî", "…mek şartıyla"],
            ["on condition that", "çok resmî", "…mesi koşuluyla"],
          ],
        },
        examples: [
          { en: "You can borrow my car as long as you drive carefully.", tr: "Dikkatli sürdüğün sürece arabamı ödünç alabilirsin." },
          { en: "Provided that the weather is good, the concert will be held outdoors.", tr: "Hava güzel olursa konser açık havada yapılacak." },
          { en: "I'll lend you the money providing you pay it back next month.", tr: "Önümüzdeki ay geri ödemen şartıyla sana parayı borç veririm." },
          { en: "He was released on condition that he leave the country.", tr: "Ülkeyi terk etmesi koşuluyla serbest bırakıldı." },
        ],
      },
      {
        heading: "suppose / supposing / what if / imagine",
        text: "Bu ifadeler hayalî bir durumu düşünmeye davet eder: “Diyelim ki…, Farz et ki…, Ya … -rsa?”. Gerçek bir ihtimal için geniş zaman, daha uzak/hayalî bir ihtimal için past simple, geçmişte olmamış bir durum için past perfect kullanılır. Genellikle soru şeklinde biter.",
        table: {
          head: ["Anlam", "Yapı", "Örnek"],
          rows: [
            ["Gerçek ihtimal", "Suppose + present", "Suppose it rains, what will we do?"],
            ["Hayalî / uzak", "Supposing + past", "Supposing you lost your job, what would you do?"],
            ["Geçmişte olmamış", "What if + past perfect", "What if he had seen us?"],
          ],
        },
        examples: [
          { en: "Suppose it rains tomorrow, what will we do?", tr: "Diyelim ki yarın yağmur yağdı, ne yapacağız?" },
          { en: "Supposing you won the lottery, what would you buy first?", tr: "Farz et ki piyangoyu kazandın, ilk ne alırdın?" },
          { en: "What if nobody comes to the meeting?", tr: "Ya toplantıya kimse gelmezse?" },
          { en: "What if he had seen us together?", tr: "Ya bizi birlikte görseydi?" },
        ],
        tip: "“What if” günlük konuşmada endişe ya da öneri bildirir: “What if we took a taxi?” = “Taksiye binsek mi?”",
      },
      {
        heading: "otherwise / or else",
        text: "“Otherwise” ve “or else” “aksi hâlde, yoksa” anlamına gelir. If yapısındaki koşulu tersine çevirerek ikinci bir cümlede sonuç verir. Otherwise genellikle yeni bir cümle başlatır ya da noktalı virgül/“and”den sonra gelir; or else daha çok konuşma dilindedir ve bazen tehdit tonu taşır.",
        table: {
          head: ["if yapısı", "otherwise / or else"],
          rows: [
            ["If you don't write it down, you'll forget it.", "Write it down; otherwise, you'll forget it."],
            ["If you don't leave now, you'll be late.", "Leave now, or else you'll be late."],
          ],
        },
        examples: [
          { en: "Write it down; otherwise, you'll forget it.", tr: "Not al, yoksa unutursun." },
          { en: "We'd better leave now, or else we'll get stuck in traffic.", tr: "Şimdi çıksak iyi olur, yoksa trafiğe takılırız." },
          { en: "I was ill. Otherwise, I would have come to your wedding.", tr: "Hastaydım. Aksi hâlde düğününe gelirdim." },
          { en: "Put your coat on, or else you'll catch a cold.", tr: "Montunu giy, yoksa üşütürsün." },
        ],
      },
      {
        heading: "but for, without, in case, even if",
        text: "“But for” ve “without” ardından isim alır ve “… olmasaydı / olmasa” anlamı verir; “Had it not been for / Were it not for” ile aynı anlamdadır. “In case” ise koşul değil önlem bildirir: “… ihtimaline karşı”. “Even if” ise koşul ne olursa olsun sonucun değişmeyeceğini gösterir: “… -se bile”.",
        table: {
          head: ["İfade", "Anlam", "Örnek"],
          rows: [
            ["but for + isim", "… olmasaydı", "But for your help, I would have failed."],
            ["without + isim", "… olmadan / olmasa", "Without water, we couldn't survive."],
            ["in case", "… ihtimaline karşı", "Take an umbrella in case it rains."],
            ["even if", "… -se bile", "I'll go even if it rains."],
          ],
        },
        examples: [
          { en: "But for your help, I would have failed the exam.", tr: "Senin yardımın olmasaydı sınavda kalırdım." },
          { en: "Without his support, the project would never have succeeded.", tr: "Onun desteği olmasaydı proje asla başarılı olmazdı." },
          { en: "Take an umbrella in case it rains.", tr: "Yağmur yağma ihtimaline karşı şemsiye al." },
          { en: "I'll finish this report even if I have to stay up all night.", tr: "Bütün gece uyanık kalmam gerekse bile bu raporu bitireceğim." },
        ],
        tip: "“In case” ile “if” farkı: “Take an umbrella if it rains” = yağarsa al; “Take an umbrella in case it rains” = şimdiden al, belki yağar.",
      },
    ],
    mistakes: [
      { wrong: "Unless you don't study, you will fail.", right: "Unless you study, you will fail.", note: "Unless zaten “if not” demektir; ardından olumsuz fiil gelmez." },
      { wrong: "I'll call you unless I will be busy.", right: "I'll call you unless I'm busy.", note: "Unless’ten sonra gelecek anlamı için will değil geniş zaman kullanılır." },
      { wrong: "But for you helped me, I would have failed.", right: "But for your help, I would have failed.", note: "But for’dan sonra cümle değil isim gelir." },
      { wrong: "Take a jacket if it gets cold later.", right: "Take a jacket in case it gets cold later.", note: "Ceketi şimdiden, önlem olarak alıyorsak in case kullanılır; if “soğursa o zaman al” anlamına gelir." },
      { wrong: "As long as you will be careful, you can use it.", right: "As long as you are careful, you can use it.", note: "Koşul bağlaçlarından sonra gelecek anlamında geniş zaman kullanılır." },
    ],
    questions: [
      { type: "choice", prompt: "I won't sign the contract ___ they change the terms.", options: ["if", "unless", "in case", "otherwise"], answer: "unless", explanation: "Şartları değiştirmedikçe imzalamam: unless = if not." },
      { type: "choice", prompt: "You can stay here ___ you keep the room tidy.", options: ["unless", "as long as", "in case", "otherwise"], answer: "as long as", explanation: "“Odayı düzenli tuttuğun sürece” → as long as." },
      { type: "choice", prompt: "Take some cash ___ the card machine doesn't work.", options: ["in case", "unless", "provided", "but for"], answer: "in case", explanation: "Önlem anlamı: “çalışmama ihtimaline karşı” → in case." },
      { type: "choice", prompt: "___ the storm, the plane would have landed on time.", options: ["Unless", "But for", "Provided", "Otherwise"], answer: "But for", explanation: "But for + isim = “… olmasaydı”." },
      { type: "choice", prompt: "Hurry up, ___ we'll miss the beginning of the film.", options: ["unless", "otherwise", "provided", "supposing"], answer: "otherwise", explanation: "“Acele et, yoksa …” → otherwise." },
      { type: "choice", prompt: "___ you lost your passport abroad, what would you do?", options: ["Unless", "Supposing", "Otherwise", "In case"], answer: "Supposing", explanation: "Hayalî bir durum soruluyor: Supposing + past, would …" },
      { type: "fill", prompt: "I'll lend you my laptop ___ that you return it by Friday.", answers: ["provided", "providing"], tr: "Cumaya kadar geri vermen şartıyla dizüstü bilgisayarımı sana ödünç veririm.", explanation: "“provided / providing that” = “… şartıyla”." },
      { type: "fill", prompt: "We'll play tennis tomorrow ___ it rains.", answers: ["unless"], tr: "Yağmur yağmazsa yarın tenis oynayacağız.", explanation: "“Yağmur yağmazsa oynarız” → unless it rains." },
      { type: "fill", prompt: "I'm going to the beach ___ if it's cloudy.", answers: ["even"], tr: "Hava bulutlu olsa bile plaja gideceğim.", explanation: "“Bulutlu olsa bile” → even if." },
      { type: "order", prompt: "Acil olmadıkça beni arama.", words: ["Don't", "call", "me", "unless", "it's", "urgent"], explanation: "unless + olumlu fiil." },
      { type: "order", prompt: "Dikkatli sürdüğün sürece arabamı kullanabilirsin.", words: ["You", "can", "use", "my", "car", "as", "long", "as", "you", "drive", "carefully"], explanation: "as long as = …dığı sürece." },
      { type: "order", prompt: "Senin yardımın olmasaydı başaramazdım.", words: ["But", "for", "your", "help,", "I", "wouldn't", "have", "succeeded"], explanation: "But for + isim, would have + V3." },
    ],
  },

  // ───────────── 5. Cleft sentences ─────────────
  {
    id: "cleft-sentences",
    level: "C1",
    title: "Vurgulu Bölünmüş Cümleler",
    titleEn: "Cleft Sentences (It was… that / What I need is…)",
    summary: "Cümlenin bir parçasını öne çıkarmak için cümleyi ikiye bölerek kurduğumuz It… that ve What… is yapıları.",
    keyPoints: [
      "It-cleft: It + be + vurgulanan kısım + that/who + cümlenin geri kalanı.",
      "What-cleft: What + özne + fiil + be + vurgulanan kısım.",
      "All, The thing, The reason why, The place where gibi başlangıçlarla da kurulabilir.",
      "Eylemi vurgulamak için: What he did was (to) + V1.",
      "It wasn't until … that … = “ancak … -ınca”.",
    ],
    sections: [
      {
        heading: "It-cleft: It is / was … that …",
        text: "Türkçede vurguyu genellikle kelime sırasıyla ve tonlamayla veririz: “Anahtarları kaybeden ALİ’ydi.” İngilizcede ise cümleyi ikiye bölüp vurgulanacak kısmı “It is/was … that” arasına koyarız. Böylece özne, nesne, zaman veya yer ifadesi öne çıkar. Vurgulanan kısım bir insansa “who” da kullanılabilir.",
        table: {
          head: ["Normal cümle", "Vurgulanan", "Cleft cümle"],
          rows: [
            ["Ali lost the keys.", "özne", "It was Ali who lost the keys."],
            ["Ali lost the keys.", "nesne", "It was the keys that Ali lost."],
            ["We met in Paris.", "yer", "It was in Paris that we met."],
            ["She called on Monday.", "zaman", "It was on Monday that she called."],
          ],
        },
        examples: [
          { en: "It was Ali who lost the keys, not me.", tr: "Anahtarları kaybeden Ali’ydi, ben değil." },
          { en: "It was in Paris that we first met.", tr: "İlk kez tanıştığımız yer Paris’ti." },
          { en: "It's your attitude that worries me.", tr: "Beni endişelendiren senin tavrın." },
          { en: "It was only last week that I heard the news.", tr: "Haberi ancak geçen hafta duydum." },
        ],
        tip: "It-cleft özellikle bir yanlışı düzeltirken çok kullanışlıdır: “It wasn't me who broke it — it was Can.”",
      },
      {
        heading: "What-cleft: What I need is …",
        text: "“What” ile başlayan cleft cümlelerde önce bir merak uyandırır, sonra asıl bilgiyi cümlenin sonunda veririz. Yapı şöyledir: What + özne + fiil + is/was + vurgulanan bilgi. Burada “what” “… olan şey” anlamına gelir. Türkçedeki “İhtiyacım olan şey … / Beni şaşırtan şey …” yapılarının karşılığıdır.",
        table: {
          head: ["Normal", "What-cleft"],
          rows: [
            ["I need a long holiday.", "What I need is a long holiday."],
            ["His rudeness surprised me.", "What surprised me was his rudeness."],
            ["I don't understand why she left.", "What I don't understand is why she left."],
          ],
        },
        examples: [
          { en: "What I need is a long holiday.", tr: "İhtiyacım olan şey uzun bir tatil." },
          { en: "What surprised me was his rudeness.", tr: "Beni şaşırtan şey onun kabalığıydı." },
          { en: "What I don't understand is why she left so suddenly.", tr: "Anlamadığım şey neden bu kadar aniden gittiği." },
          { en: "What we want is a fair solution.", tr: "İstediğimiz şey adil bir çözüm." },
        ],
      },
      {
        heading: "All, The thing, The reason, The place …",
        text: "“What” yerine farklı başlangıçlar da kullanılabilir. “All” = “tek … şey” anlamı verir ve bir şeyin az ya da yalnızca o olduğunu vurgular. “The reason why, The place where, The person who, The day when” gibi kalıplar da aynı mantıkla çalışır.",
        table: {
          head: ["Başlangıç", "Anlam", "Örnek"],
          rows: [
            ["All (that) …", "tek …", "All I want is some peace and quiet."],
            ["The thing (that) …", "… olan şey", "The thing that annoys me is the noise."],
            ["The reason (why) …", "… nedeni", "The reason why I called is to apologise."],
            ["The place where …", "… yer", "The place where we stayed was lovely."],
            ["The person who …", "… kişi", "The person who helped me most was my aunt."],
          ],
        },
        examples: [
          { en: "All I want is some peace and quiet.", tr: "Tek istediğim biraz huzur ve sessizlik." },
          { en: "The reason why I called is to apologise.", tr: "Aramamın nedeni özür dilemek." },
          { en: "The person who helped me most was my aunt.", tr: "Bana en çok yardım eden kişi teyzemdi." },
          { en: "All she did was ask a simple question.", tr: "Tek yaptığı basit bir soru sormaktı." },
        ],
        tip: "“All I want is …” kalıbı “Every I want” veya “All what I want” şeklinde kurulmaz. Doğrusu: All (that) I want …",
      },
      {
        heading: "Eylemi vurgulamak: What … did was …",
        text: "Bir eylemin tamamını vurgulamak istediğimizde “do” fiilini kullanırız: What + özne + do/did + is/was + (to) + V1. “to” kullanımı isteğe bağlıdır. “What happened was (that) …” ise bir olayın tamamını anlatmaya başlarken çok doğal bir başlangıçtır.",
        examples: [
          { en: "What he did was (to) call the police immediately.", tr: "Yaptığı şey hemen polisi aramaktı." },
          { en: "What you should do is talk to your manager.", tr: "Yapman gereken şey müdürünle konuşmak." },
          { en: "What happened was that the train broke down.", tr: "Olan şu: tren bozuldu." },
          { en: "What I'm going to do is start again from scratch.", tr: "Yapacağım şey sıfırdan başlamak." },
        ],
      },
      {
        heading: "It wasn't until … that …",
        text: "Bu kalıp bir şeyin ancak belirli bir zamanda olduğunu vurgular ve Türkçedeki “ancak … -ınca / … -e kadar … -medi” yapısına karşılık gelir. “Not until” ile kurulan devrik yapıya alternatiftir ve günlük dilde daha yaygındır.",
        table: {
          head: ["Normal", "It-cleft", "Devrik"],
          rows: [
            ["I didn't realise until I got home.", "It wasn't until I got home that I realised.", "Not until I got home did I realise."],
          ],
        },
        examples: [
          { en: "It wasn't until I got home that I realised my phone was missing.", tr: "Telefonumun kayıp olduğunu ancak eve gelince fark ettim." },
          { en: "It wasn't until 1928 that women in Britain got equal voting rights.", tr: "İngiltere’de kadınlar eşit oy hakkını ancak 1928’de elde etti." },
          { en: "It was only when she smiled that I recognised her.", tr: "Onu ancak gülümsediğinde tanıdım." },
        ],
      },
    ],
    mistakes: [
      { wrong: "It was Ali which lost the keys.", right: "It was Ali who lost the keys.", note: "Vurgulanan kişi ise who veya that kullanılır, which kullanılmaz." },
      { wrong: "All what I want is a coffee.", right: "All I want is a coffee.", note: "All’dan sonra what gelmez; “All (that) I want” denir." },
      { wrong: "What I need it is more time.", right: "What I need is more time.", note: "What-cleft’te ayrıca it kullanılmaz; what zaten öznedir." },
      { wrong: "It was until midnight that I finished.", right: "It wasn't until midnight that I finished.", note: "“Ancak … -de” anlamı için olumsuz kalıp kullanılır: It wasn't until … that." },
      { wrong: "What he did was he called the police.", right: "What he did was (to) call the police.", note: "What … did was kalıbından sonra (to) + yalın fiil gelir." },
    ],
    questions: [
      { type: "choice", prompt: "It was my brother ___ broke the window.", options: ["which", "who", "what", "where"], answer: "who", explanation: "Vurgulanan bir kişi olduğu için who (veya that) kullanılır." },
      { type: "choice", prompt: "___ I need right now is a cup of coffee.", options: ["That", "Which", "What", "It"], answer: "What", explanation: "What-cleft: What I need is … = İhtiyacım olan şey …" },
      { type: "choice", prompt: "___ I want is to be left alone.", options: ["All", "All what", "Everything what", "That"], answer: "All", explanation: "All (that) I want is … kalıbı. All what yanlıştır." },
      { type: "choice", prompt: "It wasn't until she left ___ I realised how much I loved her.", options: ["when", "that", "then", "which"], answer: "that", explanation: "It wasn't until … that … kalıbı." },
      { type: "choice", prompt: "What he did ___ resign without telling anyone.", options: ["is", "was", "did", "had"], answer: "was", explanation: "What he did was (to) + V1; geçmiş anlatım olduğu için was." },
      { type: "choice", prompt: "Which sentence emphasises the place?", options: ["It was in Rome that they got married.", "They got married in Rome.", "What they did was get married.", "It was they who got married in Rome."], answer: "It was in Rome that they got married.", explanation: "It was + yer + that … yapısı yeri vurgular." },
      { type: "fill", prompt: "It ___ in 2015 that I moved to Istanbul.", answers: ["was"], tr: "İstanbul’a 2015’te taşındım (vurgu: 2015’te).", explanation: "Geçmiş bir zaman vurgulandığı için It was … that." },
      { type: "fill", prompt: "What surprised me most ___ how friendly everyone was.", answers: ["was"], tr: "Beni en çok şaşırtan, herkesin ne kadar cana yakın olduğuydu.", explanation: "What-cleft geçmişte: What surprised me was …" },
      { type: "fill", prompt: "The reason ___ I'm calling is to ask about the job.", answers: ["why", "that"], tr: "Aramamın sebebi iş hakkında bilgi almak.", explanation: "The reason why / that … is … kalıbı." },
      { type: "order", prompt: "İhtiyacımız olan şey daha fazla zaman.", words: ["What", "we", "need", "is", "more", "time"], explanation: "What + özne + fiil + is + vurgulanan bilgi." },
      { type: "order", prompt: "Projeyi bitiren Ayşe’ydi.", words: ["It", "was", "Ayşe", "who", "finished", "the", "project"], explanation: "It was + kişi + who + cümlenin geri kalanı." },
      { type: "order", prompt: "Tek istediğim biraz uyku.", words: ["All", "I", "want", "is", "some", "sleep"], explanation: "All (that) I want is … = Tek istediğim …" },
    ],
  },

  // ───────────── 6. Emphasis ─────────────
  {
    id: "emphasis",
    level: "C1",
    title: "Vurgu Yapıları",
    titleEn: "Emphasis: auxiliary do, fronting, intensifiers",
    summary: "Vurgulu do/does/did, öne alma (fronting) ve pekiştireçlerle bir cümlenin istediğimiz kısmını güçlendirmeyi öğrenin.",
    keyPoints: [
      "Olumlu cümlede do / does / did + yalın fiil vurgu katar: I do like it!",
      "Fronting: bir öğeyi cümle başına alarak vurgulama: Strange as it may seem, …",
      "very sıradan sıfatlarla, absolutely / totally gibi zarflar uç sıfatlarla kullanılır.",
      "at all, whatsoever, on earth, the very, by far gibi ifadeler olumsuzluğu ve soruları güçlendirir.",
      "Dönüşlü zamirler (myself, itself) “bizzat, kendisi” vurgusu katar.",
    ],
    sections: [
      {
        heading: "Vurgulu do / does / did",
        text: "Olumlu bir cümlede yardımcı fiil “do / does / did” eklersek, fiil yalın hâle döner ve cümleye güçlü bir vurgu katar. Bu yapı genellikle karşı tarafın düşündüğünün tersini söylemek, bir şeyi gerçekten kastettiğimizi belirtmek veya kibar bir ısrar için kullanılır. Konuşurken do/does/did vurgulu okunur. Türkçede “gerçekten, sahiden, ama …” gibi kelimelerle karşılanır.",
        table: {
          head: ["Normal", "Vurgulu", "İşlev"],
          rows: [
            ["I like your new haircut.", "I do like your new haircut.", "içtenlik"],
            ["She works hard.", "She does work hard.", "karşı çıkma"],
            ["I locked the door.", "I did lock the door!", "ısrar etme"],
            ["Sit down.", "Do sit down.", "kibar davet"],
          ],
        },
        examples: [
          { en: "I do like your new haircut — it really suits you.", tr: "Yeni saç kesimini gerçekten beğendim, sana çok yakışmış." },
          { en: "“You never help me.” “That's not true. I did help you last week!”", tr: "“Bana hiç yardım etmiyorsun.” “Doğru değil. Geçen hafta sana yardım ettim ya!”" },
          { en: "She doesn't talk much, but she does work hard.", tr: "Pek konuşmaz ama gerçekten çok çalışır." },
          { en: "Do sit down and make yourself at home.", tr: "Buyurun oturun, kendinizi evinizde hissedin." },
        ],
        tip: "Vurgulu do’dan sonra fiil her zaman yalındır: She does work (works değil), I did lock (locked değil).",
      },
      {
        heading: "Fronting: öğeyi öne alma",
        text: "Normalde cümlenin sonunda olan bir öğeyi başa alarak vurgularız. Bu yapı özellikle yazı dilinde ve edebî anlatımda etkilidir. “Adjective + as + özne + fiil” kalıbı “… olsa da” anlamında zıtlık bildirir. Yer ifadeleri başa alındığında ise özne ile fiil bazen yer değiştirir: “Here comes the bus.”",
        table: {
          head: ["Normal", "Fronting"],
          rows: [
            ["Although it may seem strange, …", "Strange as it may seem, …"],
            ["Although he tried hard, …", "Try as he might, …"],
            ["I can't accept that.", "That I can't accept."],
            ["The days of cheap travel are gone.", "Gone are the days of cheap travel."],
            ["A tall tower stood on the hill.", "On the hill stood a tall tower."],
          ],
        },
        examples: [
          { en: "Strange as it may seem, I actually enjoy exams.", tr: "Garip görünse de aslında sınavlardan hoşlanıyorum." },
          { en: "Try as he might, he couldn't open the jar.", tr: "Ne kadar uğraştıysa da kavanozu açamadı." },
          { en: "That I can't accept.", tr: "İşte bunu kabul edemem." },
          { en: "Gone are the days when people wrote letters by hand.", tr: "İnsanların elle mektup yazdığı günler geride kaldı." },
        ],
      },
      {
        heading: "Pekiştireçler: very, so, such ve uç sıfatlar",
        text: "Sıfatlar ikiye ayrılır: derecelendirilebilen sıradan sıfatlar (cold, tired, good) ve zaten uç anlam taşıyan sıfatlar (freezing, exhausted, amazing). “Very” sadece sıradan sıfatlarla, “absolutely, totally, completely, utterly” ise uç sıfatlarla kullanılır. “Really” ve “so” her ikisiyle de kullanılabilir. “Such” ise isimden önce gelir.",
        table: {
          head: ["Sıradan sıfat", "very / extremely", "Uç sıfat", "absolutely / totally"],
          rows: [
            ["cold", "very cold", "freezing", "absolutely freezing"],
            ["tired", "extremely tired", "exhausted", "absolutely exhausted"],
            ["good", "very good", "amazing", "absolutely amazing"],
            ["big", "very big", "huge", "absolutely huge"],
            ["wrong", "very wrong", "ridiculous", "utterly ridiculous"],
          ],
        },
        examples: [
          { en: "It's absolutely freezing outside.", tr: "Dışarısı buz gibi." },
          { en: "I was so tired that I fell asleep on the sofa.", tr: "O kadar yorgundum ki kanepede uyuyakaldım." },
          { en: "It was such a good film that I watched it twice.", tr: "O kadar iyi bir filmdi ki iki kez izledim." },
          { en: "The idea is utterly ridiculous.", tr: "Bu fikir tamamen saçma." },
        ],
        tip: "“Very amazing” veya “absolutely good” yanlıştır. Uç sıfatlarla “absolutely”, sıradan sıfatlarla “very” kullanın; “really” ise her ikisiyle de güvenlidir.",
      },
      {
        heading: "Olumsuzluğu ve soruları güçlendirme",
        text: "Olumsuz cümleleri “at all, whatsoever, in the least, by any means” ile güçlendiririz. Soru kelimelerinden sonra “on earth / ever / the hell (kaba)” şaşkınlık ya da öfke ekler. “The very” bir ismin tam olarak o şey olduğunu vurgular. “By far” ise en üstünlük sıfatını güçlendirir.",
        table: {
          head: ["İfade", "Kullanım", "Örnek"],
          rows: [
            ["at all", "olumsuz / soru", "I didn't sleep at all."],
            ["whatsoever", "no / any + isim", "There is no evidence whatsoever."],
            ["on earth / ever", "soru kelimesi", "What on earth are you doing?"],
            ["the very", "isim", "This is the very book I wanted."],
            ["by far", "en üstünlük", "She is by far the best player."],
          ],
        },
        examples: [
          { en: "I didn't sleep at all last night.", tr: "Dün gece hiç uyumadım." },
          { en: "There is no evidence whatsoever that he was involved.", tr: "Onun işin içinde olduğuna dair hiçbir kanıt yok." },
          { en: "What on earth are you doing?", tr: "Allah aşkına sen ne yapıyorsun?" },
          { en: "She is by far the best player in the team.", tr: "Takımın açık ara en iyi oyuncusu o." },
          { en: "This is the very book I've been looking for.", tr: "Bu tam da aradığım kitap." },
        ],
      },
      {
        heading: "Dönüşlü zamirle vurgu",
        text: "Dönüşlü zamirler (myself, yourself, itself, themselves) sadece “kendini” anlamında değil, “bizzat, kendisi” vurgusu için de kullanılır. Vurgulanan isimden hemen sonra ya da cümlenin sonunda gelebilir. Türkçedeki “bizzat, kendisi, kendi eliyle” karşılıklarıdır.",
        examples: [
          { en: "I built this table myself.", tr: "Bu masayı kendim yaptım." },
          { en: "The CEO herself answered my email.", tr: "Genel müdür bizzat e-postama cevap verdi." },
          { en: "The hotel itself was fine, but the area was noisy.", tr: "Otelin kendisi iyiydi ama bölge gürültülüydü." },
        ],
      },
    ],
    mistakes: [
      { wrong: "I did locked the door.", right: "I did lock the door.", note: "Vurgulu did’den sonra fiil yalın hâlde gelir." },
      { wrong: "The film was very amazing.", right: "The film was absolutely amazing.", note: "Amazing uç sıfattır; very yerine absolutely veya really kullanılır." },
      { wrong: "It was so good film.", right: "It was such a good film.", note: "İsimden önce such (a/an) kullanılır; so sadece sıfat veya zarftan önce gelir." },
      { wrong: "What on the earth are you doing?", right: "What on earth are you doing?", note: "Bu kalıpta the kullanılmaz: on earth." },
      { wrong: "Strange as it may seems, I like it.", right: "Strange as it may seem, I like it.", note: "Modal fiil may’den sonra fiil yalın gelir." },
    ],
    questions: [
      { type: "choice", prompt: "“You don't like my cooking.” “That's not true. I ___ like it!”", options: ["do", "am", "did", "does"], answer: "do", explanation: "Geniş zamanda vurgulu do + yalın fiil: I do like it." },
      { type: "choice", prompt: "The view from the top was ___ breathtaking.", options: ["very", "absolutely", "a lot", "much"], answer: "absolutely", explanation: "Breathtaking uç sıfattır; absolutely ile kullanılır." },
      { type: "choice", prompt: "It was ___ boring lecture that half the students left.", options: ["so", "such", "such a", "so a"], answer: "such a", explanation: "Tekil sayılabilen isimden önce such a kullanılır." },
      { type: "choice", prompt: "___ as it may sound, I've never seen the sea.", options: ["Strangely", "Strange", "Strangeness", "So strange"], answer: "Strange", explanation: "Fronting kalıbı: Sıfat + as + özne + may + fiil." },
      { type: "choice", prompt: "There is no reason ___ to be worried.", options: ["whatsoever", "at least", "ever", "by far"], answer: "whatsoever", explanation: "No + isimden sonra whatsoever olumsuzluğu güçlendirir." },
      { type: "choice", prompt: "Who ___ told you such nonsense?", options: ["on earth", "at all", "by far", "whatsoever"], answer: "on earth", explanation: "Soru kelimesinden sonra on earth şaşkınlık bildirir." },
      { type: "fill", prompt: "He doesn't say much, but he ___ work very hard.", answers: ["does"], tr: "Çok konuşmaz ama gerçekten çok çalışır.", explanation: "He öznesiyle geniş zamanda vurgulu does + yalın fiil." },
      { type: "fill", prompt: "I didn't enjoy the party ___ all.", answers: ["at"], tr: "Partiden hiç keyif almadım.", explanation: "Olumsuzluğu güçlendiren ifade: not … at all." },
      { type: "fill", prompt: "She is ___ far the most talented student in the class.", answers: ["by"], tr: "O, sınıftaki açık ara en yetenekli öğrenci.", explanation: "En üstünlük sıfatını güçlendiren ifade: by far." },
      { type: "order", prompt: "Bu sabah kapıyı kilitledim ya!", words: ["I", "did", "lock", "the", "door", "this", "morning"], explanation: "Vurgulu did + yalın fiil." },
      { type: "order", prompt: "Garip görünse de bu doğru.", words: ["Strange", "as", "it", "may", "seem,", "it", "is", "true"], explanation: "Fronting: Sıfat + as + özne + may + seem." },
      { type: "order", prompt: "Dün gece hiç uyumadım.", words: ["I", "didn't", "sleep", "at", "all", "last", "night"], explanation: "not … at all = hiç." },
    ],
  },
]

export default C1_2
