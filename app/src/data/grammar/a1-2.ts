// A1 grammar topics, part 2: there-is, have-got, present-simple, frequency-adverbs, present-continuous, can-ability
import type { GrammarTopic } from '../../types'

const A1_2: GrammarTopic[] = [
  // ───────────── 7. THERE IS / THERE ARE ─────────────
  {
    id: "there-is",
    level: "A1",
    title: "Var / Yok (There is / There are)",
    titleEn: "There is / There are",
    summary: "Bir yerde bir şeyin var olup olmadığını there is ve there are ile anlatmayı öğren.",
    keyPoints: [
      "Tekil ve sayılamayan isimlerle there is, çoğul isimlerle there are kullanılır.",
      "Olumsuz: there isn't / there aren't. Soru: Is there...? / Are there...?",
      "Türkçedeki “var / yok” anlamını verir: There's a bank near here. = Yakında bir banka var.",
      "Çoğul olumsuz ve sorularda genelde any kullanılır: There aren't any chairs.",
      "“Sahip olmak” anlamındaki “var” için have kullanılır: Bir arabam var = I have a car.",
    ],
    sections: [
      {
        heading: "There is / There are ne demek?",
        text: "Türkçede “Masada bir kitap var” deriz. İngilizcede bu anlamı vermek için cümleye “There is / There are” ile başlarız. Burada “there” kelimesi “orada” anlamına gelmez; sadece cümlenin başında yer tutan bir kelimedir. Önemli olan, arkasından gelen ismin tekil mi çoğul mu olduğudur.",
        table: {
          head: ["", "Tekil / Sayılamayan", "Çoğul"],
          rows: [
            ["Olumlu", "There is (There's) a book.", "There are two books."],
            ["Olumsuz", "There isn't a book.", "There aren't any books."],
            ["Soru", "Is there a book?", "Are there any books?"],
            ["Kısa cevap", "Yes, there is. / No, there isn't.", "Yes, there are. / No, there aren't."],
          ],
        },
        examples: [
          { en: "There's a cat in the garden.", tr: "Bahçede bir kedi var." },
          { en: "There are three bedrooms in our flat.", tr: "Dairemizde üç yatak odası var." },
          { en: "There is some milk in the fridge.", tr: "Buzdolabında biraz süt var." },
          { en: "There are many people at the party.", tr: "Partide çok insan var." },
        ],
        tip: "Türkçede “var” cümlenin sonundadır; İngilizcede “there is / are” cümlenin başına gelir, yer bilgisi genelde sona gider.",
      },
      {
        heading: "Olumsuz: “yok”",
        text: "“Yok” demek için is / are'dan sonra not ekleriz. Tekil isimlerle genelde “a / an”, çoğul ve sayılamayan isimlerle “any” kullanılır. Ayrıca “There's no...” kalıbı da “hiç yok” anlamında sık kullanılır.",
        examples: [
          { en: "There isn't a hospital in this village.", tr: "Bu köyde hastane yok." },
          { en: "There aren't any eggs.", tr: "Hiç yumurta yok." },
          { en: "There isn't any sugar in my tea.", tr: "Çayımda hiç şeker yok." },
          { en: "There's no time!", tr: "Hiç zaman yok!" },
        ],
      },
      {
        heading: "Soru: “var mı?”",
        text: "Soru sormak için is / are'yı başa alırız: Is there...? / Are there...? Bu kalıp seyahatte çok işe yarar; bir yerde eczane, banka veya tuvalet olup olmadığını sormak için kullanılır. Sayı sormak için “How many ... are there?” kalıbı kullanılır.",
        examples: [
          { en: "Is there a pharmacy near here?", tr: "Yakında bir eczane var mı?" },
          { en: "Are there any good restaurants in this street?", tr: "Bu sokakta iyi restoran var mı?" },
          { en: "Is there Wi-Fi in the room? — Yes, there is.", tr: "Odada Wi-Fi var mı? — Evet, var." },
          { en: "How many students are there in your class?", tr: "Sınıfında kaç öğrenci var?" },
        ],
        tip: "Seyahatte en çok işine yarayacak kalıp: “Is there a ... near here?” (Yakınlarda ... var mı?)",
      },
      {
        heading: "There is mi, have mi?",
        text: "Türkçedeki “var” kelimesi iki farklı anlama gelir. Bir yerde bir şeyin bulunması → there is / there are. Birinin bir şeye sahip olması → have / has. “Bir arabam var” cümlesinde sahiplik vardır, bu yüzden “I have a car” denir. “Otoparkta bir araba var” cümlesinde ise yer bildiriliyor: “There's a car in the car park.”",
        table: {
          head: ["Türkçe", "Anlam", "İngilizce"],
          rows: [
            ["Bir kardeşim var.", "sahiplik", "I have a brother."],
            ["Evde biri var.", "bulunma", "There's someone in the house."],
            ["Onun bir köpeği var.", "sahiplik", "She has a dog."],
            ["Parkta bir köpek var.", "bulunma", "There's a dog in the park."],
          ],
        },
        examples: [
          { en: "I have two sisters.", tr: "İki kız kardeşim var." },
          { en: "There are two sisters in the photo.", tr: "Fotoğrafta iki kız kardeş var." },
          { en: "This hotel has a pool.", tr: "Bu otelin bir havuzu var." },
          { en: "There's a pool in this hotel.", tr: "Bu otelde bir havuz var." },
        ],
      },
    ],
    mistakes: [
      { wrong: "There is two books.", right: "There are two books.", note: "Çoğul isimle there are kullanılır." },
      { wrong: "In the room have a bed.", right: "There is a bed in the room.", note: "Bir yerde bir şeyin bulunmasını anlatırken have değil, there is kullanılır." },
      { wrong: "There have a bank near here.", right: "There is a bank near here.", note: "Kalıp there is / there are'dır; there have diye bir yapı yoktur." },
      { wrong: "Is there any apples?", right: "Are there any apples?", note: "apples çoğuldur, soru Are there...? ile başlar." },
      { wrong: "There are a lot of water.", right: "There is a lot of water.", note: "water sayılamayan bir isimdir; tekil gibi there is ile kullanılır." },
    ],
    questions: [
      { type: "choice", prompt: "There ___ a sofa in the living room.", options: ["is", "are", "have"], answer: "is", explanation: "a sofa tekildir: there is." },
      { type: "choice", prompt: "There ___ five chairs in the kitchen.", options: ["is", "are", "has"], answer: "are", explanation: "five chairs çoğuldur: there are." },
      { type: "choice", prompt: "___ a bus stop near here?", options: ["Are there", "Is there", "There is", "Has there"], answer: "Is there", explanation: "Tekil isimle soru: Is there...?" },
      { type: "choice", prompt: "There isn't ___ milk in the fridge.", options: ["a", "any", "many", "an"], answer: "any", explanation: "Sayılamayan isimle olumsuz cümlede any kullanılır." },
      { type: "choice", prompt: "“Bir arabam var.” cümlesinin doğru çevirisi hangisi?", options: ["There is my car.", "I have a car.", "There's a car me.", "My car is there."], answer: "I have a car.", explanation: "Sahiplik anlatılıyor, bu yüzden have kullanılır." },
      { type: "choice", prompt: "How many people ___ in your family?", options: ["is there", "are there", "there are", "have there"], answer: "are there", explanation: "How many + çoğul isim + are there?" },
      { type: "fill", prompt: "There ___ any shops in my village. (olumsuz)", answers: ["aren't", "are not"], tr: "Köyümde hiç dükkân yok.", explanation: "Çoğul isimle olumsuz: there aren't / are not." },
      { type: "fill", prompt: "Are there any eggs? — Yes, there ___.", answers: ["are"], tr: "Hiç yumurta var mı? — Evet, var.", explanation: "Kısa cevapta kısaltma yapılmaz: Yes, there are." },
      { type: "fill", prompt: "___ a problem with my room. (bir sorun var)", answers: ["There's", "There is"], tr: "Odamda bir sorun var.", explanation: "Tekil isim: There is / There's." },
      { type: "order", prompt: "Yakında bir eczane var mı?", words: ["Is", "there", "a", "pharmacy", "near", "here?"], explanation: "Is there + a + isim + near here?" },
      { type: "order", prompt: "Masada iki fincan var.", words: ["There", "are", "two", "cups", "on", "the", "table"], explanation: "Çoğul: There are + isim + yer." },
      { type: "order", prompt: "Bu sokakta hiç restoran yok.", words: ["There", "aren't", "any", "restaurants", "in", "this", "street"], explanation: "Çoğul olumsuz: There aren't any..." },
    ],
  },

  // ───────────── 8. HAVE GOT ─────────────
  {
    id: "have-got",
    level: "A1",
    title: "Sahip Olmak (have got / has got)",
    titleEn: "Have got / Has got",
    summary: "Sahip olduğun şeyleri, aileni ve fiziksel özelliklerini have got / has got ile anlatmayı öğren.",
    keyPoints: [
      "I / you / we / they → have got, he / she / it → has got.",
      "Kısa hâlleri: I've got, she's got. Olumsuz: haven't got, hasn't got.",
      "Soru: Have you got...? / Has she got...? Kısa cevap: Yes, I have. / No, she hasn't.",
      "have got özellikle İngiliz İngilizcesinde konuşmada yaygındır; anlamı have ile aynıdır.",
      "Türkçedeki “-im var” (bir arabam var) yapısının karşılığıdır.",
    ],
    sections: [
      {
        heading: "Olumlu cümle",
        text: "Türkçede sahiplik “var” ile anlatılır: “Bir arabam var.” İngilizcede ise “sahip olmak” fiili kullanılır: “I have got a car.” Burada “got” anlamı değiştirmez; sadece İngiliz İngilizcesinde konuşmada çok kullanılan bir kalıptır. He / she / it ile have yerine has gelir.",
        table: {
          head: ["Özne", "Uzun hâli", "Kısa hâli"],
          rows: [
            ["I / You / We / They", "have got", "I've got / you've got / we've got / they've got"],
            ["He / She / It", "has got", "he's got / she's got / it's got"],
          ],
        },
        examples: [
          { en: "I've got a new phone.", tr: "Yeni bir telefonum var." },
          { en: "She's got two brothers.", tr: "Onun iki erkek kardeşi var." },
          { en: "We've got a big garden.", tr: "Büyük bir bahçemiz var." },
          { en: "My cat has got green eyes.", tr: "Kedimin yeşil gözleri var." },
        ],
        tip: "“She's got” cümlesinde 's = has. Arkasından “got” geldiğini görünce anlarsın.",
      },
      {
        heading: "Olumsuz ve soru",
        text: "have got ile olumsuz ve soru cümlesi kurarken do / does kullanılmaz. Olumsuz için have / has'tan sonra not gelir. Soruda have / has başa geçer, got yerinde kalır.",
        table: {
          head: ["", "I / you / we / they", "he / she / it"],
          rows: [
            ["Olumsuz", "I haven't got a car.", "She hasn't got a car."],
            ["Soru", "Have you got a car?", "Has she got a car?"],
            ["Kısa cevap (+)", "Yes, I have.", "Yes, she has."],
            ["Kısa cevap (−)", "No, I haven't.", "No, she hasn't."],
          ],
        },
        examples: [
          { en: "I haven't got any money.", tr: "Hiç param yok." },
          { en: "He hasn't got a job.", tr: "Onun bir işi yok." },
          { en: "Have you got a pen? — Yes, I have.", tr: "Kalemin var mı? — Evet, var." },
          { en: "Has your flat got a balcony? — No, it hasn't.", tr: "Dairenin balkonu var mı? — Hayır, yok." },
        ],
        tip: "Kısa cevapta “got” kullanılmaz: “Yes, I have got.” değil, “Yes, I have.”",
      },
      {
        heading: "Ne için kullanılır?",
        text: "have got; eşyalar, aile ve arkadaşlar, fiziksel özellikler (saç, göz) ve hastalıklar için kullanılır. Ancak “kahvaltı yapmak, duş almak, iyi vakit geçirmek” gibi eylem anlatan kalıplarda have got kullanılmaz; sadece have kullanılır.",
        table: {
          head: ["Konu", "Örnek"],
          rows: [
            ["Eşyalar", "I've got a laptop."],
            ["Aile", "She's got three children."],
            ["Görünüş", "He's got short hair and blue eyes."],
            ["Hastalık", "I've got a headache."],
          ],
        },
        examples: [
          { en: "He's got short black hair.", tr: "Onun kısa siyah saçları var." },
          { en: "I've got a cold.", tr: "Nezleyim." },
          { en: "They've got a lot of friends.", tr: "Onların bir sürü arkadaşı var." },
          { en: "I have breakfast at 7.", tr: "Saat 7'de kahvaltı yaparım. (have got değil)" },
        ],
      },
      {
        heading: "have got mı, have mı?",
        text: "Sahiplik anlatırken ikisi de doğrudur ve anlam aynıdır. Fark soru ve olumsuzda ortaya çıkar: have tek başına normal bir fiil gibi davranır ve do / does ister. Amerikan İngilizcesinde “have” daha yaygındır.",
        table: {
          head: ["", "have got", "have"],
          rows: [
            ["Olumlu", "She's got a dog.", "She has a dog."],
            ["Olumsuz", "She hasn't got a dog.", "She doesn't have a dog."],
            ["Soru", "Has she got a dog?", "Does she have a dog?"],
          ],
        },
        examples: [
          { en: "Have you got a car? = Do you have a car?", tr: "Araban var mı?" },
          { en: "I haven't got time. = I don't have time.", tr: "Vaktim yok." },
          { en: "Has he got a sister? = Does he have a sister?", tr: "Onun kız kardeşi var mı?" },
        ],
      },
    ],
    mistakes: [
      { wrong: "She have got a cat.", right: "She has got a cat.", note: "He / she / it ile has got kullanılır." },
      { wrong: "Do you have got a pen?", right: "Have you got a pen?", note: "have got ile do kullanılmaz. Ya “Have you got...?” ya da “Do you have...?” denir." },
      { wrong: "I don't have got a car.", right: "I haven't got a car.", note: "have got'un olumsuzu haven't got'tur." },
      { wrong: "Yes, I have got.", right: "Yes, I have.", note: "Kısa cevapta got kullanılmaz." },
      { wrong: "I've got breakfast at 8.", right: "I have breakfast at 8.", note: "Eylem anlatan kalıplarda (have breakfast, have a shower) have got kullanılmaz." },
    ],
    questions: [
      { type: "choice", prompt: "My brother ___ a new bike.", options: ["have got", "has got", "is got"], answer: "has got", explanation: "My brother = he, bu yüzden has got." },
      { type: "choice", prompt: "___ you got any brothers or sisters?", options: ["Do", "Have", "Has", "Are"], answer: "Have", explanation: "have got sorusunda have başa gelir: Have you got...?" },
      { type: "choice", prompt: "Has she got a car? — No, she ___.", options: ["hasn't", "haven't", "doesn't", "hasn't got"], answer: "hasn't", explanation: "Kısa cevapta got kullanılmaz: No, she hasn't." },
      { type: "choice", prompt: "We ___ a garden. We live in a flat.", options: ["haven't got", "hasn't got", "don't got", "aren't got"], answer: "haven't got", explanation: "We ile olumsuz: haven't got." },
      { type: "choice", prompt: "Hangisi doğrudur?", options: ["Do you have got a pen?", "Have you a got pen?", "Have you got a pen?", "Has you got a pen?"], answer: "Have you got a pen?", explanation: "Soru: Have + özne + got + nesne." },
      { type: "choice", prompt: "“Başım ağrıyor.” cümlesinin doğru çevirisi hangisi?", options: ["I've got a headache.", "I am a headache.", "My head has got pain.", "I headache."], answer: "I've got a headache.", explanation: "Hastalıklar have got ile anlatılır." },
      { type: "fill", prompt: "I ___ got a dog. I've got a cat. (olumsuz)", answers: ["haven't", "have not"], tr: "Köpeğim yok. Kedim var.", explanation: "I ile olumsuz: haven't got." },
      { type: "fill", prompt: "___ your house got a garage?", answers: ["Has"], tr: "Evinizin garajı var mı?", explanation: "your house = it, bu yüzden Has ... got?" },
      { type: "fill", prompt: "They've ___ three children.", answers: ["got"], tr: "Onların üç çocuğu var.", explanation: "They've got = They have got." },
      { type: "order", prompt: "Onun mavi gözleri var. (kadın)", words: ["She", "has", "got", "blue", "eyes"], explanation: "She + has got + özellik." },
      { type: "order", prompt: "Hiç zamanım yok.", words: ["I", "haven't", "got", "any", "time"], explanation: "Olumsuz: haven't got any..." },
      { type: "order", prompt: "Kız kardeşin var mı?", words: ["Have", "you", "got", "a", "sister?"], explanation: "Soru: Have you got...?" },
    ],
  },

  // ───────────── 9. PRESENT SIMPLE ─────────────
  {
    id: "present-simple",
    level: "A1",
    title: "Geniş Zaman",
    titleEn: "Present Simple",
    summary: "Alışkanlıkları, rutinleri ve genel gerçekleri anlatan geniş zamanı öğren.",
    keyPoints: [
      "Alışkanlıklar, rutinler ve genel gerçekler için kullanılır: I drink tea every morning.",
      "He / she / it ile fiile -s eklenir: She works, he watches, it flies.",
      "Olumsuz: don't / doesn't + fiilin yalın hâli. Soru: Do / Does + özne + fiil?",
      "does kullanıldığında fiil -s almaz: Does she work? (Does she works? yanlış)",
      "Türkçedeki “-r / -ar / -er” (içerim, çalışır) geniş zaman ekinin karşılığıdır.",
    ],
    sections: [
      {
        heading: "Ne zaman kullanılır?",
        text: "Geniş zaman, Türkçedeki “içerim, çalışır, yaşarız” gibi geniş zaman eklerinin karşılığıdır. Her gün tekrarlanan alışkanlıkları, programları, genel gerçekleri ve kalıcı durumları anlatır. Şu an olan bir şeyi anlatmaz; şu an için present continuous kullanılır.",
        examples: [
          { en: "I drink tea every morning.", tr: "Her sabah çay içerim." },
          { en: "She works in a hospital.", tr: "O bir hastanede çalışır." },
          { en: "Water boils at 100 degrees.", tr: "Su 100 derecede kaynar." },
          { en: "We live in Istanbul.", tr: "İstanbul'da yaşıyoruz." },
          { en: "The shop opens at 9.", tr: "Dükkân saat 9'da açılır." },
        ],
        tip: "Türkçede “İstanbul'da yaşıyorum” deriz ama bu kalıcı bir durumdur. İngilizcede kalıcı durumlar geniş zamanla anlatılır: I live in Istanbul.",
      },
      {
        heading: "Olumlu cümle ve he / she / it kuralı",
        text: "Olumlu cümlede fiilin yalın hâli kullanılır. Tek bir istisna vardır: Özne he, she veya it ise (ya da tekil bir isimse, my mother, the dog gibi) fiile -s eklenir. Bu kural Türkler için en çok unutulan kuraldır.",
        table: {
          head: ["Özne", "Fiil", "Örnek"],
          rows: [
            ["I / You / We / They", "yalın hâl", "I work. They play."],
            ["He / She / It", "fiil + s", "He works. She plays."],
          ],
        },
        examples: [
          { en: "I get up at 7.", tr: "Saat 7'de kalkarım." },
          { en: "My father reads the newspaper.", tr: "Babam gazete okur." },
          { en: "They play football on Sundays.", tr: "Pazar günleri futbol oynarlar." },
          { en: "It rains a lot in Rize.", tr: "Rize'de çok yağmur yağar." },
        ],
      },
      {
        heading: "-s ekinin yazım kuralları",
        text: "Çoğu fiile sadece -s eklenir. -s, -sh, -ch, -x, -o ile biten fiillere -es eklenir. Ünsüz + y ile bitenlerde y düşer, -ies gelir. have fiili düzensizdir: has olur.",
        table: {
          head: ["Fiil sonu", "Kural", "Örnek"],
          rows: [
            ["Çoğu fiil", "+ s", "work → works, eat → eats"],
            ["-s, -sh, -ch, -x, -o", "+ es", "watch → watches, wash → washes, go → goes, do → does"],
            ["Ünsüz + y", "y → ies", "study → studies, fly → flies"],
            ["Ünlü + y", "+ s", "play → plays, buy → buys"],
            ["Düzensiz", "", "have → has"],
          ],
        },
        examples: [
          { en: "She watches TV every evening.", tr: "O her akşam televizyon izler." },
          { en: "He goes to work by bus.", tr: "O işe otobüsle gider." },
          { en: "My sister studies English.", tr: "Kız kardeşim İngilizce çalışır." },
          { en: "He has lunch at 12.", tr: "O saat 12'de öğle yemeği yer." },
        ],
      },
      {
        heading: "Olumsuz cümle",
        text: "Olumsuz cümlede yardımcı fiil kullanılır: I / you / we / they ile don't (do not), he / she / it ile doesn't (does not). Dikkat: -s eki artık doesn't'a geçtiği için ana fiil yalın hâle döner.",
        table: {
          head: ["Özne", "Olumsuz", "Örnek"],
          rows: [
            ["I / You / We / They", "don't + fiil", "I don't eat meat."],
            ["He / She / It", "doesn't + fiil", "She doesn't eat meat."],
          ],
        },
        examples: [
          { en: "I don't like coffee.", tr: "Kahveyi sevmem." },
          { en: "He doesn't work on Saturdays.", tr: "O cumartesi günleri çalışmaz." },
          { en: "We don't watch TV.", tr: "Televizyon izlemeyiz." },
          { en: "My phone doesn't work.", tr: "Telefonum çalışmıyor." },
        ],
        tip: "-s eki sadece bir yerde olur: “She doesn't work” (doesn't'ta s var, work yalın). “She doesn't works” yanlıştır.",
      },
      {
        heading: "Soru ve kısa cevap",
        text: "Soru sormak için Do / Does cümlenin başına gelir. Soru kelimesi varsa en başa o gelir: Where do you live? Does kullanıldığında ana fiil yine yalın hâldedir.",
        table: {
          head: ["Soru", "Olumlu cevap", "Olumsuz cevap"],
          rows: [
            ["Do you speak English?", "Yes, I do.", "No, I don't."],
            ["Does he like tea?", "Yes, he does.", "No, he doesn't."],
            ["Where do they live?", "They live in Izmir.", ""],
            ["What time does the film start?", "It starts at 8.", ""],
          ],
        },
        examples: [
          { en: "Do you speak Turkish?", tr: "Türkçe konuşur musun?" },
          { en: "Does she live here? — Yes, she does.", tr: "O burada mı yaşıyor? — Evet." },
          { en: "Where do you work?", tr: "Nerede çalışıyorsun?" },
          { en: "What does this word mean?", tr: "Bu kelime ne demek?" },
        ],
      },
    ],
    mistakes: [
      { wrong: "She work in a bank.", right: "She works in a bank.", note: "He / she / it ile fiile -s eklenir." },
      { wrong: "He doesn't likes fish.", right: "He doesn't like fish.", note: "doesn't'tan sonra fiil yalın hâlde kullanılır." },
      { wrong: "Does she speaks English?", right: "Does she speak English?", note: "Soruda -s eki does'a geçer, fiil yalın kalır." },
      { wrong: "I am work in an office.", right: "I work in an office.", note: "Geniş zamanda am / is / are kullanılmaz; fiil doğrudan gelir." },
      { wrong: "Where you live?", right: "Where do you live?", note: "Soru cümlesinde do / does atlanamaz." },
    ],
    questions: [
      { type: "choice", prompt: "My mother ___ in a school.", options: ["work", "works", "working", "is work"], answer: "works", explanation: "My mother = she, fiile -s eklenir: works." },
      { type: "choice", prompt: "They ___ meat. They are vegetarians.", options: ["don't eat", "doesn't eat", "not eat", "don't eats"], answer: "don't eat", explanation: "They ile olumsuz: don't + yalın fiil." },
      { type: "choice", prompt: "___ your brother play tennis?", options: ["Do", "Does", "Is", "Are"], answer: "Does", explanation: "your brother = he, soru Does ile başlar." },
      { type: "choice", prompt: "He ___ TV every evening.", options: ["watchs", "watches", "watchies", "watch"], answer: "watches", explanation: "-ch ile biten fiile -es eklenir: watches." },
      { type: "choice", prompt: "Hangisi doğrudur?", options: ["She doesn't likes coffee.", "She don't like coffee.", "She doesn't like coffee.", "She not like coffee."], answer: "She doesn't like coffee.", explanation: "She + doesn't + yalın fiil." },
      { type: "choice", prompt: "Do you speak English? — Yes, I ___.", options: ["am", "do", "speak", "does"], answer: "do", explanation: "Do ile sorulan soruya do ile kısa cevap verilir." },
      { type: "fill", prompt: "My sister ___ English at university. (study)", answers: ["studies"], tr: "Kız kardeşim üniversitede İngilizce okuyor.", form: true, explanation: "Ünsüz + y → ies: studies." },
      { type: "fill", prompt: "Where ___ you live?", answers: ["do"], tr: "Nerede yaşıyorsun?", explanation: "you ile soru yardımcısı do'dur." },
      { type: "fill", prompt: "My father ___ drink coffee. He drinks tea. (olumsuz)", answers: ["doesn't", "does not"], tr: "Babam kahve içmez. Çay içer.", explanation: "he ile olumsuz: doesn't / does not." },
      { type: "order", prompt: "Her sabah saat 7'de kalkarım.", words: ["I", "get", "up", "at", "7", "every", "morning"], explanation: "Özne + fiil + saat + zaman ifadesi." },
      { type: "order", prompt: "O (erkek) işe otobüsle gider.", words: ["He", "goes", "to", "work", "by", "bus"], explanation: "go → goes (he ile -es)." },
      { type: "order", prompt: "Kız kardeşin nerede çalışıyor?", words: ["Where", "does", "your", "sister", "work?"], explanation: "Soru kelimesi + does + özne + yalın fiil." },
    ],
  },

  // ───────────── 10. FREQUENCY ADVERBS ─────────────
  {
    id: "frequency-adverbs",
    level: "A1",
    title: "Sıklık Zarfları",
    titleEn: "Adverbs of Frequency",
    summary: "always, usually, sometimes, never gibi kelimelerle bir şeyi ne sıklıkla yaptığını anlatmayı öğren.",
    keyPoints: [
      "Sıklık sırası: always (%100) → usually → often → sometimes → rarely → never (%0).",
      "Normal fiilden ÖNCE gelir: I always drink tea.",
      "to be (am / is / are) fiilinden SONRA gelir: She is always late.",
      "never zaten olumsuzdur; not ile birlikte kullanılmaz: I never eat meat.",
      "“Ne sıklıkla?” sorusu: How often do you...?",
    ],
    sections: [
      {
        heading: "Sıklık zarfları ve anlamları",
        text: "Sıklık zarfları bir şeyi ne kadar sık yaptığımızı gösterir ve genelde geniş zamanla kullanılır. Türkçedeki “her zaman, genellikle, sık sık, bazen, nadiren, asla” kelimelerinin karşılığıdır.",
        table: {
          head: ["Zarf", "Türkçe", "Sıklık"],
          rows: [
            ["always", "her zaman", "%100"],
            ["usually", "genellikle", "%90"],
            ["often", "sık sık", "%70"],
            ["sometimes", "bazen", "%50"],
            ["rarely / seldom", "nadiren", "%10"],
            ["never", "asla, hiç", "%0"],
          ],
        },
        examples: [
          { en: "I always have breakfast.", tr: "Her zaman kahvaltı yaparım." },
          { en: "She usually walks to work.", tr: "O genellikle işe yürüyerek gider." },
          { en: "We often go to the cinema.", tr: "Sık sık sinemaya gideriz." },
          { en: "He sometimes plays football.", tr: "O bazen futbol oynar." },
          { en: "I never drink coffee.", tr: "Asla kahve içmem." },
        ],
      },
      {
        heading: "Cümledeki yeri",
        text: "Türkçede “Ben her zaman çay içerim” derken zarfı istediğimiz yere koyabiliriz. İngilizcede yer kuralı vardır: Normal fiillerden önce, ama to be (am / is / are) fiilinden sonra gelir. Olumsuz ve soru cümlelerinde ise don't / doesn't'tan ve öznenin arkasından gelir.",
        table: {
          head: ["Yapı", "Sıra", "Örnek"],
          rows: [
            ["Normal fiil", "özne + zarf + fiil", "I often read books."],
            ["to be", "özne + am/is/are + zarf", "He is never late."],
            ["Olumsuz", "özne + don't + zarf + fiil", "I don't usually eat breakfast."],
            ["Soru", "Do + özne + zarf + fiil?", "Do you often go out?"],
          ],
        },
        examples: [
          { en: "She often visits her grandmother.", tr: "O sık sık büyükannesini ziyaret eder." },
          { en: "They are usually at home on Sundays.", tr: "Pazar günleri genellikle evdedirler." },
          { en: "I'm always tired on Mondays.", tr: "Pazartesileri hep yorgunumdur." },
          { en: "Do you usually walk to school?", tr: "Okula genellikle yürüyerek mi gidersin?" },
        ],
        tip: "Kısa bir kural: “BE'den sonra, diğer fiillerden önce.” He is always happy. / He always smiles.",
      },
      {
        heading: "never ile olumsuz",
        text: "never kelimesi zaten olumsuz anlam taşır. Türkçede “Asla kahve içmem” derken hem “asla” hem de “-me” olumsuz eki kullanırız. İngilizcede ise iki olumsuz bir arada kullanılmaz: never'dan sonra fiil olumlu hâlde kalır.",
        examples: [
          { en: "I never eat fast food.", tr: "Asla fast food yemem." },
          { en: "She never watches horror films.", tr: "O hiç korku filmi izlemez." },
          { en: "He is never on time.", tr: "O hiçbir zaman zamanında gelmez." },
          { en: "We never go out on weekdays.", tr: "Hafta içi hiç dışarı çıkmayız." },
        ],
        tip: "never ile don't / doesn't birlikte kullanılmaz: “I don't never...” yanlıştır.",
      },
      {
        heading: "How often...? ve diğer sıklık ifadeleri",
        text: "“Ne sıklıkla?” diye sormak için “How often...?” kullanılır. Cevapta tek kelimelik zarfların yanı sıra “every day, once a week, twice a month” gibi ifadeler de kullanılır. Bu uzun ifadeler genelde cümlenin sonuna gelir.",
        table: {
          head: ["İfade", "Türkçe"],
          rows: [
            ["every day / every week", "her gün / her hafta"],
            ["once a week", "haftada bir"],
            ["twice a month", "ayda iki kez"],
            ["three times a year", "yılda üç kez"],
          ],
        },
        examples: [
          { en: "How often do you go to the gym?", tr: "Spor salonuna ne sıklıkla gidersin?" },
          { en: "I go to the gym three times a week.", tr: "Haftada üç kez spor salonuna giderim." },
          { en: "We visit our parents once a month.", tr: "Ailemizi ayda bir ziyaret ederiz." },
          { en: "She calls me every day.", tr: "O beni her gün arar." },
        ],
      },
    ],
    mistakes: [
      { wrong: "I drink always tea.", right: "I always drink tea.", note: "Sıklık zarfı normal fiilden önce gelir." },
      { wrong: "She always is late.", right: "She is always late.", note: "to be fiilinden sonra gelir." },
      { wrong: "I don't never smoke.", right: "I never smoke.", note: "never zaten olumsuzdur; not ile birlikte kullanılmaz." },
      { wrong: "How many times you go?", right: "How often do you go?", note: "Sıklık sorusu “How often do you...?” ile kurulur." },
    ],
    questions: [
      { type: "choice", prompt: "Hangisi doğru sıradadır?", options: ["I always get up early.", "I get always up early.", "Always I get up early.", "I get up always early."], answer: "I always get up early.", explanation: "Sıklık zarfı normal fiilden önce gelir." },
      { type: "choice", prompt: "Hangisi doğrudur?", options: ["He always is happy.", "He is always happy.", "Always he is happy.", "He is happy always is."], answer: "He is always happy.", explanation: "to be fiilinden (is) sonra gelir." },
      { type: "choice", prompt: "I ___ eat meat. I'm a vegetarian.", options: ["always", "often", "never", "usually"], answer: "never", explanation: "Vejetaryen olduğu için “asla” anlamındaki never." },
      { type: "choice", prompt: "___ do you go swimming? — Twice a week.", options: ["How much", "How often", "How many", "When often"], answer: "How often", explanation: "Sıklık sorusu How often ile sorulur." },
      { type: "choice", prompt: "Hangisi doğrudur?", options: ["I don't never watch TV.", "I never don't watch TV.", "I never watch TV.", "I not never watch TV."], answer: "I never watch TV.", explanation: "never ile ikinci bir olumsuzluk kullanılmaz." },
      { type: "choice", prompt: "“%50” anlamındaki zarf hangisi?", options: ["always", "sometimes", "rarely", "never"], answer: "sometimes", explanation: "sometimes = bazen, yaklaşık %50." },
      { type: "fill", prompt: "She is ___ late. She is never on time. (her zaman)", answers: ["always"], tr: "O her zaman geç kalır. Hiç vaktinde gelmez.", explanation: "always = her zaman. to be'den sonra gelir." },
      { type: "fill", prompt: "We visit our grandparents ___ a month. (bir kez)", answers: ["once"], tr: "Büyükanne ve büyükbabamızı ayda bir kez ziyaret ederiz.", explanation: "once a month = ayda bir." },
      { type: "fill", prompt: "I ___ go to the cinema, maybe once a year. (nadiren)", answers: ["rarely", "seldom"], tr: "Sinemaya nadiren giderim, belki yılda bir kez.", explanation: "rarely / seldom = nadiren." },
      { type: "order", prompt: "Genellikle saat 8'de kahvaltı yaparım.", words: ["I", "usually", "have", "breakfast", "at", "8"], explanation: "Özne + usually + fiil." },
      { type: "order", prompt: "O (erkek) asla geç kalmaz.", words: ["He", "is", "never", "late"], explanation: "to be + never + sıfat." },
      { type: "order", prompt: "Sık sık müzik dinler misin?", words: ["Do", "you", "often", "listen", "to", "music?"], explanation: "Soruda zarf özneden sonra, fiilden önce gelir." },
    ],
  },

  // ───────────── 11. PRESENT CONTINUOUS ─────────────
  {
    id: "present-continuous",
    level: "A1",
    title: "Şimdiki Zaman",
    titleEn: "Present Continuous",
    summary: "Şu anda olan ve bu günlerde devam eden olayları am / is / are + -ing ile anlatmayı öğren.",
    keyPoints: [
      "Yapı: am / is / are + fiil-ing. I'm reading. She's working.",
      "Şu an olan olaylar ve bu günlerdeki geçici durumlar için kullanılır.",
      "Olumsuz: I'm not / isn't / aren't + fiil-ing. Soru: Are you working?",
      "-ing yazım kuralları: make → making, run → running, lie → lying.",
      "like, know, want, need gibi durum fiilleri genelde -ing almaz: I want (I'm wanting değil).",
    ],
    sections: [
      {
        heading: "Ne zaman kullanılır?",
        text: "Şimdiki zaman, Türkçedeki “-yor” ekinin karşılığıdır ve şu an, konuşma anında olan olayları anlatır. Ayrıca “bu hafta, bu aralar” gibi geçici durumlar için de kullanılır. Dikkat: Türkçede “-yor” eki alışkanlıklar için de kullanılır (Her gün işe gidiyorum), ama İngilizcede alışkanlıklar için geniş zaman kullanılır.",
        examples: [
          { en: "I'm reading a book now.", tr: "Şu an bir kitap okuyorum." },
          { en: "Look! It's raining.", tr: "Bak! Yağmur yağıyor." },
          { en: "She's talking on the phone.", tr: "O telefonda konuşuyor." },
          { en: "I'm learning English this year.", tr: "Bu yıl İngilizce öğreniyorum." },
        ],
        tip: "now, right now, at the moment, today, Look!, Listen! gibi kelimeler genelde şimdiki zamanın işaretidir.",
      },
      {
        heading: "Yapı: am / is / are + -ing",
        text: "Şimdiki zaman iki parçadan oluşur: to be fiili (am / is / are) ve fiilin -ing hâli. Türkler genelde to be'yi unutur (“I reading”); ama ikisi de zorunludur.",
        table: {
          head: ["", "Olumlu", "Olumsuz", "Soru"],
          rows: [
            ["I", "I'm working.", "I'm not working.", "Am I working?"],
            ["He / She / It", "She's working.", "She isn't working.", "Is she working?"],
            ["You / We / They", "They're working.", "They aren't working.", "Are they working?"],
          ],
        },
        examples: [
          { en: "We're having dinner.", tr: "Akşam yemeği yiyoruz." },
          { en: "He isn't sleeping. He's watching TV.", tr: "O uyumuyor. Televizyon izliyor." },
          { en: "Are you listening to me?", tr: "Beni dinliyor musun?" },
          { en: "What are you doing? — I'm cooking.", tr: "Ne yapıyorsun? — Yemek yapıyorum." },
          { en: "Is it raining? — No, it isn't.", tr: "Yağmur yağıyor mu? — Hayır." },
        ],
      },
      {
        heading: "-ing yazım kuralları",
        text: "Çoğu fiile sadece -ing eklenir. Ama bazı fiillerde küçük yazım değişiklikleri olur.",
        table: {
          head: ["Kural", "Örnek"],
          rows: [
            ["Çoğu fiil: + ing", "work → working, eat → eating, play → playing"],
            ["Sessiz -e ile bitenler: e düşer", "make → making, write → writing, come → coming"],
            ["Tek heceli, ünlü + ünsüz: son harf ikilenir", "run → running, sit → sitting, swim → swimming"],
            ["-ie ile bitenler: ie → y", "lie → lying, die → dying"],
          ],
        },
        examples: [
          { en: "She's writing an email.", tr: "O bir e-posta yazıyor." },
          { en: "The children are swimming.", tr: "Çocuklar yüzüyor." },
          { en: "I'm coming!", tr: "Geliyorum!" },
          { en: "Why are you sitting here?", tr: "Neden burada oturuyorsun?" },
        ],
      },
      {
        heading: "Geniş zaman mı, şimdiki zaman mı?",
        text: "Geniş zaman genel alışkanlıkları ve kalıcı durumları, şimdiki zaman ise şu an olanları ve geçici durumları anlatır. Ayrıca like, love, know, want, need, understand gibi durum bildiren fiiller genelde şimdiki zamanda kullanılmaz.",
        table: {
          head: ["Geniş zaman", "Şimdiki zaman"],
          rows: [
            ["I work in a bank. (kalıcı)", "I'm working from home this week. (geçici)"],
            ["She usually drinks tea.", "She's drinking coffee now."],
            ["It rains a lot in winter.", "It's raining at the moment."],
          ],
        },
        examples: [
          { en: "I play tennis every Sunday, but today I'm playing football.", tr: "Her pazar tenis oynarım ama bugün futbol oynuyorum." },
          { en: "I want a coffee.", tr: "Bir kahve istiyorum. (I'm wanting değil)" },
          { en: "Do you understand me?", tr: "Beni anlıyor musun? (Are you understanding değil)" },
          { en: "I know the answer.", tr: "Cevabı biliyorum." },
        ],
        tip: "Türkçede “istiyorum, biliyorum, anlıyorum” derken “-yor” kullanırız ama İngilizcede bu fiiller geniş zamanla kullanılır: I want, I know, I understand.",
      },
    ],
    mistakes: [
      { wrong: "I reading a book.", right: "I'm reading a book.", note: "am / is / are atlanamaz; yapı to be + -ing'dir." },
      { wrong: "She is work now.", right: "She is working now.", note: "Fiile -ing eklenmelidir." },
      { wrong: "I'm knowing the answer.", right: "I know the answer.", note: "know, want, like gibi durum fiilleri genelde -ing almaz." },
      { wrong: "I'm going to work every day.", right: "I go to work every day.", note: "Her gün olan alışkanlıklar geniş zamanla anlatılır." },
      { wrong: "He is runing.", right: "He is running.", note: "Tek heceli, ünlü + ünsüz ile biten fiillerde son harf ikilenir." },
    ],
    questions: [
      { type: "choice", prompt: "Be quiet! The baby ___.", options: ["sleeps", "is sleeping", "sleeping", "are sleeping"], answer: "is sleeping", explanation: "Şu an olan bir olay: is + -ing." },
      { type: "choice", prompt: "What ___ you doing?", options: ["is", "are", "do", "am"], answer: "are", explanation: "you ile to be fiili are: What are you doing?" },
      { type: "choice", prompt: "She's ___ a letter.", options: ["writeing", "writing", "writting", "write"], answer: "writing", explanation: "Sessiz -e ile biten fiilde e düşer: writing." },
      { type: "choice", prompt: "I ___ to work every day.", options: ["go", "am going", "going", "goes"], answer: "go", explanation: "Her gün olan alışkanlık: geniş zaman." },
      { type: "choice", prompt: "Hangisi doğrudur?", options: ["I'm wanting a pizza.", "I want a pizza.", "I wanting a pizza.", "I'm want a pizza."], answer: "I want a pizza.", explanation: "want durum fiilidir, -ing almaz." },
      { type: "choice", prompt: "Look! They ___ in the sea.", options: ["swim", "are swiming", "are swimming", "swimming"], answer: "are swimming", explanation: "swim → swimming (m ikilenir). Look! şu an olduğunu gösterir." },
      { type: "fill", prompt: "I ___ watching TV. I'm reading. (olumsuz)", answers: ["'m not", "am not"], tr: "Televizyon izlemiyorum. Kitap okuyorum.", explanation: "I ile olumsuz: am not / 'm not." },
      { type: "fill", prompt: "___ it raining now?", answers: ["Is"], tr: "Şu an yağmur yağıyor mu?", explanation: "it ile soru: Is it...?" },
      { type: "fill", prompt: "Listen! Someone is ___ the piano. (play)", answers: ["playing"], tr: "Dinle! Biri piyano çalıyor.", form: true, explanation: "play → playing." },
      { type: "order", prompt: "Şu an bir kitap okuyorum.", words: ["I'm", "reading", "a", "book", "now"], explanation: "I'm + -ing + nesne + now." },
      { type: "order", prompt: "Ne yapıyorsun?", words: ["What", "are", "you", "doing?"], explanation: "Soru kelimesi + are + you + -ing?" },
      { type: "order", prompt: "Çocuklar bahçede oynuyor.", words: ["The", "children", "are", "playing", "in", "the", "garden"], explanation: "Çoğul özne + are + -ing + yer." },
    ],
  },

  // ───────────── 12. CAN ─────────────
  {
    id: "can-ability",
    level: "A1",
    title: "Can / Can't (Yetenek ve İzin)",
    titleEn: "Can / Can't (ability & permission)",
    summary: "Yapabildiğin ve yapamadığın şeyleri anlatmayı, izin istemeyi ve rica etmeyi can ile öğren.",
    keyPoints: [
      "can + fiilin yalın hâli: I can swim. (to ve -s kullanılmaz)",
      "Tüm öznelerle aynıdır: I can, she can, they can (she cans yanlış).",
      "Olumsuz: can't / cannot. Soru: Can you...? — Yes, I can. / No, I can't.",
      "İzin istemek ve rica etmek için de kullanılır: Can I open the window? Can you help me?",
      "Türkçedeki “-ebilmek” ekinin karşılığıdır.",
    ],
    sections: [
      {
        heading: "Yetenek: yapabilmek",
        text: "can, Türkçedeki “-ebilmek / -abilmek” ekinin karşılığıdır. Bir yardımcı fiildir ve bazı özel kuralları vardır: Tüm öznelerle aynı kalır (she can, he can), kendisinden sonra gelen fiil yalın hâldedir ve “to” kullanılmaz.",
        table: {
          head: ["", "Yapı", "Örnek"],
          rows: [
            ["Olumlu", "özne + can + fiil", "I can swim."],
            ["Olumsuz", "özne + can't / cannot + fiil", "She can't drive."],
            ["Soru", "Can + özne + fiil?", "Can you cook?"],
            ["Kısa cevap", "Yes, I can. / No, I can't.", ""],
          ],
        },
        examples: [
          { en: "I can speak two languages.", tr: "İki dil konuşabilirim." },
          { en: "My son can ride a bike.", tr: "Oğlum bisiklet sürebiliyor." },
          { en: "She can't swim.", tr: "O yüzemez." },
          { en: "Can you play the guitar? — Yes, I can.", tr: "Gitar çalabilir misin? — Evet, çalabilirim." },
          { en: "Penguins can't fly.", tr: "Penguenler uçamaz." },
        ],
        tip: "can't ile cannot aynı anlamdadır. “cannot” bitişik yazılır; “can not” şeklinde ayrı yazılması yaygın değildir.",
      },
      {
        heading: "İzin istemek ve izin vermek",
        text: "can, izin istemek için de kullanılır. “Can I...?” kalıbı Türkçedeki “-ebilir miyim?” anlamına gelir. Daha kibar olmak için “Could I...?” veya “May I...?” de denebilir. İzin vermek için “You can...”, yasaklamak için “You can't...” kullanılır.",
        examples: [
          { en: "Can I sit here?", tr: "Buraya oturabilir miyim?" },
          { en: "Can I use your phone? — Sure.", tr: "Telefonunu kullanabilir miyim? — Tabii." },
          { en: "You can go home now.", tr: "Artık eve gidebilirsin." },
          { en: "You can't smoke here.", tr: "Burada sigara içemezsin." },
          { en: "May I come in?", tr: "İçeri girebilir miyim? (çok kibar)" },
        ],
      },
      {
        heading: "Rica etmek",
        text: "Birinden bir şey yapmasını rica etmek için “Can you...?” kullanılır. “Could you...?” biraz daha kibardır. Sonuna “please” eklemek her zaman iyi bir fikirdir.",
        examples: [
          { en: "Can you help me, please?", tr: "Bana yardım edebilir misin lütfen?" },
          { en: "Can you open the window?", tr: "Pencereyi açabilir misin?" },
          { en: "Could you speak more slowly, please?", tr: "Daha yavaş konuşabilir misiniz lütfen?" },
          { en: "Can you repeat that, please?", tr: "Tekrar eder misiniz lütfen?" },
        ],
        tip: "Seyahatte hayat kurtaran cümle: “Could you speak more slowly, please?”",
      },
      {
        heading: "can ve can't telaffuzu",
        text: "Olumlu cümlede can genelde vurgusuz ve kısa okunur (/kın/ gibi), arkasından gelen fiil vurgulanır: I can SWIM. Olumsuz can't ise vurgulu ve uzun okunur: I CAN'T swim. Amerikan İngilizcesinde /kænt/, İngiliz İngilizcesinde /kɑːnt/ şeklindedir.",
        examples: [
          { en: "I can DANCE.", tr: "Dans edebilirim. (can kısa, dance vurgulu)" },
          { en: "I CAN'T dance.", tr: "Dans edemem. (can't vurgulu)" },
          { en: "Yes, I CAN.", tr: "Evet, yapabilirim. (kısa cevapta can vurgulu)" },
        ],
      },
    ],
    mistakes: [
      { wrong: "She cans swim.", right: "She can swim.", note: "can tüm öznelerle aynıdır, -s almaz." },
      { wrong: "I can to speak English.", right: "I can speak English.", note: "can'den sonra to kullanılmaz." },
      { wrong: "He can drives.", right: "He can drive.", note: "can'den sonra fiil yalın hâlde gelir." },
      { wrong: "Do you can help me?", right: "Can you help me?", note: "can ile soru sorarken do kullanılmaz; can başa geçer." },
      { wrong: "I don't can swim.", right: "I can't swim.", note: "can'in olumsuzu can't / cannot'tur." },
    ],
    questions: [
      { type: "choice", prompt: "My sister ___ speak French.", options: ["can", "cans", "can to", "is can"], answer: "can", explanation: "can tüm öznelerle aynıdır." },
      { type: "choice", prompt: "I ___ swim. I'm afraid of water.", options: ["can", "can't", "don't can", "not can"], answer: "can't", explanation: "Olumsuz: can't." },
      { type: "choice", prompt: "___ I use your pen?", options: ["Do", "Can", "Am", "Does"], answer: "Can", explanation: "İzin istemek: Can I...?" },
      { type: "choice", prompt: "Can you drive? — Yes, I ___.", options: ["do", "can", "drive", "am"], answer: "can", explanation: "Can ile sorulan soruya can ile kısa cevap verilir." },
      { type: "choice", prompt: "Hangisi doğrudur?", options: ["He can plays the guitar.", "He can play the guitar.", "He cans play the guitar.", "He can to play the guitar."], answer: "He can play the guitar.", explanation: "can + yalın fiil." },
      { type: "choice", prompt: "Kibarca rica: “___ you speak more slowly, please?”", options: ["Could", "Do", "Are", "Must"], answer: "Could", explanation: "Could you...? kibar bir rica kalıbıdır." },
      { type: "fill", prompt: "Penguins ___ fly. (olumsuz)", answers: ["can't", "cannot"], tr: "Penguenler uçamaz.", explanation: "Olumsuz: can't / cannot." },
      { type: "fill", prompt: "___ you help me with my bags?", answers: ["Can", "Could"], tr: "Çantalarımı taşımama yardım edebilir misin?", explanation: "Rica: Can / Could you...?" },
      { type: "fill", prompt: "You ___ smoke here. It's a hospital. (yasak)", answers: ["can't", "cannot"], tr: "Burada sigara içemezsin. Burası hastane.", explanation: "Yasak bildirmek için can't kullanılır." },
      { type: "order", prompt: "Buraya oturabilir miyim?", words: ["Can", "I", "sit", "here?"], explanation: "İzin: Can I + fiil?" },
      { type: "order", prompt: "O (kadın) çok iyi yemek yapabilir.", words: ["She", "can", "cook", "very", "well"], explanation: "Özne + can + yalın fiil + zarf." },
      { type: "order", prompt: "Bana yardım edebilir misin lütfen?", words: ["Can", "you", "help", "me,", "please?"], explanation: "Rica: Can you + fiil?" },
    ],
  },
]

export default A1_2
