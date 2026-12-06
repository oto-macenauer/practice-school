/**
 * Question engine: turns a content item into a serializable "run"
 * (list of cards), renders cards one by one, persists state after
 * every answer and reports results.
 *
 * Flow: practice/lesson/mistakes — correct answer shows feedback and
 * advances automatically; wrong answer keeps feedback + explanation until
 * the kid taps anywhere / presses Enter. Tests give no feedback during the
 * run and show a full answer review on the results screen.
 *
 * Two settings shape that flow (js/store.js, Nastavení): `confirm` puts a
 * "Potvrdit" button between choosing an option and evaluating it, `autoNext`
 * (on by default) moves on by itself once the answer was right.
 *
 * Section types: choice, match, write, spell, letters, scramble, order, gap-text, essay (see docs/PLAN.md §4).
 */
School.engine = (() => {
  const { shuffle, esc, el, normalize, sameSentence, speakButton, plural } = School.util;

  const XP_CORRECT = 10;
  const XP_STREAK_BONUS = 5;
  const MATCH_OPTIONS = 4;
  const ADVANCE_MS = 1200;       // after a correct answer in practice
  const ADVANCE_MS_YOUNG = 1800;
  const TEST_ADVANCE_MS = 350;   // just long enough to see the tapped choice

  // ---------------------------------------------------------------- keys

  /**
   * Stable key for mistake tracking (docs/PLAN.md §4): "<sectionId>|<text>".
   * Section prefix keeps identical prompts in different sections apart.
   */
  function itemKey(section, item) {
    let base = item.prompt;
    if (section.type === "spell" || section.type === "letters" || section.type === "scramble") base = item.word;
    else if (section.type === "order") base = item.answer;
    // Grid and staff puzzles share a prompt ("Jaká je to nota?"); the picture tells them apart.
    if (item.grid) base += "|" + item.grid.map((r) => r.join(" ")).join("/");
    if (item.staff) base += "|" + School.notation.key(item.staff);
    return section.id + "|" + base;
  }

  function gapKey(section, n) {
    return section.id + "|#" + n;
  }

  // ---------------------------------------------------------------- building a run

  function resolvePick(section, length) {
    if (section.pick === "auto") return length;
    if (typeof section.pick === "number") return section.pick;
    return Infinity;
  }

  /** Apply `groups` (e.g. {reading: 2}) — keep only N random sections of each group. */
  function selectSections(content, sectionIds) {
    let sections = content.sections.map((s, i) => Object.assign({ _idx: i }, s));
    if (sectionIds && sectionIds.length) {
      sections = sections.filter((s) => sectionIds.indexOf(s.id) !== -1);
    }
    const groups = content.groups || {};
    Object.keys(groups).forEach((g) => {
      const inGroup = sections.filter((s) => s.group === g);
      if (inGroup.length <= groups[g]) return;
      const keep = shuffle(inGroup).slice(0, groups[g]).map((s) => s._idx);
      sections = sections.filter((s) => s.group !== g || keep.indexOf(s._idx) !== -1);
    });
    return sections;
  }

  function prepareCard(section, item, passage, allItems) {
    const card = {
      s: section._idx,
      type: section.type,
      key: itemKey(section, item),
      // An essay earns one point per ticked self-check criterion.
      points: section.type === "essay" ? section.checklist.length : 1,
      item: Object.assign({}, item)
    };
    if (passage) card.passage = passage;

    if (section.type === "choice") {
      card.item.options = shuffle(item.options);
    } else if (section.type === "match") {
      const others = [];
      shuffle(allItems).forEach((o) => {
        if (o.answer !== item.answer && others.indexOf(o.answer) === -1) others.push(o.answer);
      });
      card.item.options = shuffle([item.answer].concat(others.slice(0, MATCH_OPTIONS - 1)));
    } else if (section.type === "order") {
      card.item.words = shuffle(item.words);
    } else if (section.type === "scramble") {
      card.item.letters = scrambled(item.word);
    }
    return card;
  }

  /** Letters in random order, never left as the word itself (unless every letter is the same). */
  function scrambled(word) {
    const letters = [...word];
    let mixed = shuffle(letters);
    for (let i = 0; i < 10 && mixed.join("") === word; i++) mixed = shuffle(letters);
    return mixed;
  }

  function gapCard(section) {
    return {
      s: section._idx,
      type: "gap-text",
      key: gapKey(section, 1),
      keys: section.blanks.map((_, i) => gapKey(section, i + 1)),
      points: section.blanks.length,
      item: { text: section.text, wordBank: shuffle(section.wordBank), blanks: section.blanks }
    };
  }

  /**
   * opts: { mode: "normal"|"mistakes", mistakes: [key], length: 3|5|10, sectionIds?: [id] }
   */
  function buildRun(content, opts) {
    const mistakesMode = opts.mode === "mistakes";
    const mistakeSet = {};
    (opts.mistakes || []).forEach((k) => { mistakeSet[k] = true; });

    const sections = mistakesMode
      ? content.sections.map((s, i) => Object.assign({ _idx: i }, s))
      : selectSections(content, opts.sectionIds);

    let cards = [];
    sections.forEach((section) => {
      if (section.type === "gap-text") {
        const card = gapCard(section);
        if (!mistakesMode || card.keys.some((k) => mistakeSet[k])) cards.push(card);
        return;
      }

      // Reading sections may hold several passages; normally pick one.
      let chunks;
      if (section.passages) {
        chunks = mistakesMode
          ? section.passages
          : [section.passages[Math.floor(Math.random() * section.passages.length)]];
      } else {
        chunks = [{ passage: section.passage, items: section.items }];
      }

      chunks.forEach((chunk) => {
        let items = chunk.items || [];
        if (mistakesMode) {
          items = items.filter((it) => mistakeSet[itemKey(section, it)]);
        } else {
          // Cloze gaps and reading questions follow the text, so they keep their order.
          const pool = section.ordered ? items : shuffle(items);
          items = pool.slice(0, resolvePick(section, opts.length || 5));
        }
        items.forEach((it) => cards.push(prepareCard(section, it, chunk.passage, section.items || chunk.items)));
      });
    });

    return {
      contentId: content.id,
      mode: opts.mode || "normal",
      cards,
      current: 0,
      answered: false,
      score: 0,
      total: cards.reduce((n, c) => n + c.points, 0),
      streak: 0,
      bestStreak: 0,
      xp: 0,
      mistakes: [],
      fixed: [],
      perSection: {},
      version: 1
    };
  }

  // ---------------------------------------------------------------- grading helpers

  function schoolGrade(pct) {
    if (pct >= 90) return 1;
    if (pct >= 75) return 2;
    if (pct >= 60) return 3;
    if (pct >= 30) return 4;
    return 5;
  }

  const GRADE_LABELS = { 1: "výborně", 2: "chvalitebně", 3: "dobře", 4: "dostatečně", 5: "nedostatečně" };

  function stars(pct) {
    return pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 40 ? 1 : 0;
  }

  function starString(n) {
    return "★★★".slice(0, n) + "☆☆☆".slice(0, 3 - n);
  }

  // ---------------------------------------------------------------- runner

  /**
   * Start or resume a run inside `root`.
   * ctx: { content, profile, settings, mode, young, onExit() }
   */
  async function start(root, ctx) {
    const { content, profile } = ctx;
    const Store = School.Store;
    const mode = ctx.mode || "normal";

    const saved = await Store.getSession(profile.id, content.id, mode);
    if (saved && saved.version === 1 && saved.cards && saved.current < saved.cards.length) {
      return run(root, ctx, saved);
    }
    await Store.clearSession(profile.id, content.id, mode);

    if (mode === "mistakes") {
      const progress = await Store.getProgress(profile.id);
      const entry = progress.items[content.id];
      const state = buildRun(content, { mode, mistakes: entry ? entry.mistakes : [] });
      if (!state.cards.length) return renderNoMistakes(root, ctx);
      return run(root, ctx, state);
    }

    renderIntro(root, ctx);
  }

  function renderIntro(root, ctx) {
    const { content, settings } = ctx;
    const hasAuto = content.sections.some((s) => s.pick === "auto");
    const pickSections = content.kind === "practice" && content.sections.length > 1;

    root.innerHTML = "";
    const card = el("div", "intro-card");
    card.innerHTML =
      `<div class="intro-icon">${esc(content.icon || "📝")}</div>` +
      `<h2>${esc(content.title)}</h2>` +
      (content.description ? `<p class="muted">${esc(content.description)}</p>` : "");

    let checkboxes = [];
    if (pickSections) {
      const box = el("fieldset", "section-picker");
      box.innerHTML = "<legend>Co chceš procvičit?</legend>";
      content.sections.forEach((s) => {
        const label = el("label", "check-row");
        label.innerHTML = `<input type="checkbox" value="${esc(s.id)}" checked> <span>${esc(s.icon || "•")} ${esc(s.title)}</span>`;
        box.appendChild(label);
        checkboxes.push(label.querySelector("input"));
      });
      box.insertBefore(School.util.bulkButtons(checkboxes), box.children[1]);
      card.appendChild(box);
    }

    let length = settings.length;
    if (hasAuto) {
      const lens = el("div", "length-picker");
      lens.innerHTML = '<span class="muted">Počet otázek v každé části:</span>';
      [[3, "Krátce"], [5, "Středně"], [10, "Dlouze"]].forEach(([n, label]) => {
        const b = el("button", "chip" + (n === length ? " active" : ""), `${label} (${n})`);
        b.type = "button";
        b.dataset.len = n;
        b.addEventListener("click", () => {
          length = n;
          lens.querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c === b));
        });
        lens.appendChild(b);
      });
      card.appendChild(lens);
    }

    const actions = el("div", "intro-actions");
    const startBtn = el("button", "btn btn-primary btn-big", "Začít");
    startBtn.id = "start-btn";
    startBtn.addEventListener("click", async () => {
      const sectionIds = checkboxes.filter((c) => c.checked).map((c) => c.value);
      if (pickSections && !sectionIds.length) {
        startBtn.textContent = "Vyber aspoň jednu část";
        return;
      }
      if (hasAuto && length !== settings.length) {
        settings.length = length;
        await School.Store.saveSettings(ctx.profile.id, settings);
      }
      const state = buildRun(content, { mode: "normal", length, sectionIds });
      run(root, ctx, state);
    });
    actions.appendChild(startBtn);
    const printLink = el("a", "btn btn-secondary", "🖨️ Vytisknout");
    printLink.href = "#/print/" + encodeURIComponent(content.id);
    actions.appendChild(printLink);
    card.appendChild(actions);
    root.appendChild(card);
  }

  function renderNoMistakes(root, ctx) {
    root.innerHTML =
      '<div class="results-card">' +
      '<div class="results-emoji">🎉</div>' +
      "<h2>Žádné chyby k procvičení!</h2>" +
      '<p class="muted">Buď jsi všechno zvládl/a, nebo jsi tohle ještě nezkoušel/a.</p>' +
      `<div class="results-buttons"><a class="btn btn-primary" href="#/run/${encodeURIComponent(ctx.content.id)}">Spustit celé</a></div>` +
      "</div>";
  }

  /** Main loop over cards. `state` is mutated and persisted after each answer. */
  function run(root, ctx, state) {
    const { content, profile } = ctx;
    const Store = School.Store;
    const lang = content.subjectInfo.speechLang;
    const young = ctx.young;
    const mistakesMode = state.mode === "mistakes";
    const testMode = content.kind === "test" && !mistakesMode;
    const prefs = ctx.settings || {};
    const needConfirm = prefs.confirm === true;
    const autoNext = prefs.autoNext !== false;

    const persist = () => Store.saveSession(profile.id, content.id, state.mode, state);

    if (state.answered) {
      state.current++;
      state.answered = false;
    }
    if (state.current >= state.cards.length) return finish();
    persist();
    renderCard();

    function renderCard() {
      const card = state.cards[state.current];
      const section = content.sections[card.s];
      const n = state.cards.length;

      root.innerHTML = "";

      const toolbar = el("div", "run-toolbar");
      toolbar.innerHTML =
        `<span class="progress-text">Otázka ${state.current + 1} z ${n}` +
        (mistakesMode ? ' <span class="tag tag-warn">Oprava chyb</span>' : "") + "</span>";
      const restart = el("button", "btn btn-small btn-ghost", "Začít znovu");
      restart.id = "restart-btn";
      restart.addEventListener("click", async () => {
        await Store.clearSession(profile.id, content.id, state.mode);
        start(root, ctx);
      });
      toolbar.appendChild(restart);
      root.appendChild(toolbar);

      root.appendChild(el("div", "progress", `<div class="progress-fill" style="width:${(state.current / n) * 100}%"></div>`));

      // Tests don't reveal the score mid-run.
      if (!testMode) {
        const hud = el("div", "hud");
        hud.innerHTML = young
          ? `<div class="hud-item"><span class="hud-label">Hvězdičky</span><span class="hud-value" id="hud-score">⭐ ${state.score}</span></div>`
          : `<div class="hud-item"><span class="hud-label">XP</span><span class="hud-value" id="hud-xp">${state.xp}</span></div>` +
            `<div class="hud-item"><span class="hud-label">Správně</span><span class="hud-value" id="hud-score">${state.score}</span></div>` +
            `<div class="hud-item"><span class="hud-label">Série</span><span class="hud-value" id="hud-streak">${state.streak}</span></div>`;
        root.appendChild(hud);
      }

      const qc = el("div", "question-card");
      qc.dataset.type = card.type;
      qc.dataset.index = state.current;
      const head = el("div", "section-head");
      head.innerHTML = `<span class="section-icon">${esc(section.icon || content.subjectInfo.icon)}</span><span>${esc(section.title)}</span>`;
      qc.appendChild(head);
      if (section.instructions) qc.appendChild(el("p", "instructions", esc(section.instructions)));
      if (section.image) {
        const img = el("img", "section-img");
        img.src = section.image;
        img.alt = "";
        img.loading = "lazy";
        qc.appendChild(img);
      }
      if (card.passage) {
        const det = el("details", "passage");
        det.open = true;
        det.innerHTML = "<summary>Text ke čtení</summary>" +
          String(card.passage).split(/\n\s*\n/).map((p) => `<p>${esc(p)}</p>`).join("");
        qc.appendChild(det);
      }

      const body = el("div", "question-body");
      qc.appendChild(body);
      const feedback = el("div", "feedback");
      feedback.id = "feedback";
      qc.appendChild(feedback);
      root.appendChild(qc);

      const next = el("button", "btn btn-primary btn-big next-btn", state.current < n - 1 ? "Další otázka →" : "Zobrazit výsledky");
      next.id = "next-btn";
      next.hidden = true;
      next.addEventListener("click", advance);
      root.appendChild(next);

      // Tap-anywhere / Enter listeners after a wrong answer; aborted on advance or navigation.
      const listeners = new AbortController();
      let advanced = false;

      function advance() {
        if (advanced) return;
        advanced = true;
        listeners.abort();
        // Navigated away meanwhile: the answer is saved, resume moves on.
        if (!qc.isConnected) return;
        state.current++;
        state.answered = false;
        persist();
        if (state.current < state.cards.length) {
          renderCard();
          window.scrollTo(0, 0);
        } else {
          finish();
        }
      }

      /**
       * Let the kid move on by tapping anywhere or pressing Enter. `showButton`
       * adds the visible button too (wrong answer); after a correct answer the
       * tap only skips the short pause before the next question.
       */
      function waitForContinue(showButton) {
        if (showButton) {
          next.hidden = false;
          next.focus({ preventScroll: true });
        }
        const signal = listeners.signal;
        window.addEventListener("hashchange", () => listeners.abort(), { signal });
        // Deferred so the answering tap itself doesn't count.
        setTimeout(() => {
          if (signal.aborted) return;
          document.addEventListener("click", (e) => {
            if (!e.target.closest("button, a, input, select, textarea, summary, label")) advance();
          }, { signal });
          document.addEventListener("keydown", (e) => {
            if (e.key === "Enter" && !e.target.closest("button, a, input, select, textarea")) {
              e.preventDefault();
              advance();
            }
          }, { signal });
        }, 0);
      }

      RENDERERS[card.type](body, card, { lang, young, section, done, reveal: !testMode, confirm: needConfirm });

      /**
       * Called by renderers with points earned (0..card.points), a correct-answer
       * text and the kid's answer as text (kept on the card for the test review).
       */
      function done(points, correctText, given) {
        if (state.answered) return;
        state.answered = true;
        card.earned = points;
        card.given = given;
        card.correctText = correctText;
        const allRight = points === card.points;
        const ps = state.perSection[card.s] || { correct: 0, total: 0 };
        ps.correct += points;
        ps.total += card.points;
        state.perSection[card.s] = ps;
        state.score += points;

        const keys = card.keys || [card.key];
        if (allRight) {
          state.streak++;
          if (state.streak > state.bestStreak) state.bestStreak = state.streak;
          const gained = points * XP_CORRECT + (state.streak > 1 ? state.streak * XP_STREAK_BONUS : 0);
          state.xp += gained;
          Store.addXp(profile.id, content.id, gained);
          if (!testMode) popup(qc, young ? "⭐" : "+" + gained + " XP");
          if (mistakesMode) keys.forEach((k) => { state.fixed.push(k); Store.removeMistake(profile.id, content.id, k); });
        } else {
          state.streak = 0;
          const wrongKeys = card.keys ? card.wrongKeys || keys : keys;
          wrongKeys.forEach((k) => {
            if (state.mistakes.indexOf(k) === -1) state.mistakes.push(k);
            Store.addMistake(profile.id, content.id, k);
          });
        }

        persist();
        if (testMode) {
          if (autoNext) setTimeout(advance, TEST_ADVANCE_MS);
          else waitForContinue(true);
          return;
        }

        feedback.className = "feedback visible " + (allRight ? "ok" : "fail");
        let html;
        if (card.type === "essay") {
          html = `<strong>Sebehodnocení: ${points} / ${card.points}</strong>` +
            (allRight ? " Skvělá práce!" : " Co chybělo, zkus příště – úkol najdeš v Chybách.");
        } else {
          html = allRight
            ? `<strong>${young ? "Výborně! 🎉" : "Správně!"}</strong>`
            : `<strong>${points ? "Částečně správně." : "Chyba."}</strong>` +
              (correctText ? ` Správně je: <span class="correct-answer">${esc(correctText)}</span>` : "");
        }
        if (card.item.explanation) html += `<div class="explanation">${esc(card.item.explanation)}</div>`;
        feedback.innerHTML = html;

        const hx = document.getElementById("hud-xp");
        const hs = document.getElementById("hud-score");
        const hst = document.getElementById("hud-streak");
        if (hx) hx.textContent = state.xp;
        if (hs) hs.textContent = young ? "⭐ " + state.score : state.score;
        if (hst) hst.textContent = state.streak;

        // A wrong answer always waits, so the explanation gets read.
        waitForContinue(!allRight || !autoNext);
        if (allRight && autoNext) setTimeout(advance, young ? ADVANCE_MS_YOUNG : ADVANCE_MS);
      }
    }

    async function finish() {
      await Store.clearSession(profile.id, content.id, state.mode);
      const pct = state.total ? Math.round((state.score / state.total) * 100) : 0;
      const grade = content.kind === "test" && !mistakesMode ? schoolGrade(pct) : null;
      await Store.recordRun(profile.id, content.id, {
        score: state.score, total: state.total, mistakes: state.mistakes, grade, mode: state.mode
      });
      renderResults(root, ctx, state, pct, grade, testMode);
    }
  }

  function popup(anchor, text) {
    const p = el("div", "xp-popup", esc(text));
    anchor.appendChild(p);
    setTimeout(() => p.remove(), 900);
  }

  function reviewPrompt(card, section) {
    const it = card.item;
    if (card.type === "spell") return "🔊 " + (it.hint || "Napiš slovo, které slyšíš");
    if (card.type === "order") return "Seřaď slova: " + it.words.join(" / ");
    if (card.type === "letters") return "Doplň písmena: " + it.hint;
    if (card.type === "scramble") return "Přesmyčka: " + it.hint;
    if (card.type === "gap-text") return section.title;
    return it.prompt || it.say || "";
  }

  /** Test answer review: every question with the kid's answer, correct answer and explanation. */
  function reviewHtml(content, state) {
    const rows = state.cards.map((card, i) => {
      const ok = card.earned === card.points;
      const it = card.item;
      return `<li class="review-item ${ok ? "ok" : "fail"}">` +
        `<div class="review-q"><span class="review-mark">${ok ? "✅" : "❌"}</span> <span>${i + 1}. ${promptHtml(reviewPrompt(card, content.sections[card.s]))}</span></div>` +
        (it.grid ? School.util.gridHtml(it.grid) : "") +
        (it.staff ? School.notation.render(it.staff) : "") +
        `<div class="review-a">Tvoje odpověď: <strong>${esc(card.given || "—")}</strong></div>` +
        (!ok && card.correctText ? `<div class="review-a">Správně: <span class="correct-answer">${esc(card.correctText)}</span></div>` : "") +
        (it.explanation ? `<div class="explanation">${esc(it.explanation)}</div>` : "") +
        "</li>";
    }).join("");
    return `<div class="review" id="review"><h3>Projdi si odpovědi</h3><ol class="review-list">${rows}</ol></div>`;
  }

  function renderResults(root, ctx, state, pct, grade, testMode) {
    const { content } = ctx;
    const s = stars(pct);
    const msg = pct === 100 ? ["🏆", "Výborně! Máš všechno správně!"]
      : pct >= 80 ? ["⭐", "Skvělá práce! Jen pár chybiček."]
      : pct >= 60 ? ["👍", "Dobrá práce, zkus to ještě jednou!"]
      : pct >= 40 ? ["💪", "Ještě je co zlepšovat. Nevzdávej to!"]
      : ["📖", "Zkus si učivo projít a pak to zkus znovu."];

    let rows = "";
    Object.keys(state.perSection).forEach((idx) => {
      const ps = state.perSection[idx];
      const sec = content.sections[idx];
      rows += `<div class="result-row"><span>${esc(sec.icon || "")} ${esc(sec.title)}</span><span class="result-row-score">${ps.correct} / ${ps.total}</span></div>`;
    });

    const mistakesLeft = state.mode === "mistakes"
      ? state.mistakes.filter((k) => state.fixed.indexOf(k) === -1).length
      : state.mistakes.length;
    const id = encodeURIComponent(content.id);

    root.innerHTML =
      '<div class="results-card" id="results">' +
      `<div class="results-emoji">${msg[0]}</div>` +
      "<h2>Výsledky</h2>" +
      `<div class="results-stars" aria-label="${s} ${plural(s, "hvězdička", "hvězdičky", "hvězdiček")}">${starString(s)}</div>` +
      `<div class="results-score">${state.score} / ${state.total}</div>` +
      `<div class="results-pct">${pct} %</div>` +
      (grade ? `<div class="results-grade grade-${grade}"><span class="grade-number">${grade}</span> ${GRADE_LABELS[grade]}</div>` : "") +
      (ctx.young ? "" : `<div class="results-xp">+${state.xp} XP</div>`) +
      (state.bestStreak >= 2 ? `<div class="muted">Nejdelší série: ${state.bestStreak}×</div>` : "") +
      `<p class="results-message">${msg[1]}</p>` +
      (rows && Object.keys(state.perSection).length > 1 ? `<div class="result-rows">${rows}</div>` : "") +
      '<div class="results-buttons">' +
      `<button class="btn btn-primary" id="again-btn">Zkusit znovu</button>` +
      (mistakesLeft ? `<a class="btn btn-warning" href="#/run/${id}/mistakes">Procvičit chyby (${mistakesLeft})</a>` : "") +
      `<a class="btn btn-secondary" href="#/g/${content.grade}/${content.subject}">Zpět</a>` +
      "</div>" +
      (testMode ? reviewHtml(content, state) : "") +
      "</div>";

    root.querySelector("#again-btn").addEventListener("click", () => {
      if (state.mode === "mistakes") location.hash = "#/run/" + id;
      else start(root, Object.assign({}, ctx, { mode: "normal" }));
    });
  }

  // ---------------------------------------------------------------- renderers

  function promptHtml(text) {
    // "___" marks the gap in a sentence (czech i/y, english fill-in).
    return esc(text).replace(/_{2,}/g, '<span class="gap">___</span>');
  }

  function addPrompt(body, text, opts) {
    if (!text) return;
    const row = el("div", "prompt-row");
    row.appendChild(el("div", "prompt", promptHtml(text)));
    if (opts.young && !/_{2,}/.test(text)) row.appendChild(speakButton(text, opts.lang, "Přečíst"));
    body.appendChild(row);
  }

  function fillGap(body, value) {
    const gap = body.querySelector(".gap");
    if (gap) gap.textContent = value;
  }

  /**
   * `reveal` false (tests): only mark the chosen option, don't show right/wrong.
   * `confirm` true: a tap only selects, the "Potvrdit" button evaluates — so a
   * mistap can be taken back. The other types already have such a button.
   */
  function renderOptionButtons(body, options, answer, { done, reveal, confirm }) {
    // Picture options (emoji, short numbers) get big centered tiles.
    const pictures = options.every((o) => o.length <= 16 && !/\p{L}/u.test(o));
    const box = el("div", "answers" + (pictures ? " answers-pictures" : ""));
    let check = null;
    let chosen = null;

    function submit(opt, btn) {
      box.querySelectorAll(".answer-btn").forEach((x) => {
        x.disabled = true;
        x.classList.remove("selected");
        if (reveal && x.textContent === answer) x.classList.add("correct");
      });
      const right = opt === answer;
      if (!reveal) btn.classList.add("chosen");
      else if (!right) btn.classList.add("incorrect");
      fillGap(body, reveal ? answer : opt);
      if (check) check.hidden = true;
      done(right ? 1 : 0, answer, opt);
    }

    options.forEach((opt) => {
      const b = el("button", "answer-btn", esc(opt));
      b.type = "button";
      b.addEventListener("click", () => {
        if (!confirm) return submit(opt, b);
        chosen = { opt, btn: b };
        box.querySelectorAll(".answer-btn").forEach((x) => x.classList.toggle("selected", x === b));
        fillGap(body, opt);
        check.disabled = false;
      });
      box.appendChild(b);
    });
    body.appendChild(box);

    if (confirm) {
      check = el("button", "btn btn-primary confirm-btn", "Potvrdit");
      check.type = "button";
      check.disabled = true;
      check.addEventListener("click", () => { if (chosen) submit(chosen.opt, chosen.btn); });
      body.appendChild(check);
    }
  }

  function renderTextInput(body, check, done, placeholder, reveal) {
    const form = el("form", "write-form");
    form.innerHTML =
      `<input type="text" class="write-input" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${esc(placeholder)}">` +
      '<button type="submit" class="btn btn-primary">Zkontrolovat</button>';
    const input = form.querySelector("input");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!input.value.trim()) { input.focus(); return; }
      const res = check(input.value);
      input.disabled = true;
      form.querySelector("button").disabled = true;
      if (reveal) input.classList.add(res.ok ? "correct" : "incorrect");
      done(res.ok ? 1 : 0, res.ok ? "" : res.answer, input.value.trim());
    });
    body.appendChild(form);
    setTimeout(() => input.focus({ preventScroll: true }), 0);
  }

  /**
   * Tap tiles (words of a sentence, letters of a word) into the answer row; tap a placed
   * tile to put it back. `joiner` glues the tiles into the answer text.
   */
  function renderTiles(body, tiles, { builtLabel, bankLabel, joiner, tileClass, isRight, answer }, opts) {
    const placed = []; // indexes into tiles
    body.appendChild(el("div", "word-label", builtLabel));
    const answerArea = el("div", "word-answer" + (tileClass ? " " + tileClass : ""));
    body.appendChild(answerArea);
    body.appendChild(el("div", "word-label", bankLabel));
    const bank = el("div", "word-bank" + (tileClass ? " " + tileClass : ""));
    body.appendChild(bank);
    const check = el("button", "btn btn-primary", "Zkontrolovat");
    check.type = "button";
    check.disabled = true;
    body.appendChild(check);
    let locked = false;

    function draw() {
      answerArea.innerHTML = "";
      bank.innerHTML = "";
      placed.forEach((ti, pos) => {
        const chip = el("button", "word-chip in-answer", esc(tiles[ti]));
        chip.type = "button";
        chip.disabled = locked;
        chip.addEventListener("click", () => { placed.splice(pos, 1); draw(); });
        answerArea.appendChild(chip);
      });
      tiles.forEach((t, ti) => {
        const used = placed.indexOf(ti) !== -1;
        const chip = el("button", "word-chip" + (used ? " placed" : ""), esc(t));
        chip.type = "button";
        chip.disabled = used || locked;
        chip.addEventListener("click", () => { placed.push(ti); draw(); });
        bank.appendChild(chip);
      });
      check.disabled = locked || placed.length !== tiles.length;
    }

    check.addEventListener("click", () => {
      locked = true;
      const built = placed.map((i) => tiles[i]).join(joiner);
      const ok = isRight(built);
      if (opts.reveal) answerArea.classList.add(ok ? "correct" : "incorrect");
      draw();
      check.hidden = true;
      opts.done(ok ? 1 : 0, answer, built);
    });
    draw();
  }

  /** Czech meaning, word class and length: the clue for the letter exercises. */
  function addWordHint(body, it) {
    const count = [...it.word].filter((ch) => /\p{L}/u.test(ch)).length;
    body.appendChild(el("div", "prompt-row",
      `<div class="prompt">${esc(it.hint)}</div>`));
    body.appendChild(el("p", "word-class",
      (it.pos ? esc(it.pos) + " · " : "") + `${count} ${plural(count, "písmeno", "písmena", "písmen")}`));
  }

  /**
   * One box per letter: the `show` letters are given, the kid types the rest. Typing moves
   * on to the next box, Backspace in an empty box goes back, and a whole word typed or
   * suggested by the keyboard into one box spreads over the following boxes.
   */
  function renderLetterBoxes(body, it, opts) {
    const form = el("form", "letters-form");
    const row = el("div", "letter-boxes");
    const inputs = [];
    const chars = [...it.word];
    chars.forEach((ch, i) => {
      if (!/\p{L}/u.test(ch)) {
        row.appendChild(el("span", ch === " " ? "letter-space" : "letter-fixed", ch === " " ? "" : esc(ch)));
      } else if (it.show.indexOf(i) !== -1) {
        row.appendChild(el("span", "letter-box shown", esc(ch)));
      } else {
        const input = el("input", "letter-box");
        input.type = "text";
        input.autocomplete = "off";
        input.spellcheck = false;
        input.setAttribute("autocapitalize", "off");
        input.setAttribute("autocorrect", "off");
        input.setAttribute("aria-label", `Písmeno ${i + 1}`);
        input.dataset.pos = i;
        inputs.push(input);
        row.appendChild(input);
      }
    });
    form.appendChild(row);
    const submit = el("button", "btn btn-primary", "Zkontrolovat");
    submit.type = "submit";
    form.appendChild(submit);
    body.appendChild(form);

    inputs.forEach((input, k) => {
      input.addEventListener("input", () => {
        const typed = [...input.value.replace(/\s/g, "")];
        input.value = typed[0] || "";
        typed.slice(1).forEach((ch, j) => { if (inputs[k + 1 + j]) inputs[k + 1 + j].value = ch; });
        if (!typed.length) return;
        const nextEmpty = inputs.find((x, j) => j > k && !x.value);
        (nextEmpty || inputs[Math.min(k + typed.length, inputs.length - 1)]).focus();
      });
      input.addEventListener("keydown", (e) => {
        if (e.key === "Backspace" && !input.value && k > 0) {
          e.preventDefault();
          inputs[k - 1].value = "";
          inputs[k - 1].focus();
        }
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const empty = inputs.find((x) => !x.value);
      if (empty) { empty.focus(); return; }
      const built = chars.map((ch, i) => {
        const input = inputs.find((x) => +x.dataset.pos === i);
        return input ? input.value : ch;
      }).join("");
      const ok = normalize(built) === normalize(it.word);
      inputs.forEach((input) => {
        input.disabled = true;
        const right = normalize(input.value) === normalize(chars[+input.dataset.pos]);
        if (opts.reveal) input.classList.add(right ? "correct" : "incorrect");
      });
      submit.disabled = true;
      opts.done(ok ? 1 : 0, ok ? "" : it.word, built);
    });
    setTimeout(() => { if (inputs[0]) inputs[0].focus({ preventScroll: true }); }, 0);
  }

  const RENDERERS = {
    choice(body, card, opts) {
      const it = card.item;
      if (it.say) {
        const row = el("div", "listen-row");
        row.appendChild(speakButton(it.say, opts.lang, "Poslechni si"));
        body.appendChild(row);
      }
      addPrompt(body, it.prompt, opts);
      if (it.grid) body.appendChild(el("div", "grid-wrap", School.util.gridHtml(it.grid)));
      if (it.staff) body.appendChild(el("div", "staff-wrap", School.notation.render(it.staff)));
      renderOptionButtons(body, it.options, it.answer, opts);
    },

    match(body, card, opts) {
      addPrompt(body, card.item.prompt, opts);
      renderOptionButtons(body, card.item.options, card.item.answer, opts);
    },

    write(body, card, opts) {
      const it = card.item;
      addPrompt(body, it.prompt, opts);
      renderTextInput(body, (val) => {
        const accepted = [it.answer].concat(it.accept || []);
        return { ok: accepted.some((a) => normalize(a) === normalize(val)), answer: it.answer };
      }, opts.done, "Napiš odpověď…", opts.reveal);
    },

    spell(body, card, opts) {
      const it = card.item;
      const row = el("div", "listen-row");
      row.appendChild(speakButton(it.word, opts.lang, "Poslechni si slovo"));
      body.appendChild(row);
      if (it.hint) body.appendChild(el("p", "hint", "💡 " + esc(it.hint)));
      renderTextInput(body, (val) => ({ ok: normalize(val) === normalize(it.word), answer: it.word }), opts.done, "Napiš slovo…", opts.reveal);
    },

    order(body, card, opts) {
      const it = card.item;
      renderTiles(body, it.words, {
        builtLabel: "Tvoje věta:", bankLabel: "Slova:", joiner: " ",
        isRight: (built) => sameSentence(built, it.answer), answer: it.answer
      }, opts);
    },

    scramble(body, card, opts) {
      const it = card.item;
      addWordHint(body, it);
      renderTiles(body, it.letters, {
        builtLabel: "Tvoje slovo:", bankLabel: "Písmena:", joiner: "", tileClass: "letter-tiles",
        isRight: (built) => normalize(built) === normalize(it.word), answer: it.word
      }, opts);
    },

    letters(body, card, opts) {
      const it = card.item;
      addWordHint(body, it);
      renderLetterBoxes(body, it, opts);
    },

    /**
     * Free writing (PET Writing). Nothing to grade automatically: the kid writes, then sees
     * the model answer and ticks the section's checklist; each tick is one point.
     */
    essay(body, card, opts) {
      const it = card.item;
      const target = it.words || 100;
      addPrompt(body, it.prompt, opts);
      if (it.text) {
        body.appendChild(el("div", "essay-text",
          String(it.text).split(/\n\s*\n/).map((p) => `<p>${esc(p).replace(/\n/g, "<br>")}</p>`).join("")));
      }
      if (it.notes && it.notes.length) {
        body.appendChild(el("div", "essay-notes",
          "<strong>📝 Tvoje poznámky – napiš o všech:</strong><ul>" + it.notes.map((n) => `<li>${esc(n)}</li>`).join("") + "</ul>"));
      }

      const input = el("textarea", "essay-input");
      input.rows = 10;
      input.placeholder = `Napiš sem asi ${target} slov…`;
      input.spellcheck = false;
      body.appendChild(input);
      const count = el("div", "essay-count");
      body.appendChild(count);
      const submit = el("button", "btn btn-primary essay-submit", "Hotovo – ukaž vzor");
      submit.type = "button";
      body.appendChild(submit);

      const words = () => input.value.trim().split(/\s+/).filter(Boolean).length;
      const minWords = Math.round(target / 4);
      function updateCount() {
        const n = words();
        count.textContent = `${n} ${plural(n, "slovo", "slova", "slov")} (cíl asi ${target})`;
        count.className = "essay-count " + (n < target * 0.8 ? "under" : n > target * 1.4 ? "over" : "ok");
        submit.disabled = n < minWords;
      }
      input.addEventListener("input", updateCount);
      updateCount();
      setTimeout(() => input.focus({ preventScroll: true }), 0);

      submit.addEventListener("click", () => {
        input.readOnly = true;
        submit.hidden = true;
        const model = el("details", "essay-model");
        model.open = true;
        model.innerHTML = "<summary>Vzorová odpověď</summary>" +
          String(it.model).split(/\n\s*\n/).map((p) => `<p>${esc(p).replace(/\n/g, "<br>")}</p>`).join("");
        body.appendChild(model);

        const check = el("fieldset", "essay-check");
        check.innerHTML = "<legend>Zkontroluj svůj text – co platí?</legend>" +
          opts.section.checklist.map((c) => `<label class="check-row"><input type="checkbox"> <span>${esc(c)}</span></label>`).join("");
        body.appendChild(check);
        const rate = el("button", "btn btn-primary essay-rate", "Ohodnotit");
        rate.type = "button";
        body.appendChild(rate);
        rate.addEventListener("click", () => {
          const boxes = [...check.querySelectorAll("input")];
          boxes.forEach((b) => { b.disabled = true; });
          rate.hidden = true;
          opts.done(boxes.filter((b) => b.checked).length, "", input.value.trim());
        });
      });
    },

    "gap-text"(body, card, opts) {
      const it = card.item;
      const wrap = el("div", "gap-text");
      const selects = [];
      it.text.split(/\{(\d+)\}/).forEach((part, i) => {
        if (i % 2 === 0) {
          part.split("\n").forEach((line, li) => {
            if (li > 0) wrap.appendChild(document.createElement("br"));
            wrap.appendChild(document.createTextNode(line));
          });
        } else {
          const sel = el("select", "gap-select");
          sel.dataset.blank = part;
          sel.innerHTML = '<option value="">…</option>' + it.wordBank.map((w) => `<option value="${esc(w)}">${esc(w)}</option>`).join("");
          selects.push(sel);
          wrap.appendChild(sel);
        }
      });
      body.appendChild(wrap);
      const check = el("button", "btn btn-primary", "Zkontrolovat");
      check.type = "button";
      body.appendChild(check);
      check.addEventListener("click", () => {
        let points = 0;
        const missed = [];
        card.wrongKeys = [];
        selects.forEach((sel) => {
          const n = parseInt(sel.dataset.blank, 10);
          const ok = normalize(sel.value) === normalize(it.blanks[n - 1]);
          if (ok) points++;
          else card.wrongKeys.push(card.keys[n - 1]);
          sel.disabled = true;
          if (!ok) missed.push(n + ") " + it.blanks[n - 1]);
          if (!opts.reveal) return;
          sel.classList.add(ok ? "correct" : "incorrect");
          if (!ok) sel.title = "Správně: " + it.blanks[n - 1];
        });
        check.hidden = true;
        const given = selects.map((s) => s.dataset.blank + ") " + (s.value || "…"));
        opts.done(points, missed.join(", "), given.join(", "));
      });
    }
  };

  return { start, buildRun, itemKey, gapKey, schoolGrade, stars, starString, TYPES: Object.keys(RENDERERS) };
})();
