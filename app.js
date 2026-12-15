(() => {
  const DATA = window.OS_QUIZ_DATA;
  if (!DATA) {
    document.getElementById("mainContent").innerHTML =
      '<div class="card"><h2>Không tìm thấy dữ liệu câu hỏi</h2><p>Vui lòng kiểm tra file <code>data/quiz_data.js</code>.</p></div>';
    return;
  }

  const STORAGE_KEYS = {
    progress: "os_quiz_study_progress_v1",
    history: "os_quiz_exam_history_v1",
    activeExam: "os_quiz_active_exam_v1",
    theme: "os_quiz_theme_v1",
  };

  const QUESTIONS_BY_ID = Object.fromEntries(DATA.questions.map((q) => [q.id, q]));
  const STUDY_QUESTIONS = DATA.questions.filter((q) => !q.hideInStudy);
  const COMPACT_CHAPTERS = DATA.chapters.filter((c) => Number(c.id) !== 3);
  const COMPACT_QUESTIONS = STUDY_QUESTIONS.filter((q) => Number(q.chapter) !== 3 && q.inSlide !== false);
  const isCompactMode = () => state.view === "compact";
  const getActiveStudyPool = () => (isCompactMode() ? COMPACT_QUESTIONS : STUDY_QUESTIONS);
  const getActiveStudyChapters = () => (isCompactMode() ? COMPACT_CHAPTERS : DATA.chapters);
  const CHAPTERS_BY_ID = Object.fromEntries(DATA.chapters.map((c) => [c.id, c]));

  const state = {
    view: "home", // home | study | compact | exam
    homeMode: "compact", // compact | full
    theme: loadJSON(STORAGE_KEYS.theme, "light"),
    progress: loadJSON(STORAGE_KEYS.progress, {}),
    history: loadJSON(STORAGE_KEYS.history, []),

    // Study view state
    studyChapter: 1,
    studyTab: "quiz", // notes | quiz
    studyTopic: "all",
    studyStatus: "all", // all | unseen | wrong | bookmarked
    studySearch: "",
    studyShuffle: false,
    studyIndex: 0,
    studyFilteredIds: [],
    studyRevealedHint: {}, // { qId: bool }
    studyTempSelection: {}, // { qId: [origKey, ...] }
    studyCheckedNow: {}, // { qId: { selected: [...], isCorrect: bool } }
    studyOptionMap: {}, // { qId: [{ displayKey, origKey, text }] }

    // Exam view state
    examMode: "lobby", // lobby | running | result
    examPresetCount: 40,
    examPresetMinutes: 45,
    examUseTimer: true,
    examShuffleOpts: true,
    activeExam: loadJSON(STORAGE_KEYS.activeExam, null),
    examResult: null,
    examReviewFilter: "all", // all | wrong | flagged
  };

  let examTimerHandle = null;

  // Helpers
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // ignore quota errors
    }
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatInlineMd(str) {
    return esc(str)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>")
      .replace(/\n/g, "<br>");
  }

  function renderRefTable(q) {
    const tb = DATA.refTables && q.refTable ? DATA.refTables[q.refTable] : null;
    if (!tb) return "";
    return `
      <div class="knowledge-table-wrap exp-table-wrap">
        ${tb.caption ? `<div class="knowledge-table-caption">📊 ${esc(tb.caption)}</div>` : ""}
        <table class="knowledge-table">
          <thead>
            <tr>${tb.headers.map((h) => `<th>${formatInlineMd(h)}</th>`).join("")}</tr>
          </thead>
          <tbody>
            ${tb.rows
              .map((row) => `<tr>${row.map((cell) => `<td>${formatInlineMd(cell)}</td>`).join("")}</tr>`)
              .join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderExtendedKnowledge(q, mode = "study", autoOpen = true) {
    const ext = DATA.extendedTopics && q.extId ? DATA.extendedTopics[q.extId] : null;
    if (!ext) return "";

    const bulletsHtml = (ext.points || [])
      .map((pt) => `<li>${formatInlineMd(pt)}</li>`)
      .join("");

    if (mode === "review") {
      return `
        <details class="extended-details" ${autoOpen ? "open" : ""}>
          <summary>🧭 Mở rộng kiến thức &amp; phần liên quan: <strong>${esc(ext.title)}</strong></summary>
          <ul class="extended-list">${bulletsHtml}</ul>
        </details>
      `;
    }

    // Pick up to 3 related questions from the same conceptual group (prioritize wrong/unseen)
    const siblings = getActiveStudyPool()
      .filter((x) => x.id !== q.id && x.extId === q.extId)
      .sort((a, b) => {
        const pa = state.progress[a.id];
        const pb = state.progress[b.id];
        const rank = (p) => (!p ? 1 : p.status === "wrong" ? 0 : 2);
        return rank(pa) - rank(pb);
      })
      .slice(0, 3);

    const relatedHtml = siblings.length
      ? `
        <div class="related-qs">
          <div class="related-qs-label">🔗 Luyện nhanh câu hỏi cùng chủ đề liên quan:</div>
          <div class="related-qs-list">
            ${siblings
              .map((sq) => {
                const sp = state.progress[sq.id];
                const icon = sp?.status === "correct" ? "✓" : sp?.status === "wrong" ? "✕" : "○";
                const shortStem = sq.question.split("\n")[0].slice(0, 68) + (sq.question.split("\n")[0].length > 68 ? "…" : "");
                return `
                  <button type="button" class="related-chip" data-jump-qid="${esc(sq.id)}" title="${esc(sq.question.split("\n")[0])}">
                    <span class="related-chip-id">${icon} #${esc(sq.id)}</span>
                    <span class="related-chip-text">${esc(shortStem)}</span>
                  </button>
                `;
              })
              .join("")}
          </div>
        </div>
      `
      : "";

    return `
      <details class="extended-details">
        <summary>🧭 Mở rộng: <strong>${esc(ext.title)}</strong></summary>
        <ul class="extended-list">${bulletsHtml}</ul>
        ${relatedHtml}
      </details>
    `;
  }

  function formatQuestionStem(raw) {
    const lines = String(raw || "").split("\n");
    const isCodeLine = (l) =>
      l.includes("|--") ||
      l.includes(" | ") ||
      /^\s*\/\s*$/.test(l) ||
      /^\s*[|+]/.test(l) ||
      /^\s*(?:#include|int\s+main|void\s+|fork\s*\(|pthread_|while\s*\(|return\s+|[\{\}]\s*$)/.test(l) ||
      /\b[0-9A-F]{8}\s+[0-9A-F]{8}\b/.test(l) ||
      /(?:[0-9A-F]{3}\s+){4,}[0-9A-F]{3}/.test(l) ||
      /\S\s{4,}\S/.test(l) ||
      (/\t/.test(l) && l.trim().length > 0);

    const hasStructuredBlock = lines.some(isCodeLine);
    if (!hasStructuredBlock && lines.length <= 2) {
      return `<div class="q-stem">${esc(raw)}</div>`;
    }

    // Group contiguous structured/table/code/hex lines into .q-code-block
    let html = "";
    let textBuf = [];
    let codeBuf = [];

    const flushText = () => {
      if (textBuf.length) {
        html += `<div class="q-stem">${esc(textBuf.join("\n"))}</div>`;
        textBuf = [];
      }
    };
    const flushCode = () => {
      if (codeBuf.length) {
        html += `<pre class="q-code-block">${esc(codeBuf.join("\n"))}</pre>`;
        codeBuf = [];
      }
    };

    for (const line of lines) {
      if (isCodeLine(line)) {
        flushText();
        codeBuf.push(line);
      } else {
        flushCode();
        textBuf.push(line);
      }
    }
    flushText();
    flushCode();
    return html;
  }

  function shouldShuffleOptions(q) {
    const texts = q.options.map((o) => o.text.trim().toLowerCase());
    if (
      texts.length === 2 &&
      texts.every((t) => t === "đúng" || t === "sai" || t === "đúng." || t === "sai." || t === "có" || t === "không")
    ) {
      return false;
    }
    const combined = texts.join(" | ");
    // Do not shuffle if options reference other option letters, "all/none of the above", or "other"
    if (texts.some((t) => t === "khác" || t === "khác.")) return false;
    return !/(tất cả|cả 3|cả ba|cả hai|cả 2|câu [a-f]|ý trên|ý kiến trên|cả [a-f] và [a-f]|\b[a-f]\s*,\s*[a-f]\b|\b[a-f]\s+và\s+[a-f]\b|không có ý nào|không câu nào|không đáp án nào|không ý nào|không phải những|phương án trên)/.test(
      combined
    );
  }

  function shuffleArray(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function buildDisplayOptions(q, allowShuffle) {
    const letters = "ABCDEF";
    const list =
      allowShuffle && shouldShuffleOptions(q) ? shuffleArray(q.options) : q.options.slice();
    return list.map((o, idx) => ({
      displayKey: letters[idx] || o.key,
      origKey: o.key,
      text: o.text,
    }));
  }

  function isAnswerCorrect(q, selectedOrigKeys) {
    const sel = [...new Set(selectedOrigKeys)].sort();
    const cor = [...new Set(q.correct)].sort();
    return sel.length === cor.length && sel.every((v, i) => v === cor[i]);
  }

  function formatDuration(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function getChapterProgress(chapId, pool = STUDY_QUESTIONS) {
    const qs = pool.filter((q) => q.chapter === chapId);
    let mastered = 0;
    let attempted = 0;
    let wrong = 0;
    for (const q of qs) {
      const p = state.progress[q.id];
      if (p) {
        attempted++;
        if (p.status === "correct") mastered++;
        else if (p.status === "wrong") wrong++;
      }
    }
    return { total: qs.length, mastered, attempted, wrong };
  }

  // Theme
  function applyTheme() {
    document.body.classList.toggle("dark", state.theme === "dark");
    document.getElementById("themeIcon").textContent = state.theme === "dark" ? "☀️" : "🌙";
  }

  document.getElementById("themeToggleBtn").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveJSON(STORAGE_KEYS.theme, state.theme);
    applyTheme();
  });

  // Navigation
  function setView(view) {
    const prev = state.view;
    state.view = view;
    if (view === "compact" && state.studyChapter === 3) {
      state.studyChapter = 1;
    }
    if ((view === "study" || view === "compact") && prev !== view) {
      state.studyTopic = "all";
      state.studyIndex = 0;
    }
    document.querySelectorAll(".nav-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.view === view);
    });
    if (view === "exam" && state.activeExam && state.examMode === "lobby") {
      state.examMode = "running";
      startExamTimer();
    }
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => setView(btn.dataset.view));
  });
  document.getElementById("brandHomeBtn").addEventListener("click", () => setView("home"));

  // Modal helpers
  function openModal(title, message, actions) {
    const backdrop = document.getElementById("modalBackdrop");
    document.getElementById("modalTitle").textContent = title;
    document.getElementById("modalMessage").textContent = message;
    const actEl = document.getElementById("modalActions");
    actEl.innerHTML = "";
    actions.forEach((a) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `btn ${a.cls || "btn-secondary"}`;
      btn.textContent = a.label;
      btn.addEventListener("click", () => {
        closeModal();
        if (a.onClick) a.onClick();
      });
      actEl.appendChild(btn);
    });
    backdrop.classList.remove("hidden");
  }

  function closeModal() {
    document.getElementById("modalBackdrop").classList.add("hidden");
  }

  document.getElementById("modalBackdrop").addEventListener("click", (e) => {
    if (e.target.id === "modalBackdrop") closeModal();
  });

  // ==================== HOME VIEW ====================
  function renderHome() {
    const isHomeCompact = state.homeMode !== "full";
    const activePool = isHomeCompact ? COMPACT_QUESTIONS : STUDY_QUESTIONS;
    const activeChapters = isHomeCompact ? COMPACT_CHAPTERS : DATA.chapters;
    const totalQ = activePool.length;
    const totalMastered = activePool.filter((q) => state.progress[q.id]?.status === "correct").length;
    const totalWrong = activePool.filter((q) => state.progress[q.id]?.status === "wrong").length;
    const bestExam = state.history.length
      ? Math.max(...state.history.map((h) => h.score10)).toFixed(1)
      : "—";

    const chapterCardsHtml = activeChapters
      .map((ch) => {
        const st = getChapterProgress(ch.id, activePool);
        const pct = st.total ? Math.round((st.mastered / st.total) * 100) : 0;
        const chTitle = isHomeCompact && ch.slideTitle ? ch.slideTitle : ch.title;
        return `
          <div class="card chapter-card">
            <div>
              <div class="chapter-top">
                <span class="chapter-pill" style="background:${ch.color}">${esc(ch.code)}</span>
                <span class="badge">${st.total} câu hỏi</span>
              </div>
              <h3>${esc(chTitle)}</h3>
              <p>${esc(ch.description)}</p>
            </div>
            <div>
              <div class="progress-wrap">
                <div class="progress-meta">
                  <span>Đã nắm: <strong>${st.mastered}/${st.total}</strong> (${pct}%)</span>
                  ${st.wrong ? `<span style="color:var(--danger)">Cần ôn: ${st.wrong}</span>` : ""}
                </div>
                <div class="progress-bar">
                  <div class="progress-fill" style="width:${pct}%;background:${ch.color}"></div>
                </div>
              </div>
              <div style="display:flex;gap:0.5rem;margin-top:0.85rem">
                <button class="btn btn-secondary btn-sm" data-open-chapter="${ch.id}" data-open-tab="notes">📘 Tóm tắt</button>
                <button class="btn btn-primary btn-sm" style="flex:1" data-open-chapter="${ch.id}" data-open-tab="quiz">🧠 Ôn trắc nghiệm →</button>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    return `
      <section class="hero">
        <div>
          <span class="badge badge-primary" style="margin-bottom:0.75rem">Nguyên Lý Hệ Điều Hành • ${COMPACT_QUESTIONS.length} câu theo Slide · ${STUDY_QUESTIONS.length} câu đầy đủ</span>
          <h1>Học hiểu bản chất theo Slide &amp; Thi thử Kết thúc Học phần</h1>
          <p>
            Tổng hợp kiến thức từ <strong>5 bộ Slide môn học</strong> &amp; giáo trình <em>Modern Operating Systems</em> (kèm bảng so sánh, hình minh hoạ và <strong>Gợi ý tư duy</strong> không lộ đáp án).
            Chọn <strong>Ôn tập tóm gọn</strong> để bám sát đúng đề thi theo slide, hoặc xem bản đầy đủ 6 chương.
          </p>
          <div class="hero-actions">
            <button class="btn btn-primary" id="heroGoCompactBtn" type="button">🎯 Ôn tập tóm gọn (Slide)</button>
            <button class="btn btn-secondary" id="heroGoStudyBtn" type="button">🧠 Ôn đầy đủ 6 chương</button>
            <button class="btn btn-secondary" id="heroGoExamBtn" type="button">📝 Thi kết thúc học phần</button>
          </div>
        </div>
        <div class="hero-stats">
          <div class="stat-box">
            <div class="num">${totalQ}</div>
            <div class="lbl">${isHomeCompact ? "Câu trọng tâm theo Slide" : "Câu hỏi đã lọc trùng"}</div>
          </div>
          <div class="stat-box">
            <div class="num" style="color:var(--success)">${totalMastered}</div>
            <div class="lbl">Câu đã làm đúng</div>
          </div>
          <div class="stat-box">
            <div class="num" style="color:var(--danger)">${totalWrong}</div>
            <div class="lbl">Câu cần ôn lại</div>
          </div>
          <div class="stat-box">
            <div class="num" style="color:var(--info)">${bestExam}</div>
            <div class="lbl">Điểm thi cao nhất (/10)</div>
          </div>
        </div>
      </section>

      <div class="section-header">
        <div>
          <h2>${isHomeCompact ? "Lộ trình 5 Chương theo Slide (1, 2, 4, 5, 6)" : "Lộ trình Đầy đủ 6 Chương"}</h2>
          <span style="font-size:0.86rem;color:var(--text-soft)">Chọn chương để đọc tóm tắt bảng biểu &amp; hình slide hoặc luyện trắc nghiệm kèm gợi ý</span>
        </div>
        <div class="tab-bar">
          <button type="button" class="tab-btn ${isHomeCompact ? "active" : ""}" data-home-mode="compact">🎯 Theo Slide (${COMPACT_QUESTIONS.length} câu)</button>
          <button type="button" class="tab-btn ${!isHomeCompact ? "active" : ""}" data-home-mode="full">📚 Đầy đủ (${STUDY_QUESTIONS.length} câu)</button>
        </div>
      </div>

      <section class="chapters-grid">
        ${chapterCardsHtml}
      </section>
    `;
  }

  function bindHomeEvents() {
    document.getElementById("heroGoCompactBtn").addEventListener("click", () => setView("compact"));
    document.getElementById("heroGoStudyBtn").addEventListener("click", () => setView("study"));
    document.getElementById("heroGoExamBtn").addEventListener("click", () => setView("exam"));
    document.querySelectorAll("[data-home-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.homeMode = btn.dataset.homeMode;
        render();
      });
    });
    document.querySelectorAll("[data-open-chapter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.studyChapter = Number(btn.dataset.openChapter);
        state.studyTab = btn.dataset.openTab || "quiz";
        state.studyTopic = "all";
        state.studyStatus = "all";
        state.studyIndex = 0;
        setView(state.homeMode !== "full" ? "compact" : "study");
      });
    });
  }

  // ==================== STUDY VIEW ====================
  function computeStudyFilteredIds() {
    const qStr = state.studySearch.trim().toLowerCase();
    const list = getActiveStudyPool().filter((q) => {
      if (state.studyChapter !== 0 && q.chapter !== state.studyChapter) return false;
      if (state.studyTopic !== "all" && q.topic !== state.studyTopic) return false;
      const p = state.progress[q.id];
      if (state.studyStatus === "unseen" && p) return false;
      if (state.studyStatus === "wrong" && (!p || p.status !== "wrong")) return false;
      if (state.studyStatus === "bookmarked" && (!p || !p.bookmarked)) return false;
      if (qStr) {
        const hay = (
          q.id +
          " " +
          q.question +
          " " +
          q.options.map((o) => o.text).join(" ") +
          " " +
          q.topic +
          " " +
          (q.sources || []).join(" ")
        ).toLowerCase();
        if (!hay.includes(qStr)) return false;
      }
      return true;
    });
    state.studyFilteredIds = list.map((q) => q.id);
    if (state.studyIndex >= state.studyFilteredIds.length) {
      state.studyIndex = Math.max(0, state.studyFilteredIds.length - 1);
    }
  }

  function getStudyOptionsForQuestion(q) {
    const key = `${q.id}_${state.studyShuffle ? "shuf" : "orig"}`;
    if (!state.studyOptionMap[key]) {
      state.studyOptionMap[key] = buildDisplayOptions(q, state.studyShuffle);
    }
    return state.studyOptionMap[key];
  }

  function renderStudy() {
    const compact = isCompactMode();
    const activePool = getActiveStudyPool();
    const activeChapters = getActiveStudyChapters();
    if (compact && state.studyChapter === 3) {
      state.studyChapter = 1;
    }
    if (state.studyChapter === 0 && state.studyTab === "notes") {
      state.studyTab = "quiz";
    }
    computeStudyFilteredIds();
    const isAllChaps = state.studyChapter === 0;
    const chap = isAllChaps
      ? { id: 0, code: "Tất cả chương", shortTitle: compact ? "Toàn bộ 5 chương (Slide)" : "Toàn bộ 6 chương", title: compact ? "Tổng hợp 5 Chương theo Slide" : "Tổng hợp 6 Chương", color: "var(--primary)", description: "" }
      : CHAPTERS_BY_ID[state.studyChapter];
    const chapDisplayTitle = compact && chap.slideTitle ? chap.slideTitle : chap.title;
    const scopeQuestions = isAllChaps
      ? activePool
      : activePool.filter((q) => q.chapter === state.studyChapter);
    const chapTopics = [...new Set(scopeQuestions.map((q) => q.topic))];
    const totalMasteredAll = activePool.filter((q) => state.progress[q.id]?.status === "correct").length;
    const allPct = activePool.length ? Math.round((totalMasteredAll / activePool.length) * 100) : 0;

    const sidebarHtml = `
      <aside class="study-sidebar">
        <div class="card" style="padding:1rem">
          <div style="font-weight:700;margin-bottom:0.65rem;font-size:0.95rem">${compact ? "Ôn tập bản tóm gọn (Slide)" : "Chọn Chương ôn tập"}</div>
          <div class="chapter-list">
            <button type="button" class="chapter-item-btn ${isAllChaps ? "active" : ""}" data-study-chap="0">
              <div class="chapter-item-top">
                <span>${compact ? "📘 Tất cả 5 chương (Slide)" : "📚 Tất cả 6 chương"}</span>
                <span class="badge">${totalMasteredAll}/${activePool.length}</span>
              </div>
              <div class="progress-bar" style="height:5px">
                <div class="progress-fill" style="width:${allPct}%;background:var(--primary)"></div>
              </div>
            </button>
            ${activeChapters
              .map((c) => {
                const st = getChapterProgress(c.id, activePool);
                const pct = st.total ? Math.round((st.mastered / st.total) * 100) : 0;
                const label = compact && c.slideShortTitle ? c.slideShortTitle : c.shortTitle;
                return `
                  <button type="button" class="chapter-item-btn ${c.id === state.studyChapter ? "active" : ""}" data-study-chap="${c.id}">
                    <div class="chapter-item-top">
                      <span>${esc(c.code)}: ${esc(label)}</span>
                      <span class="badge">${st.mastered}/${st.total}</span>
                    </div>
                    <div class="progress-bar" style="height:5px">
                      <div class="progress-fill" style="width:${pct}%;background:${c.color}"></div>
                    </div>
                  </button>
                `;
              })
              .join("")}
          </div>
          ${
            !isAllChaps
              ? `<button type="button" class="btn btn-secondary btn-sm" id="resetChapterProgressBtn" style="width:100%;margin-top:0.85rem">
                  ↺ Đặt lại tiến độ ${esc(chap.code)}
                </button>`
              : ""
          }
        </div>

        ${
          state.studyTab === "quiz" && state.studyFilteredIds.length
            ? `
          <div class="card" style="padding:1rem">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.4rem">
              <strong style="font-size:0.88rem">Danh sách câu (${state.studyFilteredIds.length})</strong>
              <span style="font-size:0.75rem;color:var(--text-soft)">⭐ = Đánh dấu</span>
            </div>
            <div class="q-minimap">
              ${state.studyFilteredIds
                .map((qid, i) => {
                  const p = state.progress[qid];
                  const cls = [
                    "q-dot",
                    i === state.studyIndex ? "current" : "",
                    p?.status === "correct" ? "done-ok" : p?.status === "wrong" ? "done-bad" : "",
                    p?.bookmarked ? "flagged" : "",
                  ]
                    .filter(Boolean)
                    .join(" ");
                  return `<button type="button" class="${cls}" data-study-jump="${i}">${i + 1}</button>`;
                })
                .join("")}
            </div>
          </div>
        `
            : ""
        }
      </aside>
    `;

    let mainHtml = "";
    if (state.studyTab === "notes") {
      const rawCards = DATA.knowledgeCards[state.studyChapter] || [];
      const cards = compact ? rawCards.filter((c) => !c.extraOnly) : rawCards;
      const hasSections = cards.some((c) => c.section);
      const tocHtml = hasSections
        ? `
          <div class="knowledge-toc">
            <span class="knowledge-toc-label">Mục lục nhanh:</span>
            ${cards
              .map(
                (card, idx) =>
                  `<a class="knowledge-toc-chip" href="#kcard-${state.studyChapter}-${idx}">${esc(card.section ? card.section + " · " : "")}${esc(card.title.split("—")[0].split(":")[0].trim())}</a>`
              )
              .join("")}
          </div>
        `
        : "";
      mainHtml = `
        <div class="knowledge-grid">
          <div class="card" style="border-left:4px solid ${chap.color}">
            <h2 style="margin:0 0 0.35rem;font-size:1.2rem">${esc(chap.code)}: ${esc(chapDisplayTitle)}</h2>
            <p style="margin:0;color:var(--text-muted);font-size:0.92rem;line-height:1.55">${esc(chap.description)}</p>
            ${tocHtml}
          </div>
          ${cards
            .map(
              (card, idx) => `
            <div class="card knowledge-card" id="kcard-${state.studyChapter}-${idx}">
              ${card.section ? `<div class="knowledge-section-badge" style="color:${chap.color};border-color:${chap.color}33;background:${chap.color}12">${esc(card.section)}</div>` : ""}
              <h3>📌 ${esc(card.title)}</h3>
              ${card.summary ? `<p class="knowledge-summary">${formatInlineMd(card.summary)}</p>` : ""}
              <ul class="knowledge-list">
                ${card.points.map((pt) => `<li>${formatInlineMd(pt)}</li>`).join("")}
              </ul>
              ${(card.tables || [])
                .map(
                  (tb) => `
                <div class="knowledge-table-wrap">
                  ${tb.caption ? `<div class="knowledge-table-caption">📊 ${esc(tb.caption)}</div>` : ""}
                  <table class="knowledge-table">
                    <thead>
                      <tr>${tb.headers.map((h) => `<th>${formatInlineMd(h)}</th>`).join("")}</tr>
                    </thead>
                    <tbody>
                      ${tb.rows
                        .map((row) => `<tr>${row.map((cell) => `<td>${formatInlineMd(cell)}</td>`).join("")}</tr>`)
                        .join("")}
                    </tbody>
                  </table>
                </div>
              `
                )
                .join("")}
              ${
                (card.images || []).length
                  ? `<div class="knowledge-figures">${card.images
                      .map(
                        (im) => `
                <figure class="knowledge-figure">
                  <a href="${esc(im.src)}" target="_blank" rel="noopener"><img src="${esc(im.src)}" alt="${esc(im.caption)}" loading="lazy" /></a>
                  <figcaption>🖼️ ${esc(im.caption)}</figcaption>
                </figure>`
                      )
                      .join("")}</div>`
                  : ""
              }
              ${card.tip ? `<div class="knowledge-tip"><strong>💡 Ghi nhớ nhanh:</strong> ${formatInlineMd(card.tip)}</div>` : ""}
            </div>
          `
            )
            .join("")}
          <div style="display:flex;justify-content:flex-end">
            <button type="button" class="btn btn-primary" id="goToChapterQuizBtn">Chuyển sang Luyện tập ${esc(chap.code)} →</button>
          </div>
        </div>
      `;
    } else {
      // Quiz mode
      const filterBar = `
        <div class="card" style="padding:0.9rem 1rem;margin-bottom:1rem">
          <div class="filter-bar" style="margin-bottom:0">
            <select id="studyTopicSelect" class="select" aria-label="Lọc theo chủ đề">
              <option value="all">Tất cả chủ đề (${scopeQuestions.length})</option>
              ${chapTopics
                .map(
                  (tp) =>
                    `<option value="${esc(tp)}" ${state.studyTopic === tp ? "selected" : ""}>${esc(tp)}</option>`
                )
                .join("")}
            </select>
            <select id="studyStatusSelect" class="select" aria-label="Lọc theo trạng thái">
              <option value="all" ${state.studyStatus === "all" ? "selected" : ""}>Tất cả câu</option>
              <option value="unseen" ${state.studyStatus === "unseen" ? "selected" : ""}>Chưa làm</option>
              <option value="wrong" ${state.studyStatus === "wrong" ? "selected" : ""}>Hay làm sai</option>
              <option value="bookmarked" ${state.studyStatus === "bookmarked" ? "selected" : ""}>Đã đánh dấu ⭐</option>
            </select>
            <input type="search" id="studySearchInput" class="input" style="flex:1;min-width:170px" placeholder="Tìm mã câu (Q0118) hoặc từ khóa (DMA, FAT32...)" value="${esc(state.studySearch)}" />
            <label class="toggle-label">
              <input type="checkbox" id="studyShuffleToggle" ${state.studyShuffle ? "checked" : ""} />
              Trộn đáp án
            </label>
          </div>
        </div>
      `;

      if (!state.studyFilteredIds.length) {
        mainHtml =
          filterBar +
          `<div class="card" style="text-align:center;padding:2.5rem">
            <h3>Không có câu hỏi nào khớp bộ lọc</h3>
            <p style="color:var(--text-soft)">Hãy thử chuyển trạng thái về "Tất cả câu" hoặc xóa từ khóa tìm kiếm.</p>
            <button type="button" class="btn btn-secondary" id="clearStudyFilterBtn">Đặt lại bộ lọc</button>
          </div>`;
      } else {
        const qid = state.studyFilteredIds[state.studyIndex];
        const q = QUESTIONS_BY_ID[qid];
        const qChap = CHAPTERS_BY_ID[q.chapter];
        const dispOpts = getStudyOptionsForQuestion(q);
        const checked = state.studyCheckedNow[qid];
        const tempSel = state.studyTempSelection[qid] || (checked ? checked.selected : []);
        const prog = state.progress[qid] || {};
        const hintVisible = !!state.studyRevealedHint[qid];

        mainHtml =
          filterBar +
          `
          <div class="card question-card">
            <div class="q-header">
              <div class="q-badges">
                <span class="badge badge-primary">Câu ${state.studyIndex + 1}/${state.studyFilteredIds.length}</span>
                <span class="badge" style="font-family:var(--font-mono)">#${esc(q.id)}</span>
                ${isAllChaps ? `<span class="badge" style="border-color:${qChap.color};color:${qChap.color}">${esc(qChap.code)}</span>` : ""}
                <span class="badge">${esc(q.topic)}</span>
                ${q.multi ? '<span class="badge badge-warning">Chọn nhiều đáp án</span>' : ""}
                ${
                  prog.status === "correct"
                    ? '<span class="badge badge-success">✓ Đã nắm</span>'
                    : prog.status === "wrong"
                    ? '<span class="badge badge-danger">✕ Từng sai</span>'
                    : ""
                }
              </div>
              <button type="button" class="btn btn-secondary btn-sm" id="studyBookmarkBtn">
                ${prog.bookmarked ? "⭐ Đã đánh dấu" : "☆ Đánh dấu ôn lại"}
              </button>
            </div>

            ${formatQuestionStem(q.question)}

            <div class="options-list">
              ${dispOpts
                .map((opt) => {
                  const isSel = tempSel.includes(opt.origKey);
                  const isCor = q.correct.includes(opt.origKey);
                  let cls = "option-btn";
                  if (checked) {
                    if (isCor) cls += " correct";
                    else if (isSel && !isCor) cls += " wrong";
                  } else if (isSel) {
                    cls += " selected";
                  }
                  return `
                    <button type="button" class="${cls}" data-study-opt="${opt.origKey}" ${checked ? "disabled" : ""}>
                      <span class="option-key">${opt.displayKey}</span>
                      <span>${esc(opt.text)}</span>
                    </button>
                  `;
                })
                .join("")}
            </div>

            ${
              hintVisible
                ? `
              <div class="hint-box">
                <strong>💡 Gợi ý tư duy (Không lộ đáp án):</strong>
                <span>${formatInlineMd(q.hint)}</span>
              </div>
            `
                : ""
            }

            ${
              checked
                ? `
              <div class="explanation-box ${checked.isCorrect ? "is-correct" : "is-wrong"}">
                <div class="explanation-title">
                  ${checked.isCorrect ? "✅ Chính xác! Giải thích câu hỏi này:" : "❌ Chưa chính xác — Đáp án đúng & Giải thích:"}
                </div>
                <div>${formatInlineMd(q.explanation)}</div>
                ${renderRefTable(q)}
              </div>
              ${renderExtendedKnowledge(q, "study", true)}
            `
                : ""
            }

            <div class="q-controls">
              <div class="q-controls-left">
                <button type="button" class="btn btn-hint" id="studyHintBtn">
                  ${hintVisible ? "Ẩn gợi ý" : "💡 Gợi ý tư duy"}
                </button>
                ${
                  !checked && (q.multi || tempSel.length > 0)
                    ? `<button type="button" class="btn btn-primary" id="studyCheckBtn" ${tempSel.length ? "" : "disabled"}>Kiểm tra đáp án</button>`
                    : ""
                }
                ${
                  checked
                    ? `<button type="button" class="btn btn-secondary" id="studyRetryBtn">↻ Làm lại câu này</button>`
                    : ""
                }
              </div>
              <div class="q-controls-right">
                <button type="button" class="btn btn-secondary" id="studyPrevBtn" ${state.studyIndex === 0 ? "disabled" : ""}>← Trước</button>
                <button type="button" class="btn btn-primary" id="studyNextBtn" ${state.studyIndex >= state.studyFilteredIds.length - 1 ? "disabled" : ""}>Tiếp →</button>
              </div>
            </div>
            <div class="kbd-hint">Phím tắt: <kbd>1</kbd>–<kbd>6</kbd> hoặc <kbd>A</kbd>–<kbd>F</kbd> chọn đáp án • <kbd>H</kbd> gợi ý • <kbd>S</kbd> lưu đánh dấu • <kbd>Enter</kbd> kiểm tra/tiếp • <kbd>←</kbd> <kbd>→</kbd> chuyển câu</div>
          </div>
        `;
      }
    }

    return `
      <div class="study-layout">
        ${sidebarHtml}
        <div>
          <div class="study-tabs">
            <div class="tab-group">
              ${
                !isAllChaps
                  ? `<button type="button" class="tab-btn ${state.studyTab === "notes" ? "active" : ""}" data-study-tab="notes">📘 Tóm tắt Kiến thức &amp; Công thức</button>`
                  : ""
              }
              <button type="button" class="tab-btn ${state.studyTab === "quiz" ? "active" : ""}" data-study-tab="quiz">🧠 Luyện tập có Gợi ý (${scopeQuestions.length} câu)</button>
            </div>
            <span class="badge" style="border-color:${chap.color};color:${chap.color}">${esc(chap.code)}: ${esc(compact && chap.slideShortTitle ? chap.slideShortTitle : chap.shortTitle)}</span>
          </div>
          ${mainHtml}
        </div>
      </div>
    `;
  }

  function submitStudyAnswer(qid, selectedKeys) {
    const q = QUESTIONS_BY_ID[qid];
    const ok = isAnswerCorrect(q, selectedKeys);
    state.studyCheckedNow[qid] = { selected: selectedKeys.slice(), isCorrect: ok };
    const prev = state.progress[qid] || { attempts: 0, bookmarked: false };
    state.progress[qid] = {
      ...prev,
      status: ok ? "correct" : "wrong",
      selected: selectedKeys.slice(),
      attempts: (prev.attempts || 0) + 1,
    };
    saveJSON(STORAGE_KEYS.progress, state.progress);
  }

  function bindStudyEvents() {
    document.querySelectorAll("[data-study-chap]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.studyChapter = Number(btn.dataset.studyChap);
        state.studyTopic = "all";
        state.studyIndex = 0;
        render();
      });
    });

    document.querySelectorAll("[data-study-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.studyTab = btn.dataset.studyTab;
        render();
      });
    });

    const goQuizBtn = document.getElementById("goToChapterQuizBtn");
    if (goQuizBtn) {
      goQuizBtn.addEventListener("click", () => {
        state.studyTab = "quiz";
        render();
      });
    }

    const resetChapBtn = document.getElementById("resetChapterProgressBtn");
    if (resetChapBtn) {
      resetChapBtn.addEventListener("click", () => {
        openModal(
          "Đặt lại tiến độ chương?",
          `Bạn có chắc muốn xóa lịch sử đúng/sai của Chương ${state.studyChapter} để ôn lại từ đầu?`,
          [
            { label: "Hủy", cls: "btn-secondary" },
            {
              label: "Đặt lại",
              cls: "btn-danger",
              onClick: () => {
                DATA.questions
                  .filter((q) => q.chapter === state.studyChapter)
                  .forEach((q) => {
                    delete state.progress[q.id];
                    delete state.studyCheckedNow[q.id];
                    delete state.studyTempSelection[q.id];
                  });
                saveJSON(STORAGE_KEYS.progress, state.progress);
                render();
              },
            },
          ]
        );
      });
    }

    document.querySelectorAll("[data-study-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.studyIndex = Number(btn.dataset.studyJump);
        render();
      });
    });

    const topicSel = document.getElementById("studyTopicSelect");
    if (topicSel) {
      topicSel.addEventListener("change", () => {
        state.studyTopic = topicSel.value;
        state.studyIndex = 0;
        render();
      });
    }

    const statusSel = document.getElementById("studyStatusSelect");
    if (statusSel) {
      statusSel.addEventListener("change", () => {
        state.studyStatus = statusSel.value;
        state.studyIndex = 0;
        render();
      });
    }

    const searchInp = document.getElementById("studySearchInput");
    if (searchInp) {
      searchInp.addEventListener("input", () => {
        state.studySearch = searchInp.value;
        state.studyIndex = 0;
        render();
        const again = document.getElementById("studySearchInput");
        if (again) {
          again.focus();
          again.setSelectionRange(again.value.length, again.value.length);
        }
      });
    }

    const shuffleTog = document.getElementById("studyShuffleToggle");
    if (shuffleTog) {
      shuffleTog.addEventListener("change", () => {
        state.studyShuffle = shuffleTog.checked;
        render();
      });
    }

    const clearFilterBtn = document.getElementById("clearStudyFilterBtn");
    if (clearFilterBtn) {
      clearFilterBtn.addEventListener("click", () => {
        state.studyTopic = "all";
        state.studyStatus = "all";
        state.studySearch = "";
        state.studyIndex = 0;
        render();
      });
    }

    const qid = state.studyFilteredIds[state.studyIndex];
    if (!qid) return;
    const q = QUESTIONS_BY_ID[qid];

    document.querySelectorAll("[data-study-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.studyOpt;
        if (q.multi) {
          const cur = state.studyTempSelection[qid] || [];
          state.studyTempSelection[qid] = cur.includes(key)
            ? cur.filter((x) => x !== key)
            : [...cur, key];
          render();
        } else {
          state.studyTempSelection[qid] = [key];
          submitStudyAnswer(qid, [key]);
          render();
        }
      });
    });

    const checkBtn = document.getElementById("studyCheckBtn");
    if (checkBtn) {
      checkBtn.addEventListener("click", () => {
        const sel = state.studyTempSelection[qid] || [];
        if (sel.length) {
          submitStudyAnswer(qid, sel);
          render();
        }
      });
    }

    const hintBtn = document.getElementById("studyHintBtn");
    if (hintBtn) {
      hintBtn.addEventListener("click", () => {
        state.studyRevealedHint[qid] = !state.studyRevealedHint[qid];
        render();
      });
    }

    const retryBtn = document.getElementById("studyRetryBtn");
    if (retryBtn) {
      retryBtn.addEventListener("click", () => {
        delete state.studyCheckedNow[qid];
        delete state.studyTempSelection[qid];
        render();
      });
    }

    const bookmarkBtn = document.getElementById("studyBookmarkBtn");
    if (bookmarkBtn) {
      bookmarkBtn.addEventListener("click", () => {
        const prev = state.progress[qid] || {};
        state.progress[qid] = { ...prev, bookmarked: !prev.bookmarked };
        saveJSON(STORAGE_KEYS.progress, state.progress);
        render();
      });
    }

    document.querySelectorAll("[data-ext-open-notes]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.studyChapter = Number(btn.dataset.extOpenNotes);
        state.studyTab = "notes";
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    document.querySelectorAll("[data-jump-qid]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.dataset.jumpQid;
        const targetQ = QUESTIONS_BY_ID[targetId];
        if (!targetQ) return;
        if (state.studyChapter !== 0 && state.studyChapter !== targetQ.chapter) {
          state.studyChapter = targetQ.chapter;
        }
        state.studyTopic = "all";
        state.studyStatus = "all";
        state.studySearch = "";
        computeStudyFilteredIds();
        const idx = state.studyFilteredIds.indexOf(targetId);
        if (idx >= 0) {
          state.studyIndex = idx;
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
    });

    const prevBtn = document.getElementById("studyPrevBtn");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        if (state.studyIndex > 0) {
          state.studyIndex--;
          render();
        }
      });
    }
    const nextBtn = document.getElementById("studyNextBtn");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (state.studyIndex < state.studyFilteredIds.length - 1) {
          state.studyIndex++;
          render();
        }
      });
    }
  }

  // ==================== EXAM VIEW ====================
  function sampleBalancedQuestions(count) {
    // Proportional stratified sampling across the 5 compact (slide) chapters
    const total = COMPACT_QUESTIONS.length;
    const byChap = {};
    for (const c of COMPACT_CHAPTERS) {
      byChap[c.id] = shuffleArray(COMPACT_QUESTIONS.filter((q) => q.chapter === c.id));
    }
    const picked = [];
    const leftovers = [];
    for (const c of COMPACT_CHAPTERS) {
      const target = Math.max(1, Math.round((byChap[c.id].length / total) * count));
      const take = Math.min(target, byChap[c.id].length);
      picked.push(...byChap[c.id].slice(0, take));
      leftovers.push(...byChap[c.id].slice(take));
    }
    if (picked.length > count) {
      return shuffleArray(picked).slice(0, count);
    }
    if (picked.length < count) {
      const extra = shuffleArray(leftovers).slice(0, count - picked.length);
      picked.push(...extra);
    }
    return shuffleArray(picked);
  }

  function startExam({ title, questions, durationMin, useTimer, shuffleOpts }) {
    const items = questions.map((q) => ({
      id: q.id,
      options: buildDisplayOptions(q, shuffleOpts),
    }));
    state.activeExam = {
      title,
      startedAt: Date.now(),
      durationSec: useTimer ? durationMin * 60 : 0,
      remainingSec: useTimer ? durationMin * 60 : 0,
      useTimer,
      items,
      answers: {}, // { qId: [origKey, ...] }
      flagged: {}, // { qId: true }
      currentIdx: 0,
    };
    state.examResult = null;
    state.examMode = "running";
    saveJSON(STORAGE_KEYS.activeExam, state.activeExam);
    startExamTimer();
    render();
  }

  function startExamTimer() {
    stopExamTimer();
    if (!state.activeExam || !state.activeExam.useTimer) return;
    examTimerHandle = setInterval(() => {
      if (!state.activeExam || state.examMode !== "running") {
        stopExamTimer();
        return;
      }
      state.activeExam.remainingSec = Math.max(0, state.activeExam.remainingSec - 1);
      saveJSON(STORAGE_KEYS.activeExam, state.activeExam);
      const pill = document.getElementById("examTimerPill");
      if (pill) {
        pill.textContent = "⏱ " + formatDuration(state.activeExam.remainingSec);
        pill.classList.toggle("warn", state.activeExam.remainingSec <= 300 && state.activeExam.remainingSec > 60);
        pill.classList.toggle("crit", state.activeExam.remainingSec <= 60);
      }
      if (state.activeExam.remainingSec <= 0) {
        stopExamTimer();
        finishExam(true);
      }
    }, 1000);
  }

  function stopExamTimer() {
    if (examTimerHandle) {
      clearInterval(examTimerHandle);
      examTimerHandle = null;
    }
  }

  function finishExam(autoSubmitted = false) {
    stopExamTimer();
    const ex = state.activeExam;
    if (!ex) return;

    let correctCount = 0;
    const chapStats = {};
    DATA.chapters.forEach((c) => {
      chapStats[c.id] = { correct: 0, total: 0 };
    });

    const reviewItems = ex.items.map((item) => {
      const q = QUESTIONS_BY_ID[item.id];
      const sel = ex.answers[item.id] || [];
      const ok = isAnswerCorrect(q, sel);
      if (ok) correctCount++;
      chapStats[q.chapter].total++;
      if (ok) chapStats[q.chapter].correct++;

      // Sync exam outcome into study progress so mistakes show up in "Hay làm sai"
      const prev = state.progress[q.id] || { attempts: 0, bookmarked: false };
      state.progress[q.id] = {
        ...prev,
        status: ok ? "correct" : "wrong",
        selected: sel.slice(),
        attempts: (prev.attempts || 0) + 1,
      };

      return {
        q,
        displayOptions: item.options,
        selected: sel,
        isCorrect: ok,
        flagged: !!ex.flagged[item.id],
      };
    });
    saveJSON(STORAGE_KEYS.progress, state.progress);

    const totalCount = ex.items.length;
    const score10 = totalCount ? Math.round((correctCount / totalCount) * 100) / 10 : 0;
    const elapsedSec = ex.useTimer
      ? ex.durationSec - ex.remainingSec
      : Math.floor((Date.now() - ex.startedAt) / 1000);

    const record = {
      id: "EX" + Date.now(),
      title: ex.title,
      dateIso: new Date().toISOString(),
      score10,
      correctCount,
      totalCount,
      elapsedSec,
      chapStats,
      reviewSnapshot: reviewItems.map((it) => ({
        id: it.q.id,
        selected: it.selected,
        isCorrect: it.isCorrect,
        flagged: it.flagged,
      })),
    };
    state.history = [record, ...state.history].slice(0, 30);
    saveJSON(STORAGE_KEYS.history, state.history);

    state.examResult = { ...record, autoSubmitted, reviewItems };
    state.activeExam = null;
    saveJSON(STORAGE_KEYS.activeExam, null);
    state.examMode = "result";
    state.examReviewFilter = "all";
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function canReviewHistoryRecord(h) {
    if (h.reviewSnapshot && h.reviewSnapshot.length) return true;
    return DATA.examSets.some((es) => es.name === h.title);
  }

  function openHistoryReview(hid) {
    const rec = state.history.find((x) => x.id === hid);
    if (!rec) return;
    let reviewItems = [];
    if (rec.reviewSnapshot && rec.reviewSnapshot.length) {
      reviewItems = rec.reviewSnapshot
        .map((snap) => {
          const q = QUESTIONS_BY_ID[snap.id];
          if (!q) return null;
          return {
            q,
            displayOptions: buildDisplayOptions(q, false),
            selected: snap.selected || [],
            isCorrect: !!snap.isCorrect,
            flagged: !!snap.flagged,
          };
        })
        .filter(Boolean);
    } else {
      const es = DATA.examSets.find((x) => x.name === rec.title);
      if (es) {
        const qs = DATA.questions.filter((q) => q.examSets.includes(es.id));
        reviewItems = qs.map((q) => {
          const prog = state.progress[q.id];
          const sel = prog?.selected || [];
          return {
            q,
            displayOptions: buildDisplayOptions(q, false),
            selected: sel,
            isCorrect: sel.length ? isAnswerCorrect(q, sel) : false,
            flagged: !!prog?.bookmarked,
          };
        });
      }
    }
    if (!reviewItems.length) return;
    state.examResult = { ...rec, autoSubmitted: false, reviewItems };
    state.examMode = "result";
    state.examReviewFilter = "all";
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderExamLobby() {
    const presets = [
      { count: 25, min: 25, label: "Đề nhanh", sub: "25 câu • 25 phút" },
      { count: 40, min: 45, label: "Đề chuẩn CK", sub: "40 câu • 45 phút" },
      { count: 50, min: 60, label: "Đề đầy đủ", sub: "50 câu • 60 phút" },
      { count: 60, min: 60, label: "Thử thách", sub: "60 câu • 60 phút" },
    ];

    const historyHtml = state.history.length
      ? `
        <div class="card" style="margin-top:1.25rem">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.75rem">
            <h3 style="margin:0">📊 Lịch sử thi gần đây</h3>
            <button type="button" class="btn btn-secondary btn-sm" id="clearHistoryBtn">Xóa lịch sử</button>
          </div>
          <div class="table-wrap">
            <table class="history-table">
              <thead>
                <tr>
                  <th>Đề thi</th>
                  <th>Ngày làm</th>
                  <th>Số câu đúng</th>
                  <th>Thời gian</th>
                  <th>Điểm (/10)</th>
                  <th>Xem lại</th>
                </tr>
              </thead>
              <tbody>
                ${state.history
                  .map(
                    (h) => `
                  <tr>
                    <td><strong>${esc(h.title)}</strong></td>
                    <td>${new Date(h.dateIso).toLocaleString("vi-VN")}</td>
                    <td>${h.correctCount}/${h.totalCount}</td>
                    <td>${formatDuration(h.elapsedSec)}</td>
                    <td><span class="badge ${h.score10 >= 5 ? "badge-success" : "badge-danger"}">${h.score10.toFixed(1)}</span></td>
                    <td>
                      ${
                        canReviewHistoryRecord(h)
                          ? `<button type="button" class="btn btn-secondary btn-sm" data-review-history="${esc(h.id)}">📖 Xem đáp án</button>`
                          : `<span style="color:var(--text-soft);font-size:0.8rem">Bản cũ</span>`
                      }
                    </td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      `
      : "";

    return `
      <div class="section-header" style="margin-top:0">
        <div>
          <h2>📝 Thi Kết Thúc Học Phần</h2>
          <p style="margin:0.2rem 0 0;color:var(--text-muted);font-size:0.92rem">
            Làm bài thi tính giờ nghiêm túc, bảng câu hỏi định vị nhanh, nộp bài chấm điểm thang 10 &amp; phân tích lỗ hổng từng chương.
          </p>
        </div>
      </div>

      <div class="exam-lobby-grid">
        <div class="card">
          <span class="badge badge-primary" style="margin-bottom:0.5rem">Tự động cân đối 5 chương (Bản tóm gọn)</span>
          <h3 style="margin:0 0 0.35rem">Đề Thi Thử Ngẫu Nhiên Chuẩn Cấu Trúc</h3>
          <p style="margin:0;color:var(--text-muted);font-size:0.88rem">
            Hệ thống bốc ngẫu nhiên từ ${COMPACT_QUESTIONS.length} câu trọng tâm theo Slide (Chương 1, 2, 4, 5, 6) để kiểm tra năng lực bám sát đề thi.
          </p>

          <div class="preset-grid">
            ${presets
              .map(
                (p) => `
              <button type="button" class="preset-btn ${state.examPresetCount === p.count ? "active" : ""}" data-preset-count="${p.count}" data-preset-min="${p.min}">
                <strong>${esc(p.label)}</strong>
                <span>${esc(p.sub)}</span>
              </button>
            `
              )
              .join("")}
          </div>

          <div style="display:flex;gap:1.25rem;flex-wrap:wrap;margin:0.75rem 0 1.15rem">
            <label class="toggle-label">
              <input type="checkbox" id="examUseTimerToggle" ${state.examUseTimer ? "checked" : ""} />
              Bật đồng hồ đếm ngược
            </label>
            <label class="toggle-label">
              <input type="checkbox" id="examShuffleToggle" ${state.examShuffleOpts ? "checked" : ""} />
              Xáo trộn thứ tự đáp án A/B/C/D
            </label>
          </div>

          <button type="button" class="btn btn-primary" id="startRandomExamBtn" style="width:100%">
            🚀 Bắt đầu làm bài (${state.examPresetCount} câu${state.examUseTimer ? ` • ${state.examPresetMinutes} phút` : ""})
          </button>

          ${(() => {
            const weakIds = COMPACT_QUESTIONS
              .filter((q) => {
                const p = state.progress[q.id];
                return p && (p.status === "wrong" || p.bookmarked);
              })
              .map((q) => q.id);
            if (!weakIds.length) return "";
            return `
              <div style="margin-top:0.85rem;padding-top:0.85rem;border-top:1px dashed var(--border)">
                <button type="button" class="btn btn-hint" id="startWeaknessExamBtn" style="width:100%">
                  🎯 Thi khắc phục điểm yếu (${weakIds.length} câu từng sai / đã đánh dấu ⭐)
                </button>
              </div>
            `;
          })()}
        </div>

        <div class="card">
          <span class="badge badge-warning" style="margin-bottom:0.5rem">Bộ đề thực chiến từ thư mục ANHTOAN</span>
          <h3 style="margin:0 0 0.75rem">Các Bộ Đề Thi Thực Tế</h3>
          <div class="exam-sets-list">
            ${DATA.examSets
              .map(
                (es) => `
              <div class="exam-set-row">
                <div>
                  <h4>${esc(es.name)} <span class="badge">${esc(es.badge)}</span></h4>
                  <p>${es.count} câu hỏi • Thời gian đề xuất ${es.durationMin} phút</p>
                </div>
                <button type="button" class="btn btn-secondary btn-sm" data-start-examset="${es.id}">Làm đề →</button>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </div>

      ${historyHtml}
    `;
  }

  function renderExamRunning() {
    const ex = state.activeExam;
    if (!ex) return renderExamLobby();

    const item = ex.items[ex.currentIdx];
    const q = QUESTIONS_BY_ID[item.id];
    const chap = CHAPTERS_BY_ID[q.chapter];
    const sel = ex.answers[q.id] || [];
    const answeredCount = Object.values(ex.answers).filter((a) => a && a.length > 0).length;
    const isFlagged = !!ex.flagged[q.id];

    const timerClass =
      ex.useTimer && ex.remainingSec <= 60
        ? "timer-pill crit"
        : ex.useTimer && ex.remainingSec <= 300
        ? "timer-pill warn"
        : "timer-pill";

    return `
      <div class="card exam-topbar">
        <div>
          <strong style="font-size:1rem">${esc(ex.title)}</strong>
          <div style="font-size:0.82rem;color:var(--text-soft)">Đã trả lời: <strong>${answeredCount}/${ex.items.length}</strong> câu</div>
        </div>
        <div style="display:flex;align-items:center;gap:0.75rem;flex-wrap:wrap">
          ${ex.useTimer ? `<div id="examTimerPill" class="${timerClass}">⏱ ${formatDuration(ex.remainingSec)}</div>` : '<span class="badge">Không giới hạn giờ</span>'}
          <button type="button" class="btn btn-secondary btn-sm" id="quitExamBtn">Thoát</button>
          <button type="button" class="btn btn-success" id="submitExamBtn">✓ Nộp bài</button>
        </div>
      </div>

      <div class="exam-room-grid">
        <div class="card question-card">
          <div class="q-header">
            <div class="q-badges">
              <span class="badge badge-primary">Câu ${ex.currentIdx + 1}/${ex.items.length}</span>
              <span class="badge" style="font-family:var(--font-mono)">#${esc(q.id)}</span>
              <span class="badge">${esc(chap.code)}</span>
              ${q.multi ? '<span class="badge badge-warning">Chọn nhiều đáp án</span>' : '<span class="badge">Chọn 1 đáp án</span>'}
            </div>
            <button type="button" class="btn ${isFlagged ? "btn-hint" : "btn-secondary"} btn-sm" id="examFlagBtn">
              ${isFlagged ? "🚩 Đã đánh dấu" : "⚐ Đánh dấu xem lại"}
            </button>
          </div>

          ${formatQuestionStem(q.question)}

          <div class="options-list">
            ${item.options
              .map((opt) => {
                const isSel = sel.includes(opt.origKey);
                return `
                  <button type="button" class="option-btn ${isSel ? "selected" : ""}" data-exam-opt="${opt.origKey}">
                    <span class="option-key">${opt.displayKey}</span>
                    <span>${esc(opt.text)}</span>
                  </button>
                `;
              })
              .join("")}
          </div>

          <div class="q-controls">
            <div class="q-controls-left">
              <button type="button" class="btn btn-secondary btn-sm" id="examClearOptBtn" ${sel.length ? "" : "disabled"}>Bỏ chọn</button>
            </div>
            <div class="q-controls-right">
              <button type="button" class="btn btn-secondary" id="examPrevBtn" ${ex.currentIdx === 0 ? "disabled" : ""}>← Câu trước</button>
              <button type="button" class="btn btn-primary" id="examNextBtn" ${ex.currentIdx >= ex.items.length - 1 ? "disabled" : ""}>Câu tiếp →</button>
            </div>
          </div>
          <div class="kbd-hint">Phím tắt: <kbd>1</kbd>–<kbd>6</kbd> hoặc <kbd>A</kbd>–<kbd>F</kbd> chọn đáp án • <kbd>S</kbd> đánh dấu xem lại • <kbd>←</kbd> <kbd>→</kbd> chuyển câu</div>
        </div>

        <aside class="card exam-nav-panel">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.5rem">
            <strong style="font-size:0.92rem">Bảng điều hướng câu hỏi</strong>
          </div>
          <div style="display:flex;gap:0.65rem;flex-wrap:wrap;font-size:0.76rem;color:var(--text-soft);margin-bottom:0.5rem">
            <span>🟦 Đã làm</span>
            <span>⬜ Chưa làm</span>
            <span>🟠 Đánh dấu</span>
          </div>
          <div class="q-minimap" style="max-height:360px">
            ${ex.items
              .map((it, idx) => {
                const done = (ex.answers[it.id] || []).length > 0;
                const flg = !!ex.flagged[it.id];
                const cls = [
                  "q-dot",
                  idx === ex.currentIdx ? "current" : "",
                  done ? "answered" : "",
                  flg ? "flagged" : "",
                ]
                  .filter(Boolean)
                  .join(" ");
                return `<button type="button" class="${cls}" data-exam-jump="${idx}">${idx + 1}</button>`;
              })
              .join("")}
          </div>
        </aside>
      </div>
    `;
  }

  function renderExamResult() {
    const res = state.examResult;
    if (!res) return renderExamLobby();

    const pass = res.score10 >= 5;
    const filteredReview = res.reviewItems.filter((item) => {
      if (state.examReviewFilter === "wrong") return !item.isCorrect;
      if (state.examReviewFilter === "flagged") return item.flagged;
      return true;
    });

    const breakdownHtml = DATA.chapters
      .map((c) => {
        const st = res.chapStats[c.id];
        if (!st || st.total === 0) return "";
        const pct = Math.round((st.correct / st.total) * 100);
        return `
          <div class="breakdown-row">
            <strong>${esc(c.code)}: ${esc(c.shortTitle)}</strong>
            <div class="progress-bar">
              <div class="progress-fill" style="width:${pct}%;background:${pct >= 70 ? "var(--success)" : pct >= 50 ? "var(--warning)" : "var(--danger)"}"></div>
            </div>
            <span>${st.correct}/${st.total} (${pct}%)</span>
            <button type="button" class="btn btn-secondary btn-sm" data-review-study-chap="${c.id}">Ôn chương →</button>
          </div>
        `;
      })
      .join("");

    return `
      <div class="card result-hero">
        <div>
          <div class="score-circle ${pass ? "pass" : "fail"}">
            <div class="score-big">${res.score10.toFixed(1)}</div>
            <div class="score-sub">thang điểm 10</div>
          </div>
        </div>
        <div>
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.5rem">
            <span class="badge ${pass ? "badge-success" : "badge-danger"}">${pass ? "✓ Đạt yêu cầu" : "✕ Cần ôn tập thêm"}</span>
            ${res.autoSubmitted ? '<span class="badge badge-warning">Tự động nộp khi hết giờ</span>' : ""}
          </div>
          <h2 style="margin:0 0 0.4rem">${esc(res.title)}</h2>
          <p style="margin:0 0 1rem;color:var(--text-muted)">
            Trả lời đúng <strong>${res.correctCount}/${res.totalCount}</strong> câu (${Math.round((res.correctCount / res.totalCount) * 100)}%) •
            Thời gian làm bài: <strong>${formatDuration(res.elapsedSec)}</strong>
          </p>
          <div style="display:flex;gap:0.65rem;flex-wrap:wrap">
            <button type="button" class="btn btn-primary" id="backToLobbyBtn">← Chọn đề thi khác</button>
            ${
              res.totalCount - res.correctCount > 0
                ? `<button type="button" class="btn btn-hint" id="retryWrongExamBtn">🔄 Làm lại ${res.totalCount - res.correctCount} câu vừa sai</button>`
                : ""
            }
            <button type="button" class="btn btn-secondary" id="goStudyFromResultBtn">🧠 Vào ôn kiến thức các chương</button>
          </div>
        </div>
      </div>

      <div class="card" style="margin-bottom:1.25rem">
        <h3 style="margin:0 0 0.85rem">📈 Phân tích năng lực theo từng Chương</h3>
        <div class="breakdown-list">${breakdownHtml}</div>
      </div>

      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;flex-wrap:wrap;margin-bottom:0.75rem">
          <h3 style="margin:0">🔍 Chi tiết bài làm &amp; Giải thích bản chất</h3>
          <div class="tab-group">
            <button type="button" class="tab-btn ${state.examReviewFilter === "all" ? "active" : ""}" data-review-filter="all">Tất cả (${res.reviewItems.length})</button>
            <button type="button" class="tab-btn ${state.examReviewFilter === "wrong" ? "active" : ""}" data-review-filter="wrong">Câu sai (${res.reviewItems.filter((x) => !x.isCorrect).length})</button>
            <button type="button" class="tab-btn ${state.examReviewFilter === "flagged" ? "active" : ""}" data-review-filter="flagged">Đánh dấu 🚩 (${res.reviewItems.filter((x) => x.flagged).length})</button>
          </div>
        </div>

        <div class="review-list">
          ${
            filteredReview.length
              ? filteredReview
                  .map((item, idx) => {
                    const q = item.q;
                    const chap = CHAPTERS_BY_ID[q.chapter];
                    const isBm = !!(state.progress[q.id] && state.progress[q.id].bookmarked);
                    return `
                    <div class="card" style="background:var(--surface-2);border-left:4px solid ${item.isCorrect ? "var(--success)" : "var(--danger)"}">
                      <div class="q-header">
                        <div class="q-badges">
                          <span class="badge ${item.isCorrect ? "badge-success" : "badge-danger"}">${item.isCorrect ? "✓ Đúng" : "✕ Sai"}</span>
                          <span class="badge" style="font-family:var(--font-mono)">#${esc(q.id)}</span>
                          <span class="badge">${esc(chap.code)}: ${esc(q.topic)}</span>
                          ${item.flagged ? '<span class="badge badge-warning">🚩 Đã đánh dấu</span>' : ""}
                        </div>
                        <div style="display:flex;align-items:center;gap:0.5rem">
                          <button type="button" class="btn btn-secondary btn-sm" data-review-bookmark="${esc(q.id)}">${isBm ? "⭐ Đã lưu" : "☆ Lưu ôn"}</button>
                          <span style="font-size:0.8rem;color:var(--text-soft)">#${idx + 1}</span>
                        </div>
                      </div>

                      ${formatQuestionStem(q.question)}

                      <div class="options-list">
                        ${item.displayOptions
                          .map((opt) => {
                            const isSel = item.selected.includes(opt.origKey);
                            const isCor = q.correct.includes(opt.origKey);
                            let cls = "option-btn";
                            if (isCor) cls += " correct";
                            else if (isSel && !isCor) cls += " wrong";
                            return `
                              <div class="${cls}" style="cursor:default">
                                <span class="option-key">${opt.displayKey}</span>
                                <span style="flex:1">${esc(opt.text)}</span>
                                ${isSel ? '<span class="badge">Bạn chọn</span>' : ""}
                              </div>
                            `;
                          })
                          .join("")}
                      </div>

                      <div class="explanation-box ${item.isCorrect ? "is-correct" : "is-wrong"}">
                        <div class="explanation-title">💡 Giải thích câu hỏi này:</div>
                        <div>${formatInlineMd(q.explanation)}</div>
                        ${renderRefTable(q)}
                      </div>
                      ${renderExtendedKnowledge(q, "review", !item.isCorrect)}
                    </div>
                  `;
                  })
                  .join("")
              : '<p style="color:var(--text-soft);text-align:center;padding:1.5rem">Không có câu nào trong mục lọc này.</p>'
          }
        </div>
      </div>
    `;
  }

  function bindExamEvents() {
    if (state.examMode === "lobby") {
      document.querySelectorAll("[data-preset-count]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.examPresetCount = Number(btn.dataset.presetCount);
          state.examPresetMinutes = Number(btn.dataset.presetMin);
          render();
        });
      });

      document.getElementById("examUseTimerToggle").addEventListener("change", (e) => {
        state.examUseTimer = e.target.checked;
        render();
      });
      document.getElementById("examShuffleToggle").addEventListener("change", (e) => {
        state.examShuffleOpts = e.target.checked;
      });

      document.getElementById("startRandomExamBtn").addEventListener("click", () => {
        const qs = sampleBalancedQuestions(state.examPresetCount);
        startExam({
          title: `Đề Thi Thử Ngẫu Nhiên (${state.examPresetCount} câu)`,
          questions: qs,
          durationMin: state.examPresetMinutes,
          useTimer: state.examUseTimer,
          shuffleOpts: state.examShuffleOpts,
        });
      });

      const weakBtn = document.getElementById("startWeaknessExamBtn");
      if (weakBtn) {
        weakBtn.addEventListener("click", () => {
          const weakQs = shuffleArray(
            COMPACT_QUESTIONS.filter((q) => {
              const p = state.progress[q.id];
              return p && (p.status === "wrong" || p.bookmarked);
            })
          );
          if (!weakQs.length) return;
          startExam({
            title: `Đề Khắc Phục Điểm Yếu (${weakQs.length} câu)`,
            questions: weakQs,
            durationMin: Math.max(10, Math.ceil(weakQs.length * 1.1)),
            useTimer: state.examUseTimer,
            shuffleOpts: state.examShuffleOpts,
          });
        });
      }

      document.querySelectorAll("[data-start-examset]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const eid = btn.dataset.startExamset;
          const es = DATA.examSets.find((x) => x.id === eid);
          const qs = shuffleArray(DATA.questions.filter((q) => q.examSets.includes(eid)));
          startExam({
            title: es.name,
            questions: qs,
            durationMin: es.durationMin,
            useTimer: state.examUseTimer,
            shuffleOpts: state.examShuffleOpts,
          });
        });
      });

      document.querySelectorAll("[data-review-history]").forEach((btn) => {
        btn.addEventListener("click", () => {
          openHistoryReview(btn.dataset.reviewHistory);
        });
      });

      const clrHist = document.getElementById("clearHistoryBtn");
      if (clrHist) {
        clrHist.addEventListener("click", () => {
          state.history = [];
          saveJSON(STORAGE_KEYS.history, []);
          render();
        });
      }
    } else if (state.examMode === "running") {
      const ex = state.activeExam;
      const item = ex.items[ex.currentIdx];
      const q = QUESTIONS_BY_ID[item.id];

      document.querySelectorAll("[data-exam-opt]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const key = btn.dataset.examOpt;
          const cur = ex.answers[q.id] || [];
          if (q.multi) {
            ex.answers[q.id] = cur.includes(key) ? cur.filter((x) => x !== key) : [...cur, key];
          } else {
            ex.answers[q.id] = [key];
          }
          saveJSON(STORAGE_KEYS.activeExam, ex);
          render();
        });
      });

      document.getElementById("examClearOptBtn").addEventListener("click", () => {
        delete ex.answers[q.id];
        saveJSON(STORAGE_KEYS.activeExam, ex);
        render();
      });

      document.getElementById("examFlagBtn").addEventListener("click", () => {
        ex.flagged[q.id] = !ex.flagged[q.id];
        saveJSON(STORAGE_KEYS.activeExam, ex);
        render();
      });

      document.getElementById("examPrevBtn").addEventListener("click", () => {
        if (ex.currentIdx > 0) {
          ex.currentIdx--;
          saveJSON(STORAGE_KEYS.activeExam, ex);
          render();
        }
      });

      document.getElementById("examNextBtn").addEventListener("click", () => {
        if (ex.currentIdx < ex.items.length - 1) {
          ex.currentIdx++;
          saveJSON(STORAGE_KEYS.activeExam, ex);
          render();
        }
      });

      document.querySelectorAll("[data-exam-jump]").forEach((btn) => {
        btn.addEventListener("click", () => {
          ex.currentIdx = Number(btn.dataset.examJump);
          saveJSON(STORAGE_KEYS.activeExam, ex);
          render();
        });
      });

      document.getElementById("submitExamBtn").addEventListener("click", () => {
        const answeredCount = Object.values(ex.answers).filter((a) => a && a.length > 0).length;
        const left = ex.items.length - answeredCount;
        const msg =
          left > 0
            ? `Bạn còn ${left} câu chưa trả lời. Bạn vẫn muốn nộp bài ngay chứ?`
            : `Bạn đã trả lời đủ ${ex.items.length} câu. Xác nhận nộp bài và xem kết quả?`;
        openModal("Nộp bài thi", msg, [
          { label: "Làm tiếp", cls: "btn-secondary" },
          { label: "Nộp bài ngay", cls: "btn-success", onClick: () => finishExam(false) },
        ]);
      });

      document.getElementById("quitExamBtn").addEventListener("click", () => {
        openModal("Thoát phòng thi?", "Tiến trình bài thi hiện tại sẽ bị hủy nếu bạn thoát.", [
          { label: "Ở lại làm bài", cls: "btn-secondary" },
          {
            label: "Thoát bài thi",
            cls: "btn-danger",
            onClick: () => {
              stopExamTimer();
              state.activeExam = null;
              saveJSON(STORAGE_KEYS.activeExam, null);
              state.examMode = "lobby";
              render();
            },
          },
        ]);
      });
    } else if (state.examMode === "result") {
      document.getElementById("backToLobbyBtn").addEventListener("click", () => {
        state.examMode = "lobby";
        state.examResult = null;
        render();
      });
      const retryWrongBtn = document.getElementById("retryWrongExamBtn");
      if (retryWrongBtn && state.examResult) {
        retryWrongBtn.addEventListener("click", () => {
          const wrongQs = shuffleArray(
            state.examResult.reviewItems.filter((x) => !x.isCorrect).map((x) => x.q)
          );
          if (!wrongQs.length) return;
          const baseTitle = state.examResult.title
            .replace(/^(Làm lại câu sai — )+/g, "")
            .replace(/( \(\d+ câu\))+$/g, "");
          startExam({
            title: `Làm lại câu sai — ${baseTitle} (${wrongQs.length} câu)`,
            questions: wrongQs,
            durationMin: Math.max(10, Math.ceil(wrongQs.length * 1.2)),
            useTimer: state.examUseTimer,
            shuffleOpts: state.examShuffleOpts,
          });
        });
      }
      document.getElementById("goStudyFromResultBtn").addEventListener("click", () => {
        setView("study");
      });
      document.querySelectorAll("[data-review-study-chap]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.studyChapter = Number(btn.dataset.reviewStudyChap);
          state.studyTab = "notes";
          setView("study");
        });
      });
      document.querySelectorAll("[data-review-filter]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.examReviewFilter = btn.dataset.reviewFilter;
          render();
        });
      });
      document.querySelectorAll("[data-review-bookmark]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const qid = btn.dataset.reviewBookmark;
          const prev = state.progress[qid] || {};
          state.progress[qid] = { ...prev, bookmarked: !prev.bookmarked };
          saveJSON(STORAGE_KEYS.progress, state.progress);
          render();
        });
      });
    }
  }

  // Keyboard navigation & fast answer shortcuts
  document.addEventListener("keydown", (e) => {
    if (
      e.target.tagName === "INPUT" ||
      e.target.tagName === "TEXTAREA" ||
      e.target.tagName === "SELECT" ||
      e.ctrlKey ||
      e.metaKey ||
      e.altKey ||
      !document.getElementById("modalBackdrop").classList.contains("hidden")
    ) {
      return;
    }

    const keyUp = e.key.toUpperCase();
    const optIndex =
      "123456".includes(e.key) ? Number(e.key) - 1 : "ABCDEF".includes(keyUp) && keyUp.length === 1 ? "ABCDEF".indexOf(keyUp) : -1;

    if ((state.view === "study" || state.view === "compact") && state.studyTab === "quiz" && state.studyFilteredIds.length) {
      const qid = state.studyFilteredIds[state.studyIndex];
      const q = QUESTIONS_BY_ID[qid];
      const dispOpts = getStudyOptionsForQuestion(q);
      const checked = state.studyCheckedNow[qid];

      if (e.key === "ArrowLeft" && state.studyIndex > 0) {
        e.preventDefault();
        state.studyIndex--;
        render();
      } else if (e.key === "ArrowRight" && state.studyIndex < state.studyFilteredIds.length - 1) {
        e.preventDefault();
        state.studyIndex++;
        render();
      } else if (keyUp === "H" && optIndex === -1) {
        e.preventDefault();
        state.studyRevealedHint[qid] = !state.studyRevealedHint[qid];
        render();
      } else if (keyUp === "S" && optIndex === -1) {
        e.preventDefault();
        const prev = state.progress[qid] || {};
        state.progress[qid] = { ...prev, bookmarked: !prev.bookmarked };
        saveJSON(STORAGE_KEYS.progress, state.progress);
        render();
      } else if (optIndex >= 0 && optIndex < dispOpts.length && !checked) {
        e.preventDefault();
        const chosen = dispOpts[optIndex].origKey;
        if (q.multi) {
          const cur = state.studyTempSelection[qid] || [];
          state.studyTempSelection[qid] = cur.includes(chosen)
            ? cur.filter((x) => x !== chosen)
            : [...cur, chosen];
          render();
        } else {
          state.studyTempSelection[qid] = [chosen];
          submitStudyAnswer(qid, [chosen]);
          render();
        }
      } else if (e.key === "Enter") {
        if (!checked) {
          const sel = state.studyTempSelection[qid] || [];
          if (sel.length) {
            e.preventDefault();
            submitStudyAnswer(qid, sel);
            render();
          }
        } else if (state.studyIndex < state.studyFilteredIds.length - 1) {
          e.preventDefault();
          state.studyIndex++;
          render();
        }
      }
    } else if (state.view === "exam" && state.examMode === "running" && state.activeExam) {
      const ex = state.activeExam;
      const item = ex.items[ex.currentIdx];
      const q = QUESTIONS_BY_ID[item.id];
      if (e.key === "ArrowLeft" && ex.currentIdx > 0) {
        e.preventDefault();
        ex.currentIdx--;
        saveJSON(STORAGE_KEYS.activeExam, ex);
        render();
      } else if (e.key === "ArrowRight" && ex.currentIdx < ex.items.length - 1) {
        e.preventDefault();
        ex.currentIdx++;
        saveJSON(STORAGE_KEYS.activeExam, ex);
        render();
      } else if (keyUp === "S" && optIndex === -1) {
        e.preventDefault();
        ex.flagged[q.id] = !ex.flagged[q.id];
        saveJSON(STORAGE_KEYS.activeExam, ex);
        render();
      } else if (optIndex >= 0 && optIndex < item.options.length) {
        e.preventDefault();
        const chosen = item.options[optIndex].origKey;
        const cur = ex.answers[q.id] || [];
        ex.answers[q.id] = q.multi
          ? cur.includes(chosen)
            ? cur.filter((x) => x !== chosen)
            : [...cur, chosen]
          : [chosen];
        saveJSON(STORAGE_KEYS.activeExam, ex);
        render();
      }
    }
  });

  // Main render
  function render() {
    const main = document.getElementById("mainContent");
    if (state.view === "home") {
      main.innerHTML = renderHome();
      bindHomeEvents();
    } else if (state.view === "study" || state.view === "compact") {
      main.innerHTML = renderStudy();
      bindStudyEvents();
    } else if (state.view === "exam") {
      if (state.examMode === "running") main.innerHTML = renderExamRunning();
      else if (state.examMode === "result") main.innerHTML = renderExamResult();
      else main.innerHTML = renderExamLobby();
      bindExamEvents();
    }
  }

  // Init
  applyTheme();
  render();
})();
