/* ============================================================
   APP.JS — Motor interactivo de presentación (100% offline)
   Incluye: navegación, GSAP, Slide Manager (M), Notas (N),
   Presentador (R), Láser (L), Pantalla completa (F), Audio real
   Web Speech Synthesis (Slide 4 y Slide 11), Lightbox de capturas
   (Slide 5 y Slide 11), Inspector 4 capas (Slide 9) y Modo Voz
   tipo ChatGPT Voice + simulación pantalla negra (Slide 11).
   ============================================================ */

(function () {
  'use strict';

  const DATA = window.THESIS_DATA;
  const hasGSAP = typeof window.gsap !== 'undefined';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const synth = typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null;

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

  /* Lightbox */
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxClose = document.getElementById('lightboxClose');

  const STORAGE_HIDDEN = 'cristofer-tesis-hidden-v2';
  const STORAGE_OPTIONS = 'presentationOptionsVisible';

  let hiddenIds = loadHidden();
  let currentVisibleIdx = 0;
  let notesOpen = false;
  let managerOpen = false;
  let motionPaused = false;
  let presenterOpen = false;
  let laserActive = false;
  let shortcutsOpen = false;
  let optionsVisible = readBool(STORAGE_OPTIONS, true);
  let startTs = Date.now();
  let simTimer = null;

  function readBool(key, def) {
    try { const v = localStorage.getItem(key); return v === null ? def : v === 'true'; } catch { return def; }
  }
  function loadHidden() {
    try { const raw = localStorage.getItem(STORAGE_HIDDEN); return raw ? new Set(JSON.parse(raw)) : new Set(); } catch { return new Set(); }
  }
  function saveHidden() {
    try { localStorage.setItem(STORAGE_HIDDEN, JSON.stringify(Array.from(hiddenIds))); } catch {}
  }
  function getVisibleSlides() {
    return allSlides.filter((s) => !hiddenIds.has(s.dataset.stableId));
  }

  /* ---- Speech helper (100% offline Web Speech Synthesis) ---- */
  function stopAllAudio() {
    clearInterval(simTimer);
    if (synth) synth.cancel();
    document.querySelectorAll('.audio-wave').forEach((w) => w.classList.remove('playing'));
    const orb = document.getElementById('voiceOrbWrap');
    if (orb) orb.classList.remove('state-listening', 'state-speaking');
    const st = document.getElementById('voiceStatusTxt');
    if (st && st.dataset.idle) st.textContent = st.dataset.idle;
  }

  function pickSpanishVoice() {
    if (!synth) return null;
    const voices = synth.getVoices() || [];
    return (
      voices.find((v) => /es[-_](EC|MX|ES|419|US)/i.test(v.lang)) ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('es')) ||
      null
    );
  }

  function speakText(text, opts = {}) {
    if (!synth) return false;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'es-EC';
    u.rate = opts.rate ?? 1.05;
    u.pitch = opts.pitch ?? 1.0;
    const voice = pickSpanishVoice();
    if (voice) u.voice = voice;
    if (opts.onstart) u.onstart = opts.onstart;
    if (opts.onend) u.onend = opts.onend;
    if (opts.onerror) u.onerror = opts.onerror;
    synth.speak(u);
    return true;
  }

  /* ---- Lightbox ---- */
  function openLightbox(src, title) {
    lightboxImg.src = src;
    lightboxImg.alt = title;
    lightboxTitle.textContent = title;
    lightboxModal.hidden = false;
  }
  function closeLightbox() {
    lightboxModal.hidden = true;
  }
  lightboxClose.addEventListener('click', closeLightbox);
  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  /* ---- Chrome render ---- */
  function renderChrome() {
    const visible = getVisibleSlides();
    if (currentVisibleIdx >= visible.length) currentVisibleIdx = Math.max(0, visible.length - 1);
    const activeSlide = visible[currentVisibleIdx];
    const activeId = activeSlide ? activeSlide.dataset.stableId : '';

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

    crumbsWrap.innerHTML = '';
    DATA.sections.forEach((sec) => {
      const firstIdx = visible.findIndex((s) => sec.slides.includes(s.dataset.stableId));
      if (firstIdx === -1) return;
      const btn = document.createElement('button');
      btn.className = 'crumb' + (sec.slides.includes(activeId) ? ' active' : '');
      btn.textContent = sec.label;
      btn.addEventListener('click', () => goTo(firstIdx));
      crumbsWrap.appendChild(btn);
    });

    counterEl.textContent = `Slide ${currentVisibleIdx + 1} / ${visible.length}`;
    const pct = visible.length > 1 ? (currentVisibleIdx / (visible.length - 1)) * 100 : 100;
    progressBar.style.width = `${pct}%`;

    prevBtn.disabled = currentVisibleIdx === 0;
    nextBtn.disabled = currentVisibleIdx === visible.length - 1;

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
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.4, stagger: 0.055, ease: 'power3.out', clearProps: 'transform' }
    );
  }

  function goTo(targetIdx, instant) {
    const visible = getVisibleSlides();
    if (!visible.length) return;
    const clamped = Math.max(0, Math.min(targetIdx, visible.length - 1));
    if (!instant && clamped === currentVisibleIdx) return;

    stopAllAudio();
    closeLightbox();

    const prevSlide = allSlides.find((s) => s.classList.contains('active'));
    const nextSlide = visible[clamped];
    currentVisibleIdx = clamped;
    if (prevSlide && prevSlide !== nextSlide) prevSlide.classList.remove('active');
    nextSlide.classList.add('active');
    animateIn(nextSlide);
    renderChrome();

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
        if (cb.checked) hiddenIds.delete(id);
        else if (getVisibleSlides().length > 1) hiddenIds.add(id);
        else { cb.checked = true; return; }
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

  /* ---- Presenter Timer ---- */
  function fmtTime(sec) {
    const abs = Math.max(0, Math.floor(sec));
    return `${String(Math.floor(abs / 60)).padStart(2, '0')}:${String(abs % 60).padStart(2, '0')}`;
  }
  setInterval(() => {
    const elapsed = (Date.now() - startTs) / 1000;
    elapsedTime.textContent = fmtTime(elapsed);
    remainingTime.textContent = fmtTime(DATA.targetMinutes * 60 - elapsed);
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
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.().catch(() => {});
  }
  function applyOptionsVisibility() {
    document.documentElement.classList.toggle('options-pref-hidden', !optionsVisible);
    presentationOptions.classList.toggle('is-hidden', !optionsVisible);
    optionsToggleBtn.setAttribute('aria-expanded', String(optionsVisible));
    try { localStorage.setItem(STORAGE_OPTIONS, String(optionsVisible)); } catch {}
  }

  prevBtn.addEventListener('click', () => goTo(currentVisibleIdx - 1));
  nextBtn.addEventListener('click', () => goTo(currentVisibleIdx + 1));
  managerBtn.addEventListener('click', () => toggleManager());
  managerClose.addEventListener('click', () => toggleManager(false));
  managerBackdrop.addEventListener('click', () => toggleManager(false));
  managerShowAll.addEventListener('click', () => { hiddenIds.clear(); saveHidden(); renderManagerList(); goTo(currentVisibleIdx, true); });
  managerHideOpt.addEventListener('click', () => { hiddenIds.add('estado-del-arte'); saveHidden(); renderManagerList(); goTo(currentVisibleIdx, true); });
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
    if (!lightboxModal.hidden && e.key === 'Escape') { closeLightbox(); return; }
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
      stopAllAudio();
      toggleManager(false);
      toggleNotes(false);
      togglePresenter(false);
      toggleLaser(false);
      shortcutsOpen = false;
      shortcutPanel.classList.remove('open');
    }
  });

  document.querySelectorAll('[data-jump]').forEach((btn) => {
    btn.addEventListener('click', () => goToById(btn.dataset.jump));
  });

  /* ============================================================
     WIDGET 1 · SLIDE 4: SIMULADOR CON AUDIO REAL (NVDA vs IA)
     ============================================================ */
  const simSerialBtn = document.getElementById('simSerialBtn');
  const simAiBtn = document.getElementById('simAiBtn');
  const simStopBtn = document.getElementById('simStopBtn');
  const boxSerial = document.getElementById('compareSerial');
  const boxAi = document.getElementById('compareAi');
  const serialLines = Array.from(document.querySelectorAll('#nvdaSerialStream .nvda-line'));
  const aiLines = Array.from(document.querySelectorAll('#nvdaAiStream .nvda-line'));
  const audioCaptionTxt = document.getElementById('audioCaptionTxt');
  const waveSerial = document.getElementById('waveSerial');
  const waveAi = document.getElementById('waveAi');

  function runSerialSim() {
    stopAllAudio();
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
    }, 1150);

    const sc = DATA.simAudioScripts.serial;
    audioCaptionTxt.textContent = sc.caption;
    waveSerial.classList.add('playing');
    speakText(sc.text, {
      rate: sc.rate,
      pitch: sc.pitch,
      onend: () => {
        waveSerial.classList.remove('playing');
        clearInterval(simTimer);
        audioCaptionTxt.textContent = 'Simulación NVDA convencional finalizada. Pulsa "Escuchar Asistente IA" para comparar.';
      }
    });
  }

  function runAiSim() {
    stopAllAudio();
    simAiBtn.classList.add('active-good');
    simSerialBtn.classList.remove('active-bad');
    boxAi.classList.add('is-highlight-good');
    boxAi.classList.remove('is-dim');
    boxSerial.classList.remove('is-highlight-bad');
    boxSerial.classList.add('is-dim');
    serialLines.forEach((l) => l.classList.remove('is-reading'));
    aiLines.forEach((l) => l.classList.add('is-ai-ok'));

    const sc = DATA.simAudioScripts.ai;
    audioCaptionTxt.textContent = sc.caption;
    waveAi.classList.add('playing');
    speakText(sc.text, {
      rate: sc.rate,
      pitch: sc.pitch,
      onend: () => {
        waveAi.classList.remove('playing');
        audioCaptionTxt.textContent = 'Simulación con Asistente IA finalizada: información directa, resumida y con enlace oficial.';
      }
    });
  }

  if (simSerialBtn && simAiBtn) {
    simSerialBtn.addEventListener('click', runSerialSim);
    simAiBtn.addEventListener('click', runAiSim);
    simStopBtn.addEventListener('click', () => {
      stopAllAudio();
      audioCaptionTxt.textContent = 'Audio detenido. Selecciona cualquiera de las dos simulaciones para escucharlas.';
    });
  }

  /* ============================================================
     WIDGET 2 · SLIDE 5: INSPECTOR LIGHTHOUSE + LIGHTBOX AMPLIABLE
     ============================================================ */
  const lhTabsWrap = document.getElementById('lhTabs');
  const lhScore = document.getElementById('lhScore');
  const lhTotal = document.getElementById('lhTotal');
  const lhContrast = document.getElementById('lhContrast');
  const lhHeadings = document.getElementById('lhHeadings');
  const lhIssues = document.getElementById('lhIssues');
  const lhImg = document.getElementById('lhImg');
  const lhCap = document.getElementById('lhCap');
  const lhShotWrap = document.getElementById('lhShotWrap');
  let activeRoute = DATA.lighthouseRoutes[0];

  function selectRoute(routeId) {
    const r = DATA.lighthouseRoutes.find((x) => x.id === routeId) || DATA.lighthouseRoutes[0];
    activeRoute = r;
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
  if (lhShotWrap) {
    lhShotWrap.addEventListener('click', () => {
      openLightbox(activeRoute.img, `Google Lighthouse v13.6.0 — ${activeRoute.label} (${activeRoute.score}/100) · ${activeRoute.url}`);
    });
  }

  /* ============================================================
     WIDGET 2B · SLIDE 8: CICLO ITERATIVO ISO 9241-210 INTERACTIVO
     ============================================================ */
  const isoWrap = document.getElementById('isoVisualWrap');
  const isoPills = document.querySelectorAll('[data-iso-select]');
  const isoNodes = document.querySelectorAll('[data-iso-node]');
  const isoArrows = document.querySelectorAll('[data-iso-arr]');
  const isoPlayBtn = document.getElementById('isoPlayBtn');
  let isoPlayTimer = null;
  let currentIso = 'all';

  function stopIsoPlay() {
    if (isoPlayTimer) {
      clearInterval(isoPlayTimer);
      isoPlayTimer = null;
    }
    if (isoPlayBtn) {
      isoPlayBtn.classList.remove('is-playing');
      isoPlayBtn.textContent = '▶ Recorrer ciclo';
    }
  }

  function focusIsoPhase(phase) {
    if (!isoWrap) return;
    currentIso = phase;
    isoPills.forEach((b) => b.classList.toggle('active', b.dataset.isoSelect === phase));
    isoNodes.forEach((n) => n.classList.remove('is-focused'));
    isoArrows.forEach((a) => a.classList.remove('is-focused'));

    if (phase === 'all') {
      isoWrap.classList.remove('has-focus');
      return;
    }

    isoWrap.classList.add('has-focus');
    if (phase === 'loop') {
      document.querySelectorAll('[data-iso-node="loop"], [data-iso-node="4"], [data-iso-node="3"], [data-iso-node="2"]').forEach((el) => el.classList.add('is-focused'));
      return;
    }
    const targetNode = document.querySelector(`[data-iso-node="${phase}"]`);
    if (targetNode) targetNode.classList.add('is-focused');
    const targetArr = document.querySelector(`[data-iso-arr="${phase}"]`);
    if (targetArr) targetArr.classList.add('is-focused');
  }

  if (isoWrap) {
    isoPills.forEach((btn) => {
      btn.addEventListener('click', () => {
        stopIsoPlay();
        focusIsoPhase(btn.dataset.isoSelect);
      });
    });

    isoNodes.forEach((node) => {
      const toggleNode = () => {
        stopIsoPlay();
        const id = node.dataset.isoNode;
        focusIsoPhase(currentIso === id ? 'all' : id);
      };
      node.addEventListener('click', toggleNode);
      node.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleNode();
        }
      });
    });

    if (isoPlayBtn) {
      isoPlayBtn.addEventListener('click', () => {
        if (isoPlayTimer) {
          stopIsoPlay();
          focusIsoPhase('all');
          return;
        }
        const seq = ['1', '2', '3', '4', 'loop', 'all'];
        let step = 0;
        isoPlayBtn.classList.add('is-playing');
        isoPlayBtn.textContent = '⏹ Detener recorrido';
        focusIsoPhase(seq[step++]);
        isoPlayTimer = setInterval(() => {
          if (step >= seq.length) {
            stopIsoPlay();
            focusIsoPhase('all');
            return;
          }
          focusIsoPhase(seq[step++]);
        }, 2100);
      });
    }
  }

  /* ============================================================
     WIDGET 3 · SLIDE 9: ARQUITECTURA DISTRIBUIDA + SIMULADOR DE FLUJO
     ============================================================ */
  const archGrid = document.getElementById('archWideGrid');
  const archButtons = document.querySelectorAll('.arch-col-card');
  const archConns = document.querySelectorAll('[data-arch-conn]');
  const archEyebrow = document.getElementById('archEyebrow');
  const archTitle = document.getElementById('archTitle');
  const archCards = document.getElementById('archCards');
  const archFoot = document.getElementById('archFoot');
  const archFlowBtn = document.getElementById('archFlowBtn');
  const archFlowStatus = document.getElementById('archFlowStatus');
  let archFlowTimer = null;

  function stopArchFlow() {
    if (archFlowTimer) {
      clearInterval(archFlowTimer);
      archFlowTimer = null;
    }
    if (archGrid) archGrid.classList.remove('is-simulating');
    archConns.forEach((c) => {
      c.classList.remove('is-hot');
      const arr = c.querySelector('.conn-arrow');
      if (arr) arr.textContent = '⇄';
    });
    if (archFlowBtn) {
      archFlowBtn.classList.remove('is-playing');
      archFlowBtn.textContent = '▶ Simular flujo de una consulta';
    }
  }

  function selectArch(key) {
    const info = DATA.archDetails[key];
    if (!info) return;
    archButtons.forEach((b) => b.classList.toggle('active', b.dataset.layer === key));
    if (archEyebrow) archEyebrow.textContent = info.eyebrow;
    if (archTitle) archTitle.textContent = info.title;
    if (archFoot) archFoot.textContent = info.status;
    if (archCards && info.cards) {
      archCards.innerHTML = info.cards
        .map((c) => `<div class="arch-detail-tile"><b>${c.tag}</b><span>${c.text}</span></div>`)
        .join('');
    }
  }

  archButtons.forEach((b) =>
    b.addEventListener('click', () => {
      stopArchFlow();
      selectArch(b.dataset.layer);
      if (archFlowStatus) {
        const info = DATA.archDetails[b.dataset.layer];
        archFlowStatus.textContent = info ? `Inspeccionando ${info.eyebrow}: ${info.title}` : '';
      }
    })
  );

  if (archFlowBtn && DATA.archFlowSteps) {
    archFlowBtn.addEventListener('click', () => {
      if (archFlowTimer) {
        stopArchFlow();
        if (archFlowStatus) archFlowStatus.textContent = 'Simulación detenida. Haz clic en cualquier capa para inspeccionarla.';
        return;
      }
      let idx = 0;
      archFlowBtn.classList.add('is-playing');
      archFlowBtn.textContent = '⏹ Detener simulación';
      if (archGrid) archGrid.classList.add('is-simulating');

      const runStep = () => {
        if (idx >= DATA.archFlowSteps.length) {
          stopArchFlow();
          selectArch('ai');
          if (archFlowStatus) archFlowStatus.textContent = 'Recorrido completado: consulta por voz → respuesta oficial verificada en segundos.';
          return;
        }
        const st = DATA.archFlowSteps[idx++];
        selectArch(st.layer);
        if (archFlowStatus) archFlowStatus.textContent = st.msg;
        archConns.forEach((c) => {
          const hot = st.arrows.includes(c.dataset.archConn);
          c.classList.toggle('is-hot', hot);
          const arr = c.querySelector('.conn-arrow');
          if (arr) arr.textContent = hot ? (st.dir === 'back' ? '←' : '→') : '⇄';
        });
      };

      runStep();
      archFlowTimer = setInterval(runStep, 2300);
    });
  }
  selectArch('ai');

  /* ============================================================
     WIDGET 4 · SLIDE 11: PRUEBA EN VIVO — INTERFAZ VISUAL (CHAT)
     ============================================================ */
  const mwBody = document.getElementById('mwBody');
  const mwLive = document.getElementById('mwLive');
  const mwChips = document.getElementById('mwChips');
  const mwForm = document.getElementById('mwForm');
  const mwInput = document.getElementById('mwInput');

  function pushDemoQuery(text) {
    const clean = text.trim();
    if (!clean || !mwBody || !mwLive) return;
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

  if (mwChips && DATA.demoTopics) {
    DATA.demoTopics.slice(0, 5).forEach((t) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mw-chip';
      btn.textContent = t.userLabel;
      btn.addEventListener('click', () => pushDemoQuery(t.userLabel));
      mwChips.appendChild(btn);
    });
  }
  if (mwForm && mwInput) {
    mwForm.addEventListener('submit', (e) => {
      e.preventDefault();
      pushDemoQuery(mwInput.value);
      mwInput.value = '';
    });
  }

  /* ============================================================
     WIDGET 5 · SLIDE 12: INTERFAZ DE VOZ ESTILO CHATGPT VOICE
     ============================================================ */
  const voiceStage = document.getElementById('voiceStage');
  const blindToggleBtn = document.getElementById('blindToggleBtn');
  const voiceOrbWrap = document.getElementById('voiceOrbWrap');
  const voiceStatusTxt = document.getElementById('voiceStatusTxt');
  const voiceTranscript = document.getElementById('voiceTranscript');
  const voiceCmdRow = document.getElementById('voiceCmdRow');
  const voiceMicBtn = document.getElementById('voiceMicBtn');
  const voiceStopBtn = document.getElementById('voiceStopBtn');

  function runVoiceAssistantResponse(promptText, topicObj) {
    stopAllAudio();
    const low = promptText.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const match = topicObj || DATA.voiceDemoTopics.find((t) => t.keys.some((k) => low.includes(k)));
    const answer = match
      ? match.answer
      : 'No dispongo de ese dato en la base verificada de la facultad. Puedes solicitar mallas de TI, Industrial o Eléctrica, horarios, titulación o escribir a ingenierias@uti.edu.ec.';
    const source = match ? match.source : '/tramites';

    voiceOrbWrap.classList.add('state-speaking');
    voiceStatusTxt.textContent = '🔊 Hablando (respuesta directa por voz / NVDA aria-live)...';
    voiceTranscript.innerHTML = `<div><b>Usuario (Voz):</b> «${promptText}»</div><div style="margin-top:5px;"><strong style="color:#4ade80;">Asistente IA:</strong> ${answer} <span style="color:#93c5fd;">[${source}]</span></div>`;

    speakText(answer, {
      rate: 1.03,
      pitch: 1.04,
      onend: () => {
        voiceOrbWrap.classList.remove('state-speaking');
        voiceStatusTxt.textContent = 'Listo · Pulsa el orbe o elige un comando hablado';
      }
    });
  }

  function startRealMic() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      voiceStatusTxt.textContent = 'Micrófono no disponible aquí · Usa los comandos hablados de prueba';
      return;
    }
    stopAllAudio();
    try {
      const rec = new SpeechRec();
      rec.lang = 'es-EC';
      rec.continuous = false;
      rec.interimResults = false;
      rec.onstart = () => {
        voiceOrbWrap.classList.add('state-listening');
        voiceStatusTxt.textContent = '🎙️ Escuchando tu voz ahora... (di p. ej. «malla de Industrial»)';
      };
      rec.onresult = (e) => {
        voiceOrbWrap.classList.remove('state-listening');
        runVoiceAssistantResponse(e.results[0][0].transcript, null);
      };
      rec.onerror = () => {
        voiceOrbWrap.classList.remove('state-listening');
        voiceStatusTxt.textContent = 'No se detectó audio · Prueba con un botón de comando rápido';
      };
      rec.start();
    } catch {
      voiceOrbWrap.classList.remove('state-listening');
    }
  }

  if (voiceCmdRow) {
    DATA.voiceDemoTopics.forEach((t) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'voice-cmd-btn';
      b.textContent = t.label;
      b.addEventListener('click', () => runVoiceAssistantResponse(t.spokenPrompt, t));
      voiceCmdRow.appendChild(b);
    });
  }
  if (voiceMicBtn) voiceMicBtn.addEventListener('click', startRealMic);
  if (voiceOrbWrap) voiceOrbWrap.addEventListener('click', startRealMic);
  if (voiceStopBtn) voiceStopBtn.addEventListener('click', stopAllAudio);

  if (blindToggleBtn && voiceStage) {
    let blindSim = false;
    blindToggleBtn.addEventListener('click', () => {
      blindSim = !blindSim;
      voiceStage.classList.toggle('blind-mode', blindSim);
      document.getElementById('aiCapCol').style.opacity = blindSim ? '0.12' : '1';
      blindToggleBtn.textContent = blindSim ? '👁️ Volver a vista normal' : '🕶️ Simular vista sin pantalla';
    });
  }

  /* Zoom botones capturas dev en Slide 11 */
  document.querySelectorAll('[data-zoom-img]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openLightbox(btn.dataset.zoomImg, btn.dataset.zoomTitle || 'Evidencia del portal dev');
    });
  });

  /* ---- Init ---- */
  applyOptionsVisibility();
  const hashId = location.hash ? location.hash.slice(1) : '';
  const initialIdx = hashId ? getVisibleSlides().findIndex((s) => s.dataset.stableId === hashId) : 0;
  goTo(initialIdx >= 0 ? initialIdx : 0, true);
})();
