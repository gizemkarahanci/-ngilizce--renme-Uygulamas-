import type { GrammarTopic } from '../../types'

const B1_4: GrammarTopic[] = [
  // ───────────── Question Tags ─────────────
  {
    id: "question-tags",
    level: "B1",
    title: "Onay Soruları (Question Tags)",
    titleEn: "Question Tags",
    summary: "Cümlenin sonuna eklenen “isn't it?, don't you?” gibi kısa sorularla onay ister ya da sohbeti sürdürürüz; Türkçedeki “değil mi?” gibidir.",
    keyPoints: [
      "Olumlu cümle + olumsuz tag: It's cold, isn't it?",
      "Olumsuz cümle + olumlu tag: You don't smoke, do you?",
      "Tag'de cümledeki yardımcı fiil kullanılır; yoksa do / does / did.",
      "Tag'de özne her zaman zamirdir: Ali is here, isn't he?",
      "Özel durumlar: I am → aren't I?, Let's → shall we?",
    ],
    sections: [
      {
        heading: "Temel kural",
        text: "Türkçede her cümlenin sonuna “değil mi?” ekleyebiliriz. İngilizcede ise tag, cümlenin yardımcı fiiline ve öznesine göre değişir. Olumlu cümleye olumsuz tag, olumsuz cümleye olumlu tag eklenir.",
        table: {
          head: ["Cümle", "Tag", "Türkçe"],
          rows: [
            ["It's hot today,", "isn't it?", "Bugün sıcak, değil mi?"],
            ["You aren't tired,", "are you?", "Yorgun değilsin, değil mi?"],
            ["She can swim,", "can't she?", "Yüzebiliyor, değil mi?"],
            ["They won't be late,", "will they?", "Geç kalmazlar, değil mi?"],
            ["You've finished,", "haven't you?", "Bitirdin, değil mi?"],
          ],
        },
        examples: [
          { en: "You're a teacher, aren't you?", tr: "Öğretmensin, değil mi?" },
          { en: "He isn't married, is he?", tr: "Evli değil, değil mi?" },
          { en: "We can park here, can't we?", tr: "Buraya park edebiliriz, değil mi?" },
          { en: "You haven't seen my glasses, have you?", tr: "Gözlüğümü görmedin, değil mi?" },
        ],
      },
      {
        heading: "Yardımcı fiil yoksa: do / does / did",
        text: "Present Simple ve Past Simple olumlu cümlelerde görünür bir yardımcı fiil yoktur. Bu durumda tag'de do / does / did kullanılır.",
        table: {
          head: ["Cümle", "Tag"],
          rows: [
            ["You live in Izmir,", "don't you?"],
            ["She works here,", "doesn't she?"],
            ["They called you,", "didn't they?"],
            ["He doesn't eat meat,", "does he?"],
          ],
        },
        examples: [
          { en: "You like coffee, don't you?", tr: "Kahve seversin, değil mi?" },
          { en: "Your brother plays football, doesn't he?", tr: "Kardeşin futbol oynuyor, değil mi?" },
          { en: "You went to the party, didn't you?", tr: "Partiye gittin, değil mi?" },
          { en: "She didn't call, did she?", tr: "Aramadı, değil mi?" },
        ],
        tip: "Tag'deki özne her zaman zamirdir: “Your mother is a doctor, isn't she?” (isn't your mother değil).",
      },
      {
        heading: "Özel durumlar",
        text: "Bazı kalıplar kuralın dışındadır ve ezberlenmelidir.",
        table: {
          head: ["Cümle", "Tag", "Not"],
          rows: [
            ["I'm right,", "aren't I?", "amn't I diye bir şey yok"],
            ["Let's go,", "shall we?", "öneri"],
            ["Open the window,", "will you?", "rica / emir"],
            ["There's a problem,", "isn't there?", "there tag'de kalır"],
            ["Nobody called,", "did they?", "nobody olumsuz anlamlı; tag olumlu"],
          ],
        },
        examples: [
          { en: "I'm late, aren't I?", tr: "Geç kaldım, değil mi?" },
          { en: "Let's have a break, shall we?", tr: "Biraz mola verelim, olur mu?" },
          { en: "There isn't any milk, is there?", tr: "Hiç süt yok, değil mi?" },
          { en: "Pass me the salt, will you?", tr: "Tuzu uzatır mısın?" },
        ],
      },
      {
        heading: "Tonlama ve kısa cevaplar",
        text: "Tag'in sonunda ses düşerse (↘) aslında soru sormuyor, sadece onay bekliyoruzdur. Ses yükselirse (↗) gerçekten emin değilizdir ve bilgi isteriz. Cevap verirken gerçeğe göre Yes / No deriz; tag'in olumlu ya da olumsuz olması önemli değildir.",
        examples: [
          { en: "It's a beautiful day, isn't it? ↘ — Yes, it is.", tr: "Ne güzel bir gün, değil mi? — Evet, öyle." },
          { en: "You don't eat meat, do you? — No, I don't.", tr: "Et yemiyorsun, değil mi? — Hayır, yemiyorum." },
          { en: "You don't eat meat, do you? — Yes, I do.", tr: "Et yemiyorsun, değil mi? — Hayır, yiyorum." },
        ],
        tip: "Türkçede “Et yemiyorsun, değil mi?” sorusuna “Evet (yemiyorum)” deriz. İngilizcede “No, I don't.” denir; Yes / No gerçeği gösterir.",
      },
    ],
    mistakes: [
      { wrong: "You are from Ankara, isn't it?", right: "You are from Ankara, aren't you?", note: "Tag her zaman cümlenin öznesine ve fiiline uyar; her yerde “isn't it” kullanılmaz." },
      { wrong: "She likes tea, isn't she?", right: "She likes tea, doesn't she?", note: "Present Simple'da tag için does kullanılır." },
      { wrong: "I'm late, amn't I?", right: "I'm late, aren't I?", note: "I am için tag “aren't I?” olur." },
      { wrong: "Ahmet is your cousin, isn't Ahmet?", right: "Ahmet is your cousin, isn't he?", note: "Tag'de isim değil zamir kullanılır." },
      { wrong: "You didn't go, didn't you?", right: "You didn't go, did you?", note: "Olumsuz cümleye olumlu tag gelir." },
    ],
    questions: [
      { type: "choice", prompt: "It's very cold today, ___?", options: ["is it", "isn't it", "doesn't it", "it is"], answer: "isn't it", explanation: "Olumlu cümle (is) + olumsuz tag: isn't it?" },
      { type: "choice", prompt: "You don't like horror films, ___?", options: ["don't you", "do you", "are you", "like you"], answer: "do you", explanation: "Olumsuz cümle + olumlu tag: do you?" },
      { type: "choice", prompt: "Elif speaks French, ___?", options: ["doesn't she", "isn't she", "don't she", "does she"], answer: "doesn't she", explanation: "Present Simple, she: doesn't she?" },
      { type: "choice", prompt: "I'm on the list, ___?", options: ["amn't I", "aren't I", "am I not", "isn't I"], answer: "aren't I", explanation: "I am → aren't I?" },
      { type: "choice", prompt: "Let's order a pizza, ___?", options: ["will we", "shall we", "don't we", "let we"], answer: "shall we", explanation: "Let's ile tag: shall we?" },
      { type: "choice", prompt: "They went to Bodrum last year, ___?", options: ["didn't they", "weren't they", "don't they", "did they"], answer: "didn't they", explanation: "Past Simple olumlu: didn't they?" },
      { type: "fill", prompt: "You've met my sister, ___ you?", answers: ["haven't", "have not"], tr: "Kız kardeşimle tanıştın, değil mi?", explanation: "Yardımcı fiil have, olumlu cümle: haven't you?" },
      { type: "fill", prompt: "He can't drive, ___ he?", answers: ["can"], tr: "Araba kullanamıyor, değil mi?", explanation: "Olumsuz cümle (can't): olumlu tag can he?" },
      { type: "fill", prompt: "There's a bank near here, ___ there?", answers: ["isn't", "is not"], tr: "Buraya yakın bir banka var, değil mi?", explanation: "There is + olumsuz tag: isn't there?" },
      { type: "order", prompt: "Yarın geliyorsun, değil mi?", words: ["You're", "coming", "tomorrow", "aren't", "you"], explanation: "are + olumsuz tag: aren't you?" },
      { type: "order", prompt: "Kapıyı kilitlemedin, değil mi?", words: ["You", "didn't", "lock", "the", "door", "did", "you"], explanation: "Olumsuz Past Simple + olumlu tag: did you?" },
      { type: "order", prompt: "Bu film harikaydı, değil mi?", words: ["This", "film", "was", "great", "wasn't", "it"], explanation: "was + olumsuz tag: wasn't it?" },
    ],
  },

  // ───────────── Indirect Questions ─────────────
  {
    id: "indirect-questions",
    level: "B1",
    title: "Dolaylı Sorular (Kibar Soru Sorma)",
    titleEn: "Indirect Questions (Could you tell me where...?)",
    summary: "Daha kibar soru sormak için “Could you tell me..., Do you know...” gibi kalıplarla başlar ve sorunun geri kalanını düz cümle sırasıyla söyleriz.",
    keyPoints: [
      "Kalıp: Could you tell me / Do you know / I wonder + soru kelimesi + özne + fiil.",
      "Dolaylı soruda devrik yapı yoktur: where the station is (where is the station değil).",
      "do / does / did kullanılmaz: what time the film starts.",
      "Evet/hayır soruları if veya whether ile: Do you know if the shop is open?",
      "I wonder / I don't know ile başlayan cümleler soru işareti almaz.",
    ],
    sections: [
      {
        heading: "Neden dolaylı soru?",
        text: "Yabancı birine veya resmi bir ortamda doğrudan “Where is the station?” demek biraz sert gelebilir. “Could you tell me where the station is?” çok daha kibardır. Türkçede de “İstasyon nerede?” yerine “İstasyonun nerede olduğunu söyleyebilir misiniz?” demek gibidir.",
        table: {
          head: ["Doğrudan soru", "Dolaylı soru"],
          rows: [
            ["Where is the station?", "Could you tell me where the station is?"],
            ["What time does the bank open?", "Do you know what time the bank opens?"],
            ["How much is this?", "Can you tell me how much this is?"],
            ["Is the museum open today?", "Do you know if the museum is open today?"],
          ],
        },
        examples: [
          { en: "Excuse me, could you tell me where the toilets are?", tr: "Affedersiniz, tuvaletlerin nerede olduğunu söyleyebilir misiniz?" },
          { en: "Do you know what time it is?", tr: "Saatin kaç olduğunu biliyor musunuz?" },
          { en: "Can you tell me how I can get to Taksim?", tr: "Taksim'e nasıl gidebileceğimi söyleyebilir misiniz?" },
        ],
      },
      {
        heading: "Kelime sırası: soru değil, düz cümle",
        text: "Dolaylı sorularda soru kelimesinden sonra düz cümle sırası kullanılır: özne + fiil. Yani be ve modal fiiller özneden sonra gelir, do / does / did tamamen kaybolur ve fiil gerekli zaman ekini (-s, -ed) alır.",
        table: {
          head: ["Doğrudan", "Dolaylı"],
          rows: [
            ["Where does she live?", "Do you know where she lives?"],
            ["When did they arrive?", "Do you know when they arrived?"],
            ["What can I do?", "Could you tell me what I can do?"],
            ["Why is he angry?", "I wonder why he is angry."],
          ],
        },
        examples: [
          { en: "Do you know where Ayşe works?", tr: "Ayşe'nin nerede çalıştığını biliyor musun?" },
          { en: "Could you tell me when the next bus leaves?", tr: "Bir sonraki otobüsün ne zaman kalktığını söyleyebilir misiniz?" },
          { en: "I'd like to know how much the tickets cost.", tr: "Biletlerin ne kadar olduğunu öğrenmek istiyorum." },
          { en: "Do you remember where we parked the car?", tr: "Arabayı nereye park ettiğimizi hatırlıyor musun?" },
        ],
        tip: "Türkçede de dolaylı soruda soru yapısı kaybolur: “Nerede?” → “nerede olduğunu”. İngilizcede de “where is it?” → “where it is”.",
      },
      {
        heading: "Evet / hayır soruları: if / whether",
        text: "Soru kelimesi olmayan (evet / hayır) sorularda dolaylı soru “if” ya da “whether” ile kurulur. Anlamı Türkçedeki “-ıp -madığını” yapısıdır.",
        examples: [
          { en: "Do you know if the pharmacy is open?", tr: "Eczanenin açık olup olmadığını biliyor musun?" },
          { en: "Could you tell me whether breakfast is included?", tr: "Kahvaltının dahil olup olmadığını söyleyebilir misiniz?" },
          { en: "I wonder if she got my message.", tr: "Mesajımı alıp almadığını merak ediyorum." },
          { en: "Can you check if there are any seats left?", tr: "Hiç boş yer kalıp kalmadığına bakabilir misiniz?" },
        ],
        tip: "“whether” biraz daha resmidir ve “or not” ile kullanılabilir: “I don't know whether or not he's coming.” Günlük konuşmada “if” daha yaygındır.",
      },
      {
        heading: "Diğer kalıplar ve noktalama",
        text: "Dolaylı soru sadece Could you tell me ile başlamaz. Do you have any idea, I wonder, I'm not sure, I'd like to know gibi kalıplar da kullanılır. Kalıp bir soruysa sonunda soru işareti olur; düz cümleyse (I wonder, I don't know) nokta konur.",
        examples: [
          { en: "Do you have any idea why he left?", tr: "Neden gittiğine dair bir fikrin var mı?" },
          { en: "I don't know what she wants.", tr: "Ne istediğini bilmiyorum." },
          { en: "I'm not sure whether I locked the door.", tr: "Kapıyı kilitleyip kilitlemediğimden emin değilim." },
        ],
      },
    ],
    mistakes: [
      { wrong: "Could you tell me where is the post office?", right: "Could you tell me where the post office is?", note: "Dolaylı soruda özne fiilden önce gelir." },
      { wrong: "Do you know what time does the film start?", right: "Do you know what time the film starts?", note: "Dolaylı soruda does kullanılmaz; fiil -s alır." },
      { wrong: "Do you know is he at home?", right: "Do you know if he is at home?", note: "Evet/hayır sorularında if veya whether gerekir." },
      { wrong: "I wonder where did she go?", right: "I wonder where she went.", note: "did kalkar, fiil geçmiş hale gelir; I wonder cümlesi soru işareti almaz." },
    ],
    questions: [
      { type: "choice", prompt: "Could you tell me where ___?", options: ["is the bank", "the bank is", "does the bank", "the bank does be"], answer: "the bank is", explanation: "Dolaylı soru: özne + fiil (the bank is)." },
      { type: "choice", prompt: "Do you know what time ___?", options: ["does the shop close", "the shop closes", "the shop close", "closes the shop"], answer: "the shop closes", explanation: "does kalkar, fiil -s alır." },
      { type: "choice", prompt: "Do you know ___ the train is on time?", options: ["that", "if", "what", "does"], answer: "if", explanation: "Evet/hayır sorusu: if." },
      { type: "choice", prompt: "I wonder why ___ so early.", options: ["did he leave", "he left", "he did leave", "left he"], answer: "he left", explanation: "did kalkar, fiil V2 olur: he left." },
      { type: "choice", prompt: "Hangisi doğrudur?", options: ["Can you tell me how much does it cost?", "Can you tell me how much it costs?", "Can you tell me how much costs it?", "Can you tell me how much is it cost?"], answer: "Can you tell me how much it costs?", explanation: "Özne + fiil sırası: it costs." },
      { type: "choice", prompt: "Do you have any idea ___?", options: ["where are my keys", "where my keys are", "where do my keys", "my keys where are"], answer: "where my keys are", explanation: "Dolaylı soru: where + özne + fiil." },
      { type: "fill", prompt: "Do you know where Mehmet ___? (live)", answers: ["lives"], tr: "Mehmet’in nerede yaşadığını biliyor musun?", form: true, explanation: "Present Simple, he: lives (does kullanılmaz)." },
      { type: "fill", prompt: "Could you tell me ___ breakfast is included?", answers: ["if", "whether"], tr: "Kahvaltının dahil olup olmadığını söyler misiniz?", explanation: "Evet/hayır sorusu: if / whether." },
      { type: "fill", prompt: "I don't remember what time the meeting ___. (start, geçmiş)", answers: ["started"], tr: "Toplantının saat kaçta başladığını hatırlamıyorum.", form: true, explanation: "did kalkar, fiil geçmiş: started." },
      { type: "order", prompt: "En yakın hastanenin nerede olduğunu söyleyebilir misiniz?", words: ["Could", "you", "tell", "me", "where", "the", "nearest", "hospital", "is"], explanation: "where + özne + is." },
      { type: "order", prompt: "Onun ne istediğini biliyor musun?", words: ["Do", "you", "know", "what", "she", "wants"], explanation: "what + özne + fiil (wants)." },
      { type: "order", prompt: "Müzenin açık olup olmadığını merak ediyorum.", words: ["I", "wonder", "if", "the", "museum", "is", "open"], explanation: "I wonder + if + özne + fiil." },
    ],
  },

  // ───────────── So / Such ─────────────
  {
    id: "so-such",
    level: "B1",
    title: "So ve Such (O kadar ... ki)",
    titleEn: "So / Such (so...that)",
    summary: "Bir özelliği vurgulamak için sıfat ve zarflarla “so”, isim öbekleriyle “such” kullanırız; “that” ile sonucu ekleriz.",
    keyPoints: [
      "so + sıfat / zarf: so tired, so quickly.",
      "such + (a/an) + sıfat + isim: such a nice day, such good friends.",
      "so ... that / such ... that = o kadar ... ki ...",
      "so much / so many + isim: so much time, so many people.",
      "Sayılamayan ve çoğul isimlerle such'tan sonra a/an yoktur.",
    ],
    sections: [
      {
        heading: "so + sıfat / zarf",
        text: "“so”, Türkçedeki “çok, o kadar, öyle” anlamında bir sıfatı ya da zarfı güçlendirir. Arkasından isim gelmez; sadece sıfat veya zarf gelir.",
        examples: [
          { en: "I'm so tired today.", tr: "Bugün çok yorgunum." },
          { en: "The film was so boring.", tr: "Film çok sıkıcıydı." },
          { en: "She speaks so fast!", tr: "O kadar hızlı konuşuyor ki!" },
          { en: "Why are you so angry?", tr: "Neden bu kadar kızgınsın?" },
        ],
      },
      {
        heading: "such + (a/an) + sıfat + isim",
        text: "“such” bir isim öbeğini güçlendirir. Tekil sayılabilen isimlerde “such a / such an” kullanılır. Çoğul ve sayılamayan isimlerde a/an kullanılmaz.",
        table: {
          head: ["İsim türü", "Yapı", "Örnek"],
          rows: [
            ["Tekil sayılabilen", "such a / an + (sıfat) + isim", "such a beautiful city"],
            ["Çoğul", "such + (sıfat) + isim", "such nice people"],
            ["Sayılamayan", "such + (sıfat) + isim", "such terrible weather"],
          ],
        },
        examples: [
          { en: "It was such a lovely day.", tr: "Çok güzel bir gündü." },
          { en: "They are such good friends.", tr: "Onlar çok iyi arkadaşlar." },
          { en: "We had such bad weather in Rize.", tr: "Rize'de çok kötü hava vardı." },
          { en: "He's such an interesting person.", tr: "O çok ilginç bir insan." },
        ],
        tip: "Sıra çok önemli: “such a nice day” (a such nice day değil). Aynı anlamı so ile de verebilirsiniz: “The day was so nice.”",
      },
      {
        heading: "so / such ... that: o kadar ... ki",
        text: "Bir durumun sonucunu söylemek için cümleyi “that” ile devam ettiririz. Türkçedeki “o kadar ... ki ...” yapısının karşılığıdır. Günlük konuşmada “that” sıklıkla atılır.",
        table: {
          head: ["Yapı", "Örnek"],
          rows: [
            ["so + sıfat + that", "It was so hot that we stayed inside."],
            ["such + a + sıfat + isim + that", "It was such a hot day that we stayed inside."],
          ],
        },
        examples: [
          { en: "The coffee was so hot that I couldn't drink it.", tr: "Kahve o kadar sıcaktı ki içemedim." },
          { en: "It was such a good film that I watched it twice.", tr: "O kadar iyi bir filmdi ki iki kez izledim." },
          { en: "She was so tired (that) she fell asleep on the sofa.", tr: "O kadar yorgundu ki kanepede uyuyakaldı." },
          { en: "They were such nice people that we invited them to dinner.", tr: "O kadar iyi insanlardı ki onları yemeğe davet ettik." },
        ],
      },
      {
        heading: "so much / so many / so few / so little",
        text: "Miktar bildiren kelimelerle (much, many, few, little) “so” kullanılır, “such” kullanılmaz. Burada isimden önce gelse bile so tercih edilir.",
        examples: [
          { en: "There were so many people that we couldn't get in.", tr: "O kadar çok insan vardı ki içeri giremedik." },
          { en: "I've got so much work to do.", tr: "Yapacak o kadar çok işim var ki." },
          { en: "So few students came that the class was cancelled.", tr: "O kadar az öğrenci geldi ki ders iptal edildi." },
        ],
        tip: "“such a lot of” ise doğrudur: “There were such a lot of people.” = “There were so many people.”",
      },
    ],
    mistakes: [
      { wrong: "It was so a nice day.", right: "It was such a nice day.", note: "İsim öbeğinden önce such kullanılır." },
      { wrong: "She is such kind.", right: "She is so kind.", note: "Tek başına sıfatla so kullanılır." },
      { wrong: "They are such a nice people.", right: "They are such nice people.", note: "Çoğul isimlerle a/an kullanılmaz." },
      { wrong: "There were such many cars.", right: "There were so many cars.", note: "many / much ile so kullanılır." },
      { wrong: "It was a such good idea.", right: "It was such a good idea.", note: "Sıra: such + a + sıfat + isim." },
    ],
    questions: [
      { type: "choice", prompt: "The test was ___ difficult that nobody passed.", options: ["so", "such", "such a", "very"], answer: "so", explanation: "Sıfat + that: so." },
      { type: "choice", prompt: "It was ___ beautiful wedding.", options: ["so", "such", "such a", "so a"], answer: "such a", explanation: "Tekil sayılabilen isim öbeği: such a." },
      { type: "choice", prompt: "They are ___ friendly people.", options: ["so", "such", "such a", "so much"], answer: "such", explanation: "Çoğul isim: such (a yok)." },
      { type: "choice", prompt: "There were ___ people at the concert that I couldn't see the stage.", options: ["such many", "so many", "so much", "such much"], answer: "so many", explanation: "Sayılabilen çoğul + miktar: so many." },
      { type: "choice", prompt: "Hangisi doğrudur?", options: ["We had such a fun.", "We had so fun time.", "We had such fun.", "We had a such fun."], answer: "We had such fun.", explanation: "fun sayılamaz: such fun (a yok)." },
      { type: "choice", prompt: "I've never seen ___ an amazing view.", options: ["so", "such", "very", "too"], answer: "such", explanation: "an amazing view isim öbeği: such an." },
      { type: "fill", prompt: "He drove ___ fast that the police stopped him.", answers: ["so"], tr: "O kadar hızlı sürdü ki polis onu durdurdu.", explanation: "Zarf (fast) + that: so." },
      { type: "fill", prompt: "It was ___ a long journey that we were exhausted.", answers: ["such"], tr: "O kadar uzun bir yolculuktu ki çok yorulduk.", explanation: "such + a + sıfat + isim." },
      { type: "fill", prompt: "I have ___ much homework that I can't go out.", answers: ["so"], tr: "O kadar çok ödevim var ki dışarı çıkamıyorum.", explanation: "much ile so." },
      { type: "order", prompt: "O kadar yorgundum ki erken yattım.", words: ["I", "was", "so", "tired", "that", "I", "went", "to", "bed", "early"], explanation: "so + sıfat + that + sonuç." },
      { type: "order", prompt: "Çok güzel bir evleri var.", words: ["They", "have", "such", "a", "beautiful", "house"], explanation: "such + a + sıfat + isim." },
      { type: "order", prompt: "Bu kadar çok param yok.", words: ["I", "don't", "have", "so", "much", "money"], explanation: "Sayılamaz miktar: so much." },
    ],
  },

  // ───────────── Phrasal Verbs ─────────────
  {
    id: "phrasal-verbs",
    level: "B1",
    title: "Öbek Fiiller (Phrasal Verbs)",
    titleEn: "Phrasal Verbs: structure & separability",
    summary: "Phrasal verb, bir fiil ile up, out, off gibi bir parçacığın birleşerek çoğu zaman yeni bir anlam oluşturmasıdır; bazıları ayrılabilir, bazıları ayrılamaz.",
    keyPoints: [
      "Fiil + parçacık (up, down, out, off, on, in, back...) = yeni anlam.",
      "Nesnesiz olanlar: get up, wake up, grow up, break down.",
      "Ayrılabilenler: turn off the light / turn the light off.",
      "Nesne zamirse (it, them, him) mutlaka araya girer: turn it off.",
      "Ayrılamayanlar: look after the baby, get on the bus.",
    ],
    sections: [
      {
        heading: "Phrasal verb nedir?",
        text: "Phrasal verb, bir fiil ile bir parçacığın (up, down, out, off, on, in, away, back) birleşimidir. Anlamı bazen tahmin edilebilir (sit down = oturmak), bazen tamamen farklıdır (give up = vazgeçmek). Bu yüzden her birini kelime gibi anlamıyla birlikte öğrenmek gerekir. Günlük İngilizcede çok sık kullanılırlar.",
        table: {
          head: ["Phrasal verb", "Anlam", "Örnek"],
          rows: [
            ["get up", "kalkmak (yataktan)", "I get up at seven."],
            ["give up", "vazgeçmek, bırakmak", "Don't give up!"],
            ["look for", "aramak", "I'm looking for my keys."],
            ["find out", "öğrenmek, keşfetmek", "I found out the truth."],
            ["turn on / off", "açmak / kapatmak (cihaz)", "Turn off the TV."],
            ["put on / take off", "giymek / çıkarmak", "Put on your coat."],
          ],
        },
        examples: [
          { en: "What time do you usually get up?", tr: "Genelde saat kaçta kalkarsın?" },
          { en: "He gave up smoking last year.", tr: "Geçen yıl sigarayı bıraktı." },
          { en: "I need to find out the price.", tr: "Fiyatı öğrenmem lazım." },
          { en: "Could you turn down the music?", tr: "Müziğin sesini kısabilir misin?" },
        ],
      },
      {
        heading: "Nesnesiz phrasal verbs",
        text: "Bazı phrasal verb'ler nesne almaz. Bunlarda fiil ve parçacık hep yan yanadır.",
        examples: [
          { en: "I woke up at 6 this morning.", tr: "Bu sabah 6'da uyandım." },
          { en: "Our car broke down on the motorway.", tr: "Arabamız otoyolda bozuldu." },
          { en: "She grew up in a small village.", tr: "Küçük bir köyde büyüdü." },
          { en: "Hurry up! We're late.", tr: "Acele et! Geç kaldık." },
          { en: "The plane took off on time.", tr: "Uçak zamanında kalktı." },
        ],
      },
      {
        heading: "Ayrılabilen phrasal verbs",
        text: "Nesne alan phrasal verb'lerin çoğu ayrılabilir: nesne parçacıktan sonra ya da fiil ile parçacığın arasına gelebilir. ANCAK nesne bir zamirse (it, them, him, her, me) mutlaka araya girmelidir.",
        table: {
          head: ["Nesne isim (iki sıra da doğru)", "Nesne zamir (tek sıra)"],
          rows: [
            ["Turn off the light. / Turn the light off.", "Turn it off. (Turn off it ✗)"],
            ["Put on your jacket. / Put your jacket on.", "Put it on."],
            ["Pick up the kids. / Pick the kids up.", "Pick them up."],
            ["Fill in the form. / Fill the form in.", "Fill it in."],
          ],
        },
        examples: [
          { en: "Can you pick me up at the airport?", tr: "Beni havalimanından alabilir misin?" },
          { en: "Take your shoes off, please.", tr: "Ayakkabılarını çıkar lütfen." },
          { en: "I wrote his number down. / I wrote it down.", tr: "Numarasını not ettim. / Onu not ettim." },
          { en: "This music is too loud. Turn it down!", tr: "Bu müzik çok yüksek. Sesini kıs!" },
        ],
        tip: "Altın kural: zamir ortada! turn it off, pick them up, put it on.",
      },
      {
        heading: "Ayrılamayan phrasal verbs",
        text: "Bazı phrasal verb'lerde nesne her zaman en sona gelir; zamir olsa bile araya giremez. Bunlar çoğunlukla fiil + edat birleşimleridir.",
        table: {
          head: ["Phrasal verb", "Anlam", "Örnek"],
          rows: [
            ["look after", "bakmak, ilgilenmek", "She looks after her mother."],
            ["look for", "aramak", "I'm looking for it."],
            ["get on / off", "binmek / inmek (otobüs, tren)", "Get on the bus."],
            ["run into", "rastlamak", "I ran into Ali yesterday."],
            ["come across", "tesadüfen bulmak", "I came across an old photo."],
          ],
        },
        examples: [
          { en: "Who looks after your children?", tr: "Çocuklarına kim bakıyor?" },
          { en: "I'm looking for my phone. Have you seen it?", tr: "Telefonumu arıyorum. Gördün mü?" },
          { en: "We got off the train in Eskişehir.", tr: "Eskişehir'de trenden indik." },
          { en: "I ran into an old friend at the mall.", tr: "AVM'de eski bir arkadaşıma rastladım." },
        ],
        tip: "Bir phrasal verb'ün ayrılıp ayrılmadığını sözlükten kontrol edin: sözlüklerde “turn sth off” (ayrılabilir) ve “look after sb” (ayrılamaz) şeklinde gösterilir.",
      },
      {
        heading: "Üç parçalı phrasal verbs",
        text: "Bazı phrasal verb'ler iki parçacık alır. Bunlar ayrılamaz; nesne her zaman sona gelir.",
        examples: [
          { en: "I'm looking forward to the holiday.", tr: "Tatili dört gözle bekliyorum." },
          { en: "I can't put up with this noise any more.", tr: "Bu gürültüye artık katlanamıyorum." },
          { en: "We've run out of sugar.", tr: "Şekerimiz bitti." },
          { en: "Slow down! I can't keep up with you.", tr: "Yavaşla! Sana yetişemiyorum." },
        ],
      },
    ],
    mistakes: [
      { wrong: "Turn off it, please.", right: "Turn it off, please.", note: "Nesne zamirse fiil ile parçacığın arasına girer." },
      { wrong: "Can you look the baby after?", right: "Can you look after the baby?", note: "look after ayrılamaz." },
      { wrong: "I'm searching my keys.", right: "I'm looking for my keys.", note: "“Aramak” anlamında en doğal ifade look for'dur; search ise “search for” veya bir yerin aranması için kullanılır." },
      { wrong: "Put on it.", right: "Put it on.", note: "Zamir ortaya gelir." },
      { wrong: "I'm looking forward to see you.", right: "I'm looking forward to seeing you.", note: "look forward to'dan sonra -ing gelir." },
    ],
    questions: [
      { type: "choice", prompt: "It's cold outside. ___ your coat.", options: ["Put on", "Put off", "Take on", "Get on"], answer: "Put on", explanation: "Giymek: put on." },
      { type: "choice", prompt: "The TV is too loud. Can you ___?", options: ["turn down it", "turn it down", "turn it", "down turn it"], answer: "turn it down", explanation: "Zamir (it) ortaya girer: turn it down." },
      { type: "choice", prompt: "I'm ___ my glasses. Have you seen them?", options: ["looking after", "looking for", "looking up", "looking out"], answer: "looking for", explanation: "Aramak: look for." },
      { type: "choice", prompt: "Hangisi YANLIŞTIR?", options: ["Pick up the kids.", "Pick the kids up.", "Pick them up.", "Pick up them."], answer: "Pick up them.", explanation: "Zamir ortaya girmeli: pick them up." },
      { type: "choice", prompt: "Our car ___ on the way to Ankara.", options: ["broke up", "broke down", "broke out", "broke off"], answer: "broke down", explanation: "Arabanın bozulması: break down." },
      { type: "choice", prompt: "Don't ___! You can do it.", options: ["give up", "give in up", "give away", "give back"], answer: "give up", explanation: "Vazgeçmek: give up." },
      { type: "fill", prompt: "We've run ___ of milk. Can you buy some?", answers: ["out"], tr: "Sütümüz bitti. Biraz alabilir misin?", explanation: "Bitmek, tükenmek: run out of." },
      { type: "fill", prompt: "Please fill ___ this form.", answers: ["in", "out"], tr: "Lütfen bu formu doldurun.", explanation: "Form doldurmak: fill in (İngiliz) / fill out (Amerikan)." },
      { type: "fill", prompt: "I grew ___ in Trabzon.", answers: ["up"], tr: "Trabzon’da büyüdüm.", explanation: "Büyümek: grow up." },
      { type: "order", prompt: "Işıkları kapat lütfen.", words: ["Turn", "the", "lights", "off", "please"], explanation: "Ayrılabilen phrasal verb: turn the lights off." },
      { type: "order", prompt: "Kız kardeşime kim bakacak?", words: ["Who", "will", "look", "after", "my", "sister"], explanation: "look after ayrılamaz; nesne sona gelir." },
      { type: "order", prompt: "Onu yere koy.", words: ["Put", "it", "down"], explanation: "Zamir ortada: put it down." },
    ],
  },

  // ───────────── Reported Speech Intro ─────────────
  {
    id: "reported-speech-intro",
    level: "B1",
    title: "Dolaylı Anlatım: Söylenenleri Aktarma",
    titleEn: "Reported Speech: statements (say / tell)",
    summary: "Birinin söylediğini aktarırken genellikle zamanı bir derece geçmişe kaydırırız ve say / tell fiillerini doğru kullanırız.",
    keyPoints: [
      "say + (that) + cümle: She said (that) she was tired.",
      "tell + kişi + (that) + cümle: She told me (that) she was tired.",
      "Zaman bir adım geriye kayar: am → was, will → would, can → could.",
      "Zamirler ve zaman/yer ifadeleri değişir: I → he/she, tomorrow → the next day.",
      "Söylenen hâlâ doğruysa zaman değişmeyebilir.",
    ],
    sections: [
      {
        heading: "say mi, tell mi?",
        text: "İkisi de “söylemek” demektir ama yapıları farklıdır. “tell” her zaman kime söylendiğini (nesne) ister: tell me, tell him. “say” ise doğrudan kişi almaz; kişi belirtilecekse “say to someone” denir.",
        table: {
          head: ["Fiil", "Yapı", "Örnek"],
          rows: [
            ["say", "say (that) ...", "He said that he was hungry."],
            ["say", "say something to someone", "He said hello to me."],
            ["tell", "tell + kişi + (that) ...", "He told me that he was hungry."],
          ],
        },
        examples: [
          { en: "She said she was busy.", tr: "Meşgul olduğunu söyledi." },
          { en: "She told me she was busy.", tr: "Bana meşgul olduğunu söyledi." },
          { en: "What did he say to you?", tr: "Sana ne dedi?" },
          { en: "Tell me the truth.", tr: "Bana gerçeği söyle." },
        ],
        tip: "“He said me” yanlıştır. Ya “He told me” ya da “He said to me” deyin.",
      },
      {
        heading: "Zaman kayması (backshift)",
        text: "Söylenen cümle geçmişte söylendiği için (said, told) aktarılan cümlenin zamanı genellikle bir adım geçmişe kayar. Türkçede “geleceğini söyledi” derken böyle bir değişiklik yapmayız, bu yüzden bu kural Türkler için yenidir.",
        table: {
          head: ["Doğrudan söz", "Dolaylı anlatım"],
          rows: [
            ["Present Simple: “I live in Izmir.”", "Past Simple: He said he lived in Izmir."],
            ["Present Continuous: “I'm working.”", "Past Continuous: She said she was working."],
            ["Past Simple: “I saw the film.”", "Past Perfect: He said he had seen the film."],
            ["Present Perfect: “I've finished.”", "Past Perfect: She said she had finished."],
            ["will: “I'll call you.”", "would: He said he would call me."],
            ["can: “I can swim.”", "could: She said she could swim."],
          ],
        },
        examples: [
          { en: "“I'm tired.” → He said he was tired.", tr: "“Yorgunum.” → Yorgun olduğunu söyledi." },
          { en: "“We'll be late.” → They said they would be late.", tr: "“Geç kalacağız.” → Geç kalacaklarını söylediler." },
          { en: "“I can't come.” → She told me she couldn't come.", tr: "“Gelemem.” → Bana gelemeyeceğini söyledi." },
          { en: "“I lost my phone.” → He said he had lost his phone.", tr: "“Telefonumu kaybettim.” → Telefonunu kaybettiğini söyledi." },
        ],
      },
      {
        heading: "Zamirler, zaman ve yer ifadeleri",
        text: "Konuşan kişi değiştiği için zamirler de değişir (I → he/she, my → his/her). Ayrıca söz başka bir zamanda ve yerde aktarıldığı için zaman ve yer ifadeleri de değişebilir.",
        table: {
          head: ["Doğrudan", "Dolaylı"],
          rows: [
            ["today", "that day"],
            ["tomorrow", "the next day / the following day"],
            ["yesterday", "the day before / the previous day"],
            ["now", "then"],
            ["here", "there"],
            ["this", "that"],
          ],
        },
        examples: [
          { en: "“I'll see you tomorrow.” → She said she would see me the next day.", tr: "“Yarın görüşürüz.” → Ertesi gün benimle görüşeceğini söyledi." },
          { en: "“My car is here.” → He said his car was there.", tr: "“Arabam burada.” → Arabasının orada olduğunu söyledi." },
          { en: "“I met him yesterday.” → She said she had met him the day before.", tr: "“Onunla dün tanıştım.” → Onunla bir gün önce tanıştığını söyledi." },
        ],
        tip: "Aynı gün aktarıyorsanız “tomorrow” yine “tomorrow” kalabilir. Değişiklikleri mantığa göre yapın, ezbere değil.",
      },
      {
        heading: "Zaman ne zaman kaymaz?",
        text: "Aktarma fiili şimdiki zamandaysa (says, has said) zaman değişmez. Ayrıca söylenen şey hâlâ doğruysa veya genel bir gerçekse zamanı kaydırmak zorunlu değildir.",
        examples: [
          { en: "She says she's tired.", tr: "Yorgun olduğunu söylüyor." },
          { en: "He said the Earth goes around the Sun.", tr: "Dünya'nın Güneş'in etrafında döndüğünü söyledi." },
          { en: "Ali told me he lives in Ankara.", tr: "Ali bana Ankara'da yaşadığını söyledi. (hâlâ orada yaşıyor)" },
        ],
      },
    ],
    mistakes: [
      { wrong: "He said me that he was busy.", right: "He told me that he was busy.", note: "Kişi belirtilecekse tell kullanılır; say kişi almaz." },
      { wrong: "She told that she was tired.", right: "She said that she was tired.", note: "tell'den sonra mutlaka kime söylendiği gelir." },
      { wrong: "He said he will come.", right: "He said he would come.", note: "Aktarmada will genellikle would olur." },
      { wrong: "She said, she is happy.", right: "She said she was happy.", note: "Dolaylı anlatımda virgül ve tırnak kullanılmaz; zaman bir adım geri kayar." },
    ],
    questions: [
      { type: "choice", prompt: "He ___ me that he was leaving.", options: ["said", "told", "says", "spoke"], answer: "told", explanation: "Kişi (me) var: told." },
      { type: "choice", prompt: "She ___ that she loved the gift.", options: ["told", "said", "told to", "said me"], answer: "said", explanation: "Kişi yok: said." },
      { type: "choice", prompt: "“I'm hungry.” → Ali said he ___ hungry.", options: ["is", "was", "has been", "will be"], answer: "was", explanation: "am → was." },
      { type: "choice", prompt: "“I'll help you.” → She said she ___ help me.", options: ["will", "would", "can", "is"], answer: "would", explanation: "will → would." },
      { type: "choice", prompt: "“I saw the film.” → He said he ___ the film.", options: ["saw", "has seen", "had seen", "sees"], answer: "had seen", explanation: "Past Simple → Past Perfect." },
      { type: "choice", prompt: "“I'll call you tomorrow.” (geçen hafta söyledi) → He said he would call me ___.", options: ["tomorrow", "the next day", "yesterday", "the day before"], answer: "the next day", explanation: "tomorrow → the next day." },
      { type: "fill", prompt: "“I can speak French.” → She said she ___ speak French.", answers: ["could"], tr: "“Fransızca konuşabiliyorum.” → Fransızca konuşabildiğini söyledi.", explanation: "can → could." },
      { type: "fill", prompt: "They ___ us they were tired. (tell, geçmiş)", answers: ["told"], tr: "Bize yorgun olduklarını söylediler.", form: true, explanation: "tell + kişi: told." },
      { type: "fill", prompt: "“I'm working.” → He said he ___ working.", answers: ["was"], tr: "“Çalışıyorum.” → Çalıştığını söyledi.", explanation: "Present Continuous → Past Continuous: was working." },
      { type: "order", prompt: "Bana geç kalacağını söyledi.", words: ["She", "told", "me", "she", "would", "be", "late"], explanation: "tell + kişi + cümle; will → would." },
      { type: "order", prompt: "İstanbul'da yaşadığını söyledi.", words: ["He", "said", "that", "he", "lived", "in", "Istanbul"], explanation: "say + that + cümle; live → lived." },
      { type: "order", prompt: "İşini bitirdiğini söyledi.", words: ["She", "said", "she", "had", "finished", "her", "work"], explanation: "Present Perfect → Past Perfect." },
    ],
  },
]

export default B1_4
