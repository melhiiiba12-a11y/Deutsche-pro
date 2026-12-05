let currentLevel = "A1";
let currentSection = "lessons";

const levelSwitcher = document.getElementById("levelSwitcher");
const sectionTabs = document.getElementById("sectionTabs");
const contentContainer = document.getElementById("contentContainer");

function speakGerman(text) {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "de-DE";
    utterance.rate = 0.92;
    window.speechSynthesis.speak(utterance);
  }
}

function escapeJs(str) {
  return String(str)
    .replace(/\\/g, "\\\\")
    .replace(/'/g, "\\'")
    .replace(/\n/g, " ");
}

function renderLessons(items) {
  return items
    .map(
      (item) => `
      <article class="card">
        <span class="card-badge">${currentLevel} • درس</span>
        <h2>${item.title}</h2>
        <div class="de-text">${item.de}</div>
        <div class="ar-text">${item.ar}</div>
        ${item.note ? `<p class="note-text">${item.note}</p>` : ""}
        <button class="speak-btn" onclick="speakGerman('${escapeJs(item.de)}')">🔊 استمع للنطق</button>
      </article>
    `
    )
    .join("");
}

function renderVocab(items) {
  return items
    .map(
      (item) => `
      <article class="card">
        <span class="card-badge">${currentLevel} • مفردات</span>
        <div class="de-text">${item.de}</div>
        <div class="ar-text"><strong>المعنى:</strong> ${item.ar}</div>
        <div class="de-text">${item.exampleDe}</div>
        <div class="ar-text">${item.exampleAr}</div>
        <button class="speak-btn" onclick="speakGerman('${escapeJs(item.de + ". " + item.exampleDe)}')">🔊 استمع للكلمة والمثال</button>
      </article>
    `
    )
    .join("");
}

function renderDialogues(items) {
  return items
    .map((item) => {
      const linesHtml = item.lines
        .map(
          (line) => `
          <div class="dialogue-line">
            <div class="speaker">${line.speaker}</div>
            <div class="de-text">${line.de}</div>
            <div class="ar-text">${line.ar}</div>
            <button class="speak-btn" onclick="speakGerman('${escapeJs(line.de)}')">🔊 استمع</button>
          </div>
        `
        )
        .join("");

      return `
        <article class="card">
          <span class="card-badge">${currentLevel} • حوار</span>
          <h2>${item.title}</h2>
          ${linesHtml}
        </article>
      `;
    })
    .join("");
}

function renderStories(items) {
  return items
    .map(
      (item) => `
      <article class="card">
        <span class="card-badge">${currentLevel} • قصة</span>
        <h2>${item.title}</h2>
        <div class="de-text">${item.de}</div>
        <div class="ar-text">${item.ar}</div>
        <button class="speak-btn" onclick="speakGerman('${escapeJs(item.de)}')">🔊 استمع للقصة</button>
      </article>
    `
    )
    .join("");
}

function renderEvents(items) {
  return items
    .map(
      (item) => `
      <article class="card">
        <span class="card-badge">${currentLevel} • حدث</span>
        <h2>${item.title}</h2>
        <div class="de-text">${item.de}</div>
        <div class="ar-text">${item.ar}</div>
        <button class="speak-btn" onclick="speakGerman('${escapeJs(item.de)}')">🔊 استمع للنص</button>
      </article>
    `
    )
    .join("");
}

function renderExercises(items) {
  return items
    .map((item, idx) => {
      const optionsHtml = item.options
        .map(
          (opt) => `
          <button class="option-btn" onclick="checkAnswer(this, ${idx}, '${escapeJs(opt)}')">${opt}</button>
        `
        )
        .join("");

      return `
        <article class="card" id="exercise-${idx}">
          <span class="card-badge">${currentLevel} • تمرين</span>
          <h2>${item.question}</h2>
          ${optionsHtml}
          <div class="feedback" id="feedback-${idx}"></div>
        </article>
      `;
    })
    .join("");
}

function checkAnswer(btn, idx, chosen) {
  const exercise = DEUTSCH_DATA[currentLevel].exercises[idx];
  const card = document.getElementById(`exercise-${idx}`);
  const feedback = document.getElementById(`feedback-${idx}`);
  const buttons = card.querySelectorAll(".option-btn");

  buttons.forEach((b) => {
    b.classList.remove("correct", "wrong");
    if (b.textContent === exercise.answer) {
      b.classList.add("correct");
    }
  });

  if (chosen === exercise.answer) {
    feedback.style.color = "#15803d";
    feedback.textContent = `✔ إجابة صحيحة! ${exercise.explain || ""}`;
  } else {
    btn.classList.add("wrong");
    feedback.style.color = "#b91c1c";
    feedback.textContent = `✘ إجابة غير صحيحة. الصحيح هو: ${exercise.answer}. ${exercise.explain || ""}`;
  }
}

function renderContent() {
  const levelData = DEUTSCH_DATA[currentLevel] || {};
  const items = levelData[currentSection] || [];

  if (!items.length) {
    contentContainer.innerHTML = `
      <article class="card">
        <span class="card-badge">${currentLevel}</span>
        <h2>محتوى قيد الإضافة</h2>
        <p class="note-text">يمكنك إضافة المزيد من العناصر في هذا القسم داخل ملف data.js.</p>
      </article>
    `;
    return;
  }

  switch (currentSection) {
    case "lessons":
      contentContainer.innerHTML = renderLessons(items);
      break;
    case "vocab":
      contentContainer.innerHTML = renderVocab(items);
      break;
    case "dialogues":
      contentContainer.innerHTML = renderDialogues(items);
      break;
    case "stories":
      contentContainer.innerHTML = renderStories(items);
      break;
    case "events":
      contentContainer.innerHTML = renderEvents(items);
      break;
    case "exercises":
      contentContainer.innerHTML = renderExercises(items);
      break;
    default:
      contentContainer.innerHTML = renderLessons(items);
  }
}

levelSwitcher.addEventListener("click", (e) => {
  const btn = e.target.closest(".level-btn");
  if (!btn) return;
  currentLevel = btn.dataset.level;
  document.querySelectorAll(".level-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  renderContent();
});

sectionTabs.addEventListener("click", (e) => {
  const btn = e.target.closest(".tab-btn");
  if (!btn) return;
  currentSection = btn.dataset.section;
  document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  renderContent();
});

renderContent();
