const DEUTSCH_DATA = {
  A1: {
    lessons: [
      {
        title: "التحية والتعريف بالنفس (Begrüßung & Vorstellung)",
        de: "Hallo! Ich heiße Karim und komme aus Marokko. Ich lerne Deutsch.",
        ar: "مرحباً! اسمي كريم وأنا من المغرب. أنا أتعلم الألمانية.",
        note: "في مستوى A1 نبدأ بالجمل البسيطة والمباشرة مع الفعل sein و heißen."
      },
      {
        title: "الأفعال في المضارع (Präsens)",
        de: "Ich wohne in Berlin. Du arbeitest heute. Er trinkt Kaffee.",
        ar: "أنا أسكن في برلين. أنت تعمل اليوم. هو يشرب القهوة.",
        note: "انتبه لتصريف نهاية الفعل حسب الضمير: -e مع ich، -st مع du، و-t مع er/sie/es."
      }
    ],
    vocab: [
      {
        de: "der Bahnhof",
        ar: "محطة القطار",
        exampleDe: "Der Zug fährt pünktlich vom Bahnhof ab.",
        exampleAr: "ينطلق القطار في الوقت المحدد من محطة القطار."
      },
      {
        de: "das Wasser",
        ar: "الماء",
        exampleDe: "Ich trinke jeden Morgen ein Glas Wasser.",
        exampleAr: "أشرب كل صباح كأس ماء."
      }
    ],
    dialogues: [
      {
        title: "في المقهى (Im Café)",
        lines: [
          { speaker: "Kellner", de: "Guten Tag! Was möchten Sie trinken?", ar: "مرحباً! ماذا تحب أن تشرب؟" },
          { speaker: "Lina", de: "Einen Tee mit Zitrone, bitte.", ar: "شاي بالليمون من فضلك." }
        ]
      }
    ],
    stories: [
      {
        title: "أول يوم في المدينة (Der erste Tag in der Stadt)",
        de: "Tom ist neu in der Stadt. Er sucht eine Wohnung und einen Supermarkt. Nach einem kurzen Spaziergang findet er beides.",
        ar: "توم جديد في المدينة. يبحث عن شقة وعن متجر. بعد نزهة قصيرة يجد كليهما."
      }
    ],
    events: [
      {
        title: "سوق نهاية الأسبوع (Wochenmarkt)",
        de: "Am Samstagmorgen besuchen viele Menschen den Wochenmarkt. Dort gibt es frisches Obst, Gemüse und Brot.",
        ar: "صباح السبت يزور كثير من الناس السوق الأسبوعي. هناك فواكه وخضر وخبز طازج."
      }
    ],
    exercises: [
      {
        question: "اختر الصيغة الصحيحة: Ich ___ Deutsch.",
        options: ["lerne", "lernst", "lernt"],
        answer: "lerne",
        explain: "مع الضمير ich نضيف النهاية -e للفعل lernen."
      }
    ]
  },

  A2: {
    lessons: [
      {
        title: "الماضي البسيط للأفعال المساعدة (Präteritum: sein & haben)",
        de: "Gestern war ich müde, aber ich hatte viel Zeit zum Lesen.",
        ar: "بالأمس كنت متعباً، لكن كان لدي وقت كثير للقراءة."
      }
    ],
    vocab: [
      {
        de: "die Erfahrung",
        ar: "الخبرة / التجربة",
        exampleDe: "Sie hat viel Erfahrung im Beruf.",
        exampleAr: "لديها خبرة كبيرة في المهنة."
      }
    ],
    dialogues: [
      {
        title: "حجز موعد (Einen Termin vereinbaren)",
        lines: [
          { speaker: "Patient", de: "Haben Sie am Dienstag Nachmittag einen Termin frei?", ar: "هل لديكم موعد فارغ بعد ظهر يوم الثلاثاء؟" },
          { speaker: "Praxis", de: "Ja, um 15:30 Uhr passt es gut.", ar: "نعم، الساعة 15:30 مناسب جداً." }
        ]
      }
    ],
    stories: [
      {
        title: "رحلة قصيرة بالقطار (Eine kurze Zugfahrt)",
        de: "Am Freitag fuhr Sara in eine andere Stadt, um ihre Freundin zu besuchen. Der Zug hatte zehn Minuten Verspätung.",
        ar: "يوم الجمعة سافرت سارة إلى مدينة أخرى لزيارة صديقتها. تأخر القطار عشر دقائق."
      }
    ],
    events: [
      {
        title: "مهرجان المدينة الصيفي (Stadtfest)",
        de: "Im Sommer findet in vielen Städten ein Stadtfest mit Musik, Essen und Spielen für Familien statt.",
        ar: "في الصيف يُقام في مدن كثيرة مهرجان المدينة مع موسيقى وطعام وألعاب للعائلات."
      }
    ],
    exercises: [
      {
        question: "اختر الصيغة الصحيحة: Gestern ___ wir zu Hause.",
        options: ["waren", "warst", "wart"],
        answer: "waren",
        explain: "مع الضمير wir في الماضي البسيط لـ sein نستخدم waren."
      }
    ]
  },

  B1: {
    lessons: [
      {
        title: "الجمل السببية والشرطية (Kausale & konditionale Nebensätze)",
        de: "Ich bleibe heute zu Hause, weil ich mich auf die Prüfung vorbereite.",
        ar: "سأبقى اليوم في المنزل لأنني أستعد للامتحان."
      }
    ],
    vocab: [
      {
        de: "die Entscheidung",
        ar: "القرار",
        exampleDe: "Das war eine wichtige Entscheidung für seine Zukunft.",
        exampleAr: "كان ذلك قراراً مهماً لمستقبله."
      }
    ],
    dialogues: [
      {
        title: "نقاش حول العمل عن بُعد (Diskussion über Homeoffice)",
        lines: [
          { speaker: "Max", de: "Homeoffice spart Pendelzeit, aber der persönliche Kontakt fehlt manchmal.", ar: "العمل عن بعد يوفر وقت التنقل، لكن التواصل المباشر ينقص أحياناً." },
          { speaker: "Nadia", de: "Eine Mischung aus Büro und Homeoffice finde ich am besten.", ar: "أجد أن المزيج بين المكتب والعمل عن بعد هو الأفضل." }
        ]
      }
    ],
    stories: [
      {
        title: "قرار مهني جديد (Eine neue berufliche Entscheidung)",
        de: "Nach fünf Jahren im selben Unternehmen entschied sich Jonas für eine Weiterbildung, um neue Perspektiven zu gewinnen.",
        ar: "بعد خمس سنوات في الشركة نفسها قرر يوناس متابعة تكوين مهني ليكتسب آفاقاً جديدة."
      }
    ],
    events: [
      {
        title: "معرض الكتاب والابتكار (Buch- und Innovationsmesse)",
        de: "Einmal im Jahr treffen sich Autoren, Entwickler und Leser auf der Messe, um neue Ideen auszutauschen.",
        ar: "مرة في السنة يلتقي كتّاب ومطورون وقراء في المعرض لتبادل أفكار جديدة."
      }
    ],
    exercises: [
      {
        question: "اختر الرابط الصحيح: Er lernt intensiv, ___ er die B1-Prüfung besteht.",
        options: ["damit", "obwohl", "während"],
        answer: "damit",
        explain: "نستخدم damit للتعبير عن الهدف (لكي / بهدف)."
      }
    ]
  }
};
