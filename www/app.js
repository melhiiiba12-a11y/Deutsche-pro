(function () {
  const FALLBACK_DATA = {
    A1: {
      lessons: [
        {
          de: "01. Das Alphabet & Aussprache",
          ar: "الحروف الألمانية ونطقها الصحيح",
          explanation:
            "Ä/ä، Ö/ö، Ü/ü، و ß. حرف w يُنطق قريباً من v، و z يُنطق مثل ts، و sch يُنطق مثل sh."
        },
        {
          de: "02. Sein, haben & Personalpronomen",
          ar: "الضمائر وأفعال الكينونة والملكية",
          explanation:
            "ich bin / ich habe، du bist / du hast، er/sie/es ist / hat، wir sind / haben، ihr seid / habt، sie/Sie sind / haben."
        },
        {
          de: "03. Der, die, das & Akkusativ",
          ar: "أدوات التعريف وحالة المفعول به",
          explanation:
            "في حالة المفعول به (Akkusativ) يتغير المذكر فقط: der -> den، ein -> einen."
        }
      ],
      vocabulary: [
        { de: "Guten Morgen / Guten Tag", ar: "صباح الخير / نهارك سعيد" },
        { de: "Wie geht es dir?", ar: "كيف حالك؟" },
        { de: "Ich komme aus Marokko.", ar: "أنا من المغرب." },
        { de: "Wie viel kostet das?", ar: "كم ثمن هذا؟" }
      ],
      dialogues: [
        {
          de: "Im Café",
          ar: "في المقهى",
          lines: [
            { speaker: "Kellner", de: "Was möchten Sie trinken?", ar: "ماذا تحب أن تشرب؟" },
            { speaker: "Gast", de: "Einen Kaffee, bitte.", ar: "قهوة من فضلك." }
          ]
        }
      ],
      stories: [
        {
          de: "Ein neuer Tag",
          ar: "يوم جديد",
          text: "Lukas steht früh auf, trinkt Kaffee und lernt jeden Tag ein bisschen Deutsch."
        }
      ],
      events: [
        { de: "Montag 09:00: Deutschkurs A1", ar: "الاثنين 09:00: حصة الألمانية A1" }
      ],
      exercises: [
        {
          de: "Ich ___ aus Marokko.",
          ar: "اختر الفعل الصحيح",
          options: ["komme", "kommt", "kommen"],
          answer: 0
        }
      ]
    },
    A2: {
      lessons: [
        {
          de: "01. Perfekt mit haben & sein",
          ar: "الماضي المركب مع haben و sein",
          explanation:
            "نستعمل sein مع أفعال الحركة وتغير الحالة (fahren, gehen, aufwachen) و haben مع أغلب الأفعال الأخرى."
        },
        {
          de: "02. Wechselpräpositionen (Dativ / Akkusativ)",
          ar: "حروف الجر المتغيرة بين المكان والحركة",
          explanation:
            "Wo? (ثبات/مكان) = Dativ. Wohin? (حركة/اتجاه) = Akkusativ."
        }
      ],
      vocabulary: [
        { de: "die Verspätung", ar: "التأخير" },
        { de: "sich freuen auf", ar: "يتطلع بفرح إلى" },
        { de: "empfehlen", ar: "ينصح / يوصي" }
      ],
      dialogues: [
        {
          de: "Beim Arzt",
          ar: "عند الطبيب",
          lines: [
            { speaker: "Patient", de: "Ich habe Kopfschmerzen.", ar: "لدي صداع." },
            { speaker: "Arzt", de: "Trinken Sie viel Wasser und ruhen Sie sich aus.", ar: "اشرب الكثير من الماء واسترح." }
          ]
        }
      ],
      stories: [
        {
          de: "Eine Reise nach Berlin",
          ar: "رحلة إلى برلين",
          text: "Am Wochenende ist Nadia nach Berlin gefahren und hat viele Museen besucht."
        }
      ],
      events: [
        { de: "Mittwoch 17:00: Grammatik A2", ar: "الأربعاء 17:00: قواعد A2" }
      ],
      exercises: [
        {
          de: "Gestern ___ ich nach Hause gegangen.",
          ar: "اختر فعل المساعد",
          options: ["habe", "bin", "war"],
          answer: 1
        }
      ]
    },
    B1: {
      lessons: [
        {
          de: "01. Konjunktiv II",
          ar: "صيغة التمني والشرط والأدب",
          explanation:
            "Wenn ich mehr Zeit hätte, würde ich mehr lesen."
        },
        {
          de: "02. Passiv (werden + Partizip II)",
          ar: "صيغة المبني للمجهول",
          explanation:
            "Das Formular wird online ausgefüllt."
        }
      ],
      vocabulary: [
        { de: "nachhaltig", ar: "مستدام" },
        { de: "die Voraussetzung", ar: "الشرط المسبق" },
        { de: "argumentieren", ar: "يحاجج / يقدم حجة" }
      ],
      dialogues: [
        {
          de: "Diskussion",
          ar: "نقاش",
          lines: [
            { speaker: "Jonas", de: "Flexibles Arbeiten spart Zeit.", ar: "العمل المرن يوفر الوقت." },
            { speaker: "Mira", de: "Trotzdem ist Teamarbeit wichtig.", ar: "مع ذلك، العمل الجماعي مهم." }
          ]
        }
      ],
      stories: [
        {
          de: "Ein neues Projekt",
          ar: "مشروع جديد",
          text: "Das Team hat gemeinsam Ziele festgelegt und das Projekt erfolgreich abgeschlossen."
        }
      ],
      events: [
        { de: "Samstag 16:00: B1 Prüfungstraining", ar: "السبت 16:00: تدريب امتحان B1" }
      ],
      exercises: [
        {
          de: "Wenn ich Zeit ___, würde ich reisen.",
          ar: "اختر الصيغة الصحيحة",
          options: ["habe", "hätte", "hatte"],
          answer: 1
        }
      ]
    }
  };

  const state = {
    level: "A1",
    section: "lessons",
    search: ""
  };

  function speakGerman(text) {
    if (!text) return;
    if (!("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(text));
      u.lang = "de-DE";
      u.rate = 0.92;
      const voices = window.speechSynthesis.getVoices() || [];
      const de = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("de"));
      if (de) u.voice = de;
      window.speechSynthesis.speak(u);
    } catch (_) {}
  }

  window.speakGerman = speakGerman;

  function getMergedData() {
    let ext = window.DEUTSCHPRO_DATA;
    if (!ext && typeof DEUTSCHPRO_DATA !== "undefined") {
      ext = DEUTSCHPRO_DATA;
    }
    const levels = ["A1", "A2", "B1"];
    const sections = ["lessons", "vocabulary", "dialogues", "stories", "events", "exercises"];
    const result = {};

    for (const lvl of levels) {
      result[lvl] = {};
      for (const sec of sections) {
        const extArr = ext && ext[lvl] && Array.isArray(ext[lvl][sec]) ? ext[lvl][sec] : [];
        const fbArr = FALLBACK_DATA[lvl] && Array.isArray(FALLBACK_DATA[lvl][sec]) ? FALLBACK_DATA[lvl][sec] : [];
        result[lvl][sec] = extArr.length > 0 ? extArr : fbArr;
      }
    }
    return result;
  }

  const SECTION_NAMES = {
    lessons: "الدروس والقواعد",
    vocabulary: "المفردات",
    dialogues: "الحوارات",
    stories: "القصص",
    events: "الأحداث",
    exercises: "التمارين"
  };

  function render() {
    if (!document.body) return;

    let appEl = document.getElementById("dp-root");
    if (!appEl) {
      document.body.innerHTML = '<div id="dp-root"></div>';
      appEl = document.getElementById("dp-root");
    }

    const data = getMergedData();
    const list = (data[state.level] && data[state.level][state.section]) || [];
    const filtered = list.filter((item) => {
      if (!state.search) return true;
      return JSON.stringify(item).toLowerCase().includes(state.search);
    });

    appEl.innerHTML = "";

    const wrap = document.createElement("div");
    wrap.dir = "rtl";
    wrap.style.cssText =
      "font-family:system-ui,-apple-system,sans-serif;max-width:920px;margin:0 auto;padding:14px;background:#f8fafc;min-height:100vh;box-sizing:border-box;";

    const header = document.createElement("div");
    header.style.cssText =
      "background:#1d4ed8;color:#fff;padding:14px 16px;border-radius:14px;margin-bottom:12px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;";

    const titleBox = document.createElement("div");
    titleBox.innerHTML =
      '<div style="font-size:20px;font-weight:800;">DeutschPro</div><div style="font-size:13px;opacity:0.9;">تعلم الألمانية (A1 – B1)</div>';

    const lvlBox = document.createElement("div");
    lvlBox.style.cssText = "display:flex;gap:6px;";

    ["A1", "A2", "B1"].forEach((lvl) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = lvl;
      btn.style.cssText =
        "padding:6px 12px;border-radius:8px;border:none;font-weight:700;cursor:pointer;color:#fff;background:" +
        (state.level === lvl ? "#10b981" : "rgba(255,255,255,0.2)");
      btn.onclick = () => {
        state.level = lvl;
        render();
      };
      lvlBox.appendChild(btn);
    });

    header.appendChild(titleBox);
    header.appendChild(lvlBox);
    wrap.appendChild(header);

    const nav = document.createElement("div");
    nav.style.cssText =
      "display:flex;gap:8px;overflow-x:auto;padding-bottom:8px;margin-bottom:10px;";

    Object.keys(SECTION_NAMES).forEach((secKey) => {
      const active = state.section === secKey;
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = SECTION_NAMES[secKey];
      b.style.cssText =
        "white-space:nowrap;padding:8px 12px;border-radius:10px;cursor:pointer;font-weight:600;border:1px solid " +
        (active ? "#1d4ed8" : "#cbd5e1") +
        ";background:" +
        (active ? "#1d4ed8" : "#fff") +
        ";color:" +
        (active ? "#fff" : "#0f172a");
      b.onclick = () => {
        state.section = secKey;
        render();
      };
      nav.appendChild(b);
    });
    wrap.appendChild(nav);

    const search = document.createElement("input");
    search.type = "search";
    search.value = state.search;
    search.placeholder = "ابحث عن درس، قاعدة، كلمة أو تمرين...";
    search.style.cssText =
      "width:100%;box-sizing:border-box;padding:10px 12px;border-radius:10px;border:1px solid #cbd5e1;margin-bottom:12px;font-size:14px;background:#fff;";
    search.oninput = (e) => {
      state.search = e.target.value.trim().toLowerCase();
      render();
    };
    wrap.appendChild(search);

    const listBox = document.createElement("div");

    if (filtered.length === 0) {
      const empty = document.createElement("div");
      empty.style.cssText =
        "background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:20px;text-align:center;color:#475569;";
      empty.textContent = "لا توجد نتائج مطابقة.";
      listBox.appendChild(empty);
    } else {
      filtered.forEach((item, idx) => {
        const card = document.createElement("div");
        card.style.cssText =
          "background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:14px;margin-bottom:10px;";

        const deTitle = item.de || item.german || item.title || item.question || "عنصر " + (idx + 1);
        const arTitle = item.ar || item.arabic || item.translation || "";
        const desc = item.explanation || item.text || item.story || "";

        const top = document.createElement("div");
        top.style.cssText =
          "display:flex;justify-content:space-between;align-items:flex-start;gap:10px;";

        const texts = document.createElement("div");
        texts.innerHTML =
          '<div dir="ltr" style="font-size:16px;font-weight:700;color:#0f172a;text-align:left;">' +
          deTitle +
          "</div>" +
          (arTitle
            ? '<div style="font-size:13px;color:#1d4ed8;margin-top:3px;font-weight:600;">' +
              arTitle +
              "</div>"
            : "");

        const spkBtn = document.createElement("button");
        spkBtn.type = "button";
        spkBtn.textContent = "🔊 استمع";
        spkBtn.style.cssText =
          "background:#0f766e;color:#fff;border:none;border-radius:8px;padding:6px 10px;cursor:pointer;font-size:12px;flex-shrink:0;";
        spkBtn.onclick = () => speakGerman(deTitle);

        top.appendChild(texts);
        top.appendChild(spkBtn);
        card.appendChild(top);

        if (Array.isArray(item.lines)) {
          item.lines.forEach((ln) => {
            const lineDe = typeof ln === "string" ? ln : ln.de || "";
            const lineAr = typeof ln === "object" ? ln.ar || "" : "";
            const who = typeof ln === "object" && ln.speaker ? ln.speaker + ": " : "";
            const row = document.createElement("div");
            row.style.cssText =
              "margin-top:8px;padding-top:8px;border-top:1px dashed #e2e8f0;display:flex;justify-content:space-between;align-items:center;gap:8px;";
            row.innerHTML =
              '<div><div dir="ltr" style="font-weight:600;color:#1e293b;text-align:left;">' +
              who +
              lineDe +
              "</div>" +
              (lineAr ? '<div style="font-size:12px;color:#475569;">' + lineAr + "</div>" : "") +
              "</div>";
            const b2 = document.createElement("button");
            b2.type = "button";
            b2.textContent = "🔊";
            b2.style.cssText =
              "background:#0f766e;color:#fff;border:none;border-radius:6px;padding:5px 8px;cursor:pointer;";
            b2.onclick = () => speakGerman(lineDe);
            row.appendChild(b2);
            card.appendChild(row);
          });
        } else if (desc) {
          const p = document.createElement("div");
          p.style.cssText =
            "margin-top:8px;color:#334155;font-size:14px;line-height:1.6;white-space:pre-line;";
          p.textContent = desc;
          card.appendChild(p);
        }

        if (Array.isArray(item.options)) {
          const fb = document.createElement("div");
          fb.style.cssText = "margin-top:6px;font-size:13px;font-weight:700;";
          item.options.forEach((opt, i) => {
            const ob = document.createElement("button");
            ob.type = "button";
            ob.textContent = opt;
            ob.style.cssText =
              "display:block;width:100%;text-align:right;margin-top:6px;padding:8px 10px;border-radius:8px;border:1px solid #cbd5e1;background:#f8fafc;cursor:pointer;";
            ob.onclick = () => {
              if (i === item.answer) {
                ob.style.background = "#dcfce7";
                fb.style.color = "#15803d";
                fb.textContent = "صحيح! ممتاز.";
              } else {
                ob.style.background = "#fee2e2";
                fb.style.color = "#b91c1c";
                fb.textContent = "حاول مرة أخرى.";
              }
            };
            card.appendChild(ob);
          });
          card.appendChild(fb);
        }

        listBox.appendChild(card);
      });
    }

    wrap.appendChild(listBox);
    appEl.appendChild(wrap);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", render);
  } else {
    render();
  }
  setTimeout(render, 200);
})();
