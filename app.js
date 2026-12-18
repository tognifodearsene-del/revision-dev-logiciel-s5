(() => {
  "use strict";

  const DATA = window.REVISION_DATA;
  const STORAGE_KEY = "but3_devlog_revision_v1";

  // =========================================================================
  // Persistance & État global
  // =========================================================================
  function loadState() {
    const defaults = {
      theme: "light",
      qcmStats: {},      // { [id]: { attempts, correct, lastWrong } }
      openRatings: {},   // { [id]: "review" | "medium" | "mastered" }
      umlDone: {},       // { [id]: true }
      exercisesDone: {}, // { [id]: true }
      bestExam: null     // { score, git, gestion, uml, date }
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          ...defaults,
          ...parsed,
          qcmStats: parsed.qcmStats || {},
          openRatings: parsed.openRatings || {},
          umlDone: parsed.umlDone || {},
          exercisesDone: parsed.exercisesDone || {}
        };
      }
    } catch (_) {}
    return defaults;
  }

  let state = loadState();
  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  // =========================================================================
  // Utilitaires HTML & Formatage sécurisé
  // =========================================================================
  function escHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatCodeBlock(code) {
    const lines = escHtml(code).split("\n").map(line => {
      if (line.startsWith("+") && !line.startsWith("+++")) return `<span class="diff-add">${line}</span>`;
      if (line.startsWith("-") && !line.startsWith("---")) return `<span class="diff-del">${line}</span>`;
      if (line.startsWith("@@") || line.startsWith("On branch")) return `<span class="diff-meta">${line}</span>`;
      return line;
    });
    return `<div class="code-block">${lines.join("\n")}</div>`;
  }

  function formatInline(text) {
    let s = escHtml(text);
    // Code blocks ```lang\n...\n```
    s = s.replace(/```[a-z]*\n([\s\S]*?)```/g, (_, inner) => `<div class="code-block">${inner.trim()}</div>`);
    // Inline code `...`
    s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
    // Bold **...**
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    // Italic *...*
    s = s.replace(/\*([^*]+)\*/g, "<em>$1</em>");
    // Line breaks
    s = s.replace(/\n/g, "<br>");
    return s;
  }

  function themeBadge(theme) {
    if (theme === "git") return `<span class="badge badge-git">🌿 Git</span>`;
    if (theme === "gestion") return `<span class="badge badge-gestion">📊 Gestion de projet</span>`;
    if (theme === "uml") return `<span class="badge badge-uml">📐 UML</span>`;
    return `<span class="badge badge-primary">${escHtml(theme)}</span>`;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // =========================================================================
  // Thème Clair / Sombre & Navigation
  // =========================================================================
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme === "dark" ? "dark" : "light");
    const btn = document.getElementById("theme-toggle");
    if (btn) btn.textContent = state.theme === "dark" ? "☀️" : "🌙";
  }

  let currentTab = "dashboard";
  function switchTab(tabName, opts = {}) {
    currentTab = tabName;
    document.querySelectorAll(".tab-panel").forEach(el => el.classList.remove("active"));
    document.querySelectorAll(".nav-btn").forEach(el => el.classList.remove("active"));
    const panel = document.getElementById(`tab-${tabName}`);
    if (panel) panel.classList.add("active");
    const navBtn = document.querySelector(`.nav-btn[data-tab="${tabName}"]`);
    if (navBtn) navBtn.classList.add("active");

    if (tabName === "dashboard") renderDashboard();
    if (tabName === "sheets") renderSheets(opts.subtab || currentSheetTab);
    if (tabName === "qcm") {
      if (opts.file) {
        qcmFilterTheme = "all";
        qcmFilterFile = opts.file;
        const countSel = document.getElementById("qcm-count");
        if (countSel && opts.count) countSel.value = opts.count;
        syncQcmFilterUI();
        startQcmSession();
      } else if (opts.theme) {
        qcmFilterTheme = opts.theme;
        qcmFilterFile = "all";
        const countSel = document.getElementById("qcm-count");
        if (countSel && opts.count) countSel.value = opts.count;
        syncQcmFilterUI();
        startQcmSession();
      } else if (!qcmSession) {
        startQcmSession();
      }
    }
    if (tabName === "exercises") renderExercisesView(opts.subtab || currentExView);
    if (tabName === "open") renderOpenList();
    if (tabName === "uml") renderUmlView(opts.subtab || currentUmlView);
    if (tabName === "exam") renderExamStage();

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // =========================================================================
  // Lightbox Zoom Images UML
  // =========================================================================
  function openLightbox(src, caption) {
    const lb = document.getElementById("lightbox");
    document.getElementById("lightbox-img").src = src;
    document.getElementById("lightbox-caption").textContent = caption || "";
    lb.classList.remove("hidden");
  }
  function closeLightbox() {
    document.getElementById("lightbox").classList.add("hidden");
  }

  // =========================================================================
  // 1. TABLEAU DE BORD
  // =========================================================================
  function renderDashboard() {
    const totalQcm = DATA.qcm.length;
    const totalOpen = DATA.openQuestions.length;
    const totalUml = DATA.umlCases.length;

    document.getElementById("pill-qcm").textContent = totalQcm;
    document.getElementById("pill-open").textContent = totalOpen;
    document.getElementById("pill-uml").textContent = totalUml;

    const masteredQcm = DATA.qcm.filter(q => state.qcmStats[q.id] && !state.qcmStats[q.id].lastWrong).length;
    const mistakes = DATA.qcm.filter(q => state.qcmStats[q.id] && state.qcmStats[q.id].lastWrong);
    const masteredOpen = DATA.openQuestions.filter(q => state.openRatings[q.id] === "mastered").length;
    const doneUml = DATA.umlCases.filter(c => state.umlDone[c.id]).length;
    const totalExItems = getAllExerciseIds().length;
    const doneExItems = getAllExerciseIds().filter(id => state.exercisesDone[id]).length;

    const bestText = state.bestExam ? `${state.bestExam.score.toFixed(1)} / 20` : "— / 20";
    const bestSub = state.bestExam
      ? `Git ${state.bestExam.git.toFixed(1)}/${state.bestExam.maxGit || 6} · Gestion ${state.bestExam.gestion.toFixed(1)}/${state.bestExam.maxGestion || 6} · UML ${state.bestExam.uml.toFixed(1)}/${state.bestExam.maxUml || 8}`
      : "Non encore effectué";

    document.getElementById("dashboard-stats").innerHTML = `
      <div class="stat-card">
        <span class="stat-label">QCM maîtrisés</span>
        <span class="stat-value" style="color:var(--accent)">${masteredQcm} / ${totalQcm}</span>
        <span class="stat-sub">${Math.round((masteredQcm / totalQcm) * 100)} % réussis sans erreur récente</span>
      </div>
      <div class="stat-card">
        <span class="stat-label">Exercices pratiques</span>
        <span class="stat-value" style="color:var(--git-color)">${doneExItems} / ${totalExItems}</span>
        <span class="stat-sub">Ateliers Git, Gestion &amp; UML réussis</span>
      </div>
      <div class="stat-card">
        <span class="stat-label">Questions ouvertes</span>
        <span class="stat-value" style="color:var(--gestion-color)">${masteredOpen} / ${totalOpen}</span>
        <span class="stat-sub">Auto-évaluées « Maîtrisé »</span>
      </div>
      <div class="stat-card">
        <span class="stat-label">Diagrammes UML</span>
        <span class="stat-value" style="color:var(--uml-color)">${doneUml} / ${totalUml}</span>
        <span class="stat-sub">Diagrammes analysés et compris</span>
      </div>
      <div class="stat-card">
        <span class="stat-label">Meilleur Partiel Blanc</span>
        <span class="stat-value" style="color:var(--success)">${bestText}</span>
        <span class="stat-sub">${bestSub}</span>
      </div>
    `;

    // Progression par matière
    const themes = [
      { key: "git", label: "🌿 Git & GitHub (6 pts au partiel)", color: "var(--git-color)" },
      { key: "gestion", label: "📊 Gestion de projet & Agile (6 pts)", color: "var(--gestion-color)" },
      { key: "uml", label: "📐 Diagrammes & Symboles UML (8 pts)", color: "var(--uml-color)" }
    ];

    document.getElementById("theme-progress-bars").innerHTML = themes.map(t => {
      const tQcm = DATA.qcm.filter(q => q.theme === t.key);
      const tOpen = DATA.openQuestions.filter(q => q.theme === t.key);
      const tUml = t.key === "uml" ? DATA.umlCases : [];
      const exObj = DATA.exercises || {};
      const tExIds = t.key === "git"
        ? [...(exObj.git?.ordering || []), ...(exObj.git?.audits || [])].map(x => x.id)
        : t.key === "gestion"
        ? [...(exObj.gestion?.classifiers || []), ...(exObj.gestion?.roiChallenges || [])].map(x => x.id)
        : [...(exObj.uml?.symbolFlash || []), ...(exObj.uml?.diagramChooser || []), ...(exObj.uml?.bugHunt || []), ...(exObj.uml?.decoders || [])].map(x => x.id);
      const total = tQcm.length + tOpen.length + tUml.length + tExIds.length;
      const done =
        tQcm.filter(q => state.qcmStats[q.id] && !state.qcmStats[q.id].lastWrong).length +
        tOpen.filter(q => state.openRatings[q.id] === "mastered").length +
        tUml.filter(c => state.umlDone[c.id]).length +
        tExIds.filter(id => state.exercisesDone[id]).length;
      const pct = total ? Math.round((done / total) * 100) : 0;
      return `
        <div class="prog-item">
          <div class="prog-item-head">
            <span>${t.label}</span>
            <span>${done} / ${total} (${pct} %)</span>
          </div>
          <div class="prog-bar">
            <div class="prog-fill" style="width:${pct}%; background:${t.color};"></div>
          </div>
        </div>
      `;
    }).join("");

    // Résumé erreurs QCM
    const mSum = document.getElementById("mistakes-summary");
    if (mistakes.length > 0) {
      mSum.textContent = `${mistakes.length} question(s) ratée(s) à retravailler en priorité`;
    } else {
      mSum.textContent = "Aucune erreur en attente — lance un QCM pour tester tes connaissances !";
    }
  }

  // =========================================================================
  // 2. FICHES DE RÉVISION & WIDGETS INTERACTIFS
  // =========================================================================
  let currentSheetTab = "git";

  // État du simulateur Git 3-zones
  let gitSim = { working: "Salle A", index: "Salle A", head: "Salle A", log: "État initial : tout est propre sur « Salle A »." };

  function renderGitWidget() {
    const stagedDiff = gitSim.head !== gitSim.index
      ? `- ${gitSim.head}\n+ ${gitSim.index}`
      : "(vide : l'index est identique au dernier commit)";
    const workingDiff = gitSim.index !== gitSim.working
      ? `- ${gitSim.index}\n+ ${gitSim.working}`
      : "(vide : la copie de travail est identique à l'index)";

    let statusLines = ["On branch main"];
    if (gitSim.head !== gitSim.index) statusLines.push("Changes to be committed:\n        modified:   README.md");
    if (gitSim.index !== gitSim.working) statusLines.push("Changes not staged for commit:\n        modified:   README.md");
    if (gitSim.head === gitSim.index && gitSim.index === gitSim.working) statusLines.push("nothing to commit, working tree clean");

    return `
      <div class="card widget-card">
        <div class="card-header">
          <h3>🧪 Simulateur interactif : les 3 zones Git (l'exemple du cours !)</h3>
          <button class="btn btn-secondary btn-sm" id="gitsim-reset">Réinitialiser</button>
        </div>
        <p style="font-size:0.9rem;color:var(--text-muted)">Clique sur les étapes dans l'ordre pour voir en direct ce que contiennent la copie de travail, l'index et le dernier commit (HEAD), ainsi que <code>git diff</code> vs <code>git diff --staged</code>.</p>
        <div class="git-sim-zones">
          <div class="git-zone">
            <h4>1. Historique local (HEAD)</h4>
            <div class="git-zone-val">${escHtml(gitSim.head)}</div>
          </div>
          <div class="git-zone">
            <h4>2. Index (Staging / git add)</h4>
            <div class="git-zone-val">${escHtml(gitSim.index)}</div>
          </div>
          <div class="git-zone">
            <h4>3. Copie de travail (Disque)</h4>
            <div class="git-zone-val">${escHtml(gitSim.working)}</div>
          </div>
        </div>
        <div class="git-sim-btns">
          <button class="btn btn-secondary btn-sm" data-gitsim="editB">1. Écrire « Salle B »</button>
          <button class="btn btn-primary btn-sm" data-gitsim="add">2. git add README.md</button>
          <button class="btn btn-secondary btn-sm" data-gitsim="editC">3. Écrire « Salle C »</button>
          <button class="btn btn-success btn-sm" data-gitsim="commit">4. git commit</button>
          <button class="btn btn-outline btn-sm" data-gitsim="unstage">git restore --staged</button>
          <button class="btn btn-danger btn-sm" data-gitsim="hard">git reset --hard HEAD</button>
        </div>
        <p style="margin-top:0.7rem;font-size:0.86rem"><strong>Dernière action :</strong> ${escHtml(gitSim.log)}</p>
        <div class="two-col" style="margin-top:0.65rem">
          <div>
            <strong style="font-size:0.82rem">$ git status</strong>
            ${formatCodeBlock(statusLines.join("\n"))}
          </div>
          <div>
            <strong style="font-size:0.82rem">$ git diff --staged (HEAD → Index) vs $ git diff (Index → Disque)</strong>
            ${formatCodeBlock("# git diff --staged\n" + stagedDiff + "\n\n# git diff\n" + workingDiff)}
          </div>
        </div>
      </div>
    `;
  }

  function renderRoiWidget() {
    return `
      <div class="card widget-card">
        <h3>🧮 Calculateur de ROI (Return On Investment)</h3>
        <p style="font-size:0.88rem;color:var(--text-muted);margin-bottom:0.8rem">Formule officielle : <code>ROI = (Gains − Coût) / Coût × 100</code>. Teste avec les chiffres du cours (1 000 € / 1 300 € → 30 %) ou tes propres valeurs.</p>
        <div class="roi-grid">
          <div>
            <label for="roi-cost" style="display:block;font-size:0.82rem;font-weight:700;margin-bottom:0.25rem">Coût du projet (€)</label>
            <input type="number" id="roi-cost" class="text-input" value="1000" min="1" style="width:100%" />
          </div>
          <div>
            <label for="roi-gain" style="display:block;font-size:0.82rem;font-weight:700;margin-bottom:0.25rem">Gains / Économies (€)</label>
            <input type="number" id="roi-gain" class="text-input" value="1300" style="width:100%" />
          </div>
          <div class="roi-result" id="roi-output">ROI = +30.0 % (gain net : +300 €)</div>
        </div>
      </div>
    `;
  }

  function renderSheets(sheetKey) {
    currentSheetTab = sheetKey;
    document.querySelectorAll("#sheets-subtabs .pill-tab").forEach(b => {
      b.classList.toggle("active", b.dataset.sheet === sheetKey);
    });

    const widgetEl = document.getElementById("sheets-interactive-widget");
    const contentEl = document.getElementById("sheets-content");

    if (sheetKey === "uml-sym") {
      widgetEl.innerHTML = `
        <div class="callout tip" style="margin-bottom:1.1rem">
          <strong>Astuce examen :</strong> Retiens les 2 phrases en pied de page de l'aide-mémoire officiel :<br>
          • <code>Lire une transition : événement [condition] / action</code> (ex. <code>retour [réservation en attente] / notifier le lecteur</code>).<br>
          • <code>Classe = règle générale. Objet = exemple concret. Séquence = échanges entre participants (et non étapes de processus).</code>
        </div>
      `;
      contentEl.className = "";
      contentEl.innerHTML = renderUmlSymbolsHtml();
      return;
    }

    contentEl.className = "sheets-grid";
    widgetEl.innerHTML = sheetKey === "git" ? renderGitWidget() : renderRoiWidget();
    bindSheetWidgetEvents(sheetKey);

    const cards = DATA.sheets[sheetKey] || [];
    contentEl.innerHTML = cards.map(card => {
      const inner = card.blocks.map(b => {
        if (b.type === "p") return `<p>${formatInline(b.text)}</p>`;
        if (b.type === "code") return formatCodeBlock(b.text);
        if (b.type === "callout") return `<div class="callout ${b.kind || ""}">${formatInline(b.text)}</div>`;
        if (b.type === "list") return `<ul>${b.items.map(it => `<li>${formatInline(it)}</li>`).join("")}</ul>`;
        if (b.type === "table") {
          return `<table class="mini-table">
            <thead><tr>${b.headers.map(h => `<th>${escHtml(h)}</th>`).join("")}</tr></thead>
            <tbody>${b.rows.map(r => `<tr>${r.map(c => `<td>${formatInline(c)}</td>`).join("")}</tr>`).join("")}</tbody>
          </table>`;
        }
        return "";
      }).join("");
      return `<article class="card sheet-card"><h3><span>${card.icon}</span> ${escHtml(card.title)}</h3>${inner}</article>`;
    }).join("");
  }

  function bindSheetWidgetEvents(sheetKey) {
    if (sheetKey === "git") {
      const resetBtn = document.getElementById("gitsim-reset");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          gitSim = { working: "Salle A", index: "Salle A", head: "Salle A", log: "Réinitialisé sur « Salle A »." };
          renderSheets("git");
        });
      }
      document.querySelectorAll("[data-gitsim]").forEach(btn => {
        btn.addEventListener("click", () => {
          const act = btn.dataset.gitsim;
          if (act === "editB") {
            gitSim.working = "Salle B";
            gitSim.log = "Fichier modifié en « Salle B » dans la copie de travail (non encore indexé).";
          } else if (act === "add") {
            gitSim.index = gitSim.working;
            gitSim.log = `git add README.md : « ${gitSim.index} » copié dans l'index (prêt pour commit).`;
          } else if (act === "editC") {
            gitSim.working = "Salle C";
            gitSim.log = "Fichier modifié en « Salle C » sur le disque SANS refaire git add ! Observe les deux diffs.";
          } else if (act === "commit") {
            gitSim.head = gitSim.index;
            gitSim.log = `git commit : « ${gitSim.head} » enregistré dans l'historique local (la copie de travail garde « ${gitSim.working} »).`;
          } else if (act === "unstage") {
            gitSim.index = gitSim.head;
            gitSim.log = "git restore --staged : l'index revient à HEAD sans perdre la copie de travail.";
          } else if (act === "hard") {
            gitSim.index = gitSim.head;
            gitSim.working = gitSim.head;
            gitSim.log = "git reset --hard HEAD : index ET copie de travail écrasés par HEAD ! Modifications locales perdues.";
          }
          renderSheets("git");
        });
      });
    } else if (sheetKey === "gestion") {
      const costIn = document.getElementById("roi-cost");
      const gainIn = document.getElementById("roi-gain");
      const out = document.getElementById("roi-output");
      const updateRoi = () => {
        const c = parseFloat(costIn.value);
        const g = parseFloat(gainIn.value);
        if (!c || c <= 0) {
          out.textContent = "Entrez un coût strictement positif.";
          return;
        }
        const net = g - c;
        const pct = (net / c) * 100;
        const sign = pct >= 0 ? "+" : "";
        out.style.color = pct >= 0 ? "var(--success)" : "var(--danger)";
        out.textContent = `ROI = ${sign}${pct.toFixed(1)} % (gain net : ${net >= 0 ? "+" : ""}${net} €)`;
      };
      if (costIn && gainIn) {
        costIn.addEventListener("input", updateRoi);
        gainIn.addEventListener("input", updateRoi);
        updateRoi();
      }
    }
  }

  // =========================================================================
  // 3. MOTEUR QCM INTERACTIF
  // =========================================================================
  let qcmFilterTheme = "all";
  let qcmFilterFile = "all";
  let qcmSession = null;

  function populateQcmFileSelect() {
    const sel = document.getElementById("qcm-file-filter");
    if (!sel || !DATA.sourceFiles) return;
    sel.innerHTML = DATA.sourceFiles.map(sf => {
      const count = sf.key === "all" ? DATA.qcm.length : DATA.qcm.filter(q => q.file === sf.key).length;
      const lbl = sf.key === "all" ? `Tous les fichiers (${count})` : `${sf.label} (${count})`;
      return `<option value="${sf.key}">${escHtml(lbl)}</option>`;
    }).join("");
    sel.value = qcmFilterFile;
  }

  function syncQcmFilterUI() {
    document.querySelectorAll("#qcm-theme-filter .pill-tab").forEach(b => {
      b.classList.toggle("active", b.dataset.theme === qcmFilterTheme);
    });
    const sel = document.getElementById("qcm-file-filter");
    if (sel) sel.value = qcmFilterFile;
  }

  function withShuffledChoices(q) {
    const perm = shuffle(q.choices.map((_, i) => i));
    const newChoices = perm.map(origIdx => q.choices[origIdx]);
    const newAnswer = q.answer.map(origAns => perm.indexOf(origAns)).sort((a, b) => a - b);
    return { ...q, choices: newChoices, answer: newAnswer };
  }

  function startQcmSession() {
    let pool = DATA.qcm.slice();
    if (qcmFilterFile && qcmFilterFile !== "all") {
      pool = pool.filter(q => q.file === qcmFilterFile);
    }
    if (qcmFilterTheme === "mistakes") {
      pool = pool.filter(q => state.qcmStats[q.id] && state.qcmStats[q.id].lastWrong);
    } else if (qcmFilterTheme !== "all") {
      pool = pool.filter(q => q.theme === qcmFilterTheme);
    }

    const doShuffle = document.getElementById("qcm-shuffle")?.checked ?? true;
    if (doShuffle) pool = shuffle(pool);

    const countVal = document.getElementById("qcm-count")?.value || "25";
    if (countVal !== "all") {
      pool = pool.slice(0, parseInt(countVal, 10));
    }

    // Mélange systématique et aléatoire de l'ordre des réponses A/B/C/D pour chaque question
    pool = pool.map(withShuffledChoices);

    qcmSession = {
      questions: pool,
      index: 0,
      selected: [],
      answered: false,
      score: 0,
      history: [] // { q, isCorrect }
    };
    renderQcmStage();
  }

  function renderQcmStage() {
    const stage = document.getElementById("qcm-stage");
    if (!qcmSession || qcmSession.questions.length === 0) {
      stage.innerHTML = `
        <div class="card summary-box">
          <h2>Aucune question dans ce filtre !</h2>
          <p style="color:var(--text-muted)">${qcmFilterTheme === "mistakes" ? "Bravo, tu n'as aucune erreur QCM enregistrée à revoir !" : "Choisis un autre thème pour démarrer une série."}</p>
          <button class="btn btn-primary" id="qcm-fallback-all" style="margin-top:0.8rem">Lancer une série sur tout le programme</button>
        </div>
      `;
      document.getElementById("qcm-fallback-all")?.addEventListener("click", () => {
        qcmFilterTheme = "all";
        qcmFilterFile = "all";
        syncQcmFilterUI();
        startQcmSession();
      });
      return;
    }

    // Fin de série -> écran bilan
    if (qcmSession.index >= qcmSession.questions.length) {
      const total = qcmSession.questions.length;
      const pct = Math.round((qcmSession.score / total) * 100);
      const wrongList = qcmSession.history.filter(h => !h.isCorrect);
      stage.innerHTML = `
        <div class="card qcm-card summary-box">
          <span class="badge ${pct >= 80 ? "badge-success" : pct >= 50 ? "badge-warn" : "badge-danger"}">Série terminée</span>
          <div class="summary-score">${qcmSession.score} / ${total}</div>
          <p style="font-size:1.05rem;font-weight:600">${pct} % de bonnes réponses ${pct >= 85 ? "— Niveau solide pour le partiel !" : pct >= 60 ? "— Bon cap, consolide les erreurs ci-dessous." : "— Relis les fiches et retente cette série !"}</p>
          <div style="display:flex;justify-content:center;gap:0.65rem;flex-wrap:wrap;margin:1.2rem 0">
            <button class="btn btn-primary" id="qcm-restart-btn">🔄 Recommencer une série</button>
            ${wrongList.length > 0 ? `<button class="btn btn-outline" id="qcm-retry-wrong">🎯 Retravailler mes ${wrongList.length} erreur(s)</button>` : ""}
          </div>
          ${wrongList.length > 0 ? `
            <div style="text-align:left;margin-top:1.4rem;border-top:1px solid var(--border);padding-top:1rem">
              <h3>Récapitulatif de tes erreurs</h3>
              ${wrongList.map(h => `
                <div class="callout danger" style="margin-bottom:0.75rem">
                  <strong>${formatInline(h.q.question)}</strong><br>
                  <span style="color:var(--success);font-weight:700">Bonne(s) réponse(s) : ${h.q.answer.map(i => escHtml(h.q.choices[i])).join(" ; ")}</span><br>
                  <small>${formatInline(h.q.explanation)}</small>
                </div>
              `).join("")}
            </div>
          ` : ""}
        </div>
      `;
      document.getElementById("qcm-restart-btn")?.addEventListener("click", startQcmSession);
      document.getElementById("qcm-retry-wrong")?.addEventListener("click", () => {
        qcmFilterTheme = "mistakes";
        syncQcmFilterUI();
        startQcmSession();
      });
      return;
    }

    const q = qcmSession.questions[qcmSession.index];
    const total = qcmSession.questions.length;
    const pct = Math.round(((qcmSession.index + (qcmSession.answered ? 1 : 0)) / total) * 100);
    const letters = ["A", "B", "C", "D"];

    const isMulti = Boolean(q.multi);
    const isCorrect = qcmSession.answered && arraysEqualSorted(qcmSession.selected, q.answer);

    stage.innerHTML = `
      <div class="card qcm-card">
        <div class="qcm-meta">
          <div style="display:flex;gap:0.45rem;align-items:center;flex-wrap:wrap">
            ${themeBadge(q.theme)}
            <span class="badge badge-primary">${escHtml(q.source)}</span>
            ${isMulti ? `<span class="badge badge-warn">Plusieurs réponses attendues</span>` : ""}
          </div>
          <span style="font-size:0.86rem;font-weight:700;color:var(--text-muted)">
            Question ${qcmSession.index + 1} / ${total} · Score : ${qcmSession.score}
          </span>
        </div>

        <div class="qcm-progress-bar"><div class="qcm-progress-fill" style="width:${pct}%"></div></div>

        ${q.context ? `<p style="font-size:0.84rem;font-weight:700;color:var(--text-light);margin-bottom:0.3rem">${escHtml(q.context)}</p>` : ""}
        ${q.code ? formatCodeBlock(q.code) : ""}

        <div class="qcm-question">${formatInline(q.question)}</div>

        <div class="qcm-choices">
          ${q.choices.map((ch, idx) => {
            let cls = "choice-btn";
            const isSel = qcmSession.selected.includes(idx);
            const isRightAns = q.answer.includes(idx);
            if (!qcmSession.answered && isSel) cls += " selected";
            if (qcmSession.answered) {
              if (isRightAns) cls += " correct";
              else if (isSel && !isRightAns) cls += " wrong";
            }
            return `
              <button class="${cls}" data-choice="${idx}" ${qcmSession.answered ? "disabled" : ""}>
                <span class="choice-key">${letters[idx] || idx + 1}</span>
                <span>${formatInline(ch)}</span>
              </button>
            `;
          }).join("")}
        </div>

        ${qcmSession.answered ? `
          <div class="qcm-feedback ${isCorrect ? "ok" : "ko"}">
            <strong class="fb-title">${isCorrect ? "✅ Bonne réponse !" : "❌ Pas tout à fait — voici l'explication :"}</strong>
            <div>${formatInline(q.explanation)}</div>
          </div>
        ` : ""}

        <div class="qcm-actions">
          <span style="font-size:0.8rem;color:var(--text-light)">${isMulti && !qcmSession.answered ? "Sélectionne toutes les bonnes réponses puis clique sur Valider." : "Raccourcis : touches 1 à " + q.choices.length + ", Entrée pour continuer"}</span>
          <div>
            ${!qcmSession.answered && isMulti ? `<button class="btn btn-primary" id="qcm-validate-multi" ${qcmSession.selected.length === 0 ? "disabled" : ""}>Valider ma réponse</button>` : ""}
            ${qcmSession.answered ? `<button class="btn btn-primary" id="qcm-next-btn">${qcmSession.index + 1 < total ? "Question suivante →" : "Voir le bilan →"}</button>` : ""}
          </div>
        </div>
      </div>
    `;

    // Bind choix
    stage.querySelectorAll(".choice-btn").forEach(btn => {
      btn.addEventListener("click", () => handleQcmChoice(parseInt(btn.dataset.choice, 10)));
    });
    document.getElementById("qcm-validate-multi")?.addEventListener("click", submitQcmAnswer);
    document.getElementById("qcm-next-btn")?.addEventListener("click", nextQcmQuestion);
  }

  function arraysEqualSorted(a, b) {
    if (a.length !== b.length) return false;
    const sa = a.slice().sort((x, y) => x - y);
    const sb = b.slice().sort((x, y) => x - y);
    return sa.every((v, i) => v === sb[i]);
  }

  function handleQcmChoice(idx) {
    if (!qcmSession || qcmSession.answered) return;
    const q = qcmSession.questions[qcmSession.index];
    if (q.multi) {
      if (qcmSession.selected.includes(idx)) {
        qcmSession.selected = qcmSession.selected.filter(i => i !== idx);
      } else {
        qcmSession.selected.push(idx);
      }
      renderQcmStage();
    } else {
      qcmSession.selected = [idx];
      submitQcmAnswer();
    }
  }

  function submitQcmAnswer() {
    if (!qcmSession || qcmSession.answered || qcmSession.selected.length === 0) return;
    const q = qcmSession.questions[qcmSession.index];
    const ok = arraysEqualSorted(qcmSession.selected, q.answer);
    qcmSession.answered = true;
    if (ok) qcmSession.score++;
    qcmSession.history.push({ q, isCorrect: ok });

    const prev = state.qcmStats[q.id] || { attempts: 0, correct: 0, lastWrong: false };
    state.qcmStats[q.id] = {
      attempts: prev.attempts + 1,
      correct: prev.correct + (ok ? 1 : 0),
      lastWrong: !ok
    };
    saveState();
    renderQcmStage();
  }

  function nextQcmQuestion() {
    if (!qcmSession) return;
    qcmSession.index++;
    qcmSession.selected = [];
    qcmSession.answered = false;
    renderQcmStage();
  }

  // Raccourcis clavier QCM
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeLightbox();
    if (currentTab !== "qcm" || !qcmSession) return;
    if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;
    const q = qcmSession.questions[qcmSession.index];
    if (!q) return;
    if (!qcmSession.answered && ["1", "2", "3", "4"].includes(e.key)) {
      const idx = parseInt(e.key, 10) - 1;
      if (idx < q.choices.length) handleQcmChoice(idx);
    } else if (e.key === "Enter") {
      if (qcmSession.answered) nextQcmQuestion();
      else if (q.multi && qcmSession.selected.length > 0) submitQcmAnswer();
    }
  });

  // =========================================================================
  // 3 BIS. EXERCICES PRATIQUES PAR DOMAINE & PAR FICHIER DU DOSSIER
  // =========================================================================
  let currentExView = "files";
  const exRuntime = {
    ordering: {},      // { [id]: { pool: number[], placed: number[], checked: boolean } }
    choiceAns: {},     // { [id]: number }
    choiceShuffle: {}, // { [id]: number[] }
    clsAns: {},        // { [deckId + "-" + itemIdx]: number }
    roiVal: {},        // { [id]: { raw: string, checked: boolean, ok: boolean } }
    symShuffle: {},    // { [id]: number[] } (mapping displayedIdx -> originalIdx)
    chooserAns: {}     // { [id]: string }
  };

  function getAllExerciseIds() {
    const ex = DATA.exercises;
    if (!ex) return [];
    return [
      ...ex.git.ordering.map(x => x.id),
      ...ex.git.audits.map(x => x.id),
      ...ex.gestion.classifiers.map(x => x.id),
      ...ex.gestion.roiChallenges.map(x => x.id),
      ...ex.uml.symbolFlash.map(x => x.id),
      ...ex.uml.diagramChooser.map(x => x.id),
      ...ex.uml.bugHunt.map(x => x.id),
      ...ex.uml.decoders.map(x => x.id)
    ];
  }

  function markExerciseDone(id) {
    if (!state.exercisesDone[id]) {
      state.exercisesDone[id] = true;
      saveState();
    }
  }

  function initOrderingState(mission) {
    if (!exRuntime.ordering[mission.id]) {
      const idxs = mission.steps.map((_, i) => i);
      let mixed = shuffle(idxs);
      if (mixed.every((v, i) => v === i) && mixed.length > 1) {
        [mixed[0], mixed[1]] = [mixed[1], mixed[0]];
      }
      exRuntime.ordering[mission.id] = { pool: mixed, placed: [], checked: false };
    }
    return exRuntime.ordering[mission.id];
  }

  function renderFilesDeckView() {
    const fileCards = [
      {
        key: "fiche-git",
        filename: "Fiche_revision_Git.docx",
        theme: "git",
        desc: "Les 3 zones Git (Salle A/B/C), git add -p, restore vs reset, branches, merge vs rebase, Gitflow, stash, PR et Actions.",
        exTab: "git",
        exLabel: "🏋️ Exercices Git"
      },
      {
        key: "controle-git",
        filename: "git_controle.odt",
        theme: "git",
        desc: "Les 10 QCM officiels du contrôle Git (fetch, branches, PR, on:, pre-commit, rm, conflits, reset --hard) + workflow pratique.",
        exTab: "git",
        exLabel: "🏋️ Workflows & Audits Git"
      },
      {
        key: "fiche-gestion",
        filename: "Fiche_revision_Gestion_de_projet.docx",
        theme: "gestion",
        desc: "Projet vs activité courante, cadrage, division du travail, Gantt vs PERT, Agile/Scrum/Kanban, KPI, ROI et 4 cérémonies.",
        exTab: "gestion",
        exLabel: "🏋️ Exercices Gestion & ROI"
      },
      {
        key: "qcm-agile",
        filename: "QCM_Gestion_de_Projet_Agile.docx",
        theme: "gestion",
        desc: "Les 21 QCM complets sur le Manifeste Agile, Scrum (rôles, tailles, sprints), Kanban, Cycle en V, KPI et ROI.",
        exTab: "gestion",
        exLabel: "🏋️ Ateliers Scrum & Tri"
      },
      {
        key: "aide-uml",
        filename: "Aide_memoire_UML_symboles.pdf",
        theme: "uml",
        desc: "Tous les symboles des 6 diagrammes (Cas d'utilisation, Activité, États, Classes, Objets, Séquence) + multiplicités + transitions.",
        exTab: "uml",
        exLabel: "🏋️ Flash SVG & Bugs UML"
      },
      {
        key: "revision-uml",
        filename: "revision_UML.docx & Corrigé",
        theme: "uml",
        desc: "Cours UML + les 3 grandes analyses corrigées : Courriel (Séquence), Robot tondeuse (États) et Demande de crédit (Activité).",
        umlSubtab: "analyser",
        exLabel: "📐 Analyser les 3 diagrammes"
      },
      {
        key: "partiel-s5",
        filename: "revision_S5.docx & Corrigé (SallesCampus)",
        theme: "all",
        desc: "Le partiel blanc complet (8 QCM Git + 12 QCM Gestion RACI/MoSCoW/Eisenhower + lecture Git + 3 audits UML SallesCampus).",
        examLink: true,
        exLabel: "⏱️ Lancer le Partiel Blanc (1h30)"
      }
    ];

    return `
      <div class="callout tip" style="margin-bottom:1.1rem">
        <strong>Révision ciblée par fichier :</strong> Chaque carte correspond directement à un fichier de ton dossier de révision. Clique sur <strong>Lancer les QCM</strong> pour t'entraîner exclusivement sur ce fichier, ou ouvre les exercices pratiques associés !
      </div>
      <div class="files-deck-grid">
        ${fileCards.map(fc => {
          const qs = DATA.qcm.filter(q => q.file === fc.key);
          const mastered = qs.filter(q => state.qcmStats[q.id] && !state.qcmStats[q.id].lastWrong).length;
          const pct = qs.length ? Math.round((mastered / qs.length) * 100) : 0;
          const barColor = fc.theme === "git" ? "var(--git-color)" : fc.theme === "gestion" ? "var(--gestion-color)" : fc.theme === "uml" ? "var(--uml-color)" : "var(--accent)";
          return `
            <article class="card file-deck-card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;flex-wrap:wrap">
                ${fc.theme === "all" ? `<span class="badge badge-primary">⏱️ Tout-en-un S5</span>` : themeBadge(fc.theme)}
                <span class="badge ${pct === 100 ? "badge-success" : "badge-primary"}">${mastered} / ${qs.length} QCM maîtrisés</span>
              </div>
              <h3>${escHtml(fc.filename)}</h3>
              <p>${escHtml(fc.desc)}</p>
              <div class="prog-bar"><div class="prog-fill" style="width:${pct}%;background:${barColor}"></div></div>
              <div class="file-deck-actions">
                <button class="btn btn-primary btn-sm" data-launch-file="${fc.key}">✅ Lancer les ${qs.length} QCM</button>
                ${fc.exTab ? `<button class="btn btn-secondary btn-sm" data-jump-ex="${fc.exTab}">${escHtml(fc.exLabel)}</button>` : ""}
                ${fc.umlSubtab ? `<button class="btn btn-secondary btn-sm" data-jump-uml="${fc.umlSubtab}">${escHtml(fc.exLabel)}</button>` : ""}
                ${fc.examLink ? `<button class="btn btn-outline btn-sm" data-jump-exam="1">${escHtml(fc.exLabel)}</button>` : ""}
              </div>
            </article>
          `;
        }).join("")}
      </div>
    `;
  }

  function renderGitExercisesView() {
    const g = DATA.exercises.git;
    const orderingHtml = g.ordering.map(m => {
      const st = initOrderingState(m);
      const allPlaced = st.placed.length === m.steps.length;
      const isPerfect = st.checked && allPlaced && st.placed.every((v, idx) => v === idx);
      const doneBadge = state.exercisesDone[m.id] ? `<span class="badge badge-success">✓ Réussi</span>` : "";

      return `
        <article class="card order-card">
          <div class="card-header" style="flex-wrap:wrap;margin-bottom:0.5rem">
            <div style="display:flex;gap:0.45rem;align-items:center;flex-wrap:wrap">
              <span class="badge badge-git">🌿 Workflow à ordonner</span>
              <span class="badge badge-primary">${escHtml(m.source)}</span>
              ${doneBadge}
            </div>
            <button class="btn btn-secondary btn-sm" data-ord-reset="${m.id}">↺ Réinitialiser</button>
          </div>
          <h3>${escHtml(m.title)}</h3>
          <p style="font-size:0.9rem;color:var(--text-muted)">${formatInline(m.prompt)}</p>

          <div style="margin-top:0.75rem">
            <strong style="font-size:0.82rem;color:var(--accent)">Ta séquence (${st.placed.length} / ${m.steps.length}) — clique sur une étape pour la retirer :</strong>
            <div class="order-slots">
              ${st.placed.length === 0
                ? `<p style="font-size:0.84rem;color:var(--text-light);font-style:italic">Clique ci-dessous sur la première étape…</p>`
                : st.placed.map((origIdx, pos) => {
                    let cls = "order-chip placed";
                    if (st.checked) cls += origIdx === pos ? " step-ok" : " step-ko";
                    return `<button class="${cls}" data-ord-remove="${m.id}" data-pos="${pos}">
                      <span class="order-num">${pos + 1}</span>
                      <span>${escHtml(m.steps[origIdx])}</span>
                    </button>`;
                  }).join("")
              }
            </div>
          </div>

          ${st.pool.length > 0 ? `
            <div style="margin-top:0.75rem">
              <strong style="font-size:0.82rem;color:var(--text-muted)">Étapes disponibles (clique dans le bon ordre) :</strong>
              <div class="order-pool">
                ${st.pool.map(origIdx => `
                  <button class="order-chip" data-ord-pick="${m.id}" data-orig="${origIdx}">
                    <span class="order-num" style="background:var(--border-strong);color:var(--text-main)">+</span>
                    <span>${escHtml(m.steps[origIdx])}</span>
                  </button>
                `).join("")}
              </div>
            </div>
          ` : ""}

          <div style="margin-top:0.85rem;display:flex;gap:0.6rem;align-items:center;flex-wrap:wrap">
            <button class="btn btn-primary btn-sm" data-ord-check="${m.id}" ${!allPlaced ? "disabled" : ""}>Vérifier l'ordre</button>
          </div>

          ${st.checked ? `
            <div class="qcm-feedback ${isPerfect ? "ok" : "ko"}" style="margin-top:0.85rem">
              <strong class="fb-title">${isPerfect ? "✅ Parfait ! Ordre 100 % exact." : "❌ Certains éléments ne sont pas au bon rang (en rouge)."}</strong>
              <div>${formatInline(m.explanation)}</div>
              ${!isPerfect ? `<div style="margin-top:0.5rem;font-size:0.84rem"><strong>Ordre attendu :</strong><br>${m.steps.map((s, i) => `${i + 1}. <code>${escHtml(s)}</code>`).join("<br>")}</div>` : ""}
            </div>
          ` : ""}
        </article>
      `;
    }).join("");

    const auditsHtml = g.audits.map(a => renderSingleChoiceExerciseCard(a, "badge-git", "🌿 Audit Git")).join("");

    return `
      <h2 class="ex-section-title">🔀 Atelier 1 — Reconstituer des workflows Git dans l'ordre (3 missions)</h2>
      ${orderingHtml}
      <h2 class="ex-section-title">🖥️ Atelier 2 — Audits de sorties terminal, conflits, PR &amp; CI (6 cas)</h2>
      <div class="ex-cards-grid">${auditsHtml}</div>
    `;
  }

  function renderGestionExercisesView() {
    const ge = DATA.exercises.gestion;
    const classifiersHtml = ge.classifiers.map(deck => {
      const answeredCount = deck.items.filter((_, idx) => exRuntime.clsAns[`${deck.id}-${idx}`] !== undefined).length;
      const correctCount = deck.items.filter((it, idx) => exRuntime.clsAns[`${deck.id}-${idx}`] === it.cat).length;
      const doneBadge = state.exercisesDone[deck.id] ? `<span class="badge badge-success">✓ Maîtrisé</span>` : "";

      return `
        <article class="card classifier-card">
          <div class="card-header" style="flex-wrap:wrap;margin-bottom:0.4rem">
            <div style="display:flex;gap:0.45rem;align-items:center;flex-wrap:wrap">
              <span class="badge badge-gestion">📊 Tri rapide</span>
              <span class="badge badge-primary">${escHtml(deck.source)}</span>
              ${doneBadge}
            </div>
            <div style="display:flex;gap:0.6rem;align-items:center">
              <strong style="font-size:0.86rem;color:var(--accent)">Score : ${correctCount} / ${deck.items.length}</strong>
              <button class="btn btn-secondary btn-sm" data-cls-reset="${deck.id}">↺ Reset</button>
            </div>
          </div>
          <h3>${escHtml(deck.title)}</h3>
          <p style="font-size:0.89rem;color:var(--text-muted);margin-bottom:0.6rem">${formatInline(deck.prompt)}</p>

          ${deck.items.map((it, idx) => {
            const key = `${deck.id}-${idx}`;
            const chosen = exRuntime.clsAns[key];
            const hasAns = chosen !== undefined;
            const isOk = hasAns && chosen === it.cat;
            return `
              <div class="cls-item">
                <div class="cls-text">${idx + 1}. ${formatInline(it.text)}</div>
                <div class="cls-btns">
                  ${deck.categories.map((catLabel, cIdx) => {
                    let cls = "cls-btn";
                    if (hasAns) {
                      if (cIdx === it.cat) cls += " ok";
                      else if (cIdx === chosen) cls += " ko";
                    }
                    return `<button class="${cls}" data-cls-pick="${deck.id}" data-item="${idx}" data-cat="${cIdx}" ${hasAns ? "disabled" : ""}>${escHtml(catLabel)}</button>`;
                  }).join("")}
                </div>
                ${hasAns ? `<div class="cls-why">${isOk ? "✅" : "❌"} ${formatInline(it.why)}</div>` : ""}
              </div>
            `;
          }).join("")}
          ${answeredCount === deck.items.length ? `<div class="callout ${correctCount === deck.items.length ? "tip" : "warn"}" style="margin-top:0.7rem"><strong>Bilan de l'atelier :</strong> ${correctCount} / ${deck.items.length} bien classé(s).</div>` : ""}
        </article>
      `;
    }).join("");

    const roiHtml = ge.roiChallenges.map(r => {
      const st = exRuntime.roiVal[r.id] || { raw: "", checked: false, ok: false };
      return `
        <article class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;margin-bottom:0.45rem;flex-wrap:wrap">
            <span class="badge badge-gestion">🧮 Calcul ROI</span>
            ${state.exercisesDone[r.id] ? `<span class="badge badge-success">✓ Réussi</span>` : `<span class="badge badge-primary">${escHtml(r.source)}</span>`}
          </div>
          <h3 style="font-size:1rem">${escHtml(r.title)}</h3>
          <p style="font-size:0.9rem">${formatInline(r.prompt)}</p>
          <div class="roi-input-row">
            <input type="number" step="0.1" class="text-input" style="width:120px" placeholder="Ex: 30" value="${escHtml(st.raw)}" data-roi-input="${r.id}" />
            <strong>${escHtml(r.unit)}</strong>
            <button class="btn btn-primary btn-sm" data-roi-check="${r.id}">Vérifier</button>
          </div>
          ${st.checked ? `
            <div class="qcm-feedback ${st.ok ? "ok" : "ko"}" style="margin-top:0.75rem;padding:0.7rem 0.85rem">
              <strong class="fb-title">${st.ok ? "✅ Exact !" : `❌ Attendu : ${r.expected} %`}</strong>
              <small>Formule : <code>${escHtml(r.formula)}</code></small>
            </div>
          ` : ""}
        </article>
      `;
    }).join("");

    return `
      <h2 class="ex-section-title">🏷️ Atelier 1 — Tri rapide : User Stories, Incidents, MoSCoW, Eisenhower &amp; Scrum (5 ateliers)</h2>
      ${classifiersHtml}
      <h2 class="ex-section-title">🧮 Atelier 2 — Mini-défis de calcul du ROI (4 exercices)</h2>
      <div class="roi-ex-grid">${roiHtml}</div>
    `;
  }

  function renderUmlExercisesView() {
    const u = DATA.exercises.uml;
    const allDiagramNames = ["Cas d'utilisation", "Activité", "États-transitions", "Séquence", "Classes", "Objets"];

    // 1. Flash SVG Symbol Recognition
    const symScore = u.symbolFlash.filter(s => {
      const order = exRuntime.symShuffle[s.id];
      const chosen = exRuntime.choiceAns[s.id];
      return order && chosen !== undefined && order[chosen] === s.answer;
    }).length;

    const symHtml = u.symbolFlash.map((s, sIdx) => {
      if (!exRuntime.symShuffle[s.id]) {
        exRuntime.symShuffle[s.id] = shuffle(s.choices.map((_, i) => i));
      }
      const order = exRuntime.symShuffle[s.id];
      const chosen = exRuntime.choiceAns[s.id];
      const hasAns = chosen !== undefined;
      const isOk = hasAns && order[chosen] === s.answer;
      const letters = ["A", "B", "C", "D"];

      return `
        <article class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.5rem">
            <span class="badge badge-uml">⚡ Symbole #${sIdx + 1}</span>
            ${state.exercisesDone[s.id] ? `<span class="badge badge-success">✓ Reconnu</span>` : ""}
          </div>
          <div style="margin-bottom:0.6rem">${s.svg}</div>
          <p style="font-weight:700;font-size:0.93rem;margin-bottom:0.65rem">${formatInline(s.question)}</p>
          <div class="qcm-choices">
            ${order.map((origIdx, dispIdx) => {
              let cls = "choice-btn";
              if (hasAns) {
                if (origIdx === s.answer) cls += " correct";
                else if (dispIdx === chosen) cls += " wrong";
              }
              return `<button class="${cls}" style="padding:0.55rem 0.75rem;font-size:0.86rem" data-sym-pick="${s.id}" data-disp="${dispIdx}" ${hasAns ? "disabled" : ""}>
                <span class="choice-key" style="width:24px;height:24px;font-size:0.76rem">${letters[dispIdx]}</span>
                <span>${formatInline(s.choices[origIdx])}</span>
              </button>`;
            }).join("")}
          </div>
          ${hasAns ? `<div class="cls-why" style="margin-top:0.65rem">${isOk ? "✅" : "❌"} ${formatInline(s.explanation)}</div>` : ""}
        </article>
      `;
    }).join("");

    // 2. Diagram Chooser (10 scenarios)
    const chCorrect = u.diagramChooser.filter(c => exRuntime.chooserAns[c.id] === c.answer).length;
    const chooserHtml = `
      <article class="card classifier-card">
        <div class="card-header" style="flex-wrap:wrap;margin-bottom:0.4rem">
          <div>
            <span class="badge badge-uml">🧭 Choix du diagramme</span>
            <h3 style="margin-top:0.4rem">Quel diagramme UML choisir face à chacun de ces 10 besoins ?</h3>
          </div>
          <div style="display:flex;gap:0.6rem;align-items:center">
            <strong style="font-size:0.88rem;color:var(--accent)">Score : ${chCorrect} / ${u.diagramChooser.length}</strong>
            <button class="btn btn-secondary btn-sm" id="ex-chooser-reset">↺ Reset</button>
          </div>
        </div>
        ${u.diagramChooser.map((item, idx) => {
          const chosen = exRuntime.chooserAns[item.id];
          const hasAns = chosen !== undefined;
          const isOk = hasAns && chosen === item.answer;
          return `
            <div class="cls-item">
              <div class="cls-text">${idx + 1}. ${formatInline(item.scenario)}</div>
              <div class="cls-btns">
                ${allDiagramNames.map(name => {
                  let cls = "cls-btn";
                  if (hasAns) {
                    if (name === item.answer) cls += " ok";
                    else if (name === chosen) cls += " ko";
                  }
                  return `<button class="${cls}" data-ch-pick="${item.id}" data-val="${escHtml(name)}" ${hasAns ? "disabled" : ""}>${escHtml(name)}</button>`;
                }).join("")}
              </div>
              ${hasAns ? `<div class="cls-why">${isOk ? "✅" : "❌"} ${formatInline(item.why)}</div>` : ""}
            </div>
          `;
        }).join("")}
      </article>
    `;

    // 3. Bug Hunt SVG (5 mini-diagrams)
    const bugHtml = u.bugHunt.map(b => renderSingleChoiceExerciseCard(b, "badge-uml", `🐛 ${b.type}`)).join("");

    // 4. Transition & Multiplicity Decoders (6 cards)
    const decHtml = u.decoders.map(d => renderSingleChoiceExerciseCard(d, "badge-uml", `🔎 ${d.badge}`)).join("");

    return `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem">
        <h2 class="ex-section-title" style="margin:0">⚡ Atelier 1 — Flash Reconnaissance de Symboles SVG (${symScore} / ${u.symbolFlash.length})</h2>
        <button class="btn btn-secondary btn-sm" id="ex-sym-reset">↺ Mélanger et recommencer</button>
      </div>
      <div class="ex-cards-grid" style="margin-top:0.85rem">${symHtml}</div>

      <h2 class="ex-section-title">🧭 Atelier 2 — « Quel diagramme UML choisir ? » (10 besoins concrets)</h2>
      ${chooserHtml}

      <h2 class="ex-section-title">🐛 Atelier 3 — Chasse aux Erreurs UML Express (5 mini-schémas SVG piégés)</h2>
      <div class="ex-cards-grid">${bugHtml}</div>

      <h2 class="ex-section-title">🔎 Atelier 4 — Décodeur de Transitions &amp; Multiplicités (6 défis)</h2>
      <div class="ex-cards-grid">${decHtml}</div>
    `;
  }

  function renderSingleChoiceExerciseCard(item, badgeCls, badgeText) {
    if (!exRuntime.choiceShuffle[item.id]) {
      exRuntime.choiceShuffle[item.id] = shuffle(item.choices.map((_, i) => i));
    }
    const order = exRuntime.choiceShuffle[item.id];
    const chosen = exRuntime.choiceAns[item.id];
    const hasAns = chosen !== undefined;
    const isOk = hasAns && chosen === item.answer;
    const letters = ["A", "B", "C", "D"];

    return `
      <article class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;flex-wrap:wrap;margin-bottom:0.5rem">
          <div style="display:flex;gap:0.4rem;align-items:center;flex-wrap:wrap">
            <span class="badge ${badgeCls}">${escHtml(badgeText)}</span>
            ${item.source ? `<span class="badge badge-primary">${escHtml(item.source)}</span>` : ""}
          </div>
          ${state.exercisesDone[item.id] ? `<span class="badge badge-success">✓ Réussi</span>` : ""}
        </div>
        ${item.title ? `<h3 style="font-size:1.02rem;margin-bottom:0.45rem">${escHtml(item.title)}</h3>` : ""}
        ${item.rule ? `<p style="font-size:0.86rem;color:var(--text-muted);margin-bottom:0.5rem">${formatInline(item.rule)}</p>` : ""}
        ${item.code ? formatCodeBlock(item.code) : ""}
        ${item.svg ? `<div class="uml-media-box" style="margin:0.5rem 0 0.75rem;padding:0.55rem">${item.svg}</div>` : ""}
        ${item.expression ? `<div class="expr-banner">${escHtml(item.expression)}</div>` : ""}
        <p style="font-weight:700;font-size:0.93rem;margin-bottom:0.65rem">${formatInline(item.question)}</p>
        <div class="qcm-choices">
          ${order.map((origIdx, dispIdx) => {
            const ch = item.choices[origIdx];
            let cls = "choice-btn";
            if (hasAns) {
              if (origIdx === item.answer) cls += " correct";
              else if (origIdx === chosen) cls += " wrong";
            }
            return `<button class="${cls}" style="padding:0.58rem 0.78rem;font-size:0.87rem" data-ex-choice="${item.id}" data-idx="${origIdx}" ${hasAns ? "disabled" : ""}>
              <span class="choice-key" style="width:24px;height:24px;font-size:0.78rem">${letters[dispIdx]}</span>
              <span>${formatInline(ch)}</span>
            </button>`;
          }).join("")}
        </div>
        ${hasAns ? `
          <div class="qcm-feedback ${isOk ? "ok" : "ko"}" style="margin-top:0.75rem;padding:0.75rem 0.9rem">
            <strong class="fb-title">${isOk ? "✅ Exact !" : "❌ Pas tout à fait :"}</strong>
            <div style="font-size:0.87rem">${formatInline(item.explanation)}</div>
          </div>
        ` : ""}
      </article>
    `;
  }

  function renderExercisesView(view) {
    currentExView = view;
    document.querySelectorAll("#ex-subtabs .pill-tab").forEach(b => {
      b.classList.toggle("active", b.dataset.exView === view);
    });

    const stage = document.getElementById("exercises-stage");
    if (!stage || !DATA.exercises) return;

    if (view === "files") stage.innerHTML = renderFilesDeckView();
    else if (view === "git") stage.innerHTML = renderGitExercisesView();
    else if (view === "gestion") stage.innerHTML = renderGestionExercisesView();
    else if (view === "uml") stage.innerHTML = renderUmlExercisesView();

    bindExercisesEvents(stage);
  }

  function bindExercisesEvents(stage) {
    // Deck par fichier
    stage.querySelectorAll("[data-launch-file]").forEach(btn => {
      btn.addEventListener("click", () => {
        switchTab("qcm", { file: btn.dataset.launchFile, count: "all" });
      });
    });
    stage.querySelectorAll("[data-jump-ex]").forEach(btn => {
      btn.addEventListener("click", () => renderExercisesView(btn.dataset.jumpEx));
    });
    stage.querySelectorAll("[data-jump-uml]").forEach(btn => {
      btn.addEventListener("click", () => switchTab("uml", { subtab: btn.dataset.jumpUml }));
    });
    stage.querySelectorAll("[data-jump-exam]").forEach(btn => {
      btn.addEventListener("click", () => switchTab("exam"));
    });

    // Git workflow ordering
    stage.querySelectorAll("[data-ord-pick]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.ordPick;
        const orig = parseInt(btn.dataset.orig, 10);
        const st = exRuntime.ordering[id];
        st.pool = st.pool.filter(x => x !== orig);
        st.placed.push(orig);
        st.checked = false;
        renderExercisesView(currentExView);
      });
    });
    stage.querySelectorAll("[data-ord-remove]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.ordRemove;
        const pos = parseInt(btn.dataset.pos, 10);
        const st = exRuntime.ordering[id];
        const [removed] = st.placed.splice(pos, 1);
        st.pool.push(removed);
        st.checked = false;
        renderExercisesView(currentExView);
      });
    });
    stage.querySelectorAll("[data-ord-check]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.ordCheck;
        const st = exRuntime.ordering[id];
        st.checked = true;
        if (st.placed.every((v, i) => v === i)) markExerciseDone(id);
        renderExercisesView(currentExView);
      });
    });
    stage.querySelectorAll("[data-ord-reset]").forEach(btn => {
      btn.addEventListener("click", () => {
        delete exRuntime.ordering[btn.dataset.ordReset];
        renderExercisesView(currentExView);
      });
    });

    // Generic single-choice exercise cards (Git audits, UML bugHunt, UML decoders)
    const allSingle = [
      ...DATA.exercises.git.audits,
      ...DATA.exercises.uml.bugHunt,
      ...DATA.exercises.uml.decoders
    ];
    stage.querySelectorAll("[data-ex-choice]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.exChoice;
        const idx = parseInt(btn.dataset.idx, 10);
        exRuntime.choiceAns[id] = idx;
        const obj = allSingle.find(x => x.id === id);
        if (obj && obj.answer === idx) markExerciseDone(id);
        renderExercisesView(currentExView);
      });
    });

    // Gestion classifiers
    stage.querySelectorAll("[data-cls-pick]").forEach(btn => {
      btn.addEventListener("click", () => {
        const deckId = btn.dataset.clsPick;
        const itemIdx = parseInt(btn.dataset.item, 10);
        const catIdx = parseInt(btn.dataset.cat, 10);
        exRuntime.clsAns[`${deckId}-${itemIdx}`] = catIdx;
        const deck = DATA.exercises.gestion.classifiers.find(d => d.id === deckId);
        if (deck && deck.items.every((it, i) => exRuntime.clsAns[`${deckId}-${i}`] === it.cat)) {
          markExerciseDone(deckId);
        }
        renderExercisesView(currentExView);
      });
    });
    stage.querySelectorAll("[data-cls-reset]").forEach(btn => {
      btn.addEventListener("click", () => {
        const deckId = btn.dataset.clsReset;
        const deck = DATA.exercises.gestion.classifiers.find(d => d.id === deckId);
        if (deck) deck.items.forEach((_, i) => { delete exRuntime.clsAns[`${deckId}-${i}`]; });
        renderExercisesView(currentExView);
      });
    });

    // Gestion ROI numeric challenges
    stage.querySelectorAll("[data-roi-input]").forEach(inp => {
      inp.addEventListener("input", () => {
        const id = inp.dataset.roiInput;
        exRuntime.roiVal[id] = { ...(exRuntime.roiVal[id] || { checked: false, ok: false }), raw: inp.value };
      });
      inp.addEventListener("keydown", e => {
        if (e.key === "Enter") {
          stage.querySelector(`[data-roi-check="${inp.dataset.roiInput}"]`)?.click();
        }
      });
    });
    stage.querySelectorAll("[data-roi-check]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.roiCheck;
        const ch = DATA.exercises.gestion.roiChallenges.find(x => x.id === id);
        const inp = stage.querySelector(`[data-roi-input="${id}"]`);
        const raw = inp ? inp.value.trim().replace(",", ".") : "";
        const val = parseFloat(raw);
        const ok = !Number.isNaN(val) && Math.abs(val - ch.expected) < 0.05;
        exRuntime.roiVal[id] = { raw, checked: true, ok };
        if (ok) markExerciseDone(id);
        renderExercisesView(currentExView);
      });
    });

    // UML Flash SVG symbols
    stage.querySelectorAll("[data-sym-pick]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.symPick;
        const disp = parseInt(btn.dataset.disp, 10);
        exRuntime.choiceAns[id] = disp;
        const s = DATA.exercises.uml.symbolFlash.find(x => x.id === id);
        if (s && exRuntime.symShuffle[id][disp] === s.answer) markExerciseDone(id);
        renderExercisesView(currentExView);
      });
    });
    document.getElementById("ex-sym-reset")?.addEventListener("click", () => {
      DATA.exercises.uml.symbolFlash.forEach(s => {
        delete exRuntime.choiceAns[s.id];
        delete exRuntime.symShuffle[s.id];
      });
      renderExercisesView("uml");
    });

    // UML Diagram chooser
    stage.querySelectorAll("[data-ch-pick]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.chPick;
        const val = btn.dataset.val;
        exRuntime.chooserAns[id] = val;
        const item = DATA.exercises.uml.diagramChooser.find(x => x.id === id);
        if (item && item.answer === val) markExerciseDone(id);
        renderExercisesView("uml");
      });
    });
    document.getElementById("ex-chooser-reset")?.addEventListener("click", () => {
      DATA.exercises.uml.diagramChooser.forEach(c => { delete exRuntime.chooserAns[c.id]; });
      renderExercisesView("uml");
    });
  }

  // =========================================================================
  // 4. QUESTIONS OUVERTES & AUTO-ÉVALUATION
  // =========================================================================
  let openThemeFilter = "all";
  let openSearchTerm = "";
  const openDrafts = {};
  const openRevealed = {};
  const openKeyChecks = {};

  function renderOpenList() {
    const listEl = document.getElementById("open-list");
    const term = openSearchTerm.trim().toLowerCase();

    const items = DATA.openQuestions.filter(item => {
      if (openThemeFilter === "todo") {
        if (state.openRatings[item.id] === "mastered") return false;
      } else if (openThemeFilter !== "all" && item.theme !== openThemeFilter) {
        return false;
      }
      if (term) {
        const hay = `${item.question} ${item.answer} ${item.source} ${(item.keyPoints || []).join(" ")}`.toLowerCase();
        if (!hay.includes(term)) return false;
      }
      return true;
    });

    if (items.length === 0) {
      listEl.innerHTML = `<div class="card summary-box"><p>Aucune question ouverte ne correspond à ce filtre.</p></div>`;
      return;
    }

    listEl.innerHTML = items.map(item => {
      const rating = state.openRatings[item.id] || "";
      const revealed = Boolean(openRevealed[item.id]);
      const draft = openDrafts[item.id] || "";
      const ratingBadge = rating === "mastered"
        ? `<span class="badge badge-success">✓ Maîtrisé</span>`
        : rating === "medium"
        ? `<span class="badge badge-warn">~ Moyen</span>`
        : rating === "review"
        ? `<span class="badge badge-danger">! À revoir</span>`
        : "";

      return `
        <article class="card open-card ${rating}" data-open-id="${item.id}">
          <div class="open-card-head">
            <div style="display:flex;gap:0.45rem;flex-wrap:wrap;align-items:center">
              ${themeBadge(item.theme)}
              <span class="badge badge-primary">${escHtml(item.source)}</span>
            </div>
            ${ratingBadge}
          </div>
          <div class="open-q">${formatInline(item.question)}</div>
          <textarea class="open-draft" data-draft="${item.id}" placeholder="Rédige ton brouillon ici (ou réponds mentalement) avant d'afficher le corrigé…">${escHtml(draft)}</textarea>
          <div>
            <button class="btn ${revealed ? "btn-secondary" : "btn-primary"} btn-sm" data-toggle-ans="${item.id}">
              ${revealed ? "Masquer le corrigé" : "👁️ Voir le corrigé & points clés"}
            </button>
          </div>
          ${revealed ? `
            <div class="open-answer-box">
              <div><strong>Réponse modèle :</strong><br>${formatInline(item.answer)}</div>
              <div class="key-points">
                <h4>Points clés attendus par le correcteur (coche ce que tu avais) :</h4>
                ${(item.keyPoints || []).map((kp, kIdx) => {
                  const kKey = `${item.id}-${kIdx}`;
                  return `<label><input type="checkbox" data-open-kp="${kKey}" ${openKeyChecks[kKey] ? "checked" : ""} /> <span>${formatInline(kp)}</span></label>`;
                }).join("")}
              </div>
              <div class="self-rate">
                <span style="font-size:0.82rem;font-weight:700;color:var(--text-muted)">Mon niveau :</span>
                <button class="rate-btn ${rating === "review" ? "active-review" : ""}" data-rate="${item.id}" data-val="review">À revoir</button>
                <button class="rate-btn ${rating === "medium" ? "active-medium" : ""}" data-rate="${item.id}" data-val="medium">Moyen</button>
                <button class="rate-btn ${rating === "mastered" ? "active-mastered" : ""}" data-rate="${item.id}" data-val="mastered">Maîtrisé ✓</button>
              </div>
            </div>
          ` : ""}
        </article>
      `;
    }).join("");

    listEl.querySelectorAll("[data-draft]").forEach(ta => {
      ta.addEventListener("input", () => { openDrafts[ta.dataset.draft] = ta.value; });
    });
    listEl.querySelectorAll("[data-toggle-ans]").forEach(btn => {
      btn.addEventListener("click", () => {
        openRevealed[btn.dataset.toggleAns] = !openRevealed[btn.dataset.toggleAns];
        renderOpenList();
      });
    });
    listEl.querySelectorAll("[data-open-kp]").forEach(cb => {
      cb.addEventListener("change", () => { openKeyChecks[cb.dataset.openKp] = cb.checked; });
    });
    listEl.querySelectorAll("[data-rate]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.openRatings[btn.dataset.rate] = btn.dataset.val;
        saveState();
        renderOpenList();
      });
    });
  }

  // =========================================================================
  // 5. ATELIER DIAGRAMMES UML
  // =========================================================================
  let currentUmlView = "method";
  const umlRevealState = {};     // { [caseId + "-" + qIdx]: true }
  const umlCorrectedShown = {};  // { [caseId]: true }
  const umlDrafts = {};          // { [caseId + "-" + qIdx]: string }

  function renderUmlSymbolsHtml() {
    return DATA.umlSymbols.map(cat => `
      <div class="sym-category">
        <div class="sym-category-head">
          <h2>${escHtml(cat.category)}</h2>
          <p>${escHtml(cat.subtitle)}</p>
        </div>
        <div class="sym-grid">
          ${cat.items.map(it => `
            <div class="sym-card">
              ${it.svg}
              <strong>${escHtml(it.name)}</strong>
              <p>${formatInline(it.desc)}</p>
            </div>
          `).join("")}
        </div>
      </div>
    `).join("");
  }

  function renderUmlCaseCard(c) {
    const isDone = Boolean(state.umlDone[c.id]);
    const showCorr = Boolean(umlCorrectedShown[c.id]);

    return `
      <article class="card uml-case-card" id="card-${c.id}">
        <div class="card-header" style="flex-wrap:wrap">
          <div style="display:flex;gap:0.45rem;align-items:center;flex-wrap:wrap">
            <span class="badge badge-uml">${escHtml(c.type)}</span>
            <span class="badge badge-primary">${escHtml(c.badge)}</span>
            ${isDone ? `<span class="badge badge-success">✓ Compris</span>` : ""}
          </div>
          <button class="btn btn-sm ${isDone ? "btn-success" : "btn-outline"}" data-uml-done="${c.id}">
            ${isDone ? "✓ Diagramme maîtrisé" : "Marquer comme compris"}
          </button>
        </div>

        <h2 style="font-size:1.3rem;margin-bottom:0.5rem">${escHtml(c.title)}</h2>
        <p style="color:var(--text-muted);font-size:0.93rem">${formatInline(c.context)}</p>
        <div class="callout warn"><strong>Réflexe d'examen :</strong> ${formatInline(c.examTip)}</div>

        <div class="uml-media-box">
          ${c.image
            ? `<img src="${c.image}" alt="${escHtml(c.title)}" data-zoom-src="${c.image}" data-zoom-cap="${escHtml(c.title)} — ${escHtml(c.type)}" />
               <div class="zoom-hint">🔍 Clique sur le diagramme pour l'agrandir en plein écran</div>`
            : c.customSvg
          }
        </div>

        ${c.correctedSvg ? `
          <div style="margin-bottom:0.9rem">
            <button class="btn btn-sm ${showCorr ? "btn-secondary" : "btn-outline"}" data-toggle-corr="${c.id}">
              ${showCorr ? "Masquer la version corrigée (SVG)" : "✨ Comparer avec le diagramme corrigé (SVG)"}
            </button>
            ${showCorr ? `
              <div class="corrected-box">
                <p style="font-size:0.88rem;font-weight:700;color:var(--success);margin-bottom:0.6rem">✅ ${escHtml(c.correctedCaption)}</p>
                ${c.correctedSvg}
              </div>
            ` : ""}
          </div>
        ` : ""}

        <div style="display:flex;justify-content:space-between;align-items:center;margin:0.8rem 0 0.4rem">
          <h3 style="margin:0;font-size:1.02rem">Questions guidées d'explication</h3>
          <button class="btn-text" style="color:var(--accent)" data-reveal-all="${c.id}">Tout afficher / masquer</button>
        </div>

        <div>
          ${c.questions.map((item, idx) => {
            const key = `${c.id}-${idx}`;
            const open = Boolean(umlRevealState[key]);
            const draftVal = umlDrafts[key] || "";
            return `
              <div class="uml-q-item">
                <div class="uml-q-title">${formatInline(item.q)}</div>
                <textarea class="open-draft" style="min-height:58px" data-uml-draft="${key}" placeholder="Formule ta réponse comme au partiel avant de vérifier…">${escHtml(draftVal)}</textarea>
                <button class="btn btn-sm ${open ? "btn-secondary" : "btn-primary"}" data-uml-q="${key}">
                  ${open ? "Masquer le corrigé" : "Voir la correction détaillée"}
                </button>
                ${open ? `<div class="open-answer-box">${formatInline(item.a)}</div>` : ""}
              </div>
            `;
          }).join("")}
        </div>
      </article>
    `;
  }

  function renderUmlView(view) {
    currentUmlView = view;
    document.querySelectorAll("#uml-subtabs .pill-tab").forEach(b => {
      b.classList.toggle("active", b.dataset.umlView === view);
    });

    const stage = document.getElementById("uml-stage");

    if (view === "method") {
      const m = DATA.umlMethod;
      stage.innerHTML = `
        <div class="callout tip" style="margin-bottom:1rem">${formatInline(m.intro)}</div>
        <div class="method-steps">
          ${m.steps.map(s => `
            <div class="step-card">
              <div class="step-num">${s.num}</div>
              <h3 style="font-size:1rem">${escHtml(s.title)}</h3>
              <p style="font-size:0.88rem;color:var(--text-muted)">${formatInline(s.detail)}</p>
              <div class="step-phrase">${escHtml(s.phrase)}</div>
            </div>
          `).join("")}
        </div>
        <h2 style="font-size:1.25rem;margin:1.2rem 0 0.8rem">Réflexes &amp; pièges par type de diagramme</h2>
        <div class="uml-type-grid">
          ${m.cheatsheetTypes.map(t => `
            <div class="card">
              <span class="badge badge-uml" style="margin-bottom:0.45rem">${escHtml(t.name)}</span>
              <p style="font-weight:700;font-size:0.94rem">${escHtml(t.question)}</p>
              <p style="font-size:0.85rem;color:var(--text-muted)"><strong>Sens de lecture :</strong> ${escHtml(t.readDirection)}</p>
              <ul style="margin:0.5rem 0 0;padding-left:1.15rem;font-size:0.86rem">
                ${t.traps.map(tr => `<li style="margin-bottom:0.35rem">${formatInline(tr)}</li>`).join("")}
              </ul>
            </div>
          `).join("")}
        </div>
      `;
      return;
    }

    if (view === "symbols") {
      stage.innerHTML = renderUmlSymbolsHtml();
      return;
    }

    const cases = DATA.umlCases.filter(c => c.series === view);
    stage.innerHTML = cases.map(renderUmlCaseCard).join("");

    // Bind events sur les cartes UML
    stage.querySelectorAll("[data-uml-draft]").forEach(ta => {
      ta.addEventListener("input", () => { umlDrafts[ta.dataset.umlDraft] = ta.value; });
    });
    stage.querySelectorAll("[data-zoom-src]").forEach(img => {
      img.addEventListener("click", () => openLightbox(img.dataset.zoomSrc, img.dataset.zoomCap));
    });
    stage.querySelectorAll("[data-uml-done]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.umlDone;
        state.umlDone[id] = !state.umlDone[id];
        saveState();
        renderUmlView(currentUmlView);
      });
    });
    stage.querySelectorAll("[data-toggle-corr]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.toggleCorr;
        umlCorrectedShown[id] = !umlCorrectedShown[id];
        renderUmlView(currentUmlView);
      });
    });
    stage.querySelectorAll("[data-uml-q]").forEach(btn => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.umlQ;
        umlRevealState[key] = !umlRevealState[key];
        renderUmlView(currentUmlView);
      });
    });
    stage.querySelectorAll("[data-reveal-all]").forEach(btn => {
      btn.addEventListener("click", () => {
        const cid = btn.dataset.revealAll;
        const c = DATA.umlCases.find(x => x.id === cid);
        if (!c) return;
        const allOpen = c.questions.every((_, i) => umlRevealState[`${cid}-${i}`]);
        c.questions.forEach((_, i) => { umlRevealState[`${cid}-${i}`] = !allOpen; });
        renderUmlView(currentUmlView);
      });
    });
  }

  // =========================================================================
  // 6. SIMULATEUR DE PARTIEL BLANC (Format Exact 25+25+3 UML & SallesCampus)
  // =========================================================================
  let examSession = null;
  let selectedThirdUml = "random"; // "random" | "etats" | "usecase" | "classes"
  let examInstantFeedback = true;  // Correction immédiate activée par défaut

  function formatTimer(sec) {
    const s = Math.max(0, sec);
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function stopExamTimer() {
    if (examSession && examSession.timerId) {
      clearInterval(examSession.timerId);
      examSession.timerId = null;
    }
  }

  function buildRealFormatExam(thirdPref) {
    const cfg = DATA.realExamConfig;
    const gitPool = shuffle(DATA.qcm.filter(q => q.theme === "git" && !q.multi));
    const gestPool = shuffle(DATA.qcm.filter(q => q.theme === "gestion" && !q.multi));
    const gitQcms = gitPool.slice(0, cfg.gitQcmCount);
    const gestQcms = gestPool.slice(0, cfg.gestionQcmCount);

    const openGit = shuffle(DATA.openQuestions.filter(o => o.theme === "git")).slice(0, cfg.openGitCount);
    const openGest = shuffle(DATA.openQuestions.filter(o => o.theme === "gestion")).slice(0, cfg.openGestionCount);
    const toOpenBlock = (o, domain) => {
      const kps = o.keyPoints && o.keyPoints.length ? o.keyPoints : [o.answer];
      let rubric;
      if (kps.length === 1) {
        rubric = [{ text: kps[0], pts: 1.0 }];
      } else {
        const secondText = kps.slice(1).join(" · ");
        rubric = [
          { text: kps[0], pts: 0.5 },
          { text: secondText, pts: 0.5 }
        ];
      }
      return { id: `real-open-${o.id}`, domain, prompt: o.question, answer: o.answer, rubric };
    };

    const umlMap = Object.fromEntries(DATA.umlCases.map(c => [c.id, c]));
    const actId = shuffle(cfg.umlPools.activite)[0];
    const seqId = shuffle(cfg.umlPools.sequence)[0];
    const autreCandidates = thirdPref && thirdPref !== "random"
      ? cfg.umlPools.autre.filter(x => x.group === thirdPref)
      : cfg.umlPools.autre;
    const thirdObj = shuffle(autreCandidates.length ? autreCandidates : cfg.umlPools.autre)[0];

    const weightsFor = n => {
      if (n <= 1) return [2.0];
      if (n === 2) return [1.0, 1.0];
      if (n === 3) return [0.5, 0.5, 1.0];
      if (n === 4) return [0.5, 0.5, 0.5, 0.5];
      return [0.5, 0.5, 0.5, 0.25, 0.25];
    };

    const makeUmlSlot = (caseObj, slotLabel) => {
      const qs = caseObj.questions.slice(0, 5);
      const ws = weightsFor(qs.length);
      return {
        slotLabel,
        caseObj,
        items: qs.map((qItem, idx) => ({
          id: `real-uml-${caseObj.id}-${idx}`,
          prompt: qItem.q,
          answer: qItem.a,
          pts: ws[idx]
        }))
      };
    };

    return {
      gitQcmIds: gitQcms.map(q => q.id),
      gestQcmIds: gestQcms.map(q => q.id),
      qcmPt: cfg.qcmPointValue,
      openGitBlocks: openGit.map(o => toOpenBlock(o, "git")),
      openGestBlocks: openGest.map(o => toOpenBlock(o, "gestion")),
      umlSlots: [
        makeUmlSlot(umlMap[actId], "Diagramme 1 (Garanti) — Activité"),
        makeUmlSlot(umlMap[seqId], "Diagramme 2 (Garanti) — Séquence"),
        makeUmlSlot(umlMap[thirdObj.id], `Diagramme 3 (Autre du cours) — ${thirdObj.label}`)
      ]
    };
  }

  function startExam(mode, timed) {
    stopExamTimer();
    const durationMin = mode === "real" ? DATA.realExamConfig.durationMinutes : DATA.mockExam.durationMinutes;
    examSession = {
      mode, // "real" | "salles"
      phase: "running",
      timed,
      remainingSec: durationMin * 60,
      paused: false,
      timerId: null,
      generated: mode === "real" ? buildRealFormatExam(selectedThirdUml) : null,
      instantFeedback: examInstantFeedback,
      revealedOpen: {},
      qcmChoicePerm: {},
      qcmAnswers: {},
      textAnswers: {},
      rubricChecks: {}
    };
    if (timed) {
      examSession.timerId = setInterval(() => {
        if (!examSession || examSession.phase !== "running" || examSession.paused) return;
        examSession.remainingSec--;
        const disp = document.getElementById("exam-timer-val");
        if (disp) disp.textContent = formatTimer(examSession.remainingSec);
        if (examSession.remainingSec <= 0) {
          gradeExam();
        }
      }, 1000);
    }
    renderExamStage();
  }

  function computeExamScores() {
    const qcmMap = Object.fromEntries(DATA.qcm.map(q => [q.id, q]));

    if (examSession.mode === "real") {
      const g = examSession.generated;
      let gitQcm = 0;
      g.gitQcmIds.forEach(qid => {
        const q = qcmMap[qid];
        const chosen = examSession.qcmAnswers[qid];
        if (q && chosen !== undefined && q.answer.includes(chosen)) gitQcm += g.qcmPt;
      });
      let gestQcm = 0;
      g.gestQcmIds.forEach(qid => {
        const q = qcmMap[qid];
        const chosen = examSession.qcmAnswers[qid];
        if (q && chosen !== undefined && q.answer.includes(chosen)) gestQcm += g.qcmPt;
      });
      let openGitPts = 0;
      g.openGitBlocks.forEach(b => b.rubric.forEach((rub, rIdx) => {
        if (examSession.rubricChecks[`${b.id}-${rIdx}`]) openGitPts += rub.pts;
      }));
      let openGestPts = 0;
      g.openGestBlocks.forEach(b => b.rubric.forEach((rub, rIdx) => {
        if (examSession.rubricChecks[`${b.id}-${rIdx}`]) openGestPts += rub.pts;
      }));
      let umlPts = 0;
      g.umlSlots.forEach(slot => slot.items.forEach(it => {
        if (examSession.rubricChecks[`${it.id}-0`]) umlPts += it.pts;
      }));

      const git = Math.round((gitQcm + openGitPts) * 100) / 100;
      const gestion = Math.round((gestQcm + openGestPts) * 100) / 100;
      const uml = Math.round(umlPts * 100) / 100;
      const total = Math.round((git + gestion + uml) * 100) / 100;
      return {
        total, git, gestion, uml,
        qcmTotal: Math.round((gitQcm + gestQcm) * 100) / 100,
        qcmMax: 10, maxGit: 7, maxGestion: 7, maxUml: 6
      };
    }

    // Mode "salles" (sujet officiel revision_S5.docx)
    const ex = DATA.mockExam;
    let gitQcm = 0;
    let gestionQcm = 0;
    ex.qcmIds.forEach((qid, idx) => {
      const q = qcmMap[qid];
      const chosen = examSession.qcmAnswers[qid];
      if (q && chosen !== undefined && q.answer.includes(chosen)) {
        if (idx < 8) gitQcm += 0.5;
        else gestionQcm += 0.5;
      }
    });

    let gitOpen = 0;
    ex.gitReadings.forEach(r => {
      r.rubric.forEach((rub, rIdx) => {
        if (examSession.rubricChecks[`${r.id}-${rIdx}`]) gitOpen += rub.pts;
      });
    });

    let umlPts = 0;
    ex.umlSections.forEach(sec => {
      sec.items.forEach(it => {
        it.rubric.forEach((rub, rIdx) => {
          if (examSession.rubricChecks[`${it.id}-${rIdx}`]) umlPts += rub.pts;
        });
      });
    });

    const git = gitQcm + gitOpen;
    const gestion = gestionQcm;
    const uml = umlPts;
    return {
      total: git + gestion + uml, git, gestion, uml,
      qcmTotal: gitQcm + gestionQcm,
      qcmMax: 10, maxGit: 6, maxGestion: 6, maxUml: 8
    };
  }

  function gradeExam() {
    stopExamTimer();
    examSession.phase = "graded";
    saveExamBestScore();
    renderExamStage();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function saveExamBestScore() {
    const sc = computeExamScores();
    if (!state.bestExam || sc.total >= state.bestExam.score) {
      state.bestExam = {
        score: sc.total,
        git: sc.git,
        gestion: sc.gestion,
        uml: sc.uml,
        maxGit: sc.maxGit,
        maxGestion: sc.maxGestion,
        maxUml: sc.maxUml,
        date: new Date().toLocaleDateString("fr-FR")
      };
      saveState();
    }
  }

  function renderExamQcmFeedbackHtml(q, chosen, ptVal) {
    const ok = chosen !== undefined && q.answer.includes(chosen);
    return `
      <div class="qcm-feedback ${ok ? "ok" : "ko"}" style="margin-top:0.65rem;padding:0.7rem 0.9rem;font-size:0.87rem">
        <strong class="fb-title">${ok ? `✅ Bonne réponse ! (+${ptVal} pt)` : `❌ Mauvaise réponse (0 pt)`}</strong>
        <div>${formatInline(q.explanation)}</div>
      </div>
    `;
  }

  function renderExamQcmList(qcmIds, startNum, ptVal, isGraded) {
    const qcmMap = Object.fromEntries(DATA.qcm.map(q => [q.id, q]));
    const letters = ["A", "B", "C", "D"];
    let html = "";
    let lastCode = null;
    qcmIds.forEach((qid, idx) => {
      const q = qcmMap[qid];
      const chosen = examSession.qcmAnswers[qid];
      const showRes = isGraded || (examSession.instantFeedback && chosen !== undefined);
      if (q.code && q.code !== lastCode) {
        html += `<p style="font-weight:700;font-size:0.88rem;color:var(--accent);margin-top:0.8rem">${escHtml(q.context || "")}</p>${formatCodeBlock(q.code)}`;
        lastCode = q.code;
      }
      if (!examSession.qcmChoicePerm[qid]) {
        examSession.qcmChoicePerm[qid] = shuffle(q.choices.map((_, i) => i));
      }
      const perm = examSession.qcmChoicePerm[qid];
      html += `
        <div class="exam-q-block" data-qcm-block="${qid}" data-qcm-pt="${ptVal}">
          <div><strong>${startNum + idx}.</strong> ${formatInline(q.question)}</div>
          <div class="exam-radio-row">
            ${perm.map((origIdx, dispIdx) => {
              const ch = q.choices[origIdx];
              let cls = "exam-opt";
              const checked = chosen === origIdx;
              if (showRes) {
                if (q.answer.includes(origIdx)) cls += " graded-correct";
                else if (checked) cls += " graded-wrong";
              }
              return `
                <label class="${cls}" data-opt-orig="${origIdx}">
                  <input type="radio" name="exam-q-${qid}" value="${origIdx}" ${checked ? "checked" : ""} ${showRes ? "disabled" : ""} data-exam-qcm="${qid}" />
                  <span><strong>${letters[dispIdx]}.</strong> ${formatInline(ch)}</span>
                </label>
              `;
            }).join("")}
          </div>
          <div data-qcm-fb="${qid}">${showRes ? renderExamQcmFeedbackHtml(q, chosen, ptVal) : ""}</div>
        </div>
      `;
    });
    return html;
  }

  function updateExamStickyCounter() {
    if (!examSession) return;
    const isReal = examSession.mode === "real";
    const totalQcmExpected = isReal ? 50 : 20;
    const qcmIds = isReal
      ? [...examSession.generated.gitQcmIds, ...examSession.generated.gestQcmIds]
      : DATA.mockExam.qcmIds;
    const qcmMap = Object.fromEntries(DATA.qcm.map(q => [q.id, q]));
    const answeredCount = Object.keys(examSession.qcmAnswers).length;
    const rightQcmCount = qcmIds.filter(qid => {
      const ch = examSession.qcmAnswers[qid];
      return ch !== undefined && qcmMap[qid]?.answer.includes(ch);
    }).length;

    const c = document.getElementById("exam-qcm-counter");
    if (c) {
      if (examSession.instantFeedback || examSession.phase === "graded") {
        const sc = computeExamScores();
        c.innerHTML = `QCM : <strong>${answeredCount}/${totalQcmExpected}</strong> (${rightQcmCount} ✓) · Note en direct : <strong style="color:var(--accent)">${sc.total.toFixed(1)} / 20</strong>`;
      } else {
        c.textContent = `QCM complétés : ${answeredCount} / ${totalQcmExpected}`;
      }
    }
  }

  function renderExamStage() {
    const stage = document.getElementById("exam-stage");
    const ex = DATA.mockExam;

    if (!examSession) {
      stage.innerHTML = `
        <div class="card" style="margin-bottom:1.1rem;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.75rem">
          <div>
            <strong>Mode de correction pendant l'épreuve :</strong>
            <span style="font-size:0.88rem;color:var(--text-muted)"> vois immédiatement si chaque QCM est juste ou faux (+ bouton corrigé sous les questions ouvertes/UML).</span>
          </div>
          <label class="checkbox-inline" style="font-weight:700;color:var(--accent)">
            <input type="checkbox" id="exam-intro-instant" ${examInstantFeedback ? "checked" : ""} /> ⚡ Correction immédiate
          </label>
        </div>
        <div class="two-col" style="margin-top:0">
          <!-- OPTION 1 : FORMAT EXACT DU VRAI PARTIEL -->
          <div class="card" style="border:2px solid var(--accent)">
            <span class="badge badge-primary" style="margin-bottom:0.6rem">⭐ RECOMMANDÉ · Format exact annoncé · 1h30 · /20</span>
            <h2 style="font-size:1.45rem">Partiel Blanc — Format Exact du Partiel</h2>
            <p style="color:var(--text-muted);font-size:0.92rem">Génère un sujet complet fidèle à la répartition de ton examen (nouveau tirage aléatoire à chaque essai — <strong>repère 1h30</strong> : 20 min Git QCM · 20 min Gestion QCM · 15 min Ouvertes · 30 min UML · 5 min relecture) :</p>
            <ul style="font-size:0.9rem;margin:0.75rem 0 1rem;padding-left:1.2rem">
              <li><strong>25 QCM Git</strong> (5 pts · 0,2 pt/question) — correction auto</li>
              <li><strong>25 QCM Gestion de projet</strong> (5 pts · 0,2 pt/question) — correction auto</li>
              <li><strong>4 Questions ouvertes</strong> (2 Git + 2 Gestion · 4 pts) — auto-notation guidée</li>
              <li><strong>3 Diagrammes UML</strong> (6 pts) : <strong>Activité</strong> (garanti) + <strong>Séquence</strong> (garanti) + <strong>1 autre diagramme du cours</strong></li>
            </ul>
            <div style="margin-bottom:1rem">
              <label for="sel-third-uml" style="display:block;font-size:0.84rem;font-weight:700;margin-bottom:0.35rem">Choix du 3e diagramme UML :</label>
              <select id="sel-third-uml" class="select-input" style="width:100%">
                <option value="random" ${selectedThirdUml === "random" ? "selected" : ""}>🎲 Aléatoire parmi le cours (États, Cas d'utilisation ou Classes)</option>
                <option value="etats" ${selectedThirdUml === "etats" ? "selected" : ""}>États-transitions (Robot tondeuse ou SallesCampus)</option>
                <option value="usecase" ${selectedThirdUml === "usecase" ? "selected" : ""}>Cas d'utilisation (SallesCampus)</option>
                <option value="classes" ${selectedThirdUml === "classes" ? "selected" : ""}>Classes &amp; Objets (SallesCampus)</option>
              </select>
            </div>
            <div style="display:flex;gap:0.6rem;flex-wrap:wrap">
              <button class="btn btn-primary" id="btn-start-real-timed">⏱️ Lancer (1h30)</button>
              <button class="btn btn-secondary" id="btn-start-real-free">📝 Sans chrono</button>
            </div>
          </div>

          <!-- OPTION 2 : SUJET OFFICIEL SALLESCAMPUS -->
          <div class="card">
            <span class="badge badge-uml" style="margin-bottom:0.6rem">📄 Sujet officiel du dossier · revision_S5.docx</span>
            <h2 style="font-size:1.45rem">${escHtml(ex.title)}</h2>
            <p style="color:var(--text-muted);font-size:0.9rem">${escHtml(ex.timeAdvice)}</p>
            <div class="callout" style="margin:0.85rem 0;font-size:0.86rem">
              <strong>Scénario SallesCampus :</strong> ${escHtml(ex.scenario)}
            </div>
            <ul style="font-size:0.9rem;color:var(--text-muted);margin-bottom:1.15rem;padding-left:1.2rem">
              <li><strong>20 QCM (10 pts)</strong> : 8 Git + 12 Gestion de projet</li>
              <li><strong>Lectures Git L1 &amp; L2 (2 pts)</strong> + <strong>3 Audits UML SallesCampus (8 pts)</strong> (Cas d'utilisation, Activité, États)</li>
            </ul>
            <div style="display:flex;gap:0.6rem;flex-wrap:wrap">
              <button class="btn btn-outline" id="btn-start-salles-timed">⏱️ Lancer SallesCampus (1h30)</button>
              <button class="btn btn-secondary" id="btn-start-salles-free">📝 Sans chrono</button>
            </div>
          </div>
        </div>
      `;

      document.getElementById("exam-intro-instant")?.addEventListener("change", e => {
        examInstantFeedback = e.target.checked;
      });
      document.getElementById("sel-third-uml")?.addEventListener("change", e => {
        selectedThirdUml = e.target.value;
      });
      document.getElementById("btn-start-real-timed")?.addEventListener("click", () => startExam("real", true));
      document.getElementById("btn-start-real-free")?.addEventListener("click", () => startExam("real", false));
      document.getElementById("btn-start-salles-timed")?.addEventListener("click", () => startExam("salles", true));
      document.getElementById("btn-start-salles-free")?.addEventListener("click", () => startExam("salles", false));
      return;
    }

    const isGraded = examSession.phase === "graded";
    const isReal = examSession.mode === "real";
    const totalQcmExpected = isReal ? 50 : 20;
    const answeredCount = Object.keys(examSession.qcmAnswers).length;
    const scores = isGraded ? computeExamScores() : null;

    let bodyHtml = "";

    if (isReal) {
      const g = examSession.generated;
      bodyHtml = `
        <div class="card exam-section">
          <h2>Partie A — 25 QCM Git &amp; GitHub (5 points · 0,2 pt/question)</h2>
          ${renderExamQcmList(g.gitQcmIds, 1, g.qcmPt, isGraded)}
        </div>

        <div class="card exam-section">
          <h2>Partie B — 25 QCM Gestion de projet &amp; Agile (5 points · 0,2 pt/question)</h2>
          ${renderExamQcmList(g.gestQcmIds, 26, g.qcmPt, isGraded)}
        </div>

        <div class="card exam-section">
          <h2>Partie C — 4 Questions ouvertes (4 points : 2 Git + 2 Gestion de projet)</h2>
          ${[...g.openGitBlocks, ...g.openGestBlocks].map((b, idx) => {
            const showRub = isGraded || (examSession.instantFeedback && examSession.revealedOpen[b.id]);
            return `
            <div class="exam-q-block">
              <div style="margin-bottom:0.4rem">${themeBadge(b.domain)} <strong>Question ouverte ${idx + 1} (1 pt)</strong></div>
              <p style="font-weight:700;margin-bottom:0.45rem">${formatInline(b.prompt)}</p>
              <textarea class="open-draft" data-exam-text="${b.id}" ${isGraded ? "readonly" : ""} placeholder="Rédige ta réponse en quelques phrases…">${escHtml(examSession.textAnswers[b.id] || "")}</textarea>
              ${!isGraded && examSession.instantFeedback ? `<div><button class="btn btn-secondary btn-sm" data-exam-reveal="${b.id}">${showRub ? "Masquer le corrigé" : "👁️ Vérifier ma réponse &amp; noter"}</button></div>` : ""}
              ${showRub ? `
                <div class="rubric-box">
                  <div style="font-size:0.88rem;margin-bottom:0.55rem"><strong>Corrigé modèle :</strong><br>${formatInline(b.answer)}</div>
                  <strong style="display:block;margin-bottom:0.35rem;font-size:0.84rem">Coche chaque point clé présent dans ta réponse :</strong>
                  ${b.rubric.map((rub, rIdx) => {
                    const key = `${b.id}-${rIdx}`;
                    return `<label><input type="checkbox" data-rubric="${key}" ${examSession.rubricChecks[key] ? "checked" : ""} /> <span>${formatInline(rub.text)} <strong>(+${rub.pts} pt)</strong></span></label>`;
                  }).join("")}
                </div>
              ` : ""}
            </div>
          `;
          }).join("")}
        </div>

        <div class="card exam-section">
          <h2>Partie D — 3 Diagrammes UML (6 points : Activité + Séquence + 1 autre)</h2>
          ${g.umlSlots.map(slot => {
            const c = slot.caseObj;
            return `
              <div style="margin-top:1.15rem;padding-top:1rem;border-top:2px solid var(--border)">
                <span class="badge badge-uml" style="margin-bottom:0.4rem">${escHtml(slot.slotLabel)} · 2 pts</span>
                <h3>${escHtml(c.title)}</h3>
                <p style="font-size:0.9rem;color:var(--text-muted)">${formatInline(c.context)}</p>
                <div class="uml-media-box">
                  ${c.image
                    ? `<img src="${c.image}" alt="${escHtml(c.title)}" data-zoom-src="${c.image}" data-zoom-cap="${escHtml(c.title)}" /><div class="zoom-hint">🔍 Clique sur l'image pour agrandir</div>`
                    : c.customSvg
                  }
                </div>
                ${slot.items.map(it => {
                  const key = `${it.id}-0`;
                  const showRub = isGraded || (examSession.instantFeedback && examSession.revealedOpen[it.id]);
                  return `
                    <div class="exam-q-block">
                      <p style="font-weight:700;margin-bottom:0.4rem"><span class="badge badge-primary">${it.pts} pt</span> ${formatInline(it.prompt)}</p>
                      <textarea class="open-draft" data-exam-text="${it.id}" ${isGraded ? "readonly" : ""} placeholder="Ta réponse…">${escHtml(examSession.textAnswers[it.id] || "")}</textarea>
                      ${!isGraded && examSession.instantFeedback ? `<div><button class="btn btn-secondary btn-sm" data-exam-reveal="${it.id}">${showRub ? "Masquer le corrigé" : "👁️ Vérifier ma réponse &amp; noter"}</button></div>` : ""}
                      ${showRub ? `
                        <div class="rubric-box">
                          <div style="font-size:0.88rem;margin-bottom:0.45rem"><strong>Correction attendue :</strong><br>${formatInline(it.answer)}</div>
                          <label><input type="checkbox" data-rubric="${key}" ${examSession.rubricChecks[key] ? "checked" : ""} /> <span><strong>Ma réponse couvre les éléments essentiels (+${it.pts} pt)</strong></span></label>
                        </div>
                      ` : ""}
                    </div>
                  `;
                }).join("")}
              </div>
            `;
          }).join("")}
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="card exam-section">
          <h3 style="color:var(--accent)">Rappel de l'énoncé — SallesCampus</h3>
          <p style="font-size:0.93rem">${escHtml(ex.scenario)}</p>
        </div>

        <div class="card exam-section">
          <h2>Partie A — Git et GitHub (6 points : 8 QCM + 2 lectures courtes)</h2>
          ${renderExamQcmList(ex.qcmIds.slice(0, 8), 1, 0.5, isGraded)}
          <h3 style="margin-top:1.25rem;color:var(--git-color)">Lectures courtes Git (2 points)</h3>
          ${ex.gitReadings.map(r => {
            const showRub = isGraded || (examSession.instantFeedback && examSession.revealedOpen[r.id]);
            return `
            <div class="exam-q-block">
              <p style="font-weight:700;margin-bottom:0.35rem">${escHtml(r.code)} (${r.points} pt) — ${formatInline(r.prompt)}</p>
              <textarea class="open-draft" data-exam-text="${r.id}" ${isGraded ? "readonly" : ""} placeholder="Ta réponse courte en 1 ou 2 phrases…">${escHtml(examSession.textAnswers[r.id] || "")}</textarea>
              ${!isGraded && examSession.instantFeedback ? `<div><button class="btn btn-secondary btn-sm" data-exam-reveal="${r.id}">${showRub ? "Masquer le corrigé" : "👁️ Vérifier ma réponse &amp; noter"}</button></div>` : ""}
              ${showRub ? `
                <div class="rubric-box">
                  <strong style="display:block;margin-bottom:0.4rem;font-size:0.86rem">Barème enseignant — coche les idées présentes dans ta réponse :</strong>
                  ${r.rubric.map((rub, rIdx) => {
                    const key = `${r.id}-${rIdx}`;
                    return `<label><input type="checkbox" data-rubric="${key}" ${examSession.rubricChecks[key] ? "checked" : ""} /> <span>${escHtml(rub.text)} <strong>(+${rub.pts} pt)</strong></span></label>`;
                  }).join("")}
                </div>
              ` : ""}
            </div>
          `;
          }).join("")}
        </div>

        <div class="card exam-section">
          <h2>Partie B — Gestion de projet &amp; Agile (6 points : 12 QCM)</h2>
          ${renderExamQcmList(ex.qcmIds.slice(8, 20), 9, 0.5, isGraded)}
        </div>

        <div class="card exam-section">
          <h2>Partie C — Lire et corriger trois diagrammes UML (8 points)</h2>
          ${ex.umlSections.map(sec => `
            <div style="margin-top:1.1rem;padding-top:1rem;border-top:2px solid var(--border)">
              <h3>${escHtml(sec.title)}</h3>
              <p style="font-size:0.9rem;color:var(--text-muted)">${escHtml(sec.intro)}</p>
              <div class="uml-media-box">
                <img src="${sec.image}" alt="${escHtml(sec.title)}" data-zoom-src="${sec.image}" data-zoom-cap="${escHtml(sec.title)}" />
                <div class="zoom-hint">🔍 Clique sur l'image pour agrandir</div>
              </div>
              ${sec.items.map(it => {
                const showRub = isGraded || (examSession.instantFeedback && examSession.revealedOpen[it.id]);
                return `
                <div class="exam-q-block">
                  <p style="font-weight:700;margin-bottom:0.4rem"><span class="badge badge-uml">${escHtml(it.label)}</span> ${formatInline(it.prompt)}</p>
                  <textarea class="open-draft" data-exam-text="${it.id}" ${isGraded ? "readonly" : ""} placeholder="Ta réponse…">${escHtml(examSession.textAnswers[it.id] || "")}</textarea>
                  ${!isGraded && examSession.instantFeedback ? `<div><button class="btn btn-secondary btn-sm" data-exam-reveal="${it.id}">${showRub ? "Masquer le corrigé" : "👁️ Vérifier ma réponse &amp; noter"}</button></div>` : ""}
                  ${showRub ? `
                    <div class="rubric-box">
                      <strong style="display:block;margin-bottom:0.4rem;font-size:0.86rem">Corrigé enseignant — coche chaque idée présente :</strong>
                      ${it.rubric.map((rub, rIdx) => {
                        const key = `${it.id}-${rIdx}`;
                        return `<label><input type="checkbox" data-rubric="${key}" ${examSession.rubricChecks[key] ? "checked" : ""} /> <span>${escHtml(rub.text)} <strong>(+${rub.pts} pt)</strong></span></label>`;
                      }).join("")}
                    </div>
                  ` : ""}
                </div>
              `;
              }).join("")}
            </div>
          `).join("")}
        </div>
      `;
    }

    stage.innerHTML = `
      ${isGraded ? `
        <div class="exam-result-banner" id="exam-banner">
          <div class="exam-final-grade" id="exam-score-total">${scores.total.toFixed(1)} / 20</div>
          <div>
            <h2 style="margin-bottom:0.35rem">${isReal ? "Correction — Partiel Blanc Format Exact" : "Correction — Partiel Blanc SallesCampus"}</h2>
            <p style="font-size:0.92rem;opacity:0.95">Tes ${totalQcmExpected} QCM sont déjà notés (${scores.qcmTotal.toFixed(1)} / ${scores.qcmMax}). Coche les points présents dans tes réponses ouvertes et UML ci-dessous pour calculer ta note finale /20 !</p>
            <div class="exam-breakdown" id="exam-score-breakdown">
              <span>🌿 Git : ${scores.git.toFixed(1)} / ${scores.maxGit}</span>
              <span>📊 Gestion : ${scores.gestion.toFixed(1)} / ${scores.maxGestion}</span>
              <span>📐 UML : ${scores.uml.toFixed(1)} / ${scores.maxUml}</span>
            </div>
          </div>
        </div>
      ` : ""}

      <div class="exam-sticky-bar">
        <div style="display:flex;align-items:center;gap:1rem;flex-wrap:wrap">
          ${examSession.timed
            ? `<span class="timer-display" id="exam-timer-val">${formatTimer(examSession.remainingSec)}</span>
               ${!isGraded ? `<button class="btn btn-secondary btn-sm" id="exam-pause-btn">${examSession.paused ? "▶ Reprendre" : "⏸ Pause"}</button>` : ""}`
            : `<span class="badge badge-primary">Mode libre sans chrono</span>`
          }
          <span style="font-size:0.88rem;font-weight:600;color:var(--text-muted)" id="exam-qcm-counter">QCM complétés : ${answeredCount} / ${totalQcmExpected}</span>
          ${!isGraded ? `<label class="checkbox-inline" style="font-weight:600"><input type="checkbox" id="exam-instant-toggle" ${examSession.instantFeedback ? "checked" : ""} /> ⚡ Correction immédiate</label>` : ""}
        </div>
        <div style="display:flex;gap:0.5rem;flex-wrap:wrap">
          ${!isGraded
            ? `<button class="btn btn-primary btn-sm" id="exam-submit-btn">✅ Rendre la copie &amp; corriger</button>`
            : `<button class="btn btn-primary btn-sm" id="exam-redo-btn">${isReal ? "🎲 Nouveau tirage" : "🔄 Refaire SallesCampus"}</button>`
          }
          <button class="btn btn-secondary btn-sm" id="exam-quit-btn">Changer de sujet</button>
        </div>
      </div>

      ${bodyHtml}

      ${!isGraded ? `
        <div style="text-align:center;margin-top:1.25rem">
          <button class="btn btn-primary" id="exam-submit-bottom" style="padding:0.85rem 1.8rem;font-size:1rem">✅ Rendre ma copie et afficher le corrigé</button>
        </div>
      ` : ""}
    `;

    // Mise à jour initiale du compteur / score live
    updateExamStickyCounter();

    // Bind events examen
    const qcmMap = Object.fromEntries(DATA.qcm.map(q => [q.id, q]));
    stage.querySelectorAll("[data-zoom-src]").forEach(img => {
      img.addEventListener("click", () => openLightbox(img.dataset.zoomSrc, img.dataset.zoomCap));
    });
    stage.querySelectorAll("[data-exam-qcm]").forEach(inp => {
      inp.addEventListener("change", () => {
        const qid = inp.dataset.examQcm;
        const chosen = parseInt(inp.value, 10);
        examSession.qcmAnswers[qid] = chosen;

        if (examSession.instantFeedback) {
          const q = qcmMap[qid];
          const block = stage.querySelector(`[data-qcm-block="${qid}"]`);
          if (block && q) {
            const ptVal = parseFloat(block.dataset.qcmPt || "0.2");
            block.querySelectorAll("input[type='radio']").forEach(r => { r.disabled = true; });
            block.querySelectorAll("label[data-opt-orig]").forEach(lbl => {
              const origIdx = parseInt(lbl.dataset.optOrig, 10);
              if (q.answer.includes(origIdx)) lbl.classList.add("graded-correct");
              else if (origIdx === chosen) lbl.classList.add("graded-wrong");
            });
            const fb = block.querySelector(`[data-qcm-fb="${qid}"]`);
            if (fb) fb.innerHTML = renderExamQcmFeedbackHtml(q, chosen, ptVal);
          }
        }
        updateExamStickyCounter();
      });
    });
    stage.querySelectorAll("[data-exam-reveal]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.examReveal;
        const y = window.scrollY;
        examSession.revealedOpen[id] = !examSession.revealedOpen[id];
        renderExamStage();
        window.scrollTo(0, y);
      });
    });
    document.getElementById("exam-instant-toggle")?.addEventListener("change", e => {
      const y = window.scrollY;
      examSession.instantFeedback = e.target.checked;
      examInstantFeedback = e.target.checked;
      renderExamStage();
      window.scrollTo(0, y);
    });
    stage.querySelectorAll("[data-exam-text]").forEach(ta => {
      ta.addEventListener("input", () => { examSession.textAnswers[ta.dataset.examText] = ta.value; });
    });
    stage.querySelectorAll("[data-rubric]").forEach(cb => {
      cb.addEventListener("change", () => {
        examSession.rubricChecks[cb.dataset.rubric] = cb.checked;
        const sc = computeExamScores();
        const totEl = document.getElementById("exam-score-total");
        const bdEl = document.getElementById("exam-score-breakdown");
        if (totEl) totEl.textContent = `${sc.total.toFixed(1)} / 20`;
        if (bdEl) {
          bdEl.innerHTML = `
            <span>🌿 Git : ${sc.git.toFixed(1)} / ${sc.maxGit}</span>
            <span>📊 Gestion : ${sc.gestion.toFixed(1)} / ${sc.maxGestion}</span>
            <span>📐 UML : ${sc.uml.toFixed(1)} / ${sc.maxUml}</span>
          `;
        }
        updateExamStickyCounter();
        if (isGraded) saveExamBestScore();
      });
    });

    document.getElementById("exam-pause-btn")?.addEventListener("click", () => {
      examSession.paused = !examSession.paused;
      renderExamStage();
    });
    document.getElementById("exam-submit-btn")?.addEventListener("click", gradeExam);
    document.getElementById("exam-submit-bottom")?.addEventListener("click", gradeExam);
    document.getElementById("exam-redo-btn")?.addEventListener("click", () => startExam(examSession.mode, examSession.timed));
    document.getElementById("exam-quit-btn")?.addEventListener("click", () => {
      stopExamTimer();
      examSession = null;
      renderExamStage();
    });
  }

  // =========================================================================
  // Initialisation globale
  // =========================================================================
  function init() {
    applyTheme();

    // Navigation principale
    document.querySelectorAll(".nav-btn").forEach(btn => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });
    document.getElementById("brand-home")?.addEventListener("click", () => switchTab("dashboard"));

    // Raccourcis data-goto
    document.querySelectorAll("[data-goto]").forEach(el => {
      el.addEventListener("click", () => switchTab(el.dataset.goto, { subtab: el.dataset.subtab }));
    });
    document.getElementById("btn-review-mistakes")?.addEventListener("click", () => {
      switchTab("qcm", { theme: "mistakes" });
    });
    document.getElementById("btn-sprint-git25")?.addEventListener("click", () => {
      switchTab("qcm", { theme: "git", count: "25" });
    });
    document.getElementById("btn-sprint-gest25")?.addEventListener("click", () => {
      switchTab("qcm", { theme: "gestion", count: "25" });
    });

    // Toggle thème
    document.getElementById("theme-toggle")?.addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState();
      applyTheme();
    });

    // Reset progression
    document.getElementById("reset-progress-btn")?.addEventListener("click", () => {
      if (confirm("Réinitialiser toute ta progression locale (QCM, exercices, questions ouvertes, UML, partiel blanc) ?")) {
        state = { theme: state.theme, qcmStats: {}, openRatings: {}, umlDone: {}, exercisesDone: {}, bestExam: null };
        saveState();
        renderDashboard();
      }
    });

    // Sub-tabs Fiches
    document.querySelectorAll("#sheets-subtabs .pill-tab").forEach(b => {
      b.addEventListener("click", () => renderSheets(b.dataset.sheet));
    });

    // Sub-tabs Exercices Pratiques
    document.querySelectorAll("#ex-subtabs .pill-tab").forEach(b => {
      b.addEventListener("click", () => renderExercisesView(b.dataset.exView));
    });

    // Filtres QCM
    populateQcmFileSelect();
    document.querySelectorAll("#qcm-theme-filter .pill-tab").forEach(b => {
      b.addEventListener("click", () => {
        qcmFilterTheme = b.dataset.theme;
        if (qcmFilterTheme !== "mistakes") qcmFilterFile = "all";
        syncQcmFilterUI();
        startQcmSession();
      });
    });
    document.getElementById("qcm-file-filter")?.addEventListener("change", e => {
      qcmFilterFile = e.target.value;
      if (qcmFilterFile !== "all") qcmFilterTheme = "all";
      syncQcmFilterUI();
      startQcmSession();
    });
    document.getElementById("qcm-start-btn")?.addEventListener("click", startQcmSession);
    document.getElementById("qcm-count")?.addEventListener("change", startQcmSession);

    // Filtres Questions ouvertes
    document.querySelectorAll("#open-theme-filter .pill-tab").forEach(b => {
      b.addEventListener("click", () => {
        openThemeFilter = b.dataset.theme;
        document.querySelectorAll("#open-theme-filter .pill-tab").forEach(x => x.classList.toggle("active", x === b));
        renderOpenList();
      });
    });
    document.getElementById("open-search")?.addEventListener("input", e => {
      openSearchTerm = e.target.value;
      renderOpenList();
    });

    // Sub-tabs UML
    document.querySelectorAll("#uml-subtabs .pill-tab").forEach(b => {
      b.addEventListener("click", () => renderUmlView(b.dataset.umlView));
    });

    // Lightbox close
    document.getElementById("lightbox-close")?.addEventListener("click", closeLightbox);
    document.querySelector(".lightbox-backdrop")?.addEventListener("click", closeLightbox);

    // Rendu initial
    renderDashboard();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
