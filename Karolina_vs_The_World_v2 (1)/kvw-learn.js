/* Karolina vs. The World — language pages: levels, annotated reader, tasks, retelling. */
(() => {
  "use strict";
  const LS = {
    get(key, fallback) { try { const v = localStorage.getItem(key); return v === null ? fallback : JSON.parse(v); } catch { return fallback; } },
    set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage unavailable */ } }
  };
  const esc = (v = "") => String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const shuffle = (arr) => arr.map((v) => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  const LEVELS = ["a1", "a2", "b1", "b2", "c1"];
  const LEVEL_LABEL = { a1: "A1", a2: "A2", b1: "B1", b2: "B2", c1: "C1" };
  const LEVEL_NOTE = { a1: "Начальный", a2: "Элементарный", b1: "Средний", b2: "Выше среднего", c1: "Продвинутый" };
  const pad = (n) => String(n).padStart(2, "0");
  const words = (t) => (t.trim().match(/[\p{L}\p{N}’'-]+/gu) || []).length;

  /* ---------------- Word tooltip (single, non-sticky) ---------------- */
  const Tip = (() => {
    let el, current = null, pinned = false, showTimer = 0, hideTimer = 0;
    const mode = () => LS.get("kvw-tip-mode", matchMedia("(hover: hover) and (pointer: fine)").matches ? "hover" : "tap");
    function ensure() {
      if (el) return el;
      el = document.createElement("div");
      el.className = "kvw-tip";
      el.setAttribute("role", "tooltip");
      el.id = "kvw-tip";
      el.hidden = true;
      document.body.append(el);
      return el;
    }
    function content(word) {
      const reader = word.closest("[data-text-key]");
      const data = window.KVW_TEXTS[reader.dataset.textKey];
      const e = data.entries[Number(word.dataset.e)];
      const [lemma, pos, gram, ru, forms] = e;
      const surface = word.textContent;
      let formsLabel = "";
      if (forms && forms !== "—") {
        if (/существительное/.test(pos)) formsLabel = `мн. ч.: ${forms}`;
        else if (/глагол/.test(pos)) formsLabel = `формы: ${forms}`;
        else if (/предлог/.test(pos)) formsLabel = `управление: ${forms}`;
        else if (/прилагательное/.test(pos)) formsLabel = `степени: ${forms}`;
        else formsLabel = forms;
      }
      const same = surface.toLowerCase() === lemma.toLowerCase().replace(/^(der|die|das) /, "");
      return `<div class="kvw-tip-head"><strong lang="${data.lang}">${esc(lemma)}</strong>${same ? "" : `<span class="kvw-tip-surface">в тексте: <b lang="${data.lang}">${esc(surface)}</b></span>`}</div>
        <div class="kvw-tip-ru">${esc(ru)}</div>
        <div class="kvw-tip-meta">${esc(pos)}${gram ? ` · ${esc(gram)}` : ""}</div>
        ${formsLabel ? `<div class="kvw-tip-forms" lang="${data.lang}">${esc(formsLabel)}</div>` : ""}`;
    }
    function place(word) {
      const tip = ensure();
      const r = word.getBoundingClientRect();
      tip.style.left = "0px"; tip.style.top = "0px";
      tip.hidden = false;
      const tw = tip.offsetWidth, th = tip.offsetHeight, vw = innerWidth, vh = innerHeight;
      let left = r.left + r.width / 2 - tw / 2;
      left = Math.max(8, Math.min(left, vw - tw - 8));
      let top = r.bottom + 8;
      let below = true;
      if (top + th > vh - 8 && r.top - th - 8 > 8) { top = r.top - th - 8; below = false; }
      tip.style.left = `${Math.round(left)}px`;
      tip.style.top = `${Math.round(top)}px`;
      tip.classList.toggle("is-above", !below);
    }
    function show(word, pin = false) {
      if (mode() === "off" && !pin) return;
      clearTimeout(hideTimer); clearTimeout(showTimer);
      if (current && current !== word) current.classList.remove("is-active");
      current = word; pinned = pin;
      word.classList.add("is-active");
      word.setAttribute("aria-describedby", "kvw-tip");
      ensure().innerHTML = content(word);
      el.classList.toggle("is-pinned", pin);
      place(word);
    }
    function hide() {
      clearTimeout(showTimer); clearTimeout(hideTimer);
      if (current) { current.classList.remove("is-active"); current.removeAttribute("aria-describedby"); }
      current = null; pinned = false;
      if (el) el.hidden = true;
    }
    function bind() {
      document.addEventListener("mouseover", (ev) => {
        const w = ev.target.closest?.(".w");
        if (!w || pinned || mode() !== "hover") return;
        clearTimeout(hideTimer); clearTimeout(showTimer);
        showTimer = setTimeout(() => show(w), current ? 0 : 140);
      });
      document.addEventListener("mouseout", (ev) => {
        const w = ev.target.closest?.(".w");
        if (!w || pinned) return;
        clearTimeout(showTimer);
        hideTimer = setTimeout(hide, 120);
      });
      document.addEventListener("click", (ev) => {
        const w = ev.target.closest?.(".w");
        if (w) {
          if (mode() === "off") return;
          ev.preventDefault();
          if (current === w && pinned) hide(); else show(w, true);
          return;
        }
        if (!ev.target.closest?.(".kvw-tip")) hide();
      });
      document.addEventListener("keydown", (ev) => {
        if (ev.key === "Escape") hide();
        const w = ev.target.closest?.(".w");
        if (w && mode() !== "off" && (ev.key === "Enter" || ev.key === " ")) { ev.preventDefault(); if (current === w) hide(); else show(w, true); }
      });
      document.addEventListener("focusin", (ev) => { const w = ev.target.closest?.(".w"); if (w && mode() !== "off") show(w); });
      document.addEventListener("focusout", (ev) => { if (ev.target.closest?.(".w") && !pinned) hide(); });
      addEventListener("scroll", hide, { passive: true, capture: true });
      addEventListener("resize", hide, { passive: true });
    }
    return { bind, hide, mode, setMode(m) { LS.set("kvw-tip-mode", m); hide(); } };
  })();

  /* ---------------- Annotated text ---------------- */
  function paragraphHTML(seq) {
    return seq.map((x) => (typeof x === "string" ? esc(x) : `<span class="w" tabindex="0" data-e="${x[1]}">${esc(x[0])}</span>`)).join("");
  }
  function chapterHTML(textKey, idx) {
    const data = window.KVW_TEXTS[textKey];
    const ch = data.chapters[idx];
    return ch.paragraphs.map((seq) => {
      const plain = seq.map((x) => (typeof x === "string" ? x : x[0])).join("").trim();
      const heading = plain.length < 60 && !/[.!?“”"…:]$/.test(plain);
      return heading ? `<h4 class="reader-subhead" lang="${data.lang}">${paragraphHTML(seq)}</h4>` : `<p lang="${data.lang}">${paragraphHTML(seq)}</p>`;
    }).join("");
  }
  function chapterWords(textKey, idx) {
    return window.KVW_TEXTS[textKey].chapters[idx].paragraphs.reduce((n, seq) => n + seq.filter((x) => typeof x !== "string").length, 0);
  }
  function readerToolsHTML() {
    const m = Tip.mode();
    return `<div class="reader-toolbar" role="group" aria-label="Настройки чтения">
      <span class="tool-label">Подсказки</span>
      <div class="seg" data-tip-mode>
        <button type="button" data-mode="hover" aria-pressed="${m === "hover"}">при наведении</button>
        <button type="button" data-mode="tap" aria-pressed="${m === "tap"}">по нажатию</button>
        <button type="button" data-mode="off" aria-pressed="${m === "off"}">выкл.</button>
      </div>
      <span class="tool-label">Размер</span>
      <div class="seg" data-font>
        <button type="button" data-step="-1" aria-label="Уменьшить текст">A−</button>
        <button type="button" data-step="0" aria-label="Обычный размер">A</button>
        <button type="button" data-step="1" aria-label="Увеличить текст">A+</button>
      </div>
    </div>`;
  }
  function bindReaderTools(root) {
    $$("[data-tip-mode] button", root).forEach((b) => b.addEventListener("click", () => {
      Tip.setMode(b.dataset.mode);
      $$("[data-tip-mode] button").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.mode === b.dataset.mode)));
    }));
    $$("[data-font] button", root).forEach((b) => b.addEventListener("click", () => {
      const step = Number(b.dataset.step);
      const cur = LS.get("kvw-font", 1);
      const next = step === 0 ? 1 : Math.min(1.5, Math.max(0.85, +(cur + step * 0.1).toFixed(2)));
      LS.set("kvw-font", next);
      document.documentElement.style.setProperty("--reader-scale", next);
    }));
  }

  /* ---------------- Tasks ---------------- */
  function quizHTML(items, opts = {}) {
    if (!items?.length) return "";
    const cards = items.map((q, i) => {
      const options = shuffle(q.a.map((a, j) => ({ a, ok: j === q.c })));
      return `<fieldset class="task-q" data-q><legend><span class="qn">${i + 1}</span><span lang="${opts.lang || "en"}">${esc(q.q)}</span></legend>
        ${q.ru ? `<details class="q-ru"><summary>перевод вопроса</summary><p>${esc(q.ru)}</p></details>` : ""}
        <div class="opts">${options.map((o) => `<button type="button" class="opt" data-ok="${o.ok}" lang="${opts.lang || "en"}">${esc(o.a)}</button>`).join("")}</div>
        <p class="fb" aria-live="polite"></p></fieldset>`;
    }).join("");
    return `<section class="task" data-quiz><header class="task-head"><h4>${esc(opts.title || "Тест на понимание")}</h4><output data-progress>0 / ${items.length}</output></header>${cards}
      <footer class="task-foot"><button type="button" class="btn" data-reset>Начать заново</button><output class="score" data-score aria-live="polite"></output></footer></section>`;
  }
  function bindQuiz(root) {
    $$("[data-quiz]", root).forEach((quiz) => {
      const total = $$("[data-q]", quiz).length;
      const update = () => {
        const answered = $$("[data-q][data-done]", quiz);
        const right = answered.filter((q) => q.dataset.done === "ok").length;
        $("[data-progress]", quiz).textContent = `${answered.length} / ${total}`;
        $("[data-score]", quiz).textContent = answered.length === total ? `Результат: ${right} из ${total}${right === total ? " — отлично! ✦" : ""}` : "";
      };
      $$("[data-q]", quiz).forEach((q) => $$(".opt", q).forEach((b) => b.addEventListener("click", () => {
        if (q.dataset.done) return;
        const ok = b.dataset.ok === "true";
        q.dataset.done = ok ? "ok" : "no";
        b.classList.add(ok ? "ok" : "no");
        if (!ok) $('.opt[data-ok="true"]', q).classList.add("ok");
        $(".fb", q).textContent = ok ? "Верно ✦" : "Не совсем — правильный ответ отмечен.";
        update();
      })));
      $("[data-reset]", quiz).addEventListener("click", () => {
        $$("[data-q]", quiz).forEach((q) => { delete q.dataset.done; $$(".opt", q).forEach((b) => b.classList.remove("ok", "no")); $(".fb", q).textContent = ""; });
        update();
      });
    });
  }
  function tfHTML(items) {
    if (!items?.length) return "";
    return `<section class="task" data-tf><header class="task-head"><h4>Верно или неверно?</h4><output data-progress>0 / ${items.length}</output></header>
      ${items.map((t, i) => `<div class="tf-row" data-tf-item data-ok="${t.ok}"><p><span class="qn">${i + 1}</span><span lang="en">${esc(t.s)}</span></p>
        <div class="opts"><button type="button" class="opt" data-v="true">True · верно</button><button type="button" class="opt" data-v="false">False · неверно</button></div>
        <p class="fb" aria-live="polite"></p><p class="tf-note" hidden>${esc(t.note || "")}</p></div>`).join("")}
      <footer class="task-foot"><button type="button" class="btn" data-reset>Начать заново</button><output class="score" data-score></output></footer></section>`;
  }
  function bindTF(root) {
    $$("[data-tf]", root).forEach((box) => {
      const items = $$("[data-tf-item]", box);
      const update = () => {
        const done = items.filter((i) => i.dataset.done);
        $("[data-progress]", box).textContent = `${done.length} / ${items.length}`;
        $("[data-score]", box).textContent = done.length === items.length ? `Результат: ${done.filter((i) => i.dataset.done === "ok").length} из ${items.length}` : "";
      };
      items.forEach((row) => $$(".opt", row).forEach((b) => b.addEventListener("click", () => {
        if (row.dataset.done) return;
        const ok = b.dataset.v === row.dataset.ok;
        row.dataset.done = ok ? "ok" : "no";
        b.classList.add(ok ? "ok" : "no");
        $(".fb", row).textContent = ok ? "Верно ✦" : "Неверно.";
        $(".tf-note", row).hidden = false;
        update();
      })));
      $("[data-reset]", box).addEventListener("click", () => { items.forEach((r) => { delete r.dataset.done; $$(".opt", r).forEach((b) => b.classList.remove("ok", "no")); $(".fb", r).textContent = ""; $(".tf-note", r).hidden = true; }); update(); });
    });
  }
  const norm = (s) => s.toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ").trim();
  function gapsHTML(g) {
    if (!g?.items?.length) return "";
    return `<section class="task" data-gaps><header class="task-head"><h4>Вставь слово из текста</h4></header>
      <div class="bank" aria-label="Банк слов">${shuffle(g.bank).map((w) => `<span class="chip" lang="en">${esc(w)}</span>`).join("")}</div>
      <ol class="gap-list">${g.items.map((it) => {
        const [a, b] = it.t.split("___");
        return `<li data-gap data-a="${esc(it.a)}"><span lang="en">${esc(a)}</span><input type="text" aria-label="Пропуск" autocomplete="off" spellcheck="false" size="${Math.max(8, it.a.length + 2)}"><span lang="en">${esc(b || "")}</span> <span class="mark" aria-live="polite"></span></li>`;
      }).join("")}</ol>
      <footer class="task-foot"><button type="button" class="btn btn-dark" data-check>Проверить</button><button type="button" class="btn" data-show>Показать ответы</button><output class="score" data-score></output></footer></section>`;
  }
  function bindGaps(root) {
    $$("[data-gaps]", root).forEach((box) => {
      $("[data-check]", box).addEventListener("click", () => {
        let right = 0; const all = $$("[data-gap]", box);
        all.forEach((li) => { const ok = norm($("input", li).value) === norm(li.dataset.a); right += ok; li.classList.toggle("ok", ok); li.classList.toggle("no", !ok && $("input", li).value.trim() !== ""); $(".mark", li).textContent = ok ? "✓" : ""; });
        $("[data-score]", box).textContent = `Верно: ${right} из ${all.length}`;
      });
      $("[data-show]", box).addEventListener("click", () => $$("[data-gap]", box).forEach((li) => { $("input", li).value = li.dataset.a; li.classList.add("ok"); li.classList.remove("no"); }));
    });
  }
  function vocabHTML(list, lang) {
    if (!list?.length) return "";
    return `<section class="task" data-vocab><header class="task-head"><h4>Ключевые слова главы</h4><button type="button" class="btn" data-hide-ru aria-pressed="false">Скрыть перевод</button></header>
      <ul class="vocab-grid">${list.map(([w, ru]) => `<li><button type="button" class="vocab-card"><strong lang="${lang}">${esc(w)}</strong><span>${esc(ru)}</span></button></li>`).join("")}</ul>
      <p class="hint">Режим самопроверки: скройте перевод и нажимайте на карточку, чтобы открыть его.</p></section>`;
  }
  function bindVocab(root) {
    $$("[data-vocab]", root).forEach((box) => {
      const btn = $("[data-hide-ru]", box);
      btn.addEventListener("click", () => { const on = btn.getAttribute("aria-pressed") !== "true"; btn.setAttribute("aria-pressed", String(on)); box.classList.toggle("hide-ru", on); btn.textContent = on ? "Показать перевод" : "Скрыть перевод"; $$(".vocab-card", box).forEach((c) => c.classList.remove("peek")); });
      $$(".vocab-card", box).forEach((c) => c.addEventListener("click", () => c.classList.toggle("peek")));
    });
  }

  /* ---------------- Retelling ---------------- */
  const TARGET = { basic: [50, 90], middle: [100, 160], upper: [180, 260], expert: [250, 350] };
  function retellHTML(cfg) {
    const { key, questions, plan, phrases, level, lang, title } = cfg;
    const [min, max] = TARGET[level] || TARGET.middle;
    return `<section class="task retell" data-retell data-key="${esc(key)}" data-min="${min}" data-max="${max}">
      <header class="task-head"><h4>${esc(title || "Подготовь пересказ главы")}</h4><span class="tag">${min}–${max} слов</span></header>
      <div class="retell-grid">
        <div class="retell-side">
          <details open><summary>Вопросы-подсказки</summary><ol class="retell-q" lang="${lang}">${questions.map((q) => `<li><label><input type="checkbox"> <span>${esc(q)}</span></label></li>`).join("")}</ol></details>
          ${plan?.length ? `<details><summary>План главы</summary><ol class="retell-plan" lang="${lang}">${plan.map((p) => `<li>${esc(p)}</li>`).join("")}</ol></details>` : ""}
          <details open><summary>Фразы-помощники</summary><div class="chips" lang="${lang}">${phrases.helpers.map((p) => `<button type="button" class="chip chip-btn" data-insert="${esc(p)}">${esc(p)}</button>`).join("")}</div></details>
          <details open><summary>Связующие слова</summary><div class="chips" lang="${lang}">${phrases.linking.map((p) => `<button type="button" class="chip chip-btn link-chip" data-insert="${esc(p)}" data-link="${esc(p)}">${esc(p)}</button>`).join("")}</div></details>
        </div>
        <div class="retell-main">
          <label class="retell-label" for="rt-${esc(key)}">Мой пересказ</label>
          <textarea id="rt-${esc(key)}" lang="${lang}" spellcheck="true" placeholder="Пиши здесь. Нажми на фразу или связку — она вставится в текст. Черновик сохраняется автоматически."></textarea>
          <div class="retell-meter"><div class="bar"><i></i></div><output data-count>0 слов</output><output data-links>связок: 0</output></div>
          <div class="retell-actions"><button type="button" class="btn" data-copy>Скопировать</button><button type="button" class="btn" data-download>Скачать .txt</button><button type="button" class="btn btn-ghost" data-clear>Очистить</button><output class="saved" data-saved aria-live="polite"></output></div>
          <details class="checklist"><summary>Чек-лист перед сдачей</summary><ul><li>Ответил(а) на все вопросы по порядку</li><li>Использовал(а) не меньше 5 связок</li><li>Есть начало, развитие и конец</li><li>Добавил(а) своё мнение в последнем предложении</li></ul></details>
        </div>
      </div></section>`;
  }
  function bindRetell(root) {
    $$("[data-retell]", root).forEach((box) => {
      const ta = $("textarea", box), key = `kvw-retell:${box.dataset.key}`;
      const min = +box.dataset.min, max = +box.dataset.max;
      const links = $$("[data-link]", box);
      ta.value = LS.get(key, "");
      const qKey = `${key}:q`; const checks = $$(".retell-q input", box); const saved = LS.get(qKey, []);
      checks.forEach((c, i) => { c.checked = !!saved[i]; c.addEventListener("change", () => LS.set(qKey, checks.map((x) => x.checked))); });
      let t = 0;
      const update = () => {
        const n = words(ta.value);
        $("[data-count]", box).textContent = `${n} ${n % 10 === 1 && n % 100 !== 11 ? "слово" : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20)) ? "слова" : "слов"}`;
        const bar = $(".bar i", box); bar.style.width = `${Math.min(100, (n / max) * 100)}%`;
        box.classList.toggle("in-range", n >= min);
        const low = ` ${ta.value.toLowerCase().replace(/[^\p{L}\s’'-]/gu, " ")} `;
        let used = 0;
        links.forEach((l) => { const w = l.dataset.link.toLowerCase().replace(/\s*\(.*\)|…/g, "").split(" … ")[0].trim(); const hit = w && low.includes(` ${w} `); l.classList.toggle("used", hit); used += hit; });
        $("[data-links]", box).textContent = `связок: ${used}`;
      };
      ta.addEventListener("input", () => { update(); clearTimeout(t); t = setTimeout(() => { LS.set(key, ta.value); $("[data-saved]", box).textContent = "сохранено ✓"; setTimeout(() => { $("[data-saved]", box).textContent = ""; }, 1400); }, 400); });
      $$("[data-insert]", box).forEach((b) => b.addEventListener("click", () => {
        const s = ta.selectionStart ?? ta.value.length, e = ta.selectionEnd ?? s;
        const before = ta.value.slice(0, s), ins = b.dataset.insert.replace(/\s*\(.*\)$/, "").replace(/ …$/, " ");
        const glue = before && !/\s$/.test(before) ? " " : "";
        ta.value = before + glue + ins + ta.value.slice(e);
        const pos = (before + glue + ins).length; ta.focus(); ta.setSelectionRange(pos, pos); ta.dispatchEvent(new Event("input"));
      }));
      $("[data-copy]", box).addEventListener("click", async () => { try { await navigator.clipboard.writeText(ta.value); $("[data-saved]", box).textContent = "скопировано ✓"; } catch { ta.select(); } });
      $("[data-download]", box).addEventListener("click", () => {
        const blob = new Blob([ta.value], { type: "text/plain;charset=utf-8" });
        const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `retelling-${box.dataset.key.replace(/[^a-z0-9-]/gi, "-")}.txt`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      });
      const clear = $("[data-clear]", box);
      clear.addEventListener("click", () => {
        if (clear.dataset.confirm) { ta.value = ""; LS.set(key, ""); delete clear.dataset.confirm; clear.textContent = "Очистить"; update(); return; }
        clear.dataset.confirm = "1"; clear.textContent = "Точно очистить?"; setTimeout(() => { delete clear.dataset.confirm; clear.textContent = "Очистить"; }, 3000);
      });
      update();
    });
  }
  function analysisHTML(items, key) {
    if (!items?.length) return "";
    return `<section class="task" data-notes><header class="task-head"><h4>Анализ и интерпретация</h4></header>${items.map((it, i) => `<div class="analysis-item"><p class="aq"><span class="qn">${i + 1}</span><span lang="en">${esc(it.q)}</span></p><details><summary>Подсказка</summary><p>${esc(it.hint)}</p></details><textarea data-note="${esc(key)}:${i}" lang="en" placeholder="Мой ответ (сохраняется автоматически)"></textarea></div>`).join("")}</section>`;
  }
  function bindNotes(root) {
    $$("textarea[data-note]", root).forEach((ta) => { const k = `kvw-note:${ta.dataset.note}`; ta.value = LS.get(k, ""); let t; ta.addEventListener("input", () => { clearTimeout(t); t = setTimeout(() => LS.set(k, ta.value), 400); }); });
    $$("input[data-check-key]", root).forEach((c) => { const k = `kvw-check:${c.dataset.checkKey}`; c.checked = LS.get(k, false); c.addEventListener("change", () => LS.set(k, c.checked)); });
  }

  /* ---------------- Course module ---------------- */
  const TAB_LABEL = { text: "Текст", vocab: "Слова", quiz: "Тест", tf: "Верно / неверно", gaps: "Пропуски", retell: "Пересказ", analysis: "Анализ" };
  function courseTasks(mod, i) {
    const lang = window.KVW_TEXTS[mod.text].lang;
    if (mod.course === "veldt") {
      const c = window.KVW_VELDT.chapters[i];
      const P = window.KVW_VELDT.phrases;
      const open = window.KVW_OPEN?.veldt?.[i];
      const map = {
        a2: { open, quiz: c.a2quiz, retell: { questions: c.retell.questions.slice(0, 5), plan: c.retell.plan, phrases: P.basic, level: "basic" } },
        b1: { open, quiz: c.b1quiz, tf: c.tf, retell: { questions: c.retell.questions, plan: c.retell.plan, phrases: P.middle, level: "middle" } },
        b2: { open, vocab: c.vocab, quiz: c.quiz, tf: c.tf, gaps: c.gaps, retell: { questions: c.retell.questions, plan: c.retell.plan, phrases: P.middle, level: "middle" } },
        c1: { open, vocab: c.vocab, analysis: c.analysis, retell: { questions: c.retell.questions, plan: c.retell.plan, phrases: P.upper, level: "expert", title: "Пересказ с элементами анализа" } }
      };
      return { lang, ...map[mod.level] };
    }
    if (mod.course === "kaestner") {
      const K = window.KVW_KAESTNER;
      const O = window.KVW_OPEN || {};
      if (mod.level === "b1") { const c = K.b1[i]; return { lang, open: O.kaestnerB1?.[i], quiz: c.quiz, retell: { questions: O.retellDE?.b1 || [], plan: c.retell.plan, phrases: K.phrases.middle, level: "middle" } }; }
      const c = K.a2[i];
      return { lang, summary: c.summary, open: O.kaestnerA2?.[i], vocab: c.vocab, quiz: c.quiz, retell: { questions: O.retellDE?.a2 || [], plan: [], phrases: K.phrases.basic, level: "basic" } };
    }
    return { lang };
  }
  function courseHTML(mod) {
    const data = window.KVW_TEXTS[mod.text];
    const chapters = data.chapters;
    const active = Math.min(LS.get(`kvw-ch:${mod.id}`, 0), chapters.length - 1);
    const tabs = chapters.map((c, i) => `<button type="button" class="ch-tab${i === active ? " active" : ""}" role="tab" aria-selected="${i === active}" data-ch="${i}"><span class="ch-num">${pad(i + 1)}</span><span class="ch-title" lang="${data.lang}">${esc(c.title)}</span>${c.ru ? `<span class="ch-ru">${esc(c.ru)}</span>` : c.pages ? `<span class="ch-ru">${esc(c.pages)}</span>` : ""}</button>`).join("");
    return `<article class="module course" id="${mod.id}" data-module="${mod.id}">
      <header class="module-head"><div><p class="eyebrow">${esc(mod.kicker || "Чтение")}</p><h3>${esc(mod.title)}</h3>${mod.author ? `<p class="module-author">${esc(mod.author)}</p>` : ""}</div><p class="module-desc">${esc(mod.desc || "")}</p></header>
      <nav class="ch-tabs" role="tablist" aria-label="Главы">${tabs}</nav>
      <div class="ch-panel" data-ch-panel></div>
      ${mod.source ? `<p class="module-source">${esc(mod.source)}</p>` : ""}
    </article>`;
  }
  const SEC_LABEL = { text: "Текст главы", questions: "Вопросы по содержанию", vocab: "Слова главы", quiz: "Тест", tf: "Верно / неверно", gaps: "Пропуски", analysis: "Анализ", retell: "Пересказ" };
  function questionsHTML(qs, key, lang) {
    if (!qs?.length) return "";
    return `<section class="task"><header class="task-head"><h4>Коротко ответьте на вопросы</h4><span class="tag">1–2 предложения</span></header>
      <ol class="cq-list">${qs.map((item, n) => { const [q, a] = Array.isArray(item) ? item : [item, ""]; return `<li><p lang="${lang}">${esc(q)}</p><textarea data-note="${esc(key)}:q${n}" lang="${lang}" rows="2" placeholder="Мой ответ"></textarea>${a ? `<details class="cq-answer"><summary>Показать ответ</summary><p lang="${lang}">${esc(a)}</p></details>` : ""}</li>`; }).join("")}</ol>
      <footer class="task-foot"><button type="button" class="btn" data-show-all>Показать все ответы</button></footer></section>`;
  }
  function renderChapter(modEl, mod, i) {
    LS.set(`kvw-ch:${mod.id}`, i);
    const t = courseTasks(mod, i);
    t.questions = t.open;
    const textKey = mod.text, lang = t.lang, total = window.KVW_TEXTS[textKey].chapters.length;
    const want = ["text", "questions", ...mod.tabs.filter((k) => k !== "text")];
    const order = want.filter((k) => k === "text" || (k === "retell" ? t.retell : t[k]?.length || t[k]?.items?.length));
    const count = chapterWords(textKey, i);
    const minutes = mod.minutes ? `<span class="meta-pill">≈ ${count > 1000 ? "2 занятия по 45 мин" : esc(mod.minutes)}</span>` : "";
    const panel = $("[data-ch-panel]", modEl);
    const sid = (k) => `${mod.id}-${k}`;
    const body = {
      text: () => `<div class="reader-wrap">${readerToolsHTML()}${t.summary ? `<details class="summary-ru"><summary>Краткое содержание на русском</summary><p>${esc(t.summary)}</p></details>` : ""}<div class="reader-text" data-text-key="${textKey}" lang="${lang}">${chapterHTML(textKey, i)}</div><p class="reader-hint">Наведите курсор на слово (на телефоне — коснитесь), чтобы увидеть перевод, начальную форму и грамматику. Подсказка закрывается сама.</p></div>`,
      questions: () => questionsHTML(t.questions, `${mod.id}:${i}`, lang),
      vocab: () => vocabHTML(t.vocab, lang),
      quiz: () => quizHTML(t.quiz, { lang }),
      tf: () => tfHTML(t.tf),
      gaps: () => gapsHTML(t.gaps),
      retell: () => retellHTML({ key: `${mod.id}:${i}`, lang, ...t.retell }),
      analysis: () => analysisHTML(t.analysis, `${mod.id}:${i}`)
    };
    panel.innerHTML = `<div class="ch-meta"><span class="meta-pill">Глава ${i + 1} из ${total}</span><span class="meta-pill">${count} слов</span>${minutes}</div>
      <nav class="sub-tabs" aria-label="Перейти к разделу главы">${order.map((k, n) => `<button type="button" class="sub-tab" data-jump="${sid(k)}"><span>${n + 1}</span>${SEC_LABEL[k]}</button>`).join("")}</nav>
      ${order.map((k, n) => `<section class="ch-sec" id="${sid(k)}"><h3 class="sec-title"><span>${n + 1}</span>${SEC_LABEL[k]}</h3>${body[k]()}</section>`).join("")}
      <div class="ch-nav">${i > 0 ? `<button type="button" class="btn" data-go="${i - 1}">← Глава ${i}</button>` : "<span></span>"}${i < total - 1 ? `<button type="button" class="btn btn-dark" data-go="${i + 1}">Глава ${i + 2} →</button>` : ""}</div>`;
    $$("[data-jump]", panel).forEach((b) => b.addEventListener("click", () => { Tip.hide(); document.getElementById(b.dataset.jump)?.scrollIntoView({ behavior: "smooth", block: "start" }); }));
    $$("[data-go]", panel).forEach((b) => b.addEventListener("click", () => { selectChapter(modEl, mod, +b.dataset.go); modEl.scrollIntoView({ behavior: "smooth", block: "start" }); }));
    $$("[data-show-all]", panel).forEach((b) => b.addEventListener("click", () => { const box = b.closest(".task"); const all = $$(".cq-answer", box); const open = !all.every((d) => d.open); all.forEach((d) => { d.open = open; }); b.textContent = open ? "Скрыть все ответы" : "Показать все ответы"; }));
    bindReaderTools(panel); bindQuiz(panel); bindTF(panel); bindGaps(panel); bindVocab(panel); bindRetell(panel); bindNotes(panel);
  }
  function selectChapter(modEl, mod, i) {
    Tip.hide();
    $$("[data-ch]", modEl).forEach((b) => { const on = +b.dataset.ch === i; b.classList.toggle("active", on); b.setAttribute("aria-selected", String(on)); });
    renderChapter(modEl, mod, i);
  }
  function bindCourse(modEl, mod) {
    $$("[data-ch]", modEl).forEach((b) => b.addEventListener("click", () => selectChapter(modEl, mod, +b.dataset.ch)));
    renderChapter(modEl, mod, Math.min(LS.get(`kvw-ch:${mod.id}`, 0), window.KVW_TEXTS[mod.text].chapters.length - 1));
  }

  /* ---------------- Simple reading ---------------- */
  function readingHTML(mod) {
    const data = window.KVW_TEXTS[mod.text];
    return `<article class="module" id="${mod.id}"><header class="module-head"><div><p class="eyebrow">${esc(mod.kicker || "Текст")}</p><h3>${esc(mod.title)}</h3>${mod.author ? `<p class="module-author">${esc(mod.author)}</p>` : ""}</div><p class="module-desc">${esc(mod.desc || "")}</p></header>
      <div class="reader-wrap">${readerToolsHTML()}<div class="reader-text" data-text-key="${mod.text}" lang="${data.lang}">${data.chapters.map((c, i) => chapterHTML(mod.text, i)).join("")}</div>
      ${mod.translation ? `<details class="summary-ru"><summary>Русский перевод</summary><p>${esc(mod.translation)}</p></details>` : ""}</div></article>`;
  }

  /* ---------------- Workshop (C1) ---------------- */
  function workshopHTML(mod) {
    const W = window.KVW_VELDT.workshop;
    return `<article class="module workshop" id="${mod.id}"><header class="module-head"><div><p class="eyebrow">Рабочая тетрадь · Слон в комнате</p><h3>${esc(mod.title)}</h3><p class="module-author">READ → UNDERSTAND → INTERPRET → TRANSLATE</p></div><p class="module-desc">${esc(W.intro)}</p></header>
      <details class="terms" open><summary>Термины переводчика</summary><div class="terms-grid">${W.terms.map(([t, d, q]) => `<div class="term"><strong lang="en">${esc(t)}</strong><span>${esc(d)}</span><em>${esc(q)}</em></div>`).join("")}</div></details>
      ${W.tasks.map((t) => `<section class="task ws-task"><header class="task-head"><h4>${esc(t.title)}</h4>${t.chapter ? `<span class="tag">Глава ${t.chapter}</span>` : ""}</header>
        ${t.quote ? `<blockquote lang="en">${esc(t.quote)}</blockquote>` : ""}
        ${t.options ? `<div class="ws-options">${t.options.map(([l, v]) => `<div class="ws-opt"><span>${esc(l)}</span><p>${esc(v)}</p></div>`).join("")}</div>` : ""}
        <p class="ws-prompt">${esc(t.prompt)}</p><textarea data-note="workshop:${t.id}" placeholder="Мой вариант и аргументация (сохраняется автоматически)"></textarea></section>`).join("")}
      <section class="task"><header class="task-head"><h4>Шесть вопросов переводчика</h4></header><ol class="method" lang="en">${W.method.map((m) => `<li>${esc(m)}</li>`).join("")}</ol>
        <h5 class="sub-h">Чек-лист самопроверки</h5><ul class="check-list">${W.checklist.map((c, i) => `<li><label><input type="checkbox" data-check-key="workshop:${i}"> ${esc(c)}</label></li>`).join("")}</ul>
        <p class="ws-final" lang="en">A translation is an argument.</p></section></article>`;
  }

  /* ---------------- Deck (cards / quiz / match) ---------------- */
  function deckHTML(mod) {
    return `<article class="module deck" id="${mod.id}" data-deck><header class="module-head"><div><p class="eyebrow">${esc(mod.kicker || "Слова")}</p><h3>${esc(mod.title)}</h3></div><p class="module-desc">${esc(mod.desc || "")}</p></header>
      <div class="seg deck-modes" role="tablist">${mod.modes.map((m, i) => `<button type="button" data-dmode="${m}" aria-pressed="${i === 0}">${{ cards: "Карточки", quiz: "Викторина", match: "Найди пару" }[m]}</button>`).join("")}</div>
      <div class="deck-body"></div></article>`;
  }
  function bindDeck(el, mod) {
    const list = mod.words();
    const body = $(".deck-body", el);
    let idx = 0, score = 0;
    const cards = () => {
      const w = list[idx];
      body.innerHTML = `<div class="flash-wrap"><button type="button" class="flash" aria-label="Перевернуть карточку"><span class="flash-front"><b lang="${mod.lang}">${esc(w.word)}</b><i>${esc(w.pronunciation || "")}</i><small>нажми, чтобы перевернуть</small></span><span class="flash-back"><b>${esc(w.answer)}</b><span lang="${mod.lang}">${esc(w.example || "")}</span><small>${esc(w.translation || "")}</small></span></button></div>
        <div class="deck-ctrl"><button type="button" class="btn" data-prev aria-label="Назад">←</button><output>${pad(idx + 1)} / ${pad(list.length)}</output><button type="button" class="btn" data-next aria-label="Вперёд">→</button></div>`;
      $(".flash", body).addEventListener("click", (e) => e.currentTarget.classList.toggle("flipped"));
      $("[data-prev]", body).addEventListener("click", () => { idx = (idx - 1 + list.length) % list.length; cards(); });
      $("[data-next]", body).addEventListener("click", () => { idx = (idx + 1) % list.length; cards(); });
    };
    const quiz = () => {
      const w = list[Math.floor(Math.random() * list.length)];
      const opts = shuffle([w, ...shuffle(list.filter((x) => x !== w)).slice(0, 3)]);
      body.innerHTML = `<div class="task"><p class="deck-q">Как переводится <b lang="${mod.lang}">${esc(w.word)}</b>?</p><div class="opts">${opts.map((o) => `<button type="button" class="opt" data-ok="${o === w}">${esc(o.answer)}</button>`).join("")}</div><p class="fb" aria-live="polite"></p><footer class="task-foot"><output class="score">Верно: ${score}</output><button type="button" class="btn btn-dark" data-next>Следующий →</button></footer></div>`;
      let done = false;
      $$(".opt", body).forEach((b) => b.addEventListener("click", () => { if (done) return; done = true; const ok = b.dataset.ok === "true"; b.classList.add(ok ? "ok" : "no"); if (!ok) $('.opt[data-ok="true"]', body).classList.add("ok"); if (ok) score++; $(".score", body).textContent = `Верно: ${score}`; $(".fb", body).textContent = ok ? "Верно ✦" : `Правильно: ${w.answer}`; }));
      $("[data-next]", body).addEventListener("click", quiz);
    };
    const match = () => {
      const pick = shuffle(list).slice(0, Math.min(6, list.length));
      const left = shuffle(pick), right = shuffle(pick);
      body.innerHTML = `<div class="task"><p class="deck-q">Соедини слово с переводом</p><div class="match"><div>${left.map((w) => `<button type="button" class="opt" data-side="l" data-id="${list.indexOf(w)}" lang="${mod.lang}">${esc(w.word)}</button>`).join("")}</div><div>${right.map((w) => `<button type="button" class="opt" data-side="r" data-id="${list.indexOf(w)}">${esc(w.answer)}</button>`).join("")}</div></div><p class="fb" aria-live="polite"></p><footer class="task-foot"><button type="button" class="btn btn-dark" data-new>Новая подборка ↻</button></footer></div>`;
      let sel = null, found = 0;
      $$(".match .opt", body).forEach((b) => b.addEventListener("click", () => {
        if (b.disabled) return;
        if (!sel || sel.dataset.side === b.dataset.side) { $$(".match .opt.sel", body).forEach((x) => x.classList.remove("sel")); sel = b; b.classList.add("sel"); return; }
        if (sel.dataset.id === b.dataset.id) { [sel, b].forEach((x) => { x.classList.remove("sel"); x.classList.add("ok"); x.disabled = true; }); found++; $(".fb", body).textContent = found === pick.length ? "Все пары найдены ✦" : "Пара!"; }
        else { b.classList.add("no"); setTimeout(() => b.classList.remove("no"), 500); sel.classList.remove("sel"); $(".fb", body).textContent = "Попробуй ещё"; }
        sel = null;
      }));
      $("[data-new]", body).addEventListener("click", match);
    };
    const modes = { cards, quiz, match };
    $$("[data-dmode]", el).forEach((b) => b.addEventListener("click", () => { $$("[data-dmode]", el).forEach((x) => x.setAttribute("aria-pressed", String(x === b))); modes[b.dataset.dmode](); }));
    modes[mod.modes[0]]();
  }

  /* ---------------- Numbers ---------------- */
  const NW = {
    en: ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"],
    de: ["null", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf", "dreizehn", "vierzehn", "fünfzehn", "sechzehn", "siebzehn", "achtzehn", "neunzehn"],
    ka: ["ნული", "ერთი", "ორი", "სამი", "ოთხი", "ხუთი", "ექვსი", "შვიდი", "რვა", "ცხრა", "ათი", "თერთმეტი", "თორმეტი", "ცამეტი", "თოთხმეტი", "თხუთმეტი", "თექვსმეტი", "ჩვიდმეტი", "თვრამეტი", "ცხრამეტი"]
  };
  const DEC = { en: ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"], de: ["", "", "zwanzig", "dreißig", "vierzig", "fünfzig", "sechzig", "siebzig", "achtzig", "neunzig"], ka: { 20: "ოცი", 30: "ოცდაათი", 40: "ორმოცი", 50: "ორმოცდაათი", 60: "სამოცი", 70: "სამოცდაათი", 80: "ოთხმოცი", 90: "ოთხმოცდაათი" } };
  const KA_STEM = { 20: "ოც", 40: "ორმოც", 60: "სამოც", 80: "ოთხმოც" };
  const YEARS = [1900, 1901, 1914, 1923, 1945, 1961, 1989, 1998, 1999, 2000, 2001, 2005, 2008, 2010, 2012, 2020, 2024, 2026, 2030];
  function card(l, v) {
    if (v < 20) return NW[l][v];
    if (l === "ka") { if (v === 100) return "ასი"; if (DEC.ka[v]) return DEC.ka[v]; const b = Math.floor((v - 1) / 20) * 20; return `${KA_STEM[b]}და${card("ka", v - b)}`; }
    if (v === 100) return l === "de" ? "einhundert" : "one hundred";
    const t = Math.floor(v / 10), r = v % 10;
    if (l === "en") return DEC.en[t] + (r ? `-${NW.en[r]}` : "");
    return r ? `${r === 1 ? "ein" : NW.de[r]}und${DEC.de[t]}` : DEC.de[t];
  }
  function year(l, y) {
    if (l === "de") return y < 2000 ? `${NW.de[Math.floor(y / 100)]}hundert${y % 100 ? card("de", y % 100) : ""}` : `zweitausend${y % 100 ? card("de", y % 100) : ""}`;
    if (l === "en") { if (y < 2000) { const r = y % 100; if (!r) return "nineteen hundred"; if (r < 10) return `nineteen oh ${NW.en[r]}`; return `nineteen ${card("en", r)}`; } if (y === 2000) return "two thousand"; if (y < 2010) return `two thousand and ${card("en", y % 100)}`; return `twenty ${card("en", y % 100)}`; }
    if (y < 2000) { const r = y % 100; return `ათას ცხრაას${r ? ` ${card("ka", r)}` : "ი"}`; }
    if (y === 2000) return "ორი ათასი";
    return `ორი ათას ${card("ka", y % 100)}`;
  }
  const NUM_NOTE = { ka: "В грузинском счёт от 20 до 99 строится по двадцатеричной системе: 47 = ორმოცდაშვიდი (40 + 7). Год: 1998 — ათას ცხრაას ოთხმოცდათვრამეტი.", de: "В составных числах 21–99 единицы ставятся перед десятками: 21 = einundzwanzig. Годы до 2000: 1998 — neunzehnhundertachtundneunzig; после: zweitausendeins.", en: "Составные числа 21–99 пишутся через дефис: twenty-one. Годы: 1998 — nineteen ninety-eight; 2001 — two thousand and one." };
  function numbersHTML(mod) {
    return `<article class="module" id="${mod.id}" data-numbers="${mod.lang}"><header class="module-head"><div><p class="eyebrow">Практика</p><h3>${esc(mod.title)}</h3></div><p class="module-desc">${esc(NUM_NOTE[mod.lang])}</p></header>
      <div class="seg"><button type="button" data-nmode="c" aria-pressed="true">Числа 1–100</button><button type="button" data-nmode="y" aria-pressed="false">Годы</button></div>
      <div class="task num-task"><strong class="num-big" data-num></strong><p class="deck-q" data-nq></p><div class="opts" data-nopts></div><p class="fb" aria-live="polite"></p><footer class="task-foot"><output class="score" data-nscore>Верно: 0</output><button type="button" class="btn btn-dark" data-nnext>Дальше →</button></footer></div></article>`;
  }
  function bindNumbers(el, mod) {
    let m = "c", score = 0;
    const l = mod.lang;
    const render = () => {
      const isY = m === "y";
      const v = isY ? YEARS[Math.floor(Math.random() * YEARS.length)] : 1 + Math.floor(Math.random() * 100);
      const ans = isY ? year(l, v) : card(l, v);
      const set = new Set([ans]);
      while (set.size < 4) { const d = isY ? YEARS[Math.floor(Math.random() * YEARS.length)] : 1 + Math.floor(Math.random() * 100); if (d !== v) set.add(isY ? year(l, d) : card(l, d)); }
      $("[data-num]", el).textContent = v;
      $("[data-nq]", el).textContent = isY ? `Как произносится год ${v}?` : "Как это число пишется словами?";
      $(".fb", el).textContent = "";
      let done = false;
      $("[data-nopts]", el).innerHTML = shuffle([...set]).map((o) => `<button type="button" class="opt" lang="${l}" data-ok="${o === ans}">${esc(o)}</button>`).join("");
      $$("[data-nopts] .opt", el).forEach((b) => b.addEventListener("click", () => { if (done) return; done = true; const ok = b.dataset.ok === "true"; b.classList.add(ok ? "ok" : "no"); if (!ok) $('[data-nopts] .opt[data-ok="true"]', el).classList.add("ok"); if (ok) score++; $("[data-nscore]", el).textContent = `Верно: ${score}`; $(".fb", el).textContent = ok ? "Верно ✦" : `Правильно: ${ans}`; }));
    };
    $$("[data-nmode]", el).forEach((b) => b.addEventListener("click", () => { m = b.dataset.nmode; $$("[data-nmode]", el).forEach((x) => x.setAttribute("aria-pressed", String(x === b))); render(); }));
    $("[data-nnext]", el).addEventListener("click", render);
    render();
  }

  /* ---------------- Grammar ---------------- */
  const CONJ = {
    de: [{ verb: "haben", gloss: "иметь", forms: ["habe", "hast", "hat", "haben", "habt", "haben"] }, { verb: "sein", gloss: "быть", forms: ["bin", "bist", "ist", "sind", "seid", "sind"] }, { verb: "wollen", gloss: "хотеть", forms: ["will", "willst", "will", "wollen", "wollt", "wollen"] }],
    en: [{ verb: "have", gloss: "иметь", forms: ["have", "have", "has", "have", "have", "have"] }, { verb: "be", gloss: "быть", forms: ["am", "are", "is", "are", "are", "are"] }, { verb: "want", gloss: "хотеть", forms: ["want", "want", "wants", "want", "want", "want"] }],
    ka: [{ verb: "ქონა", gloss: "иметь", forms: ["მაქვს", "გაქვს", "აქვს", "გვაქვს", "გაქვთ", "აქვთ"] }, { verb: "ყოფნა", gloss: "быть", forms: ["ვარ", "ხარ", "არის", "ვართ", "ხართ", "არიან"] }, { verb: "სურვილი · მინდა", gloss: "хотеть", forms: ["მინდა", "გინდა", "უნდა", "გვინდა", "გინდათ", "უნდათ"] }]
  };
  const PERSONS = ["я", "ты", "он / она", "мы", "вы", "они"];
  function grammarHTML(mod) {
    const g = window.LESSONS?.grammar?.[mod.lang] || [];
    return `<article class="module" id="${mod.id}"><header class="module-head"><div><p class="eyebrow">Грамматика</p><h3>${esc(mod.title)}</h3></div><p class="module-desc">Формы настоящего времени и краткий справочник с правилами.</p></header>
      <div class="verb-grid2">${CONJ[mod.lang].map((v) => `<div class="verb-card2"><h4 lang="${mod.lang}">${esc(v.verb)} <small>${esc(v.gloss)}</small></h4><table>${v.forms.map((f, i) => `<tr><th>${PERSONS[i]}</th><td lang="${mod.lang}">${esc(f)}</td></tr>`).join("")}</table></div>`).join("")}</div>
      <div class="guide-grid">${g.map((it, i) => `<div class="guide-card"><span>${pad(i + 1)}</span><h4>${esc(it.title)}</h4><p>${esc(it.detail)}</p></div>`).join("")}</div></article>`;
  }

  /* ---------------- Page ---------------- */
  function moduleHTML(mod) {
    switch (mod.type) {
      case "course": return courseHTML(mod);
      case "reading": return readingHTML(mod);
      case "workshop": return workshopHTML(mod);
      case "deck": return deckHTML(mod);
      case "numbers": return numbersHTML(mod);
      case "grammar": return grammarHTML(mod);
      default: return "";
    }
  }
  function bindModule(mod) {
    const el = document.getElementById(mod.id);
    if (!el) return;
    if (mod.type === "course") bindCourse(el, mod);
    if (mod.type === "deck") bindDeck(el, mod);
    if (mod.type === "numbers") bindNumbers(el, mod);
    if (mod.type === "reading") bindReaderTools(el);
    if (mod.type === "workshop") bindNotes(el);
  }
  function initPage() {
    const lang = document.body.dataset.lang;
    const cfg = window.KVW_LEVELS?.[lang];
    if (!cfg) return;
    document.documentElement.style.setProperty("--reader-scale", LS.get("kvw-font", 1));
    const nav = $("#level-nav"), panel = $("#level-panel");
    nav.innerHTML = LEVELS.map((l) => { const n = (cfg.levels[l] || []).length; return `<button type="button" class="lvl" role="tab" data-level="${l}" aria-selected="false"><b>${LEVEL_LABEL[l]}</b><small>${LEVEL_NOTE[l]}</small><em>${n ? `${n} ${n === 1 ? "модуль" : n < 5 ? "модуля" : "модулей"}` : "скоро"}</em></button>`; }).join("");
    const show = (level, push = true) => {
      Tip.hide();
      $$(".lvl", nav).forEach((b) => { const on = b.dataset.level === level; b.classList.toggle("active", on); b.setAttribute("aria-selected", String(on)); if (on && nav.scrollWidth > nav.clientWidth) nav.scrollLeft = b.offsetLeft - nav.clientWidth / 2 + b.offsetWidth / 2; });
      const mods = cfg.levels[level] || [];
      panel.innerHTML = `<div class="level-intro"><h2>Уровень ${LEVEL_LABEL[level]} <em>· ${LEVEL_NOTE[level].toLowerCase()}</em></h2><p>${esc(cfg.intro?.[level] || "")}</p>${mods.length > 1 ? `<nav class="mod-index" aria-label="Модули уровня">${mods.map((m) => `<a href="#${level}/${m.id}">${esc(m.title)}</a>`).join("")}</nav>` : ""}</div>
        ${mods.length ? mods.map(moduleHTML).join("") : `<div class="module empty"><span>✦</span><h3>Материалы уровня ${LEVEL_LABEL[level]} готовятся</h3><p>Здесь появятся тексты, викторины и задания этого уровня. Пока можно заглянуть на соседние уровни.</p></div>`}`;
      mods.forEach(bindModule);
      if (push && location.hash.slice(1).split("/")[0] !== level) history.replaceState(null, "", `#${level}`);
    };
    nav.addEventListener("click", (e) => { const b = e.target.closest(".lvl"); if (b) show(b.dataset.level); });
    const route = () => {
      const [lv, mod] = decodeURIComponent(location.hash.slice(1)).split("/");
      const level = LEVELS.includes(lv) ? lv : LS.get(`kvw-level:${lang}`, cfg.default);
      if (!$(".lvl.active") || $(".lvl.active").dataset.level !== level) show(level, false);
      LS.set(`kvw-level:${lang}`, level);
      if (mod) requestAnimationFrame(() => document.getElementById(mod)?.scrollIntoView({ behavior: "smooth", block: "start" }));
    };
    addEventListener("hashchange", route);
    route();
  }

  /* ---------------- Header / booking ---------------- */
  function initChrome() {
    const btn = $(".menu-toggle"), nav = $("#site-nav");
    btn?.addEventListener("click", () => { const open = btn.getAttribute("aria-expanded") !== "true"; btn.setAttribute("aria-expanded", String(open)); nav.classList.toggle("open", open); });
    const dialog = document.createElement("dialog");
    dialog.className = "booking-dialog";
    dialog.innerHTML = `<form><button type="button" class="dialog-close" aria-label="Закрыть">×</button><p class="eyebrow">Karolina vs. The World</p><h2>Записаться на урок</h2><p class="booking-lead">Выбери язык и формат занятия — групповой или индивидуальный.</p><label>Язык<select name="language"><option value="de">Немецкий</option><option value="en">Английский</option><option value="ka">Грузинский</option></select></label><fieldset><legend>Формат занятий</legend><label class="radio-choice"><input type="radio" name="format" value="Групповые занятия" checked> Групповые занятия</label><label class="radio-choice"><input type="radio" name="format" value="Индивидуальные занятия"> Индивидуальные занятия</label></fieldset><label>Имя<input name="name" autocomplete="name" required placeholder="Как к тебе обращаться"></label><label>Контакт для ответа<input name="contact" required placeholder="Email или Telegram"></label><label>Удобная дата (необязательно)<input name="date" type="date"></label><button class="button button-dark booking-submit" type="submit">Подготовить заявку <span>↗</span></button><p class="booking-note">Форма подготовит текст заявки, который можно отправить в удобный мессенджер.</p><output class="booking-output" aria-live="polite"></output></form>`;
    document.body.append(dialog);
    $(".dialog-close", dialog).addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
    $$("[data-booking-open]").forEach((b) => b.addEventListener("click", () => { $("[name=language]", dialog).value = b.dataset.bookingLanguage || document.body.dataset.lang || "de"; $(".booking-output", dialog).textContent = ""; dialog.showModal(); }));
    $("form", dialog).addEventListener("submit", async (e) => {
      e.preventDefault();
      const f = new FormData(e.currentTarget);
      const msg = ["Заявка на урок — Karolina vs. The World", `Язык: ${{ de: "Немецкий", en: "Английский", ka: "Грузинский" }[f.get("language")]}`, `Формат: ${f.get("format")}`, `Имя: ${f.get("name")}`, `Контакт: ${f.get("contact")}`, f.get("date") ? `Удобная дата: ${f.get("date")}` : ""].filter(Boolean).join("\n");
      const out = $(".booking-output", dialog); out.textContent = msg;
      try { await navigator.clipboard.writeText(msg); out.textContent += "\n\nЗаявка скопирована. Отправь её по выбранному каналу связи."; } catch { out.textContent += "\n\nСкопируй этот текст и отправь его по выбранному каналу связи."; }
    });
  }

  window.KVW_LEARN = { Tip, chapterHTML };
  document.addEventListener("DOMContentLoaded", () => { Tip.bind(); initChrome(); initPage(); });
})();
