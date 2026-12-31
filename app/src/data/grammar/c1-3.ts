import type { GrammarTopic } from "../../types"

const C1_3: GrammarTopic[] = [
  // ───────────── 7. Participle clauses ─────────────
  {
    id: "participle-clauses",
    level: "C1",
    title: "Ortaç Cümlecikleri",
    titleEn: "Participle Clauses (Having finished…, Built in 1900…)",
    summary: "Bağlaç ve özne kullanmadan -ing, having + V3 ve V3 ile kısa, akıcı yan cümleler kurmayı öğrenin.",
    keyPoints: [
      "-ing: aynı anda olan ya da sebep bildiren etken eylem (Feeling tired, I went to bed).",
      "Having + V3: ana eylemden ÖNCE tamamlanmış eylem (Having finished, he left).",
      "V3: edilgen anlam (Built in 1900, the bridge…).",
      "Ortaç cümleciğinin öznesi ana cümlenin öznesiyle aynı olmalıdır.",
      "Olumsuz yapı için başa not eklenir: Not knowing what to do, …",
    ],
    sections: [
      {
        heading: "Ortaç cümleciği nedir?",
        text: "Ortaç cümlecikleri, “because, when, after, as” gibi bağlaçları ve özneyi atarak yan cümleyi kısaltmamızı sağlar. Türkçedeki “-ınca, -ıp, -dığı için, -dıktan sonra” gibi zarf-fiil eklerine çok benzer: “Yorgun olduğu için erken yattı” yerine “Yorgun hissederek erken yattı” gibi. Bu yapılar özellikle yazı dilinde, haberlerde ve hikâyelerde metni daha akıcı yapar.",
        table: {
          head: ["Uzun yan cümle", "Ortaç cümleciği"],
          rows: [
            ["Because I felt tired, I went to bed early.", "Feeling tired, I went to bed early."],
            ["After he had finished his work, he went home.", "Having finished his work, he went home."],
            ["The bridge, which was built in 1900, is still in use.", "Built in 1900, the bridge is still in use."],
          ],
        },
        examples: [
          { en: "Feeling tired, I went to bed early.", tr: "Yorgun hissettiğim için erken yattım." },
          { en: "Having finished his work, he went home.", tr: "İşini bitirdikten sonra eve gitti." },
          { en: "Built in 1900, the bridge is still in use.", tr: "1900’de inşa edilen köprü hâlâ kullanılıyor." },
        ],
      },
      {
        heading: "Present participle (-ing)",
        text: "-ing ile başlayan ortaç cümleciği etken anlam taşır ve şunları anlatabilir: ana eylemle aynı anda olan bir eylem, art arda gelen iki eylem ya da sebep. Hangi anlamın kastedildiği bağlamdan anlaşılır.",
        table: {
          head: ["Anlam", "Örnek", "Uzun hâli"],
          rows: [
            ["Aynı anda", "Walking down the street, I saw an old friend.", "While I was walking…"],
            ["Sebep", "Not having a car, she takes the bus.", "Because she doesn't have…"],
            ["Ardışık", "Opening the door, he stepped outside.", "He opened the door and…"],
            ["Sonuç", "The storm hit the town, destroying many houses.", "…and destroyed…"],
          ],
        },
        examples: [
          { en: "Walking down the street, I saw an old friend.", tr: "Sokakta yürürken eski bir arkadaşımı gördüm." },
          { en: "Knowing how busy you are, I won't stay long.", tr: "Ne kadar meşgul olduğunu bildiğim için uzun kalmayacağım." },
          { en: "Opening the door, he stepped out into the rain.", tr: "Kapıyı açıp yağmurun altına çıktı." },
          { en: "The storm hit the coast, destroying hundreds of homes.", tr: "Fırtına kıyıyı vurdu ve yüzlerce evi yıktı." },
        ],
      },
      {
        heading: "Perfect participle (Having + V3)",
        text: "“Having + V3” bir eylemin ana eylemden ÖNCE tamamlandığını açıkça gösterir. Özellikle sıranın önemli olduğu ya da önceki eylemin bir sebep olduğu durumlarda kullanılır. Türkçedeki “-dıktan sonra” veya “-mış olduğu için” anlamına gelir. Edilgen hâli “Having been + V3”tür.",
        examples: [
          { en: "Having lived in Spain for years, she speaks fluent Spanish.", tr: "Yıllarca İspanya’da yaşadığı için akıcı İspanyolca konuşuyor." },
          { en: "Having read the reviews, I decided not to buy it.", tr: "Yorumları okuduktan sonra almamaya karar verdim." },
          { en: "Having been warned about the traffic, we left early.", tr: "Trafik konusunda uyarıldığımız için erken çıktık." },
          { en: "Not having seen the film, I couldn't join the discussion.", tr: "Filmi izlemediğim için tartışmaya katılamadım." },
        ],
        tip: "Olumsuz yapıda not her zaman en başa gelir: Not having seen… (Having not seen da duyulur ama Not having daha standarttır).",
      },
      {
        heading: "Past participle (V3) — edilgen anlam",
        text: "Fiilin üçüncü hâliyle başlayan ortaç cümleciği edilgen anlam taşır: özne o eylemi yapmamış, ona yapılmıştır. Genellikle “which was / because it was / if it is” gibi yapıların kısaltılmış hâlidir.",
        examples: [
          { en: "Built in 1900, the bridge is still in use today.", tr: "1900’de inşa edilen köprü bugün hâlâ kullanılıyor." },
          { en: "Written in simple English, the book is perfect for learners.", tr: "Sade bir İngilizceyle yazıldığı için kitap öğrenciler için mükemmel." },
          { en: "Shocked by the news, she couldn't say a word.", tr: "Haberle şoke olduğu için tek kelime edemedi." },
          { en: "If stored correctly, the medicine lasts for two years.", tr: "Doğru saklanırsa ilaç iki yıl dayanır." },
        ],
      },
      {
        heading: "Bağlaçla ortaç ve kısaltılmış sıfat cümlecikleri",
        text: "Anlamı netleştirmek için ortaç cümleciğinin başında “after, before, when, while, since, if, once” gibi bağlaçlar kalabilir. Ayrıca ortaçlar sıfat cümleciklerini (who/which) kısaltmak için de kullanılır: “the man who is sitting” yerine “the man sitting”.",
        table: {
          head: ["Uzun", "Kısa"],
          rows: [
            ["Before you leave, turn off the lights.", "Before leaving, turn off the lights."],
            ["While I was waiting, I read a book.", "While waiting, I read a book."],
            ["The man who is sitting by the window is my boss.", "The man sitting by the window is my boss."],
            ["The car that was parked outside was stolen.", "The car parked outside was stolen."],
          ],
        },
        examples: [
          { en: "Before leaving, please turn off the lights.", tr: "Çıkmadan önce lütfen ışıkları kapatın." },
          { en: "While waiting for the bus, I read the news.", tr: "Otobüsü beklerken haberleri okudum." },
          { en: "The man sitting by the window is my boss.", tr: "Pencerenin yanında oturan adam benim patronum." },
          { en: "The car parked outside was stolen last night.", tr: "Dışarıda park edilmiş araba dün gece çalındı." },
        ],
      },
      {
        heading: "En büyük tuzak: sarkık ortaç",
        text: "Ortaç cümleciğinin gizli öznesi, ana cümlenin öznesiyle AYNI olmalıdır. Aksi hâlde anlam saçma hâle gelir. Buna “dangling participle” (sarkık ortaç) denir ve sınavlarda sık sorulur. Türkçede bu kural daha esnek olduğu için Türk öğrenciler bu hatayı çok yapar.",
        table: {
          head: ["Yanlış (saçma anlam)", "Doğru"],
          rows: [
            ["Walking home, the rain started.", "Walking home, I got caught in the rain."],
            ["Having eaten dinner, the dishes were washed.", "Having eaten dinner, we washed the dishes."],
          ],
        },
        examples: [
          { en: "Walking home, I got caught in the rain.", tr: "Eve yürürken yağmura yakalandım." },
          { en: "Having eaten dinner, we washed the dishes.", tr: "Akşam yemeğini yedikten sonra bulaşıkları yıkadık." },
          { en: "Looking out of the window, she saw the first snow.", tr: "Pencereden bakarken ilk karı gördü." },
        ],
        tip: "Kontrol sorusu: “-ing’li eylemi kim yapıyor?” Cevap, virgülden sonraki özne değilse cümle yanlıştır. “Walking home, the rain started” = Yağmur eve yürüyordu!",
      },
    ],
    mistakes: [
      { wrong: "Walking to work, the rain started.", right: "Walking to work, I got caught in the rain.", note: "Ortaç cümleciğinin öznesi ana cümlenin öznesiyle aynı olmalıdır; yağmur yürümez." },
      { wrong: "Finished my homework, I went out.", right: "Having finished my homework, I went out.", note: "Etken ve önce tamamlanan eylem için Having + V3 kullanılır; tek başına V3 edilgen anlam verir." },
      { wrong: "Writing in 1850, the novel is still popular.", right: "Written in 1850, the novel is still popular.", note: "Roman yazılmıştır (edilgen); bu yüzden V3 kullanılır." },
      { wrong: "Having not money, he couldn't buy it.", right: "Not having any money, he couldn't buy it.", note: "Olumsuz ortaçta not başa gelir ve fiil have olarak kalır." },
      { wrong: "The woman stood at the door is my aunt.", right: "The woman standing at the door is my aunt.", note: "Etken ve devam eden bir durum için -ing kullanılır." },
    ],
    questions: [
      { type: "choice", prompt: "___ the email, she called her manager.", options: ["Reading", "Having read", "Read", "Being read"], answer: "Having read", explanation: "Önce e-postayı okudu, sonra aradı: Having + V3." },
      { type: "choice", prompt: "___ in 1889, the Eiffel Tower is now a symbol of Paris.", options: ["Building", "Built", "Having built", "To build"], answer: "Built", explanation: "Kule inşa edilmiştir; edilgen anlam için V3." },
      { type: "choice", prompt: "___ what to say, I remained silent.", options: ["Not knowing", "Knowing not", "No knowing", "Don't knowing"], answer: "Not knowing", explanation: "Olumsuz ortaç: Not + -ing." },
      { type: "choice", prompt: "The people ___ in this building are mostly students.", options: ["live", "lived", "living", "having lived"], answer: "living", explanation: "who live → living (kısaltılmış sıfat cümleciği, etken)." },
      { type: "choice", prompt: "Which sentence is correct?", options: ["Driving to work, a deer ran into the road.", "Driving to work, I saw a deer run into the road.", "Driven to work, I saw a deer.", "Having driving to work, I saw a deer."], answer: "Driving to work, I saw a deer run into the road.", explanation: "Arabayı süren kişi “I”dır; ortaç ile ana cümlenin öznesi aynı olmalıdır." },
      { type: "choice", prompt: "___ by the noise, the baby started crying.", options: ["Waking", "Woken", "Having woken", "Wake"], answer: "Woken", explanation: "Bebek gürültüyle uyandırıldı: edilgen anlam için V3 (woken)." },
      { type: "fill", prompt: "___ finished the report, he sent it to his boss.", answers: ["Having"], tr: "Raporu bitirdikten sonra patronuna gönderdi.", explanation: "Önce tamamlanan etken eylem: Having + V3." },
      { type: "fill", prompt: "Before ___ the house, check that all the windows are closed. (leave)", answers: ["leaving"], tr: "Evden çıkmadan önce bütün pencerelerin kapalı olduğunu kontrol et.", form: true, explanation: "Before gibi edatlardan sonra -ing kullanılır." },
      { type: "fill", prompt: "The documents ___ on the desk need to be signed today. (leave)", answers: ["left"], tr: "Masada bırakılan belgelerin bugün imzalanması gerekiyor.", form: true, explanation: "which were left → left (edilgen kısaltma)." },
      { type: "order", prompt: "Yorgun hissettiği için erken yattı.", words: ["Feeling", "tired,", "she", "went", "to", "bed", "early"], explanation: "Sebep bildiren -ing ortacı." },
      { type: "order", prompt: "Yemeği bitirdikten sonra hesabı istedik.", words: ["Having", "finished", "the", "meal,", "we", "asked", "for", "the", "bill"], explanation: "Having + V3: önce tamamlanan eylem." },
      { type: "order", prompt: "Pencerenin yanında oturan kadın benim öğretmenim.", words: ["The", "woman", "sitting", "by", "the", "window", "is", "my", "teacher"], explanation: "who is sitting → sitting." },
    ],
  },

  // ───────────── 8. Advanced passive ─────────────
  {
    id: "advanced-passive",
    level: "C1",
    title: "İleri Edilgen Yapılar",
    titleEn: "Advanced Passive (It is said that…, He is believed to have…)",
    summary: "Söylenti, inanç ve haberleri nesnel bir dille aktarmak için It is said that… ve He is believed to… gibi edilgen kalıpları kullanın.",
    keyPoints: [
      "It + is/was + V3 (said, believed, thought, reported) + that + cümle.",
      "Özne + is/was + V3 + to + V1: aynı zaman veya gelecek.",
      "Özne + is + V3 + to be + -ing: şu anda devam eden eylem.",
      "Özne + is + V3 + to have + V3: daha önce olmuş eylem.",
      "There is said to be … : “… olduğu söyleniyor”.",
    ],
    sections: [
      {
        heading: "It is said that …",
        text: "Haberlerde ve resmî metinlerde bilginin kaynağını belirtmeden aktarmak için “It + be + V3 + that” kalıbını kullanırız. Türkçedeki “… olduğu söyleniyor / sanılıyor / bildiriliyor” yapısının karşılığıdır. En sık kullanılan fiiller: say, believe, think, report, know, expect, claim, consider, estimate, rumour.",
        table: {
          head: ["Etken", "Edilgen (It … that)"],
          rows: [
            ["People say that he is a millionaire.", "It is said that he is a millionaire."],
            ["Experts believe that the painting is fake.", "It is believed that the painting is fake."],
            ["Reports claimed that the CEO had resigned.", "It was claimed that the CEO had resigned."],
          ],
        },
        examples: [
          { en: "It is said that he is a millionaire.", tr: "Onun milyoner olduğu söyleniyor." },
          { en: "It is believed that the painting is a fake.", tr: "Tablonun sahte olduğuna inanılıyor." },
          { en: "It was reported that three people had been injured.", tr: "Üç kişinin yaralandığı bildirildi." },
          { en: "It is expected that prices will rise next year.", tr: "Fiyatların gelecek yıl artması bekleniyor." },
        ],
      },
      {
        heading: "Özne + is said + to + V1",
        text: "Aynı anlamı, cümlenin öznesini başa alarak daha kısa ve akıcı biçimde verebiliriz: Özne + be + V3 + to + fiil. Bu yapıda “to” sonrasındaki fiil, söylentinin hangi zamana ait olduğunu gösterir. Söylenti ile olay aynı zamandaysa veya olay gelecekteyse yalın to + V1 kullanılır.",
        table: {
          head: ["It … that", "Özne + to + V1"],
          rows: [
            ["It is said that he is a millionaire.", "He is said to be a millionaire."],
            ["It is thought that she lives abroad.", "She is thought to live abroad."],
            ["It is expected that the team will win.", "The team is expected to win."],
          ],
        },
        examples: [
          { en: "He is said to be a millionaire.", tr: "Onun milyoner olduğu söyleniyor." },
          { en: "She is thought to live abroad.", tr: "Yurt dışında yaşadığı düşünülüyor." },
          { en: "The team is expected to win the final.", tr: "Takımın finali kazanması bekleniyor." },
          { en: "The castle is believed to date from the 12th century.", tr: "Kalenin 12. yüzyıldan kaldığına inanılıyor." },
        ],
        tip: "Haber başlıklarında çok kullanılır: “Minister expected to resign” = Bakanın istifa etmesi bekleniyor.",
      },
      {
        heading: "to be + -ing ve to have + V3",
        text: "Bu yapıda zaman farkı infinitif ile gösterilir. Söylenti anında devam eden bir eylem için “to be + -ing”, söylentiden ÖNCE olmuş bir eylem için “to have + V3” kullanılır. Bu, C1 sınavlarındaki en klasik dönüşüm sorularından biridir.",
        table: {
          head: ["Etken cümle", "Edilgen yapı", "Zaman ilişkisi"],
          rows: [
            ["People say he lives in Rome.", "He is said to live in Rome.", "aynı zaman"],
            ["People say he is writing a book.", "He is said to be writing a book.", "şu an devam ediyor"],
            ["People say he left the country.", "He is said to have left the country.", "daha önce oldu"],
            ["People believed she had died.", "She was believed to have died.", "daha önce oldu (geçmiş)"],
          ],
        },
        examples: [
          { en: "He is said to be writing a new novel.", tr: "Yeni bir roman yazmakta olduğu söyleniyor." },
          { en: "The thieves are believed to have escaped through the roof.", tr: "Hırsızların çatıdan kaçtığı düşünülüyor." },
          { en: "She is known to have worked for the government.", tr: "Hükümet için çalışmış olduğu biliniyor." },
          { en: "The ship was thought to have sunk in a storm.", tr: "Geminin bir fırtınada battığı sanılıyordu." },
        ],
        tip: "Ana fiilin zamanı (is/was), söylentinin zamanını; infinitif ise olayın söylentiye göre zamanını gösterir. İkisini ayrı ayrı düşünün.",
      },
      {
        heading: "There is said to be …",
        text: "Bir şeyin var olduğu söylenirken “There is/are + V3 + to be” kalıbı kullanılır. Geçmişte var olduğu söylenen şeyler için “to have been” gelir.",
        examples: [
          { en: "There is said to be a hidden treasure in the cave.", tr: "Mağarada gizli bir hazine olduğu söyleniyor." },
          { en: "There are thought to be over 200 species in the area.", tr: "Bölgede 200’den fazla tür olduğu düşünülüyor." },
          { en: "There is believed to have been a fire in the building.", tr: "Binada bir yangın çıktığına inanılıyor." },
        ],
      },
      {
        heading: "Edilgen infinitif ve gerund",
        text: "Edilgen yapı sadece çekimli fiillerle değil, infinitif (to be + V3) ve gerund (being + V3) ile de kurulur. Hangisinin kullanılacağını önceki fiil belirler: want, expect, hope → to be + V3; enjoy, hate, avoid, remember → being + V3. Ayrıca “need + -ing” edilgen anlam taşır: The car needs washing = The car needs to be washed.",
        table: {
          head: ["Yapı", "Örnek", "Türkçe"],
          rows: [
            ["to be + V3", "I want to be told the truth.", "Bana gerçeğin söylenmesini istiyorum."],
            ["being + V3", "She hates being interrupted.", "Sözünün kesilmesinden nefret eder."],
            ["to have been + V3", "He is lucky to have been chosen.", "Seçilmiş olduğu için şanslı."],
            ["need + -ing", "The windows need cleaning.", "Pencerelerin temizlenmesi gerekiyor."],
          ],
        },
        examples: [
          { en: "I want to be told the truth.", tr: "Bana gerçeğin söylenmesini istiyorum." },
          { en: "She hates being interrupted when she's working.", tr: "Çalışırken sözünün kesilmesinden nefret eder." },
          { en: "He was lucky to have been chosen for the team.", tr: "Takıma seçilmiş olduğu için şanslıydı." },
          { en: "The windows need cleaning.", tr: "Pencerelerin temizlenmesi gerekiyor." },
        ],
      },
    ],
    mistakes: [
      { wrong: "He is said that he is rich.", right: "He is said to be rich. / It is said that he is rich.", note: "İki yapı karıştırılmamalı: Özne + is said + to … ya da It is said that …" },
      { wrong: "She is believed to leave the country last week.", right: "She is believed to have left the country last week.", note: "Eylem daha önce olduğu için to have + V3 kullanılır." },
      { wrong: "It is said him to be a spy.", right: "He is said to be a spy.", note: "Kişi cümlenin öznesi olur; it ile birlikte to kullanılmaz." },
      { wrong: "There is said to have a ghost in the house.", right: "There is said to be a ghost in the house.", note: "Varlık bildirirken to be kullanılır: There is said to be …" },
      { wrong: "I don't like being tell what to do.", right: "I don't like being told what to do.", note: "Edilgen gerund: being + V3." },
    ],
    questions: [
      { type: "choice", prompt: "The president is expected ___ a speech tomorrow.", options: ["give", "to give", "giving", "to have given"], answer: "to give", explanation: "Gelecekteki bir eylem: Özne + is expected + to + V1." },
      { type: "choice", prompt: "The suspect is believed ___ the country last night.", options: ["to leave", "to be leaving", "to have left", "leaving"], answer: "to have left", explanation: "Eylem (dün gece) inançtan önce oldu: to have + V3." },
      { type: "choice", prompt: "___ that the company will close two factories.", options: ["It is reported", "It reports", "They are reported", "It is reporting"], answer: "It is reported", explanation: "It + is + V3 + that kalıbı." },
      { type: "choice", prompt: "She is thought ___ on a new album at the moment.", options: ["to work", "to be working", "to have worked", "working"], answer: "to be working", explanation: "Şu anda devam eden eylem: to be + -ing." },
      { type: "choice", prompt: "There ___ to be over a million people at the protest.", options: ["is said", "are said", "said", "says"], answer: "are said", explanation: "Çoğul isim (people): There are said to be …" },
      { type: "choice", prompt: "My car needs ___.", options: ["to repair", "repairing", "be repaired", "repaired"], answer: "repairing", explanation: "need + -ing edilgen anlam taşır (= needs to be repaired)." },
      { type: "fill", prompt: "The painting is said to ___ been stolen in 1990.", answers: ["have"], tr: "Tablonun 1990’da çalındığı söyleniyor.", explanation: "Geçmişteki bir olay: to have + been + V3." },
      { type: "fill", prompt: "It ___ known that smoking causes cancer.", answers: ["is"], tr: "Sigaranın kansere yol açtığı biliniyor.", explanation: "Genel gerçek: It is known that …" },
      { type: "fill", prompt: "He hates ___ told what to do.", answers: ["being"], tr: "Kendisine ne yapacağının söylenmesinden nefret eder.", explanation: "hate + edilgen gerund: being + V3." },
      { type: "order", prompt: "Onun çok zengin olduğu söyleniyor.", words: ["He", "is", "said", "to", "be", "very", "rich"], explanation: "Özne + is said + to be." },
      { type: "order", prompt: "Hırsızların pencereden girdiği düşünülüyor.", words: ["The", "thieves", "are", "thought", "to", "have", "entered", "through", "the", "window"], explanation: "Daha önce olmuş eylem: to have + V3." },
      { type: "order", prompt: "Fiyatların artacağı bekleniyor.", words: ["It", "is", "expected", "that", "prices", "will", "rise"], explanation: "It is expected that + cümle." },
    ],
  },

  // ───────────── 9. Subjunctive ─────────────
  {
    id: "subjunctive",
    level: "C1",
    title: "Dilek Kipi ve Resmî Yapılar",
    titleEn: "Subjunctive & Formal Structures (I suggest that he be…, It's essential that…)",
    summary: "Öneri, talep ve zorunluluk bildiren resmî cümlelerde that’ten sonra tüm öznelerle fiilin yalın hâlini kullanmayı öğrenin.",
    keyPoints: [
      "suggest, recommend, insist, demand, request + that + özne + yalın fiil.",
      "It is essential / vital / important / necessary that + özne + yalın fiil.",
      "Üçüncü tekil şahısta bile -s eklenmez: that he go, that she be.",
      "Olumsuz: that he not go; edilgen: that it be done.",
      "İngiliz İngilizcesinde should + V1 de kullanılır: that he should go.",
    ],
    sections: [
      {
        heading: "Subjunctive (dilek kipi) nedir?",
        text: "Subjunctive, öneri, talep, ısrar ve zorunluluk bildiren resmî cümlelerde kullanılan özel bir fiil biçimidir. Şekli çok basittir: fiilin yalın hâli. Önemli olan şudur: özne he, she veya it olsa bile fiile -s eklenmez ve “be” fiili tüm öznelerle “be” olarak kalır. Ayrıca ana cümle geçmiş zamanda olsa bile fiil değişmez.",
        table: {
          head: ["Fiil", "Örnek"],
          rows: [
            ["suggest", "I suggest that he take a break."],
            ["recommend", "The doctor recommended that she rest for a week."],
            ["insist", "They insisted that he be present."],
            ["demand", "The workers demanded that the manager resign."],
            ["request", "We request that all guests arrive on time."],
            ["propose", "She proposed that the meeting be postponed."],
          ],
        },
        examples: [
          { en: "I suggest that he take a break.", tr: "Ara vermesini öneririm." },
          { en: "The doctor recommended that she rest for a week.", tr: "Doktor bir hafta dinlenmesini tavsiye etti." },
          { en: "They insisted that he be present at the meeting.", tr: "Toplantıda bulunması konusunda ısrar ettiler." },
          { en: "The workers demanded that the manager resign.", tr: "İşçiler müdürün istifa etmesini talep etti." },
        ],
        tip: "“The doctor recommended that she rest” cümlesinde rested veya rests kullanılmaz. Ana cümle geçmişte olsa da yan cümle yalın fiil alır.",
      },
      {
        heading: "It is essential / vital that …",
        text: "Zorunluluk veya önem bildiren sıfatlardan sonra da subjunctive kullanılır: essential, vital, crucial, important, necessary, imperative, advisable, desirable. Yapı: It + is/was + sıfat + that + özne + yalın fiil. Türkçedeki “… -mesi şart / çok önemli” anlamına gelir.",
        table: {
          head: ["Sıfat", "Örnek"],
          rows: [
            ["essential", "It is essential that every student attend the exam."],
            ["vital", "It is vital that the patient be kept warm."],
            ["important", "It's important that she know the risks."],
            ["imperative", "It is imperative that we act now."],
          ],
        },
        examples: [
          { en: "It is essential that every student attend the exam.", tr: "Her öğrencinin sınava katılması şart." },
          { en: "It is vital that the patient be kept warm.", tr: "Hastanın sıcak tutulması hayati önem taşıyor." },
          { en: "It's important that she know the risks.", tr: "Risklerin farkında olması önemli." },
          { en: "It is imperative that we act now.", tr: "Hemen harekete geçmemiz zorunlu." },
        ],
      },
      {
        heading: "Olumsuz ve edilgen subjunctive",
        text: "Olumsuz subjunctive’de yardımcı fiil kullanılmaz; “not” doğrudan fiilin önüne gelir: that he not go. Edilgen yapı ise “be + V3” ile kurulur: that it be done. Bu iki yapı özellikle resmî yazışmalarda, kurallarda ve hukuki metinlerde görülür.",
        table: {
          head: ["Tür", "Doğru", "Yanlış"],
          rows: [
            ["Olumsuz", "I asked that he not be told.", "…that he doesn't be told."],
            ["Olumsuz", "It's vital that she not miss the flight.", "…that she doesn't miss…"],
            ["Edilgen", "We recommend that the report be revised.", "…that the report is revised."],
          ],
        },
        examples: [
          { en: "I asked that he not be told about the surprise.", tr: "Sürprizden ona bahsedilmemesini rica ettim." },
          { en: "It's vital that she not miss the flight.", tr: "Uçağı kaçırmaması çok önemli." },
          { en: "We recommend that the report be revised before publication.", tr: "Raporun yayından önce gözden geçirilmesini öneriyoruz." },
          { en: "The committee insisted that the rules be followed.", tr: "Kurul kurallara uyulması konusunda ısrar etti." },
        ],
      },
      {
        heading: "Alternatifler: should + V1 ve suggest + -ing",
        text: "İngiliz İngilizcesinde subjunctive yerine “should + yalın fiil” de sık kullanılır ve anlam aynıdır. Günlük konuşmada ise insanlar bazen normal zaman da kullanır. Ayrıca “suggest” ve “recommend” fiilleri -ing ile de kullanılabilir. Ancak dikkat: suggest fiilinden sonra “to + V1” KULLANILMAZ.",
        table: {
          head: ["Yapı", "Örnek", "Üslup"],
          rows: [
            ["that + yalın fiil", "I suggest that she apply.", "resmî, Amerikan İng."],
            ["that + should + V1", "I suggest that she should apply.", "İngiliz İng."],
            ["suggest + -ing", "I suggest applying early.", "genel öneri"],
            ["suggest + to V1", "I suggest her to apply.", "YANLIŞ"],
          ],
        },
        examples: [
          { en: "I suggest that she should apply for the position.", tr: "O pozisyona başvurmasını öneririm." },
          { en: "I suggest applying early, as places are limited.", tr: "Yer sınırlı olduğu için erken başvurmayı öneririm." },
          { en: "The guide recommended visiting the museum in the morning.", tr: "Rehber müzeyi sabah ziyaret etmeyi önerdi." },
        ],
        tip: "“I suggest you to …” Türk öğrencilerin en sık yaptığı hatalardan biridir. Doğrusu: I suggest (that) you … veya I suggest -ing.",
      },
      {
        heading: "Kalıplaşmış subjunctive ifadeler ve were",
        text: "Bazı sabit ifadeler subjunctive’in eski kullanımlarından kalmıştır ve kelimesi kelimesine öğrenilmelidir. Ayrıca hayalî durumlarda tüm öznelerle “were” kullanımı da bir subjunctive biçimidir: If I were you, I wish he were here.",
        table: {
          head: ["İfade", "Anlam"],
          rows: [
            ["Be that as it may", "Her ne kadar öyle olsa da"],
            ["Come what may", "Ne olursa olsun"],
            ["So be it", "Öyle olsun"],
            ["If need be", "Gerekirse"],
            ["Suffice it to say", "Şu kadarını söyleyeyim ki"],
            ["God bless you", "Allah seni korusun"],
          ],
        },
        examples: [
          { en: "Be that as it may, we still need to finish on time.", tr: "Öyle olsa bile yine de zamanında bitirmemiz gerekiyor." },
          { en: "Come what may, I'll stand by you.", tr: "Ne olursa olsun yanında olacağım." },
          { en: "We can work at the weekend if need be.", tr: "Gerekirse hafta sonu da çalışabiliriz." },
          { en: "Suffice it to say, the trip was a disaster.", tr: "Şu kadarını söyleyeyim, gezi tam bir felaketti." },
        ],
      },
    ],
    mistakes: [
      { wrong: "I suggest him to see a doctor.", right: "I suggest (that) he see a doctor. / I suggest that he should see a doctor.", note: "Suggest’ten sonra nesne + to + V1 yapısı kullanılmaz." },
      { wrong: "The manager insisted that she comes early.", right: "The manager insisted that she come early.", note: "Subjunctive’de üçüncü tekil şahısta bile -s eklenmez." },
      { wrong: "It is essential that he is informed immediately.", right: "It is essential that he be informed immediately.", note: "Resmî üslupta essential that + be + V3 kullanılır." },
      { wrong: "They requested that we don't park here.", right: "They requested that we not park here.", note: "Olumsuz subjunctive’de do/don't kullanılmaz; not doğrudan fiilin önüne gelir." },
      { wrong: "The doctor recommended that he rested.", right: "The doctor recommended that he rest.", note: "Ana cümle geçmişte olsa bile subjunctive fiil yalın kalır." },
    ],
    questions: [
      { type: "choice", prompt: "The teacher insisted that every student ___ the essay by Friday.", options: ["submits", "submit", "submitted", "to submit"], answer: "submit", explanation: "insist that + özne + yalın fiil (-s yok)." },
      { type: "choice", prompt: "It is essential that the documents ___ signed today.", options: ["are", "be", "were", "being"], answer: "be", explanation: "Edilgen subjunctive: be + V3." },
      { type: "choice", prompt: "I suggest ___ a taxi; it's quicker.", options: ["to take", "taking", "take to", "you to take"], answer: "taking", explanation: "suggest + -ing ya da suggest that + özne + V1. Suggest to + V1 yanlıştır." },
      { type: "choice", prompt: "She requested that her name ___ mentioned in the article.", options: ["not be", "isn't", "doesn't be", "wasn't"], answer: "not be", explanation: "Olumsuz edilgen subjunctive: not be + V3." },
      { type: "choice", prompt: "Which sentence is correct?", options: ["I recommend him to stay.", "I recommend that he stays.", "I recommend that he stay.", "I recommend he staying."], answer: "I recommend that he stay.", explanation: "Recommend that + özne + yalın fiil." },
      { type: "choice", prompt: "___, I'll finish this project by Monday.", options: ["Come what may", "Be it so", "If need", "So it be"], answer: "Come what may", explanation: "Come what may = Ne olursa olsun." },
      { type: "fill", prompt: "The judge demanded that the witness ___ the truth. (tell)", answers: ["tell"], tr: "Hâkim, tanığın gerçeği söylemesini istedi.", form: true, explanation: "demand that + özne + yalın fiil." },
      { type: "fill", prompt: "It is vital that he ___ on time for the interview. (be)", answers: ["be"], tr: "Görüşmeye vaktinde gelmesi çok önemli.", form: true, explanation: "It is vital that + özne + be." },
      { type: "fill", prompt: "We can stay another night if need ___.", answers: ["be"], tr: "Gerekirse bir gece daha kalabiliriz.", explanation: "Kalıplaşmış ifade: if need be = gerekirse." },
      { type: "order", prompt: "Doktor dinlenmesini önerdi.", words: ["The", "doctor", "suggested", "that", "she", "rest"], explanation: "suggest that + özne + yalın fiil." },
      { type: "order", prompt: "Herkesin zamanında gelmesi önemli.", words: ["It", "is", "important", "that", "everyone", "arrive", "on", "time"], explanation: "It is important that + özne + yalın fiil (arrives değil)." },
      { type: "order", prompt: "Toplantının ertelenmesini önerdiler.", words: ["They", "proposed", "that", "the", "meeting", "be", "postponed"], explanation: "Edilgen subjunctive: be + V3." },
    ],
  },
]

export default C1_3
