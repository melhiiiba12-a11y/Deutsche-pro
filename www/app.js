// DeutschPro - Application Logic & German TTS Engine

(function () {
  const state = {
    level: localStorage.getItem("dp_level") || "A1",
    section: localStorage.getItem("dp_section") || "lessons",
    search: "",
    selectedVoice: null
  };

  function getVoicesSafe() {
    if (!("speechSynthesis" in window)) return [];
    const voices = window.speechSynthesis.getVoices() || [];
    const germanVoices = voices.filter(
      (v) => (v.lang && v.lang.toLowerCase().startsWith("de")) ||
             (v.name && v.name.toLowerCase().includes("german"))
    );
    return germanVoices.length > 0 ? germanVoices : voices;
  }

  function initVoices() {
    if (!("speechSynthesis" in window)) return;
    const list = getVoicesSafe();
    if (list.length > 0) {
      state.selectedVoice =
        list.find((v) => v.lang && v.lang.toLowerCase() === "de-de") || list[0];
    }
  }

  if ("speechSynthesis" in window) {
    initVoices();
    window.speechSynthesis.onvoiceschanged = initVoices;
  }

  function showToast(msg) {
    let toast = document.getElementById("dp-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "dp-toast";
      toast.style.cssText =
        "position:fixed;bottom:18px;left:50%;transform:translateX(-50%);background:#1e293b;color:#fff;padding:10px 16px;border-radius:10px;font-size:13px;z-index:9999;max-width:90%;text-align:center;box-shadow:0 6px 20px rgba(0,0,0,0.25);transition:opacity 0.25s;";
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.style.opacity = "1";
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
      toast.style.opacity = "0";
    }, 2800);
  }

  window.speakGerman = function speakGerman(text, rate = 0.92) {
    if (!text || !text.trim()) return;
    const cleanText = text.trim();

    if (!("speechSynthesis" in window)) {
      showToast("محرك النطق الصوتي غير متوفر على هذا الجهاز.");
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = "de-DE";
      utterance.rate = rate;
      utterance.pitch = 1.0;

      const available = getVoicesSafe();
      const deVoice =
        state.selectedVoice ||
        available.find((v) => v.lang && v.lang.toLowerCase().startsWith("de"));
      if (deVoice) {
        utterance.voice = deVoice;
      }

      utterance.onerror = function (ev) {
        if (ev.error !== "interrupted" && ev.error !== "canceled") {
          showToast(
            "تعذر تشغيل الصوت. تأكد من تفعيل Text-to-Speech للألمانية في إعدادات الهاتف."
          );
        }
      };

      window.speechSynthesis.speak(utterance);
    } catch (e) {
      showToast("حدث خطأ أثناء تشغيل النطق الصوتي.");
    }
  };

  window.stopGermanSpeech = function stopGermanSpeech() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  };

  function normalizeDataset() {
    const raw = window.DEUTSCHPRO_DATA || window.APP_DATA || window.data || {};
    const levels = ["A1", "A2", "B1"];
    const sections = [
      "lessons",
      "vocabulary",
      "dialogues",
      "stories",
      "events",
      "exercises"
    ];

    const normalized = {};
    for (const lvl of levels) {
      normalized[lvl] = {};
      const lvlObj = raw[lvl] || raw.levels?.[lvl] || {};
      for (const sec of sections) {
        if (Array.isArray(lvlObj[sec])) {
          normalized[lvl][sec] = lvlObj[sec];
        } else if (Array.isArray(raw[sec])) {
          normalized[lvl][sec] = raw[sec].filter(
            (item) => !item.level || item.level === lvl
          );
        } else {
          normalized[lvl][sec] = [];
        }
      }
    }
    return normalized;
  }

  function createSpeakButton(germanText, label = "استمع") {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "dp-speak-btn";
    btn.textContent = "🔊 " + label;
    btn.style.cssText =
      "background:#0f766e;color:#fff;border:none;border-radius:8px;padding:6px 12px;font-size:13px;cursor:pointer;margin-inline-start:6px;";
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      window.speakGerman(germanText);
    });
    return btn;
  }

  function renderApp() {
    const root =
      document.getElementById("app") ||
      document.getElementById("root") ||
      document.body;

    if (!document.getElementById("dp-shell")) {
      root.innerHTML = `
        <div id="dp-shell" dir="rtl" style="font-family:system-ui,-apple-system,sans-serif;max-width:900px;margin:0 auto;padding:14px;">
          <header style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;background:#1d4ed8;color:#fff;padding:14px 16px;border-radius:14px;margin-bottom:14px;">
            <div>
              <h1 style="margin:0;font-size:20px;">DeutschPro — تعلم الألمانية (A1 – B1)</h1>
              <small style="opacity:0.9;">دروس، قواعد، مفردات، حوارات، قصص، أحداث وتمارين</small>
            </div>
            <div id="dp-level-bar" style="display:flex;gap:6px;"></div>
          </header>

          <nav id="dp-section-bar" style="display:flex;gap:8px;overflow-x:auto;padding-bottom:8px;margin-bottom:12px;"></nav>

          <div style="margin-bottom:14px;">
            <input id="dp-search" type="search" placeholder="ابحث بالألمانية أو العربية..."
              style="width:100%;box-sizing:border-box;padding:10px 14px;border-radius:10px;border:1px solid #cbd5e1;font-size:14px;" />
          </div>

          <main id="dp-content"></main>
        </div>
      `;

      const searchInput = document.getElementById("dp-search");
      searchInput.addEventListener("input", (e) => {
        state.search = e.target.value.trim().toLowerCase();
        renderList();
      });
    }

    renderControls();
    renderList();
  }

  const SECTION_LABELS = {
    lessons: "الدروس والقواعد",
    vocabulary: "المفردات",
    dialogues: "الحوارات",
    stories: "القصص",
    events: "الأحداث اليومية",
    exercises: "التمارين"
  };

  function renderControls() {
    const levelBar = document.getElementById("dp-level-bar");
    const sectionBar = document.getElementById("dp-section-bar");
    levelBar.innerHTML = "";
    sectionBar.innerHTML = "";

    ["A1", "A2", "B1"].forEach((lvl) => {
      const active = state.level === lvl;
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = lvl;
      b.style.cssText = `padding:6px 14px;border-radius:8px;border:none;font-weight:700;cursor:pointer;background:${
        active ? "#10b981" : "rgba(255,255,255,0.18)"
      };color:#fff;`;
      b.addEventListener("click", () => {
        state.level = lvl;
        localStorage.setItem("dp_level", lvl);
        renderControls();
        renderList();
      });
      levelBar.appendChild(b);
    });

    Object.entries(SECTION_LABELS).forEach(([key, label]) => {
      const active = state.section === key;
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = label;
      b.style.cssText = `white-space:nowrap;padding:8px 14px;border-radius:10px;border:1px solid ${
        active ? "#1d4ed8" : "#cbd5e1"
      };background:${active ? "#1d4ed8" : "#fff"};color:${
        active ? "#fff" : "#0f172a"
      };font-weight:600;cursor:pointer;`;
      b.addEventListener("click", () => {
        state.section = key;
        localStorage.setItem("dp_section", key);
        renderControls();
        renderList();
      });
      sectionBar.appendChild(b);
    });
  }

  function renderList() {
    const container = document.getElementById("dp-content");
    const dataset = normalizeDataset();
    const items = dataset[state.level]?.[state.section] || [];

    const filtered = items.filter((item) => {
      if (!state.search) return true;
      const blob = JSON.stringify(item).toLowerCase();
      return blob.includes(state.search);
    });

    container.innerHTML = "";

    if (filtered.length === 0) {
      container.innerHTML = `<div style="background:#f8fafc;border:1px dashed #cbd5e1;padding:24px;border-radius:12px;text-align:center;color:#475569;">لا توجد عناصر مطابقة حالياً في المستوى <strong>${state.level}</strong> — قسم <strong>${SECTION_LABELS[state.section]}</strong>.</div>`;
      return;
    }

    filtered.forEach((item, idx) => {
      const card = document.createElement("article");
      card.style.cssText =
        "background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:14px 16px;margin-bottom:12px;box-shadow:0 2px 8px rgba(15,23,42,0.04);";

      const titleDe = item.de || item.german || item.titleDe || item.word || item.question || `عنصر ${idx + 1}`;
      const titleAr = item.ar || item.arabic || item.titleAr || item.translation || item.meaning || "";
      const bodyText = item.explanation || item.text || item.story || item.description || item.example || "";

      const topRow = document.createElement("div");
      topRow.style.cssText =
        "display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;";

      const textGroup = document.createElement("div");
      textGroup.innerHTML = `
        <div dir="ltr" style="font-size:17px;font-weight:700;color:#0f172a;text-align:left;">${titleDe}</div>
        ${titleAr ? `<div style="font-size:14px;color:#1d4ed8;margin-top:4px;font-weight:600;">${titleAr}</div>` : ""}
      `;

      topRow.appendChild(textGroup);
      topRow.appendChild(createSpeakButton(titleDe));
      card.appendChild(topRow);

      if (Array.isArray(item.lines) && item.lines.length > 0) {
        const linesBox = document.createElement("div");
        linesBox.style.cssText = "margin-top:10px;border-top:1px solid #f1f5f9;padding-top:10px;";
        item.lines.forEach((line) => {
          const lineDe = typeof line === "string" ? line : line.de || line.text || "";
          const lineAr = typeof line === "object" ? line.ar || line.translation || "" : "";
          const speaker = typeof line === "object" && line.speaker ? `${line.speaker}: ` : "";
          const row = document.createElement("div");
          row.style.cssText =
            "display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 0;border-bottom:1px dashed #f1f5f9;";
          row.innerHTML = `
            <div>
              <div dir="ltr" style="font-weight:600;color:#1e293b;text-align:left;">${speaker}${lineDe}</div>
              ${lineAr ? `<div style="font-size:13px;color:#475569;">${lineAr}</div>` : ""}
            </div>
          `;
          row.appendChild(createSpeakButton(lineDe, "نطق"));
          linesBox.appendChild(row);
        });
        card.appendChild(linesBox);
      } else if (bodyText) {
        const p = document.createElement("p");
        p.style.cssText = "margin:10px 0 0;color:#334155;font-size:14px;line-height:1.65;white-space:pre-line;";
        p.textContent = bodyText;
        card.appendChild(p);
      }

      if (Array.isArray(item.options) && item.options.length > 0) {
        const optsBox = document.createElement("div");
        optsBox.style.cssText = "margin-top:10px;display:flex;flex-direction:column;gap:6px;";
        const fb = document.createElement("div");
        fb.style.cssText = "margin-top:6px;font-size:13px;font-weight:600;";

        item.options.forEach((opt, oIdx) => {
          const optText = typeof opt === "string" ? opt : opt.label || opt.text || "";
          const isCorrect =
            typeof item.answer === "number"
              ? item.answer === oIdx
              : item.answer === optText || (typeof opt === "object" && !!opt.correct);

          const ob = document.createElement("button");
          ob.type = "button";
          ob.textContent = optText;
          ob.style.cssText =
            "text-align:right;padding:8px 12px;border-radius:8px;border:1px solid #cbd5e1;background:#f8fafc;cursor:pointer;font-size:14px;";
          ob.addEventListener("click", () => {
            if (isCorrect) {
              ob.style.background = "#dcfce7";
              ob.style.borderColor = "#16a34a";
              fb.style.color = "#15803d";
              fb.textContent = "إجابة صحيحة! أحسنت.";
            } else {
              ob.style.background = "#fee2e2";
              ob.style.borderColor = "#dc2626";
              fb.style.color = "#b91c1c";
              fb.textContent = "غير صحيحة، جرّب خياراً آخر.";
            }
          });
          optsBox.appendChild(ob);
        });

        card.appendChild(optsBox);
        card.appendChild(fb);
      }

      container.appendChild(card);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderApp);
  } else {
    renderApp();
  }
})();
