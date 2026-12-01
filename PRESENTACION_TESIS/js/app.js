/* ============================================================
   APP.JS — Motor interactivo de presentación (100% offline)
   Basado en la arquitectura de https://presentacion-tesis-pied.vercel.app/
   Funciones: navegación, GSAP, Slide Manager (M), Notas (N),
   Presentador (R), Láser (L), Pantalla completa (F), Pausa (P),
   Opciones (H), Ayuda (?) y widgets interactivos de la tesis.
   ============================================================ */

(function () {
  'use strict';

  const DATA = window.THESIS_DATA;
  const hasGSAP = typeof window.gsap !== 'undefined';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const allSlides = Array.from(document.querySelectorAll('.slide'));
  const dotsWrap = document.getElementById('dots');
  const crumbsWrap = document.getElementById('breadcrumb');
  const counterEl = document.getElementById('counter');
  const progressBar = document.getElementById('progressBar');
  const prevBtn = document.getElementById('navPrev');
  const nextBtn = document.getElementById('navNext');

  const notesPanel = document.getElementById('notesPanel');
  const notesText = document.getElementById('notesText');
  const notesSlide = document.getElementById('notesSlide');
  const notesClose = document.getElementById('notesClose');

  const motionBtn = document.getElementById('motionBtn');
  const presenterBtn = document.getElementById('presenterBtn');
  const presenterConsole = document.getElementById('presenterConsole');
  const presenterClose = document.getElementById('presenterClose');
  const elapsedTime = document.getElementById('elapsedTime');
  const remainingTime = document.getElementById('remainingTime');
  const presenterSection = document.getElementById('presenterSection');
  const nextSlideNumber = document.getElementById('nextSlideNumber');
  const nextSlideTitle = document.getElementById('nextSlideTitle');
  const timerReset = document.getElementById('timerReset');
  const fullscreenBtn = document.getElementById('fullscreenBtn');
  const fullscreenTopBtn = document.getElementById('fullscreenTopBtn');
  const laserBtn = document.getElementById('laserBtn');
  const laserPointer = document.getElementById('laserPointer');
  const shortcutPanel = document.getElementById('shortcutPanel');
  const optionsToggleBtn = document.getElementById('optionsToggleBtn');
  const presentationOptions = document.getElementById('presentationOptions');

  const managerBtn = document.getElementById('managerBtn');
  const managerPanel = document.getElementById('managerPanel');
  const managerBackdrop = document.getElementById('managerBackdrop');
  const managerClose = document.getElementById('managerClose');
  const managerList = document.getElementById('managerList');
  const managerSummary = document.getElementById('managerSummary');
  const managerCount = document.getElementById('managerCount');
  const managerShowAll = document.getElementById('managerShowAll');
  const managerHideOpt = document.getElementById('managerHideOpt');

  const STORAGE_HIDDEN = 'cristofer-tesis-hidden-v1';
  const STORAGE_OPTIONS = 'presentationOptionsVisible';

  let hiddenIds = loadHidden();
  let currentVisibleIdx = 0;
  let busy = false;
  let notesOpen = false;
  let managerOpen = false;
  let motionPaused = false;
  let presenterOpen = false;
  let laserActive = false;
  let shortcutsOpen = false;
  let optionsVisible = readBool(STORAGE_OPTIONS, true);
  let startTs = Date.now();

  function readBool(key, def) {
    try {
      const v = localStorage.getItem(key);
      return v === null ? def : v === 'true';
    } catch { return def; }
  }

  function loadHidden() {
    try {
      const raw = localStorage.getItem(STORAGE_HIDDEN);
      return raw ? new Set(JSON.parse(raw)) : new Set();
    } catch { return new Set(); }
  }

  function saveHidden() {
    try { localStorage.setItem(STORAGE_HIDDEN, JSON.stringify(Array.from(hiddenIds))); } catch {}
  }

  function getVisibleSlides() {
    return allSlides.filter((s) => !hiddenIds.has(s.dataset.stableId));
  }

  /* ---- Render breadcrumbs & dots ---- */
  function renderChrome() {
    const visible = getVisibleSlides();
    if (currentVisibleIdx >= visible.length) currentVisibleIdx = Math.max(0, visible.length - 1);
    const activeSlide = visible[currentVisibleIdx];
    const activeId = activeSlide ? activeSlide.dataset.stableId : '';

    // Dots
    dotsWrap.innerHTML = '';
    visible.forEach((s, idx) => {
      const btn = document.createElement('button');
      btn.className = 'dot' + (idx === currentVisibleIdx ? ' active' : '');
      const meta = DATA.slidesMeta[s.dataset.stableId] || {};
      btn.setAttribute('aria-label', `Ir a diapositiva ${idx + 1}: ${meta.title || ''}`);
      btn.title = `${idx + 1}. ${meta.title || ''}`;
      btn.addEventListener('click', () => goTo(idx));
      dotsWrap.appendChild(btn);
    });

    // Breadcrumbs
    crumbsWrap.innerHTML = '';
    DATA.sections.forEach((sec) => {
      const firstIdx = visible.findIndex((s) => sec.slides.includes(s.dataset.stableId));
      if (firstIdx === -1) return;
      const btn = document.createElement('button');
      const isCurrentSec = sec.slides.includes(activeId);
      btn.className = 'crumb' + (isCurrentSec ? ' active' : '');
      btn.textContent = sec.label;
      btn.addEventListener('click', () => goTo(firstIdx));
      crumbsWrap.appendChild(btn);
    });

    // Counter & Progress
    counterEl.textContent = `Slide ${currentVisibleIdx + 1} / ${visible.length}`;
    const pct = visible.length > 1 ? ((currentVisibleIdx) / (visible.length - 1)) * 100 : 100;
    progressBar.style.width = `${pct}%`;

    // Prev / Next disabled state
    prevBtn.disabled = currentVisibleIdx === 0;
    nextBtn.disabled = currentVisibleIdx === visible.length - 1;

    // Notes & Presenter
    const meta = DATA.slidesMeta[activeId] || {};
    notesSlide.textContent = `${currentVisibleIdx + 1}/${visible.length}`;
    notesText.textContent = meta.notes || '';
    presenterSection.textContent = meta.section || 'Presentación';

    const nextS = visible[currentVisibleIdx + 1];
    if (nextS) {
      const nextMeta = DATA.slidesMeta[nextS.dataset.stableId] || {};
      nextSlideNumber.textContent = String(currentVisibleIdx + 2).padStart(2, '0');
      nextSlideTitle.textContent = nextMeta.title || '';
    } else {
      nextSlideNumber.textContent = 'FIN';
      nextSlideTitle.textContent = 'Fin de la presentación';
    }

    managerCount.textContent = `Gestionar · ${visible.length}`;
    managerSummary.textContent = `${visible.length} visibles · ${allSlides.length - visible.length} ocultas`;
  }

  function animateIn(slideEl) {
    const items = slideEl.querySelectorAll('[data-in]');
    if (!hasGSAP || reducedMotion || motionPaused) {
      items.forEach((el) => { el.style.opacity = '1'; el.style.transform = 'none'; });
      return;
    }
    window.gsap.killTweensOf(items);
    window.gsap.fromTo(
      items,
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.42, stagger: 0.06, ease: 'power3.out', clearProps: 'transform' }
    );
  }

  function goTo(targetIdx, instant) {
    const visible = getVisibleSlides();
    if (!visible.length) return;
    const clamped = Math.max(0, Math.min(targetIdx, visible.length - 1));
    if (!instant && clamped === currentVisibleIdx) return;
    if (busy && !instant) return;

    const prevSlide = allSlides.find((s) => s.classList.contains('active'));
    const nextSlide = visible[clamped];

    currentVisibleIdx = clamped;
    if (prevSlide && prevSlide !== nextSlide) {
      prevSlide.classList.remove('active');
    }
    nextSlide.classList.add('active');
    animateIn(nextSlide);
    renderChrome();

    // Update URL hash
    if (nextSlide.dataset.stableId) {
      history.replaceState(null, '', '#' + nextSlide.dataset.stableId);
    }
  }

  function goToById(stableId) {
    if (hiddenIds.has(stableId)) {
      hiddenIds.delete(stableId);
      saveHidden();
      renderManagerList();
    }
    const visible = getVisibleSlides();
    const idx = visible.findIndex((s) => s.dataset.stableId === stableId);
    if (idx !== -1) goTo(idx);
  }

  /* ---- Slide Manager ---- */
  function renderManagerList() {
    managerList.innerHTML = '';
    allSlides.forEach((s, i) => {
      const id = s.dataset.stableId;
      const meta = DATA.slidesMeta[id] || { title: id, section: '' };
      const isVisible = !hiddenIds.has(id);

      const row = document.createElement('label');
      row.className = 'm-item' + (isVisible ? '' : ' is-hidden');
      row.innerHTML = `
        <input type="checkbox" ${isVisible ? 'checked' : ''} data-id="${id}">
        <span class="m-num">${String(i + 1).padStart(2, '0')}</span>
        <span class="m-title">${meta.title}${meta.optional ? ' <em>(opcional)</em>' : ''}</span>
        <span class="m-sec">${meta.section}</span>
      `;
      const cb = row.querySelector('input');
      cb.addEventListener('change', () => {
        if (cb.checked) {
          hiddenIds.delete(id);
        } else if (getVisibleSlides().length > 1) {
          hiddenIds.add(id);
        } else {
          cb.checked = true;
          return;
        }
        saveHidden();
        renderManagerList();
        goTo(currentVisibleIdx, true);
      });
      managerList.appendChild(row);
    });
  }

  function toggleManager(force) {
    managerOpen = typeof force === 'boolean' ? force : !managerOpen;
    managerPanel.classList.toggle('open', managerOpen);
    managerBackdrop.hidden = !managerOpen;
    if (managerOpen) renderManagerList();
  }

  /* ---- Presenter Console & Timer ---- */
  function fmtTime(sec) {
    const abs = Math.max(0, Math.floor(sec));
    const m = String(Math.floor(abs / 60)).padStart(2, '0');
    const s = String(abs % 60).padStart(2, '0');
    return `${m}:${s}`;
  }
  setInterval(() => {
    const elapsed = (Date.now() - startTs) / 1000;
    const rem = DATA.targetMinutes * 60 - elapsed;
    elapsedTime.textContent = fmtTime(elapsed);
    remainingTime.textContent = fmtTime(rem);
  }, 1000);

  function togglePresenter(force) {
    presenterOpen = typeof force === 'boolean' ? force : !presenterOpen;
    presenterConsole.classList.toggle('open', presenterOpen);
    presenterConsole.setAttribute('aria-hidden', String(!presenterOpen));
    presenterBtn.setAttribute('aria-pressed', String(presenterOpen));
  }

  function toggleNotes(force) {
    notesOpen = typeof force === 'boolean' ? force : !notesOpen;
    notesPanel.classList.toggle('open', notesOpen);
  }

  function toggleLaser(force) {
    laserActive = typeof force === 'boolean' ? force : !laserActive;
    laserBtn.setAttribute('aria-pressed', String(laserActive));
    laserPointer.classList.toggle('active', laserActive);
    document.body.classList.toggle('laser-on', laserActive);
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  function applyOptionsVisibility() {
    document.documentElement.classList.toggle('options-pref-hidden', !optionsVisible);
    presentationOptions.classList.toggle('is-hidden', !optionsVisible);
    optionsToggleBtn.setAttribute('aria-expanded', String(optionsVisible));
    try { localStorage.setItem(STORAGE_OPTIONS, String(optionsVisible)); } catch {}
  }

  /* ---- Event Listeners ---- */
  prevBtn.addEventListener('click', () => goTo(currentVisibleIdx - 1));
  nextBtn.addEventListener('click', () => goTo(currentVisibleIdx + 1));
  managerBtn.addEventListener('click', () => toggleManager());
  managerClose.addEventListener('click', () => toggleManager(false));
  managerBackdrop.addEventListener('click', () => toggleManager(false));
  managerShowAll.addEventListener('click', () => { hiddenIds.clear(); saveHidden(); renderManagerList(); goTo(currentVisibleIdx, true); });
  managerHideOpt.addEventListener('click', () => {
    hiddenIds.add('estado-del-arte');
    saveHidden();
    renderManagerList();
    goTo(currentVisibleIdx, true);
  });

  notesClose.addEventListener('click', () => toggleNotes(false));
  presenterBtn.addEventListener('click', () => togglePresenter());
  presenterClose.addEventListener('click', () => togglePresenter(false));
  timerReset.addEventListener('click', () => { startTs = Date.now(); });
  fullscreenBtn.addEventListener('click', toggleFullscreen);
  fullscreenTopBtn.addEventListener('click', toggleFullscreen);
  laserBtn.addEventListener('click', () => toggleLaser());
  optionsToggleBtn.addEventListener('click', () => { optionsVisible = !optionsVisible; applyOptionsVisibility(); });

  motionBtn.addEventListener('click', () => {
    motionPaused = !motionPaused;
    motionBtn.setAttribute('aria-pressed', String(motionPaused));
    motionBtn.querySelector('.motion-btn-label').textContent = motionPaused ? 'Reanudar movimiento' : 'Pausar movimiento';
  });

  document.addEventListener('mousemove', (e) => {
    if (!laserActive) return;
    laserPointer.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
  });

  document.addEventListener('keydown', (e) => {
    if (e.target && ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') { e.preventDefault(); goTo(currentVisibleIdx + 1); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); goTo(currentVisibleIdx - 1); }
    else if (e.key === 'Home') { e.preventDefault(); goTo(0); }
    else if (e.key === 'End') { e.preventDefault(); goTo(getVisibleSlides().length - 1); }
    else if (e.key === 'n' || e.key === 'N') toggleNotes();
    else if (e.key === 'm' || e.key === 'M') toggleManager();
    else if (e.key === 'r' || e.key === 'R') togglePresenter();
    else if (e.key === 'l' || e.key === 'L') toggleLaser();
    else if (e.key === 'f' || e.key === 'F') toggleFullscreen();
    else if (e.key === 'h' || e.key === 'H') { optionsVisible = !optionsVisible; applyOptionsVisibility(); }
    else if (e.key === 'p' || e.key === 'P') motionBtn.click();
    else if (e.key === '?') {
      shortcutsOpen = !shortcutsOpen;
      shortcutPanel.classList.toggle('open', shortcutsOpen);
      shortcutPanel.setAttribute('aria-hidden', String(!shortcutsOpen));
    } else if (e.key === 'Escape') {
      toggleManager(false);
      toggleNotes(false);
      togglePresenter(false);
      toggleLaser(false);
      shortcutsOpen = false;
      shortcutPanel.classList.remove('open');
    }
  });

  /* ---- Jump links on Agenda cards ---- */
  document.querySelectorAll('[data-jump]').forEach((btn) => {
    btn.addEventListener('click', () => goToById(btn.dataset.jump));
  });

  /* ============================================================
     WIDGET 1 · SLIDE 4: SIMULADOR NVDA SERIAL vs ASISTENTE IA
     ============================================================ */
  const simSerialBtn = document.getElementById('simSerialBtn');
  const simAiBtn = document.getElementById('simAiBtn');
  const boxSerial = document.getElementById('compareSerial');
  const boxAi = document.getElementById('compareAi');
  const serialLines = Array.from(document.querySelectorAll('#nvdaSerialStream .nvda-line'));
  const aiLines = Array.from(document.querySelectorAll('#nvdaAiStream .nvda-line'));
  let simTimer = null;

  function runSerialSim() {
    clearInterval(simTimer);
    simSerialBtn.classList.add('active-bad');
    simAiBtn.classList.remove('active-good');
    boxSerial.classList.add('is-highlight-bad');
    boxSerial.classList.remove('is-dim');
    boxAi.classList.remove('is-highlight-good');
    boxAi.classList.add('is-dim');

    aiLines.forEach((l) => l.classList.remove('is-ai-ok'));
    let idx = 0;
    serialLines.forEach((l) => l.classList.remove('is-reading'));
    if (serialLines[0]) serialLines[0].classList.add('is-reading');
    simTimer = setInterval(() => {
      serialLines.forEach((l) => l.classList.remove('is-reading'));
      idx = (idx + 1) % serialLines.length;
      serialLines[idx].classList.add('is-reading');
    }, 900);
  }

  function runAiSim() {
    clearInterval(simTimer);
    simAiBtn.classList.add('active-good');
    simSerialBtn.classList.remove('active-bad');
    boxAi.classList.add('is-highlight-good');
    boxAi.classList.remove('is-dim');
    boxSerial.classList.remove('is-highlight-bad');
    boxSerial.classList.add('is-dim');

    serialLines.forEach((l) => l.classList.remove('is-reading'));
    aiLines.forEach((l) => l.classList.add('is-ai-ok'));
  }

  if (simSerialBtn && simAiBtn) {
    simSerialBtn.addEventListener('click', runSerialSim);
    simAiBtn.addEventListener('click', runAiSim);
  }

  /* ============================================================
     WIDGET 2 · SLIDE 5: INSPECTOR INTERACTIVO LIGHTHOUSE (6 RUTAS)
     ============================================================ */
  const lhTabsWrap = document.getElementById('lhTabs');
  const lhScore = document.getElementById('lhScore');
  const lhTotal = document.getElementById('lhTotal');
  const lhContrast = document.getElementById('lhContrast');
  const lhHeadings = document.getElementById('lhHeadings');
  const lhIssues = document.getElementById('lhIssues');
  const lhImg = document.getElementById('lhImg');
  const lhCap = document.getElementById('lhCap');

  function selectRoute(routeId) {
    const r = DATA.lighthouseRoutes.find((x) => x.id === routeId) || DATA.lighthouseRoutes[0];
    lhTabsWrap.querySelectorAll('.lh-tab').forEach((b) => b.classList.toggle('active', b.dataset.route === r.id));
    lhScore.textContent = `${r.score}/100`;
    lhTotal.textContent = String(r.total);
    lhContrast.textContent = String(r.contrast);
    lhHeadings.textContent = String(r.headings);
    lhIssues.innerHTML = r.issues.map((t) => `<li>${t}</li>`).join('');
    lhImg.src = r.img;
    lhImg.alt = `Reporte real de Google Lighthouse para ${r.label} (${r.score}/100)`;
    lhCap.textContent = `Reporte real Lighthouse v13.6.0 · ${r.url} (30 nov. 2026)`;
  }

  if (lhTabsWrap) {
    DATA.lighthouseRoutes.forEach((r) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'lh-tab';
      b.dataset.route = r.id;
      b.textContent = `${r.label} · ${r.score}`;
      b.addEventListener('click', () => selectRoute(r.id));
      lhTabsWrap.appendChild(b);
    });
    selectRoute('inicio');
  }

  /* ============================================================
     WIDGET 3 · SLIDE 9: INSPECTOR DE ARQUITECTURA EN 4 CAPAS
     ============================================================ */
  const archButtons = document.querySelectorAll('.arch-layer');
  const archEyebrow = document.getElementById('archEyebrow');
  const archTitle = document.getElementById('archTitle');
  const archBullets = document.getElementById('archBullets');
  const archFoot = document.getElementById('archFoot');

  function selectArch(key) {
    const info = DATA.archDetails[key];
    if (!info) return;
    archButtons.forEach((b) => b.classList.toggle('active', b.dataset.layer === key));
    archEyebrow.textContent = info.eyebrow;
    archTitle.textContent = info.title;
    archBullets.innerHTML = info.bullets.map((b) => `<li>${b}</li>`).join('');
    archFoot.textContent = info.foot;
  }

  archButtons.forEach((b) => {
    b.addEventListener('click', () => selectArch(b.dataset.layer));
  });
  selectArch('ai');

  /* ============================================================
     WIDGET 4 · SLIDE 11: DEMO EN VIVO DEL ASISTENTE ACCESIBLE
     ============================================================ */
  const mwBody = document.getElementById('mwBody');
  const mwLive = document.getElementById('mwLive');
  const mwChips = document.getElementById('mwChips');
  const mwForm = document.getElementById('mwForm');
  const mwInput = document.getElementById('mwInput');

  function pushDemoQuery(text) {
    const clean = text.trim();
    if (!clean) return;
    const uDiv = document.createElement('div');
    uDiv.className = 'mw-msg usr';
    uDiv.textContent = clean;
    mwBody.appendChild(uDiv);

    const low = clean.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const match = DATA.demoTopics.find((t) => t.keys.some((k) => low.includes(k)));
    const answer = match
      ? `${match.answer} [Fuente oficial: ${match.link}]`
      : 'No dispongo de ese dato en la base verificada de la facultad. Puedes escribir a ingenierias@uti.edu.ec o consultar /tramites y /carreras.';

    const bDiv = document.createElement('div');
    bDiv.className = 'mw-msg bot';
    bDiv.textContent = answer;
    mwBody.appendChild(bDiv);
    mwBody.scrollTop = mwBody.scrollHeight;

    mwLive.textContent = `NVDA (aria-live="polite"): "${answer}"`;
  }

  if (mwChips) {
    DATA.demoTopics.slice(0, 5).forEach((t) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mw-chip';
      btn.textContent = t.userLabel;
      btn.addEventListener('click', () => pushDemoQuery(t.userLabel));
      mwChips.appendChild(btn);
    });
  }
  if (mwForm) {
    mwForm.addEventListener('submit', (e) => {
      e.preventDefault();
      pushDemoQuery(mwInput.value);
      mwInput.value = '';
    });
  }

  /* ---- Init ---- */
  applyOptionsVisibility();
  const hashId = location.hash ? location.hash.slice(1) : '';
  const initialIdx = hashId ? getVisibleSlides().findIndex((s) => s.dataset.stableId === hashId) : 0;
  goTo(initialIdx >= 0 ? initialIdx : 0, true);
})();
