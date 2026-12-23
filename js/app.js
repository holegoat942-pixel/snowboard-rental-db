(function () {
  'use strict';

  /* ============================================================
     ДАННЫЕ
     ============================================================ */
  const SEED_INVENTORY = [
    { code: 'SB-001', brand: 'Burton',    model: 'Custom Camber',        type: 'all-mountain', len: 158, stiff: 6, rate: 1500, status: 'свободен',        note: 'Универсальная доска для трасс и целины', next_service_at: '2027-01-15' },
    { code: 'SB-002', brand: 'Burton',    model: 'Feelgood',             type: 'all-mountain', len: 149, stiff: 5, rate: 1800, status: 'свободен',        note: 'Женская модель для уверенного катания', next_service_at: '2027-01-15' },
    { code: 'SB-003', brand: 'K2',        model: 'Raygun Pop',           type: 'all-mountain', len: 157, stiff: 5, rate: 2000, status: 'в прокате',       note: 'Выдана по договору № 18', next_service_at: '2027-02-01' },
    { code: 'SB-004', brand: 'Salomon',   model: 'Assassin',             type: 'freestyle',    len: 155, stiff: 6, rate: 1600, status: 'свободен',        note: 'Парк и трамплины', next_service_at: '2027-02-10' },
    { code: 'SB-005', brand: 'Jones',     model: 'Mountain Twin',        type: 'all-mountain', len: 157, stiff: 7, rate: 2000, status: 'свободен',        note: 'Доска для фрирайда и трасс', next_service_at: '2027-01-20' },
    { code: 'SB-006', brand: 'Lib Tech',  model: 'Skate Banana',         type: 'freestyle',    len: 156, stiff: 4, rate: 1400, status: 'свободен',        note: 'Очень мягкая, подходит для обучения', next_service_at: '2027-03-01' },
    { code: 'SB-007', brand: 'Ride',      model: 'Warpig',               type: 'park',         len: 148, stiff: 5, rate: 2000, status: 'в прокате',       note: 'Выдана по договору № 18', next_service_at: '2027-02-15' },
    { code: 'SB-008', brand: 'Nitro',     model: 'Team',                 type: 'all-mountain', len: 155, stiff: 6, rate: 1700, status: 'свободен',        note: 'Надёжная универсальная модель', next_service_at: '2027-01-25' },
    { code: 'SB-009', brand: 'Head',      model: 'Daymaker',             type: 'all-mountain', len: 156, stiff: 5, rate: 1900, status: 'свободен',        note: 'Доска для карвинга', next_service_at: '2027-02-05' },
    { code: 'SB-010', brand: 'Rossignol', model: 'Templar',              type: 'freestyle',    len: 155, stiff: 5, rate: 2200, status: 'свободен',        note: 'Для парка и небольших прыжков', next_service_at: '2027-02-20' },
    { code: 'SB-011', brand: 'Capita',    model: 'Defenders of Awesome', type: 'park',         len: 154, stiff: 6, rate: 1500, status: 'свободен',        note: 'Популярная парковая модель', next_service_at: '2027-03-10' },
    { code: 'SB-012', brand: 'GNU',       model: 'Riders Choice',        type: 'all-mountain', len: 155, stiff: 6, rate: 1900, status: 'в прокате',       note: 'Выдана по договору № 19', next_service_at: '2027-01-30' },
    { code: 'SB-013', brand: 'Yes',       model: 'Basic',                type: 'all-mountain', len: 152, stiff: 4, rate: 2100, status: 'свободен',        note: 'Для начинающих райдеров', next_service_at: '2027-03-15' },
    { code: 'SB-014', brand: 'Bataleon',  model: 'Evil Twin',            type: 'park',         len: 154, stiff: 5, rate: 1300, status: 'свободен',        note: 'Твин-тип для парка', next_service_at: '2027-02-25' },
    { code: 'SB-015', brand: 'Arbor',     model: 'Element Camber',       type: 'all-mountain', len: 158, stiff: 6, rate: 2000, status: 'свободен',        note: 'Стабильная доска для трасс', next_service_at: '2027-01-18' },
    { code: 'SB-016', brand: 'Rome',      model: 'Warden',               type: 'freestyle',    len: 155, stiff: 6, rate: 1600, status: 'свободен',        note: 'Универсальная парковая доска', next_service_at: '2027-02-12' },
    { code: 'SB-017', brand: 'Endeavor',  model: 'Pioneer',              type: 'freeride',     len: 160, stiff: 8, rate: 2400, status: 'свободен',        note: 'Жёсткая доска для глубокого снега', next_service_at: '2027-02-28' },
    { code: 'SB-018', brand: 'Nidecker',  model: 'Score',                type: 'all-mountain', len: 156, stiff: 5, rate: 1700, status: 'свободен',        note: 'Доступная универсальная модель', next_service_at: '2027-03-05' },
    { code: 'SB-019', brand: 'Amplid',    model: 'Dada',                 type: 'freeride',     len: 158, stiff: 7, rate: 1500, status: 'свободен',        note: 'Для фрирайда и целинных склонов', next_service_at: '2027-02-18' },
    { code: 'SB-020', brand: 'Season',    model: 'Nexus',                type: 'freeride',     len: 157, stiff: 7, rate: 1800, status: 'свободен',        note: 'Доска для внетрассового катания', next_service_at: '2027-02-22' },
    { code: 'SB-021', brand: 'Weston',    model: 'Backwoods',            type: 'freeride',     len: 163, stiff: 8, rate: 2200, status: 'в прокате',       note: 'Просрочка по договору № 25', next_service_at: '2027-01-22' },
    { code: 'SB-022', brand: 'Burton',    model: 'Process',              type: 'freestyle',    len: 157, stiff: 5, rate: 1500, status: 'списан',          note: 'Списан после повреждения канта', next_service_at: null },
    { code: 'SB-023', brand: 'Salomon',   model: 'Sight',                type: 'all-mountain', len: 158, stiff: 5, rate: 1700, status: 'на обслуживании', note: 'Плановое обслуживание скользящей поверхности', next_service_at: '2026-12-20' },
    { code: 'SB-024', brand: 'Jones',     model: 'Flagship',             type: 'freeride',     len: 161, stiff: 8, rate: 2400, status: 'свободен',        note: 'Новый экземпляр, ещё не выдавался', next_service_at: '2027-03-20' },
    { code: 'SB-025', brand: 'K2',        model: 'Afterblack',           type: 'park',         len: 152, stiff: 6, rate: 1900, status: 'свободен',        note: 'Новый экземпляр, ещё не выдавался', next_service_at: '2027-03-25' }
  ];

  const SEED_RENTALS = [
    { id: 25, boards: ['SB-021'], client: 'Максим Комаров',   emp: 'Никита Сорокин', start: '2026-12-01T10:00', end: '2026-12-04T10:00', deposit: 5000, status: 'open' },
    { id: 19, boards: ['SB-012'], client: 'Артём Фёдоров',    emp: 'Сергей Гусев',   start: '2026-12-09T15:30', end: '2026-12-11T15:30', deposit: 4000, status: 'open' },
    { id: 18, boards: ['SB-003', 'SB-007'], client: 'Ксения Воробьёва', emp: 'Анна Белова', start: '2026-12-08T12:00', end: '2026-12-12T12:00', deposit: 8000, status: 'open' }
  ];

  const STORAGE_KEY = 'snowbase_state_v4';
  const DRAFT_KEY = 'snowbase_draft_v2';
  const CONTROL_DATE = '2026-12-06T12:00';
  const DEMO_MODE = true;

  const BRAND_PALETTE = {
    Burton: { a: '#F2B544', a2: '#8a5a12', d1: '#2a2114' },
    K2: { a: '#6FE0B4', a2: '#1E6E55', d1: '#14251f' },
    Salomon: { a: '#7FD4FF', a2: '#2E7FB8', d1: '#141f29' },
    Jones: { a: '#9BB7FF', a2: '#3B4FA8', d1: '#161b2c' },
    'Lib Tech': { a: '#F5E663', a2: '#8a7a14', d1: '#2a2814' },
    Ride: { a: '#FF9A6B', a2: '#8a3c14', d1: '#2a1c14' },
    Nitro: { a: '#FF6B9D', a2: '#8a1e4a', d1: '#2a1420' },
    Head: { a: '#C9A8FF', a2: '#5a3a9c', d1: '#1e1830' },
    Rossignol: { a: '#6BE0E0', a2: '#1e6e6e', d1: '#142525' },
    Capita: { a: '#FF7A6B', a2: '#8a2a1e', d1: '#2a1814' },
    GNU: { a: '#B6FF6B', a2: '#4a8a1e', d1: '#1e2a14' },
    Yes: { a: '#8FFFC9', a2: '#1e8a5a', d1: '#142a20' },
    Bataleon: { a: '#FFB86B', a2: '#8a5a1e', d1: '#2a2014' },
    Arbor: { a: '#9FE08F', a2: '#3a7a2e', d1: '#1a2a18' },
    Rome: { a: '#FF8FC9', a2: '#8a2a5a', d1: '#2a1420' },
    Endeavor: { a: '#6BB8FF', a2: '#1e4a8a', d1: '#141c2a' },
    Nidecker: { a: '#E0C66B', a2: '#8a6a1e', d1: '#2a2414' },
    Amplid: { a: '#B18FFF', a2: '#4a2e8a', d1: '#1e1830' },
    Season: { a: '#8FE0FF', a2: '#1e6a8a', d1: '#14232a' },
    Weston: { a: '#FFD36B', a2: '#8a6a1e', d1: '#2a2414' }
  };
  const DEFAULT_PALETTE = { a: '#7FD4FF', a2: '#2E7FB8', d1: '#141f29' };

  const TYPE_ICONS = {
    'all-mountain': '<path d="M2 10 L6 4 L10 10 Z" fill="currentColor"/>',
    'freestyle': '<path d="M2 6 Q6 1 10 6 Q14 11 18 6" fill="none" stroke="currentColor" stroke-width="2"/>',
    'freeride': '<path d="M2 12 L6 3 L10 12 Z M10 12 L14 6 L18 12 Z" fill="currentColor"/>',
    'park': '<circle cx="10" cy="7" r="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 14 H16" stroke="currentColor" stroke-width="2"/>'
  };

  const STATUS_META = {
    'свободен':        { badge: 'b-badge--free',    hex: 0x6FE0B4, em: 0x1E6E55 },
    'в прокате':       { badge: 'b-badge--rented',  hex: 0xD9B276, em: 0x8E6626 },
    'на обслуживании': { badge: 'b-badge--service', hex: 0x8E96A8, em: 0x3A4152 },
    'списан':          { badge: 'b-badge--retired', hex: 0xE06C60, em: 0x6E231C }
  };

  let inventory = [];
  let state = null;
  let currentView = 'dashboard';

  const clone = (o) => JSON.parse(JSON.stringify(o));
  const $ = (id) => document.getElementById(id);
  const boardByCode = (code) => inventory.find((b) => b.code === code);
  const formatRub = (n) => Math.round(n).toLocaleString('ru-RU') + ' ₽';
  const formatDateShort = (val) => {
    if (!val) return '';
    const [d, t] = val.split('T');
    const [, m, day] = d.split('-');
    return `${day}.${m} ${t}`;
  };
  const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad = (n) => String(n).padStart(2, '0');
  const toLocal = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;

  function defaultState() {
    return {
      inspectedCode: 'SB-001',
      currentFilter: 'all',
      logFilter: 'all',
      searchQuery: '',
      logQuery: '',
      nextRentalId: 26,
      rentals: clone(SEED_RENTALS),
      theme: 'dark',
      sound: true,
      audit: [],
      blacklist: [],
      role: 'operator'
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) throw new Error('no');
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.inventory)) throw new Error('bad');
      inventory = parsed.inventory;
      state = Object.assign(defaultState(), parsed);
    } catch (e) {
      inventory = clone(SEED_INVENTORY);
      state = defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Object.assign({}, state, { inventory })));
    } catch (e) { /* ignore */ }
  }

  function resetToSeed() {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(DRAFT_KEY);
    inventory = clone(SEED_INVENTORY);
    state = defaultState();
    renderAll();
    toast('Данные сброшены к seed.sql', 'info');
  }

  function renderAll() {
    fillInspectSelect();
    fillBoardSelect();
    renderCatalog();
    renderShiftLog();
    updateInspector(state.inspectedCode);
    renderClients();
    renderReports();
    renderAudit();
    renderClientsDatalist();
    renderDashboard();
    calcRent();
    updateKPI(true);
  }

  /* ============================================================
     ЗВУК
     ============================================================ */
  let audioCtx = null;
  function beep(freq) {
    if (!state || !state.sound) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.type = 'sine'; o.frequency.value = freq || 880; g.gain.value = 0.04;
      o.connect(g); g.connect(audioCtx.destination); o.start();
      g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.12);
      o.stop(audioCtx.currentTime + 0.13);
    } catch (e) { /* ignore */ }
  }
  const clickSound = () => beep(880);
  const okSound = () => beep(1100);
  const errSound = () => beep(320);

  /* ============================================================
     ТОСТЫ
     ============================================================ */
  function toast(text, type, undoFn) {
    const box = $('toasts');
    if (!box) return;
    const el = document.createElement('div');
    el.className = 'toast toast--' + (type || 'info');
    const span = document.createElement('span');
    span.textContent = text;
    el.appendChild(span);

    if (typeof undoFn === 'function') {
      const btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'toast__undo'; btn.textContent = 'Отменить';
      btn.addEventListener('click', () => {
        undoFn(); el.remove(); toast('Действие отменено', 'info');
      });
      el.appendChild(btn);
    }

    box.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateX(16px)';
      el.style.transition = 'opacity .25s, transform .25s';
      setTimeout(() => el.remove(), 260);
    }, typeof undoFn === 'function' ? 5200 : 3200);
  }

  /* ============================================================
     АУДИТ
     ============================================================ */
  function addAudit(text) {
    state.audit.unshift({ ts: new Date().toISOString(), text });
    if (state.audit.length > 200) state.audit.length = 200;
    saveState();
    renderAudit();
  }

  function renderAudit() {
    const box = $('audit-list');
    if (!box) return;
    if (!state.audit.length) {
      box.innerHTML = '<div class="audit-empty">Пока нет записей.</div>';
      return;
    }
    box.innerHTML = state.audit.map((a) => {
      const d = new Date(a.ts);
      const str = `${pad(d.getDate())}.${pad(d.getMonth() + 1)} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
      return `<div class="audit-row"><time>${str}</time><b>${escapeHtml(a.text)}</b></div>`;
    }).join('');
  }

  /* ============================================================
     ПРЕЛОАДЕР / ЧАСЫ
     ============================================================ */
  let preloaderHidden = false;
  function hidePreloader() {
    if (preloaderHidden) return;
    preloaderHidden = true;
    const pre = $('preloader');
    if (pre) pre.classList.add('is-done');
  }
  setTimeout(hidePreloader, 800);

  function initClock() {
    const el = $('nav-clock');
    if (!el) return;
    function tick() {
      const d = new Date();
      el.textContent = `${pad(d.getHours())}:${pad(d.getMinutes())}`;
    }
    tick();
    setInterval(tick, 30000);
  }

  /* ============================================================
     РОУТЕР ВИДОВ
     ============================================================ */
  function initRouter() {
    const links = document.querySelectorAll('.sidebar__nav a[data-view]');
    const sections = document.querySelectorAll('.views .view[data-view]');
    const sidebar = $('sidebar');
    const btnMenu = $('btn-menu');

    function showView(view) {
      currentView = view;
      links.forEach((a) => a.classList.toggle('is-active', a.dataset.view === view));
      sections.forEach((s) => { s.hidden = s.dataset.view !== view; });

      if (view === 'dashboard') renderDashboard();
      if (view === 'catalog') renderCatalog();
      if (view === 'clients') renderClients();
      if (view === 'reports') renderReports();
      if (view === 'audit') renderAudit();
      if (view === 'inspector') {
        if (typeof window.__init3DIfNeeded === 'function') window.__init3DIfNeeded();
        if (typeof window.__resize3D === 'function') setTimeout(window.__resize3D, 50);
      }
      if (sidebar) sidebar.classList.remove('is-open');
      window.scrollTo({ top: 0, behavior: 'auto' });
    }

    links.forEach((a) => a.addEventListener('click', (e) => {
      e.preventDefault();
      showView(a.dataset.view);
      clickSound();
    }));

    if (btnMenu && sidebar) {
      btnMenu.addEventListener('click', () => sidebar.classList.toggle('is-open'));
    }

    document.querySelectorAll('[data-goto]').forEach((btn) => {
      btn.addEventListener('click', () => showView(btn.dataset.goto));
    });

    window.__showView = showView;
    showView(currentView);
  }

  /* ============================================================
     3D (в панели инспектора)
     ============================================================ */
  let boardGroup = null, indicatorMat = null, indicatorLight = null, paused = false;
  let camera = null, targetCamZ = 5.5, targetCamY = 0.2;
  let deckMatRef = null, crackGroup = null, shadowMesh = null;
  let rendererRef = null, sceneRef = null;
  let init3DDone = false;

  function qualityLevel() {
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return (coarse || reduced) ? 0 : 2;
  }

  function init3D() {
    if (init3DDone) return;
    init3DDone = true;

    const wrap = $('canvas-wrap');
    const fallback = $('webgl-fallback');
    if (!wrap) return;
    if (typeof THREE === 'undefined') { if (fallback) fallback.classList.add('is-on'); return; }
    try {
      const testCanvas = document.createElement('canvas');
      const gl = testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl');
      if (!gl) { if (fallback) fallback.classList.add('is-on'); return; }

      const q = qualityLevel();
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const scene = new THREE.Scene();
      sceneRef = scene;
      scene.fog = new THREE.FogExp2(0x0e1118, 0.04);

      camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
      camera.position.set(0, 0.2, 5.5);

      const renderer = new THREE.WebGLRenderer({ antialias: q > 0, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, q > 0 ? 2 : 1));
      wrap.appendChild(renderer.domElement);
      rendererRef = renderer;

      scene.add(new THREE.AmbientLight(0xffffff, 0.5));
      const key = new THREE.DirectionalLight(0xCFEFFF, 1.2); key.position.set(5, 7, 6); scene.add(key);
      const rim = new THREE.DirectionalLight(0x2E7FB8, 0.8); rim.position.set(-6, -2, -5); scene.add(rim);

      // Частицы
      const PARTICLES = q > 0 ? 200 : 80;
      const pGeo = new THREE.BufferGeometry();
      const pPos = new Float32Array(PARTICLES * 3);
      for (let i = 0; i < PARTICLES; i++) {
        pPos[i * 3] = (Math.random() - 0.5) * 12;
        pPos[i * 3 + 1] = (Math.random() - 0.5) * 10;
        pPos[i * 3 + 2] = (Math.random() - 0.5) * 6 - 2;
      }
      pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
      const pMat = new THREE.PointsMaterial({
        color: 0xBFE9FF, size: 0.03, transparent: true, opacity: 0.6,
        blending: THREE.AdditiveBlending, depthWrite: false
      });
      const particles = new THREE.Points(pGeo, pMat);
      scene.add(particles);

      // Дека
      const W = 0.54, L = 2.55, R = W / 2;
      const shape = new THREE.Shape();
      shape.moveTo(-W / 2, -L / 2 + R);
      shape.lineTo(-W / 2,  L / 2 - R);
      shape.quadraticCurveTo(-W / 2, L / 2, 0, L / 2 + 0.03);
      shape.quadraticCurveTo( W / 2, L / 2,  W / 2, L / 2 - R);
      shape.lineTo( W / 2, -L / 2 + R);
      shape.quadraticCurveTo( W / 2, -L / 2, 0, -L / 2 - 0.03);
      shape.quadraticCurveTo(-W / 2, -L / 2, -W / 2, -L / 2 + R);

      const deckGeo = new THREE.ExtrudeGeometry(shape, {
        depth: 0.08, bevelEnabled: true, bevelThickness: 0.025,
        bevelSize: 0.025, bevelSegments: 3, curveSegments: q > 0 ? 16 : 8
      });
      deckGeo.center();
      const pos = deckGeo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const y = pos.getY(i);
        const t = Math.abs(y) / (L / 2);
        if (t > 0.72) { const k = (t - 0.72) / 0.28; pos.setZ(i, pos.getZ(i) + k * k * 0.22); }
      }
      pos.needsUpdate = true; deckGeo.computeVertexNormals();

      deckMatRef = new THREE.MeshStandardMaterial({ color: 0x1b2230, metalness: 0.55, roughness: 0.35 });
      const deck = new THREE.Mesh(deckGeo, deckMatRef);

      boardGroup = new THREE.Group(); boardGroup.add(deck);

      const edgePts = shape.getPoints(q > 0 ? 48 : 24);
      const edgeVerts = [];
      edgePts.forEach((p) => { edgeVerts.push(p.x * 1.02, p.y * 1.01, -0.05); edgeVerts.push(p.x * 1.02, p.y * 1.01, 0.05); });
      const edgeGeo = new THREE.BufferGeometry();
      edgeGeo.setAttribute('position', new THREE.Float32BufferAttribute(edgeVerts, 3));
      boardGroup.add(new THREE.LineSegments(edgeGeo, new THREE.LineBasicMaterial({ color: 0x7FD4FF })));

      function buildBinding(yPos) {
        const b = new THREE.Group();
        const base = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.42, 0.06), new THREE.MeshStandardMaterial({ color: 0x121722, metalness: 0.6, roughness: 0.4 }));
        base.position.z = 0.09; b.add(base);
        const hi = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.08, 0.3), new THREE.MeshStandardMaterial({ color: 0x121722, metalness: 0.6, roughness: 0.4 }));
        hi.position.set(0, 0.21, 0.14); hi.rotation.x = -0.35; b.add(hi);
        const strapMat = new THREE.MeshStandardMaterial({ color: 0x7FD4FF, metalness: 0.7, roughness: 0.3 });
        for (let s = 0; s < 2; s++) {
          const strap = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.055, 0.055), strapMat);
          strap.position.set(0, -0.12 + s * 0.24, 0.17); b.add(strap);
        }
        b.position.y = yPos; b.position.z = 0.02; return b;
      }
      boardGroup.add(buildBinding(0.55)); boardGroup.add(buildBinding(-0.55));

      indicatorMat = new THREE.MeshStandardMaterial({ color: 0x6FE0B4, emissive: 0x1E6E55, emissiveIntensity: 1.2, metalness: 0.2, roughness: 0.3 });
      const indicator = new THREE.Mesh(new THREE.SphereGeometry(0.055, 20, 20), indicatorMat);
      indicator.position.set(0, 0, 0.09); boardGroup.add(indicator);
      indicatorLight = new THREE.PointLight(0x6FE0B4, 1.1, 4);
      indicatorLight.position.set(0, 0, 0.45); boardGroup.add(indicatorLight);

      crackGroup = new THREE.Group();
      const crackMat = new THREE.LineBasicMaterial({ color: 0xff7a6a });
      const crackPts = [[-0.12, 0.4], [-0.02, 0.2], [0.08, 0.05], [-0.04, -0.15], [0.1, -0.35]].map((p) => new THREE.Vector3(p[0], p[1], 0.09));
      const crackGeo = new THREE.BufferGeometry().setFromPoints(crackPts);
      crackGroup.add(new THREE.Line(crackGeo, crackMat));
      crackGroup.visible = false;
      boardGroup.add(crackGroup);

      boardGroup.rotation.x = 0.12; boardGroup.rotation.y = 0.55;
      scene.add(boardGroup);

      function resize() {
        const w = wrap.clientWidth || 1;
        const h = wrap.clientHeight || 1;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
      }
      window.__resize3D = resize;
      window.addEventListener('resize', resize);
      resize();

      let mouseX = 0, mouseY = 0;
      wrap.addEventListener('pointermove', (e) => {
        const r = wrap.getBoundingClientRect();
        mouseX = ((e.clientX - r.left) / r.width - 0.5) * 2;
        mouseY = ((e.clientY - r.top) / r.height - 0.5) * 2;
      });

      let t = 0;
      function animate() {
        requestAnimationFrame(animate);
        if (paused) return;
        if (currentView !== 'inspector') return;
        t += 0.01;
        if (!reduced) {
          boardGroup.rotation.y += 0.003;
          boardGroup.position.y = Math.sin(t * 1.1) * 0.05;
          const arr = pGeo.attributes.position.array;
          for (let i = 0; i < PARTICLES; i++) {
            arr[i * 3 + 1] -= 0.01;
            if (arr[i * 3 + 1] < -5) arr[i * 3 + 1] = 5;
          }
          pGeo.attributes.position.needsUpdate = true;
          particles.rotation.y += 0.0006;
        }
        if (indicatorMat && indicatorMat.userData && indicatorMat.userData.pulse) {
          indicatorMat.emissiveIntensity = 1.0 + Math.sin(t * 4) * 0.5;
        }
        if (camera) {
          camera.position.z += (targetCamZ - camera.position.z) * 0.05;
          camera.position.x += (mouseX * 0.4 - camera.position.x) * 0.04;
          camera.position.y += (targetCamY - mouseY * 0.25 - camera.position.y) * 0.04;
          camera.lookAt(0, 0, 0);
        }
        renderer.render(scene, camera);
      }
      animate();
    } catch (err) {
      console.error('[SnowBase] 3D error:', err);
      if (fallback) fallback.classList.add('is-on');
      boardGroup = null;
    }
  }

  window.__init3DIfNeeded = function () {
    if (!init3DDone) setTimeout(init3D, 0);
    else if (typeof window.__resize3D === 'function') setTimeout(window.__resize3D, 30);
  };

  function update3D(code) {
    if (!boardGroup || !indicatorMat) return;
    const b = boardByCode(code);
    if (!b) return;
    const meta = STATUS_META[b.status];
    boardGroup.scale.set(1, b.len / 158, 1);
    indicatorMat.color.setHex(meta.hex);
    indicatorMat.emissive.setHex(meta.em);
    if (indicatorLight) indicatorLight.color.setHex(meta.hex);
    indicatorMat.userData = { pulse: b.status === 'в прокате' };
    if (deckMatRef) {
      const st = boardStyle(code);
      deckMatRef.color.setStyle(b.status === 'списан' ? '#241417' : st.d1);
      deckMatRef.roughness = b.status === 'на обслуживании' ? 0.6 : 0.35;
    }
    if (crackGroup) crackGroup.visible = b.status === 'списан';
    targetCamZ = 5.0;
    setTimeout(() => { targetCamZ = 5.5; }, 500);
  }

  /* ============================================================
     KPI
     ============================================================ */
  function isOverdue(r) {
    if (r.status !== 'open') return false;
    const end = new Date(r.end).getTime();
    if (isNaN(end)) return false;
    const control = new Date(CONTROL_DATE).getTime();
    return end < control;
  }

  function updateKPI(instant) {
    const free = inventory.filter((b) => b.status === 'свободен').length;
    const rented = inventory.filter((b) => b.status === 'в прокате').length;
    const service = inventory.filter((b) => b.status === 'на обслуживании').length;
    const retired = inventory.filter((b) => b.status === 'списан').length;
    const overdue = state.rentals.filter(isOverdue).length;

    const set = (id, val) => { const el = $(id); if (el) el.textContent = val; };
    set('kpi-total', inventory.length);
    set('kpi-free', free);
    set('kpi-rented', rented);
    set('kpi-service', service);
    set('kpi-retired', retired);
    set('kpi-overdue', overdue);

    const nc = $('nav-counter');
    if (nc) nc.textContent = `${free} / ${inventory.length} свободны`;

    const loadPct = inventory.length ? Math.round((rented / inventory.length) * 100) : 0;
    const fill = $('fleet-load-fill');
    const val = $('fleet-load-value');
    if (fill) fill.style.width = loadPct + '%';
    if (val) val.textContent = loadPct + '%';

    const ds = $('dash-sub');
    if (ds) {
      const now = new Date();
      ds.textContent = `Обновлено ${pad(now.getHours())}:${pad(now.getMinutes())} · смена активна`;
    }
  }

  /* ============================================================
     ДАШБОРД
     ============================================================ */
  function renderDashboard() {
    updateKPI(false);

    const alertsBox = $('dash-alerts');
    if (alertsBox) {
      const html = [];
      const overdue = state.rentals.filter(isOverdue);
      overdue.forEach((r) => {
        html.push(`<div class="alert alert--overdue" data-rental="${r.id}"><b>Просрочен</b> № ${r.id} · ${escapeHtml(r.client)} · до ${formatDateShort(r.end)}</div>`);
      });
      inventory.filter((b) => b.status === 'на обслуживании').forEach((b) => {
        html.push(`<div class="alert alert--service"><b>ТО</b> ${b.code} · ${escapeHtml(b.brand)} ${escapeHtml(b.model)}</div>`);
      });
      alertsBox.innerHTML = html.length ? html.join('') : '<div class="alert-empty">Нет активных оповещений</div>';
      alertsBox.querySelectorAll('[data-rental]').forEach((el) => {
        el.addEventListener('click', () => openRentalModal(Number(el.dataset.rental)));
      });
    }

    const recentBox = $('dash-recent');
    if (recentBox) {
      const events = [];
      state.rentals.forEach((r) => {
        events.push({ ts: new Date(r.start).getTime(), type: 'Выдача', text: `№ ${r.id} · ${r.client}`, id: r.id });
        if (r.status === 'closed') events.push({ ts: new Date(r.end).getTime(), type: 'Возврат', text: `№ ${r.id} · ${r.client}`, id: r.id });
        if (r.status === 'canceled') events.push({ ts: new Date(r.start).getTime(), type: 'Отмена', text: `№ ${r.id} · ${r.client}`, id: r.id });
      });
      events.sort((a, b) => b.ts - a.ts);
      recentBox.innerHTML = events.slice(0, 12).map((e) => {
        const d = new Date(e.ts);
        const str = `${pad(d.getDate())}.${pad(d.getMonth() + 1)} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
        return `<div class="event" data-rental="${e.id}"><span class="event__type">${e.type}</span><b>${escapeHtml(e.text)}</b><span class="event__ts">${str}</span></div>`;
      }).join('') || '<div class="alert-empty">Пока нет событий</div>';
      recentBox.querySelectorAll('.event').forEach((el) => {
        el.addEventListener('click', () => openRentalModal(Number(el.dataset.rental)));
      });
    }
  }

  /* ============================================================
     ИНСПЕКТОР
     ============================================================ */
  function fillInspectSelect() {
    const sel = $('sel-inspect');
    if (!sel) return;
    sel.innerHTML = '';
    inventory.forEach((b) => {
      const opt = document.createElement('option');
      opt.value = b.code;
      opt.textContent = `${b.code} · ${b.brand} ${b.model}`;
      sel.appendChild(opt);
    });
    sel.value = state.inspectedCode;
  }

  function updateInspector(code) {
    const b = boardByCode(code);
    if (!b) return;
    state.inspectedCode = code;
    const sel = $('sel-inspect');
    if (sel) sel.value = code;

    const set = (id, text) => { const el = $(id); if (el) el.textContent = text; };
    set('st-code', b.code);
    set('st-model', `${b.brand} ${b.model}`);
    set('st-label', b.status);
    set('st-specs', `${b.type} · ${b.len} см · жёстк. ${b.stiff}/10`);
    set('st-act', b.status === 'свободен' ? `${formatRub(b.rate)}/сут` : 'недоступна');
    set('st-service', b.next_service_at ? formatDateShort(b.next_service_at + 'T00:00') : '—');

    document.querySelectorAll('.b-card').forEach((el) => {
      el.classList.toggle('is-selected', el.dataset.code === code);
    });
    update3D(code);
    renderBoardHistory(code);
    saveState();
  }

  function renderBoardHistory(code) {
    const box = $('board-history');
    if (!box) return;
    const rows = state.rentals.filter((r) => r.boards.includes(code)).sort((a, b) => b.id - a.id);
    if (!rows.length) {
      box.innerHTML = '<div class="history__empty">Экземпляр ещё не участвовал в аренде.</div>';
      return;
    }
    box.innerHTML = rows.map((r) => {
      const statusText = r.status === 'open' ? 'открыта' : r.status === 'closed' ? 'закрыта' : r.status === 'partial' ? 'частично' : 'отменена';
      return `<div class="history__row"><b>№ ${r.id}</b><span>${escapeHtml(r.client)}</span><span>${formatDateShort(r.start)} → ${formatDateShort(r.end)}</span><span>${statusText}</span></div>`;
    }).join('');
  }

  /* ============================================================
     СТИЛИ ДОСОК
     ============================================================ */
  function boardStyle(code) {
    const b = boardByCode(code);
    const base = (b && BRAND_PALETTE[b.brand]) || DEFAULT_PALETTE;
    return base;
  }

  function applyBoardStyleToCard(card, code) {
    const st = boardStyle(code);
    card.style.setProperty('--board-accent', st.a);
    card.style.setProperty('--board-accent-2', st.a2);
    card.style.setProperty('--board-deck-1', st.d1);
  }

  function typeIconHtml(type) {
    const icon = TYPE_ICONS[type] || TYPE_ICONS['all-mountain'];
    return `<svg viewBox="0 0 20 16" aria-hidden="true">${icon}</svg>`;
  }

  /* ============================================================
     СЕЛЕКТ ДОСОК
     ============================================================ */
  function fillBoardSelect() {
    const sel = $('sel-board');
    if (!sel) return;
    const previous = Array.from(sel.selectedOptions || []).map((o) => o.value);
    sel.innerHTML = '';

    const free = inventory.filter((b) => b.status === 'свободен');
    const emptyNote = $('board-empty');
    const btn = $('btn-submit');

    inventory.forEach((b) => {
      const opt = document.createElement('option');
      opt.value = b.code;
      const suffix = b.status === 'свободен' ? '' : ` — ${b.status}`;
      opt.textContent = `${b.code} · ${b.brand} ${b.model} · ${formatRub(b.rate)}/сут${suffix}`;
      if (b.status !== 'свободен') opt.style.opacity = '0.6';
      sel.appendChild(opt);
    });

    previous.forEach((code) => {
      const opt = Array.from(sel.options).find((o) => o.value === code);
      if (opt) opt.selected = true;
    });

    if (!free.length) {
      if (btn) btn.disabled = true;
      if (emptyNote) emptyNote.hidden = false;
    } else {
      if (btn) btn.disabled = false;
      if (emptyNote) emptyNote.hidden = true;
    }
  }

  /* ============================================================
     КАТАЛОГ
     ============================================================ */
  function matches(b) {
    const q = state.searchQuery.trim().toLowerCase();
    if (state.currentFilter !== 'all' && b.status !== state.currentFilter) return false;
    if (!q) return true;
    return b.code.toLowerCase().includes(q) || b.brand.toLowerCase().includes(q) ||
           b.model.toLowerCase().includes(q) || b.type.toLowerCase().includes(q);
  }

  function renderCatalog() {
    const grid = $('catalog-grid');
    if (!grid) return;
    const visible = inventory.filter(matches);
    grid.innerHTML = '';

    visible.forEach((b) => {
      const meta = STATUS_META[b.status];
      const st = boardStyle(b.code);
      const card = document.createElement('article');
      card.className = 'b-card' + (b.code === state.inspectedCode ? ' is-selected' : '');
      card.dataset.code = b.code;
      card.tabIndex = 0;
      applyBoardStyleToCard(card, b.code);

      const isNew = (b.code === 'SB-024' || b.code === 'SB-025') && b.status === 'свободен';

      card.innerHTML = `
        <span class="b-card__stripe"></span>
        <div class="b-card__top">
          <span class="b-code">${b.code}</span>
          <span class="b-badge ${meta.badge}">${b.status}</span>
          ${isNew ? '<span class="b-badge b-badge--new">новинка</span>' : ''}
        </div>
        <div class="b-title">${escapeHtml(b.brand)} ${escapeHtml(b.model)}</div>
        <div class="b-specs">
          <span class="b-type-icon" style="color:${st.a}">${typeIconHtml(b.type)} ${b.type}</span>
          <span>${b.len} см</span>
          <span class="b-stiff">жёстк. ${b.stiff}<span class="b-stiff__bar"><i style="width:${b.stiff * 10}%"></i></span></span>
        </div>
        <div class="b-foot">
          <span>${formatRub(b.rate)}/сут</span>
          <span class="b-pick">${b.status === 'свободен' ? 'Выдать →' : 'Просмотр'}</span>
        </div>
      `;

      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); card.click(); }
      });

      card.addEventListener('click', () => {
        updateInspector(b.code);
        if (b.status === 'свободен') {
          const sb = $('sel-board');
          if (sb) {
            const opt = Array.from(sb.options).find((o) => o.value === b.code);
            if (opt) opt.selected = true;
          }
          calcRent();
          if (window.__showView) window.__showView('inspector');
        } else {
          if (window.__showView) window.__showView('inspector');
        }
        clickSound();
      });

      grid.appendChild(card);
    });

    const catCount = $('cat-count');
    if (catCount) catCount.textContent = `${visible.length} из ${inventory.length}`;
    const empty = $('catalog-empty');
    if (empty) empty.hidden = visible.length > 0;

    document.querySelectorAll('#cat-filters .pill').forEach((p) => {
      p.classList.toggle('is-on', p.dataset.filter === state.currentFilter);
    });
  }

  /* ============================================================
     РАСЧЁТ
     ============================================================ */
  function calcDays() {
    const s = new Date($('inp-start').value);
    const e = new Date($('inp-end').value);
    if (isNaN(s) || isNaN(e)) return null;
    const diffHours = (e - s) / 3600000;
    if (diffHours <= 0) return null;
    return Math.max(1, Math.ceil(diffHours / 24));
  }

  function calcRent() {
    const sel = $('sel-board');
    const codes = sel ? Array.from(sel.selectedOptions).map((o) => o.value) : [];
    const days = calcDays();
    const deposit = parseFloat($('inp-dep').value) || 0;
    const f = $('calc-formula');
    const t = $('calc-total');
    const btn = $('btn-submit');

    if (!codes.length || days === null) {
      if (f) f.textContent = '—';
      if (t) t.textContent = '—';
      if (btn) btn.disabled = true;
      return;
    }

    const boards = codes.map(boardByCode).filter(Boolean);
    const hasUnavailable = boards.some((b) => b.status !== 'свободен');
    const rent = boards.reduce((s, b) => s + b.rate * days, 0);
    const total = rent + deposit;

    if (f) {
      const parts = boards.map((b) => `${b.code} ${b.rate.toLocaleString('ru-RU')} ₽`).join(' + ');
      f.textContent = `${parts} × ${days} сут + залог ${formatRub(deposit)}`;
    }
    if (t) t.textContent = formatRub(total);
    if (btn) btn.disabled = false;
  }

  /* ============================================================
     ЖУРНАЛ
     ============================================================ */
  function logMatches(r) {
    if (state.logFilter !== 'all' && r.status !== state.logFilter) return false;
    const q = state.logQuery.trim().toLowerCase();
    if (!q) return true;
    return String(r.id).includes(q) || r.client.toLowerCase().includes(q) ||
           r.emp.toLowerCase().includes(q) || r.boards.join(' ').toLowerCase().includes(q);
  }

  function renderShiftLog(flashId) {
    const list = $('shift-list');
    if (!list) return;
    list.innerHTML = '';
    const visible = state.rentals.filter(logMatches);

    visible.forEach((r) => {
      const overdue = isOverdue(r);
      const item = document.createElement('div');
      item.className = 'log-item' +
        (r.status === 'open' ? ' log-item--new' : ' log-item--done') +
        (overdue ? ' log-item--overdue' : '');
      item.dataset.id = r.id;

      const boardsStr = r.boards.map((c) => {
        const b = boardByCode(c);
        return b ? `${c} · ${b.brand} ${b.model}` : c;
      }).join(', ');

      const tagClass = overdue ? 'tag-overdue'
        : r.status === 'open' ? 'tag-open'
        : r.status === 'closed' ? 'tag-closed'
        : r.status === 'partial' ? 'tag-partial' : 'tag-canceled';
      const tagText = overdue ? 'просрочена'
        : r.status === 'open' ? 'открыта'
        : r.status === 'closed' ? 'закрыта'
        : r.status === 'partial' ? 'частично' : 'отменена';

      const actionsHtml = r.status === 'open'
        ? '<span class="' + tagClass + '">' + tagText + '</span>' +
          (!overdue ? '<button type="button" class="act-btn act-btn--extend" data-act="extend">Продлить</button>' : '') +
          '<button type="button" class="act-btn act-btn--close" data-act="close">Закрыть</button>' +
          '<button type="button" class="act-btn act-btn--cancel" data-act="cancel">Отменить</button>'
        : '<span class="' + tagClass + '">' + tagText + '</span>';

      const extra = r.rent ? ' · аренда ' + formatRub(r.rent) + ' · итого ' + formatRub(r.total) : '';

      item.innerHTML =
        '<span class="log-id">№ ' + r.id + '</span>' +
        '<div>' +
          '<b>' + escapeHtml(boardsStr) + ' — ' + escapeHtml(r.client) + '</b>' +
          '<small>' + formatDateShort(r.start) + ' → ' + formatDateShort(r.end) +
          ' · ' + escapeHtml(r.emp) + ' · залог ' + formatRub(r.deposit) + extra + '</small>' +
        '</div>' +
        '<div class="log-actions">' + actionsHtml + '</div>';

      item.addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        openRentalModal(r.id);
      });

      list.appendChild(item);
    });

    const empty = $('log-empty');
    if (empty) empty.hidden = visible.length > 0;
    const open = state.rentals.filter((r) => r.status === 'open' || r.status === 'partial').length;
    const el = $('shift-count');
    if (el) el.textContent = String(open);
    document.querySelectorAll('#log-filters .pill').forEach((p) => {
      p.classList.toggle('is-on', p.dataset.status === state.logFilter);
    });
  }

  function updateBoardStatus(code, status) {
    const b = boardByCode(code);
    if (b) b.status = status;
  }

  function snapshot() {
    return { inventory: clone(inventory), rentals: clone(state.rentals), nextRentalId: state.nextRentalId };
  }
  function restoreSnapshot(snap) {
    if (!snap) return;
    inventory = snap.inventory;
    state.rentals = snap.rentals;
    state.nextRentalId = snap.nextRentalId;
    saveState();
    renderAll();
  }

  function handleLogAction(e) {
    const btn = e.target.closest('button[data-act]');
    if (!btn) return;
    const item = btn.closest('.log-item');
    if (!item) return;
    const rental = state.rentals.find((r) => r.id === Number(item.dataset.id));
    if (!rental || (rental.status !== 'open' && rental.status !== 'partial')) return;

    const act = btn.dataset.act;
    if (act === 'extend' && isOverdue(rental)) {
      toast('Просроченный договор нельзя продлить', 'err');
      errSound();
      return;
    }

    const snap = snapshot();

    if (act === 'close') {
      const now = new Date();
      const end = new Date(rental.end);
      const hoursDiff = (now - end) / 3600000;
      let extraInfo = '';
      if (rental.rent) {
        if (hoursDiff > 0) {
          const extraDays = Math.ceil(hoursDiff / 24);
          const firstBoard = boardByCode(rental.boards[0]);
          if (firstBoard) {
            const add = firstBoard.rate * extraDays * rental.boards.length;
            rental.rent += add;
            rental.total = rental.rent + (rental.deposit || 0);
            extraInfo = ` · +${formatRub(add)}`;
          }
        } else if (hoursDiff < -1) {
          const earlyDays = Math.ceil(Math.abs(hoursDiff) / 24);
          const firstBoard = boardByCode(rental.boards[0]);
          if (firstBoard) {
            const refund = firstBoard.rate * earlyDays * rental.boards.length;
            rental.total = Math.max(0, (rental.total || rental.rent || 0) - refund);
            extraInfo = ` · -${formatRub(refund)}`;
          }
        }
      }
      rental.boards.forEach((c) => updateBoardStatus(c, 'свободен'));
      rental.status = 'closed';
      addAudit(`Закрыт договор № ${rental.id}${extraInfo}`);
      toast(`Договор № ${rental.id} закрыт${extraInfo}`, 'ok', () => restoreSnapshot(snap));
    } else if (act === 'cancel') {
      if (state.role === 'operator' && !window.confirm(`Отменить договор № ${rental.id}?`)) return;
      rental.boards.forEach((c) => updateBoardStatus(c, 'свободен'));
      rental.status = 'canceled';
      addAudit(`Отменён договор № ${rental.id}`);
      toast(`Договор № ${rental.id} отменён`, 'info', () => restoreSnapshot(snap));
    } else if (act === 'extend') {
      openExtendModal(rental.id);
      return;
    }

    saveState();
    renderShiftLog();
    fillBoardSelect();
    renderCatalog();
    updateInspector(state.inspectedCode);
    renderReports();
    renderClients();
    renderDashboard();
    calcRent();
    okSound();
  }

  /* ============================================================
     МОДАЛКА ДОГОВОРА
     ============================================================ */
  function openRentalModal(id) {
    const r = state.rentals.find((x) => x.id === id);
    if (!r) return;
    const modal = $('modal');
    const content = $('modal-content');
    if (!modal || !content) return;

    const boardsHtml = r.boards.map((c) => {
      const b = boardByCode(c);
      return b ? `${c} · ${b.brand} ${b.model}` : c;
    }).join('<br>');

    const statusText = r.status === 'open' ? 'открыта'
      : r.status === 'closed' ? 'закрыта'
      : r.status === 'partial' ? 'частично возвращён' : 'отменена';

    const partialButtons = (r.status === 'open' || r.status === 'partial') && r.boards.length > 1
      ? r.boards.map((c) => `<button type="button" class="btn btn--ghost" data-partial="${c}">Вернуть ${c}</button>`).join('')
      : '';

    content.innerHTML = `
      <span class="eyebrow">Договор аренды</span>
      <h2>№ ${r.id} · ${escapeHtml(r.client)}</h2>
      <div class="modal-row"><span>Доски</span><b>${escapeHtml(boardsHtml)}</b></div>
      <div class="modal-row"><span>Сотрудник</span><b>${escapeHtml(r.emp)}</b></div>
      <div class="modal-row"><span>Выдача</span><b>${formatDateShort(r.start)}</b></div>
      <div class="modal-row"><span>Плановый возврат</span><b>${formatDateShort(r.end)}</b></div>
      <div class="modal-row"><span>Залог</span><b>${formatRub(r.deposit)}</b></div>
      <div class="modal-row"><span>Аренда</span><b>${r.rent ? formatRub(r.rent) : '—'}</b></div>
      <div class="modal-row"><span>Итого</span><b>${r.total ? formatRub(r.total) : '—'}</b></div>
      <div class="modal-row"><span>Статус</span><b>${statusText}${isOverdue(r) ? ' · просрочена' : ''}</b></div>
      <div class="modal-actions">
        <button type="button" class="btn btn--ghost" id="modal-print">Печать</button>
        <button type="button" class="btn btn--ghost" id="modal-copy">Копировать №</button>
        ${partialButtons}
      </div>
    `;

    modal.hidden = false;

    const printBtn = $('modal-print');
    const copyBtn = $('modal-copy');
    if (printBtn) printBtn.addEventListener('click', () => printRental(r.id));
    if (copyBtn) copyBtn.addEventListener('click', () => {
      navigator.clipboard && navigator.clipboard.writeText(String(r.id));
      toast('Номер скопирован', 'info');
    });

    content.querySelectorAll('[data-partial]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const code = btn.dataset.partial;
        const snap = snapshot();
        r.boards = r.boards.filter((c) => c !== code);
        updateBoardStatus(code, 'свободен');
        r.status = r.boards.length ? 'partial' : 'closed';
        if (r.rent) {
          const b = boardByCode(code);
          if (b) {
            const days = Math.max(1, Math.ceil((new Date(r.end) - new Date(r.start)) / 86400000));
            r.rent = Math.max(0, r.rent - b.rate * days);
            r.total = r.rent + (r.deposit || 0);
          }
        }
        addAudit(`Частичный возврат ${code} по договору № ${r.id}`);
        toast(`${code} возвращена`, 'ok', () => restoreSnapshot(snap));
        saveState();
        closeModal();
        renderShiftLog();
        fillBoardSelect();
        renderCatalog();
        updateInspector(state.inspectedCode);
        renderReports();
        renderClients();
        renderDashboard();
      });
    });
  }

  function drawFakeQR(text, size) {
    const canvas = document.createElement('canvas');
    canvas.width = size; canvas.height = size;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, size, size);
    const cells = 21; const cell = size / cells;
    let hash = 0;
    for (let i = 0; i < text.length; i++) hash = (hash * 31 + text.charCodeAt(i)) >>> 0;
    ctx.fillStyle = '#000';
    for (let y = 0; y < cells; y++) {
      for (let x = 0; x < cells; x++) {
        const corner = (x < 7 && y < 7) || (x > cells - 8 && y < 7) || (x < 7 && y > cells - 8);
        const v = corner ? ((x + y) % 2 === 0) : ((hash >> ((x * 7 + y * 13) % 32)) & 1) === 1;
        if (v) ctx.fillRect(x * cell, y * cell, cell, cell);
      }
    }
    return canvas.toDataURL('image/png');
  }

  function buildPrintDoc(rental) {
    const area = $('print-area');
    if (!area) return;

    const boardsRows = rental.boards.map((code) => {
      const b = boardByCode(code);
      return `<tr><th>${code}</th><td>${b ? `${escapeHtml(b.brand)} ${escapeHtml(b.model)} · ${b.type} · ${b.len} см · жёсткость ${b.stiff}/10 · ${formatRub(b.rate)}/сут` : ''}</td></tr>`;
    }).join('');

    const statusText = rental.status === 'open' ? 'открыта'
      : rental.status === 'closed' ? 'закрыта'
      : rental.status === 'partial' ? 'частично возвращён' : 'отменена';

    const bars = rental.boards.map((code, idx) => {
      let x = 0; const parts = [];
      for (let i = 0; i < code.length; i++) {
        const w = (code.charCodeAt(i) % 4) + 1;
        const h = 36 + ((code.charCodeAt(i) % 5) * 2);
        parts.push(`<rect x="${x}" y="0" width="${w}" height="${h}" fill="#000"/>`);
        x += w + 1;
      }
      parts.push(`<text x="${x + 4}" y="30" font-size="8" font-family="JetBrains Mono, monospace">${escapeHtml(code)}</text>`);
      return `<g transform="translate(0, ${idx * 48})">${parts.join('')}</g>`;
    }).join('');

    const qr = drawFakeQR('SB|' + rental.id + '|' + rental.boards.join(','), 120);

    area.innerHTML = `
      <div class="print-doc">
        <div class="print-doc__head">
          <div class="print-doc__brand-wrap">
            <span class="print-doc__logo">SB</span>
            <span class="print-doc__brand">SnowBase</span>
          </div>
          <span class="print-doc__title">Договор № ${rental.id}<br>${new Date().toLocaleString('ru-RU')}</span>
        </div>
        <h1>Договор аренды сноуборда № ${rental.id}</h1>
        <table>
          <tr><th>Клиент</th><td>${escapeHtml(rental.client)}</td></tr>
          <tr><th>Сотрудник</th><td>${escapeHtml(rental.emp)}</td></tr>
          <tr><th>Статус</th><td>${statusText}${isOverdue(rental) ? ' · просрочена' : ''}</td></tr>
          <tr><th>Выдача</th><td>${formatDateShort(rental.start)}</td></tr>
          <tr><th>Плановый возврат</th><td>${formatDateShort(rental.end)}</td></tr>
          <tr><th>Залог</th><td>${formatRub(rental.deposit)}</td></tr>
          <tr><th>Аренда</th><td>${rental.rent ? formatRub(rental.rent) : '—'}</td></tr>
          <tr><th>Итого</th><td>${rental.total ? formatRub(rental.total) : '—'}</td></tr>
          ${rental.note ? `<tr><th>Комментарий</th><td>${escapeHtml(rental.note)}</td></tr>` : ''}
        </table>
        <h2 style="font-size:14px;margin:16px 0 6px">Выданные доски</h2>
        <table>${boardsRows}</table>
        <div class="print-doc__codes">
          <svg class="print-doc__barcode" viewBox="0 0 220 ${rental.boards.length * 48}" height="${rental.boards.length * 48}">${bars}</svg>
          <img class="print-doc__qr" src="${qr}" alt="QR" />
        </div>
        <div class="print-doc__sign">
          <div>Клиент: ____________________ / ${escapeHtml(rental.client)}</div>
          <div>Оператор: ____________________ / ${escapeHtml(rental.emp)}</div>
        </div>
      </div>
    `;
  }

  function printRental(id) {
    const rental = state.rentals.find((r) => r.id === id);
    if (!rental) return;
    buildPrintDoc(rental);
    setTimeout(() => window.print(), 50);
  }

  /* ============================================================
     МОДАЛКА ПРОДЛЕНИЯ
     ============================================================ */
  function openExtendModal(id) {
    const r = state.rentals.find((x) => x.id === id);
    if (!r) return;
    const modal = $('modal');
    const content = $('modal-content');
    if (!modal || !content) return;

    const end = new Date(r.end);
    const minValue = toLocal(end);

    content.innerHTML = `
      <span class="eyebrow">Продление</span>
      <h2>№ ${r.id} · ${escapeHtml(r.client)}</h2>
      <div class="field">
        <label for="extend-end">Новый плановый возврат</label>
        <input id="extend-end" type="datetime-local" value="${minValue}" />
      </div>
      <div id="extend-diff" class="msg" style="margin-top:10px"></div>
      <div class="modal-actions">
        <button type="button" class="btn btn--primary" id="extend-apply">Продлить</button>
        <button type="button" class="btn btn--ghost" data-close="1">Отмена</button>
      </div>
    `;

    modal.hidden = false;

    const inp = $('extend-end');
    const diff = $('extend-diff');
    const apply = $('extend-apply');

    function updateDiff() {
      if (!inp || !diff) return;
      const newEnd = new Date(inp.value);
      const oldEnd = new Date(r.end);
      if (isNaN(newEnd) || newEnd <= oldEnd) {
        diff.textContent = 'Новая дата должна быть позже текущей.';
        diff.classList.add('msg--err');
        apply.disabled = true;
        return;
      }
      const addDays = Math.ceil((newEnd - oldEnd) / 86400000);
      const firstBoard = boardByCode(r.boards[0]);
      const addSum = firstBoard ? firstBoard.rate * addDays * r.boards.length : 0;
      diff.textContent = `+${addDays} сут · доплата ${formatRub(addSum)}`;
      diff.classList.remove('msg--err');
      apply.disabled = false;
    }
    if (inp) inp.addEventListener('input', updateDiff);
    updateDiff();

    if (apply) apply.addEventListener('click', () => {
      const newEnd = new Date(inp.value);
      if (isNaN(newEnd)) return;
      r.end = toLocal(newEnd);
      const firstBoard = boardByCode(r.boards[0]);
      if (firstBoard) {
        const startD = new Date(r.start);
        const totalDays = Math.max(1, Math.ceil((newEnd - startD) / 86400000));
        r.rent = r.boards.reduce((s, code) => {
          const b = boardByCode(code);
          return s + (b ? b.rate * totalDays : 0);
        }, 0);
        r.total = r.rent + (r.deposit || 0);
      }
      addAudit(`Продлён договор № ${r.id} до ${formatDateShort(r.end)}`);
      toast(`Договор № ${r.id} продлён`, 'ok');
      saveState();
      renderShiftLog();
      renderReports();
      renderClients();
      renderDashboard();
      closeModal();
      okSound();
    });
  }

  function closeModal() {
    const modal = $('modal');
    if (modal) modal.hidden = true;
  }

  /* ============================================================
     ФОРМА
     ============================================================ */
  function showMsg(text, isError) {
    const el = $('form-msg');
    if (!el) return;
    el.textContent = text;
    el.classList.toggle('msg--err', !!isError);
  }

  function saveDraft() {
    try {
      const draft = {
        client: $('inp-client') ? $('inp-client').value : '',
        emp: $('sel-emp') ? $('sel-emp').value : '',
        start: $('inp-start') ? $('inp-start').value : '',
        end: $('inp-end') ? $('inp-end').value : '',
        dep: $('inp-dep') ? $('inp-dep').value : '',
        note: $('inp-note') ? $('inp-note').value : '',
        boards: $('sel-board') ? Array.from($('sel-board').selectedOptions).map((o) => o.value) : []
      };
      localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    } catch (e) { /* ignore */ }
  }

  function loadDraft() {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (!raw) return;
      const d = JSON.parse(raw);
      if (d.client && $('inp-client')) $('inp-client').value = d.client;
      if (d.emp && $('sel-emp')) $('sel-emp').value = d.emp;
      if (d.start && $('inp-start')) $('inp-start').value = d.start;
      if (d.end && $('inp-end')) $('inp-end').value = d.end;
      if (d.dep && $('inp-dep')) $('inp-dep').value = d.dep;
      if (d.note && $('inp-note')) $('inp-note').value = d.note;
      if (Array.isArray(d.boards) && $('sel-board')) {
        const set = new Set(d.boards);
        Array.from($('sel-board').options).forEach((o) => { if (set.has(o.value)) o.selected = true; });
      }
    } catch (e) { /* ignore */ }
  }

  function clearDraft() {
    try { localStorage.removeItem(DRAFT_KEY); } catch (e) { /* ignore */ }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const sel = $('sel-board');
    const codes = sel ? Array.from(sel.selectedOptions).map((o) => o.value) : [];
    const client = $('inp-client').value.trim();
    const emp = $('sel-emp').value;
    const start = $('inp-start').value;
    const end = $('inp-end').value;
    const deposit = parseFloat($('inp-dep').value) || 0;
    const note = $('inp-note') ? $('inp-note').value.trim() : '';

    if (!codes.length) { showMsg('Выберите хотя бы один сноуборд.', true); errSound(); return; }

    const boards = codes.map(boardByCode).filter(Boolean);
    if (!boards.length) { showMsg('Доски не найдены.', true); errSound(); return; }

    const busy = boards.find((b) => b.status !== 'свободен');
    if (busy) {
      showMsg(`Сноуборд ${busy.code} недоступен (${busy.status}). Сценарий Б: выдача отклонена.`, true);
      errSound();
      return;
    }

    if (!client) { showMsg('Укажите ФИО клиента.', true); errSound(); return; }

    const startD = new Date(start);
    const endD = new Date(end);
    if (isNaN(startD) || isNaN(endD)) { showMsg('Некорректные даты.', true); errSound(); return; }
    if (endD <= startD) { showMsg('Плановый возврат должен быть позже выдачи.', true); errSound(); return; }

    const today = new Date();
    const control = new Date(CONTROL_DATE);
    const minAllowed = DEMO_MODE ? control : (today.getTime() > control.getTime() ? today : control);

    if (endD.getTime() < minAllowed.getTime()) { showMsg('Дата возврата в прошлом.', true); errSound(); return; }
    if (startD.getTime() < minAllowed.getTime()) { showMsg('Дата выдачи в прошлом.', true); errSound(); return; }

    const days = calcDays();
    if (days === null) { showMsg('Проверьте даты.', true); errSound(); return; }

    const id = state.nextRentalId++;
    const rentTotal = boards.reduce((s, b) => s + b.rate * days, 0);
    boards.forEach((b) => updateBoardStatus(b.code, 'в прокате'));

    state.rentals.unshift({
      id, boards: boards.map((b) => b.code), client, emp, start, end, deposit, note,
      rent: rentTotal, total: rentTotal + deposit, status: 'open'
    });

    addAudit(`Выдан договор № ${id}: ${boards.map((b) => b.code).join(', ')} → ${client}`);
    toast(`Договор № ${id} создан (${boards.length} доск.)`, 'ok');

    clearDraft();
    saveState();
    renderShiftLog(id);
    fillBoardSelect();
    renderCatalog();
    updateInspector(boards[0].code);
    renderReports();
    renderClients();
    renderDashboard();
    calcRent();
    okSound();
    showMsg(`Договор № ${id} зафиксирован.`, false);
  }

  /* ============================================================
     ОТЧЁТЫ
     ============================================================ */
  function renderReports() {
    const overdueBox = $('report-overdue');
    if (overdueBox) {
      const control = new Date(CONTROL_DATE).getTime();
      const list = state.rentals
        .filter((r) => r.status !== 'canceled')
        .map((r) => {
          const end = new Date(r.end).getTime();
          if (isNaN(end) || end >= control) return null;
          return { id: r.id, client: r.client, hours: (control - end) / 3600000 };
        })
        .filter(Boolean).sort((a, b) => b.hours - a.hours);

      if (!list.length) overdueBox.innerHTML = '<div class="report-empty">Просрочек нет.</div>';
      else {
        const avg = list.reduce((s, x) => s + x.hours, 0) / list.length;
        const above = list.filter((x) => x.hours > avg);
        overdueBox.innerHTML = above.map((x) =>
          `<div class="report-row report-row--overdue"><b>№ ${x.id}</b><span>${escapeHtml(x.client)}</span><span>${x.hours.toFixed(1)} ч</span></div>`
        ).join('') || '<div class="report-empty">Просрочек выше средней нет.</div>';
      }
    }

    const empBox = $('report-employees');
    if (empBox) {
      const map = new Map();
      state.rentals.forEach((r) => {
        if (!map.has(r.emp)) map.set(r.emp, { count: 0, sum: 0 });
        const m = map.get(r.emp); m.count++; m.sum += (r.rent || 0);
      });
      empBox.innerHTML = Array.from(map.entries()).sort((a, b) => b[1].count - a[1].count).map(([name, v]) =>
        `<div class="report-row"><b>${escapeHtml(name)}</b><span>${v.count} аренд</span><span>${formatRub(v.sum)}</span></div>`
      ).join('');
    }

    const evBox = $('report-events');
    if (evBox) {
      const events = [];
      state.rentals.forEach((r) => {
        if (r.status !== 'canceled') events.push({ ts: new Date(r.start).getTime(), type: 'Выдача', id: r.id, client: r.client });
        if (r.status === 'closed') events.push({ ts: new Date(r.end).getTime(), type: 'Возврат', id: r.id, client: r.client });
      });
      events.sort((a, b) => b.ts - a.ts);
      evBox.innerHTML = events.slice(0, 12).map((e) => {
        const d = new Date(e.ts);
        const str = `${pad(d.getDate())}.${pad(d.getMonth() + 1)} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
        return `<div class="report-row"><b>${e.type}</b><span>№ ${e.id} · ${escapeHtml(e.client)}</span><span>${str}</span></div>`;
      }).join('') || '<div class="report-empty">Событий нет.</div>';
    }

    const stBox = $('report-status');
    if (stBox) {
      stBox.innerHTML = ['свободен', 'в прокате', 'на обслуживании', 'списан'].map((s) => {
        const count = inventory.filter((b) => b.status === s).length;
        const pct = inventory.length ? Math.round((count / inventory.length) * 100) : 0;
        return `<div class="report-row"><b>${s}</b><span>${count} шт.</span><span>${pct}%</span></div>`;
      }).join('');
    }

    const topBox = $('report-top');
    if (topBox) {
      const map = new Map();
      state.rentals.forEach((r) => {
        if (r.status === 'canceled') return;
        r.boards.forEach((c) => {
          if (!map.has(c)) map.set(c, { count: 0, sum: 0 });
          const m = map.get(c); m.count++; m.sum += (r.rent || 0) / r.boards.length;
        });
      });
      topBox.innerHTML = Array.from(map.entries()).sort((a, b) => b[1].count - a[1].count).slice(0, 5).map(([code, v]) =>
        `<div class="report-row"><b>${code}</b><span>${v.count} аренд</span><span>${formatRub(v.sum)}</span></div>`
      ).join('') || '<div class="report-empty">Нет данных.</div>';
    }

    const sparkBox = $('report-spark');
    if (sparkBox) {
      const days = 14;
      const now = new Date();
      const buckets = new Array(days).fill(0);
      state.rentals.forEach((r) => {
        if (r.status === 'canceled') return;
        const d = new Date(r.start);
        if (isNaN(d)) return;
        const diff = Math.floor((now - d) / 86400000);
        if (diff >= 0 && diff < days) buckets[days - 1 - diff]++;
      });
      const max = Math.max(1, ...buckets);
      const W = 300, H = 70, padX = 4, padY = 6;
      const step = (W - padX * 2) / (days - 1);
      const pts = buckets.map((v, i) => {
        const x = padX + i * step;
        const y = H - padY - (v / max) * (H - padY * 2);
        return `${x},${y}`;
      }).join(' ');
      sparkBox.innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
          <polyline points="${pts}" fill="none" stroke="#7FD4FF" stroke-width="2" vector-effect="non-scaling-stroke"/>
          ${buckets.map((v, i) => {
            const x = padX + i * step;
            const y = H - padY - (v / max) * (H - padY * 2);
            return `<circle cx="${x}" cy="${y}" r="2" fill="#7FD4FF"/>`;
          }).join('')}
        </svg>
      `;
    }
  }

  /* ============================================================
     КЛИЕНТЫ
     ============================================================ */
  function renderClients() {
    const grid = $('clients-grid');
    if (!grid) return;
    const map = new Map();
    state.rentals.forEach((r) => {
      if (!map.has(r.client)) map.set(r.client, { count: 0, sum: 0, last: 0, overdue: 0 });
      const m = map.get(r.client);
      m.count++;
      m.sum += (r.rent || 0);
      const start = new Date(r.start).getTime();
      if (start > m.last) m.last = start;
      if (isOverdue(r)) m.overdue++;
    });
    const list = Array.from(map.entries()).sort((a, b) => b[1].count - a[1].count);
    if (!list.length) {
      grid.innerHTML = '<div class="empty-state"><b>Клиентов нет</b><span>Оформите первую аренду.</span></div>';
      return;
    }
    grid.innerHTML = list.map(([name, v]) => {
      const isBlack = state.blacklist.includes(name);
      return `
        <div class="client-card${isBlack ? ' client-card--black' : ''}" data-client="${escapeHtml(name)}">
          <b>${escapeHtml(name)}</b>
          <small>${v.count} аренд · последняя ${formatDateShort(toLocal(new Date(v.last)))}</small>
          <div class="client-stats">
            <span>Выручка: <b>${formatRub(v.sum)}</b></span>
            <span class="${v.overdue ? 'overdue' : ''}">Просрочек: <b>${v.overdue}</b></span>
          </div>
          ${isBlack ? '<span class="client-flag">⚠ в чёрном списке</span>' : ''}
        </div>
      `;
    }).join('');
  }

  function openClientModal(name) {
    const modal = $('modal');
    const content = $('modal-content');
    if (!modal || !content) return;
    const rentals = state.rentals.filter((r) => r.client === name);
    const total = rentals.reduce((s, r) => s + (r.rent || 0), 0);
    const overdue = rentals.filter(isOverdue).length;
    const isBlack = state.blacklist.includes(name);

    content.innerHTML = `
      <span class="eyebrow">Клиент</span>
      <h2>${escapeHtml(name)}</h2>
      <div class="modal-row"><span>Аренд</span><b>${rentals.length}</b></div>
      <div class="modal-row"><span>Выручка</span><b>${formatRub(total)}</b></div>
      <div class="modal-row"><span>Просрочек</span><b>${overdue}</b></div>
      <div class="modal-row"><span>Чёрный список</span><b>${isBlack ? 'да' : 'нет'}</b></div>
      <div class="modal-actions">
        <button type="button" class="btn btn--ghost" id="client-toggle-black">${isBlack ? 'Убрать из ЧС' : 'В чёрный список'}</button>
        <button type="button" class="btn btn--ghost" data-close="1">Закрыть</button>
      </div>
    `;
    modal.hidden = false;

    const toggle = $('client-toggle-black');
    if (toggle) toggle.addEventListener('click', () => {
      const idx = state.blacklist.indexOf(name);
      if (idx >= 0) state.blacklist.splice(idx, 1);
      else state.blacklist.push(name);
      saveState();
      renderClients();
      closeModal();
      toast(idx >= 0 ? 'Клиент убран из ЧС' : 'Клиент добавлен в ЧС', 'info');
    });
  }

  function renderClientsDatalist() {
    const dl = $('clients-list');
    if (!dl) return;
    dl.innerHTML = '';
    Array.from(new Set(state.rentals.map((r) => r.client))).forEach((n) => {
      const opt = document.createElement('option');
      opt.value = n;
      dl.appendChild(opt);
    });
  }

  /* ============================================================
     CSV / BACKUP
     ============================================================ */
  function downloadCSV(filename, rows) {
    const csv = rows.map((r) => r.map((v) => '"' + String(v).replace(/"/g, '""') + '"').join(';')).join('\n');
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function exportJSON() {
    const data = { inventory, state };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'snowbase_backup.json';
    document.body.appendChild(a); a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast('Бэкап сохранён', 'info');
  }

  function importJSON(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        if (!data.inventory || !data.state) throw new Error('bad');
        inventory = data.inventory;
        state = Object.assign(defaultState(), data.state);
        saveState();
        renderAll();
        toast('Данные импортированы', 'ok');
      } catch (e) {
        toast('Не удалось импортировать файл', 'err');
      }
    };
    reader.readAsText(file);
  }

  /* ============================================================
     ГЛОБАЛЬНЫЙ ПОИСК
     ============================================================ */
  function initSearch() {
    const btn = $('btn-search');
    const input = $('top-search');
    const palette = $('search-palette');
    const pInput = $('palette-input');
    const pResults = $('palette-results');
    if (!palette || !pInput || !pResults) return;

    let currentItems = [], activeIdx = -1;

    function open() {
      palette.hidden = false;
      pInput.value = '';
      pInput.focus();
      renderResults('');
    }
    function close() {
      palette.hidden = true;
      pInput.value = '';
      pResults.innerHTML = '';
      currentItems = []; activeIdx = -1;
    }

    function renderResults(q) {
      const query = q.trim().toLowerCase();
      const items = [];
      if (!query) {
        inventory.slice(0, 8).forEach((b) => items.push({
          label: `${b.code} · ${b.brand} ${b.model}`, sub: b.status,
          action: () => { close(); updateInspector(b.code); if (window.__showView) window.__showView('inspector'); }
        }));
      } else {
        inventory.filter((b) => (b.code + ' ' + b.brand + ' ' + b.model + ' ' + b.type).toLowerCase().includes(query))
          .slice(0, 6).forEach((b) => items.push({
            label: `${b.code} · ${b.brand} ${b.model}`, sub: b.status,
            action: () => { close(); updateInspector(b.code); if (window.__showView) window.__showView('inspector'); }
          }));
        Array.from(new Set(state.rentals.map((r) => r.client))).filter((c) => c.toLowerCase().includes(query)).slice(0, 4)
          .forEach((c) => items.push({
            label: c, sub: 'клиент',
            action: () => { close(); const inp = $('inp-client'); if (inp) inp.value = c; if (window.__showView) window.__showView('terminal'); }
          }));
        state.rentals.filter((r) => String(r.id).includes(query) || r.client.toLowerCase().includes(query)).slice(0, 4)
          .forEach((r) => items.push({
            label: `№ ${r.id} · ${r.client}`, sub: r.status,
            action: () => { close(); openRentalModal(r.id); }
          }));
      }
      currentItems = items;
      activeIdx = items.length ? 0 : -1;
      if (!items.length) { pResults.innerHTML = '<div class="palette-empty">Ничего не найдено</div>'; return; }
      pResults.innerHTML = items.map((it, i) =>
        `<div class="palette-item${i === activeIdx ? ' is-active' : ''}" data-idx="${i}"><b>${escapeHtml(it.label)}</b><span>${escapeHtml(it.sub)}</span></div>`
      ).join('');
      pResults.querySelectorAll('.palette-item').forEach((el) => {
        el.addEventListener('click', () => currentItems[Number(el.dataset.idx)].action());
      });
    }

    function move(delta) {
      if (!currentItems.length) return;
      activeIdx = (activeIdx + delta + currentItems.length) % currentItems.length;
      pResults.querySelectorAll('.palette-item').forEach((el, i) => el.classList.toggle('is-active', i === activeIdx));
      const active = pResults.querySelector('.palette-item.is-active');
      if (active) active.scrollIntoView({ block: 'nearest' });
    }

    if (input) {
      input.addEventListener('focus', open);
      input.addEventListener('input', () => renderResults(input.value));
    }
    if (btn) btn.addEventListener('click', open);
    pInput.addEventListener('input', () => renderResults(pInput.value));
    pInput.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
      else if (e.key === 'Enter') { e.preventDefault(); if (activeIdx >= 0 && currentItems[activeIdx]) currentItems[activeIdx].action(); }
      else if (e.key === 'Escape') close();
    });
    palette.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) close(); });

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) { e.preventDefault(); open(); }
      if (e.key === 'Escape' && !palette.hidden) close();
    });
  }

  /* ============================================================
     ГОРЯЧИЕ КЛАВИШИ
     ============================================================ */
  function initHotkeys() {
    const help = $('hotkeys-help');
    document.addEventListener('keydown', (e) => {
      if (e.target && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
          const form = $('rent-form');
          if (form) form.dispatchEvent(new Event('submit', { cancelable: true }));
        }
        return;
      }
      if (e.key === 'f' || e.key === 'F' || e.key === 'а' || e.key === 'А') {
        e.preventDefault();
        if (window.__showView) window.__showView('catalog');
        setTimeout(() => { const s = $('cat-search'); if (s) s.focus(); }, 100);
      } else if (e.key === 'n' || e.key === 'N' || e.key === 'т' || e.key === 'Т') {
        e.preventDefault();
        if (window.__showView) window.__showView('terminal');
        setTimeout(() => { const sb = $('sel-board'); if (sb) sb.focus(); }, 100);
      } else if (e.key === 'Escape') {
        if (help && !help.hidden) { help.hidden = true; return; }
        state.searchQuery = ''; state.currentFilter = 'all';
        const s = $('cat-search'); if (s) s.value = '';
        renderCatalog();
      } else if (e.key === '?' || e.key === 'ё') {
        if (help) help.hidden = false;
      } else if (e.key >= '1' && e.key <= '5') {
        const map = { '1': 'all', '2': 'свободен', '3': 'в прокате', '4': 'на обслуживании', '5': 'списан' };
        state.currentFilter = map[e.key];
        renderCatalog();
        if (window.__showView) window.__showView('catalog');
      }
    });
  }

  /* ============================================================
     ВЕРХНИЕ КНОПКИ
     ============================================================ */
  function initTopButtons() {
    const btnTheme = $('btn-theme');
    const btnSound = $('btn-sound');
    const btnReset = $('btn-reset');
    const btnBackup = $('btn-backup');
    const btnImport = $('btn-import');
    const selRole = $('sel-role');

    function applyTheme(theme) {
      document.body.classList.toggle('theme-light', theme === 'light');
      if (btnTheme) btnTheme.textContent = theme === 'light' ? '◑' : '◐';
    }
    applyTheme(state.theme || 'dark');
    if (btnSound) btnSound.classList.toggle('is-off', !state.sound);
    if (selRole) selRole.value = state.role || 'operator';

    if (btnTheme) btnTheme.addEventListener('click', () => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
      applyTheme(state.theme); saveState(); clickSound();
    });
    if (btnSound) btnSound.addEventListener('click', () => {
      state.sound = !state.sound;
      btnSound.classList.toggle('is-off', !state.sound);
      saveState(); if (state.sound) clickSound();
    });
      if (btnReset) btnReset.addEventListener('click', () => {
      if (window.confirm('Сбросить все изменения к seed.sql?')) resetToSeed();
    });
    if (btnBackup) btnBackup.addEventListener('click', exportJSON);
    if (btnImport) {
      const input = document.createElement('input');
      input.type = 'file'; input.accept = 'application/json'; input.style.display = 'none';
      document.body.appendChild(input);
      btnImport.addEventListener('click', () => input.click());
      input.addEventListener('change', (e) => { if (e.target.files[0]) importJSON(e.target.files[0]); });
    }
    if (selRole) selRole.addEventListener('change', () => {
      state.role = selRole.value;
      saveState();
      const un = $('user-name');
      toast('Роль: ' + selRole.options[selRole.selectedIndex].textContent, 'info');
    });
  }

  /* ============================================================
     ОБСЛУЖИВАНИЕ / СПИСАНИЕ
     ============================================================ */
  function initBoardActions() {
    const bService = $('btn-service');
    const bRetire = $('btn-retire');
    const bRestore = $('btn-restore');

    if (bService) bService.addEventListener('click', () => {
      const b = boardByCode(state.inspectedCode);
      if (!b) return;
      if (b.status === 'в прокате') { toast('Доска в прокате — сначала верните', 'err'); return; }
      b.status = 'на обслуживании';
      addAudit(`Доска ${b.code} → на обслуживание`);
      saveState(); renderCatalog(); updateInspector(b.code); fillBoardSelect(); updateKPI(false);
      toast(`${b.code} → на обслуживание`, 'info');
    });
    if (bRetire) bRetire.addEventListener('click', () => {
      if (state.role === 'operator') { toast('Списание — только ст. оператор/админ', 'err'); return; }
      const b = boardByCode(state.inspectedCode);
      if (!b) return;
      if (b.status === 'в прокате') { toast('Доска в прокате — сначала верните', 'err'); return; }
      const reason = window.prompt('Причина списания:', 'Повреждение канта');
      if (reason === null) return;
      b.status = 'списан';
      b.note = reason || b.note;
      addAudit(`Доска ${b.code} списана: ${reason || ''}`);
      saveState(); renderCatalog(); updateInspector(b.code); fillBoardSelect(); updateKPI(false);
      toast(`${b.code} списана`, 'info');
    });
    if (bRestore) bRestore.addEventListener('click', () => {
      const b = boardByCode(state.inspectedCode);
      if (!b) return;
      b.status = 'свободен';
      addAudit(`Доска ${b.code} → в строй`);
      saveState(); renderCatalog(); updateInspector(b.code); fillBoardSelect(); updateKPI(false);
      toast(`${b.code} в строю`, 'ok');
    });
  }

  /* ============================================================
     CSV-КНОПКИ
     ============================================================ */
  function initCSV() {
    const btnCatalog = $('btn-csv-catalog');
    const btnLog = $('btn-csv-log');
    if (btnCatalog) btnCatalog.addEventListener('click', () => {
      const rows = [['Код', 'Бренд', 'Модель', 'Тип', 'Ростовка', 'Жёсткость', 'Тариф', 'Статус']];
      inventory.forEach((b) => rows.push([b.code, b.brand, b.model, b.type, b.len, b.stiff, b.rate, b.status]));
      downloadCSV('snowbase_catalog.csv', rows);
      clickSound();
    });
    if (btnLog) btnLog.addEventListener('click', () => {
      const rows = [['ID', 'Доски', 'Клиент', 'Сотрудник', 'Выдача', 'Возврат', 'Залог', 'Статус']];
      state.rentals.forEach((r) => rows.push([r.id, r.boards.join(' '), r.client, r.emp, r.start, r.end, r.deposit, r.status]));
      downloadCSV('snowbase_rentals.csv', rows);
      clickSound();
    });
  }

  /* ============================================================
     ИНИЦИАЛИЗАЦИЯ
     ============================================================ */
  function initUI() {
    renderAll();
    loadDraft();

    const selInspect = $('sel-inspect');
    if (selInspect) selInspect.addEventListener('change', () => updateInspector(selInspect.value));
    const selBoard = $('sel-board');
    if (selBoard) selBoard.addEventListener('change', () => { calcRent(); saveDraft(); });
    const inpStart = $('inp-start');
    const inpEnd = $('inp-end');
    const inpDep = $('inp-dep');
    if (inpStart) inpStart.addEventListener('change', () => { calcRent(); saveDraft(); });
    if (inpEnd) inpEnd.addEventListener('change', () => { calcRent(); saveDraft(); });
    if (inpDep) { inpDep.addEventListener('input', () => { calcRent(); saveDraft(); }); inpDep.addEventListener('change', () => { calcRent(); saveDraft(); }); }
    const inpClient = $('inp-client');
    if (inpClient) inpClient.addEventListener('input', saveDraft);
    const inpNote = $('inp-note');
    if (inpNote) inpNote.addEventListener('input', saveDraft);

    const catSearch = $('cat-search');
    if (catSearch) {
      catSearch.value = state.searchQuery || '';
      let tmr = null;
      catSearch.addEventListener('input', () => {
        clearTimeout(tmr);
        tmr = setTimeout(() => { state.searchQuery = catSearch.value; saveState(); renderCatalog(); }, 120);
      });
    }
    document.querySelectorAll('#cat-filters .pill').forEach((pill) => {
      pill.addEventListener('click', () => { state.currentFilter = pill.dataset.filter; saveState(); renderCatalog(); clickSound(); });
    });
    const btnResetFilters = $('btn-reset-filters');
    if (btnResetFilters) btnResetFilters.addEventListener('click', () => {
      state.searchQuery = ''; state.currentFilter = 'all';
      if (catSearch) catSearch.value = '';
      saveState(); renderCatalog();
    });

    const logSearch = $('log-search');
    if (logSearch) {
      logSearch.value = state.logQuery || '';
      let tmr = null;
      logSearch.addEventListener('input', () => {
        clearTimeout(tmr);
        tmr = setTimeout(() => { state.logQuery = logSearch.value; saveState(); renderShiftLog(); }, 120);
      });
    }
    document.querySelectorAll('#log-filters .pill').forEach((pill) => {
      pill.addEventListener('click', () => { state.logFilter = pill.dataset.status; saveState(); renderShiftLog(); clickSound(); });
    });

    const shiftList = $('shift-list');
    if (shiftList) shiftList.addEventListener('click', handleLogAction);

    const form = $('rent-form');
    if (form) form.addEventListener('submit', handleSubmit);

    const modal = $('modal');
    if (modal) modal.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) closeModal(); });
    const help = $('hotkeys-help');
    if (help) help.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) help.hidden = true; });

    const clearAudit = $('btn-clear-audit');
    if (clearAudit) clearAudit.addEventListener('click', () => {
      if (state.role !== 'admin') { toast('Очистка аудита — только админ', 'err'); return; }
      state.audit = []; saveState(); renderAudit();
    });

    const clientsGrid = $('clients-grid');
    if (clientsGrid) clientsGrid.addEventListener('click', (e) => {
      const card = e.target.closest('.client-card');
      if (card && card.dataset.client) openClientModal(card.dataset.client);
    });
  }

  function boot() {
    loadState();
    hidePreloader();

    const palette = $('search-palette'); if (palette) palette.hidden = true;
    const modal = $('modal'); if (modal) modal.hidden = true;
    const help = $('hotkeys-help'); if (help) help.hidden = true;

    try { initClock(); } catch (e) { console.error(e); }
    try { initTopButtons(); } catch (e) { console.error(e); }
    try { initUI(); } catch (e) { console.error(e); }
    try { initCSV(); } catch (e) { console.error(e); }
    try { initHotkeys(); } catch (e) { console.error(e); }
    try { initSearch(); } catch (e) { console.error(e); }
    try { initBoardActions(); } catch (e) { console.error(e); }
    try { initRouter(); } catch (e) { console.error(e); }

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();