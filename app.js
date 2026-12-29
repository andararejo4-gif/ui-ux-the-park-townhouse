
let currentSelectedPackage = 'gold';
let currentDetailMapRadiusFilter = 'all';
let currentDetailMapFacilityFilter = 'all';


/* --------------------------------------------------------------------------
   BOTTOM BAR VISIBILITY CONTROLLER (DISPLAY ONLY AFTER SAVING CONFIG)
   -------------------------------------------------------------------------- */
window.__hasSavedConfigSession = false;

function checkHasSavedConfiguration() {
  if (window.__hasSavedConfigSession) return true;
  try {
    const raw = localStorage.getItem('theParkSavedConfig');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') return true;
    }
  } catch (_) { }
  return false;
}

function updateBottomBarVisibility() {
  const bottomBar = document.getElementById('landingBottomBar');
  const landingView = document.getElementById('landingPageView');
  const returnWidget = document.getElementById('floatingReturnWidget');
  const detailView = document.getElementById('unitDetailView');
  const isUnitDetailOpen = !!detailView && getComputedStyle(detailView).display !== 'none';

  if (landingView) {
    landingView.classList.add('has-saved-config');
  }

  if (isUnitDetailOpen) {
    // Keep the saved state, but do not stack the landing bar or Pintu Awal on the unit detail sticky bar.
    if (bottomBar) {
      bottomBar.classList.add('is-visible');
      bottomBar.style.setProperty('display', 'none', 'important');
    }
    if (returnWidget) {
      returnWidget.style.setProperty('display', 'none', 'important');
    }
    return;
  }

  if (bottomBar) {
    bottomBar.classList.add('is-visible');
    bottomBar.style.display = 'flex';
  }
  if (returnWidget) {
    returnWidget.style.display = 'block';
    returnWidget.classList.add('has-bottom-bar');
  }
}

function markTourCompleted() {
  try {
    localStorage.setItem('theParkConfigCompleted', 'true');
    localStorage.setItem('theParkConfigCompletedAt', new Date().toISOString());
  } catch (_) { }

  if (typeof fetch !== 'undefined') {
    fetch('https://api.ipify.org?format=json')
      .then((res) => res.json())
      .then((data) => {
        if (data && data.ip) {
          localStorage.setItem('theParkUserIp', data.ip);
          localStorage.setItem('theParkConfigCompleted_' + data.ip, 'true');
        }
      })
      .catch(() => { });
  }
}

function checkIsTourCompleted() {
  try {
    if (localStorage.getItem('theParkConfigCompleted') === 'true') return true;
    const ip = localStorage.getItem('theParkUserIp');
    if (ip && localStorage.getItem('theParkConfigCompleted_' + ip) === 'true') return true;
  } catch (_) { }
  return false;
}

const LANDING_LAST_TAB_KEY = 'theParkLastLandingTab';
const LANDING_LAST_DETAIL_KEY = 'theParkLastLandingDetail';
const LANDING_LAST_FASILITAS_KEY = 'theParkLastFasilitasView';
const LANDING_RESTORABLE_TABS = ['Beranda', 'Unit', 'SuratCinta', 'SitePlan', 'Fasilitas', 'Mitra'];
const FASILITAS_VIEW_KEYS = ['clubhouse', 'superapp', 'hospitality'];
let landingRestoringView = false;

function saveLandingTabSnapshot(tab) {
  if (!LANDING_RESTORABLE_TABS.includes(tab)) return;
  try { localStorage.setItem(LANDING_LAST_TAB_KEY, tab); } catch (_) { }
}

function readLandingTabSnapshot() {
  try {
    const saved = localStorage.getItem(LANDING_LAST_TAB_KEY);
    return LANDING_RESTORABLE_TABS.includes(saved) ? saved : 'Beranda';
  } catch (_) { return 'Beranda'; }
}

function saveUnitDetailSnapshot(cluster, unitId) {
  try { localStorage.setItem(LANDING_LAST_DETAIL_KEY, JSON.stringify({ cluster, unitId })); } catch (_) { }
}

function clearUnitDetailSnapshot() {
  try { localStorage.removeItem(LANDING_LAST_DETAIL_KEY); } catch (_) { }
}

function readUnitDetailSnapshot() {
  try {
    const saved = JSON.parse(localStorage.getItem(LANDING_LAST_DETAIL_KEY) || 'null');
    if (!saved || !['nagoya', 'osaka', 'tokyo'].includes(saved.cluster) || typeof saved.unitId !== 'string') return null;
    return saved;
  } catch (_) { return null; }
}

function saveFasilitasViewSnapshot(slug) {
  if (!FASILITAS_VIEW_KEYS.includes(slug)) return;
  try { localStorage.setItem(LANDING_LAST_FASILITAS_KEY, slug); } catch (_) { }
}

function readFasilitasViewSnapshot() {
  try {
    const saved = localStorage.getItem(LANDING_LAST_FASILITAS_KEY);
    return FASILITAS_VIEW_KEYS.includes(saved) ? saved : 'clubhouse';
  } catch (_) { return 'clubhouse'; }
}

function restoreLandingViewOnLoad() {
  const tab = readLandingTabSnapshot();
  const detail = tab === 'Unit' ? readUnitDetailSnapshot() : null;
  const fasilitasSlug = tab === 'Fasilitas' ? readFasilitasViewSnapshot() : null;
  landingRestoringView = true;
  switchLandingTab(tab);
  landingRestoringView = false;
  if (detail) {
    openUnitDetail(detail.cluster, detail.unitId);
  } else if (fasilitasSlug && fasilitasSlug !== 'clubhouse') {
    openFasilitasDetail(fasilitasSlug);
  }
  const guidePage = detail ? 'UnitDetail' : tab;
  setTimeout(() => maybeShowPageGuide(guidePage), 750);
}

function directToBerandaOnLoad() {
  const openingOverlay = document.getElementById('openingOverlay');
  const appMain = document.getElementById('appMain');
  const topHeader = document.querySelector('.top-header');
  const landingPage = document.getElementById('landingPageView');
  const returnWidget = document.getElementById('floatingReturnWidget');
  const bottomBar = document.getElementById('landingBottomBar');
  const roomBottomBar = document.getElementById('roomBottomBar');

  if (openingOverlay) {
    openingOverlay.style.display = 'none';
    openingOverlay.setAttribute('aria-hidden', 'true');
    openingOverlay.setAttribute('data-stage', 'door-open');
    openingOverlay.classList.add('is-entering-room');
  }
  if (appMain) appMain.style.display = 'none';
  if (topHeader) topHeader.style.display = 'none';
  if (landingPage) landingPage.style.display = 'flex';
  if (roomBottomBar) roomBottomBar.classList.add('is-hidden');
  const bgParallax = document.getElementById('parallaxBgStage'); if (bgParallax) bgParallax.style.display = 'none';
  const bgShutter = document.getElementById('transitionShutter'); if (bgShutter) bgShutter.style.display = 'none';
  const rootShell = document.getElementById('phoneShell'); if (rootShell) { rootShell.scrollLeft = 0; rootShell.classList.add('has-landing-active'); }
  if (bottomBar) {
    bottomBar.style.display = 'flex';
    bottomBar.classList.add('is-visible');
  }
  if (returnWidget) {
    returnWidget.style.display = 'block';
    returnWidget.classList.add('has-bottom-bar');
  }

  initLandingPage();
  resetToDefaultBeranda();
  restoreLandingViewOnLoad();
  maybeShowLeafSplash();
}

function saveCurrentConfigToStorage() {
  window.__hasSavedConfigSession = true;
  const unit = (typeof HOUSE_UNITS !== 'undefined' && HOUSE_UNITS[selectedUnitKey]) ? HOUSE_UNITS[selectedUnitKey] : { name: 'Nagoya Gold (LB 75)' };
  const lotId = selectedLotId || (typeof inspectedLotNumber !== 'undefined' ? inspectedLotNumber : 'B.04');
  const priceText = document.getElementById('calcPriceText') ? document.getElementById('calcPriceText').textContent : 'Rp 650 Juta';
  const paymentDesc = (typeof currentPaymentScheme !== 'undefined' && currentPaymentScheme === 'cash_tempo')
    ? `Pay Later (${typeof selectedTempoTenor !== 'undefined' ? selectedTempoTenor : 12} Bulan)`
    : (typeof currentPaymentScheme !== 'undefined' && currentPaymentScheme === 'kpr')
      ? 'Skema KPR Bank (DP 30%)'
      : 'Cash Keras (Pelunasan 1 Bulan)';
  const installmentDesc = (typeof currentPaymentScheme !== 'undefined' && currentPaymentScheme === 'cash_tempo')
    ? 'Cicilan 0% ke Developer'
    : (typeof currentPaymentScheme !== 'undefined' && currentPaymentScheme === 'kpr')
      ? 'Rp 3,8 jt / bln'
      : 'Pelunasan 30 Hari';

  const config = {
    unitKey: typeof selectedUnitKey !== 'undefined' ? selectedUnitKey : 'nagoya',
    unitName: unit.name,
    lotId: lotId,
    cluster: typeof currentClusterKey !== 'undefined' ? currentClusterKey : 'nagoya',
    price: priceText,
    paymentScheme: paymentDesc,
    installment: installmentDesc,
    addons: typeof getSelectedAddonEntries === 'function'
      ? getSelectedAddonEntries().map((addon) => ({ name: addon.name, priceMillion: addon.priceMillion }))
      : [],
    addonTotalMillion: typeof getSelectedAddonTotalMillion === 'function' ? getSelectedAddonTotalMillion() : 0,
    savedAt: new Date().toISOString()
  };

  try {
    localStorage.setItem('theParkSavedConfig', JSON.stringify(config));
  } catch (_) { }

  updateBottomBarVisibility();
}

/* ==========================================================================
   THE PARK TOWNHOUSE - "Jalan Pulang"
   After-Delay Opening Choreography, Golden Spark Canvas &
   Smart-Animate Parallax House Background Transitions
   ========================================================================== */

const openingOverlay = document.getElementById('openingOverlay');
const openingCaption = document.getElementById('openingCaption');
const phoneShell = document.getElementById('phoneShell');
const sparkCanvas = document.getElementById('sparkCanvas');
const heroSparkCanvas = document.getElementById('heroSparkCanvas');
const transitionSparkCanvas = document.getElementById('transitionSparkCanvas');
const transitionShutter = document.getElementById('transitionShutter');
const cardsCountLabel = document.getElementById('cardsCountLabel');

let openingTimers = [];
let sparkAnimId = null;
let heroSparkAnimId = null;
let currentRoom = 2;
let isTransitioning = false;

let collectedCards = [
  { id: 1, title: 'Fasad Tropis & Cahaya Pagi', room: 'Pintu Depan' },
];
let selectedRhythm = 'Belum dipilih - silakan coba Kuis 60 Detik';
let selectedUnitKey = 'nagoya';

const HOUSE_UNITS = {
  nagoya: {
    img: 'assets/drive/nagoya-facade.jpg?v=20261214_cluster_match',
    tag: 'Nagoya B.02–B.04 · Gold',
    priceText: 'Rp 650 jt · 3 unit entry',
    priceCashMillion: 650,
    priceKprMillion: 683,
    headline: 'Japandi Modern 2 lantai dengan garasi dalam.',
    desc: 'Dekat clubhouse (kolam renang, gym, mini golf, game station) dengan one-gate RFID dan smart door lock.',
    area: '75 m²',
    beds: '3 KT',
    lot: '63 m²',
    name: 'Nagoya B.02–B.04 · LB 75 m²',
  },
  tokyo: {
    img: 'assets/drive/tokyo-facade.jpg?v=20261214_cluster_match',
    tag: 'Tokyo B.03 · Gold',
    priceText: 'Rp 775 jt · Pusat Kota',
    priceCashMillion: 775,
    priceKprMillion: 814,
    headline: 'Keluarga muda di koridor Jl. Jendral Sudirman.',
    desc: 'Hunian 2 lantai berdesain Japandi di koridor utama Kp. Duabelasan, Jombor, Sukoharjo.',
    area: '80 m²',
    beds: '3 KT',
    lot: '75 m²',
    name: 'Tokyo B.03 · LB 80 m²',
  },
  osaka: {
    img: 'assets/drive/osaka-facade.jpg?v=20261214_cluster_match',
    tag: 'Osaka A.09 · Diamond',
    priceText: 'Rp 1,15 M · 2 Garasi',
    priceCashMillion: 1150,
    priceKprMillion: 1208,
    headline: '4 kamar tidur lapang dengan 2 garasi dalam.',
    desc: 'Unit Diamond di koridor Jl. Jendral Sudirman dengan 4 KT, 3 KM, dan EV-charging-ready.',
    area: '110 m²',
    beds: '4 KT',
    lot: '110 m²',
    name: 'Osaka A.09 · LB 110 m²',
  },
};

/* --------------------------------------------------------------------------
   1. GOLDEN SPARK PARTICLE SYSTEM (Opening Sequence)
   -------------------------------------------------------------------------- */
class SparkSystem {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.running = false;
    this.resize();
  }

  resize() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = rect.width || 430;
    this.height = rect.height || 860;
    this.canvas.width = this.width * dpr;
    this.canvas.height = this.height * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  spawnAmbient(count = 1) {
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: this.width * (0.22 + Math.random() * 0.56),
        y: this.height * (0.34 + Math.random() * 0.42),
        vx: (Math.random() - 0.5) * 0.25,
        vy: -0.2 - Math.random() * 0.35,
        radius: 0.7 + Math.random() * 1.1,
        alpha: 0,
        maxAlpha: 0.28 + Math.random() * 0.28,
        life: 0,
        maxLife: 95 + Math.random() * 80,
        hue: 38 + Math.random() * 8,
      });
    }
  }

  burst(originX, originY, count = 28, speedScale = 0.75) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = (0.35 + Math.random() * 1.55) * speedScale;
      this.particles.push({
        x: originX + (Math.random() - 0.5) * 10,
        y: originY + (Math.random() - 0.5) * 36,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.35,
        radius: 0.8 + Math.random() * 1.5,
        alpha: 1,
        maxAlpha: 0.62,
        life: 0,
        maxLife: 65 + Math.random() * 55,
        hue: 38 + Math.random() * 8,
      });
    }
  }

  start() {
    this.running = true;
    const tick = () => {
      if (!this.running) return;
      this.ctx.clearRect(0, 0, this.width, this.height);

      if (this.particles.length < 35 && Math.random() < 0.35) {
        this.spawnAmbient(1);
      }

      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.life++;
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.992;
        p.vy -= 0.006;

        const progress = p.life / p.maxLife;
        if (progress < 0.2) {
          p.alpha = (progress / 0.2) * p.maxAlpha;
        } else {
          p.alpha = (1 - (progress - 0.2) / 0.8) * p.maxAlpha;
        }

        if (p.life >= p.maxLife || p.alpha <= 0.01) {
          this.particles.splice(i, 1);
          continue;
        }

        const grad = this.ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 3.2);
        grad.addColorStop(0, `hsla(${p.hue}, 52%, 88%, ${p.alpha})`);
        grad.addColorStop(0.5, `hsla(${p.hue}, 44%, 76%, ${p.alpha * 0.35})`);
        grad.addColorStop(1, `hsla(${p.hue}, 40%, 70%, 0)`);

        this.ctx.fillStyle = grad;
        this.ctx.beginPath();
        this.ctx.arc(p.x, p.y, p.radius * 3.2, 0, Math.PI * 2);
        this.ctx.fill();

        this.ctx.fillStyle = `rgba(255, 252, 244, ${p.alpha * 0.9})`;
        this.ctx.beginPath();
        this.ctx.arc(p.x, p.y, p.radius * 0.45, 0, Math.PI * 2);
        this.ctx.fill();
      }

      sparkAnimId = requestAnimationFrame(tick);
    };
    tick();
  }

  stop() {
    this.running = false;
    if (sparkAnimId) cancelAnimationFrame(sparkAnimId);
    this.particles = [];
    this.ctx.clearRect(0, 0, this.width, this.height);
  }
}

const openingSparks = new SparkSystem(sparkCanvas);

/* --------------------------------------------------------------------------
   1B. NATURE TRANSITION FX (Flying Butterflies & Drifting Leaves)
   -------------------------------------------------------------------------- */
class NatureTransitionFX {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.butterflies = [];
    this.leaves = [];
    this.motes = [];
    this.running = false;
    this.animId = null;
    this.resize();
  }

  resize() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = rect.width || 412;
    this.height = rect.height || 844;
    this.canvas.width = this.width * dpr;
    this.canvas.height = this.height * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  launchButterflies(count = 4) {
    this.resize();
    for (let i = 0; i < count; i++) {
      const fromLeft = i % 2 === 0;
      this.butterflies.push({
        x: fromLeft ? -25 - i * 36 : this.width + 25 + i * 36,
        y: this.height * (0.28 + Math.random() * 0.42),
        vx: (fromLeft ? 1 : -1) * (1.7 + Math.random() * 0.9),
        vy: -0.45 - Math.random() * 0.45,
        size: 9 + Math.random() * 5,
        flapPhase: Math.random() * Math.PI * 2,
        flapSpeed: 0.16 + Math.random() * 0.06,
        wavePhase: Math.random() * Math.PI * 2,
        alpha: 0,
        life: 0,
        maxLife: 135 + Math.random() * 35,
        tint: i % 2 === 0 ? 'rgba(235, 218, 185,' : 'rgba(206, 220, 198,',
      });
    }
    this.ensureRunning();
  }

  launchLeaves(count = 12) {
    this.resize();
    const palette = [
      'rgba(128, 148, 118,',
      'rgba(176, 158, 122,',
      'rgba(92, 114, 90,',
      'rgba(212, 194, 156,',
    ];
    for (let i = 0; i < count; i++) {
      this.leaves.push({
        x: this.width * (0.15 + Math.random() * 0.95),
        y: -20 - Math.random() * 140,
        vx: -0.9 - Math.random() * 1.1,
        vy: 1.5 + Math.random() * 1.2,
        size: 7 + Math.random() * 6,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.045,
        tumble: Math.random() * Math.PI * 2,
        swayPhase: Math.random() * Math.PI * 2,
        life: 0,
        maxLife: 125 + Math.random() * 40,
        color: palette[i % palette.length],
      });
    }
    this.ensureRunning();
  }

  burstMotes(x, y, count = 26) {
    this.resize();
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.4 + Math.random() * 1.4;
      this.motes.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.35,
        r: 0.9 + Math.random() * 1.3,
        life: 0,
        maxLife: 70 + Math.random() * 45,
      });
    }
    this.ensureRunning();
  }

  ensureRunning() {
    if (this.running) return;
    this.running = true;
    const tick = () => {
      this.ctx.clearRect(0, 0, this.width, this.height);

      // Update & draw butterflies
      for (let i = this.butterflies.length - 1; i >= 0; i--) {
        const b = this.butterflies[i];
        b.life++;
        b.flapPhase += b.flapSpeed;
        b.wavePhase += 0.045;
        b.x += b.vx;
        b.y += b.vy + Math.sin(b.wavePhase) * 0.65;

        const p = b.life / b.maxLife;
        b.alpha = p < 0.15 ? p / 0.15 : p > 0.78 ? (1 - p) / 0.22 : 1;

        if (Math.random() < 0.28 && b.alpha > 0.3) {
          this.motes.push({
            x: b.x,
            y: b.y,
            vx: (Math.random() - 0.5) * 0.2,
            vy: 0.15,
            r: 0.8,
            life: 0,
            maxLife: 32,
          });
        }

        if (b.life >= b.maxLife) {
          this.butterflies.splice(i, 1);
          continue;
        }

        const wingSpan = 0.22 + 0.78 * Math.abs(Math.sin(b.flapPhase));
        const angle = Math.atan2(b.vy + Math.sin(b.wavePhase) * 0.65, b.vx) + Math.PI / 2;

        this.ctx.save();
        this.ctx.translate(b.x, b.y);
        this.ctx.rotate(angle);
        this.ctx.fillStyle = `${b.tint} ${0.78 * b.alpha})`;
        this.ctx.strokeStyle = `rgba(255, 250, 238, ${0.45 * b.alpha})`;
        this.ctx.lineWidth = 0.7;

        // Left & Right delicate wings
        [-1, 1].forEach((side) => {
          this.ctx.save();
          this.ctx.scale(side * wingSpan, 1);
          this.ctx.beginPath();
          this.ctx.moveTo(0, -2);
          this.ctx.bezierCurveTo(b.size * 1.1, -b.size * 1.05, b.size * 1.35, b.size * 0.15, 0, b.size * 0.25);
          this.ctx.bezierCurveTo(b.size * 0.85, b.size * 0.45, b.size * 0.65, b.size * 1.1, 0, b.size * 0.55);
          this.ctx.closePath();
          this.ctx.fill();
          this.ctx.stroke();
          this.ctx.restore();
        });

        this.ctx.restore();
      }

      // Update & draw leaves
      for (let i = this.leaves.length - 1; i >= 0; i--) {
        const l = this.leaves[i];
        l.life++;
        l.swayPhase += 0.05;
        l.tumble += 0.06;
        l.rot += l.rotSpeed;
        l.x += l.vx + Math.sin(l.swayPhase) * 0.7;
        l.y += l.vy;

        const p = l.life / l.maxLife;
        const alpha = p < 0.15 ? p / 0.15 : p > 0.75 ? (1 - p) / 0.25 : 1;

        if (l.life >= l.maxLife || l.y > this.height + 30) {
          this.leaves.splice(i, 1);
          continue;
        }

        this.ctx.save();
        this.ctx.translate(l.x, l.y);
        this.ctx.rotate(l.rot);
        this.ctx.scale(1, 0.45 + 0.55 * Math.abs(Math.cos(l.tumble)));
        this.ctx.fillStyle = `${l.color} ${0.72 * alpha})`;
        this.ctx.beginPath();
        this.ctx.moveTo(0, -l.size);
        this.ctx.quadraticCurveTo(l.size * 0.75, 0, 0, l.size);
        this.ctx.quadraticCurveTo(-l.size * 0.75, 0, 0, -l.size);
        this.ctx.fill();
        this.ctx.restore();
      }

      // Update & draw motes
      for (let i = this.motes.length - 1; i >= 0; i--) {
        const m = this.motes[i];
        m.life++;
        m.x += m.vx;
        m.y += m.vy;
        const alpha = (1 - m.life / m.maxLife) * 0.65;
        if (m.life >= m.maxLife) {
          this.motes.splice(i, 1);
          continue;
        }
        this.ctx.fillStyle = `rgba(244, 232, 206, ${alpha})`;
        this.ctx.beginPath();
        this.ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        this.ctx.fill();
      }

      if (this.butterflies.length || this.leaves.length || this.motes.length) {
        this.animId = requestAnimationFrame(tick);
      } else {
        this.running = false;
        this.ctx.clearRect(0, 0, this.width, this.height);
      }
    };
    this.animId = requestAnimationFrame(tick);
  }
}

const natureFX = new NatureTransitionFX(transitionSparkCanvas);

/* --------------------------------------------------------------------------
   2. SUBTLE AMBIENT HERO SPARKS (Room 01 Arch)
   -------------------------------------------------------------------------- */
function startHeroSparks() {
  if (!heroSparkCanvas) return;
  if (heroSparkAnimId) cancelAnimationFrame(heroSparkAnimId);

  const ctx = heroSparkCanvas.getContext('2d');
  const rect = heroSparkCanvas.parentElement.getBoundingClientRect();
  const w = rect.width || 390;
  const h = rect.height || 410;
  heroSparkCanvas.width = w;
  heroSparkCanvas.height = h;

  const fireflies = Array.from({ length: 14 }, () => ({
    x: w * (0.15 + Math.random() * 0.7),
    y: h * (0.25 + Math.random() * 0.65),
    vx: (Math.random() - 0.5) * 0.25,
    vy: -0.15 - Math.random() * 0.25,
    r: 1 + Math.random() * 1.6,
    phase: Math.random() * Math.PI * 2,
  }));

  const loop = () => {
    ctx.clearRect(0, 0, w, h);
    fireflies.forEach((f) => {
      f.phase += 0.03;
      f.x += f.vx + Math.sin(f.phase) * 0.15;
      f.y += f.vy;

      if (f.y < h * 0.15) {
        f.y = h * 0.88;
        f.x = w * (0.2 + Math.random() * 0.6);
      }

      const alpha = 0.22 + (Math.sin(f.phase * 1.5) + 1) * 0.22;
      const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 3.5);
      g.addColorStop(0, `rgba(255, 232, 175, ${alpha})`);
      g.addColorStop(1, 'rgba(255, 232, 175, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r * 3.5, 0, Math.PI * 2);
      ctx.fill();
    });
    heroSparkAnimId = requestAnimationFrame(loop);
  };
  loop();
}

/* --------------------------------------------------------------------------
   3. AFTER-DELAY OPENING SEQUENCE CHOREOGRAPHY
   -------------------------------------------------------------------------- */
function clearOpeningTimers() {
  openingTimers.forEach((t) => clearTimeout(t));
  openingTimers = [];
}

function revealRoomStagger(roomNum = 1) {
  phoneShell.classList.add('app-entered');
  const items = document.querySelectorAll(`#room-${roomNum} .stagger-item`);
  items.forEach((el) => el.classList.remove('is-visible'));
  items.forEach((el) => {
    const delay = parseInt(el.dataset.delay || '0', 10);
    const t = setTimeout(() => {
      el.classList.add('is-visible');
    }, delay);
    openingTimers.push(t);
  });
}

function finishOpening() {
  clearOpeningTimers();
  if (openingOverlay) {
    openingOverlay.classList.add('is-entering-room');
    openingOverlay.setAttribute('aria-hidden', 'true');
    openingOverlay.style.opacity = '0';
    openingOverlay.style.pointerEvents = 'none';
    setTimeout(() => {
      openingOverlay.style.display = 'none';
      openingOverlay.style.visibility = 'hidden';
    }, 700);
  }

  const rootShell = document.getElementById('phoneShell') || phoneShell;
  if (rootShell) {
    rootShell.classList.remove('has-landing-active');
    rootShell.classList.add('app-entered');
  }

  const landingPage = document.getElementById('landingPageView');
  if (landingPage) landingPage.style.display = 'none';
  const bgParallax = document.getElementById('parallaxBgStage');
  if (bgParallax) bgParallax.style.display = 'block';

  const mainTour = document.getElementById('appMain');
  if (mainTour) mainTour.style.display = 'flex';

  const topHeader = document.querySelector('.top-header');
  if (topHeader) topHeader.style.display = 'flex';

  const roomBottomBar = document.getElementById('roomBottomBar');
  if (roomBottomBar) {
    roomBottomBar.classList.remove('is-hidden');
  }

  const detected = (typeof detectPersonaFromUrl === 'function' ? detectPersonaFromUrl() : null);
  if (detected) {
    switchCerminPersona(detected, false);
  } else {
    switchCerminPersona('default', false);
  }

  currentRoom = 1;
  goToRoomImmediate(1);
  revealRoomStagger(1);
  startHeroSparks();
  updateRoomBottomBarUI(1);
  const widget = document.getElementById('floatingReturnWidget');
  if (widget) {
    widget.style.display = 'block';
  }

  setTimeout(() => {
    openingSparks.stop();
  }, 900);
}

function prepareOpeningStandby() {
  clearOpeningTimers();
  openingSparks.stop();
  openingSparks.resize();

  const widget = document.getElementById('floatingReturnWidget');
  if (widget) {
    widget.style.display = 'none';
  }
  if (typeof closeReturnMenu === 'function') {
    closeReturnMenu();
  }

  const landingPage = document.getElementById('landingPageView');
  if (landingPage) landingPage.style.display = 'none';

  const bottomBar = document.getElementById('landingBottomBar');
  if (bottomBar) {
    bottomBar.classList.remove('is-visible');
    bottomBar.style.display = 'none';
  }

  const roomBottomBar = document.getElementById('roomBottomBar');
  if (roomBottomBar) {
    roomBottomBar.classList.add('is-hidden');
  }

  const rootShell = document.getElementById('phoneShell') || phoneShell;
  if (rootShell) {
    rootShell.classList.remove('has-landing-active');
    rootShell.classList.remove('app-entered');
  }

  const bgParallax = document.getElementById('parallaxBgStage');
  if (bgParallax) bgParallax.style.display = 'block';

  const appMain = document.getElementById('appMain');
  if (appMain) appMain.style.display = 'flex';

  const topHeader = document.querySelector('.top-header');
  if (topHeader) topHeader.style.display = 'none';

  document.querySelectorAll('#room-1 .stagger-item').forEach((el) => {
    el.classList.remove('is-visible');
  });

  if (openingOverlay) {
    openingOverlay.style.display = 'flex';
    openingOverlay.style.opacity = '1';
    openingOverlay.style.visibility = 'visible';
    openingOverlay.style.pointerEvents = 'auto';
    openingOverlay.classList.remove('is-entering-room');
    openingOverlay.setAttribute('aria-hidden', 'false');
    openingOverlay.setAttribute('data-stage', 'waiting');
  }

  if (openingCaption) {
    openingCaption.textContent = 'Setiap langkah jauh, selalu mencari jalan pulang…';
  }

  const btnOpenDoor = document.getElementById('btnOpenDoor');
  if (btnOpenDoor) {
    btnOpenDoor.classList.remove('is-hidden');
    btnOpenDoor.style.removeProperty('display');
    btnOpenDoor.style.removeProperty('opacity');
    btnOpenDoor.style.removeProperty('visibility');
  }
  const skipBtn = document.getElementById('skipOpeningBtn');
  if (skipBtn) {
    skipBtn.style.removeProperty('display');
  }

  openingSparks.start();
}

function startDoorOpeningSequence() {
  if (!openingOverlay) return;
  const currentStage = openingOverlay.getAttribute('data-stage');
  if (currentStage === 'spark' || currentStage === 'door-open' || openingOverlay.classList.contains('is-entering-room')) {
    return;
  }
  clearOpeningTimers();
  const btnOpenDoor = document.getElementById('btnOpenDoor');
  if (btnOpenDoor) {
    btnOpenDoor.classList.add('is-hidden');
  }

  // Stage 1 (Warm Seam Light & Golden Spark Burst)
  openingOverlay.setAttribute('data-stage', 'spark');
  openingCaption.textContent = 'Ada cahaya yang menunggu di balik pintu…';
  openingSparks.burst(openingSparks.width / 2, openingSparks.height * 0.49, 48, 1.15);

  // Stage 2 (Double doors swing open + spark cascade after 1000ms)
  openingTimers.push(
    setTimeout(() => {
      openingOverlay.setAttribute('data-stage', 'door-open');
      openingCaption.textContent = 'Selamat datang di The Park Townhouse…';
      openingSparks.burst(openingSparks.width / 2, openingSparks.height * 0.49, 64, 1.4);
    }, 1000)
  );

  // Stage 3 (Smoothly enter Room 01 after 2300ms)
  openingTimers.push(
    setTimeout(() => {
      finishOpening();
    }, 2300)
  );
}

function runAfterDelayOpening() {
  prepareOpeningStandby();
}

const skipOpeningBtn = document.getElementById('skipOpeningBtn');
if (skipOpeningBtn) {
  skipOpeningBtn.addEventListener('click', finishOpening);
}

const replayOpeningBtn = document.getElementById('replayOpeningBtn');
if (replayOpeningBtn) {
  replayOpeningBtn.addEventListener('click', () => {
    goToRoomImmediate(0);
    prepareOpeningStandby();
  });
}

const openDoorBtnEl = document.getElementById('btnOpenDoor');
if (openDoorBtnEl) {
  openDoorBtnEl.addEventListener('click', startDoorOpeningSequence);
}

if (openingOverlay) {
  const triggerOpening = (e) => {
    if (e && e.type === 'touchend') {
      e.preventDefault();
    }
    startDoorOpeningSequence();
  };
  openingOverlay.addEventListener('click', triggerOpening);
  openingOverlay.addEventListener('touchend', triggerOpening, { passive: false });
  openingOverlay.addEventListener('pointerup', triggerOpening);
  openingOverlay.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      startDoorOpeningSequence();
    }
  });
}

/* --------------------------------------------------------------------------
   FLOATING QUICK RETURN CONTROLLER (WELCOME SCREEN & TOUR NAVIGATION)
   -------------------------------------------------------------------------- */
const returnBtnEl = document.getElementById('floatingReturnBtn');
const returnMenuEl = document.getElementById('floatingReturnMenu');
const closeReturnMenuBtn = document.getElementById('closeReturnMenuBtn');
const btnReturnToWelcome = document.getElementById('btnReturnToWelcome');
const btnReturnToTour = document.getElementById('btnReturnToTour');

function toggleReturnMenu() {
  if (!returnMenuEl) return;
  const isOpen = returnMenuEl.classList.toggle('is-open');
  if (returnBtnEl) returnBtnEl.classList.toggle('is-active', isOpen);
  returnMenuEl.setAttribute('aria-hidden', String(!isOpen));
}

function closeReturnMenu() {
  if (!returnMenuEl) return;
  returnMenuEl.classList.remove('is-open');
  if (returnBtnEl) returnBtnEl.classList.remove('is-active');
  returnMenuEl.setAttribute('aria-hidden', 'true');
}

function returnToWelcomePage() {
  closeReturnMenu();
  const landingPage = document.getElementById('landingPageView');
  if (landingPage) landingPage.style.display = 'none';

  const bottomBar = document.getElementById('landingBottomBar');
  if (bottomBar) {
    bottomBar.classList.remove('is-visible');
    bottomBar.style.display = 'none';
  }

  const rootShell = document.getElementById('phoneShell');
  if (rootShell) {
    rootShell.classList.remove('has-landing-active');
    rootShell.classList.remove('app-entered');
  }

  const roomBottomBar = document.getElementById('roomBottomBar');
  if (roomBottomBar) {
    roomBottomBar.classList.add('is-hidden');
  }

  const bgParallax = document.getElementById('parallaxBgStage');
  if (bgParallax) bgParallax.style.display = 'block';

  const mainTour = document.getElementById('appMain');
  if (mainTour) mainTour.style.display = 'flex';

  const topHeader = document.querySelector('.top-header');
  if (topHeader) topHeader.style.display = 'flex';

  if (typeof closeQuickModal === 'function') closeQuickModal();
  if (typeof closeSavedConfigModal === 'function') closeSavedConfigModal();

  goToRoomImmediate(1);
  prepareOpeningStandby();

  const widget = document.getElementById('floatingReturnWidget');
  if (widget) widget.style.display = 'none';
}

function returnToTourRoom1() {
  closeReturnMenu();
  const landingPage = document.getElementById('landingPageView');
  if (landingPage) landingPage.style.display = 'none';

  const bottomBar = document.getElementById('landingBottomBar');
  if (bottomBar) {
    bottomBar.classList.remove('is-visible');
    bottomBar.style.display = 'none';
  }

  const rootShell = document.getElementById('phoneShell');
  if (rootShell) {
    rootShell.classList.remove('has-landing-active');
    rootShell.classList.add('app-entered');
  }

  const bgParallax = document.getElementById('parallaxBgStage');
  if (bgParallax) bgParallax.style.display = 'block';

  const mainTour = document.getElementById('appMain');
  if (mainTour) mainTour.style.display = 'flex';

  const topHeader = document.querySelector('.top-header');
  if (topHeader) topHeader.style.display = 'flex';

  if (typeof closeQuickModal === 'function') closeQuickModal();
  if (typeof closeSavedConfigModal === 'function') closeSavedConfigModal();

  if (openingOverlay) {
    openingOverlay.classList.add('is-entering-room');
    openingOverlay.setAttribute('aria-hidden', 'true');
    openingOverlay.style.display = 'none';
    openingOverlay.style.visibility = 'hidden';
  }

  goToRoomImmediate(1);
  revealRoomStagger(1);
  startHeroSparks();
  updateRoomBottomBarUI(1);

  const widget = document.getElementById('floatingReturnWidget');
  if (widget) {
    widget.style.display = 'none';
  }
}

if (returnBtnEl) {
  returnBtnEl.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleReturnMenu();
  });
}

if (closeReturnMenuBtn) {
  closeReturnMenuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    closeReturnMenu();
  });
}

if (returnMenuEl) {
  returnMenuEl.addEventListener('click', (e) => {
    e.stopPropagation();
  });
}

const btnReturnToBeranda = document.getElementById('btnReturnToBeranda');

function returnToBerandaPage() {
  closeReturnMenu();
  finishTourAndExit();
}

if (btnReturnToWelcome) {
  btnReturnToWelcome.addEventListener('click', returnToWelcomePage);
}

if (btnReturnToTour) {
  btnReturnToTour.addEventListener('click', returnToTourRoom1);
}

if (btnReturnToBeranda) {
  btnReturnToBeranda.addEventListener('click', returnToBerandaPage);
}

document.addEventListener('click', () => {
  closeReturnMenu();
});

/* --------------------------------------------------------------------------
   4. PARALLAX HOUSE BACKGROUND & LAYERED ROOM TRANSITIONS
   -------------------------------------------------------------------------- */
let unlockedKeunggulanCount = 3;

function animateKeunggulanCounter(targetCount, toastMessage = '') {
  const label = document.getElementById('cardsCountLabel');
  const pill = document.getElementById('openCardsModalBtn');
  if (!label) return;

  const startVal = unlockedKeunggulanCount;
  const endVal = Math.min(99, Math.max(1, targetCount));
  unlockedKeunggulanCount = endVal;

  if (pill) {
    pill.classList.remove('is-incrementing');
    void pill.offsetWidth;
    pill.classList.add('is-incrementing');
  }

  const duration = 600;
  const startTime = performance.now();

  function updateNumber(now) {
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / duration);
    const ease = 1 - Math.pow(1 - progress, 3);
    const currentVal = Math.round(startVal + (endVal - startVal) * ease);
    label.textContent = `${currentVal}/99`;

    if (progress < 1) {
      requestAnimationFrame(updateNumber);
    } else {
      label.textContent = `${endVal}/99`;
    }
  }

  requestAnimationFrame(updateNumber);

  if (toastMessage) {
    showKeunggulanToast(toastMessage, endVal);
  }
}

function showKeunggulanToast(message, totalCount) {
  let toast = document.getElementById('keunggulanFloatingToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'keunggulanFloatingToast';
    toast.className = 'keunggulan-floating-toast';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `
    <span class="toast-dot"></span>
    <span>${message}</span>
    <span class="toast-num">${totalCount}/99</span>
  `;

  toast.classList.add('is-visible');

  clearTimeout(toast._hideTimer);
  toast._hideTimer = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 2500);
}

function setKeunggulanCount(targetCount, toastReason = '') {
  const target = Math.min(99, Math.max(unlockedKeunggulanCount, targetCount));
  if (target > unlockedKeunggulanCount) {
    const diff = target - unlockedKeunggulanCount;
    animateKeunggulanCounter(target, `+${diff} Keunggulan (${toastReason})`);
  }
}

function updateKeunggulanProgress(roomNum) {
  if (roomNum === 0) {
    setKeunggulanCount(0, 'Refleksi Persona Buyer');
  } else if (roomNum === 1) {
    setKeunggulanCount(3, 'Prolog & Alamat');
  } else if (roomNum === 2) {
    setKeunggulanCount(12, 'Karakter 3 Klaster');
  } else if (roomNum === 3) {
    setKeunggulanCount(21, 'Akses Pusat Kota & Fasilitas Penting');
  } else if (roomNum === 4) {
    setKeunggulanCount(43, 'Desain Japandi & Tata Ruang 22 Poin');
    if (typeof syncRoom4FloorplanAndCustomizer === 'function') {
      syncRoom4FloorplanAndCustomizer();
    }
  } else if (roomNum === 5) {
    setKeunggulanCount(73, 'Clubhouse, Pool & Rekreasi');
  } else if (roomNum === 6) {
    setKeunggulanCount(90, '3 Opsi Skema Pembayaran & Legalitas');
  } else if (roomNum === 7) {
    setKeunggulanCount(99, 'Kawasan Penuh & 99 Keunggulan');
  }
}

function unlockCard(card) {
  if (card && card.id) {
    if (!collectedCards.some((c) => c.id === card.id)) {
      collectedCards.push(card);
    }
  }
}

function updateRoomBottomBarUI(roomNum) {
  const bar = document.getElementById('roomBottomBar');
  if (!bar) return;

  const opening = document.getElementById('openingOverlay');
  const isOpeningVisible = opening && opening.getAttribute('aria-hidden') !== 'true' && opening.style.display !== 'none';
  const landingPage = document.getElementById('landingPageView');
  const isLandingVisible = landingPage && landingPage.style.display !== 'none';
  const floatingKey = document.getElementById('floatingKeyOverlay');
  const isFloatingKey = floatingKey && floatingKey.style.display !== 'none';
  const closingOverlay = document.getElementById('doorClosingOverlay');
  const isClosing = closingOverlay && closingOverlay.style.display !== 'none';

  const targetRoom = (roomNum !== undefined && roomNum !== null) ? roomNum : (currentRoom !== undefined ? currentRoom : 2);
  const room4AwaitingSiteplan = targetRoom === 4 && !hasSelectedSiteplanLot;

  if (isOpeningVisible || isLandingVisible || isFloatingKey || isClosing || room4AwaitingSiteplan) {
    bar.classList.add('is-hidden');
    return;
  }

  bar.classList.remove('is-hidden');

  for (let i = 0; i <= 7; i++) {
    const pane = document.getElementById(`roomBarPane${i}`);
    if (pane) {
      pane.style.display = i === targetRoom ? 'flex' : 'none';
    }
  }

  // Update dynamic CSS variable --bottom-bar-h
  const h = bar.offsetHeight;
  if (h && h > 0) {
    document.documentElement.style.setProperty('--bottom-bar-h', `${h}px`);
  }
}

function initRoomBottomBarObserver() {
  const bar = document.getElementById('roomBottomBar');
  if (!bar || typeof ResizeObserver === 'undefined') return;
  const ro = new ResizeObserver((entries) => {
    for (const entry of entries) {
      const cr = entry.contentRect;
      const h = Math.round(entry.borderBoxSize ? entry.borderBoxSize[0].blockSize : cr.height);
      if (h > 0) {
        document.documentElement.style.setProperty('--bottom-bar-h', `${h}px`);
      }
    }
  });
  ro.observe(bar);
}

function updateBackgroundScene(roomNum) {
  phoneShell.setAttribute('data-active-room', String(roomNum));
  document.querySelectorAll('#parallaxBgStage .bg-scene-layer').forEach((layer) => {
    const sceneId = parseInt(layer.dataset.scene || '1', 10);
    layer.classList.toggle('is-active', sceneId === roomNum);
  });
  updateRoomBottomBarUI(roomNum);
}

function goToRoomImmediate(roomNum) {
  currentRoom = roomNum;
  const rootShell = document.getElementById('phoneShell') || phoneShell;
  if (rootShell) {
    rootShell.classList.remove('has-landing-active');
    rootShell.classList.add('app-entered');
  }
  const landingPage = document.getElementById('landingPageView');
  if (landingPage) landingPage.style.display = 'none';
  const bgParallax = document.getElementById('parallaxBgStage');
  if (bgParallax) bgParallax.style.display = 'block';
  const bottomBar = document.getElementById('landingBottomBar');
  if (bottomBar) {
    bottomBar.classList.remove('is-visible');
    bottomBar.style.display = 'none';
  }
  const mainTour = document.getElementById('appMain');
  if (mainTour) mainTour.style.display = 'flex';
  const topHeader = document.querySelector('.top-header');
  if (topHeader) topHeader.style.display = 'flex';

  updateBackgroundScene(roomNum);
  document.querySelectorAll('.room-section').forEach((sec) => {
    sec.classList.remove('is-active', 'is-exiting-up', 'is-exiting-down');
  });
  const target = document.getElementById(`room-${roomNum}`);
  if (target) {
    target.scrollTop = 0;
    target.classList.add('is-active');
    revealRoomStagger(roomNum);
  }
  if (roomNum === 3) {
    handleRoom3Enter();
  }
}

function triggerRoomNatureFX(roomNum) {
  if (roomNum === 2 || roomNum === 5) {
    natureFX.launchButterflies(4);
  } else if (roomNum === 3 || roomNum === 4 || roomNum === 6) {
    natureFX.launchLeaves(12);
  } else if (roomNum === 7) {
    natureFX.launchButterflies(3);
    natureFX.burstMotes(natureFX.width / 2, natureFX.height * 0.35, 26);
  }
}

function goToRoom(roomNum) {
  if (roomNum === currentRoom || isTransitioning) return;
  isTransitioning = true;

  const rootShell = document.getElementById('phoneShell') || phoneShell;
  if (rootShell) {
    rootShell.classList.remove('has-landing-active');
    rootShell.classList.add('app-entered');
  }
  const landingPage = document.getElementById('landingPageView');
  if (landingPage) landingPage.style.display = 'none';
  const bgParallax = document.getElementById('parallaxBgStage');
  if (bgParallax) bgParallax.style.display = 'block';
  const bottomBar = document.getElementById('landingBottomBar');
  if (bottomBar) {
    bottomBar.classList.remove('is-visible');
    bottomBar.style.display = 'none';
  }
  const mainTour = document.getElementById('appMain');
  if (mainTour) mainTour.style.display = 'flex';
  const topHeader = document.querySelector('.top-header');
  if (topHeader) topHeader.style.display = 'flex';

  const prevRoomEl = document.getElementById(`room-${currentRoom}`);
  const nextRoomEl = document.getElementById(`room-${roomNum}`);
  const goingForward = roomNum > currentRoom;

  // Room 03 -> 04 uses Fade-in from Center transition ("fade in dari tengah") with Light Bloom & Cinematic Blur
  if (roomNum === 4 && currentRoom === 3) {
    updateBackgroundScene(roomNum);
    triggerRoomNatureFX(roomNum);
    natureFX.burstMotes(natureFX.width / 2, natureFX.height * 0.48, 28);

    const bloomEl = document.getElementById('centerLightBloom');
    if (bloomEl) {
      bloomEl.classList.remove('is-blooming');
      void bloomEl.offsetWidth;
      bloomEl.classList.add('is-blooming');
    }

    if (prevRoomEl) {
      prevRoomEl.classList.remove('is-active');
      prevRoomEl.classList.add('is-exiting-fade');
    }

    setTimeout(() => {
      if (nextRoomEl) {
        nextRoomEl.scrollTop = 0;
        nextRoomEl.classList.remove('is-exiting-up', 'is-exiting-down', 'is-center-fade-in');
        void nextRoomEl.offsetWidth;
        nextRoomEl.classList.add('is-active', 'is-center-fade-in');
        revealRoomStagger(roomNum);
      }
      updateKeunggulanProgress(roomNum);
      currentRoom = roomNum;
    }, 120);

    setTimeout(() => {
      if (prevRoomEl) prevRoomEl.classList.remove('is-exiting-fade');
      if (nextRoomEl) nextRoomEl.classList.remove('is-center-fade-in');
      if (bloomEl) bloomEl.classList.remove('is-blooming');
      isTransitioning = false;
    }, 1300);
    return;
  }

  // Standard per-room custom CSS transition + Butterflies / Leaves
  updateBackgroundScene(roomNum);
  triggerRoomNatureFX(roomNum);

  if (prevRoomEl) {
    prevRoomEl.classList.remove('is-active');
    prevRoomEl.classList.add(goingForward ? 'is-exiting-up' : 'is-exiting-down');
  }

  if (nextRoomEl) {
    nextRoomEl.scrollTop = 0;
    nextRoomEl.classList.remove('is-exiting-up', 'is-exiting-down');
    nextRoomEl.classList.add('is-active');
    revealRoomStagger(roomNum);
  }

  updateKeunggulanProgress(roomNum);
  currentRoom = roomNum;
  if (roomNum === 3) {
    handleRoom3Enter();
  } else if (roomNum === 5) {
    updateFacilityView();
    startFacilityCarousel();
  } else if (roomNum === 6) {
    updatePaymentCalc();
    stopFacilityCarousel();
  } else {
    stopFacilityCarousel();
  }

  setTimeout(() => {
    if (prevRoomEl) {
      prevRoomEl.classList.remove('is-exiting-up', 'is-exiting-down');
    }
    isTransitioning = false;
  }, 1150);
}

function highlightRoute(routeId) {
  document.querySelectorAll('.map-route-line').forEach((line) => {
    line.classList.toggle('is-highlighted', line.id === routeId);
  });
}

/* ==========================================================================
   6 ADAPTIVE PERSONA HOOKS ENGINE & FAVORITE JOURNEY ROUTER
   ========================================================================== */
const PERSONA_HOOKS_CONFIG = {
  mudapro: {
    code: 'P1',
    name: 'Keluarga Muda Profesional',
    param: 'mudapro',
    aliases: ['p1', 'mudapro', 'keluarga', 'family'],
    heroTitle: 'Mulai mencicil rumah sendiri, sebelum si kecil masuk SD.',
    hookFirst: 'Bayar kontrak tiap tahun, atau mulai mencicil rumah sendiri?',
    pintuMasuk: 'Reels/TikTok "cicilan vs kontrak", WA Status',
    jalurFavorit: ['Kuis', 'Hitung', 'Rumah (Gold)', 'Bersama (kolam, mini golf)'],
    ruangDibukaLebihDulu: 'Hitung - Rumah Gold',
    momenAha: 'Cicilan Nagoya B.03 dibandingkan biaya kontrak',
    keberatanUtama: 'DP & KPR ditolak - simulasi DP, pra-cek KPR online, bank partner',
    kartuAwal: ['#21', '#22', '#28', '#38', '#46', '#91', '#93'],
    targetCluster: 'nagoya',
    targetUnitId: 'B.03',
    action: () => {
      selectPackageTier('gold');
    }
  },
  usaha: {
    code: 'P2',
    name: 'Pengusaha Lokal',
    param: 'usaha',
    aliases: ['p2', 'usaha', 'bisnis', 'business', 'umkm'],
    heroTitle: 'Koridor Sudirman, dua garasi dalam, big lot hingga 125 m².',
    hookFirst: 'Koridor Jenderal Sudirman. Dua garasi dalam. Big lot sampai 125 m².',
    pintuMasuk: 'Facebook, Google "rumah Jl. Sudirman Sukoharjo", referral',
    jalurFavorit: ['Peta', 'Rumah (Diamond, big lot)', 'Di balik dinding', 'Hitung cash'],
    ruangDibukaLebihDulu: 'Peta - Rumah Diamond',
    momenAha: 'Selisih cash keras vs pay later + spesifikasi teknis',
    keberatanUtama: 'Kredibilitas - legal vault, rekening PT, progres bertanggal',
    kartuAwal: ['#12', '#16', '#17', '#30', '#41', '#73', '#74', '#75', '#96'],
    targetCluster: 'osaka',
    targetUnitId: 'A.09',
    action: () => {
      selectPackageTier('diamond');
    }
  },
  profesional: {
    code: 'P3',
    name: 'Nakes & Akademisi',
    param: 'profesional',
    aliases: ['p3', 'profesional', 'nakes', 'dokter', 'akademisi', 'guru', 'dosen'],
    heroTitle: 'Dekat tempat kerja, pulang malam tetap tenang.',
    hookFirst: 'Pulang shift malam tetap tenang. One-gate RFID, CCTV 4K, satpam 24 jam.',
    pintuMasuk: 'Instagram, LinkedIn, QR presentasi di RS/kampus',
    jalurFavorit: ['Peta (waktu tempuh ke RSUD/Univet)', 'Keamanan', 'Rumah (kamar kerja)'],
    ruangDibukaLebihDulu: 'Peta - Keamanan',
    momenAha: 'Waktu tempuh 5–10 menit ke tempat kerja',
    keberatanUtama: 'Waktu survei - video call tour & kunjungan malam/akhir pekan',
    kartuAwal: ['#23', '#43', '#55', '#56', '#57', '#58', '#61', '#64', '#70'],
    targetCluster: 'nagoya',
    targetUnitId: 'B.04',
    action: () => {
      switchLandingTab('SitePlan');
      setTimeout(() => {
        const mapEl = document.getElementById('berandaLeafletMap') || document.getElementById('siteplanLeafletMap');
        if (mapEl) mapEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 150);
    }
  },
  perantau: {
    code: 'P4',
    name: 'Perantau / Pekerja Migran',
    param: 'perantau',
    aliases: ['p4', 'perantau', 'migran', 'diaspora'],
    heroTitle: 'Rumah di kampung halaman, bisa dilihat dari mana saja.',
    hookFirst: 'Lihat rumah di kampung halaman dari mana saja, hari ini juga.',
    pintuMasuk: 'Iklan Meta/TikTok luar kota & luar negeri, YouTube tour',
    jalurFavorit: ['Mode Perantau', 'tur 360°', 'Legal', 'Video call'],
    ruangDibukaLebihDulu: 'Mode Perantau - 360°',
    momenAha: 'Video call langsung dari lokasi + update progres bulanan',
    keberatanUtama: 'Takut penipuan - rekening resmi PT, verifikasi, kuasa keluarga',
    kartuAwal: ['#34', '#55', '#56', '#57', '#58', '#59', '#60', '#65', '#70', '#95', '#96', '#99'],
    targetCluster: 'tokyo',
    targetUnitId: 'B.03',
    action: () => {
      reopenStoryTour();
    }
  },
  upgrade: {
    code: 'P5',
    name: 'Upgrader & Pra-Pensiun',
    param: 'upgrade',
    aliases: ['p5', 'upgrade', 'pensiun', 'upgrader'],
    heroTitle: 'Lebih ringan dirawat, lebih banyak waktu untuk keluarga.',
    hookFirst: 'Rumah yang lebih ringan dirawat, dengan kolam dan gym di lingkungan sendiri.',
    pintuMasuk: 'Facebook, referral, QR di CFD/Gelora Merdeka',
    jalurFavorit: ['Bersama', 'Keamanan', 'Rumah', 'Layanan jual rumah lama'],
    ruangDibukaLebihDulu: 'Bersama - Layanan',
    momenAha: 'Concierge, teknis on-call, dekat Gelora Merdeka',
    keberatanUtama: 'Tangga 2 lantai & rumah lama - info denah, bantuan agen mitra',
    kartuAwal: ['#03', '#37', '#38', '#39', '#57', '#70', '#71', '#97'],
    targetCluster: 'nagoya',
    targetUnitId: 'A.05',
    action: () => {
      switchLandingTab('Fasilitas');
    }
  },
  hadiah: {
    code: 'P6',
    name: 'Orang Tua untuk Anak',
    param: 'hadiah',
    aliases: ['p6', 'hadiah', 'anak', 'gift'],
    heroTitle: 'Rumah pertama untuk putra-putri Anda.',
    hookFirst: 'Hadiah rumah pertama untuk putra-putri, dekat pusat kota.',
    pintuMasuk: 'WA, Facebook, jaringan bank prioritas',
    jalurFavorit: ['Rumah (entry 63/75)', 'Smart living', 'Hitung cash'],
    ruangDibukaLebihDulu: 'Rumah entry - Hitung cash',
    momenAha: 'Unit Rp650 juta dengan clubhouse tanpa membership terpisah',
    keberatanUtama: 'Atas nama siapa - FAQ legal; tanpa janji imbal hasil',
    kartuAwal: ['#10', '#14', '#45', '#64', '#65', '#66', '#67', '#68', '#69', '#91', '#98'],
    targetCluster: 'nagoya',
    targetUnitId: 'B.06',
    action: () => {
      openUnitDetail('nagoya', 'B.06');
    }
  }
};

/* ==========================================================================
   CERMIN PERSONA DATA & ADAPTIVE HOOK SYSTEM (RUANG CERMIN)
   ========================================================================== */
const PERSONA_TYPOGRAPHY = {
  p1: { scale: 1.04, lineHeight: 1.58, minBase: 10.5 },
  p2: { scale: 1.10, lineHeight: 1.64, minBase: 11.5 },
  p3: { scale: 1.08, lineHeight: 1.62, minBase: 11.0 },
  p4: { scale: 1.06, lineHeight: 1.60, minBase: 10.5 },
  p5: { scale: 1.18, lineHeight: 1.68, minBase: 12.0 },
  p6: { scale: 1.24, lineHeight: 1.72, minBase: 12.5 }
};
const PERSONA_FONT_ATTR = 'data-persona-hook';

let activePersonaTypographyScale = 1;
let activePersonaTypographyConf = { scale: 1 };
let personaInlineFontOriginals = new Map();
let personaInlineObserver = null;
let personaInlineRefreshTimer = 0;

function getPersonaTypography(key) {
  return key && PERSONA_TYPOGRAPHY[key] ? PERSONA_TYPOGRAPHY[key] : null;
}

function splitTopLevelSelectors(selectorText) {
  const parts = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < selectorText.length; i++) {
    const ch = selectorText[i];
    if (ch === '(' || ch === '[') depth++;
    else if (ch === ')' || ch === ']') depth--;
    else if (ch === ',' && depth === 0) {
      parts.push(selectorText.slice(start, i).trim());
      start = i + 1;
    }
  }
  parts.push(selectorText.slice(start).trim());
  return parts.filter(Boolean);
}

function prefixPersonaSelector(selector) {
  if (selector === ':root') return `html[${PERSONA_FONT_ATTR}]`;
  if (/^html(?![\w-])/i.test(selector)) return selector.replace(/^html/i, `html[${PERSONA_FONT_ATTR}]`);
  return `html[${PERSONA_FONT_ATTR}] ${selector}`;
}

function scalePxFontValue(value, conf) {
  const scale = conf.scale;
  // Floor plain px and clamp() px bounds so elderly personas never see sub-minBase text.
  const isPxOrClamp = /^\s*(?:-?\d*\.?\d+px|clamp\([^)]+\))\s*$/i.test(value);
  return value.replace(/(-?\d*\.?\d+)px/gi, (match, num) => {
    const n = parseFloat(num);
    if (!Number.isFinite(n)) return match;
    const base = isPxOrClamp && conf.minBase && n < conf.minBase ? conf.minBase : n;
    return `${Number((base * scale).toFixed(2))}px`;
  });
}

function buildPersonaFontRulesCss(rules, conf) {
  let css = '';
  Array.from(rules).forEach((rule) => {
    if (rule.type === CSSRule.STYLE_RULE) {
      const fontValue = rule.style.getPropertyValue('font-size');
      if (!fontValue) return;
      const scaled = scalePxFontValue(fontValue, conf);
      if (scaled === fontValue) return;
      const selectors = splitTopLevelSelectors(rule.selectorText)
        .filter((sel) => !/\.siteplan-lot-marker\b/i.test(sel))
        .map(prefixPersonaSelector)
        .join(', ');
      if (!selectors) return;
      css += `${selectors}{font-size:${scaled} !important;}`;
    } else if (rule.type === CSSRule.MEDIA_RULE) {
      const inner = buildPersonaFontRulesCss(rule.cssRules, conf);
      if (inner) css += `@media ${rule.conditionText}{${inner}}`;
    } else if (rule.type === CSSRule.SUPPORTS_RULE) {
      const inner = buildPersonaFontRulesCss(rule.cssRules, conf);
      if (inner) css += `@supports ${rule.conditionText}{${inner}}`;
    }
  });
  return css;
}

function buildPersonaFontStylesheet(conf) {
  let css = '';
  Array.from(document.styleSheets).forEach((sheet) => {
    if (/leaflet/i.test(sheet.href || '')) return;
    let rules = null;
    try { rules = sheet.cssRules; } catch (_) { rules = null; }
    if (rules) css += buildPersonaFontRulesCss(rules, conf);
  });
  return css;
}

function removePersonaFontStylesheet() {
  document.getElementById('personaFontStyle')?.remove();
}

function restorePersonaInlineFonts() {
  personaInlineFontOriginals.forEach((original, el) => {
    if (original.value) el.style.setProperty('font-size', original.value, original.priority);
    else el.style.removeProperty('font-size');
  });
  personaInlineFontOriginals.clear();
}

function recordInlineFont(el) {
  if (personaInlineFontOriginals.has(el)) return;
  personaInlineFontOriginals.set(el, {
    value: el.style.getPropertyValue('font-size'),
    priority: el.style.getPropertyPriority('font-size')
  });
}

function scaleInlineFontsIn(root) {
  if (!(activePersonaTypographyScale > 1) || !root) return;
  const nodes = [];
  if (root.nodeType === Node.ELEMENT_NODE && root.matches('[style*="font-size"]')) nodes.push(root);
  if (root.querySelectorAll) nodes.push(...root.querySelectorAll('[style*="font-size"]'));
  nodes.forEach((el) => {
    if (personaInlineFontOriginals.has(el)) return;
    const value = el.style.getPropertyValue('font-size');
    if (!value) return;
    recordInlineFont(el);
    el.style.setProperty('font-size', scalePxFontValue(value, activePersonaTypographyConf), 'important');
  });
}

function applyPersonaTypography(key) {
  const conf = getPersonaTypography(key);
  const scale = conf ? conf.scale : 1;
  const activeKey = conf ? key : 'default';
  const html = document.documentElement;
  html.dataset.personaHook = activeKey;
  if (document.body) document.body.dataset.personaHook = activeKey;
  activePersonaTypographyScale = scale;
  activePersonaTypographyConf = conf || { scale: 1 };

  removePersonaFontStylesheet();
  restorePersonaInlineFonts();
  if (document.body) {
    if (conf && conf.lineHeight) {
      document.body.style.setProperty('line-height', String(conf.lineHeight));
    } else {
      document.body.style.removeProperty('line-height');
    }
  }
  if (!(scale > 1) || !document.body) return;

  const bodyBase = parseFloat(getComputedStyle(document.body).fontSize) || 16;
  recordInlineFont(document.body);
  document.body.style.setProperty('font-size', `${Number((bodyBase * scale).toFixed(2))}px`, 'important');

  const styleEl = document.createElement('style');
  styleEl.id = 'personaFontStyle';
  styleEl.textContent = buildPersonaFontStylesheet(activePersonaTypographyConf);
  document.head.appendChild(styleEl);
  scaleInlineFontsIn(document.body);
}

function initPersonaTypographyObserver() {
  if (personaInlineObserver || !document.body) return;
  personaInlineObserver = new MutationObserver((mutations) => {
    if (activePersonaTypographyScale <= 1) return;
    const roots = [];
    mutations.forEach((m) => {
      if (m.target.closest && m.target.closest('.leaflet-container')) return;
      m.addedNodes.forEach((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) roots.push(node);
      });
    });
    if (!roots.length) return;
    clearTimeout(personaInlineRefreshTimer);
    personaInlineRefreshTimer = setTimeout(() => {
      roots.forEach(scaleInlineFontsIn);
    }, 60);
  });
  personaInlineObserver.observe(document.body, { childList: true, subtree: true });
}


const CERMIN_PERSONA_DATA = {
  p1: {
    code: 'P1',
    key: 'p1',
    param: 'keluarga',
    aliases: ['p1', 'keluarga', 'mudapro', 'family'],
    hookParamDisplay: '/?keluarga',
    title: '## P1 Keluarga muda profesional',
    badge: 'P1 · KELUARGA MUDA PROFESIONAL',
    heroJudul: 'Mulai mencicil rumah sendiri, sebelum si kecil masuk SD.',
    pintuMasuk: 'Reels/TikTok "cicilan vs kontrak", WA Status',
    hookPertama: '"Bayar kontrak tiap tahun, atau mulai mencicil rumah sendiri?"',
    jalurFavorit: 'Kuis - Hitung - Rumah (Gold) - Bersama (kolam, mini golf)',
    momenAha: 'Cicilan Nagoya B.03 dibandingkan biaya kontrak',
    keberatanUtama: 'DP & KPR ditolak - simulasi DP, pra-cek KPR online, bank partner',
    unitName: 'Nagoya B.03 · Gold LB 75 m²',
    unitDesc: 'Mulai Rp 650 Juta (Cicilan Rp 4,8 Jt/bln) · 3 Kamar Hangat, Garasi Dalam & Akses Kolam Renang',
    unitCluster: 'nagoya',
    unitId: 'B.03',
    visualTag: 'P1 · Keluarga Muda'
  },
  p2: {
    code: 'P2',
    key: 'p2',
    param: 'usaha',
    aliases: ['p2', 'usaha', 'bisnis', 'business', 'umkm'],
    hookParamDisplay: '/?usaha',
    title: '## P2 Pengusaha lokal',
    badge: 'P2 · PENGUSAHA LOKAL',
    heroJudul: 'Koridor Sudirman, dua garasi dalam, big lot hingga 125 m².',
    pintuMasuk: 'Facebook, Google "rumah Jl. Sudirman Sukoharjo", referral',
    hookPertama: '"Koridor Jenderal Sudirman. Dua garasi dalam. Big lot sampai 125 m²."',
    jalurFavorit: 'Peta - Rumah (Diamond, big lot) - Di balik dinding - Hitung cash',
    momenAha: 'Selisih cash keras vs pay later + spesifikasi teknis',
    keberatanUtama: 'Kredibilitas - legal vault, rekening PT, progres bertanggal',
    unitName: 'Osaka A.09 / Tokyo A.01 · Diamond Big Lot (LB 110 m² / LT 125 m²)',
    unitDesc: 'Mulai Rp 1,15 M (Diskon Cash s.d Rp 80 Jt) · 4 KT, 3 KM & 2 Garasi Dalam',
    unitCluster: 'osaka',
    unitId: 'A.09',
    visualTag: 'P2 · Pengusaha Lokal'
  },
  p3: {
    code: 'P3',
    key: 'p3',
    param: 'profesional',
    aliases: ['p3', 'profesional', 'nakes', 'akademisi', 'dokter', 'guru', 'dosen'],
    hookParamDisplay: '/?profesional',
    title: '## P3 Nakes & akademisi',
    badge: 'P3 · NAKES & AKADEMISI',
    heroJudul: 'Dekat tempat kerja, pulang malam tetap tenang.',
    pintuMasuk: 'Instagram, LinkedIn, QR presentasi di RS/kampus',
    hookPertama: '"Pulang shift malam tetap tenang. One-gate RFID, CCTV 4K, satpam 24 jam."',
    jalurFavorit: 'Peta (waktu tempuh ke RSUD/Univet) - Keamanan - Rumah (kamar kerja)',
    momenAha: 'Waktu tempuh 5–10 menit ke tempat kerja',
    keberatanUtama: 'Waktu survei - video call tour & kunjungan malam/akhir pekan',
    unitName: 'Nagoya B.04 · Gold Worksuite (LB 75 m²)',
    unitDesc: 'Mulai Rp 699 Juta · 5–10 Menit ke RSUD Ir. Soekarno / Univet, One-Gate RFID 4K',
    unitCluster: 'nagoya',
    unitId: 'B.04',
    visualTag: 'P3 · Nakes & Akademisi'
  },
  p4: {
    code: 'P4',
    key: 'p4',
    param: 'perantau',
    aliases: ['p4', 'perantau', 'migran', 'diaspora'],
    hookParamDisplay: '/?perantau',
    title: '## P4 Perantau / pekerja migran',
    badge: 'P4 · PERANTAU / PEKERJA MIGRAN',
    heroJudul: 'Rumah di kampung halaman, bisa dilihat dari mana saja.',
    pintuMasuk: 'Iklan Meta/TikTok luar kota & luar negeri, YouTube tour',
    hookPertama: '"Lihat rumah di kampung halaman dari mana saja, hari ini juga."',
    jalurFavorit: 'Mode Perantau - tur 360° - Legal - Video call',
    momenAha: 'Video call langsung dari lokasi + update progres bulanan',
    keberatanUtama: 'Takut penipuan - rekening resmi PT, verifikasi, kuasa keluarga',
    unitName: 'Tokyo B.03 · Japandi Enclave (LB 80 m²)',
    unitDesc: 'Mulai Rp 775 Juta · Tur 360° Realtime & Rekening Escrow Resmi Bank Mandiri',
    unitCluster: 'tokyo',
    unitId: 'B.03',
    visualTag: 'P4 · Perantau & Migran'
  },
  p5: {
    code: 'P5',
    key: 'p5',
    param: 'upgrade',
    aliases: ['p5', 'upgrade', 'pensiun', 'upgrader'],
    hookParamDisplay: '/?upgrade',
    title: '## P5 Upgrader & pra-pensiun',
    badge: 'P5 · UPGRADER & PRA-PENSIUN',
    heroJudul: 'Lebih ringan dirawat, lebih banyak waktu untuk keluarga.',
    pintuMasuk: 'Facebook, referral, QR di CFD/Gelora Merdeka',
    hookPertama: '"Rumah yang lebih ringan dirawat, dengan kolam dan gym di lingkungan sendiri."',
    jalurFavorit: 'Bersama - Keamanan - Rumah - Layanan jual rumah lama',
    momenAha: 'Concierge, teknisi on-call, dekat Gelora Merdeka',
    keberatanUtama: 'Tangga 2 lantai & rumah lama - info denah, bantuan agen mitra',
    unitName: 'Osaka C.02 · Elderly Friendly (LB 95 m²)',
    unitDesc: 'Mulai Rp 890 Juta · Kamar Tidur Utama Lantai 1 Zero-Step, 3 Menit Gelora Merdeka',
    unitCluster: 'osaka',
    unitId: 'A.05',
    visualTag: 'P5 · Upgrader'
  },
  p6: {
    code: 'P6',
    key: 'p6',
    param: 'hadiah',
    aliases: ['p6', 'hadiah', 'anak', 'gift'],
    hookParamDisplay: '/?hadiah',
    title: '## P6 Orang tua untuk anak',
    badge: 'P6 · ORANG TUA UNTUK ANAK',
    heroJudul: 'Rumah pertama untuk putra-putri Anda.',
    pintuMasuk: 'WA, Facebook, jaringan bank prioritas',
    hookPertama: '"Hadiah rumah pertama untuk putra-putri, dekat pusat kota."',
    jalurFavorit: 'Rumah (entry 63/75) - Smart living - Hitung cash',
    momenAha: 'Unit Rp650 juta dengan clubhouse tanpa membership terpisah',
    keberatanUtama: 'Atas nama siapa - FAQ legal; tanpa janji imbal hasil',
    unitName: 'Nagoya B.06 · Entry T60/72',
    unitDesc: 'Mulai Rp 650 Juta · SHM Langsung Atas Nama Anak, Bebas Membership Clubhouse',
    unitCluster: 'nagoya',
    unitId: 'B.06',
    visualTag: 'P6 · Hadiah Anak'
  }
};

let activeCerminPersonaKey = 'default';
let activePersonaHookKey = null;

function resolveCerminPersonaKey(input) {
  if (!input) return null;
  const raw = String(input).toLowerCase().trim().replace(/^[?&=#]+/, '');
  if (raw === 'default') return 'default';
  for (const [key, conf] of Object.entries(CERMIN_PERSONA_DATA)) {
    if (key === raw || conf.code.toLowerCase() === raw || conf.param === raw || conf.aliases.includes(raw)) {
      return key;
    }
  }
  return null;
}

function resolvePersonaKey(input) {
  return resolveCerminPersonaKey(input);
}

function detectPersonaFromUrl() {
  const search = window.location.search || '';
  if (!search) return null;
  const params = new URLSearchParams(search);

  // 1. Explicit query parameter: ?p=... or ?persona=... or ?hook=...
  const explicit = params.get('p') || params.get('persona') || params.get('hook');
  if (explicit) {
    const res = resolveCerminPersonaKey(explicit);
    if (res) return res;
  }

  // 2. Standalone flag query parameters: ?keluarga, ?mudapro, ?usaha, ?profesional, ?perantau, ?upgrade, ?hadiah
  for (const [key, conf] of Object.entries(CERMIN_PERSONA_DATA)) {
    if (params.has(key)) return key;
    if (params.has(conf.param)) return key;
    for (const alias of conf.aliases) {
      if (params.has(alias)) return key;
    }
  }

  // 3. Fallback raw search scan
  const rawClean = search.toLowerCase();
  for (const [key, conf] of Object.entries(CERMIN_PERSONA_DATA)) {
    if (rawClean.includes(key) || rawClean.includes(conf.param)) return key;
    for (const alias of conf.aliases) {
      if (rawClean.includes(alias)) return key;
    }
  }

  return null;
}

function switchCerminPersona(keyInput, updateUrl = true) {
  const defaultQuizBlock = document.getElementById('cerminDefaultQuizBlock');
  if (defaultQuizBlock) defaultQuizBlock.style.display = 'block'; // Always visible

  const frameQuoteEl = document.getElementById('cerminFrameQuote');
  const frameHeadlineEl = document.getElementById('cerminFrameHeadline');
  const visualSubEl = document.getElementById('cerminVisualSub');

  // Mode Default Kuis (Tanpa hook / kembali ke kuis awal)
  if (keyInput === 'default' || !keyInput) {
    activeCerminPersonaKey = 'default';
    applyPersonaTypography(null);
    document.querySelectorAll('#cerminPersonaTabs .cermin-ptab').forEach((tab) => {
      tab.classList.toggle('is-active', tab.getAttribute('data-persona') === 'default');
    });
    if (frameQuoteEl) {
      frameQuoteEl.hidden = true;
      frameQuoteEl.textContent = '';
    }
    if (frameHeadlineEl) {
      frameHeadlineEl.hidden = true;
      frameHeadlineEl.textContent = '';
    }

    if (visualSubEl) visualSubEl.textContent = '60 detik';

    if (updateUrl && window.history && window.history.replaceState) {
      window.history.replaceState({}, '', window.location.pathname);
    }
    return;
  }

  const key = resolveCerminPersonaKey(keyInput) || 'p1';
  activeCerminPersonaKey = key;
  applyPersonaTypography(key);
  const data = CERMIN_PERSONA_DATA[key];
  if (!data) return;

  // Hook dan headline persona tampil di frame gambar; judul kuis tetap di kartu.
  if (frameQuoteEl) {
    frameQuoteEl.textContent = data.hookPertama || '';
    frameQuoteEl.hidden = !data.hookPertama;
  }

  if (frameHeadlineEl) {
    frameHeadlineEl.textContent = data.heroJudul || '';
    frameHeadlineEl.hidden = !data.heroJudul;
  }

  // 3. Update Tab Pills
  document.querySelectorAll('#cerminPersonaTabs .cermin-ptab').forEach((tab) => {
    tab.classList.toggle('is-active', tab.getAttribute('data-persona') === key);
  });

  // 5. Update URL if requested
  if (updateUrl && window.history && window.history.replaceState) {
    const newUrl = window.location.pathname + '?' + data.param;
    window.history.replaceState({ cerminPersona: key }, '', newUrl);
  }
}

function cpcExplorePersonaUnit() {
  const data = CERMIN_PERSONA_DATA[activeCerminPersonaKey] || CERMIN_PERSONA_DATA.p1;
  if (data && data.unitCluster && data.unitId) {
    if (typeof openUnitDetail === 'function') {
      openUnitDetail(data.unitCluster, data.unitId);
    } else {
      goToRoom(4);
    }
  } else {
    goToRoom(4);
  }
}

function toggleCerminQuizAccordion() {
  const collapse = document.getElementById('cerminQuizCollapse');
  const btn = document.getElementById('btnToggleCerminQuiz');
  if (collapse) {
    const isClosed = collapse.classList.contains('is-collapsed');
    if (isClosed) {
      collapse.classList.remove('is-collapsed');
      if (btn) btn.innerHTML = '<span>Sembunyikan kuis ritme pagi &uarr;</span>';
    } else {
      collapse.classList.add('is-collapsed');
      if (btn) btn.innerHTML = '<span>Atau telusuri opsi kuis ritme pagi &darr;</span>';
    }
  }
}

function resetToDefaultBeranda() {
  activePersonaHookKey = null;
  applyPersonaTypography(null);
  const hookSection = document.getElementById('berandaPersonaHookSection');
  if (hookSection) {
    hookSection.style.setProperty('display', 'none', 'important');
  }
  const hookCard = document.getElementById('berandaPersonaHookCard');
  if (hookCard) {
    hookCard.style.setProperty('display', 'none', 'important');
  }

  // Restore original Hero Title
  const heroTitle = document.getElementById('topPhotoTitle');
  if (heroTitle) {
    heroTitle.innerHTML = `
      <span class="title-line-1" id="topPhotoTitleLine1">Ada Rumah</span>
      <span class="title-line-2" id="topPhotoTitleLine2">Ada Rasa Pulang</span>
    `;
  }
  const heroEyebrow = document.getElementById('topPhotoEyebrow');
  if (heroEyebrow) {
    heroEyebrow.textContent = 'THE PARK TOWNHOUSE';
  }
  const heroSub = document.getElementById('topPhotoSub');
  if (heroSub) {
    heroSub.textContent = 'Ruang teduh untuk meletakkan lelah & merayakan tawa keluarga.';
  }
  const heroCaption = document.getElementById('topVideoCaption');
  if (heroCaption) {
    heroCaption.textContent = 'Kawasan hunian dua lantai diapit keteduhan alam dan kemudahan koridor Sukoharjo.';
  }

  window.currentPersonaInitialCards = null;
}

function switchPersonaUrl(key) {
  if (window.history && window.history.pushState) {
    const newUrl = window.location.pathname + '?' + key;
    window.history.pushState({ persona: key }, '', newUrl);
  }
  switchCerminPersona(key, false);
}

function exitPersonaMode() {
  if (window.history && window.history.pushState) {
    window.history.pushState({}, '', window.location.pathname);
  }
  resetToDefaultBeranda();
}

window.addEventListener('popstate', () => {
  checkUrlPersonaParam();
});

function applyPersonaHook(keyInput, autoScroll = false) {
  const key = resolvePersonaKey(keyInput);
  if (!key) {
    resetToDefaultBeranda();
    return;
  }
  activePersonaHookKey = key;
  switchCerminPersona(key, false);
}

function applySuratInitialCards(cardsArray) {
  if (!cardsArray || !Array.isArray(cardsArray)) return;
  const normalizedNums = cardsArray.map(c => c.replace('#', '').trim().padStart(2, '0'));
  window.currentPersonaInitialCards = normalizedNums;

  if (typeof SURAT_THEMES !== 'undefined' && SURAT_THEMES.length > 0) {
    const firstNum = normalizedNums[0];
    const targetIdx = SURAT_THEMES.findIndex(t => t.points && t.points.some(p => p.num.padStart(2, '0') === firstNum));
    if (targetIdx !== -1) {
      currentSuratThemeIdx = targetIdx;
    }
  }
}

function checkUrlPersonaParam() {
  const detected = detectPersonaFromUrl();
  if (detected) {
    activePersonaHookKey = detected;
    switchCerminPersona(detected, false);
    return true;
  }
  switchCerminPersona('default', false);
  resetToDefaultBeranda();
  return false;
}

function selectRhythm(btn, unitKey, unitLabel) {
  document.querySelectorAll('#quizOptions .quiz-option-btn').forEach((b) => {
    b.classList.remove('is-selected');
  });
  document.querySelectorAll('#quizOptions .quiz-item').forEach((item) => {
    item.classList.remove('is-open');
  });

  btn.classList.add('is-selected');
  const parentItem = btn.closest('.quiz-item');
  if (parentItem) {
    parentItem.classList.add('is-open');
  }

  selectedRhythm = unitLabel;
  unlockCard({ id: 12, title: `Rekomendasi Ritme: ${unitLabel}`, room: 'Ruang Cermin' });

  const matchingTab = document.querySelector(`.unit-tab-btn[onclick*="${unitKey}"]`);
  if (matchingTab) {
    selectHouseUnit(unitKey, matchingTab);
  }
}

function selectHouseUnit(unitKey, btn) {
  const unit = HOUSE_UNITS[unitKey];
  if (!unit) return;
  if (selectedLotCluster !== unitKey) {
    selectedLotId = null;
    selectedLotCluster = unitKey;
  }
  selectedUnitKey = unitKey;

  document.querySelectorAll('.unit-tab-btn').forEach((b) => b.classList.remove('is-active'));
  if (btn) btn.classList.add('is-active');

  const img = document.getElementById('houseVisualImg');
  if (img) {
    img.style.opacity = '0.4';
    setTimeout(() => {
      img.src = unit.img;
      img.style.opacity = '1';
    }, 140);
  }

  // Update 360 panorama background image to match selected unit interior
  const panoTrack = document.getElementById('panoramaTrack');
  if (panoTrack) {
    panoTrack.style.backgroundImage = `url('${unit.img}')`;
  }

  // Update Room 4 background house layer
  const scene4 = document.querySelector('.bg-scene-layer[data-scene="4"]');
  if (scene4) {
    scene4.style.backgroundImage = `url('${unit.img}')`;
  }

  const tagEl = document.getElementById('houseVisualTag');
  if (tagEl) tagEl.textContent = unit.tag;
  const priceEl = document.getElementById('houseVisualPrice');
  if (priceEl) priceEl.textContent = unit.priceText;
  const headlineEl = document.getElementById('houseVisualHeadline');
  if (headlineEl) headlineEl.textContent = unit.headline;
  const descEl = document.getElementById('houseVisualDesc');
  if (descEl) descEl.textContent = unit.desc;
  const areaEl = document.getElementById('specArea');
  if (areaEl) areaEl.textContent = unit.area;
  const bedsEl = document.getElementById('specBeds');
  if (bedsEl) bedsEl.textContent = unit.beds;
  const specLotEl = document.getElementById('specLot');
  if (specLotEl) specLotEl.textContent = unit.lot;

  const calcThumb = document.getElementById('calcUnitThumb');
  if (calcThumb) {
    calcThumb.src = unit.img;
    resetRoomMediaZoom(calcThumb);
  }
  const calcName = document.getElementById('calcUnitName');
  if (calcName) calcName.textContent = unit.name;

  // Render site plan corresponding to cluster
  renderSitePlan(unitKey);

  // Sync denah selector & initialize Denahku Studio
  const lbMap = { nagoya: 75, tokyo: 80, osaka: 110 };
  const targetLb = lbMap[unitKey] || 75;
  if (typeof switchDenahkuBuildingSize === 'function') {
    switchDenahkuBuildingSize(targetLb, 'room4DenahkuStudioContainer');
  }

  updateCalc();
}

/* --------------------------------------------------------------------------
   SITE PLAN DATA & INTERACTIVE KAVLING SELECTION
   -------------------------------------------------------------------------- */
const SITEPLAN_DATA = {
  tokyo: {
    title: 'Tokyo',
    shmText: 'Dalam proses pecah sertifikat',
    tagSub: 'Zen Garden · Tokyo Road 5 m · kavling terbesar 125 m²',
    areaSub: 'Cluster Tokyo · 1013 m²',
    img: 'assets/drive/siteplan_cluster_1row.webp?v=20261203_clean',
    stats: {
      kavling: '7 unit',
      prasarana: '279 m²',
      sarana: '50 m²',
      rth: '60 m²'
    },
    lots: [
      { id: 'B.1', name: 'Tokyo B.1', type: 'Tokyo Platinum (LB 95)', area: '90 m²', price: 'Rp 960 Juta', status: 'Tersedia · Hook Gate', x: 36.8, y: 23.0, w: 21.0, h: 13.5, rot: 5.8, isPink: true },
      { id: 'B.2', name: 'Tokyo B.2', type: 'Tokyo Platinum (LB 95)', area: '90 m²', price: 'Rp 940 Juta', status: 'Tersedia', x: 34.4, y: 36.6, w: 21.0, h: 13.0, rot: 5.8 },
      { id: 'B.3', name: 'Tokyo B.3', type: 'Tokyo Gold (LB 60/75)', area: '93 m²', price: 'Rp 775 Juta', status: 'Tersedia · Hook 93 m²', x: 33.0, y: 53.5, w: 20.6, h: 23.2, poly: [[22.6, 42.5], [43.2, 43.7], [39.5, 65.5], [22.3, 47.0]] },
      { id: 'B.4', name: 'Tokyo B.4', type: 'Tokyo Platinum (LB 95)', area: '90 m²', price: 'Rp 960 Juta', status: 'Tersedia · Depan Pos', x: 66.8, y: 34.6, w: 18.0, h: 13.5, rot: 5.8 },
      { id: 'B.5', name: 'Tokyo B.5', type: 'Tokyo Platinum (LB 95)', area: '90 m²', price: 'Rp 940 Juta', status: 'Tersedia', x: 64.3, y: 48.6, w: 18.0, h: 13.5, rot: 5.8 },
      { id: 'B.6', name: 'Tokyo B.6', type: 'Tokyo Platinum (LB 70/95)', area: '90 m²', price: 'Rp 850 Juta', status: 'Tersedia · Favorit', x: 61.6, y: 62.3, w: 18.0, h: 13.3, rot: 5.8 },
      { id: 'B.7', name: 'Tokyo B.7', type: 'Tokyo Diamond (LB 95/110)', area: '125 m²', price: 'Rp 1,09 Milyar', status: 'Tersedia · Terbesar 125 m²', x: 59.0, y: 79.0, w: 20.2, h: 21.7, poly: [[51.6, 68.3], [69.0, 70.0], [63.8, 90.0], [48.8, 81.8]] }
    ]
  },
  nagoya: {
    title: 'Nagoya',
    shmText: 'SHM sudah pecah sempurna (Nagoya)',
    tagSub: '100 m dari Stadion · Nagoya Road 7 M · Clubhouse',
    areaSub: 'Cluster Nagoya · 2392 m²',
    img: 'assets/drive/siteplan-nagoya.jpg?v=20261203_whatsapp2',
    stats: {
      kavling: '15 unit',
      prasarana: '832,30 m²',
      sarana: '254,25 m²',
      rth: '119,60 m²'
    },
    lots: [
      { compact: true, id: 'A.01', markerLabel: 'A.01', name: 'Nagoya A.01', type: 'Nagoya Gold (LB 60)', area: '88 m²', price: 'Rp 650 Juta', status: 'Tersedia · Hook Gate', x: 9.96, y: 32.6, w: 4.85, h: 36.5 },
      { compact: true, id: 'A.02', markerLabel: 'A.02', name: 'Nagoya A.02', type: 'Nagoya Platinum (LB 95)', area: '88 m²', price: 'Rp 925 Juta', status: 'Tersedia', x: 14.98, y: 32.6, w: 5.05, h: 36.5 },
      { compact: true, id: 'A.03', markerLabel: 'A.03', name: 'Nagoya A.03', type: 'Nagoya Platinum (LB 95)', area: '88 m²', price: 'Rp 910 Juta', status: 'Tersedia', x: 20.01, y: 32.6, w: 4.85, h: 36.5 },
      { compact: true, id: 'A.04', markerLabel: 'A.04', name: 'Nagoya A.04', type: 'Nagoya Platinum (LB 95)', area: '88 m²', price: 'Rp 890 Juta', status: 'Tersedia', x: 24.95, y: 32.6, w: 4.90, h: 36.5 },
      { compact: true, id: 'A.05', markerLabel: 'A.05', name: 'Nagoya A.05', type: 'Nagoya Gold (LB 70/95)', area: '88 m²', price: 'Rp 800 Juta', status: 'Tersedia', x: 29.91, y: 32.6, w: 4.88, h: 36.5 },
      { compact: true, id: 'A.06', markerLabel: 'A.06', name: 'Nagoya A.06', type: 'Nagoya Gold (LB 70/95)', area: '88 m²', price: 'Rp 800 Juta', status: 'Tersedia', x: 34.84, y: 32.6, w: 4.88, h: 36.5 },
      { compact: true, id: 'A.07', markerLabel: 'A.07', name: 'Nagoya A.07', type: 'Nagoya Platinum (LB 95)', area: '88 m²', price: 'Rp 890 Juta', status: 'Tersedia', x: 39.79, y: 32.6, w: 4.90, h: 36.5 },
      { compact: true, id: 'A.08', markerLabel: 'A.08', name: 'Nagoya A.08', type: 'Nagoya Platinum (LB 95)', area: '88 m²', price: 'Rp 920 Juta', status: 'Tersedia', x: 44.78, y: 32.6, w: 4.94, h: 36.5 },
      { compact: true, id: 'A.09', markerLabel: 'A.09', name: 'Nagoya A.09', type: 'Nagoya Platinum (LB 95)', area: '88 m²', price: 'Rp 935 Juta', status: 'Tersedia · Hook Kolam', x: 49.88, y: 32.6, w: 5.10, h: 36.5 },
      { compact: true, id: 'B.02', markerLabel: 'B.02', name: 'Nagoya B.02', type: 'Nagoya Gold (LB 75)', area: '63 m²', price: 'Rp 650 Juta', status: 'Tersedia · Dekat Kolam', x: 69.28, y: 32.6, w: 5.05, h: 36.5 },
      { compact: true, id: 'B.03', markerLabel: 'B.03', name: 'Nagoya B.03', type: 'Nagoya Gold (LB 75)', area: '63 m²', price: 'Rp 650 Juta', status: 'Tersedia', x: 74.25, y: 32.6, w: 4.78, h: 36.5 },
      { compact: true, id: 'B.04', markerLabel: 'B.04', name: 'Nagoya B.04', type: 'Nagoya Gold (LB 75)', area: '63 m²', price: 'Rp 650 Juta', status: 'Tersedia · Entry', x: 79.08, y: 32.6, w: 4.80, h: 36.5 },
      { compact: true, id: 'B.05', markerLabel: 'B.05', name: 'Nagoya B.05', type: 'Nagoya Diamond (LB 80/110)', area: '99 m²', price: 'Rp 925 Juta', status: 'Tersedia · Hook 99 m²', x: 84.22, y: 32.6, w: 5.38, h: 36.5 },
      { compact: true, id: 'B.06', markerLabel: 'B.06', name: 'Nagoya B.06', type: 'Nagoya Diamond (LB 110)', area: '99 m²', price: 'Rp 1,045 Milyar', status: 'Tersedia · 99 m²', x: 89.76, y: 32.6, w: 5.55, h: 36.5 },
      { compact: true, id: 'B.07', markerLabel: 'B.07', name: 'Nagoya B.07', type: 'Nagoya Diamond (LB 110)', area: '99 m²', price: 'Rp 1,095 Milyar', status: 'Tersedia · Hook 99 m²', x: 95.28, y: 32.6, w: 5.35, h: 36.5 }
    ]
  },
  osaka: {
    title: 'Osaka',
    shmText: 'Dalam proses pecah sertifikat',
    tagSub: 'Boulevard 6 m terlebar · Avenue Plaza · 9 Unit',
    areaSub: 'Cluster Osaka · 1312 m²',
    img: 'assets/drive/siteplan_osaka_clean.webp?v=20261203_clean',
    stats: {
      kavling: '9 unit',
      prasarana: '336 m²',
      sarana: '49 m²',
      rth: '75 m²'
    },
    lots: [
      { id: 'A.1', name: 'Osaka A.1', type: 'Osaka Platinum (LB 95)', area: '90 m²', price: 'Rp 960 Juta', status: 'Tersedia · Hook Gate', x: 28.35, y: 69.5, w: 18.2, h: 13.8, rot: 4.3, isPink: true },
      { id: 'A.2', name: 'Osaka A.2', type: 'Osaka Platinum (LB 95)', area: '90 m²', price: 'Rp 930 Juta', status: 'Tersedia', x: 30.05, y: 55.7, w: 18.2, h: 13.5, rot: 4.3, isPink: true },
      { id: 'A.3', name: 'Osaka A.3', type: 'Osaka Platinum (LB 70/95)', area: '90 m²', price: 'Rp 840 Juta', status: 'Tersedia', x: 31.75, y: 42.0, w: 18.2, h: 13.5, rot: 4.3, isPink: true },
      { id: 'A.4', name: 'Osaka A.4', type: 'Osaka Platinum (LB 95)', area: '90 m²', price: 'Rp 930 Juta', status: 'Tersedia', x: 33.45, y: 28.2, w: 18.2, h: 13.5, rot: 4.3, isPink: true },
      { id: 'A.5', name: 'Osaka A.5', type: 'Osaka Platinum (LB 95)', area: '90 m²', price: 'Rp 960 Juta', status: 'Tersedia · Ujung Cul-de-sac', x: 35.05, y: 14.9, w: 18.2, h: 12.6, rot: 4.3, isPink: true },
      { id: 'A.6', name: 'Osaka A.6', type: 'Osaka Platinum (LB 95)', area: '100 m²', price: 'Rp 1,025 Milyar', status: 'Tersedia · Ujung Timur', x: 66.4, y: 15.4, w: 19.6, h: 13.3, rot: 4.3 },
      { id: 'A.7', name: 'Osaka A.7', type: 'Osaka Platinum (LB 70/95)', area: '100 m²', price: 'Rp 905 Juta', status: 'Tersedia', x: 64.7, y: 29.5, w: 19.6, h: 14.3, rot: 4.3 },
      { id: 'A.8', name: 'Osaka A.8', type: 'Osaka Diamond (LB 80/110)', area: '110 m²', price: 'Rp 1,005 Milyar', status: 'Tersedia · Hook', x: 62.8, y: 45.0, w: 19.6, h: 16.0, rot: 4.3 },
      { id: 'A.9', name: 'Osaka A.9', type: 'Osaka Diamond (LB 110)', area: '110 m²', price: 'Rp 1,15 Milyar', status: 'Tersedia · Hook Gate', x: 60.7, y: 61.8, w: 19.6, h: 16.8, rot: 4.3 }
    ]
  }
};

let currentClusterKey = 'nagoya';
let selectedLotId = null;
let selectedLotCluster = 'nagoya';
let hasSelectedSiteplanLot = false;
let hasSavedRoomCustomization = false;

const SITEPLAN_ZOOM_NODES = {
  siteplanMapContainer: { stage: 'siteplanZoomStage', viewport: 'siteplanZoomViewport' },
  pageSiteplanMapContainer: { stage: 'pageSiteplanZoomStage', viewport: 'pageSiteplanZoomViewport' }
};
const siteplanZoomLevels = { siteplanMapContainer: 1, pageSiteplanMapContainer: 1 };
const siteplanZoomEnabled = { siteplanMapContainer: false, pageSiteplanMapContainer: false };
const siteplanZoomRafs = { siteplanMapContainer: 0, pageSiteplanMapContainer: 0 };

function applySiteplanZoom(mapId, level, anchorClientX, focusPoint) {
  const nodes = SITEPLAN_ZOOM_NODES[mapId];
  if (!nodes) return;
  const stage = document.getElementById(nodes.stage);
  const viewport = document.getElementById(nodes.viewport);
  if (!stage || !viewport) return;
  const nextLevel = Math.max(1, Math.min(2.5, Number(level) || 1));
  const hasFocusPoint = !!(focusPoint
    && Number.isFinite(Number(focusPoint.x))
    && Number.isFinite(Number(focusPoint.y)));
  const previousWidth = Math.max(1, stage.getBoundingClientRect().width || stage.scrollWidth);
  const viewportRect = viewport.getBoundingClientRect();
  const anchorX = typeof anchorClientX === 'number'
    ? Math.max(0, Math.min(viewport.clientWidth, anchorClientX - viewportRect.left))
    : viewport.clientWidth / 2;
  const anchorRatio = (viewport.scrollLeft + anchorX) / previousWidth;
  if (nextLevel <= 1) {
    viewport.classList.remove('is-lot-focused');
  } else if (hasFocusPoint) {
    viewport.classList.add('is-lot-focused');
  }
  siteplanZoomLevels[mapId] = nextLevel;
  stage.style.width = `${Math.round(nextLevel * 100)}%`;
  if (siteplanZoomRafs[mapId]) cancelAnimationFrame(siteplanZoomRafs[mapId]);
  siteplanZoomRafs[mapId] = requestAnimationFrame(() => {
    siteplanZoomRafs[mapId] = 0;
    if (nextLevel <= 1) {
      viewport.scrollLeft = 0;
      viewport.scrollTop = 0;
      return;
    }
    const stageRect = stage.getBoundingClientRect();
    const nextWidth = stageRect.width || stage.scrollWidth;
    if (hasFocusPoint) {
      const nextHeight = stageRect.height || stage.scrollHeight;
      const focusX = nextWidth * (Math.max(0, Math.min(100, Number(focusPoint.x))) / 100);
      const focusY = nextHeight * (Math.max(0, Math.min(100, Number(focusPoint.y))) / 100);
      const maxLeft = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
      const maxTop = Math.max(0, viewport.scrollHeight - viewport.clientHeight);
      const left = Math.max(0, Math.min(maxLeft, focusX - viewport.clientWidth / 2));
      const top = Math.max(0, Math.min(maxTop, focusY - viewport.clientHeight / 2));
      viewport.scrollTo({ left, top, behavior: 'smooth' });
      return;
    }
    viewport.scrollLeft = Math.max(0, anchorRatio * nextWidth - anchorX);
  });
}

function focusSiteplanLotOnMap(mapId, lot) {
  if (!lot) return;
  const lotWidth = Number(lot.w) || 0;
  const focusLevel = lotWidth > 0 && lotWidth < 8 ? 2.3 : 1.55;
  applySiteplanZoom(mapId, focusLevel, undefined, { x: lot.x, y: lot.y });
}

function scrollSiteplanMapIntoView(mapId) {
  const nodes = SITEPLAN_ZOOM_NODES[mapId];
  if (!nodes) return;
  const viewport = document.getElementById(nodes.viewport);
  const panel = document.getElementById('panelSitePlan');
  if (!viewport || !panel) return;
  const header = panel.querySelector('.siteplan-navbar-header');
  const headerRect = header ? header.getBoundingClientRect() : null;
  const viewportRect = viewport.getBoundingClientRect();
  const panelTop = panel.getBoundingClientRect().top;
  const reservedTop = headerRect && headerRect.height > 0 ? Math.max(panelTop, headerRect.bottom) : panelTop;
  const delta = viewportRect.top - (reservedTop + 12);
  if (Math.abs(delta) < 2) return;
  if (/(auto|scroll)/.test(getComputedStyle(panel).overflowY)) {
    panel.scrollTo({ top: Math.max(0, panel.scrollTop + delta), behavior: 'smooth' });
  } else {
    viewport.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function syncSiteplanZoomForCluster(mapId, clusterKey) {
  const nodes = SITEPLAN_ZOOM_NODES[mapId];
  if (!nodes) return;
  const isNagoya = (clusterKey || 'nagoya') === 'nagoya';
  siteplanZoomEnabled[mapId] = isNagoya;
  applySiteplanZoom(mapId, isNagoya ? siteplanZoomLevels[mapId] : 1);
}

function initSiteplanZoomGestures(mapId) {
  const nodes = SITEPLAN_ZOOM_NODES[mapId];
  if (!nodes) return;
  const viewport = document.getElementById(nodes.viewport);
  if (!viewport || viewport.dataset.siteplanZoomReady === '1') return;
  viewport.dataset.siteplanZoomReady = '1';

  viewport.addEventListener('wheel', (event) => {
    if (!siteplanZoomEnabled[mapId] || event.shiftKey) return;
    if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
    const current = siteplanZoomLevels[mapId] || 1;
    const next = Math.max(1, Math.min(2.5, current * (event.deltaY < 0 ? 1.12 : 1 / 1.12)));
    if (Math.abs(next - current) < 0.001) return;
    event.preventDefault();
    applySiteplanZoom(mapId, next, event.clientX);
  }, { passive: false });

  let pinchState = null;
  let suppressLotClickUntil = 0;

  viewport.addEventListener('touchstart', (event) => {
    if (!siteplanZoomEnabled[mapId] || event.touches.length !== 2) return;
    const [a, b] = event.touches;
    pinchState = {
      distance: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) || 1,
      zoom: siteplanZoomLevels[mapId] || 1,
      anchorX: (a.clientX + b.clientX) / 2
    };
  }, { passive: true });

  viewport.addEventListener('touchmove', (event) => {
    if (!pinchState || event.touches.length !== 2) return;
    event.preventDefault();
    const [a, b] = event.touches;
    const distance = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) || 1;
    applySiteplanZoom(mapId, pinchState.zoom * (distance / pinchState.distance), pinchState.anchorX);
  }, { passive: false });

  viewport.addEventListener('touchend', (event) => {
    if (!pinchState) return;
    suppressLotClickUntil = Date.now() + 450;
    if (event.touches.length < 2) pinchState = null;
  }, { passive: true });

  viewport.addEventListener('click', (event) => {
    if (Date.now() >= suppressLotClickUntil) return;
    event.preventDefault();
    event.stopPropagation();
  }, true);
}

initSiteplanZoomGestures('siteplanMapContainer');
initSiteplanZoomGestures('pageSiteplanMapContainer');

function siteplanStatusClass(status) {
  const s = String(status || '').toLowerCase();
  if (s.includes('booking') || s.includes('booked')) return 'is-status-booking';
  if (s.includes('terjual') || s.includes('sold')) return 'is-status-terjual';
  return 'is-status-tersedia';
}

function isLotLockedStatus(status) {
  const cls = siteplanStatusClass(status);
  return cls === 'is-status-booking' || cls === 'is-status-terjual';
}

function getSiteplanLot(clusterKey, lotId) {
  const data = SITEPLAN_DATA[clusterKey] || SITEPLAN_DATA.nagoya;
  return data.lots.find((l) => l.id === lotId) || null;
}

function getSiteplanLotRenderMeta(lot) {
  if (Array.isArray(lot.poly) && lot.poly.length >= 3) {
    let minX = 100, maxX = 0, minY = 100, maxY = 0;
    for (let i = 0; i < lot.poly.length; i += 1) {
      const [px, py] = lot.poly[i];
      if (px < minX) minX = px;
      if (px > maxX) maxX = px;
      if (py < minY) minY = py;
      if (py > maxY) maxY = py;
    }
    const bw = Math.max(1, maxX - minX);
    const bh = Math.max(1, maxY - minY);
    const cx = minX + bw / 2;
    const cy = minY + bh / 2;
    const clipPts = lot.poly.map(([px, py]) => `${((px - minX) / bw * 100).toFixed(2)}% ${((py - minY) / bh * 100).toFixed(2)}%`).join(', ');
    const svgPts = lot.poly.map(([px, py]) => `${((px - minX) / bw * 100).toFixed(2)},${((py - minY) / bh * 100).toFixed(2)}`).join(' ');
    return {
      extraClass: 'is-poly-lot',
      style: `left: ${cx.toFixed(2)}%; top: ${cy.toFixed(2)}%; width: ${bw.toFixed(2)}%; height: ${bh.toFixed(2)}%; --lot-rot: 0deg; clip-path: polygon(${clipPts}); -webkit-clip-path: polygon(${clipPts});`,
      outlineHtml: `<svg class="lot-poly-outline" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polygon points="${svgPts}" /></svg>`
    };
  }
  const sizeStyle = (lot.w && lot.h) ? `width: ${lot.w}%; height: ${lot.h}%;` : '';
  const rot = Number(lot.rot) || 0;
  return {
    extraClass: '',
    style: `left: ${lot.x}%; top: ${lot.y}%; ${sizeStyle} --lot-rot: ${rot}deg;`,
    outlineHtml: ''
  };
}

function showAppToast(message, duration = 2600) {
  const toast = document.getElementById('appToast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-show');
  clearTimeout(showAppToast._timer);
  showAppToast._timer = setTimeout(() => toast.classList.remove('is-show'), duration);
}

function notifyLotLocked(lot) {
  const statusLabel = lot.status && lot.status.startsWith('Tersedia') ? 'Tersedia' : lot.status;
  showAppToast(`Kavling ${lot.id} sedang ${statusLabel}. Pilih kavling berstatus Tersedia.`);
}

function scrollToRoom4Section(sectionId) {
  const room4 = document.getElementById('room-4');
  const target = document.getElementById(sectionId);
  if (!room4 || !target) return;

  const targetTop = target.offsetTop - 14;
  room4.scrollTo({ top: targetTop, behavior: 'smooth' });

  target.classList.remove('is-section-focused');
  void target.offsetWidth;
  target.classList.add('is-section-focused');
  setTimeout(() => target.classList.remove('is-section-focused'), 1000);
}

function checkUnlockProgress() {
  const nextBtn = document.getElementById('btnNextToRoom5');
  const lockedHint = document.getElementById('navHintLocked');
  const siteplanCard = document.getElementById('siteplanCard');
  const lockCurtain = document.getElementById('siteplanLockCurtain');

  // Site Plan is positioned above customizer (interactive by default)
  if (siteplanCard) siteplanCard.classList.remove('step-locked-blur');
  if (lockCurtain) lockCurtain.classList.add('is-unlocked');

  const roomBottomBar = document.getElementById('roomBottomBar');
  if (roomBottomBar && currentRoom === 4) {
    if (hasSelectedSiteplanLot) {
      updateRoomBottomBarUI(4);
    } else {
      roomBottomBar.classList.add('is-hidden');
    }
  }

  const hideNextBtn = () => {
    if (!nextBtn) return;
    nextBtn.classList.add('is-hidden');
    nextBtn.classList.remove('is-unlocked');
  };

  if (hasSelectedSiteplanLot && hasSavedRoomCustomization) {
    if (nextBtn) {
      nextBtn.classList.remove('is-hidden');
      nextBtn.classList.add('is-unlocked');
    }
    if (lockedHint) {
      lockedHint.classList.add('is-hidden');
    }
  } else if (hasSelectedSiteplanLot && !hasSavedRoomCustomization) {
    hideNextBtn();
    if (lockedHint) {
      lockedHint.classList.remove('is-hidden');
      lockedHint.innerHTML = '<span>Kavling terkonfirmasi! Gulir ke bawah &amp; tekan "Simpan Desain Ruangan" untuk membuka tombol lanjut.</span>';
    }
  } else if (!hasSelectedSiteplanLot && hasSavedRoomCustomization) {
    hideNextBtn();
    if (lockedHint) {
      lockedHint.classList.remove('is-hidden');
      lockedHint.innerHTML = '<span>Kustomisasi ruangan tersimpan! Tekan "Konfirmasi &amp; Simpan Kavling" di Site Plan atas untuk membuka tombol lanjut.</span>';
    }
  } else {
    hideNextBtn();
    if (lockedHint) {
      lockedHint.classList.remove('is-hidden');
      lockedHint.innerHTML = '<span>Tekan "Konfirmasi &amp; Simpan Kavling" lalu "Simpan Desain Ruangan" untuk membuka tombol lanjut.</span>';
    }
  }
}

function renderSitePlan(clusterKey) {
  currentClusterKey = clusterKey;
  const data = SITEPLAN_DATA[clusterKey] || SITEPLAN_DATA.nagoya;

  const titleEl = document.getElementById('siteplanClusterTitle');
  const shmEl = document.getElementById('siteplanShmBadge');
  const tagEl = document.getElementById('siteplanTagSub');
  const areaEl = document.getElementById('siteplanAreaSub');
  const imgEl = document.getElementById('siteplanImg');

  if (titleEl) titleEl.textContent = data.title;
  if (shmEl) shmEl.textContent = data.shmText;
  if (tagEl) tagEl.textContent = data.tagSub;
  if (areaEl) areaEl.textContent = data.areaSub;
  if (imgEl) imgEl.src = data.img;

  const statKavling = document.getElementById('statKavlingVal');
  const statPrasarana = document.getElementById('statPrasaranaVal');
  const statSarana = document.getElementById('statSaranaVal');
  const statRth = document.getElementById('statRthVal');

  if (statKavling) statKavling.textContent = data.stats.kavling;
  if (statPrasarana) statPrasarana.textContent = data.stats.prasarana;
  if (statSarana) statSarana.textContent = data.stats.sarana;
  if (statRth) statRth.textContent = data.stats.rth;

  const overlay = document.getElementById('siteplanLotsOverlay');
  const hasPkgFilter = !!currentSelectedPackageTier;
  if (overlay) {
    overlay.innerHTML = data.lots.map((lot) => {
      const isPink = !!lot.isPink;
      const isMatch = isLotMatchingPackage(clusterKey, lot.id, currentSelectedPackageTier);
      const isDimmed = hasPkgFilter && !isMatch;
      const isLocked = isLotLockedStatus(lot.status);
      const statusClass = siteplanStatusClass(lot.status);
      const matchClass = hasPkgFilter ? (isMatch ? 'is-pkg-match' : 'is-pkg-dimmed') : '';
      const meta = getSiteplanLotRenderMeta(lot);
      const lotTitle = isDimmed
        ? `Kavling ${lot.id} di luar paket aktif`
        : (isLocked ? `Kavling ${lot.name} sedang ${lot.status}` : `Pilih Kavling ${lot.name} (${lot.status})`);
      return `
        <button class="siteplan-lot-marker ${isPink ? 'is-pink-lot' : ''} ${lot.compact ? 'is-compact-lot' : ''} ${meta.extraClass} ${statusClass} ${isLocked ? 'is-status-locked' : ''} ${matchClass}" style="${meta.style}" onclick="selectKavlingLot('${lot.id}')" type="button" ${isDimmed ? 'disabled aria-disabled="true"' : ''} data-lot-id="${lot.id}" title="${lotTitle}">
          ${meta.outlineHtml}
          <span class="marker-id">${lot.markerLabel || lot.id}</span>
          ${lot.area && !lot.compact ? `<span class="marker-sub">${lot.area}</span>` : ''}
        </button>
      `;
    }).join('');
  }

  const pillsRow = document.getElementById('kavlingPillsRow');
  if (pillsRow) {
    pillsRow.innerHTML = data.lots.map((lot) => {
      const isMatch = isLotMatchingPackage(clusterKey, lot.id, currentSelectedPackageTier);
      const isDimmed = hasPkgFilter && !isMatch;
      const isLocked = isLotLockedStatus(lot.status);
      const statusClass = siteplanStatusClass(lot.status);
      const matchClass = hasPkgFilter ? (isMatch ? 'is-pkg-match' : 'is-pkg-dimmed') : '';
      return `
      <button class="kavling-pill-btn ${statusClass} ${isLocked ? 'is-status-locked' : ''} ${matchClass}" data-lot-id="${lot.id}" onclick="selectKavlingLot('${lot.id}')" type="button" ${isDimmed ? 'disabled aria-disabled="true"' : ''} title="${isDimmed ? `Kavling ${lot.id} di luar paket aktif` : `Kavling ${lot.id} · ${lot.status}`}">
        ${lot.markerLabel || lot.id} · ${lot.area}
      </button>
    `;
    }).join('');
  }

  if (data.lots.length > 0) {
    const keepLot = selectedLotId
      ? data.lots.find(l => l.id === selectedLotId && isLotMatchingPackage(clusterKey, l.id, currentSelectedPackageTier))
      : null;
    if (keepLot) {
      selectKavlingLot(keepLot.id, false);
    } else {
      const firstMatch = data.lots.find(l => isLotMatchingPackage(clusterKey, l.id, currentSelectedPackageTier) && !isLotLockedStatus(l.status));
      selectKavlingLot((firstMatch || data.lots[0]).id, false);
    }
  }

  syncSiteplanZoomForCluster('siteplanMapContainer', clusterKey);
}

function selectKavlingLot(lotId, isUserClick = true) {
  if (isUserClick) {
    const clickedLot = getSiteplanLot(currentClusterKey || 'nagoya', lotId);
    if (clickedLot && isLotLockedStatus(clickedLot.status)) {
      notifyLotLocked(clickedLot);
      return;
    }
  }
  if (isUserClick && currentSelectedPackageTier && !isLotMatchingPackage(currentClusterKey || 'nagoya', lotId, currentSelectedPackageTier)) {
    const cfg = PACKAGE_TIER_CONFIG[currentSelectedPackageTier] || PACKAGE_TIER_CONFIG.gold;
    const pkgName = cfg.name.replace(/^paket\s+/i, '');
    showAppToast(`Kavling ${lotId} di luar Paket ${pkgName}. Pilih kavling yang sesuai paket.`);
    return;
  }
  selectedLotId = lotId;
  selectedLotCluster = currentClusterKey || 'nagoya';
  const data = SITEPLAN_DATA[currentClusterKey] || SITEPLAN_DATA.nagoya;
  const lot = data.lots.find((l) => l.id === lotId) || data.lots[0];
  if (!lot) return;

  document.querySelectorAll('.siteplan-lot-marker').forEach((m) => {
    const mId = m.getAttribute('data-lot-id') || m.querySelector('.marker-id')?.textContent.trim() || m.textContent.trim();
    m.classList.toggle('is-active', mId === lot.id);
  });

  document.querySelectorAll('.kavling-pill-btn').forEach((p) => {
    p.classList.toggle('is-active', p.dataset.lotId === lot.id);
  });

  const title = document.getElementById('kavlingTitle');
  const status = document.getElementById('kavlingStatusBadge');
  const area = document.getElementById('kavlingAreaVal');
  const type = document.getElementById('kavlingTypeVal');
  const price = document.getElementById('kavlingPriceVal');

  if (title) title.textContent = lot.name;
  if (status) {
    const statusClass = siteplanStatusClass(lot.status);
    const isAvailable = statusClass === 'is-status-tersedia';
    const isBooking = statusClass === 'is-status-booking';
    status.textContent = lot.status;
    status.style.color = isAvailable ? '#81c784' : isBooking ? '#ffb74d' : '#ef9a9a';
    status.style.background = isAvailable ? 'rgba(46, 125, 50, 0.25)' : isBooking ? 'rgba(255, 183, 77, 0.2)' : 'rgba(198, 40, 40, 0.22)';
  }
  if (area) area.textContent = lot.area;
  if (type) type.textContent = lot.type;
  if (price) price.textContent = lot.price;

  const btnText = document.getElementById('btnSaveSiteplanText');
  if (btnText) {
    btnText.textContent = `Konfirmasi & Simpan Kavling ${lot.id}`;
  }
  updatePaymentCalc();
}

/* --------------------------------------------------------------------------
   360° INTERIOR PANORAMA VIEWER (Interactive Drag & Continuous Idle Pan)
   -------------------------------------------------------------------------- */
let panoramaOffset = 0;
let isPanning360 = false;
let startX360 = 0;
let lastInteractionTime = Date.now();
let isAutoSpinning = false;

function updatePanoDegreeUI() {
  const badge = document.getElementById('panoAngleBadge');
  if (badge) {
    badge.textContent = 'Sudut pandang 360 derajat';
  }
}

function setPanoramaAngle(angleDeg, btnEl) {
  const track = document.getElementById('panoramaTrack');
  if (!track) return;
  panoramaOffset = (angleDeg / 360) * 1200;
  track.style.backgroundPosition = `${panoramaOffset}px center`;
  updatePanoDegreeUI();
  document.querySelectorAll('.pano-angle-chip').forEach((b) => b.classList.remove('is-active'));
  if (btnEl) btnEl.classList.add('is-active');
  lastInteractionTime = Date.now();
}

function rotatePanorama(delta) {
  const track = document.getElementById('panoramaTrack');
  if (!track) return;
  panoramaOffset += delta;
  track.style.backgroundPosition = `${panoramaOffset}px center`;
  updatePanoDegreeUI();
  lastInteractionTime = Date.now();
}

function setup360Viewer() {
  const frame = document.getElementById('house360Frame');
  const track = document.getElementById('panoramaTrack');
  if (!frame || !track) return;

  const onPointerDown = (clientX) => {
    isPanning360 = true;
    startX360 = clientX;
    lastInteractionTime = Date.now();
    frame.style.cursor = 'grabbing';
  };

  const onPointerMove = (clientX) => {
    if (!isPanning360) return;
    const deltaX = clientX - startX360;
    startX360 = clientX;
    panoramaOffset += deltaX * 0.85;
    track.style.backgroundPosition = `${panoramaOffset}px center`;
    updatePanoDegreeUI();
    lastInteractionTime = Date.now();
  };

  const onPointerUp = () => {
    if (!isPanning360) return;
    isPanning360 = false;
    lastInteractionTime = Date.now();
    frame.style.cursor = 'grab';
  };

  frame.addEventListener('mousedown', (e) => onPointerDown(e.clientX));
  window.addEventListener('mousemove', (e) => onPointerMove(e.clientX));
  window.addEventListener('mouseup', onPointerUp);

  frame.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) onPointerDown(e.touches[0].clientX);
  }, { passive: true });

  window.addEventListener('touchmove', (e) => {
    if (isPanning360 && e.touches.length === 1) {
      onPointerMove(e.touches[0].clientX);
    }
  }, { passive: true });

  window.addEventListener('touchend', onPointerUp);

  if (!isAutoSpinning) {
    isAutoSpinning = true;
    const autoSpinTick = () => {
      if (!isPanning360 && currentRoom === 4 && Date.now() - lastInteractionTime > 1800) {
        panoramaOffset += 0.35;
        track.style.backgroundPosition = `${panoramaOffset}px center`;
        updatePanoDegreeUI();
      }
      requestAnimationFrame(autoSpinTick);
    };
    requestAnimationFrame(autoSpinTick);
  }
}

/* --------------------------------------------------------------------------
   ROOM CUSTOMIZER & DENAH INTERIOR LOGIC
   -------------------------------------------------------------------------- */
let selectedDenahType = '60';

/* --------------------------------------------------------------------------
   ROOM QUANTITY CUSTOMIZER STATE & LOGIC
   -------------------------------------------------------------------------- */
const roomQuantities = {
  beds: 3,
  baths: 2,
  living: 1,
  kitchen: 1,
  carport: 1,
  garden: 1
};

const ROOM_QTY_LIMITS = {
  beds: { min: 2, max: 5 },
  baths: { min: 1, max: 4 },
  living: { min: 1, max: 3 },
  kitchen: { min: 1, max: 2 },
  carport: { min: 1, max: 3 },
  garden: { min: 0, max: 2 }
};

function adjustRoomQty(type, delta) {
  const limits = ROOM_QTY_LIMITS[type];
  if (!limits) return;
  const current = (typeof roomQuantities[type] === 'number') ? roomQuantities[type] : limits.min;
  const nextVal = Math.max(limits.min, Math.min(limits.max, current + delta));
  roomQuantities[type] = nextVal;

  updateRoomQtyUI();
  saveCurrentConfigToStorage();
}

function updateRoomQtyUI() {
  Object.keys(ROOM_QTY_LIMITS).forEach((type) => {
    const limits = ROOM_QTY_LIMITS[type];
    const val = roomQuantities[type] !== undefined ? roomQuantities[type] : limits.min;
    const cap = type.charAt(0).toUpperCase() + type.slice(1);
    const valEl = document.getElementById(`qty${cap}Val`);
    if (valEl) valEl.textContent = val;

    const minusBtn = document.getElementById(`btnMinus${cap}`);
    const plusBtn = document.getElementById(`btnPlus${cap}`);
    if (minusBtn) minusBtn.disabled = (val <= limits.min);
    if (plusBtn) plusBtn.disabled = (val >= limits.max);
  });

  const bedsText = document.getElementById('denahBedsText');
  if (bedsText) {
    bedsText.textContent = `${roomQuantities.beds} Kamar`;
  }

  const r1 = document.getElementById('roomName1');
  const r2 = document.getElementById('roomName2');
  const r3 = document.getElementById('roomName3');
  const rGarden = document.getElementById('roomNameGarden');

  if (r1) r1.value = `${roomQuantities.beds} Kamar Tidur`;
  if (r2) r2.value = `${roomQuantities.baths} Kamar Mandi`;
  if (r3) r3.value = `${roomQuantities.living} Ruang Tamu & Keluarga`;
  if (rGarden) rGarden.value = roomQuantities.garden > 0 ? `${roomQuantities.garden} Taman Terbuka` : 'Tanpa Taman Belakang';

  const roomsListEl = document.getElementById('savedRoomsList');
  if (roomsListEl) {
    roomsListEl.innerHTML = `
      <li>Kamar Tidur: <strong>${roomQuantities.beds} Kamar</strong></li>
      <li>Kamar Mandi: <strong>${roomQuantities.baths} Kamar</strong></li>
      <li>Ruang Tamu &amp; Keluarga: <strong>${roomQuantities.living} Ruang</strong></li>
      <li>Dapur: <strong>${roomQuantities.kitchen} Area</strong></li>
      <li>Carport Mobil: <strong>${roomQuantities.carport} Mobil</strong></li>
      <li>Taman Terbuka: <strong>${roomQuantities.garden} Area</strong></li>
    `;
  }
}

/* --------------------------------------------------------------------------
   FLOORPLAN INTERACTIVE PUZZLE ROOM STUDIO
   -------------------------------------------------------------------------- */
const PUZZLE_ROOM_DATA = {
  garden: {
    slotName: 'Ruang Terbuka Belakang (Lt. 1)',
    dim: '3,5 x 1,0 m',
    options: [
      { key: 'zen', name: 'Taman Kering Zen & BBQ', shortName: 'Taman Zen', icon: '', desc: 'Batu koral putih, bambu air & area BBQ' },
      { key: 'laundry', name: 'Laundry & Drying Area', shortName: 'Laundry Area', icon: '', desc: 'Mesin cuci tersembunyi & jemuran kanopi' },
      { key: 'koi', name: 'Kolam Koi & Dinding Air', shortName: 'Kolam Koi', icon: '', desc: 'Gemericik air menyejukkan ruang tengah' },
      { key: 'patio', name: 'Outdoor Coffee Patio', shortName: 'Patio Kopi', icon: '', desc: 'Sudut santai semi-outdoor ngopi sore' }
    ]
  },
  kamar1: {
    slotName: 'Ruangan 01 (Lt. 1)',
    dim: '2,5 x 2,6 m',
    options: [
      { key: 'master', name: 'Kamar Tidur Utama', shortName: 'Kamar Utama', icon: '', desc: 'Master bedroom lantai dasar mudah diakses' },
      { key: 'office', name: 'Studio Kerja / WFH', shortName: 'Studio WFH', icon: '', desc: 'Ruang kerja privat kedap suara & rak buku' },
      { key: 'elder', name: 'Kamar Orang Tua / Lansia', shortName: 'Kamar Lansia', icon: '', desc: 'Akses datar tanpa tangga, dekat sanitair' },
      { key: 'atelier', name: 'Atelier / Galeri Seni', shortName: 'Atelier Seni', icon: '', desc: 'Studio hobi, melukis & workshop mandiri' }
    ]
  },
  living: {
    slotName: 'Ruang Tamu & Keluarga (Lt. 1)',
    dim: '3,5 x 3,6 m',
    options: [
      { key: 'openliving', name: 'Living Room Lapang', shortName: 'Living Room', icon: '', desc: 'Sofa 3-seater & backdrop kisi kayu Japandi' },
      { key: 'kitchenisland', name: 'Kitchen Island & Bar', shortName: 'Island Kitchen', icon: '', desc: 'Dapur terbuka terintegrasi meja makan' },
      { key: 'tatami', name: 'Family Tatami Lounge', shortName: 'Tatami Lounge', icon: '', desc: 'Ruang santai lesehan empuk khas Jepang' }
    ]
  },
  carport: {
    slotName: 'Carport & Halaman Depan',
    dim: '6,0 x 2,9 m',
    options: [
      { key: 'car2', name: 'Carport 2', shortName: '2 Mobil', icon: '', desc: 'Kapasitas 2 kendaraan keluarga berdampingan' },
      { key: 'car1garden', name: 'Carport 1 Mobil + Taman', shortName: '1 Mobil + Taman', icon: '', desc: 'Parkir 1 mobil dengan taman Tabebuya lebih luas' },
      { key: 'carhobby', name: 'Carport + Workshop Sepeda', shortName: 'Workshop Hobi', icon: '', desc: 'Parkir mobil ditambah rak display sepeda/hobi' }
    ]
  },
  kamar3: {
    slotName: 'Ruangan 03 (Lt. 2 Belakang)',
    dim: '3,5 x 2,0 m',
    options: [
      { key: 'guest', name: 'Kamar Tidur Tamu', shortName: 'Kamar Tamu', icon: '', desc: 'Kamar tidur tamu nyaman dengan view taman' },
      { key: 'cinema', name: 'Home Cinema & Gaming', shortName: 'Home Cinema', icon: '', desc: 'Akustik empuk & smart ambient lighting' },
      { key: 'library', name: 'Perpustakaan Privat', shortName: 'Library', icon: '', desc: 'Rak buku penuh dinding & kursi baca santai' },
      { key: 'prayer', name: 'Mushola & Kontemplasi', shortName: 'Mushola Doa', icon: '', desc: 'Arah kiblat presisi & suasana hening teduh' }
    ]
  },
  kamar2: {
    slotName: 'Ruangan 02 (Lt. 2 Depan)',
    dim: '3,0 x 2,6 m',
    options: [
      { key: 'kids', name: 'Kamar Anak Montessori', shortName: 'Kamar Anak', icon: '', desc: 'Area belajar kreatif & rak mainan rapi' },
      { key: 'closet', name: 'Walk-in Closet & Vanity', shortName: 'Walk-in Closet', icon: '', desc: 'Wardrobe dengan kaca rias terpadu' },
      { key: 'gym', name: 'Yoga & Mini Gym', shortName: 'Yoga & Gym', icon: '', desc: 'Lantai parket hangat untuk olahraga' },
      { key: 'study', name: 'Co-Working & Study Hub', shortName: 'Study Hub', icon: '', desc: 'Meja ganda & pencahayaan fokus bekerja' }
    ]
  }
};

const currentPuzzleSelection = {
  garden: 'zen',
  kamar1: 'master',
  living: 'openliving',
  carport: 'car2',
  kamar3: 'guest',
  kamar2: 'kids'
};

const PUZZLE_PRESETS = {
  japandi: {
    title: 'Japandi Harmony',
    config: { garden: 'zen', kamar1: 'master', living: 'openliving', carport: 'car2', kamar3: 'guest', kamar2: 'kids' }
  },
  wfh: {
    title: 'Executive WFH',
    config: { garden: 'koi', kamar1: 'office', living: 'openliving', carport: 'car2', kamar3: 'cinema', kamar2: 'study' }
  },
  family: {
    title: 'Keluarga Mandiri',
    config: { garden: 'laundry', kamar1: 'master', living: 'tatami', carport: 'car2', kamar3: 'library', kamar2: 'kids' }
  },
  multi: {
    title: 'Multigenerasi',
    config: { garden: 'zen', kamar1: 'elder', living: 'kitchenisland', carport: 'car2', kamar3: 'guest', kamar2: 'closet' }
  }
};

let activePuzzleEditingSlot = null;

function switchFloorplanView(mode) {
  const visualWrap = document.getElementById('floorplanVisualWrap');
  const puzzleBoard = document.getElementById('floorplanPuzzleBoard');
  const btnDenah = document.getElementById('btnModeDenah');
  const btnPuzzle = document.getElementById('btnModePuzzle');

  if (mode === 'puzzle') {
    if (visualWrap) visualWrap.style.display = 'none';
    if (puzzleBoard) puzzleBoard.style.display = 'block';
    if (btnDenah) btnDenah.classList.remove('is-active');
    if (btnPuzzle) btnPuzzle.classList.add('is-active');
  } else {
    if (visualWrap) visualWrap.style.display = 'block';
    if (puzzleBoard) puzzleBoard.style.display = 'none';
    if (btnDenah) btnDenah.classList.add('is-active');
    if (btnPuzzle) btnPuzzle.classList.remove('is-active');
  }
}

function openPuzzleSlotEditor(slotKey) {
  activePuzzleEditingSlot = slotKey;
  const slotData = PUZZLE_ROOM_DATA[slotKey];
  if (!slotData) return;

  const panel = document.getElementById('puzzleSlotEditorPanel');
  const titleEl = document.getElementById('puzzleEditorSlotTitle');
  const gridEl = document.getElementById('puzzleOptionsGrid');

  if (titleEl) {
    titleEl.textContent = `${slotData.slotName} (${slotData.dim})`;
  }

  document.querySelectorAll('.puzzle-pin').forEach((p) => p.classList.remove('is-active'));
  const cap = slotKey.charAt(0).toUpperCase() + slotKey.slice(1);
  const pinEl = document.getElementById(`pin${cap}`);
  if (pinEl) pinEl.classList.add('is-active');

  document.querySelectorAll('.puzzle-card').forEach((c) => c.classList.remove('is-active'));
  const cardEl = document.getElementById(`pCard${cap}`);
  if (cardEl) cardEl.classList.add('is-active');

  if (gridEl) {
    const activeKey = currentPuzzleSelection[slotKey];
    gridEl.innerHTML = slotData.options.map((opt) => `
      <div class="puzzle-option-card ${opt.key === activeKey ? 'is-selected' : ''}" onclick="selectPuzzleOption('${slotKey}', '${opt.key}')">
        ${opt.icon ? `<span class="puzzle-option-icon">${opt.icon}</span>` : ''}
        <div class="puzzle-option-info">
          <strong>${opt.name}</strong>
          <span>${opt.desc}</span>
        </div>
        ${opt.key === activeKey ? '<span class="puzzle-option-badge">Terpilih</span>' : ''}
      </div>
    `).join('');
  }

  if (panel) {
    panel.style.display = 'block';
    panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

function closePuzzleSlotEditor() {
  const panel = document.getElementById('puzzleSlotEditorPanel');
  if (panel) panel.style.display = 'none';
  document.querySelectorAll('.puzzle-pin').forEach((p) => p.classList.remove('is-active'));
  document.querySelectorAll('.puzzle-card').forEach((c) => c.classList.remove('is-active'));
  activePuzzleEditingSlot = null;
}

function selectPuzzleOption(slotKey, optionKey) {
  currentPuzzleSelection[slotKey] = optionKey;
  const slotData = PUZZLE_ROOM_DATA[slotKey];
  if (!slotData) return;
  const opt = slotData.options.find((o) => o.key === optionKey);
  if (!opt) return;

  const cap = slotKey.charAt(0).toUpperCase() + slotKey.slice(1);
  const pinEl = document.getElementById(`pin${cap}`);
  const pinText = document.getElementById(`pinText${cap}`);
  if (pinText) pinText.textContent = opt.shortName || opt.name;
  if (pinEl) {
    const iconSpan = pinEl.querySelector('.pin-icon');
    if (iconSpan) iconSpan.textContent = opt.icon;
    pinEl.style.animation = 'none';
    setTimeout(() => { pinEl.style.animation = 'puzzleSnapIn 0.4s ease'; }, 10);
  }

  const pIcon = document.getElementById(`pIcon${cap}`);
  const pName = document.getElementById(`pName${cap}`);
  const pDesc = document.getElementById(`pDesc${cap}`);
  if (pIcon) pIcon.textContent = opt.icon;
  if (pName) pName.textContent = opt.name;
  if (pDesc) pDesc.textContent = opt.desc;

  openPuzzleSlotEditor(slotKey);
  syncPuzzleSelectionToInputs();
  saveCurrentConfigToStorage();
}

function applyPuzzlePreset(presetKey) {
  const preset = PUZZLE_PRESETS[presetKey];
  if (!preset) return;

  document.querySelectorAll('.puzzle-preset-btn').forEach((b) => b.classList.remove('is-active'));
  const btn = document.getElementById(`btnPreset${presetKey.charAt(0).toUpperCase() + presetKey.slice(1)}`);
  if (btn) btn.classList.add('is-active');

  Object.keys(preset.config).forEach((slotKey, idx) => {
    setTimeout(() => {
      selectPuzzleOption(slotKey, preset.config[slotKey]);
    }, idx * 60);
  });
}

function syncPuzzleSelectionToInputs() {
  const r1Opt = getPuzzleOption('kamar1', currentPuzzleSelection.kamar1);
  const r2Opt = getPuzzleOption('kamar2', currentPuzzleSelection.kamar2);
  const r3Opt = getPuzzleOption('kamar3', currentPuzzleSelection.kamar3);
  const rGardenOpt = getPuzzleOption('garden', currentPuzzleSelection.garden);

  const r1 = document.getElementById('roomName1');
  const r2 = document.getElementById('roomName2');
  const r3 = document.getElementById('roomName3');
  const rGarden = document.getElementById('roomNameGarden');

  if (r1 && r1Opt) r1.value = r1Opt.icon ? `${r1Opt.name} (${r1Opt.icon})` : r1Opt.name;
  if (r2 && r2Opt) r2.value = r2Opt.icon ? `${r2Opt.name} (${r2Opt.icon})` : r2Opt.name;
  if (r3 && r3Opt) r3.value = r3Opt.icon ? `${r3Opt.name} (${r3Opt.icon})` : r3Opt.name;
  if (rGarden && rGardenOpt) rGarden.value = rGardenOpt.icon ? `${rGardenOpt.name} (${rGardenOpt.icon})` : rGardenOpt.name;
}

function getPuzzleOption(slotKey, optKey) {
  const slot = PUZZLE_ROOM_DATA[slotKey];
  return slot ? slot.options.find((o) => o.key === optKey) : null;
}

function initFloorplanPuzzle() {
  syncPuzzleSelectionToInputs();
}

function selectDenahType(typeNum, btnEl) {
  selectedDenahType = typeNum;
  document.querySelectorAll('.denah-type-btn').forEach((b) => b.classList.remove('is-active'));
  if (btnEl) btnEl.classList.add('is-active');

  const floorplanImg = document.getElementById('floorplanImg');
  const badgeTitle = document.getElementById('floorplanBadgeTitle');
  const lotText = document.getElementById('denahLotText');
  const bldText = document.getElementById('denahBuildingText');

  if (typeNum === '60') {
    if (floorplanImg) floorplanImg.src = 'assets/drive/denah-tipe60.jpg?v=20261203_official_renders';
    if (badgeTitle) badgeTitle.textContent = 'Denah Tipe 60 / LB 75';
    if (lotText) lotText.textContent = '63 m²';
    if (bldText) bldText.textContent = '75 m²';
    roomQuantities.beds = 3;
    roomQuantities.baths = 2;
    roomQuantities.carport = 1;
  } else if (typeNum === '80') {
    if (floorplanImg) floorplanImg.src = 'assets/drive/denah-tipe80.jpg?v=20261203_official_renders';
    if (badgeTitle) badgeTitle.textContent = 'Denah Tipe 80 / LB 80';
    if (lotText) lotText.textContent = '75 m²';
    if (bldText) bldText.textContent = '80 m²';
    roomQuantities.beds = 3;
    roomQuantities.baths = 2;
    roomQuantities.carport = 2;
  } else if (typeNum === '110') {
    if (floorplanImg) floorplanImg.src = 'assets/drive/denah-tipe110.jpg?v=20261203_official_renders';
    if (badgeTitle) badgeTitle.textContent = 'Denah Tipe 110 / LB 110';
    if (lotText) lotText.textContent = '110 m²';
    if (bldText) bldText.textContent = '110 m²';
    roomQuantities.beds = 4;
    roomQuantities.baths = 3;
    roomQuantities.carport = 2;
  }
  updateRoomQtyUI();
}

function setRoomPreset(inputId, presetText) {
  const input = document.getElementById(inputId);
  if (input) {
    input.value = presetText;
  }
}

const ADDON_CATALOG = [
  { id: 'addonIsland', name: 'Kitchen Island & Granit Table', priceMillion: 15 },
  { id: 'addonSmart', name: 'Smart Home Automation Hub', priceMillion: 10 },
  { id: 'addonBathtub', name: 'Freestanding Bathtub Master Bath', priceMillion: 12 },
  { id: 'addonSolar', name: 'Solar Guard Canopy Carport', priceMillion: 8 }
];

function getSelectedAddonEntries() {
  return ADDON_CATALOG.filter((addon) => {
    const input = document.getElementById(addon.id);
    return input && input.checked;
  });
}

function getSelectedAddonTotalMillion() {
  return getSelectedAddonEntries().reduce((sum, addon) => sum + addon.priceMillion, 0);
}

function updateCustomizerTotal() {
  const totalMillion = getSelectedAddonTotalMillion();

  const totalEl = document.getElementById('addonsTotalValue');
  if (totalEl) {
    totalEl.textContent = totalMillion > 0 ? `+Rp ${totalMillion} Juta` : '+Rp 0';
  }

  ADDON_CATALOG.forEach((addon) => {
    const cb = document.getElementById(addon.id);
    if (!cb) return;
    const card = cb.closest('.addon-card');
    if (!card) return;
    card.classList.toggle('is-checked', cb.checked);
  });

  updatePaymentCalc();
  saveCurrentConfigToStorage();
}

const DETAIL_ADDON_CATALOG = [
  { id: 'detailAddonIsland', name: 'Kitchen Island & Granit Table', priceMillion: 15, category: 'Interior', desc: 'Meja bar marmer granit & kabinet penyimpanan higienis' },
  { id: 'detailAddonSmart', name: 'Smart Home Automation Hub', priceMillion: 10, category: 'Teknologi', desc: 'Kontrol AC, smart lighting & sensor keamanan via smartphone' },
  { id: 'detailAddonBathtub', name: 'Freestanding Bathtub Master Bath', priceMillion: 12, category: 'Sanitair', desc: 'Bathtub akrilik oval & kran standing bernuansa gold' },
  { id: 'detailAddonSolar', name: 'Solar Guard Canopy Carport', priceMillion: 8, category: 'Eksterior', desc: 'Atap kanopi tempered glass peredam panas & panel solar cell' }
];

const DETAIL_ADDONS_STORAGE_KEY = 'theParkDetailAddons';
let detailAddonStoreCache = null;

function getDetailAddonStore() {
  if (detailAddonStoreCache) return detailAddonStoreCache;
  try {
    const parsed = JSON.parse(localStorage.getItem(DETAIL_ADDONS_STORAGE_KEY) || '{}');
    detailAddonStoreCache = parsed && typeof parsed === 'object' ? parsed : {};
  } catch (_) {
    detailAddonStoreCache = {};
  }
  return detailAddonStoreCache;
}

function getDetailAddonSelection(unitId) {
  const store = getDetailAddonStore();
  const selection = store[unitId];
  return selection && typeof selection === 'object' ? selection : {};
}

function saveDetailAddonSelection(unitId, selection) {
  const store = getDetailAddonStore();
  if (Object.keys(selection).length > 0) store[unitId] = selection;
  else delete store[unitId];
  try { localStorage.setItem(DETAIL_ADDONS_STORAGE_KEY, JSON.stringify(store)); } catch (_) { }
}

function renderDetailAddonsSection(unit) {
  const container = document.getElementById('detailAddonsSec');
  if (!container || !unit) return;
  const selection = getDetailAddonSelection(unit.id);

  container.innerHTML = `
    <div class="addons-section detail-addons-section">
      <div class="addons-header">
        <div class="addons-header-title">
          <span class="filter-group-label">OPSI ITEM TAMBAHAN &amp; UPGRADE</span>
          <span class="addons-subtitle">Pilih fitur tambahan untuk kavling ${unit.id}</span>
        </div>
        <div class="addons-total-badge">
          <span class="badge-label">Tambahan:</span>
          <strong class="badge-value" id="detailAddonsTotalValue">+Rp 0</strong>
        </div>
      </div>
      <div class="addons-grid">
        ${DETAIL_ADDON_CATALOG.map((addon) => {
    const checked = !!selection[addon.id];
    return `
            <label class="addon-card" for="${addon.id}">
              <div class="addon-card-left">
                <div class="addon-checkbox-wrap">
                  <input type="checkbox" id="${addon.id}" class="addon-native-checkbox" ${checked ? 'checked' : ''}
                    onchange="updateDetailAddonsTotal('${unit.id}')" />
                  <span class="addon-custom-checkbox">
                    <svg viewBox="0 0 12 10" class="addon-check-icon">
                      <polyline points="1.5 5 4.5 8 10.5 1.5"></polyline>
                    </svg>
                  </span>
                </div>
                <div class="addon-info">
                  <div class="addon-title-row">
                    <strong class="addon-name">${addon.name}</strong>
                    <span class="addon-category-tag">${addon.category}</span>
                  </div>
                  <span class="addon-desc">${addon.desc}</span>
                </div>
              </div>
              <div class="addon-card-right">
                <span class="addon-price">+Rp ${addon.priceMillion} Juta</span>
              </div>
            </label>
          `;
  }).join('')}
      </div>
    </div>
  `;

  updateDetailAddonsTotal(unit.id);
}

function updateDetailAddonsTotal(unitId) {
  if (!unitId) return;
  const selection = {};
  let totalMillion = 0;
  DETAIL_ADDON_CATALOG.forEach((addon) => {
    const input = document.getElementById(addon.id);
    if (!input) return;
    if (input.checked) {
      selection[addon.id] = true;
      totalMillion += addon.priceMillion;
    }
    const card = input.closest('.addon-card');
    if (card) card.classList.toggle('is-checked', input.checked);
  });
  saveDetailAddonSelection(unitId, selection);
  const totalEl = document.getElementById('detailAddonsTotalValue');
  if (totalEl) totalEl.textContent = totalMillion > 0 ? `+Rp ${totalMillion} Juta` : '+Rp 0';
}

function saveRoomCustomization() {
  const isRoom4StudioOpen = !!document.querySelector('#room4DenahkuStudioContainer .denahku-studio-wrapper');
  if (isRoom4StudioOpen) {
    const emptyRooms = findEmptyCustomRooms();
    if (emptyRooms.length) {
      const studioWrapper = document.querySelector('#room4DenahkuStudioContainer .denahku-studio-wrapper');
      if (studioWrapper) {
        showCustomLayoutSaveError(resolveStudioContainerId(studioWrapper), emptyRooms);
      }
      showAppToast(`Simpan dibatalkan: ${emptyRooms.length} ruangan kosong perlu dilengkapi atau dihapus.`, 3600);
      return;
    }
    const conflicts = findCanvasLayoutConflicts();
    if (conflicts.length) {
      const studioWrapper = document.querySelector('#room4DenahkuStudioContainer .denahku-studio-wrapper');
      if (studioWrapper) {
        showCanvasConflictSaveError(resolveStudioContainerId(studioWrapper), conflicts);
      }
      showAppToast('Simpan dibatalkan: pisahkan ruangan yang saling bertumpuk terlebih dahulu.', 3600);
      return;
    }
    clearCustomLayoutSaveError(resolveStudioContainerId());
  }

  hasSavedRoomCustomization = true;
  saveCurrentConfigToStorage();

  checkUnlockProgress();

  setKeunggulanCount(49, 'Kustomisasi Denah Interior Tersimpan');
}

function saveSiteplanChoice() {
  hasSelectedSiteplanLot = true;
  if (typeof syncRoom4FloorplanAndCustomizer === 'function') {
    syncRoom4FloorplanAndCustomizer();
  }
  saveCurrentConfigToStorage();
  const data = SITEPLAN_DATA[currentClusterKey] || SITEPLAN_DATA.nagoya;
  const lot = data.lots.find((l) => l.id === selectedLotId) || data.lots[0];
  const lotLabel = lot ? lot.name : (selectedLotId || 'Kavling');

  const btnText = document.getElementById('btnSaveSiteplanText');
  if (btnText) {
    btnText.textContent = `${lotLabel} Terkonfirmasi`;
  }

  checkUnlockProgress();

  if (hasSelectedSiteplanLot && hasSavedRoomCustomization) {
    const room4Section = document.getElementById('room-4');
    if (room4Section) {
      setTimeout(() => {
        room4Section.scrollTo({ top: room4Section.scrollHeight, behavior: 'smooth' });
      }, 250);
    }
  } else if (!hasSavedRoomCustomization) {
    setTimeout(() => {
      scrollToRoom4Section('customizerCard');
    }, 450);
  }

  setKeunggulanCount(55, `Kavling ${lotLabel} Terkonfirmasi`);
}

/* --------------------------------------------------------------------------
   5B. ROOM 05 · FACILITY CAROUSEL & 5-SECOND AUTO-SCROLL
   -------------------------------------------------------------------------- */
const FACILITIES_DATA = {
  clubhouse: {
    title: 'The Park Clubhouse (177,25 m²)',
    tag: 'Clubhouse di Nagoya',
    sub: '177,25 m² · Tanpa Membership Terpisah',
    images: ['assets/drive/clubhouse-official.jpg?v=20261203_official_renders', 'assets/drive/clubhouse-lounge-bar.jpg?v=20261203_official_renders'],
    desc: 'Clubhouse dua lantai seluas 177,25 m² untuk berenang, berolahraga, dan berkumpul bersama keluarga tanpa biaya keanggotaan terpisah.',
    highlights: ['Resort Pool & Lounge', 'Main Hall 88 m²', 'Dining & Gathering']
  },
  gate: {
    title: 'Avenue Grand Gate & RFID',
    tag: 'One-Gate Security',
    sub: '24/7 Security · CCTV Online',
    images: ['assets/drive/gate-official.jpg?v=20261203_official_renders', 'assets/drive/gate-senja.jpg?v=20261203_official_renders'],
    desc: 'Avenue Grand Gate megah dengan pos sekuriti 24 jam terpadu, akses kartu RFID otomatis, dan CCTV kawasan menjamin privasi dan rasa aman seluruh keluarga.',
    highlights: ['Pos Sekuriti 24 Jam', 'Barrier Gate Otomatis', 'Akses RFID Penghuni']
  },
  gym: {
    title: 'Gym & Co-working Lounge',
    tag: 'Kebugaran Lantai 2',
    sub: 'Modern Equipments · View Hijau',
    images: ['assets/drive/clubhouse-gym.jpg?v=20261203_official_renders', 'assets/drive/clubhouse-gym-2.jpg?v=20261203_official_renders'],
    desc: 'Fasilitas kebugaran privat dan ruang kerja bersama di lantai dua dengan jendela kaca panorama menghadap lanskap teduh cluster.',
    highlights: ['Gym Cardio & Strength', 'Co-working Area Wi-Fi', 'Pemandangan Hijau']
  },
  garden: {
    title: 'Taman Tematik & Playground',
    tag: 'Kids Sanctuary',
    sub: 'Pohon Tabebuya · BBQ Terrace',
    images: ['assets/drive/courtyard.jpg?v=20261203_official_renders', 'assets/drive/mini-golf.jpg?v=20261203_official_renders'],
    desc: 'Taman terbuka hijau ramah anak dengan pohon tabebuya berbunga, area bermain aman, dan dek BBQ keluarga di halaman sendiri.',
    highlights: ['Area Bermain Anak Aman', 'Pohon Tabebuya Berbunga', 'BBQ & Relaxing Deck']
  }
};

let currentFacilityKey = 'clubhouse';
let currentFacilityImgIndex = 0;
let facilityCarouselInterval = null;
let facilityAutoplayStopped = false;

function focusFacilitySection() {
  const room5 = document.getElementById('room-5');
  if (room5) {
    room5.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function selectFacility(key, e) {
  if (e) e.stopPropagation();
  currentFacilityKey = key;
  currentFacilityImgIndex = 0;
  updateFacilityView();
  stopFacilityAutoplayOnInteraction();

  const data = FACILITIES_DATA[key] || FACILITIES_DATA.clubhouse;
  setKeunggulanCount(Math.min(85, unlockedKeunggulanCount + 2), data.title);
}

function setFacilityImageIndex(idx) {
  currentFacilityImgIndex = idx;
  updateFacilityView();
  stopFacilityAutoplayOnInteraction();
}

function updateFacilityView() {
  const data = FACILITIES_DATA[currentFacilityKey] || FACILITIES_DATA.clubhouse;
  const imgEl = document.getElementById('facilityMainImg');
  const titleEl = document.getElementById('facilityTitle');
  const tagEl = document.getElementById('facilityBadgeTag');
  const subEl = document.getElementById('facilityBadgeSub');
  const descEl = document.getElementById('facilityDesc');
  const highEl = document.getElementById('facilityHighlights');
  const dotsEl = document.getElementById('facilityDots');

  if (imgEl) {
    imgEl.style.opacity = '0.35';
    setTimeout(() => {
      imgEl.src = data.images[currentFacilityImgIndex] || data.images[0];
      imgEl.alt = `${data.title} - The Park Townhouse`;
      imgEl.style.opacity = '1';
      resetRoomMediaZoom(imgEl);
    }, 150);
  }

  if (titleEl) titleEl.textContent = data.title;
  if (tagEl) tagEl.textContent = data.tag;
  if (subEl) subEl.textContent = data.sub;
  if (descEl) descEl.textContent = data.desc;
  if (highEl) {
    highEl.innerHTML = data.highlights.map(h => `<span class="f-highlight-tag">${h}</span>`).join('');
  }

  // Update chips active state
  document.querySelectorAll('.facility-chip').forEach(btn => {
    btn.classList.toggle('is-active', btn.id === `chip${currentFacilityKey.charAt(0).toUpperCase() + currentFacilityKey.slice(1)}`);
  });

  // Update dots
  if (dotsEl) {
    dotsEl.innerHTML = data.images.map((_, i) =>
      `<span class="f-dot ${i === currentFacilityImgIndex ? 'is-active' : ''}" onclick="setFacilityImageIndex(${i})"></span>`
    ).join('');
  }
}

function startFacilityCarousel() {
  stopFacilityCarousel();
  if (facilityAutoplayStopped) return;
  facilityCarouselInterval = setInterval(() => {
    const data = FACILITIES_DATA[currentFacilityKey] || FACILITIES_DATA.clubhouse;
    currentFacilityImgIndex = (currentFacilityImgIndex + 1) % data.images.length;
    updateFacilityView();
  }, 5000); // 5 detik delay auto-scroll
}

function stopFacilityCarousel() {
  if (facilityCarouselInterval) {
    clearInterval(facilityCarouselInterval);
    facilityCarouselInterval = null;
  }
}

function stopFacilityAutoplayOnInteraction() {
  facilityAutoplayStopped = true;
  stopFacilityCarousel();
}

function restartFacilityCarousel() {
  startFacilityCarousel();
}

/* --------------------------------------------------------------------------
   5C. ROOM PHOTO PAN & ZOOM (Ruang 2, 5, 6, 7)
   -------------------------------------------------------------------------- */
function resetRoomMediaZoom(target) {
  const el = typeof target === 'string' ? document.getElementById(target) : target;
  const frame = el && el.closest ? el.closest('.room-visual-frame') : null;
  if (frame && typeof frame.__roomMediaReset === 'function') frame.__roomMediaReset();
}

function setupRoomImagePanZoom() {
  document.querySelectorAll('.room-visual-frame').forEach((frame) => {
    const img = frame.querySelector('.room-visual-img');
    if (!img) return;
    if (frame.closest('#room-1, #room-2, #room-5, #room-6, #room-7')) {
      frame.querySelectorAll('.room-zoom-controls').forEach((el) => el.remove());
      frame.classList.remove('is-pan-zoom', 'is-zoomed');
      delete frame.dataset.panZoomReady;
      return;
    }
    if (frame.dataset.panZoomReady === 'true') return;
    frame.dataset.panZoomReady = 'true';
    frame.classList.add('is-pan-zoom');
    img.draggable = false;
    img.style.transformOrigin = 'center center';

    let scale = 1;
    let tx = 0;
    let ty = 0;
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let originX = 0;
    let originY = 0;

    const controls = document.createElement('div');
    controls.className = 'room-zoom-controls';
    controls.setAttribute('role', 'group');
    controls.setAttribute('aria-label', 'Kontrol gambar ruang');
    controls.innerHTML = `
      <button type="button" class="room-zoom-btn" data-zoom="out" aria-label="Perkecil gambar">-</button>
      <button type="button" class="room-zoom-btn room-zoom-reset" data-zoom="reset" aria-label="Reset ukuran gambar">Reset</button>
      <button type="button" class="room-zoom-btn" data-zoom="in" aria-label="Perbesar gambar">+</button>
    `;
    frame.appendChild(controls);

    const outBtn = controls.querySelector('[data-zoom="out"]');
    const inBtn = controls.querySelector('[data-zoom="in"]');
    const resetBtn = controls.querySelector('[data-zoom="reset"]');

    const clampOffsets = () => {
      const maxX = (frame.clientWidth * (scale - 1)) / 2;
      const maxY = (frame.clientHeight * (scale - 1)) / 2;
      tx = Math.max(-maxX, Math.min(maxX, tx));
      ty = Math.max(-maxY, Math.min(maxY, ty));
    };

    const applyTransform = (animate) => {
      clampOffsets();
      img.style.transition = animate ? 'transform 0.24s ease-out, opacity 0.45s ease' : 'opacity 0.45s ease';
      img.style.transform = `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) scale(${scale.toFixed(2)})`;
      frame.classList.toggle('is-zoomed', scale > 1.001);
      outBtn.disabled = scale <= 1.001;
      inBtn.disabled = scale >= 3;
      resetBtn.textContent = scale <= 1.001 ? 'Reset' : `${Math.round(scale * 100)}%`;
    };

    const setScale = (nextScale) => {
      scale = Math.max(1, Math.min(3, nextScale));
      if (scale <= 1.001) {
        tx = 0;
        ty = 0;
      }
      applyTransform(true);
    };

    controls.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-zoom]');
      if (!btn) return;
      event.stopPropagation();
      if (btn.dataset.zoom === 'reset') {
        scale = 1;
        tx = 0;
        ty = 0;
        applyTransform(true);
      } else if (btn.dataset.zoom === 'in') {
        setScale(scale + 0.5);
      } else {
        setScale(scale - 0.5);
      }
    });

    frame.addEventListener('dragstart', (event) => event.preventDefault());

    frame.addEventListener('pointerdown', (event) => {
      if (scale <= 1.001 || event.target.closest('.room-zoom-controls')) return;
      dragging = true;
      startX = event.clientX;
      startY = event.clientY;
      originX = tx;
      originY = ty;
      img.classList.add('is-dragging');
      frame.setPointerCapture(event.pointerId);
      event.preventDefault();
    });

    frame.addEventListener('pointermove', (event) => {
      if (!dragging) return;
      tx = originX + (event.clientX - startX);
      ty = originY + (event.clientY - startY);
      applyTransform(false);
      event.preventDefault();
    });

    const endDrag = (event) => {
      if (!dragging) return;
      dragging = false;
      img.classList.remove('is-dragging');
      if (frame.hasPointerCapture(event.pointerId)) frame.releasePointerCapture(event.pointerId);
      applyTransform(true);
    };
    frame.addEventListener('pointerup', endDrag);
    frame.addEventListener('pointercancel', endDrag);

    frame.__roomMediaReset = () => {
      scale = 1;
      tx = 0;
      ty = 0;
      applyTransform(false);
    };

    applyTransform(false);
  });
}

/* --------------------------------------------------------------------------
   6. RUANG HITUNG - PAYMENT SIMULATOR (Cash Keras, Pay Later, KPR Bank)
   -------------------------------------------------------------------------- */
let currentPaymentScheme = 'cash_keras';
let selectedTempoTenor = 12;

function formatRupiahMillion(million, maxDecimals = 2) {
  if (million >= 1000) {
    return `Rp ${(million / 1000).toFixed(maxDecimals).replace('.', ',').replace(/,?0+$/, '')} Miliar`;
  }
  return `Rp ${million} Juta`;
}

function selectPaymentScheme(scheme, btnEl) {
  currentPaymentScheme = scheme;
  document.querySelectorAll('.payment-tab-btn').forEach(b => b.classList.remove('is-active'));
  if (btnEl) btnEl.classList.add('is-active');

  const panelCash = document.getElementById('panelCashKeras');
  const panelTempo = document.getElementById('panelCashTempo');
  const panelKpr = document.getElementById('panelKpr');

  if (panelCash) panelCash.style.display = scheme === 'cash_keras' ? 'flex' : 'none';
  if (panelTempo) panelTempo.style.display = scheme === 'cash_tempo' ? 'flex' : 'none';
  if (panelKpr) panelKpr.style.display = scheme === 'kpr' ? 'flex' : 'none';

  updatePaymentCalc();

  const schemeNames = {
    cash_keras: 'Cash Keras 1 Bulan',
    cash_tempo: `Pay Later ${selectedTempoTenor} Bulan`,
    kpr: 'KPR Bank Rekanan'
  };
  setKeunggulanCount(Math.min(94, unlockedKeunggulanCount + 2), schemeNames[scheme] || 'Skema Pembayaran');
}

function setTempoTenor(months, btnEl) {
  selectedTempoTenor = months;
  document.querySelectorAll('.tempo-btn').forEach(b => b.classList.remove('is-active'));
  if (btnEl) btnEl.classList.add('is-active');
  const lbl = document.getElementById('tempoTenorLabel');
  if (lbl) lbl.textContent = `${months} Bulan`;
  updatePaymentCalc();
}

function updatePaymentCalc() {
  const unit = HOUSE_UNITS[selectedUnitKey] || HOUSE_UNITS.nagoya;
  const lotPricing = selectedLotId && typeof getUnitActivePricing === 'function'
    ? getUnitActivePricing(selectedLotCluster, selectedLotId)
    : null;
  const lotRecord = lotPricing && typeof getSiteplanLot === 'function'
    ? getSiteplanLot(selectedLotCluster, selectedLotId)
    : null;
  const baseCashMillion = lotPricing && lotPricing.ck > 0 ? Math.round(lotPricing.ck / 1000000) : unit.priceCashMillion;
  const baseCt12Million = lotPricing && lotPricing.ct12 > 0 ? Math.round(lotPricing.ct12 / 1000000) : baseCashMillion;
  const baseCt24Million = lotPricing && lotPricing.ct24 > 0 ? Math.round(lotPricing.ct24 / 1000000) : baseCashMillion;
  const baseKprMillion = lotPricing && lotPricing.kpr > 0 ? Math.round(lotPricing.kpr / 1000000) : unit.priceKprMillion;
  const addonMillion = typeof getSelectedAddonTotalMillion === 'function' ? getSelectedAddonTotalMillion() : 0;
  const cashMillion = baseCashMillion + addonMillion;
  const ct12Million = baseCt12Million + addonMillion;
  const ct24Million = baseCt24Million + addonMillion;
  const kprBaseMillion = baseKprMillion + addonMillion;
  const clusterName = selectedLotCluster ? selectedLotCluster.charAt(0).toUpperCase() + selectedLotCluster.slice(1) : '';
  const calcNameText = lotRecord && lotPricing
    ? `${clusterName} ${lotRecord.id} · LB ${lotPricing.lb} m²`
    : unit.name;

  const addonText = `+Rp ${addonMillion} Juta`;
  const addonRowIds = [
    ['cashAddonRow', 'cashAddonVal'],
    ['tempoAddonRow', 'tempoAddonVal'],
    ['kprAddonRow', 'kprAddonVal']
  ];
  addonRowIds.forEach(([rowId, valId]) => {
    const row = document.getElementById(rowId);
    const val = document.getElementById(valId);
    if (row) row.style.display = addonMillion > 0 ? '' : 'none';
    if (val && addonMillion > 0) val.textContent = addonText;
  });

  // CASH KERAS
  const cashBooking = 5; // 5 Juta
  const cashPelunasan = cashMillion - cashBooking;
  const cashBookingEl = document.getElementById('cashBookingVal');
  const cashPelunasanEl = document.getElementById('cashPelunasanVal');
  const cashTotalEl = document.getElementById('cashTotalVal');
  if (cashBookingEl) cashBookingEl.textContent = 'Rp 5.000.000';
  if (cashPelunasanEl) cashPelunasanEl.textContent = `Rp ${cashPelunasan} Juta`;
  if (cashTotalEl) cashTotalEl.textContent = `Rp ${cashMillion} Juta`;

  // CASH BERTAHAP (CASH TEMPO)
  const tempoTotalMillion = selectedTempoTenor === 24 ? ct24Million : ct12Million;
  const tempoDpMillion = Math.round(tempoTotalMillion * 0.40);
  const tempoPokokMillion = tempoTotalMillion - tempoDpMillion;
  const tempoMonthly = tempoPokokMillion / selectedTempoTenor;
  const tempoDpEl = document.getElementById('tempoDpVal');
  const tempoPokokEl = document.getElementById('tempoPokokVal');
  const tempoMonthlyEl = document.getElementById('tempoMonthlyVal');
  if (tempoDpEl) tempoDpEl.textContent = `Rp ${tempoDpMillion} Juta (Include Booking 5 jt)`;
  if (tempoPokokEl) tempoPokokEl.textContent = `Rp ${tempoPokokMillion} Juta`;
  if (tempoMonthlyEl) tempoMonthlyEl.textContent = `Rp ${tempoMonthly.toFixed(1).replace('.', ',')} jt / bln`;

  // KPR BANK
  const dpSlider = document.getElementById('calcDpSlider');
  const tenorSlider = document.getElementById('calcTenorSlider');
  const dpPct = dpSlider ? parseInt(dpSlider.value, 10) : 30;
  const tenorY = tenorSlider ? parseInt(tenorSlider.value, 10) : 20;

  if (dpSlider) dpSlider.style.setProperty('--pct', `${((dpPct - 10) / (40 - 10)) * 100}%`);
  if (tenorSlider) tenorSlider.style.setProperty('--pct', `${((tenorY - 5) / (25 - 5)) * 100}%`);

  const dpAmount = Math.round((kprBaseMillion * dpPct) / 100);
  const loanM = kprBaseMillion - dpAmount;
  const monthlyRate = 0.08 / 12;
  const months = tenorY * 12;
  const factor = Math.pow(1 + monthlyRate, months);
  const monthlyM = (loanM * (monthlyRate * factor)) / (factor - 1);

  const calcPriceText = document.getElementById('calcPriceText');
  const calcPriceLabel = document.getElementById('calcPriceLabel');
  const calcDpPct = document.getElementById('calcDpPct');
  const calcTenorVal = document.getElementById('calcTenorVal');
  const calcDpText = document.getElementById('calcDpText');
  const kprPlafonVal = document.getElementById('kprPlafonVal');
  const calcMonthlyResult = document.getElementById('calcMonthlyResult');

  const useKprPrice = currentPaymentScheme === 'kpr';
  const useTempoPrice = currentPaymentScheme === 'cash_tempo';
  const schemePriceMillion = useKprPrice ? kprBaseMillion : useTempoPrice ? tempoTotalMillion : cashMillion;
  const schemePriceLabel = useKprPrice
    ? 'Estimasi Harga KPR Bank'
    : currentPaymentScheme === 'cash_tempo'
      ? 'Estimasi Harga Pay Later'
      : 'Estimasi Harga Cash Keras';

  if (calcPriceLabel) calcPriceLabel.textContent = schemePriceLabel;
  if (calcPriceText) calcPriceText.textContent = formatRupiahMillion(schemePriceMillion, 3);
  const calcUnitNameEl = document.getElementById('calcUnitName');
  if (calcUnitNameEl) calcUnitNameEl.textContent = calcNameText;
  if (calcDpPct) calcDpPct.textContent = `${dpPct}%`;
  if (calcTenorVal) calcTenorVal.textContent = `${tenorY} Tahun`;
  if (calcDpText) calcDpText.textContent = `Rp ${dpAmount} jt`;
  if (kprPlafonVal) kprPlafonVal.textContent = `Rp ${loanM} Juta`;
  if (calcMonthlyResult) calcMonthlyResult.textContent = `Rp ${monthlyM.toFixed(1).replace('.', ',')} jt / bln`;

  // Room 07 summary
  const finalNameEl = document.getElementById('finalUnitName');
  const finalPriceEl = document.getElementById('finalUnitPrice');
  if (finalNameEl) finalNameEl.textContent = calcNameText;
  if (finalPriceEl) finalPriceEl.textContent = formatRupiahMillion(schemePriceMillion, 3);
}

function updateKprCalc() {
  updatePaymentCalc();
}

function updateCalc() {
  updatePaymentCalc();
}

function startRoom7UnitBooking() {
  const cluster = selectedUnitKey || 'nagoya';
  const inventory = CATALOG_INVENTORY.filter((u) => u.cluster === cluster);
  const normalize = (code) => normalizeLotId(code);
  const selectedId = selectedLotId
    ? (inventory.find((u) => normalize(u.id) === normalize(selectedLotId)) || {}).id
    : null;
  const preferred = cluster === 'nagoya' ? ['B.02', 'B.03', 'B.04'] : [];
  const candidateIds = [...new Set([...preferred, ...inventory.map((u) => u.id)])];
  const availableIds = candidateIds.filter((id) => getPublicLotStatus(cluster, id) === 'Tersedia');

  if (!availableIds.length) {
    showAppToast('Belum ada kavling tersedia untuk dikunci di klaster ini.', 3200);
    return;
  }

  const advertisedAvailable = preferred.filter((id) => availableIds.includes(id));
  const advertisedId = advertisedAvailable.includes(selectedId) ? selectedId : advertisedAvailable[0];
  const lotId = advertisedId || (selectedId && availableIds.includes(selectedId) ? selectedId : availableIds[0]);
  if (selectedId && preferred.includes(selectedId) && selectedId !== lotId) {
    showAppToast(`Kavling ${selectedId} belum tersedia. Kavling ${lotId} disiapkan untuk booking.`, 3200);
  }
  startUnitBooking({ id: lotId, cluster: cluster }, null);
}

/* --------------------------------------------------------------------------
   7. QUICK MODAL SHEET (Rumah Saya / WA / Booking / Save)
   -------------------------------------------------------------------------- */
function openQuickModal(type) {
  const backdrop = document.getElementById('modalBackdrop');
  const title = document.getElementById('modalTitle');
  const body = document.getElementById('modalBody');

  if (type === 'cards') {
    title.textContent = `99 Keunggulan · Sukoharjo`;
    const pct = Math.round((unlockedKeunggulanCount / 99) * 100);

    // Collect highlights up to current count
    const allPointsFlat = [];
    SURAT_THEMES.forEach((theme) => {
      theme.points.forEach((p) => {
        allPointsFlat.push({
          num: p.num,
          head: p.head,
          desc: p.desc,
          themeTitle: theme.title
        });
      });
    });

    const unlockedList = allPointsFlat.slice(0, unlockedKeunggulanCount);

    body.innerHTML = `
      <div style="margin-bottom:14px; background: linear-gradient(135deg, #11332a 0%, #1e4d40 100%) !important; padding: 12px 14px; border-radius: 14px; border: 1px solid rgba(229,211,175,0.22);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <span style="font-size:10.5px; color:rgba(243,239,230,0.7); text-transform:uppercase; letter-spacing:0.08em; font-weight:700;">Keunggulan Terbuka</span>
          <strong style="font-size:14px; color:#e5d3af; font-family:var(--font-sans);">${unlockedKeunggulanCount} / 99 Poin (${pct}%)</strong>
        </div>
        <div style="width:100%; height:7px; background:rgba(255,255,255,0.1); border-radius:999px; overflow:hidden;">
          <div style="width:${pct}%; height:100%; background:linear-gradient(90deg, #81c784, #e5d3af); border-radius:999px; transition:width 0.4s ease;"></div>
        </div>
      </div>

      <p class="room-story" style="margin-bottom:12px; font-size:11.5px; line-height:1.6;">
        Setiap bab, ruangan, dan pilihan yang Anda tentukan membuka poin keunggulan autentik dari dokumen resmi The Park Townhouse Sukoharjo.
      </p>

      <div class="info-list" style="max-height: 250px; overflow-y:auto; padding-right:4px;">
        ${unlockedList
        .map(
          (item) => `
          <div class="info-row" style="align-items:flex-start; padding:8px 0; border-bottom:1px solid rgba(229,211,175,0.12);">
            <div style="display:flex; flex-direction:column; gap:2px; flex:1; padding-right:8px;">
              <strong style="font-size:11.5px; color:#ffffff;">${item.head}</strong>
              <span style="font-size:10px; color:rgba(243,239,230,0.68); line-height:1.4;">${item.desc}</span>
            </div>
            <strong style="font-size:11px; color:#81c784; background:rgba(129,199,132,0.12); padding:2px 6px; border-radius:4px; flex-shrink:0;">#${item.num}</strong>
          </div>`
        )
        .join('')}
      </div>

      <button class="btn-primary-forest" style="margin-top:14px; width:100%;" onclick="closeQuickModal(); finishTourAndExit(); setTimeout(() => switchLandingTab('SuratCinta', document.getElementById('tabBtnSuratCinta')), 250);" type="button">
        <span>Buka Majalah 99 Keunggulan Lengkap</span>
      </button>
    `;
  } else if (type === 'wa') {
    title.textContent = 'Tanya via WhatsApp';
    body.innerHTML = `
      <p class="room-story">
        Terhubung langsung dengan konsultan rumah kami - tanpa spam, hanya jawaban jujur sesuai kebutuhan Anda.
      </p>
      <button class="btn-primary-forest" onclick="closeQuickModal()" type="button">
        <span>Kirim Pesan WhatsApp Sekarang</span>
      </button>
    `;
  } else if (type === 'save') {
    const unit = HOUSE_UNITS[selectedUnitKey] || HOUSE_UNITS.nagoya;
    const priceText = document.getElementById('calcPriceText') ? document.getElementById('calcPriceText').textContent : 'Rp 650 Juta';
    let paymentDesc = 'Cash Keras';
    let installmentDesc = 'Lunas 30 Hari';

    if (currentPaymentScheme === 'cash_tempo') {
      paymentDesc = `Pay Later (DP 40% · ${selectedTempoTenor} Bulan)`;
      const tempoEl = document.getElementById('tempoMonthlyVal');
      installmentDesc = tempoEl ? tempoEl.textContent : 'Cicilan Fleksibel';
    } else if (currentPaymentScheme === 'kpr') {
      const dpPct = document.getElementById('calcDpPct') ? document.getElementById('calcDpPct').textContent : '30%';
      const tenorVal = document.getElementById('calcTenorVal') ? document.getElementById('calcTenorVal').textContent : '20 Tahun';
      paymentDesc = `Skema KPR (DP ${dpPct} · ${tenorVal})`;
      const kprEl = document.getElementById('calcMonthlyResult');
      installmentDesc = kprEl ? kprEl.textContent : 'Rp 3,8 jt / bln';
    } else {
      paymentDesc = 'Cash Keras (Pelunasan 1 Bulan)';
      installmentDesc = 'Pelunasan 30 Hari Kalender';
    }

    const selectedLot = selectedLotId || 'B.04';
    const config = {
      unit: unit.name,
      lot: selectedLot,
      cluster: currentClusterKey,
      price: priceText,
      paymentScheme: paymentDesc,
      installment: installmentDesc,
      savedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem('theParkSavedConfig', JSON.stringify(config));
    } catch (_) { }

    window.__hasSavedConfigSession = true;
    updateBottomBarVisibility();
    title.textContent = 'Konfigurasi Tersimpan';
    body.innerHTML = `
      <p class="room-story" style="color: var(--text-muted); margin-bottom:12px;">
        Pilihan rumah dan simulasi Anda di The Park Townhouse Sukoharjo sudah disimpan:
      </p>
      <div class="info-list" style="margin-bottom:14px;">
        <div class="info-row"><span>Tipe Unit</span><strong>${unit.name}</strong></div>
        <div class="info-row"><span>Harga Cash Keras (Nov 2026)</span><strong>${priceText}</strong></div>
        <div class="info-row"><span>Skema Pembayaran</span><strong>${paymentDesc}</strong></div>
        <div class="info-row"><span>Ilustrasi Cicilan</span><strong>${installmentDesc}</strong></div>
      </div>
      <button class="btn-primary-forest" onclick="finishTourAndExit()" type="button">
        <span>Selesai</span>
      </button>
    `;
  } else if (type === 'booking') {
    startRoom7UnitBooking();
    return;
  } else if (type === 'visit' || type === 'video') {
    const unit = HOUSE_UNITS[selectedUnitKey] || HOUSE_UNITS.nagoya;
    const labels = {
      visit: 'Jadwalkan Kunjungan Lokasi',
      video: 'Video Call Tur Rumah Contoh',
    };
    const waMessage = type === 'visit'
      ? `Halo Mr Andara, saya ingin menjadwalkan kunjungan lokasi The Park Townhouse Sukoharjo. Unit pilihan: ${unit.name}. Mohon info jadwal yang tersedia.`
      : `Halo Mr Andara, saya ingin mengatur video call tur rumah contoh The Park Townhouse Sukoharjo. Unit pilihan: ${unit.name}. Mohon info jadwal yang tersedia.`;
    const waHref = `https://wa.me/62882007392379?text=${encodeURIComponent(waMessage)}`;
    title.textContent = labels[type];
    body.innerHTML = `
      <p class="room-story">
        Permintaan <strong>${labels[type]}</strong> untuk <strong>${unit.name}</strong> akan diteruskan ke <strong>Mr Andara (WA 0882-0073-92379)</strong> di Marketing Gallery Kp. Duabelasan, Jombor, Bendosari, Sukoharjo.
      </p>
      <div class="info-list" style="margin-bottom:12px;">
        <div class="info-row"><span>Unit</span><strong>${unit.name}</strong></div>
        <div class="info-row"><span>Kanal</span><strong>WhatsApp Mr Andara</strong></div>
      </div>
      <a class="btn-primary-forest" href="${waHref}" target="_blank" rel="noopener" onclick="closeQuickModal()" style="text-decoration:none;">
        <span>Lanjut ke WhatsApp</span>
      </a>
    `;
  }

  backdrop.classList.add('is-open');
}

/* --------------------------------------------------------------------------
   8. DOOR CLOSING ANIMATION & TRANSITION TO LANDING PAGE
   -------------------------------------------------------------------------- */
function finishTourAndExit() {
  closeQuickModal();
  markTourCompleted();

  const roomBottomBar = document.getElementById('roomBottomBar');
  if (roomBottomBar) roomBottomBar.classList.add('is-hidden');

  const closingOverlay = document.getElementById('doorClosingOverlay');
  const landingPage = document.getElementById('landingPageView');
  const mainTour = document.getElementById('appMain');
  const tourHeader = document.querySelector('.top-header');

  if (!closingOverlay) {
    if (mainTour) mainTour.style.display = 'none';
    if (tourHeader) tourHeader.style.display = 'none';
    if (landingPage) landingPage.style.display = 'flex';
    initLandingPage();
    switchLandingTab('Beranda');
    const returnWidget = document.getElementById('floatingReturnWidget');
    if (returnWidget) {
      returnWidget.style.display = 'block';
      returnWidget.classList.add('has-bottom-bar');
    }
    maybeShowLeafSplash();
    return;
  }

  closingOverlay.style.display = 'flex';
  void closingOverlay.offsetWidth;
  closingOverlay.style.opacity = '1';
  closingOverlay.classList.add('is-shutting');

  // After 1.2s, camera pulls backward outside the house
  setTimeout(() => {
    closingOverlay.classList.add('is-pulling-back');
  }, 1200);

  // After 2.6s, switch underlying view to Landing Page while overlay is fully opaque, then fade out
  setTimeout(() => {
    if (mainTour) mainTour.style.display = 'none';
    if (tourHeader) tourHeader.style.display = 'none';
    if (landingPage) {
      landingPage.style.display = 'flex';
      initLandingPage();
      switchLandingTab('Beranda');
      maybeShowLeafSplash();
    }
    const returnWidget = document.getElementById('floatingReturnWidget');
    if (returnWidget) {
      returnWidget.style.display = 'block';
      returnWidget.classList.add('has-bottom-bar');
    }

    closingOverlay.style.opacity = '0';
    setTimeout(() => {
      closingOverlay.style.display = 'none';
      closingOverlay.classList.remove('is-shutting', 'is-pulling-back');
    }, 600);
  }, 2600);
}

function reopenStoryTour() {
  playPageLoader();
  const landingPage = document.getElementById('landingPageView');
  const mainTour = document.getElementById('appMain');
  const tourHeader = document.querySelector('.top-header');
  const savedModal = document.getElementById('savedConfigModal');
  const rootShell = document.getElementById('phoneShell');
  const landingBottomBar = document.getElementById('landingBottomBar');
  const returnWidget = document.getElementById('floatingReturnWidget');
  const bgParallax = document.getElementById('parallaxBgStage');

  if (rootShell) {
    rootShell.classList.remove('has-landing-active');
    rootShell.classList.add('app-entered');
  }
  if (savedModal) savedModal.style.display = 'none';
  if (landingPage) landingPage.style.display = 'none';
  if (landingBottomBar) {
    landingBottomBar.classList.remove('is-visible');
    landingBottomBar.style.display = 'none';
  }
  if (returnWidget) returnWidget.style.display = 'none';
  if (bgParallax) bgParallax.style.display = 'block';
  if (mainTour) mainTour.style.display = 'flex';
  if (tourHeader) tourHeader.style.display = 'flex';
  goToRoom(4); // Return directly to customizable room
  updateRoomBottomBarUI(4);
}

/* --------------------------------------------------------------------------
   9. LANDING PAGE INVENTORY, FILTERS & INTERACTIVE FEATURES
   -------------------------------------------------------------------------- */
const CATALOG_INVENTORY = [
  // NAGOYA (15 Units) - T60 & T80
  { id: 'A.01', cluster: 'nagoya', type: 'T60', beds: 3, baths: 2, living: 1, kitchen: 1, carport: 2, lt: 88, lb: 60, priceMillion: 0, status: 'Terjual', pos: 'gate' },
  { id: 'A.02', cluster: 'nagoya', type: 'T60', beds: 3, baths: 2, living: 1, kitchen: 1, carport: 2, lt: 88, lb: 60, priceMillion: 925, status: 'Tersedia', pos: 'gate' },
  { id: 'A.03', cluster: 'nagoya', type: 'T80', beds: 4, baths: 3, living: 2, kitchen: 1, carport: 2, lt: 88, lb: 80, priceMillion: 910, status: 'Tersedia', pos: 'inner' },
  { id: 'A.04', cluster: 'nagoya', type: 'T60', beds: 3, baths: 2, living: 1, kitchen: 1, carport: 2, lt: 88, lb: 60, priceMillion: 890, status: 'Tersedia', pos: 'inner' },
  { id: 'A.05', cluster: 'nagoya', type: 'T80', beds: 4, baths: 3, living: 2, kitchen: 1, carport: 2, lt: 88, lb: 80, priceMillion: 800, status: 'Tersedia', pos: 'inner' },
  { id: 'A.06', cluster: 'nagoya', type: 'T60', beds: 3, baths: 2, living: 1, kitchen: 1, carport: 2, lt: 88, lb: 60, priceMillion: 800, status: 'Tersedia', pos: 'inner' },
  { id: 'A.07', cluster: 'nagoya', type: 'T80', beds: 4, baths: 3, living: 2, kitchen: 1, carport: 2, lt: 88, lb: 80, priceMillion: 890, status: 'Tersedia', pos: 'hook' },
  { id: 'A.08', cluster: 'nagoya', type: 'T60', beds: 3, baths: 2, living: 1, kitchen: 1, carport: 2, lt: 88, lb: 60, priceMillion: 920, status: 'Tersedia', pos: 'inner' },
  { id: 'A.09', cluster: 'nagoya', type: 'T80', beds: 4, baths: 3, living: 2, kitchen: 1, carport: 2, lt: 88, lb: 80, priceMillion: 935, status: 'Tersedia', pos: 'hook' },
  { id: 'B.02', cluster: 'nagoya', type: 'T60', beds: 3, baths: 2, living: 1, kitchen: 1, carport: 2, lt: 63, lb: 60, priceMillion: 650, status: 'Tersedia', pos: 'gate' },
  { id: 'B.03', cluster: 'nagoya', type: 'T60', beds: 3, baths: 2, living: 1, kitchen: 1, carport: 2, lt: 63, lb: 60, priceMillion: 650, status: 'Tersedia', pos: 'inner' },
  { id: 'B.04', cluster: 'nagoya', type: 'T60', beds: 3, baths: 2, living: 1, kitchen: 1, carport: 2, lt: 63, lb: 60, priceMillion: 650, status: 'Tersedia', pos: 'inner' },
  { id: 'B.05', cluster: 'nagoya', type: 'T80', beds: 4, baths: 3, living: 2, kitchen: 1, carport: 2, lt: 99, lb: 80, priceMillion: 925, status: 'Tersedia', pos: 'inner' },
  { id: 'B.06', cluster: 'nagoya', type: 'T80', beds: 4, baths: 3, living: 2, kitchen: 1, carport: 2, lt: 99, lb: 80, priceMillion: 1045, status: 'Tersedia', pos: 'inner' },
  { id: 'B.07', cluster: 'nagoya', type: 'T80', beds: 4, baths: 3, living: 2, kitchen: 1, carport: 2, lt: 99, lb: 80, priceMillion: 1095, status: 'Tersedia', pos: 'hook' },

  // TOKYO (7 Units) - T60 & T80
  { id: 'B.1', cluster: 'tokyo', type: 'T80', beds: 4, baths: 3, living: 2, kitchen: 1, carport: 2, lt: 90, lb: 80, priceMillion: 960, status: 'Tersedia', pos: 'gate' },
  { id: 'B.2', cluster: 'tokyo', type: 'T80', beds: 4, baths: 3, living: 2, kitchen: 1, carport: 2, lt: 90, lb: 80, priceMillion: 940, status: 'Tersedia', pos: 'inner' },
  { id: 'B.3', cluster: 'tokyo', type: 'T60', beds: 3, baths: 2, living: 1, kitchen: 1, carport: 2, lt: 93, lb: 60, priceMillion: 775, status: 'Tersedia', pos: 'inner' },
  { id: 'B.4', cluster: 'tokyo', type: 'T80', beds: 4, baths: 3, living: 2, kitchen: 1, carport: 2, lt: 90, lb: 80, priceMillion: 960, status: 'Tersedia', pos: 'inner' },
  { id: 'B.5', cluster: 'tokyo', type: 'T80', beds: 4, baths: 3, living: 2, kitchen: 1, carport: 2, lt: 90, lb: 80, priceMillion: 940, status: 'Tersedia', pos: 'inner' },
  { id: 'B.6', cluster: 'tokyo', type: 'T80', beds: 3, baths: 2, living: 1, kitchen: 1, carport: 2, lt: 90, lb: 70, priceMillion: 850, status: 'Tersedia', pos: 'inner' },
  { id: 'B.7', cluster: 'tokyo', type: 'T80', beds: 4, baths: 3, living: 2, kitchen: 1, carport: 2, lt: 125, lb: 80, priceMillion: 1090, status: 'Tersedia', pos: 'hook' },

  // OSAKA (9 Units) - T60 & T80
  { id: 'A.1', cluster: 'osaka', type: 'T80', beds: 4, baths: 3, living: 2, kitchen: 1, carport: 2, lt: 90, lb: 80, priceMillion: 960, status: 'Tersedia', pos: 'gate' },
  { id: 'A.2', cluster: 'osaka', type: 'T60', beds: 3, baths: 2, living: 1, kitchen: 1, carport: 2, lt: 90, lb: 60, priceMillion: 930, status: 'Tersedia', pos: 'inner' },
  { id: 'A.3', cluster: 'osaka', type: 'T60', beds: 3, baths: 2, living: 1, kitchen: 1, carport: 2, lt: 90, lb: 60, priceMillion: 840, status: 'Tersedia', pos: 'inner' },
  { id: 'A.4', cluster: 'osaka', type: 'T80', beds: 4, baths: 3, living: 2, kitchen: 1, carport: 2, lt: 90, lb: 80, priceMillion: 930, status: 'Tersedia', pos: 'inner' },
  { id: 'A.5', cluster: 'osaka', type: 'T60', beds: 3, baths: 2, living: 1, kitchen: 1, carport: 2, lt: 90, lb: 60, priceMillion: 960, status: 'Tersedia', pos: 'inner' },
  { id: 'A.6', cluster: 'osaka', type: 'T80', beds: 4, baths: 3, living: 2, kitchen: 1, carport: 2, lt: 100, lb: 80, priceMillion: 1025, status: 'Tersedia', pos: 'inner' },
  { id: 'A.7', cluster: 'osaka', type: 'T80', beds: 4, baths: 3, living: 2, kitchen: 1, carport: 2, lt: 100, lb: 80, priceMillion: 905, status: 'Tersedia', pos: 'inner' },
  { id: 'A.8', cluster: 'osaka', type: 'T80', beds: 4, baths: 3, living: 2, kitchen: 1, carport: 2, lt: 110, lb: 80, priceMillion: 1005, status: 'Tersedia', pos: 'hook' },
  { id: 'A.9', cluster: 'osaka', type: 'T80', beds: 4, baths: 3, living: 2, kitchen: 1, carport: 2, lt: 110, lb: 80, priceMillion: 1150, status: 'Tersedia', pos: 'hook' },
];

let catalogFilterState = {
  type: 'all',
  lot: 'all',
  price: 'all',
  pos: 'all'
};
let catalogSortState = 'rec';

const SHOWCASE_CLUSTER_DATA = {
  nagoya: {
    name: 'Nagoya',
    tagline: 'Tipe compact dengan rooftop pribadi.',
    priceText: 'Rp 650 Juta',
    bannerImg: 'assets/drive/gate-official.jpg?v=20261203_official_renders',
    avail: 14,
    total: 15,
    lb: '60 / 80 m²',
    lt: '63–99 m²',
    beds: '3-4',
    baths: '2-3',
    floors: '2 Lantai',
    legal: 'SHM · AJB',
    units: [
      { id: 'A.02', beds: 3, baths: 2, lt: 88, price: 'Rp 925 Juta', status: 'Tersedia', img: 'assets/drive/house.jpeg?v=20261203_official_renders' },
      { id: 'A.03', beds: 4, baths: 3, lt: 88, price: 'Rp 910 Juta', status: 'Tersedia', img: 'assets/drive/housee.jpeg?v=20261203_official_renders' },
      { id: 'A.04', beds: 3, baths: 2, lt: 88, price: 'Rp 890 Juta', status: 'Tersedia', img: 'assets/drive/dalam-9.png?v=20261203_official_renders' },
      { id: 'A.05', beds: 4, baths: 3, lt: 88, price: 'Rp 800 Juta', status: 'Tersedia', img: 'assets/drive/dalam-6.png?v=20261203_official_renders' },
      { id: 'A.06', beds: 3, baths: 2, lt: 88, price: 'Rp 800 Juta', status: 'Tersedia', img: 'assets/drive/house.jpeg?v=20261203_official_renders' },
      { id: 'A.07', beds: 4, baths: 3, lt: 88, price: 'Rp 890 Juta', status: 'Tersedia', img: 'assets/drive/housee.jpeg?v=20261203_official_renders' },
      { id: 'A.08', beds: 3, baths: 2, lt: 88, price: 'Rp 920 Juta', status: 'Tersedia', img: 'assets/drive/dalam-9.png?v=20261203_official_renders' },
      { id: 'A.09', beds: 4, baths: 3, lt: 88, price: 'Rp 935 Juta', status: 'Tersedia', img: 'assets/drive/dalam-6.png?v=20261203_official_renders' },
      { id: 'B.02', beds: 3, baths: 2, lt: 63, price: 'Rp 650 Juta', status: 'Tersedia', img: 'assets/drive/house.jpeg?v=20261203_official_renders' },
      { id: 'B.03', beds: 3, baths: 2, lt: 63, price: 'Rp 650 Juta', status: 'Tersedia', img: 'assets/drive/housee.jpeg?v=20261203_official_renders' },
      { id: 'B.04', beds: 3, baths: 2, lt: 63, price: 'Rp 650 Juta', status: 'Tersedia', img: 'assets/drive/dalam-9.png?v=20261203_official_renders' },
      { id: 'B.05', beds: 4, baths: 3, lt: 99, price: 'Rp 925 Juta', status: 'Tersedia', img: 'assets/drive/dalam-6.png?v=20261203_official_renders' },
      { id: 'B.06', beds: 4, baths: 3, lt: 99, price: 'Rp 1,045 Milyar', status: 'Tersedia', img: 'assets/drive/house.jpeg?v=20261203_official_renders' },
      { id: 'B.07', beds: 4, baths: 3, lt: 99, price: 'Rp 1,095 Milyar', status: 'Tersedia', img: 'assets/drive/housee.jpeg?v=20261203_official_renders' },
      { id: 'A.01', beds: 3, baths: 2, lt: 88, price: 'Rp 0 (Terjual)', status: 'Terjual', img: 'assets/drive/dalam-9.png?v=20261203_official_renders' }
    ]
  },
  tokyo: {
    name: 'Tokyo',
    tagline: 'Desain modern minimalis bernuansa Jepang.',
    priceText: 'Rp 775 Juta',
    bannerImg: 'assets/drive/housee.jpeg?v=20261203_official_renders',
    avail: 7,
    total: 7,
    lb: '60 / 80 m²',
    lt: '90–125 m²',
    beds: '3-4',
    baths: '2-3',
    floors: '2 Lantai',
    legal: 'SHM · AJB',
    units: [
      { id: 'B.1', beds: 4, baths: 3, lt: 90, price: 'Rp 960 Juta', status: 'Tersedia', img: 'assets/drive/dalam-6.png?v=20261203_official_renders' },
      { id: 'B.2', beds: 4, baths: 3, lt: 90, price: 'Rp 940 Juta', status: 'Tersedia', img: 'assets/drive/housee.jpeg?v=20261203_official_renders' },
      { id: 'B.3', beds: 3, baths: 2, lt: 93, price: 'Rp 775 Juta', status: 'Tersedia', img: 'assets/drive/house.jpeg?v=20261203_official_renders' },
      { id: 'B.4', beds: 4, baths: 3, lt: 90, price: 'Rp 960 Juta', status: 'Tersedia', img: 'assets/drive/dalam-9.png?v=20261203_official_renders' },
      { id: 'B.5', beds: 4, baths: 3, lt: 90, price: 'Rp 940 Juta', status: 'Tersedia', img: 'assets/drive/dalam-6.png?v=20261203_official_renders' },
      { id: 'B.6', beds: 3, baths: 2, lt: 90, price: 'Rp 850 Juta', status: 'Tersedia', img: 'assets/drive/house.jpeg?v=20261203_official_renders' },
      { id: 'B.7', beds: 4, baths: 3, lt: 125, price: 'Rp 1,09 Milyar', status: 'Tersedia', img: 'assets/drive/housee.jpeg?v=20261203_official_renders' }
    ]
  },
  osaka: {
    name: 'Osaka',
    tagline: 'Hunian elegan dengan carport 2 mobil penuh.',
    priceText: 'Rp 840 Juta',
    bannerImg: 'assets/drive/house.jpeg?v=20261203_official_renders',
    avail: 9,
    total: 9,
    lb: '60 / 80 m²',
    lt: '90–110 m²',
    beds: '3-4',
    baths: '2-3',
    floors: '2 Lantai',
    legal: 'SHM · AJB',
    units: [
      { id: 'A.1', beds: 4, baths: 3, lt: 90, price: 'Rp 960 Juta', status: 'Tersedia', img: 'assets/drive/housee.jpeg?v=20261203_official_renders' },
      { id: 'A.2', beds: 3, baths: 2, lt: 90, price: 'Rp 930 Juta', status: 'Tersedia', img: 'assets/drive/house.jpeg?v=20261203_official_renders' },
      { id: 'A.3', beds: 3, baths: 2, lt: 90, price: 'Rp 840 Juta', status: 'Tersedia', img: 'assets/drive/dalam-9.png?v=20261203_official_renders' },
      { id: 'A.4', beds: 4, baths: 3, lt: 90, price: 'Rp 930 Juta', status: 'Tersedia', img: 'assets/drive/dalam-6.png?v=20261203_official_renders' },
      { id: 'A.5', beds: 3, baths: 2, lt: 90, price: 'Rp 960 Juta', status: 'Tersedia', img: 'assets/drive/house.jpeg?v=20261203_official_renders' },
      { id: 'A.6', beds: 4, baths: 3, lt: 100, price: 'Rp 1,025 Milyar', status: 'Tersedia', img: 'assets/drive/housee.jpeg?v=20261203_official_renders' },
      { id: 'A.7', beds: 4, baths: 3, lt: 100, price: 'Rp 905 Juta', status: 'Tersedia', img: 'assets/drive/dalam-9.png?v=20261203_official_renders' },
      { id: 'A.8', beds: 4, baths: 3, lt: 110, price: 'Rp 1,005 Milyar', status: 'Tersedia', img: 'assets/drive/dalam-6.png?v=20261203_official_renders' },
      { id: 'A.9', beds: 4, baths: 3, lt: 110, price: 'Rp 1,15 Milyar', status: 'Tersedia', img: 'assets/drive/housee.jpeg?v=20261203_official_renders' }
    ]
  }
};

const CAROUSEL_PREV_ICON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M15 18l-6-6 6-6"></path></svg>';
const CAROUSEL_NEXT_ICON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M9 6l6 6-6 6"></path></svg>';
const CAROUSEL_PAUSE_ICON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><rect x="7" y="5" width="3.4" height="14" rx="1"></rect><rect x="13.6" y="5" width="3.4" height="14" rx="1"></rect></svg>';
const CAROUSEL_PLAY_ICON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10-6.5a1 1 0 0 0 0-1.72l-10-6.5A1 1 0 0 0 8 5.5z"></path></svg>';

function setupLandingCarousel(track, options = {}) {
  if (!track || track.dataset.carouselReady === '1') return;
  const slides = Array.from(track.children);
  if (slides.length < 2) return;

  track.dataset.carouselReady = '1';
  track.classList.add('is-carousel-track');
  track.setAttribute('role', 'region');
  track.setAttribute('aria-roledescription', 'carousel');
  track.setAttribute('aria-label', options.label || 'Galeri geser');
  // Swipe-only carousels stay reachable and scrollable from the keyboard.
  if (options.controls === false) track.setAttribute('tabindex', '0');

  slides.forEach((slide, index) => {
    slide.classList.add('is-carousel-slide');
    slide.setAttribute('role', 'group');
    slide.setAttribute('aria-roledescription', 'slide');
    slide.setAttribute('aria-label', `${index + 1} dari ${slides.length}`);
  });

  const auto = !!options.auto && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const controls = document.createElement('div');
  controls.className = 'carousel-controls';
  controls.innerHTML = `
    <button type="button" class="carousel-btn is-prev" aria-label="Slide sebelumnya">${CAROUSEL_PREV_ICON}</button>
    <div class="carousel-dots" role="group" aria-label="Pilih slide"></div>
    <button type="button" class="carousel-btn is-next" aria-label="Slide berikutnya">${CAROUSEL_NEXT_ICON}</button>
    ${auto ? `<button type="button" class="carousel-btn is-toggle" aria-label="Jeda geser otomatis">${CAROUSEL_PAUSE_ICON}</button>` : ''}
  `;
  if (options.controls !== false) track.insertAdjacentElement('afterend', controls);

  const prevBtn = controls.querySelector('.is-prev');
  const nextBtn = controls.querySelector('.is-next');
  const toggleBtn = controls.querySelector('.is-toggle');
  const dotsWrap = controls.querySelector('.carousel-dots');
  let dots = [];

  const renderDots = () => {
    const count = maxIndex() + 1;
    if (dotsWrap.dataset.count === String(count)) return;
    dotsWrap.dataset.count = String(count);
    dotsWrap.innerHTML = '';
    dots = [];
    for (let index = 0; index < count; index += 1) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'carousel-dot';
      dot.setAttribute('aria-label', `Ke posisi ${index + 1} dari ${count}`);
      dot.addEventListener('click', () => goTo(index));
      dotsWrap.appendChild(dot);
      dots.push(dot);
    }
  };

  let userPaused = false;
  let hovered = false;
  let focused = false;
  let timer = null;

  const slideStart = (index) => slides[index].offsetLeft - slides[0].offsetLeft;

  const currentIndex = () => {
    let best = 0;
    let bestDelta = Infinity;
    slides.forEach((_, index) => {
      const delta = Math.abs(slideStart(index) - track.scrollLeft);
      if (delta < bestDelta) {
        bestDelta = delta;
        best = index;
      }
    });
    return best;
  };

  const maxIndex = () => {
    const maxScroll = track.scrollWidth - track.clientWidth;
    let index = 0;
    slides.forEach((_, i) => {
      if (slideStart(i) <= maxScroll + 6) index = i;
    });
    return index;
  };

  const sync = () => {
    const index = currentIndex();
    dots.forEach((dot, i) => {
      const active = i === index;
      dot.classList.toggle('is-active', active);
      if (active) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
    prevBtn.disabled = index <= 0;
    nextBtn.disabled = index >= maxIndex();
  };

  function goTo(index) {
    if (!track.clientWidth) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    const target = Math.max(0, Math.min(slideStart(Math.max(0, Math.min(index, slides.length - 1))), maxScroll));
    track.scrollTo({ left: target, behavior: 'smooth' });
    window.setTimeout(sync, 320);
  }

  const refresh = () => {
    const hasOverflow = track.clientWidth > 0 && track.scrollWidth > track.clientWidth + 4;
    controls.hidden = !hasOverflow;
    if (hasOverflow) {
      renderDots();
      sync();
    }
  };

  prevBtn.addEventListener('click', () => goTo(currentIndex() - 1));
  nextBtn.addEventListener('click', () => goTo(currentIndex() + 1));
  track.addEventListener('scroll', () => window.requestAnimationFrame(sync), { passive: true });

  const setHover = (value) => { hovered = value; };
  [track, controls].forEach((node) => {
    node.addEventListener('pointerenter', () => setHover(true));
    node.addEventListener('pointerleave', () => setHover(false));
    node.addEventListener('focusin', () => { focused = true; });
    node.addEventListener('focusout', () => { focused = false; });
  });

  const updateToggle = () => {
    if (!toggleBtn) return;
    toggleBtn.innerHTML = userPaused ? CAROUSEL_PLAY_ICON : CAROUSEL_PAUSE_ICON;
    toggleBtn.setAttribute('aria-label', userPaused ? 'Lanjutkan geser otomatis' : 'Jeda geser otomatis');
  };

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      userPaused = !userPaused;
      updateToggle();
      startAuto();
    });
    updateToggle();
  }

  function startAuto() {
    if (!auto) return;
    if (timer) window.clearInterval(timer);
    timer = window.setInterval(() => {
      if (userPaused || hovered || focused || document.hidden || !track.offsetParent) return;
      const total = maxIndex();
      if (total <= 0) return;
      const index = currentIndex();
      goTo(index >= total ? 0 : index + 1);
    }, options.interval || 6500);
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) refresh();
  });

  if (typeof ResizeObserver === 'function') {
    new ResizeObserver(refresh).observe(track);
  } else {
    window.addEventListener('resize', refresh);
  }

  refresh();
  startAuto();
}

function initLandingCarousels() {
  setupLandingCarousel(document.querySelector('#panelBeranda .testimonial-cards-grid'), {
    controls: false,
    auto: true,
    interval: 4500,
    label: 'Testimoni pembeli'
  });
  if (document.querySelector('#panelBeranda .social-latest-grid')) {
    initLandingCoverflow();
  }
}

function initLandingCoverflow() {
  const section = document.getElementById('secMediaSosialResmi');
  const track = section?.querySelector('.social-latest-grid');
  if (!track || track.dataset.coverflowReady === '1') return;

  track.dataset.coverflowReady = '1';
  track.classList.remove('is-carousel-track');
  track.classList.add('is-coverflow');

  const wrap = track.parentElement;
  section?.querySelectorAll('.social-coverflow-controls').forEach((el) => el.remove());

  const cards = Array.from(track.querySelectorAll('.social-post-card'));
  if (!cards.length) return;

  cards.forEach((card, i) => {
    card.dataset.index = String(i);
  });

  let activeIndex = 0;
  let autoTimer = null;

  function updateCoverflowMeta(activeCard) {
    if (!wrap || !activeCard) return;
    const platformEl = activeCard.querySelector('.social-post-platform');
    const metaEl = activeCard.querySelector('.social-post-meta');
    const titleEl = activeCard.querySelector('.social-post-title');
    const excerptEl = activeCard.querySelector('.social-post-excerpt');

    let metaContainer = wrap.querySelector('.social-coverflow-meta');
    if (!metaContainer) {
      metaContainer = document.createElement('div');
      metaContainer.className = 'social-coverflow-meta';
      wrap.appendChild(metaContainer);
    }

    const platform = (platformEl?.textContent || '').trim().toUpperCase();
    const rawMeta = (metaEl?.textContent || '').split('·')[0].trim().toUpperCase();
    const byline = [platform, rawMeta].filter(Boolean).join(' \u00b7 ');

    metaContainer.innerHTML = '';

    const titleSpan = document.createElement('h3');
    titleSpan.className = 'title-text';
    titleSpan.textContent = titleEl?.textContent?.trim() || '';
    metaContainer.appendChild(titleSpan);

    if (byline) {
      const metaSpan = document.createElement('span');
      metaSpan.className = 'meta-text';
      metaSpan.textContent = byline;
      metaContainer.appendChild(metaSpan);
    }

    if (excerptEl?.textContent?.trim()) {
      const excerptSpan = document.createElement('p');
      excerptSpan.className = 'excerpt-text';
      excerptSpan.textContent = excerptEl.textContent.trim();
      metaContainer.appendChild(excerptSpan);
    }
  }

  function updateCoverflow(index) {
    const total = cards.length;
    activeIndex = ((index % total) + total) % total;
    const half = Math.floor(total / 2);

    cards.forEach((card, i) => {
      let offset = i - activeIndex;
      if (offset > half) offset -= total;
      if (offset < -half) offset += total;

      const isActive = offset === 0;
      card.classList.toggle('is-active', isActive);
      card.setAttribute('aria-current', isActive ? 'true' : 'false');

      if (offset === 0) {
        card.dataset.pos = 'center';
      } else if (offset === -1) {
        card.dataset.pos = 'prev';
      } else if (offset === 1) {
        card.dataset.pos = 'next';
      } else {
        card.dataset.pos = 'hidden';
      }
    });

    updateCoverflowMeta(cards[activeIndex]);
  }

  function stopAuto() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  function startAuto() {
    stopAuto();
    if (cards.length < 2) return;
    autoTimer = setInterval(() => {
      updateCoverflow(activeIndex + 1);
    }, 3800);
  }

  cards.forEach((card, i) => {
    card.addEventListener('click', (e) => {
      if (i !== activeIndex) {
        e.preventDefault();
        updateCoverflow(i);
        startAuto();
      }
    });
  });

  if (wrap) {
    wrap.addEventListener('mouseenter', stopAuto);
    wrap.addEventListener('mouseleave', startAuto);
    wrap.addEventListener('focusin', stopAuto);
    wrap.addEventListener('focusout', startAuto);
    wrap.addEventListener('touchstart', stopAuto, { passive: true });
    wrap.addEventListener('touchend', startAuto, { passive: true });
  }

  updateCoverflow(activeIndex);
  startAuto();
}

function initPillarDialog() {
  const dialog = document.getElementById('pillarDialog');
  if (!dialog || dialog.dataset.ready === '1') return;
  const items = Array.from(document.querySelectorAll('#secNilaiLebihInvestasi .invest-pillar-item'));
  if (!items.length) return;
  dialog.dataset.ready = '1';

  const imgEl = document.getElementById('pillarDialogImg');
  const badgeEl = document.getElementById('pillarDialogBadge');
  const titleEl = document.getElementById('pillarDialogTitle');
  const descEl = document.getElementById('pillarDialogDesc');
  const ctaBtn = document.getElementById('pillarDialogCta');

  const actions = {
    units: { label: 'Lihat Pilihan Unit', run: () => switchLandingTab('Unit') },
    surat: { label: 'Telusuri 99 Keunggulan', run: () => switchLandingTab('SuratCinta') },
    map: {
      label: 'Buka Peta Lokasi',
      run: () => {
        switchLandingTab('Beranda');
        const section = document.getElementById('secLokasiRadius');
        if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    whatsapp: {
      label: 'Tanya Kavling via WhatsApp',
      run: () => window.open(`https://wa.me/628174983251?text=${encodeURIComponent('Halo, saya ingin bertanya tentang kavling The Park Townhouse.')}`, '_blank', 'noopener')
    }
  };

  const open = (item) => {
    const img = item.querySelector('.pillar-thumb-img');
    const title = item.querySelector('.pillar-title');
    const desc = item.querySelector('.pillar-desc');
    const badge = item.querySelector('.pillar-num-badge');
    const action = actions[item.dataset.cta] || actions.units;

    imgEl.src = img ? (img.currentSrc || img.src) : '';
    imgEl.alt = img ? img.alt : '';
    titleEl.textContent = title ? title.textContent.replace(/\s+/g, ' ').trim() : '';
    descEl.textContent = desc ? desc.textContent.trim() : '';
    badgeEl.textContent = badge ? badge.textContent.trim() : '';
    badgeEl.hidden = !badge;
    ctaBtn.textContent = action.label;
    ctaBtn.onclick = () => {
      dialog.close();
      action.run();
    };

    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  };

  items.forEach((item) => {
    item.addEventListener('click', () => open(item));
    item.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        open(item);
      }
    });
  });

  document.getElementById('pillarDialogClose')?.addEventListener('click', () => dialog.close());
  document.getElementById('pillarDialogDismiss')?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
}

function initLandingPage() {
  updateBottomBarVisibility();
  scheduleLeafPrime();
  setTimeout(initBerandaLeafletMap, 300);
  buildClusterCarousel();
  switchBerandaShowcaseCluster('nagoya');
  initBerandaPackageRotation();
  renderLandingUnits();
  switchLandingSiteplan('nagoya');
  setTimeout(recalculateSuratPayment, 400);
  initLandingNavbarScrollTrigger();
  initMetricsCounterAnimation();
  initProductCardAutoSliders();
  bindSlideshowPauseTargets();
  initLandingCarousels();
  initPillarDialog();
}

function bindSlideshowPauseTargets() {
  const bindPause = (el, handler) => {
    if (!el || el.dataset.pauseBound === '1') return;
    el.dataset.pauseBound = '1';
    el.addEventListener('pointerdown', handler, { passive: true });
  };
  bindPause(document.getElementById('showcaseHeroCard'), stopShowcaseAutoplay);
  bindPause(document.getElementById('berandaPackageCard'), stopBerandaPackageRotation);
  bindPause(document.getElementById('facilityVisualFrame'), stopFacilityAutoplayOnInteraction);
  bindPause(document.getElementById('landingVideoCard'), stopLandingVideoAutoOnInteraction);
}

const SHOWCASE_CLUSTER_KEYS = ['nagoya', 'osaka', 'tokyo'];

const SHOWCASE_STAT_ICONS = [
  '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline>',
  '<rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="12" y1="3" x2="12" y2="21"></line>',
  '<polygon points="3 20 8 4 21 4 16 20 3 20"></polygon>',
  '<rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="12" x2="21" y2="12"></line><line x1="12" y1="3" x2="12" y2="21"></line>',
  '<path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7"></path><path d="M2 12h20"></path><path d="M7 12V7a3 3 0 0 1 6 0v5"></path>',
  '<path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>'
];

const BERANDA_PACKAGES = [
  {
    badge: 'PAKET PLATINUM',
    title: 'The Platinum Japandi',
    specs: 'LB 80 & 95 m² · LT 90–125 m² · 3–4 Kamar · 2 Mandi',
    price: 'Rp 860 Juta',
    img: 'assets/drive/view-plat.jpg?v=20261209_beranda_reorg3',
    alt: 'Paket Platinum The Park Townhouse'
  },
  {
    badge: 'PAKET DIAMOND',
    title: 'The Diamond Japandi',
    specs: 'LB 95 & 110 m² · LT 90–110 m² · 3–4 Kamar · 2–3 Mandi',
    price: 'Rp 990 Juta',
    img: 'assets/drive/view-diamond.jpg?v=20261209_beranda_reorg3',
    alt: 'Paket Diamond The Park Townhouse'
  },
  {
    badge: 'PAKET GOLD',
    title: 'The Gold Japandi',
    specs: 'LB 75 m² · LT 63 m² · 3 Kamar · 2 Mandi',
    price: 'Rp 698 Juta',
    img: 'assets/drive/view-gold.jpg?v=20261209_beranda_reorg3',
    alt: 'Paket Gold The Park Townhouse'
  }
];

let berandaPackageIndex = 0;
let berandaPackageTimer = null;
let berandaPackageSwapTimer = null;
let showcaseClusterIndex = 0;
let showcaseAutoplayTimer = null;
let showcaseAutoplayStopped = false;

function showcaseStatItem(iconIndex, strong, label) {
  return `<div class="showcase-stat-item">` +
    `<span class="stat-icon"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">${SHOWCASE_STAT_ICONS[iconIndex]}</svg></span>` +
    `<div class="stat-text-wrap"><strong>${strong}</strong><span>${label}</span></div>` +
    `</div>`;
}

function renderShowcaseSlide(key) {
  const d = SHOWCASE_CLUSTER_DATA[key];
  return `<article class="castle-slide theme-${key}" data-cluster="${key}" role="group" aria-roledescription="slide" aria-label="Klaster ${d.name}">` +
    `<div class="castle-card-header">` +
    `<div class="castle-title-row"><h3 class="castle-name">${d.name}</h3><span class="castle-gold-dot"></span></div>` +
    `<p class="castle-tagline">${d.tagline}</p>` +
    `</div>` +
    `<div class="castle-visual-banner">` +
    `<img src="${d.bannerImg}" alt="Klaster ${d.name}" class="castle-banner-img" loading="lazy" />` +
    `<div class="castle-banner-vignette"></div>` +
    `<div class="castle-price-block"><span class="castle-price-lbl">HARGA MULAI</span><strong class="castle-price-val">${d.priceText}</strong></div>` +
    `</div>` +
    `</article>`;
}

function renderShowcaseStats(key) {
  const d = SHOWCASE_CLUSTER_DATA[key];
  if (!d) return;
  const grid = document.getElementById('showcaseStatsGrid');
  if (grid) {
    grid.innerHTML = [
      showcaseStatItem(0, `${d.avail} Unit`, 'TERSEDIA'),
      showcaseStatItem(1, d.lb, 'LB MULAI'),
      showcaseStatItem(2, d.lt, 'LT MULAI'),
      showcaseStatItem(3, d.beds, 'K. TIDUR'),
      showcaseStatItem(4, d.baths, 'K. MANDI'),
      showcaseStatItem(5, d.floors || '2 Lantai', d.legal || 'SHM \u00b7 AJB')
    ].join('');
  }
  const kicker = document.getElementById('showcaseStatsKicker');
  if (kicker) kicker.textContent = `Ringkasan Klaster ${d.name}`;
}

function buildClusterCarousel() {
  const track = document.getElementById('castleCarouselTrack');
  if (!track || track.dataset.ready === '1') return;
  track.dataset.ready = '1';
  track.innerHTML = SHOWCASE_CLUSTER_KEYS.map(renderShowcaseSlide).join('');

  const dotsWrap = document.getElementById('castleCarouselDots');
  if (dotsWrap) {
    dotsWrap.innerHTML = SHOWCASE_CLUSTER_KEYS.map((key, i) =>
      `<button type="button" class="castle-carousel-dot" data-index="${i}" role="tab" aria-label="Tampilkan klaster ${SHOWCASE_CLUSTER_DATA[key].name}"></button>`
    ).join('');
    dotsWrap.addEventListener('click', event => {
      const dot = event.target.closest('.castle-carousel-dot');
      if (!dot) return;
      stopShowcaseAutoplay();
      applyShowcaseCarousel(Number(dot.dataset.index));
    });
  }

  const prevBtn = document.getElementById('castleCarouselPrev');
  if (prevBtn) prevBtn.addEventListener('click', () => {
    stopShowcaseAutoplay();
    applyShowcaseCarousel(showcaseClusterIndex - 1);
  });
  const nextBtn = document.getElementById('castleCarouselNext');
  if (nextBtn) nextBtn.addEventListener('click', () => {
    stopShowcaseAutoplay();
    applyShowcaseCarousel(showcaseClusterIndex + 1);
  });

  bindShowcaseSwipe();

  const card = document.getElementById('showcaseHeroCard');
  if (card && card.dataset.autoplayBound !== '1') {
    card.dataset.autoplayBound = '1';
    card.addEventListener('mouseenter', pauseShowcaseAutoplay);
    card.addEventListener('mouseleave', resumeShowcaseAutoplay);
    card.addEventListener('focusin', pauseShowcaseAutoplay);
    card.addEventListener('focusout', resumeShowcaseAutoplay);
  }

  startShowcaseAutoplay();
  applyShowcaseCarousel(showcaseClusterIndex, { instant: true });
}

function bindShowcaseSwipe() {
  const viewport = document.getElementById('castleCarouselViewport');
  if (!viewport || viewport.dataset.swipeBound === '1') return;
  viewport.dataset.swipeBound = '1';
  let startX = 0;
  let tracking = false;
  viewport.addEventListener('pointerdown', event => {
    if (event.target.closest('.castle-carousel-arrow')) return;
    stopShowcaseAutoplay();
    tracking = true;
    startX = event.clientX;
    if (viewport.setPointerCapture) viewport.setPointerCapture(event.pointerId);
  });
  viewport.addEventListener('pointerup', event => {
    if (!tracking) return;
    tracking = false;
    const delta = event.clientX - startX;
    if (Math.abs(delta) < 40) return;
    stopShowcaseAutoplay();
    applyShowcaseCarousel(showcaseClusterIndex + (delta < 0 ? 1 : -1));
  });
  viewport.addEventListener('pointercancel', () => { tracking = false; });
}

function startShowcaseAutoplay() {
  if (showcaseAutoplayStopped) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  clearInterval(showcaseAutoplayTimer);
  showcaseAutoplayTimer = setInterval(() => {
    const panel = document.getElementById('panelBeranda');
    if (document.hidden || !panel || !panel.classList.contains('is-active')) return;
    applyShowcaseCarousel(showcaseClusterIndex + 1);
  }, 6500);
}

function pauseShowcaseAutoplay() {
  clearInterval(showcaseAutoplayTimer);
}

function resumeShowcaseAutoplay() {
  if (!showcaseAutoplayStopped) startShowcaseAutoplay();
}

function stopShowcaseAutoplay() {
  showcaseAutoplayStopped = true;
  clearInterval(showcaseAutoplayTimer);
}

function renderBerandaPackage(index, animate) {
  const total = BERANDA_PACKAGES.length;
  const idx = ((index % total) + total) % total;
  berandaPackageIndex = idx;
  const pkg = BERANDA_PACKAGES[idx];
  const card = document.getElementById('berandaPackageCard');

  const apply = () => {
    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };
    setText('berandaPkgBadge', pkg.badge);
    setText('berandaPkgTitle', pkg.title);
    setText('berandaPkgSpecs', pkg.specs);
    setText('berandaPkgPrice', pkg.price);
    const img = document.getElementById('berandaPkgImg');
    if (img) {
      img.src = pkg.img;
      img.alt = pkg.alt;
    }
    if (card) card.setAttribute('aria-label', `Buka katalog unit untuk ${pkg.title}`);
    const dots = document.getElementById('berandaPkgDots');
    if (dots) Array.prototype.forEach.call(dots.children, (dot, i) => {
      if (i === idx) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
  };

  if (animate && card) {
    card.classList.add('is-switching');
    clearTimeout(berandaPackageSwapTimer);
    berandaPackageSwapTimer = setTimeout(() => {
      apply();
      card.classList.remove('is-switching');
    }, 180);
    return;
  }
  apply();
}

function startBerandaPackageRotation() {
  clearInterval(berandaPackageTimer);
  berandaPackageTimer = setInterval(() => {
    const panel = document.getElementById('panelBeranda');
    if (document.hidden || !panel || !panel.classList.contains('is-active')) return;
    const animate = !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    renderBerandaPackage(berandaPackageIndex + 1, animate);
  }, 5000);
}

function stopBerandaPackageRotation() {
  clearInterval(berandaPackageTimer);
  berandaPackageTimer = null;
}

function initBerandaPackageRotation() {
  const stage = document.querySelector('#berandaPaketUnit .bpu-stage');
  if (!stage || stage.dataset.ready === '1') return;
  stage.dataset.ready = '1';

  stage.innerHTML = BERANDA_PACKAGES.map((pkg, i) => `
    <button type="button" class="showcase-diamond-card"${i === 0 ? ' id="berandaPackageCard"' : ''}
      onclick="switchLandingTab('Unit')" aria-label="Buka katalog unit untuk ${pkg.title}">
      <span class="sdc-media">
        <img src="${pkg.img}" alt="${pkg.alt}" class="sdc-bg" loading="lazy" />
        <span class="sdc-badge">${pkg.badge}</span>
      </span>
      <span class="sdc-content">
        <span class="sdc-text">
          <span class="sdc-title">${pkg.title}</span>
          <span class="sdc-specs">${pkg.specs}</span>
          <span class="sdc-price-row">
            <span class="sdc-price-prefix">Mulai</span>
            <strong class="sdc-price">${pkg.price}</strong>
          </span>
        </span>
        <span class="sdc-cta" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2">
            <path d="M5 12h14"></path>
            <path d="M13 6l6 6-6 6"></path>
          </svg>
        </span>
      </span>
    </button>
  `).join('');

  setupLandingCarousel(stage, {
    controls: false,
    auto: true,
    interval: 4200,
    label: 'Pilihan paket hunian'
  });
}

function applyShowcaseCarousel(index, options) {
  const total = SHOWCASE_CLUSTER_KEYS.length;
  const idx = ((index % total) + total) % total;
  showcaseClusterIndex = idx;

  const track = document.getElementById('castleCarouselTrack');
  if (track) {
    if (options && options.instant) track.classList.add('no-transition');
    track.style.transform = `translateX(-${idx * 100}%)`;
    Array.prototype.forEach.call(track.children, (slide, i) => {
      const active = i === idx;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', active ? 'false' : 'true');
    });
    if (options && options.instant) requestAnimationFrame(() => track.classList.remove('no-transition'));
  }

  const dots = document.getElementById('castleCarouselDots');
  if (dots) Array.prototype.forEach.call(dots.children, (dot, i) => {
    if (i === idx) dot.setAttribute('aria-current', 'true');
    else dot.removeAttribute('aria-current');
  });

  syncShowcaseClusterUI(SHOWCASE_CLUSTER_KEYS[idx]);
}

function syncShowcaseClusterUI(key) {
  const capitalized = key.charAt(0).toUpperCase() + key.slice(1);
  document.querySelectorAll('#berandaShowcaseClusterTabs .cluster-pill-btn').forEach(btn => {
    btn.classList.toggle('is-active', btn.id === `btnShowcase${capitalized}`);
  });
  const pageBtn = document.getElementById(`btnPageCluster${capitalized}`);
  if (pageBtn) {
    document.querySelectorAll('#siteplanClusterTabs .f-sub-pill').forEach(btn => btn.classList.remove('is-active'));
    pageBtn.classList.add('is-active');
  }
  const heroCard = document.getElementById('showcaseHeroCard');
  if (heroCard) {
    heroCard.classList.remove('theme-nagoya', 'theme-tokyo', 'theme-osaka');
    heroCard.classList.add(`theme-${key}`);
  }
  renderShowcaseStats(key);
}

function switchBerandaShowcaseCluster(clusterKey) {
  const key = String(clusterKey || 'nagoya').toLowerCase();
  const idx = SHOWCASE_CLUSTER_KEYS.indexOf(key);
  applyShowcaseCarousel(idx < 0 ? 0 : idx);
}

function scrollToClusterUnits(clusterKey) {
  const norm = clusterKey.charAt(0).toUpperCase() + clusterKey.slice(1).toLowerCase();
  const el = document.getElementById(`clusterSection${norm}`);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function sortCatalog(sortVal) {
  catalogSortState = sortVal;
  renderLandingUnits();
}

function toggleUnitFilterCard() {
  const wrapper = document.getElementById('filterControlsWrapper');
  const toggleBtn = document.getElementById('unitFilterToggleBtn');
  if (!wrapper || !toggleBtn) return;

  const isOpen = wrapper.style.display !== 'none';
  if (isOpen) {
    wrapper.style.display = 'none';
    toggleBtn.classList.remove('is-open');
    toggleBtn.setAttribute('aria-expanded', 'false');
  } else {
    wrapper.style.display = 'block';
    toggleBtn.classList.add('is-open');
    toggleBtn.setAttribute('aria-expanded', 'true');
  }
}

function updateUnitFilterSummary() {
  const summaryEl = document.getElementById('filterActiveSummary');
  const countBadge = document.getElementById('filterActiveCount');
  if (!summaryEl || !countBadge) return;

  let activeCount = 0;
  const activeLabels = [];

  if (catalogFilterState.type !== 'all') {
    activeCount++;
    activeLabels.push(catalogFilterState.type);
  }
  if (catalogFilterState.lot !== 'all') {
    activeCount++;
    activeLabels.push('LT: ' + catalogFilterState.lot);
  }
  if (catalogFilterState.price !== 'all') {
    activeCount++;
    activeLabels.push('Harga disaring');
  }
  if (catalogFilterState.pos !== 'all') {
    activeCount++;
    activeLabels.push(catalogFilterState.pos);
  }

  if (activeCount === 0) {
    summaryEl.textContent = 'Semua unit ditampilkan';
    countBadge.style.display = 'none';
  } else {
    summaryEl.textContent = activeLabels.join(' · ');
    countBadge.textContent = activeCount;
    countBadge.style.display = 'inline-block';
  }
}

function filterUnitByCluster(clusterKey, btnEl) {
  const container = document.getElementById('unitClusterTabs');
  if (container) {
    container.querySelectorAll('.f-sub-pill, .fasilitas-sub-pill').forEach(btn => {
      btn.classList.remove('is-active');
    });
  }
  if (btnEl) {
    btnEl.classList.add('is-active');
  }

  const secNagoya = document.getElementById('clusterSectionNagoya');
  const secTokyo = document.getElementById('clusterSectionTokyo');
  const secOsaka = document.getElementById('clusterSectionOsaka');

  if (clusterKey === 'all') {
    if (secNagoya) secNagoya.style.display = 'block';
    if (secTokyo) secTokyo.style.display = 'block';
    if (secOsaka) secOsaka.style.display = 'block';
  } else if (clusterKey === 'nagoya') {
    if (secNagoya) secNagoya.style.display = 'block';
    if (secTokyo) secTokyo.style.display = 'none';
    if (secOsaka) secOsaka.style.display = 'none';
  } else if (clusterKey === 'tokyo') {
    if (secNagoya) secNagoya.style.display = 'none';
    if (secTokyo) secTokyo.style.display = 'block';
    if (secOsaka) secOsaka.style.display = 'none';
  } else if (clusterKey === 'osaka') {
    if (secNagoya) secNagoya.style.display = 'none';
    if (secTokyo) secTokyo.style.display = 'none';
    if (secOsaka) secOsaka.style.display = 'block';
  }
}

function filterCatalog(filterType, val, btnEl) {
  catalogFilterState[filterType] = val;
  const parent = btnEl.parentElement;
  if (parent) {
    parent.querySelectorAll('.f-chip').forEach(c => c.classList.remove('is-active'));
    btnEl.classList.add('is-active');
  }
  updateUnitFilterSummary();
  renderLandingUnits();
}

function resetCatalogFilters() {
  catalogFilterState = { type: 'all', lot: 'all', price: 'all', pos: 'all' };
  catalogSortState = 'rec';
  const sortSelect = document.getElementById('catalogSortSelect');
  if (sortSelect) sortSelect.value = 'rec';

  document.querySelectorAll('.filter-chips-scroller, .filter-chips').forEach(group => {
    group.querySelectorAll('.f-chip').forEach((c, idx) => {
      c.classList.toggle('is-active', idx === 0);
    });
  });
  updateUnitFilterSummary();
  renderLandingUnits();
}

function renderLandingUnits() {
  const clusters = ['nagoya', 'tokyo', 'osaka'];
  const unitImages = {
    nagoya: ['assets/drive/nagoya-facade.jpg?v=20261214_cluster_match', 'assets/drive/nagoya-gate.jpg?v=20261214_cluster_match', 'assets/drive/int-km-tidur-1.jpg?v=20261214_cluster_match', 'assets/drive/int-dapur-1.jpg?v=20261214_cluster_match'],
    tokyo: ['assets/drive/tokyo-facade.jpg?v=20261214_cluster_match', 'assets/drive/tokyo-gate.jpg?v=20261214_cluster_match', 'assets/drive/int-km-mandi-1.jpg?v=20261214_cluster_match', 'assets/drive/int-dapur-2.jpg?v=20261214_cluster_match'],
    osaka: ['assets/drive/osaka-facade.jpg?v=20261214_cluster_match', 'assets/drive/osaka-gate.jpg?v=20261214_cluster_match', 'assets/drive/int-r-tamu-1.jpg?v=20261214_cluster_match', 'assets/drive/int-km-tidur-1.jpg?v=20261214_cluster_match']
  };

  clusters.forEach(clusterKey => {
    const gridEl = document.getElementById(`${clusterKey}UnitsGrid`);
    if (!gridEl) return;

    let units = CATALOG_INVENTORY.filter(u => u.cluster === clusterKey);

    // Apply filters
    if (catalogFilterState.type !== 'all') {
      units = units.filter(u => u.type === catalogFilterState.type);
    }
    if (catalogFilterState.lot === 'under80') {
      units = units.filter(u => u.lt < 80);
    } else if (catalogFilterState.lot === '80to90') {
      units = units.filter(u => u.lt >= 80 && u.lt <= 90);
    } else if (catalogFilterState.lot === '91to100') {
      units = units.filter(u => u.lt >= 91 && u.lt <= 100);
    } else if (catalogFilterState.lot === 'above100') {
      units = units.filter(u => u.lt > 100);
    }

    if (catalogFilterState.price === 'under600') {
      units = units.filter(u => u.priceMillion < 600);
    } else if (catalogFilterState.price === '600to750') {
      units = units.filter(u => u.priceMillion >= 600 && u.priceMillion <= 750);
    } else if (catalogFilterState.price === '750to900') {
      units = units.filter(u => u.priceMillion > 750 && u.priceMillion <= 900);
    } else if (catalogFilterState.price === 'above900') {
      units = units.filter(u => u.priceMillion > 900);
    }

    if (catalogFilterState.pos !== 'all') {
      units = units.filter(u => u.pos === catalogFilterState.pos);
    }

    // Apply sorting
    if (catalogSortState === 'price-asc') {
      units.sort((a, b) => a.priceMillion - b.priceMillion);
    } else if (catalogSortState === 'price-desc') {
      units.sort((a, b) => b.priceMillion - a.priceMillion);
    } else if (catalogSortState === 'lot-desc') {
      units.sort((a, b) => b.lt - a.lt);
    }

    if (units.length === 0) {
      gridEl.innerHTML = `<div class="unit-inv-empty">Tidak ada unit yang cocok dengan kombinasi filter ini.</div>`;
      return;
    }

    const imgs = unitImages[clusterKey] || unitImages.nagoya;
    gridEl.innerHTML = units.map((u, idx) => {
      const img = imgs[idx % imgs.length];
      const isAvail = u.status === 'Tersedia';
      const isBooking = u.status === 'Booking';
      const badgeClass = isAvail ? 'status-avail' : isBooking ? 'status-booking' : 'status-sold';
      const saved = isUnitSaved(u.id);
      return `
        <div class="unit-inventory-card ${!isAvail ? 'is-sold-out' : ''}" onclick="openUnitDetail('${clusterKey}', '${u.id}')" style="cursor: pointer;">
          <div class="uic-media">
            <img src="${img}" alt="Kavling ${u.id}" loading="lazy" />
            <span class="uic-badge ${badgeClass}">${u.status}</span>
            <button class="uic-bookmark-btn ${saved ? 'is-saved' : ''}" onclick="event.stopPropagation(); toggleSaveUnit('${u.id}', '${clusterKey}')" type="button" title="${saved ? 'Hapus dari Simpan' : 'Simpan Unit'}" aria-label="Simpan Unit ${u.id}">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="${saved ? '#dfb96d' : 'none'}" stroke="currentColor" stroke-width="2">
                <path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z" />
              </svg>
            </button>
          </div>
          <div class="uic-body">
            <div class="uic-header">
              <span class="uic-id">${u.id}</span>
              <span class="uic-type-pill">${u.type}</span>
            </div>
            <div class="uic-specs">
              <span>${u.beds} KT</span>
              <span class="uic-sep">·</span>
              <span>${u.baths} KM (Basah/Kering)</span>
              <span class="uic-sep">·</span>
              <span class="uic-spec-pill highlight-boulevard">${clusterKey === 'nagoya' ? 'Clubhouse' : 'Boulevard'}</span>
            </div>
            <div class="uic-price-box">
              <span class="uic-price-lbl">${isAvail ? 'Mulai' : 'Status'}</span>
              <strong class="uic-price-val">${isAvail ? `Rp ${u.priceMillion} Juta` : u.status}</strong>
            </div>
            ${isAvail ? `
              <button class="uic-action-btn" type="button" onclick="event.stopPropagation(); selectUnitFromLanding('${clusterKey}', '${u.id}', ${u.priceMillion})">
                <span>Pilih Kavling Ini</span>
              </button>
            ` : `
              <button class="uic-action-btn is-disabled" type="button" disabled onclick="event.stopPropagation();">
                <span>${isBooking ? 'Sedang Booking' : 'Sudah Terjual'}</span>
              </button>
            `}
          </div>
        </div>
      `;
    }).join('');
  });
}

let currentDetailUnitObj = null;
let detailCustomDenahExpanded = false;
let detailCustomLayoutBaseline = null;
let currentDetailGalleryImages = [];
let currentDetailGalleryIndex = 0;

function captureDetailCustomLayout() {
  return JSON.stringify({
    lb: currentCustomizerLb,
    rooms: customRoomsByFloor,
    properties: customPropertiesByFloor
  });
}

function hasUnsavedDetailCustomLayout() {
  if (!detailCustomLayoutBaseline) return false;
  return captureDetailCustomLayout() !== detailCustomLayoutBaseline;
}

function requireSavedDetailLayout() {
  if (!currentDetailUnitObj || !hasUnsavedDetailCustomLayout()) return true;

  showAppToast('Simpan desain tata ruang dulu sebelum melanjutkan ke pembayaran.', 4200);
  if (!detailCustomDenahExpanded) toggleDetailCustomDenah(true);
  setTimeout(() => {
    const sec = document.getElementById('detailCustomDenahSec');
    if (!sec) return;
    sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    const saveBtn = sec.querySelector('.btn-save-custom-layout');
    const errorBox = document.getElementById('detailCustomDenahSec_saveError');
    if (errorBox) {
      errorBox.textContent = 'Perubahan desain belum disimpan. Simpan desain tata ruang sebelum lanjut ke pembayaran.';
      errorBox.hidden = false;
    }
    if (saveBtn) {
      saveBtn.classList.add('is-attention');
      saveBtn.focus({ preventScroll: true });
      setTimeout(() => saveBtn.classList.remove('is-attention'), 2400);
    }
  }, 140);
  return false;
}

const DETAIL_GALLERY_DATABASE = {
  nagoya: [
    { src: 'assets/drive/nagoya-facade.jpg?v=20261214_cluster_match', title: 'Fasad Unit Nagoya B.03–B.04', tag: 'Eksterior' },
    { src: 'assets/drive/nagoya-gate.jpg?v=20261214_cluster_match', title: 'Gerbang Cluster Nagoya', tag: 'Kawasan' },
    { src: 'assets/drive/int-dapur-1.jpg?v=20261214_cluster_match', title: 'Dapur Garis Tunggal Bernuansa Kayu', tag: 'Interior' },
    { src: 'assets/drive/int-km-tidur-1.jpg?v=20261214_cluster_match', title: 'Kamar Utama dengan Wardrobe Built-in', tag: 'Kamar Tidur' },
    { src: 'assets/drive/clubhouse-official.jpg?v=20261203_official_renders', title: 'Clubhouse & Infinity Swimming Pool', tag: 'Fasilitas' }
  ],
  tokyo: [
    { src: 'assets/drive/tokyo-facade.jpg?v=20261214_cluster_match', title: 'Koridor Hunian Cluster Tokyo', tag: 'Eksterior' },
    { src: 'assets/drive/tokyo-gate.jpg?v=20261214_cluster_match', title: 'Gerbang Cluster Tokyo', tag: 'Kawasan' },
    { src: 'assets/drive/int-dapur-2.jpg?v=20261214_cluster_match', title: 'Pantry & Ruang Makan Terbuka', tag: 'Interior' },
    { src: 'assets/drive/int-km-mandi-1.jpg?v=20261214_cluster_match', title: 'Kamar Mandi dengan Shower Box', tag: 'Kamar Mandi' },
    { src: 'assets/drive/clubhouse-official.jpg?v=20261203_official_renders', title: 'Clubhouse & Zen Garden', tag: 'Fasilitas' }
  ],
  osaka: [
    { src: 'assets/drive/osaka-facade.jpg?v=20261214_cluster_match', title: 'Boulevard Cluster Osaka', tag: 'Eksterior' },
    { src: 'assets/drive/osaka-gate.jpg?v=20261214_cluster_match', title: 'Gerbang Cluster Osaka', tag: 'Kawasan' },
    { src: 'assets/drive/int-r-tamu-1.jpg?v=20261214_cluster_match', title: 'Ruang Tamu & Dining Modern', tag: 'Interior' },
    { src: 'assets/drive/int-km-tidur-1.jpg?v=20261214_cluster_match', title: 'Master Bedroom Suite', tag: 'Kamar Tidur' },
    { src: 'assets/drive/gate-official.jpg?v=20261203_official_renders', title: 'Grand Gate & Keamanan 24 Jam', tag: 'Kawasan' }
  ]
};

function renderDetailGalleryThumbnails() {
  const strip = document.getElementById('detailGalleryThumbStrip');
  if (!strip) return;
  const total = currentDetailGalleryImages.length;
  const visible = Math.min(4, total);
  let html = currentDetailGalleryImages.slice(0, visible).map((img, idx) => `
      <button type="button" class="gallery-thumb-item ${idx === currentDetailGalleryIndex ? 'is-active' : ''}" 
        onclick="onDetailThumbClick(${idx})" aria-label="Lihat ${img.title}">
        <img src="${img.src}" alt="${img.title}" loading="lazy" />
      </button>
    `).join('');
  if (total > visible) {
    html += `
      <button type="button" class="gallery-thumb-more" onclick="openUnitPhotoLightbox(${visible})"
        aria-label="Lihat semua ${total} foto unit">
        <span>+${total}</span>
      </button>
    `;
  }
  strip.innerHTML = html;
}

let unitDetailClusterPhotoIdx = 0;

function renderUnitDetailClusterPhoto() {
  const unit = currentDetailUnitObj;
  const clusterKey = unit ? unit.cluster : 'nagoya';
  const entry = (typeof CLUSTER_PHOTOS !== 'undefined' && CLUSTER_PHOTOS[clusterKey]) ? CLUSTER_PHOTOS[clusterKey] : null;
  const items = entry && Array.isArray(entry.gallery) && entry.gallery.length
    ? entry.gallery
    : (entry ? [{ src: entry.src, alt: entry.alt, label: entry.title }] : []);
  if (!items.length) return;
  unitDetailClusterPhotoIdx = ((unitDetailClusterPhotoIdx % items.length) + items.length) % items.length;
  const item = items[unitDetailClusterPhotoIdx];
  const img = document.getElementById('detailClusterPhotoImg');
  const title = document.getElementById('detailClusterPhotoTitle');
  const sub = document.getElementById('detailClusterPhotoSub');
  const counter = document.getElementById('detailClusterPhotoCounter');
  if (img) {
    img.src = item.src;
    img.alt = item.alt || item.label || 'Gambaran klaster';
  }
  if (title) title.textContent = entry.title || 'Cluster Nagoya';
  if (sub) sub.textContent = item.label || item.alt || '';
  if (counter) counter.textContent = `${unitDetailClusterPhotoIdx + 1}/${items.length}`;
}

function stepUnitClusterPhoto() {
  unitDetailClusterPhotoIdx += 1;
  renderUnitDetailClusterPhoto();
}

function onDetailThumbClick(idx) {
  const total = currentDetailGalleryImages.length;
  const isLast = idx === total - 1 && total >= 5;
  setDetailGalleryIndex(idx);
  if (isLast) {
    openUnitPhotoLightbox(idx);
  }
}

function setDetailGalleryIndex(idx) {
  if (!currentDetailGalleryImages || !currentDetailGalleryImages.length) return;
  currentDetailGalleryIndex = (idx + currentDetailGalleryImages.length) % currentDetailGalleryImages.length;
  const currentImg = currentDetailGalleryImages[currentDetailGalleryIndex];

  const heroImgEl = document.getElementById('detailHeroImg');
  const counterEl = document.getElementById('detailGalleryCounter');
  if (heroImgEl && currentImg) {
    heroImgEl.src = currentImg.src;
    heroImgEl.alt = currentImg.title;
  }
  if (counterEl) {
    counterEl.textContent = `${currentDetailGalleryIndex + 1} / ${currentDetailGalleryImages.length}`;
  }

  const strip = document.getElementById('detailGalleryThumbStrip');
  if (strip) {
    const thumbs = strip.querySelectorAll('.gallery-thumb-item');
    thumbs.forEach((t, i) => {
      t.classList.toggle('is-active', i === currentDetailGalleryIndex);
    });
    const activeThumb = thumbs[currentDetailGalleryIndex];
    if (activeThumb) {
      activeThumb.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }

  syncLightboxContent();
}


// Touch & Pointer Swipe Engine for Unit Detail Photo Gallery (Zero Page Displacement)
function initDetailGallerySwipe() {
  const mediaWrap = document.getElementById('detailHeroMediaWrap') || document.querySelector('.unit-detail-hero-stage');
  if (!mediaWrap || mediaWrap._hasSwipeEngine) return;
  mediaWrap._hasSwipeEngine = true;

  let startX = 0;
  let startY = 0;
  let isTracking = false;
  let didSwipe = false;
  let startTime = 0;

  // Touch handlers
  mediaWrap.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1) return;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    startTime = Date.now();
    isTracking = true;
    didSwipe = false;
  }, { passive: true });

  mediaWrap.addEventListener('touchmove', (e) => {
    if (!isTracking || e.touches.length !== 1) return;
    const currentX = e.touches[0].clientX;
    const currentY = e.touches[0].clientY;
    const deltaX = currentX - startX;
    const deltaY = currentY - startY;

    // If moving horizontally, lock out default page horizontal/vertical shift
    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 6) {
      if (e.cancelable) e.preventDefault();
    }
  }, { passive: false });

  mediaWrap.addEventListener('touchend', (e) => {
    if (!isTracking) return;
    isTracking = false;
    const touch = e.changedTouches[0];
    if (!touch) return;
    const deltaX = touch.clientX - startX;
    const deltaY = touch.clientY - startY;
    const elapsed = Date.now() - startTime;

    // Detect horizontal swipe (at least 28px or quick flick)
    if (Math.abs(deltaX) >= 28 && Math.abs(deltaX) > Math.abs(deltaY)) {
      didSwipe = true;
      if (deltaX < 0) {
        stepDetailGallery(1); // Swipe left -> next photo
      } else {
        stepDetailGallery(-1); // Swipe right -> previous photo
      }
      setTimeout(() => { didSwipe = false; }, 300);
    }

    // Lock phone-shell and landing scroll to zero displacement
    const ps = document.getElementById('phoneShell');
    if (ps && ps.scrollLeft !== 0) ps.scrollLeft = 0;
    const lcs = document.getElementById('landingScrollContent');
    if (lcs && lcs.scrollLeft !== 0) lcs.scrollLeft = 0;
  }, { passive: true });

  // Suppress lightbox click if gesture was a horizontal swipe
  mediaWrap.addEventListener('click', (e) => {
    if (didSwipe) {
      e.stopPropagation();
      e.preventDefault();
      didSwipe = false;
    }
  }, true);

  // Mouse drag fallback for desktop inspection
  let mouseStartX = 0;
  let isMouseDown = false;
  mediaWrap.addEventListener('mousedown', (e) => {
    if (e.target.closest('.detail-gallery-arrow') || e.target.closest('.unit-detail-gallery-strip')) return;
    mouseStartX = e.clientX;
    isMouseDown = true;
  });

  window.addEventListener('mouseup', (e) => {
    if (!isMouseDown) return;
    isMouseDown = false;
    const deltaX = e.clientX - mouseStartX;
    if (Math.abs(deltaX) >= 35) {
      didSwipe = true;
      if (deltaX < 0) stepDetailGallery(1);
      else stepDetailGallery(-1);
      setTimeout(() => { didSwipe = false; }, 250);
    }
    const ps = document.getElementById('phoneShell');
    if (ps && ps.scrollLeft !== 0) ps.scrollLeft = 0;
  });
}

function stepDetailGallery(delta) {
  setDetailGalleryIndex(currentDetailGalleryIndex + delta);
}

function openUnitPhotoLightbox(initialIndex) {
  if (typeof initialIndex === 'number') {
    setDetailGalleryIndex(initialIndex);
  }
  const modal = document.getElementById('unitPhotoLightboxModal');
  if (!modal) return;

  const clusterNames = { nagoya: 'KLASTER NAGOYA', tokyo: 'KLASTER TOKYO', osaka: 'KLASTER OSAKA' };
  const cName = currentDetailUnitObj ? (clusterNames[currentDetailUnitObj.cluster] || 'KLASTER THE PARK') : 'THE PARK TOWNHOUSE';
  const unitId = currentDetailUnitObj ? `KAVLING ${currentDetailUnitObj.id}` : '';
  const kickerEl = document.getElementById('lightboxClusterKicker');
  if (kickerEl) kickerEl.textContent = `${cName} · ${unitId}`;

  renderLightboxThumbnails();
  syncLightboxContent();

  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

function syncLightboxContent() {
  const modal = document.getElementById('unitPhotoLightboxModal');
  if (!modal || modal.style.display === 'none') return;
  const currentImg = currentDetailGalleryImages[currentDetailGalleryIndex];
  if (!currentImg) return;

  const mainImg = document.getElementById('lightboxMainImg');
  const caption = document.getElementById('lightboxCaption');
  const counter = document.getElementById('lightboxCounter');

  if (mainImg) {
    mainImg.src = currentImg.src;
    mainImg.alt = currentImg.title;
  }
  if (caption) caption.textContent = currentImg.title;
  if (counter) counter.textContent = `${currentDetailGalleryIndex + 1} / ${currentDetailGalleryImages.length}`;

  const lbStrip = document.getElementById('lightboxThumbStrip');
  if (lbStrip) {
    lbStrip.querySelectorAll('.lightbox-thumb-item').forEach((t, i) => {
      t.classList.toggle('is-active', i === currentDetailGalleryIndex);
    });
  }
}

function renderLightboxThumbnails() {
  const lbStrip = document.getElementById('lightboxThumbStrip');
  if (!lbStrip) return;
  lbStrip.innerHTML = currentDetailGalleryImages.map((img, idx) => `
    <button type="button" class="lightbox-thumb-item ${idx === currentDetailGalleryIndex ? 'is-active' : ''}" 
      onclick="setDetailGalleryIndex(${idx})" aria-label="Buka ${img.title}">
      <img src="${img.src}" alt="${img.title}" />
    </button>
  `).join('');
}

function closeUnitPhotoLightbox(event) {
  if (event && event.target && event.target.id !== 'unitPhotoLightboxModal' && !event.target.closest('.btn-lightbox-close')) return;
  const modal = document.getElementById('unitPhotoLightboxModal');
  if (modal) modal.style.display = 'none';
  document.body.style.overflow = '';
}

function stepLightboxPhoto(delta) {
  stepDetailGallery(delta);
}

function resolveCatalogUnit(clusterKey, unitId) {
  const cluster = (clusterKey || '').toLowerCase();
  const targetId = normalizeLotId(unitId);
  const clusterUnits = CATALOG_INVENTORY.filter(u => u.cluster === cluster);
  const match = clusterUnits.find(u => normalizeLotId(u.id) === targetId);
  if (match) return match;
  if (clusterUnits.length) return clusterUnits.find(u => u.status === 'Tersedia') || clusterUnits[0];
  return CATALOG_INVENTORY.find(u => normalizeLotId(u.id) === targetId) || CATALOG_INVENTORY[0];
}

let unitDetailReturnTab = null;
let unitDetailOpenedFromSaved = false;
let unitDetailSavedOriginTab = null;

function openUnitDetailImmediate(clusterKey, unitId, options) {
  selectedLotId = unitId;
  selectedLotCluster = clusterKey || 'nagoya';
  const embeddedSiteplan = document.getElementById('panelSitePlan');
  const wasEmbeddedSiteplan = !!(embeddedSiteplan && embeddedSiteplan.classList.contains('is-embedded-overlay'));
  const activeLandingPanel = document.querySelector('.landing-tab-panel.is-active');
  if (wasEmbeddedSiteplan) {
    unitDetailReturnTab = 'SitePlan';
    closeEmbeddedSiteplan();
  } else if (activeLandingPanel && activeLandingPanel.id && activeLandingPanel.id !== 'panelUnit') {
    unitDetailReturnTab = activeLandingPanel.id.replace(/^panel/, '');
  } else {
    unitDetailReturnTab = 'Unit';
  }
  const fromSaved = !!(options && options.fromSaved);
  unitDetailOpenedFromSaved = fromSaved;
  unitDetailSavedOriginTab = fromSaved ? unitDetailReturnTab : null;
  const th = document.querySelector('.top-header'); if (th) th.style.display = 'none';
  const bgParallax = document.getElementById('parallaxBgStage'); if (bgParallax) bgParallax.style.display = 'none';
  const bgShutter = document.getElementById('transitionShutter'); if (bgShutter) bgShutter.style.display = 'none';
  const rootShell = document.getElementById('phoneShell'); if (rootShell) { rootShell.scrollLeft = 0; rootShell.classList.add('has-landing-active'); rootShell.classList.remove('app-entered'); }
  const lcs = document.getElementById('landingScrollContent'); if (lcs) lcs.scrollLeft = 0;

  // Ensure landingPageView is visible and appMain is hidden
  const landingPage = document.getElementById('landingPageView');
  if (landingPage) landingPage.style.display = 'flex';
  const mainTour = document.getElementById('appMain');
  if (mainTour) mainTour.style.display = 'none';

  // Ensure panelUnit is displayed and all other panels hidden
  document.querySelectorAll('.landing-tab-panel').forEach(p => {
    p.style.setProperty('display', 'none', 'important');
    p.classList.remove('is-active');
  });
  const panelUnit = document.getElementById('panelUnit');
  if (panelUnit) {
    panelUnit.style.setProperty('display', 'flex', 'important');
    panelUnit.classList.add('is-active');
  }

  // Update bottom nav tab active state
  document.querySelectorAll('.bottom-nav-tab').forEach(b => b.classList.remove('is-active'));
  const tabBtnUnit = document.getElementById('tabBtnUnit');
  if (tabBtnUnit) tabBtnUnit.classList.add('is-active');

  setTimeout(initDetailGallerySwipe, 40);
  setTimeout(initDetailGallerySwipe, 50);
  const psRoot = document.getElementById("phoneShell"); if (psRoot) psRoot.scrollLeft = 0;
  const unit = resolveCatalogUnit(clusterKey, unitId);
  saveLandingTabSnapshot('Unit');
  saveUnitDetailSnapshot(unit.cluster, unit.id);
  currentDetailUnitObj = unit;
  detailCustomDenahExpanded = false;
  detailCustomLayoutBaseline = null;

  const hub = document.getElementById('unitCatalogHub');
  const detail = document.getElementById('unitDetailView');
  const unitNavHeader = document.getElementById('unitNavbarHeader');
  const bottomBar = document.getElementById('landingBottomBar');
  const returnWidget = document.getElementById('floatingReturnWidget');

  if (hub) hub.style.setProperty('display', 'none', 'important');
  if (unitNavHeader) unitNavHeader.style.setProperty('display', 'none', 'important');
  const landingNavbar = document.querySelector('.landing-navbar');
  if (landingNavbar) landingNavbar.style.setProperty('display', 'none', 'important');
  if (bottomBar) bottomBar.style.setProperty('display', 'none', 'important');
  if (returnWidget) returnWidget.style.setProperty('display', 'none', 'important');
  if (detail) {
    detail.style.setProperty('display', 'flex', 'important');
    detail.scrollTop = 0;
  }

  // Populate Details
  const clusterNames = { nagoya: 'Klaster Nagoya', tokyo: 'Klaster Tokyo', osaka: 'Klaster Osaka' };
  const cName = clusterNames[unit.cluster] || 'Klaster Nagoya';
  const accessLabel = unit.cluster === 'nagoya' ? 'Akses dekat Clubhouse Utama' : 'Akses Boulevard Utama';
  const detailPricing = getUnitActivePricing(unit.cluster, unit.id);
  const detailPriceMillion = detailPricing ? Math.round(detailPricing.ck / 1000000) : unit.priceMillion;
  const priceFormatted = detailPriceMillion > 0 ? `Rp ${detailPriceMillion} Juta` : 'Terjual';
  const cicilanEst = detailPriceMillion > 0 ? `Rp ${(detailPriceMillion * 0.0076).toFixed(1).replace('.', ',')} Jt/bln` : 'Unit terjual';

  // Initialize Gallery
  currentDetailGalleryImages = DETAIL_GALLERY_DATABASE[unit.cluster] || DETAIL_GALLERY_DATABASE.nagoya;
  currentDetailGalleryIndex = 0;
  renderDetailGalleryThumbnails();
  setDetailGalleryIndex(0);

  // DOM bindings
  const navCluster = document.getElementById('detailNavCluster');
  const navId = document.getElementById('detailNavId');
  const clusterTitleEl = document.getElementById('detailNavClusterTitle');
  const heroImgEl = document.getElementById('detailHeroImg');
  const heroStatusEl = document.getElementById('detailHeroStatus');
  const heroTypeEl = document.getElementById('detailHeroType');
  const heroTypePillEl = document.getElementById('detailHeroTypePill');
  const heroClusterLabelEl = document.getElementById('detailHeroClusterLabel');
  const specStatusEl = document.getElementById('detailSpecStatusVal');
  const heroTitleEl = document.getElementById('detailHeroTitle');
  const heroPriceEl = document.getElementById('detailHeroPrice');
  const heroCicilanEl = document.getElementById('detailHeroCicilan');

  const bedsVal = document.getElementById('detailBedsVal');
  const bathsVal = document.getElementById('detailBathsVal');
  const livingVal = document.getElementById('detailLivingVal');
  const kitchenVal = document.getElementById('detailKitchenVal');
  const lbVal = document.getElementById('detailLbVal');
  const ltVal = document.getElementById('detailLtVal');
  const storyDesc = document.getElementById('detailStoryDesc');

  const stickyCode = document.getElementById('detailStickyCode');
  const stickyPrice = document.getElementById('detailStickyPrice');
  const stickyCicilanEl = document.getElementById('detailStickyCicilan');
  const stickyOrderBtn = document.getElementById('detailStickyOrderBtn');

  if (clusterTitleEl) clusterTitleEl.textContent = `${cName.replace('Klaster ', '')} ${unit.id}`;
  if (navCluster) navCluster.textContent = cName;
  if (navId) navId.textContent = `Kavling ${unit.id}`;
  if (heroStatusEl) {
    heroStatusEl.textContent = unit.status;
    const statusClass = unit.status === 'Tersedia' ? 'status-avail' : unit.status === 'Booking' ? 'status-booking' : 'status-sold';
    heroStatusEl.className = 'unit-detail-status-pill ' + statusClass;
  }
  if (heroTypeEl) heroTypeEl.textContent = `${unit.type} · 2 Lantai · Japandi Modern`;
  if (heroClusterLabelEl) heroClusterLabelEl.textContent = cName.toUpperCase();
  const accessTagEl = document.getElementById('detailAccessTag');
  if (accessTagEl) accessTagEl.textContent = unit.cluster === 'nagoya' ? 'Akses Clubhouse' : 'Akses Boulevard Row 10m';
  if (heroTitleEl) heroTitleEl.textContent = `${cName.replace('Klaster ', '')} ${unit.id}`;
  if (heroPriceEl) {
    const heroCashPrice = detailPricing && detailPricing.ck > 0 ? detailPricing.ck : (unit.priceMillion * 1000000);
    heroPriceEl.textContent = heroCashPrice > 0 ? formatRupiahCur(Math.round(heroCashPrice * 0.6)) : 'Terjual';
  }
  if (heroCicilanEl) heroCicilanEl.textContent = cicilanEst;

  const pkgMeta = getUnitPackageMeta(unit);
  const displayLb = pkgMeta ? pkgMeta.displayLb : unit.lb;

  if (heroTypePillEl) heroTypePillEl.textContent = `Tipe ${displayLb}/${unit.lt}`;
  if (specStatusEl) {
    specStatusEl.textContent = unit.status;
    const statusClass = unit.status === 'Tersedia' ? 'is-avail' : unit.status === 'Booking' ? 'is-booking' : 'is-sold';
    specStatusEl.className = 'ud-spec-status-pill ' + statusClass;
  }

  const interiorFound = currentDetailGalleryImages.findIndex(img => img.tag === 'Interior');
  const interiorIdx = interiorFound >= 0 ? interiorFound : Math.min(2, Math.max(0, currentDetailGalleryImages.length - 1));
  const interiorPreviewImg = document.getElementById('detailInteriorPreviewImg');
  const interiorPreviewBtn = document.getElementById('detailInteriorPreviewBtn');
  if (interiorPreviewImg && currentDetailGalleryImages[interiorIdx]) {
    interiorPreviewImg.src = currentDetailGalleryImages[interiorIdx].src;
    interiorPreviewImg.alt = currentDetailGalleryImages[interiorIdx].title;
  }
  if (interiorPreviewBtn) {
    interiorPreviewBtn.onclick = () => openUnitPhotoLightbox(interiorIdx);
  }

  const clusterNameMap = { nagoya: 'Cluster Nagoya', tokyo: 'Cluster Tokyo', osaka: 'Cluster Osaka' };
  const clusterSectionTitle = document.getElementById('detailClusterSectionTitle');
  if (clusterSectionTitle) {
    clusterSectionTitle.textContent = `${clusterNameMap[unit.cluster] || 'Cluster Nagoya'} & Data Kawasan`;
  }
  const clusterStats = (typeof SITEPLAN_DATA !== 'undefined' && SITEPLAN_DATA[unit.cluster] && SITEPLAN_DATA[unit.cluster].stats)
    ? SITEPLAN_DATA[unit.cluster].stats
    : { kavling: '15 unit', prasarana: '832,30 m²', sarana: '254,25 m²', rth: '119,60 m²' };
  const statBindings = [
    ['detailClusterKavling', clusterStats.kavling],
    ['detailClusterPrasarana', clusterStats.prasarana],
    ['detailClusterFasilitas', clusterStats.sarana],
    ['detailClusterRth', clusterStats.rth]
  ];
  statBindings.forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  });

  const formatMilyar = (val) => {
    if (!val || val <= 0) return '-';
    const num = parseFloat((val / 1000000000).toFixed(3));
    return `Rp ${String(num).replace('.', ',')} Milyar`;
  };
  const schemeBindings = [
    ['detailSchemeCk', detailPricing ? detailPricing.ck : 0],
    ['detailSchemeCt12', detailPricing ? detailPricing.ct12 : 0],
    ['detailSchemeCt24', detailPricing ? detailPricing.ct24 : 0],
    ['detailSchemeKpr', detailPricing ? detailPricing.kpr : 0]
  ];
  schemeBindings.forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = formatMilyar(val);
  });

  unitDetailClusterPhotoIdx = 0;
  renderUnitDetailClusterPhoto();

  if (bedsVal) bedsVal.textContent = unit.beds;
  if (bathsVal) bathsVal.textContent = unit.baths;
  if (livingVal) livingVal.textContent = unit.living || 1;
  if (kitchenVal) kitchenVal.textContent = unit.kitchen || 1;
  if (lbVal) lbVal.textContent = displayLb;
  if (ltVal) ltVal.textContent = unit.lt;

  if (storyDesc) {
    storyDesc.textContent = `Kavling ${unit.id} di ${cName} menghadirkan hunian 2 lantai ${unit.type} (LT ${unit.lt}m² / LB ${displayLb}m²) dengan ${unit.beds} Kamar Tidur, ${unit.baths} Kamar Mandi (Basah & Kering), ${accessLabel}, ${unit.living || 1} Ruang Keluarga, dan 1 Dapur terintegrasi (${unit.pos === 'hook' ? 'Posisi Hook / Pojok lapang' : unit.pos === 'gate' ? 'Dekat Gerbang Utama' : 'Kawasan tenang dan asri'}). Sirkulasi cahaya dan udara alami berpadu harmonis dalam kehangatan kayu Japandi.`;
  }

  updateDetailBookmarkBtnUI();

  if (stickyCode) stickyCode.textContent = `${cName.replace('Klaster ', '')} · Kavling ${unit.id}`;
  if (stickyPrice) stickyPrice.textContent = priceFormatted;
  if (stickyCicilanEl) stickyCicilanEl.textContent = `Cicilan ${cicilanEst}`;
  if (stickyOrderBtn) {
    const stickyOrderLabel = stickyOrderBtn.querySelector('span') || stickyOrderBtn;
    if (unit.status === 'Tersedia') {
      stickyOrderLabel.textContent = 'Book Now';
      stickyOrderBtn.disabled = false;
      stickyOrderBtn.classList.remove('is-disabled');
    } else {
      stickyOrderLabel.textContent = unit.status === 'Booking' ? 'Sedang Booking' : 'Sold Out';
      stickyOrderBtn.disabled = true;
      stickyOrderBtn.classList.add('is-disabled');
    }
  }

  // Populate Recommendations
  renderUnitDetailRecommendations(unit);
  renderUnitDetailFullExtensions(unit);
  refreshUnitShareSection(unit);

  // Sync and Recalculate Payment Calculator
  const calcUnitSelect = document.getElementById('detailCalcUnitSelect');
  if (calcUnitSelect) {
    const opt = Array.from(calcUnitSelect.options).find(o => o.value === unit.id || o.value.replace('.0', '.') === unit.id.replace('.0', '.'));
    if (opt) calcUnitSelect.value = opt.value;
  }
  recalculateDetailCalc();

  const scrollContainer = document.getElementById('landingScrollContent');
  if (scrollContainer) scrollContainer.scrollTo({ top: 0, behavior: 'smooth' });

  maybeShowPageGuide('UnitDetail');
}

function openUnitDetail(clusterKey, unitId, options) {
  const opts = options || {};
  if (leafTransitionRunning && !opts.instant) {
    pendingLeafAction = () => openUnitDetail(clusterKey, unitId, options);
    return;
  }
  const detail = document.getElementById('unitDetailView');
  const detailOpen = !!(detail && getComputedStyle(detail).display !== 'none');
  const activePanel = document.querySelector('.landing-tab-panel.is-active');
  if (opts.instant || landingRestoringView || detailOpen || !activePanel) {
    openUnitDetailImmediate(clusterKey, unitId, options);
    return;
  }
  let opened = false;
  const openNow = () => {
    if (opened) return;
    opened = true;
    openUnitDetailImmediate(clusterKey, unitId, options);
  };
  runShojiSubpageTransition({
    tabName: 'UnitDetail',
    oldEl: activePanel,
    dir: 1,
    meta: { title: 'Detail Unit', sub: 'Spesifikasi & Denah' },
    newEl: detail,
    onCover: openNow
  });
}

function renderUnitDetailRecommendations(currentUnit) {
  const container = document.getElementById('detailRecomGrid');
  if (!container) return;

  const others = CATALOG_INVENTORY.filter(u => u.id !== currentUnit.id && u.status === 'Tersedia');
  const sameCluster = others.filter(u => u.cluster === currentUnit.cluster);
  const diffCluster = others.filter(u => u.cluster !== currentUnit.cluster);
  const picked = [...sameCluster.slice(0, 2), ...diffCluster.slice(0, 2)].slice(0, 3);

  const clusterImages = {
    nagoya: 'assets/drive/nagoya-facade.jpg?v=20261214_cluster_match',
    tokyo: 'assets/drive/tokyo-facade.jpg?v=20261214_cluster_match',
    osaka: 'assets/drive/osaka-facade.jpg?v=20261214_cluster_match'
  };

  container.innerHTML = picked.map(item => {
    const img = clusterImages[item.cluster] || 'assets/drive/house.jpeg?v=20261203_official_renders';
    const cName = item.cluster === 'nagoya' ? 'Klaster Nagoya' : item.cluster === 'tokyo' ? 'Klaster Tokyo' : 'Klaster Osaka';
    return `
      <div class="recom-card-item" onclick="openUnitDetail('${item.cluster}', '${item.id}')" role="button" tabindex="0">
        <div class="recom-img-wrap">
          <img src="${img}" alt="${cName} ${item.id}" loading="lazy" />
          <span class="recom-status-badge">Tersedia</span>
          <span class="recom-cluster-tag">${cName}</span>
        </div>
        <div class="recom-body">
          <div class="recom-title-row">
            <h4 class="recom-title">Kavling ${item.id} · ${item.type}</h4>
            <span class="recom-pos">${item.pos === 'hook' ? 'Hook' : 'Standar'}</span>
          </div>
          <div class="recom-specs-strip">
            <span><strong>${item.beds}</strong> KT</span>
            <span>·</span>
            <span><strong>${item.baths}</strong> KM</span>
            <span>·</span>
            <span>LB <strong>${item.lb}</strong> m²</span>
            <span>·</span>
            <span>LT <strong>${item.lt}</strong> m²</span>
          </div>
          <div class="recom-price-row">
            <div>
              <span class="recom-price-lbl">Harga Cash:</span>
              <strong class="recom-price-val">Rp ${item.priceMillion} Jt</strong>
            </div>
            <button type="button" class="btn-recom-view" aria-label="Lihat Kavling ${item.id}">
              <span>Lihat</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

let currentDetailCalcBasePrice = 0;

function recalculateDetailCalc() {
  const unitSelect = document.getElementById('detailCalcUnitSelect');
  const stageSelect = document.getElementById('detailCalcStageSelect');
  const schemeGroup = document.getElementById('detailCalcSchemeSelect');

  const stageVal = stageSelect ? stageSelect.value : 'pra';
  const schemeVal = schemeGroup
    ? (schemeGroup.querySelector('input[name="detailCalcScheme"]:checked')?.value || 'cash-keras')
    : 'cash-keras';

  const unitVal = unitSelect ? unitSelect.value : (currentDetailUnitObj ? currentDetailUnitObj.id : 'B.02');
  const unitObj = SURAT_CALC_UNITS.find(u => u.id === unitVal) ||
    SURAT_CALC_UNITS.find(u => u.id.replace('.0', '.') === unitVal.replace('.0', '.')) ||
    SURAT_CALC_UNITS[0];

  const stageMultipliers = { pra: 1.0, soft: 1.05, grand: 1.10 };
  const stageLabels = { pra: 'Pra-Launch', soft: 'Soft-Launch', grand: 'Grand-Launch' };

  const stageMult = stageMultipliers[stageVal] || 1.0;
  const stageLabel = stageLabels[stageVal] || 'Pra-Launch';
  const activePricing = (typeof getUnitActivePricing === 'function' && currentDetailUnitObj)
    ? getUnitActivePricing(currentDetailUnitObj.cluster, currentDetailUnitObj.id)
    : null;
  const ct12Price = activePricing && activePricing.ct12 > 0 ? activePricing.ct12 : 0;
  const ct24Price = activePricing && activePricing.ct24 > 0 ? activePricing.ct24 : 0;
  const basePriceAtStage = Math.round((activePricing ? activePricing.ck : unitObj.basePrice) * stageMult);
  currentDetailCalcBasePrice = basePriceAtStage;

  let hargaJual = basePriceAtStage;
  let dpPercent = 0.40;
  let dpLabel = 'DP 40% (H+7)';
  let sisaLabel = 'Sisa Dibiayai';
  let headlineLabel = 'Harga Cash Keras';
  let headlineAmount = 0;
  let sisaAmount = 0;
  let milestoneSisaText = 'Lunas H+30';
  const bookingFee = 5000000;

  if (schemeVal === 'cash-keras') {
    hargaJual = basePriceAtStage;
    dpPercent = 0.40;
    const dpVal = Math.round(hargaJual * dpPercent);
    sisaAmount = hargaJual - dpVal;
    headlineAmount = sisaAmount;
    headlineLabel = 'Harga Cash Keras';
    milestoneSisaText = 'Lunas H+30';
  } else if (schemeVal === 'cash-12') {
    hargaJual = ct12Price > 0 ? ct12Price : Math.round(basePriceAtStage * 1.05);
    dpPercent = 0.40;
    const dpVal = Math.round(hargaJual * dpPercent);
    sisaAmount = hargaJual - dpVal;
    const monthly = Math.round(sisaAmount / 12);
    headlineAmount = monthly;
    headlineLabel = 'Cicilan per Bulan (12 Bulan)';
    milestoneSisaText = 'Cicilan in-house 12x flat (Bunga 0%)';
  } else if (schemeVal === 'cash-24') {
    hargaJual = ct24Price > 0 ? ct24Price : Math.round(basePriceAtStage * 1.15);
    dpPercent = 0.40;
    const dpVal = Math.round(hargaJual * dpPercent);
    sisaAmount = hargaJual - dpVal;
    const monthly = Math.round(sisaAmount / 24);
    headlineAmount = monthly;
    headlineLabel = 'Cicilan per Bulan (24 Bulan)';
    milestoneSisaText = 'Cicilan in-house 24x flat (Bunga 0%)';
  } else if (schemeVal === 'kpr') {
    hargaJual = (activePricing && activePricing.kpr > 0) ? activePricing.kpr : Math.round(basePriceAtStage * 1.05);
    dpPercent = 0.20;
    dpLabel = 'DP 20% (KPR)';
    const dpVal = Math.round(hargaJual * dpPercent);
    sisaAmount = hargaJual - dpVal;
    const kprRate = 0.075 / 12;
    const kprTenor = 15 * 12;
    const monthly = sisaAmount > 0 ? Math.round(sisaAmount * kprRate / (1 - Math.pow(1 + kprRate, -kprTenor))) : 0;
    headlineAmount = monthly;
    headlineLabel = 'Estimasi Angsuran KPR';
    milestoneSisaText = 'Estimasi tenor 15 tahun (bunga 7,5%)';
  }

  const dpAmount = Math.round(hargaJual * dpPercent);
  const dpNetto = Math.max(0, dpAmount - bookingFee);

  const npoptkp = 60000000;
  const bphtb = Math.round(Math.max(0, hargaJual - npoptkp) * 0.05);
  const notaris = 15000000;
  const totalTambahan = bphtb + notaris;
  const grandTotal = hargaJual + totalTambahan;

  const kprSimSection = document.getElementById('secDetailKprSim');
  if (kprSimSection) {
    kprSimSection.classList.toggle('is-hidden', schemeVal !== 'kpr');
    if (schemeVal === 'kpr') {
      const kprPriceInput = document.getElementById('detailKprPriceInput');
      if (kprPriceInput) kprPriceInput.value = Math.round(hargaJual).toLocaleString('id-ID');
      if (typeof updateKprFromSlider === 'function') updateKprFromSlider('detail');
    }
  }

  const stickyPriceEl = document.getElementById('detailStickyPrice');
  const stickyCicilanEl = document.getElementById('detailStickyCicilan');
  if (stickyPriceEl) {
    const stickyValue = headlineAmount;
    stickyPriceEl.textContent = stickyValue >= 1000000 ? `Rp ${Math.round(stickyValue / 1000000)} Jt` : 'Terjual';
  }
  if (stickyCicilanEl) {
    const subJuta = `Rp ${(headlineAmount / 1000000).toFixed(1).replace('.', ',')} Jt`;
    if (schemeVal === 'cash-12') stickyCicilanEl.textContent = `Cicilan ${subJuta} × 12`;
    else if (schemeVal === 'cash-24') stickyCicilanEl.textContent = `Cicilan ${subJuta} × 24`;
    else if (schemeVal === 'kpr') stickyCicilanEl.textContent = `KPR ${subJuta}/bln`;
    else stickyCicilanEl.textContent = `Cicilan Rp ${(hargaJual / 1000000 * 0.0076).toFixed(1).replace('.', ',')} Jt/bln`;
  }

  const elHeadlineLabel = document.getElementById('detailHeadlineLabel');
  const elHeadlineValue = document.getElementById('detailHeadlineValue');
  const elHeadlineSub = document.getElementById('detailHeadlineSub');

  if (elHeadlineLabel) elHeadlineLabel.textContent = headlineLabel;
  if (elHeadlineValue) elHeadlineValue.textContent = formatRupiahCur(headlineAmount);
  if (elHeadlineSub) {
    let schemeText = 'Cash Keras';
    let schemeNote = 'Pelunasan Maks 1 Bln';
    if (schemeVal === 'cash-12') { schemeText = 'Pay Later 12 Bln'; schemeNote = stageLabel; }
    else if (schemeVal === 'cash-24') { schemeText = 'Pay Later 24 Bln'; schemeNote = stageLabel; }
    else if (schemeVal === 'kpr') { schemeText = 'KPR Bank'; schemeNote = 'Estimasi 15 Thn'; }
    elHeadlineSub.textContent = `${unitObj.id} · ${schemeText} · ${schemeNote}`;
  }

  const elHarga = document.getElementById('detailBreakdownHarga');
  const elBooking = document.getElementById('detailBreakdownBooking');
  const elDpLabel = document.getElementById('detailBreakdownDpLabel');
  const elDpAmount = document.getElementById('detailBreakdownDpAmount');
  const elDpNetto = document.getElementById('detailBreakdownDpNetto');
  const elSisaLabel = document.getElementById('detailBreakdownSisaLabel');
  const elSisaAmount = document.getElementById('detailBreakdownSisaAmount');
  const elTotal = document.getElementById('detailBreakdownTotal');

  if (elHarga) elHarga.textContent = formatRupiahCur(hargaJual);
  if (elBooking) elBooking.textContent = formatRupiahCur(bookingFee);
  if (elDpLabel) elDpLabel.textContent = dpLabel;
  if (elDpAmount) elDpAmount.textContent = formatRupiahCur(dpAmount);
  if (elDpNetto) elDpNetto.textContent = formatRupiahCur(dpNetto);
  if (elSisaLabel) elSisaLabel.textContent = sisaLabel;
  if (elSisaAmount) elSisaAmount.textContent = formatRupiahCur(sisaAmount);
  if (elTotal) elTotal.textContent = formatRupiahCur(hargaJual);

  const elMilestoneDp = document.getElementById('detailMilestoneDp');
  const elMilestoneSisa = document.getElementById('detailMilestoneSisa');
  if (elMilestoneDp) elMilestoneDp.textContent = `${dpPercent * 100}% · H+7`;
  if (elMilestoneSisa) elMilestoneSisa.textContent = milestoneSisaText;

  const elBphtb = document.getElementById('detailExtraBphtb');
  const elTotalTambahan = document.getElementById('detailExtraTotal');
  const elGrandTotal = document.getElementById('detailExtraGrandTotal');

  if (elBphtb) elBphtb.textContent = formatRupiahCur(bphtb);
  if (elTotalTambahan) elTotalTambahan.textContent = formatRupiahCur(totalTambahan);
  if (elGrandTotal) elGrandTotal.textContent = formatRupiahCur(grandTotal);
}

function orderDetailCalculatedUnit() {
  if (!requireSavedDetailLayout()) return;
  const selectEl = document.getElementById('detailCalcUnitSelect');
  const unitId = selectEl ? selectEl.value : (currentDetailUnitObj ? currentDetailUnitObj.id : 'B.02');
  const unitObj = SURAT_CALC_UNITS.find(u => u.id === unitId) || SURAT_CALC_UNITS[0];
  const clusterNames = { nagoya: 'Klaster NAGOYA', tokyo1: 'Klaster TOKYO', tokyo: 'Klaster TOKYO', osaka: 'Klaster OSAKA' };
  const cName = clusterNames[unitObj.cluster] || 'Klaster NAGOYA';
  const elHarga = document.getElementById('detailBreakdownHarga');
  const priceText = elHarga ? elHarga.textContent : 'Rp 650.000.000';
  saveCurrentConfigToStorage();
  startUnitBooking(unitObj, priceText);
}

function closeUnitDetail() {
  closeUnitPhotoLightbox();
  clearUnitDetailSnapshot();
  const hub = document.getElementById('unitCatalogHub');
  const detail = document.getElementById('unitDetailView');
  const unitNavHeader = document.getElementById('unitNavbarHeader');
  const bottomBar = document.getElementById('landingBottomBar');
  const returnWidget = document.getElementById('floatingReturnWidget');
  const returnTab = unitDetailReturnTab;
  const fromSaved = unitDetailOpenedFromSaved;
  const savedOriginTab = unitDetailSavedOriginTab;
  unitDetailReturnTab = null;
  unitDetailOpenedFromSaved = false;
  unitDetailSavedOriginTab = null;

  if (detail) detail.style.setProperty('display', 'none', 'important');
  if (hub) hub.style.setProperty('display', 'flex', 'important');
  if (unitNavHeader) unitNavHeader.style.removeProperty('display');
  if (bottomBar) bottomBar.style.removeProperty('display');
  if (returnWidget) returnWidget.style.removeProperty('display');

  if (fromSaved) {
    const originTab = savedOriginTab || 'Beranda';
    if (typeof applyLandingTabSwitch === 'function') {
      applyLandingTabSwitch(originTab);
    } else {
      syncLandingNavbarVisibility();
    }
    if (typeof updateBottomBarVisibility === 'function') updateBottomBarVisibility();
    const savedScroll = document.getElementById('landingScrollContent');
    if (savedScroll) savedScroll.scrollTo({ top: 0, behavior: 'smooth' });
    openSavedUnitsModal();
    return;
  }

  if (returnTab && returnTab !== 'Unit' && typeof switchLandingTab === 'function') {
    switchLandingTab(returnTab);
    return;
  }

  playPageLoader();
  syncLandingNavbarVisibility();
  const scrollContainer = document.getElementById('landingScrollContent');
  if (scrollContainer) scrollContainer.scrollTo({ top: 0, behavior: 'smooth' });
}

function orderCurrentDetailUnit() {
  if (!currentDetailUnitObj) return;
  if (!requireSavedDetailLayout()) return;
  saveCurrentConfigToStorage();
  startUnitBooking(currentDetailUnitObj);
}

function openSalesLoginModal() {
  const backdrop = document.getElementById('modalBackdrop');
  const title = document.getElementById('modalTitle');
  const body = document.getElementById('modalBody');
  if (backdrop && title && body) {
    title.textContent = 'Portal Internal Sales & Admin';
    body.innerHTML = `
      <div style="padding: 12px 0; text-align: center;">
        <div style="font-size: 28px; margin-bottom: 8px;"></div>
        <p style="font-size: 13px; color: #2e3d36; line-height: 1.5; margin-bottom: 16px;">
          Akses khusus staf pemasaran PT Andara Rejo Makmur. Silakan hubungi koordinator marketing untuk otentikasi akun.
        </p>
        <button type="button" class="btn-primary" onclick="closeQuickModal()" style="width: 100%; justify-content: center; padding: 10px 16px; border-radius: 8px; font-weight: 600;">
          Tutup
        </button>
      </div>
    `;
    backdrop.classList.add('is-open');
  }
}

function selectUnitFromLanding(clusterKey, unitId, priceM) {
  selectedLotId = unitId;
  selectedLotCluster = clusterKey || 'nagoya';
  currentClusterKey = clusterKey;
  saveSiteplanChoice();
  openSavedConfigModal();
}

function normalizeLandingTab(tabName) {
  if (!tabName) return 'Beranda';
  const t = tabName.toLowerCase().replace(/[\s_\-]+/g, '');
  if (t === 'pintu' || t === 'ruangpintu') return 'Pintu';
  if (t === 'persona' || t === 'jalurpersona' || t === 'p') return 'Persona';
  if (t === 'beranda') return 'Beranda';
  if (t === 'unit') return 'Unit';
  if (t === 'suratcinta' || t === 'surat') return 'SuratCinta';
  if (t === 'siteplan' || t === 'masterplan') return 'SitePlan';
  if (t === 'fasilitas') return 'Fasilitas';
  if (t === 'mitra' || t === 'kemitraan') return 'Mitra';
  if (t === 'salesos' || t === 'developersalesos') return 'SalesOS';
  return tabName.replace(/\s+/g, '');
}

function replayOpeningSequence() {
  const landingPage = document.getElementById('landingPageView');
  if (landingPage) landingPage.style.display = 'none';
  const bgParallax = document.getElementById('parallaxBgStage');
  if (bgParallax) bgParallax.style.display = 'block';
  const mainTour = document.getElementById('appMain');
  if (mainTour) mainTour.style.display = 'none';
  prepareOpeningStandby();
}

function goToTourFromPintu() {
  const landingPage = document.getElementById('landingPageView');
  if (landingPage) landingPage.style.display = 'none';
  const bgParallax = document.getElementById('parallaxBgStage');
  if (bgParallax) bgParallax.style.display = 'block';
  const mainTour = document.getElementById('appMain');
  if (mainTour) mainTour.style.display = 'flex';
  const topHeader = document.querySelector('.top-header');
  if (topHeader) topHeader.style.display = 'flex';
  const rootShell = document.getElementById('phoneShell');
  if (rootShell) {
    rootShell.classList.remove('has-landing-active');
    rootShell.classList.add('app-entered');
  }
  goToRoomImmediate(1);
  revealRoomStagger(1);
}

function openDeveloperSalesOS(roleOrAction, partnerName) {
  // SalesOS page has been removed; fallback safely to Mitra hub
  switchLandingTab('Mitra');
}

function copySalesOsPartnerLink() {
  const linkInput = document.getElementById('salesOsPartnerLinkInput');
  const btnText = document.getElementById('copyLinkBtnText');
  if (!linkInput) return;

  linkInput.select();
  linkInput.setSelectionRange(0, 99999);

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(linkInput.value).then(() => {
      if (btnText) {
        const orig = btnText.textContent;
        btnText.textContent = 'Tautan Tersalin!';
        setTimeout(() => { btnText.textContent = orig; }, 2200);
      }
    }).catch(() => {
      document.execCommand('copy');
      if (btnText) {
        btnText.textContent = 'Tersalin!';
        setTimeout(() => { btnText.textContent = 'Salin Tautan'; }, 2200);
      }
    });
  } else {
    document.execCommand('copy');
    if (btnText) {
      btnText.textContent = 'Tersalin!';
      setTimeout(() => { btnText.textContent = 'Salin Tautan'; }, 2200);
    }
  }
}

function switchMitraTrack(track) {
  const isRef = track === 'referral';
  const isSales = track === 'sales';
  const isCreator = track === 'creator';

  const tabRef = document.getElementById('btnTrackReferral');
  const tabSales = document.getElementById('btnTrackSales');
  const tabCreator = document.getElementById('btnTrackCreator');

  const contentRef = document.getElementById('trackContentReferral');
  const contentSales = document.getElementById('trackContentSales');
  const contentCreator = document.getElementById('trackContentCreator');

  if (tabRef) tabRef.classList.toggle('is-active', isRef);
  if (tabSales) tabSales.classList.toggle('is-active', isSales);
  if (tabCreator) tabCreator.classList.toggle('is-active', isCreator);

  if (contentRef) contentRef.style.display = isRef ? 'block' : 'none';
  if (contentSales) contentSales.style.display = isSales ? 'block' : 'none';
  if (contentCreator) contentCreator.style.display = isCreator ? 'block' : 'none';

  const programName = isRef ? 'Referral Partner' : (isSales ? 'Sales Partner' : 'Kreator Konten');
  handleProgramChange(programName);
}

function openMitraRegisterImmediate(roleKey) {
  const hub = document.getElementById('mitraHubView');
  const reg = document.getElementById('mitraRegisterView');
  if (hub) hub.style.display = 'none';
  if (reg) reg.style.display = 'block';

  setupMitraRegisterView(roleKey);

  const panelMitra = document.getElementById('panelMitra');
  if (panelMitra) panelMitra.scrollTop = 0;

  const scrollContainer = document.getElementById('landingScrollContent') || window;
  if (typeof scrollContainer.scrollTo === 'function') {
    scrollContainer.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function openMitraRegisterSubpage(roleKey) {
  if (leafTransitionRunning) {
    pendingLeafAction = () => openMitraRegisterSubpage(roleKey);
    return;
  }
  const activePanel = document.querySelector('.landing-tab-panel.is-active');
  const reg = document.getElementById('mitraRegisterView');
  if (!activePanel || activePanel.id !== 'panelMitra' || !reg) {
    openMitraRegisterImmediate(roleKey);
    return;
  }
  const titles = {
    referral: 'Pendaftaran Referral',
    sales: 'Pendaftaran Sales',
    creator: 'Pendaftaran Kreator'
  };
  runShojiSubpageTransition({
    tabName: 'Mitra',
    oldEl: activePanel,
    oldTabName: 'Mitra',
    dir: 1,
    meta: { title: titles[roleKey] || 'Pendaftaran Mitra', sub: 'Formulir Kemitraan' },
    newEl: reg,
    onCover: () => openMitraRegisterImmediate(roleKey)
  });
}

function backToMitraHub() {
  if (leafTransitionRunning) {
    pendingLeafAction = () => backToMitraHub();
    return;
  }
  const activePanel = document.querySelector('.landing-tab-panel.is-active');
  const hub = document.getElementById('mitraHubView');
  if (!activePanel || activePanel.id !== 'panelMitra' || !hub) {
    backToMitraHubImmediate();
    return;
  }
  runShojiSubpageTransition({
    tabName: 'Mitra',
    oldEl: activePanel,
    oldTabName: 'Mitra',
    dir: -1,
    meta: LEAF_TAB_META.Mitra,
    newEl: hub,
    onCover: backToMitraHubImmediate
  });
}

function backToMitraHubImmediate() {
  const hub = document.getElementById('mitraHubView');
  const reg = document.getElementById('mitraRegisterView');
  if (reg) reg.style.display = 'none';
  if (hub) hub.style.display = 'block';

  const panelMitra = document.getElementById('panelMitra');
  if (panelMitra) panelMitra.scrollTop = 0;

  const scrollContainer = document.getElementById('landingScrollContent') || window;
  if (typeof scrollContainer.scrollTo === 'function') {
    scrollContainer.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function setupMitraRegisterView(roleKey) {
  let progName = 'Referral Partner';
  let badgeText = 'REFERRAL';
  let titleText = 'Pendaftaran Referral Partner';
  let rgcTitle = 'Pendaftaran Referral Partner (Pemberi Rekomendasi)';
  let rgcDesc = 'Daftar sebagai pemberi rekomendasi resmi The Park Townhouse. Cukup kenalkan relasi yang sedang mencari rumah, dapatkan komisi Rp 5–10 Juta per unit tanpa beban proses closing.';
  let rgcListHtml = `
    <li>
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
      <span>0% beban closing: Edukasi, survei & negosiasi ditangani tim in-house resmi.</span>
    </li>
    <li>
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
      <span>Hak komisi tunai Rp 5 Jt – Rp 10 Jt per unit akad ditransfer langsung ke rekening Anda.</span>
    </li>
    <li>
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
      <span>Perlindungan prospek terkunci 90 hari di Developer Sales OS dengan notifikasi WhatsApp real-time.</span>
    </li>
  `;

  if (roleKey === 'sales' || roleKey === 'Sales Partner') {
    progName = 'Sales Partner';
    badgeText = 'SALES';
    titleText = 'Pendaftaran Sales Partner';
    rgcTitle = 'Pendaftaran Sales Partner (Broker & Agen Properti)';
    rgcDesc = 'Daftar sebagai kantor broker berizin (AREBI) atau agen properti profesional. Dapatkan akses komisi hingga 2,5% dari kas sah dan dukungan penuh 6 bank rekanan.';
    rgcListHtml = `
      <li>
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
        <span>Struktur komisi menarik hingga 2,5% dari kas sah terverifikasi + reward volume penjualan.</span>
      </li>
      <li>
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
        <span>Proteksi listing nasabah 90 hari, transparansi ketersediaan unit real-time via Developer Sales OS.</span>
      </li>
      <li>
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
        <span>Dukungan marketing gallery premium, mock-up tour, dan pengajuan berkas KPR ke 6 bank mitra.</span>
      </li>
    `;
  } else if (roleKey === 'creator' || roleKey === 'Kreator Konten') {
    progName = 'Kreator Konten';
    badgeText = 'KREATOR';
    titleText = 'Pendaftaran Konten Kreator';
    rgcTitle = 'Pendaftaran Konten Kreator (Clipper, Live & KOL)';
    rgcDesc = 'Sesuai Adendum Resmi ARM-DSOS-CLK-TPTH-2026-02 (26 Nov 2026). Monetisasi karya video dan siaran langsung properti dengan sistem pembayaran dua kantong.';
    rgcListHtml = `
      <li>
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
        <span>Model 2 Kantong: honor tayangan sah/jam sesi siaran (Kantong A) + fee transaksi closing (Kantong B).</span>
      </li>
      <li>
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
        <span>Akses Google Drive Bank Media Resmi: B-Roll 4K, Render 3D, materi visual terverifikasi & panduan konten.</span>
      </li>
      <li>
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
        <span>Tautan afiliasi unik dengan pelacakan performa otomatis & siklus pembayaran cut-off 15 dan akhir bulan.</span>
      </li>
    `;
  }

  const headerTitle = document.getElementById('regPageHeaderTitle');
  if (headerTitle) headerTitle.textContent = titleText;

  const headerBadge = document.getElementById('regPageHeaderBadge');
  if (headerBadge) headerBadge.textContent = badgeText;

  const titleEl = document.getElementById('rgcRoleTitle');
  if (titleEl) titleEl.textContent = rgcTitle;

  const descEl = document.getElementById('rgcRoleDesc');
  if (descEl) descEl.textContent = rgcDesc;

  const listEl = document.getElementById('rgcBenefitsList');
  if (listEl) listEl.innerHTML = rgcListHtml;

  handleProgramChange(progName);
}

function handleProgramChange(program) {
  const isRef = program === 'Referral Partner';
  const isSales = program === 'Sales Partner';
  const isCreator = program === 'Kreator Konten';

  const pillRef = document.getElementById('rolePillReferral');
  const pillSales = document.getElementById('rolePillSales');
  const pillCreator = document.getElementById('rolePillCreator');

  if (pillRef) pillRef.classList.toggle('is-active', isRef);
  if (pillSales) pillSales.classList.toggle('is-active', isSales);
  if (pillCreator) pillCreator.classList.toggle('is-active', isCreator);

  const radioRef = document.querySelector('input[name="programKemitraan"][value="Referral Partner"]');
  const radioSales = document.querySelector('input[name="programKemitraan"][value="Sales Partner"]');
  const radioCreator = document.querySelector('input[name="programKemitraan"][value="Kreator Konten"]');
  if (radioRef && isRef) radioRef.checked = true;
  if (radioSales && isSales) radioSales.checked = true;
  if (radioCreator && isCreator) radioCreator.checked = true;

  const tabRef = document.getElementById('btnTrackReferral');
  const tabSales = document.getElementById('btnTrackSales');
  const tabCreator = document.getElementById('btnTrackCreator');
  const contentRef = document.getElementById('trackContentReferral');
  const contentSales = document.getElementById('trackContentSales');
  const contentCreator = document.getElementById('trackContentCreator');

  if (tabRef) tabRef.classList.toggle('is-active', isRef);
  if (tabSales) tabSales.classList.toggle('is-active', isSales);
  if (tabCreator) tabCreator.classList.toggle('is-active', isCreator);

  if (contentRef) contentRef.style.display = isRef ? 'block' : 'none';
  if (contentSales) contentSales.style.display = isSales ? 'block' : 'none';
  if (contentCreator) contentCreator.style.display = isCreator ? 'block' : 'none';

  const groupDynamic = document.getElementById('groupFieldDynamic');
  const labelDynamic = document.getElementById('labelFieldDynamic');
  const inputDynamic = document.getElementById('mitraFieldDynamic');
  const groupKantor = document.getElementById('groupFieldKantor');
  const groupCreatorSub = document.getElementById('groupFieldCreatorSub');
  const groupCreatorSosmed = document.getElementById('groupFieldCreatorSosmed');
  const labelPesan = document.getElementById('labelFieldPesan');
  const inputPesan = document.getElementById('mitraPesan');
  const btnSubmit = document.getElementById('btnSubmitMitra');
  const formTitle = document.getElementById('formSectionTitle');

  if (isRef) {
    if (formTitle) formTitle.textContent = 'Formulir Pendaftaran Referral Partner';
    if (labelDynamic) labelDynamic.textContent = 'Profesi / Latar Belakang Anda';
    if (inputDynamic) inputDynamic.placeholder = 'Contoh: Karyawan swasta / wiraswasta / warga sekitar';
    if (groupKantor) groupKantor.style.display = 'none';
    if (groupCreatorSub) groupCreatorSub.style.display = 'none';
    if (groupCreatorSosmed) groupCreatorSosmed.style.display = 'none';
    if (labelPesan) labelPesan.textContent = 'Nama Rekan yang Direferensikan / Catatan Tambahan (Opsional)';
    if (inputPesan) inputPesan.placeholder = 'Tuliskan nama/kontak rekan yang mencari rumah atau pertanyaan Anda...';
    if (btnSubmit) {
      btnSubmit.innerHTML = '<span>Kirim Pendaftaran Referral Partner</span>';
    }
  } else if (isSales) {
    if (formTitle) formTitle.textContent = 'Formulir Pendaftaran Sales Partner';
    if (labelDynamic) labelDynamic.textContent = 'Tahun Pengalaman di Bidang Properti';
    if (inputDynamic) inputDynamic.placeholder = 'Contoh: 3 tahun / Pemula aktif';
    if (groupKantor) groupKantor.style.display = 'flex';
    if (groupCreatorSub) groupCreatorSub.style.display = 'none';
    if (groupCreatorSosmed) groupCreatorSosmed.style.display = 'none';
    if (labelPesan) labelPesan.textContent = 'Portofolio Pemasaran / Catatan Kemitraan (Opsional)';
    if (inputPesan) inputPesan.placeholder = 'Tuliskan kantor agency Anda atau area fokus pemasaran di Solo Raya...';
    if (btnSubmit) {
      btnSubmit.innerHTML = '<span>Kirim Pendaftaran Sales Partner</span>';
    }
  } else {
    if (formTitle) formTitle.textContent = 'Formulir Pendaftaran Kreator Konten (Clipper, Live & KOL)';
    if (labelDynamic) labelDynamic.textContent = 'Fokus Konten & Estimasi Views / Followers';
    if (inputDynamic) inputDynamic.placeholder = 'Contoh: Konten arsitektur / short-form / 5k-20k views';
    if (groupKantor) groupKantor.style.display = 'none';
    if (groupCreatorSub) groupCreatorSub.style.display = 'flex';
    if (groupCreatorSosmed) groupCreatorSosmed.style.display = 'flex';
    if (labelPesan) labelPesan.textContent = 'Konsep Kreatif / Pengalaman Konten (Opsional)';
    if (inputPesan) inputPesan.placeholder = 'Ceritakan ide klip atau tema siaran yang ingin Anda buat...';
    if (btnSubmit) {
      btnSubmit.innerHTML = '<span>Kirim Pendaftaran Kreator Konten</span>';
    }
  }
}

function scrollToMitraForm(program) {
  handleProgramChange(program);
  const formEl = document.getElementById('secFormDaftarMitra');
  if (formEl) {
    formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function handleMitraSubmit(event) {
  event.preventDefault();
  window.location.href = 'https://developerproperti.giivepro.com/login?tab=mitra';
  return false;
}

function handleMitraSkipRemoved() {
  event.preventDefault();
  const form = event.target;
  const programRadio = form.querySelector('input[name="programKemitraan"]:checked');
  const program = programRadio ? programRadio.value : 'Referral Partner';
  const isRef = program === 'Referral Partner';
  const isSales = program === 'Sales Partner';
  const isCreator = program === 'Kreator Konten';

  const nama = form.namaMitra?.value?.trim() || '';
  const wa = form.waMitra?.value?.trim() || '';
  const email = form.emailMitra?.value?.trim() || '';
  const kota = form.kotaMitra?.value?.trim() || '';
  const dynamicVal = form.fieldDynamic?.value?.trim() || '-';
  const kantor = form.kantorMitra?.value?.trim() || '-';
  const subRole = form.subRoleMitra?.value || '-';
  const sosmed = form.sosmedMitra?.value?.trim() || '-';
  const pesan = form.pesanMitra?.value?.trim() || '-';

  if (!nama || !wa) {
    alert('Mohon lengkapi Nama Lengkap dan Nomor WhatsApp Anda.');
    return false;
  }

  const successBox = document.getElementById('mitraSuccessAlert');
  const successTitle = document.getElementById('mitraSuccessTitle');
  const successDesc = document.getElementById('mitraSuccessDesc');

  if (successTitle) {
    if (isRef) {
      successTitle.textContent = 'Pendaftaran Referral Partner Berhasil!';
    } else if (isSales) {
      successTitle.textContent = 'Pendaftaran Sales Partner Berhasil!';
    } else {
      successTitle.textContent = 'Pendaftaran Kreator Konten Berhasil!';
    }
  }
  if (successDesc) {
    if (isRef) {
      successDesc.textContent = 'Terima kasih telah mendaftar sebagai Referral Partner The Park Townhouse. Tim kami siap menindaklanjuti rekomendasi Anda dan memproses komisi Rp 5–10 Jt saat transaksi closing.';
    } else if (isSales) {
      successDesc.textContent = 'Terima kasih telah mendaftar sebagai Sales Partner The Park Townhouse. Tim Kemitraan PT Andara Rejo Makmur akan mengirimkan materi promosi HD dan perjanjian kemitraan resmi.';
    } else {
      successDesc.textContent = 'Terima kasih telah mendaftar sebagai Kreator Konten The Park Townhouse. Tim Kemitraan akan memverifikasi profil media sosial Anda dan mengirimkan akses pustaka aset HD 4K serta parameter atribusi unik.';
    }
  }
  if (successBox) {
    successBox.style.display = 'block';
    successBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  let waText = '';
  if (isRef) {
    waText = `Halo Tim Kemitraan The Park Townhouse, saya mendaftar sebagai *REFERRAL PARTNER*:%0A%0A• Nama: ${encodeURIComponent(nama)}%0A• WhatsApp: ${encodeURIComponent(wa)}%0A• Email: ${encodeURIComponent(email)}%0A• Domisili: ${encodeURIComponent(kota)}%0A• Latar Belakang: ${encodeURIComponent(dynamicVal)}%0A• Rekomendasi/Catatan: ${encodeURIComponent(pesan)}%0A%0AMohon konfirmasi pendaftaran referral saya. Terima kasih!`;
  } else if (isSales) {
    waText = `Halo Tim Kemitraan The Park Townhouse, saya mendaftar sebagai *SALES PARTNER (AGEN/BROKER)*:%0A%0A• Nama: ${encodeURIComponent(nama)}%0A• WhatsApp: ${encodeURIComponent(wa)}%0A• Email: ${encodeURIComponent(email)}%0A• Domisili: ${encodeURIComponent(kota)}%0A• Pengalaman: ${encodeURIComponent(dynamicVal)}%0A• Kantor/Agency: ${encodeURIComponent(kantor)}%0A• Portofolio/Catatan: ${encodeURIComponent(pesan)}%0A%0AMohon kirimkan starter kit materi promosi HD dan perjanjian keagenan. Terima kasih!`;
  } else {
    waText = `Halo Tim Kemitraan The Park Townhouse, saya mendaftar sebagai *KREATOR KONTEN (CLIPPER / LIVE STREAMING / KOL)*:%0A%0A• Nama: ${encodeURIComponent(nama)}%0A• WhatsApp: ${encodeURIComponent(wa)}%0A• Email: ${encodeURIComponent(email)}%0A• Domisili: ${encodeURIComponent(kota)}%0A• Peminatan Peran: ${encodeURIComponent(subRole)}%0A• Tautan Akun Sosmed: ${encodeURIComponent(sosmed)}%0A• Fokus & Jangkauan: ${encodeURIComponent(dynamicVal)}%0A• Konsep Kreatif: ${encodeURIComponent(pesan)}%0A%0AMohon kirimkan akses pustaka aset HD 4K, kode konten unik, dan panduan kemitraan. Terima kasih!`;
  }

  const waDirectBtn = document.getElementById('btnMitraWaDirect');
  if (waDirectBtn) {
    waDirectBtn.href = `https://wa.me/6281234567890?text=${waText}`;
  }

  form.reset();
  handleProgramChange(program);

  return false;
}


/* ==========================================================================
   DEDICATED PERSONA LANDING PAGES ENGINE (Blueprint Bab 3 & Bab 8.2)
   ========================================================================== */
const PERSONA_PAGE_DATA = {
  mudapro: {
    code: 'P1',
    badge: 'KELUARGA MUDA',
    name: 'Keluarga Muda Profesional',
    heroTitle: 'Mulai mencicil rumah sendiri, sebelum si kecil masuk SD.',
    hookQuote: 'Bayar kontrak tiap tahun, atau mulai mencicil rumah sendiri?',
    pintuMasuk: 'Reels / TikTok "Cicilan vs Kontrak", WhatsApp Status',
    jalurFavorit: ['Kuis Kebutuhan', 'Hitung Cicilan KPR', 'Unit Nagoya Gold', 'Fasilitas Kolam & Mini Golf'],
    momenAha: 'Cicilan unit Nagoya B.03 setara dengan biaya sewa/kontrak tahunan, namun menghasilkan aset hak milik (SHM).',
    keberatanTitle: 'Keberatan Utama: DP & KPR Ditolak',
    keberatanDesc: 'The Park Townhouse menyediakan pra-cek SLIK/KPR online gratis bersama 6 bank mitra resmi (BTN, BCA, BSI, Mandiri, BRI, BNI) serta program DP bertahap yang fleksibel.',
    featuredUnit: {
      name: 'Nagoya B.03 - Tipe Gold',
      cluster: 'nagoya',
      unitId: 'B.03',
      lb: 75,
      lt: 88,
      beds: 3,
      baths: 2,
      price: 'Rp 650 Jt – Rp 750 Jt',
      cicilan: 'Mulai Rp 4,8 Jt/bln',
      image: 'assets/drive/house.jpeg?v=20261203_official_renders',
      desc: 'Desain 2 lantai optimal dengan void ventilasi silang, 3 kamar tidur, balkon santai, dan carport luas untuk 2 mobil.'
    },
    metrics: [
      { label: 'Cicilan KPR', val: 'Mulai Rp 4,8 Jt/bln' },
      { label: 'DP Fleksibel', val: '5% Dicicil' },
      { label: 'Sekolah Favorit', val: '7 Menit' }
    ],
    curatedCards: ['#21', '#22', '#28', '#38', '#46', '#91', '#93'],
    waGreeting: 'Halo admin The Park Townhouse, saya ingin konsultasi simulasi cicilan KPR Nagoya B.03 untuk keluarga muda.'
  },
  keluarga: {
    code: 'P1',
    badge: 'KELUARGA MUDA',
    name: 'Keluarga Muda Profesional',
    heroTitle: 'Mulai mencicil rumah sendiri, sebelum si kecil masuk SD.',
    hookQuote: 'Bayar kontrak tiap tahun, atau mulai mencicil rumah sendiri?',
    pintuMasuk: 'Reels / TikTok "Cicilan vs Kontrak", WhatsApp Status',
    jalurFavorit: ['Kuis Kebutuhan', 'Hitung Cicilan KPR', 'Unit Nagoya Gold', 'Fasilitas Kolam & Mini Golf'],
    momenAha: 'Cicilan unit Nagoya B.03 setara dengan biaya sewa/kontrak tahunan, namun menghasilkan aset hak milik (SHM).',
    keberatanTitle: 'Keberatan Utama: DP & KPR Ditolak',
    keberatanDesc: 'The Park Townhouse menyediakan pra-cek SLIK/KPR online gratis bersama 6 bank mitra resmi (BTN, BCA, BSI, Mandiri, BRI, BNI) serta program DP bertahap yang fleksibel.',
    featuredUnit: {
      name: 'Nagoya B.03 - Tipe Gold',
      cluster: 'nagoya',
      unitId: 'B.03',
      lb: 75,
      lt: 88,
      beds: 3,
      baths: 2,
      price: 'Rp 650 Jt – Rp 750 Jt',
      cicilan: 'Mulai Rp 4,8 Jt/bln',
      image: 'assets/drive/house.jpeg?v=20261203_official_renders',
      desc: 'Desain 2 lantai optimal dengan void ventilasi silang, 3 kamar tidur, balkon santai, dan carport luas untuk 2 mobil.'
    },
    metrics: [
      { label: 'Cicilan KPR', val: 'Mulai Rp 4,8 Jt/bln' },
      { label: 'DP Fleksibel', val: '5% Dicicil' },
      { label: 'Sekolah Favorit', val: '7 Menit' }
    ],
    curatedCards: ['#21', '#22', '#28', '#38', '#46', '#91', '#93'],
    waGreeting: 'Halo admin The Park Townhouse, saya ingin konsultasi simulasi cicilan KPR Nagoya B.03 untuk keluarga muda.'
  },
  usaha: {
    code: 'P2',
    badge: 'PENGUSAHA LOKAL',
    name: 'Pengusaha Lokal & Pebisnis',
    heroTitle: 'Koridor Sudirman, dua garasi dalam, big lot hingga 125 m².',
    hookQuote: 'Koridor Jenderal Sudirman. Dua garasi dalam. Big lot sampai 125 m².',
    pintuMasuk: 'Facebook, Google Search "rumah Jl. Sudirman Sukoharjo", Rekomendasi Asosiasi',
    jalurFavorit: ['Peta Koridor Emas', 'Unit Diamond Big Lot', 'Spesifikasi Fondasi', 'Hitung Cash Keras / Pay Later'],
    momenAha: 'Diskon cash keras hingga Rp 80 Juta atau skema Pay Later 24 bulan flat tanpa bunga, ditambah kekuatan fondasi cakar ayam & instalasi underground.',
    keberatanTitle: 'Keberatan Utama: Kredibilitas & Legalitas Pengembang',
    keberatanDesc: 'Legal vault terbuka transparan dengan sertifikat SHM pecah per kavling, rekening giro resmi PT di Bank Mandiri, dan progress fisik bertanggal.',
    featuredUnit: {
      name: 'Tokyo A.01 - Tipe Diamond Big Lot',
      cluster: 'tokyo',
      unitId: 'A.01',
      lb: 110,
      lt: 125,
      beds: 4,
      baths: 3,
      price: 'Rp 895 Jt – Rp 1,2 Milyar',
      cicilan: 'Cash Keras Diskon s.d 80 Jt',
      image: 'assets/drive/dalam-9.png?v=20261203_official_renders',
      desc: 'Unit sudut 2 lantai dengan 2 garasi dalam tertutup + carport luar, master suite luas, serta akses 0 meter Jl. Sudirman.'
    },
    metrics: [
      { label: 'Diskon Cash Keras', val: 's.d Rp 80 Jt' },
      { label: 'Pay Later Developer', val: '24 Bulan Flat' },
      { label: 'Luas Tanah', val: 'Hingga 125 m²' }
    ],
    curatedCards: ['#12', '#16', '#17', '#30', '#41', '#73', '#74', '#75', '#96'],
    waGreeting: 'Halo admin The Park Townhouse, saya tertarik dengan unit Diamond Big Lot 125m² dan skema cash bertahap 24 bulan.'
  },
  profesional: {
    code: 'P3',
    badge: 'NAKES & AKADEMISI',
    name: 'Nakes & Profesional Akademisi',
    heroTitle: 'Dekat tempat kerja, pulang malam tetap tenang.',
    hookQuote: 'Pulang shift malam tetap tenang. One-gate RFID, CCTV 4K, satpam 24 jam.',
    pintuMasuk: 'Instagram, LinkedIn, Presentasi RSUD Ir. Soekarno & Kampus Univet',
    jalurFavorit: ['Peta Waktu Tempuh RSUD', 'Sistem Keamanan 24 Jam', 'Unit Kamar Kerja Privat', 'Jadwal Survei Malam'],
    momenAha: 'Waktu tempuh hanya 5–10 menit ke RSUD Ir. Soekarno / Univet tanpa macet, lingkungan hening untuk istirahat setelah shift panjang.',
    keberatanTitle: 'Keberatan Utama: Jadwal Padat & Waktu Survei Terbatas',
    keberatanDesc: 'Layanan Video Call Tour 20 menit live dari lokasi, plus tim sales siaga untuk reservasi jadwal kunjungan khusus malam atau akhir pekan.',
    featuredUnit: {
      name: 'Nagoya B.04 - Tipe Gold (Worksuite)',
      cluster: 'nagoya',
      unitId: 'B.04',
      lb: 75,
      lt: 80,
      beds: 3,
      baths: 2,
      price: 'Rp 650 Jt – Rp 720 Jt',
      cicilan: 'Mulai Rp 4,6 Jt/bln',
      image: 'assets/drive/housee.jpeg?v=20261203_official_renders',
      desc: 'Dilengkapi ruang kerja akustik hening di lantai 2, pencahayaan alami optimal, dan sistem smart lock untuk kepraktisan mobilitas harian.'
    },
    metrics: [
      { label: 'Ke RSUD Soekarno', val: '5 Menit' },
      { label: 'Ke Univet', val: '7 Menit' },
      { label: 'Keamanan', val: 'RFID & CCTV 4K' }
    ],
    curatedCards: ['#23', '#43', '#55', '#56', '#57', '#58', '#61', '#64', '#70'],
    waGreeting: 'Halo admin The Park Townhouse, saya nakes/dosen ingin info unit dekat RSUD/Univet dan jadwal video call tour.'
  },
  perantau: {
    code: 'P4',
    badge: 'PERANTAU / MIGRAN',
    name: 'Perantau & Pekerja Luar Kota/Negeri',
    heroTitle: 'Rumah di kampung halaman, bisa dilihat dari mana saja.',
    hookQuote: 'Lihat rumah di kampung halaman dari mana saja, hari ini juga.',
    pintuMasuk: 'Iklan Meta/TikTok Luar Kota & Luar Negeri (Jabodetabek, Kalimantan, LN), YouTube Tour',
    jalurFavorit: ['Mode Perantau 360°', 'Tur Virtual Kawasan', 'Verifikasi Legalitas', 'Video Call Reservasi'],
    momenAha: 'Keluarga di kampung bisa langsung diajak video call dari lokasi kavling, progres pembangunan diupdate berkala via foto/video 4K cloud.',
    keberatanTitle: 'Keberatan Utama: Takut Penipuan Jarak Jauh',
    keberatanDesc: 'Seluruh transaksi wajib via rekening giro resmi PT Bank Mandiri yang terdaftar resmi Kemenkumham, sertifikat SHM sudah pecah, dan proses akad didampingi notaris rekanan terpercaya.',
    featuredUnit: {
      name: 'Nagoya B.05 - Tipe Gold Perantau',
      cluster: 'nagoya',
      unitId: 'B.05',
      lb: 75,
      lt: 84,
      beds: 3,
      baths: 2,
      price: 'Rp 650 Jt – Rp 735 Jt',
      cicilan: 'Mulai Rp 4,7 Jt/bln',
      image: 'assets/drive/aerial-drone.jpeg?v=20261203_official_renders',
      desc: 'Pilihan favorit investasi aset kampung halaman. Lingkungan terawat estate management dengan opsi sewa amanah saat ditinggal dinas.'
    },
    metrics: [
      { label: 'Tur Virtual', val: '360° Interaktif' },
      { label: 'Laporan Progres', val: 'Per 2 Minggu' },
      { label: 'Status Tanah', val: 'SHM Pecah' }
    ],
    curatedCards: ['#34', '#55', '#56', '#57', '#58', '#59', '#60', '#65', '#70', '#95', '#96', '#99'],
    waGreeting: 'Halo admin The Park Townhouse, saya sedang di perantauan ingin jadwal video call langsung dari lokasi kavling kampung halaman.'
  },
  upgrade: {
    code: 'P5',
    badge: 'UPGRADER & PRA-PENSIUN',
    name: 'Upgrader & Pra-Pensiun',
    heroTitle: 'Lebih ringan dirawat, lebih banyak waktu untuk keluarga.',
    hookQuote: 'Rumah yang lebih ringan dirawat, dengan kolam dan gym di lingkungan sendiri.',
    pintuMasuk: 'Facebook, Referral Kerabat, QR Stand CFD / Gelora Merdeka Sukoharjo',
    jalurFavorit: ['Clubhouse & Fasilitas', 'Keamanan 24 Jam', 'Denah Ramah Lansia', 'Layanan Jual Rumah Lama'],
    momenAha: 'Kamar tidur utama di lantai 1 tanpa tangga curam, concierge dan teknisi on-call 24 jam, kolam renang air bersih, hanya 3 menit dari Gelora Merdeka.',
    keberatanTitle: 'Keberatan Utama: Khawatir Tangga Curam & Repot Menjual Rumah Lama',
    keberatanDesc: 'Desain layout memiliki Master Bedroom lapang di lantai dasar (zero-step living), plus didukung jaringan 10 agen mitra terdaftar untuk membantu proses titip jual rumah lama hingga tuntas.',
    featuredUnit: {
      name: 'Osaka C.02 - Tipe Gold Plus (Elderly Friendly)',
      cluster: 'osaka',
      unitId: 'C.02',
      lb: 80,
      lt: 90,
      beds: 3,
      baths: 2,
      price: 'Rp 715 Jt – Rp 820 Jt',
      cicilan: 'Cash / Pay Later / KPR',
      image: 'assets/drive/dalam-12.png?v=20261203_official_renders',
      desc: 'Memiliki Kamar Tidur Utama luas di lantai 1 dengan kamar mandi en-suite yang ramah lansia, taman samping terbuka, dan suasana asri.'
    },
    metrics: [
      { label: 'Master Bedroom', val: 'Lantai 1 (Zero-Step)' },
      { label: 'Fasilitas Kawasan', val: 'Kolam, Gym, Lounge' },
      { label: 'Ke Gelora Merdeka', val: '3 Menit' }
    ],
    curatedCards: ['#03', '#37', '#38', '#39', '#57', '#70', '#71', '#97'],
    waGreeting: 'Halo admin The Park Townhouse, saya tertarik info rumah dengan kamar utama lantai 1 dan fasilitas titip jual rumah lama.'
  },
  hadiah: {
    code: 'P6',
    badge: 'HADIAH UNTUK ANAK',
    name: 'Orang Tua untuk Anak',
    heroTitle: 'Rumah pertama untuk putra-putri Anda, hadiah masa depan tak ternilai.',
    hookQuote: 'Hadiah rumah pertama untuk putra-putri, dekat pusat kota.',
    pintuMasuk: 'WhatsApp Broadcast Personal, Facebook, Jaringan Prioritas Bank',
    jalurFavorit: ['Unit Entry 63/75', 'Smart Living Mandiri', 'Simulasi Cash Keras / Bertahap', 'Legalitas Balik Nama'],
    momenAha: 'Unit Nagoya B.06 mulai Rp 650 Juta dengan fasilitas clubhouse tanpa iuran membership terpisah, lingkungan islami & berpendidikan.',
    keberatanTitle: 'Keberatan Utama: Atas Nama Sertifikat & Kejelasan Pajak/Biaya',
    keberatanDesc: 'Sertifikat hak milik (SHM) dapat langsung dibaliknamakan atas nama putra-putri Anda sejak penandatanganan AJB tanpa biaya balik nama tersembunyi, legalitas murni dan transparan tanpa janji imbal hasil fiktif.',
    featuredUnit: {
      name: 'Nagoya B.06 - Starter Compact Tipe 60/72',
      cluster: 'nagoya',
      unitId: 'B.06',
      lb: 60,
      lt: 72,
      beds: 2,
      baths: 1,
      price: 'Rp 650 Juta (Spesial Entry)',
      cicilan: 'Mulai Rp 4,2 Jt/bln',
      image: 'assets/drive/dalam-6.png?v=20261203_official_renders',
      desc: 'Hadiah sempurna untuk pasangan baru menikah atau putra-putri mandiri. Dilengkapi sistem pencahayaan alami, smart lock, dan resapan ramah lingkungan.'
    },
    metrics: [
      { label: 'Harga Spesial', val: 'Rp 650 Juta' },
      { label: 'Sertifikat SHM', val: 'Atas Nama Anak' },
      { label: 'Clubhouse', val: 'Free Membership' }
    ],
    curatedCards: ['#10', '#14', '#45', '#64', '#65', '#66', '#67', '#68', '#69', '#91', '#98'],
    waGreeting: 'Halo admin The Park Townhouse, saya orang tua ingin info unit Nagoya B.06 Rp 650 Jt untuk hadiah tempat tinggal anak.'
  }
};

function openPersonaDedicatedPage(personaKey) {
  resetToDefaultBeranda();
  switchLandingTab('Beranda');
}

function renderPersonaDedicatedPage(key) {
  const normKey = key === 'keluarga' ? 'mudapro' : key;
  const data = PERSONA_PAGE_DATA[normKey] || PERSONA_PAGE_DATA.mudapro;
  const container = document.getElementById('personaPageContentWrap');
  if (!container) return;

  // Header Nav updates
  const navTitle = document.getElementById('personaPageNavTitle');
  if (navTitle) navTitle.textContent = data.name;
  const navBadge = document.getElementById('personaPageNavBadge');
  if (navBadge) navBadge.style.display = 'none';

  // Find Surat Cinta point cards details from SURAT_THEMES
  let cardsHtml = '';
  if (typeof SURAT_THEMES !== 'undefined') {
    const targetNums = data.curatedCards.map(c => c.replace('#', '').trim().padStart(2, '0'));
    const matchedPoints = [];
    SURAT_THEMES.forEach((theme, tIdx) => {
      if (theme.points) {
        theme.points.forEach((pt, pIdx) => {
          if (targetNums.includes(pt.num.padStart(2, '0'))) {
            matchedPoints.push({ ...pt, themeTitle: theme.title, themeIdx: tIdx });
          }
        });
      }
    });

    cardsHtml = matchedPoints.map(p => `
      <div class="persona-surat-item">
        <div class="persona-surat-header">
          <span class="persona-surat-num">#${p.num.padStart(2, '0')}</span>
          <strong class="persona-surat-title">${p.head || p.title || ''}</strong>
        </div>
        <p class="persona-surat-desc">${p.desc}</p>
        <div class="persona-surat-footer">
          <span class="persona-surat-theme">${p.themeTitle}</span>
          <button type="button" class="btn-persona-surat-view" onclick="switchLandingTab('Surat'); setTimeout(() => renderSuratTheme(${p.themeIdx}), 150);">
            Buka di Surat Cinta
          </button>
        </div>
      </div>
    `).join('');
  }

  // Build full content HTML
  const html = `
    <!-- 1. Hero Card -->
    <div class="persona-hero-card">
      <div class="persona-hero-header">
        <span class="persona-eyebrow-pill">${data.code} · ${data.badge}</span>
        <span class="persona-pintu-tag">Pintu Masuk: ${data.pintuMasuk}</span>
      </div>
      <h2 class="persona-hero-heading">${data.heroTitle}</h2>
      <div class="persona-hero-quote-box">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" class="persona-quote-icon">
          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
        </svg>
        <p class="persona-quote-text">${data.hookQuote}</p>
      </div>
    </div>

    <!-- 2. Metrics Highlights -->
    <div class="persona-metrics-bar">
      ${data.metrics.map(m => `
        <div class="persona-metric-item">
          <span class="persona-metric-label">${m.label}</span>
          <strong class="persona-metric-val">${m.val}</strong>
        </div>
      `).join('')}
    </div>

    <!-- 3. Jalur Favorit Steps Navigation -->
    <div class="persona-section-box">
      <div class="persona-sec-header">
        <h3 class="persona-sec-title">Jalur Favorit Persona Ini</h3>
        <span class="persona-sec-sub">Urutan navigasi yang dirancang khusus untuk Anda</span>
      </div>
      <div class="persona-steps-track">
        ${data.jalurFavorit.map((step, idx) => `
          <div class="persona-step-node" onclick="navigatePersonaStep('${key}', '${step}')" title="Klik untuk jelajahi step ini">
            <span class="persona-step-circle">${idx + 1}</span>
            <div class="persona-step-info">
              <strong class="persona-step-title">${step}</strong>
              <small class="persona-step-action">Jelajahi</small>
            </div>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- 4. Value Pillars (Momen Aha & Jawaban Keberatan) -->
    <div class="persona-pillars-grid">
      <div class="persona-pillar-card aha-pillar">
        <div class="persona-pillar-badge">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>
          MOMEN "AHA"
        </div>
        <p class="persona-pillar-text">${data.momenAha}</p>
      </div>

      <div class="persona-pillar-card objection-pillar">
        <div class="persona-pillar-badge objection-badge">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          ${data.keberatanTitle}
        </div>
        <p class="persona-pillar-text">${data.keberatanDesc}</p>
      </div>
    </div>

    <!-- 5. Featured Recommended Unit -->
    <div class="persona-unit-card">
      <div class="persona-unit-badge-row">
        <span class="persona-unit-rec-pill">UNIT REKOMENDASI UTAMA</span>
        <span class="persona-unit-tier-pill">${data.featuredUnit.cluster.toUpperCase()}</span>
      </div>
      <div class="persona-unit-body">
        <div class="persona-unit-img-wrap">
          <img src="${data.featuredUnit.image}" alt="${data.featuredUnit.name}" class="persona-unit-img" onerror="this.src='assets/drive/house.jpeg?v=20261203_official_renders'">
          <span class="persona-unit-price-float">${data.featuredUnit.price}</span>
        </div>
        <div class="persona-unit-info">
          <h4 class="persona-unit-name">${data.featuredUnit.name}</h4>
          <p class="persona-unit-desc">${data.featuredUnit.desc}</p>
          <div class="persona-unit-specs-row">
            <span><strong>LB ${data.featuredUnit.lb} m²</strong> · LT ${data.featuredUnit.lt} m²</span>
            <span><strong>${data.featuredUnit.beds}</strong> KT · <strong>${data.featuredUnit.baths}</strong> KM</span>
            <span class="persona-unit-cicilan-tag">${data.featuredUnit.cicilan}</span>
          </div>
          <div class="persona-unit-actions">
            <button type="button" class="btn-persona-unit-detail" onclick="openUnitDetail('${data.featuredUnit.cluster}', '${data.featuredUnit.unitId}')">
              Lihat Detail & Denah Unit Ini
            </button>
            <button type="button" class="btn-persona-unit-custom" onclick="openUnitDetail('${data.featuredUnit.cluster}', '${data.featuredUnit.unitId}'); setTimeout(() => { const b = document.getElementById('btnStartCustomDenah'); if(b) b.scrollIntoView({behavior:'smooth'}); }, 300);">
              Kustomisasi Ruangan
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- 6. Curated Surat Cinta Cards -->
    <div class="persona-curated-section">
      <div class="persona-sec-header">
        <h3 class="persona-sec-title">Kartu Keunggulan Pilihan (${data.curatedCards.length} Poin)</h3>
        <span class="persona-sec-sub">Dipilih langsung dari 99 Keunggulan Bangunan sesuai kebutuhan Anda</span>
      </div>
      <div class="persona-surat-grid">
        ${cardsHtml}
      </div>
    </div>

    <!-- 7. Persona Quick Switcher Bar -->
    <div class="persona-switcher-box">
      <span class="persona-switcher-title">Jelajahi Persona Lainnya:</span>
      <div class="persona-switcher-pills">
        <button type="button" class="persona-switch-btn ${(key === 'mudapro' || key === 'keluarga') ? 'is-active' : ''}" onclick="openPersonaDedicatedPage('mudapro')">P1 · Keluarga Muda</button>
        <button type="button" class="persona-switch-btn ${key === 'usaha' ? 'is-active' : ''}" onclick="openPersonaDedicatedPage('usaha')">P2 · Pengusaha Lokal</button>
        <button type="button" class="persona-switch-btn ${key === 'profesional' ? 'is-active' : ''}" onclick="openPersonaDedicatedPage('profesional')">P3 · Nakes & Dosen</button>
        <button type="button" class="persona-switch-btn ${key === 'perantau' ? 'is-active' : ''}" onclick="openPersonaDedicatedPage('perantau')">P4 · Perantau Migran</button>
        <button type="button" class="persona-switch-btn ${key === 'upgrade' ? 'is-active' : ''}" onclick="openPersonaDedicatedPage('upgrade')">P5 · Upgrader Pensiun</button>
        <button type="button" class="persona-switch-btn ${key === 'hadiah' ? 'is-active' : ''}" onclick="openPersonaDedicatedPage('hadiah')">P6 · Hadiah Anak</button>
      </div>
    </div>

    <!-- 8. WhatsApp & Floating Action Bar -->
    <div class="persona-action-footer">
      <a href="https://wa.me/6281234567890?text=${encodeURIComponent(data.waGreeting)}" target="_blank" rel="noopener noreferrer" class="btn-persona-wa-consult">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
        </svg>
        <span>Konsultasi Jalur ${data.badge} via WhatsApp</span>
      </a>
      <button type="button" class="btn-persona-siteplan" onclick="switchLandingTab('SitePlan')">
        Lihat Ketersediaan di Site Plan Kawasan
      </button>
    </div>
  `;

  container.innerHTML = html;
}


function isLandingDesktopViewport() {
  return window.matchMedia('(min-width: 768px)').matches;
}

function getActiveLandingTabNorm() {
  const active = document.querySelector('.landing-tab-panel.is-active');
  if (!active || !active.id) return 'Beranda';
  return normalizeLandingTab(active.id.replace(/^panel/, ''));
}

function canShowLandingNavbar(norm) {
  if (norm === 'Beranda') return true;
  if (!isLandingDesktopViewport()) return false;
  return norm === 'Unit' || norm === 'Fasilitas' || norm === 'SuratCinta';
}

function syncLandingNavbarVisibility() {
  const navbar = document.querySelector('.landing-navbar');
  if (!navbar) return;
  const detail = document.getElementById('unitDetailView');
  const detailOpen = detail && getComputedStyle(detail).display !== 'none';
  const norm = getActiveLandingTabNorm();
  if (detailOpen || !canShowLandingNavbar(norm)) {
    navbar.style.setProperty('display', 'none', 'important');
    navbar.classList.remove('is-scrolled');
    return;
  }
  navbar.style.removeProperty('display');
  const scrollContainer = document.getElementById('landingScrollContent');
  const currentScroll = (scrollContainer ? scrollContainer.scrollTop : 0) || window.scrollY || document.documentElement.scrollTop || 0;
  navbar.classList.toggle('is-scrolled', currentScroll > 50);
}

function syncLandingDesktopNavState(norm) {
  document.querySelectorAll('.landing-desktop-nav-link').forEach((link) => {
    const isActive = normalizeLandingTab(link.dataset.tab) === norm;
    link.classList.toggle('is-active', isActive);
    if (isActive) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

/* LEAF WIND NAVIGATION TRANSITION + FIRST-VISIT SPLASH */
// Kept under the original storage key so returning visitors are not shown
// the first-visit splash again after this transition redesign.
const LEAF_SPLASH_STORAGE_KEY = 'theParkPetalSplashSeen_v1';
const LEAF_COVER_MS = 820;
const LEAF_REVEAL_MS = 980;
const LEAF_PEAK_HOLD_MS = 220;
const LEAF_NAV_COUNT_MOBILE = 28;
const LEAF_NAV_COUNT_DESKTOP = 38;
const LEAF_SPLASH_TOTAL_MS = 2300;
const LEAF_COVER_COLOR = '#1b4538';

// Japandi color palette leaves
const LEAF_COLOR_DEEP = '#11332a';
const LEAF_COLOR_NATURAL = '#285243';
const LEAF_COLOR_HIGHLIGHT = '#8aa07a';
const LEAF_GOLD_SOFT = '#e5d3af';

const LEAF_TAB_LABELS = {
  Beranda: 'Beranda',
  Unit: 'Katalog Unit',
  SitePlan: 'Site Plan',
  Fasilitas: 'Fasilitas',
  SuratCinta: 'Surat Cinta',
  Mitra: 'Kemitraan',
  Persona: 'Jalur Persona',
  Pintu: 'Gerbang Utama',
  SalesOS: 'Sales OS'
};

const LEAF_TAB_META = {
  Beranda: { title: 'Beranda', sub: 'Hunian Japandi Sukoharjo' },
  Unit: { title: 'Katalog Unit', sub: 'Pilihan Tipe & Harga' },
  SitePlan: { title: 'Site Plan', sub: 'Peta Klaster Interaktif' },
  Fasilitas: { title: 'Fasilitas', sub: 'Clubhouse & Ruang Hijau' },
  SuratCinta: { title: 'Surat Cinta', sub: 'Cerita & Filosofi Ruang' },
  Mitra: { title: 'Kemitraan', sub: 'Program Partner Resmi' },
  Persona: { title: 'Jalur Persona', sub: 'Rekomendasi Personal' },
  Pintu: { title: 'Gerbang Utama', sub: 'The Park Townhouse' },
  SalesOS: { title: 'Sales OS', sub: 'Portal Penjualan' }
};

const LEAF_TAB_ORDER = ['Beranda', 'Unit', 'SitePlan', 'Fasilitas', 'SuratCinta', 'Mitra', 'Persona', 'Pintu', 'SalesOS'];

function getLeafTabDirection(fromTab, toTab) {
  const fromIdx = LEAF_TAB_ORDER.indexOf(normalizeLandingTab(fromTab));
  const toIdx = LEAF_TAB_ORDER.indexOf(normalizeLandingTab(toTab));
  if (fromIdx === -1 || toIdx === -1 || fromIdx === toIdx) return 1;
  return toIdx > fromIdx ? 1 : -1;
}

let activeShojiTl = null;

const LEAF_BODY_PATH = 'M50 9 C63 23 79 41 83 63 C87 85 77 107 61 119 C56 123 52 125 50 129 C48 125 44 123 39 119 C23 107 13 85 17 63 C21 41 37 23 50 9 Z';
const LEAF_MIDRIB_PATH = 'M50 15 C50 45 50 88 50 126';
const LEAF_STEM_PATH = 'M50 128 C50 132 49.5 135 49 138';
const LEAF_LIGHT_PATH = 'M50 13 C37 27 24 45 21 65 C18 85 28 104 44 118 C33 103 26 84 29 65 C32 46 40 29 50 13 Z';
const LEAF_VEIN_PATHS = [
  'M50 27 C43 25 35 29 29 36',
  'M50 39 C41 37 31 42 24 51',
  'M50 51 C41 50 30 56 22 67',
  'M50 63 C42 63 31 70 24 82',
  'M50 75 C43 76 33 84 27 96',
  'M50 87 C44 89 36 97 31 108',
  'M50 99 C46 101 40 108 36 117',
  'M50 111 C47 113 43 118 41 123',
  'M50 27 C57 25 65 29 71 36',
  'M50 39 C59 37 69 42 76 51',
  'M50 51 C59 50 70 56 78 67',
  'M50 63 C58 63 69 70 76 82',
  'M50 75 C57 76 67 84 73 96',
  'M50 87 C56 89 64 97 69 108',
  'M50 99 C54 101 60 108 64 117',
  'M50 111 C53 113 57 118 59 123'
];
// Depth tiers: near leaves are larger with a light motion blur, mid leaves
// stay crisp, far leaves are smaller and soften into the background.
const LEAF_DEPTH_TIERS = [
  { cls: 'is-near', min: 46, max: 62, share: 0.3 },
  { cls: 'is-mid', min: 30, max: 44, share: 0.42 },
  { cls: 'is-far', min: 20, max: 30, share: 0.28 }
];
let leafFlightMode = null;
let leafLayerClearTimer = null;
let leafTransitionRunning = false;
let leafPendingTab = null;
let pendingLeafAction = null;
let leafPaintRaf = null;
let leafSplashHoldTimer = null;
let leafSplashLeaveTimer = null;
let leafSplashWelcomeTimer = null;
let leafPrimed = false;
let leafPrimeQueued = false;
let leafGradCache = null;
const leafMarkupCache = {};

function leafPrefersReducedMotion() {
  return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

function leafSeedRandom(seed) {
  let s = seed >>> 0;
  return function () {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function leafSvgMarkup(variant) {
  const key = variant === 'b' ? 'b' : variant === 'c' ? 'c' : 'a';
  if (leafMarkupCache[key]) return leafMarkupCache[key];
  // Bentuk daun memakai fill="currentColor"; warna hijau Japandi
  // (deep #293831, natural #465447, olive #747762) di-set lewat style.color
  // pada elemen daun di buildLeafField(). Urat dan tangkai tetap berupa garis.
  const markup = `<svg viewBox="0 0 100 140" aria-hidden="true" focusable="false">
    <path d="${LEAF_BODY_PATH}" fill="currentColor" />
    <path d="${LEAF_LIGHT_PATH}" fill="#ffffff" opacity="0.12" />
    <path d="${LEAF_MIDRIB_PATH}" fill="none" style="stroke: ${LEAF_COLOR_HIGHLIGHT}; stroke-width: 1.5; stroke-linecap: round" />
    <path d="${LEAF_STEM_PATH}" fill="none" style="stroke: ${LEAF_COLOR_HIGHLIGHT}; stroke-width: 2.4; stroke-linecap: round" />
    ${LEAF_VEIN_PATHS.map((path) => `<path d="${path}" fill="none" style="stroke: ${LEAF_COLOR_HIGHLIGHT}; stroke-width: 0.8; stroke-linecap: round; opacity: 0.62" />`).join('')}
  </svg>`;
  leafMarkupCache[key] = markup;
  return markup;
}

function primeLeafNav() {
  if (leafPrimed) return;
  leafPrimed = true;
  ['a', 'b', 'c'].forEach((v) => leafSvgMarkup(v));
  const layer = document.getElementById('leafNavLayer');
  const field = document.getElementById('leafNavField');
  if (!layer || !field || leafPrefersReducedMotion()) return;
  // Paint one leaf of each gradient behind an almost transparent layer so
  // gradients and blur filters are rasterized before the first navigation tap.
  field.innerHTML = ['a', 'b', 'c'].map((v) => (
    `<span class="leaf-nav-leaf is-mid" style="--leaf-size:28px;left:0;top:0">${leafSvgMarkup(v)}</span>`
  )).join('');
  layer.classList.add('is-priming');
  void layer.offsetWidth;
  requestAnimationFrame(() => {
    layer.classList.remove('is-priming');
    if (!layer.classList.contains('is-running')) {
      cancelLeafField(field);
      field.textContent = '';
    }
  });
}

function scheduleLeafPrime() {
  if (leafPrimed || leafPrimeQueued) return;
  leafPrimeQueued = true;
  setTimeout(() => {
    leafPrimeQueued = false;
    primeLeafNav();
  }, 140);
}

function cancelLeafField(container) {
  if (!container) return;
  const anims = container._leafAnims || [];
  anims.forEach((anim) => { try { anim.cancel(); } catch (_) { } });
  container._leafAnims = null;
  container._leafV3Items = null;
}

function leafBezierEase(t) {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  return t < 0.5
    ? 8 * t * t * t * t
    : 1 - Math.pow(-2 * t + 2, 4) / 2;
}

function leafFrontierX(dir, e, yNorm, vw, vh, phaseShift) {
  const shift = phaseShift || 0;
  const amp = Math.min(vw, vh) * 0.085 * Math.sin(Math.PI * e);
  const wave = Math.sin(yNorm * Math.PI * 2.1 + e * 2.0 + shift) * 0.65
    + Math.cos(yNorm * Math.PI * 3.7 - e * 1.4 + shift) * 0.35;
  const baseX = dir === 1 ? vw * (1 - e) : vw * e;
  return baseX + amp * wave;
}

function getLeafCanvasGradients(ctx, vw, vh, dpr) {
  if (leafGradCache && leafGradCache.vw === vw && leafGradCache.vh === vh && leafGradCache.dpr === dpr) {
    return leafGradCache;
  }
  const curtainGrad = ctx.createLinearGradient(0, 0, vw, vh);
  curtainGrad.addColorStop(0, '#0d2820');
  curtainGrad.addColorStop(0.46, LEAF_COLOR_DEEP);
  curtainGrad.addColorStop(1, LEAF_COVER_COLOR);

  const edgeGrad = ctx.createLinearGradient(0, 0, 0, vh);
  edgeGrad.addColorStop(0, 'rgba(229, 211, 175, 0.08)');
  edgeGrad.addColorStop(0.5, 'rgba(229, 211, 175, 0.72)');
  edgeGrad.addColorStop(1, 'rgba(229, 211, 175, 0.08)');

  const sheenGrad = ctx.createLinearGradient(vw * 0.25, 0, vw * 0.9, vh);
  sheenGrad.addColorStop(0, 'rgba(229, 211, 175, 0)');
  sheenGrad.addColorStop(0.48, 'rgba(229, 211, 175, 0.06)');
  sheenGrad.addColorStop(0.54, 'rgba(229, 211, 175, 0.085)');
  sheenGrad.addColorStop(0.62, 'rgba(229, 211, 175, 0)');

  leafGradCache = { vw, vh, dpr, curtainGrad, edgeGrad, sheenGrad };
  return leafGradCache;
}

function traceSmoothFrontier(ctx, pts, connectFromCurrent) {
  if (!pts.length) return;
  if (connectFromCurrent) {
    ctx.lineTo(pts[0].x, pts[0].y);
  } else {
    ctx.moveTo(pts[0].x, pts[0].y);
  }
  for (let i = 1; i < pts.length - 1; i += 1) {
    const midX = (pts[i].x + pts[i + 1].x) * 0.5;
    const midY = (pts[i].y + pts[i + 1].y) * 0.5;
    ctx.quadraticCurveTo(pts[i].x, pts[i].y, midX, midY);
  }
  const last = pts[pts.length - 1];
  ctx.lineTo(last.x, last.y);
}

function stopLeafPaintLoop() {
  if (leafPaintRaf !== null) {
    cancelAnimationFrame(leafPaintRaf);
    leafPaintRaf = null;
  }
}

function clearLeafPaint() {
  const canvas = document.getElementById('leafNavPaint');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function drawLeafWash(canvas, dir, e, sparkles, rawT) {
  if (!canvas) return;
  const vw = window.innerWidth || document.documentElement.clientWidth || 390;
  const vh = window.innerHeight || document.documentElement.clientHeight || 800;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  const targetW = Math.round(vw * dpr);
  const targetH = Math.round(vh * dpr);
  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
  }
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, vw, vh);
  if (dir === 1 && e <= 0) return;
  if (dir === -1 && e >= 1) return;

  const grads = getLeafCanvasGradients(ctx, vw, vh, dpr);
  const steps = 24;
  const veilE = dir === 1
    ? Math.min(1, e * 1.14)
    : Math.max(0, (e - 0.08) / 0.92);

  if ((dir === 1 && veilE > 0) || (dir === -1 && veilE < 1)) {
    const veilPts = [];
    for (let i = 0; i <= steps; i += 1) {
      const yNorm = i / steps;
      veilPts.push({ x: leafFrontierX(dir, veilE, yNorm, vw, vh, 0.85), y: yNorm * vh });
    }
    ctx.beginPath();
    ctx.moveTo(vw + 4, 0);
    traceSmoothFrontier(ctx, veilPts, true);
    ctx.lineTo(vw + 4, vh);
    ctx.closePath();
    ctx.fillStyle = 'rgba(17, 51, 42, 0.42)';
    ctx.fill();
  }

  const frontierPts = [];
  for (let i = 0; i <= steps; i += 1) {
    const yNorm = i / steps;
    frontierPts.push({ x: leafFrontierX(dir, e, yNorm, vw, vh, 0), y: yNorm * vh });
  }

  ctx.beginPath();
  ctx.moveTo(vw + 4, 0);
  traceSmoothFrontier(ctx, frontierPts, true);
  ctx.lineTo(vw + 4, vh);
  ctx.closePath();
  ctx.fillStyle = grads.curtainGrad;
  ctx.fill();

  ctx.save();
  ctx.clip();
  ctx.fillStyle = grads.sheenGrad;
  ctx.fillRect(0, 0, vw, vh);
  ctx.restore();

  if (e > 0.01 && e < 0.99 && frontierPts.length > 1) {
    ctx.beginPath();
    traceSmoothFrontier(ctx, frontierPts, false);
    ctx.strokeStyle = grads.edgeGrad;
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }

  if (sparkles && sparkles.length) {
    const tNorm = typeof rawT === 'number' ? rawT : e;
    const dustFade = Math.sin(Math.PI * Math.min(1, Math.max(0, tNorm)));
    for (let i = 0; i < sparkles.length; i += 1) {
      const sp = sparkles[i];
      const yNorm = Math.min(0.97, Math.max(0.03, sp.yFrac + sp.yDrift * e));
      const fx = leafFrontierX(dir, e, yNorm, vw, vh, 0);
      const sx = fx + (dir === 1 ? -sp.leadPx : sp.leadPx) + Math.sin(e * Math.PI * 2 + sp.phase) * 8;
      const sy = yNorm * vh;
      const alpha = sp.alpha * dustFade;
      if (alpha <= 0.01) continue;
      ctx.beginPath();
      ctx.arc(sx, sy, sp.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(229, 211, 175, ${alpha.toFixed(3)})`;
      ctx.fill();
    }
  }
}

function runLeafWash(dir, durationMs) {
  stopLeafPaintLoop();
  const canvas = document.getElementById('leafNavPaint');
  const field = document.getElementById('leafNavField');
  const items = (field && field._leafV3Items) || [];
  const sparkles = (field && field._leafSparkles) || [];
  const vw = window.innerWidth || document.documentElement.clientWidth || 390;
  const vh = window.innerHeight || document.documentElement.clientHeight || 800;
  return new Promise((resolve) => {
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / durationMs);
      const e = leafBezierEase(t);
      drawLeafWash(canvas, dir, e, sparkles, t);
      const fade = Math.min(1, t / 0.18, (1 - t) / 0.22);
      for (let i = 0; i < items.length; i += 1) {
        const it = items[i];
        const yNorm = Math.min(0.98, Math.max(0.02, it.yFrac + it.yDrift * e));
        const fx = leafFrontierX(dir, e, yNorm, vw, vh, 0);
        const swayX = Math.sin(e * Math.PI * 2.2 + it.phase) * it.swayAmp;
        const x = fx + (dir === 1 ? -it.leadPx : it.leadPx) + swayX;
        const y = yNorm * vh;
        const rot = it.r0 + it.spin * e;
        const scale = 0.88 + Math.sin(e * Math.PI) * 0.2;
        const flutterX = 0.76 + 0.24 * Math.cos(e * Math.PI * it.flutterFreq + it.phase);
        it.el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg) scale(${(scale * flutterX).toFixed(3)}, ${scale.toFixed(3)})`;
        it.el.style.opacity = (it.peak * Math.max(0, fade)).toFixed(3);
      }
      if (t < 1) {
        leafPaintRaf = requestAnimationFrame(tick);
      } else {
        leafPaintRaf = null;
        resolve();
      }
    };
    leafPaintRaf = requestAnimationFrame(tick);
  });
}

function buildLeafField(container, options) {
  if (!container) return 0;
  const opts = options || {};
  const mode = opts.mode === 'drift' ? 'drift'
    : opts.mode === 'splash' ? 'splash'
    : opts.mode === 'reveal' ? 'reveal'
    : 'sweep';
  const totalMs = opts.totalMs || LEAF_COVER_MS;
  const vw = window.innerWidth || document.documentElement.clientWidth || 390;
  const vh = window.innerHeight || document.documentElement.clientHeight || 800;
  const isV3 = mode === 'sweep' || mode === 'reveal';
  const rand = leafSeedRandom(mode === 'drift' ? 20261237 : mode === 'splash' ? 20261231 : mode === 'reveal' ? 20261243 : 20261221);
  const sizeScale = isV3 ? Math.min(1.45, Math.max(1, vw / 1000)) : Math.min(1.55, Math.max(0.82, vw / 900 + 0.52));
  const navLeafCount = vw < 768 ? LEAF_NAV_COUNT_MOBILE : LEAF_NAV_COUNT_DESKTOP;
  const count = isV3 ? navLeafCount : mode === 'drift' ? 7 : 14;
  const staggerMs = mode === 'drift' ? 70 : 420;
  const frag = document.createDocumentFragment();
  const anims = [];
  const v3Items = [];
  let maxEnd = 0;

  container.textContent = '';

  const pickVariant = (r) => {
    if (r > 0.7) return 'c';
    if (r > 0.35) return 'b';
    return 'a';
  };

  const pickDepth = () => {
    const r = rand();
    if (r < LEAF_DEPTH_TIERS[0].share) return LEAF_DEPTH_TIERS[0];
    if (r < LEAF_DEPTH_TIERS[0].share + LEAF_DEPTH_TIERS[1].share) return LEAF_DEPTH_TIERS[1];
    return LEAF_DEPTH_TIERS[2];
  };

  const createLeaf = (depthCls, variant, size, x, y) => {
    const el = document.createElement('span');
    el.className = `leaf-nav-leaf ${depthCls}`;
    el.style.setProperty('--leaf-size', `${size.toFixed(1)}px`);
    el.innerHTML = leafSvgMarkup(variant);
    el.style.color = variant === 'c' ? LEAF_COLOR_HIGHLIGHT : variant === 'b' ? LEAF_COLOR_NATURAL : LEAF_COLOR_DEEP;
    el.style.left = `${x.toFixed(1)}px`;
    el.style.top = `${y.toFixed(1)}px`;
    frag.appendChild(el);
    return el;
  };

  for (let i = 0; i < count; i += 1) {
    if (isV3) {
      const depth = pickDepth();
      const size = (26 + rand() * 24) * sizeScale;
      const variant = pickVariant(rand());
      const el = createLeaf(depth.cls, variant, size, 0, 0);
      const yFrac = (i + 0.35 + rand() * 0.45) / count;
      const yDrift = mode === 'sweep' ? -(0.06 + rand() * 0.1) : (0.06 + rand() * 0.1);
      const leadPx = (-22 + rand() * 88) * sizeScale;
      const r0 = -45 + rand() * 90;
      const spin = (rand() < 0.5 ? -1 : 1) * (75 + rand() * 130);
      const swayAmp = (6 + rand() * 14) * sizeScale;
      const flutterFreq = 1.4 + rand() * 1.6;
      const phase = rand() * Math.PI * 2;
      const peak = depth.cls === 'is-near' ? 0.94 : depth.cls === 'is-far' ? 0.62 : 0.84;
      el.style.opacity = '0';
      v3Items.push({ el, yFrac, yDrift, leadPx, r0, spin, swayAmp, flutterFreq, phase, peak });
      continue;
    }

    const depth = pickDepth();
    const size = (depth.min + rand() * (depth.max - depth.min)) * sizeScale;
    const variant = pickVariant(rand());
    const lane = (i + 0.5 + (rand() - 0.5) * 0.7) / count;
    const startX = vw + size * 0.6 + rand() * vw * 0.18;
    const startY = vh * (-0.08 + lane * 1.16) + (rand() - 0.5) * vh * 0.06;
    const el = createLeaf(depth.cls, variant, size, startX, startY);
    const endX = -(size * 1.4 + rand() * vw * 0.14);
    const endY = -(size * 1.4 + rand() * vh * 0.12);
    const dx = endX - startX;
    const dy = endY - startY;
    const r0 = -34 + rand() * 52;
    const r1 = r0 + (rand() - 0.5) * 54;
    const s0 = 0.92 + rand() * 0.08;
    const s1 = s0 + (rand() - 0.5) * 0.1;
    const peak = depth.cls === 'is-far' ? 0.84 : depth.cls === 'is-near' ? 0.97 : 0.94;
    const jitter = mode === 'splash' ? 300 : 120;
    const duration = Math.round((mode === 'drift' ? 760 : totalMs) + (rand() - 0.5) * jitter);
    const delay = Math.round((i / Math.max(1, count - 1)) * staggerMs);
    const move = el.animate([
      { transform: `translate3d(0px, 0px, 0) rotate(${r0.toFixed(1)}deg) scale(${s0.toFixed(2)})` },
      { transform: `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) rotate(${r1.toFixed(1)}deg) scale(${s1.toFixed(2)})` }
    ], { duration, delay, easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)', fill: 'both' });
    const fade = el.animate([
      { offset: 0, opacity: peak },
      { offset: 0.72, opacity: peak },
      { offset: 0.9, opacity: peak * 0.45 },
      { offset: 1, opacity: 0 }
    ], { duration, delay, easing: 'linear', fill: 'both' });
    anims.push(move, fade);
    maxEnd = Math.max(maxEnd, duration + delay);
  }

  container.appendChild(frag);
  container._leafAnims = anims;
  container._leafV3Items = v3Items;
  if (isV3) {
    const sparkles = [];
    for (let j = 0; j < 18; j += 1) {
      sparkles.push({
        yFrac: 0.05 + rand() * 0.9,
        yDrift: (rand() - 0.5) * 0.14,
        leadPx: (-14 + rand() * 44) * sizeScale,
        radius: 1.0 + rand() * 1.5,
        alpha: 0.35 + rand() * 0.45,
        phase: rand() * Math.PI * 2
      });
    }
    container._leafSparkles = sparkles;
  } else {
    container._leafSparkles = null;
  }
  return maxEnd;
}

function playLeafCover() {
  const layer = document.getElementById('leafNavLayer');
  const field = document.getElementById('leafNavField');
  if (!layer || !field) return Promise.resolve();
  if (leafLayerClearTimer) { clearTimeout(leafLayerClearTimer); leafLayerClearTimer = null; }
  cancelLeafField(field);
  clearLeafPaint();
  layer.classList.add('is-running', 'is-covering');
  layer.classList.remove('is-revealing');
  leafFlightMode = 'sweep';
  buildLeafField(field, { mode: 'sweep' });
  return runLeafWash(1, LEAF_COVER_MS);
}

function playLeafReveal() {
  const layer = document.getElementById('leafNavLayer');
  const field = document.getElementById('leafNavField');
  if (!layer || !field) return Promise.resolve();
  layer.classList.remove('is-covering');
  layer.classList.add('is-revealing');
  leafFlightMode = 'reveal';
  cancelLeafField(field);
  buildLeafField(field, { mode: 'reveal' });
  return runLeafWash(-1, LEAF_REVEAL_MS);
}

function startLeafFlight(mode, totalMs) {
  const layer = document.getElementById('leafNavLayer');
  const field = document.getElementById('leafNavField');
  if (!layer || !field || leafPrefersReducedMotion()) return 0;
  if (leafLayerClearTimer) { clearTimeout(leafLayerClearTimer); leafLayerClearTimer = null; }
  cancelLeafField(field);
  layer.classList.remove('is-running', 'is-priming');
  void layer.offsetWidth;
  layer.classList.add('is-running');
  const maxEnd = buildLeafField(field, { mode, totalMs });
  if (!maxEnd) {
    layer.classList.remove('is-running');
    return 0;
  }
  leafFlightMode = mode;
  leafLayerClearTimer = setTimeout(() => {
    layer.classList.remove('is-running');
    cancelLeafField(field);
    field.textContent = '';
    leafLayerClearTimer = null;
    leafFlightMode = null;
  }, maxEnd + 55);
  return maxEnd;
}

function playLeafSweep() {
  return playLeafCover();
}

function playLeafDrift() {
  return startLeafFlight('drift', 760);
}

function playPageLoader() {
  playLeafDrift();
}

function runShojiSubpageTransition(options) {
  const opts = options || {};
  if (typeof leafPrefersReducedMotion === 'function' && leafPrefersReducedMotion()) {
    opts.onCover();
    return;
  }
  if (!window.gsap || typeof runShojiGsapTransition !== 'function') {
    opts.onCover();
    return;
  }
  const oldEl = opts.oldEl || document.querySelector('.landing-tab-panel.is-active');
  if (!oldEl) {
    opts.onCover();
    return;
  }
  if (leafTransitionRunning) {
    pendingLeafAction = () => runShojiSubpageTransition(opts);
    return;
  }
  const oldTabName = opts.oldTabName || (oldEl.id ? oldEl.id.replace(/^panel/, '') : 'Beranda');
  let covered = false;
  const cover = () => {
    if (covered) return;
    covered = true;
    opts.onCover();
  };
  leafTransitionRunning = true;
  let transition = null;
  try {
    transition = runShojiGsapTransition(opts.tabName || 'Mitra', null, {
      oldEl,
      oldTabName,
      dir: opts.dir !== undefined ? opts.dir : 1,
      meta: opts.meta,
      newEl: opts.newEl,
      onCover: cover
    });
  } catch (_) {
    transition = null;
  }
  const finish = () => {
    leafTransitionRunning = false;
    stopLeafPaintLoop();
    clearLeafPaint();
    const layer = document.getElementById('leafNavLayer');
    if (layer) layer.classList.remove('is-running', 'is-covering', 'is-revealing', 'is-crest-visible');
    const field = document.getElementById('leafNavField');
    if (field) { cancelLeafField(field); field.textContent = ''; field._leafSparkles = null; }
    const backField = document.getElementById('leafNavFieldBack');
    if (backField) { cancelLeafField(backField); backField.textContent = ''; }
    leafFlightMode = null;
  };
  if (!transition) {
    finish();
    cover();
    runPendingLeafTransition();
    return;
  }
  Promise.resolve(transition)
    .catch(() => cover())
    .finally(() => {
      finish();
      runPendingLeafTransition();
    });
}

function runPendingLeafTransition() {
  if (leafPendingTab) {
    const next = leafPendingTab;
    leafPendingTab = null;
    const curActive = document.querySelector('.landing-tab-panel.is-active');
    const nextNorm = normalizeLandingTab(next.tabName);
    if (!curActive || curActive.id !== `panel${nextNorm}`) {
      runLeafTabTransition(next.tabName, next.btnEl);
    } else {
      applyLandingTabSwitch(next.tabName, next.btnEl);
    }
    return;
  }
  if (pendingLeafAction) {
    const next = pendingLeafAction;
    pendingLeafAction = null;
    next();
  }
}

function maybeShowLeafSplash() {
  const splash = document.getElementById('leafSplash');
  if (!splash) return;
  let seen = false;
  try { seen = localStorage.getItem(LEAF_SPLASH_STORAGE_KEY) === 'true'; } catch (_) { seen = !!window.__leafSplashShown; }
  if (seen) return;
  try { localStorage.setItem(LEAF_SPLASH_STORAGE_KEY, 'true'); } catch (_) { }
  window.__leafSplashShown = true;
  if (leafSplashHoldTimer) clearTimeout(leafSplashHoldTimer);
  if (leafSplashLeaveTimer) clearTimeout(leafSplashLeaveTimer);
  if (leafSplashWelcomeTimer) clearTimeout(leafSplashWelcomeTimer);
  const reduced = leafPrefersReducedMotion();
  const holdMs = reduced ? 760 : 1560;
  const leaveMs = reduced ? 300 : 950;
  const splashField = document.getElementById('leafSplashField');
  splash.classList.remove('is-leaving');
  void splash.offsetWidth;
  splash.classList.add('is-active');
  splash.setAttribute('aria-hidden', 'false');
  // Let the first paint and landing setup settle before the leaves start,
  // so the flight stays smooth on mobile.
  requestAnimationFrame(() => {
    setTimeout(() => {
      if (!reduced) buildLeafField(splashField, { mode: 'splash', totalMs: LEAF_SPLASH_TOTAL_MS });
      leafSplashHoldTimer = setTimeout(() => {
        leafSplashHoldTimer = null;
        splash.classList.add('is-leaving');
        const landing = document.getElementById('landingPageView');
        if (landing) {
          landing.classList.add('is-leaf-welcome');
          leafSplashWelcomeTimer = setTimeout(() => {
            landing.classList.remove('is-leaf-welcome');
            leafSplashWelcomeTimer = null;
          }, leaveMs + 200);
        }
        leafSplashLeaveTimer = setTimeout(() => {
          splash.classList.remove('is-active', 'is-leaving');
          splash.setAttribute('aria-hidden', 'true');
          cancelLeafField(splashField);
          splashField.textContent = '';
          leafSplashLeaveTimer = null;
        }, leaveMs);
      }, holdMs);
    }, reduced ? 0 : 160);
  });
}

function applyLandingTabSwitch(tabName, btnEl, options) {
  const opts = options || {};
  const keepOldPanel = opts.keepOldPanel || null;
  if (!keepOldPanel) {
    clearLeafNavTimers();
    clearLeafPageTurn();
  }
  const th = document.querySelector('.top-header');
  if (th) th.style.display = 'none';
  const norm = normalizeLandingTab(tabName);
  const openDetailView = document.getElementById('unitDetailView');
  if (openDetailView && getComputedStyle(openDetailView).display !== 'none') clearUnitDetailSnapshot();
  saveLandingTabSnapshot(norm);
  const embeddedSiteplan = document.getElementById('panelSitePlan');
  if (embeddedSiteplan && embeddedSiteplan.classList.contains('is-embedded-overlay')) {
    closeEmbeddedSiteplan();
  }
  if (norm !== 'SuratCinta' && typeof closeSuratPrologueModal === 'function') {
    closeSuratPrologueModal();
  }
  document.querySelectorAll('.landing-tab-panel').forEach(p => {
    if (p === keepOldPanel) {
      p.classList.remove('is-active');
      return;
    }
    p.style.setProperty('display', 'none', 'important');
    p.classList.remove('is-active', 'is-page-turn-old', 'is-page-turn-new');
  });
  document.querySelectorAll('.bottom-nav-tab').forEach(b => {
    b.classList.remove('is-active', 'tab-pop');
  });

  const activePanel = document.getElementById(`panel${norm}`);
  if (activePanel) {
    activePanel.style.setProperty('display', 'flex', 'important');
    activePanel.classList.add('is-active');
  }

  const targetTab = btnEl || document.getElementById(`tabBtn${norm}`);
  if (targetTab) {
    targetTab.classList.add('is-active', 'tab-pop');
  }
  syncLandingDesktopNavState(norm);

  if (norm === 'Mitra') {
    const hub = document.getElementById('mitraHubView');
    const reg = document.getElementById('mitraRegisterView');
    if (hub) hub.style.display = 'block';
    if (reg) reg.style.display = 'none';
  }

  if (norm === 'Persona') {
    const sc = document.getElementById('landingScrollContent');
    if (sc) sc.scrollTop = 0;
  }

  if (norm === 'Fasilitas') {
    const mainHub = document.getElementById('fasilitasMainHub');
    const allSubpages = document.querySelectorAll('.fasilitas-subpage');
    if (mainHub) mainHub.style.setProperty('display', 'none', 'important');
    allSubpages.forEach(sub => sub.style.setProperty('display', 'none', 'important'));
    const ch = document.getElementById('fasilitasDetail_clubhouse');
    if (ch) ch.style.setProperty('display', 'flex', 'important');
    saveFasilitasViewSnapshot('clubhouse');
    document.querySelectorAll('.f-sub-pill').forEach(btn => {
      btn.classList.toggle('is-active', !!(btn.getAttribute('onclick') && btn.getAttribute('onclick').includes('clubhouse')));
    });
  }

  const bottomBtn = btnEl || document.getElementById(`tabBtn${norm}`);
  if (bottomBtn) {
    bottomBtn.classList.add('is-active', 'tab-pop');
    setTimeout(() => bottomBtn.classList.remove('tab-pop'), 350);
  }

  const scrollContainer = document.getElementById('landingScrollContent');
  if (scrollContainer) scrollContainer.scrollTop = 0;

  syncLandingNavbarVisibility();

  updateSiteplanBottomCta();

  const returnWidget = document.getElementById('floatingReturnWidget');
  const returnMenu = document.getElementById('floatingReturnMenu');
  if (returnWidget) {
    if (norm === 'SitePlan') {
      returnWidget.style.setProperty('display', 'none', 'important');
      if (returnMenu) {
        returnMenu.classList.remove('is-open');
        returnMenu.setAttribute('aria-hidden', 'true');
      }
    } else {
      returnWidget.style.display = 'block';
    }
  }

  if (norm === 'Beranda') {
    initBerandaLeafletMap();
    setTimeout(() => { if (berandaLeafletMapInstance) berandaLeafletMapInstance.invalidateSize(); }, 200);
    initMetricsCounterAnimation();
    renderBerandaHomeSiteplan(currentBerandaHomeCluster);
  } else if (norm === 'SitePlan') {
    switchLandingSiteplan('nagoya');
  } else if (norm === 'SuratCinta') {
    initSuratCintaMagazine();
    if (!hasAutoOpenedSuratPrologue) {
      hasAutoOpenedSuratPrologue = true;
      setTimeout(openSuratPrologueModal, 150);
    }
  } else if (norm === 'Unit') {
    renderLandingUnits();
  } else if (norm === 'Fasilitas') {
    openFasilitasDetail('clubhouse', { skipLoader: true });
  }

  if (!landingRestoringView) maybeShowPageGuide(norm);
}

function clearLeafNavTimers() {
  stopLeafPaintLoop();
}

function stopLeafNavFlight() {
  const layer = document.getElementById('leafNavLayer');
  const field = document.getElementById('leafNavField');
  const backField = document.getElementById('leafNavFieldBack');
  if (activeShojiTl) {
    try { activeShojiTl.kill(); } catch (_) { }
    activeShojiTl = null;
  }
  if (leafLayerClearTimer) { clearTimeout(leafLayerClearTimer); leafLayerClearTimer = null; }
  stopLeafPaintLoop();
  clearLeafPaint();
  if (layer) layer.classList.remove('is-running', 'is-priming', 'is-covering', 'is-revealing', 'is-crest-visible');
  document.querySelectorAll('.landing-tab-panel.is-gsap-transitioning').forEach((p) => {
    p.classList.remove('is-gsap-transitioning');
    if (window.gsap) window.gsap.set(p, { clearProps: 'transform,opacity' });
  });
  if (field) { cancelLeafField(field); field.textContent = ''; field._leafSparkles = null; }
  if (backField) { cancelLeafField(backField); backField.textContent = ''; }
  leafFlightMode = null;
}

function getPanelStaggerTargets(panel) {
  if (!panel) return [];
  const candidates = Array.from(panel.children).filter((el) => {
    if (!el || el.nodeType !== 1) return false;
    if (el.id === 'kprResultCard' || el.classList.contains('kpr-result-card')) return false;
    const style = window.getComputedStyle(el);
    return style.display !== 'none' && style.visibility !== 'hidden';
  });
  return candidates.slice(0, 3);
}

function clearLeafPageTurn() {
  document.querySelectorAll('.landing-tab-panel.is-page-turn-old, .landing-tab-panel.is-page-turn-new').forEach((p) => {
    p.classList.remove('is-page-turn-old', 'is-page-turn-new');
    if (!p.classList.contains('is-active')) {
      p.style.setProperty('display', 'none', 'important');
    }
  });
  const scrollStage = document.getElementById('landingScrollContent');
  if (scrollStage) scrollStage.classList.remove('is-page-turning');
}

function populateShojiLeaves(container, count, isBackLayer, seedBase, dir) {
  if (!container) return [];
  const moveDir = dir === -1 ? -1 : 1;
  const vw = window.innerWidth || document.documentElement.clientWidth || 390;
  const vh = window.innerHeight || document.documentElement.clientHeight || 800;
  const rand = leafSeedRandom(seedBase);
  const sizeScale = Math.min(1.45, Math.max(1, vw / 1000));
  const frag = document.createDocumentFragment();
  const items = [];
  container.textContent = '';

  for (let i = 0; i < count; i += 1) {
    const r = rand();
    const variant = r > 0.7 ? 'c' : r > 0.35 ? 'b' : 'a';
    const baseSize = isBackLayer ? (18 + rand() * 14) : (26 + rand() * 24);
    const size = baseSize * sizeScale;
    const el = document.createElement('span');
    el.className = `leaf-nav-leaf ${isBackLayer ? 'is-far' : (r > 0.6 ? 'is-near' : 'is-mid')}`;
    el.style.setProperty('--leaf-size', `${size.toFixed(1)}px`);
    el.innerHTML = leafSvgMarkup(variant);
    el.style.color = variant === 'c' ? LEAF_COLOR_HIGHLIGHT : variant === 'b' ? LEAF_COLOR_NATURAL : LEAF_COLOR_DEEP;
    el.style.opacity = '0';
    frag.appendChild(el);

    const startX = moveDir === 1
      ? (vw + 40 + rand() * (vw * 0.42))
      : -(60 + rand() * (vw * 0.35));
    const endX = moveDir === 1
      ? -(60 + rand() * (vw * 0.35))
      : (vw + 40 + rand() * (vw * 0.42));
    const startY = vh * (0.04 + ((i + rand() * 0.7) / count) * 0.92);
    const driftY = (rand() - 0.5) * vh * 0.24;
    const r0 = -55 + rand() * 110;
    const spin = (rand() < 0.5 ? -1 : 1) * (110 + rand() * 160);
    const rotX = isBackLayer ? 0 : (rand() - 0.5) * 34;
    const rotY = isBackLayer ? 0 : (rand() - 0.5) * 42;
    const peak = isBackLayer ? (0.42 + rand() * 0.16) : (0.78 + rand() * 0.18);
    const flutterX = 0.65 + rand() * 0.35;
    const delay = (i / count) * 0.56 + rand() * 0.16;
    const dur = 1.0 + rand() * 0.52;
    items.push({ el, startX, endX, startY, driftY, r0, spin, rotX, rotY, peak, flutterX, delay, dur });
  }
  container.appendChild(frag);
  return items;
}

function startShojiDustLoop(durationSec, sparkles, dir) {
  stopLeafPaintLoop();
  const moveDir = dir === -1 ? -1 : 1;
  const canvas = document.getElementById('leafNavPaint');
  if (!canvas || !sparkles || !sparkles.length) return;
  const vw = window.innerWidth || document.documentElement.clientWidth || 390;
  const vh = window.innerHeight || document.documentElement.clientHeight || 800;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  canvas.width = Math.round(vw * dpr);
  canvas.height = Math.round(vh * dpr);
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const start = performance.now();
  const totalMs = durationSec * 1000;
  const tick = (now) => {
    const t = Math.min(1, (now - start) / totalMs);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, vw, vh);
    const fade = Math.sin(Math.PI * t);
    for (let i = 0; i < sparkles.length; i += 1) {
      const sp = sparkles[i];
      const p = (t + sp.offset) % 1;
      const sx = moveDir === 1 ? vw * (1.06 - p * 1.12) : vw * (-0.06 + p * 1.12);
      const sy = vh * sp.yFrac + Math.sin(p * Math.PI * 2 + sp.phase) * 18;
      const alpha = sp.alpha * fade;
      if (alpha <= 0.01) continue;
      ctx.beginPath();
      ctx.arc(sx, sy, sp.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(229, 211, 175, ${alpha.toFixed(3)})`;
      ctx.fill();
    }
    if (t < 1) {
      leafPaintRaf = requestAnimationFrame(tick);
    } else {
      leafPaintRaf = null;
      ctx.clearRect(0, 0, vw, vh);
    }
  };
  leafPaintRaf = requestAnimationFrame(tick);
}

function runShojiGsapTransition(tabName, btnEl, options) {
  const opts = options || {};
  const gsap = window.gsap;
  const layer = document.getElementById('leafNavLayer');
  const curtain = document.getElementById('shojiCurtain');
  const blades = curtain ? curtain.querySelectorAll('.shoji-blade') : null;
  const sheens = curtain ? curtain.querySelectorAll('.shoji-blade-sheen') : null;
  const crest = document.getElementById('leafNavCrest');
  const crestDest = document.getElementById('leafNavCrestDest');
  const crestSub = document.getElementById('leafNavCrestSub');
  const crestRule = crest ? crest.querySelector('.leaf-nav-crest-rule') : null;
  const crestLogo = crest ? crest.querySelector('.leaf-nav-crest-logo') : null;
  const crestBrand = crest ? crest.querySelector('.leaf-nav-crest-brand') : null;
  const rectOuter = crest ? crest.querySelector('.crest-rect-outer') : null;
  const rectInner = crest ? crest.querySelector('.crest-rect-inner') : null;
  const backField = document.getElementById('leafNavFieldBack');
  const frontField = document.getElementById('leafNavField');
  const srStatus = document.getElementById('leafNavSr');

  if (!gsap || !layer || !blades || !blades.length) {
    return null;
  }

  const oldPanel = opts.oldEl || document.querySelector('.landing-tab-panel.is-active');
  const oldTabName = opts.oldTabName || (oldPanel && oldPanel.id ? oldPanel.id.replace(/^panel/, '') : 'Beranda');
  const norm = normalizeLandingTab(tabName);
  const dir = opts.dir !== undefined ? opts.dir : getLeafTabDirection(oldTabName, norm);
  const getNewPanel = () => opts.newEl || document.getElementById(`panel${norm}`);
  const orderedBlades = dir === 1 ? Array.from(blades) : Array.from(blades).reverse();
  const orderedSheens = sheens && sheens.length
    ? (dir === 1 ? Array.from(sheens) : Array.from(sheens).reverse())
    : [];

  const meta = opts.meta || LEAF_TAB_META[norm] || { title: LEAF_TAB_LABELS[norm] || norm, sub: 'The Park Townhouse' };
  if (crestDest) crestDest.textContent = meta.title;
  if (crestSub) crestSub.textContent = meta.sub;
  if (srStatus) srStatus.textContent = `Menampilkan ${meta.title}`;

  const vw = window.innerWidth || document.documentElement.clientWidth || 390;
  const isMobile = vw < 768;
  const backItems = populateShojiLeaves(backField, isMobile ? 10 : 14, true, 20261251, dir);
  const frontItems = populateShojiLeaves(frontField, isMobile ? 18 : 24, false, 20261257, dir);

  const rand = leafSeedRandom(20261263);
  const sparkles = [];
  for (let i = 0; i < 22; i += 1) {
    sparkles.push({
      yFrac: 0.08 + rand() * 0.84,
      offset: rand() * 0.35,
      phase: rand() * Math.PI * 2,
      radius: 1.0 + rand() * 1.6,
      alpha: 0.32 + rand() * 0.45
    });
  }

  layer.classList.add('is-running', 'is-covering');
  layer.classList.remove('is-revealing');

  [rectOuter, rectInner].forEach((r) => {
    if (!r || typeof r.getTotalLength !== 'function') return;
    const len = r.getTotalLength();
    gsap.set(r, { strokeDasharray: len, strokeDashoffset: len });
  });

  gsap.set(orderedBlades, {
    x: dir * (vw + 72),
    z: -42,
    rotateY: dir * 10,
    transformPerspective: 1400,
    force3D: true
  });
  if (orderedSheens.length) gsap.set(orderedSheens, { xPercent: dir * -45 });
  if (crest) gsap.set(crest, { opacity: 0, z: 28, scale: 0.94, transformPerspective: 1000, force3D: true });
  if (crestLogo) gsap.set(crestLogo, { opacity: 0, y: 10, scale: 0.9 });
  if (crestBrand) gsap.set(crestBrand, { opacity: 0, y: 8 });
  if (crestRule) gsap.set(crestRule, { scaleX: 0 });
  if (crestDest) gsap.set(crestDest, { yPercent: 115, opacity: 0 });
  if (crestSub) gsap.set(crestSub, { yPercent: 115, opacity: 0 });

  return new Promise((resolve) => {
    let staggerTargets = [];
    const tl = gsap.timeline({
      onComplete: () => {
        activeShojiTl = null;
        if (oldPanel) {
          oldPanel.classList.remove('is-gsap-transitioning');
          gsap.set(oldPanel, { clearProps: 'transform,opacity' });
        }
        const newPanel = getNewPanel();
        if (newPanel) {
          newPanel.classList.remove('is-gsap-transitioning');
          gsap.set(newPanel, { clearProps: 'transform,opacity' });
        }
        if (staggerTargets.length) {
          gsap.set(staggerTargets, { clearProps: 'transform,opacity' });
        }
        resolve();
      }
    });
    activeShojiTl = tl;
    startShojiDustLoop(2.15, sparkles, dir);

    if (oldPanel) {
      oldPanel.classList.add('is-gsap-transitioning');
      tl.to(oldPanel, {
        transformPerspective: 1200,
        z: -88,
        scale: 0.94,
        x: dir * -30,
        rotateY: dir * 4.5,
        opacity: 0.42,
        duration: 0.58,
        ease: 'power2.inOut',
        force3D: true
      }, 0);
    }

    tl.to(orderedBlades, {
      x: 0,
      z: 0,
      rotateY: 0,
      duration: 0.62,
      stagger: 0.075,
      ease: 'power3.inOut',
      force3D: true
    }, 0);

    if (orderedSheens.length) {
      tl.to(orderedSheens, { xPercent: dir * 45, duration: 1.35, ease: 'sine.inOut', stagger: 0.075 }, 0.14);
    }

    const animateLeaves = (items) => {
      items.forEach((it) => {
        tl.fromTo(it.el,
          {
            x: it.startX,
            y: it.startY,
            rotation: it.r0,
            rotationX: -it.rotX,
            rotationY: -it.rotY,
            scaleX: it.flutterX,
            scaleY: 0.92,
            opacity: 0
          },
          {
            x: it.endX,
            y: it.startY + it.driftY,
            rotation: it.r0 + it.spin,
            rotationX: it.rotX,
            rotationY: it.rotY,
            scaleX: 1,
            scaleY: 1,
            keyframes: {
              opacity: [0, it.peak, it.peak * 0.9, 0]
            },
            duration: it.dur,
            ease: 'sine.inOut',
            force3D: true
          },
          it.delay
        );
      });
    };
    animateLeaves(backItems);
    animateLeaves(frontItems);

    const coverEnd = 0.76;
    tl.add(() => {
      if (oldPanel) {
        oldPanel.classList.remove('is-gsap-transitioning');
        gsap.set(oldPanel, { clearProps: 'transform,opacity' });
      }
      if (typeof opts.onCover === 'function') {
        opts.onCover();
      } else {
        applyLandingTabSwitch(tabName, btnEl);
      }
      const newPanel = getNewPanel();
      if (newPanel) {
        newPanel.classList.add('is-gsap-transitioning');
        gsap.set(newPanel, {
          transformPerspective: 1200,
          z: -54,
          scale: 0.97,
          x: dir * 28,
          rotateY: dir * -3.5,
          opacity: 0,
          force3D: true
        });
        staggerTargets = getPanelStaggerTargets(newPanel);
        if (staggerTargets.length) {
          gsap.set(staggerTargets, { y: 16, opacity: 0.45, force3D: true });
        }
      }
      layer.classList.remove('is-covering');
      layer.classList.add('is-revealing');
    }, coverEnd);

    if (crest) tl.to(crest, { opacity: 1, z: 0, scale: 1, duration: 0.28, ease: 'power2.out' }, 0.76);
    if (rectOuter) tl.to(rectOuter, { strokeDashoffset: 0, duration: 0.42, ease: 'power2.out' }, 0.78);
    if (rectInner) tl.to(rectInner, { strokeDashoffset: 0, duration: 0.42, ease: 'power2.out' }, 0.82);
    if (crestLogo) tl.to(crestLogo, { opacity: 1, y: 0, scale: 1, duration: 0.3, ease: 'power2.out' }, 0.84);
    if (crestBrand) tl.to(crestBrand, { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out' }, 0.88);
    if (crestRule) tl.to(crestRule, { scaleX: 1, duration: 0.32, ease: 'power2.out' }, 0.9);
    if (crestDest) tl.to(crestDest, { yPercent: 0, opacity: 1, duration: 0.34, ease: 'power3.out' }, 0.92);
    if (crestSub) tl.to(crestSub, { yPercent: 0, opacity: 1, duration: 0.32, ease: 'power3.out' }, 0.96);

    const revealStart = 1.24;
    if (crestDest) tl.to(crestDest, { yPercent: -105, opacity: 0, duration: 0.24, ease: 'power2.in' }, revealStart);
    if (crestSub) tl.to(crestSub, { yPercent: -105, opacity: 0, duration: 0.22, ease: 'power2.in' }, revealStart);
    if (crest) tl.to(crest, { opacity: 0, z: -24, scale: 0.97, duration: 0.28, ease: 'power2.in' }, revealStart + 0.04);

    tl.to(orderedBlades, {
      x: dir * -(vw + 72),
      z: 32,
      rotateY: dir * -9,
      duration: 0.68,
      stagger: 0.07,
      ease: 'power3.inOut',
      force3D: true
    }, revealStart + 0.06);

    tl.add(() => {
      const newPanel = getNewPanel();
      if (newPanel) {
        tl.to(newPanel, {
          z: 0,
          scale: 1,
          x: 0,
          rotateY: 0,
          opacity: 1,
          duration: 0.66,
          ease: 'power3.out',
          force3D: true
        }, revealStart + 0.14);
      }
      if (staggerTargets.length) {
        tl.to(staggerTargets, {
          y: 0,
          opacity: 1,
          duration: 0.46,
          stagger: 0.065,
          delay: 0.08,
          ease: 'power2.out',
          force3D: true
        }, revealStart + 0.14);
      }
    }, revealStart + 0.14);
  });
}

async function runLeafTabTransition(tabName, btnEl) {
  const layer = document.getElementById('leafNavLayer');
  const field = document.getElementById('leafNavField');
  const backField = document.getElementById('leafNavFieldBack');
  const crestDest = document.getElementById('leafNavCrestDest');
  const srStatus = document.getElementById('leafNavSr');
  const scrollStage = document.getElementById('landingScrollContent');
  const norm = normalizeLandingTab(tabName);
  const label = LEAF_TAB_LABELS[norm] || norm;
  if (crestDest) crestDest.textContent = label;
  if (srStatus) srStatus.textContent = `Menampilkan ${label}`;

  leafTransitionRunning = true;
  let crestHideTimer = null;
  let enterClearTimer = null;
  try {
    if (typeof window.gsap !== 'undefined') {
      await runShojiGsapTransition(tabName, btnEl);
    } else {
      if (scrollStage) scrollStage.classList.add('is-curtain-leaving');
      await playLeafCover();
      if (layer) layer.classList.add('is-crest-visible');
      if (scrollStage) scrollStage.classList.remove('is-curtain-leaving');

      applyLandingTabSwitch(tabName, btnEl);

      const enteringPanel = document.getElementById(`panel${norm}`);
      if (enteringPanel) {
        enteringPanel.classList.remove('is-curtain-entering');
        void enteringPanel.offsetWidth;
        enteringPanel.classList.add('is-curtain-entering');
      }

      await new Promise((r) => setTimeout(r, LEAF_PEAK_HOLD_MS));
      crestHideTimer = setTimeout(() => {
        if (layer) layer.classList.remove('is-crest-visible');
      }, 140);

      await playLeafReveal();

      if (enteringPanel) {
        enterClearTimer = setTimeout(() => {
          enteringPanel.classList.remove('is-curtain-entering');
        }, 120);
      }
    }
  } catch (_) {
    stopLeafNavFlight();
  } finally {
    if (crestHideTimer) clearTimeout(crestHideTimer);
    if (enterClearTimer) clearTimeout(enterClearTimer);
    leafTransitionRunning = false;
    stopLeafPaintLoop();
    clearLeafPaint();
    if (scrollStage) scrollStage.classList.remove('is-curtain-leaving');
    if (layer) layer.classList.remove('is-running', 'is-covering', 'is-revealing', 'is-crest-visible');
    if (field) { cancelLeafField(field); field.textContent = ''; field._leafSparkles = null; }
    if (backField) { cancelLeafField(backField); backField.textContent = ''; }
    leafFlightMode = null;
    runPendingLeafTransition();
  }
}

function switchLandingTab(tabName, btnEl) {
  if (landingRestoringView) {
    applyLandingTabSwitch(tabName, btnEl);
    return;
  }
  const norm = normalizeLandingTab(tabName);
  const activePanel = document.querySelector('.landing-tab-panel.is-active');
  const targetPanel = document.getElementById(`panel${norm}`);
  const reduced = leafPrefersReducedMotion();
  pendingLeafAction = null;

  if (leafTransitionRunning) {
    leafPendingTab = { tabName, btnEl };
    return;
  }
  if (activePanel && targetPanel && activePanel === targetPanel) {
    applyLandingTabSwitch(tabName, btnEl);
    return;
  }
  if (reduced || !activePanel || !targetPanel) {
    applyLandingTabSwitch(tabName, btnEl);
    return;
  }

  runLeafTabTransition(tabName, btnEl);
}

const PAGE_GUIDE_STORAGE_PREFIX = 'theParkPageGuideSeen_v2_';

const PAGE_GUIDE_CONFIG = {
  Beranda: {
    title: 'Panduan Beranda',
    steps: [
      { selector: '#berandaHomeMapContainer', title: 'Site Plan Interaktif', text: 'Pilih klaster di atas, lalu ketuk kavling pada peta untuk melihat posisi dan status unit.' },
      { selector: '#berandaPackageCard', title: 'Paket Hunian', text: 'Bandingkan paket dengan tenang, lalu buka yang paling dekat dengan kebutuhan Anda.' },
      { selector: '.hero-cta-action', title: 'Langkah Booking', text: 'Lihat langkah booking dan biaya yang perlu disiapkan sebelum memutuskan.' }
    ]
  },
  Unit: {
    title: 'Panduan Katalog Unit',
    steps: [
      { selector: '#pkgCardDiamond .pkg-card-badge-row', title: 'Pilih Paket', text: 'Mulai dari salah satu paket hunian untuk membuka kavling yang sesuai.' },
      { selector: '#pkgCardDiamond .btn-select-pkg', title: 'Buka Detail Paket', text: 'Buka paket yang paling dekat dengan kebutuhan Anda, lalu bandingkan kavling yang tersedia.' }
    ]
  },
  SitePlan: {
    title: 'Panduan Site Plan',
    steps: [
      { selector: '#siteplanClusterTabs', title: 'Pilih Klaster', text: 'Ganti klaster Nagoya, Osaka, atau Tokyo tanpa meninggalkan halaman.' },
      { selector: '#siteplanPackageChooser', title: 'Filter Paket', text: 'Saring kavling sesuai paket. Jumlah kavling yang cocok tampil di setiap tombol.' },
      { selector: '#pageSiteplanMapContainer', title: 'Pilih Kavling', text: 'Ketuk kavling di peta untuk melihat detail, lalu lanjutkan dari tombol bawah.' }
    ]
  },
  Fasilitas: {
    title: 'Panduan Fasilitas',
    steps: [
      { selector: '#fasilitasDetail_clubhouse .f-detail-hero-wrap', title: 'Galeri Fasilitas', text: 'Lihat fasilitas clubhouse dan area bersama yang tersedia untuk penghuni.' },
      { selector: '#fasilitasDetail_clubhouse .fasilitas-subpage-pills', title: 'Kategori Fasilitas', text: 'Berpindah antara Clubhouse dan Super App untuk melihat fasilitas lainnya.' }
    ]
  },
  SuratCinta: {
    title: 'Panduan Surat Cinta',
    steps: [
      { selector: '#themeShowcaseBox .theme-banner-wrap', title: 'Surat Cinta Kawasan', text: 'Baca cerita dan 99 keunggulan yang dirangkum untuk setiap kavling.' },
      { selector: '#suratConceptFilterBar', title: 'Filter Konsep', text: 'Saring cerita sesuai konsep yang ingin Anda dalami.' }
    ]
  },
  Mitra: {
    title: 'Panduan Kemitraan',
    steps: [
      { selector: '#mitraHubView .f-detail-hero-wrap', title: 'Program Kemitraan', text: 'Kenali tiga jalur kolaborasi dan imbalan yang tersedia untuk mitra.' },
      { selector: '#mitraHubView .mitra-pocket-card.pocket-a', title: 'Skema Imbalan', text: 'Pelajari dua kantong imbalan sebelum memilih jalur yang paling sesuai.' },
      { selector: '#mitraHubView .btn-mrc-register', title: 'Pendaftaran Mitra', text: 'Isi data singkat kapan saja. Tim akan menghubungi untuk menjelaskan langkah berikutnya.' }
    ]
  },
  UnitDetail: {
    title: 'Panduan Detail Unit',
    steps: [
      { selector: '#detailHeroMediaWrap', title: 'Galeri Unit', text: 'Geser foto atau ketuk thumbnail untuk melihat unit dari berbagai sisi.' },
      { selector: '#detailCustomDenahSec', title: 'Kustomisasi Ruang', text: 'Atur tata ruang 2 lantai. Simpan desain sebelum lanjut ke pembayaran.' },
      { selector: '#detailCalcSchemeSelect', title: 'Simulasi Pembayaran', text: 'Bandingkan Cash Keras dan Pay Later sebelum memesan unit.' }
    ]
  }
};

const SOFT_SELL_WA_NUMBER = '628174983251';

const SOFT_SELL_FRAMES = [
  {
    slot: 'beranda-mid',
    mount: '#panelBeranda',
    anchor: '#secLokasiRadius',
    position: 'after',
    page: 'Beranda',
    title: 'Tidak perlu memutuskan semuanya hari ini',
    text: 'Kunjungi dulu, rasakan suasananya, lalu tanyakan hal yang masih mengganjal. Kami menemani prosesnya perlahan.',
    ask: 'jadwal kunjungan dan suasana kawasan'
  },
  {
    slot: 'unit-bottom',
    mount: '#unitCatalogHub',
    page: 'Unit',
    title: 'Setiap tipe punya ritme ruangnya sendiri',
    text: 'Bandingkan tipe dengan santai. Kalau ada ukuran, denah, atau kebiasaan keluarga yang ingin didiskusikan, kami siap membantu.',
    ask: 'tipe unit dan detail ruang'
  },
  {
    slot: 'siteplan-mid',
    mount: '.siteplan-page-container',
    anchor: '#pageClusterPhotoCard',
    position: 'after',
    page: 'SitePlan',
    title: 'Lokasi terasa tepat saat dicoba',
    text: 'Lihat kavling yang paling dekat dengan rutinitas Anda. Jika masih ragu antara dua posisi, kami bisa membantu membandingkannya tanpa tekanan.',
    ask: 'perbandingan posisi kavling'
  },
  {
    slot: 'siteplan-bottom',
    mount: '.siteplan-page-container',
    page: 'SitePlan',
    title: 'Kavling yang cocok, bukan sekadar yang tersisa',
    text: 'Pilih klaster dan posisi yang paling dekat dengan keseharian Anda. Tanyakan ketersediaan terkini sebelum menentukan pilihan.',
    ask: 'posisi kavling dan ketersediaan'
  },
  {
    slot: 'fasilitas-clubhouse-mid',
    mount: '#fasilitasDetail_clubhouse',
    anchor: '#fasilitasDetail_clubhouse > .landing-section-card',
    anchorIndex: 1,
    position: 'after',
    page: 'Fasilitas',
    title: 'Ruang bersama untuk hari yang lebih ringan',
    text: 'Tidak semua fasilitas harus dipakai setiap hari. Justru karena itu kami menyiapkan pilihan ruang yang bisa Anda pakai sesuai ritme keluarga.',
    ask: 'fasilitas harian dan area bersama'
  },
  {
    slot: 'fasilitas-clubhouse-bottom',
    mount: '#fasilitasDetail_clubhouse',
    page: 'Fasilitas',
    title: 'Hari biasa yang terasa lebih ringan',
    text: 'Fasilitas kawasan dirancang untuk menemani rutinitas: ruang bertemu, area bermain, dan sudut tenang untuk beristirahat.',
    ask: 'fasilitas kawasan'
  },
  {
    slot: 'fasilitas-superapp-bottom',
    mount: '#fasilitasDetail_superapp',
    page: 'Fasilitas',
    title: 'Hari biasa yang terasa lebih ringan',
    text: 'Fasilitas kawasan dirancang untuk menemani rutinitas: ruang bertemu, area bermain, dan sudut tenang untuk beristirahat.',
    ask: 'fasilitas kawasan'
  },
  {
    slot: 'fasilitas-hospitality-bottom',
    mount: '#fasilitasDetail_hospitality',
    page: 'Fasilitas',
    title: 'Hari biasa yang terasa lebih ringan',
    text: 'Fasilitas kawasan dirancang untuk menemani rutinitas: ruang bertemu, area bermain, dan sudut tenang untuk beristirahat.',
    ask: 'fasilitas kawasan'
  },
  {
    slot: 'suratcinta-bottom',
    mount: '.surat-magazine-container',
    page: 'SuratCinta',
    title: 'Alasan di balik setiap detail',
    text: 'Kami menuliskan pertimbangan di balik ruang, material, dan kawasan ini. Bacalah dengan santai, lalu tanyakan bagian yang paling relevan untuk Anda.',
    ask: 'konsep dan cerita kawasan'
  },
  {
    slot: 'mitra-mid',
    mount: '.mitra-page-container',
    anchor: '#mitraHubView > .landing-section-card',
    anchorIndex: 2,
    position: 'after',
    page: 'Mitra',
    title: 'Berkolaborasi dengan cara yang saling menguntungkan',
    text: 'Setiap mitra punya cara kerja yang berbeda. Ceritakan ritme Anda, lalu kita susun langkah yang masuk akal untuk kedua pihak.',
    ask: 'penyesuaian program kemitraan'
  },
  {
    slot: 'mitra-bottom',
    mount: '.mitra-page-container',
    page: 'Mitra',
    title: 'Tumbuh bersama mitra yang tepat',
    text: 'Jika Anda ingin berkolaborasi, sampaikan kebutuhan dan cara kerja Anda. Tim akan membantu memetakan langkah berikutnya dengan jelas.',
    ask: 'program kemitraan'
  },
  {
    slot: 'unitdetail-mid',
    mount: '#unitDetailView',
    host: '.unit-detail-dome-sheet',
    anchor: '#detailSitePlanSec',
    position: 'after',
    page: 'UnitDetail',
    title: 'Ruang yang bisa mengikuti kebiasaan',
    text: 'Tidak ada satu denah yang cocok untuk semua keluarga. Susun ruangnya pelan-pelan, lalu diskusikan bagian yang ingin disesuaikan.',
    ask: 'penyesuaian tata ruang unit'
  },
  {
    slot: 'unitdetail-bottom',
    mount: '#unitDetailView',
    host: '.unit-detail-dome-sheet',
    page: 'UnitDetail',
    title: 'Tata ruang mengikuti cara Anda tinggal',
    text: 'Susun ruang sesuai kebiasaan keluarga, simpan susunan favorit, lalu konsultasikan penyesuaiannya bersama tim.',
    ask: 'detail unit dan penyesuaian tata ruang'
  }
];

const SOFT_SELL_POSTER_MEDIA = {
  'beranda-mid': { img: 'assets/drive/nagoya-gate.jpg', kicker: 'LANGKAH YANG TENANG' },
  'unit-bottom': { img: 'assets/drive/int-r-tamu-1.jpg', kicker: 'RITME RUANG KELUARGA' },
  'siteplan-mid': { img: 'assets/drive/osaka-gate.jpg', kicker: 'POSISI YANG MENENANGKAN' },
  'siteplan-bottom': { img: 'assets/drive/nagoya-facade.jpg', kicker: 'SUDUT TERBAIK KAWASAN' },
  'fasilitas-clubhouse-mid': { img: 'assets/drive/osaka-facade.jpg', kicker: 'RUANG BERTEMU & BERNAPAS' },
  'fasilitas-clubhouse-bottom': { img: 'assets/drive/tokyo-gate.jpg', kicker: 'HARI BIASA YANG RINGAN' },
  'fasilitas-superapp-bottom': { img: 'assets/drive/int-dapur-1.jpg', kicker: 'KEMUDAHAN DALAM GENGGAMAN' },
  'fasilitas-hospitality-bottom': { img: 'assets/drive/int-km-tidur-1.jpg', kicker: 'LAYANAN YANG MENJAGA' },
  'suratcinta-bottom': { img: 'assets/drive/nagoya-facade.jpg', kicker: 'SEPUCUK CERITA RUANG' },
  'mitra-mid': { img: 'assets/drive/tokyo-gate.jpg', kicker: 'TUMBUH SEIRING WAKTU' },
  'mitra-bottom': { img: 'assets/drive/osaka-gate.jpg', kicker: 'JALINAN KEMITRAAN' },
  'unitdetail-mid': { img: 'assets/drive/int-r-tamu-1.jpg', kicker: 'DITATA SESUAI KEBIASAAN' },
  'unitdetail-bottom': { img: 'assets/drive/int-km-tidur-1.jpg', kicker: 'RUMAH YANG TUMBUH BERSAMA' }
};

function buildSoftSellFrameHtml(frame) {
  const waText = encodeURIComponent(`Halo Mr. Andara, saya ingin bertanya tentang ${frame.ask} di The Park Townhouse.`);
  const isMid = /-mid$/.test(frame.slot);
  const media = SOFT_SELL_POSTER_MEDIA[frame.slot] || { img: 'assets/drive/nagoya-facade.jpg', kicker: 'THE PARK TOWNHOUSE' };
  return `
    <a class="soft-sell-frame soft-sell-poster${isMid ? ' is-mid' : ''}"
       href="https://wa.me/${SOFT_SELL_WA_NUMBER}?text=${waText}"
       target="_blank"
       rel="noopener"
       data-soft-sell-page="${frame.page}"
       data-soft-sell-slot="${frame.slot}"
       aria-label="${frame.title} - Terhubung ke WhatsApp Mr. Andara">
      <div class="ssf-poster-media">
        <img src="${media.img}" alt="${frame.title}" loading="lazy" />
        <div class="ssf-poster-vignette" aria-hidden="true"></div>
      </div>
      <div class="ssf-copy">
        <span class="ssf-kicker">${media.kicker}</span>
        <h2 class="ssf-title">${frame.title}</h2>
        <p class="ssf-text">${frame.text}</p>
        <span class="ssf-poster-whisper">Ketuk poster ini untuk menyapa dengan tenang</span>
      </div>
    </a>
  `;
}

function mountSoftSellFrames() {
  return;
  SOFT_SELL_FRAMES.forEach((frame) => {
    const mount = document.querySelector(frame.mount);
    if (!mount) return;
    const host = frame.host ? mount.querySelector(frame.host) : mount;
    if (!host || host.querySelector(`.soft-sell-frame[data-soft-sell-slot="${frame.slot}"]`)) return;
    let anchor = null;
    if (frame.anchor) {
      const anchors = host.querySelectorAll(frame.anchor);
      anchor = anchors[frame.anchorIndex || 0] || null;
      if (!anchor) return;
    }
    const wrapper = document.createElement('div');
    wrapper.innerHTML = buildSoftSellFrameHtml(frame).trim();
    const el = wrapper.firstElementChild;
    if (anchor && frame.position === 'before') anchor.insertAdjacentElement('beforebegin', el);
    else if (anchor) anchor.insertAdjacentElement('afterend', el);
    else host.appendChild(el);
  });
}

document.addEventListener('DOMContentLoaded', mountSoftSellFrames);

const LOVE_LETTER_POSTER_GROUPS = [
  { page: 'Beranda', slot: 'beranda', copyOffset: 0, mount: '#panelBeranda', frames: ':scope > .landing-section-card', ask: 'kawasan dan pilihan kavling' },
  { page: 'Unit', slot: 'unit', copyOffset: 3, mount: '#unitCatalogHub', frames: ':scope > .katalog-package-section', ask: 'tipe unit dan detail ruang' },
  { page: 'SitePlan', slot: 'siteplan', copyOffset: 2, mount: '#siteplanPageContainer', frames: ':scope > .landing-section-card', ask: 'posisi kavling' },
  { page: 'Fasilitas', slot: 'fasilitas-clubhouse', copyOffset: 5, mount: '#fasilitasDetail_clubhouse', frames: ':scope > .landing-section-card', ask: 'fasilitas kawasan' },
  { page: 'Fasilitas', slot: 'fasilitas-superapp', copyOffset: 4, mount: '#fasilitasDetail_superapp', frames: ':scope > .landing-section-card', ask: 'fasilitas kawasan' },
  { page: 'Fasilitas', slot: 'fasilitas-hospitality', copyOffset: 4, mount: '#fasilitasDetail_hospitality', frames: ':scope > .landing-section-card', fallbackAnchor: ':scope > .fasilitas-cluster-bar-wrap', ask: 'fasilitas kawasan' },
  { page: 'SuratCinta', slot: 'surat', copyOffset: 1, mount: '.surat-magazine-container', frames: ':scope > .theme-showcase-box', ask: 'konsep dan cerita kawasan' },
  { page: 'Mitra', slot: 'mitra', copyOffset: 6, mount: '#mitraHubView', frames: ':scope > .landing-section-card', ask: 'program kemitraan' },
  { page: 'UnitDetail', slot: 'unitdetail', copyOffset: 0, mount: '.unit-detail-dome-sheet', frames: ':scope > .unit-detail-section-card:not(.is-hidden)', ask: 'detail unit dan penyesuaian tata ruang' }
];

const LOVE_LETTER_POSTER_COPY = [
  {
    variant: 'letter',
    kicker: 'SURAT KECIL',
    title: 'Ruang untuk pulang.',
    text: 'Mr Andara menemani Anda melihatnya.',
    cta: 'Balas surat ini',
    image: 'assets/drive/house.jpeg?v=20261214_poster_variety',
    imageWidth: 720,
    imageHeight: 900
  },
  {
    variant: 'photo',
    kicker: 'DARI RUMAH',
    title: 'Tidak perlu buru-buru.',
    text: 'Lihat kawasannya dulu, rasakan ritmenya.',
    cta: 'Tanya Mr Andara',
    image: 'assets/drive/housee.jpeg?v=20261214_poster_variety',
    imageWidth: 1600,
    imageHeight: 900
  },
  {
    variant: 'note',
    kicker: 'UNTUK DIPERTIMBANGKAN',
    title: 'Ada yang ingin ditanyakan?',
    text: 'Ceritakan, kita lihat bersama.',
    cta: 'Diskusi ringan'
  },
  {
    variant: 'quote',
    kicker: 'SEBUAH CATATAN',
    title: 'Yang pas biasanya terasa tenang.',
    cta: 'Tanya Mr Andara'
  },
  {
    variant: 'stamp',
    kicker: 'KARTU KECIL',
    title: 'Mampir dulu, yu.',
    text: 'Kami tunggu di marketing gallery.',
    cta: 'Atur kunjungan',
    image: 'assets/drive/kawasan-boulevard.jpg?v=20261214_poster_variety',
    imageWidth: 1651,
    imageHeight: 953
  },
  {
    variant: 'letter',
    kicker: 'SURAT KEDUA',
    title: 'Setiap keluarga punya ritme.',
    text: 'Kita cari ruang yang mendukungnya.',
    cta: 'Balas surat ini',
    image: 'assets/drive/house.jpeg?v=20261214_poster_variety',
    imageWidth: 720,
    imageHeight: 900
  },
  {
    variant: 'quote',
    kicker: 'CATATAN KECIL',
    title: 'Pilihan baik tidak perlu tergesa.',
    cta: 'Diskusi ringan'
  },
  {
    variant: 'photo',
    kicker: 'KABAR DARI KAWASAN',
    title: 'Pagi yang tenang menunggu.',
    text: 'Kawasan teduh, jalan yang lapang.',
    cta: 'Tanya Mr Andara',
    image: 'assets/drive/kawasan-boulevard.jpg?v=20261214_poster_variety',
    imageWidth: 1651,
    imageHeight: 953
  }
];

function buildLoveLetterPosterHtml(group, copy, slot, copyIndex) {
  const waText = encodeURIComponent(`Halo Mr Andara, saya membaca surat The Park Townhouse. Saya ingin bertanya dengan tenang tentang ${group.ask}.`);
  const photo = copy.image
    ? `<div class="llp-photo" aria-hidden="true">
          <img src="${copy.image}" alt="" width="${copy.imageWidth}" height="${copy.imageHeight}" loading="lazy">
        </div>`
    : '';
  const letter = `
        <div class="llp-letter">
          <span class="llp-kicker">${copy.kicker}</span>
          <p class="llp-title">${copy.title}</p>
          ${copy.text ? `<p class="llp-text">${copy.text}</p>` : ''}
          <div class="llp-foot">
            <div class="llp-sign">
              <span class="llp-sign-name">Mr Andara</span>
              <span class="llp-sign-role">The Park Townhouse</span>
            </div>
            <span class="llp-cta">
              <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true" focusable="false">
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.8-.23-.08-.39-.12-.55.12-.16.25-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.39-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.42-.55-.43h-.47c-.16 0-.43.06-.66.31-.23.25-.86.84-.86 2.05s.88 2.38 1 2.54c.12.16 1.73 2.65 4.2 3.72.59.25 1.05.4 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.18-.47-.3z"></path>
              </svg>
              <span>${copy.cta}</span>
            </span>
          </div>
        </div>`;
  return `
    <section class="love-letter-poster" data-love-letter-page="${group.page}" data-love-letter-slot="${slot}" data-love-letter-copy="${copyIndex}" data-love-letter-variant="${copy.variant}">
      <a class="llp-card llp-card--${copy.variant}" href="https://wa.me/${SOFT_SELL_WA_NUMBER}?text=${waText}" target="_blank" rel="noopener"
        aria-label="Balas surat dan hubungi Mr Andara lewat WhatsApp tentang ${group.ask}">
        ${photo}${letter}
      </a>
    </section>
  `;
}

function createLoveLetterPoster(group, copy, slot, copyIndex) {
  const wrapper = document.createElement('div');
  wrapper.innerHTML = buildLoveLetterPosterHtml(group, copy, slot, copyIndex).trim();
  return wrapper.firstElementChild;
}

function isSoftSellBlock(el) {
  return Boolean(el && (el.classList.contains('soft-sell-frame') || el.classList.contains('love-letter-poster')));
}

function insertPosterWithGap(anchor, posterEl) {
  if (!anchor) return;
  const nextIsSoft = isSoftSellBlock(anchor.nextElementSibling);
  const prevIsSoft = isSoftSellBlock(anchor.previousElementSibling);
  if (nextIsSoft && !prevIsSoft && anchor.previousElementSibling) {
    anchor.insertAdjacentElement('beforebegin', posterEl);
    return;
  }
  anchor.insertAdjacentElement('afterend', posterEl);
}

function mountLoveLetterPosters() {
  return;
  LOVE_LETTER_POSTER_GROUPS.forEach((group) => {
    const mount = document.querySelector(group.mount);
    if (!mount) return;
    let frames = group.frames ? [...mount.querySelectorAll(group.frames)] : [];
    if (!frames.length && group.fallbackAnchor) {
      frames = [...mount.querySelectorAll(group.fallbackAnchor)];
    }
    if (!frames.length) return;
    if (mount.querySelector(`.love-letter-poster[data-love-letter-slot^="${group.slot}"]`)) return;

    let inserted = 0;
    frames.forEach((frame, index) => {
      if ((index + 1) % 4 !== 0) return;
      const copyIndex = (group.copyOffset + inserted) % LOVE_LETTER_POSTER_COPY.length;
      insertPosterWithGap(frame, createLoveLetterPoster(
        group,
        LOVE_LETTER_POSTER_COPY[copyIndex],
        `${group.slot}-${index + 1}`,
        copyIndex
      ));
      inserted += 1;
    });
  });
}

// Keep four content frames between WhatsApp posters so the reading rhythm stays open.
const SOFT_SELL_MIN_BLOCKS_GAP = 4;

function isSoftSellFlowBlock(el) {
  if (!el || isSoftSellBlock(el)) return false;
  const style = getComputedStyle(el);
  if (style.display === 'none' || style.visibility === 'hidden') return false;
  return !['fixed', 'absolute', 'sticky'].includes(style.position);
}

function slotCombinations(maxSlot, count, minGap) {
  const combos = [];
  function walk(nextSlot, chosen) {
    if (chosen.length === count) {
      combos.push(chosen.slice());
      return;
    }
    const remaining = count - chosen.length;
    for (let slot = nextSlot; slot <= maxSlot; slot++) {
      if (slot + (remaining - 1) * minGap > maxSlot) break;
      chosen.push(slot);
      walk(slot + minGap, chosen);
      chosen.pop();
    }
  }
  walk(1, []);
  return combos;
}

function frameIndexCombinations(total, count) {
  const combos = [];
  function walk(start, chosen) {
    if (chosen.length === count) {
      combos.push(chosen.slice());
      return;
    }
    for (let i = start; i <= total - (count - chosen.length); i++) {
      chosen.push(i);
      walk(i + 1, chosen);
      chosen.pop();
    }
  }
  walk(0, []);
  return combos;
}

// Re-slot posters across content frames, dropping extras only when the host cannot fit the rhythm.
function spaceSoftSellHost(host) {
  const blocks = [...host.children].filter(isSoftSellFlowBlock);
  const frameInfo = [];
  let blockCount = 0;
  for (const child of host.children) {
    if (blocks.includes(child)) {
      blockCount += 1;
      continue;
    }
    if (!isSoftSellBlock(child)) continue;
    frameInfo.push({
      el: child,
      origSlot: blockCount,
      type: child.classList.contains('soft-sell-frame') ? 'soft' : 'love'
    });
  }
  if (frameInfo.length < 2 || !blocks.length) return;

  const maxFrames = Math.floor((blocks.length + 2) / SOFT_SELL_MIN_BLOCKS_GAP);
  const keepCount = Math.min(frameInfo.length, Math.max(1, maxFrames));
  const slotsList = slotCombinations(blocks.length, keepCount, SOFT_SELL_MIN_BLOCKS_GAP);
  const subsets = frameIndexCombinations(frameInfo.length, keepCount);
  let best = null;

  for (const kept of subsets) {
    const types = new Set(kept.map(i => frameInfo[i].type));
    const softCount = kept.filter(i => frameInfo[i].type === 'soft').length;
    for (const slots of slotsList) {
      let moveCost = 0;
      kept.forEach((frameIdx, j) => {
        const weight = frameInfo[frameIdx].type === 'soft' ? 4 : 1;
        moveCost += weight * Math.abs(slots[j] - frameInfo[frameIdx].origSlot);
      });
      const score = types.size * 100000 + softCount * 1000 - moveCost;
      if (!best || score > best.score) {
        best = { score, kept, slots };
      }
    }
  }
  if (!best) return;

  const keptEls = new Set(best.kept.map(i => frameInfo[i].el));
  frameInfo.forEach(info => {
    if (!keptEls.has(info.el)) info.el.remove();
  });
  best.kept.forEach((frameIdx, j) => {
    const el = frameInfo[frameIdx].el;
    const slot = best.slots[j];
    const after = blocks[slot - 1] || blocks[0];
    if (after) after.insertAdjacentElement('afterend', el);
  });
}

function enforceSoftSellSpacing() {
  const hosts = new Set();
  document.querySelectorAll('.soft-sell-frame, .love-letter-poster').forEach((el) => {
    if (el.parentElement) hosts.add(el.parentElement);
  });
  hosts.forEach(spaceSoftSellHost);
}

document.addEventListener('DOMContentLoaded', () => {
  mountLoveLetterPosters();
  enforceSoftSellSpacing();
});

let pageGuideState = null;

function pageGuideSeenKey(page) {
  return PAGE_GUIDE_STORAGE_PREFIX + page;
}

function isPageGuideSeen(page) {
  try { return localStorage.getItem(pageGuideSeenKey(page)) === 'true'; } catch (_) { return false; }
}

function markPageGuideSeen(page) {
  try { localStorage.setItem(pageGuideSeenKey(page), 'true'); } catch (_) { }
}

function isPageGuideBlocked() {
  const surat = document.getElementById('suratPrologueModal');
  if (surat && surat.classList.contains('is-open')) return true;
  return !!document.querySelector('.modal-backdrop.is-open, .modal-overlay.is-open');
}

function isGuideElementVisible(el) {
  if (!el) return false;
  const style = getComputedStyle(el);
  if (style.display === 'none' || style.visibility === 'hidden' || Number(style.opacity) === 0) return false;
  const rect = el.getBoundingClientRect();
  return rect.width > 2 && rect.height > 2;
}

function isPageActiveForGuide(page) {
  if (page === 'UnitDetail') {
    const detail = document.getElementById('unitDetailView');
    return isGuideElementVisible(detail) && !!currentDetailUnitObj;
  }
  const landing = document.getElementById('landingPageView');
  if (!isGuideElementVisible(landing)) return false;
  const panel = document.getElementById('panel' + page);
  return !!panel && panel.classList.contains('is-active') && isGuideElementVisible(panel);
}

function maybeShowPageGuide(page, attempt = 0) {
  const config = PAGE_GUIDE_CONFIG[page];
  if (!config || isPageGuideSeen(page)) return;
  if (pageGuideState) {
    if (pageGuideState.page === page) return;
    closePageGuide(false);
  }
  if (isPageGuideBlocked()) {
    if (attempt < 60) setTimeout(() => maybeShowPageGuide(page, attempt + 1), 900);
    return;
  }
  if (!isPageActiveForGuide(page)) return;
  const firstTarget = config.steps[0]?.selector ? document.querySelector(config.steps[0].selector) : null;
  if (config.steps[0]?.selector && !isGuideElementVisible(firstTarget)) {
    if (attempt < 20) setTimeout(() => maybeShowPageGuide(page, attempt + 1), 300);
    return;
  }
  openPageGuide(page);
}

function getCurrentGuidePage() {
  const detail = document.getElementById('unitDetailView');
  if (isGuideElementVisible(detail) && currentDetailUnitObj) return 'UnitDetail';
  const panel = document.querySelector('.landing-tab-panel.is-active');
  if (!panel || !isGuideElementVisible(panel)) return null;
  const page = panel.id.replace(/^panel/, '');
  return PAGE_GUIDE_CONFIG[page] ? page : null;
}

function openPageGuideForCurrent() {
  const page = getCurrentGuidePage();
  if (!page) {
    if (typeof showAppToast === 'function') showAppToast('Panduan tersedia saat Anda berada di halaman utama.');
    return;
  }
  if (pageGuideState) closePageGuide(false);
  openPageGuide(page);
}

function ensurePageGuideLayer() {
  let layer = document.getElementById('pageGuideLayer');
  if (layer) return layer;
  layer = document.createElement('div');
  layer.id = 'pageGuideLayer';
  layer.className = 'page-guide-layer';
  layer.hidden = true;
  layer.innerHTML = `
    <div class="page-guide-scrim"></div>
    <div class="page-guide-card" role="dialog" aria-modal="true" aria-labelledby="pageGuideTitle">
      <div class="pg-head">
        <span class="pg-kicker" id="pageGuideKicker">PANDUAN CEPAT</span>
        <button type="button" class="pg-skip" onclick="closePageGuide(true)">Lewati</button>
      </div>
      <h3 class="pg-title" id="pageGuideTitle"></h3>
      <p class="pg-text" id="pageGuideText"></p>
      <div class="pg-foot">
        <span class="pg-progress" id="pageGuideProgress"></span>
        <div class="pg-actions">
          <button type="button" class="pg-btn pg-btn-prev" id="pageGuidePrev" onclick="stepPageGuide(-1)">Kembali</button>
          <button type="button" class="pg-btn pg-btn-next" id="pageGuideNext" onclick="stepPageGuide(1)">Lanjut</button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(layer);
  window.addEventListener('resize', () => {
    if (pageGuideState) {
      positionPageGuideScrim();
      positionPageGuideCard();
    }
  });
  return layer;
}

function capturePageGuideView() {
  const snapshot = [];
  const scroller = document.scrollingElement;
  if (scroller) snapshot.push({ el: scroller, top: scroller.scrollTop });
  document.querySelectorAll('.landing-tab-panel.is-active').forEach((el) => {
    snapshot.push({ el, top: el.scrollTop });
  });
  ['landingScrollContent', 'unitDetailView', 'appMain'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) snapshot.push({ el, top: el.scrollTop });
  });
  return snapshot;
}

function restorePageGuideView(snapshot) {
  if (!snapshot) return;
  snapshot.forEach(({ el, top }) => {
    if (el) el.scrollTop = top;
  });
}

function resetPageGuideCardPosition(card) {
  if (!card) return;
  card.style.left = '';
  card.style.right = '';
  card.style.top = '';
  card.style.bottom = '';
  card.style.width = '';
  card.style.transform = '';
}

function positionPageGuideScrim() {
  const scrim = document.querySelector('#pageGuideLayer .page-guide-scrim');
  if (!scrim) return;
  const target = document.querySelector('.page-guide-highlight');
  if (!target || !isGuideElementVisible(target)) {
    scrim.classList.remove('is-spotlight');
    scrim.removeAttribute('style');
    return;
  }
  const pad = 6;
  const rect = target.getBoundingClientRect();
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  let left = Math.max(4, rect.left - pad);
  let top = Math.max(4, rect.top - pad);
  let width = Math.min(vw - left - 4, rect.width + pad * 2);
  let height = rect.height + pad * 2;
  if (height > vh - 12) {
    top = 6;
    height = vh - 12;
  }
  width = Math.max(48, width);
  height = Math.max(48, height);
  scrim.classList.add('is-spotlight');
  scrim.style.left = `${Math.round(left)}px`;
  scrim.style.top = `${Math.round(top)}px`;
  scrim.style.width = `${Math.round(width)}px`;
  scrim.style.height = `${Math.round(height)}px`;
}

function positionPageGuideCard() {
  const card = document.querySelector('#pageGuideLayer .page-guide-card');
  if (!card) return;
  const target = document.querySelector('.page-guide-highlight');
  if (!target || !isGuideElementVisible(target)) {
    resetPageGuideCardPosition(card);
    return;
  }
  const margin = 12;
  const gap = 12;
  const rect = target.getBoundingClientRect();
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const width = Math.min(vw - margin * 2, 420);
  card.style.left = '0px';
  card.style.right = 'auto';
  card.style.bottom = 'auto';
  card.style.transform = 'none';
  card.style.width = `${width}px`;
  const cardHeight = card.offsetHeight || 200;
  let left = rect.left + rect.width / 2 - width / 2;
  left = Math.max(margin, Math.min(left, vw - width - margin));
  let top;
  if (rect.bottom + gap + cardHeight + margin <= vh) {
    top = rect.bottom + gap;
  } else if (rect.top - gap - cardHeight - margin >= 0) {
    top = rect.top - gap - cardHeight;
  } else {
    top = Math.max(margin, vh - cardHeight - margin);
  }
  card.style.left = `${Math.round(left)}px`;
  card.style.top = `${Math.round(top)}px`;
}

function schedulePageGuideCardPosition() {
  requestAnimationFrame(positionPageGuideCard);
  setTimeout(positionPageGuideCard, 360);
  setTimeout(positionPageGuideCard, 720);
}

function openPageGuide(page) {
  const config = PAGE_GUIDE_CONFIG[page];
  if (!config) return;
  const layer = ensurePageGuideLayer();
  pageGuideState = {
    page,
    index: 0,
    config,
    scrollSnapshot: capturePageGuideView()
  };
  layer.hidden = false;
  document.body.classList.add('page-guide-lock');
  renderPageGuideStep();
}

function highlightPageGuideTarget(selector) {
  document.querySelectorAll('.page-guide-highlight').forEach((el) => el.classList.remove('page-guide-highlight'));
  const target = selector ? document.querySelector(selector) : null;
  if (!target) {
    positionPageGuideScrim();
    return;
  }
  target.classList.add('page-guide-highlight');
  // Instant scroll avoids a pending smooth animation overriding the saved position on close.
  target.scrollIntoView({ behavior: 'auto', block: 'center' });
  requestAnimationFrame(() => {
    const card = document.querySelector('#pageGuideLayer .page-guide-card');
    const vh = window.innerHeight;
    const rect = target.getBoundingClientRect();
    const cardHeight = Math.min(card ? card.offsetHeight : 200, vh * 0.7);
    const roomAbove = rect.top - 24;
    const roomBelow = vh - rect.bottom - 24;
    // Tall targets leave no room for the card above or below, so align their top and keep the card underneath.
    if (roomAbove < cardHeight && roomBelow < cardHeight) {
      target.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
    positionPageGuideScrim();
    positionPageGuideCard();
  });
}

function renderPageGuideStep() {
  if (!pageGuideState) return;
  const { page, index, config } = pageGuideState;
  const step = config.steps[index];
  if (step.selector && !isGuideElementVisible(document.querySelector(step.selector))) {
    closePageGuide(false);
    return;
  }
  const titleEl = document.getElementById('pageGuideTitle');
  const textEl = document.getElementById('pageGuideText');
  const progressEl = document.getElementById('pageGuideProgress');
  const prevBtn = document.getElementById('pageGuidePrev');
  const nextBtn = document.getElementById('pageGuideNext');
  const kicker = document.getElementById('pageGuideKicker');

  if (kicker) kicker.textContent = config.title.toUpperCase();
  if (titleEl) titleEl.textContent = step.title;
  if (textEl) textEl.textContent = step.text;
  if (progressEl) progressEl.textContent = `Langkah ${index + 1} dari ${config.steps.length}`;
  if (prevBtn) prevBtn.disabled = index === 0;
  if (nextBtn) nextBtn.textContent = index === config.steps.length - 1 ? 'Selesai' : 'Lanjut';

  highlightPageGuideTarget(step.selector);
  schedulePageGuideCardPosition();
}

function stepPageGuide(direction) {
  if (!pageGuideState) return;
  const nextIndex = pageGuideState.index + direction;
  if (nextIndex >= pageGuideState.config.steps.length) {
    closePageGuide(true);
    return;
  }
  pageGuideState.index = Math.max(0, nextIndex);
  renderPageGuideStep();
}

function closePageGuide(markSeen) {
  const layer = document.getElementById('pageGuideLayer');
  if (layer) layer.hidden = true;
  document.querySelectorAll('.page-guide-highlight').forEach((el) => el.classList.remove('page-guide-highlight'));
  const scrim = document.querySelector('#pageGuideLayer .page-guide-scrim');
  if (scrim) {
    scrim.classList.remove('is-spotlight');
    scrim.removeAttribute('style');
  }
  document.body.classList.remove('page-guide-lock');
  const snapshot = pageGuideState ? pageGuideState.scrollSnapshot : null;
  if (markSeen && pageGuideState) markPageGuideSeen(pageGuideState.page);
  pageGuideState = null;
  restorePageGuideView(snapshot);
  requestAnimationFrame(() => restorePageGuideView(snapshot));
  setTimeout(() => restorePageGuideView(snapshot), 180);
}

function switchLandingSiteplan(clusterKey, btnEl) {
  const cluster = clusterKey || currentBerandaLotCluster || 'nagoya';
  switchBerandaLotCluster(cluster, btnEl);
  switchBerandaShowcaseCluster(cluster);
  updateSiteplanPackageBanner(currentSelectedPackageTier);
  const state = syncSiteplanPackageChooser();
  if (state.empty) notifyNoPackageUnits(cluster, currentSelectedPackageTier);
}

let currentBerandaHomeCluster = 'nagoya';

const BERANDA_HOME_SITEPLAN_DIMS = {
  nagoya: [1600, 426],
  osaka: [686, 1024],
  tokyo: [686, 1024]
};

const CLUSTER_PHOTOS = {
  nagoya: {
    src: 'assets/drive/nagoya-facade.jpg?v=20261214_cluster_match',
    alt: 'Gambaran Klaster Nagoya',
    title: 'Cluster Nagoya',
    gallery: [
      {
        src: 'assets/drive/nagoya-facade.jpg?v=20261214_cluster_match',
        alt: 'Fasad Klaster Nagoya',
        label: 'Fasad Klaster Nagoya'
      },
      {
        src: 'assets/drive/nagoya-gate.jpg?v=20261214_cluster_match',
        alt: 'Gerbang One-Gate Klaster Nagoya',
        label: 'Gerbang Klaster Nagoya'
      },
      {
        src: 'assets/drive/int-r-tamu-1.jpg?v=20261214_cluster_match',
        alt: 'Interior Ruang Tamu Klaster Nagoya',
        label: 'Ruang Tamu & Keluarga'
      },
      {
        src: 'assets/drive/clubhouse-official.jpg?v=20261209_cluster',
        alt: 'Clubhouse dan Kolam Renang Klaster Nagoya',
        label: 'Clubhouse & Kolam Renang'
      }
    ]
  },
  osaka: {
    src: 'assets/drive/osaka-facade.jpg?v=20261214_cluster_match',
    alt: 'Gambaran Klaster Osaka',
    title: 'Cluster Osaka',
    gallery: [
      {
        src: 'assets/drive/osaka-facade.jpg?v=20261214_cluster_match',
        alt: 'Fasad Klaster Osaka',
        label: 'Fasad Klaster Osaka'
      },
      {
        src: 'assets/drive/osaka-gate.jpg?v=20261214_cluster_match',
        alt: 'Gerbang Klaster Osaka',
        label: 'Gerbang Klaster Osaka'
      },
      {
        src: 'assets/drive/int-km-tidur-1.jpg?v=20261214_cluster_match',
        alt: 'Kamar Utama Klaster Osaka',
        label: 'Kamar Tidur Utama'
      },
      {
        src: 'assets/drive/courtyard.jpg?v=20261209_cluster',
        alt: 'Taman Courtyard Klaster Osaka',
        label: 'Taman & Courtyard'
      }
    ]
  },
  tokyo: {
    src: 'assets/drive/tokyo-facade.jpg?v=20261214_cluster_match',
    alt: 'Gambaran Klaster Tokyo',
    title: 'Cluster Tokyo',
    gallery: [
      {
        src: 'assets/drive/tokyo-facade.jpg?v=20261214_cluster_match',
        alt: 'Fasad Klaster Tokyo',
        label: 'Fasad Klaster Tokyo'
      },
      {
        src: 'assets/drive/tokyo-gate.jpg?v=20261214_cluster_match',
        alt: 'Gerbang Klaster Tokyo',
        label: 'Gerbang Klaster Tokyo'
      },
      {
        src: 'assets/drive/int-dapur-2.jpg?v=20261214_cluster_match',
        alt: 'Dapur dan Ruang Makan Klaster Tokyo',
        label: 'Dapur & Ruang Makan'
      },
      {
        src: 'assets/drive/clubhouse-sunset.jpg?v=20261209_cluster',
        alt: 'Clubhouse Kawasan The Park Townhouse',
        label: 'Clubhouse Kawasan'
      }
    ]
  }
};

let currentClusterPhotoCluster = 'nagoya';
let currentClusterPhotoIndex = 0;

function getClusterGalleryItems(clusterKey) {
  const entry = CLUSTER_PHOTOS[clusterKey] || CLUSTER_PHOTOS.nagoya;
  if (Array.isArray(entry.gallery) && entry.gallery.length) {
    return entry.gallery;
  }
  return [{ src: entry.src, alt: entry.alt, label: entry.title }];
}

function syncClusterPhotoUI(index) {
  const entry = CLUSTER_PHOTOS[currentClusterPhotoCluster] || CLUSTER_PHOTOS.nagoya;
  const items = getClusterGalleryItems(currentClusterPhotoCluster);
  const safeIdx = Math.max(0, Math.min(items.length - 1, index));
  currentClusterPhotoIndex = safeIdx;
  const activeItem = items[safeIdx];

  const titleEl = document.getElementById('pageClusterPhotoTitle');
  const labelEl = document.getElementById('pageClusterPhotoLabel');
  const counterEl = document.getElementById('pageClusterPhotoCounter');
  const dotsEl = document.getElementById('pageClusterPhotoDots');
  const prevBtn = document.getElementById('clusterPhotoPrevBtn');
  const nextBtn = document.getElementById('clusterPhotoNextBtn');

  if (titleEl) titleEl.textContent = entry.title;
  if (labelEl && activeItem) labelEl.textContent = activeItem.label || entry.title;
  if (counterEl) counterEl.textContent = `${safeIdx + 1}/${items.length}`;
  if (dotsEl) {
    dotsEl.querySelectorAll('.cluster-photo-dot').forEach((dot, i) => {
      const isActive = i === safeIdx;
      dot.classList.toggle('is-active', isActive);
      dot.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });
  }
  if (prevBtn) prevBtn.disabled = items.length <= 1;
  if (nextBtn) nextBtn.disabled = items.length <= 1;
}

function renderClusterPhotoGallery(clusterKey) {
  currentClusterPhotoCluster = CLUSTER_PHOTOS[clusterKey] ? clusterKey : 'nagoya';
  const entry = CLUSTER_PHOTOS[currentClusterPhotoCluster];
  const items = getClusterGalleryItems(currentClusterPhotoCluster);
  const track = document.getElementById('pageClusterPhotoTrack');
  const dotsEl = document.getElementById('pageClusterPhotoDots');

  if (track) {
    track.innerHTML = items.map((item, idx) => `
      <button type="button" class="cluster-photo-slide" onclick="openClusterPhotoLightbox(${idx})"
        aria-label="Buka foto ${item.label || entry.title}">
        <img src="${item.src}" alt="${item.alt}" ${idx === 0 ? 'id="pageClusterPhotoImg"' : ''}
          width="1200" height="693" loading="${idx === 0 ? 'eager' : 'lazy'}" />
      </button>
    `).join('');

    if (track.dataset.scrollSyncBound !== 'true') {
      track.dataset.scrollSyncBound = 'true';
      let rafId = 0;
      track.addEventListener('scroll', () => {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          const width = track.clientWidth || 1;
          const idx = Math.round(track.scrollLeft / width);
          if (idx !== currentClusterPhotoIndex) {
            syncClusterPhotoUI(idx);
          }
        });
      }, { passive: true });
    }
    track.scrollTo({ left: 0, behavior: 'auto' });
  }

  if (dotsEl) {
    dotsEl.innerHTML = items.map((item, idx) => `
      <button type="button" class="cluster-photo-dot ${idx === 0 ? 'is-active' : ''}"
        onclick="goToClusterPhoto(${idx})" aria-label="Foto ${idx + 1}: ${item.label || entry.title}"
        aria-pressed="${idx === 0 ? 'true' : 'false'}"></button>
    `).join('');
  }

  syncClusterPhotoUI(0);
}

function goToClusterPhoto(index) {
  const items = getClusterGalleryItems(currentClusterPhotoCluster);
  const wrapped = ((index % items.length) + items.length) % items.length;
  const track = document.getElementById('pageClusterPhotoTrack');
  if (track) {
    track.scrollTo({ left: wrapped * track.clientWidth, behavior: 'smooth' });
  }
  syncClusterPhotoUI(wrapped);
}

function stepClusterPhoto(delta) {
  goToClusterPhoto(currentClusterPhotoIndex + delta);
}

function renderClusterLightboxSlide(index) {
  const entry = CLUSTER_PHOTOS[currentClusterPhotoCluster] || CLUSTER_PHOTOS.nagoya;
  const items = getClusterGalleryItems(currentClusterPhotoCluster);
  const wrapped = ((index % items.length) + items.length) % items.length;
  currentClusterPhotoIndex = wrapped;
  const item = items[wrapped];

  const imgEl = document.getElementById('clusterLightboxImg');
  const titleEl = document.getElementById('clusterLightboxTitle');
  const counterEl = document.getElementById('clusterLightboxCounter');
  const captionEl = document.getElementById('clusterLightboxCaption');

  if (imgEl && item) {
    imgEl.src = item.src;
    imgEl.alt = item.alt;
  }
  if (titleEl) titleEl.textContent = entry.title;
  if (counterEl) counterEl.textContent = `${wrapped + 1} / ${items.length}`;
  if (captionEl && item) captionEl.textContent = item.label || item.alt || entry.title;
}

function openClusterPhotoLightbox(index) {
  const modal = document.getElementById('clusterPhotoLightbox');
  if (!modal) return;
  renderClusterLightboxSlide(typeof index === 'number' ? index : currentClusterPhotoIndex);
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeClusterPhotoLightbox(event) {
  if (event && event.target && event.currentTarget && event.target !== event.currentTarget) return;
  const modal = document.getElementById('clusterPhotoLightbox');
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = '';
}

function stepClusterLightbox(delta) {
  renderClusterLightboxSlide(currentClusterPhotoIndex + delta);
  goToClusterPhoto(currentClusterPhotoIndex);
}

document.addEventListener('keydown', (event) => {
  const modal = document.getElementById('clusterPhotoLightbox');
  if (!modal || modal.hidden) return;
  if (event.key === 'Escape') closeClusterPhotoLightbox();
  else if (event.key === 'ArrowLeft') stepClusterLightbox(-1);
  else if (event.key === 'ArrowRight') stepClusterLightbox(1);
});

function switchBerandaHomeSiteplan(clusterKey, btnEl) {
  currentBerandaHomeCluster = SITEPLAN_DATA[clusterKey] ? clusterKey : 'nagoya';
  const tabs = document.getElementById('berandaHomeClusterTabs');
  if (tabs) {
    tabs.querySelectorAll('.cluster-pill-btn').forEach((btn) => {
      const isActive = btnEl ? btn === btnEl : btn.textContent.trim().toLowerCase() === currentBerandaHomeCluster;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });
  }
  renderBerandaHomeSiteplan(currentBerandaHomeCluster);
}

const BERANDA_SITEPLAN_BAR_TITLES = {
  nagoya: 'NAGOYA AVENUE · LEBAR 7M',
  osaka: 'OSAKA AVENUE · LEBAR 5M',
  tokyo: 'TOKYO AVENUE · LEBAR 5M'
};

// Peta Beranda sengaja tidak memakai filter paket: paket belum dipilih di halaman ini.
function renderBerandaHomeSiteplan(clusterKey) {
  const cluster = SITEPLAN_DATA[clusterKey] ? clusterKey : 'nagoya';
  const data = SITEPLAN_DATA[cluster];
  const imgEl = document.getElementById('berandaHomeSpImg');
  const overlayEl = document.getElementById('berandaHomeSpLotsOverlay');
  if (!imgEl || !overlayEl) return;

  const barTitleEl = document.getElementById('berandaHomeSpBarTitle');
  const barAvailEl = document.getElementById('berandaHomeSpBarAvail');
  if (barTitleEl) {
    barTitleEl.textContent = BERANDA_SITEPLAN_BAR_TITLES[cluster] || `${String(data.title || cluster).toUpperCase()} AVENUE`;
  }
  if (barAvailEl) {
    const availCount = Array.isArray(data.lots)
      ? data.lots.filter((lot) => !isLotLockedStatus(lot.status)).length
      : 0;
    barAvailEl.textContent = `${availCount} Tersedia`;
  }

  const pillarAvailEl = document.getElementById('pillarKavlingAvail');
  if (pillarAvailEl) {
    const totalAvail = Object.values(SITEPLAN_DATA).reduce((sum, clusterData) => {
      const lots = Array.isArray(clusterData.lots) ? clusterData.lots : [];
      return sum + lots.filter((lot) => !isLotLockedStatus(lot.status)).length;
    }, 0);
    pillarAvailEl.textContent = `Tersedia ${totalAvail} Unit`;
  }

  const dims = BERANDA_HOME_SITEPLAN_DIMS[cluster];
  if (dims) {
    imgEl.width = dims[0];
    imgEl.height = dims[1];
  }
  imgEl.src = data.img;
  imgEl.alt = `Site plan Klaster ${data.title}`;

  overlayEl.innerHTML = data.lots.map((lot) => {
    const isLocked = isLotLockedStatus(lot.status);
    const compact = !!lot.compact;
    const meta = getSiteplanLotRenderMeta(lot);
    const statusLabel = String(lot.status || '').split('·')[0].trim();
    const label = lot.markerLabel || lot.id;
    return `
      <button type="button"
        class="siteplan-lot-marker ${compact ? 'is-compact-lot ' : ''}${meta.extraClass ? meta.extraClass + ' ' : ''}${lot.isPink ? 'is-pink-lot ' : ''}${siteplanStatusClass(lot.status)} ${isLocked ? 'is-status-locked' : ''}"
        style="${meta.style}"
        onclick="openSiteplanPageForLot('${cluster}', '${lot.id}')"
        data-lot-id="${lot.id}"
        title="${lot.name} (${lot.status})"
        aria-label="Kavling ${lot.id}, ${statusLabel}. Buka site plan lengkap">
        ${meta.outlineHtml}
        <span class="marker-id">${label}</span>
      </button>
    `;
  }).join('');
}

function openSiteplanPageForLot(clusterKey, lotId) {
  const cluster = SITEPLAN_DATA[clusterKey] ? clusterKey : 'nagoya';
  const lot = getSiteplanLot(cluster, lotId);
  if (lot && isLotLockedStatus(lot.status)) {
    notifyLotLocked(lot);
    return;
  }
  switchLandingTab('SitePlan');
  setTimeout(() => {
    switchLandingSiteplan(cluster);
    selectBerandaLot(lotId, cluster);
    showSiteplanUnitPreview(cluster, lotId);
  }, 140);
}

function openFullSiteplanFromBeranda() {
  currentSelectedPackageTier = null;
  isSiteplanPkgFilterActive = false;
  notifyNoPackageUnits.lastKey = '';
  updateSiteplanPackageBanner(null);
  switchLandingTab('SitePlan');
  setTimeout(() => {
    switchLandingSiteplan(currentBerandaHomeCluster);
    syncSiteplanPackageChooser();
  }, 140);
}

function updateSiteplanBottomCta() {
  const btn = document.getElementById('btnSiteplanBottomDetail');
  const label = document.getElementById('btnSiteplanBottomDetailText');
  if (!btn || !label) return;
  const cluster = currentBerandaLotCluster || 'nagoya';
  const lot = inspectedLotNumber ? getSiteplanLot(cluster, inspectedLotNumber) : null;
  if (!lot) {
    label.textContent = 'Pilih kavling di peta';
    btn.disabled = true;
    btn.classList.add('is-disabled');
    return;
  }
  if (currentSelectedPackageTier && !isLotMatchingPackage(cluster, lot.id, currentSelectedPackageTier)) {
    const cfg = PACKAGE_TIER_CONFIG[currentSelectedPackageTier];
    label.textContent = cfg ? `Tidak ada unit ${cfg.name} di klaster ini` : 'Tidak ada unit sesuai paket';
    btn.disabled = true;
    btn.classList.add('is-disabled');
    return;
  }
  const clusterLabel = (SITEPLAN_DATA[cluster] || SITEPLAN_DATA.nagoya).title;
  label.textContent = `Lihat Detail Unit ${clusterLabel} ${lot.id}`;
  btn.disabled = false;
  btn.classList.remove('is-disabled');
}

function openSiteplanSelectedUnitDetail() {
  const cluster = currentBerandaLotCluster || 'nagoya';
  const lot = inspectedLotNumber ? getSiteplanLot(cluster, inspectedLotNumber) : null;
  if (!lot) return;
  openUnitDetail(cluster, lot.id);
}

function pickLandingLot(lotId, clusterKey) {
  selectBerandaLot(lotId, clusterKey);
}

function updateLandingLotCard(lot) {
  if (lot) selectBerandaLot(lot.id, currentBerandaLotCluster || 'nagoya');
}

function confirmLotFromLanding() {
  orderInspectedLot();
}

function orderPageInspectedLot() {
  orderInspectedLot();
}

function openSavedConfigModal() {
  const modal = document.getElementById('savedConfigModal');
  if (!modal) return;

  let config = null;
  try {
    const raw = localStorage.getItem('theParkSavedConfig');
    if (raw) config = JSON.parse(raw);
  } catch (_) { }

  const unit = HOUSE_UNITS[selectedUnitKey] || HOUSE_UNITS.nagoya;
  const lotId = selectedLotId || 'B.04';
  const priceText = config ? config.price : (document.getElementById('calcPriceText') ? document.getElementById('calcPriceText').textContent : 'Rp 650 Juta');
  const paymentText = config ? config.paymentScheme : (currentPaymentScheme === 'cash_tempo' ? `Pay Later (${selectedTempoTenor} Bulan)` : currentPaymentScheme === 'kpr' ? 'Skema KPR Bank (DP 30%)' : 'Cash Keras (Pelunasan 1 Bulan)');
  const installmentText = config ? config.installment : (currentPaymentScheme === 'cash_tempo' ? 'Cicilan 0% ke Developer' : currentPaymentScheme === 'kpr' ? 'Rp 3,8 jt / bln' : 'Pelunasan 30 Hari');

  const clusterEl = document.getElementById('savedItemCluster');
  const lotEl = document.getElementById('savedItemLot');
  const priceEl = document.getElementById('savedItemPrice');
  const paymentEl = document.getElementById('savedItemPayment');
  const instEl = document.getElementById('savedItemInstallment');

  if (clusterEl) clusterEl.textContent = `${unit.name} · ${unit.tag}`;
  if (lotEl) lotEl.textContent = `Kavling ${lotId}`;
  if (priceEl) priceEl.textContent = priceText;
  if (paymentEl) paymentEl.textContent = paymentText;
  if (instEl) instEl.textContent = installmentText;

  // Custom room names
  const r1 = document.getElementById('roomName1') ? document.getElementById('roomName1').value : 'Kamar Utama';
  const r2 = document.getElementById('roomName2') ? document.getElementById('roomName2').value : 'Kamar Anak';
  const r3 = document.getElementById('roomName3') ? document.getElementById('roomName3').value : 'Studio Kreatif';
  const rGarden = document.getElementById('roomNameGarden') ? document.getElementById('roomNameGarden').value : 'Taman Kering';

  const roomsListEl = document.getElementById('savedRoomsList');
  if (roomsListEl) {
    roomsListEl.innerHTML = `
      <li>Ruang 01 (Lt 1): <strong>${r1}</strong></li>
      <li>Ruang 02 (Lt 2): <strong>${r2}</strong></li>
      <li>Ruang 03 (Lt 2): <strong>${r3}</strong></li>
      <li>Taman Terbuka: <strong>${rGarden}</strong></li>
    `;
  }

  // Addons list
  const addonsSelected = [];
  if (config && Array.isArray(config.addons)) {
    config.addons.forEach((addon) => {
      if (addon && addon.name) addonsSelected.push(`${addon.name} (+${addon.priceMillion}jt)`);
    });
  } else {
    if (document.getElementById('addonIsland') && document.getElementById('addonIsland').checked) addonsSelected.push('Kitchen Island (+15jt)');
    if (document.getElementById('addonSmart') && document.getElementById('addonSmart').checked) addonsSelected.push('Smart Home Hub (+10jt)');
    if (document.getElementById('addonBathtub') && document.getElementById('addonBathtub').checked) addonsSelected.push('Freestanding Bathtub (+12jt)');
    if (document.getElementById('addonSolar') && document.getElementById('addonSolar').checked) addonsSelected.push('Solar Canopy (+8jt)');
  }

  const addonsBox = document.getElementById('savedAddonsList');
  if (addonsBox) {
    if (addonsSelected.length > 0) {
      addonsBox.innerHTML = addonsSelected.map(a => `<span class="addon-tag-pill">${a}</span>`).join('');
    } else {
      addonsBox.innerHTML = '<span class="addon-tag-pill">Spesifikasi Standar Japandi (Tanpa Tambahan)</span>';
    }
  }

  modal.style.display = 'flex';
}

function closeSavedConfigModal(e) {
  if (e && e.target !== e.currentTarget) return;
  const modal = document.getElementById('savedConfigModal');
  if (modal) modal.style.display = 'none';
}

/* --------------------------------------------------------------------------
   SAVED UNITS MANAGEMENT (HALAMAN SIMPAN)
   -------------------------------------------------------------------------- */
const SAVED_UNITS_STORAGE_KEY = 'theParkSavedUnits';
let pendingSavedUnit = null;

function getSavedUnitsOwnerKey() {
  const session = typeof getAuthSession === 'function' ? getAuthSession() : null;
  return session && session.email ? normalizeEmail(session.email) : '';
}

function savedUnitsStorageKey(ownerKey) {
  const owner = ownerKey || getSavedUnitsOwnerKey();
  return owner ? `${SAVED_UNITS_STORAGE_KEY}:${owner}` : '';
}

function readSavedUnitsList(storageKey) {
  if (!storageKey) return [];
  try {
    const raw = localStorage.getItem(storageKey);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.filter((id) => typeof id === 'string' && id.trim()).map((id) => id.trim());
      }
    }
  } catch (_) { }
  return [];
}

function writeSavedUnitsList(list, storageKey) {
  if (!storageKey) return;
  try { localStorage.setItem(storageKey, JSON.stringify(list)); } catch (_) { }
}

function getSavedUnits() {
  return readSavedUnitsList(savedUnitsStorageKey());
}

function savedUnitsHeaders(extra) {
  const owner = getSavedUnitsOwnerKey();
  return owner ? { ...(extra || {}), 'X-TPT-User': owner } : { ...(extra || {}) };
}

function isUnitSaved(unitId) {
  const list = getSavedUnits();
  return list.includes(unitId);
}

function syncSavedUnitToServer(action, unitId, clusterKey, unitsList) {
  if (typeof fetch !== 'function') return;
  const owner = getSavedUnitsOwnerKey();
  if (!owner) return;
  const payload = action === 'sync'
    ? { action: 'sync', units: unitsList || [] }
    : { action, unitId, cluster: clusterKey || '' };
  fetch('/api/saved-units', {
    method: 'POST',
    credentials: 'same-origin',
    headers: savedUnitsHeaders({ 'Content-Type': 'application/json' }),
    body: JSON.stringify(payload)
  })
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      if (!data || !Array.isArray(data.units)) return;
      writeSavedUnitsList(data.units, savedUnitsStorageKey(owner));
      updateSavedUnitsBadge();
      if (typeof renderCatalogGrid === 'function') renderCatalogGrid();
      updateDetailBookmarkBtnUI();
    })
    .catch(() => { });
}

function hydrateSavedUnitsFromServer(done) {
  if (typeof fetch !== 'function') {
    if (done) done();
    return;
  }
  const owner = getSavedUnitsOwnerKey();
  if (!owner) {
    updateSavedUnitsBadge();
    updateDetailBookmarkBtnUI();
    if (done) done();
    return;
  }
  const storageKey = savedUnitsStorageKey(owner);
  fetch('/api/saved-units', {
    credentials: 'same-origin',
    headers: savedUnitsHeaders()
  })
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      if (!data || !Array.isArray(data.units)) return;
      if (data.units.length > 0) {
        writeSavedUnitsList(data.units, storageKey);
      } else {
        const legacyList = readSavedUnitsList(SAVED_UNITS_STORAGE_KEY);
        if (legacyList.length > 0) {
          writeSavedUnitsList(legacyList, storageKey);
          syncSavedUnitToServer('sync', '', '', legacyList);
        } else {
          writeSavedUnitsList([], storageKey);
        }
      }
      try { localStorage.removeItem(SAVED_UNITS_STORAGE_KEY); } catch (_) { }
      updateSavedUnitsBadge();
      if (typeof renderCatalogGrid === 'function') renderCatalogGrid();
      updateDetailBookmarkBtnUI();
    })
    .catch(() => { })
    .finally(() => { if (done) done(); });
}

function applyPendingSavedUnit() {
  const pending = pendingSavedUnit;
  if (!pending) return;
  pendingSavedUnit = null;
  if (!getSavedUnitsOwnerKey()) return;
  if (!isUnitSaved(pending.unitId)) {
    toggleSaveUnit(pending.unitId, pending.clusterKey);
  }
}

function toggleSaveUnit(unitId, clusterKey) {
  if (!getSavedUnitsOwnerKey()) {
    pendingSavedUnit = { unitId, clusterKey };
    if (typeof showAppToast === 'function') {
      showAppToast('Masuk atau daftar akun untuk menyimpan unit.', 3200);
    }
    openAuthPage('login', { afterLogin: 'previous' });
    return false;
  }

  let list = getSavedUnits();
  let isNowSaved = false;
  if (list.includes(unitId)) {
    list = list.filter(id => id !== unitId);
    isNowSaved = false;
  } else {
    list.push(unitId);
    isNowSaved = true;
  }
  writeSavedUnitsList(list, savedUnitsStorageKey());

  updateSavedUnitsBadge();
  if (typeof renderCatalogGrid === 'function') renderCatalogGrid();
  updateDetailBookmarkBtnUI();
  syncSavedUnitToServer(isNowSaved ? 'add' : 'remove', unitId, clusterKey);

  const modal = document.getElementById('savedUnitsModal');
  if (modal && modal.style.display !== 'none') {
    renderSavedUnitsDrawer();
  }
  return true;
}

function toggleCurrentDetailUnitSaved() {
  if (!currentDetailUnitObj) return;
  toggleSaveUnit(currentDetailUnitObj.id, currentDetailUnitObj.cluster);
}

function removeSavedUnit(unitId, clusterKey) {
  if (!isUnitSaved(unitId)) return;
  toggleSaveUnit(unitId, clusterKey);
  if (typeof showAppToast === 'function') {
    showAppToast(`Kavling ${unitId} dihapus dari unit tersimpan.`, 2400);
  }
}

function updateDetailBookmarkBtnUI() {
  const btn = document.getElementById('detailSaveUnitBtn');
  if (!btn || !currentDetailUnitObj) return;
  const loggedIn = !!getSavedUnitsOwnerKey();
  const saved = loggedIn && isUnitSaved(currentDetailUnitObj.id);
  btn.classList.toggle('has-saved', saved);
  btn.setAttribute('aria-pressed', saved ? 'true' : 'false');
  const label = document.getElementById('detailSaveUnitBtnLabel');
  if (label) {
    label.textContent = !loggedIn ? 'Masuk untuk Simpan' : saved ? 'Unit Tersimpan' : 'Simpan Unit Ini';
  }
  const svg = btn.querySelector('svg');
  if (svg) svg.setAttribute('fill', saved ? '#dfb96d' : 'none');
}

document.addEventListener('DOMContentLoaded', () => hydrateSavedUnitsFromServer());

function getSavedUnitRecord(unitId) {
  return (typeof CATALOG_INVENTORY !== 'undefined' ? CATALOG_INVENTORY.find(u => u.id === unitId) : null) || {
    id: unitId,
    cluster: 'nagoya',
    type: 'T60',
    beds: 3,
    baths: 2,
    lt: 60,
    lb: 60,
    priceMillion: 699,
    status: 'Tersedia'
  };
}

function formatSavedPriceShort(million) {
  const v = Number(million) || 0;
  if (v <= 0) return 'Terjual';
  if (v >= 1000) {
    const m = (v / 1000).toFixed(2).replace('.', ',').replace(/,?0+$/, '');
    return `Rp ${m} M`;
  }
  return `Rp ${v} Jt`;
}

function formatSavedInstallment(million) {
  const v = Number(million) || 0;
  if (v <= 0) return '-';
  return `± Rp ${(v * 0.006).toFixed(1).replace('.', ',')} jt/bln`;
}

function buildSavedUnitsInquiryText(units, refCode) {
  const names = { nagoya: 'Nagoya', tokyo: 'Tokyo', osaka: 'Osaka' };
  const lines = units.map((u, i) => {
    const cName = names[u.cluster] || 'Nagoya';
    return `${i + 1}. Klaster ${cName} Kavling ${u.id} (Tipe ${u.type}, ${u.beds} KT, ${u.baths} KM, LT ${u.lt} m²) - ${formatSavedPriceShort(u.priceMillion)}`;
  });
  return encodeURIComponent(`Halo Tim The Park Townhouse, saya tertarik dengan unit yang saya simpan:\n${lines.join('\n')}\nRef: ${refCode}. Mohon info ketersediaan & jadwal survei.`);
}

function getSavedUnitsSummary() {
  const names = { nagoya: 'Nagoya', tokyo: 'Tokyo', osaka: 'Osaka' };
  const units = getSavedUnits().map(getSavedUnitRecord);
  const clusters = [...new Set(units.map(u => u.cluster))];
  const kurasi = units.length === 0
    ? ''
    : clusters.length === 1
      ? `Kurasi Klaster ${names[clusters[0]] || 'Nagoya'}`
      : `Kurasi ${clusters.length} Klaster`;
  const prices = units.map(u => Number(u.priceMillion) || 0).filter(p => p > 0);
  let range = '-';
  if (prices.length) {
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    range = min === max ? formatSavedPriceShort(min) : `${formatSavedPriceShort(min)} - ${formatSavedPriceShort(max)}`;
  }
  return {
    units,
    kurasi,
    range,
    count: units.length,
    waText: buildSavedUnitsInquiryText(units, getUserReferralCode())
  };
}

function updateSavedUnitsBadge() {
  const list = getSavedUnits();
  const hasSaved = list.length > 0;
  ['savedUnitsCountBadge', 'detailSavedUnitsCountBadge'].forEach((id) => {
    const badge = document.getElementById(id);
    if (badge) {
      badge.textContent = hasSaved ? String(list.length) : '';
      badge.hidden = !hasSaved;
      badge.style.display = hasSaved ? 'flex' : 'none';
    }
  });
  ['landingBookmarkBtn', 'detailSavedUnitsBtn'].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.classList.toggle('has-saved', hasSaved);
    }
  });
  const headerCount = document.getElementById('savedUnitsHeaderCount');
  if (headerCount) {
    headerCount.textContent = list.length;
  }
  const summary = getSavedUnitsSummary();
  const compareCount = document.getElementById('savedUnitsCompareCount');
  if (compareCount) compareCount.textContent = list.length;
  const compareBtn = document.getElementById('savedCompareBtn');
  if (compareBtn) compareBtn.disabled = list.length === 0;
  const kurasiEl = document.getElementById('savedPageKurasi');
  if (kurasiEl) kurasiEl.textContent = summary.kurasi;
  const bottomCount = document.getElementById('savedUnitsBottomCount');
  if (bottomCount) bottomCount.textContent = `${list.length} Unit Dipilih`;
  const bottomRange = document.getElementById('savedUnitsBottomRange');
  if (bottomRange) bottomRange.textContent = summary.range;
  const bottomBar = document.getElementById('savedUnitsBottomBar');
  if (bottomBar) bottomBar.style.display = list.length > 0 ? 'flex' : 'none';
  const bottomWa = document.getElementById('savedUnitsBottomWa');
  if (bottomWa) bottomWa.href = `https://wa.me/6281234567890?text=${summary.waText}`;
}

function compareSavedUnits() {
  const summary = getSavedUnitsSummary();
  if (!summary.units.length) return;
  window.open(`https://wa.me/6281234567890?text=${summary.waText}`, '_blank', 'noopener');
}

function openUnitDetailFromSaved(clusterKey, unitId) {
  closeSavedUnitsModal();
  openUnitDetail(clusterKey, unitId, { fromSaved: true });
}

function openSavedUnitsModal() {
  if (!getSavedUnitsOwnerKey()) {
    if (typeof showAppToast === 'function') {
      showAppToast('Masuk ke akun untuk melihat unit tersimpan.', 3000);
    }
    openAuthPage('login', { afterLogin: 'previous' });
    return;
  }
  renderSavedUnitsDrawer();
  const modal = document.getElementById('savedUnitsModal');
  if (!modal) return;
  modal.setAttribute('aria-hidden', 'false');
  modal.style.display = 'flex';
  const backBtn = modal.querySelector('.saved-page-topbar button');
  if (backBtn) backBtn.focus({ preventScroll: true });
}

function closeSavedUnitsModal(e) {
  if (e && e.target !== e.currentTarget) return;
  const modal = document.getElementById('savedUnitsModal');
  if (!modal) return;
  const active = document.activeElement;
  if (active && modal.contains(active)) active.blur();
  modal.style.display = 'none';
  modal.setAttribute('aria-hidden', 'true');
  if (typeof updateBottomBarVisibility === 'function') updateBottomBarVisibility();
}

function renderSavedUnitsDrawer() {
  const container = document.getElementById('savedUnitsListContainer');
  if (!container) return;

  const savedIds = getSavedUnits();
  updateSavedUnitsBadge();

  if (savedIds.length === 0) {
    container.innerHTML = `
      <div class="saved-empty-state">
        <div class="saved-empty-icon">
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z" />
          </svg>
        </div>
        <h4 class="saved-empty-title">Belum Ada Unit Tersimpan</h4>
        <p class="saved-empty-desc">Tekan ikon bookmark pada unit mana pun di katalog untuk membandingkan spesifikasi dan harga kavling yang Anda pertimbangkan.</p>
        <button class="saved-empty-cta" type="button" onclick="closeSavedUnitsModal(); switchLandingTab('Beranda');">
          Jelajahi Katalog Unit
        </button>
      </div>
    `;
    return;
  }

  const clusterThumbs = {
    nagoya: 'assets/drive/nagoya-facade.jpg?v=20261214_cluster_match',
    tokyo: 'assets/drive/tokyo-facade.jpg?v=20261214_cluster_match',
    osaka: 'assets/drive/osaka-facade.jpg?v=20261214_cluster_match'
  };

  const clusterNames = {
    nagoya: 'Nagoya',
    tokyo: 'Tokyo',
    osaka: 'Osaka'
  };

  const refCode = getUserReferralCode();

  container.innerHTML = savedIds.map(unitId => {
    const unit = getSavedUnitRecord(unitId);
    const thumb = clusterThumbs[unit.cluster] || clusterThumbs.nagoya;
    const cName = clusterNames[unit.cluster] || 'Nagoya';
    const waText = encodeURIComponent(`Halo Tim The Park Townhouse, saya tertarik dengan unit yang saya simpan: Klaster ${cName} Kavling ${unit.id} (Tipe ${unit.type}, Rp ${unit.priceMillion} Juta). Ref: ${refCode}. Mohon info ketersediaan & jadwal survei.`);
    const accessLabel = unit.cluster === 'nagoya' ? 'Akses Clubhouse' : 'Akses Boulevard';
    const priceShort = formatSavedPriceShort(unit.priceMillion);
    const cicilanText = formatSavedInstallment(unit.priceMillion);

    return `
      <div class="saved-unit-card" onclick="openUnitDetailFromSaved('${unit.cluster}', '${unit.id}')" style="cursor: pointer;" title="Klik untuk melihat detail Kavling ${unit.id}">
        <div class="suc-main">
          <div class="suc-thumb-wrap">
            <img src="${thumb}" alt="Kavling ${unit.id}" />
            <span class="suc-thumb-badge" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
                <path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z" />
              </svg>
            </span>
            <span class="suc-thumb-type">Tipe ${unit.type}</span>
          </div>
          <div class="suc-info">
            <div class="suc-head">
              <div class="suc-head-text">
                <span class="suc-eyebrow">KLASTER ${cName.toUpperCase()}</span>
                <strong class="suc-title">Kavling ${unit.id}</strong>
              </div>
              <div class="suc-head-actions" onclick="event.stopPropagation()">
                <span class="suc-saved-check" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
                <button class="btn-suc-remove" type="button" onclick="removeSavedUnit('${unit.id}', '${unit.cluster}')" title="Hapus Kavling ${unit.id} dari simpan" aria-label="Hapus Kavling ${unit.id} dari unit tersimpan">
                  <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M3 6h18" />
                    <path d="M8 6V4h8v2" />
                    <path d="M19 6l-1 14H6L5 6" />
                    <path d="M10 11v5M14 11v5" />
                  </svg>
                </button>
              </div>
            </div>
            <div class="suc-specs">
              <span class="suc-spec">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M3 18v-7" />
                  <path d="M3 14h18v4" />
                  <path d="M21 18v-4a3 3 0 0 0-3-3H9v3" />
                  <circle cx="6.5" cy="11.5" r="1.5" />
                </svg>
                ${unit.beds} KT
              </span>
              <span class="suc-dot" aria-hidden="true"></span>
              <span class="suc-spec">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M4 20 20 4" />
                  <path d="M7 17l2-2" />
                  <path d="M10 14l2-2" />
                  <path d="M13 11l2-2" />
                  <path d="M16 8l2-2" />
                </svg>
                ${unit.baths} KM
              </span>
              <span class="suc-dot" aria-hidden="true"></span>
              <span class="suc-spec">${unit.lt} m²</span>
            </div>
            <span class="suc-access-pill">
              <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden="true">
                <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z" />
              </svg>
              ${accessLabel}
            </span>
            <div class="suc-divider"></div>
            <div class="suc-price-row">
              <div class="suc-price-block">
                <span class="suc-price-label">HARGA CASH</span>
                <span class="suc-price">${priceShort}</span>
              </div>
              <div class="suc-cicilan">
                <span>${cicilanText}</span>
                <span class="suc-legal">SHM</span>
              </div>
            </div>
          </div>
        </div>
        <div class="suc-divider suc-divider-full"></div>
        <div class="suc-actions" onclick="event.stopPropagation()">
          <a href="https://api.whatsapp.com/send?phone=6281234567890&text=${waText}" target="_blank" rel="noopener noreferrer" class="suc-btn suc-btn-wa">
            <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9 9 0 0 1-4-.9L3 20l1.1-4.7A8.4 8.4 0 1 1 21 11.5z" />
            </svg>
            WhatsApp
          </a>
          <button class="suc-btn suc-btn-detail" type="button" onclick="openUnitDetailFromSaved('${unit.cluster}', '${unit.id}')">
            Detail
          </button>
        </div>
      </div>
    `;
  }).join('');
}

/* --------------------------------------------------------------------------
   GLOBAL SHARE & KODE REFERRAL
   -------------------------------------------------------------------------- */
let currentSharePageContext = 'beranda';

function getUserReferralCode() {
  try {
    const saved = localStorage.getItem('theParkReferralCode') || localStorage.getItem('theParkPartnerCode');
    if (saved) return saved;
  } catch (_) { }
  const defaultRef = 'TPT-REF-8821';
  try { localStorage.setItem('theParkReferralCode', defaultRef); } catch (_) { }
  return defaultRef;
}

function getUnitShareBaseUrl() {
  const isFile = window.location.protocol === 'file:';
  const origin = isFile ? 'https://theparktownhouse.com' : (window.location.origin || 'https://theparktownhouse.com');
  const path = isFile ? '/' : (window.location.pathname || '/');
  return `${origin}${path}`;
}

function getUnitShareLink(unit) {
  const u = unit || currentDetailUnitObj;
  if (!u) return `${getUnitShareBaseUrl()}?page=unit-detail&ref=${encodeURIComponent(getUserReferralCode())}`;
  const params = new URLSearchParams({
    page: 'unit-detail',
    cluster: u.cluster || 'nagoya',
    unit: u.id || '',
    ref: getUserReferralCode()
  });
  return `${getUnitShareBaseUrl()}?${params.toString()}`;
}

function getClaimedReferralsStore() {
  try {
    const raw = localStorage.getItem('theParkClaimedReferrals');
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch (_) {
    return {};
  }
}

function saveClaimedReferral(unitKey, code) {
  const store = getClaimedReferralsStore();
  store[unitKey] = code;
  try { localStorage.setItem('theParkClaimedReferrals', JSON.stringify(store)); } catch (_) { }
}

function getClaimedReferral(unitKey) {
  return getClaimedReferralsStore()[unitKey] || '';
}

function refreshUnitShareSection(unit) {
  const section = document.getElementById('unitShareSection');
  if (!section || !unit) return;
  const unitKey = `${unit.cluster || 'nagoya'}:${unit.id || ''}`;
  const ownRef = getUserReferralCode();

  const linkInput = document.getElementById('unitShareLinkInput');
  if (linkInput) linkInput.value = getUnitShareLink(unit);

  const codeEl = document.getElementById('unitShareRefCode');
  if (codeEl) codeEl.textContent = ownRef;

  const claimInput = document.getElementById('unitClaimRefInput');
  const claimStatus = document.getElementById('unitClaimStatus');
  const claimed = getClaimedReferral(unitKey);

  if (claimInput) {
    let prefill = claimed;
    if (!prefill) {
      const urlRef = new URLSearchParams(window.location.search).get('ref') || '';
      if (urlRef && urlRef !== ownRef) prefill = urlRef;
    }
    claimInput.value = prefill;
  }

  if (claimStatus) {
    if (claimed) {
      claimStatus.textContent = `Kode "${claimed}" terklaim untuk Kavling ${unit.id}.`;
      claimStatus.classList.add('is-claimed');
    } else {
      claimStatus.textContent = 'Belum ada kode referal diklaim untuk unit ini.';
      claimStatus.classList.remove('is-claimed');
    }
  }
}

function copyTextToClipboard(text, successMessage, fallbackLabel) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text)
      .then(() => showAppToast(successMessage))
      .catch(() => showAppToast(`${fallbackLabel}: ${text}`));
  } else {
    showAppToast(`${fallbackLabel}: ${text}`);
  }
}

function copyUnitShareLink() {
  const unit = currentDetailUnitObj;
  if (!unit) return;
  copyTextToClipboard(getUnitShareLink(unit), 'Tautan unit tersalin.', 'Tautan unit');
}

function shareUnitViaWhatsApp() {
  const unit = currentDetailUnitObj;
  if (!unit) return;
  const clusterName = (unit.cluster || 'nagoya').charAt(0).toUpperCase() + (unit.cluster || 'nagoya').slice(1);
  const price = unit.priceMillion ? `Rp ${unit.priceMillion} Juta` : 'Harga sesuai pricelist';
  const msg = encodeURIComponent(
    `Halo, lihat unit The Park Townhouse berikut:\n` +
    `- Klaster ${clusterName} Kavling ${unit.id}\n` +
    `- Tipe ${unit.type || '-'} · LT ${unit.lt || '-'} m²\n` +
    `- Harga ${price}\n\n` +
    `Detail dan denah: ${getUnitShareLink(unit)}\n` +
    `Gunakan kode referal saya *${getUserReferralCode()}* saat konsultasi.`
  );
  window.open(`https://api.whatsapp.com/send?text=${msg}`, '_blank');
}

function shareUnitViaNative() {
  const unit = currentDetailUnitObj;
  if (!unit) return;
  const link = getUnitShareLink(unit);
  if (navigator.share) {
    navigator.share({
      title: `The Park Townhouse · ${unit.id}`,
      text: `Detail unit ${unit.id} dengan kode referal ${getUserReferralCode()}`,
      url: link
    }).catch(() => { });
  } else {
    copyUnitShareLink();
  }
}

function copyUnitReferralCode() {
  copyTextToClipboard(getUserReferralCode(), 'Kode referal tersalin.', 'Kode referal');
}

function shareUnitReferralCodeWA() {
  const unit = currentDetailUnitObj;
  if (!unit) return;
  const msg = encodeURIComponent(
    `Kode referal resmi saya untuk The Park Townhouse: *${getUserReferralCode()}*\n` +
    `Gunakan kode ini saat membeli unit Klaster ${(unit.cluster || 'nagoya')} Kavling ${unit.id}.\n` +
    `Detail unit: ${getUnitShareLink(unit)}`
  );
  window.open(`https://api.whatsapp.com/send?text=${msg}`, '_blank');
}

function resolveReferralUnitContext() {
  const order = typeof getPendingOrder === 'function' ? getPendingOrder() : null;
  if (order && order.unitId) {
    return { cluster: order.cluster || 'nagoya', id: order.unitId };
  }
  if (currentDetailUnitObj && currentDetailUnitObj.id) {
    return { cluster: currentDetailUnitObj.cluster || 'nagoya', id: currentDetailUnitObj.id };
  }
  return null;
}

function refreshPaymentReferralSection(order) {
  const ctx = order && order.unitId
    ? { cluster: order.cluster || 'nagoya', id: order.unitId }
    : resolveReferralUnitContext();
  const claimInput = document.getElementById('unitClaimRefInput');
  const claimStatus = document.getElementById('unitClaimStatus');
  if (!ctx) return;

  const unitKey = `${ctx.cluster}:${ctx.id}`;
  const ownRef = getUserReferralCode();
  const claimed = getClaimedReferral(unitKey);

  if (claimInput) {
    let prefill = claimed;
    if (!prefill) {
      const urlRef = new URLSearchParams(window.location.search).get('ref') || '';
      if (urlRef && urlRef !== ownRef) prefill = urlRef;
    }
    claimInput.value = prefill;
  }

  if (claimStatus) {
    if (claimed) {
      claimStatus.textContent = `Kode "${claimed}" terklaim untuk Kavling ${ctx.id}.`;
      claimStatus.classList.add('is-claimed');
    } else {
      claimStatus.textContent = 'Belum ada kode referal diklaim untuk unit ini.';
      claimStatus.classList.remove('is-claimed');
    }
  }
}

function claimUnitReferralCode() {
  const ctx = resolveReferralUnitContext();
  const input = document.getElementById('unitClaimRefInput');
  const statusEl = document.getElementById('unitClaimStatus');
  if (!ctx || !input) return;

  const code = input.value.trim().toUpperCase();
  const valid = /^[A-Z0-9_-]{3,24}$/.test(code);
  if (!code) {
    showAppToast('Masukkan kode referal terlebih dahulu.');
    input.focus();
    return;
  }
  if (!valid) {
    showAppToast('Format kode referal tidak valid.');
    input.focus();
    return;
  }
  if (code === getUserReferralCode().toUpperCase()) {
    showAppToast('Kode referal Anda sendiri tidak perlu diklaim.');
    return;
  }

  const unitKey = `${ctx.cluster}:${ctx.id}`;
  saveClaimedReferral(unitKey, code);
  input.value = code;
  if (statusEl) {
    statusEl.textContent = `Kode "${code}" terklaim untuk Kavling ${ctx.id}.`;
    statusEl.classList.add('is-claimed');
  }
  showAppToast(`Kode referal ${code} berhasil diklaim.`);
}

function openGlobalShareModal(pageName = 'beranda') {
  currentSharePageContext = pageName;
  const refCode = getUserReferralCode();

  const codeEl = document.getElementById('globalReferralCode');
  if (codeEl) codeEl.textContent = refCode;

  const linkInput = document.getElementById('sharePageLinkInput');
  if (linkInput) {
    const origin = window.location.origin || 'https://theparktownhouse.com';
    const path = window.location.pathname || '/';
    linkInput.value = `${origin}${path}?page=${pageName}&ref=${refCode}`;
  }

  const modal = document.getElementById('globalShareModal');
  if (modal) modal.style.display = 'flex';
}

function closeGlobalShareModal(e) {
  if (e && e.target !== e.currentTarget) return;
  const modal = document.getElementById('globalShareModal');
  if (modal) modal.style.display = 'none';
}

function copyReferralCode() {
  const refCode = getUserReferralCode();
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(refCode).then(() => {
      const btn = document.getElementById('copyRefCodeBtn');
      if (btn) {
        const orig = btn.textContent;
        btn.textContent = 'Tersalin!';
        btn.style.background = '#25D366';
        btn.style.color = '#07120e';
        setTimeout(() => {
          btn.textContent = orig;
          btn.style.background = '';
          btn.style.color = '';
        }, 2000);
      }
    }).catch(() => {
      alert(`Kode Referral Anda: ${refCode}`);
    });
  } else {
    alert(`Kode Referral Anda: ${refCode}`);
  }
}

function copySharePageLink() {
  const linkInput = document.getElementById('sharePageLinkInput');
  const link = linkInput ? linkInput.value : window.location.href;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(link).then(() => {
      const btn = document.getElementById('copyShareLinkBtn');
      if (btn) {
        const orig = btn.textContent;
        btn.textContent = 'Tersalin!';
        btn.style.background = '#25D366';
        btn.style.color = '#07120e';
        setTimeout(() => {
          btn.textContent = orig;
          btn.style.background = '';
          btn.style.color = '';
        }, 2000);
      }
    }).catch(() => {
      alert(`Tautan Referral Anda: ${link}`);
    });
  } else {
    alert(`Tautan Referral Anda: ${link}`);
  }
}

function shareViaWhatsApp() {
  const refCode = getUserReferralCode();
  const linkInput = document.getElementById('sharePageLinkInput');
  const link = linkInput ? linkInput.value : window.location.href;
  const pageTitles = {
    'beranda': 'The Park Townhouse Sukoharjo - Hunian 2 Lantai',
    'surat-cinta': '11 Nilai Kehidupan di The Park Townhouse',
    'site-plan': 'Site Plan & Kavling Pilihan The Park Townhouse',
    'fasilitas': 'Fasilitas & Clubhouse The Park Townhouse',
    'unit-detail': 'Detail Unit & Spesifikasi The Park Townhouse',
    'kemitraan': 'Program Kemitraan Developer Sales OS The Park Townhouse'
  };
  const title = pageTitles[currentSharePageContext] || 'The Park Townhouse Sukoharjo';
  const msg = encodeURIComponent(`Halo, lihat hunian istimewa *${title}*!
Setiap unit dilengkapi Kamar Mandi Basah & Kering dan Akses Boulevard Utama.

Gunakan kode referal resmi saya *${refCode}* untuk mendapatkan penawaran perdana:
${link}`);
  window.open(`https://api.whatsapp.com/send?text=${msg}`, '_blank');
}

function shareViaNativeAPI() {
  const refCode = getUserReferralCode();
  const linkInput = document.getElementById('sharePageLinkInput');
  const link = linkInput ? linkInput.value : window.location.href;
  if (navigator.share) {
    navigator.share({
      title: 'The Park Townhouse Sukoharjo',
      text: `Jelajahi The Park Townhouse Sukoharjo dengan kode referral: ${refCode}`,
      url: link
    }).catch(() => { });
  } else {
    copySharePageLink();
  }
}

function sendSavedConfigToWA() {
  const unit = HOUSE_UNITS[selectedUnitKey] || HOUSE_UNITS.nagoya;
  const lot = selectedLotId || 'B.04';
  const price = document.getElementById('calcPriceText') ? document.getElementById('calcPriceText').textContent : 'Rp 650 Juta';
  const scheme = currentPaymentScheme === 'cash_tempo' ? `Pay Later ${selectedTempoTenor} Bln` : currentPaymentScheme === 'kpr' ? 'KPR Bank' : 'Cash Keras';

  const text = encodeURIComponent(
    `Halo Tim The Park Townhouse Sukoharjo,\n\nSaya telah mengonfigurasi pilihan rumah idaman saya di website:\n- Klaster: ${unit.name}\n- Kavling: ${lot}\n- Estimasi Harga: ${price}\n- Skema Pembayaran: ${scheme}\n\nSaya ingin berkonsultasi lebih lanjut dan menjadwalkan kunjungan lokasi ke Marketing Gallery. Terima kasih.`
  );
  window.open(`https://wa.me/62882007392379?text=${text}`, '_blank');
}

function setLightingMood(mood, btnEl) {
  const container = document.getElementById('landingPageView');
  if (container) {
    container.setAttribute('data-lighting-mood', mood);
  }
  document.querySelectorAll('.lighting-pill-btn').forEach(btn => btn.classList.remove('is-active'));
  if (btnEl) btnEl.classList.add('is-active');
}

function openFasilitasDetail(slug, options) {
  const opts = options || {};
  const panelFasilitas = document.getElementById('panelFasilitas');
  if (!panelFasilitas || panelFasilitas.style.display === 'none') {
    switchLandingTab('Fasilitas');
  } else if (!opts.skipLoader) {
    playPageLoader();
  }

  const mainHub = document.getElementById('fasilitasMainHub');
  const allSubpages = document.querySelectorAll('.fasilitas-subpage');

  if (mainHub) mainHub.style.setProperty('display', 'none', 'important');
  allSubpages.forEach(sub => sub.style.setProperty('display', 'none', 'important'));

  const target = document.getElementById(`fasilitasDetail_${slug}`);
  if (target) {
    target.style.setProperty('display', 'flex', 'important');
    saveFasilitasViewSnapshot(slug);
  }

  document.querySelectorAll('.f-sub-pill').forEach(btn => {
    btn.classList.toggle('is-active', !!(btn.getAttribute('onclick') && btn.getAttribute('onclick').includes(slug)));
  });

  const scrollContainer = document.getElementById('landingScrollContent');
  if (scrollContainer) scrollContainer.scrollTo({ top: 0, behavior: 'smooth' });
}

function closeFasilitasDetail() {
  playPageLoader();
  const mainHub = document.getElementById('fasilitasMainHub');
  const allSubpages = document.querySelectorAll('.fasilitas-subpage');

  allSubpages.forEach(sub => sub.style.setProperty('display', 'none', 'important'));
  if (mainHub) mainHub.style.setProperty('display', 'block', 'important');

  const panelFasilitas = document.getElementById('panelFasilitas');
  if (panelFasilitas && panelFasilitas.style.display === 'none') {
    panelFasilitas.style.setProperty('display', 'flex', 'important');
    panelFasilitas.classList.add('is-active');
  }

  const scrollContainer = document.getElementById('landingScrollContent');
  if (scrollContainer) scrollContainer.scrollTo({ top: 0, behavior: 'smooth' });
}

function switchHospSimType(type) {
  const is80 = type === 't80';
  const tab60 = document.getElementById('hospSimTab60');
  const tab80 = document.getElementById('hospSimTab80');

  if (tab60 && tab80) {
    tab60.classList.toggle('is-active', !is80);
    tab80.classList.toggle('is-active', is80);
  }

  const unitPrice = document.getElementById('hospSimUnitPrice');
  const rentPerMonth = document.getElementById('hospSimRentMonth');
  const roiTotal = document.getElementById('hospSimRoiTotal');
  const roiYear = document.getElementById('hospSimRoiYear');
  const rentYield = document.getElementById('hospSimRentYield');
  const totalProfit = document.getElementById('hospSimTotalProfit');
  const profitBreakdown = document.getElementById('hospSimProfitBreakdown');

  if (is80) {
    if (unitPrice) unitPrice.textContent = 'Rp 782.000.000';
    if (rentPerMonth) rentPerMonth.textContent = 'Rp 4.500.000';
    if (roiTotal) roiTotal.textContent = '115%';
    if (roiYear) roiYear.textContent = '23.0%';
    if (rentYield) rentYield.textContent = '6.9%';
    if (totalProfit) totalProfit.textContent = 'Rp 899.300.000';
    if (profitBreakdown) profitBreakdown.textContent = 'Sewa Rp 270.000.000 + Capital Gain +Rp 629.300.000';
  } else {
    if (unitPrice) unitPrice.textContent = 'Rp 650.000.000';
    if (rentPerMonth) rentPerMonth.textContent = 'Rp 3.000.000';
    if (roiTotal) roiTotal.textContent = '111%';
    if (roiYear) roiYear.textContent = '22.2%';
    if (rentYield) rentYield.textContent = '7.2%';
    if (totalProfit) totalProfit.textContent = 'Rp 553.709.065';
    if (profitBreakdown) profitBreakdown.textContent = 'Sewa Rp 180.000.000 + Capital Gain +Rp 373.709.065';
  }
}

function scrollToHospCalc() {
  const calcEl = document.getElementById('hospSimSection');
  if (calcEl) {
    calcEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function closeQuickModal() {
  document.getElementById('modalBackdrop').classList.remove('is-open');
}

/* --------------------------------------------------------------------------
   LEAFLET RADIUS ANALYZER & INTERACTIVE MAP ENGINE
   -------------------------------------------------------------------------- */
const SUKOHARJO_CENTER = [-7.6715895814403015, 110.84084957114858];

const MAP_FACILITIES = [
  {
    id: 'rsud',
    name: 'RSUD Ir. Soekarno',
    short: 'RSUD',
    category: 'KESEHATAN',
    latLng: [-7.6845, 110.8385],
    distance: 2.1,
    duration: '6 mnt berkendara',
    iconType: 'hospital',
    desc: 'Rumah sakit umum daerah tipe B rujukan utama dengan fasilitas IGD 24 jam dan poliklinik spesialis lengkap.',
    sellingPoint: 'Jaminan penanganan medis darurat dan fasilitas kesehatan terdekat dalam hitungan menit.'
  },
  {
    id: 'sman1',
    name: 'SMA Negeri 1 Sukoharjo',
    short: 'SMAN 1',
    category: 'PENDIDIKAN',
    latLng: [-7.6865, 110.8395],
    distance: 2.5,
    duration: '5 mnt berkendara',
    iconType: 'school',
    desc: 'Sekolah menengah atas negeri unggulan terfavorit dengan akreditasi A dan fasilitas belajar modern.',
    sellingPoint: 'Pendidikan anak dekat dari rumah tanpa kelelahan jarak tempuh harian.'
  },
  {
    id: 'alun-alun',
    name: 'Alun-Alun Satya Negara',
    short: 'Alun-Alun',
    category: 'PEMERINTAHAN',
    latLng: [-7.6890, 110.8380],
    distance: 3.2,
    duration: '8 mnt berkendara',
    iconType: 'government',
    desc: 'Pusat ruang terbuka publik, area olahraga pagi, kuliner malam, sekaligus kompleks Pemkab Sukoharjo.',
    sellingPoint: 'Dekat pusat layanan sipil daerah & ruang rekreasi keluarga akhir pekan.'
  },
  {
    id: 'stasiun',
    name: 'Stasiun Sukoharjo',
    short: 'Stasiun',
    category: 'TRANSPORTASI',
    latLng: [-7.6915, 110.8415],
    distance: 2.8,
    duration: '7 mnt berkendara',
    iconType: 'train',
    desc: 'Stasiun kereta api aktif melayani komuter rute Solo-Wonogiri dengan akses bebas macet ke pusat Solo.',
    sellingPoint: 'Alternatif mobilitas publik terpadu dan ramah lingkungan untuk aktivitas harian.'
  },
  {
    id: 'rs-indriati',
    name: 'RS Indriati Solo Baru',
    short: 'RS Indriati',
    category: 'KESEHATAN',
    latLng: [-7.6045, 110.8172],
    distance: 5.8,
    duration: '12 mnt berkendara',
    iconType: 'hospital',
    desc: 'Rumah sakit swasta rujukan modern dengan sentra onkologi, bedah saraf, dan fasilitas rawat inap eksekutif.',
    sellingPoint: 'Pilihan rumah sakit premium berstandar internasional dalam jangkauan cepat kawasan Solo Baru.'
  },
  {
    id: 'pakuwon',
    name: 'Pakuwon Mall Solo Baru',
    short: 'Pakuwon Mall',
    category: 'PERBELANJAAN',
    latLng: [-7.5995, 110.8160],
    distance: 6.5,
    duration: '14 mnt berkendara',
    iconType: 'market',
    desc: 'Pusat perbelanjaan dan lifestyle megah Solo Baru dengan bioskop XXI, resto internasional, dan ritel terlengkap.',
    sellingPoint: 'Destinasi hiburan, belanja keluarga, dan kuliner modern akhir pekan hanya belasan menit.'
  }
];

const MAP_EXTRA_SPOTS = [
  {
    id: 'gelora',
    name: 'Gelora Merdeka & Lapangan Tenis',
    short: 'Gelora & Tenis',
    category: 'OLAHRAGA & REKREASI',
    latLng: [-7.6855, 110.8455],
    distance: 1.2,
    duration: '2 mnt berkendara',
    iconType: 'sports',
    desc: 'Kompleks gelanggang olahraga outdoor terawat, lapangan tenis aktif, dan jogging track komunitas.',
    sellingPoint: 'Kebugaran dan gaya hidup aktif seluruh anggota keluarga hanya sepelemparan batu dari hunian.'
  },
  {
    id: 'sudirman',
    name: 'Jl. Jendral Sudirman Sukoharjo',
    short: 'Jl. Sudirman',
    category: 'AKSES UTAMA',
    latLng: [-7.6795, 110.8410],
    distance: 0.8,
    duration: '1 mnt berkendara',
    iconType: 'cluster',
    desc: 'Boulevard utama kota yang menyatukan perkantoran perbankan, sentra niaga, dan pusat kota Sukoharjo.',
    sellingPoint: 'Konektivitas jalan utama terdepan: keluar cluster langsung terhubung jalan protokol.'
  }
];

const MAP_CLUSTERS = [
  {
    id: 'nagoya',
    name: 'Nagoya Diamond',
    short: 'Nagoya',
    tag: 'Diamond',
    category: 'KLASTER THE PARK',
    latLng: [-7.6738726546957565, 110.84397833605674],
    distance: 0.0,
    duration: 'Titik Hunian Utama',
    iconType: 'cluster',
    desc: 'Tipe 2 lantai berkonsep Modern Japandi dengan inner courtyard privat, garasi dalam, dan fasad berkarakter.',
    sellingPoint: 'Cluster dengan privasi tenang di jantung kawasan The Park Townhouse Sukoharjo.'
  },
  {
    id: 'osaka',
    name: 'Osaka Gold',
    short: 'Osaka',
    tag: 'Gold',
    category: 'KLASTER THE PARK',
    latLng: [-7.670296745443235, 110.83933117795694],
    distance: 0.1,
    duration: 'Titik Hunian Utama',
    iconType: 'cluster',
    desc: 'Tipe 2 lantai efisien dan elegan, memaksimalkan pencahayaan alami dan sirkulasi angin silang yang sejuk.',
    sellingPoint: 'Pilihan favorit keluarga modern yang mengutamakan fungsi, estetika, dan ketenangan hidup.'
  },
  {
    id: 'tokyo',
    name: 'Tokyo Emerald',
    short: 'Tokyo',
    tag: 'Emerald',
    category: 'KLASTER THE PARK',
    latLng: [-7.670599344181913, 110.83923919943206],
    distance: 0.1,
    duration: 'Titik Hunian Utama',
    iconType: 'cluster',
    desc: 'Tipe 2 lantai kontemporer dengan perpaduan elemen kayu alami, balkon lantai atas, dan tata ruang lapang.',
    sellingPoint: 'Kombinasi sempurna kenyamanan resort privat dan kemudahan akses ke seluruh fasilitas kota.'
  }
];

let parkMap = null;
let modalMap = null;
let currentSearchRadius = 5000;
let activeClusterFocus = 'all';
let mapCircleLayers = [];
let modalCircleLayers = [];
let parkFacilityMarkersList = [];
let parkClusterMarkersList = [];
let berandaCircleLayers = [];
let berandaFacilityMarkersList = [];
let berandaClusterMarkersList = [];

function getCategoryIconSvg(iconType) {
  switch (iconType) {
    case 'government':
      return `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"><line x1="3" y1="22" x2="21" y2="22"/><line x1="6" y1="18" x2="6" y2="11"/><line x1="10" y1="18" x2="10" y2="11"/><line x1="14" y1="18" x2="14" y2="11"/><line x1="18" y1="18" x2="18" y2="11"/><polygon points="12 2 20 7 4 7"/></svg>`;
    case 'hospital':
      return `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/></svg>`;
    case 'school':
      return `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 3 3 5 6 5s6-2 6-5v-5"/></svg>`;
    case 'train':
      return `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="3" width="16" height="16" rx="3"/><path d="M4 11h16M12 3v8M8 19l-2 3M16 19l2 3M9 15h.01M15 15h.01"/></svg>`;
    case 'sports':
      return `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><path d="M12 2a15 15 0 0 1 0 20M2 12a15 15 0 0 1 20 0"/></svg>`;
    case 'market':
      return `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>`;
    case 'mosque':
      return `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3c-2.5 2-4 4.2-4 6.5V11h8V9.5C16 7.2 14.5 5 12 3z"/><path d="M5 11v9h14v-9"/><path d="M10 20v-4h4v4"/></svg>`;
    case 'park':
      return `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l5 7h-3l4 6H6l4-6H7l5-7z"/><line x1="12" y1="16" x2="12" y2="21"/></svg>`;
    case 'cluster':
    default:
      return `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`;
  }
}

const BASE_TILE_URL = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}';
const BASE_TILE_ATTRIBUTION = 'Tiles &copy; Esri';
const FALLBACK_TILE_URL = 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}';
const FALLBACK_TILE_ATTRIBUTION = 'Map data &copy; Google';

function addBaseTileLayer(map) {
  const layer = L.tileLayer(BASE_TILE_URL, {
    maxNativeZoom: 18,
    maxZoom: 19,
    attribution: BASE_TILE_ATTRIBUTION
  }).addTo(map);
  let tileErrorCount = 0;
  let fallbackApplied = false;
  layer.on('tileerror', () => {
    tileErrorCount += 1;
    if (fallbackApplied || tileErrorCount < 6) return;
    fallbackApplied = true;
    map.removeLayer(layer);
    L.tileLayer(FALLBACK_TILE_URL, {
      maxZoom: 20,
      attribution: FALLBACK_TILE_ATTRIBUTION
    }).addTo(map);
  });
  return layer;
}

function setupLeafletMap(containerId, isModal, isBeranda = false) {
  if (typeof L === 'undefined') return null;
  const container = document.getElementById(containerId);
  if (!container) return null;

  const map = L.map(containerId, {
    center: SUKOHARJO_CENTER,
    zoom: isModal ? 14.2 : 14.5,
    scrollWheelZoom: true,
    zoomControl: true,
    attributionControl: true
  });

  addBaseTileLayer(map);

  // Concentric Group Circles (Circle 1 - 3 based on region distance)
  const circle3 = L.circle(SUKOHARJO_CENTER, {
    radius: 4500,
    color: '#1d5138',
    weight: 2,
    dashArray: '8, 6',
    fillColor: '#80cbc4',
    fillOpacity: 0.08
  }).addTo(map)
    .bindTooltip('<b>Circle 3 · Radius Regional (4.5 km)</b><br>Sentra Solo Baru, Stasiun & Tol', { permanent: false, direction: 'top' });

  const circle2 = L.circle(SUKOHARJO_CENTER, {
    radius: 2500,
    color: '#2e7d32',
    weight: 2,
    fillColor: '#a5d6a7',
    fillOpacity: 0.12
  }).addTo(map)
    .bindTooltip('<b>Circle 2 · Radius Urban (2.5 km)</b><br>Pusat Pemerintahan, RSUD & Pendidikan', { permanent: false, direction: 'top' });

  const circle1 = L.circle(SUKOHARJO_CENTER, {
    radius: 1000,
    color: '#b48a3c',
    weight: 2,
    dashArray: '5, 5',
    fillColor: '#dfb96d',
    fillOpacity: 0.16
  }).addTo(map)
    .bindTooltip('<b>Circle 1 · Radius Inti (1.0 km)</b><br>Jalan Kaki & Aktivitas Harian', { permanent: false, direction: 'top' });

  if (isModal) {
    modalCircleLayers = [circle3, circle2, circle1];
  } else if (!isBeranda) {
    mapCircleLayers = [circle3, circle2, circle1];
  } else {
    berandaCircleLayers = [circle3, circle2, circle1];
  }

  const centerHomeIcon = L.divIcon({
    className: '',
    html: `<div class="center-home-divicon" title="The Park Townhouse"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg></div>`,
    iconSize: [36, 36],
    iconAnchor: [18, 18]
  });

  const centerMarker = L.marker(SUKOHARJO_CENTER, { icon: centerHomeIcon });
  centerMarker.on('click', () => {
    openLocationCard({
      name: 'THE PARK TOWNHOUSE',
      category: 'KAWASAN HUNIAN',
      duration: 'Pusat Kawasan',
      distance: 0,
      iconType: 'cluster',
      desc: 'Kawasan townhouse 2 lantai bergaya modern Japandi di lokasi paling strategis Sukoharjo, dilengkapi fasilitas one gate system dan keamanan 24 jam.',
      sellingPoint: 'Akses cepat ke seluruh sentra kota, tetap tenang dan asri untuk pulang.'
    }, isModal, isBeranda);
  });

  const clusterIcon = (name) => L.divIcon({
    className: '',
    html: `<div class="cluster-pill-divicon"><span class="cluster-pill-dot"></span><span>${name}</span></div>`,
    iconSize: [88, 26],
    iconAnchor: [44, 13]
  });

  if (isBeranda) {
    berandaClusterMarkersList = [];
  } else if (!isModal) {
    parkClusterMarkersList = [];
  }

  // Beranda uses one clustered layer for the estate pin and every POI, so the
  // three cluster labels do not stack on the same coordinate. The Ruang maps
  // keep the labelled cluster pills because they have room around the estate.
  if (!isBeranda) {
    MAP_CLUSTERS.forEach((c) => {
      const marker = L.marker(c.latLng, { icon: clusterIcon(c.short) }).addTo(map);
      marker.on('click', () => {
        openLocationCard(c, isModal, isBeranda);
        map.panTo(c.latLng, { animate: true, duration: 0.5 });
      });
      if (!isModal) {
        parkClusterMarkersList.push({ marker, data: c });
      }
    });
  }

  const facilityIcon = (item) => L.divIcon({
    className: '',
    html: `<div class="facility-pin-divicon" data-id="${item.id}" title="${item.name}">${getCategoryIconSvg(item.iconType)}<span>${item.short}</span></div>`,
    iconSize: [90, 26],
    iconAnchor: [45, 13]
  });

  // Nearby pins sit close together. Clustering keeps the map readable at every zoom,
  // and spiderfy separates pins that share the same coordinate at max zoom.
  const facilityCluster = typeof L.markerClusterGroup === 'function'
    ? L.markerClusterGroup({
      maxClusterRadius: 95,
      showCoverageOnHover: false,
      spiderfyOnMaxZoom: true,
      spiderfyDistanceMultiplier: 1.8,
      zoomToBoundsOnClick: true,
      animate: true,
      iconCreateFunction: (cluster) => {
        const count = cluster.getChildCount();
        const size = count >= 10 ? 38 : 32;
        return L.divIcon({
          className: '',
          html: `<div class="map-cluster-badge">${count}</div>`,
          iconSize: [size, size],
          iconAnchor: [size / 2, size / 2]
        });
      }
    })
    : null;

  if (facilityCluster) {
    facilityCluster.addTo(map);
  }

  if (isBeranda && facilityCluster) {
    centerMarker._tptClusterGroup = facilityCluster;
    facilityCluster.addLayer(centerMarker);
  } else {
    centerMarker.addTo(map);
  }

  const addFacilityMarker = (marker) => {
    if (facilityCluster) {
      marker._tptClusterGroup = facilityCluster;
      facilityCluster.addLayer(marker);
    } else {
      marker.addTo(map);
    }
    return marker;
  };

  if (!isModal && !isBeranda) {
    parkFacilityMarkersList = [];
  } else if (isBeranda) {
    berandaFacilityMarkersList = [];
  }

  const sourceFacilities = (!isModal && typeof NEARBY_17_LOCATIONS !== 'undefined') ? NEARBY_17_LOCATIONS : MAP_FACILITIES;
  sourceFacilities.forEach((f) => {
    const marker = addFacilityMarker(L.marker(f.latLng, { icon: facilityIcon(f) }));
    marker.on('click', () => {
      openFacilityDetail(f.id, null, isBeranda);
    });
    if (!isModal && !isBeranda) {
      parkFacilityMarkersList.push({ marker, data: f });
    } else if (isBeranda) {
      berandaFacilityMarkersList.push({ marker, data: f });
    }
  });

  MAP_EXTRA_SPOTS.forEach((s) => {
    const marker = addFacilityMarker(L.marker(s.latLng, { icon: facilityIcon(s) }));
    marker.on('click', () => {
      openFacilityDetail(s.id, null, isBeranda);
    });
    if (!isModal && !isBeranda) {
      parkFacilityMarkersList.push({ marker, data: s });
    } else if (isBeranda) {
      berandaFacilityMarkersList.push({ marker, data: s });
    }
  });

  map.on('click', (e) => {
    if (e.originalEvent && e.originalEvent.target && e.originalEvent.target.closest('.leaflet-marker-icon')) return;
    if (isModal) {
      closeModalLocationCard();
    } else {
      closeLocationCard(false, isBeranda);
    }
  });

  return map;
}

function openSiteplanFromClusterMap(clusterId) {
  const clusterKey = (clusterId || 'nagoya').toLowerCase();

  // 1. Switch to Site Plan Tab
  switchLandingTab('SitePlan');
  switchLandingSiteplan(clusterKey);
  if (typeof renderSitePlan === 'function') {
    renderSitePlan(clusterKey);
  }

  // 2. Sync Site Plan Package Banner with the selected package (hidden if none)
  updateSiteplanPackageBanner(currentSelectedPackageTier);
}

function getBerandaMaxRadiusKm(radVal) {
  if (radVal === '1' || radVal === '1000') return 1.0;
  if (radVal === '2' || radVal === '2500') return 2.5;
  if (radVal === '3' || radVal === '4500') return 4.5;
  if (radVal === '10000') return 10.0;
  return 999;
}

function normalizeRadiusKey(radVal) {
  if (radVal === '1' || radVal === '1000') return '1';
  if (radVal === '2' || radVal === '2500') return '2';
  if (radVal === '3' || radVal === '4500') return '3';
  return 'all';
}

function mapSelectToNearbySlug(facVal) {
  if (facVal === 'edukasi' || facVal === 'PENDIDIKAN') return 'pendidikan';
  if (facVal === 'kesehatan' || facVal === 'KESEHATAN') return 'kesehatan';
  if (facVal === 'pemerintahan' || facVal === 'PEMERINTAHAN') return 'pemerintahan';
  if (facVal === 'transportasi' || facVal === 'TRANSPORTASI') return 'transportasi';
  if (facVal === 'belanja' || facVal === 'PERBELANJAAN' || facVal === 'BELANJA') return 'belanja';
  if (facVal === 'olahraga' || facVal === 'OLAHRAGA & REKREASI') return 'olahraga';
  if (facVal === 'ibadah' || facVal === 'IBADAH') return 'ibadah';
  if (facVal === 'rekreasi' || facVal === 'REKREASI') return 'rekreasi';
  if (facVal === 'internal' || facVal === 'AKSES UTAMA') return 'internal';
  return 'all';
}

function setMapMarkerVisible(map, marker, visible) {
  if (!map || !marker) return;
  const layer = marker._tptClusterGroup || map;
  const present = layer.hasLayer(marker);
  if (visible && !present) {
    layer.addLayer(marker);
  } else if (!visible && present) {
    layer.removeLayer(marker);
  }
}

function filterLeafletMapLayers(map, facilityMarkers, clusterMarkers, circleLayers, radVal, facVal) {
  if (!map) return;
  const maxDist = getBerandaMaxRadiusKm(radVal);
  const targetSlug = mapSelectToNearbySlug(facVal);

  if (facilityMarkers && facilityMarkers.length > 0) {
    facilityMarkers.forEach(item => {
      const distMatch = radVal === 'all' || item.data.distance <= maxDist;
      const itemSlug = item.data.catSlug ? item.data.catSlug.toLowerCase() : mapSelectToNearbySlug(item.data.category);
      let catMatch = targetSlug === 'all';
      if (!catMatch) {
        if (targetSlug === 'internal') {
          catMatch = (item.data.category === 'AKSES UTAMA' || item.data.iconType === 'cluster');
        } else {
          catMatch = (itemSlug === targetSlug);
        }
      }

      setMapMarkerVisible(map, item.marker, distMatch && catMatch);
    });
  }

  if (clusterMarkers && clusterMarkers.length > 0) {
    clusterMarkers.forEach(item => {
      const catMatch = (facVal === 'all' || facVal === 'internal');
      if (catMatch) {
        if (!map.hasLayer(item.marker)) map.addLayer(item.marker);
      } else if (map.hasLayer(item.marker)) {
        map.removeLayer(item.marker);
      }
    });
  }

  const rKey = normalizeRadiusKey(radVal);
  if (circleLayers && circleLayers.length > 0) {
    if (rKey === '1') {
      map.flyTo(SUKOHARJO_CENTER, 15.2, { animate: true, duration: 0.6 });
      if (circleLayers[2] && !map.hasLayer(circleLayers[2])) map.addLayer(circleLayers[2]);
    } else if (rKey === '2') {
      map.flyTo(SUKOHARJO_CENTER, 14.3, { animate: true, duration: 0.6 });
      if (circleLayers[1] && !map.hasLayer(circleLayers[1])) map.addLayer(circleLayers[1]);
    } else if (rKey === '3') {
      map.flyTo(SUKOHARJO_CENTER, 13.2, { animate: true, duration: 0.6 });
      if (circleLayers[0] && !map.hasLayer(circleLayers[0])) map.addLayer(circleLayers[0]);
    } else {
      map.flyTo(SUKOHARJO_CENTER, 14.2, { animate: true, duration: 0.6 });
      circleLayers.forEach(c => {
        if (c && !map.hasLayer(c)) map.addLayer(c);
      });
    }
  }
}

function applyBerandaMapFilters() {
  const radSelect = document.getElementById('berandaMapRadiusSelect');
  const facSelect = document.getElementById('berandaMapFacilitySelect');
  const radVal = radSelect ? radSelect.value : 'all';
  const facVal = facSelect ? facSelect.value : 'all';
  const targetSlug = mapSelectToNearbySlug(facVal);

  activeNearbyCategoryFilter = targetSlug;
  syncNearbyChipsAndList('beranda', targetSlug, radVal);

  filterLeafletMapLayers(
    berandaLeafletMapInstance,
    berandaFacilityMarkersList,
    berandaClusterMarkersList,
    berandaCircleLayers,
    radVal,
    facVal
  );
}

function handleMapRadiusFilter(radiusVal) {
  if (!parkMap) return;
  const radSelect = document.getElementById('mapRadiusSelect');
  const facSelect = document.getElementById('mapFacilitySelect');
  if (radSelect && radSelect.value !== radiusVal) radSelect.value = radiusVal;
  const facVal = facSelect ? facSelect.value : 'all';
  syncNearbyChipsAndList('room3', mapSelectToNearbySlug(facVal), radiusVal);
  filterLeafletMapLayers(parkMap, parkFacilityMarkersList, parkClusterMarkersList, mapCircleLayers, radiusVal, facVal);
}

function handleMapFacilityFilter(catVal) {
  if (!parkMap || !parkFacilityMarkersList) return;
  const radSelect = document.getElementById('mapRadiusSelect');
  const facSelect = document.getElementById('mapFacilitySelect');
  if (facSelect && facSelect.value !== catVal) facSelect.value = catVal;
  const radVal = radSelect ? radSelect.value : 'all';
  syncNearbyChipsAndList('room3', mapSelectToNearbySlug(catVal), radVal);
  filterLeafletMapLayers(parkMap, parkFacilityMarkersList, parkClusterMarkersList, mapCircleLayers, radVal, catVal);
}

function setSearchRadius(radiusMeters, btnEl) {
  currentSearchRadius = radiusMeters;
  const label = radiusMeters >= 1000 ? `${radiusMeters / 1000} km` : `${radiusMeters} m`;

  const badge1 = document.getElementById('activeRadiusBadge');
  const badge2 = document.getElementById('modalActiveRadiusBadge');
  if (badge1) badge1.textContent = label;
  if (badge2) badge2.textContent = label;

  document.querySelectorAll('.radius-btn').forEach((b) => {
    b.classList.toggle('is-active', parseInt(b.dataset.radius, 10) === radiusMeters);
  });

  [mapCircleLayers, modalCircleLayers].forEach((layers) => {
    if (layers && layers.length > 0) {
      layers[0].setRadius(radiusMeters);
      layers[1].setRadius(Math.min(radiusMeters * 0.25, 1200));
    }
  });

  updateFacilitiesCount();
  renderFacilityItems();

  const zoomMap = { 500: 16, 1000: 15, 3000: 14, 5000: 13.5, 10000: 12, 25000: 10.5 };
  if (parkMap) {
    parkMap.setView(SUKOHARJO_CENTER, zoomMap[radiusMeters] || 13.5, { animate: true });
  }
  if (modalMap) {
    modalMap.setView(SUKOHARJO_CENTER, zoomMap[radiusMeters] || 13.5, { animate: true });
  }
}

function updateFacilitiesCount() {
  const radiusKm = currentSearchRadius / 1000;
  const count = MAP_FACILITIES.filter((f) => f.distance <= radiusKm).length;
  const text = `${count} dari ${MAP_FACILITIES.length} fasilitas`;

  const h1 = document.getElementById('facilitiesCountHeading');
  const h2 = document.getElementById('modalFacilitiesCountHeading');
  if (h1) h1.textContent = text;
  if (h2) h2.textContent = text;
}

function focusCluster(clusterKey, btnEl) {
  activeClusterFocus = clusterKey;
  document.querySelectorAll('.cluster-btn').forEach((b) => {
    b.classList.toggle('is-active', b.dataset.cluster === clusterKey);
  });

  const isModalOpen = document.getElementById('radiusAnalysisModal') &&
    document.getElementById('radiusAnalysisModal').classList.contains('is-open');
  const targetMap = isModalOpen && modalMap ? modalMap : parkMap;

  if (clusterKey === 'all') {
    if (targetMap) targetMap.setView(SUKOHARJO_CENTER, 14, { animate: true });
    return;
  }

  const cluster = MAP_CLUSTERS.find((c) => c.id === clusterKey);
  if (cluster && targetMap) {
    targetMap.setView(cluster.latLng, 16, { animate: true });
    openLocationCard(cluster, isModalOpen);
  }
}

function openLocationCard(item, isModal = false, isBeranda = false) {
  let cardId = 'mapLocationCard';
  let prefix = 'mapCard';
  if (isBeranda) {
    cardId = 'berandaLocationCard';
    prefix = 'berandaCard';
  } else if (isModal) {
    cardId = 'modalLocationCard';
    prefix = 'modalCard';
  }
  const card = document.getElementById(cardId);
  if (!card) return;

  const categoryEl = document.getElementById(`${prefix}Category`);
  const distTextEl = document.getElementById(`${prefix}DistanceText`);
  const iconBadgeEl = document.getElementById(`${prefix}IconBadge`);
  const titleEl = document.getElementById(`${prefix}Title`);
  const descEl = document.getElementById(`${prefix}Desc`);
  const sellingTextEl = document.getElementById(`${prefix}SellingPointText`);

  if (categoryEl) categoryEl.textContent = item.category || 'FASILITAS';
  if (distTextEl) {
    distTextEl.textContent = item.dualDist ? item.dualDist : (item.distance > 0 ? `~${item.distance} km · ${item.duration}` : item.duration);
  }
  if (iconBadgeEl) iconBadgeEl.innerHTML = getCategoryIconSvg(item.iconType);
  if (titleEl) titleEl.textContent = item.name;
  if (descEl) descEl.textContent = item.desc;
  if (sellingTextEl) {
    sellingTextEl.innerHTML = `<strong>Nilai jual:</strong> ${item.sellingPoint}`;
  }

  const ctaBtn = card.querySelector('.map-card-siteplan-cta');
  if (item.id === 'nagoya' || item.id === 'osaka' || item.id === 'tokyo') {
    if (!ctaBtn) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-primary-forest map-card-siteplan-cta';
      btn.style.cssText = 'width: 100%; margin-top: 10px; height: 36px; min-height: 36px; font-size: 11px; display: flex; align-items: center; justify-content: center;';
      btn.innerHTML = `<span>Buka Master Site Plan Klaster ${item.short}</span>`;
      btn.onclick = () => {
        closeLocationCard(isModal, isBeranda);
        openSiteplanFromClusterMap(item.id);
      };
      card.appendChild(btn);
    } else {
      ctaBtn.style.display = 'flex';
      ctaBtn.innerHTML = `<span>Buka Master Site Plan Klaster ${item.short}</span>`;
      ctaBtn.onclick = () => {
        closeLocationCard(isModal, isBeranda);
        openSiteplanFromClusterMap(item.id);
      };
    }
  } else if (ctaBtn) {
    ctaBtn.style.display = 'none';
  }

  card.classList.add('is-visible');
  card.setAttribute('aria-hidden', 'false');
}

function closeLocationCard(isModal = false, isBeranda = false) {
  const cardId = isBeranda ? 'berandaLocationCard' : (isModal ? 'modalLocationCard' : 'mapLocationCard');
  const card = document.getElementById(cardId);
  if (card) {
    card.classList.remove('is-visible');
    card.setAttribute('aria-hidden', 'true');
  }
  const chipsContainerId = isBeranda ? 'berandaDistanceChipsContainer' : 'distanceChipsContainer';
  const chipsContainer = document.getElementById(chipsContainerId);
  if (chipsContainer) {
    chipsContainer.querySelectorAll('.dist-chip').forEach((b) => b.classList.remove('is-active'));
  }
  const activeMap = isBeranda ? berandaLeafletMapInstance : parkMap;
  if (activeMap) {
    activeMap.flyTo(SUKOHARJO_CENTER, 14, { animate: true, duration: 0.6 });
  }
}

function closeModalLocationCard() {
  const card = document.getElementById('modalLocationCard');
  if (card) {
    card.classList.remove('is-visible');
    card.setAttribute('aria-hidden', 'true');
  }
}

function openFacilityDetail(id, btnEl, isBeranda = false) {
  const allList = [...(typeof NEARBY_17_LOCATIONS !== 'undefined' ? NEARBY_17_LOCATIONS : []), ...MAP_FACILITIES, ...MAP_EXTRA_SPOTS, ...MAP_CLUSTERS];
  const item = allList.find((f) => f.id === id);
  if (!item) return;

  // 1. Highlight clicked chip & smooth scroll strictly within chips container
  const chipsContainerId = isBeranda ? 'berandaDistanceChipsContainer' : 'distanceChipsContainer';
  const chipsContainer = document.getElementById(chipsContainerId);
  if (chipsContainer) {
    chipsContainer.querySelectorAll('.dist-chip').forEach((b) => b.classList.remove('is-active'));
  }
  const targetChip = btnEl || (chipsContainer && chipsContainer.querySelector(`.dist-chip[data-facility="${id}"]`));
  if (targetChip) {
    targetChip.classList.add('is-active');
    if (chipsContainer) {
      const scrollPos = targetChip.offsetLeft - (chipsContainer.clientWidth / 2) + (targetChip.clientWidth / 2);
      chipsContainer.scrollTo({ left: Math.max(0, scrollPos), behavior: 'smooth' });
    }
  }
  const nearbyGrid = document.getElementById(isBeranda ? 'berandaNearbyListGrid' : 'room3NearbyListGrid');
  if (nearbyGrid) {
    nearbyGrid.querySelectorAll('.nearby-facility-card').forEach((c) => {
      c.classList.toggle('is-active', c.dataset.facility === id);
    });
  }

  // 2. Scroll map card into view when triggered from nearby list, then focus marker
  const rootContainer = isBeranda ? document.getElementById('berandaMapVisualCard') : document.getElementById('mapVisualCard');
  if (rootContainer && btnEl && btnEl.classList && btnEl.classList.contains('nearby-facility-card')) {
    rootContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  const clearActivePins = () => {
    if (!rootContainer) return;
    rootContainer.querySelectorAll('.facility-pin-divicon.is-active-pin').forEach((pin) => {
      pin.classList.remove('is-active-pin');
    });
  };
  const highlightActivePin = () => {
    if (!rootContainer) return;
    clearActivePins();
    const activePinEl = rootContainer.querySelector(`.facility-pin-divicon[data-id="${id}"]`);
    if (activePinEl) {
      activePinEl.classList.add('is-active-pin');
    }
  };

  const activeMap = isBeranda ? berandaLeafletMapInstance : parkMap;
  const markerList = isBeranda ? berandaFacilityMarkersList : parkFacilityMarkersList;
  const matchedEntry = Array.isArray(markerList) ? markerList.find((m) => m && m.data && m.data.id === id) : null;

  clearActivePins();
  if (activeMap) {
    const focusToken = (activeMap._nearbyFocusToken || 0) + 1;
    activeMap._nearbyFocusToken = focusToken;
    const marker = matchedEntry ? matchedEntry.marker : null;
    const clusterGroup = marker && marker._tptClusterGroup;
    const settleFocus = () => {
      if (activeMap._nearbyFocusToken !== focusToken) return;
      highlightActivePin();
    };
    const focusTarget = () => {
      if (activeMap._nearbyFocusToken !== focusToken) return;
      // At max zoom a cluster spiderfies its pins; panning now would collapse it back into a count badge.
      if (marker && marker._spiderLeg) {
        settleFocus();
        return;
      }
      // Zoom past the cluster threshold so the chosen POI is rendered as a named pin, not a count badge.
      const targetZoom = Math.max(Math.round(activeMap.getZoom()), 18);
      activeMap.once('moveend', settleFocus);
      activeMap.flyTo(item.latLng, targetZoom, { animate: true, duration: 0.65 });
    };
    if (marker && clusterGroup && typeof clusterGroup.zoomToShowLayer === 'function') {
      clusterGroup.zoomToShowLayer(marker, focusTarget);
    } else {
      focusTarget();
    }
  } else {
    highlightActivePin();
  }

  // 4. Open location detail card
  openLocationCard(item, false, isBeranda);
}

function renderFacilityItems() {
  const list1 = document.getElementById('facilityItemsList');
  const list2 = document.getElementById('modalFacilityItemsList');
  if (!list1 && !list2) return;

  const maxRefDistance = Math.max(currentSearchRadius / 1000, 6.5);
  const html = MAP_FACILITIES.map((f) => {
    const percent = Math.min(Math.round((f.distance / maxRefDistance) * 100), 100);
    const inRadius = f.distance <= (currentSearchRadius / 1000);

    return `
      <div class="facility-item-card" onclick="openFacilityDetail('${f.id}')" role="button" tabindex="0">
        <div class="facility-card-top">
          <div class="facility-card-name-group">
            <span class="facility-card-icon">${getCategoryIconSvg(f.iconType)}</span>
            <span class="facility-card-name">${f.name}</span>
          </div>
          <span class="facility-card-dist">${f.distance} km</span>
        </div>
        <div class="facility-progress-track">
          <div class="facility-progress-fill" style="width: ${percent}%; background: ${inRadius ? '#2e7d32' : '#a8b5ab'};"></div>
        </div>
        <div class="facility-card-meta">~${f.distance} km · ${f.duration}</div>
      </div>
    `;
  }).join('');

  if (list1) list1.innerHTML = html;
  if (list2) list2.innerHTML = html;
}

function openRadiusModal() {
  const modal = document.getElementById('radiusAnalysisModal');
  if (!modal) return;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');

  setTimeout(() => {
    if (!modalMap) {
      modalMap = setupLeafletMap('modalLeafletMap', true);
    } else {
      modalMap.invalidateSize();
      modalMap.setView(SUKOHARJO_CENTER, 13.5, { animate: false });
    }
    renderFacilityItems();
    updateFacilitiesCount();
  }, 180);
}

function closeRadiusModal() {
  const modal = document.getElementById('radiusAnalysisModal');
  if (!modal) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  closeModalLocationCard();
}

function toggleMapModal(show) {
  if (show) openRadiusModal();
  else closeRadiusModal();
}

function handleRoom3Enter() {
  setTimeout(() => {
    if (!parkMap) {
      parkMap = setupLeafletMap('parkLeafletMap', false);
    } else {
      parkMap.invalidateSize();
      parkMap.setView(SUKOHARJO_CENTER, 14.5, { animate: false });
    }
    renderRoom3NearbyList();
  }, 220);
}

/* --------------------------------------------------------------------------
   SURAT CINTA (99 KEUNGGULAN · DELUXE STORYTELLING MAGAZINE)
   -------------------------------------------------------------------------- */
const SURAT_THEMES = [
  {
    "id": "tema-01",
    "range": "01–09",
    "title": "Dekat dengan kehidupan",
    "category": "lokasi",
    "categoryLabel": "Lokasi & Koridor Kota",
    "quote": "Waktu yang berharga sering ditemukan di antara perjalanan yang tidak perlu terlalu jauh.",
    "img": "assets/drive/alun-alun.jpg?v=20261203_official_renders",
    "points": [
      {
        "num": "01",
        "head": "Alamat di pusat aktivitas Sukoharjo",
        "desc": "Berada di Jombor, Bendosari, The Park Townhouse menempatkan Anda dekat dengan lingkungan kota yang telah memiliki kegiatan sehari-harinya sendiri. Pendidikan, olahraga, perdagangan, dan layanan publik menjadi bagian dari konteks hunian - membantu Anda membayangkan kehidupan di luar batas rumah."
      },
      {
        "num": "02",
        "head": "Dua koridor untuk ritme yang berbeda",
        "desc": "Nagoya berada di Jalan Tentara Pelajar, sementara Osaka dan Tokyo terhubung dengan koridor Jalan Jenderal Sudirman. Dua orientasi lokasi ini memberi Anda kesempatan memilih lingkungan yang sesuai dengan arah perjalanan, kebiasaan keluarga, dan kebutuhan mobilitas sehari-hari."
      },
      {
        "num": "03",
        "head": "Ruang untuk kebiasaan jogging",
        "desc": "Lintasan atletik dan area jogging Gelora Merdeka menjadi pilihan bagi Anda yang menikmati awal hari dengan bergerak. Kedekatan dengan lingkungan olahraga dapat membantu menjadikan jalan pagi atau lari ringan sebagai kebiasaan, bukan kegiatan yang selalu memerlukan perjalanan khusus."
      },
      {
        "num": "04",
        "head": "Pilihan aktivitas bagi pencinta tenis",
        "desc": "Enam lapangan tenis di kompleks Gelora Merdeka melengkapi ekosistem olahraga sekitar hunian. Bagi yang telah memiliki hobi ini, ada lingkungan untuk tetap aktif; bagi yang ingin mencoba, ada kesempatan mengenal kegiatan baru bersama pasangan, teman, atau komunitas."
      },
      {
        "num": "05",
        "head": "Stadion sebagai bagian suasana kota",
        "desc": "Lapangan sepak bola dan tribun Gelora Merdeka menghadirkan sisi lain dari lingkungan Sukoharjo: ruang kegiatan, pertandingan, dan pertemuan warga. Anda berada dekat dengan tempat yang memberi kehidupan pada kawasan, sekaligus memperluas pilihan aktivitas di luar rumah."
      },
      {
        "num": "06",
        "head": "Pilihan sekolah di koridor kota",
        "desc": "SMK Negeri 1 dan SMA Negeri 3 Sukoharjo menjadi bagian dari lingkungan pendidikan di koridor Jenderal Sudirman. Kehadiran pilihan sekolah di kawasan kota memudahkan keluarga menyusun pertimbangan pendidikan dan perjalanan harian sesuai kebutuhan serta ketentuan penerimaan yang berlaku."
      },
      {
        "num": "07",
        "head": "Belanja harian memiliki banyak pilihan",
        "desc": "Pasar Ir. Soekarno dan swalayan di kawasan Sukoharjo memberi alternatif untuk kebutuhan dapur maupun rumah tangga. Kenyamanan sebuah hunian juga terasa dari urusan sederhana seperti memilih bahan makan malam, membeli kebutuhan mingguan, atau melengkapi keperluan rumah."
      },
      {
        "num": "08",
        "head": "Dekat dengan ekosistem layanan kota",
        "desc": "Area pemerintahan dan layanan perbankan di pusat Sukoharjo menjadi bagian dari keseharian sekitar hunian. Bagi keluarga maupun pelaku usaha, konteks lokasi ini relevan untuk mengatur urusan administrasi, transaksi rutin, serta kegiatan yang berkaitan dengan layanan kota."
      },
      {
        "num": "09",
        "head": "Kuliner lokal yang menghidupkan pertemuan",
        "desc": "Lingkungan Jombor–Sudirman memiliki pilihan kuliner, termasuk kawasan Ayam Goreng Mbah Karto. Ada kesempatan menikmati makan bersama tanpa harus selalu merencanakan acara besar - sekadar mengajak orang tua, menjamu kerabat, atau memberi jeda dari rutinitas memasak di rumah."
      }
    ]
  },
  {
    "id": "tema-02",
    "range": "10–18",
    "title": "Pilihan yang terasa pribadi",
    "category": "lokasi",
    "categoryLabel": "Karakter Klaster & Pilihan Unit",
    "quote": "Rumah yang tepat tidak selalu sama bagi setiap orang.",
    "img": "assets/drive/siteplan-nagoya.jpg?v=20261203_whatsapp2",
    "points": [
      {
        "num": "10",
        "head": "Karakter hunian boutique",
        "desc": "The Park Townhouse hadir dengan skala hunian boutique dalam tiga cluster: Nagoya, Osaka, dan Tokyo. Alih-alih menempatkan semua keluarga dalam satu suasana yang sama, pilihan ini memberi ruang bagi perbedaan prioritas - akses utama, kedekatan fasilitas, atau lingkungan berskala lebih kecil."
      },
      {
        "num": "11",
        "head": "Nagoya, dekat pusat fasilitas bersama",
        "desc": "Nagoya menjadi lokasi clubhouse dan kolam renang, dengan empat belas unit pada daftar penawaran. Karakter ini menarik bagi Anda yang ingin menempatkan kegiatan bersama sebagai bagian penting dari pilihan rumah, dari olahraga hingga waktu bersantai setelah aktivitas harian."
      },
      {
        "num": "12",
        "head": "Osaka, mengikuti denyut koridor utama",
        "desc": "Dengan sembilan unit pada daftar penawaran, Osaka menawarkan karakter hunian di koridor Jenderal Sudirman. Pilihan ini dapat dipertimbangkan oleh keluarga aktif maupun pelaku usaha yang menginginkan hubungan yang dekat dengan jalan utama dan kegiatan kota di sekitarnya."
      },
      {
        "num": "13",
        "head": "Tokyo, lingkungan yang lebih intim",
        "desc": "Tujuh unit pada daftar penawaran memberi Tokyo karakter enclave berskala kecil. Bagi Anda yang menyukai lingkungan bertetangga yang lebih personal, cluster ini menawarkan pilihan berbeda: jumlah rumah yang lebih sedikit, dengan identitas hunian yang tetap menjadi bagian dari The Park Townhouse."
      },
      {
        "num": "14",
        "head": "Pilihan tanah 63 m² dengan bangunan 75 m²",
        "desc": "Nagoya B.02, B.03, dan B.04 memadukan tanah 63 m² dengan luas bangunan 75 m². Kombinasi ini menjadi pilihan masuk untuk mengenal konsep The Park Townhouse melalui rumah dua lantai, tanpa harus langsung memilih kavling yang lebih besar."
      },
      {
        "num": "15",
        "head": "Tanah 88 m², dua pilihan luas bangunan",
        "desc": "Pada deret Nagoya A.02–A.09, luas tanah 88 m² dipadukan dengan pilihan bangunan 70 atau 95 m². Anda dapat membandingkan kebutuhan ruang dan anggaran dalam kelompok ukuran tanah yang sama, kemudian memilih denah yang paling relevan."
      },
      {
        "num": "16",
        "head": "Big lot 110 m² di Osaka",
        "desc": "Osaka A.08 dan A.09 sama-sama memiliki luas tanah 110 m², dengan bangunan masing-masing 80 dan 110 m². Dua kombinasi ini memungkinkan pertimbangan yang lebih pribadi antara kebutuhan bangunan, ruang luar pada denah, dan alokasi anggaran keluarga."
      },
      {
        "num": "17",
        "head": "Tanah 125 m² pada Tokyo B.07",
        "desc": "Tokyo B.07 memadukan tanah 125 m² dengan bangunan 95 m², menjadi pilihan tanah terluas pada daftar penawaran. Bagi Anda yang memberi perhatian pada ukuran kavling, unit ini menghadirkan alternatif yang patut dikenali melalui denah dan kunjungan lokasi."
      },
      {
        "num": "18",
        "head": "Bangunan 110 m² di Nagoya",
        "desc": "Nagoya B.06 dan B.07 memiliki luas bangunan 110 m² di atas tanah 99 m². Pilihan ini relevan bagi keluarga yang menempatkan kebutuhan ruang bangunan sebagai prioritas, sambil tetap mempertimbangkan susunan kamar, area kendaraan, dan fungsi harian rumah."
      }
    ]
  },
  {
    "id": "tema-03",
    "range": "19–27",
    "title": "Ruang untuk hidup sepenuhnya",
    "category": "arsitektur",
    "categoryLabel": "Tata Ruang & Konsep Hunian",
    "quote": "Ada ruang untuk bersama, ada ruang untuk menjadi diri sendiri.",
    "img": "assets/drive/dalam-6.png?v=20261203_official_renders",
    "points": [
      {
        "num": "19",
        "head": "Pilihan luas bangunan 60–110 m²",
        "desc": "Luas bangunan tersedia dalam pilihan 60, 70, 75, 80, 95, dan 110 m² menurut unit. Rentang ini membantu Anda mencari titik temu antara kebutuhan ruang, anggaran, dan cara merawat rumah - karena luas yang tepat adalah yang dapat Anda gunakan dengan baik."
      },
      {
        "num": "20",
        "head": "Dua lantai untuk membagi ritme",
        "desc": "Rumah dua lantai memberi kesempatan membagi aktivitas dalam susunan yang lebih terarah. Kegiatan menerima tamu, beristirahat, dan menjalani rutinitas keluarga dapat menempati bagiannya masing-masing, sehingga rumah tidak harus terasa sebagai satu ruang dengan terlalu banyak peran."
      },
      {
        "num": "21",
        "head": "Gold dengan tiga kamar tidur",
        "desc": "Tiga kamar tidur pada pilihan desain Gold memberi tempat bagi kebutuhan keluarga yang beragam. Kamar untuk orang tua, anak, atau penggunaan lain dapat ditentukan sesuai tahap kehidupan Anda, tanpa harus menjadikan seluruh kegiatan pribadi berpusat pada satu ruangan."
      },
      {
        "num": "22",
        "head": "Gold dengan dua kamar mandi",
        "desc": "Dua kamar mandi pada pilihan Gold membantu membagi kebutuhan ketika anggota keluarga bersiap pada waktu yang hampir bersamaan. Ini adalah kelengkapan yang terasa dalam keseharian: saat pagi dimulai, ketika ada kerabat menginap, atau setelah pulang dari aktivitas di luar."
      },
      {
        "num": "23",
        "head": "Diamond dengan empat kamar tidur",
        "desc": "Empat kamar tidur pada pilihan desain Diamond menyediakan lebih banyak kemungkinan. Anda dapat mempertimbangkan kamar keluarga, kamar tamu, atau ruang kerja sesuai kebutuhan, dengan pembagian fungsi yang membuat rumah lebih siap mengikuti perubahan komposisi dan kegiatan keluarga."
      },
      {
        "num": "24",
        "head": "Diamond dengan tiga kamar mandi",
        "desc": "Tiga kamar mandi pada pilihan Diamond melengkapi kapasitas kamarnya. Kebutuhan bersama dan kebutuhan pribadi mendapat pembagian yang lebih leluasa, terutama ketika rumah dihuni keluarga besar atau digunakan untuk menerima kerabat yang tinggal beberapa hari."
      },
      {
        "num": "25",
        "head": "Ruang tamu untuk menyambut dengan hangat",
        "desc": "Gold dan Diamond sama-sama memiliki fungsi ruang tamu. Ada tempat untuk menyambut orang lain, berbincang, dan menikmati kebersamaan, sambil menjaga agar ruang istirahat tetap memiliki perannya sendiri. Kehangatan rumah dimulai dari kesediaannya menerima, bukan dari banyaknya dekorasi."
      },
      {
        "num": "26",
        "head": "Dapur sebagai bagian hidup sehari-hari",
        "desc": "Fungsi dapur hadir pada kedua pilihan desain, memberi tempat bagi kegiatan yang membuat rumah terasa akrab. Menyiapkan sarapan, meracik minuman, atau memasak hidangan sederhana dapat menjadi bagian dari rutinitas keluarga, dengan susunan peralatan mengikuti denah rumah pilihan Anda."
      },
      {
        "num": "27",
        "head": "Kesempatan menyesuaikan kebutuhan ruang",
        "desc": "Kebutuhan setiap keluarga tidak selalu sama. Pilihan penyesuaian denah dapat dikonsultasikan agar fungsi ruang lebih dekat dengan cara Anda tinggal, dengan mempertimbangkan struktur, ketentuan kawasan, biaya, dan kesepakatan teknis sebelum menjadi bagian dari rumah yang dipesan."
      }
    ]
  },
  {
    "id": "tema-04",
    "range": "28–36",
    "title": "Nyaman sejak tiba di rumah",
    "category": "arsitektur",
    "categoryLabel": "Arsitektur & Fasad Japandi",
    "quote": "Ada perbedaan antara sampai di sebuah alamat dan merasa telah pulang.",
    "img": "assets/drive/house.jpeg?v=20261203_official_renders",
    "points": [
      {
        "num": "28",
        "head": "Garasi dalam yang menyatu dengan rumah",
        "desc": "Kendaraan utama mendapat tempat di dalam bangunan, bukan seluruhnya berada di ruang terbuka. Garasi yang terintegrasi memberi perlindungan lebih dari paparan panas dan hujan, sekaligus membantu menempatkan kebutuhan kendaraan sebagai bagian dari fungsi rumah, bukan urusan tambahan di kemudian hari."
      },
      {
        "num": "29",
        "head": "Parkir Gold: satu garasi dan satu carport",
        "desc": "Pilihan desain Gold menggabungkan satu tempat mobil di garasi dalam dan satu di carport. Susunan ini dapat mengakomodasi kebutuhan kendaraan utama serta kendaraan tambahan, dengan pembagian ruang yang tetap menjadi bagian dari denah dan tampilan depan rumah."
      },
      {
        "num": "30",
        "head": "Parkir Diamond: dua garasi dan satu carport",
        "desc": "Pilihan desain Diamond menyediakan acuan dua tempat mobil di garasi dalam dan satu di carport. Bagi keluarga dengan lebih dari satu kendaraan, kombinasi ini memberi pertimbangan praktis sejak memilih rumah, dengan kapasitas akhir menyesuaikan ukuran kendaraan yang digunakan."
      },
      {
        "num": "31",
        "head": "Jalan lingkungan dengan ruang gerak",
        "desc": "Acuan jalan lingkungan 6 meter memberi perhatian pada sirkulasi kendaraan di dalam cluster; ruas Nagoya pada siteplan memiliki penanda 7 meter. Jalan bukan sekadar jalur menuju pintu rumah, melainkan bagian dari pengalaman memasuki lingkungan setiap hari."
      },
      {
        "num": "32",
        "head": "Pedestrian di kedua sisi",
        "desc": "Pedestrian dengan acuan lebar satu meter di masing-masing sisi memberi tempat bagi pergerakan pejalan kaki. Kehadirannya membantu membedakan ruang berjalan dan ruang kendaraan, sehingga kegiatan sederhana seperti menyapa tetangga atau berjalan menuju fasilitas memiliki tempat dalam tatanan lingkungan."
      },
      {
        "num": "33",
        "head": "Jalan paving yang menyatukan suasana",
        "desc": "Permukaan paving memberi tekstur pada jalan lingkungan dan membangun hubungan visual dengan deret rumah. Detail ini mendukung kesan kawasan yang tertata, sehingga pengalaman tinggal tidak berhenti pada fasad pribadi, tetapi berlanjut pada ruang bersama yang dilalui setiap hari."
      },
      {
        "num": "34",
        "head": "Japandi Modern yang tenang dan hangat",
        "desc": "Kesederhanaan Jepang bertemu pendekatan fungsional Skandinavia dalam bahasa desain Japandi Modern. Garis yang bersih, warna yang hangat, dan perhatian pada fungsi memberi rumah karakter yang tidak perlu ramai untuk terasa menarik - cukup menyediakan latar yang baik bagi kehidupan Anda."
      },
      {
        "num": "35",
        "head": "Atap asimetris sebagai identitas",
        "desc": "Siluet atap asimetris memberi ciri pada deret hunian The Park Townhouse. Bentuk ini membangun karakter arsitektur yang mudah dikenali, sementara komposisi fasadnya menjaga keseimbangan antara bidang, bukaan, dan detail yang menyambut pandangan ketika Anda tiba di rumah."
      },
      {
        "num": "36",
        "head": "Tabebuya yang melembutkan lingkungan",
        "desc": "Elemen tanaman tabebuya memberi sentuhan hijau pada lingkungan hunian. Kehadiran pohon membantu melembutkan tampilan bangunan dan jalan, menghadirkan lapisan visual yang berubah seiring pertumbuhan serta musim - sebuah pengingat sederhana bahwa lingkungan rumah juga memiliki ritmenya sendiri."
      }
    ]
  },
  {
    "id": "tema-05",
    "range": "37–45",
    "title": "Waktu bersama punya tempat",
    "category": "fasilitas",
    "categoryLabel": "Private Clubhouse & Rekreasi",
    "quote": "Tidak semua momen berharga membutuhkan perjalanan panjang.",
    "img": "assets/drive/clubhouse-official.jpg?v=20261203_official_renders",
    "points": [
      {
        "num": "37",
        "head": "Private clubhouse sebagai ruang bersama",
        "desc": "Clubhouse di Nagoya dirancang menjadi pusat fasilitas bersama penghuni The Park Townhouse. Di luar ruang privat rumah, ada tempat untuk bertemu, bergerak, dan beristirahat - memberi pilihan suasana tanpa membuat setiap anggota keluarga harus selalu mencari kegiatan di tempat yang berbeda."
      },
      {
        "num": "38",
        "head": "Kolam renang untuk menikmati jeda",
        "desc": "Kolam renang memberi pilihan rekreasi dan aktivitas air dalam lingkungan fasilitas hunian. Sore yang tenang atau waktu luang keluarga dapat memperoleh kegiatan sederhana untuk dinikmati bersama. Untuk anak-anak, kebersamaan ini tetap disertai pendampingan orang dewasa dan aturan keselamatan."
      },
      {
        "num": "39",
        "head": "Gym yang mendekatkan rutinitas sehat",
        "desc": "Ruang gym memberi tempat bagi Anda yang ingin menyediakan waktu untuk kebugaran. Kedekatan dengan fasilitas hunian membantu memasukkan olahraga ke dalam agenda pribadi - sebelum memulai aktivitas, di sela kesibukan, atau saat ingin kembali bergerak setelah hari yang panjang."
      },
      {
        "num": "40",
        "head": "Café dan resto untuk percakapan yang hangat",
        "desc": "Area café dan resto menawarkan tempat untuk menikmati hidangan, minuman, atau percakapan yang tidak ingin segera diakhiri. Anda dapat memilih bertemu kerabat di suasana bersama, sambil membiarkan ruang rumah tetap menjadi tempat yang lebih pribadi bagi keluarga."
      },
      {
        "num": "41",
        "head": "Ruang meeting untuk pertemuan terarah",
        "desc": "Ruang meeting menyediakan pilihan tempat berdiskusi atau melakukan presentasi kecil di fasilitas clubhouse. Kebutuhan bekerja memperoleh ruang di luar kamar dan ruang tamu, sehingga pertemuan dapat direncanakan tanpa selalu mengambil alih suasana pribadi di dalam rumah."
      },
      {
        "num": "42",
        "head": "Lounge untuk berhenti sejenak",
        "desc": "Area bersantai di clubhouse memberi tempat bagi waktu yang tidak harus menghasilkan apa-apa. Duduk, membaca, menemani pasangan, atau menikmati percakapan singkat juga merupakan bagian dari hidup yang baik - terutama ketika sepanjang hari telah terisi berbagai tanggung jawab."
      },
      {
        "num": "43",
        "head": "Suasana lain untuk bekerja ringan",
        "desc": "Area café dan lounge dapat menjadi pilihan ketika Anda ingin membaca dokumen, mencatat ide, atau berpindah suasana saat bekerja ringan. Ada kesempatan mengambil jarak sejenak dari meja kerja rumah, dengan penggunaan ruang dan konektivitas mengikuti layanan yang tersedia."
      },
      {
        "num": "44",
        "head": "Kesempatan mengenal tetangga",
        "desc": "Ruang bersama membuka kesempatan bertemu orang-orang yang tinggal dalam lingkungan yang sama. Hubungan bertetangga tidak perlu dipaksakan; ia dapat bermula dari sapaan di clubhouse, percakapan setelah berolahraga, atau kebiasaan menemani keluarga pada waktu yang hampir bersamaan."
      },
      {
        "num": "45",
        "head": "Akses tanpa membership terpisah",
        "desc": "Akses private clubhouse termasuk dalam penawaran hunian tanpa iuran keanggotaan terpisah. Dengan demikian, fasilitas bersama menjadi bagian yang dapat dipertimbangkan sejak memilih rumah, sementara IPL, konsumsi, serta penggunaan layanan tertentu tetap mengikuti ketentuan dan tarif pengelola."
      }
    ]
  },
  {
    "id": "tema-06",
    "range": "46–54",
    "title": "Bermain, tertawa, mengingat",
    "category": "fasilitas",
    "categoryLabel": "Mini Golf & Game Station",
    "quote": "Kadang, kenangan keluarga dimulai dari satu permainan kecil.",
    "img": "assets/drive/mini-golf.jpg?v=20261203_official_renders",
    "points": [
      {
        "num": "46",
        "head": "Mini golf sembilan hole",
        "desc": "Sembilan hole mini golf menghadirkan permainan santai yang dapat menjadi kegiatan bersama keluarga. Tidak harus mengejar skor; ada kesenangan saat bergiliran, mencoba kembali, atau saling menyemangati. Sebuah cara sederhana untuk memberi isi pada waktu luang di sekitar rumah."
      },
      {
        "num": "47",
        "head": "Rumput sintetis untuk area bermain",
        "desc": "Permukaan rumput sintetis melengkapi rancangan mini golf dan memberi identitas visual pada area permainan. Elemen ini membantu membentuk suasana bermain yang tertata, menghadirkan nuansa berbeda dari kegiatan dalam ruang tanpa mengharuskan keluarga merencanakan perjalanan rekreasi tersendiri."
      },
      {
        "num": "48",
        "head": "Area duduk di sekitar mini golf",
        "desc": "Anggota keluarga yang tidak sedang bermain tetap dapat mengambil bagian dalam suasana. Area bersantai dan tampilan hijau di sekitar mini golf memberi tempat untuk menemani, berbincang, atau sekadar menikmati permainan orang lain - karena kebersamaan tidak selalu berarti melakukan hal yang sama."
      },
      {
        "num": "49",
        "head": "PlayStation untuk bermain bersama",
        "desc": "Konsol PlayStation menjadi salah satu pilihan hiburan di game station. Ada kesempatan menikmati permainan bersama teman atau keluarga di ruang yang memang diperuntukkan bagi hiburan, sehingga kegiatan bermain memiliki tempatnya sendiri di luar ruang istirahat pribadi di rumah."
      },
      {
        "num": "50",
        "head": "Nintendo yang menambah variasi",
        "desc": "Pilihan konsol Nintendo memperluas jenis hiburan di game station. Perbedaan perangkat memberi ruang bagi selera bermain yang beragam, dari tantangan ringan hingga permainan bersama, dengan pilihan judul dan batas usia yang mengikuti koleksi serta aturan pengelola."
      },
      {
        "num": "51",
        "head": "Layar besar 4K UHD",
        "desc": "Televisi besar 4K UHD menjadi pusat visual game station. Layar bersama mengubah pengalaman yang biasanya dinikmati sendiri menjadi kesempatan berkumpul - bermain, menonton, atau memberi dukungan dari sofa - dalam suasana hiburan yang dirancang untuk dinikmati lebih dari satu orang."
      },
      {
        "num": "52",
        "head": "Surround sound yang melengkapi suasana",
        "desc": "Sistem suara surround melengkapi pengalaman audiovisual di game station. Kehadirannya memberi dimensi pada permainan dan tontonan, sementara pengaturan suara mengikuti kenyamanan ruang bersama. Hiburan memperoleh suasana yang utuh tanpa harus menghadirkan seluruh perangkat serupa di ruang keluarga sendiri."
      },
      {
        "num": "53",
        "head": "Pencahayaan ambient yang hangat",
        "desc": "Ambient lighting menjadi bagian dari suasana game station, melengkapi layar dan sistem suara. Pencahayaan tidak hanya memenuhi fungsi menerangi; ia membantu membangun karakter ruang, sehingga waktu bermain atau menonton memiliki nuansa yang berbeda dari aktivitas rutin di rumah."
      },
      {
        "num": "54",
        "head": "Sofa dan ruang ber-AC untuk bersantai",
        "desc": "Sofa serta pendingin ruang melengkapi game station sebagai pilihan hiburan dalam ruang. Ketika ingin menikmati kegiatan yang lebih santai, Anda dapat memilih duduk bersama, menemani yang bermain, atau mengambil jeda tanpa harus selalu mengisi waktu luang dengan aktivitas fisik."
      }
    ]
  },
  {
    "id": "tema-07",
    "range": "55–63",
    "title": "Tenang dalam keseharian",
    "category": "keamanan",
    "categoryLabel": "Sistem Keamanan & Proteksi",
    "quote": "Ketenangan tumbuh dari banyak detail yang saling melengkapi.",
    "img": "assets/drive/gate-official.jpg?v=20261203_official_renders",
    "points": [
      {
        "num": "55",
        "head": "Akses kawasan melalui one-gate system",
        "desc": "Pintu masuk terpusat membantu pengelola mengatur pergerakan keluar-masuk kawasan. Dengan titik kontrol yang lebih terarah, akses penghuni, kunjungan tamu, dan kegiatan layanan memiliki alur yang dapat dikelola sebagai bagian dari ketertiban lingkungan tempat Anda tinggal."
      },
      {
        "num": "56",
        "head": "Smartgate dengan akses RFID",
        "desc": "Teknologi RFID pada smartgate melengkapi pengaturan akses penghuni. Sistem ini memberi cara pengenalan akses yang praktis dalam rutinitas datang dan pergi, sementara kebutuhan tamu, layanan, serta kondisi khusus tetap ditangani melalui prosedur operasional kawasan."
      },
      {
        "num": "57",
        "head": "Dukungan petugas keamanan 24 jam",
        "desc": "Layanan petugas keamanan 24 jam melengkapi sistem akses dan perangkat pemantauan. Ada unsur manusia dalam pengelolaan lingkungan - untuk menjalankan prosedur, membantu pengaturan kunjungan, dan memperhatikan kondisi area bersama sesuai tugas serta kewenangan petugas di kawasan."
      },
      {
        "num": "58",
        "head": "CCTV 4K di area umum",
        "desc": "CCTV beresolusi 4K menjadi bagian dari sarana pemantauan lingkungan. Perangkat ini membantu pengelola memperhatikan area umum dengan dukungan gambar yang lebih rinci, sebagai pelengkap pengawasan petugas dan penerapan tata tertib, bukan pengganti kewaspadaan pribadi."
      },
      {
        "num": "59",
        "head": "Rekaman hingga tiga puluh hari",
        "desc": "Penyimpanan rekaman hingga 30 hari memberi dukungan untuk menelusuri kejadian yang membutuhkan pemeriksaan. Fungsi ini menambah lapisan informasi dalam pengelolaan kawasan, dengan penggunaan rekaman tetap memperhatikan kapasitas sistem, kewenangan akses, dan perlindungan privasi penghuni."
      },
      {
        "num": "60",
        "head": "Pemantauan secara langsung",
        "desc": "Live monitoring melengkapi penyimpanan rekaman CCTV. Pengelola memiliki alat bantu untuk melihat kondisi area umum ketika berlangsung, sehingga pemantauan tidak hanya bergantung pada pemeriksaan setelah kejadian. Fungsinya berjalan bersama prosedur penanganan dan dukungan petugas di lapangan."
      },
      {
        "num": "61",
        "head": "Penerangan jalan pada malam hari",
        "desc": "PJU dan pencahayaan kawasan membantu menghadirkan visibilitas pada jalur serta ruang bersama ketika hari mulai gelap. Detail yang sering terasa sederhana ini mendukung pengalaman pulang malam, berjalan menuju rumah, atau mengenali lingkungan pada waktu yang berbeda."
      },
      {
        "num": "62",
        "head": "APAR 3 kg sebagai kesiapan awal",
        "desc": "APAR SNI 3 kg menjadi bagian perlengkapan unit untuk kesiapan menghadapi kebakaran kecil pada tahap awal. Kehadirannya melengkapi perhatian pada keselamatan rumah, disertai pentingnya penempatan yang sesuai, perawatan, dan pemahaman penghuni mengenai cara penggunaan alat."
      },
      {
        "num": "63",
        "head": "Drainase tertutup yang tertata",
        "desc": "Saluran drainase tertutup membantu menempatkan sistem aliran air sebagai bagian dari infrastruktur kawasan. Lingkungan tidak hanya diperhatikan pada permukaan yang terlihat, tetapi juga pada jalur pembuangan air yang memerlukan penataan serta pemeliharaan agar tetap berfungsi sebagaimana dirancang."
      }
    ]
  },
  {
    "id": "tema-08",
    "range": "64–72",
    "title": "Kemudahan yang menyertai",
    "category": "keamanan",
    "categoryLabel": "Smart Living & Ekosistem Aplikasi",
    "quote": "Kemudahan yang baik memberi ruang bagi Anda untuk memikirkan hal yang lebih penting.",
    "img": "assets/drive/dalam-9.png?v=20261203_official_renders",
    "points": [
      {
        "num": "64",
        "head": "Smart door lock dengan pilihan akses",
        "desc": "Smart door lock memberi pilihan membuka pintu melalui PIN, sidik jari, kartu RFID, atau smartphone sesuai perangkat unit. Akses rumah dapat disesuaikan dengan kebiasaan penghuni, menghadirkan cara masuk yang lebih praktis tanpa mengabaikan pengelolaan otorisasi dan cadangan akses."
      },
      {
        "num": "65",
        "head": "Reservasi fasilitas melalui Andara Living",
        "desc": "Andara Living dirancang untuk memudahkan pemesanan fasilitas bersama. Anda dapat menempatkan jadwal olahraga, pertemuan, atau kegiatan keluarga dalam rencana yang lebih terarah, dengan penggunaan mengikuti kapasitas ruang dan ketentuan reservasi yang berlaku pada fasilitas pilihan."
      },
      {
        "num": "66",
        "head": "Administrasi IPL secara digital",
        "desc": "Fitur pembayaran iuran pengelolaan lingkungan pada aplikasi memberi pilihan cara mengurus kewajiban rutin kawasan. Administrasi yang lebih terpusat membantu Anda menempatkan kebutuhan pengelolaan rumah dalam agenda keluarga, bersama informasi periode pembayaran dan layanan yang dicakup."
      },
      {
        "num": "67",
        "head": "Guest pass untuk menyambut tamu",
        "desc": "Fitur guest pass dirancang membantu mengatur kedatangan tamu. Kerabat tetap dapat disambut dengan hangat, sementara kunjungan memiliki alur pengenalan akses yang mendukung ketertiban kawasan. Kehidupan bertetangga memberi ruang bagi keramahan sekaligus pengaturan lingkungan yang terarah."
      },
      {
        "num": "68",
        "head": "Panic button sebagai kanal bantuan",
        "desc": "Panic button pada ekosistem aplikasi menyediakan saluran untuk menghubungi bantuan pengelola. Fitur ini melengkapi jalur komunikasi penghuni ketika membutuhkan perhatian, dengan penanganan mengikuti prosedur layanan; untuk keadaan darurat medis, kebakaran, atau tindak kejahatan, layanan darurat resmi tetap menjadi rujukan."
      },
      {
        "num": "69",
        "head": "Kendali perangkat dalam ekosistem smart home",
        "desc": "Integrasi smart home membuka pilihan pengendalian perangkat yang kompatibel melalui aplikasi. Teknologi diarahkan untuk mendukung kebiasaan penghuni, bukan sekadar menambah jumlah perangkat, dengan fungsi yang mengikuti instalasi rumah, koneksi, dan sistem yang digunakan pada unit pilihan."
      },
      {
        "num": "70",
        "head": "Concierge dengan pendekatan hospitality",
        "desc": "Layanan concierge 24/7 dari Andara Manajemen Hospitality menjadi bagian konsep pengelolaan kawasan. Penghuni memiliki titik komunikasi untuk kebutuhan layanan lingkungan, dengan pendekatan yang memperhatikan pengalaman tinggal dan ruang lingkup bantuan sesuai ketentuan operasional pengelola."
      },
      {
        "num": "71",
        "head": "Dukungan kebersihan dan teknis on-call",
        "desc": "Kebersihan kawasan dan dukungan teknis on-call melengkapi layanan pengelolaan. Ketika ada kebutuhan yang berkaitan dengan lingkungan atau penanganan teknis, tersedia jalur untuk menghubungi pihak terkait, dengan jadwal, jenis pekerjaan, dan biaya mengikuti lingkup layanan yang disepakati."
      },
      {
        "num": "72",
        "head": "Persiapan bagi kendaraan listrik",
        "desc": "Konsep EV-charging-ready memberi perhatian pada kebutuhan mobilitas yang dapat berkembang. Bagi keluarga yang mempertimbangkan kendaraan listrik, persiapan ini menjadi bahan perencanaan sejak memilih rumah, dengan kebutuhan charger, daya listrik, keselamatan, dan pekerjaan instalasi disesuaikan dengan perangkat yang digunakan."
      }
    ]
  },
  {
    "id": "tema-09",
    "range": "73–81",
    "title": "Di balik keindahan rumah",
    "category": "struktur",
    "categoryLabel": "Struktur, Material & Mutu Bangunan",
    "quote": "Nilai sebuah rumah juga ada pada bagian yang tidak selalu menjadi pusat perhatian.",
    "img": "assets/drive/housee.jpeg?v=20261203_official_renders",
    "points": [
      {
        "num": "73",
        "head": "Fondasi footplat dan batu kali",
        "desc": "Acuan fondasi menggabungkan footplat dan batu kali, menempatkan perhatian pada bagian bangunan yang berada di bawah permukaan. Detail teknis ini melengkapi pertimbangan memilih rumah: tidak hanya bagaimana ia terlihat, tetapi juga bagaimana perencanaan struktur dituangkan dalam pelaksanaan."
      },
      {
        "num": "74",
        "head": "Mutu beton K-225 yang dinyatakan",
        "desc": "Beton K-225 menjadi salah satu acuan mutu material struktur. Spesifikasi yang dinyatakan dengan jelas membantu Anda memahami komponen bangunan secara lebih konkret, sehingga pembicaraan tentang rumah tidak berhenti pada warna dinding, bentuk atap, atau penataan furnitur."
      },
      {
        "num": "75",
        "head": "Kerangka kolom dan balok beton bertulang",
        "desc": "Sistem kolom serta balok beton bertulang membentuk kerangka rumah dua lantai. Struktur dan pembagian ruang dipikirkan sebagai satu kesatuan, dengan detail pelaksanaan mengikuti gambar teknis - bagian penting dari rumah yang bekerja di belakang aktivitas harian keluarga."
      },
      {
        "num": "76",
        "head": "Rangka atap baja ringan galvanum",
        "desc": "Rangka baja ringan galvanum menjadi bagian spesifikasi atap, dengan penutup genteng metal atau dak sesuai desain unit. Pilihan material ini melengkapi karakter bentuk atap yang terlihat dari luar, sehingga identitas arsitektur tetap memiliki dasar spesifikasi yang dapat dipahami."
      },
      {
        "num": "77",
        "head": "Dinding bata merah dengan plester dan aci",
        "desc": "Dinding menggunakan acuan bata merah, dilengkapi pekerjaan plester dan aci sebagai dasar finishing. Lapisan-lapisan ini membentuk bidang yang nantinya menjadi latar kehidupan rumah: tempat menata furnitur, memasang karya kesayangan, atau menghadirkan warna yang terasa pribadi."
      },
      {
        "num": "78",
        "head": "Pelapis eksterior untuk paparan cuaca",
        "desc": "Lapisan cat eksterior weathershield melengkapi finishing dinding luar. Permukaan bangunan yang berhadapan dengan panas dan hujan memperoleh perhatian tersendiri, sambil tetap menjadi bagian dari komposisi warna fasad yang menjaga suasana hangat dan bersih pada deret hunian."
      },
      {
        "num": "79",
        "head": "Homogeneous tile berukuran 60 × 60 cm",
        "desc": "Ubin homogeneous 60 × 60 cm memberi bidang lantai dengan pola yang teratur. Ukuran ini mendukung kesan visual yang bersih dan mudah dipadukan dengan pilihan furnitur, sehingga dasar ruang dapat menemani selera interior Anda tanpa harus menjadi elemen yang berlebihan."
      },
      {
        "num": "80",
        "head": "Kusen aluminium hitam matte",
        "desc": "Kusen aluminium dengan finishing powder coating hitam matte memberi garis tegas pada bukaan rumah. Kontrasnya terhadap bidang dinding yang lebih hangat membantu membentuk keseimbangan visual khas Japandi Modern, dari tampilan fasad hingga pengalaman melihat keluar dari dalam ruang."
      },
      {
        "num": "81",
        "head": "Pintu utama dengan panel kayu solid",
        "desc": "Panel kayu solid pada pintu utama memberi sentuhan material yang hangat pada titik pertama memasuki rumah. Teksturnya menjadi bagian kecil dari pengalaman datang dan pulang - detail yang tidak perlu mencolok untuk memberi karakter pada rumah yang Anda kenali setiap hari."
      }
    ]
  },
  {
    "id": "tema-10",
    "range": "82–90",
    "title": "Nyaman pada hal-hal mendasar",
    "category": "utilitas",
    "categoryLabel": "Fisika Bangunan, Sanitasi & Utilitas",
    "quote": "Kenyamanan sering hadir dalam hal-hal yang bekerja tanpa banyak menarik perhatian.",
    "img": "assets/drive/dalam-6.png?v=20261203_official_renders",
    "points": [
      {
        "num": "82",
        "head": "Bukaan berkaca 5 mm untuk cahaya alami",
        "desc": "Jendela dengan acuan kaca 5 mm menjadi bagian dari rancangan bukaan rumah. Cahaya alami diajak masuk untuk memberi suasana yang berubah sepanjang hari, sehingga ruang tidak hanya dibentuk oleh dinding dan perabot, tetapi juga oleh terang yang menyertainya."
      },
      {
        "num": "83",
        "head": "Perhatian pada aliran udara alami",
        "desc": "Penempatan bukaan dan gagasan ruang memperhatikan pergerakan udara alami. Bagi kehidupan sehari-hari, pendekatan ini memberi kesempatan menikmati hubungan dengan udara luar ketika kondisi memungkinkan, sambil tetap menyediakan ruang bagi pilihan penggunaan pendingin sesuai kebutuhan masing-masing keluarga."
      },
      {
        "num": "84",
        "head": "Sistem air dengan sumur bor dan pompa",
        "desc": "Sumur bor dan pompa menjadi bagian dari sistem air bersih rumah. Infrastruktur ini menopang kebutuhan yang paling dekat dengan keseharian - mandi, membersihkan rumah, serta kegiatan dapur - dengan kapasitas dan pengelolaan yang disesuaikan dengan kondisi sumber serta penggunaan air."
      },
      {
        "num": "85",
        "head": "Toren untuk penyimpanan air",
        "desc": "Toren melengkapi sistem air sebagai tempat penyimpanan sebelum digunakan. Detail utilitas ini membantu membagi fungsi pengambilan, penampungan, dan penyaluran air, sehingga kebutuhan dasar rumah memperoleh perhatian sebagai bagian dari kelengkapan hunian, bukan hanya sebagai instalasi yang tersembunyi."
      },
      {
        "num": "86",
        "head": "Sanitasi untuk rutinitas yang nyaman",
        "desc": "Kloset duduk dan shower melengkapi fungsi kamar mandi (kamar mandi basah dan kering). Perhatian pada perlengkapan sanitasi terasa dalam rutinitas yang berulang setiap hari, dari bersiap berangkat hingga membersihkan diri setelah beraktivitas - bagian sederhana dari rumah yang berpengaruh pada pengalaman tinggal."
      },
      {
        "num": "87",
        "head": "Persiapan pemanas air dan meja wastafel",
        "desc": "Persiapan instalasi water heater serta meja wastafel melengkapi rancangan kamar mandi. Anda memiliki dasar untuk menyesuaikan kebutuhan penggunaan air hangat dan perlengkapan pribadi, dengan unit pemanas serta penambahan perangkat dipilih sesuai kebutuhan dan cakupan spesifikasi rumah."
      },
      {
        "num": "88",
        "head": "Daya dasar PLN 2.200 VA",
        "desc": "Sambungan listrik dasar 2.200 VA memberi titik awal yang jelas untuk merencanakan penggunaan peralatan rumah. Sejak memilih unit, Anda dapat menyusun prioritas perangkat, pola pemakaian, dan kebutuhan daya keluarga, agar keputusan mengenai kelistrikan tidak dilakukan tanpa gambaran."
      },
      {
        "num": "89",
        "head": "Pilihan menyesuaikan kebutuhan daya",
        "desc": "Kebutuhan listrik dapat berbeda antara rumah yang digunakan pasangan, keluarga besar, atau untuk aktivitas bekerja dari rumah. Opsi peningkatan daya dapat dikonsultasikan sesuai ketentuan PLN dan kesiapan instalasi, sehingga pengembangan penggunaan perangkat tetap direncanakan dengan pertimbangan teknis yang sesuai."
      },
      {
        "num": "90",
        "head": "Resapan dan elevasi sebagai bagian pengelolaan air",
        "desc": "Sumur resapan serta elevasi lahan melengkapi pendekatan pengelolaan air kawasan. Perhatian ini berada di balik tampilan lingkungan, bekerja bersama drainase dan pemeliharaan rutin untuk mengatur air sesuai rancangan teknis serta kondisi sekitar yang perlu dipahami dalam memilih rumah."
      }
    ]
  },
  {
    "id": "tema-11",
    "range": "91–99",
    "title": "Memilih dengan keyakinan",
    "category": "legalitas",
    "categoryLabel": "Legalitas, Skema Pembayaran & Garansi",
    "quote": "Kami ingin Anda mengenal rumah ini dengan baik, lalu memilih dengan tenang.",
    "img": "assets/drive/gate-official.jpg?v=20261203_official_renders",
    "points": [
      {
        "num": "91",
        "head": "Pilihan November mulai Rp650 juta",
        "desc": "Harga cash keras November 2026 dimulai dari Rp650 juta untuk Nagoya B.02, B.03, dan B.04, dengan tanah 63 m² serta bangunan 75 m². Ada titik awal yang konkret untuk menimbang kesesuaian konsep hunian dengan anggaran keluarga, di luar pajak dan biaya transaksi."
      },
      {
        "num": "92",
        "head": "Empat pilihan cara pembayaran",
        "desc": "Cash keras, pay later 12 bulan, pay later 24 bulan, dan KPR memberi pilihan cara memiliki rumah. Perbedaannya dapat dibandingkan dari harga total, uang muka, serta ritme pembayaran, agar keputusan tidak hanya bertumpu pada nominal awal yang terlihat paling ringan."
      },
      {
        "num": "93",
        "head": "Booking Rp5 juta yang diperhitungkan dalam DP",
        "desc": "Booking fee Rp5.000.000 diperhitungkan sebagai pengurang uang muka apabila transaksi berlanjut. Langkah pemesanan dapat dilakukan setelah Anda memahami unit pilihan dan ketentuannya, sehingga nominal awal tersebut memiliki fungsi yang jelas dalam susunan pembayaran rumah."
      },
      {
        "num": "94",
        "head": "Komponen biaya dijelaskan sejak awal",
        "desc": "Harga rumah dan biaya yang menyertai pembelian perlu dibaca sebagai satu keputusan. PPN, BPHTB, notaris/PPAT, AJB dan balik nama, biaya KPR bila digunakan, serta IPL dijelaskan agar Anda dapat menyusun anggaran dengan gambaran yang lebih menyeluruh."
      },
      {
        "num": "95",
        "head": "Jalur pengikatan dan dokumen yang dapat ditinjau",
        "desc": "Alur kepemilikan mencakup pemeriksaan dokumen tanah dan perizinan, pengikatan melalui PPJB, serta AJB dan balik nama sesuai tahap transaksi. Ruang untuk meninjau dokumen bersama notaris/PPAT menjadi bagian penting agar rumah dipilih melalui pertimbangan yang dapat dipahami, bukan sekadar kesan."
      },
      {
        "num": "96",
        "head": "Pembayaran melalui rekening perusahaan",
        "desc": "Transaksi diarahkan melalui rekening resmi PT Andara Rejo Makmur. Nama perusahaan dan bukti pembayaran memberi jejak administrasi yang dapat dicocokkan dengan dokumen pemesanan, sehingga pembelian tidak bergantung pada komunikasi lisan atau permintaan transfer ke rekening pribadi."
      },
      {
        "num": "97",
        "head": "Masa pemeliharaan 100 hari setelah BAST",
        "desc": "Masa pemeliharaan atau DLP selama 100 hari setelah Berita Acara Serah Terima memberi periode untuk penanganan cacat pekerjaan yang termasuk tanggung jawab pengembang. Cakupan dan tata cara pengaduan dituangkan dalam perjanjian, agar layanan setelah penerimaan rumah memiliki batas serta jalur yang jelas."
      },
      {
        "num": "98",
        "head": "Harga per periode dapat dibandingkan",
        "desc": "Daftar harga November dan Desember disajikan per unit serta per skema pembayaran. Anda dapat melihat perbedaan harga yang ditawarkan pada masing-masing periode tanpa harus menebak dari satu angka promosi, lalu menghubungkannya dengan kesiapan dana dan waktu pembelian yang sesuai."
      },
      {
        "num": "99",
        "head": "Kesempatan melihat rumah lebih dekat",
        "desc": "Kunjungan lokasi dan peninjauan progres pembangunan memberi kesempatan menghubungkan informasi dengan kondisi lapangan. Lihat arah datang, kenali lingkungan, bicarakan denah, dan pahami apa yang Anda pilih. Sebab di antara 99 keunggulan ini, yang paling penting adalah kesesuaiannya dengan kehidupan Anda."
      }
    ]
  }
];


/* --------------------------------------------------------------------------
   BUILDING CONCEPT CATEGORIES & CLASSIFICATION CONTROLLER
   -------------------------------------------------------------------------- */
const BUILDING_CONCEPT_CATEGORIES = {
  all: { label: "Semua (99)", desc: "Seluruh 99 Keunggulan resmi The Park Townhouse" },
  arsitektur: { label: "Arsitektur & Fasad", desc: "Konsep Japandi Modern, Atap Asimetris, dan Tata Ruang 2 Lantai" },
  struktur: { label: "Struktur & Mutu", desc: "Fondasi Footplat, Mutu Beton K-225, Bata Merah & Homogeneous 60x60" },
  utilitas: { label: "Fisika & Sanitasi", desc: "Kaca 5mm Cahaya Alami, Sirkulasi Udara, dan KM Basah & Kering" },
  fasilitas: { label: "Clubhouse & Fasilitas", desc: "Private Clubhouse, Infinity Pool, Gym, Mini Golf 9 Hole & Game 4K" },
  keamanan: { label: "Smart Home & Aman", desc: "Smart Door Lock, One-Gate System, Smartgate RFID & CCTV 4K" },
  lokasi: { label: "Lokasi & Klaster", desc: "Orientasi 2 Koridor Sukoharjo, Gelora Merdeka & Karakter 3 Klaster" },
  legalitas: { label: "Legalitas & Garansi", desc: "SHM Siap Balik Nama, Rekening Resmi PT & Garansi 100 Hari BAST" }
};

let currentSuratConceptFilter = 'all';

function switchSuratConceptCategory(catKey) {
  currentSuratConceptFilter = catKey;

  // Update pills UI
  const pills = document.querySelectorAll('.concept-filter-pill');
  pills.forEach(p => {
    if (p.getAttribute('data-cat') === catKey) {
      p.classList.add('is-active');
    } else {
      p.classList.remove('is-active');
    }
  });

  // Filter or highlight themes in themeNavScroller
  const scroller = document.getElementById('themeNavScroller');
  if (scroller) {
    const chips = scroller.querySelectorAll('.theme-chip');
    chips.forEach((chip, i) => {
      const theme = SURAT_THEMES[i];
      if (catKey === 'all' || theme.category === catKey) {
        chip.style.display = 'inline-flex';
        chip.classList.remove('is-dimmed');
      } else {
        chip.style.display = 'none';
        chip.classList.add('is-dimmed');
      }
    });
  }

  // Jump to first matching theme
  const firstMatchIdx = SURAT_THEMES.findIndex(t => catKey === 'all' || t.category === catKey);
  if (firstMatchIdx !== -1) {
    renderSuratTheme(firstMatchIdx, { preserveAllFilter: catKey === 'all' });
  }
}

function syncSuratConceptFilterBar(catKey) {
  const bar = document.getElementById('suratConceptFilterBar');
  if (!bar || !catKey) return;
  currentSuratConceptFilter = catKey;
  let activePill = null;
  bar.querySelectorAll('.concept-filter-pill').forEach((p) => {
    const match = p.getAttribute('data-cat') === catKey;
    p.classList.toggle('is-active', match);
    if (match) activePill = p;
  });
  if (activePill && bar.scrollWidth > bar.clientWidth) {
    bar.scrollTo({
      left: Math.max(0, activePill.offsetLeft - bar.clientWidth / 2 + activePill.clientWidth / 2),
      behavior: 'smooth'
    });
  }
}

function initSuratConceptFilterScroll() {
  const bar = document.getElementById('suratConceptFilterBar');
  if (!bar) return;
  bar.addEventListener('wheel', (event) => {
    const max = bar.scrollWidth - bar.clientWidth;
    if (max <= 0) return;
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? bar.clientWidth : 1;
    const primary = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX;
    const next = Math.max(0, Math.min(max, bar.scrollLeft + primary * unit));
    if (next === bar.scrollLeft) return;
    event.preventDefault();
    bar.scrollLeft = next;
  }, { passive: false });
}

initSuratConceptFilterScroll();

function getSuratCintaExcerptForUnit(unit) {
  const clusterKey = unit.cluster || 'nagoya';
  const isDiamond = (unit.beds >= 4 || unit.lb >= 80);
  const clusterNames = { nagoya: 'Klaster Nagoya', tokyo: 'Klaster Tokyo', osaka: 'Klaster Osaka' };
  const cName = clusterNames[clusterKey] || 'Klaster Nagoya';

  let clusterPoint = {
    title: 'Nagoya: Dekat Pusat Fasilitas',
    desc: 'Nagoya menjadi lokasi pusat clubhouse dan kolam renang bersama di Jalan Tentara Pelajar (Poin 11). Menempatkan aktivitas sehat dan waktu santai keluarga hanya beberapa langkah dari pintu rumah.'
  };
  if (clusterKey === 'osaka') {
    clusterPoint = {
      title: 'Osaka: Denyut Koridor Utama',
      desc: 'Osaka menawarkan karakter dinamis di koridor Jalan Jenderal Sudirman (Poin 12). Konektivitas prima untuk keluarga aktif dan mobilitas tinggi menuju Solo Baru dan Sukoharjo kota.'
    };
  } else if (clusterKey === 'tokyo') {
    clusterPoint = {
      title: 'Tokyo: Enclave Privat 7 Unit',
      desc: 'Tokyo menghadirkan karakter enclave berskala mikro 7 unit yang intim (Poin 13). Menjamin kehangatan bertetangga, ketenangan maksimal, dan privasi tanpa kebisingan lalu-lalang.'
    };
  }

  const tierPoint = isDiamond ? {
    tier: 'Diamond Suite (4 KT · 3 KM)',
    desc: 'Empat kamar tidur dan tiga kamar mandi dengan garasi dalam ganda + carport (Poin 23, 24, 30). Dirancang leluasa untuk keluarga berkembang dengan pembagian zona privat di lantai atas.'
  } : {
    tier: 'Gold Signature (3 KT · 2 KM)',
    desc: 'Tiga kamar tidur, dua kamar mandi (basah & kering), serta garasi dalam terintegrasi dan carport (Poin 21, 22, 29). Proporsi ruang efisien dengan kenyamanan penuh tanpa ruang mubazir.'
  };

  const materialPoints = [
    { title: 'Mutu Beton K-225 & Footplat', short: 'Beton K-225 + Footplat', desc: 'Struktur rangka kolom bertulang dengan fondasi footplat dan batu kali kokoh tahan gempa (Poin 73-75).' },
    { title: 'Dinding Bata Merah & Plester Aci', short: 'Bata Merah + Plester Aci', desc: 'Bata merah alami berdaya redam suara tinggi, dilapisi cat eksterior weathershield tahan cuaca tropis (Poin 77-78).' },
    { title: 'Lantai Homogeneous 60×60 cm', short: 'Granit 60×60 cm', desc: 'Lantai granit HT bersih berpadu kusen aluminium powder coating matte dan pintu panel solid wood (Poin 79-81).' },
    { title: 'Sirkulasi Alami & Kaca 5mm', short: 'Kaca 5mm + Sirkulasi', desc: 'Cross ventilation dengan bukaan kaca lebar 5mm untuk pencahayaan matahari pagi yang menyehatkan (Poin 82-83).' },
    { title: 'Kamar Mandi Basah & Kering', short: 'KM Basah & Kering', desc: 'Pemisahan area basah dan kering dengan sanitasi kloset duduk, shower, serta instalasi water heater ready (Poin 86-87).' },
    { title: 'Smart Door Lock Multi-Akses', short: 'Smart Lock Multi-Akses', desc: 'Akses masuk digital menggunakan PIN, sidik jari, kartu RFID, dan smartphone aplikasi Andara Living (Poin 64).' }
  ];

  return {
    clusterName: cName,
    clusterPoint,
    tierPoint,
    materialPoints,
    officialQuote: isDiamond
      ? 'Lebih banyak ruang bagi orang-orang yang berarti. Empat kamar tidur dan tiga kamar mandi memberi Diamond keleluasaan hidup yang tenang.'
      : 'Ruang untuk keluarga dan hari-hari yang terus berjalan. Tiga kamar tidur dan dua kamar mandi memberi Gold susunan yang dekat dengan kebutuhan keluarga.'
  };
}

function getUnitClusterComparison(unit) {
  const clusterKey = unit.cluster || 'nagoya';
  const siblings = CATALOG_INVENTORY.filter(u => u.cluster === clusterKey);
  const avgLt = Math.round(siblings.reduce((acc, u) => acc + (u.lt || 60), 0) / siblings.length);
  const avgLb = Math.round(siblings.reduce((acc, u) => acc + (u.lb || 60), 0) / siblings.length);

  const diffLt = unit.lt - avgLt;
  const diffLb = unit.lb - avgLb;

  let ltComparisonText = `${unit.lt} m² (Sesuai rata-rata klaster)`;
  if (diffLt > 0) ltComparisonText = `${unit.lt} m² (+${diffLt} m² lebih lapang dari rata-rata ${avgLt} m²)`;
  else if (diffLt < 0) ltComparisonText = `${unit.lt} m² (Desain kompak optimal, hemat perawatan)`;

  let lbComparisonText = `${unit.lb} m² (Sesuai rata-rata klaster)`;
  if (diffLb > 0) lbComparisonText = `${unit.lb} m² (+${diffLb} m² ruang ekstra berkonsep 2 lantai)`;
  else if (diffLb < 0) lbComparisonText = `${unit.lb} m² (Efisiensi ruang cerdas)`;

  let positionTitle = 'Posisi Inner Nyaman';
  let positionAdvantage = 'Posisi di tengah barisan klaster, sangat tenang, jauh dari debu jalan, dan aman untuk anak bermain.';
  if (unit.pos === 'hook') {
    positionTitle = 'Posisi Hook 2 Muka Fasad';
    positionAdvantage = 'Memiliki 2 sisi bukaan pencahayaan dan sirkulasi alami, pekarangan samping lebih asri, serta nilai investasi tertinggi.';
  } else if (unit.pos === 'gate') {
    if (clusterKey === 'nagoya') {
      positionTitle = 'Akses Row 10m Dekat Clubhouse';
      positionAdvantage = 'Berada di jalur utama klaster dengan jalan terlebar (Row 10m) dan hanya beberapa meter dari The Park Clubhouse.';
    } else {
      positionTitle = 'Akses Boulevard Row 10m / Gate';
      positionAdvantage = 'Berada tepat di jalur utama Avenue Boulevard dengan jalan terlebar (Row 10m), akses keluar-masuk paling cepat.';
    }
  }

  // Differentiators based on specific unit
  let uniquePoints = [];
  if (clusterKey === 'nagoya') {
    if (unit.id.startsWith('A')) {
      uniquePoints = [
        'Kavling deret A menghadap koridor utama klaster dengan jalan paving lebar 7-10 meter.',
        'Pekarangan belakang privat ideal untuk taman tropis atau ruang makan terbuka semi-outdoor.',
        'Hanya 30-45 meter dari gerbang utama The Park Clubhouse dan Infinity Pool.'
      ];
    } else {
      uniquePoints = [
        'Kavling deret B memiliki akses paling cepat menuju fasilitas Clubhouse dan Mini Golf (hanya 20-30 meter).',
        'Pilihan harga masuk paling terjangkau (Best Value Perdana Rp 650 Juta) dengan spesifikasi 2 lantai utuh.',
        'Sirkulasi udara pagi sangat sejuk terlindung dari paparan matahari terik sore hari.'
      ];
    }
  } else if (clusterKey === 'osaka') {
    if (unit.id === 'A.08' || unit.id === 'A.09') {
      uniquePoints = [
        'Unit Big Lot Istimewa (Tanah 110 m²) – kavling terluas di Klaster Osaka.',
        'Kapasitas parkir hingga 3 kendaraan (Garasi dalam ganda + Carport kanopi).',
        'Memiliki halaman belakang dan samping luas untuk ruang kumpul keluarga besar.'
      ];
    } else {
      uniquePoints = [
        'Akses instan hanya 20-30 meter menuju koridor utama Jalan Jenderal Sudirman.',
        'Efisiensi mobilitas tertinggi bagi penghuni dengan ritme kerja dinamis di pusat Sukoharjo dan Solo.',
        'Struktur 2 lantai Japandi Modern dengan carport lapang dan jalan depan paving lebar.'
      ];
    }
  } else {
    // Tokyo
    if (unit.id === 'B.07') {
      uniquePoints = [
        'Kavling Terluas di Seluruh Kawasan The Park Townhouse (Tanah 125 m²).',
        'Posisi sudut (Hook) dengan area taman samping terluas.',
        'Enclave privat hanya 7 keluarga dengan keamanan gerbang mandiri.'
      ];
    } else {
      uniquePoints = [
        'Bagian dari enclave 7 unit dengan suasana kekeluargaan yang erat.',
        'Lingkungan paling senyap, bebas polusi suara dan sirkulasi kendaraan luar.',
        'Setiap unit dirancang dengan pencahayaan alami optimal dan void tangga elegan.'
      ];
    }
  }

  return {
    avgLt,
    avgLb,
    ltComparisonText,
    lbComparisonText,
    positionTitle,
    positionAdvantage,
    uniquePoints
  };
}

function getUnitSitePlanData(unit) {
  const clusterKey = unit.cluster || 'nagoya';
  const siteplanImgs = {
    nagoya: 'assets/drive/siteplan-nagoya.jpg?v=20261203_whatsapp2',
    osaka: 'assets/drive/siteplan_osaka_clean.webp?v=20261203_clean',
    tokyo: 'assets/drive/siteplan_cluster_1row.webp?v=20261203_clean'
  };

  // Coordinates percentages roughly mapped for pin placement
  const pinCoordinates = {
    // Nagoya
    'A.01': { x: 9.9, y: 58.5 }, 'A.02': { x: 9.9, y: 58.5 }, 'A.03': { x: 14.9, y: 58.5 },
    'A.04': { x: 20.0, y: 58.5 }, 'A.05': { x: 25.0, y: 58.5 }, 'A.06': { x: 29.9, y: 58.5 },
    'A.07': { x: 34.8, y: 58.5 }, 'A.07b': { x: 39.8, y: 58.5 }, 'A.08': { x: 44.8, y: 58.5 }, 'A.09': { x: 49.9, y: 58.5 },
    'B.02': { x: 69.2, y: 58.5 }, 'B.03': { x: 74.2, y: 58.5 }, 'B.04': { x: 79.1, y: 58.5 },
    'B.05': { x: 84.2, y: 58.5 }, 'B.06': { x: 89.8, y: 58.5 }, 'B.07': { x: 95.2, y: 58.5 },
    // Osaka
    'A.1': { x: 27.7, y: 69.3 }, 'A.2': { x: 29.9, y: 55.2 }, 'A.3': { x: 31.3, y: 41.5 },
    'A.4': { x: 32.8, y: 27.8 }, 'A.5': { x: 33.9, y: 14.2 },
    'A.6': { x: 65.6, y: 14.6 }, 'A.7': { x: 63.8, y: 29.1 }, 'A.8': { x: 62.0, y: 43.9 },
    'A.9': { x: 59.4, y: 60.8 },
    // Tokyo
    'B.1': { x: 35.7, y: 22.7 }, 'B.2': { x: 33.9, y: 36.1 }, 'B.3': { x: 32.4, y: 51.5 },
    'B.4': { x: 66.0, y: 34.2 }, 'B.5': { x: 64.5, y: 47.6 }, 'B.6': { x: 62.3, y: 60.5 },
    'B.7': { x: 60.5, y: 76.9 }
  };

  const cleanId = unit.id;
  const pin = pinCoordinates[cleanId] || { x: 50, y: 50 };

  return {
    img: siteplanImgs[clusterKey] || siteplanImgs.nagoya,
    pinX: pin.x,
    pinY: pin.y,
    facing: (unit.id.startsWith('A') || unit.cluster === 'osaka') ? 'Hadap Selatan (Pencahayaan Teduh Sejuk)' : 'Hadap Utara (Pencahayaan Pagi Alami)',
    roadRow: (unit.pos === 'gate' || unit.id === 'A.02')
      ? (clusterKey === 'nagoya' ? 'Row 10 Meter (Jalur Utama Klaster)' : 'Row 10 Meter (Avenue Boulevard)')
      : 'Row 7-8 Meter (Jalan Lingkungan Paving K-300)'
  };
}

let detailUnitLeafletMapInstance = null;
let detailUnitCircleLayers = [];
let detailUnitPoiMarkers = [];
let detailUnitCurrentCircleFilter = 'all';

function getUnitDetailMapPois(unit) {
  const clusterKey = (unit && unit.cluster) || 'nagoya';

  return [
    {
      cat: 'internal',
      circle: 1,
      shortName: 'Clubhouse',
      name: 'The Park Clubhouse & Infinity Pool',
      coords: [-7.6738, 110.8436],
      dist: clusterKey === 'nagoya' ? '35 m' : '648 m',
      time: clusterKey === 'nagoya' ? '30 dtk jalan kaki' : '2 mnt berkendara',
      desc: 'Pusat kebugaran gym, private lounge, cafe & kolam renang'
    },
    {
      cat: 'internal',
      circle: 1,
      shortName: 'Mini Golf',
      name: 'Mini Golf 9-Hole & Game Station 4K',
      coords: [-7.6740, 110.8440],
      dist: clusterKey === 'nagoya' ? '40 m' : '650 m',
      time: clusterKey === 'nagoya' ? '45 dtk jalan kaki' : '2 mnt berkendara',
      desc: 'Rekreasi keluarga berpadu PlayStation 5 & Nintendo'
    },
    {
      cat: 'internal',
      circle: 1,
      shortName: 'Smartgate',
      name: 'Smartgate RFID & Pos Keamanan 24 Jam',
      coords: [-7.6736, 110.8434],
      dist: '25 m',
      time: '20 dtk jalan kaki',
      desc: 'Satu gerbang akses terkontrol dengan kamera CCTV 4K'
    },
    {
      cat: 'olahraga',
      circle: 1,
      shortName: 'Gelora Merdeka',
      name: 'Kompleks Gelora Merdeka (Tennis & Jogging)',
      coords: [-7.6745, 110.8445],
      dist: '100 m',
      time: '1 mnt jalan kaki',
      desc: '6 lapangan tenis, stadion sepak bola & lintasan atletik'
    },
    {
      cat: 'kota',
      circle: 1,
      shortName: 'Jl. Sudirman',
      name: 'Koridor Utama Jalan Jenderal Sudirman',
      coords: [-7.6705, 110.8392],
      dist: clusterKey === 'osaka' ? '25 m' : clusterKey === 'tokyo' ? '40 m' : '600 m',
      time: clusterKey === 'nagoya' ? '1.5 mnt berkendara' : '20 dtk jalan kaki',
      desc: 'Akses arteri utama Sukoharjo menghubungkan Solo Baru'
    },
    {
      cat: 'edukasi',
      circle: 1,
      shortName: 'SMKN 1 / SMAN 3',
      name: 'SMK Negeri 1 & SMA Negeri 3 Sukoharjo',
      coords: [-7.6790, 110.8475],
      dist: '350 m',
      time: '2 mnt jalan kaki / 1 mnt kendaraan',
      desc: 'Pusat pendidikan negeri unggulan koridor kota'
    },
    {
      cat: 'kuliner',
      circle: 1,
      shortName: 'Ayam Mbah Karto',
      name: 'Sentra Kuliner Ayam Goreng Mbah Karto',
      coords: [-7.6780, 110.8410],
      dist: '800 m',
      time: '3 mnt berkendara',
      desc: 'Destinasi kuliner legendaris kebanggaan Sukoharjo'
    },
    {
      cat: 'belanja',
      circle: 2,
      shortName: 'Pasar Soekarno',
      name: 'Pasar Ir. Soekarno & Swalayan',
      coords: [-7.6795, 110.8440],
      dist: '1,2 km',
      time: '4 mnt berkendara',
      desc: 'Pusat belanja harian komprehensif kebutuhan rumah tangga'
    },
    {
      cat: 'medis',
      circle: 2,
      shortName: 'RSUD Soekarno',
      name: 'RSUD Ir. Soekarno & RS Indriati',
      coords: [-7.6855, 110.8410],
      dist: '1,8 km',
      time: '5 mnt berkendara',
      desc: 'Fasilitas rujukan kesehatan pemerintah & swasta modern'
    },
    {
      cat: 'publik',
      circle: 2,
      shortName: 'Alun-Alun',
      name: 'Alun-Alun Satya Negara & Pemkab',
      coords: [-7.6865, 110.8355],
      dist: '2,0 km',
      time: '6 mnt berkendara',
      desc: 'Pusat pemerintahan kabupaten, perbankan & taman kota'
    },
    {
      cat: 'belanja',
      circle: 3,
      shortName: 'The Park Mall',
      name: 'The Park Mall Solo Baru & Pakuwon',
      coords: [-7.6520, 110.8250],
      dist: '4,5 km',
      time: '8 mnt berkendara',
      desc: 'Pusat gaya hidup, bioskop XXI, dan ritel premium Solo Raya'
    },
    {
      cat: 'kota',
      circle: 3,
      shortName: 'Gerbang Tol',
      name: 'Akses Pintu Tol Trans Jawa',
      coords: [-7.6550, 110.8550],
      dist: '4,2 km',
      time: '7 mnt berkendara',
      desc: 'Konektivitas tol bebas hambatan menuju Semarang dan Surabaya'
    }
  ];
}

function getDetailPoiIconSvg(poi) {
  const stroke = 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
  const wrap = (paths) => `<svg viewBox="0 0 24 24" width="18" height="18" ${stroke} aria-hidden="true">${paths}</svg>`;
  const shortName = (poi.shortName || '').toLowerCase();

  if (poi.cat === 'internal') {
    if (shortName.includes('golf')) return wrap('<path d="M6 21V4"/><path d="M6 5l11 3.5L6 12"/>');
    if (shortName.includes('gate')) return wrap('<path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z"/><path d="M9 12l2 2 4-4"/>');
    return wrap('<path d="M3 21h18"/><path d="M5 21V8l7-4 7 4v13"/><path d="M9 21v-6h6v6"/>');
  }
  if (poi.cat === 'olahraga') return wrap('<circle cx="12" cy="12" r="8"/><path d="M12 4c2 2 2 6 0 8s-2 6 0 8"/><path d="M4 12c2-2 6-2 8 0s6 2 8 0"/>');
  if (poi.cat === 'kota') return wrap('<path d="M6 21L9 3"/><path d="M18 21L15 3"/><path d="M12 5v3M12 12v3M12 19v2"/>');
  if (poi.cat === 'edukasi') return wrap('<path d="M3 9l9-5 9 5-9 5z"/><path d="M7 11v5c0 1.5 3 3 5 3s5-1.5 5-3v-5"/>');
  if (poi.cat === 'kuliner') return wrap('<path d="M6 3v6a2 2 0 004 0V3"/><path d="M8 9v12"/><path d="M17 3c-1.4 1.2-2 3-2 5s.6 3 2 3 2-1 2-3-.6-3.8-2-5z"/><path d="M17 11v10"/>');
  if (poi.cat === 'belanja') return wrap('<path d="M5 8h14l1 12H4z"/><path d="M9 8V6a3 3 0 016 0v2"/>');
  if (poi.cat === 'medis') return wrap('<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>');
  if (poi.cat === 'publik') return wrap('<path d="M3 21h18"/><path d="M4 10h16"/><path d="M12 3l8 5H4z"/><path d="M6 10v8M10 10v8M14 10v8M18 10v8"/>');
  return wrap('<path d="M12 21s-7-6-7-11a7 7 0 0114 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>');
}

function initDetailUnitLeafletMap(unit) {
  if (typeof L === 'undefined') return;
  const container = document.getElementById('detailUnitLeafletMap');
  if (!container) return;

  if (detailUnitLeafletMapInstance) {
    try {
      detailUnitLeafletMapInstance.remove();
    } catch (_) { }
    detailUnitLeafletMapInstance = null;
  }

  const clusterCoords = {
    nagoya: [-7.6738726546957565, 110.84397833605674],
    osaka: [-7.670296745443235, 110.83933117795694],
    tokyo: [-7.670599344181913, 110.83923919943206]
  };

  const centerCoords = clusterCoords[unit.cluster] || clusterCoords.nagoya;

  const map = L.map('detailUnitLeafletMap', {
    center: centerCoords,
    zoom: 14.6,
    scrollWheelZoom: false,
    zoomControl: true,
    attributionControl: false
  });
  L.control.attribution({ position: 'bottomleft', prefix: false }).addTo(map);

  addBaseTileLayer(map);

  // Concentric Group Circles (Circle 1 - 3 radiating from this unit)
  const circle3 = L.circle(centerCoords, {
    radius: 4500,
    color: '#1d5138',
    weight: 2,
    dashArray: '8, 6',
    fillColor: '#80cbc4',
    fillOpacity: 0.08
  }).addTo(map).bindTooltip(`<b>Circle 3 · Radius Regional (4.5 km)</b><br>Sentra Solo Baru & Tol`, { direction: 'top' });

  const circle2 = L.circle(centerCoords, {
    radius: 2500,
    color: '#2e7d32',
    weight: 2,
    fillColor: '#a5d6a7',
    fillOpacity: 0.12
  }).addTo(map).bindTooltip(`<b>Circle 2 · Radius Urban (2.5 km)</b><br>RSUD, Pendidikan & Kota`, { direction: 'top' });

  const circle1 = L.circle(centerCoords, {
    radius: 1000,
    color: '#b48a3c',
    weight: 2.2,
    dashArray: '5, 5',
    fillColor: '#dfb96d',
    fillOpacity: 0.18
  }).addTo(map).bindTooltip(`<b>Circle 1 · Radius Inti (1.0 km)</b><br>Akses Jalan Kaki dari Kavling ${unit.id}`, { direction: 'top' });

  detailUnitCircleLayers = [circle3, circle2, circle1];

  // Custom Center Home Pin for this Unit
  const unitHomeIcon = L.divIcon({
    className: '',
    html: `
      <div class="unit-map-center-pin">
        <div class="umcp-pulse"></div>
        <div class="umcp-badge">
          <span class="umcp-dot"></span>
          <span>Kavling ${unit.id}</span>
        </div>
      </div>
    `,
    iconSize: [110, 36],
    iconAnchor: [55, 18]
  });

  const centerMarker = L.marker(centerCoords, { icon: unitHomeIcon, zIndexOffset: 2000 }).addTo(map);
  centerMarker.bindPopup(`
    <div class="unit-map-popup-card">
      <span class="umpc-tag">UNIT TERPILIH · KLASTER ${unit.cluster.toUpperCase()}</span>
      <strong class="umpc-title">Kavling ${unit.id} (${unit.type})</strong>
      <p class="umpc-meta">Luas Bangunan ${unit.lb} m² · Luas Tanah ${unit.lt} m²</p>
      <div class="umpc-status-row">
        <span class="umpc-status" style="color:${unit.status === 'Tersedia' ? '#2d6a4f' : '#b91c1c'};">${unit.status}</span>
        <span class="umpc-price">Rp ${unit.priceMillion} Juta</span>
      </div>
    </div>
  `);

  // Add All 3 Cluster Markers (Nagoya, Tokyo, Osaka)
  const allClusters = [
    { key: 'nagoya', name: 'Nagoya Townhouse', coords: [-7.6738726546957565, 110.84397833605674] },
    { key: 'tokyo', name: 'Tokyo Enclave', coords: [-7.670599344181913, 110.83923919943206] },
    { key: 'osaka', name: 'Osaka Boulevard', coords: [-7.670296745443235, 110.83933117795694] }
  ];

  allClusters.forEach(c => {
    const isCurrent = (c.key === unit.cluster);
    const cPinIcon = L.divIcon({
      className: '',
      html: `
        <div class="cluster-map-pin ${isCurrent ? 'is-current-cluster' : ''}" title="Klik untuk lihat klaster ${c.name}">
          <span class="cmp-dot"></span>
          <span class="cmp-name">${c.name}</span>
        </div>
      `,
      iconSize: [140, 28],
      iconAnchor: [70, 14]
    });

    const cMarker = L.marker(c.coords, { icon: cPinIcon, zIndexOffset: 2500 }).addTo(map);
    cMarker.bindPopup(`
      <div style="padding:6px 8px; font-family:var(--font-sans); text-align:center;">
        <strong style="color:#11332a; font-size:12px; display:block; margin-bottom:6px;">Klaster ${c.name}</strong>
        <button type="button" class="btn-primary-forest" onclick="selectClusterFromMapAndGoToPackages('${c.key}')" style="padding:4px 10px; font-size:10.5px; border-radius:4px; cursor:pointer;">
          Pilih Paket Klaster Ini (Kembali ke Pilihan Paket)
        </button>
      </div>
    `);
    cMarker.on('click', () => {
      selectClusterFromMapAndGoToPackages(c.key);
    });
  });

  // Nearest Target Facility Marker & Connecting Polyline Beam
  const nearestTargetCoords = (unit.cluster === 'nagoya')
    ? [-7.6738, 110.8436] // Clubhouse
    : (unit.cluster === 'osaka')
      ? [-7.6705, 110.8392] // Koridor Sudirman
      : [-7.6706, 110.8393]; // Tokyo Gate

  L.polyline([centerCoords, nearestTargetCoords], {
    color: '#dfb96d',
    weight: 3.5,
    dashArray: '6, 6',
    opacity: 0.95
  }).addTo(map);

  // Add All POI Markers
  detailUnitPoiMarkers = [];
  const pois = getUnitDetailMapPois(unit);

  pois.forEach((poi, pIdx) => {
    const isNearest = (pIdx === 0);
    const poiIcon = L.divIcon({
      className: '',
      html: `
        <div class="unit-poi-map-pin c-circle-${poi.circle} ${isNearest ? 'is-nearest-pin' : ''}">
          <span class="upmp-dot"></span>
          <span class="upmp-label">${poi.shortName}</span>
        </div>
      `,
      iconSize: [90, 24],
      iconAnchor: [45, 12]
    });

    const marker = L.marker(poi.coords, { icon: poiIcon, zIndexOffset: isNearest ? 1500 : 500 }).addTo(map);
    detailUnitPoiMarkers.push({ poi: poi, marker: marker });
    marker.bindPopup(`
      <div class="unit-poi-detail-popup">
        <div class="updp-header">
          <span class="updp-cat">${poi.cat.toUpperCase()}</span>
          <span class="updp-circle">CIRCLE ${poi.circle}</span>
        </div>
        <strong class="updp-title">${poi.name}</strong>
        <div class="updp-stats">
          <span class="updp-dist">Jarak: ${poi.dist}</span>
          <span class="updp-time">Waktu: ${poi.time}</span>
        </div>
        <p class="updp-desc">${poi.desc}</p>
      </div>
    `);

    detailUnitPoiMarkers.push({ marker, poi, index: pIdx });
  });

  detailUnitLeafletMapInstance = map;

  setTimeout(() => {
    if (detailUnitLeafletMapInstance) detailUnitLeafletMapInstance.invalidateSize();
  }, 200);
  setTimeout(() => {
    if (detailUnitLeafletMapInstance) detailUnitLeafletMapInstance.invalidateSize();
  }, 500);
}

function filterDetailUnitMapCircle(circleVal) {
  detailUnitCurrentCircleFilter = circleVal;

  document.querySelectorAll('#detailUnitCircleFilterBar .circle-pill-btn').forEach(btn => {
    btn.classList.toggle('is-active', btn.getAttribute('data-circle') == circleVal);
  });

  if (!detailUnitLeafletMapInstance) return;

  const clusterCoords = {
    nagoya: [-7.6738726546957565, 110.84397833605674],
    osaka: [-7.670296745443235, 110.83933117795694],
    tokyo: [-7.670599344181913, 110.83923919943206]
  };
  const unit = currentDetailUnitObj || { cluster: 'nagoya' };
  const center = clusterCoords[unit.cluster] || clusterCoords.nagoya;

  if (circleVal === 'all') {
    detailUnitLeafletMapInstance.flyTo(center, 14.6, { animate: true, duration: 0.7 });
  } else if (circleVal == 1) {
    detailUnitLeafletMapInstance.flyTo(center, 15.8, { animate: true, duration: 0.7 });
  } else if (circleVal == 2) {
    detailUnitLeafletMapInstance.flyTo(center, 14.5, { animate: true, duration: 0.7 });
  } else if (circleVal == 3) {
    detailUnitLeafletMapInstance.flyTo(center, 13.2, { animate: true, duration: 0.7 });
  }
}

function focusDetailUnitPoiOnMap(poiIdx) {
  const pois = getUnitDetailMapPois(currentDetailUnitObj);
  const p = pois[poiIdx];
  if (p && detailUnitLeafletMapInstance) {
    detailUnitLeafletMapInstance.flyTo(p.coords, 16.5, { animate: true, duration: 0.8 });
    const targetMarker = detailUnitPoiMarkers.find(m => m.index === poiIdx);
    if (targetMarker) {
      setTimeout(() => targetMarker.marker.openPopup(), 850);
    }
  }
}

function focusNearestFacilityOnMap() {
  focusDetailUnitPoiOnMap(0);
}

function getUnitNearbyRadiusData(unit) {
  const clusterKey = unit.cluster || 'nagoya';

  let nearestHighlight = {
    title: 'The Park Clubhouse & Infinity Pool',
    distance: '35 Meter',
    time: '30 Detik Jalan Kaki',
    tag: 'FASILITAS INTERNAL UTAMA'
  };

  if (clusterKey === 'osaka') {
    nearestHighlight = {
      title: 'Koridor Utama Jl. Jenderal Sudirman',
      distance: '25 Meter',
      time: '20 Detik Jalan Kaki',
      tag: 'AKSES KORIDOR KOTA'
    };
  } else if (clusterKey === 'tokyo') {
    nearestHighlight = {
      title: 'Gerbang Enclave Privat Tokyo',
      distance: '15 Meter',
      time: '15 Detik Jalan Kaki',
      tag: 'AKSES ENCLAVE MANDIRI'
    };
  }

  // POI List with distances tailored to cluster (Clean line SVGs per /unslop)
  const poiList = [
    {
      cat: 'internal',
      icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 12c2.5-2 5-2 7.5 0s5 2 7.5 0 5-2 5 0M2 17c2.5-2 5-2 7.5 0s5 2 7.5 0 5-2 5 0M12 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/></svg>',
      name: 'Private Clubhouse & Infinity Pool',
      dist: clusterKey === 'nagoya' ? '35 m' : '648 m',
      time: clusterKey === 'nagoya' ? '30 dtk jalan kaki' : '2 mnt berkendara',
      desc: 'Pusat kebugaran gym, lounge, cafe resto & kolam renang'
    },
    {
      cat: 'internal',
      icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 22h16M12 2v20M12 4l7 4-7 4"/></svg>',
      name: 'Mini Golf 9-Hole & Game Station 4K',
      dist: clusterKey === 'nagoya' ? '40 m' : '650 m',
      time: clusterKey === 'nagoya' ? '45 dtk jalan kaki' : '2 mnt berkendara',
      desc: 'Rekreasi keluarga berpadu PlayStation 5 & Nintendo'
    },
    {
      cat: 'internal',
      icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
      name: 'Smartgate RFID & Pos Keamanan 24 Jam',
      dist: '25 m',
      time: '20 dtk jalan kaki',
      desc: 'Satu gerbang akses terkontrol dengan kamera CCTV 4K'
    },
    {
      cat: 'olahraga',
      icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a10 10 0 0 1 0 20M2 12a10 10 0 0 1 20 0"/></svg>',
      name: 'Kompleks Gelora Merdeka (Tennis & Jogging)',
      dist: '100 m',
      time: '1 mnt jalan kaki',
      desc: '6 lapangan tenis, stadion sepak bola, lintasan lari atletik'
    },
    {
      cat: 'kota',
      icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19L8 5M20 19l-4-14M12 5v3M12 11v3M12 17v3"/></svg>',
      name: 'Koridor Jalan Jenderal Sudirman',
      dist: clusterKey === 'osaka' ? '25 m' : clusterKey === 'tokyo' ? '40 m' : '600 m',
      time: clusterKey === 'nagoya' ? '1.5 mnt berkendara' : '20 dtk jalan kaki',
      desc: 'Akses arteri utama Sukoharjo menghubungkan Solo Baru'
    },
    {
      cat: 'edukasi',
      icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
      name: 'SMK Negeri 1 & SMA Negeri 3 Sukoharjo',
      dist: '350 m',
      time: '2 mnt jalan kaki / 1 mnt kendaraan',
      desc: 'Pusat pendidikan negeri unggulan koridor kota'
    },
    {
      cat: 'kuliner',
      icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8zM6 1v3M10 1v3M14 1v3"/></svg>',
      name: 'Sentra Kuliner Ayam Goreng Mbah Karto',
      dist: '800 m',
      time: '3 mnt berkendara',
      desc: 'Destinasi kuliner legendaris kebanggaan Sukoharjo'
    },
    {
      cat: 'belanja',
      icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>',
      name: 'Pasar Ir. Soekarno & Pusat Swalayan',
      dist: '1,2 km',
      time: '4 mnt berkendara',
      desc: 'Pusat belanja harian komprehensif kebutuhan rumah tangga'
    },
    {
      cat: 'medis',
      icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M12 8v8M8 12h8"/></svg>',
      name: 'RSUD Ir. Soekarno & RS Indriati',
      dist: '1,8 km',
      time: '5 mnt berkendara',
      desc: 'Fasilitas rujukan kesehatan pemerintah & swasta modern'
    },
    {
      cat: 'publik',
      icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V6M12 6a5 5 0 1 0-5 5c0 2 1.5 3.5 3 4M12 6a5 5 0 1 1 5 5c0 2-1.5 3.5-3 4M8 19h8"/></svg>',
      name: 'Alun-Alun Satya Negara & Pemerintahan',
      dist: '2,0 km',
      time: '6 mnt berkendara',
      desc: 'Pusat pemerintahan kabupaten, perbankan & ruang hijau warga'
    }
  ];

  return {
    nearestHighlight,
    poiList
  };
}

function getMaterialPointIconSvg(title) {
  const stroke = 'fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"';
  const wrap = (paths) => `<svg viewBox="0 0 24 24" width="12" height="12" ${stroke} aria-hidden="true">${paths}</svg>`;
  const t = (title || '').toLowerCase();

  if (t.includes('lock')) return wrap('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/><circle cx="12" cy="15.5" r="1"/>');
  if (t.includes('beton')) return wrap('<path d="M4 8l8-4 8 4-8 4z"/><path d="M4 12l8 4 8-4M4 16l8 4 8-4"/>');
  if (t.includes('dinding')) return wrap('<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 10h18M3 15h18M9 5v5M15 10v5M9 15v4"/>');
  if (t.includes('lantai')) return wrap('<rect x="3" y="3" width="18" height="18" rx="1"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>');
  if (t.includes('kaca') || t.includes('sirkulasi')) return wrap('<rect x="4" y="4" width="16" height="16" rx="1"/><path d="M12 4v16M4 12h16"/>');
  if (t.includes('mandi')) return wrap('<path d="M12 3s6 6 6 11a6 6 0 01-12 0c0-5 6-11 6-11z"/>');
  return wrap('<path d="M5 12l5 5 9-10"/>');
}

function renderUnitDetailFullExtensions(unit) {
  renderUnitDetailFloorplanAndCustomizer(unit);
  renderDetailAddonsSection(unit);
  // 1. Surat Cinta Unit Excerpt
  const scData = getSuratCintaExcerptForUnit(unit);
  const scContainer = document.getElementById('detailSuratCintaSec');
  if (scContainer) {
    scContainer.innerHTML = `
      <div class="detail-sec-head">
        <h3 class="detail-sec-title">Kutipan Surat untuk Kavling ${unit.id}</h3>
      </div>
      <div class="unit-surat-excerpt-card">
        <blockquote class="unit-surat-quote">
          "${scData.officialQuote}"
        </blockquote>
        <div class="unit-surat-points-grid">
          <div class="unit-surat-item">
            <div class="usi-badge">KLASTER</div>
            <strong class="usi-title">${scData.clusterPoint.title}</strong>
            <p class="usi-text">${scData.clusterPoint.desc}</p>
          </div>
          <div class="unit-surat-item">
            <div class="usi-badge">TIPE RUANG</div>
            <strong class="usi-title">${scData.tierPoint.tier}</strong>
            <p class="usi-text">${scData.tierPoint.desc}</p>
          </div>
        </div>
        <div class="unit-surat-material-strip">
          <div class="usm-head">
            <span class="usm-label">Spesifikasi Material Resmi</span>
            <span class="usm-count">${scData.materialPoints.length} Standar</span>
          </div>
          <div class="usm-tags">
            ${scData.materialPoints.map(m => `
              <div class="usm-pill" title="${m.title}. ${m.desc}">
                <span class="usm-icon" aria-hidden="true">${getMaterialPointIconSvg(m.title)}</span>
                <span class="usm-text">${m.short || m.title}</span>
              </div>
            `).join('')}
          </div>
        </div>
        <div class="unit-surat-action">
          <button type="button" class="btn-read-full-surat" onclick="switchLandingTab('SuratCinta'); closeUnitDetail();">
            <span>Baca 99 Keunggulan Lengkap di Surat Cinta</span>
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
        </div>
      </div>
    `;
  }

  // 2. Unit Cluster Comparison Matrix
  const compData = getUnitClusterComparison(unit);
  const compContainer = document.getElementById('detailClusterComparisonSec');
  if (compContainer) {
    compContainer.innerHTML = `
      <div class="ud-comp-block">
        <span class="ud-comp-kicker">Kelebihan Kavling ${unit.id} vs Unit Lain</span>
        <ul class="ud-comp-list">
          ${compData.uniquePoints.map(pt => `
            <li>
              <span class="ud-comp-check" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              </span>
              <span>${pt}</span>
            </li>
          `).join('')}
        </ul>
        <div class="ud-comp-metrics">
          <div class="ud-comp-metric">
            <span class="ud-comp-metric-label">LUAS TANAH</span>
            <strong>${unit.lt} m²</strong>
            <small>${compData.ltComparisonText}</small>
          </div>
          <div class="ud-comp-metric">
            <span class="ud-comp-metric-label">LUAS BANGUNAN</span>
            <strong>${unit.lb} m²</strong>
            <small>${compData.lbComparisonText}</small>
          </div>
        </div>
        <div class="ud-comp-position">
          <span class="ud-comp-position-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          </span>
          <div>
            <strong>${compData.positionTitle}</strong>
            <p>${compData.positionAdvantage}</p>
          </div>
        </div>
      </div>
    `;
  }

  // 3. Site Plan & Pin Location
  const spData = getUnitSitePlanData(unit);
  const spContainer = document.getElementById('detailSitePlanSec');
  if (spContainer) {
    const facingShort = spData.facing.replace(/\s*\(.*\)\s*/, '');
    const roadShort = spData.roadRow.replace(/\s*\(.*\)\s*/, '');
    const clusterRoadLabels = { nagoya: 'NAGOYA ROAD 7 M', tokyo: 'TOKYO ROAD 7 M', osaka: 'OSAKA ROAD 7 M' };
    const roadLabel = clusterRoadLabels[unit.cluster] || 'NAGOYA ROAD 7 M';
    const statusClass = unit.status === 'Tersedia' ? 'is-avail' : unit.status === 'Booking' ? 'is-booking' : 'is-sold';
    spContainer.innerHTML = `
      <div class="detail-sec-head ud-sec-head">
        <div>
          <span class="ud-kicker">LOKASI STRATEGIS</span>
          <h3 class="detail-sec-title ud-section-title">Posisi Kavling ${unit.id} pada Masterplan</h3>
        </div>
      </div>

      <div class="ud-siteplan-card">
        <div class="siteplan-frame">
          <img src="${spData.img}" alt="Site Plan Klaster ${unit.cluster}" class="siteplan-img" />
          <div class="ud-siteplan-topbar">
            <span class="ud-siteplan-status ${statusClass}">${unit.status}</span>
            <span class="ud-siteplan-lot">Kavling ${unit.id}</span>
          </div>
          <div class="siteplan-pin-marker" style="left: ${spData.pinX}%; top: ${spData.pinY}%;">
            <div class="pin-pulse"></div>
            <div class="pin-badge">
              <span class="pin-dot"></span>
              <span>Kavling ${unit.id}</span>
            </div>
          </div>
          <div class="ud-siteplan-road"><span>${roadLabel}</span></div>
        </div>

        <div class="siteplan-meta-strip">
          <div class="sp-meta-item">
            <span class="ud-meta-icon is-gold" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
            </span>
            <div class="ud-meta-text">
              <span class="sp-lbl">Orientasi</span>
              <strong class="sp-val" title="${spData.facing}">${facingShort}</strong>
            </div>
          </div>
          <div class="sp-meta-item">
            <span class="ud-meta-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 16v3M20 16v3M3 13l1.6-4.6A2 2 0 0 1 6.5 7h11a2 2 0 0 1 1.9 1.4L21 13v4H3v-4z"/><circle cx="7.5" cy="14" r="1"/><circle cx="16.5" cy="14" r="1"/></svg>
            </span>
            <div class="ud-meta-text">
              <span class="sp-lbl">Lebar Jalan</span>
              <strong class="sp-val" title="${spData.roadRow}">${roadShort}</strong>
            </div>
          </div>
          <div class="sp-meta-item">
            <span class="ud-meta-icon is-green" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><circle cx="12" cy="12" r="5"/></svg>
            </span>
            <div class="ud-meta-text">
              <span class="sp-lbl">Status</span>
              <span class="ud-meta-status ${statusClass}">${unit.status}</span>
            </div>
          </div>
          <div class="sp-meta-item">
            <span class="ud-meta-icon is-gold" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
            </span>
            <div class="ud-meta-text">
              <span class="sp-lbl">Legalitas</span>
              <strong class="sp-val">SHM ${unit.lt} m²</strong>
            </div>
          </div>
        </div>

        <div class="siteplan-action-row">
          <button type="button" class="btn-open-siteplan-tab" onclick="switchLandingTab('SitePlan'); closeUnitDetail();">
            <span class="ud-btn-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/></svg>
            </span>
            <span class="ud-btn-label">Buka Master Site Plan Interaktif Lengkap</span>
            <svg class="ud-btn-arrow" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>
          </button>
        </div>
      </div>
    `;
  }

  // 4. Radius POI & Fasilitas Terdekat (Ruang Peta Unit dengan Leaflet Circle 1 - 3)
  const radData = getUnitNearbyRadiusData(unit);
  const mapPois = getUnitDetailMapPois(unit);
  const radContainer = document.getElementById('detailNearbyRadiusSec');
  if (radContainer) {
    radContainer.innerHTML = `
      <div class="detail-sec-head">
        <h3 class="detail-sec-title">Aksesibilitas & Jarak Tempuh Kavling ${unit.id}</h3>
      </div>

      <!-- Hero Nearest Highlight Card with Direct Map Focus -->
      <div class="unit-nearest-hero-card">
        <div class="unh-header-strip">
          <span class="unh-tag">${radData.nearestHighlight.tag}</span>
          <button type="button" class="btn-unh-focus-map" onclick="focusNearestFacilityOnMap()">
            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/></svg>
            <span>Fokus di Peta</span>
          </button>
        </div>
        <div class="unh-row">
          <div class="unh-left">
            <span class="unh-sub">Paling Dekat Dengan:</span>
            <h4 class="unh-title">${radData.nearestHighlight.title}</h4>
          </div>
          <div class="unh-right">
            <span class="unh-dist">${radData.nearestHighlight.distance}</span>
            <span class="unh-time">${radData.nearestHighlight.time}</span>
          </div>
        </div>
      </div>

      <!-- Interactive Leaflet Map Circle 1 - 3 -->
      <div class="unit-detail-map-frame">
        <div class="udm-header-bar">
          <div class="udm-title-block">
            <span class="udm-badge">PETA RADIUS INTERAKTIF LEAFLET</span>
            <span class="udm-subtitle">Circle 1 (1 km) · Circle 2 (2.5 km) · Circle 3 (4.5 km)</span>
          </div>
        </div>

        <!-- Dropdown Filter Controls Bar -->
        <div class="detail-map-filter-controls-wrap">
          <div class="dmf-group">
            <label class="dmf-label" for="detailMapRadiusSelect">Filter Radius:</label>
            <select class="dmf-select" id="detailMapRadiusSelect" onchange="applyDetailMapFilters()">
              <option value="all">Semua Radius Jarak</option>
              <option value="1">Circle 1 (≤ 1.0 km · Inti)</option>
              <option value="2">Circle 2 (≤ 2.5 km · Urban)</option>
              <option value="3">Circle 3 (≤ 4.5 km · Regional)</option>
            </select>
          </div>
          <div class="dmf-group">
            <label class="dmf-label" for="detailMapFacilitySelect">Filter Fasilitas:</label>
            <select class="dmf-select" id="detailMapFacilitySelect" onchange="applyDetailMapFilters()">
              <option value="all">Semua Fasilitas</option>
              <option value="internal">Clubhouse & Internal</option>
              <option value="edukasi">Pendidikan & Sekolah</option>
              <option value="kesehatan">Kesehatan & RSUD</option>
              <option value="belanja">Belanja & Koridor Kota</option>
              <option value="transportasi">Transportasi & Akses</option>
              <option value="olahraga">Olahraga & Rekreasi</option>
            </select>
          </div>
        </div>

        <!-- Circle Filter Pills -->
        <div class="detail-unit-circle-filter-bar" id="detailUnitCircleFilterBar">
          <button type="button" class="circle-pill-btn is-active" data-circle="all" onclick="filterDetailUnitMapCircle('all')">
            <span>Semua Circle</span>
          </button>
          <button type="button" class="circle-pill-btn" data-circle="1" onclick="filterDetailUnitMapCircle(1)">
            <span class="cpb-indicator circle-1"></span>
            <span>Circle 1 (≤ 1.0 km)</span>
          </button>
          <button type="button" class="circle-pill-btn" data-circle="2" onclick="filterDetailUnitMapCircle(2)">
            <span class="cpb-indicator circle-2"></span>
            <span>Circle 2 (2.5 km)</span>
          </button>
          <button type="button" class="circle-pill-btn" data-circle="3" onclick="filterDetailUnitMapCircle(3)">
            <span class="cpb-indicator circle-3"></span>
            <span>Circle 3 (4.5 km)</span>
          </button>
        </div>

        <div class="detail-unit-map-wrapper">
          <div id="detailUnitLeafletMap" class="detail-unit-leaflet-map"></div>
          <div class="detail-unit-map-legend">
            <div class="duml-item"><span class="duml-dot gold"></span><span>Circle 1: Inti (1 km)</span></div>
            <div class="duml-item"><span class="duml-dot green"></span><span>Circle 2: Urban (2.5 km)</span></div>
            <div class="duml-item"><span class="duml-dot dark"></span><span>Circle 3: Regional (4.5 km)</span></div>
          </div>
        </div>
      </div>

      <!-- POI Distance Matrix Grid (Click to focus on Map) -->
      <div class="udm-poi-section-head">
        <span class="upsh-title">12 TITIK FASILITAS TERHUBUNG DENGAN KAVLING ${unit.id}:</span>
        <span class="upsh-hint">Klik kartu untuk menyorot lokasi di peta · Gulir daftar untuk melihat 12 titik</span>
      </div>
      <div class="unit-poi-radius-grid" tabindex="0" aria-label="Daftar 12 titik fasilitas terdekat, gulir untuk melihat semuanya">
        ${mapPois.map((poi, idx) => `
          <div class="poi-radius-card" onclick="focusDetailUnitPoiOnMap(${idx})" title="Klik untuk melihat lokasi ${poi.name} pada peta" style="cursor: pointer;">
            <div class="prc-icon circle-${poi.circle}">
              ${getDetailPoiIconSvg(poi)}
            </div>
            <div class="prc-body">
              <div class="prc-title-row">
                <strong class="prc-title">${poi.name}</strong>
                <span class="prc-dist-badge">${poi.dist}</span>
              </div>
              <p class="prc-desc">${poi.desc}</p>
              <div class="prc-time-tag">
                <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                <span>${poi.time}</span>
                <span class="prc-cat-pill">${poi.cat.toUpperCase()}</span>
              </div>
            </div>
          </div>
        `).join('')}
      </div>

      <div class="unit-radius-action-row">
        <button type="button" class="btn-open-leaf-map" onclick="switchLandingTab('Beranda'); closeUnitDetail(); setTimeout(() => { const el = document.getElementById('secLokasiRadius'); if (el) el.scrollIntoView({ behavior: 'smooth' }); }, 300);">
          <span>Jelajahi Peta Interaktif Leaflet 17 Titik POI di Beranda</span>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </button>
      </div>
    `;

    // Initialize the Leaflet Map specifically for this unit
    setTimeout(() => {
      initDetailUnitLeafletMap(unit);
    }, 100);
  }
}

let currentSuratThemeIdx = 0;
let currentSpecType = 'gold';
let currentPriceCluster = 'nagoya';

const PRICE_CATALOG = {
  nagoya: [
    { id: 'Nagoya A.02', spec: 'LB 95 m² · LT 88 m²', ck: 'Rp 925.000.000', ct12: 'Rp 972.000.000', ct24: 'Rp 1.064.000.000', kpr: 'Rp 972.000.000' },
    { id: 'Nagoya A.03', spec: 'LB 95 m² · LT 88 m²', ck: 'Rp 910.000.000', ct12: 'Rp 956.000.000', ct24: 'Rp 1.047.000.000', kpr: 'Rp 956.000.000' },
    { id: 'Nagoya A.04', spec: 'LB 95 m² · LT 88 m²', ck: 'Rp 890.000.000', ct12: 'Rp 935.000.000', ct24: 'Rp 1.024.000.000', kpr: 'Rp 935.000.000' },
    { id: 'Nagoya A.05', spec: 'LB 70 m² · LT 88 m²', ck: 'Rp 800.000.000', ct12: 'Rp 840.000.000', ct24: 'Rp 920.000.000', kpr: 'Rp 840.000.000' },
    { id: 'Nagoya A.06', spec: 'LB 70 m² · LT 88 m²', ck: 'Rp 800.000.000', ct12: 'Rp 840.000.000', ct24: 'Rp 920.000.000', kpr: 'Rp 840.000.000' },
    { id: 'Nagoya A.07', spec: 'LB 95 m² · LT 88 m²', ck: 'Rp 890.000.000', ct12: 'Rp 935.000.000', ct24: 'Rp 1.024.000.000', kpr: 'Rp 935.000.000' },
    { id: 'Nagoya A.08', spec: 'LB 95 m² · LT 88 m²', ck: 'Rp 920.000.000', ct12: 'Rp 966.000.000', ct24: 'Rp 1.058.000.000', kpr: 'Rp 966.000.000' },
    { id: 'Nagoya A.09', spec: 'LB 95 m² · LT 88 m²', ck: 'Rp 935.000.000', ct12: 'Rp 982.000.000', ct24: 'Rp 1.076.000.000', kpr: 'Rp 982.000.000' },
    { id: 'Nagoya B.02', spec: 'LB 75 m² · LT 63 m²', ck: 'Rp 650.000.000', ct12: 'Rp 683.000.000', ct24: 'Rp 748.000.000', kpr: 'Rp 683.000.000' },
    { id: 'Nagoya B.03', spec: 'LB 75 m² · LT 63 m²', ck: 'Rp 650.000.000', ct12: 'Rp 683.000.000', ct24: 'Rp 748.000.000', kpr: 'Rp 683.000.000' },
    { id: 'Nagoya B.04', spec: 'LB 75 m² · LT 63 m²', ck: 'Rp 650.000.000', ct12: 'Rp 683.000.000', ct24: 'Rp 748.000.000', kpr: 'Rp 683.000.000' },
    { id: 'Nagoya B.05', spec: 'LB 80 m² · LT 99 m²', ck: 'Rp 925.000.000', ct12: 'Rp 972.000.000', ct24: 'Rp 1.064.000.000', kpr: 'Rp 972.000.000' },
    { id: 'Nagoya B.06', spec: 'LB 110 m² · LT 99 m²', ck: 'Rp 1.045.000.000', ct12: 'Rp 1.098.000.000', ct24: 'Rp 1.202.000.000', kpr: 'Rp 1.098.000.000' },
    { id: 'Nagoya B.07', spec: 'LB 110 m² · LT 99 m²', ck: 'Rp 1.095.000.000', ct12: 'Rp 1.150.000.000', ct24: 'Rp 1.260.000.000', kpr: 'Rp 1.150.000.000' }
  ],
  tokyo: [
    { id: 'Tokyo B.01', spec: 'LB 95 m² · LT 90 m²', ck: 'Rp 960.000.000', ct12: 'Rp 1.008.000.000', ct24: 'Rp 1.104.000.000', kpr: 'Rp 1.008.000.000' },
    { id: 'Tokyo B.02', spec: 'LB 95 m² · LT 90 m²', ck: 'Rp 940.000.000', ct12: 'Rp 987.000.000', ct24: 'Rp 1.081.000.000', kpr: 'Rp 987.000.000' },
    { id: 'Tokyo B.03', spec: 'LB 60 m² · LT 93 m²', ck: 'Rp 775.000.000', ct12: 'Rp 814.000.000', ct24: 'Rp 892.000.000', kpr: 'Rp 814.000.000' },
    { id: 'Tokyo B.04', spec: 'LB 95 m² · LT 90 m²', ck: 'Rp 960.000.000', ct12: 'Rp 1.008.000.000', ct24: 'Rp 1.104.000.000', kpr: 'Rp 1.008.000.000' },
    { id: 'Tokyo B.05', spec: 'LB 95 m² · LT 90 m²', ck: 'Rp 940.000.000', ct12: 'Rp 987.000.000', ct24: 'Rp 1.081.000.000', kpr: 'Rp 987.000.000' },
    { id: 'Tokyo B.06', spec: 'LB 70 m² · LT 90 m²', ck: 'Rp 850.000.000', ct12: 'Rp 893.000.000', ct24: 'Rp 978.000.000', kpr: 'Rp 893.000.000' },
    { id: 'Tokyo B.07', spec: 'LB 95 m² · LT 125 m²', ck: 'Rp 1.090.000.000', ct12: 'Rp 1.145.000.000', ct24: 'Rp 1.254.000.000', kpr: 'Rp 1.145.000.000' }
  ],
  osaka: [
    { id: 'Osaka A.01', spec: 'LB 95 m² · LT 90 m²', ck: 'Rp 960.000.000', ct12: 'Rp 1.008.000.000', ct24: 'Rp 1.104.000.000', kpr: 'Rp 1.008.000.000' },
    { id: 'Osaka A.02', spec: 'LB 95 m² · LT 90 m²', ck: 'Rp 930.000.000', ct12: 'Rp 977.000.000', ct24: 'Rp 1.070.000.000', kpr: 'Rp 977.000.000' },
    { id: 'Osaka A.03', spec: 'LB 70 m² · LT 90 m²', ck: 'Rp 840.000.000', ct12: 'Rp 882.000.000', ct24: 'Rp 966.000.000', kpr: 'Rp 882.000.000' },
    { id: 'Osaka A.04', spec: 'LB 95 m² · LT 90 m²', ck: 'Rp 930.000.000', ct12: 'Rp 977.000.000', ct24: 'Rp 1.070.000.000', kpr: 'Rp 977.000.000' },
    { id: 'Osaka A.05', spec: 'LB 95 m² · LT 90 m²', ck: 'Rp 960.000.000', ct12: 'Rp 1.008.000.000', ct24: 'Rp 1.104.000.000', kpr: 'Rp 1.008.000.000' },
    { id: 'Osaka A.06', spec: 'LB 95 m² · LT 100 m²', ck: 'Rp 1.025.000.000', ct12: 'Rp 1.077.000.000', ct24: 'Rp 1.179.000.000', kpr: 'Rp 1.077.000.000' },
    { id: 'Osaka A.07', spec: 'LB 70 m² · LT 100 m²', ck: 'Rp 905.000.000', ct12: 'Rp 951.000.000', ct24: 'Rp 1.041.000.000', kpr: 'Rp 951.000.000' },
    { id: 'Osaka A.08', spec: 'LB 80 m² · LT 110 m²', ck: 'Rp 1.005.000.000', ct12: 'Rp 1.056.000.000', ct24: 'Rp 1.156.000.000', kpr: 'Rp 1.056.000.000' },
    { id: 'Osaka A.09', spec: 'LB 110 m² · LT 110 m²', ck: 'Rp 1.150.000.000', ct12: 'Rp 1.208.000.000', ct24: 'Rp 1.323.000.000', kpr: 'Rp 1.208.000.000' }
  ]
};

const SURAT_POINT_ICONS = {
  pin: '<path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10Z"/><circle cx="12" cy="11" r="2.2"/>',
  route: '<circle cx="6" cy="18" r="2.4"/><circle cx="18" cy="6" r="2.4"/><path d="M8.4 18h4.1a3.5 3.5 0 0 0 0-7H10a3.5 3.5 0 0 1 0-7h5.6"/>',
  activity: '<circle cx="14.5" cy="5" r="1.8"/><path d="M12 9.5l-2.8 2.2 1.6 3.3-2.6 4.5"/><path d="M12 9.5l3.2 1.8 2.3-1.1"/><path d="M11.6 12l3.1 1.4.8 4.6"/>',
  ball: '<circle cx="12" cy="12" r="8.5"/><path d="M5.2 7.2c3.4 2 5.6 5.2 6.4 9.8"/><path d="M18.8 16.8c-3.4-2-5.6-5.2-6.4-9.8"/>',
  users: '<circle cx="9" cy="8" r="3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><circle cx="17" cy="9" r="2.2"/><path d="M15.5 14.2A4.5 4.5 0 0 1 20.5 19"/>',
  school: '<path d="M3 9l9-4 9 4-9 4-9-4Z"/><path d="M7 11.2V16c1.4 1.2 3.1 1.8 5 1.8s3.6-.6 5-1.8v-4.8"/><path d="M21 9v5"/>',
  cart: '<circle cx="9" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/><path d="M3 4h2.2l2.2 10.2h10.4L20 7H6"/>',
  building: '<path d="M4 20h16"/><path d="M6 20V9l6-4 6 4v11"/><path d="M10 20v-5h4v5"/><path d="M9.5 11h5"/>',
  food: '<path d="M7 3v8a2 2 0 0 0 4 0V3"/><path d="M9 3v18"/><path d="M16 3c-1.4 1.8-2 3.8-2 6 0 1.6.7 2.8 2 3v9"/>',
  home: '<path d="M4 11l8-6 8 6"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>',
  tree: '<path d="M12 21v-6"/><path d="M8 15a4 4 0 0 1-1-7.9A5 5 0 0 1 17 6a4 4 0 0 1-1 9H8Z"/>',
  ruler: '<path d="M4 16.5L16.5 4 20 7.5 7.5 20 4 16.5Z"/><path d="M8 12.5l1.8 1.8M11 9.5l1.8 1.8M14 6.5l1.8 1.8"/>',
  bed: '<path d="M3 18v-7h18v7"/><path d="M3 14h18"/><path d="M6 11V7h12v4"/><path d="M6 18v2M18 18v2"/>',
  bath: '<path d="M4 12h16"/><path d="M6 12v4a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3v-4"/><path d="M7 12V6.5A2.5 2.5 0 0 1 12 6"/><path d="M8 21l-.5 1M16 21l.5 1"/>',
  sofa: '<path d="M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3"/><path d="M3 12a2 2 0 0 1 4 0v3h10v-3a2 2 0 0 1 4 0v5H3v-5Z"/><path d="M6 17v2M18 17v2"/>',
  car: '<path d="M5 16h14l-1.4-4.5A2 2 0 0 0 15.7 10H8.3a2 2 0 0 0-1.9 1.5L5 16Z"/><path d="M4 16v3h3v-3M17 16v3h3v-3"/><path d="M7.5 13h9"/>',
  water: '<path d="M12 3s5.5 6.2 5.5 10.2a5.5 5.5 0 0 1-11 0C6.5 9.2 12 3 12 3Z"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l8-8"/><path d="M16 7l2 2M14 9l2 2"/>',
  game: '<rect x="3" y="7" width="18" height="10" rx="4"/><path d="M8 10v4M6 12h4"/><circle cx="15.5" cy="11" r=".8"/><circle cx="18" cy="13" r=".8"/>',
  light: '<path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.5.4.8 1 .8 1.7h5.6c0-.7.3-1.3.8-1.7A6 6 0 0 0 12 3Z"/>',
  shield: '<path d="M12 3l7 3v5c0 4.4-2.8 8.2-7 10-4.2-1.8-7-5.6-7-10V6l7-3Z"/><path d="M9.2 12.2l2 2 3.8-4"/>',
  camera: '<rect x="3" y="7" width="12" height="10" rx="2"/><path d="M15 10l6-3v10l-6-3"/>',
  smart: '<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M10 6h4"/><path d="M11 18h2"/>',
  bolt: '<path d="M13 2L5 13h6l-1 9 8-11h-6l1-9Z"/>',
  structure: '<path d="M12 3l8 4-8 4-8-4 8-4Z"/><path d="M4 12l8 4 8-4"/><path d="M4 17l8 4 8-4"/>',
  pay: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3 10h18"/><path d="M7 15h4"/>',
  legal: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/><path d="M9 12h6M9 16h6"/>',
  warranty: '<circle cx="12" cy="10" r="5"/><path d="M9 14.5L8 21l4-2 4 2-1-6.5"/><path d="M10 10l1.5 1.5L14 9"/>'
};

function suratPointIcon(name) {
  const paths = SURAT_POINT_ICONS[name] || SURAT_POINT_ICONS.home;
  return `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
}

const SURAT_POINT_VISUALS = [
  [['PUSAT AKTIVITAS', 'pin'], ['AKSESIBILITAS', 'route'], ['LIFESTYLE', 'activity'], ['OLAHRAGA', 'ball'], ['KOMUNITAS', 'users'], ['PENDIDIKAN', 'school'], ['PERBELANJAAN', 'cart'], ['LAYANAN PUBLIK', 'building'], ['KULINER', 'food']],
  [['HUNIAN', 'home'], ['KLASTER', 'pin'], ['KLASTER', 'route'], ['KLASTER', 'tree'], ['TIPE UNIT', 'ruler'], ['TIPE UNIT', 'ruler'], ['TIPE UNIT', 'ruler'], ['TIPE UNIT', 'ruler'], ['TIPE UNIT', 'ruler']],
  [['LUAS BANGUNAN', 'ruler'], ['TATA RUANG', 'home'], ['KAMAR TIDUR', 'bed'], ['KAMAR MANDI', 'bath'], ['KAMAR TIDUR', 'bed'], ['KAMAR MANDI', 'bath'], ['RUANG TAMU', 'sofa'], ['DAPUR', 'food'], ['DENAH', 'ruler']],
  [['PARKIR', 'car'], ['PARKIR', 'car'], ['PARKIR', 'car'], ['SIRKULASI', 'route'], ['SIRKULASI', 'route'], ['SIRKULASI', 'route'], ['FASAD', 'home'], ['ATAP', 'home'], ['LINGKUNGAN', 'tree']],
  [['CLUBHOUSE', 'building'], ['KOLAM RENANG', 'water'], ['GYM', 'activity'], ['CAFE & RESTO', 'food'], ['RUANG MEETING', 'building'], ['LOUNGE', 'sofa'], ['WORKSPACE', 'home'], ['KOMUNITAS', 'users'], ['AKSES', 'key']],
  [['MINI GOLF', 'ball'], ['AREA BERMAIN', 'tree'], ['AREA DUDUK', 'sofa'], ['GAME STATION', 'game'], ['GAME STATION', 'game'], ['HIBURAN', 'game'], ['AUDIO VISUAL', 'game'], ['SUASANA', 'light'], ['LOUNGE', 'sofa']],
  [['AKSES', 'key'], ['AKSES', 'key'], ['KEAMANAN', 'shield'], ['PEMANTAUAN', 'camera'], ['PEMANTAUAN', 'camera'], ['PEMANTAUAN', 'camera'], ['PENERANGAN', 'light'], ['KESELAMATAN', 'shield'], ['DRAINASE', 'water']],
  [['SMART LOCK', 'key'], ['APLIKASI', 'smart'], ['ADMINISTRASI', 'smart'], ['TAMU', 'users'], ['DARURAT', 'shield'], ['SMART HOME', 'smart'], ['LAYANAN', 'users'], ['LAYANAN TEKNIS', 'shield'], ['KENDARAAN LISTRIK', 'bolt']],
  [['STRUKTUR', 'structure'], ['STRUKTUR', 'structure'], ['STRUKTUR', 'structure'], ['STRUKTUR', 'structure'], ['MATERIAL', 'structure'], ['MATERIAL', 'structure'], ['MATERIAL', 'structure'], ['KUSEN & PINTU', 'home'], ['PINTU & KAYU', 'home']],
  [['PENCAHAYAAN', 'light'], ['SIRKULASI UDARA', 'light'], ['AIR BERSIH', 'water'], ['AIR BERSIH', 'water'], ['SANITASI', 'bath'], ['SANITASI', 'bath'], ['LISTRIK', 'bolt'], ['LISTRIK', 'bolt'], ['DRAINASE', 'water']],
  [['HARGA', 'pay'], ['PEMBAYARAN', 'pay'], ['BOOKING FEE', 'pay'], ['RINCIAN BIAYA', 'pay'], ['LEGALITAS', 'legal'], ['REKENING RESMI', 'building'], ['GARANSI', 'warranty'], ['HARGA PERIODE', 'pay'], ['KUNJUNGAN', 'pin']]
];

const SURAT_THEME_PHOTOS = [
  ['assets/drive/kawasan-aerial.jpg?v=20261218_surat_editorial', 'assets/drive/kawasan-boulevard.jpg?v=20261218_surat_editorial'],
  ['assets/drive/cluster-nagoya.jpg?v=20261218_surat_editorial', 'assets/drive/kawasan-memanjang.jpg?v=20261218_surat_editorial'],
  ['assets/drive/dalam-12.png?v=20261218_surat_editorial', 'assets/drive/interior-living.jpg?v=20261218_surat_editorial'],
  ['assets/drive/nagoya-facade.jpg?v=20261218_surat_editorial', 'assets/drive/tokyo-facade.jpg?v=20261218_surat_editorial'],
  ['assets/drive/clubhouse-official.jpg?v=20261218_surat_editorial', 'assets/drive/clubhouse-pool-minigolf.jpg?v=20261218_surat_editorial'],
  ['assets/drive/mini-golf.jpg?v=20261218_surat_editorial', 'assets/drive/clubhouse-sunset.jpg?v=20261218_surat_editorial'],
  ['assets/drive/gate-senja.jpg?v=20261218_surat_editorial', 'assets/drive/gate-official.jpg?v=20261218_surat_editorial'],
  ['assets/drive/superapp-smart-home.jpeg?v=20261218_surat_editorial', 'assets/drive/dalam-9.png?v=20261218_surat_editorial'],
  ['assets/drive/housee.jpeg?v=20261218_surat_editorial', 'assets/drive/house.jpeg?v=20261218_surat_editorial'],
  ['assets/drive/interior-kitchen.jpg?v=20261218_surat_editorial', 'assets/drive/interior-bathroom.jpg?v=20261218_surat_editorial'],
  ['assets/drive/gate-official.jpg?v=20261218_surat_editorial', 'assets/drive/house.jpeg?v=20261218_surat_editorial']
];

function getSuratPointVisual(themeIdx, pointIdx, theme) {
  const list = SURAT_POINT_VISUALS[themeIdx] || [];
  const entry = list[pointIdx];
  if (entry) return { label: entry[0], icon: entry[1] };
  return { label: (theme.categoryLabel || 'Keunggulan').toUpperCase(), icon: 'home' };
}

function renderSuratTheme(idx, options) {
  if (idx < 0) idx = 0;
  if (idx >= SURAT_THEMES.length) idx = SURAT_THEMES.length - 1;
  currentSuratThemeIdx = idx;

  const data = SURAT_THEMES[idx];
  const opts = options || {};
  if (!opts.preserveAllFilter && data && data.category) {
    syncSuratConceptFilterBar(data.category);
  }
  const box = document.getElementById('themeShowcaseBox');
  if (!box) return;

  const photos = SURAT_THEME_PHOTOS[idx] || [data.img, data.img];
  const pointsHtml = data.points.map((p, pIdx) => {
    const isPersonaRec = window.currentPersonaInitialCards &&
      window.currentPersonaInitialCards.includes(p.num.padStart(2, '0'));
    const visual = getSuratPointVisual(idx, pIdx, data);
    const variant = pIdx === 0 ? 'is-featured'
      : pIdx === 1 ? 'is-text is-cream'
        : pIdx === 2 ? 'is-text is-white'
          : pIdx === 3 ? 'is-photo is-photo-a'
            : pIdx === 4 ? 'is-photo is-photo-b'
              : pIdx === 5 ? 'is-wide is-cream'
                : pIdx === 6 ? 'is-mini is-white'
                  : pIdx === 7 ? 'is-mini is-cream'
                    : pIdx === 8 ? 'is-mini is-white'
                      : 'is-text is-white';
    const isPhoto = pIdx === 3 || pIdx === 4;
    const photoSrc = pIdx === 3 ? photos[0] : photos[1];
    return `
      <article class="theme-point-card ${variant} ${isPersonaRec ? 'is-persona-highlighted' : ''}">
        ${isPhoto ? `<img class="point-bg-img" src="${photoSrc}" alt="" loading="lazy" />` : ''}
        <div class="point-inner">
          <span class="point-icon" aria-hidden="true">${suratPointIcon(visual.icon)}</span>
          <div class="point-meta">
            <span class="point-eyebrow">${visual.label}</span>
            <span class="point-num" aria-hidden="true">${p.num}</span>
          </div>
          <div class="point-body">
            <div class="point-head-row">
              <strong class="point-head">${p.head}</strong>
              ${isPersonaRec ? '<span class="persona-point-badge">Rekomendasi Persona</span>' : ''}
            </div>
            <p class="point-text">${p.desc}</p>
          </div>
        </div>
        ${pIdx === 0 ? `<div class="point-media" aria-hidden="true"><img src="${data.img}" alt="" loading="lazy" /></div>` : ''}
      </article>
    `;
  }).join('');

  const dotsHtml = SURAT_THEMES.map((t, i) =>
    `<span class="theme-hero-dot${i === idx ? ' is-active' : ''}"></span>`
  ).join('');
  const progressPct = (((idx + 1) / SURAT_THEMES.length) * 100).toFixed(2);

  box.innerHTML = `
    <div class="theme-banner-wrap">
      <img src="${data.img}" alt="${data.title}" class="theme-banner-img" fetchpriority="high" />
      <div class="theme-banner-overlay">
        <div class="theme-banner-panel">
          <span class="theme-banner-badge"><span>TEMA ${idx + 1} / ${SURAT_THEMES.length} ·</span><span>KEUNGGULAN ${data.range}</span></span>
          <h4 class="theme-banner-title">${data.title}</h4>
        </div>
        <div class="theme-hero-controls">
          <div class="theme-hero-dots" aria-hidden="true">${dotsHtml}</div>
          <button type="button" class="theme-hero-next" onclick="nextSuratTheme()" ${idx === SURAT_THEMES.length - 1 ? 'disabled' : ''} aria-label="Tema Berikutnya">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M5 12h14"></path>
              <path d="M13 6l6 6-6 6"></path>
            </svg>
          </button>
        </div>
      </div>
    </div>
    <div class="theme-progress-row">
      <span class="theme-progress-track" aria-hidden="true"><span class="theme-progress-fill" style="width:${progressPct}%"></span></span>
      <span class="theme-progress-label"><strong>${idx + 1}</strong> / ${SURAT_THEMES.length} Tema</span>
    </div>
    <blockquote class="theme-quote-badge">
      <svg class="theme-quote-mark" viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
        <path d="M9.6 5.2C6.4 6.7 4.6 9.3 4.6 12.6c0 3.1 1.8 5.2 4.4 5.2 2.2 0 3.8-1.6 3.8-3.7 0-2-1.4-3.5-3.3-3.5-.4 0-.8.1-1.1.2.4-1.6 1.7-3 3.5-3.9l-2.3-1.7Zm9.3 0c-3.2 1.5-5 4.1-5 7.4 0 3.1 1.8 5.2 4.4 5.2 2.2 0 3.8-1.6 3.8-3.7 0-2-1.4-3.5-3.3-3.5-.4 0-.8.1-1.1.2.4-1.6 1.7-3 3.5-3.9l-2.3-1.7Z"></path>
      </svg>
      <span class="theme-quote-text">${data.quote}</span>
    </blockquote>
    <div class="theme-points-grid">
      ${pointsHtml}
    </div>
  `;

  const scroller = document.getElementById('themeNavScroller');
  if (scroller) {
    const chips = scroller.querySelectorAll('.theme-chip');
    chips.forEach((c, i) => {
      if (i === idx) {
        c.classList.add('is-active');
        const scrollerBox = document.getElementById('themeNavScroller');
        if (scrollerBox && c) {
          scrollerBox.scrollTo({
            left: c.offsetLeft - scrollerBox.clientWidth / 2 + c.clientWidth / 2,
            behavior: 'smooth'
          });
        }
      } else {
        c.classList.remove('is-active');
      }
    });
  }
}

function switchSuratTheme(idx) {
  renderSuratTheme(idx);
}

function prevSuratTheme() {
  if (currentSuratThemeIdx > 0) {
    renderSuratTheme(currentSuratThemeIdx - 1);
  }
}

function nextSuratTheme() {
  if (currentSuratThemeIdx < SURAT_THEMES.length - 1) {
    renderSuratTheme(currentSuratThemeIdx + 1);
  }
}

function switchSpecType(type) {
  currentSpecType = type;
  document.querySelectorAll('.spec-tab-btn').forEach(b => b.classList.remove('is-active'));
  const btn = type === 'gold' ? document.getElementById('btnSpecGold') : document.getElementById('btnSpecDiamond');
  if (btn) btn.classList.add('is-active');
  renderSpecDetail(type);
}

function renderSpecDetail(type) {
  const container = document.getElementById('specDetailDisplay');
  if (!container) return;

  if (type === 'gold') {
    container.innerHTML = `
      <div class="spec-top-row">
        <span class="spec-title-tag">KONSEP RUANG EFISIEN &amp; TERANG</span>
        <h4 class="spec-main-title">Tipe Gold · LB 60–75 m² / LT 63–80 m²</h4>
        <p class="spec-desc-lead">
          Pilihan ideal untuk keluarga muda dan profesional modern. Menghadirkan keseimbangan antara privasi lantai atas dan kelegaan ruang bersama berkonsep terbuka (open-plan) di lantai bawah.
        </p>
      </div>
      <div class="spec-image-box">
        <img src="assets/drive/denah-tipe60.jpg?v=20261203_official_renders" alt="Denah Arsitektur Tipe Gold" />
      </div>
      <div class="spec-stat-grid">
        <div class="spec-stat-item">
          <span class="spec-stat-val">3 KT</span>
          <span class="spec-stat-lbl">Kamar Tidur</span>
        </div>
        <div class="spec-stat-item">
          <span class="spec-stat-val">2 KM</span>
          <span class="spec-stat-lbl">Kamar Mandi</span>
        </div>
        <div class="spec-stat-item">
          <span class="spec-stat-val">1+1</span>
          <span class="spec-stat-lbl">Garasi &amp; Carport</span>
        </div>
      </div>
      <div class="spec-features-list">
        <div class="spec-feat-row"><span class="spec-feat-dot"></span><span>1 Master Bedroom luas dengan jendela pencahayaan alami di lantai 2</span></div>
        <div class="spec-feat-row"><span class="spec-feat-dot"></span><span>2 Kamar tidur pendukung (kamar anak &amp; ruang kerja fleksibel)</span></div>
        <div class="spec-feat-row"><span class="spec-feat-dot"></span><span>Garasi dalam terlindung cuaca + Carport dengan resapan paving rapi</span></div>
        <div class="spec-feat-row"><span class="spec-feat-dot"></span><span>Taman belakang terbuka untuk ventilasi silang bebas pengap</span></div>
        <div class="spec-feat-row"><span class="spec-feat-dot"></span><span>Tersedia pada Klaster Nagoya (Unit B.02–B.04, A.02–A.08)</span></div>
      </div>
    `;
  } else {
    container.innerHTML = `
      <div class="spec-top-row">
        <span class="spec-title-tag">PREMIUM SPACE &amp; MULTI-VEHICLE</span>
        <h4 class="spec-main-title">Tipe Diamond · LB 80–110 m² / LT 88–125 m²</h4>
        <p class="spec-desc-lead">
          Hunian lapang berorientasi kenyamanan keluarga multi-generasi. Dilengkapi kapasitas parkir hingga 3 mobil, void tangga ganda bernuansa megah, dan 4 kamar tidur penuh.
        </p>
      </div>
      <div class="spec-image-box">
        <img src="assets/drive/denah-tipe110.jpg?v=20261203_official_renders" alt="Denah Arsitektur Tipe Diamond" />
      </div>
      <div class="spec-stat-grid">
        <div class="spec-stat-item">
          <span class="spec-stat-val">4 KT</span>
          <span class="spec-stat-lbl">Kamar Tidur</span>
        </div>
        <div class="spec-stat-item">
          <span class="spec-stat-val">3 KM</span>
          <span class="spec-stat-lbl">Kamar Mandi</span>
        </div>
        <div class="spec-stat-item">
          <span class="spec-stat-val">2+1</span>
          <span class="spec-stat-lbl">2 Garasi + 1 Carport</span>
        </div>
      </div>
      <div class="spec-features-list">
        <div class="spec-feat-row"><span class="spec-feat-dot"></span><span>Garasi tertutup 2 mobil + 1 carport (muat 3 mobil keluarga)</span></div>
        <div class="spec-feat-row"><span class="spec-feat-dot"></span><span>4 Kamar tidur lega (1 Kamar tidur lantai 1 ramah lansia/orang tua)</span></div>
        <div class="spec-feat-row"><span class="spec-feat-dot"></span><span>3 Kamar mandi dengan perlengkapan sanitair premium TOTO</span></div>
        <div class="spec-feat-row"><span class="spec-feat-dot"></span><span>Pantry kering dan dapur basah terpisah dengan sirkulasi taman</span></div>
        <div class="spec-feat-row"><span class="spec-feat-dot"></span><span>Tersedia pada Klaster Osaka (A.1–A.9) dan Klaster Nagoya (B.05–B.07)</span></div>
      </div>
    `;
  }
}

function switchPriceCluster(cluster) {
  currentPriceCluster = cluster;
  document.querySelectorAll('.price-tab-pill').forEach(p => p.classList.remove('is-active'));
  const btn = document.getElementById(`btnPrice${cluster.charAt(0).toUpperCase() + cluster.slice(1)}`);
  if (btn) btn.classList.add('is-active');
  renderPriceMatrix(cluster);
}

function renderPriceMatrix(cluster) {
  const container = document.getElementById('priceMatrixContainer');
  if (!container) return;

  const clusterImages = {
    nagoya: ['assets/drive/nagoya-facade.jpg?v=20261214_cluster_match', 'assets/drive/nagoya-gate.jpg?v=20261214_cluster_match', 'assets/drive/int-km-tidur-1.jpg?v=20261214_cluster_match', 'assets/drive/int-dapur-1.jpg?v=20261214_cluster_match'],
    tokyo: ['assets/drive/tokyo-facade.jpg?v=20261214_cluster_match', 'assets/drive/tokyo-gate.jpg?v=20261214_cluster_match', 'assets/drive/int-km-mandi-1.jpg?v=20261214_cluster_match', 'assets/drive/int-dapur-2.jpg?v=20261214_cluster_match'],
    osaka: ['assets/drive/osaka-facade.jpg?v=20261214_cluster_match', 'assets/drive/osaka-gate.jpg?v=20261214_cluster_match', 'assets/drive/int-r-tamu-1.jpg?v=20261214_cluster_match', 'assets/drive/int-km-tidur-1.jpg?v=20261214_cluster_match']
  };
  const imgs = clusterImages[cluster] || clusterImages.nagoya;

  const list = PRICE_CATALOG[cluster] || PRICE_CATALOG.nagoya;
  container.innerHTML = list.map((item, idx) => {
    const img = imgs[idx % imgs.length];
    return `
      <div class="price-unit-card">
        <div class="price-card-banner">
          <img src="${img}" alt="${item.id}" class="price-card-thumb" loading="lazy" />
          <div class="price-card-banner-overlay">
            <span class="price-unit-id">${item.id}</span>
            <span class="price-unit-spec-tag">${item.spec.split('·')[0].trim()} · ${item.spec.split('·')[1]?.trim() || ''}</span>
          </div>
          <button class="unit-inv-select-btn" type="button" onclick="selectCatalogUnit('${item.id}', '${item.ck}')">
            Pilih Unit
          </button>
        </div>
        <div class="price-unit-grid">
          <div class="price-plan-cell">
            <span class="price-plan-lbl">Cash Keras (1 Bln)</span>
            <span class="price-plan-val">${item.ck}</span>
          </div>
          <div class="price-plan-cell">
            <span class="price-plan-lbl">Pay Later 12 Bln</span>
            <span class="price-plan-val">${item.ct12}</span>
          </div>
          <div class="price-plan-cell">
            <span class="price-plan-lbl">Pay Later 24 Bln</span>
            <span class="price-plan-val">${item.ct24}</span>
          </div>
          <div class="price-plan-cell">
            <span class="price-plan-lbl">KPR Bank (DP 30%)</span>
            <span class="price-plan-val">${item.kpr}</span>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function selectCatalogUnit(unitName, priceText) {
  const lotMatch = unitName.split(' ')[1] || unitName;
  selectedLotId = lotMatch;
  selectedLotCluster = (unitName.split(' ')[0] || 'nagoya').toLowerCase();
  selectedPriceText = priceText;
  saveSiteplanChoice();
  openSavedConfigModal();
}

function initSuratCintaMagazine() {
  setTimeout(recalculateSuratPayment, 150);
  renderSuratTheme(currentSuratThemeIdx);
  renderSpecDetail(currentSpecType);
  renderPriceMatrix(currentPriceCluster);
}

let hasAutoOpenedSuratPrologue = false;
let suratModalFitFrame = 0;

function fitSuratPrologueModal() {
  const card = document.querySelector('#suratPrologueModal .surat-modal-card');
  const letter = card && card.querySelector('.surat-modal-letter');
  if (!card || !letter) return;
  letter.style.zoom = '';
  const cs = getComputedStyle(card);
  const padY = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
  const gap = parseFloat(cs.rowGap) || 0;
  const proceedBtn = card.querySelector('.btn-surat-modal-proceed');
  const btnH = proceedBtn ? proceedBtn.offsetHeight : 0;
  const available = card.clientHeight - padY - btnH - gap;
  const natural = letter.offsetHeight;
  if (available > 0 && natural > available) {
    letter.style.zoom = String(Math.max(0.6, (available - 1) / natural).toFixed(3));
  }
}

function scheduleSuratPrologueModalFit() {
  cancelAnimationFrame(suratModalFitFrame);
  suratModalFitFrame = requestAnimationFrame(() => {
    fitSuratPrologueModal();
    suratModalFitFrame = requestAnimationFrame(fitSuratPrologueModal);
  });
}

function openSuratPrologueModal() {
  const modal = document.getElementById('suratPrologueModal');
  if (modal) {
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    scheduleSuratPrologueModalFit();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (modal.classList.contains('is-open')) scheduleSuratPrologueModalFit();
      });
    }
  }
}

function closeSuratPrologueModal() {
  const modal = document.getElementById('suratPrologueModal');
  if (modal) {
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
    const letter = modal.querySelector('.surat-modal-letter');
    if (letter) letter.style.zoom = '';
    setTimeout(() => {
      const page = typeof getCurrentGuidePage === 'function' ? getCurrentGuidePage() : null;
      if (page) maybeShowPageGuide(page);
    }, 450);
  }
}

window.addEventListener('resize', () => {
  const modal = document.getElementById('suratPrologueModal');
  if (modal && modal.classList.contains('is-open')) scheduleSuratPrologueModalFit();
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  const modal = document.getElementById('suratPrologueModal');
  if (modal && modal.classList.contains('is-open')) closeSuratPrologueModal();
});

function handleSuratModalBackdropClick(event) {
  if (event.target && event.target.id === 'suratPrologueModal') {
    closeSuratPrologueModal();
  }
}

function initLandingNavbarScrollTrigger() {
  const scrollContainer = document.getElementById('landingScrollContent');
  const navbar = document.querySelector('.landing-navbar');
  if (!navbar) return;

  const handleScroll = () => syncLandingNavbarVisibility();

  if (scrollContainer) {
    scrollContainer.removeEventListener('scroll', handleScroll);
    scrollContainer.addEventListener('scroll', handleScroll, { passive: true });
  }
  window.removeEventListener('scroll', handleScroll);
  window.addEventListener('scroll', handleScroll, { passive: true });
  window.removeEventListener('resize', handleScroll);
  window.addEventListener('resize', handleScroll, { passive: true });
  handleScroll();
}

function initMetricsCounterAnimation() {
  const container = document.getElementById('berandaMetricsGrid');
  const scrollContainer = document.getElementById('landingScrollContent');
  if (!container) return;

  const stats = container.querySelectorAll('.count-up-stat');
  if (!stats.length) return;

  let hasAnimated = false;

  const runAnimation = () => {
    if (hasAnimated) return;
    hasAnimated = true;

    container.querySelectorAll('.b-metric-cell').forEach(cell => cell.classList.add('is-counting'));
    const duration = 1600;
    const startTime = performance.now();

    function frame(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);

      stats.forEach(stat => {
        const target = parseFloat(stat.dataset.target) || 0;
        const prefix = stat.dataset.prefix || '';
        const suffix = stat.dataset.suffix || '';
        const current = Math.round(target * ease);
        stat.textContent = `${prefix}${current}${suffix}`;
      });

      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        stats.forEach(stat => {
          const target = stat.dataset.target;
          const prefix = stat.dataset.prefix || '';
          const suffix = stat.dataset.suffix || '';
          stat.textContent = `${prefix}${target}${suffix}`;
        });
        container.querySelectorAll('.b-metric-cell').forEach(cell => cell.classList.remove('is-counting'));
      }
    }

    requestAnimationFrame(frame);
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          runAnimation();
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: scrollContainer || null,
      threshold: 0.05
    });

    observer.observe(container);

    setTimeout(() => {
      if (!hasAnimated) runAnimation();
    }, 600);
  } else {
    runAnimation();
  }
}

let productSlidersInterval = null;
let productSlidersStopped = false;

function stopProductCardAutoSliders() {
  productSlidersStopped = true;
  if (productSlidersInterval) {
    clearInterval(productSlidersInterval);
    productSlidersInterval = null;
  }
}

function initProductCardAutoSliders() {
  if (productSlidersInterval) clearInterval(productSlidersInterval);

  const sliderWraps = document.querySelectorAll('.auto-slider-wrap');
  if (!sliderWraps.length) return;

  sliderWraps.forEach(wrap => {
    if (wrap.dataset.pauseBound === '1') return;
    wrap.dataset.pauseBound = '1';
    wrap.addEventListener('pointerdown', stopProductCardAutoSliders, { passive: true });
  });

  if (productSlidersStopped) return;

  const sliderStates = new Map();
  sliderWraps.forEach(wrap => {
    sliderStates.set(wrap, 0);
  });

  const advanceSliders = () => {
    sliderWraps.forEach(wrap => {
      const track = wrap.querySelector('.auto-slider-track');
      const dots = wrap.querySelectorAll('.s-dot');
      const totalSlides = wrap.querySelectorAll('.slide-item').length || 3;
      if (!track) return;

      let currentIdx = (sliderStates.get(wrap) + 1) % totalSlides;
      sliderStates.set(wrap, currentIdx);

      track.style.transform = `translateX(-${(currentIdx * 100) / totalSlides}%)`;

      dots.forEach((dot, idx) => {
        dot.classList.toggle('is-active', idx === currentIdx);
      });
    });
  };

  productSlidersInterval = setInterval(advanceSliders, 5000);
}

/* --------------------------------------------------------------------------
   10. CINEMATIC VIDEO & ATMOSPHERE SHOWCASE CONTROLLER
   -------------------------------------------------------------------------- */
const LANDING_VIDEO_SCENES = [
  {
    img: 'assets/drive/house.jpeg?v=20261203_official_renders',
    label: 'FASAD JAPANDI',
    meta: 'Japandi',
    desc: 'Kayu ulin, semen ekspos aci & Tabebuya.'
  },
  {
    img: 'assets/drive/interior-living.jpg?v=20261203_official_renders',
    label: 'INTERIOR',
    meta: '2 Lantai',
    desc: 'Ruang keluarga open-plan lantai granit berpadu tangga kayu gantung dan cahaya alami.'
  },
  {
    img: 'assets/drive/aerial-drone.jpeg?v=20261203_official_renders',
    label: 'UDARA',
    meta: '30 Unit',
    desc: 'Pemandangan udara 30 unit hunian Japandi Modern diapit keteduhan alam Sukoharjo.'
  },
  {
    img: 'assets/drive/gate-official.jpg?v=20261203_official_renders',
    label: 'GERBANG',
    meta: 'One Gate',
    desc: 'Akses gerbang masuk megah satu pintu (one-gate) dengan palang RFID dan pos sekuriti 24 jam.'
  },
  {
    img: 'assets/drive/clubhouse-official.jpg?v=20261203_official_renders',
    label: 'FASILITAS',
    meta: 'Clubhouse',
    desc: 'Fasilitas 177,25 m² bebas biaya: kolam renang infinity, fitness gym, mini golf, dan café komunal.'
  }
];

let currentLandingVideoIdx = 1;
let landingVideoAutoInterval = null;
let landingVideoAutoStopped = false;

function switchLandingVideoScene(sceneIdx, btnEl) {
  if (sceneIdx < 0 || sceneIdx >= LANDING_VIDEO_SCENES.length) return;
  currentLandingVideoIdx = sceneIdx;
  const scene = LANDING_VIDEO_SCENES[sceneIdx];

  const imgEl = document.getElementById('videoDisplayImg');
  const labelEl = document.getElementById('videoSceneLabel');
  const descEl = document.getElementById('videoSceneDesc');
  const metaEl = document.getElementById('videoSceneMeta');

  if (imgEl) {
    imgEl.style.opacity = '0.3';
    setTimeout(() => {
      imgEl.src = scene.img;
      imgEl.style.opacity = '1';
    }, 180);
  }

  if (labelEl) labelEl.textContent = scene.label;
  if (descEl) descEl.textContent = scene.desc;
  if (metaEl) metaEl.textContent = scene.meta;
}

function toggleLandingVideoPlay() {
  const iconEl = document.getElementById('videoPlayIcon');

  if (landingVideoAutoInterval) {
    clearInterval(landingVideoAutoInterval);
    landingVideoAutoInterval = null;
    if (iconEl) {
      iconEl.innerHTML = '<polygon points="5 3 19 12 5 21 5 3" />';
    }
  } else {
    if (iconEl) {
      iconEl.innerHTML = '<rect x="6" y="4" width="4" height="16" /><rect x="14" y="4" width="4" height="16" />';
    }
    landingVideoAutoInterval = setInterval(() => {
      const nextIdx = (currentLandingVideoIdx + 1) % LANDING_VIDEO_SCENES.length;
      switchLandingVideoScene(nextIdx, null);
    }, 5000);
  }
}

function stopLandingVideoAutoOnInteraction() {
  landingVideoAutoStopped = true;
  if (landingVideoAutoInterval) {
    clearInterval(landingVideoAutoInterval);
    landingVideoAutoInterval = null;
  }
}

// Auto-start video carousel after 500ms delay per user requirement
setTimeout(() => {
  if (!landingVideoAutoInterval && !landingVideoAutoStopped) {
    toggleLandingVideoPlay();
  }
}, 500);

/* --------------------------------------------------------------------------
   11. DENAH PREVIEW MODAL CONTROLLER
   -------------------------------------------------------------------------- */
let currentSpecModalUnit = 'Nagoya B.04';
let currentSpecModalPrice = 'Rp 650 Juta';

function openSpecDenahModal(type) {
  const modal = document.getElementById('denahSpecModal');
  const title = document.getElementById('denahSpecModalTitle');
  const img = document.getElementById('denahSpecModalImg');
  const details = document.getElementById('denahSpecModalDetails');
  const ctaText = document.getElementById('denahSpecCtaText');
  if (!modal) return;

  if (type === 'tipe110') {
    currentSpecModalUnit = 'Osaka A.1';
    currentSpecModalPrice = 'Rp 895 Juta';
    if (title) title.textContent = 'Denah Tipe 110 (Royal Diamond · Osaka)';
    if (img) img.src = 'assets/drive/denah-tipe110.jpg?v=20261203_official_renders';
    if (ctaText) ctaText.textContent = 'Pesan Tipe Royal Diamond (Osaka A.1)';
    if (details) {
      details.innerHTML = `
        <div class="saved-item-row"><span>Luas Bangunan:</span><strong>110 m² (2 Lantai)</strong></div>
        <div class="saved-item-row"><span>Luas Tanah:</span><strong>90–125 m²</strong></div>
        <div class="saved-item-row"><span>Kamar Tidur:</span><strong>4 Kamar Tidur (1 KT di Lantai 1)</strong></div>
        <div class="saved-item-row"><span>Kapasitas Parkir:</span><strong>2 Garasi Dalam + 1 Carport (3 Mobil)</strong></div>
        <div class="saved-item-row"><span>Harga Mulai:</span><strong>Rp 895 Juta (Cash Keras)</strong></div>
      `;
    }
  } else if (type === 'tipe80') {
    currentSpecModalUnit = 'Tokyo B.1';
    currentSpecModalPrice = 'Rp 679 Juta';
    if (title) title.textContent = 'Denah Tipe 80 (Diamond · Tokyo)';
    if (img) img.src = 'assets/drive/denah-tipe80.jpg?v=20261203_official_renders';
    if (ctaText) ctaText.textContent = 'Pesan Tipe Diamond (Tokyo B.1)';
    if (details) {
      details.innerHTML = `
        <div class="saved-item-row"><span>Luas Bangunan:</span><strong>80 m² (2 Lantai)</strong></div>
        <div class="saved-item-row"><span>Luas Tanah:</span><strong>80 m²</strong></div>
        <div class="saved-item-row"><span>Kamar Tidur:</span><strong>3–4 Kamar Tidur</strong></div>
        <div class="saved-item-row"><span>Kapasitas Parkir:</span><strong>1 Garasi Dalam + 1 Carport</strong></div>
        <div class="saved-item-row"><span>Harga Mulai:</span><strong>Rp 679 Juta (Cash Keras)</strong></div>
      `;
    }
  } else {
    currentSpecModalUnit = 'Nagoya B.04';
    currentSpecModalPrice = 'Rp 650 Juta';
    if (title) title.textContent = 'Denah Tipe 60 / 75 (Gold · Nagoya)';
    if (img) img.src = 'assets/drive/denah-tipe60.jpg?v=20261203_official_renders';
    if (ctaText) ctaText.textContent = 'Pesan Tipe Gold (Nagoya B.04)';
    if (details) {
      details.innerHTML = `
        <div class="saved-item-row"><span>Luas Bangunan:</span><strong>60–75 m² (2 Lantai)</strong></div>
        <div class="saved-item-row"><span>Luas Tanah:</span><strong>63 m²</strong></div>
        <div class="saved-item-row"><span>Kamar Tidur:</span><strong>3 Kamar Tidur</strong></div>
        <div class="saved-item-row"><span>Kapasitas Parkir:</span><strong>1 Garasi Dalam + 1 Carport</strong></div>
        <div class="saved-item-row"><span>Harga Mulai:</span><strong>Rp 650 Juta (Cash Keras)</strong></div>
      `;
    }
  }

  modal.style.display = 'flex';
}

function closeSpecDenahModal(event) {
  if (event && event.target && event.target.id !== 'denahSpecModal') return;
  const modal = document.getElementById('denahSpecModal');
  if (modal) modal.style.display = 'none';
}

function confirmUnitFromDenahModal() {
  closeSpecDenahModal();
  selectCatalogUnit(currentSpecModalUnit, currentSpecModalPrice);
}

function openDenahSpecModal(typeTitle, imgPath) {
  const modal = document.getElementById('denahSpecModal');
  const title = document.getElementById('denahSpecModalTitle');
  const img = document.getElementById('denahSpecModalImg');
  const details = document.getElementById('denahSpecModalDetails');
  const ctaText = document.getElementById('denahSpecCtaText');
  if (!modal) return;

  if (title) title.textContent = typeTitle || 'Denah Arsitektur Japandi';
  if (img) img.src = imgPath ? `assets/drive/${imgPath}` : 'assets/drive/denah-tipe60.jpg?v=20261203_official_renders';
  if (ctaText) ctaText.textContent = `Pesan ${typeTitle || 'Unit'}`;

  if (details) {
    if (typeTitle && typeTitle.includes('110')) {
      details.innerHTML = `
        <div class="saved-item-row"><span>Luas Bangunan:</span><strong>110 m² (2 Lantai)</strong></div>
        <div class="saved-item-row"><span>Luas Tanah:</span><strong>90–125 m²</strong></div>
        <div class="saved-item-row"><span>Kamar Tidur:</span><strong>4 Kamar Tidur</strong></div>
        <div class="saved-item-row"><span>Kapasitas Parkir:</span><strong>2 Garasi + 1 Carport (3 Mobil)</strong></div>
        <div class="saved-item-row"><span>Harga Mulai:</span><strong>Rp 895 Juta (Cash Keras)</strong></div>
      `;
    } else if (typeTitle && typeTitle.includes('Diamond')) {
      details.innerHTML = `
        <div class="saved-item-row"><span>Luas Bangunan:</span><strong>80 m² (2 Lantai)</strong></div>
        <div class="saved-item-row"><span>Luas Tanah:</span><strong>80 m²</strong></div>
        <div class="saved-item-row"><span>Kamar Tidur:</span><strong>3–4 Kamar Tidur</strong></div>
        <div class="saved-item-row"><span>Kapasitas Parkir:</span><strong>1 Garasi Dalam + 1 Carport</strong></div>
        <div class="saved-item-row"><span>Harga Mulai:</span><strong>Rp 679 Juta (Cash Keras)</strong></div>
      `;
    } else {
      details.innerHTML = `
        <div class="saved-item-row"><span>Luas Bangunan:</span><strong>75 m² (2 Lantai)</strong></div>
        <div class="saved-item-row"><span>Luas Tanah:</span><strong>60–63 m²</strong></div>
        <div class="saved-item-row"><span>Kamar Tidur:</span><strong>3 Kamar Tidur</strong></div>
        <div class="saved-item-row"><span>Kapasitas Parkir:</span><strong>1 Garasi Dalam + 1 Carport</strong></div>
        <div class="saved-item-row"><span>Harga Mulai:</span><strong>Rp 650 Juta (Cash Keras)</strong></div>
      `;
    }
  }

  modal.style.display = 'flex';
}

function openOrderModal(clusterOrType, lotCode, price) {
  const text = `Halo Marketing The Park Townhouse, saya tertarik untuk konsultasi dan pemesanan ${clusterOrType || 'unit'} (Kavling ${lotCode || ''}) dengan harga ${price || ''}. Mohon info ketersediaan unit dan jadwal visit ke Marketing Gallery Sukoharjo.`;
  window.open(`https://wa.me/628174983251?text=${encodeURIComponent(text)}`, '_blank');
}

/* --------------------------------------------------------------------------
   BUYER BOOKING, AUTH & PAYMENT FLOW
   -------------------------------------------------------------------------- */
const AUTH_USERS_KEY = 'theParkAuthUsers';
const AUTH_SESSION_KEY = 'theParkAuthSession';
const AUTH_REMEMBER_KEY = 'theParkAuthRemember';
const AUTH_REMEMBER_SECRET_KEY = 'theParkAuthRememberSecret';
const AUTH_CREDENTIALS_KEY = 'theParkAuthCredentials';
const AUTH_CREDENTIAL_DB = 'theParkAuthSecureStore';
const AUTH_CREDENTIAL_DB_STORE = 'cryptoKeys';
const AUTH_CREDENTIAL_KEY_ID = 'deviceKey';
const AUTH_MAX_SAVED_ACCOUNTS = 5;
const PENDING_ORDER_KEY = 'theParkPendingOrder';
const BOOKING_FEE_VALUE = 5000000;
const BOOKING_CLUSTER_LABELS = { nagoya: 'Klaster NAGOYA', tokyo: 'Klaster TOKYO', osaka: 'Klaster OSAKA' };
const BOOKING_TIER_LABELS = { gold: 'Gold', platinum: 'Platinum', diamond: 'Diamond', ekonomis: 'Ekonomis' };

function readJsonStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (_) {
    return fallback;
  }
}

function writeJsonStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (_) {
    return false;
  }
}

function removeStorageKey(key) {
  try { localStorage.removeItem(key); } catch (_) { }
}

function readSessionJsonStorage(key, fallback) {
  try {
    const raw = sessionStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (_) {
    return fallback;
  }
}

function writeSessionJsonStorage(key, value) {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (_) {
    return false;
  }
}

function removeSessionStorageKey(key) {
  try { sessionStorage.removeItem(key); } catch (_) { }
}

async function getAuthUsers() {
  const raw = readJsonStorage(AUTH_USERS_KEY, null);
  if (Array.isArray(raw)) {
    if (raw.length) await saveAuthUsers(raw);
    else removeStorageKey(AUTH_USERS_KEY);
    return raw;
  }
  if (raw && raw.alg && raw.data) {
    const users = await decryptCredentialBlob(raw);
    return Array.isArray(users) ? users : [];
  }
  return [];
}

async function saveAuthUsers(users) {
  return writeJsonStorage(AUTH_USERS_KEY, await encryptCredentialBlob(users));
}

function getAuthSession() {
  const session = readSessionJsonStorage(AUTH_SESSION_KEY, null);
  if (session) return session;
  const legacy = readJsonStorage(AUTH_SESSION_KEY, null);
  if (legacy) {
    writeSessionJsonStorage(AUTH_SESSION_KEY, legacy);
    removeStorageKey(AUTH_SESSION_KEY);
    return legacy;
  }
  return null;
}

function getPendingOrder() {
  return readJsonStorage(PENDING_ORDER_KEY, null);
}

function savePendingOrder(order) {
  return writeJsonStorage(PENDING_ORDER_KEY, order);
}

function normalizeEmail(value) {
  return String(value || '').trim().toLowerCase();
}

function normalizePhone(value) {
  return String(value || '').replace(/[^\d+]/g, '');
}

function escapeBookingText(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
}

function randomHex(bytes) {
  const arr = new Uint8Array(bytes);
  if (window.crypto && window.crypto.getRandomValues) {
    window.crypto.getRandomValues(arr);
  } else {
    for (let i = 0; i < bytes; i++) arr[i] = Math.floor(Math.random() * 256);
  }
  return Array.from(arr, b => b.toString(16).padStart(2, '0')).join('');
}

// Fallback for file:// contexts where crypto.subtle is unavailable; demo-grade only.
function fallbackPasswordHash(text) {
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < text.length; i++) {
    const ch = text.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0');
}

async function hashPassword(password, salt) {
  const payload = `${salt}:${password}`;
  if (window.crypto && window.crypto.subtle && typeof TextEncoder === 'function') {
    try {
      const digest = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(payload));
      return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('');
    } catch (_) { }
  }
  return fallbackPasswordHash(payload);
}

function hexToBytes(hex) {
  const clean = String(hex || '').replace(/[^0-9a-f]/gi, '');
  const bytes = new Uint8Array(Math.floor(clean.length / 2));
  for (let i = 0; i < bytes.length; i += 1) {
    bytes[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
  }
  return bytes;
}

function textToBytes(text) {
  if (typeof TextEncoder === 'function') return new TextEncoder().encode(text);
  const bytes = new Uint8Array(text.length);
  for (let i = 0; i < text.length; i += 1) bytes[i] = text.charCodeAt(i) & 0xff;
  return bytes;
}

function bytesToText(bytes) {
  if (typeof TextDecoder === 'function') return new TextDecoder().decode(bytes);
  let text = '';
  for (let i = 0; i < bytes.length; i += 1) text += String.fromCharCode(bytes[i]);
  return text;
}

function bytesToBase64(bytes) {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) binary += String.fromCharCode(bytes[i]);
  return btoa(binary);
}

function base64ToBytes(text) {
  const binary = atob(String(text || ''));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

function getRememberSecretHex() {
  let secret = '';
  try { secret = localStorage.getItem(AUTH_REMEMBER_SECRET_KEY) || ''; } catch (_) { }
  if (!/^[0-9a-f]{64}$/.test(secret)) {
    secret = randomHex(32);
    try { localStorage.setItem(AUTH_REMEMBER_SECRET_KEY, secret); } catch (_) { }
  }
  return secret;
}

function xorRememberBytes(bytes, secretHex, ivHex) {
  const key = hexToBytes(secretHex + ivHex);
  const out = new Uint8Array(bytes.length);
  for (let i = 0; i < bytes.length; i += 1) out[i] = bytes[i] ^ key[i % key.length];
  return out;
}

async function encryptRememberedProfile(profile) {
  const ivHex = randomHex(12);
  const secretHex = getRememberSecretHex();
  const bytes = textToBytes(JSON.stringify(profile));
  if (window.crypto && window.crypto.subtle) {
    try {
      const key = await window.crypto.subtle.importKey('raw', hexToBytes(secretHex), 'AES-GCM', false, ['encrypt']);
      const cipher = await window.crypto.subtle.encrypt({ name: 'AES-GCM', iv: hexToBytes(ivHex) }, key, bytes);
      return { v: 1, alg: 'aes-gcm', iv: ivHex, data: bytesToBase64(new Uint8Array(cipher)) };
    } catch (_) { }
  }
  // file:// has no crypto.subtle; XOR keeps the saved profile out of plain text there.
  return { v: 1, alg: 'xor', iv: ivHex, data: bytesToBase64(xorRememberBytes(bytes, secretHex, ivHex)) };
}

async function decryptRememberedProfile(blob) {
  if (!blob || !blob.iv || !blob.data) return null;
  const secretHex = getRememberSecretHex();
  try {
    let plain;
    if (blob.alg === 'xor') {
      plain = xorRememberBytes(base64ToBytes(blob.data), secretHex, blob.iv);
    } else {
      if (!window.crypto || !window.crypto.subtle) return null;
      const key = await window.crypto.subtle.importKey('raw', hexToBytes(secretHex), 'AES-GCM', false, ['decrypt']);
      const decrypted = await window.crypto.subtle.decrypt({ name: 'AES-GCM', iv: hexToBytes(blob.iv) }, key, base64ToBytes(blob.data));
      plain = new Uint8Array(decrypted);
    }
    return JSON.parse(bytesToText(plain));
  } catch (_) {
    return null;
  }
}

let authCredentialKeyPromise = null;
let savedAccountsCache = [];
let lastAutofilledSavedEmail = '';

function openAuthCredentialDb() {
  return new Promise((resolve, reject) => {
    if (!window.indexedDB) {
      reject(new Error('indexeddb-unavailable'));
      return;
    }
    const req = indexedDB.open(AUTH_CREDENTIAL_DB, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(AUTH_CREDENTIAL_DB_STORE)) {
        db.createObjectStore(AUTH_CREDENTIAL_DB_STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
    req.onblocked = () => reject(new Error('indexeddb-blocked'));
  });
}

function getAuthCredentialKey() {
  if (!authCredentialKeyPromise) {
    authCredentialKeyPromise = (async () => {
      if (!window.crypto || !window.crypto.subtle) return null;
      try {
        const db = await openAuthCredentialDb();
        const existing = await new Promise((resolve, reject) => {
          const tx = db.transaction(AUTH_CREDENTIAL_DB_STORE, 'readonly');
          const req = tx.objectStore(AUTH_CREDENTIAL_DB_STORE).get(AUTH_CREDENTIAL_KEY_ID);
          req.onsuccess = () => resolve(req.result || null);
          req.onerror = () => reject(req.error);
        });
        if (existing) {
          db.close();
          return existing;
        }
        const key = await window.crypto.subtle.generateKey(
          { name: 'AES-GCM', length: 256 },
          false,
          ['encrypt', 'decrypt']
        );
        await new Promise((resolve, reject) => {
          const tx = db.transaction(AUTH_CREDENTIAL_DB_STORE, 'readwrite');
          tx.objectStore(AUTH_CREDENTIAL_DB_STORE).put(key, AUTH_CREDENTIAL_KEY_ID);
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error);
          tx.onabort = () => reject(tx.error);
        });
        db.close();
        return key;
      } catch (_) {
        return null;
      }
    })().then((key) => {
      if (!key) authCredentialKeyPromise = null;
      return key;
    });
  }
  return authCredentialKeyPromise;
}

async function encryptCredentialBlob(payload) {
  const bytes = textToBytes(JSON.stringify(payload));
  const ivHex = randomHex(12);
  if (window.crypto && window.crypto.subtle) {
    try {
      const deviceKey = await getAuthCredentialKey();
      const key = deviceKey || await window.crypto.subtle.importKey(
        'raw', hexToBytes(getRememberSecretHex()), 'AES-GCM', false, ['encrypt']
      );
      const cipher = await window.crypto.subtle.encrypt(
        { name: 'AES-GCM', iv: hexToBytes(ivHex) }, key, bytes
      );
      return {
        v: 2,
        alg: deviceKey ? 'aes-256-gcm-device' : 'aes-256-gcm-local',
        iv: ivHex,
        data: bytesToBase64(new Uint8Array(cipher))
      };
    } catch (_) { }
  }
  // file:// has no crypto.subtle; XOR keeps credentials out of plain text there.
  return { v: 2, alg: 'xor', iv: ivHex, data: bytesToBase64(xorRememberBytes(bytes, getRememberSecretHex(), ivHex)) };
}

async function decryptCredentialBlob(blob) {
  if (!blob || !blob.iv || !blob.data) return null;
  try {
    let plain;
    if (blob.alg === 'xor') {
      plain = xorRememberBytes(base64ToBytes(blob.data), getRememberSecretHex(), blob.iv);
    } else {
      if (!window.crypto || !window.crypto.subtle) return null;
      const key = blob.alg === 'aes-256-gcm-local'
        ? await window.crypto.subtle.importKey(
          'raw', hexToBytes(getRememberSecretHex()), 'AES-GCM', false, ['decrypt']
        )
        : await getAuthCredentialKey();
      if (!key) return null;
      const decrypted = await window.crypto.subtle.decrypt(
        { name: 'AES-GCM', iv: hexToBytes(blob.iv) }, key, base64ToBytes(blob.data)
      );
      plain = new Uint8Array(decrypted);
    }
    return JSON.parse(bytesToText(plain));
  } catch (_) {
    return null;
  }
}

function sortSavedAccounts(accounts) {
  return accounts.slice().sort((a, b) => String(b.lastUsedAt || '').localeCompare(String(a.lastUsedAt || '')));
}

async function persistSavedAccounts(accounts) {
  savedAccountsCache = sortSavedAccounts(accounts);
  const blob = await encryptCredentialBlob({ accounts: savedAccountsCache });
  return writeJsonStorage(AUTH_CREDENTIALS_KEY, blob);
}

async function loadSavedAccounts() {
  const blob = readJsonStorage(AUTH_CREDENTIALS_KEY, null);
  if (!blob) {
    const legacy = await decryptRememberedProfile(readJsonStorage(AUTH_REMEMBER_KEY, null));
    if (legacy && legacy.email) {
      savedAccountsCache = sortSavedAccounts([{
        name: legacy.name || '',
        email: normalizeEmail(legacy.email),
        phone: legacy.phone || '',
        password: '',
        savedAt: legacy.loginAt || '',
        lastUsedAt: legacy.loginAt || ''
      }]);
      const migrated = await persistSavedAccounts(savedAccountsCache);
      if (migrated) removeStorageKey(AUTH_REMEMBER_KEY);
      return savedAccountsCache;
    }
    savedAccountsCache = [];
    return savedAccountsCache;
  }
  const data = await decryptCredentialBlob(blob);
  const accounts = data && Array.isArray(data.accounts) ? data.accounts : [];
  savedAccountsCache = sortSavedAccounts(accounts
    .filter(a => a && a.email)
    .map(a => ({
      name: String(a.name || ''),
      email: normalizeEmail(a.email),
      phone: String(a.phone || ''),
      password: String(a.password || ''),
      savedAt: a.savedAt || '',
      lastUsedAt: a.lastUsedAt || a.savedAt || ''
    })));
  return savedAccountsCache;
}

async function rememberAuthCredential(session, password) {
  if (!session || !session.email || !password) return;
  try {
    const email = normalizeEmail(session.email);
    const now = new Date().toISOString();
    const accounts = await loadSavedAccounts();
    const previous = accounts.find(a => a.email === email);
    const next = accounts.filter(a => a.email !== email);
    next.unshift({
      name: session.name || '',
      email: email,
      phone: session.phone || '',
      password: password,
      savedAt: (previous && previous.savedAt) || now,
      lastUsedAt: now
    });
    await persistSavedAccounts(next.slice(0, AUTH_MAX_SAVED_ACCOUNTS));
  } catch (_) { }
}

async function updateSavedAccountPassword(email, password) {
  try {
    const target = normalizeEmail(email);
    const accounts = await loadSavedAccounts();
    const account = accounts.find(a => a.email === target);
    if (!account) return;
    account.password = password;
    account.lastUsedAt = new Date().toISOString();
    await persistSavedAccounts(accounts);
  } catch (_) { }
}

function savedAccountLabel(account) {
  return account.name ? `${account.name} - ${account.email}` : account.email;
}

async function refreshSavedAccountControls() {
  const accounts = savedAccountsCache.length ? savedAccountsCache : await loadSavedAccounts();
  const row = document.getElementById('authSavedAccountsRow');
  const select = document.getElementById('authSavedAccounts');
  if (!row || !select) return accounts;
  if (!accounts.length) {
    row.hidden = true;
    select.innerHTML = '<option value="">Pilih akun tersimpan</option>';
    return accounts;
  }
  select.innerHTML = ['<option value="">Pilih akun tersimpan</option>']
    .concat(accounts.map(a => `<option value="${escapeBookingText(a.email)}">${escapeBookingText(savedAccountLabel(a))}</option>`))
    .join('');
  row.hidden = false;
  return accounts;
}

function fillSavedLoginFields(account) {
  if (!account) return;
  const emailInput = document.getElementById('authLoginEmail');
  const passwordInput = document.getElementById('authLoginPassword');
  if (emailInput) emailInput.value = account.email;
  if (passwordInput && account.password) passwordInput.value = account.password;
  lastAutofilledSavedEmail = account.email;
  setAuthError('authLoginError', '');
}

async function fillRememberedLoginCredentials() {
  const accounts = await refreshSavedAccountControls();
  if (!accounts.length) return;
  const emailInput = document.getElementById('authLoginEmail');
  if (!emailInput) return;
  if (emailInput.value && emailInput.value !== lastAutofilledSavedEmail) return;
  const account = accounts[0];
  const select = document.getElementById('authSavedAccounts');
  if (select) select.value = account.email;
  fillSavedLoginFields(account);
}

function applySavedAccount(email) {
  const target = normalizeEmail(email);
  if (!target) return;
  const account = savedAccountsCache.find(a => a.email === target);
  if (account) fillSavedLoginFields(account);
}

async function forgetSavedAccount() {
  const select = document.getElementById('authSavedAccounts');
  const email = normalizeEmail(select ? select.value : '');
  if (!email) {
    showAppToast('Pilih akun tersimpan yang ingin dilupakan.', 2600);
    return;
  }
  const account = savedAccountsCache.find(a => a.email === email);
  const label = account ? savedAccountLabel(account) : email;
  if (!window.confirm(`Lupakan kredensial tersimpan untuk ${label}?`)) return;
  const accounts = (await loadSavedAccounts()).filter(a => a.email !== email);
  await persistSavedAccounts(accounts);
  await refreshSavedAccountControls();
  const emailInput = document.getElementById('authLoginEmail');
  const passwordInput = document.getElementById('authLoginPassword');
  if (emailInput && normalizeEmail(emailInput.value) === email) emailInput.value = '';
  if (passwordInput) passwordInput.value = '';
  if (lastAutofilledSavedEmail === email) lastAutofilledSavedEmail = '';
  showAppToast('Kredensial tersimpan dihapus.', 2400);
}

function buildBookingOrder(unit, overridePriceText) {
  if (!unit || !unit.id) return null;
  const pl = typeof getUnitPricelistData === 'function' ? getUnitPricelistData(unit.cluster, unit.id) : null;
  const meta = typeof getUnitPackageMeta === 'function' ? getUnitPackageMeta(unit) : null;
  const pricing = typeof getUnitActivePricing === 'function' ? getUnitActivePricing(unit.cluster, unit.id) : null;
  const lt = (pl && pl.lt) || parseFloat(unit.lt) || parseFloat(unit.area) || 0;
  const lb = (pricing && pricing.lb) || (pl && pl.lb) || (meta && meta.displayLb) || parseFloat(unit.lb) || 0;
  const tier = (meta && meta.tier) || (pl && pl.tier) || 'gold';
  const price = (pricing && pricing.ck) || (pl && pl.ck) || unit.basePrice || (unit.priceMillion ? Math.round(unit.priceMillion * 1000000) : 0);
  return {
    unitId: unit.id,
    cluster: unit.cluster || 'nagoya',
    clusterLabel: BOOKING_CLUSTER_LABELS[unit.cluster] || 'Klaster NAGOYA',
    tierLabel: BOOKING_TIER_LABELS[tier] || 'Gold',
    lt: lt,
    lb: lb,
    price: price,
    priceText: price ? formatRupiahCur(price) : (overridePriceText || 'Harga menyusul'),
    bookingFee: BOOKING_FEE_VALUE,
    createdAt: new Date().toISOString()
  };
}

function startUnitBooking(unit, overridePriceText) {
  if (!unit || !unit.id) return;
  const liveStatus = getPublicLotStatus(unit.cluster || 'nagoya', unit.id);
  if (liveStatus !== 'Tersedia') {
    showAppToast(
      liveStatus === 'Booking'
        ? `Kavling ${unit.id} sedang di-booking. Pilih kavling lain.`
        : `Kavling ${unit.id} sudah terjual. Pilih kavling lain.`,
      3200
    );
    return;
  }
  const order = buildBookingOrder(unit, overridePriceText);
  if (!order) {
    showAppToast('Data unit belum tersedia untuk booking.', 2600);
    return;
  }
  window.__pendingBookingOrder = order;
  savePendingOrder(order);
  if (!getAuthSession()) {
    openAuthPage('login', { afterLogin: 'booking' });
    showAppToast('Masuk atau daftar akun dulu untuk melanjutkan booking.', 2800);
    return;
  }
  openBookingWizard(order);
}

function proceedBooking() {
  const order = window.__pendingBookingOrder || getPendingOrder();
  if (!order) {
    closeQuickModal();
    showAppToast('Detail unit tidak ditemukan. Silakan pilih unit kembali.', 2600);
    return;
  }
  savePendingOrder(order);
  closeQuickModal();
  if (!getAuthSession()) {
    openAuthPage('login', { afterLogin: 'booking' });
    showAppToast('Masuk atau daftar akun dulu untuk melanjutkan booking.', 2800);
    return;
  }
  openBookingWizard(order);
}

const BOOKING_SCHEME_LABELS = {
  'cash-keras': 'Cash Keras',
  'cash-12': 'Cash Tempo 12 Bulan',
  'cash-24': 'Cash Tempo 24 Bulan',
  'kpr': 'KPR'
};
let bookingWizardState = { open: false, order: null };

function getBookingSchemePriceMap(order) {
  const pricing = order && typeof getUnitActivePricing === 'function'
    ? getUnitActivePricing(order.cluster, order.unitId)
    : null;
  const base = (order && order.price) || 0;
  return {
    'cash-keras': (pricing && pricing.ck) || base,
    'cash-12': (pricing && pricing.ct12) || base,
    'cash-24': (pricing && pricing.ct24) || base,
    'kpr': (pricing && pricing.kpr) || base
  };
}

function formatBookingDateId(value) {
  if (!value) return '';
  const parsed = new Date(value + 'T00:00:00');
  if (Number.isNaN(parsed.getTime())) return String(value);
  return parsed.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
}

function setBookingWizardError(message) {
  const el = document.getElementById('bookingWizardError');
  if (!el) return;
  el.textContent = message || '';
  el.style.display = message ? 'block' : 'none';
}

function setBookingWizardStatus(message) {
  const el = document.getElementById('bwStatusLine');
  if (el) el.textContent = message || '';
}

function setBookingWizardText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value == null || value === '' ? '-' : String(value);
}

function getBookingWizardBuyer() {
  const session = getAuthSession() || {};
  return {
    name: String(session.name || document.getElementById('bwName')?.value || '').trim(),
    phone: normalizePhone(session.phone || document.getElementById('bwPhone')?.value || ''),
    email: normalizeEmail(session.email || document.getElementById('bwEmail')?.value || ''),
    city: String(session.address || document.getElementById('bwCity')?.value || '').trim()
  };
}

function validateBookingWizardForm() {
  const buyer = getBookingWizardBuyer();
  if (buyer.name.length < 2) return 'Nama lengkap minimal 2 karakter.';
  const digits = buyer.phone.replace(/\D/g, '');
  if (digits.length < 9 || digits.length > 15) return 'Nomor WhatsApp harus 9 sampai 15 digit angka.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(buyer.email)) return 'Format email belum benar.';
  if (!document.querySelector('input[name="bwScheme"]:checked')) return 'Pilih salah satu skema pembayaran.';
  return '';
}

function getBookingWizardDraft() {
  const baseOrder = bookingWizardState.order || getPendingOrder() || window.__pendingBookingOrder;
  if (!baseOrder) return null;
  const buyer = getBookingWizardBuyer();
  const planEl = document.querySelector('input[name="bwVisitPlan"]:checked');
  const visitPlan = planEl ? planEl.value : 'Survei Lokasi';
  const visitDate = String(document.getElementById('bwVisitDate')?.value || '');
  const notes = String(document.getElementById('bwNotes')?.value || '').trim();
  const schemeEl = document.querySelector('input[name="bwScheme"]:checked');
  const schemeKey = schemeEl ? schemeEl.value : 'cash-keras';
  const prices = getBookingSchemePriceMap(baseOrder);
  const schemePrice = prices[schemeKey] || baseOrder.price || 0;
  const schemeLabel = BOOKING_SCHEME_LABELS[schemeKey] || 'Cash Keras';
  return Object.assign({}, baseOrder, {
    buyer: buyer,
    visitPlan: visitPlan,
    visitDate: visitDate,
    notes: notes,
    scheme: { key: schemeKey, label: schemeLabel, price: schemePrice, priceText: formatRupiahCur(schemePrice) },
    schemeKey: schemeKey,
    schemeLabel: schemeLabel,
    schemePrice: schemePrice
  });
}

function handleBookingWizardBack() {
  if (!bookingWizardState.open) return;
  closeBookingWizard();
}

function openBookingWizard(order) {
  const view = document.getElementById('bookingWizardView');
  if (!view || !order) return;
  bookingWizardState = { open: true, order: order };
  const session = getAuthSession() || {};
  const pendingBuyer = order.buyer || {};
  const setValue = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.value = value || '';
  };
  const setLockedValue = (id, value) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.value = value || '';
    el.readOnly = true;
    el.setAttribute('aria-readonly', 'true');
  };
  setLockedValue('bwName', session.name || pendingBuyer.name || '');
  setLockedValue('bwPhone', session.phone || pendingBuyer.phone || '');
  setLockedValue('bwEmail', session.email || pendingBuyer.email || '');
  setLockedValue('bwCity', session.address || pendingBuyer.city || '');
  const plan = order.visitPlan || 'Survei Lokasi';
  document.querySelectorAll('input[name="bwVisitPlan"]').forEach((radio) => {
    radio.checked = radio.value === plan;
  });
  setValue('bwVisitDate', order.visitDate || '');
  setValue('bwNotes', order.notes || '');
  const schemeKey = (order.scheme && order.scheme.key) || order.schemeKey || 'cash-keras';
  document.querySelectorAll('input[name="bwScheme"]').forEach((radio) => {
    radio.checked = radio.value === schemeKey;
  });
  const consent = document.getElementById('bwConsent');
  if (consent) consent.checked = false;
  setBookingWizardError('');
  setBookingWizardStatus('');

  setBookingWizardText('bwUnitName', `${order.clusterLabel} - Kavling ${order.unitId}`);
  setBookingWizardText('bwTier', order.tierLabel);
  setBookingWizardText('bwLt', order.lt ? order.lt + ' m²' : '-');
  setBookingWizardText('bwLb', order.lb ? order.lb + ' m²' : '-');
  setBookingWizardText('bwPrice', order.price ? formatRupiahCur(order.price) : order.priceText);
  setBookingWizardText('bwFee', formatRupiahCur(order.bookingFee || BOOKING_FEE_VALUE));

  const prices = getBookingSchemePriceMap(order);
  setBookingWizardText('bwSchemePriceCash', formatRupiahCur(prices['cash-keras']));
  setBookingWizardText('bwSchemePriceTempo12', formatRupiahCur(prices['cash-12']));
  setBookingWizardText('bwSchemePriceTempo24', formatRupiahCur(prices['cash-24']));
  setBookingWizardText('bwSchemePriceKpr', formatRupiahCur(prices.kpr));

  const dateInput = document.getElementById('bwVisitDate');
  if (dateInput) {
    const now = new Date();
    const minDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    dateInput.setAttribute('min', minDate);
  }

  view.style.display = 'flex';
  view.setAttribute('aria-hidden', 'false');
  const scroll = view.querySelector('.auth-scroll');
  if (scroll) scroll.scrollTop = 0;
  setTimeout(() => {
    const target = document.getElementById('bwName');
    if (target && !target.readOnly && !target.value) target.focus({ preventScroll: true });
  }, 220);
}

function closeBookingWizard() {
  const view = document.getElementById('bookingWizardView');
  if (!view) return;
  const active = document.activeElement;
  if (active && view.contains(active)) active.blur();
  view.style.display = 'none';
  view.setAttribute('aria-hidden', 'true');
  bookingWizardState = { open: false, order: null };
}

function confirmBookingWizard() {
  if (!bookingWizardState.open) return;
  const error = validateBookingWizardForm();
  if (error) {
    setBookingWizardError(error);
    return;
  }
  const consent = document.getElementById('bwConsent');
  if (!consent || !consent.checked) {
    setBookingWizardError('Centang pernyataan persetujuan sebelum mengonfirmasi booking.');
    return;
  }
  const draft = getBookingWizardDraft();
  if (!draft) {
    setBookingWizardError('Detail booking tidak ditemukan. Silakan pilih unit kembali.');
    return;
  }
  setBookingWizardError('');
  bookingWizardState.order = draft;
  window.__pendingBookingOrder = draft;
  savePendingOrder(draft);
  const text = `Halo Marketing The Park Townhouse, saya ingin konfirmasi booking.\n\n${buildBookingSummaryText(draft, null)}\n\nMohon info langkah pembayaran booking fee.`;
  window.open(`https://wa.me/628174983251?text=${encodeURIComponent(text)}`, '_blank');
  setBookingWizardStatus('WhatsApp Marketing dibuka. Pembayaran belum diproses sampai tim marketing mengonfirmasi.');
  showAppToast('Ringkasan booking siap dikirim via WhatsApp.', 2600);
}

function copyBookingWizardSummary() {
  if (!bookingWizardState.open) return;
  const draft = getBookingWizardDraft();
  if (!draft) {
    setBookingWizardError('Detail booking tidak ditemukan.');
    return;
  }
  const text = buildBookingSummaryText(draft, null);
  const done = () => setBookingWizardStatus('Ringkasan booking disalin.');
  const fail = () => setBookingWizardStatus('Gagal menyalin otomatis. Silakan salin manual dari halaman ini.');
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(fail);
    return;
  }
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.opacity = '0';
  document.body.appendChild(area);
  area.select();
  let copied = false;
  try { copied = document.execCommand('copy'); } catch (_) { }
  document.body.removeChild(area);
  if (copied) done(); else fail();
}

function refreshAccountButton() {
  const btn = document.getElementById('landingAccountBtn');
  if (!btn) return;
  const loggedIn = !!getAuthSession();
  btn.classList.toggle('is-logged-in', loggedIn);
  btn.title = loggedIn ? 'Akun Saya' : 'Masuk atau Daftar';
  btn.setAttribute('aria-label', loggedIn ? 'Akun Saya' : 'Masuk atau Daftar');
}

function refreshAuthPendingUI() {
  const order = getPendingOrder();
  const chip = document.getElementById('authPendingChip');
  const text = document.getElementById('authPendingText');
  if (chip && text) {
    if (order) {
      text.textContent = `${order.clusterLabel} - Kavling ${order.unitId} - ${order.priceText}`;
      chip.style.display = 'flex';
    } else {
      chip.style.display = 'none';
    }
  }
}

function setAuthError(elementId, message) {
  const el = document.getElementById(elementId);
  if (!el) return;
  el.textContent = message || '';
  el.style.display = message ? 'block' : 'none';
}

function handleForgotPassword() {
  const email = normalizeEmail(document.getElementById('authLoginEmail')?.value);
  const resetEmail = document.getElementById('authResetEmail');
  if (resetEmail) resetEmail.value = email;
  setAuthMode('reset');
  setTimeout(() => {
    const target = email
      ? document.getElementById('authResetPassword')
      : document.getElementById('authResetEmail');
    if (target) target.focus({ preventScroll: true });
  }, 180);
}

async function submitPasswordReset(event) {
  event.preventDefault();
  const email = normalizeEmail(document.getElementById('authResetEmail')?.value);
  const password = document.getElementById('authResetPassword')?.value || '';
  const confirm = document.getElementById('authResetConfirm')?.value || '';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setAuthError('authResetError', 'Format email belum benar.');
    return;
  }
  if (password.length < 6) {
    setAuthError('authResetError', 'Kata sandi baru minimal 6 karakter.');
    return;
  }
  if (password !== confirm) {
    setAuthError('authResetError', 'Ulangi kata sandi baru belum sama.');
    return;
  }
  const users = await getAuthUsers();
  const user = users.find(u => normalizeEmail(u.email) === email);
  if (!user) {
    setAuthError('authResetError', 'Email belum terdaftar di perangkat ini. Silakan daftar akun baru.');
    return;
  }
  const salt = randomHex(16);
  const passHash = await hashPassword(password, salt);
  user.salt = salt;
  user.passHash = passHash;
  user.passwordUpdatedAt = new Date().toISOString();
  if (!await saveAuthUsers(users)) {
    setAuthError('authResetError', 'Penyimpanan akun tidak tersedia di browser ini.');
    return;
  }
  await updateSavedAccountPassword(email, password);
  setAuthError('authResetError', '');
  document.getElementById('authResetForm')?.reset();
  setAuthMode('login');
  const emailInput = document.getElementById('authLoginEmail');
  if (emailInput) emailInput.value = email;
  showAppToast('Kata sandi berhasil diperbarui. Silakan masuk dengan kata sandi baru.', 3400);
}

function toggleAuthPasswordVisibility(inputId, btn) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const isHidden = input.type === 'password';
  input.type = isHidden ? 'text' : 'password';
  if (btn) {
    btn.setAttribute('aria-pressed', String(isHidden));
    btn.setAttribute('aria-label', isHidden ? 'Sembunyikan password' : 'Tampilkan password');
  }
}

function setAuthMode(mode) {
  const view = document.getElementById('authView');
  if (!view) return;
  view.scrollTop = 0;
  const session = getAuthSession();
  const resolved = mode === 'account' && !session ? 'login' : (mode || 'login');
  const isLogin = resolved === 'login';
  const isRegister = resolved === 'register';
  const isAccount = resolved === 'account';
  view.classList.toggle('is-account-mode', isAccount);

  const loginForm = document.getElementById('authLoginForm');
  const registerForm = document.getElementById('authRegisterForm');
  const accountPanel = document.getElementById('authAccountPanel');
  const note = document.getElementById('authNote');
  const heading = document.getElementById('authHeading');
  const sub = document.getElementById('authSubheading');
  const eyebrow = document.getElementById('authEyebrow');
  if (eyebrow) {
    eyebrow.textContent = isAccount ? 'AKUN ANDA' : isRegister ? 'DAFTAR PEMBELI' : 'AKUN PEMBELI';
  }

  if (loginForm) loginForm.style.display = isLogin ? 'flex' : 'none';
  if (registerForm) registerForm.style.display = isRegister ? 'flex' : 'none';
  if (accountPanel) accountPanel.style.display = isAccount ? 'block' : 'none';
  if (note) note.style.display = isAccount ? 'none' : 'block';

  if (isAccount && session) {
    const displayName = String(session.name || '').trim() || String(session.email || '').split('@')[0] || 'Pembeli';
    if (heading) heading.textContent = `Halo, ${displayName}`;
    if (sub) sub.textContent = 'Kelola akun dan lanjutkan booking yang tertunda.';
    const nameEl = document.getElementById('authAccountName');
    const emailEl = document.getElementById('authAccountEmail');
    const phoneEl = document.getElementById('authAccountPhone');
    const addressEl = document.getElementById('authAccountAddress');
    if (nameEl) nameEl.textContent = session.name || '-';
    if (emailEl) emailEl.textContent = session.email || '-';
    if (phoneEl) phoneEl.textContent = session.phone || session.phoneE164 || '-';
    if (addressEl) addressEl.textContent = session.address || '-';
  } else if (isRegister) {
    if (heading) heading.textContent = 'Buat Akun Baru';
    if (sub) sub.textContent = 'Isi nama lengkap, email, password, nomor handphone, dan pilih alamat Anda.';
  } else {
    if (heading) heading.textContent = 'Masuk ke Akun Anda';
    if (sub) sub.textContent = 'Masuk dengan email dan password untuk melanjutkan booking unit.';
  }

  setAuthError('authLoginError', '');
  setAuthError('authRegisterError', '');
  refreshAuthPendingUI();
}

let authAfterLoginDestination = 'previous';

function openAuthPage(mode, options = {}) {
  const view = document.getElementById('authView');
  if (!view) return;
  authAfterLoginDestination = options.afterLogin === 'payment'
    ? 'payment'
    : options.afterLogin === 'booking' ? 'booking' : 'previous';
  const paymentView = document.getElementById('paymentView');
  if (paymentView) paymentView.style.display = 'none';
  view.style.display = 'flex';
  view.setAttribute('aria-hidden', 'false');
  const resolvedMode = mode || (getAuthSession() ? 'account' : 'login');
  setAuthMode(resolvedMode);
  view.scrollTop = 0;
  const scroll = view.querySelector('.auth-scroll');
  if (scroll) scroll.scrollTop = 0;
  setTimeout(() => {
    if (getAuthSession()) return;
    const targetId = resolvedMode === 'register' ? 'authRegName' : 'authLoginEmail';
    const target = document.getElementById(targetId);
    if (target) target.focus({ preventScroll: true });
  }, 220);
}

function closeAuthPage() {
  const view = document.getElementById('authView');
  if (!view) return;
  authAfterLoginDestination = 'previous';
  const active = document.activeElement;
  if (active && view.contains(active)) active.blur();
  view.style.display = 'none';
  view.setAttribute('aria-hidden', 'true');
}

function finishAuthSuccess() {
  const destination = authAfterLoginDestination;
  authAfterLoginDestination = 'previous';
  hydrateSavedUnitsFromServer(applyPendingSavedUnit);
  if (destination === 'payment' && getPendingOrder()) {
    showPaymentPage();
    return;
  }
  if (destination === 'booking') {
    const order = window.__pendingBookingOrder || getPendingOrder();
    closeAuthPage();
    if (order) {
      openBookingWizard(order);
      return;
    }
    showAppToast('Detail unit tidak ditemukan. Silakan pilih unit kembali.', 2600);
    return;
  }
  closeAuthPage();
}

function openAccountEntry() {
  openAuthPage(getAuthSession() ? 'account' : 'login', { afterLogin: 'previous' });
}

function startNewBookingFromAccount() {
  closeAuthPage();
  switchLandingTab('Unit');
}

function extractAuthErrorMessage(data, fallback) {
  if (!data || !data.error) return fallback;
  if (typeof data.error === 'string') return data.error;
  if (typeof data.error.message === 'string' && data.error.message) return data.error.message;
  return fallback;
}

async function submitLogin(event) {
  event.preventDefault();
  const email = String(document.getElementById('authLoginEmail')?.value || '').trim().toLowerCase();
  const password = String(document.getElementById('authLoginPassword')?.value || '');
  const btn = document.getElementById('btnAuthLoginSubmit');
  setAuthError('authLoginError', '');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setAuthError('authLoginError', 'Format email belum benar.');
    return;
  }
  if (!password) {
    setAuthError('authLoginError', 'Masukkan password Anda.');
    return;
  }
  if (btn) btn.disabled = true;
  try {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) {
      setAuthError('authLoginError', extractAuthErrorMessage(data, 'Email atau password salah.'));
      return;
    }
    const session = {
      id: data.customer.id,
      email: data.customer.email,
      name: String(data.customer.name || '').trim() || data.customer.email.split('@')[0],
      phone: data.customer.phone,
      address: data.customer.address,
      token: data.token,
      loginAt: new Date().toISOString(),
    };
    writeSessionJsonStorage(AUTH_SESSION_KEY, session);
    document.getElementById('authLoginForm')?.reset();
    refreshAccountButton();
    showAppToast(`Selamat datang, ${session.name}`, 2400);
    finishAuthSuccess();
  } catch (_) {
    setAuthError('authLoginError', 'Gagal terhubung ke server.');
  } finally {
    if (btn) btn.disabled = false;
  }
}

async function submitRegister(event) {
  event.preventDefault();
  const name = String(document.getElementById('authRegName')?.value || '').trim();
  const email = String(document.getElementById('authRegEmail')?.value || '').trim().toLowerCase();
  const password = String(document.getElementById('authRegPassword')?.value || '');
  const phone = String(document.getElementById('authRegPhone')?.value || '').trim();
  const address = String(document.getElementById('authRegAddress')?.value || '').trim();
  const btn = document.getElementById('btnAuthRegisterSubmit');
  setAuthError('authRegisterError', '');
  if (name.length < 2 || name.length > 80) {
    setAuthError('authRegisterError', 'Nama lengkap minimal 2 karakter.');
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setAuthError('authRegisterError', 'Format email belum benar.');
    return;
  }
  if (password.length < 6) {
    setAuthError('authRegisterError', 'Password minimal 6 karakter.');
    return;
  }
  const phoneDigits = phone.replace(/[^\d]/g, '');
  if (phoneDigits.length < 9 || phoneDigits.length > 15) {
    setAuthError('authRegisterError', 'Nomor handphone belum valid.');
    return;
  }
  if (!address) {
    setAuthError('authRegisterError', 'Pilih alamat domisili terlebih dahulu.');
    return;
  }
  if (btn) btn.disabled = true;
  try {
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password, phone, address }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) {
      setAuthError('authRegisterError', extractAuthErrorMessage(data, 'Pendaftaran gagal.'));
      return;
    }
    const session = {
      id: data.customer.id,
      email: data.customer.email,
      name: String(data.customer.name || '').trim() || name,
      phone: data.customer.phone,
      address: data.customer.address,
      token: data.token,
      loginAt: new Date().toISOString(),
    };
    writeSessionJsonStorage(AUTH_SESSION_KEY, session);
    document.getElementById('authRegisterForm')?.reset();
    refreshAccountButton();
    showAppToast('Akun berhasil dibuat. Selamat datang!', 2600);
    finishAuthSuccess();
  } catch (_) {
    setAuthError('authRegisterError', 'Gagal terhubung ke server.');
  } finally {
    if (btn) btn.disabled = false;
  }
}

function showPaymentPage() {
  const session = getAuthSession();
  if (!session) {
    openAuthPage('login', { afterLogin: 'payment' });
    return;
  }
  const order = getPendingOrder();
  if (!order) {
    openAuthPage('account');
    return;
  }
  const view = document.getElementById('paymentView');
  if (!view) return;
  closeAuthPage();

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };
  setText('payUnitTitle', `${order.clusterLabel} - Kavling ${order.unitId}`);
  setText('payTier', order.tierLabel || '-');
  setText('payLt', order.lt ? `${order.lt} m²` : '-');
  setText('payLb', order.lb ? `${order.lb} m²` : '-');
  setText('payPrice', order.price ? formatRupiahCur(order.price) : order.priceText);
  setText('payFee', formatRupiahCur(order.bookingFee || BOOKING_FEE_VALUE));
  setText('payAccountName', session.name || '-');
  setText('payAccountEmail', session.email || '-');
  setText('payAccountPhone', session.phone || '-');
  setText('payStatusLine', '');
  renderPaymentVisuals(order);
  refreshPaymentReferralSection(order);

  view.style.display = 'flex';
  view.setAttribute('aria-hidden', 'false');
  const scroll = view.querySelector('.auth-scroll');
  if (scroll) scroll.scrollTop = 0;
}

function closePaymentPage() {
  const view = document.getElementById('paymentView');
  if (!view) return;
  const active = document.activeElement;
  if (active && view.contains(active)) active.blur();
  view.style.display = 'none';
  view.setAttribute('aria-hidden', 'true');
}

function getSavedCustomDenahLayout() {
  try {
    const layout = JSON.parse(localStorage.getItem('theParkDenahkuCustomLayout') || 'null');
    return layout && layout.floors ? layout : null;
  } catch (_) {
    return null;
  }
}

function resolveDenahConfigForLb(lb) {
  const keys = Object.keys(DENAHKU_LB_CONFIGS).map(Number);
  const target = parseFloat(lb) || DENAHKU_LB_CONFIGS[75].lb;
  const nearest = keys.reduce((best, key) => Math.abs(key - target) < Math.abs(best - target) ? key : best, keys[0]);
  return DENAHKU_LB_CONFIGS[nearest] || DENAHKU_LB_CONFIGS[75];
}

function buildCustomDenahSvg(layout) {
  const floors = layout.floors || {};
  const floorNums = [1, 2].filter((fl) => Array.isArray(floors[fl]) && floors[fl].length > 0);
  if (!floorNums.length) return '';
  const parts = floorNums.map((fl, idx) => {
    const rooms = floors[fl];
    let bw = 1;
    let bh = 1;
    rooms.forEach((room) => {
      const dim = getRoomPixelDimensions(room);
      bw = Math.max(bw, room.x + dim.w);
      bh = Math.max(bh, room.y + dim.h);
    });
    const x = 10 + idx * 180;
    const rects = rooms.map((room) => {
      const dim = getRoomPixelDimensions(room);
      const color = room.color || '#5c6860';
      const text = dim.w > 55 && dim.h > 45
        ? `<text x="${(room.x + dim.w / 2).toFixed(1)}" y="${(room.y + dim.h / 2).toFixed(1)}" text-anchor="middle" dominant-baseline="middle" font-size="${Math.max(12, Math.min(20, dim.h / 3)).toFixed(0)}" fill="#204035">${escapeBookingText(room.name || '')}</text>`
        : '';
      return `<rect x="${room.x}" y="${room.y}" width="${dim.w}" height="${dim.h}" fill="${color}" fill-opacity="0.16" stroke="${color}" stroke-width="3"></rect>${text}`;
    }).join('');
    return `<g><text x="${x}" y="15" font-size="10.5" font-weight="700" letter-spacing="2" fill="#8a6a2f">LANTAI ${fl}</text><svg x="${x}" y="24" width="160" height="176" viewBox="0 0 ${bw} ${bh}" preserveAspectRatio="xMidYMin meet">${rects}</svg></g>`;
  }).join('');
  const width = 10 + floorNums.length * 180;
  return `<svg class="pay-denah-svg" viewBox="0 0 ${width} 212" role="img" aria-label="Denah kustom tersimpan"><rect x="0" y="0" width="${width}" height="212" rx="8" fill="#f7f2e7"></rect>${parts}</svg>`;
}

function findSiteplanLotForOrder(data, unitId) {
  const exact = data.lots.find((item) => item.id === unitId || item.markerLabel === unitId);
  if (exact) return exact;
  const normalize = (value) => String(value || '').toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/^([A-Z])0+(\d)/, '$1$2');
  const target = normalize(unitId);
  return data.lots.find((item) => normalize(item.id) === target || normalize(item.markerLabel) === target) || null;
}

function renderPaymentVisuals(order) {
  const denahFrame = document.getElementById('payDenahFrame');
  const denahTitle = document.getElementById('payDenahTitle');
  const denahPill = document.getElementById('payDenahPill');
  const denahNote = document.getElementById('payDenahNote');
  const siteplanCanvas = document.getElementById('paySiteplanCanvas');
  const siteplanTitle = document.getElementById('paySiteplanTitle');
  const lotPill = document.getElementById('payLotPill');
  const siteplanStatus = document.getElementById('paySiteplanStatus');
  const siteplanArea = document.getElementById('paySiteplanArea');
  if (!denahFrame || !siteplanCanvas) return;

  const customLayout = getSavedCustomDenahLayout();
  const denahCfg = resolveDenahConfigForLb(order.lb);
  if (customLayout) {
    denahFrame.innerHTML = buildCustomDenahSvg(customLayout);
    if (denahTitle) denahTitle.textContent = `Denah kustom · LB ${customLayout.lb || denahCfg.lb} m²`;
    if (denahPill) denahPill.textContent = 'Kustom';
    if (denahNote) denahNote.textContent = 'Tata ruang hasil kustomisasi yang tersimpan di perangkat ini.';
  } else {
    denahFrame.innerHTML = `<img src="${denahCfg.blueprintImg}" alt="Denah ${escapeBookingText(denahCfg.title)}" loading="lazy">`;
    if (denahTitle) denahTitle.textContent = denahCfg.title;
    if (denahPill) denahPill.textContent = `LB ${order.lb || denahCfg.lb} m²`;
    if (denahNote) denahNote.textContent = 'Denah resmi sesuai paket yang dipilih.';
  }

  const clusterKey = order.cluster && SITEPLAN_DATA[order.cluster] ? order.cluster : 'nagoya';
  const siteData = SITEPLAN_DATA[clusterKey];
  const lot = findSiteplanLotForOrder(siteData, order.unitId);
  const hasBox = lot && lot.x != null && lot.w != null && lot.h != null;
  siteplanCanvas.classList.toggle('is-tall', clusterKey !== 'nagoya');
  siteplanCanvas.innerHTML = `
    <img src="${siteData.img}" alt="Site plan ${escapeBookingText(siteData.title)}" loading="lazy">
    ${hasBox ? `<span class="pay-lot-highlight" style="left:${lot.x}%; top:${lot.y}%; width:${lot.w}%; height:${lot.h}%;"><span class="pay-lot-tag">${escapeBookingText(lot.markerLabel || lot.id)}</span></span>` : ''}
  `;
  if (siteplanTitle) siteplanTitle.textContent = `Klaster ${siteData.title}`;
  if (lotPill) lotPill.textContent = `Kavling ${lot ? lot.id : order.unitId}`;
  if (siteplanStatus) siteplanStatus.textContent = lot ? lot.status : 'Posisi kavling belum tersedia';
  if (siteplanArea) siteplanArea.textContent = lot ? lot.area : '-';
}

function buildBookingSummaryText(order, session) {
  const buyer = (order && order.buyer) || {};
  const name = buyer.name || (session && session.name) || '-';
  const email = buyer.email || (session && session.email) || '-';
  const phone = buyer.phone || (session && session.phone) || '-';
  const lines = [
    'Ringkasan Booking The Park Townhouse',
    `Nama: ${name}`,
    `Email: ${email}`,
    `WhatsApp: ${phone}`
  ];
  if (buyer.city) lines.push(`Domisili: ${buyer.city}`);
  lines.push(
    `Unit: ${order.clusterLabel} Kavling ${order.unitId}`,
    `Paket: ${order.tierLabel}`,
    `Luas Tanah: ${order.lt || '-'} m²`,
    `Luas Bangunan: ${order.lb || '-'} m²`,
    `Harga Pricelist: ${order.price ? formatRupiahCur(order.price) : order.priceText}`
  );
  if (order.schemeLabel) lines.push(`Skema Pembayaran: ${order.schemeLabel}`);
  if (order.schemePrice) lines.push(`Harga Skema: ${formatRupiahCur(order.schemePrice)}`);
  if (order.visitPlan) {
    const visitDate = order.visitDate ? ` (${formatBookingDateId(order.visitDate)})` : '';
    lines.push(`Rencana Kunjungan: ${order.visitPlan}${visitDate}`);
  }
  if (order.notes) lines.push(`Catatan: ${order.notes}`);
  lines.push(
    `Booking Fee: ${formatRupiahCur(order.bookingFee || BOOKING_FEE_VALUE)}`,
    'Developer: PT Andara Rejo Makmur'
  );
  return lines.join('\n');
}

function setPayStatus(message) {
  const el = document.getElementById('payStatusLine');
  if (el) el.textContent = message;
}

function confirmBookingViaWhatsApp() {
  const order = getPendingOrder();
  const session = getAuthSession();
  if (!order) {
    setPayStatus('Detail booking tidak ditemukan. Silakan ulangi pemilihan unit.');
    return;
  }
  const text = `Halo Marketing The Park Townhouse, saya ingin konfirmasi booking.\n\n${buildBookingSummaryText(order, session)}\n\nMohon info langkah pembayaran booking fee.`;
  window.open(`https://wa.me/628174983251?text=${encodeURIComponent(text)}`, '_blank');
  setPayStatus('WhatsApp Marketing dibuka. Pembayaran belum diproses sampai tim marketing mengonfirmasi.');
}

function copyBookingSummary() {
  const order = getPendingOrder();
  const session = getAuthSession();
  if (!order) {
    setPayStatus('Detail booking tidak ditemukan.');
    return;
  }
  const text = buildBookingSummaryText(order, session);
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text)
      .then(() => setPayStatus('Ringkasan booking disalin.'))
      .catch(() => setPayStatus('Gagal menyalin otomatis. Silakan salin manual dari halaman ini.'));
    return;
  }
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.opacity = '0';
  document.body.appendChild(area);
  area.select();
  let copied = false;
  try { copied = document.execCommand('copy'); } catch (_) { }
  document.body.removeChild(area);
  setPayStatus(copied ? 'Ringkasan booking disalin.' : 'Gagal menyalin otomatis. Silakan salin manual dari halaman ini.');
}

function logoutUser() {
  const session = getAuthSession();
  if (session && session.token) {
    fetch('/api/auth/logout', {
      method: 'POST',
      headers: { Authorization: `Bearer ${session.token}` },
    }).catch(() => {});
  }
  removeStorageKey(AUTH_SESSION_KEY);
  removeSessionStorageKey(AUTH_SESSION_KEY);
  pendingSavedUnit = null;
  refreshAccountButton();
  updateSavedUnitsBadge();
  updateDetailBookmarkBtnUI();
  const savedModal = document.getElementById('savedUnitsModal');
  if (savedModal && savedModal.style.display !== 'none') renderSavedUnitsDrawer();
  const paymentVisible = document.getElementById('paymentView')?.style.display === 'flex';
  const authVisible = document.getElementById('authView')?.style.display === 'flex';
  if (paymentVisible) {
    closePaymentPage();
    openAuthPage('login', { afterLogin: 'payment' });
    showAppToast('Anda telah keluar. Silakan masuk kembali untuk melanjutkan booking.', 2800);
  } else if (authVisible) {
    setAuthMode('login');
    showAppToast('Anda telah keluar dari akun.', 2400);
  } else {
    showAppToast('Anda telah keluar dari akun.', 2400);
  }
}

window.refreshAccountButton = refreshAccountButton;

/* --------------------------------------------------------------------------
   INIT ON LOAD
   -------------------------------------------------------------------------- */
window.addEventListener('resize', () => {
  openingSparks.resize();
  clearTimeout(window._denahFitTimer);
  window._denahFitTimer = setTimeout(() => {
    document.querySelectorAll('.denahku-studio-wrapper').forEach(w => {
      const id = w.getAttribute('data-container-id');
      if (id) fitDenahCanvasToViewport(id);
    });
  }, 150);
});

function handleUnitDeepLink() {
  const params = new URLSearchParams(window.location.search);
  if (params.get('page') !== 'unit-detail') return false;
  const cluster = params.get('cluster') || 'nagoya';
  const unitId = params.get('unit');
  if (!unitId) return false;
  openUnitDetail(cluster, unitId);
  return true;
}

const LOT_OVERRIDES = new Map();

function lotOverrideKey(cluster, code) {
  return `${String(cluster || '').toLowerCase()}:${normalizeLotId(code)}`;
}

function getLotOverride(cluster, code) {
  return LOT_OVERRIDES.get(lotOverrideKey(cluster, code)) || null;
}

function getPublicLotStatus(cluster, code) {
  const override = getLotOverride(cluster, code);
  if (override) return override.status;
  const unit = CATALOG_INVENTORY.find(u => u.cluster === cluster && normalizeLotId(u.id) === normalizeLotId(code));
  return unit ? unit.status : 'Tersedia';
}

async function loadLotOverrides() {
  if (typeof fetch !== 'function' || window.location.protocol === 'file:') return;
  try {
    const response = await fetch('/api/lots', { headers: { Accept: 'application/json' } });
    if (!response.ok) return;
    const data = await response.json();
    if (data && Array.isArray(data.lots)) applyLotOverrides(data.lots);
  } catch (_) { }
}

let publicLotsRefreshInFlight = false;
let lotStatusStream = null;

function initLotStatusStream() {
  if (typeof EventSource === 'undefined') return false;
  try {
    lotStatusStream = new EventSource('/api/lots/stream');
  } catch (_) {
    return false;
  }
  lotStatusStream.addEventListener('snapshot', (event) => {
    try {
      const data = JSON.parse(event.data);
      if (data && Array.isArray(data.lots)) {
        applyLotOverrides(data.lots);
        refreshSiteplanViews();
      }
    } catch (_) { }
  });
  lotStatusStream.addEventListener('lot', (event) => {
    try {
      const row = JSON.parse(event.data);
      if (row && row.cluster && row.code) {
        applyLotOverrides([row]);
        refreshSiteplanViews();
      }
    } catch (_) { }
  });
  return true;
}

async function refreshPublicLotStatuses() {
  if (publicLotsRefreshInFlight || typeof fetch !== 'function' || window.location.protocol === 'file:') return;
  publicLotsRefreshInFlight = true;
  try {
    const response = await fetch('/api/lots', { headers: { Accept: 'application/json' }, cache: 'no-store' });
    if (!response.ok) return;
    const data = await response.json();
    if (!data || !Array.isArray(data.lots)) return;
    applyLotOverrides(data.lots);
    refreshSiteplanViews();
  } catch (_) {
  } finally {
    publicLotsRefreshInFlight = false;
  }
}

function refreshSiteplanViews() {
  const flowCluster = currentClusterKey || 'nagoya';
  renderBerandaMasterplanSiteplan(currentBerandaLotCluster || 'nagoya');
  renderBerandaHomeSiteplan(currentBerandaHomeCluster);
  renderSitePlan(flowCluster);
  updateSiteplanBottomCta();

  const returnWidget = document.getElementById('floatingReturnWidget');
  const returnMenu = document.getElementById('floatingReturnMenu');
  if (returnWidget) {
    if (norm === 'SitePlan') {
      returnWidget.style.setProperty('display', 'none', 'important');
      if (returnMenu) {
        returnMenu.classList.remove('is-open');
        returnMenu.setAttribute('aria-hidden', 'true');
      }
    } else {
      returnWidget.style.display = 'block';
    }
  }
  document.querySelectorAll('.pkg-siteplan-dropdown.is-open').forEach((dropdown) => {
    const tier = dropdown.getAttribute('data-pkg-tier');
    if (!tier) return;
    const scrollTop = dropdown.scrollTop;
    dropdown.innerHTML = renderPkgSiteplanDropdownContent(
      tier,
      dropdown.dataset.selectedCluster || null,
      dropdown.dataset.selectedLot || null
    );
    dropdown.scrollTop = scrollTop;
  });
}

function applyLotOverrides(rows) {
  for (const row of rows) {
    if (!row || !row.cluster || !row.code) continue;
    LOT_OVERRIDES.set(lotOverrideKey(row.cluster, row.code), row);
  }
  applyPricelistOverrides();
  applySiteplanOverrides();
  applyCatalogOverrides();
  applyShowcaseOverrides();
  applyHouseOverrides();
  applyPriceCatalogOverrides();
  applySuratCalcOverrides();
  if (document.getElementById('calcPriceText')) updatePaymentCalc();
}

function applyPricelistOverrides() {
  if (typeof PRICELIST_30_UNITS === 'undefined') return;
  for (const unit of PRICELIST_30_UNITS) {
    const override = getLotOverride(unit.cluster, unit.id);
    if (!override) continue;
    const ratio = unit.ck > 0 ? override.ck / unit.ck : 1;
    unit.ck = override.ck;
    unit.ct12 = override.ct12;
    unit.ct24 = override.ct24;
    unit.kpr = override.kpr;
    if (typeof ECONOMY_DOWNGRADE_PRICES === 'undefined') continue;
    const down = ECONOMY_DOWNGRADE_PRICES.find(u => u.cluster === unit.cluster && normalizeLotId(u.id) === normalizeLotId(unit.id));
    if (!down) continue;
    if (override.eco_ck > 0) {
      down.ck = override.eco_ck;
      down.ct12 = override.eco_ct12;
      down.ct24 = override.eco_ct24;
      down.kpr = override.eco_kpr;
      continue;
    }
    if (!(ratio > 0) || ratio === 1) continue;
    down.ck = Math.round(down.ck * ratio);
    down.ct12 = Math.round(down.ct12 * ratio);
    down.ct24 = Math.round(down.ct24 * ratio);
    down.kpr = Math.round(down.kpr * ratio);
  }
}

function applySiteplanOverrides() {
  if (typeof SITEPLAN_DATA === 'undefined') return;
  for (const cluster of Object.keys(SITEPLAN_DATA)) {
    const lots = SITEPLAN_DATA[cluster].lots || [];
    for (const lot of lots) {
      const override = getLotOverride(cluster, lot.id) || getLotOverride(cluster, lot.markerLabel);
      if (!override) continue;
      if (override.status === 'Tersedia') {
        lot.status = lot.status && lot.status.startsWith('Tersedia') ? lot.status : 'Tersedia';
      } else {
        lot.status = override.status;
      }
      if (override.status === 'Terjual' || !override.ck) {
        lot.price = override.status === 'Terjual' ? 'Terjual' : lot.price;
      } else {
        lot.price = formatRupiahJuta(override.ck);
      }
    }
  }
}

function applyCatalogOverrides() {
  if (typeof CATALOG_INVENTORY === 'undefined') return;
  for (const unit of CATALOG_INVENTORY) {
    const override = getLotOverride(unit.cluster, unit.id);
    if (!override) continue;
    unit.status = override.status;
    unit.priceMillion = Math.round((override.ck || 0) / 1000000);
  }
}

function applyShowcaseOverrides() {
  if (typeof SHOWCASE_CLUSTER_DATA === 'undefined') return;
  for (const cluster of Object.keys(SHOWCASE_CLUSTER_DATA)) {
    const data = SHOWCASE_CLUSTER_DATA[cluster];
    let cheapest = 0;
    for (const unit of data.units || []) {
      const override = getLotOverride(cluster, unit.id);
      if (!override) continue;
      unit.status = override.status;
      unit.price = override.status === 'Terjual' || !override.ck ? 'Terjual' : formatRupiahJuta(override.ck);
      if (override.status === 'Tersedia' && override.ck > 0 && (!cheapest || override.ck < cheapest)) cheapest = override.ck;
    }
    const available = (data.units || []).filter(u => u.status === 'Tersedia').length;
    data.avail = available;
    data.total = (data.units || []).length;
    data.priceText = cheapest ? formatRupiahJuta(cheapest) : 'Terjual';
  }
}

function applyHouseOverrides() {
  if (typeof HOUSE_UNITS === 'undefined') return;
  const teaserCodes = { nagoya: 'B.02', tokyo: 'B.03', osaka: 'A.09' };
  for (const cluster of Object.keys(teaserCodes)) {
    const unit = HOUSE_UNITS[cluster];
    const override = getLotOverride(cluster, teaserCodes[cluster]);
    if (!unit || !override) continue;
    unit.priceCashMillion = Math.round((override.ck || 0) / 1000000);
    unit.priceKprMillion = Math.round((override.kpr || 0) / 1000000);
    const segments = String(unit.priceText).split(' · ');
    const headlinePrice = override.status === 'Terjual' || !override.ck
      ? 'Terjual'
      : unit.priceCashMillion >= 1000
        ? `Rp ${(unit.priceCashMillion / 1000).toLocaleString('id-ID', { maximumFractionDigits: 2 })} M`
        : `Rp ${unit.priceCashMillion} jt`;
    segments[0] = headlinePrice;
    unit.priceText = segments.join(' · ');
  }
}

function applyPriceCatalogOverrides() {
  if (typeof PRICE_CATALOG === 'undefined') return;
  for (const cluster of Object.keys(PRICE_CATALOG)) {
    for (const item of PRICE_CATALOG[cluster]) {
      const code = String(item.id).split(' ')[1] || item.id;
      const override = getLotOverride(cluster, code);
      if (!override) continue;
      item.ck = formatRupiahCur(override.ck || 0);
      item.ct12 = formatRupiahCur(override.ct12 || 0);
      item.ct24 = formatRupiahCur(override.ct24 || 0);
      item.kpr = formatRupiahCur(override.kpr || 0);
    }
  }
}

function applySuratCalcOverrides() {
  if (typeof SURAT_CALC_UNITS === 'undefined') return;
  for (const unit of SURAT_CALC_UNITS) {
    const override = getLotOverride(unit.cluster, unit.id);
    if (!override) continue;
    unit.basePrice = override.ck;
    if (override.lt) {
      unit.area = `${override.lt} m²`;
      unit.label = `${unit.id} - ${unit.area} (${unit.cluster})`;
    }
  }
}

const siteVisitNumberFormatter = new Intl.NumberFormat('id-ID');

function renderBerandaVisitStats(stats) {
  if (!stats) return;
  const totalEl = document.getElementById('berandaVisitTotal');
  const uniqueEl = document.getElementById('berandaVisitUnique');
  if (totalEl) totalEl.textContent = siteVisitNumberFormatter.format(Number(stats.totalVisits) || 0);
  if (uniqueEl) uniqueEl.textContent = siteVisitNumberFormatter.format(Number(stats.uniqueVisitors) || 0);
}

function recordWebsiteVisit() {
  if (typeof fetch !== 'function') return;
  const payload = {
    path: `${window.location.pathname || '/'}${window.location.search || ''}`.slice(0, 160),
    referrer: (document.referrer || '').slice(0, 240)
  };
  fetch('/api/visits', {
    method: 'POST',
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      if (data && data.stats) renderBerandaVisitStats(data.stats);
    })
    .catch(() => { });
}

window.addEventListener('DOMContentLoaded', async () => {
  recordWebsiteVisit();
  initPillarDialog();
  await loadLotOverrides();
  refreshAccountButton();
  initRoomBottomBarObserver();
  updateRoomQtyUI();
  initFloorplanPuzzle();
  updateCalc();
  updateKprFromSlider();
  updateBackgroundScene(1);
  renderFacilityItems();
  updateFacilitiesCount();
  setupRoomImagePanZoom();
  setup360Viewer();
  renderSitePlan('nagoya');
  initLotStatusStream();
  setInterval(refreshPublicLotStatuses, 5000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) refreshPublicLotStatuses();
  });
  window.addEventListener('focus', refreshPublicLotStatuses);
  updateSiteplanPackageBanner(currentSelectedPackageTier);
  initSuratCintaMagazine();
  updateSavedUnitsBadge();
  if (cardsCountLabel) cardsCountLabel.textContent = `${unlockedKeunggulanCount}/99`;
  initLandingNavbarScrollTrigger();
  initMetricsCounterAnimation();

  // Hook URLs keep the default page flow: door on first visit, Beranda for returning visitors.
  const detectedHookPersona = (typeof detectPersonaFromUrl === 'function') ? detectPersonaFromUrl() : null;
  if (handleUnitDeepLink()) {
    // Shared unit link wins over persona hooks and tour redirect.
  } else if (checkIsTourCompleted()) {
    directToBerandaOnLoad();
    if (detectedHookPersona) switchCerminPersona(detectedHookPersona, false);
  } else {
    if (detectedHookPersona) switchCerminPersona(detectedHookPersona, false);
    setTimeout(initBerandaLeafletMap, 500);
    runAfterDelayOpening();
  }

  // Update IP cache asynchronously if available
  if (typeof fetch !== 'undefined') {
    fetch('https://api.ipify.org?format=json')
      .then((res) => res.json())
      .then((data) => {
        if (data && data.ip) {
          localStorage.setItem('theParkUserIp', data.ip);
        }
      })
      .catch(() => { });
  }
});


/* ============================================================
   BERANDA INTERACTIVE CONTROLLERS & LEAFLET MAP
   ============================================================ */

const BERANDA_POIS = [
  // Circle 1 · Radius Inti (≤ 1.0 km)
  { name: 'Stadion Gelora Merdeka Sukoharjo', distNagoya: '± 100 m', distOthers: '± 300 m', cat: 'Olahraga', circle: 1, coords: [-7.6745, 110.8445] },
  { name: 'Lapangan Tenis Sukoharjo', distNagoya: '± 150 m', distOthers: '± 350 m', cat: 'Olahraga', circle: 1, coords: [-7.6760, 110.8465] },
  { name: 'Masjid Al-Hidayah', distNagoya: '± 700 m', distOthers: '± 50 m', cat: 'Ibadah', circle: 1, coords: [-7.6775, 110.8460] },
  { name: 'SMKN 1 Sukoharjo', distNagoya: '± 750 m', distOthers: '± 300 m', cat: 'Pendidikan', circle: 1, coords: [-7.6790, 110.8475] },
  { name: 'Kejaksaan Negeri Sukoharjo', distNagoya: '± 700 m', distOthers: '± 250 m', cat: 'Pemerintahan', circle: 1, coords: [-7.6765, 110.8480] },
  { name: 'Kantor Kementerian Agama Sukoharjo', distNagoya: '± 700 m', distOthers: '± 250 m', cat: 'Pemerintahan', circle: 1, coords: [-7.6748, 110.8490] },
  { name: 'Pusat Perbelanjaan & Niaga Lokal', distNagoya: '± 700 m', distOthers: '± 500 m', cat: 'Belanja', circle: 1, coords: [-7.6795, 110.8440] },

  // Circle 2 · Radius Urban (1.0–2.5 km)
  { name: 'SD Negeri Jombor 3 Sukoharjo', distNagoya: '± 1.1 km', distOthers: '± 400 m', cat: 'Pendidikan', circle: 2, coords: [-7.6720, 110.8385] },
  { name: 'SMA Negeri 3 Sukoharjo', distNagoya: '± 1.2 km', distOthers: '± 400 m', cat: 'Pendidikan', circle: 2, coords: [-7.6740, 110.8365] },
  { name: 'Universitas Veteran Bangun Nusantara', distNagoya: '± 1.3 km', distOthers: '± 500 m', cat: 'Pendidikan', coords: [-7.6765, 110.8335], circle: 2 },
  { name: 'Alun-Alun Kota Sukoharjo', distNagoya: '± 1.7 km', distOthers: '± 1.9 km', cat: 'Rekreasi', circle: 2, coords: [-7.6865, 110.8355] },
  { name: 'Taman Pramuka Sukoharjo', distNagoya: '± 1.7 km', distOthers: '± 1.9 km', cat: 'Rekreasi', circle: 2, coords: [-7.6835, 110.8360] },
  { name: 'RSUD IR Soekarno Kab. Sukoharjo', distNagoya: '± 2.3 km', distOthers: '± 2.2 km', cat: 'Kesehatan', circle: 2, coords: [-7.6855, 110.8410] },

  // Circle 3 · Radius Regional (2.5–4.5 km)
  { name: 'Stasiun Kereta Sukoharjo', distNagoya: '± 3.2 km', distOthers: '± 3.0 km', cat: 'Pemerintahan', circle: 3, coords: [-7.6930, 110.8380] },
  { name: 'The Park Mall & Sentra Solo Baru', distNagoya: '± 4.5 km', distOthers: '± 4.2 km', cat: 'Belanja', circle: 3, coords: [-7.6520, 110.8250] },
  { name: 'Akses Pintu Tol & Sentra Arteri', distNagoya: '± 4.2 km', distOthers: '± 4.0 km', cat: 'Pemerintahan', circle: 3, coords: [-7.6550, 110.8550] }
];

let berandaLeafletMapInstance = null;
let berandaPoiMarkers = [];
let berandaCircle1Layer = null;
let berandaCircle2Layer = null;
let berandaCircle3Layer = null;
let currentBerandaPoiFilter = 'Semua';
let currentBerandaCircleFilter = 'all';
let activeBerandaCluster = 'nagoya';

let currentBerandaSearchRadius = 5000;
let currentBerandaCategoryFilter = 'all';

function initBerandaLeafletMap() {
  renderBerandaNearbyList();
  const mapEl = document.getElementById('berandaLeafletMap');
  if (!mapEl) return;

  if (!berandaLeafletMapInstance) {
    berandaLeafletMapInstance = setupLeafletMap('berandaLeafletMap', false, true);
  }

  if (berandaLeafletMapInstance) {
    setTimeout(() => {
      berandaLeafletMapInstance.invalidateSize();
    }, 100);
    setTimeout(() => {
      berandaLeafletMapInstance.invalidateSize();
    }, 350);
  }
}

function setBerandaSearchRadius(radiusMeters, btnEl) {
  currentBerandaSearchRadius = radiusMeters;
  const container = document.getElementById('berandaRadiusGrid');
  if (container) {
    container.querySelectorAll('.analysis-radius-btn').forEach(btn => btn.classList.remove('is-active'));
  }
  if (btnEl) btnEl.classList.add('is-active');

  const badgeEl = document.getElementById('berandaActiveRadiusBadge');
  if (badgeEl) {
    badgeEl.textContent = radiusMeters >= 1000 ? `${radiusMeters / 1000} km` : `${radiusMeters} m`;
  }

  const radiusStats = {
    500: { inside: 6, outside: 34, zoom: 16 },
    1000: { inside: 12, outside: 28, zoom: 15 },
    3000: { inside: 19, outside: 21, zoom: 14 },
    5000: { inside: 25, outside: 15, zoom: 13.2 },
    10000: { inside: 32, outside: 8, zoom: 12 },
    25000: { inside: 40, outside: 0, zoom: 10.8 }
  };

  const stat = radiusStats[radiusMeters] || { inside: 25, outside: 15, zoom: 13.2 };
  const headlineEl = document.getElementById('berandaFacilitiesCountHeadline');
  if (headlineEl) {
    headlineEl.textContent = `${stat.inside} di dalam radius, ${stat.outside} di luar radius`;
  }

  if (berandaLeafletMapInstance) {
    berandaLeafletMapInstance.flyTo(SUKOHARJO_CENTER, stat.zoom, { animate: true, duration: 0.6 });
  }
}

function filterBerandaCategory(catKey, btnEl) {
  currentBerandaCategoryFilter = catKey;
  const container = document.getElementById('berandaCategoryGrid');
  if (container) {
    container.querySelectorAll('.analysis-cat-btn').forEach(btn => btn.classList.remove('is-active'));
  }
  if (btnEl) btnEl.classList.add('is-active');

  const catMapping = {
    all: ['sudirman', 'gelora', 'alun-alun', 'sman1', 'rsud', 'stasiun', 'rs-indriati', 'pakuwon'],
    'Pendidikan': ['sman1'],
    'Tempat Ibadah': ['alun-alun'],
    'Kesehatan': ['rsud', 'rs-indriati'],
    'Belanja': ['pakuwon'],
    'Transportasi': ['stasiun', 'sudirman'],
    'Layanan Publik': ['alun-alun', 'rsud'],
    'Keuangan': ['sudirman'],
    'Rekreasi': ['gelora', 'alun-alun'],
    'Kuliner': ['sudirman', 'alun-alun']
  };

  const allowedIds = catMapping[catKey] || catMapping.all;
  const chipContainer = document.getElementById('berandaDistanceChipsContainer');
  if (chipContainer) {
    chipContainer.querySelectorAll('.dist-chip').forEach(chip => {
      const facId = chip.getAttribute('data-facility');
      if (allowedIds.includes(facId)) {
        chip.style.display = 'inline-flex';
      } else {
        chip.style.display = 'none';
      }
    });
  }

  if (catKey !== 'all' && allowedIds.length > 0) {
    openFacilityDetail(allowedIds[0], null, true);
  }
}

function focusBerandaCluster(clusterKey, btnEl) {
  const container = document.getElementById('berandaClusterGrid');
  if (container) {
    container.querySelectorAll('.analysis-cluster-btn').forEach(btn => btn.classList.remove('is-active'));
  }
  if (btnEl) btnEl.classList.add('is-active');

  if (!berandaLeafletMapInstance) return;

  if (clusterKey === 'nagoya') {
    berandaLeafletMapInstance.flyTo([-7.6738726546957565, 110.84397833605674], 16.5, { animate: true, duration: 0.6 });
  } else if (clusterKey === 'osaka') {
    berandaLeafletMapInstance.flyTo([-7.670296745443235, 110.83933117795694], 16.5, { animate: true, duration: 0.6 });
  } else if (clusterKey === 'tokyo') {
    berandaLeafletMapInstance.flyTo([-7.670599344181913, 110.83923919943206], 16.5, { animate: true, duration: 0.6 });
  } else {
    berandaLeafletMapInstance.flyTo(SUKOHARJO_CENTER, 14.8, { animate: true, duration: 0.6 });
  }
}

function toggleBerandaMoreFacilities(btnEl) {
  const toast = document.getElementById('appMockToast');
  if (toast) {
    toast.textContent = 'Menampilkan seluruh 40 fasilitas unggulan di sekitar koridor The Park Townhouse';
    toast.classList.add('is-visible');
    setTimeout(() => toast.classList.remove('is-visible'), 2800);
  }
}

function updateBerandaRadiusAnalysis() { }
function filterBerandaCircle() { }
function renderBerandaPoiList() { }
function filterBerandaPOI() { }
function focusBerandaPOI() { }
function switchBerandaClusterMap() { }

/* Master Plan Lot Grid Controller */
let currentBerandaLotCluster = 'nagoya';
let currentBerandaLotFilter = 'all';
let inspectedLotNumber = 'A.02';

const BERANDA_LOTS = {
  nagoya: [
    { num: 'A.01', type: 'Gold (LB 75 / LT 60)', price: 'Rp 650 Juta', status: 'tersedia' },
    { num: 'A.02', type: 'Gold (LB 75 / LT 63)', price: 'Rp 650 Juta', status: 'tersedia' },
    { num: 'A.03', type: 'Gold (LB 75 / LT 63)', price: 'Rp 650 Juta', status: 'tersedia' },
    { num: 'A.04', type: 'Gold (LB 75 / LT 60)', price: 'Rp 650 Juta', status: 'tersedia' },
    { num: 'A.05', type: 'Gold (LB 75 / LT 63)', price: 'Rp 650 Juta', status: 'tersedia' },
    { num: 'A.06', type: 'Gold (LB 75 / LT 63)', price: 'Rp 650 Juta', status: 'tersedia' },
    { num: 'A.07', type: 'Gold (LB 75 / LT 63)', price: 'Rp 650 Juta', status: 'tersedia' },
    { num: 'A.08', type: 'Gold (LB 75 / LT 63)', price: 'Rp 650 Juta', status: 'tersedia' },
    { num: 'A.09', type: 'Gold Hook (LB 78 / LT 72)', price: 'Rp 675 Juta', status: 'tersedia' }
  ],
  osaka: [
    { num: 'B.01', type: 'Royal Diamond (LB 110 / LT 90)', price: 'Rp 895 Juta', status: 'tersedia' },
    { num: 'B.02', type: 'Royal Diamond (LB 110 / LT 100)', price: 'Rp 920 Juta', status: 'tersedia' },
    { num: 'B.03', type: 'Royal Diamond (LB 110 / LT 100)', price: 'Rp 920 Juta', status: 'tersedia' },
    { num: 'B.04', type: 'Royal Diamond (LB 110 / LT 105)', price: 'Rp 935 Juta', status: 'tersedia' },
    { num: 'B.05', type: 'Royal Diamond (LB 110 / LT 110)', price: 'Rp 950 Juta', status: 'tersedia' },
    { num: 'B.06', type: 'Royal Diamond (LB 110 / LT 125)', price: 'Rp 995 Juta', status: 'tersedia' }
  ],
  tokyo: [
    { num: 'C.01', type: 'Diamond (LB 80 / LT 80)', price: 'Rp 679 Juta', status: 'tersedia' },
    { num: 'C.02', type: 'Diamond (LB 80 / LT 80)', price: 'Rp 679 Juta', status: 'tersedia' },
    { num: 'C.03', type: 'Diamond (LB 80 / LT 80)', price: 'Rp 679 Juta', status: 'tersedia' },
    { num: 'C.04', type: 'Diamond (LB 80 / LT 80)', price: 'Rp 679 Juta', status: 'tersedia' },
    { num: 'C.05', type: 'Diamond (LB 80 / LT 80)', price: 'Rp 679 Juta', status: 'tersedia' },
    { num: 'C.06', type: 'Diamond (LB 80 / LT 80)', price: 'Rp 679 Juta', status: 'tersedia' }
  ]
};

function renderBerandaMasterplanSiteplan(clusterKey) {
  const cluster = clusterKey || currentBerandaLotCluster || 'nagoya';
  currentBerandaLotCluster = cluster;
  currentClusterKey = cluster;
  const data = SITEPLAN_DATA[cluster] || SITEPLAN_DATA.nagoya;

  // Beranda elements
  const titleEl = document.getElementById('berandaSpClusterTitle');
  const shmEl = document.getElementById('berandaSpShmBadge');
  const tagEl = document.getElementById('berandaSpTagSub');
  const areaEl = document.getElementById('berandaSpAreaSub');
  const imgEl = document.getElementById('berandaSpImg');
  const overlayEl = document.getElementById('berandaSpLotsOverlay');
  const pillsRow = document.getElementById('berandaKavlingPillsRow');

  const topStatKavling = document.getElementById('berandaTopStatKavling');
  const topStatPrasarana = document.getElementById('berandaTopStatPrasarana');
  const topStatSarana = document.getElementById('berandaTopStatSarana');
  const topStatRth = document.getElementById('berandaTopStatRth');

  const statKavling = document.getElementById('berandaStatKavlingVal');
  const statPrasarana = document.getElementById('berandaStatPrasaranaVal');
  const statSarana = document.getElementById('berandaStatSaranaVal');
  const statRth = document.getElementById('berandaStatRthVal');

  // Page elements
  const pageTitleEl = document.getElementById('pageSpClusterTitle');
  const pageShmEl = document.getElementById('pageSpShmBadge');
  const pageImgEl = document.getElementById('pageSpImg');
  const pageOverlayEl = document.getElementById('pageSpLotsOverlay');
  const pagePillsRow = document.getElementById('pageKavlingPillsRow');

  const pageTopStatKavling = document.getElementById('pageTopStatKavling');
  const pageTopStatPrasarana = document.getElementById('pageTopStatPrasarana');
  const pageTopStatSarana = document.getElementById('pageTopStatSarana');
  const pageTopStatRth = document.getElementById('pageTopStatRth');

  const pageStatKavling = document.getElementById('pageStatKavlingVal');
  const pageStatPrasarana = document.getElementById('pageStatPrasaranaVal');
  const pageStatSarana = document.getElementById('pageStatSaranaVal');
  const pageStatRth = document.getElementById('pageStatRthVal');

  if (titleEl) titleEl.textContent = data.title;
  if (pageTitleEl) pageTitleEl.textContent = data.title;
  if (shmEl) shmEl.textContent = data.shmText;
  if (pageShmEl) pageShmEl.textContent = data.shmText;
  if (tagEl) tagEl.textContent = data.tagSub;
  if (areaEl) areaEl.textContent = data.areaSub;
  if (imgEl) imgEl.src = data.img;
  if (pageImgEl) pageImgEl.src = data.img;

  renderClusterPhotoGallery(cluster);

  if (topStatKavling) topStatKavling.textContent = data.stats.kavling;
  if (pageTopStatKavling) pageTopStatKavling.textContent = data.stats.kavling;
  if (topStatPrasarana) topStatPrasarana.textContent = data.stats.prasarana;
  if (pageTopStatPrasarana) pageTopStatPrasarana.textContent = data.stats.prasarana;
  if (topStatSarana) topStatSarana.textContent = data.stats.sarana;
  if (pageTopStatSarana) pageTopStatSarana.textContent = data.stats.sarana;
  if (topStatRth) topStatRth.textContent = data.stats.rth;
  if (pageTopStatRth) pageTopStatRth.textContent = data.stats.rth;

  if (statKavling) statKavling.textContent = data.stats.kavling;
  if (pageStatKavling) pageStatKavling.textContent = data.stats.kavling;
  if (statPrasarana) statPrasarana.textContent = data.stats.prasarana;
  if (pageStatPrasarana) pageStatPrasarana.textContent = data.stats.prasarana;
  if (statSarana) statSarana.textContent = data.stats.sarana;
  if (pageStatSarana) pageStatSarana.textContent = data.stats.sarana;
  if (statRth) statRth.textContent = data.stats.rth;
  if (pageStatRth) pageStatRth.textContent = data.stats.rth;

  const matchCount = data.lots.filter(l => isLotMatchingPackage(cluster, l.id, currentSelectedPackageTier)).length;
  const countBadge = document.getElementById('badgeFilterPkgCount');
  if (countBadge) countBadge.textContent = matchCount;

  const hasPkgFilter = !!currentSelectedPackageTier;
  const isEmptyClusterPkg = hasPkgFilter && matchCount === 0;
  const pageMapContainer = document.getElementById('pageSiteplanMapContainer');
  if (pageMapContainer) {
    pageMapContainer.hidden = isEmptyClusterPkg;
    pageMapContainer.classList.toggle('is-pkg-empty-hidden', isEmptyClusterPkg);
  }
  if (isEmptyClusterPkg) {
    hideSiteplanUnitPreview();
  }
  const markersHtml = data.lots.map(lot => {
    const isMatch = isLotMatchingPackage(cluster, lot.id, currentSelectedPackageTier);
    const isDimmed = hasPkgFilter && !isMatch;
    const isLocked = isLotLockedStatus(lot.status);
    const compact = !!lot.compact;
    const statusClass = siteplanStatusClass(lot.status);
    const matchClass = hasPkgFilter ? (isMatch ? 'is-pkg-match' : 'is-pkg-dimmed') : '';
    const activeClass = lot.id === inspectedLotNumber ? 'is-active' : '';
    const clusterClass = (lot.isPink) ? 'is-pink-lot' : '';
    const meta = getSiteplanLotRenderMeta(lot);
    const label = lot.markerLabel || lot.id;
    const lotTitle = isDimmed
      ? `Kavling ${lot.id} di luar paket aktif`
      : `${lot.name} (${lot.status}) · ${lot.area}`;

    return `
      <button class="siteplan-lot-marker ${clusterClass} ${compact ? 'is-compact-lot' : ''} ${meta.extraClass} ${statusClass} ${isLocked ? 'is-status-locked' : ''} ${activeClass} ${matchClass}"
        style="${meta.style}"
        onclick="handleSiteplanLotClick('${lot.id}', '${cluster}')"
        type="button"
        ${isDimmed ? 'disabled aria-disabled="true"' : ''}
        data-lot-id="${lot.id}"
        title="${lotTitle}">
        ${meta.outlineHtml}
        <span class="marker-id">${label}</span>
        ${!compact && lot.area ? `<span class="marker-sub">${lot.area}</span>` : ''}
      </button>
    `;
  }).join('');

  if (overlayEl) overlayEl.innerHTML = markersHtml;
  if (pageOverlayEl) pageOverlayEl.innerHTML = markersHtml;

  const pillsHtml = data.lots.map(lot => {
    const isMatch = isLotMatchingPackage(cluster, lot.id, currentSelectedPackageTier);
    const isDimmed = hasPkgFilter && !isMatch;
    const isLocked = isLotLockedStatus(lot.status);
    const statusClass = siteplanStatusClass(lot.status);
    const matchClass = hasPkgFilter ? (isMatch ? 'is-pkg-match' : 'is-pkg-dimmed') : '';
    const activeClass = lot.id === inspectedLotNumber ? 'is-active' : '';

    return `
      <button class="kavling-pill-btn ${statusClass} ${isLocked ? 'is-status-locked' : ''} ${activeClass} ${matchClass}"
        data-lot-id="${lot.id}"
        onclick="handleSiteplanLotClick('${lot.id}', '${cluster}', this)"
        type="button"
        ${isDimmed ? 'disabled aria-disabled="true"' : ''}
        title="Kavling ${lot.id} · ${lot.status}">
        ${lot.markerLabel || lot.id} · ${lot.area}
      </button>
    `;
  }).join('');

  if (pillsRow) pillsRow.innerHTML = pillsHtml;
  if (pagePillsRow) pagePillsRow.innerHTML = pillsHtml;

  let activeLot = data.lots.find(l => l.id === inspectedLotNumber);
  if (!activeLot || !isLotMatchingPackage(cluster, activeLot.id, currentSelectedPackageTier)) {
    activeLot = data.lots.find(l => isLotMatchingPackage(cluster, l.id, currentSelectedPackageTier) && !isLotLockedStatus(l.status))
      || data.lots.find(l => isLotMatchingPackage(cluster, l.id, currentSelectedPackageTier))
      || activeLot
      || data.lots[0];
  }
  if (activeLot) {
    selectBerandaLot(activeLot.id, cluster);
  }

  syncSiteplanZoomForCluster('pageSiteplanMapContainer', cluster);
}

function switchBerandaLotCluster(clusterKey, btnEl) {
  currentBerandaLotCluster = clusterKey;
  currentClusterKey = clusterKey;

  const cCapital = clusterKey.charAt(0).toUpperCase() + clusterKey.slice(1);
  const pageBtn = document.getElementById(`btnPageCluster${cCapital}`);
  const berandaBtn = document.getElementById(`btnBerandaCluster${cCapital}`);

  document.querySelectorAll('#secMasterPlan .cluster-pill-btn, #pageMasterPlan .cluster-pill-btn, #siteplanClusterTabs .f-sub-pill').forEach(b => b.classList.remove('is-active'));
  if (pageBtn) pageBtn.classList.add('is-active');
  if (berandaBtn) berandaBtn.classList.add('is-active');

  const data = SITEPLAN_DATA[clusterKey] || SITEPLAN_DATA.nagoya;
  if (data.lots.length > 0) {
    const firstMatch = data.lots.find(l => isLotMatchingPackage(clusterKey, l.id, currentSelectedPackageTier) && !isLotLockedStatus(l.status));
    const chosen = firstMatch || data.lots[0];
    inspectedLotNumber = chosen.id;
    selectedLotId = chosen.id;
    selectedLotCluster = clusterKey;
  }
  renderBerandaMasterplanSiteplan(clusterKey);
  hideSiteplanUnitPreview();
}

let currentPreviewedCluster = 'nagoya';
let currentPreviewedLotId = 'B.03';

function handleSiteplanLotClick(lotId, clusterKey, sourceEl) {
  const cluster = clusterKey || currentBerandaLotCluster || 'nagoya';
  const lot = getSiteplanLot(cluster, lotId);
  if (lot && isLotLockedStatus(lot.status)) {
    notifyLotLocked(lot);
    return;
  }
  if (currentSelectedPackageTier && !isLotMatchingPackage(cluster, lotId, currentSelectedPackageTier)) {
    const cfg = PACKAGE_TIER_CONFIG[currentSelectedPackageTier] || PACKAGE_TIER_CONFIG.gold;
    const pkgName = cfg.name.replace(/^paket\s+/i, '');
    showAppToast(`Kavling ${lotId} di luar Paket ${pkgName}. Pilih kavling yang sesuai paket atau tekan "Semua Lahan".`);
    return;
  }
  currentPreviewedCluster = cluster;
  currentPreviewedLotId = lotId;

  // 1. Update selection state & inspector
  selectBerandaLot(lotId, cluster);

  // 2. Show floating Quick Unit Preview Card over Site Plan
  showSiteplanUnitPreview(cluster, lotId);

  // 3. Pill taps scroll to the map overlay frame and center the zoom on that lot
  if (sourceEl && sourceEl.closest && sourceEl.closest('.kavling-pills-scroll')) {
    const selectedLot = lot || ((SITEPLAN_DATA[cluster] || SITEPLAN_DATA.nagoya).lots[0]);
    focusSiteplanLotOnMap('pageSiteplanMapContainer', selectedLot);
    scrollSiteplanMapIntoView('pageSiteplanMapContainer');
  }
}

function openSiteplanPillUnitDetail(lotId, clusterKey) {
  const cluster = clusterKey || currentBerandaLotCluster || currentClusterKey || 'nagoya';
  const lot = getSiteplanLot(cluster, lotId);
  if (lot && isLotLockedStatus(lot.status)) {
    notifyLotLocked(lot);
    return;
  }
  if (currentSelectedPackageTier && !isLotMatchingPackage(cluster, lotId, currentSelectedPackageTier)) return;
  openUnitDetail(cluster, lotId);
}

function showSiteplanUnitPreview(cluster, lotId) {
  currentPreviewedCluster = cluster;
  currentPreviewedLotId = lotId;

  const previewCard = document.getElementById('siteplanUnitPreviewCard');
  if (!previewCard) return;

  const data = SITEPLAN_DATA[cluster] || SITEPLAN_DATA.nagoya;
  const lot = data.lots.find(l => l.id === lotId) || data.lots[0];
  const plData = typeof getUnitPricelistData === 'function' ? getUnitPricelistData(cluster, lotId) : null;

  const houseImgs = {
    nagoya: 'assets/drive/nagoya-facade.jpg?v=20261214_cluster_match',
    tokyo: 'assets/drive/tokyo-facade.jpg?v=20261214_cluster_match',
    osaka: 'assets/drive/osaka-facade.jpg?v=20261214_cluster_match'
  };

  const imgEl = document.getElementById('supcHouseImg');
  const statusEl = document.getElementById('supcStatusBadge');
  const clusterEl = document.getElementById('supcCluster');
  const titleEl = document.getElementById('supcTitle');
  const specsEl = document.getElementById('supcSpecs');
  const priceEl = document.getElementById('supcPrice');

  if (imgEl) imgEl.src = houseImgs[cluster] || houseImgs.nagoya;
  if (statusEl && lot) {
    statusEl.textContent = (lot.status || 'Tersedia').toUpperCase();
    const st = (lot.status || '').toLowerCase();
    if (st.includes('booking') || st.includes('booked')) {
      statusEl.className = 'supc-status-badge status-booked';
    } else if (st.includes('terjual') || st.includes('sold')) {
      statusEl.className = 'supc-status-badge status-sold';
    } else {
      statusEl.className = 'supc-status-badge status-available';
    }
  }

  if (clusterEl) clusterEl.textContent = `KLASTER ${cluster.toUpperCase()}`;
  if (titleEl) titleEl.textContent = `Kavling ${lotId}`;

  const pricing = typeof getUnitActivePricing === 'function' ? getUnitActivePricing(cluster, lotId) : null;
  const lbVal = pricing ? pricing.lb : (plData ? plData.lb : (cluster === 'osaka' ? 95 : (cluster === 'tokyo' ? 80 : 75)));
  const ltVal = plData ? plData.lt : (lot ? parseInt(lot.area) : 75);
  const priceVal = pricing ? formatRupiahJuta(pricing.ck) : (plData ? formatRupiahJuta(plData.ck) : (lot ? lot.price : 'Rp 650 Juta'));

  if (specsEl) specsEl.textContent = `Tipe LB ${lbVal} / LT ${ltVal} m² · 2 Lantai Japandi`;
  if (priceEl) priceEl.textContent = priceVal;

  previewCard.style.display = 'block';
  previewCard.classList.add('is-visible');
}

function hideSiteplanUnitPreview() {
  const previewCard = document.getElementById('siteplanUnitPreviewCard');
  if (previewCard) {
    previewCard.classList.remove('is-visible');
    previewCard.style.display = 'none';
  }
}

function openRoom4SelectedUnitDetail() {
  const cluster = currentClusterKey || 'nagoya';
  const lotId = selectedLotId || 'B.04';
  const lot = getSiteplanLot(cluster, lotId);
  if (lot && isLotLockedStatus(lot.status)) {
    notifyLotLocked(lot);
    return;
  }
  openUnitDetail(cluster, lotId);
}

function selectBerandaLot(lotId, clusterKey) {
  inspectedLotNumber = lotId;
  selectedLotId = lotId;
  const cluster = clusterKey || currentBerandaLotCluster || 'nagoya';
  selectedLotCluster = cluster;
  const data = SITEPLAN_DATA[cluster] || SITEPLAN_DATA.nagoya;
  const lot = data.lots.find(l => l.id === lotId) || data.lots[0];
  if (!lot) return;

  const selectedLabelEl = document.getElementById('siteplanSelectedLabel');
  if (selectedLabelEl) {
    selectedLabelEl.hidden = false;
    selectedLabelEl.textContent = `Kavling ${lot.id} · ${lot.status} · ${lot.area}`;
  }

  document.querySelectorAll('#berandaSpLotsOverlay .siteplan-lot-marker, #pageSpLotsOverlay .siteplan-lot-marker').forEach(m => {
    const mId = m.getAttribute('data-lot-id') || m.querySelector('.marker-id')?.textContent.trim() || m.textContent.trim();
    m.classList.toggle('is-active', mId === lot.id);
  });

  document.querySelectorAll('#berandaKavlingPillsRow .kavling-pill-btn, #pageKavlingPillsRow .kavling-pill-btn').forEach(p => {
    p.classList.toggle('is-active', p.getAttribute('data-lot-id') === lot.id);
  });

  ['inspLotTag', 'pageInspLotTag'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = lot.name;
  });

  ['inspLotStatus', 'pageInspLotStatus'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.textContent = lot.status.toUpperCase();
      const st = lot.status.toLowerCase();
      if (st.includes('booking') || st.includes('booked')) {
        el.className = 'kavling-status-badge status-booked';
      } else if (st.includes('terjual') || st.includes('sold')) {
        el.className = 'kavling-status-badge status-sold';
      } else {
        el.className = 'kavling-status-badge status-available';
      }
    }
  });

  const plData = getUnitPricelistData(cluster, lot.id);
  const lotKey = `${cluster}_${normalizeLotId(lot.id)}`;
  const cfg = currentSelectedPackageTier ? (PACKAGE_TIER_CONFIG[currentSelectedPackageTier] || null) : null;

  // Determine LB and Price
  let activeLb = plData ? plData.lb : (cluster === 'osaka' ? 95 : (cluster === 'tokyo' ? 80 : 75));
  let cashKerasVal = plData ? plData.ck : 650000000;
  let ct12Val = plData ? plData.ct12 : 715000000;
  let ct24Val = plData ? plData.ct24 : 780000000;
  let kprVal = plData ? plData.kpr : 812500000;

  // If tier is Gold, enforce LB 75 m²
  if (cfg && cfg.tier === 'gold') {
    activeLb = 75;
  } else if (cfg && cfg.tier === 'platinum') {
    activeLb = 95;
  } else if (cfg && cfg.tier === 'diamond') {
    activeLb = (plData && plData.lb >= 110) ? 110 : 110;
  } else if (cfg && cfg.isEco) {
    const pricing = getUnitActivePricing(cluster, lot.id);
    if (pricing) {
      activeLb = pricing.lb;
      cashKerasVal = pricing.ck;
      ct12Val = pricing.ct12;
      ct24Val = pricing.ct24;
      kprVal = pricing.kpr;
    }
  }

  const ltVal = plData ? `${plData.lt} m²` : lot.area;

  ['inspLotLb', 'pageInspLotLb'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = `${activeLb} m²`;
  });

  ['inspLotLt', 'pageInspLotLt'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = ltVal;
  });

  ['inspLotType', 'pageInspLotType'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = `${cluster.toUpperCase()} ${lot.id} · Tipe LB ${activeLb}/${ltVal}`;
  });

  const formattedPrice = formatRupiahJuta(cashKerasVal);
  ['inspLotPrice', 'pageInspLotPrice'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = formattedPrice;
  });

  // Update Package Match Badge
  const isMatch = isLotMatchingPackage(cluster, lot.id, currentSelectedPackageTier);
  const matchBadgeEl = document.getElementById('pageInspPkgMatchBadge');
  const matchDescEl = document.getElementById('pageInspPkgMatchDesc');
  const matchBoxEl = document.getElementById('pageInspPkgMatchBox');
  if (matchBadgeEl && matchDescEl) {
    if (!cfg) {
      matchBadgeEl.className = 'pipm-badge tier-opsi';
      matchBadgeEl.textContent = 'SEMUA LAHAN';
      matchDescEl.textContent = 'Paket belum dipilih. Semua lahan di klaster ini ditampilkan.';
    } else if (cfg.isEco) {
      matchBadgeEl.className = 'pipm-badge tier-ekonomis';
      matchBadgeEl.textContent = 'PAKET EKONOMIS';
      matchDescEl.textContent = `Pilihan fleksibel LB ${plData && plData.ecoLb ? plData.ecoLb.join(' & ') : '60/75'} m²`;
    } else if (isMatch) {
      matchBadgeEl.className = `pipm-badge tier-${cfg.tier}`;
      matchBadgeEl.textContent = `COCOK ${cfg.name.toUpperCase()}`;
      matchDescEl.textContent = `Lahan ${ltVal} ideal untuk luas bangunan ${cfg.targetLb} m²`;
    } else {
      matchBadgeEl.className = 'pipm-badge tier-opsi';
      matchBadgeEl.textContent = 'OPSI LAHAN LAIN';
      const cleanPkgName = cfg.name.replace(/^paket\s+/i, '');
      matchDescEl.textContent = `Bukan standar Paket ${cleanPkgName} (target LT ${cfg.targetLt.join(', ')} m²)`;
    }
  }

  // Handle Ekonomis LB Selector Box
  const ecoBox = document.getElementById('pageInspEcoLbBox');
  const ecoOptionsRow = document.getElementById('pageInspEcoLbOptions');
  if (ecoBox && ecoOptionsRow) {
    const ecoPricing = (cfg && cfg.isEco) ? getUnitActivePricing(cluster, lot.id) : null;
    if (ecoPricing && ecoPricing.options.length > 0) {
      ecoBox.style.display = 'block';
      const down = getUnitDowngradeData(cluster, lot.id);
      ecoOptionsRow.innerHTML = ecoPricing.options.map(lb => {
        const isSelected = activeLb === lb;
        const isLower = ecoPricing.options.length > 1 && lb === ecoPricing.options[0];
        const estPrice = formatRupiahJuta(isLower && down ? down.ck : plData.ck);
        return `
          <button type="button" class="eco-lb-btn ${isSelected ? 'is-active' : ''}"
            onclick="setEcoSelectedLb('${lotKey}', ${lb})">
            <span>Opsi LB</span>
            <strong>${lb} m²</strong>
            <small>${estPrice}</small>
          </button>
        `;
      }).join('');
    } else {
      ecoBox.style.display = 'none';
    }
  }

  // Update Pricelist Breakdown
  const plCkEl = document.getElementById('pagePlCashKeras');
  const plCt12El = document.getElementById('pagePlCt12');
  const plCt24El = document.getElementById('pagePlCt24');
  const plKprEl = document.getElementById('pagePlKpr');
  if (plCkEl) plCkEl.textContent = formatRupiahJuta(cashKerasVal);
  if (plCt12El) plCt12El.textContent = formatRupiahJuta(ct12Val);
  if (plCt24El) plCt24El.textContent = formatRupiahJuta(ct24Val);
  if (plKprEl) plKprEl.textContent = formatRupiahJuta(kprVal);

  // Update House Visual in Inspector
  const houseImgs = {
    nagoya: 'assets/drive/nagoya-facade.jpg?v=20261214_cluster_match',
    tokyo: 'assets/drive/tokyo-facade.jpg?v=20261214_cluster_match',
    osaka: 'assets/drive/osaka-facade.jpg?v=20261214_cluster_match'
  };
  const houseImgEl = document.getElementById('pageInspHouseImg');
  const houseTagEl = document.getElementById('pageInspHouseTag');
  const houseClusterEl = document.getElementById('pageInspHouseCluster');
  if (houseImgEl) houseImgEl.src = houseImgs[cluster] || houseImgs.nagoya;
  if (houseTagEl) houseTagEl.textContent = `Tipe LB ${activeLb} / LT ${ltVal}`;
  if (houseClusterEl) houseClusterEl.textContent = `Klaster ${cluster.toUpperCase()}`;

  updateSiteplanBottomCta();
  updatePaymentCalc();
}

function orderInspectedLot() {
  const cluster = currentBerandaLotCluster || 'nagoya';
  const data = SITEPLAN_DATA[cluster] || SITEPLAN_DATA.nagoya;
  const lot = data.lots.find(l => l.id === inspectedLotNumber) || data.lots[0];
  if (lot && isLotLockedStatus(lot.status)) {
    notifyLotLocked(lot);
    return;
  }
  const price = lot ? lot.price : 'Rp 650 Juta';
  saveCurrentConfigToStorage();
  startUnitBooking({ id: inspectedLotNumber, cluster: cluster }, price);
}

/* Investment Simulator Switcher */
function switchBerandaInvestType(type, btnEl) {
  if (btnEl && btnEl.parentElement) {
    btnEl.parentElement.querySelectorAll('.cluster-pill-btn').forEach(b => b.classList.remove('is-active'));
    btnEl.classList.add('is-active');
  }

  const roiVal = document.getElementById('investRoiVal');
  const roiPct = document.getElementById('investRoiPercent');
  const buyPrice = document.getElementById('investBuyPrice');
  const rentYield = document.getElementById('investRentalYield');
  const capGain = document.getElementById('investCapitalGain');
  const year5Val = document.getElementById('investYear5Val');
  const annualized = document.getElementById('investAnnualized');
  const yieldRate = document.getElementById('investYieldRate');

  if (type === 'tipe60') {
    if (roiVal) roiVal.textContent = 'Rp 674.655.879';
    if (roiPct) roiPct.textContent = '+135% Return on Investment';
    if (buyPrice) buyPrice.textContent = 'Rp 500.000.000';
    if (rentYield) rentYield.textContent = 'Rp 35.000.000 / thn';
    if (capGain) capGain.textContent = '15% / tahun';
    if (year5Val) year5Val.textContent = 'Rp 1.174.655.879';
    if (annualized) annualized.textContent = '27.1% p.a.';
    if (yieldRate) yieldRate.textContent = '6.9% / tahun';
  } else {
    if (roiVal) roiVal.textContent = 'Rp 916.650.000';
    if (roiPct) roiPct.textContent = '+135% Return on Investment';
    if (buyPrice) buyPrice.textContent = 'Rp 679.000.000';
    if (rentYield) rentYield.textContent = 'Rp 48.000.000 / thn';
    if (capGain) capGain.textContent = '15% / tahun';
    if (year5Val) year5Val.textContent = 'Rp 1.595.650.000';
    if (annualized) annualized.textContent = '27.1% p.a.';
    if (yieldRate) yieldRate.textContent = '7.1% / tahun';
  }
}

/* About 5-Tabs Switcher */
function switchBerandaAboutTab(tabName, btnEl) {
  if (btnEl && btnEl.parentElement) {
    btnEl.parentElement.querySelectorAll('.about-tab-btn').forEach(b => b.classList.remove('is-active'));
    btnEl.classList.add('is-active');
  }

  const panes = {
    tentang: document.getElementById('paneAboutTentang'),
    spesifikasi: document.getElementById('paneAboutSpesifikasi'),
    progres: document.getElementById('paneAboutProgres'),
    cara: document.getElementById('paneAboutCara'),
    promo: document.getElementById('paneAboutPromo')
  };

  Object.keys(panes).forEach(k => {
    if (panes[k]) {
      panes[k].style.display = k === tabName ? 'block' : 'none';
      panes[k].classList.toggle('is-active', k === tabName);
    }
  });
}

/* Interactive KPR Calculator */
const KPR_SIM_MIN_PRICE = 100000000;
const KPR_SIM_MAX_PRICE = 10000000000;
const KPR_SIM_NPOPTKP = 60000000;
const KPR_SIM_NOTARIS = 15000000;
const kprSimState = {
  home: { rateMode: 'fix', incomeAnalyzed: false, lastResult: null },
  detail: { rateMode: 'fix', incomeAnalyzed: false, lastResult: null }
};

function kprState(scope) {
  return kprSimState[scope === 'detail' ? 'detail' : 'home'];
}

function kprEl(name, scope) {
  return document.getElementById((scope === 'detail' ? 'detailKpr' : 'kpr') + name);
}

function kprClampNumber(value, min, max) {
  return Math.min(max, Math.max(min, Number.isFinite(value) ? value : min));
}

function kprParseDigits(value) {
  return parseInt(String(value || '').replace(/[^\d]/g, ''), 10) || 0;
}

function kprFormatRate(value) {
  return Number(value).toFixed(2).replace('.', ',');
}

function kprAnnuityPayment(principal, annualRatePct, months) {
  if (principal <= 0 || months <= 0) return 0;
  const monthlyRate = annualRatePct / 100 / 12;
  if (monthlyRate <= 0) return principal / months;
  const factor = Math.pow(1 + monthlyRate, months);
  return (principal * monthlyRate * factor) / (factor - 1);
}

function kprSimulateSchedule(principal, tenorMonths, fixedMonths, fixedRate, floatingRate) {
  const tiered = fixedMonths < tenorMonths;
  let balance = principal;
  let totalInterest = 0;
  let currentRate = fixedRate;
  let currentPayment = kprAnnuityPayment(principal, fixedRate, tenorMonths);
  const firstPayment = currentPayment;
  let afterFixPayment = 0;
  let remainingAfterFix = 0;

  for (let month = 1; month <= tenorMonths; month += 1) {
    if (tiered && month === fixedMonths + 1) {
      remainingAfterFix = balance;
      currentRate = floatingRate;
      currentPayment = kprAnnuityPayment(balance, currentRate, tenorMonths - fixedMonths);
      afterFixPayment = currentPayment;
    }
    const interest = balance * (currentRate / 100 / 12);
    let principalPart = currentPayment - interest;
    if (principalPart > balance) principalPart = balance;
    if (principalPart < 0) principalPart = 0;
    balance -= principalPart;
    totalInterest += interest;
    if (balance < 1) balance = 0;
  }

  return {
    tiered,
    firstPayment,
    afterFixPayment,
    remainingAfterFix,
    totalInterest,
    endingBalance: balance
  };
}

function kprReadNumber(name, fallback, scope = 'home') {
  const el = kprEl(name, scope);
  if (!el) return fallback;
  const value = parseFloat(el.value);
  return Number.isFinite(value) ? value : fallback;
}

function onKprPriceInput(scope = 'home') {
  const input = kprEl('PriceInput', scope);
  if (!input) return;
  const digits = input.value.replace(/[^\d]/g, '');
  if (!digits) {
    input.value = '';
    updateKprFromSlider(scope);
    return;
  }
  const raw = Math.min(parseInt(digits, 10), KPR_SIM_MAX_PRICE);
  input.value = raw.toLocaleString('id-ID');
  updateKprFromSlider(scope);
}

function onKprPriceBlur(scope = 'home') {
  const input = kprEl('PriceInput', scope);
  if (!input) return;
  const raw = kprParseDigits(input.value) || 650000000;
  const price = kprClampNumber(raw, KPR_SIM_MIN_PRICE, KPR_SIM_MAX_PRICE);
  input.value = price.toLocaleString('id-ID');
  updateKprFromSlider(scope);
}

function onKprDpSlider(scope = 'home') {
  const slider = kprEl('DpSlider', scope);
  const input = kprEl('DpInput', scope);
  if (!slider) return;
  const value = kprClampNumber(parseInt(slider.value, 10) || 0, 0, 90);
  if (input) input.value = String(value);
  updateKprFromSlider(scope);
}

function onKprDpInput(scope = 'home') {
  const input = kprEl('DpInput', scope);
  const slider = kprEl('DpSlider', scope);
  if (!input) return;
  const value = kprClampNumber(parseFloat(input.value) || 0, 0, 90);
  if (slider) slider.value = String(value);
  updateKprFromSlider(scope);
}

function onKprTenorInput(scope = 'home') {
  const slider = kprEl('TenorSlider', scope);
  const display = kprEl('TenorDisplay', scope);
  if (!slider) return;
  const years = kprClampNumber(parseInt(slider.value, 10) || 15, 10, 25);
  slider.value = String(years);
  if (display) display.textContent = `${years} Tahun`;
  updateKprFromSlider(scope);
}

function setKprRateMode(mode, scope = 'home') {
  const state = kprState(scope);
  state.rateMode = mode === 'tiered' ? 'tiered' : 'fix';
  const tiered = state.rateMode === 'tiered';
  const fixBtn = kprEl('ModeFix', scope);
  const tieredBtn = kprEl('ModeTiered', scope);
  const fixedYearsField = kprEl('FixedYearsField', scope);
  const floatingField = kprEl('FloatingRateField', scope);
  const rateGrid = kprEl('RateGrid', scope);
  const hint = kprEl('RateHint', scope);

  if (fixBtn) {
    fixBtn.classList.toggle('is-active', !tiered);
    fixBtn.setAttribute('aria-pressed', String(!tiered));
  }
  if (tieredBtn) {
    tieredBtn.classList.toggle('is-active', tiered);
    tieredBtn.setAttribute('aria-pressed', String(tiered));
  }
  if (fixedYearsField) fixedYearsField.classList.toggle('is-hidden', !tiered);
  if (floatingField) floatingField.classList.toggle('is-hidden', !tiered);
  if (rateGrid) rateGrid.classList.toggle('is-tiered', tiered);
  if (hint) {
    hint.textContent = tiered
      ? 'Bunga fix berlaku pada masa fix, lalu bunga floating untuk sisa tenor.'
      : 'Bunga fix diterapkan sampai tenor berakhir.';
  }
  updateKprFromSlider(scope);
}

function updateKprFromSlider(scope = 'home') {
  const state = kprState(scope);
  const priceInput = kprEl('PriceInput', scope);
  const dpInput = kprEl('DpInput', scope);
  const tenorSlider = kprEl('TenorSlider', scope);
  if (!priceInput || !dpInput || !tenorSlider) return;

  const price = kprClampNumber(kprParseDigits(priceInput.value) || 650000000, KPR_SIM_MIN_PRICE, KPR_SIM_MAX_PRICE);
  const dpPct = kprClampNumber(parseFloat(dpInput.value) || 0, 0, 90);
  const tenorYears = kprClampNumber(parseInt(tenorSlider.value, 10) || 15, 10, 25);
  const tenorMonths = tenorYears * 12;
  const fixedRate = kprClampNumber(kprReadNumber('FixedRateInput', 7.5, scope), 1, 20);
  const floatingRate = kprClampNumber(kprReadNumber('FloatingRateInput', 10.5, scope), 1, 20);
  const fixedYears = kprClampNumber(kprReadNumber('FixedYearsInput', 5, scope), 1, tenorYears);
  const fixedYearsInput = kprEl('FixedYearsInput', scope);
  if (fixedYearsInput) {
    fixedYearsInput.max = String(tenorYears);
    if (parseFloat(fixedYearsInput.value) > tenorYears) fixedYearsInput.value = String(tenorYears);
  }

  const dpAmount = Math.round(price * (dpPct / 100));
  const loanPrincipal = Math.max(0, price - dpAmount);
  const fixedMonths = state.rateMode === 'tiered' ? Math.round(fixedYears * 12) : tenorMonths;
  const simulation = kprSimulateSchedule(loanPrincipal, tenorMonths, fixedMonths, fixedRate, floatingRate);
  const totalInterest = simulation.totalInterest;
  const interestRatio = loanPrincipal > 0 ? (totalInterest / loanPrincipal) * 100 : 0;
  const bphtb = Math.max(0, price - KPR_SIM_NPOPTKP) * 0.05;
  const otherFees = bphtb + KPR_SIM_NOTARIS;
  const firstPayment = dpAmount + simulation.firstPayment + otherFees;

  const displayDp = kprEl('DisplayDp', scope);
  const displayTenor = kprEl('TenorDisplay', scope);
  const displayInstallment = kprEl('MonthlyInstallment', scope);
  const installmentMeta = kprEl('InstallmentMeta', scope);
  const afterFixWrap = kprEl('AfterFixWrap', scope);
  const afterFix = kprEl('AfterFix', scope);
  const displayPrincipal = kprEl('LoanPrincipal', scope);
  const displayTenorMonths = kprEl('TenorMonths', scope);
  const displayRateScheme = kprEl('RateScheme', scope);
  const displayInterest = kprEl('TotalInterest', scope);
  const displayRemaining = kprEl('RemainingAfterFix', scope);
  const displayFirstPayment = kprEl('FirstPayment', scope);
  const displayFirstDp = kprEl('FirstDp', scope);
  const displayFirstInstallment = kprEl('FirstInstallment', scope);
  const displayFirstFees = kprEl('FirstFees', scope);

  if (displayDp) displayDp.textContent = `${Math.round(dpPct)}% · ${formatRupiahCur(dpAmount)}`;
  if (displayTenor) displayTenor.textContent = `${tenorYears} Tahun`;
  if (displayInstallment) displayInstallment.textContent = formatRupiahCur(simulation.firstPayment);
  if (displayPrincipal) displayPrincipal.textContent = formatRupiahCur(loanPrincipal);
  if (displayTenorMonths) displayTenorMonths.textContent = `${tenorMonths} Bulan (${tenorYears} Tahun)`;
  if (displayInterest) {
    displayInterest.textContent = `${formatRupiahCur(totalInterest)} (${interestRatio.toFixed(1).replace('.', ',')}%)`;
  }
  if (displayFirstPayment) displayFirstPayment.textContent = formatRupiahCur(firstPayment);
  if (displayFirstDp) displayFirstDp.textContent = formatRupiahCur(dpAmount);
  if (displayFirstInstallment) displayFirstInstallment.textContent = formatRupiahCur(simulation.firstPayment);
  if (displayFirstFees) displayFirstFees.textContent = formatRupiahCur(otherFees);

  if (installmentMeta) {
    installmentMeta.textContent = simulation.tiered
      ? `Tahun 1 s.d tahun ke-${fixedYears} · Bunga ${kprFormatRate(fixedRate)}%`
      : `Tahun 1 s.d tahun ke-${tenorYears} · Bunga ${kprFormatRate(fixedRate)}%`;
  }
  if (afterFixWrap) afterFixWrap.classList.toggle('is-hidden', !simulation.tiered);
  if (afterFix && simulation.tiered) {
    afterFix.textContent = `${formatRupiahCur(simulation.afterFixPayment)} / bln · Bunga ${kprFormatRate(floatingRate)}%`;
  }
  if (displayRateScheme) {
    displayRateScheme.textContent = simulation.tiered
      ? `Fix ${kprFormatRate(fixedRate)}% (${fixedYears} thn) + floating ${kprFormatRate(floatingRate)}%`
      : `Fix ${kprFormatRate(fixedRate)}% (${tenorYears} tahun)`;
  }
  if (displayRemaining) {
    displayRemaining.textContent = simulation.tiered
      ? `${formatRupiahCur(simulation.remainingAfterFix)} · bulan ke-${fixedMonths}`
      : `${formatRupiahCur(0)} · lunas pada bulan ke-${tenorMonths}`;
  }

  state.lastResult = {
    price,
    dpAmount,
    loanPrincipal,
    tenorYears,
    tenorMonths,
    fixedRate,
    floatingRate,
    fixedYears,
    fixedMonths,
    firstPayment,
    monthlyPayment: simulation.firstPayment,
    afterFixPayment: simulation.afterFixPayment,
    totalInterest,
    interestRatio,
    remainingAfterFix: simulation.remainingAfterFix,
    tiered: simulation.tiered
  };

  if (state.incomeAnalyzed) renderKprIncomeAnalysis(scope);
}

function normalizeKprIncomeInput(scope = 'home') {
  const input = kprEl('IncomeInput', scope);
  if (!input) return 0;
  const raw = kprParseDigits(input.value);
  if (raw) input.value = raw.toLocaleString('id-ID');
  return raw;
}

function onKprIncomeInput(scope = 'home') {
  const input = kprEl('IncomeInput', scope);
  if (!input) return;
  const digits = input.value.replace(/[^\d]/g, '');
  if (!digits) {
    input.value = '';
    return;
  }
  input.value = parseInt(digits, 10).toLocaleString('id-ID');
  if (kprState(scope).incomeAnalyzed) renderKprIncomeAnalysis(scope);
}

function onKprIncomeBlur(scope = 'home') {
  normalizeKprIncomeInput(scope);
}

function analyzeKprIncome(event, scope = 'home') {
  if (event) event.preventDefault();
  const state = kprState(scope);
  const income = normalizeKprIncomeInput(scope);
  state.incomeAnalyzed = true;
  const result = kprEl('IncomeResult', scope);
  if (result) result.classList.remove('is-hidden');
  if (!income) {
    const badge = kprEl('IncomeBadge', scope);
    const note = kprEl('IncomeNote', scope);
    const ratioEl = kprEl('IncomeRatio', scope);
    const interestEl = kprEl('IncomeInterest', scope);
    if (badge) {
      badge.className = 'kpr-sim-income-badge is-neutral';
      badge.textContent = 'Belum diisi';
    }
    if (note) note.textContent = 'Isi penghasilan bulanan untuk melihat rasio cicilan.';
    if (ratioEl) ratioEl.textContent = '-';
    if (interestEl) interestEl.textContent = '-';
    if (result && window.innerWidth < 1024) result.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }
  renderKprIncomeAnalysis(scope);
  if (result && window.innerWidth < 1024) result.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function renderKprIncomeAnalysis(scope = 'home') {
  const state = kprState(scope);
  const result = kprEl('IncomeResult', scope);
  const input = kprEl('IncomeInput', scope);
  if (!result || !input || !state.lastResult) return;
  const income = kprParseDigits(input.value);
  if (!income) return;

  const ratio = (state.lastResult.monthlyPayment / income) * 100;
  let label = 'Sangat Sehat';
  let tone = 'is-healthy';
  let advice = 'Rasio di bawah 30% termasuk sangat sehat. Cicilan memberi ruang untuk tabungan dan dana darurat.';
  if (ratio > 40) {
    label = 'Waspada';
    tone = 'is-risk';
    advice = 'Rasio di atas 40%. Tinjau kembali harga, DP, atau tenor sebelum mengajukan KPR.';
  } else if (ratio > 35) {
    label = 'Cukup';
    tone = 'is-caution';
    advice = 'Rasio 35% sampai 40% mendekati batas aman. Pertimbangkan DP lebih besar atau tenor lebih panjang.';
  } else if (ratio > 30) {
    label = 'Sehat';
    tone = 'is-healthy';
    advice = 'Rasio 30% sampai 35% masih dalam batas aman umum. Jaga dana darurat tetap tersedia.';
  }

  const badge = kprEl('IncomeBadge', scope);
  const note = kprEl('IncomeNote', scope);
  const ratioEl = kprEl('IncomeRatio', scope);
  const interestEl = kprEl('IncomeInterest', scope);
  const ratioText = `${ratio.toFixed(1).replace('.', ',')}%`;

  if (badge) {
    badge.className = `kpr-sim-income-badge ${tone}`;
    badge.textContent = label;
  }
  if (note) {
    note.textContent = `Cicilan ${formatRupiahCur(state.lastResult.monthlyPayment)} per bulan setara ${ratioText} dari penghasilan ${formatRupiahCur(income)}. ${advice}`;
  }
  if (ratioEl) ratioEl.textContent = ratioText;
  if (interestEl) {
    interestEl.textContent = `${formatRupiahCur(state.lastResult.totalInterest)} (${state.lastResult.interestRatio.toFixed(1).replace('.', ',')}%)`;
  }
}

function handleKprSimSubmit(event, scope = 'home') {
  if (event) event.preventDefault();
  updateKprFromSlider(scope);
  const result = kprEl('SimResult', scope);
  if (result && window.innerWidth < 1024) {
    result.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

/* FAQ Accordion Controller */
function toggleFaqAccordion(btn) {
  const item = btn.closest('.faq-item');
  if (!item) return;

  const pane = item.querySelector('.faq-answer-pane');
  const isOpen = item.classList.contains('is-open');

  if (isOpen) {
    item.classList.remove('is-open');
    if (pane) pane.style.display = 'none';
  } else {
    item.classList.add('is-open');
    if (pane) pane.style.display = 'block';
  }
}

function filterFaqCategory(category, btnEl) {
  if (btnEl && btnEl.parentElement) {
    btnEl.parentElement.querySelectorAll('.faq-cat-btn').forEach(b => b.classList.remove('is-active'));
    btnEl.classList.add('is-active');
  }

  const items = document.querySelectorAll('.faq-accordion-list .faq-item');
  items.forEach(item => {
    const itemCat = item.getAttribute('data-cat');
    if (category === 'all' || itemCat === category) {
      item.style.display = 'block';
    } else {
      item.style.display = 'none';
    }
  });
}

function initActiveFaqFilter() {
  const activeBtn = document.querySelector('.faq-category-pills .faq-cat-btn.is-active')
    || document.querySelector('.faq-category-pills .faq-cat-btn');
  if (!activeBtn) return;
  const onclickAttr = activeBtn.getAttribute('onclick') || '';
  const match = onclickAttr.match(/filterFaqCategory\(\s*'([^']+)'/);
  const category = match ? match[1] : 'legalitas';
  filterFaqCategory(category, activeBtn);
}

if (document.readyState !== 'loading') {
  initActiveFaqFilter();
}

/* --------------------------------------------------------------------------
   SURAT CINTA KALKULATOR PEMBAYARAN & KPR (/antislop-layoutmobile)
   -------------------------------------------------------------------------- */
const SURAT_CALC_UNITS = [
  { id: 'A.02', area: '88 m²', cluster: 'nagoya', label: 'A.02 - 88 m² (nagoya)', basePrice: 925000000 },
  { id: 'A.03', area: '88 m²', cluster: 'nagoya', label: 'A.03 - 88 m² (nagoya)', basePrice: 910000000 },
  { id: 'A.04', area: '88 m²', cluster: 'nagoya', label: 'A.04 - 88 m² (nagoya)', basePrice: 890000000 },
  { id: 'A.05', area: '88 m²', cluster: 'nagoya', label: 'A.05 - 88 m² (nagoya)', basePrice: 800000000 },
  { id: 'A.06', area: '88 m²', cluster: 'nagoya', label: 'A.06 - 88 m² (nagoya)', basePrice: 800000000 },
  { id: 'A.07', area: '88 m²', cluster: 'nagoya', label: 'A.07 - 88 m² (nagoya)', basePrice: 890000000 },
  { id: 'A.08', area: '88 m²', cluster: 'nagoya', label: 'A.08 - 88 m² (nagoya)', basePrice: 920000000 },
  { id: 'A.09', area: '88 m²', cluster: 'nagoya', label: 'A.09 - 88 m² (nagoya)', basePrice: 935000000 },
  { id: 'B.02', area: '63 m²', cluster: 'nagoya', label: 'B.02 - 63 m² (nagoya)', basePrice: 650000000 },
  { id: 'B.03', area: '63 m²', cluster: 'nagoya', label: 'B.03 - 63 m² (nagoya)', basePrice: 650000000 },
  { id: 'B.04', area: '63 m²', cluster: 'nagoya', label: 'B.04 - 63 m² (nagoya)', basePrice: 650000000 },
  { id: 'B.05', area: '99 m²', cluster: 'nagoya', label: 'B.05 - 99 m² (nagoya)', basePrice: 925000000 },
  { id: 'B.06', area: '99 m²', cluster: 'nagoya', label: 'B.06 - 99 m² (nagoya)', basePrice: 1045000000 },
  { id: 'B.07', area: '99 m²', cluster: 'nagoya', label: 'B.07 - 99 m² (nagoya)', basePrice: 1095000000 },
  { id: 'A.01', area: '90 m²', cluster: 'osaka', label: 'A.01 - 90 m² (osaka)', basePrice: 960000000 },
  { id: 'A.02', area: '90 m²', cluster: 'osaka', label: 'A.02 - 90 m² (osaka)', basePrice: 930000000 },
  { id: 'A.03', area: '90 m²', cluster: 'osaka', label: 'A.03 - 90 m² (osaka)', basePrice: 840000000 },
  { id: 'A.04', area: '90 m²', cluster: 'osaka', label: 'A.04 - 90 m² (osaka)', basePrice: 930000000 },
  { id: 'A.05', area: '90 m²', cluster: 'osaka', label: 'A.05 - 90 m² (osaka)', basePrice: 960000000 },
  { id: 'A.06', area: '100 m²', cluster: 'osaka', label: 'A.06 - 100 m² (osaka)', basePrice: 1025000000 },
  { id: 'A.07', area: '100 m²', cluster: 'osaka', label: 'A.07 - 100 m² (osaka)', basePrice: 905000000 },
  { id: 'A.08', area: '110 m²', cluster: 'osaka', label: 'A.08 - 110 m² (osaka)', basePrice: 1005000000 },
  { id: 'A.09', area: '110 m²', cluster: 'osaka', label: 'A.09 - 110 m² (osaka)', basePrice: 1150000000 },
  { id: 'B.01', area: '90 m²', cluster: 'tokyo', label: 'B.01 - 90 m² (tokyo)', basePrice: 960000000 },
  { id: 'B.02', area: '90 m²', cluster: 'tokyo', label: 'B.02 - 90 m² (tokyo)', basePrice: 940000000 },
  { id: 'B.03', area: '93 m²', cluster: 'tokyo', label: 'B.03 - 93 m² (tokyo)', basePrice: 775000000 },
  { id: 'B.04', area: '90 m²', cluster: 'tokyo', label: 'B.04 - 90 m² (tokyo)', basePrice: 960000000 },
  { id: 'B.05', area: '90 m²', cluster: 'tokyo', label: 'B.05 - 90 m² (tokyo)', basePrice: 940000000 },
  { id: 'B.06', area: '90 m²', cluster: 'tokyo', label: 'B.06 - 90 m² (tokyo)', basePrice: 850000000 },
  { id: 'B.07', area: '125 m²', cluster: 'tokyo', label: 'B.07 - 125 m² (tokyo)', basePrice: 1090000000 }
];

let currentSuratCalcUnit = 'B.02';
let currentSuratCalcStage = 'pra'; // 'pra', 'soft', 'grand'
let currentSuratCalcScheme = 'cash_keras'; // 'cash_keras', 'cash_12', 'cash_24', 'kpr'
let currentSuratKprTenor = 15; // years
let currentSuratKprRate = 8.245; // %

function formatRupiahCur(val) {
  return 'Rp ' + Math.round(val).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

function setSuratCalcStage(stage, btnEl) {
  currentSuratCalcStage = stage;
  if (btnEl && btnEl.parentElement) {
    btnEl.parentElement.querySelectorAll('.calc-tab-pill').forEach(b => b.classList.remove('is-active'));
    btnEl.classList.add('is-active');
  }
  recalculateSuratPayment();
}

function setSuratCalcScheme(scheme, btnEl) {
  currentSuratCalcScheme = scheme;
  if (btnEl && btnEl.parentElement) {
    btnEl.parentElement.querySelectorAll('.calc-scheme-btn').forEach(b => b.classList.remove('is-active'));
    btnEl.classList.add('is-active');
  }
  const sliderBox = document.getElementById('suratCalcKprSliders');
  if (sliderBox) {
    sliderBox.classList.toggle('is-hidden', scheme !== 'kpr');
  }
  recalculateSuratPayment();
}

function onSuratKprSliderChange() {
  const tenorSlider = document.getElementById('suratKprTenorSlider');
  const rateSlider = document.getElementById('suratKprRateSlider');
  const tenorVal = document.getElementById('suratKprTenorVal');
  const rateVal = document.getElementById('suratKprRateVal');

  if (tenorSlider) currentSuratKprTenor = parseInt(tenorSlider.value, 10);
  if (rateSlider) currentSuratKprRate = parseFloat(rateSlider.value);

  if (tenorVal) tenorVal.textContent = currentSuratKprTenor + ' Tahun (' + (currentSuratKprTenor * 12) + ' Bln)';
  if (rateVal) rateVal.textContent = currentSuratKprRate.toFixed(2) + '% p.a';

  recalculateSuratPayment();
}

function recalculateSuratPayment() {
  const selectEl = document.getElementById('suratCalcUnitSelect');
  let clusterHint = null;
  if (selectEl) {
    currentSuratCalcUnit = selectEl.value;
    const optionLabel = selectEl.selectedOptions && selectEl.selectedOptions[0]
      ? selectEl.selectedOptions[0].textContent
      : '';
    if (/\(tokyo/i.test(optionLabel)) clusterHint = 'tokyo';
    else if (/\(osaka/i.test(optionLabel)) clusterHint = 'osaka';
    else if (/\(nagoya/i.test(optionLabel)) clusterHint = 'nagoya';
  }
  const canonicalUnitId = String(currentSuratCalcUnit).replace(/^([AB])\.0*(\d+)$/i, (m, prefix, num) => `${prefix}.${String(num).padStart(2, '0')}`);
  const unitObj = SURAT_CALC_UNITS.find(u => u.id === currentSuratCalcUnit && (!clusterHint || u.cluster === clusterHint)) ||
    SURAT_CALC_UNITS.find(u => u.id === canonicalUnitId && (!clusterHint || u.cluster === clusterHint)) ||
    SURAT_CALC_UNITS.find(u => u.id === canonicalUnitId) ||
    SURAT_CALC_UNITS[0];
  currentSuratCalcUnit = unitObj.id;

  const stageMultipliers = { pra: 1.0, soft: 1.05, grand: 1.10 };
  const stageLabels = { pra: 'Pra-Launch', soft: 'Soft-Launch', grand: 'Grand-Launch' };

  const stageMult = stageMultipliers[currentSuratCalcStage] || 1.0;
  const stageLabel = stageLabels[currentSuratCalcStage];

  // Base cash keras price at current stage
  const basePriceAtStage = Math.round(unitObj.basePrice * stageMult);
  const activePricing = typeof getUnitActivePricing === 'function'
    ? getUnitActivePricing(unitObj.cluster, unitObj.id)
    : null;
  const ct12Price = activePricing && activePricing.ct12 > 0 ? activePricing.ct12 : Math.round(basePriceAtStage * 1.05);
  const ct24Price = activePricing && activePricing.ct24 > 0 ? activePricing.ct24 : Math.round(basePriceAtStage * 1.15);

  // 1. Calculate for chosen scheme
  let hargaJual = basePriceAtStage;
  let dpPercent = 0.40;
  let dpLabel = 'DP 40% (H+7)';
  let sisaLabel = 'Sisa Dibiayai';
  let sisaBayarDesc = 'Sisa 60% lunas penuh H+30';
  let statusHeadline = 'Pembayaran Tunai (maks 1 bln)';
  let headlineAmount = 0;
  let sisaAmount = 0;

  const bookingFee = 5000000;

  if (currentSuratCalcScheme === 'cash_keras') {
    hargaJual = basePriceAtStage;
    dpPercent = 0.40;
    const dpVal = Math.round(hargaJual * dpPercent);
    sisaAmount = hargaJual - dpVal;
    headlineAmount = sisaAmount;
    statusHeadline = 'Pembayaran Tunai (maks 1 bln)';
    sisaBayarDesc = 'Sisa 60% lunas penuh H+30';
  } else if (currentSuratCalcScheme === 'cash_12') {
    hargaJual = ct12Price;
    dpPercent = 0.40;
    const dpVal = Math.round(hargaJual * dpPercent);
    sisaAmount = hargaJual - dpVal;
    const monthly = Math.round(sisaAmount / 12);
    headlineAmount = monthly;
    statusHeadline = 'Cicilan per Bulan (12 Bulan)';
    sisaBayarDesc = 'Cicilan in-house 12x flat (Bunga 0%)';
  } else if (currentSuratCalcScheme === 'cash_24') {
    hargaJual = ct24Price;
    dpPercent = 0.40;
    const dpVal = Math.round(hargaJual * dpPercent);
    sisaAmount = hargaJual - dpVal;
    const monthly = Math.round(sisaAmount / 24);
    headlineAmount = monthly;
    statusHeadline = 'Cicilan per Bulan (24 Bulan)';
    sisaBayarDesc = 'Cicilan in-house 24x flat (Bunga 0%)';
  } else if (currentSuratCalcScheme === 'kpr') {
    dpLabel = 'DP 30% (H+14)';
    const dpVal = Math.round(hargaJual * 0.30);
    sisaAmount = hargaJual - dpVal; // Plafon KPR

    const r = (currentSuratKprRate / 100) / 12;
    const n = currentSuratKprTenor * 12;
    const pmt = Math.round(sisaAmount * (r / (1 - Math.pow(1 + r, -n))));
    headlineAmount = pmt;
    statusHeadline = 'Ilustrasi Cicilan KPR / Bln';
    sisaLabel = 'Plafon KPR Bank';
    sisaBayarDesc = 'Akad kredit & pencairan bank mitra';
  }

  const dpAmount = Math.round(hargaJual * dpPercent);
  const dpNetto = Math.max(0, dpAmount - bookingFee);

  // Estimasi Biaya Tambahan
  const ppn = Math.round(hargaJual * 0.11);
  const npoptkp = 60000000;
  const bphtb = Math.round(Math.max(0, hargaJual - npoptkp) * 0.05);
  const notaris = 15000000;
  const totalTambahan = ppn + bphtb + notaris;
  const grandTotal = hargaJual + totalTambahan;

  // DOM Updates
  const elStatus = document.getElementById('suratResStatusLabel');
  const elAmount = document.getElementById('suratResAmount');
  const elMeta = document.getElementById('suratResMeta');

  const elHarga = document.getElementById('suratResHargaJual');
  const elBooking = document.getElementById('suratResBookingFee');
  const elDpLabel = document.getElementById('suratResDpLabel');
  const elDpAmount = document.getElementById('suratResDpAmount');
  const elDpNetto = document.getElementById('suratResDpNetto');
  const elSisaLabel = document.getElementById('suratResSisaLabel');
  const elSisaAmount = document.getElementById('suratResSisaAmount');
  const elTotalUnit = document.getElementById('suratResTotalUnit');

  const elMilestoneDp = document.getElementById('suratResMilestoneDp');
  const elMilestoneSisa = document.getElementById('suratResMilestoneSisa');

  const elPpn = document.getElementById('suratResPpn');
  const elBphtb = document.getElementById('suratResBphtb');
  const elTotalTambahan = document.getElementById('suratResTotalTambahan');
  const elGrandTotal = document.getElementById('suratResGrandTotal');
  const elCompareTitle = document.getElementById('suratCompareTitle');
  const elCompareCards = document.getElementById('suratCompareCards');

  if (elStatus) elStatus.textContent = statusHeadline;
  if (elAmount) elAmount.textContent = formatRupiahCur(headlineAmount);
  if (elMeta) elMeta.textContent = unitObj.id + ' · ' + (currentSuratCalcScheme === 'cash_keras' ? 'Cash Keras' : (currentSuratCalcScheme === 'cash_12' ? 'Pay Later 12 Bln' : (currentSuratCalcScheme === 'cash_24' ? 'Pay Later 24 Bln' : 'KPR Bank'))) + ' · ' + stageLabel;

  if (elHarga) elHarga.textContent = formatRupiahCur(hargaJual);
  if (elBooking) elBooking.textContent = formatRupiahCur(bookingFee);
  if (elDpLabel) elDpLabel.textContent = dpLabel;
  if (elDpAmount) elDpAmount.textContent = formatRupiahCur(dpAmount);
  if (elDpNetto) elDpNetto.textContent = formatRupiahCur(dpNetto);
  if (elSisaLabel) elSisaLabel.textContent = sisaLabel;
  if (elSisaAmount) elSisaAmount.textContent = formatRupiahCur(sisaAmount);
  if (elTotalUnit) elTotalUnit.textContent = formatRupiahCur(hargaJual);

  if (elMilestoneDp) elMilestoneDp.textContent = (dpPercent * 100) + '% · ' + (currentSuratCalcScheme === 'kpr' ? 'H+14' : 'H+7');
  if (elMilestoneSisa) elMilestoneSisa.textContent = sisaBayarDesc;

  if (elPpn) elPpn.textContent = formatRupiahCur(ppn);
  if (elBphtb) elBphtb.textContent = formatRupiahCur(bphtb);
  if (elTotalTambahan) elTotalTambahan.textContent = formatRupiahCur(totalTambahan);
  if (elGrandTotal) elGrandTotal.textContent = formatRupiahCur(grandTotal);

  if (elCompareTitle) {
    elCompareTitle.textContent = '4 Skema Pembayaran - ' + unitObj.id + ' (' + stageLabel + ')';
  }

  // Render Comparison Cards
  if (elCompareCards) {
    const ckP = basePriceAtStage;
    const ct12P = ct12Price;
    const ct12Dp = Math.round(ct12P * 0.40);
    const ct12Cicilan = Math.round((ct12P - ct12Dp) / 12);

    const ct24P = ct24Price;
    const ct24Dp = Math.round(ct24P * 0.40);
    const ct24Cicilan = Math.round((ct24P - ct24Dp) / 24);

    const kprP = Math.round(basePriceAtStage * 1.05);
    const kprDpVal = Math.round(kprP * 0.30);
    const kprPlafon = kprP - kprDpVal;
    const rKpr = (8.245 / 100) / 12;
    const nKpr = 180;
    const kprCicilan = Math.round(kprPlafon * (rKpr / (1 - Math.pow(1 + rKpr, -nKpr))));

    elCompareCards.innerHTML = `
      <div class="compare-row-card ${currentSuratCalcScheme === 'cash_keras' ? 'is-active' : ''}">
        <div class="compare-head-row">
          <span class="compare-scheme-name">Cash Keras</span>
          <span class="compare-dp-badge">DP 40%</span>
        </div>
        <div class="compare-body-row">
          <span class="compare-price">Harga: ${formatRupiahCur(ckP)}</span>
          <strong class="compare-cicilan">Tunai (maks 1 bln)</strong>
        </div>
      </div>

      <div class="compare-row-card ${currentSuratCalcScheme === 'cash_12' ? 'is-active' : ''}">
        <div class="compare-head-row">
          <span class="compare-scheme-name">Pay Later 12 Bulan</span>
          <span class="compare-dp-badge">DP 40%</span>
        </div>
        <div class="compare-body-row">
          <span class="compare-price">Harga: ${formatRupiahCur(ct12P)}</span>
          <strong class="compare-cicilan">${formatRupiahCur(ct12Cicilan)} × 12</strong>
        </div>
      </div>

      <div class="compare-row-card ${currentSuratCalcScheme === 'cash_24' ? 'is-active' : ''}">
        <div class="compare-head-row">
          <span class="compare-scheme-name">Pay Later 24 Bulan</span>
          <span class="compare-dp-badge">DP 40%</span>
        </div>
        <div class="compare-body-row">
          <span class="compare-price">Harga: ${formatRupiahCur(ct24P)}</span>
          <strong class="compare-cicilan">${formatRupiahCur(ct24Cicilan)} × 24</strong>
        </div>
      </div>

      <div class="compare-row-card ${currentSuratCalcScheme === 'kpr' ? 'is-active' : ''}">
        <div class="compare-head-row">
          <span class="compare-scheme-name">KPR Bank Mitra</span>
          <span class="compare-dp-badge">DP 30%</span>
        </div>
        <div class="compare-body-row">
          <span class="compare-price">Harga: ${formatRupiahCur(kprP)}</span>
          <strong class="compare-cicilan">${formatRupiahCur(kprCicilan)} × 180</strong>
        </div>
      </div>
    `;
  }
}

function orderSuratCalculatedUnit() {
  const unitObj = SURAT_CALC_UNITS.find(u => u.id === currentSuratCalcUnit) || SURAT_CALC_UNITS[0];
  startUnitBooking(unitObj);
}

/* Responsive Window Resize Handler for Leaflet Maps */
let mapResizeTimer = null;
window.addEventListener('resize', () => {
  clearTimeout(mapResizeTimer);
  mapResizeTimer = setTimeout(() => {
    if (typeof berandaLeafletMapInstance !== 'undefined' && berandaLeafletMapInstance) {
      berandaLeafletMapInstance.invalidateSize();
    }
    if (typeof parkMap !== 'undefined' && parkMap) {
      parkMap.invalidateSize();
    }
    if (typeof modalMap !== 'undefined' && modalMap) {
      modalMap.invalidateSize();
    }
  }, 200);
});

/* ==========================================================================
   FLOATING KEY ANIMATION (Transisi Menuju Ruang Kunci 07)
   ========================================================================== */
let floatingKeyTimer = null;

function triggerFloatingKeyToRoom7() {
  const bar = document.getElementById('roomBottomBar');
  if (bar) bar.classList.add('is-hidden');

  const overlay = document.getElementById('floatingKeyOverlay');
  if (!overlay) {
    goToRoom(7);
    return;
  }

  clearTimeout(floatingKeyTimer);
  overlay.style.display = 'flex';
  void overlay.offsetWidth;
  overlay.classList.remove('is-zooming-in');
  overlay.classList.add('is-active');

  // Efek percikan partikel alam / cahaya keemasan bila natureFX aktif
  if (typeof natureFX !== 'undefined' && natureFX) {
    natureFX.burstMotes(natureFX.width / 2, natureFX.height * 0.4, 30);
  }

  // Otomatis transisi menuju Ruang 07 setelah melayang sejenak
  floatingKeyTimer = setTimeout(() => {
    overlay.classList.add('is-zooming-in');
    setTimeout(() => {
      overlay.classList.remove('is-active', 'is-zooming-in');
      overlay.style.display = 'none';
      goToRoom(7);
      updateRoomBottomBarUI(7);
    }, 450);
  }, 2600);
}

function skipFloatingKeyToRoom7() {
  clearTimeout(floatingKeyTimer);
  const overlay = document.getElementById('floatingKeyOverlay');
  if (overlay) {
    overlay.classList.add('is-zooming-in');
    setTimeout(() => {
      overlay.classList.remove('is-active', 'is-zooming-in');
      overlay.style.display = 'none';
      goToRoom(7);
      updateRoomBottomBarUI(7);
    }, 200);
  } else {
    goToRoom(7);
    updateRoomBottomBarUI(7);
  }
}






// Global Gallery Step Functions
window.stepDetailGallery = stepDetailGallery;
window.setDetailGalleryIndex = setDetailGalleryIndex;
window.initDetailGallerySwipe = initDetailGallerySwipe;



/* ==========================================================================
   USER FLOW: 3 PACKAGE CHOICES & SITEPLAN ORCHESTRATION
   ========================================================================== */

function selectPackageAndGoToSiteplan(pkgKey) {
  currentSelectedPackage = pkgKey || 'gold';

  const clusterMap = {
    gold: 'nagoya',
    platinum: 'tokyo',
    diamond: 'osaka'
  };

  const cluster = clusterMap[pkgKey] || 'nagoya';

  // 1. Switch to Site Plan Tab
  switchLandingTab('SitePlan');
  switchLandingSiteplan(cluster);

  // 2. Update Site Plan Package Banner
  const banner = document.getElementById('siteplanPackageBanner');
  const tagEl = document.getElementById('spbTag');
  const titleEl = document.getElementById('spbTitle');

  if (banner) {
    banner.style.display = 'flex';
  }
  if (tagEl) {
    tagEl.textContent = `PAKET ${pkgKey.toUpperCase()}`;
  }
  if (titleEl) {
    const pkgTitles = {
      gold: 'Paket Gold · Klaster Nagoya (Tipe 60 / 75)',
      platinum: 'Paket Platinum · Klaster Tokyo (Tipe 80)',
      diamond: 'Paket Diamond · Klaster Osaka (Tipe 110)'
    };
    titleEl.textContent = pkgTitles[pkgKey] || `Paket ${pkgKey.toUpperCase()}`;
  }

  // 3. Toast confirmation
  const toast = document.getElementById('appToast');
  if (toast) {
    toast.textContent = `Paket ${pkgKey.toUpperCase()} dipilih! Menampilkan kavling Klaster ${cluster.toUpperCase()}`;
    toast.classList.add('is-show');
    setTimeout(() => toast.classList.remove('is-show'), 2400);
  }
}

function toggleRawInventoryVisibility() {
  const wrapper = document.getElementById('rawInventoryWrapper');
  const toggleBtn = document.getElementById('rawInvToggleText');
  if (!wrapper) return;
  const isHidden = window.getComputedStyle(wrapper).display === 'none';
  if (isHidden) {
    wrapper.style.display = 'block';
    if (toggleBtn) toggleBtn.textContent = 'Sembunyikan Katalog Lengkap';
    wrapper.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } else {
    wrapper.style.display = 'none';
    if (toggleBtn) toggleBtn.textContent = 'Lihat Semua 30 Kavling & Filter Detail';
  }
}

function saveLotAndGoToDetail() {
  saveSiteplanChoice();
  const cluster = currentBerandaLotCluster || 'nagoya';
  const lotId = inspectedLotNumber || selectedLotId || (SITEPLAN_DATA[cluster]?.lots[0]?.id) || 'A.01';

  const toast = document.getElementById('appToast');
  if (toast) {
    toast.textContent = `Kavling ${lotId} tersimpan! Menuju detail model unit...`;
    toast.classList.add('is-show');
    setTimeout(() => toast.classList.remove('is-show'), 2000);
  }

  setTimeout(() => {
    openUnitDetail(cluster, lotId);
  }, 300);
}


/* ==========================================================================
   INTERACTIVE ROOM CUSTOMIZER STUDIO (DRAG & DROP, RESIZE, RENAME)
   ========================================================================== */

/* ==========================================================================
   DENAHKU.COM DIGITAL ARCHITECT STUDIO ENGINE (2-FLOOR CUSTOMIZER)
   ========================================================================== */
let currentCustomizerLb = 75;
let currentCustomizerFloor = 1;
let isCustomDenahStudioActive = true;
let customRoomsByFloor = { 1: [], 2: [] };
let customPropertiesByFloor = { 1: [], 2: [] };
let canvasPxByFloor = { 1: { w: 300, h: 525 }, 2: { w: 300, h: 525 } };
let activeCustomRoomsList = [];
let selectedCustomRoomId = null;
let selectedCustomPropertyId = null;
const studioLbLock = {};

function ensureAppToast() {
  let toast = document.getElementById('appToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'appToast';
    toast.className = 'app-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }
  return toast;
}

function showAppToast(message, duration = 2400) {
  const toast = ensureAppToast();
  toast.textContent = message;
  toast.classList.add('is-show');
  clearTimeout(toast._hideTimer);
  toast._hideTimer = setTimeout(() => toast.classList.remove('is-show'), duration);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', ensureAppToast);
} else {
  ensureAppToast();
}

function getUnitPackageMeta(unit) {
  if (!unit || !unit.cluster || !unit.id) return null;
  const pl = getUnitPricelistData(unit.cluster, unit.id);
  const plTier = (pl && pl.tier) || 'gold';
  const activeTier = currentSelectedPackageTier || 'gold';
  const activeCfg = PACKAGE_TIER_CONFIG[activeTier] || PACKAGE_TIER_CONFIG.gold;
  const isEkonomis = activeTier === 'ekonomis' || activeCfg.isEco === true || plTier === 'ekonomis';
  const lt = unit.lt || (pl && pl.lt) || 0;
  const ecoMatrix = (PACKAGE_TIER_CONFIG.ekonomis && PACKAGE_TIER_CONFIG.ekonomis.ecoMatrix) || {};
  const ecoLb = isEkonomis
    ? (ecoMatrix[lt] || (pl && pl.ecoLb) || [60, 75]).slice()
    : [];
  const lockedLb = isEkonomis ? null : ((pl && pl.lb) || unit.lb || activeCfg.targetLb || 75);
  const ecoLotKey = `${(unit.cluster || '').toLowerCase()}_${normalizeLotId(unit.id)}`;
  const ecoDisplayLb = isEkonomis ? (ecoSelectedLb[ecoLotKey] || ecoLb[0]) : null;
  return {
    pricelist: pl,
    tier: isEkonomis ? 'ekonomis' : plTier,
    isEkonomis,
    lockedLb,
    ecoLb,
    displayLb: lockedLb || ecoDisplayLb || unit.lb || 60
  };
}

function layoutRoomsInFootprint(rooms, canvasWpx) {
  const rows = [];
  let row = [];
  let cursorX = 0;
  let rowHeight = 0;
  (rooms || []).forEach((room) => {
    const d = getRoomPixelDimensions(room);
    if (cursorX > 0 && cursorX + d.w > canvasWpx) {
      rows.push({ rooms: row, height: rowHeight });
      row = [];
      cursorX = 0;
      rowHeight = 0;
    }
    row.push({ room, width: d.w, height: d.h });
    cursorX += d.w;
    rowHeight = Math.max(rowHeight, d.h);
  });
  if (row.length) rows.push({ rooms: row, height: rowHeight });

  // Each row is scaled to fill the full width while keeping every room's area unchanged, so the canvas has no blank gaps and the LB total stays honest.
  let cursorY = 0;
  rows.forEach((rowInfo) => {
    const baseWidths = rowInfo.rooms.map((item) => (item.width * item.height) / (rowInfo.height || 1));
    const baseSum = baseWidths.reduce((sum, width) => sum + width, 0) || 1;
    const scale = canvasWpx / baseSum;
    const rowPixelHeight = Math.max(35, Math.round(rowInfo.height / scale));
    const rawWidths = baseWidths.map((width) => width * scale);
    const widths = rawWidths.map((width) => Math.floor(width));
    let remainder = canvasWpx - widths.reduce((sum, width) => sum + width, 0);
    const fractionOrder = rawWidths
      .map((width, index) => ({ index, fraction: width - Math.floor(width) }))
      .sort((a, b) => b.fraction - a.fraction);
    for (let i = 0; i < fractionOrder.length && remainder > 0; i += 1) {
      widths[fractionOrder[i].index] += 1;
      remainder -= 1;
    }
    // Lend width from the widest room so every room stays usable and the row still sums to the canvas width.
    const MIN_ROOM_W = 24;
    widths.forEach((width, index) => {
      if (width >= MIN_ROOM_W) return;
      const donorIndex = widths.reduce(
        (best, current, j) => (j !== index && current > widths[best] ? j : best),
        index === 0 ? 1 : 0
      );
      const need = MIN_ROOM_W - width;
      if (widths[donorIndex] - need >= MIN_ROOM_W) {
        widths[donorIndex] -= need;
        widths[index] = MIN_ROOM_W;
      }
    });
    let accX = 0;
    rowInfo.rooms.forEach((item, index) => {
      item.room.x = accX;
      item.room.y = cursorY;
      item.room.w = parseFloat((widths[index] / 50).toFixed(2));
      item.room.l = parseFloat((rowPixelHeight / 50).toFixed(2));
      accX += widths[index];
    });
    cursorY += rowPixelHeight;
  });
  return { w: canvasWpx, h: Math.max(1, cursorY) };
}

function roomsFillCanvasFootprint(rooms, canvasWpx, canvasHpx) {
  if (!rooms || rooms.length === 0) return false;
  let minX = Infinity;
  let minY = Infinity;
  let maxX = 0;
  let maxY = 0;
  let roomArea = 0;
  rooms.forEach((room) => {
    const d = getRoomPixelDimensions(room);
    minX = Math.min(minX, room.x);
    minY = Math.min(minY, room.y);
    maxX = Math.max(maxX, room.x + d.w);
    maxY = Math.max(maxY, room.y + d.h);
    roomArea += d.w * d.h;
  });
  const coverage = roomArea / (canvasWpx * canvasHpx);
  return (
    minX <= 1 &&
    minY <= 1 &&
    Math.abs(maxX - canvasWpx) <= 2 &&
    Math.abs(maxY - canvasHpx) <= 2 &&
    coverage >= 0.99 &&
    coverage <= 1.01
  );
}

function findFreeRoomSlot(pixelW, pixelH) {
  const bounds = canvasPxByFloor[currentCustomizerFloor] || { w: 300, h: 525 };
  for (let y = 0; y <= bounds.h - pixelH; y += 5) {
    for (let x = 0; x <= bounds.w - pixelW; x += 5) {
      if (!checkRoomsCollision('__scan__', x, y, pixelW, pixelH)) return { x, y };
    }
  }
  return null;
}

function getPropertyPixelSize(def) {
  const MM_TO_PX = 0.05;
  if (def && typeof def.widthMm === 'number' && typeof def.depthMm === 'number') {
    return {
      w: Math.max(12, Math.round(def.widthMm * MM_TO_PX)),
      h: Math.max(12, Math.round(def.depthMm * MM_TO_PX))
    };
  }
  const SCALE = 50;
  const raw = (def && def.dim) || '';
  const rect = raw.match(/([0-9]+(?:[.,][0-9]+)?)\s*[x×]\s*([0-9]+(?:[.,][0-9]+)?)/i);
  if (rect) {
    const w = parseFloat(rect[1].replace(',', '.'));
    const l = parseFloat(rect[2].replace(',', '.'));
    if (w > 0 && l > 0) {
      return { w: Math.max(20, Math.round(w * SCALE)), h: Math.max(20, Math.round(l * SCALE)) };
    }
  }
  const diameter = raw.match(/[Ø⌀]\s*([0-9]+(?:[.,][0-9]+)?)/);
  if (diameter) {
    const px = Math.max(20, Math.round(parseFloat(diameter[1].replace(',', '.')) * SCALE));
    return { w: px, h: px };
  }
  return { w: 38, h: 38 };
}

function findPropertyDefByName(name) {
  if (!name) return null;
  const target = name.toLowerCase();
  return Object.values(ROOM_PROPERTY_CATALOG).find(def => def.key && (
    def.name.toLowerCase().startsWith(target) ||
    (def.shortName && def.shortName.toLowerCase() === target)
  )) || null;
}

const OUTDOOR_ROOM_TYPES = new Set(['garden', 'front_garden', 'balcony', 'carport', 'carport_2']);

function isOutdoorRoom(room) {
  if (!room) return false;
  if (!OUTDOOR_ROOM_TYPES.has(room.type)) return false;
  return !/garasi/i.test(room.name || '');
}

function roomsFitDesignedFootprint(rooms, canvasWpx, canvasHpx) {
  for (let i = 0; i < rooms.length; i++) {
    const a = rooms[i];
    const d = getRoomPixelDimensions(a);
    if (a.x < 0 || a.y < 0 || a.x + d.w > canvasWpx + 1 || a.y + d.h > canvasHpx + 1) return false;
    for (let j = i + 1; j < rooms.length; j++) {
      const b = rooms[j];
      const e = getRoomPixelDimensions(b);
      const overlap = a.x < b.x + e.w - 1 && a.x + d.w > b.x + 1
        && a.y < b.y + e.h - 1 && a.y + d.h > b.y + 1;
      if (overlap) return false;
    }
  }
  return true;
}

function fitPropertySizeToRoom(size, rDim, inset) {
  let w = size.w;
  let h = size.h;
  const maxW = Math.max(20, rDim.w - inset);
  const maxH = Math.max(20, rDim.h - inset);
  if (w > maxW && h <= maxW && w <= maxH) {
    const swap = w;
    w = h;
    h = swap;
  }
  return { w: Math.min(w, maxW), h: Math.min(h, maxH) };
}

const DENAHKU_LB_CONFIGS = {
  60: {
    lb: 60,
    title: 'Tipe 60 · Compact Japandi',
    badge: 'TIPE 60 (LB 60 m²)',
    ltDefault: 63,
    lebar: 6.0,
    panjang: 10.5,
    blueprintImg: 'assets/drive/denah-tipe60.jpg?v=20261203_official_renders',
    floors: {
      1: {
        rooms: [
          { id: 'f1_r1', floor: 1, name: 'Taman Belakang', w: 3.5, l: 1.0, x: 0, y: 0, image: 'zen-garden.svg', type: 'garden', color: '#2e7d32', properties: [{ name: 'Batu Koral Zen', icon: '' }] },
          { id: 'f1_r2', floor: 1, name: 'Kamar 1', w: 2.5, l: 2.0, x: 175, y: 0, image: 'kid-bedroom.svg', type: 'kid_bed', color: '#2b5f75', properties: [{ name: 'Kasur Single', icon: '' }] },
          { id: 'f1_r3', floor: 1, name: 'Garasi Dalam', w: 2.5, l: 5.0, x: 0, y: 50, image: 'carport.svg', type: 'carport', color: '#3d4f45', properties: [{ name: 'Mobil SUV', icon: '' }] },
          { id: 'f1_r4', floor: 1, name: 'Dapur Dining', w: 2.0, l: 2.0, x: 125, y: 100, image: 'kitchen-dining.svg', type: 'kitchen', color: '#556b2f', properties: [{ name: 'Kitchen Set', icon: '' }, { name: 'Meja Makan', icon: '' }] },
          { id: 'f1_r5', floor: 1, name: 'Toilet 1', w: 1.5, l: 1.3, x: 225, y: 100, image: 'master-bathroom.svg', type: 'bathroom', color: '#206371', properties: [{ name: 'Kloset & Shower', icon: '' }] },
          { id: 'f1_r6', floor: 1, name: 'Toilet 2', w: 1.5, l: 1.3, x: 225, y: 165, image: 'master-bathroom.svg', type: 'bathroom', color: '#206371', properties: [{ name: 'Kloset Sanitair', icon: '' }] },
          { id: 'f1_r7', floor: 1, name: 'Ruang Tamu', w: 2.0, l: 2.0, x: 125, y: 200, image: 'living-room.svg', type: 'living', color: '#7a5a22', properties: [{ name: 'Sofa Japandi', icon: '' }] },
          { id: 'f1_r8', floor: 1, name: 'Tangga Bordes', w: 1.5, l: 1.4, x: 225, y: 230, image: 'home-office.svg', type: 'office', color: '#4a4063', properties: [{ name: 'Akses Lantai 2', icon: '' }] },
          { id: 'f1_r9', floor: 1, name: 'Carport 1', w: 2.5, l: 4.5, x: 0, y: 300, image: 'carport.svg', type: 'carport', color: '#3d4f45', properties: [{ name: 'Mobil Sedan', icon: '' }] },
          { id: 'f1_r10', floor: 1, name: 'Teras Tabebuya', w: 3.5, l: 4.5, x: 125, y: 300, image: 'zen-garden.svg', type: 'garden', color: '#2e7d32', properties: [{ name: 'Pohon Tabebuya', icon: '' }] }
        ]
      },
      2: {
        rooms: [
          { id: 'f2_r1', floor: 2, name: 'Kamar Utama', w: 3.5, l: 2.0, x: 125, y: 50, image: 'master-bedroom.svg', type: 'master_bed', color: '#2d6a4f', properties: [{ name: 'Kasur King Size', icon: '' }, { name: 'Meja Kerja', icon: '' }] },
          { id: 'f2_r2', floor: 2, name: 'Kamar 2', w: 2.6, l: 3.0, x: 125, y: 150, image: 'master-bedroom.svg', type: 'master_bed', color: '#2d6a4f', properties: [{ name: 'Kasur Queen', icon: '' }, { name: 'Wardrobe', icon: '' }] },
          { id: 'f2_r3', floor: 2, name: 'Tangga Void', w: 0.9, l: 3.0, x: 255, y: 150, image: 'home-office.svg', type: 'office', color: '#4a4063', properties: [{ name: 'Void Railing', icon: '' }] },
          { id: 'f2_r4', floor: 2, name: 'Balkon Fasad', w: 2.6, l: 1.5, x: 125, y: 300, image: 'zen-garden.svg', type: 'garden', color: '#2e7d32', properties: [{ name: 'Area Santai', icon: '' }] }
        ]
      }
    },
    specs: [
      { name: 'Kamar 1', dim: '2.5m × 2.0m (5.0 m²)' },
      { name: 'Kamar 2', dim: '3.0m × 2.6m (7.8 m²)' },
      { name: 'Kamar Utama', dim: '2.0m × 3.5m (7.0 m²)' },
      { name: 'Garasi Carport', dim: '2 Mobil (Dalam & Luar)' }
    ]
  },
  70: {
    lb: 70,
    title: 'Tipe 70 · Smart Family',
    badge: 'TIPE 70 (LB 70 m²)',
    ltDefault: 88,
    lebar: 7.0,
    panjang: 12.5,
    blueprintImg: 'assets/drive/denah-tipe60.jpg?v=20261203_official_renders',
    floors: {
      1: {
        rooms: [
          { id: 'f1_r1', floor: 1, name: 'Living Room', w: 4.5, l: 3.5, x: 15, y: 15, image: 'living-room.svg', type: 'living', color: '#7a5a22' },
          { id: 'f1_r2', floor: 1, name: 'Dapur Dining', w: 3.5, l: 2.5, x: 175, y: 15, image: 'kitchen-dining.svg', type: 'kitchen', color: '#556b2f' },
          { id: 'f1_r3', floor: 1, name: 'Kamar Tamu', w: 3.0, l: 2.5, x: 175, y: 120, image: 'kid-bedroom.svg', type: 'kid_bed', color: '#2b5f75' },
          { id: 'f1_r4', floor: 1, name: 'Carport Teduh', w: 4.5, l: 3.0, x: 15, y: 220, image: 'carport.svg', type: 'carport', color: '#3d4f45' }
        ]
      },
      2: {
        rooms: [
          { id: 'f2_r1', floor: 2, name: 'Master Suite', w: 4.0, l: 3.5, x: 15, y: 20, image: 'master-bedroom.svg', type: 'master_bed', color: '#2d6a4f' },
          { id: 'f2_r2', floor: 2, name: 'Kamar Anak', w: 3.0, l: 3.0, x: 165, y: 20, image: 'kid-bedroom.svg', type: 'kid_bed', color: '#2b5f75' },
          { id: 'f2_r3', floor: 2, name: 'Kamar Mandi', w: 2.5, l: 2.0, x: 15, y: 160, image: 'master-bathroom.svg', type: 'bathroom', color: '#206371' }
        ]
      }
    },
    specs: [
      { name: 'Master Suite', dim: 'Lt 2 · 4.0m × 3.5m (14 m²)' },
      { name: 'Kamar Anak', dim: 'Lt 1 & 2 · 3.0m × 3.0m (9 m²)' },
      { name: 'Living Room', dim: 'Lt 1 · 4.5m × 3.5m (15.8 m²)' },
      { name: 'Dapur Makan', dim: 'Lt 1 · 3.5m × 2.5m (8.8 m²)' }
    ]
  },
  75: {
    lb: 75,
    title: 'Tipe 75 · Gold Signature',
    badge: 'TIPE 75 (LB 75 m²)',
    ltDefault: 63,
    lebar: 6.0,
    panjang: 10.5,
    blueprintImg: 'assets/drive/denah-tipe60.jpg?v=20261203_official_renders',
    floors: {
      1: {
        rooms: [
          { id: 'f1_r1', floor: 1, name: 'Taman Belakang', w: 3.5, l: 1.0, x: 0, y: 0, image: 'zen-garden.svg', type: 'garden', color: '#2e7d32', properties: [{ name: 'Batu Koral Zen', icon: '' }] },
          { id: 'f1_r2', floor: 1, name: 'Kamar 1', w: 2.5, l: 2.0, x: 175, y: 0, image: 'kid-bedroom.svg', type: 'kid_bed', color: '#2b5f75', properties: [{ name: 'Kasur Single', icon: '' }] },
          { id: 'f1_r3', floor: 1, name: 'Garasi Dalam', w: 2.5, l: 5.0, x: 0, y: 50, image: 'carport.svg', type: 'carport', color: '#3d4f45', properties: [{ name: 'Mobil SUV', icon: '' }] },
          { id: 'f1_r4', floor: 1, name: 'Dapur Dining', w: 2.0, l: 2.0, x: 125, y: 100, image: 'kitchen-dining.svg', type: 'kitchen', color: '#556b2f', properties: [{ name: 'Kitchen Set', icon: '' }, { name: 'Meja Makan', icon: '' }] },
          { id: 'f1_r5', floor: 1, name: 'Toilet 1', w: 1.5, l: 1.3, x: 225, y: 100, image: 'master-bathroom.svg', type: 'bathroom', color: '#206371', properties: [{ name: 'Kloset & Shower', icon: '' }] },
          { id: 'f1_r6', floor: 1, name: 'Toilet 2', w: 1.5, l: 1.3, x: 225, y: 165, image: 'master-bathroom.svg', type: 'bathroom', color: '#206371', properties: [{ name: 'Kloset Sanitair', icon: '' }] },
          { id: 'f1_r7', floor: 1, name: 'Ruang Tamu', w: 2.0, l: 2.0, x: 125, y: 200, image: 'living-room.svg', type: 'living', color: '#7a5a22', properties: [{ name: 'Sofa Japandi', icon: '' }] },
          { id: 'f1_r8', floor: 1, name: 'Tangga Bordes', w: 1.5, l: 1.4, x: 225, y: 230, image: 'home-office.svg', type: 'office', color: '#4a4063', properties: [{ name: 'Akses Lantai 2', icon: '' }] },
          { id: 'f1_r9', floor: 1, name: 'Carport 1', w: 2.5, l: 4.5, x: 0, y: 300, image: 'carport.svg', type: 'carport', color: '#3d4f45', properties: [{ name: 'Mobil Sedan', icon: '' }] },
          { id: 'f1_r10', floor: 1, name: 'Teras Tabebuya', w: 3.5, l: 4.5, x: 125, y: 300, image: 'zen-garden.svg', type: 'garden', color: '#2e7d32', properties: [{ name: 'Pohon Tabebuya', icon: '' }] }
        ]
      },
      2: {
        rooms: [
          { id: 'f2_r1', floor: 2, name: 'Kamar Utama', w: 3.5, l: 2.0, x: 125, y: 50, image: 'master-bedroom.svg', type: 'master_bed', color: '#2d6a4f', properties: [{ name: 'Kasur King Size', icon: '' }, { name: 'Meja Kerja', icon: '' }] },
          { id: 'f2_r2', floor: 2, name: 'Kamar 2', w: 2.6, l: 3.0, x: 125, y: 150, image: 'master-bedroom.svg', type: 'master_bed', color: '#2d6a4f', properties: [{ name: 'Kasur Queen', icon: '' }, { name: 'Wardrobe', icon: '' }] },
          { id: 'f2_r3', floor: 2, name: 'Tangga Void', w: 0.9, l: 3.0, x: 255, y: 150, image: 'home-office.svg', type: 'office', color: '#4a4063', properties: [{ name: 'Void Railing', icon: '' }] },
          { id: 'f2_r4', floor: 2, name: 'Balkon Fasad', w: 2.6, l: 1.5, x: 125, y: 300, image: 'zen-garden.svg', type: 'garden', color: '#2e7d32', properties: [{ name: 'Area Santai', icon: '' }] }
        ]
      }
    },
    specs: [
      { name: 'Kamar 1', dim: '2.5m × 2.0m (5.0 m²)' },
      { name: 'Kamar 2', dim: '3.0m × 2.6m (7.8 m²)' },
      { name: 'Kamar Utama', dim: '2.0m × 3.5m (7.0 m²)' },
      { name: 'Garasi Carport', dim: '2 Mobil (Dalam & Luar)' }
    ]
  },
  80: {
    lb: 80,
    title: 'Tipe 80 · Tokyo Japandi',
    badge: 'TIPE 80 (LB 80 m²)',
    ltDefault: 90,
    lebar: 7.5,
    panjang: 12.0,
    blueprintImg: 'assets/drive/denah-tipe80.jpg?v=20261203_official_renders',
    floors: {
      1: {
        rooms: [
          { id: 'f1_r1', floor: 1, name: 'Ruang Keluarga', w: 4.5, l: 3.5, x: 15, y: 15, image: 'living-room.svg', type: 'living', color: '#7a5a22' },
          { id: 'f1_r2', floor: 1, name: 'Dapur Bar', w: 3.5, l: 3.0, x: 175, y: 15, image: 'kitchen-dining.svg', type: 'kitchen', color: '#556b2f' },
          { id: 'f1_r3', floor: 1, name: 'Taman Belakang', w: 3.5, l: 2.0, x: 175, y: 130, image: 'zen-garden.svg', type: 'garden', color: '#2e7d32' },
          { id: 'f1_r4', floor: 1, name: 'Carport 2', w: 5.0, l: 3.0, x: 15, y: 220, image: 'carport.svg', type: 'carport', color: '#3d4f45' }
        ]
      },
      2: {
        rooms: [
          { id: 'f2_r1', floor: 2, name: 'Kamar Utama', w: 4.5, l: 4.0, x: 15, y: 20, image: 'master-bedroom.svg', type: 'master_bed', color: '#2d6a4f' },
          { id: 'f2_r2', floor: 2, name: 'Kamar Anak', w: 3.5, l: 3.0, x: 175, y: 20, image: 'kid-bedroom.svg', type: 'kid_bed', color: '#2b5f75' },
          { id: 'f2_r3', floor: 2, name: 'Kamar Mandi', w: 2.5, l: 2.0, x: 15, y: 160, image: 'master-bathroom.svg', type: 'bathroom', color: '#206371' }
        ]
      }
    },
    specs: [
      { name: 'Kamar Utama', dim: 'Lt 2 · 4.5m × 4.0m (18.0 m²)' },
      { name: 'Kamar Anak', dim: 'Lt 2 · 3.5m × 3.0m (10.5 m²)' },
      { name: 'Ruang Keluarga', dim: 'Lt 1 · 4.5m × 3.5m (15.8 m²)' },
      { name: 'Dapur Bar', dim: 'Lt 1 · 3.5m × 3.0m (10.5 m²)' }
    ]
  },
  95: {
    lb: 95,
    title: 'Tipe 95 · Platinum Royal',
    badge: 'TIPE 95 (LB 95 m²)',
    ltDefault: 90,
    lebar: 7.5,
    panjang: 12.0,
    blueprintImg: 'assets/drive/denah-tipe95.jpg?v=20261203_official_renders',
    floors: {
      1: {
        rooms: [
          { id: 'f1_r1', floor: 1, name: 'Grand Living', w: 5.0, l: 4.0, x: 15, y: 15, image: 'living-room.svg', type: 'living', color: '#7a5a22' },
          { id: 'f1_r2', floor: 1, name: 'Dapur Island', w: 4.0, l: 3.0, x: 180, y: 15, image: 'kitchen-dining.svg', type: 'kitchen', color: '#556b2f' },
          { id: 'f1_r3', floor: 1, name: 'Kamar Tamu', w: 3.5, l: 3.0, x: 180, y: 130, image: 'kid-bedroom.svg', type: 'kid_bed', color: '#2b5f75' },
          { id: 'f1_r4', floor: 1, name: 'Carport Kanopi', w: 5.0, l: 3.5, x: 15, y: 220, image: 'carport.svg', type: 'carport', color: '#3d4f45' }
        ]
      },
      2: {
        rooms: [
          { id: 'f2_r1', floor: 2, name: 'Master Suite', w: 5.0, l: 4.0, x: 15, y: 20, image: 'master-bedroom.svg', type: 'master_bed', color: '#2d6a4f' },
          { id: 'f2_r2', floor: 2, name: 'Kamar Anak', w: 3.5, l: 3.0, x: 180, y: 20, image: 'kid-bedroom.svg', type: 'kid_bed', color: '#2b5f75' },
          { id: 'f2_r3', floor: 2, name: 'Kamar Studio', w: 3.0, l: 3.0, x: 180, y: 130, image: 'home-office.svg', type: 'office', color: '#4a4063' },
          { id: 'f2_r4', floor: 2, name: 'Kamar Mandi', w: 2.5, l: 2.5, x: 15, y: 160, image: 'master-bathroom.svg', type: 'bathroom', color: '#206371' }
        ]
      }
    },
    specs: [
      { name: 'Master Suite', dim: 'Lt 2 · 5.0m × 4.0m (20.0 m²)' },
      { name: 'Kamar Anak', dim: 'Lt 2 · 3.5m × 3.0m (10.5 m²)' },
      { name: 'Grand Living', dim: 'Lt 1 · 5.0m × 4.0m (20.0 m²)' },
      { name: 'Dapur Island', dim: 'Lt 1 · 4.0m × 3.0m (12.0 m²)' }
    ]
  },
  110: {
    lb: 110,
    title: 'Tipe 110 · Diamond Prestige',
    badge: 'TIPE 110 (LB 110 m²)',
    ltDefault: 110,
    lebar: 8.8,
    panjang: 12.5,
    blueprintImg: 'assets/drive/denah-tipe110.jpg?v=20261203_official_renders',
    floors: {
      1: {
        rooms: [
          { id: 'f1_r1', floor: 1, name: 'Living Foyer', w: 5.5, l: 4.5, x: 15, y: 15, image: 'living-room.svg', type: 'living', color: '#7a5a22' },
          { id: 'f1_r2', floor: 1, name: 'Kitchen Dining', w: 4.5, l: 3.5, x: 180, y: 15, image: 'kitchen-dining.svg', type: 'kitchen', color: '#556b2f' },
          { id: 'f1_r3', floor: 1, name: 'Kamar VIP', w: 4.0, l: 3.0, x: 180, y: 140, image: 'master-bedroom.svg', type: 'master_bed', color: '#2d6a4f' },
          { id: 'f1_r4', floor: 1, name: 'Garasi Dalam', w: 5.5, l: 3.5, x: 15, y: 220, image: 'carport.svg', type: 'carport', color: '#3d4f45' }
        ]
      },
      2: {
        rooms: [
          { id: 'f2_r1', floor: 2, name: 'Presidential Suite', w: 5.5, l: 4.0, x: 15, y: 20, image: 'master-bedroom.svg', type: 'master_bed', color: '#2d6a4f' },
          { id: 'f2_r2', floor: 2, name: 'Kamar Anak', w: 4.0, l: 3.5, x: 180, y: 20, image: 'kid-bedroom.svg', type: 'kid_bed', color: '#2b5f75' },
          { id: 'f2_r3', floor: 2, name: 'Studio WFH', w: 3.5, l: 3.0, x: 180, y: 140, image: 'home-office.svg', type: 'office', color: '#4a4063' },
          { id: 'f2_r4', floor: 2, name: 'Master Bath', w: 3.0, l: 2.5, x: 15, y: 160, image: 'master-bathroom.svg', type: 'bathroom', color: '#206371' }
        ]
      }
    },
    specs: [
      { name: 'Presidential Suite', dim: 'Lt 2 · 5.5m × 4.0m (22.0 m²)' },
      { name: 'Kamar Anak', dim: 'Lt 2 · 4.0m × 3.5m (14.0 m²)' },
      { name: 'Living Foyer', dim: 'Lt 1 · 5.5m × 4.5m (24.7 m²)' },
      { name: 'Kitchen Dining', dim: 'Lt 1 · 4.5m × 3.5m (15.8 m²)' }
    ]
  }
};

const ROOM_PROPERTY_CATALOG = {
  // Kamar Tidur & Istirahat
  bed_king: { key: 'bed_king', category: 'bed', type: 'bed', name: 'Kasur King (2.0×1.8m)', shortName: 'Kasur King', icon: '', dim: '2.0 × 1.8m', widthMm: 2000, depthMm: 1800 },
  bed_single: { key: 'bed_single', category: 'bed', type: 'bed', name: 'Kasur Single (2.0×1.2m)', shortName: 'Kasur Single', icon: '', dim: '2.0 × 1.2m', widthMm: 2000, depthMm: 1200 },
  wardrobe: { key: 'wardrobe', category: 'bed', type: 'wardrobe', name: 'Lemari Wardrobe', shortName: 'Wardrobe', icon: '', dim: '2.0 × 0.6m', widthMm: 2000, depthMm: 600 },
  vanity: { key: 'vanity', category: 'bed', type: 'vanity', name: 'Meja Rias & Cermin', shortName: 'Meja Rias', icon: '', dim: '1.2 × 0.5m', widthMm: 1200, depthMm: 500 },

  // Ruang Keluarga & Tamu
  sofa_3s: { key: 'sofa_3s', category: 'living', type: 'sofa', name: 'Sofa Japandi 3-Seater', shortName: 'Sofa 3-Seat', icon: '', dim: '2.2 × 0.9m', widthMm: 2200, depthMm: 900 },
  sofa_l: { key: 'sofa_l', category: 'living', type: 'sofa', name: 'Sofa Sudut L-Shape', shortName: 'Sofa L-Shape', icon: '', dim: '2.6 × 1.6m', widthMm: 2600, depthMm: 1600 },
  tv_smart: { key: 'tv_smart', category: 'living', type: 'tv', name: 'Smart TV & Credenza 65"', shortName: 'Smart TV 65"', icon: '', dim: '1.6 × 0.4m', widthMm: 1600, depthMm: 400 },
  coffee_table: { key: 'coffee_table', category: 'living', type: 'table', name: 'Meja Kopi Kayu Jati', shortName: 'Meja Kopi', icon: '', dim: '1.0 × 0.6m', widthMm: 1000, depthMm: 600 },

  // Dapur & Ruang Makan
  dining_4: { key: 'dining_4', category: 'dining', type: 'dining', name: 'Meja Makan 4 Kursi Kayu', shortName: 'Meja Makan 4K', icon: '', dim: '1.4 × 0.8m', widthMm: 1400, depthMm: 800 },
  dining_6: { key: 'dining_6', category: 'dining', type: 'dining', name: 'Meja Makan 6 Kursi Marmer', shortName: 'Meja Makan 6K', icon: '', dim: '1.8 × 0.9m', widthMm: 1800, depthMm: 900 },
  kitchen_sink: { key: 'kitchen_sink', category: 'dining', type: 'kitchen', name: 'Kitchen Set & Sink Granit', shortName: 'Kitchen Set', icon: '', dim: '2.4 × 0.6m', widthMm: 2400, depthMm: 600 },
  refrigerator: { key: 'refrigerator', category: 'dining', type: 'fridge', name: 'Kulkas 2 Pintu Inverter', shortName: 'Kulkas 2 Pintu', icon: '', dim: '0.8 × 0.7m', widthMm: 800, depthMm: 700 },

  // Sanitair & Kamar Mandi
  toilet_toto: { key: 'toilet_toto', category: 'bath', type: 'toilet', name: 'Kloset Duduk TOTO Eco', shortName: 'Kloset TOTO', icon: '', dim: '0.7 × 0.5m', widthMm: 700, depthMm: 500 },
  shower_glass: { key: 'shower_glass', category: 'bath', type: 'shower', name: 'Shower Box Kaca Tempered', shortName: 'Shower Box', icon: '', dim: '1.0 × 1.0m', widthMm: 1000, depthMm: 1000 },
  bathtub: { key: 'bathtub', category: 'bath', type: 'bathtub', name: 'Bathtub Akrilik', shortName: 'Bathtub Spa', icon: '', dim: '1.7 × 0.8m', widthMm: 1700, depthMm: 800 },
  washbasin: { key: 'washbasin', category: 'bath', type: 'sink', name: 'Wastafel Gantung Marmer', shortName: 'Wastafel', icon: '', dim: '0.8 × 0.5m', widthMm: 800, depthMm: 500 },

  // Pohon & Tanaman Zen
  tree_tabebuya: { key: 'tree_tabebuya', category: 'nature', type: 'tabebuya', name: 'Pohon Tabebuya Bunga Kuning', shortName: 'P. Tabebuya', icon: '', dim: 'Ø 1.5m', widthMm: 1500, depthMm: 1500 },
  tree_bonsai: { key: 'tree_bonsai', category: 'nature', type: 'bonsai', name: 'Bonsai Beringin Elegan', shortName: 'Pohon Bonsai', icon: '', dim: 'Ø 0.8m', widthMm: 800, depthMm: 800 },
  indoor_plant: { key: 'indoor_plant', category: 'nature', type: 'plant', name: 'Tanaman Monstera Hias', shortName: 'Monstera Hias', icon: '', dim: 'Ø 0.6m', widthMm: 600, depthMm: 600 },
  zen_gravel: { key: 'zen_gravel', category: 'nature', type: 'gravel', name: 'Batu Koral Zen & Step-stone', shortName: 'Taman Koral', icon: '', dim: 'Area Santai', widthMm: 1200, depthMm: 1200 },
  koi_pond: { key: 'koi_pond', category: 'nature', type: 'pond', name: 'Kolam Ikan Koi Minimalis', shortName: 'Kolam Koi', icon: '', dim: '2.0 × 1.0m', widthMm: 2000, depthMm: 1000 },

  // Garasi & Kendaraan
  car_suv: { key: 'car_suv', category: 'car', type: 'car', name: 'Mobil SUV Keluarga', shortName: 'Mobil SUV', icon: '', dim: '4.5 × 1.8m', widthMm: 4500, depthMm: 1800 },
  car_ev: { key: 'car_ev', category: 'car', type: 'car', name: 'Mobil Listrik (EV)', shortName: 'Mobil EV', icon: '', dim: '4.6 × 1.8m', widthMm: 4600, depthMm: 1800 },
  motorcycle: { key: 'motorcycle', category: 'car', type: 'bike', name: 'Motor Vespa / NMAX', shortName: 'Sepeda Motor', icon: '', dim: '1.9 × 0.7m', widthMm: 1900, depthMm: 700 },

  // Kerja & Produktivitas
  desk_wfh: { key: 'desk_wfh', category: 'work', type: 'desk', name: 'Meja Kerja Ergonomis & Laptop', shortName: 'Meja Kerja WFH', icon: '', dim: '1.4 × 0.7m', widthMm: 1400, depthMm: 700 },
  bookshelf: { key: 'bookshelf', category: 'work', type: 'shelf', name: 'Rak Buku Dinding Minimalis', shortName: 'Rak Buku', icon: '', dim: '1.2 × 0.3m', widthMm: 1200, depthMm: 300 }
};

// Aliases for backward compatibility
ROOM_PROPERTY_CATALOG.bed = ROOM_PROPERTY_CATALOG.bed_king;
ROOM_PROPERTY_CATALOG.sofa = ROOM_PROPERTY_CATALOG.sofa_3s;
ROOM_PROPERTY_CATALOG.dining = ROOM_PROPERTY_CATALOG.dining_4;
ROOM_PROPERTY_CATALOG.kitchen = ROOM_PROPERTY_CATALOG.kitchen_sink;
ROOM_PROPERTY_CATALOG.toilet = ROOM_PROPERTY_CATALOG.toilet_toto;
ROOM_PROPERTY_CATALOG.car = ROOM_PROPERTY_CATALOG.car_suv;
ROOM_PROPERTY_CATALOG.tabebuya = ROOM_PROPERTY_CATALOG.tree_tabebuya;
ROOM_PROPERTY_CATALOG.desk = ROOM_PROPERTY_CATALOG.desk_wfh;

let currentPropertyCategory = 'all';
let studioRoomPickerOpen = true;
const denahZoomState = {};
const studioDrawerState = { open: false, tab: 'furnitur', containerId: null, trigger: null };

function escapeStudioHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

function shortenRoomName(rawName, maxWords = 2) {
  const words = String(rawName ?? '').trim().split(/\s+/).filter(Boolean);
  return words.slice(0, maxWords).join(' ');
}

function resolveStudioContainerId(el = null) {
  if (typeof el === 'string' && el.trim()) return el.trim();
  const wrapper = (el && typeof el.closest === 'function')
    ? el.closest('.denahku-studio-wrapper')
    : document.querySelector('.denahku-studio-wrapper');
  return wrapper ? wrapper.getAttribute('data-container-id') : 'room4DenahkuStudioContainer';
}

function switchPropertyCatalogCategory(catId, containerId) {
  currentPropertyCategory = catId;
  refreshOpenStudioDrawer();
}

const ROOM_CATALOG_PALETTE = [
  { type: 'master_bed', name: 'Kamar Utama', w: 3.5, l: 2.0, image: 'master-bedroom.svg', color: '#2d6a4f' },
  { type: 'kid_bed', name: 'Kamar Anak', w: 2.5, l: 2.0, image: 'kid-bedroom.svg', color: '#2b5f75' },
  { type: 'guest_bed', name: 'Kamar Tamu', w: 2.5, l: 2.5, image: 'master-bedroom.svg', color: '#386641' },
  { type: 'living', name: 'Ruang Keluarga', w: 2.5, l: 2.0, image: 'living-room.svg', color: '#7a5a22' },
  { type: 'foyer', name: 'Foyer Depan', w: 2.0, l: 2.0, image: 'living-room.svg', color: '#8c6d3b' },
  { type: 'kitchen', name: 'Dapur Makan', w: 2.0, l: 2.0, image: 'kitchen-dining.svg', color: '#556b2f' },
  { type: 'bathroom', name: 'Kamar Mandi', w: 1.5, l: 1.3, image: 'master-bathroom.svg', color: '#206371' },
  { type: 'ensuite_bath', name: 'KM Dalam', w: 2.0, l: 1.5, image: 'master-bathroom.svg', color: '#1a535c' },
  { type: 'carport', name: 'Carport 1', w: 2.5, l: 4.5, image: 'carport.svg', color: '#3d4f45' },
  { type: 'carport_2', name: 'Carport 2', w: 5.0, l: 4.5, image: 'carport.svg', color: '#2b3a32' },
  { type: 'garden', name: 'Taman Belakang', w: 3.5, l: 1.0, image: 'zen-garden.svg', color: '#2e7d32' },
  { type: 'front_garden', name: 'Taman Depan', w: 2.5, l: 1.5, image: 'zen-garden.svg', color: '#386641' },
  { type: 'balcony', name: 'Balkon Fasad', w: 2.6, l: 1.5, image: 'zen-garden.svg', color: '#2e7d32' },
  { type: 'office', name: 'Ruang Kerja', w: 2.0, l: 2.0, image: 'home-office.svg', color: '#4a4063' },
  { type: 'stairs', name: 'Tangga Void', w: 1.5, l: 1.5, image: 'home-office.svg', color: '#5e503f' },
  { type: 'laundry', name: 'Ruang Cuci', w: 2.0, l: 1.5, image: 'zen-garden.svg', color: '#4361ee' }
];

const MM_TO_PX = 0.05;
const PX_TO_MM = 20;

const furnitureHistoryByFloor = {
  1: { undo: [], redo: [] },
  2: { undo: [], redo: [] }
};

function getFloorFurnitureHistory() {
  const fl = currentCustomizerFloor || 1;
  if (!furnitureHistoryByFloor[fl]) furnitureHistoryByFloor[fl] = { undo: [], redo: [] };
  return furnitureHistoryByFloor[fl];
}

function captureFurnitureSnapshot() {
  const fl = currentCustomizerFloor || 1;
  return {
    props: JSON.parse(JSON.stringify(customPropertiesByFloor[fl] || [])),
    selectedId: selectedCustomPropertyId || null
  };
}

function recordFurnitureHistory(snapshotBefore = null) {
  const hist = getFloorFurnitureHistory();
  const snap = snapshotBefore || captureFurnitureSnapshot();
  hist.undo.push(snap);
  if (hist.undo.length > 50) hist.undo.shift();
  hist.redo = [];
  updateUndoRedoButtonsUI();
}

function applyFurnitureSnapshot(snapshot) {
  if (!snapshot) return;
  const fl = currentCustomizerFloor || 1;
  customPropertiesByFloor[fl] = JSON.parse(JSON.stringify(snapshot.props || []));
  selectedCustomPropertyId = snapshot.selectedId || null;
  const props = customPropertiesByFloor[fl];
  (activeCustomRoomsList || []).forEach((room) => {
    room.properties = props
      .filter(p => p.roomId === room.id)
      .map(p => ({ id: p.id, type: p.type, name: p.name, icon: p.icon || '' }));
  });
  updatePlacedPropertiesDOM();
  document.querySelectorAll('.placed-rooms-wrapper, #placedRoomsWrapper').forEach((el) => {
    el.innerHTML = renderPlacedRoomsHtml();
  });
  document.querySelectorAll('.room-inspector-box').forEach((insp) => {
    insp.innerHTML = renderRoomInspectorHtml(resolveStudioContainerId(insp));
  });
  updateFurniturePropertyPanel();
  updateUndoRedoButtonsUI();
}

function undoFurnitureAction() {
  const hist = getFloorFurnitureHistory();
  if (!hist.undo.length) return;
  hist.redo.push(captureFurnitureSnapshot());
  const prev = hist.undo.pop();
  applyFurnitureSnapshot(prev);
  showAppToast('Pembatalan (Undo) diterapkan.', 1400);
}

function redoFurnitureAction() {
  const hist = getFloorFurnitureHistory();
  if (!hist.redo.length) return;
  hist.undo.push(captureFurnitureSnapshot());
  const next = hist.redo.pop();
  applyFurnitureSnapshot(next);
  showAppToast('Pengulangan (Redo) diterapkan.', 1400);
}

function updateUndoRedoButtonsUI() {
  const hist = getFloorFurnitureHistory();
  document.querySelectorAll('.studio-undo-btn').forEach((btn) => {
    btn.disabled = hist.undo.length === 0;
  });
  document.querySelectorAll('.studio-redo-btn').forEach((btn) => {
    btn.disabled = hist.redo.length === 0;
  });
}

function getRotatedPropCorners(x, y, w, h, rotationDeg = 0) {
  const rad = ((rotationDeg || 0) * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  const cx = x + w / 2;
  const cy = y + h / 2;
  const hw = w / 2;
  const hh = h / 2;
  return [
    { x: cx + (-hw * cos - (-hh) * sin), y: cy + (-hw * sin + (-hh) * cos) },
    { x: cx + (hw * cos - (-hh) * sin), y: cy + (hw * sin + (-hh) * cos) },
    { x: cx + (hw * cos - hh * sin), y: cy + (hw * sin + hh * cos) },
    { x: cx + (-hw * cos - hh * sin), y: cy + (-hw * sin + hh * cos) }
  ];
}

function getRotatedPropAABB(x, y, w, h, rotationDeg = 0) {
  const rad = ((rotationDeg || 0) * Math.PI) / 180;
  const absCos = Math.abs(Math.cos(rad));
  const absSin = Math.abs(Math.sin(rad));
  const bbW = w * absCos + h * absSin;
  const bbH = w * absSin + h * absCos;
  const cx = x + w / 2;
  const cy = y + h / 2;
  return { x: cx - bbW / 2, y: cy - bbH / 2, w: bbW, h: bbH };
}

function rotatedRectsOverlap(ax, ay, aw, ah, aRot, bx, by, bw, bh, bRot, margin = 2) {
  const ca = getRotatedPropCorners(ax, ay, aw, ah, aRot);
  const cb = getRotatedPropCorners(bx, by, bw, bh, bRot);
  const polys = [ca, cb];
  for (const poly of polys) {
    for (let i = 0; i < 2; i += 1) {
      const p1 = poly[i];
      const p2 = poly[i + 1];
      const nx = p2.y - p1.y;
      const ny = p1.x - p2.x;
      const len = Math.hypot(nx, ny) || 1;
      const ux = nx / len;
      const uy = ny / len;
      let minA = Infinity, maxA = -Infinity;
      let minB = Infinity, maxB = -Infinity;
      for (const p of ca) {
        const proj = p.x * ux + p.y * uy;
        if (proj < minA) minA = proj;
        if (proj > maxA) maxA = proj;
      }
      for (const p of cb) {
        const proj = p.x * ux + p.y * uy;
        if (proj < minB) minB = proj;
        if (proj > maxB) maxB = proj;
      }
      if (maxA - margin <= minB || maxB - margin <= minA) return false;
    }
  }
  return true;
}

function checkPropertiesCollision(testId, testX, testY, testW = 38, testH = 38, testRotation = 0) {
  const props = customPropertiesByFloor[currentCustomizerFloor] || [];
  for (const p of props) {
    if (p.id === testId) continue;
    const pW = p.w || 38;
    const pH = p.h || 38;
    if (rotatedRectsOverlap(testX, testY, testW, testH, testRotation, p.x, p.y, pW, pH, p.rotation || 0, 2)) {
      return p;
    }
  }
  return null;
}

const PROPERTY_WALL_INSET_PX = 2;

function findRoomFullyContainingRect(x, y, w, h, rotationDeg = 0) {
  const aabb = rotationDeg ? getRotatedPropAABB(x, y, w, h, rotationDeg) : { x, y, w, h };
  return (activeCustomRoomsList || []).find((room) => {
    const dim = getRoomPixelDimensions(room);
    return aabb.x >= room.x + PROPERTY_WALL_INSET_PX
      && aabb.y >= room.y + PROPERTY_WALL_INSET_PX
      && aabb.x + aabb.w <= room.x + dim.w - PROPERTY_WALL_INSET_PX
      && aabb.y + aabb.h <= room.y + dim.h - PROPERTY_WALL_INSET_PX;
  }) || null;
}

function findRoomAtPoint(x, y) {
  return (activeCustomRoomsList || []).find((room) => {
    const dim = getRoomPixelDimensions(room);
    return x >= room.x && y >= room.y && x <= room.x + dim.w && y <= room.y + dim.h;
  }) || null;
}

function movePropertyToRoom(prop, targetRoom) {
  if (!prop || !targetRoom) return false;
  const sourceRoom = activeCustomRoomsList.find(r => r.id === prop.roomId);
  if (sourceRoom && sourceRoom.id === targetRoom.id) return true;
  if (!targetRoom.properties) targetRoom.properties = [];
  if (targetRoom.properties.length >= 10) return false;

  if (sourceRoom && sourceRoom.properties) {
    sourceRoom.properties = sourceRoom.properties.filter(p => p.id !== prop.id);
  }
  targetRoom.properties.push({
    id: prop.id,
    type: prop.type,
    name: prop.name,
    icon: prop.icon
  });
  prop.roomId = targetRoom.id;
  return true;
}

function syncPropertyDomGeometry(prop) {
  const el = document.querySelector(`.canvas-property-item[data-prop-id="${prop.id}"]`);
  if (!el) return;
  el.style.left = `${prop.x}px`;
  el.style.top = `${prop.y}px`;
  el.style.width = `${prop.w || 38}px`;
  el.style.height = `${prop.h || 38}px`;
  el.style.transform = `rotate(${prop.rotation || 0}deg)`;
  el.classList.toggle('is-compact', (prop.w || 38) < 74 || (prop.h || 38) < 58);
}

// Wall slides, drags, and edge resizes can shrink a room, so scale and clamp its furniture proportionally inside.
function clampPropertiesToRooms() {
  const props = customPropertiesByFloor[currentCustomizerFloor] || [];
  props.forEach((prop) => {
    let room = activeCustomRoomsList.find(r => r.id === prop.roomId);
    if (!room) {
      room = findRoomFullyContainingRect(prop.x, prop.y, prop.w || 38, prop.h || 38, prop.rotation || 0);
      if (room) prop.roomId = room.id;
    }
    if (!room) return;

    if (!prop.baseW) prop.baseW = prop.w || 38;
    if (!prop.baseH) prop.baseH = prop.h || 38;

    const dim = getRoomPixelDimensions(room);
    const inset = Math.min(PROPERTY_WALL_INSET_PX, Math.floor(Math.min(dim.w, dim.h) * 0.12));
    const innerW = Math.max(8, dim.w - inset * 2);
    const innerH = Math.max(8, dim.h - inset * 2);
    const scale = Math.min(1, innerW / prop.baseW, innerH / prop.baseH);
    prop.w = Math.max(8, Math.round(prop.baseW * scale));
    prop.h = Math.max(8, Math.round(prop.baseH * scale));
    prop.widthMm = Math.round(prop.w * PX_TO_MM);
    prop.depthMm = Math.round(prop.h * PX_TO_MM);
    prop.x = Math.max(room.x + inset, Math.min(room.x + dim.w - inset - prop.w, prop.x));
    prop.y = Math.max(room.y + inset, Math.min(room.y + dim.h - inset - prop.h, prop.y));
    syncPropertyDomGeometry(prop);
  });
}

const PROPERTY_SHAPES = {
  bed: '<rect x="4" y="4" width="92" height="92" rx="7"/><rect x="12" y="12" width="32" height="20" rx="4"/><rect x="56" y="12" width="32" height="20" rx="4"/><path d="M4 44h92" fill="none"/>',
  wardrobe: '<rect x="8" y="4" width="84" height="92" rx="4"/><line x1="50" y1="4" x2="50" y2="96"/><circle cx="43" cy="50" r="2.6"/><circle cx="57" cy="50" r="2.6"/>',
  vanity: '<rect x="8" y="14" width="84" height="72" rx="6"/><path d="M20 14V8h60v6" fill="none"/><circle cx="50" cy="50" r="14" fill="none"/>',
  sofa: '<path d="M8 24q0-10 10-10h64q10 0 10 10v52q0 10-10 10H18q-10 0-10-10z"/><path d="M8 42h84M34 52v34M66 52v34" fill="none"/>',
  tv: '<rect x="4" y="24" width="92" height="34" rx="5"/><path d="M38 70h24l6 22H32z"/>',
  table: '<rect x="8" y="12" width="84" height="76" rx="12"/><rect x="20" y="24" width="60" height="52" rx="8" fill="none"/>',
  dining: '<rect x="14" y="16" width="72" height="68" rx="10"/><circle cx="50" cy="8" r="7"/><circle cx="50" cy="92" r="7"/><circle cx="6" cy="50" r="7"/><circle cx="94" cy="50" r="7"/>',
  kitchen: '<path d="M4 20h92v28H4zM4 72h62v24H4zM70 48h26v48H70z" fill-rule="evenodd"/><circle cx="26" cy="34" r="7" fill="none"/><circle cx="52" cy="84" r="4"/><circle cx="64" cy="84" r="4"/>',
  fridge: '<rect x="18" y="4" width="64" height="92" rx="5"/><path d="M18 38h64M28 20v10" fill="none"/>',
  toilet: '<rect x="26" y="4" width="48" height="22" rx="6"/><ellipse cx="50" cy="58" rx="26" ry="32"/><ellipse cx="50" cy="58" rx="16" ry="22" fill="none"/>',
  shower: '<rect x="6" y="6" width="88" height="88" rx="8"/><path d="M6 6l30 30" fill="none"/><circle cx="50" cy="70" r="5" fill="none"/><path d="M70 30a16 16 0 0 1 0 22" fill="none"/>',
  bathtub: '<rect x="4" y="14" width="92" height="72" rx="24"/><ellipse cx="50" cy="50" rx="34" ry="22" fill="none"/><circle cx="80" cy="50" r="4"/>',
  sink: '<ellipse cx="50" cy="55" rx="34" ry="26"/><circle cx="50" cy="55" r="5" fill="none"/><rect x="44" y="12" width="12" height="14" rx="4"/>',
  tabebuya: '<circle cx="50" cy="46" r="34"/><circle cx="34" cy="62" r="18"/><circle cx="66" cy="62" r="18"/><circle cx="50" cy="82" r="6"/>',
  plant: '<circle cx="50" cy="50" r="30"/><circle cx="50" cy="80" r="8"/>',
  bonsai: '<ellipse cx="50" cy="42" rx="30" ry="22"/><path d="M50 64v20" fill="none"/><rect x="30" y="80" width="40" height="14" rx="4"/>',
  gravel: '<circle cx="28" cy="34" r="10"/><circle cx="54" cy="24" r="8"/><circle cx="74" cy="40" r="11"/><circle cx="34" cy="64" r="12"/><circle cx="64" cy="70" r="9"/><circle cx="82" cy="72" r="6"/>',
  pond: '<path d="M18 50c0-20 14-34 34-34s34 12 34 32-12 36-32 36S18 70 18 50z"/><path d="M30 54c6-8 14-12 24-10" fill="none"/>',
  car: '<rect x="18" y="4" width="64" height="92" rx="16"/><path d="M22 30h56M22 66h56" fill="none"/><rect x="26" y="36" width="48" height="24" rx="6" fill="none"/>',
  bike: '<circle cx="30" cy="70" r="16"/><circle cx="70" cy="70" r="16"/><path d="M30 70l16-34h18l6 34M46 36h22" fill="none"/>',
  desk: '<rect x="4" y="18" width="92" height="40" rx="5"/><circle cx="50" cy="76" r="14" fill="none"/>',
  shelf: '<rect x="10" y="4" width="80" height="92" rx="3"/><path d="M10 34h80M10 64h80" fill="none"/>',
  stairs: '<rect x="8" y="8" width="84" height="84" rx="3"/><path d="M8 30h84M8 52h84M8 74h84" fill="none"/><path d="M50 8v84" fill="none" stroke-dasharray="4 4"/>',
  default: '<rect x="6" y="6" width="88" height="88" rx="12"/>'
};

function getPropertyShapeKey(prop) {
  const type = (prop.type || '').toLowerCase();
  if (PROPERTY_SHAPES[type]) return type;
  const name = (prop.name || '').toLowerCase();
  if (/mobil|sedan|suv|car/.test(name)) return 'car';
  if (/motor|vespa|nmax/.test(name)) return 'bike';
  if (/kasur|bed/.test(name)) return 'bed';
  if (/sofa/.test(name)) return 'sofa';
  if (/lemari|wardrobe|pakaian/.test(name)) return 'wardrobe';
  if (/kulkas|fridge/.test(name)) return 'fridge';
  if (/kloset|toilet/.test(name)) return 'toilet';
  if (/shower/.test(name)) return 'shower';
  if (/bathtub/.test(name)) return 'bathtub';
  if (/wastafel|sink|cuci tangan/.test(name)) return 'sink';
  if (/kitchen|dapur/.test(name)) return 'kitchen';
  if (/meja makan|dining/.test(name)) return 'dining';
  if (/meja|table|desk/.test(name)) return 'table';
  if (/pohon|tree|bonsai/.test(name)) return 'tabebuya';
  if (/tanaman|plant/.test(name)) return 'plant';
  if (/koral|gravel/.test(name)) return 'gravel';
  if (/kolam|pond/.test(name)) return 'pond';
  if (/rak|shelf/.test(name)) return 'shelf';
  if (/tv/.test(name)) return 'tv';
  if (/tangga|void|akses/.test(name)) return 'stairs';
  return 'default';
}

function renderPlacedPropertiesHtml() {
  const props = customPropertiesByFloor[currentCustomizerFloor] || [];
  return props.map(prop => {
    const isSelected = (prop.id === selectedCustomPropertyId);
    const propW = prop.w || 38;
    const propH = prop.h || 38;
    if (!prop.widthMm) prop.widthMm = Math.round(propW * PX_TO_MM);
    if (!prop.depthMm) prop.depthMm = Math.round(propH * PX_TO_MM);
    const rot = typeof prop.rotation === 'number' ? prop.rotation : 0;
    const isCompact = propW < 74 || propH < 58;
    const shapeKey = getPropertyShapeKey(prop);
    return `
      <div class="canvas-property-item ${isSelected ? 'is-selected' : ''} ${isCompact ? 'is-compact' : ''} ${prop.locked ? 'is-locked' : ''}"
           data-prop-id="${prop.id}"
           onclick="selectCanvasProperty('${prop.id}', event)"
           style="left: ${prop.x}px; top: ${prop.y}px; width: ${propW}px; height: ${propH}px; transform: rotate(${rot}deg); transform-origin: center center;"
           title="${escapeStudioHtml(prop.name)} (${prop.widthMm} × ${prop.depthMm} mm · ${rot}°)">
        <svg class="cpi-shape" data-shape="${shapeKey}" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">${PROPERTY_SHAPES[shapeKey]}</svg>
        <span class="cpi-name-tag">${escapeStudioHtml(prop.name.split(' (')[0].split(' - ')[0])}</span>
        ${prop.locked ? '<span class="cpi-lock-badge" aria-hidden="true"><svg viewBox="0 0 24 24" width="10" height="10" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg></span>' : ''}
        <button type="button" class="cpi-del-btn" onclick="deleteCanvasProperty('${prop.id}', event)" title="Hapus properti">×</button>
      </div>
    `;
  }).join('');
}

function selectCanvasProperty(propId, event) {
  if (event) event.stopPropagation();
  selectedCustomPropertyId = propId || null;
  document.querySelectorAll('.canvas-property-item').forEach((el) => {
    el.classList.toggle('is-selected', el.getAttribute('data-prop-id') === selectedCustomPropertyId);
  });
  updateFurniturePropertyPanel();
}

function getSelectedStudioProp() {
  const props = customPropertiesByFloor[currentCustomizerFloor] || [];
  return props.find(p => p.id === selectedCustomPropertyId) || null;
}

function getStudioSelectionChipHtml() {
  const prop = getSelectedStudioProp();
  if (prop) {
    const room = (activeCustomRoomsList || []).find(r => r.id === prop.roomId);
    const widthMm = prop.widthMm || Math.round((prop.w || 38) * PX_TO_MM);
    const depthMm = prop.depthMm || Math.round((prop.h || 38) * PX_TO_MM);
    return `${room ? room.name : 'Kanvas'} · ${prop.name.split(' (')[0]} (${widthMm} × ${depthMm} mm)`;
  }
  const room = (activeCustomRoomsList || []).find(r => r.id === selectedCustomRoomId) || (activeCustomRoomsList || [])[0];
  if (!room) return 'Belum ada ruangan terpilih';
  return `${room.name} · ${room.w.toFixed(1)} × ${room.l.toFixed(1)} m · ${(room.w * room.l).toFixed(1)} m²`;
}

function refreshStudioSelectionChips() {
  const text = getStudioSelectionChipHtml();
  document.querySelectorAll('.dcx-selected-chip-text').forEach((el) => {
    el.textContent = text;
  });
}

function resolveRoomDisplayType(room) {
  let roomType = room.type || 'living';
  const n = (room.name || '').toLowerCase();
  if (n.includes('toilet') || n.includes('mandi') || n.includes('wc')) roomType = 'bathroom';
  else if (n.includes('tidur') || n.includes('kamar')) roomType = 'master_bed';
  else if (n.includes('tamu') || n.includes('keluarga')) roomType = 'living';
  else if (n.includes('dapur') || n.includes('makan') || n.includes('dining')) roomType = 'kitchen';
  else if (n.includes('carport') || n.includes('garasi')) roomType = 'carport';
  else if (n.includes('taman') || n.includes('halaman') || n.includes('belakang')) roomType = 'garden';
  else if (n.includes('teras') || n.includes('balkon')) roomType = 'terrace';
  return roomType;
}

function renderStudioMinimapRoomsHtml() {
  const bounds = canvasPxByFloor[currentCustomizerFloor] || { w: 300, h: 525 };
  const rooms = activeCustomRoomsList || [];
  const colorMap = {
    living: '#f3ecdd',
    master_bed: '#f3e2cb',
    kid_bed: '#f3e2cb',
    kitchen: '#f1e6d2',
    bathroom: '#cfe5ee',
    carport: '#ddd6a8',
    garden: '#b7d3ae',
    terrace: '#cfe3cd'
  };
  return rooms.map((room) => {
    const roomType = resolveRoomDisplayType(room);
    const left = Math.max(0, Math.min(100, (room.x / bounds.w) * 100));
    const top = Math.max(0, Math.min(100, (room.y / bounds.h) * 100));
    const width = Math.max(4, Math.min(100 - left, ((room.w * 50) / bounds.w) * 100));
    const height = Math.max(4, Math.min(100 - top, ((room.l * 50) / bounds.h) * 100));
    const bg = colorMap[roomType] || '#ece8de';
    return `<span class="dcx-minimap-room" style="left:${left.toFixed(1)}%;top:${top.toFixed(1)}%;width:${width.toFixed(1)}%;height:${height.toFixed(1)}%;background:${bg};"></span>`;
  }).join('');
}

function refreshStudioMinimaps() {
  const html = renderStudioMinimapRoomsHtml();
  document.querySelectorAll('.dcx-minimap-inner').forEach((el) => {
    el.innerHTML = html;
  });
}

function renderFurniturePropertyPanelHtml(containerId = '') {
  const cid = containerId || resolveStudioContainerId();
  const props = customPropertiesByFloor[currentCustomizerFloor] || [];
  const prop = props.find(p => p.id === selectedCustomPropertyId);
  const saveIcon = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>';
  if (!prop) {
    return `
      <div class="spp-handle" aria-hidden="true"></div>
      <div class="spp-empty">
        <span class="spp-eyebrow">PANEL PROPERTI FURNITUR</span>
        <p class="spp-empty-text">Klik furnitur di kanvas untuk memutar orientasi (0-360°), atau seret furnitur dari Menu ke kanvas. Ukuran furnitur mengikuti standar dan tidak dapat diubah.</p>
      </div>
      <button type="button" class="spp-save-btn" onclick="saveCustomRoomLayout('${cid}')">
        ${saveIcon}
        <span>Simpan Desain Ruangan Ini</span>
      </button>
    `;
  }
  const widthMm = prop.widthMm || Math.round((prop.w || 38) * PX_TO_MM);
  const depthMm = prop.depthMm || Math.round((prop.h || 38) * PX_TO_MM);
  const rotation = typeof prop.rotation === 'number' ? prop.rotation : 0;
  const room = (activeCustomRoomsList || []).find(r => r.id === prop.roomId);
  const locked = Boolean(prop.locked);
  const clearanceM = room
    ? Math.max(0, Math.min(room.w * 1000 - widthMm, room.l * 1000 - depthMm)) / 1000
    : 0;
  return `
    <div class="spp-handle" aria-hidden="true"></div>
    <div class="spp-head">
      <div class="spp-head-copy">
        <span class="spp-eyebrow">PROPERTI FURNITUR</span>
        <strong class="spp-title">${escapeStudioHtml(prop.name.split(' (')[0])}</strong>
        <span class="spp-room-sub">${room ? escapeStudioHtml(room.name) : 'Kanvas'} · Aktif di Kanvas</span>
      </div>
      <button type="button" class="spp-del-btn" onclick="deleteCanvasProperty('${prop.id}', event)" title="Hapus furnitur" aria-label="Hapus furnitur">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg>
      </button>
    </div>
    <div class="spp-dim-box">
      <span class="spp-dim-label">DIMENSI OBJEK</span>
      <strong class="spp-locked-value">${widthMm} × ${depthMm} <small>mm</small></strong>
      <small class="spp-locked-note">Proporsi standar arsitektur · Tersedia ruang manuver ${clearanceM.toFixed(1)} m · Ukuran mengikuti standar, tidak dapat diubah.</small>
    </div>
    <div class="spp-rot-block">
      <div class="spp-rot-head">
        <span class="spp-rot-label">ROTASI ORIENTASI</span>
        <span class="spp-rot-value-wrap">
          <input type="number" id="propInputRotationDeg" class="spp-rot-value" min="0" max="360" step="1" value="${rotation}"
            aria-label="Rotasi furnitur dalam derajat" ${locked ? 'disabled' : ''}
            onfocus="window.__propPanelEditSnap = captureFurnitureSnapshot()"
            oninput="updateSelectedPropRotation(this.value)"
            onchange="commitSelectedPropHistory()" />
          <span class="spp-rot-deg" aria-hidden="true">°</span>
        </span>
      </div>
      <input type="range" id="propRangeRotationDeg" class="spp-rot-range" min="0" max="360" step="1" value="${rotation}"
        aria-label="Rotasi furnitur dalam derajat" ${locked ? 'disabled' : ''}
        onpointerdown="window.__propPanelEditSnap = captureFurnitureSnapshot()"
        oninput="updateSelectedPropRotation(this.value)"
        onchange="commitSelectedPropHistory()" />
      <div class="spp-rot-scale" aria-hidden="true">
        <span>0°</span><span>90°</span><span>180°</span><span>270°</span><span>360°</span>
      </div>
    </div>
    <div class="spp-actions">
      <button type="button" class="spp-act-btn spp-rotate-btn" onclick="rotateSelectedPropertyBy(90)" ${locked ? 'disabled' : ''}>Putar +90°</button>
      <button type="button" class="spp-act-btn spp-lock-btn ${locked ? 'is-locked' : ''}" onclick="toggleSelectedPropertyLock()" aria-pressed="${locked}">${locked ? 'Buka Kunci' : 'Kunci Posisi'}</button>
    </div>
    <button type="button" class="spp-save-btn" onclick="saveCustomRoomLayout('${cid}')">
      ${saveIcon}
      <span>Simpan Desain Ruangan Ini</span>
    </button>
  `;
}

function updateFurniturePropertyPanel() {
  document.querySelectorAll('.studio-prop-panel').forEach((panel) => {
    const wrapper = panel.closest('.denahku-studio-wrapper');
    const cid = (wrapper && wrapper.getAttribute('data-container-id')) || resolveStudioContainerId();
    panel.innerHTML = renderFurniturePropertyPanelHtml(cid);
  });
  refreshStudioSelectionChips();
}

function findRotatedPlacementInRoom(prop, deg) {
  const w = prop.w || 38;
  const h = prop.h || 38;
  const aabb = getRotatedPropAABB(prop.x, prop.y, w, h, deg);
  const room = (activeCustomRoomsList || []).find(r => r.id === prop.roomId)
    || findRoomFullyContainingRect(prop.x, prop.y, w, h, prop.rotation || 0);
  if (!room) return null;
  const dim = getRoomPixelDimensions(room);
  const inset = Math.min(PROPERTY_WALL_INSET_PX, Math.floor(Math.min(dim.w, dim.h) * 0.12));
  const minX = room.x + inset;
  const minY = room.y + inset;
  const maxX = room.x + dim.w - inset - aabb.w;
  const maxY = room.y + dim.h - inset - aabb.h;
  if (maxX < minX || maxY < minY) return null;
  const cx = Math.max(minX + aabb.w / 2, Math.min(maxX + aabb.w / 2, prop.x + w / 2));
  const cy = Math.max(minY + aabb.h / 2, Math.min(maxY + aabb.h / 2, prop.y + h / 2));
  const nextX = Math.round(cx - w / 2);
  const nextY = Math.round(cy - h / 2);
  if (checkPropertiesCollision(prop.id, nextX, nextY, w, h, deg)) return null;
  return { x: nextX, y: nextY, room };
}

function rotateSelectedPropertyBy(delta) {
  const prop = getSelectedStudioProp();
  if (!prop) return;
  if (prop.locked) {
    showAppToast('Posisi furnitur terkunci. Buka kunci untuk memutar orientasi.', 1800);
    return;
  }
  const before = captureFurnitureSnapshot();
  const current = typeof prop.rotation === 'number' ? prop.rotation : 0;
  const deg = ((current + delta) % 360 + 360) % 360;
  const w = prop.w || 38;
  const h = prop.h || 38;
  const collides = checkPropertiesCollision(prop.id, prop.x, prop.y, w, h, deg);
  const inRoom = findRoomFullyContainingRect(prop.x, prop.y, w, h, deg);
  const el = document.querySelector(`.canvas-property-item[data-prop-id="${prop.id}"]`);
  let nextX = prop.x;
  let nextY = prop.y;
  if (collides || !inRoom) {
    const placement = findRotatedPlacementInRoom(prop, deg);
    if (!placement) {
      if (el) {
        el.classList.add('is-collision');
        setTimeout(() => el.classList.remove('is-collision'), 900);
      }
      showAppToast('Rotasi tidak dapat diterapkan: furnitur akan menabrak sekat atau furnitur lain.', 2200);
      return;
    }
    nextX = placement.x;
    nextY = placement.y;
  }
  prop.rotation = deg;
  prop.x = nextX;
  prop.y = nextY;
  syncPropertyDomGeometry(prop);
  recordFurnitureHistory(before);
  updateFurniturePropertyPanel();
  showAppToast(`Orientasi ${prop.name.split(' (')[0]} diputar ke ${deg}°.`, 1600);
}

function toggleSelectedPropertyLock() {
  const prop = getSelectedStudioProp();
  if (!prop) return;
  const before = captureFurnitureSnapshot();
  prop.locked = !prop.locked;
  recordFurnitureHistory(before);
  updatePlacedPropertiesDOM();
  updateFurniturePropertyPanel();
  showAppToast(prop.locked
    ? `Posisi ${prop.name.split(' (')[0]} dikunci.`
    : `Kunci posisi ${prop.name.split(' (')[0]} dibuka.`, 1600);
}

function updateSelectedPropRotation(rawDeg) {
  const props = customPropertiesByFloor[currentCustomizerFloor] || [];
  const prop = props.find(p => p.id === selectedCustomPropertyId);
  if (!prop) return;
  if (prop.locked) {
    showAppToast('Posisi furnitur terkunci. Buka kunci untuk memutar orientasi.', 1800);
    return;
  }
  const parsed = parseFloat(rawDeg);
  if (!Number.isFinite(parsed)) return;
  const deg = Math.max(0, Math.min(360, Math.round(parsed)));
  const collides = checkPropertiesCollision(prop.id, prop.x, prop.y, prop.w || 38, prop.h || 38, deg);
  const inRoom = findRoomFullyContainingRect(prop.x, prop.y, prop.w || 38, prop.h || 38, deg);
  const el = document.querySelector(`.canvas-property-item[data-prop-id="${prop.id}"]`);
  if (collides || !inRoom) {
    if (el) el.classList.add('is-collision');
    return;
  }
  if (el) el.classList.remove('is-collision');
  prop.rotation = deg;
  const numInput = document.getElementById('propInputRotationDeg');
  const rngInput = document.getElementById('propRangeRotationDeg');
  if (numInput && document.activeElement !== numInput) numInput.value = deg;
  if (rngInput && document.activeElement !== rngInput) rngInput.value = deg;
  syncPropertyDomGeometry(prop);
}

function commitSelectedPropHistory() {
  if (!window.__propPanelEditSnap) return;
  const before = window.__propPanelEditSnap;
  window.__propPanelEditSnap = null;
  const after = captureFurnitureSnapshot();
  if (JSON.stringify(before.props) !== JSON.stringify(after.props)) {
    recordFurnitureHistory(before);
  }
}

function updatePlacedPropertiesDOM() {
  document.querySelectorAll('.placed-properties-wrapper').forEach(el => {
    el.innerHTML = renderPlacedPropertiesHtml();
  });
}

function deleteCanvasProperty(propId, event) {
  if (event) event.stopPropagation();
  const floor = currentCustomizerFloor;
  if (!customPropertiesByFloor[floor]) return;
  const removed = customPropertiesByFloor[floor].find(p => p.id === propId);
  if (!removed) return;
  const before = captureFurnitureSnapshot();
  customPropertiesByFloor[floor] = customPropertiesByFloor[floor].filter(p => p.id !== propId);
  const ownerRoom = (activeCustomRoomsList || []).find(r => r.id === removed.roomId);
  if (ownerRoom && ownerRoom.properties) {
    ownerRoom.properties = ownerRoom.properties.filter(p => p.id !== propId);
  }
  if (selectedCustomPropertyId === propId) selectedCustomPropertyId = null;
  recordFurnitureHistory(before);

  updatePlacedPropertiesDOM();
  updateFurniturePropertyPanel();
  document.querySelectorAll('.room-inspector-box').forEach(insp => {
    insp.innerHTML = renderRoomInspectorHtml(resolveStudioContainerId(insp));
  });

  const toast = document.getElementById('appToast');
  if (toast && removed) {
    toast.textContent = `Properti "${removed.name}" dihapus dari kanvas.`;
    toast.classList.add('is-show');
    setTimeout(() => toast.classList.remove('is-show'), 1600);
  }
}

function addPropertyToRoom(roomId, propKey, containerId, dropPoint = null) {
  const room = activeCustomRoomsList.find(r => r.id === roomId);
  if (!room) return false;
  const propDef = ROOM_PROPERTY_CATALOG[propKey];
  if (!propDef) return false;

  if (!room.properties) room.properties = [];
  if (room.properties.length >= 10) {
    showAppToast('Maksimal 10 furnitur/tanaman per ruangan untuk menjaga sirkulasi udara!', 2200);
    return false;
  }

  const newPropId = 'prop_' + Date.now().toString().slice(-5);
  const rDim = getRoomPixelDimensions(room);
  const propSize = getPropertyPixelSize(propDef);
  const fittedProp = fitPropertySizeToRoom(propSize, rDim, 8);
  const pW = fittedProp.w;
  const pH = fittedProp.h;
  const minX = room.x + 4;
  const minY = room.y + 4;
  const maxX = room.x + rDim.w - pW - 4;
  const maxY = room.y + rDim.h - pH - 4;
  let px = minX;
  let py = minY;
  let placed = false;

  if (dropPoint && maxX >= minX && maxY >= minY) {
    const clampPx = (value, min, max) => Math.max(min, Math.min(max, value));
    const desiredX = clampPx(Math.round(dropPoint.x - pW / 2), minX, maxX);
    const desiredY = clampPx(Math.round(dropPoint.y - pH / 2), minY, maxY);
    if (!checkPropertiesCollision(newPropId, desiredX, desiredY, pW, pH, 0)) {
      px = desiredX;
      py = desiredY;
      placed = true;
    } else {
      showAppToast('Posisi pelepasan bertabrakan dengan furnitur lain! Penempatan ditolak.', 2200);
      return false;
    }
  }

  if (!placed) {
    for (let dy = 4; dy <= rDim.h - pH - 4 && !placed; dy += 10) {
      for (let dx = 4; dx <= rDim.w - pW - 4; dx += 10) {
        if (!checkPropertiesCollision(newPropId, room.x + dx, room.y + dy, pW, pH, 0)) {
          px = room.x + dx;
          py = room.y + dy;
          placed = true;
          break;
        }
      }
    }
  }

  if (!placed) {
    showAppToast('Ruangan penuh atau tidak cukup ruang untuk furnitur ini.', 2200);
    return false;
  }

  const before = captureFurnitureSnapshot();
  room.properties.push({
    id: newPropId,
    type: propDef.type,
    name: propDef.name,
    icon: propDef.icon
  });

  if (!customPropertiesByFloor[currentCustomizerFloor]) customPropertiesByFloor[currentCustomizerFloor] = [];
  customPropertiesByFloor[currentCustomizerFloor].push({
    id: newPropId,
    roomId: room.id,
    floor: currentCustomizerFloor,
    key: propKey,
    name: propDef.name,
    icon: propDef.icon,
    type: propDef.type || propDef.category || 'furnitur',
    x: px,
    y: py,
    w: pW,
    h: pH,
    baseW: pW,
    baseH: pH,
    widthMm: Math.round(pW * PX_TO_MM),
    depthMm: Math.round(pH * PX_TO_MM),
    rotation: 0
  });

  selectedCustomPropertyId = newPropId;
  recordFurnitureHistory(before);
  updatePlacedPropertiesDOM();
  updateFurniturePropertyPanel();

  document.querySelectorAll('.placed-rooms-wrapper, #placedRoomsWrapper').forEach(el => {
    el.innerHTML = renderPlacedRoomsHtml();
  });
  updatePlacedPropertiesDOM();
  document.querySelectorAll('.room-inspector-box').forEach(insp => {
    insp.innerHTML = renderRoomInspectorHtml(containerId);
  });
  refreshOpenStudioDrawer();

  const toast = document.getElementById('appToast');
  if (toast) {
    toast.textContent = `${propDef.icon ? propDef.icon + ' ' : ''}${propDef.name} ditambahkan! Bisa digeser bebas di kanvas.`;
    toast.classList.add('is-show');
    setTimeout(() => toast.classList.remove('is-show'), 1800);
  }

  return true;
}

function removeRoomProperty(roomId, propIndex, containerId) {
  const room = activeCustomRoomsList.find(r => r.id === roomId);
  if (!room || !room.properties) return;

  const removed = room.properties.splice(propIndex, 1);
  if (removed[0] && removed[0].id) {
    if (customPropertiesByFloor[currentCustomizerFloor]) {
      customPropertiesByFloor[currentCustomizerFloor] = customPropertiesByFloor[currentCustomizerFloor].filter(p => p.id !== removed[0].id);
    }
  }

  document.querySelectorAll('.placed-rooms-wrapper, #placedRoomsWrapper').forEach(el => {
    el.innerHTML = renderPlacedRoomsHtml();
  });
  updatePlacedPropertiesDOM();
  document.querySelectorAll('.room-inspector-box').forEach(insp => {
    insp.innerHTML = renderRoomInspectorHtml(containerId);
  });
  refreshOpenStudioDrawer();

  const toast = document.getElementById('appToast');
  if (toast && removed[0]) {
    toast.textContent = `Properti "${removed[0].name}" dihapus.`;
    toast.classList.add('is-show');
    setTimeout(() => toast.classList.remove('is-show'), 1600);
  }
}

function renderPropertyCatalogHtml(room, containerId) {
  if (!room) {
    return '<p class="studio-drawer-empty">Pilih ruangan pada kanvas terlebih dahulu untuk menambah furnitur.</p>';
  }
  const allProps = Object.values(ROOM_PROPERTY_CATALOG).filter(p => p.key);
  const filteredProps = currentPropertyCategory === 'all'
    ? allProps
    : allProps.filter(p => p.category === currentPropertyCategory);
  const props = room.properties || [];

  return `
    <div class="studio-drawer-room-context">
      <span class="studio-drawer-context-label">RUANGAN AKTIF</span>
      <strong>${escapeStudioHtml(room.name)}</strong>
      <span>${room.w.toFixed(1)} m x ${room.l.toFixed(1)} m · ${props.length}/10 furnitur</span>
    </div>
    <p class="palette-hint studio-drawer-drag-hint">Seret kartu ke kanvas, atau klik untuk menambah ke ruangan aktif.</p>
    <div class="rib-prop-categories" role="tablist" aria-label="Kategori furnitur">
      ${[
      { id: 'all', label: 'Semua' },
      { id: 'bed', label: 'Tidur' },
      { id: 'living', label: 'Tamu' },
      { id: 'dining', label: 'Dapur' },
      { id: 'bath', label: 'Sanitair' },
      { id: 'nature', label: 'Tanaman/Zen' },
      { id: 'car', label: 'Garasi' },
      { id: 'work', label: 'Kerja' }
    ].map(cat => `
        <button type="button" role="tab" aria-selected="${currentPropertyCategory === cat.id}"
          class="rib-prop-cat-chip ${currentPropertyCategory === cat.id ? 'is-active' : ''}"
          onclick="switchPropertyCatalogCategory('${cat.id}', '${containerId}')">${cat.label}</button>
      `).join('')}
    </div>
    <div class="rib-prop-cards-grid studio-drawer-cards">
      ${filteredProps.map(prop => `
        <button type="button" class="rib-prop-item-card"
          draggable="true"
          data-prop-palette-key="${prop.key}"
          ondragstart="onPropertyPaletteDragStart(event, '${prop.key}', '${containerId}')"
          ondragend="onPropertyPaletteDragEnd(event)"
          onclick="addPropertyToRoom('${room.id}', '${prop.key}', '${containerId}')"
          title="Tarik ke kanvas atau klik untuk menambah ${escapeStudioHtml(prop.name)} ke ${escapeStudioHtml(room.name)}">
          ${prop.icon ? `<span class="rib-prop-item-icon">${prop.icon}</span>` : ''}
          <span class="rib-prop-item-name">${escapeStudioHtml(prop.shortName || prop.name)}</span>
          <span class="rib-prop-item-dim">${prop.widthMm} × ${prop.depthMm} mm</span>
        </button>
      `).join('')}
    </div>
  `;
}

function renderRoomCreatorFormHtml(containerId) {
  const bounds = canvasPxByFloor[currentCustomizerFloor] || { w: 300, h: 525 };
  const maxWidthM = parseFloat((bounds.w / 50).toFixed(1));
  const maxLengthM = parseFloat((bounds.h / 50).toFixed(1));
  return `
    <div class="custom-room-creator-box studio-drawer-creator">
      <div class="crc-header">
        <div class="crc-title-wrap">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>
          <strong>TAMBAH RUANGAN BEBAS</strong>
        </div>
        <span class="crc-subtitle">Tentukan nama dan dimensi ke Lantai ${currentCustomizerFloor}</span>
      </div>
      <div class="crc-form-grid">
        <div class="crc-field">
          <label for="${containerId}_newRoomName">Nama Ruangan (maks. 2 kata)</label>
          <input type="text" id="${containerId}_newRoomName" placeholder="Contoh: Ruang Kerja, Musholla, Studio..." value="Ruang Baru" />
        </div>
        <div class="crc-field">
          <label for="${containerId}_newRoomType">Tipe Ruangan</label>
          <select id="${containerId}_newRoomType">
            <option value="living">Ruang Keluarga</option>
            <option value="master_bed">Kamar Utama</option>
            <option value="kid_bed">Kamar Anak</option>
            <option value="kitchen">Dapur Makan</option>
            <option value="bathroom">Kamar Mandi</option>
            <option value="office">Ruang Kerja</option>
            <option value="garden">Taman Zen</option>
            <option value="terrace">Teras Balkon</option>
            <option value="carport">Carport</option>
            <option value="storage">Gudang Cuci</option>
          </select>
        </div>
        <div class="crc-field crc-dim-field">
          <label for="${containerId}_newRoomWidth">Lebar (meter)</label>
          <div class="crc-num-stepper">
            <button type="button" onclick="stepInputNumber('${containerId}_newRoomWidth', -0.5, 1.0, ${maxWidthM})">−</button>
            <input type="number" id="${containerId}_newRoomWidth" value="2.5" min="1.0" max="${maxWidthM}" step="0.5" />
            <button type="button" onclick="stepInputNumber('${containerId}_newRoomWidth', 0.5, 1.0, ${maxWidthM})">+</button>
          </div>
        </div>
        <div class="crc-field crc-dim-field">
          <label for="${containerId}_newRoomLength">Panjang (meter)</label>
          <div class="crc-num-stepper">
            <button type="button" onclick="stepInputNumber('${containerId}_newRoomLength', -0.5, 1.0, ${maxLengthM})">−</button>
            <input type="number" id="${containerId}_newRoomLength" value="2.0" min="1.0" max="${maxLengthM}" step="0.5" />
            <button type="button" onclick="stepInputNumber('${containerId}_newRoomLength', 0.5, 1.0, ${maxLengthM})">+</button>
          </div>
        </div>
      </div>
      <button type="button" class="btn-add-custom-room-action" onclick="submitNewCustomRoom('${containerId}')">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        <span>Pasang ke Lantai ${currentCustomizerFloor}</span>
      </button>
    </div>
  `;
}

function renderRoomPaletteHtml(containerId) {
  return `
    <div class="room-palette-section studio-drawer-palette">
      <div class="palette-title-row">
        <span class="palette-title">PALET RUANGAN LANTAI ${currentCustomizerFloor}</span>
        <span class="palette-hint">Seret ke kanvas atau klik</span>
      </div>
      <div class="palette-grid">
        ${ROOM_CATALOG_PALETTE.map(item => `
          <button type="button" class="palette-room-card"
            data-room-palette-type="${item.type}"
            onclick="addRoomFromPalette('${item.type}', '${containerId}')"
            title="Tarik ke kanvas atau klik untuk memasang ${escapeStudioHtml(item.name)}">
            <span class="prc-thumb-box">
              <img src="assets/rooms/${item.image}" alt="" class="prc-thumb-img" draggable="false" />
            </span>
            <span class="prc-info">
              <strong class="prc-name">${escapeStudioHtml(item.name)}</strong>
              <span class="prc-default-dim">${item.w}m x ${item.l}m (${(item.w * item.l).toFixed(1)} m²)</span>
            </span>
          </button>
        `).join('')}
      </div>
    </div>
  `;
}

function renderDrawerRoomListHtml(containerId) {
  const rooms = activeCustomRoomsList || [];
  if (!rooms.length) {
    return '<p class="studio-drawer-empty">Belum ada ruangan di lantai ini.</p>';
  }
  return `
    <div class="studio-drawer-room-list">
      ${rooms.map(room => {
    const selected = room.id === selectedCustomRoomId;
    const propCount = (room.properties || []).length;
    const swatchColor = /^#[0-9a-f]{3}([0-9a-f]{3})?$/i.test(room.color || '') ? room.color : '#2d6a4f';
    return `
          <button type="button" class="studio-drawer-room-row ${selected ? 'is-active' : ''}" onclick="selectCustomRoomFromDrawer('${room.id}', '${containerId}')">
            <span class="studio-drawer-room-swatch" style="background:${swatchColor};"></span>
            <span class="studio-drawer-room-meta">
              <strong>${escapeStudioHtml(room.name)}</strong>
              <small>${room.w.toFixed(1)} m x ${room.l.toFixed(1)} m · ${(room.w * room.l).toFixed(1)} m²</small>
            </span>
            <span class="studio-drawer-room-count">${propCount}</span>
          </button>
        `;
  }).join('')}
    </div>
  `;
}

function renderStudioDrawerFurnitureHtml(containerId) {
  const room = activeCustomRoomsList.find(r => r.id === selectedCustomRoomId) || activeCustomRoomsList[0] || null;
  return renderPropertyCatalogHtml(room, containerId);
}

function renderStudioDrawerRoomsHtml(containerId) {
  return `
    <div class="studio-drawer-section">
      <div class="studio-drawer-section-head">
        <span class="studio-drawer-context-label">RUANGAN LANTAI ${currentCustomizerFloor}</span>
        <span>${(activeCustomRoomsList || []).length} ruangan</span>
      </div>
      ${renderDrawerRoomListHtml(containerId)}
    </div>
    ${renderRoomCreatorFormHtml(containerId)}
    ${renderRoomPaletteHtml(containerId)}
  `;
}

function renderStudioDrawerMarkup(containerId) {
  const tab = studioDrawerState.tab === 'ruangan' ? 'ruangan' : 'furnitur';
  const open = studioDrawerState.open && studioDrawerState.containerId === containerId;
  return `
    <div class="studio-drawer-backdrop ${open ? 'is-open' : ''}" id="${containerId}_drawerBackdrop" onclick="closeStudioDrawer()" aria-hidden="true"></div>
    <aside class="studio-drawer ${open ? 'is-open' : ''}" id="${containerId}_studioDrawer"
      data-drawer-container="${containerId}" role="dialog" aria-modal="true"
      aria-labelledby="${containerId}_drawerTitle" aria-hidden="${open ? 'false' : 'true'}">
      <div class="studio-drawer-head">
        <div>
          <span class="studio-drawer-eyebrow">STUDIO KUSTOMISASI</span>
          <h4 id="${containerId}_drawerTitle">Furnitur &amp; Ruangan</h4>
        </div>
        <button type="button" class="studio-drawer-close" onclick="closeStudioDrawer()" aria-label="Tutup menu furnitur dan ruangan">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
      <div class="studio-drawer-tabs" role="tablist" aria-label="Menu studio">
        <button type="button" role="tab" class="studio-drawer-tab ${tab === 'furnitur' ? 'is-active' : ''}"
          data-drawer-tab="furnitur" aria-selected="${tab === 'furnitur'}" onclick="switchStudioDrawerTab('furnitur', '${containerId}')">Furnitur</button>
        <button type="button" role="tab" class="studio-drawer-tab ${tab === 'ruangan' ? 'is-active' : ''}"
          data-drawer-tab="ruangan" aria-selected="${tab === 'ruangan'}" onclick="switchStudioDrawerTab('ruangan', '${containerId}')">Ruangan</button>
      </div>
      <div class="studio-drawer-body">
        <div class="studio-drawer-panel" data-drawer-panel="furnitur" ${tab === 'ruangan' ? 'hidden' : ''}>
          ${renderStudioDrawerFurnitureHtml(containerId)}
        </div>
        <div class="studio-drawer-panel" data-drawer-panel="ruangan" ${tab === 'furnitur' ? 'hidden' : ''}>
          ${renderStudioDrawerRoomsHtml(containerId)}
        </div>
      </div>
      <div class="studio-drawer-foot">Lantai ${currentCustomizerFloor} · LB ${currentCustomizerLb} m²</div>
    </aside>
  `;
}

function refreshStudioDrawerContent(containerId) {
  const drawer = document.getElementById(`${containerId}_studioDrawer`);
  if (!drawer) return;
  const furniturePanel = drawer.querySelector('[data-drawer-panel="furnitur"]');
  const roomsPanel = drawer.querySelector('[data-drawer-panel="ruangan"]');
  if (furniturePanel) furniturePanel.innerHTML = renderStudioDrawerFurnitureHtml(containerId);
  if (roomsPanel) roomsPanel.innerHTML = renderStudioDrawerRoomsHtml(containerId);
}

function refreshOpenStudioDrawer() {
  document.querySelectorAll('.studio-drawer.is-open').forEach((drawer) => {
    const containerId = drawer.getAttribute('data-drawer-container');
    if (containerId) refreshStudioDrawerContent(containerId);
  });
}

function switchStudioDrawerTab(tab, containerId) {
  const nextTab = tab === 'ruangan' ? 'ruangan' : 'furnitur';
  studioDrawerState.tab = nextTab;
  const drawer = document.getElementById(`${containerId}_studioDrawer`);
  if (!drawer) return;
  drawer.querySelectorAll('[data-drawer-tab]').forEach((btn) => {
    const active = btn.getAttribute('data-drawer-tab') === nextTab;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  drawer.querySelectorAll('[data-drawer-panel]').forEach((panel) => {
    panel.hidden = panel.getAttribute('data-drawer-panel') !== nextTab;
  });
}

function bindStudioDrawerGlobalEvents() {
  if (window.__studioDrawerEventsBound) return;
  window.__studioDrawerEventsBound = true;
  document.addEventListener('keydown', (event) => {
    if (!studioDrawerState.open) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeStudioDrawer();
    }
  });
}

function openStudioDrawer(containerId, tab, trigger) {
  bindStudioDrawerGlobalEvents();
  if (studioDrawerState.open && studioDrawerState.containerId !== containerId) {
    closeStudioDrawer();
  }
  studioDrawerState.open = true;
  studioDrawerState.containerId = containerId;
  studioDrawerState.tab = tab === 'ruangan' ? 'ruangan' : 'furnitur';
  studioDrawerState.trigger = trigger || document.activeElement;

  refreshStudioDrawerContent(containerId);
  const drawer = document.getElementById(`${containerId}_studioDrawer`);
  const backdrop = document.getElementById(`${containerId}_drawerBackdrop`);
  if (drawer) {
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
  }
  if (backdrop) backdrop.classList.add('is-open');
  document.body.classList.add('studio-drawer-lock');
  switchStudioDrawerTab(studioDrawerState.tab, containerId);

  const closeBtn = drawer ? drawer.querySelector('.studio-drawer-close') : null;
  if (closeBtn) closeBtn.focus();
}

function closeStudioDrawer() {
  const containerId = studioDrawerState.containerId;
  if (containerId) {
    const drawer = document.getElementById(`${containerId}_studioDrawer`);
    const backdrop = document.getElementById(`${containerId}_drawerBackdrop`);
    if (drawer) {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
    }
    if (backdrop) backdrop.classList.remove('is-open');
  }
  document.body.classList.remove('studio-drawer-lock');
  studioDrawerState.open = false;

  if (studioDrawerState.trigger && document.body.contains(studioDrawerState.trigger)) {
    try { studioDrawerState.trigger.focus(); } catch (_) { }
  }
  studioDrawerState.trigger = null;
}

function applyStudioDrawerState(containerId) {
  const open = studioDrawerState.open && studioDrawerState.containerId === containerId;
  document.body.classList.toggle('studio-drawer-lock', open);
  if (open) switchStudioDrawerTab(studioDrawerState.tab, containerId);
}

function selectCustomRoomFromDrawer(roomId, containerId) {
  selectCustomRoom(roomId);
  refreshStudioDrawerContent(containerId);
  switchStudioDrawerTab('furnitur', containerId);
}

function initDenahkuRoomsForLb(lb) {
  const cfg = DENAHKU_LB_CONFIGS[lb] || DENAHKU_LB_CONFIGS[75];
  currentCustomizerLb = cfg.lb;

  // Clone rooms for floor 1 and floor 2
  const cloneFloorRooms = (rooms) => JSON.parse(JSON.stringify(rooms || [])).map((room) => ({
    ...room,
    name: shortenRoomName(room.name) || 'Ruangan'
  }));
  customRoomsByFloor = {
    1: cloneFloorRooms(cfg.floors[1].rooms),
    2: cloneFloorRooms(cfg.floors[2].rooms)
  };

  const canvasWpx = Math.round(cfg.lebar * 50);
  const canvasHpx = Math.round(cfg.panjang * 50);
  [1, 2].forEach(fl => {
    const rooms = customRoomsByFloor[fl] || [];
    canvasPxByFloor[fl] = roomsFillCanvasFootprint(rooms, canvasWpx, canvasHpx)
      ? { w: canvasWpx, h: canvasHpx }
      : layoutRoomsInFootprint(rooms, canvasWpx);
  });

  customPropertiesByFloor = { 1: [], 2: [] };
  [1, 2].forEach(fl => {
    let propIdx = 1;
    (customRoomsByFloor[fl] || []).forEach(r => {
      const rDim = getRoomPixelDimensions(r);
      const props = r.properties || [];
      props.forEach((p, pOffset) => {
        const def = findPropertyDefByName(p.name);
        const size = def ? getPropertyPixelSize(def) : { w: 38, h: 38 };
        const fitted = fitPropertySizeToRoom(size, rDim, 12);
        const propW = fitted.w;
        const propH = fitted.h;
        const offsetX = Math.min(Math.max(6, rDim.w - propW - 6), 8 + (pOffset * 36) % Math.max(1, rDim.w - propW));
        const offsetY = Math.min(Math.max(6, rDim.h - propH - 6), 10 + Math.floor((pOffset * 36) / Math.max(1, rDim.w - propW)) * 36);
        const px = Math.max(0, r.x + offsetX);
        const py = Math.max(0, r.y + offsetY);
        const pId = `prop_f${fl}_${propIdx++}`;
        p.id = pId;
        customPropertiesByFloor[fl].push({
          id: pId,
          roomId: r.id,
          floor: fl,
          name: p.name,
          icon: p.icon,
          type: p.type || (def && def.type) || 'furnitur',
          x: px,
          y: py,
          w: propW,
          h: propH
        });
      });
    });
  });

  currentCustomizerFloor = 1;
  activeCustomRoomsList = customRoomsByFloor[1];
  selectedCustomRoomId = activeCustomRoomsList.length > 0 ? activeCustomRoomsList[0].id : null;
  clampPropertiesToRooms();
}

function calculateTotalCustomArea() {
  const f1 = customRoomsByFloor[1] || [];
  const f2 = customRoomsByFloor[2] || [];
  const total = [...f1, ...f2].reduce((acc, r) => isOutdoorRoom(r) ? acc : acc + (r.w * r.l), 0);
  return parseFloat(total.toFixed(1));
}

function renderDenahkuStudio(targetContainerId, options = {}) {
  const container = document.getElementById(targetContainerId);
  if (!container) return;

  document.getElementById(`${targetContainerId}_studioDrawer`)?.remove();
  document.getElementById(`${targetContainerId}_drawerBackdrop`)?.remove();

  if (studioDrawerState.open && studioDrawerState.containerId !== targetContainerId) {
    closeStudioDrawer();
  }

  const LT_LB_ALLOWED_MAP = {
    60: [60, 75],
    63: [60, 75],
    72: [60, 75],
    80: [70, 95],
    84: [70, 95],
    88: [70, 95],
    90: [70, 95],
    93: [60, 75],
    99: [80, 110],
    100: [70, 95],
    110: [80, 110],
    125: [70, 95]
  };

  const renderUnit = options.unit || (targetContainerId === 'detailCustomDenahSec' ? currentDetailUnitObj : null);
  const isDetailSection = targetContainerId === 'detailCustomDenahSec';
  const activeLotLt = renderUnit?.lt || options.lt || currentDetailUnitObj?.lt || 63;
  const pkgMeta = getUnitPackageMeta(renderUnit || null);
  const pkgLabel = pkgMeta ? pkgMeta.tier.charAt(0).toUpperCase() + pkgMeta.tier.slice(1) : '';
  let allowedLbs = LT_LB_ALLOWED_MAP[activeLotLt] || [60, 70, 75, 80, 95, 110];
  if (pkgMeta) {
    allowedLbs = pkgMeta.isEkonomis ? pkgMeta.ecoLb : [pkgMeta.lockedLb];
  }

  let lb = options.lb || currentCustomizerLb || allowedLbs[0];
  if (!allowedLbs.includes(lb)) {
    lb = allowedLbs[0];
  }

  if (!customRoomsByFloor[1] || customRoomsByFloor[1].length === 0 || currentCustomizerLb !== lb) {
    initDenahkuRoomsForLb(lb);
  }

  const ecoLbSorted = pkgMeta && pkgMeta.ecoLb ? pkgMeta.ecoLb.slice().sort((a, b) => a - b) : [];
  const ecoLbMin = ecoLbSorted[0];
  const ecoLbMax = ecoLbSorted[ecoLbSorted.length - 1];
  const cfg = DENAHKU_LB_CONFIGS[currentCustomizerLb] || DENAHKU_LB_CONFIGS[75];
  const lotLt = activeLotLt;
  const totalArea = calculateTotalCustomArea();
  const isOverQuota = totalArea > cfg.lb;

  const SCALE = 50;
  const floorBounds = canvasPxByFloor[currentCustomizerFloor] || { w: Math.round(cfg.lebar * SCALE), h: Math.round(cfg.panjang * SCALE) };
  const canvasW = floorBounds.w;
  const canvasH = floorBounds.h;
  if (activeCustomRoomsList.length && typeof clampPropertiesToRooms === 'function') {
    clampPropertiesToRooms();
  }
  const buildingLenM = parseFloat((canvasH / SCALE).toFixed(1));
  const designedLenM = buildingLenM;
  const lotWidthM = parseFloat((canvasW / SCALE).toFixed(1));
  const canvasAreaM2 = parseFloat(((canvasW * canvasH) / (SCALE * SCALE)).toFixed(1));
  const calculatedLotLen = parseFloat((lotLt / lotWidthM).toFixed(1));
  const lotLengthM = Math.max(buildingLenM + 3.0, calculatedLotLen);
  const rearSetbackM = 1.0;
  const frontSetbackM = Math.max(2.0, parseFloat((lotLengthM - buildingLenM).toFixed(1)));
  const availableM = Math.max(0, parseFloat((lotLengthM - rearSetbackM - buildingLenM).toFixed(1)));
  const lotFrameW = canvasW + 88;
  const rearMarginPx = 36;
  const frontMarginPx = Math.max(68, Math.round(frontSetbackM * 18));
  const unitCode = options.unit?.id || currentDetailUnitObj?.id || 'Pilihan';
  const quickRoomTypes = ['office', 'laundry', 'foyer', 'balcony'];
  const quickRooms = quickRoomTypes
    .map(t => ROOM_CATALOG_PALETTE.find(item => item.type === t))
    .filter(Boolean);
  const topRulerTicks = [0, 0.25, 0.5, 0.75, 1].map(p => `${(lotWidthM * p).toFixed(1)}m`);
  const leftRulerTicks = [0, 0.25, 0.5, 0.75, 1].map(p => `${(designedLenM * p).toFixed(1)}m`);
  const rulerTopHtml = topRulerTicks.map((label, i) => {
    const style = i === 0 ? 'left:0' : (i === topRulerTicks.length - 1 ? 'right:0' : `left:${i * 25}%;transform:translateX(-50%)`);
    return `<span style="${style}">${label}</span>`;
  }).join('');
  const rulerLeftHtml = leftRulerTicks.map((label, i) => {
    const style = i === 0 ? 'top:0;transform:translate(-50%,0)' : (i === leftRulerTicks.length - 1 ? 'top:100%;transform:translate(-50%,-100%)' : `top:${i * 25}%;transform:translate(-50%,-50%)`);
    return `<span style="${style}">${label}</span>`;
  }).join('');

  studioLbLock[targetContainerId] = pkgMeta ? { lockedLb: pkgMeta.lockedLb, ecoLb: pkgMeta.ecoLb, tier: pkgMeta.tier } : null;

  const lbSectionMarkup = `
        <div class="denah-lb-grid is-locked">
          ${allowedLbs.map(size => `
            <button type="button" class="denah-lb-btn is-locked ${size === currentCustomizerLb ? 'is-active' : ''}" disabled
              title="Ukuran LB mengikuti paket kavling">
              <strong>LB ${size} m²</strong>
              <small>${size === currentCustomizerLb ? 'Aktif' : 'Terkunci'}</small>
            </button>
          `).join('')}
        </div>
        <p class="denah-lb-note is-locked">
          ${pkgMeta
      ? (pkgMeta.isEkonomis
        ? `Ukuran LB mengikuti paket Ekonomis: ${ecoLbMin} m² non-dak atau ${ecoLbMax} m² dak beton. Hubungi tim untuk perubahan paket.`
        : `Ukuran LB terkunci di ${pkgMeta.lockedLb} m² sesuai Paket ${pkgLabel}. Hubungi tim untuk perubahan paket.`)
      : `Ukuran LB mengikuti paket kavling. Hubungi tim untuk perubahan paket.`}
        </p>
      `;

  container.innerHTML = `
    <div class="denahku-studio-wrapper dcx-studio" data-container-id="${targetContainerId}">
      ${options.showClose ? `<div class="detail-customizer-close-row dcx-close-row"><button type="button" class="detail-customizer-close-btn" onclick="${options.closeFn || 'toggleDetailCustomDenah(false)'}">Tutup Kustomisasi</button></div>` : ''}

      <div class="dcx-head">
        <div class="dcx-head-top">
          <span class="dcx-eyebrow">STUDIO ARSITEKTUR</span>
          <span class="dcx-tier-badge">LB ${cfg.lb} m² · ${pkgLabel || 'Paket Kavling'}</span>
        </div>
        <h3 class="detail-sec-title dcx-title">Kustomisasi Tata Ruang Denah Rumah</h3>
        <p class="dcx-sub">Kavling ${escapeStudioHtml(unitCode)} · LT ${lotLt} m² (${lotWidthM.toFixed(1)} × ${lotLengthM.toFixed(1)} m)</p>
      </div>

      <section class="dcx-card dcx-control-card">
        <div class="dcx-card-head">
          <span class="dcx-card-eyebrow">TIPE &amp; LANTAI DENAH</span>
          <span class="dcx-ratio"><strong data-area-total>${totalArea.toFixed(1)}</strong> / ${cfg.lb} m²</span>
        </div>

        <div class="dcx-seg" role="tablist" aria-label="Pilih lantai atau denah standar">
          <button type="button" role="tab" aria-selected="${isCustomDenahStudioActive && currentCustomizerFloor === 1}" class="dcx-seg-btn ${isCustomDenahStudioActive && currentCustomizerFloor === 1 ? 'is-active' : ''}" data-mode-tab="floor1" onclick="selectDenahFloorTab(1, '${targetContainerId}')">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6"/><path d="M3 18v2M21 18v2"/><path d="M5 10V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3"/></svg>
            <span>Lantai 1</span>
          </button>
          <button type="button" role="tab" aria-selected="${isCustomDenahStudioActive && currentCustomizerFloor === 2}" class="dcx-seg-btn ${isCustomDenahStudioActive && currentCustomizerFloor === 2 ? 'is-active' : ''}" data-mode-tab="floor2" onclick="selectDenahFloorTab(2, '${targetContainerId}')">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/></svg>
            <span>Lantai 2</span>
          </button>
          <button type="button" role="tab" aria-selected="${!isCustomDenahStudioActive}" class="dcx-seg-btn ${!isCustomDenahStudioActive ? 'is-active' : ''}" data-mode-tab="standar" onclick="toggleDenahStudioMode(false, '${targetContainerId}')">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
            <span>Standar</span>
          </button>
        </div>

        <div class="dcx-chip-row">
          <span class="dcx-chip is-gold">
            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></svg>
            ${availableM.toFixed(1)} m tersedia
          </span>
          <span class="dcx-chip">
            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h16M4 20V4"/><path d="M8 8h8M8 12h5"/></svg>
            Kanvas ${lotWidthM.toFixed(1)} × ${designedLenM.toFixed(1)} m
          </span>
          <span class="dcx-chip is-green">
            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6l8-3z"/></svg>
            Fasad Tetap
          </span>
          <span class="dcx-chip">
            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>
            Ukuran furnitur standar
          </span>
        </div>

        <div class="dcx-action-row">
          <button type="button" class="dcx-action-btn is-green" onclick="openStudioDrawer('${targetContainerId}', 'ruangan', this)">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            <span>Tambah Ruangan</span>
          </button>
          <button type="button" class="dcx-action-btn is-gold" onclick="openStudioDrawer('${targetContainerId}', 'furnitur', this)">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            <span>Tambah Furnitur</span>
          </button>
        </div>

        <div class="dcx-picker ${studioRoomPickerOpen ? '' : 'is-collapsed'}" id="${targetContainerId}_roomPicker">
          <div class="dcx-picker-head">
            <span>PILIH / SERET RUANGAN KE DENAH</span>
            <button type="button" class="dcx-picker-toggle" onclick="toggleStudioRoomPicker('${targetContainerId}', this)" aria-expanded="${studioRoomPickerOpen}">${studioRoomPickerOpen ? 'Tutup' : 'Buka'}</button>
          </div>
          <div class="dcx-picker-grid">
            ${quickRooms.map(item => `
              <button type="button" class="dcx-picker-btn"
                data-room-palette-type="${item.type}"
                data-palette-container="${targetContainerId}"
                draggable="true"
                ondragstart="onRoomPaletteDragStart(event, '${item.type}', '${targetContainerId}')"
                ondragend="onRoomPaletteDragEnd(event)"
                onclick="addRoomFromPalette('${item.type}', '${targetContainerId}')"
                title="Tarik ke denah atau klik untuk memasang ${escapeStudioHtml(item.name)}">+ ${escapeStudioHtml(item.name)} (${(item.w * item.l).toFixed(1)} m²)</button>
            `).join('')}
          </div>
        </div>

        <details class="dcx-lb-details">
          <summary>UKURAN LB &amp; PAKET KAVLING</summary>
          <div class="denah-lb-section">
            <div class="denah-lb-header">
              <span class="denah-lb-eyebrow">${pkgMeta ? (pkgMeta.isEkonomis ? 'PILIH LB · EKONOMIS' : `LB · ${pkgLabel.toUpperCase()}`) : 'PILIH UKURAN LB'}</span>
              <span class="denah-lb-fit-hint">Kavling ${escapeStudioHtml(unitCode)} · LT ${lotLt} m²</span>
            </div>
            <div class="denah-lb-body ${pkgMeta ? 'has-note' : ''}">
              ${lbSectionMarkup}
            </div>
          </div>
        </details>
      </section>

      <!-- View 1: Standard Blueprint Render -->
      <div id="${targetContainerId}_denahStandardView" class="dcx-card dcx-standard-card" style="display: ${!isCustomDenahStudioActive ? 'flex' : 'none'};">
        <div class="standard-denah-img-wrap" style="position:relative; border-radius:10px; overflow:hidden; border:1px solid rgba(17,51,42,0.15); background:#15221b; text-align:center;">
          <img src="${cfg.blueprintImg}" alt="Denah Arsitek ${cfg.title}" style="width:100%; max-height:420px; object-fit:contain; display:block; margin:0 auto;" />
          <div style="position:absolute; bottom:10px; right:12px; background:rgba(17,51,42,0.85); color:#dfb96d; padding:4px 8px; border-radius:4px; font-size:10px; font-weight:700;">
            ${cfg.title} · 2 Lantai
          </div>
        </div>

        <div class="denah-architect-nb">NB: DENAH BISA DI KUSTOMISASI SESUAI PERMINTAAN KONSUMEN</div>

        <div class="denah-room-breakdown-list" style="margin-top:12px; display:grid; grid-template-columns:repeat(2, 1fr); gap:6px;">
          ${cfg.specs.map(s => `
            <div class="spec-pill" style="background:#f2f6f4; padding:8px 10px; border-radius:6px; font-size:11px;">
              <strong style="display:block; color:#11332a;">${s.name}</strong>
              <span style="color:#6a7c71;">${s.dim}</span>
            </div>
          `).join('')}
        </div>

        <button type="button" class="btn-primary-forest" onclick="toggleDenahStudioMode(true, '${targetContainerId}')"
          style="width:100%; min-height:44px; margin-top:14px; display:flex; align-items:center; justify-content:center; gap:8px;">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
          <span>Buka Studio Kustomisasi Tata Ruang (Drag &amp; Drop)</span>
        </button>
      </div>

      <!-- View 2: Drag & Drop Interactive Canvas (Denahku Style) -->
      <div id="${targetContainerId}_denahStudioView" class="dcx-studio-view" style="display: ${isCustomDenahStudioActive ? 'flex' : 'none'};">
        <section class="dcx-card dcx-blueprint-card">
          <div class="dcx-bp-head">
            <div class="dcx-bp-title-wrap">
              <span class="dcx-card-eyebrow">BLUEPRINT SKALA 1:20</span>
              <div class="dcx-bp-area"><strong><span data-area-total>${totalArea.toFixed(1)}</span> m²</strong><span>/ LB ${cfg.lb} m² maksimal</span></div>
            </div>
            <div class="dcx-zoom-ctrl" role="group" aria-label="Kontrol zoom denah">
              <button type="button" class="dcx-zoom-btn" onclick="adjustDenahZoom(-0.1, '${targetContainerId}')" aria-label="Perkecil denah">−</button>
              <span class="dcx-zoom-val" id="${targetContainerId}_zoomReadout">100%</span>
              <button type="button" class="dcx-zoom-btn" onclick="adjustDenahZoom(0.1, '${targetContainerId}')" aria-label="Perbesar denah">+</button>
            </div>
            <button type="button" class="dcx-reset-btn" onclick="resetDenahZoom('${targetContainerId}')" title="Sesuaikan skala ke layar" aria-label="Reset zoom denah">
              <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/></svg>
            </button>
          </div>

          <div class="dcx-selected-chip"><span class="dcx-selected-chip-text">${escapeStudioHtml(getStudioSelectionChipHtml())}</span></div>

          <div class="canvas-scroll-viewport" style="width: 100%; overflow-x: auto; padding: 4px 0 14px; display: flex; justify-content: center; -webkit-overflow-scrolling: touch;">
            <!-- Scaled Lot Land Perimeter Frame (Batas Kavling & Sempadan Lahan) -->
            <div class="lot-perimeter-frame" style="width: ${lotFrameW}px; min-width: ${lotFrameW}px; margin: 0 auto;">
              <!-- Header Bar: Lot Area & Architectural Scale -->
              <div class="lot-scale-header-bar">
                <div class="lsh-left">
                  <span class="lsh-badge">KAVLING ${escapeStudioHtml(unitCode)}</span>
                  <span class="lsh-dim">LT ${lotLt} m² · Bangunan ${lotWidthM.toFixed(1)}m × ${designedLenM.toFixed(1)}m</span>
                </div>
                <div class="lsh-right">
                  <span class="lsh-scale-tag">SKALA 1:20 (50px = 1.0 M)</span>
                  <div class="studio-toolbar">
                    <button type="button" class="studio-hist-btn studio-undo-btn" onclick="undoFurnitureAction()" title="Batalkan (Ctrl+Z)" aria-label="Batalkan perubahan furnitur" ${getFloorFurnitureHistory().undo.length === 0 ? 'disabled' : ''}>↶</button>
                    <button type="button" class="studio-hist-btn studio-redo-btn" onclick="redoFurnitureAction()" title="Ulangi (Ctrl+Y)" aria-label="Ulangi perubahan furnitur" ${getFloorFurnitureHistory().redo.length === 0 ? 'disabled' : ''}>↷</button>
                    <button type="button" class="studio-menu-btn" onclick="openStudioDrawer('${targetContainerId}', 'furnitur', this)"
                      aria-label="Buka menu furnitur dan ruangan"
                      aria-haspopup="dialog" aria-controls="${targetContainerId}_studioDrawer">
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>
                      <span>Menu</span>
                    </button>
                  </div>
                </div>
              </div>

              <div class="studio-telemetry-bar" id="${targetContainerId}_telemetryBar">
                <span class="stb-coords" id="${targetContainerId}_mouseCoords">Mouse: 0 mm, 0 mm</span>
                <span class="stb-zoom" id="${targetContainerId}_zoomReadoutLegacy">Zoom: 100%</span>
              </div>

              <div class="dcx-ruler-top" aria-hidden="true">${rulerTopHtml}</div>

              <!-- Rear Setback Zone (Sisa Lahan Belakang / Taman Resapan Air) -->
              <div class="lot-setback-strip rear" style="height: ${rearMarginPx}px;">
                <span class="lss-marker">SISA LAHAN BELAKANG / RESAPAN HIJAU (${rearSetbackM.toFixed(1)}m)</span>
              </div>

              <!-- Building Footprint Canvas with Left & Right Boundary Walls -->
              <div class="lot-canvas-middle-row" style="display: flex; align-items: stretch; justify-content: center;">
                <div class="lot-boundary-wall left" title="Batas Kavling Sisi Kiri">
                  <div class="dcx-ruler-left" aria-hidden="true">${rulerLeftHtml}</div>
                  <span class="lbw-label">BATAS KAVLING</span>
                </div>

                <!-- The Interactive Customizer Canvas -->
                <div class="custom-land-canvas" id="${targetContainerId}_customLandCanvas"
                     onmousemove="updateStudioMouseCoords(event, '${targetContainerId}')"
                     ondragover="onCanvasPropertyDragOver(event, '${targetContainerId}')"
                     ondragleave="onCanvasPropertyDragLeave(event)"
                     ondrop="onCanvasPropertyDrop(event, '${targetContainerId}')"
                     style="width: ${canvasW}px; min-width: ${canvasW}px; height: ${canvasH}px; min-height: ${canvasH}px; position: relative;">
                  <svg class="canvas-house-bg" viewBox="0 0 ${canvasW} ${canvasH}" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                    <rect class="chb-wall" x="4" y="4" width="${canvasW - 8}" height="${canvasH - 8}" rx="2" />
                    <polygon class="chb-roof" points="4,${(canvasH * 0.16).toFixed(1)} ${(canvasW / 2).toFixed(1)},2 ${(canvasW - 4).toFixed(1)},${(canvasH * 0.16).toFixed(1)}" />
                    <rect class="chb-window" x="${(canvasW * 0.25 - 30).toFixed(1)}" y="${canvasH - 81}" width="60" height="75" rx="2" />
                    <rect class="chb-window" x="${(canvasW * 0.75 - 30).toFixed(1)}" y="${canvasH - 81}" width="60" height="75" rx="2" />
                    <rect class="chb-door" x="${(canvasW / 2 - 25).toFixed(1)}" y="${canvasH - 111}" width="50" height="105" rx="3" />
                  </svg>
                  <span class="canvas-dimension-tag top">LEBAR BANGUNAN: ${cfg.lebar.toFixed(1)} METER</span>
                  <span class="canvas-dimension-tag left">PANJANG: ${designedLenM.toFixed(1)} METER</span>

                  <!-- Placed Room Items Rendered Dynamically -->
                  <div id="${targetContainerId}_placedRoomsWrapper" class="placed-rooms-wrapper">
                    ${renderPlacedRoomsHtml()}
                  </div>

                  <!-- Placed Property / Furniture Items (Independent Draggable & Droppable) -->
                  <div id="${targetContainerId}_placedPropertiesWrapper" class="placed-properties-wrapper">
                    ${renderPlacedPropertiesHtml()}
                  </div>

                  <div class="canvas-road-indicator">
                    <span>${currentCustomizerFloor === 1 ? 'ROW JALAN KAWASAN KLASTER' : 'TAMPAK FASAD DEPAN LANTAI 2'}</span>
                  </div>
                </div>

                <div class="lot-boundary-wall right" title="Batas Kavling Sisi Kanan">
                  <span class="lbw-label">BATAS KAVLING</span>
                </div>
              </div>

              <!-- Front Setback Zone (GSB, Carport & Halaman Depan) -->
              <div class="lot-setback-strip front" style="height: ${frontMarginPx}px;">
                <span class="lss-marker">GARIS SEMPADAN BANGUNAN (GSB) &amp; HALAMAN DEPAN (${frontSetbackM.toFixed(1)}m)</span>
                <span class="lss-sub">Area Carport &amp; Taman Terbuka Hijau</span>
              </div>

              <!-- Cluster Road Indicator Curb -->
              <div class="lot-road-curb">
                <div class="lrc-curb-strip"></div>
                <span class="lrc-label"> ROW JALAN KAWASAN KLASTER NAGOYA / TOKYO (LEBAR 7.0 - 10.0 METER)</span>
              </div>

              <div class="dcx-minimap" aria-hidden="true">
                <div class="dcx-minimap-inner">${renderStudioMinimapRoomsHtml()}</div>
              </div>
            </div>
          </div>

          <p class="dcx-bp-caption">Seret &amp; lepas ruangan atau furnitur untuk atur posisi · Skala 1:20 (1 grid = 1.0 m)</p>
        </section>

        <aside class="studio-prop-panel" id="${targetContainerId}_propInspectorPanel" aria-label="Panel Properti Furnitur">
          ${renderFurniturePropertyPanelHtml(targetContainerId)}
        </aside>

        <div class="denah-architect-nb">NB: DENAH BISA DI KUSTOMISASI SESUAI PERMINTAAN KONSUMEN · SKALA 1:20 (1 GRID = 1.0 METER)</div>

        <!-- Real-Time Total Summary Bar (denahku.com style) -->
        <div class="custom-denah-summary-bar">
          <div class="cdsb-col">
            <span class="cdsb-lbl">Total Luas Ruangan Terpasang (2 Lantai):</span>
            <strong class="cdsb-val">${totalArea.toFixed(1)} m² / LB ${cfg.lb} m²</strong>
          </div>
          <div class="cdsb-col" style="text-align:right;">
            <span class="cdsb-lbl">Status Tata Ruang:</span>
            <strong class="cdsb-status-badge ${isOverQuota ? 'status-over' : 'status-ok'}">
              ${isOverQuota ? 'Melebihi Batas LB' : 'Dalam Batas LB'}
            </strong>
          </div>
        </div>

        <div class="custom-save-error" id="${targetContainerId}_saveError" role="alert" hidden></div>

        <button type="button" class="btn-primary-forest btn-save-custom-layout" onclick="saveCustomRoomLayout('${targetContainerId}')">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
          <span>Simpan Desain Ruangan Ini</span>
        </button>
      </div>

      ${renderStudioDrawerMarkup(targetContainerId)}
    </div>
  `;

  const drawerOverlay = document.getElementById(`${targetContainerId}_studioDrawer`);
  const backdropOverlay = document.getElementById(`${targetContainerId}_drawerBackdrop`);
  if (backdropOverlay) document.body.appendChild(backdropOverlay);
  if (drawerOverlay) document.body.appendChild(drawerOverlay);

  initCanvasDragHandlers(targetContainerId);
  fitDenahCanvasToViewport(targetContainerId);
  applyStudioDrawerState(targetContainerId);
  requestAnimationFrame(() => fitDenahCanvasToViewport(targetContainerId));
}

function switchDenahkuBuildingSize(targetLb, containerId) {
  const lock = studioLbLock[containerId];
  if (lock) {
    const locked = !!lock.lockedLb;
    const allowed = locked ? [lock.lockedLb] : (lock.ecoLb || []);
    if (!allowed.includes(targetLb)) {
      const name = lock.tier.charAt(0).toUpperCase() + lock.tier.slice(1);
      showAppToast(locked
        ? `Luas bangunan Paket ${name} terkunci di ${lock.lockedLb} m².`
        : `Opsi LB ${targetLb} m² tidak tersedia untuk Paket ${name}.`);
      return;
    }
  }

  initDenahkuRoomsForLb(targetLb);
  renderDenahkuStudio(containerId, { lb: targetLb });

  // Update specs and price in room 4 if applicable
  const areaEl = document.getElementById('specArea');
  if (areaEl) areaEl.textContent = `${targetLb} m²`;

  showAppToast(`Tipe Bangunan LB ${targetLb} m² aktif! Tata letak disesuaikan.`, 2200);
}

function switchDenahkuFloor(floorNum, containerId = 'detailCustomDenahSec') {
  currentCustomizerFloor = floorNum;
  activeCustomRoomsList = customRoomsByFloor[floorNum] || [];
  selectedCustomRoomId = activeCustomRoomsList.length > 0 ? activeCustomRoomsList[0].id : null;

  renderDenahkuStudio(containerId, { lb: currentCustomizerLb });
}

function selectDenahFloorTab(floorNum, containerId) {
  if (!isCustomDenahStudioActive) isCustomDenahStudioActive = true;
  switchDenahkuFloor(floorNum, containerId);
}

function toggleStudioRoomPicker(containerId, btn) {
  const picker = document.getElementById(`${containerId}_roomPicker`);
  if (!picker) return;
  studioRoomPickerOpen = !studioRoomPickerOpen;
  picker.classList.toggle('is-collapsed', !studioRoomPickerOpen);
  if (btn) {
    btn.textContent = studioRoomPickerOpen ? 'Tutup' : 'Buka';
    btn.setAttribute('aria-expanded', String(studioRoomPickerOpen));
  }
}

function toggleDenahStudioMode(enableStudio, containerId) {
  isCustomDenahStudioActive = enableStudio;
  if (!enableStudio && studioDrawerState.open) closeStudioDrawer();
  const stdView = document.getElementById(`${containerId}_denahStandardView`);
  const stdStudio = document.getElementById(`${containerId}_denahStudioView`);
  if (stdView) stdView.style.display = enableStudio ? 'none' : 'flex';
  if (stdStudio) stdStudio.style.display = enableStudio ? 'flex' : 'none';
  if (enableStudio) requestAnimationFrame(() => fitDenahCanvasToViewport(containerId));

  document.querySelectorAll(`#${containerId} [data-mode-tab]`).forEach((btn) => {
    const key = btn.getAttribute('data-mode-tab');
    const active = enableStudio ? key === `floor${currentCustomizerFloor}` : key === 'standar';
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  document.querySelectorAll(`#${containerId} .denah-mode-btn`).forEach((btn, idx) => {
    btn.classList.toggle('is-active', (idx === 1 && enableStudio) || (idx === 0 && !enableStudio));
  });
}

const ROOM_TYPE_ICONS = {
  master_bed: '<path d="M3 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6"/><path d="M3 18v2M21 18v2"/><path d="M5 10V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3"/><path d="M7 10V8h4v2"/>',
  living: '<path d="M4 11V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3"/><path d="M3 11a2 2 0 0 1 2 2v3h14v-3a2 2 0 0 1 4 0v5H3v-5a2 2 0 0 1 0-2z"/><path d="M6 16v2M18 16v2"/>',
  kitchen: '<path d="M5 3v7a3 3 0 0 0 6 0V3M8 3v18"/><path d="M17 3c-1.8 1.6-2.5 4-2.5 6.5 0 1.6.9 2.5 2.5 2.5s2.5-.9 2.5-2.5C19.5 7 18.8 4.6 17 3z"/><path d="M17 12v9"/>',
  bathroom: '<path d="M5 12h14v3a5 5 0 0 1-5 5h-4a5 5 0 0 1-5-5v-3z"/><path d="M7 12V6a2 2 0 0 1 4 0v1"/><path d="M5 20l-1 2M19 20l1 2"/><path d="M9 4h1"/>',
  carport: '<path d="M4 16l1.6-5.2A2 2 0 0 1 7.5 9.5h9a2 2 0 0 1 1.9 1.3L20 16"/><path d="M3 16h18v4H3z"/><circle cx="7" cy="18" r="1"/><circle cx="17" cy="18" r="1"/>',
  garden: '<path d="M12 21v-8"/><path d="M12 13c0-4 2.5-7 7-8 0 4.5-2.5 7.5-7 8z"/><path d="M12 15c0-3.5-2-6-6-7 0 3.8 2 6.5 6 7z"/>',
  terrace: '<circle cx="12" cy="8" r="3"/><path d="M12 2v2M12 12v2M4 8h2M18 8h2M6.3 2.3l1.4 1.4M16.3 4.4l1.4-1.4"/><path d="M4 18h16M6 18v3M18 18v3M8 14h8"/>',
  office: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  stairs: '<path d="M4 20h4v-4h4v-4h4V8h4V4"/>',
  laundry: '<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="13" r="4"/><path d="M8 7h.01M11 7h.01"/>',
  default: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>'
};

function getRoomTypeIconSvg(roomType) {
  const icon = ROOM_TYPE_ICONS[roomType] || ROOM_TYPE_ICONS.default;
  return `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${icon}</svg>`;
}

function renderPlacedRoomsHtml() {
  const rooms = activeCustomRoomsList || [];
  const SCALE = 50;
  return rooms.map((room) => {
    const isSelected = (room.id === selectedCustomRoomId);
    const pixelW = Math.max(1, Math.round(room.w * SCALE));
    const pixelH = Math.max(1, Math.round(room.l * SCALE));
    const area = (room.w * room.l).toFixed(1);
    const props = room.properties || [];
    const roomType = resolveRoomDisplayType(room);
    const isTiny = pixelW < 86 || pixelH < 78;

    return `
      <div class="canvas-room-item ${isSelected ? 'is-selected' : ''} ${isTiny ? 'is-tiny' : ''}"
           data-room-id="${room.id}"
           data-room-type="${roomType}"
           style="left: ${room.x}px; top: ${room.y}px; width: ${pixelW}px; height: ${pixelH}px;"
           onclick="selectCustomRoom('${room.id}', event)">
        <!-- 4-Edge Architectural Metric Labels (denahku.com style) -->
        <span class="cri-edge-dim dim-top">${room.w.toFixed(1)}</span>
        <span class="cri-edge-dim dim-bottom">${room.w.toFixed(1)}</span>
        <span class="cri-edge-dim dim-left">${room.l.toFixed(1)}</span>
        <span class="cri-edge-dim dim-right">${room.l.toFixed(1)}</span>

        <div class="cri-header">
          <span class="cri-icon" aria-hidden="true">${getRoomTypeIconSvg(roomType)}</span>
          <span class="cri-title" title="${escapeStudioHtml(room.name)}">${escapeStudioHtml(room.name)}</span>
        </div>

        <!-- Placed Room Furniture / Properties Row -->
        ${props.some(p => p.icon) ? `
        <div class="cri-properties-row">
          ${props.filter(p => p.icon).map(p => `<span class="cri-prop-chip" title="${p.name}">${p.icon}</span>`).join('')}
        </div>` : ''}

        <div class="cri-footer">
          <span class="cri-area-tag">${area} m²</span>
          <button type="button" class="cri-del-btn" onclick="deleteCustomRoom('${room.id}', event)" title="Hapus Ruangan" aria-label="Hapus ruangan ${escapeStudioHtml(room.name)}">
            <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>

        <!-- Interactive Resize Handles for Direct Canvas Adjustment (8 Directions) -->
        <div class="cri-resize-handle handle-n" data-action="resize-n" title="Ubah sisi atas (Utara)"></div>
        <div class="cri-resize-handle handle-s" data-action="resize-s" title="Ubah sisi bawah (Selatan)"></div>
        <div class="cri-resize-handle handle-w" data-action="resize-w" title="Ubah sisi kiri (Barat)"></div>
        <div class="cri-resize-handle handle-e" data-action="resize-e" title="Ubah sisi kanan (Timur)"></div>
        <div class="cri-resize-handle handle-nw" data-action="resize-nw" title="Ubah sudut kiri-atas"></div>
        <div class="cri-resize-handle handle-ne" data-action="resize-ne" title="Ubah sudut kanan-atas"></div>
        <div class="cri-resize-handle handle-sw" data-action="resize-sw" title="Ubah sudut kiri-bawah"></div>
        <div class="cri-resize-handle handle-se" data-action="resize-se" title="Ubah sudut kanan-bawah"></div>
      </div>
    `;
  }).join('');
}

function renderRoomInspectorHtml(containerId = 'room4DenahkuStudioContainer') {
  const room = activeCustomRoomsList.find(r => r.id === selectedCustomRoomId) || activeCustomRoomsList[0];
  if (!room) {
    return `<p style="font-size:11px; color:#6a7c71; margin:0;">Pilih ruangan pada kanvas di atas untuk mengubah ukuran, memutar orientasi, atau menambah furnitur.</p>`;
  }

  const props = room.properties || [];

  return `
    <div class="rib-header">
      <span class="rib-title">PENGATURAN RUANGAN TERPILIH (LT. ${currentCustomizerFloor}):</span>
      <span style="font-size:10px; color:#2d6a4f; font-weight:700;">${(room.w * room.l).toFixed(1)} m²</span>
    </div>

    <!-- 4-Side Room Stepper Controls (Utara, Selatan, Barat, Timur) -->
    <div class="rib-side-steppers-container">
      <div class="rib-side-steppers-title">
        <span>UBAH UKURAN PER SISI (4 ARAH):</span>
        <span style="font-size:8.5px; color:#2d6a4f; font-weight:700;">± 0.5 m / klik</span>
      </div>
      <div class="rib-side-steppers-grid">
        <div class="rib-side-card">
          <div class="rib-side-info">
            <span class="rib-side-name"> Sisi Atas (Utara)</span>
            <span class="rib-side-sub">Panjang ke atas</span>
          </div>
          <div class="rib-side-btns">
            <button type="button" class="rib-side-btn" onclick="stepRoomSideDimension('${room.id}', 'north', -0.5, '${containerId}')" title="Kurangi panjang dari atas">−</button>
            <button type="button" class="rib-side-btn" onclick="stepRoomSideDimension('${room.id}', 'north', 0.5, '${containerId}')" title="Tambah panjang ke atas">+</button>
          </div>
        </div>
        <div class="rib-side-card">
          <div class="rib-side-info">
            <span class="rib-side-name"> Sisi Bawah (Selatan)</span>
            <span class="rib-side-sub">Panjang ke bawah</span>
          </div>
          <div class="rib-side-btns">
            <button type="button" class="rib-side-btn" onclick="stepRoomSideDimension('${room.id}', 'south', -0.5, '${containerId}')" title="Kurangi panjang dari bawah">−</button>
            <button type="button" class="rib-side-btn" onclick="stepRoomSideDimension('${room.id}', 'south', 0.5, '${containerId}')" title="Tambah panjang ke bawah">+</button>
          </div>
        </div>
        <div class="rib-side-card">
          <div class="rib-side-info">
            <span class="rib-side-name"> Sisi Kiri (Barat)</span>
            <span class="rib-side-sub">Lebar ke kiri</span>
          </div>
          <div class="rib-side-btns">
            <button type="button" class="rib-side-btn" onclick="stepRoomSideDimension('${room.id}', 'west', -0.5, '${containerId}')" title="Kurangi lebar dari kiri">−</button>
            <button type="button" class="rib-side-btn" onclick="stepRoomSideDimension('${room.id}', 'west', 0.5, '${containerId}')" title="Tambah lebar ke kiri">+</button>
          </div>
        </div>
        <div class="rib-side-card">
          <div class="rib-side-info">
            <span class="rib-side-name"> Sisi Kanan (Timur)</span>
            <span class="rib-side-sub">Lebar ke kanan</span>
          </div>
          <div class="rib-side-btns">
            <button type="button" class="rib-side-btn" onclick="stepRoomSideDimension('${room.id}', 'east', -0.5, '${containerId}')" title="Kurangi lebar dari kanan">−</button>
            <button type="button" class="rib-side-btn" onclick="stepRoomSideDimension('${room.id}', 'east', 0.5, '${containerId}')" title="Tambah lebar ke kanan">+</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Stepper Controls for Overall Width and Length -->
    <div class="rib-steppers-grid">
      <div class="rib-stepper-item">
        <span class="rib-stepper-label">Total Lebar:</span>
        <div class="rib-stepper-ctrls">
          <button type="button" class="rib-step-btn" onclick="stepRoomDimension('${room.id}', 'w', -0.5, '${containerId}')">−</button>
          <span class="rib-step-val">${room.w.toFixed(1)} m</span>
          <button type="button" class="rib-step-btn" onclick="stepRoomDimension('${room.id}', 'w', 0.5, '${containerId}')">+</button>
        </div>
      </div>
      <div class="rib-stepper-item">
        <span class="rib-stepper-label">Total Panjang:</span>
        <div class="rib-stepper-ctrls">
          <button type="button" class="rib-step-btn" onclick="stepRoomDimension('${room.id}', 'l', -0.5, '${containerId}')">−</button>
          <span class="rib-step-val">${room.l.toFixed(1)} m</span>
          <button type="button" class="rib-step-btn" onclick="stepRoomDimension('${room.id}', 'l', 0.5, '${containerId}')">+</button>
        </div>
      </div>
    </div>

    <!-- 90 Degree Rotation Control (denahku.com style) -->
    <button type="button" class="rib-rotate-btn" onclick="rotateCustomRoom('${room.id}', '${containerId}')">
      <span>Putar Orientasi Ruangan (Rotasi 90°)</span>
    </button>

    <!-- Furniture & Property Placement Section (denahku.com style) -->
    <div class="rib-properties-section">
      <div class="rib-prop-header">
        <span class="rib-prop-title">FURNITUR &amp; PROPERTI RUANGAN:</span>
        <span class="rib-prop-count">${props.length} Terpasang</span>
      </div>
      
      <div class="rib-active-props-list">
        ${props.length > 0 ? props.map((p, idx) => `
          <span class="rib-prop-tag">
            ${p.icon ? `<span>${p.icon}</span>` : ''}
            <span>${p.name.split(' (')[0]}</span>
            <button type="button" class="rpt-del-btn" onclick="removeRoomProperty('${room.id}', ${idx}, '${containerId}')" title="Hapus">×</button>
          </span>
        `).join('') : '<span class="rib-prop-empty">Belum ada furnitur terpasang. Buka menu Furnitur untuk menambah.</span>'}
      </div>

      <div class="rib-prop-actions">
        <button type="button" class="rib-open-drawer-btn" onclick="openStudioDrawer('${containerId}', 'furnitur', this)">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>
          <span>Tambah Furnitur</span>
        </button>
        <button type="button" class="rib-open-drawer-btn is-secondary" onclick="openStudioDrawer('${containerId}', 'ruangan', this)">
          <span>Kelola Ruangan</span>
        </button>
      </div>
    </div>
  `;
}

function rotateCustomRoom(roomId, containerId) {
  const room = activeCustomRoomsList.find(r => r.id === roomId);
  if (!room) return;

  const snapshot = captureRoomSnapshot();
  const tempW = room.w;
  room.w = room.l;
  room.l = tempW;

  const bounds = canvasPxByFloor[currentCustomizerFloor] || { w: 300, h: 525 };
  const dim = getRoomPixelDimensions(room);
  const blocked = checkRoomsCollision(room.id, room.x, room.y, dim.w, dim.h)
    || room.x < 0 || room.y < 0
    || room.x + dim.w > bounds.w + 1 || room.y + dim.h > bounds.h + 1;

  if (blocked) {
    restoreRoomSnapshot(snapshot);
    showAppToast('Rotasi tidak dapat diterapkan: ruangan akan bertumpuk atau keluar kanvas.', 2400);
  }

  clampPropertiesToRooms();
  document.querySelectorAll('.placed-rooms-wrapper, #placedRoomsWrapper').forEach(el => {
    el.innerHTML = renderPlacedRoomsHtml();
  });
  document.querySelectorAll('.room-inspector-box').forEach(el => {
    el.innerHTML = renderRoomInspectorHtml(containerId);
  });
  refreshOpenStudioDrawer();

  if (!blocked) {
    const toast = document.getElementById('appToast');
    if (toast) {
      toast.textContent = `Orientasi "${room.name}" diputar 90° (${room.w} × ${room.l}m)`;
      toast.classList.add('is-show');
      setTimeout(() => toast.classList.remove('is-show'), 1800);
    }
  }
}

function selectCustomRoom(roomId, event) {
  if (event) event.stopPropagation();
  selectedCustomRoomId = roomId;

  document.querySelectorAll('.canvas-room-item').forEach(el => {
    el.classList.toggle('is-selected', el.getAttribute('data-room-id') === roomId);
  });

  document.querySelectorAll('.room-inspector-box').forEach(insp => {
    insp.innerHTML = renderRoomInspectorHtml(resolveStudioContainerId(insp));
  });
  refreshStudioSelectionChips();
  refreshOpenStudioDrawer();
}

function getRoomPixelDimensions(room) {
  const SCALE = 50;
  const pixelW = Math.max(1, Math.round(room.w * SCALE));
  const pixelH = Math.max(1, Math.round(room.l * SCALE));
  return { w: pixelW, h: pixelH };
}

function checkRoomsCollision(testId, testX, testY, testW, testH) {
  for (const r of activeCustomRoomsList) {
    if (r.id === testId) continue;
    const rDim = getRoomPixelDimensions(r);
    const rX = r.x;
    const rY = r.y;
    const rW = rDim.w;
    const rH = rDim.h;

    // Strict AABB intersection test with 1px buffer to allow touching borders without collision
    const isOverlapping = (
      testX < rX + rW - 1 &&
      testX + testW > rX + 1 &&
      testY < rY + rH - 1 &&
      testY + testH > rY + 1
    );

    if (isOverlapping) {
      return r;
    }
  }
  return null;
}

function rerenderRoomsAndInspector(containerId) {
  clampPropertiesToRooms();
  document.querySelectorAll('.placed-rooms-wrapper, #placedRoomsWrapper').forEach(el => {
    el.innerHTML = renderPlacedRoomsHtml();
  });
  document.querySelectorAll('.room-inspector-box').forEach(el => {
    el.innerHTML = renderRoomInspectorHtml(containerId);
  });
  refreshStudioMinimaps();
  refreshOpenStudioDrawer();
}

// Shared-wall resizing: the dragged edge also moves the flush neighbour, so no gap can open between rooms.
function getRoomEdgeNeighbors(room, side) {
  const dim = getRoomPixelDimensions(room);
  const EPS = 1;
  const neighbors = [];
  activeCustomRoomsList.forEach((other) => {
    if (other.id === room.id) return;
    const d = getRoomPixelDimensions(other);
    if (side === 'east' || side === 'west') {
      const overlapY = room.y < other.y + d.h - EPS && room.y + dim.h > other.y + EPS;
      if (!overlapY) return;
      const flush = side === 'east'
        ? Math.abs(other.x - (room.x + dim.w)) <= EPS
        : Math.abs(other.x + d.w - room.x) <= EPS;
      if (flush) neighbors.push({ room: other, dim: d });
    } else {
      const overlapX = room.x < other.x + d.w - EPS && room.x + dim.w > other.x + EPS;
      if (!overlapX) return;
      const flush = side === 'south'
        ? Math.abs(other.y - (room.y + dim.h)) <= EPS
        : Math.abs(other.y + d.h - room.y) <= EPS;
      if (flush) neighbors.push({ room: other, dim: d });
    }
  });
  return neighbors;
}

function applyRoomEdgeResize(room, side, proposedEdgePx) {
  const SCALE = 50;
  const MIN_ROOM_PX = 24;
  const bounds = canvasPxByFloor[currentCustomizerFloor] || { w: 300, h: 525 };
  const dim = getRoomPixelDimensions(room);
  const horizontal = side === 'east' || side === 'west';
  const forward = side === 'east' || side === 'south';
  const origin = horizontal ? room.x : room.y;
  const far = origin + (horizontal ? dim.w : dim.h);
  const currentEdge = forward ? far : origin;
  const axisMax = horizontal ? bounds.w : bounds.h;
  const neighbors = getRoomEdgeNeighbors(room, side);

  let target = Math.round(proposedEdgePx);
  const growing = forward ? target > currentEdge : target < currentEdge;
  const SNAP_PX = 14;

  if (!neighbors.length) {
    let limitMin = 0;
    let limitMax = axisMax;
    activeCustomRoomsList.forEach((other) => {
      if (other.id === room.id) return;
      const d = getRoomPixelDimensions(other);
      const perpOverlap = horizontal
        ? (room.y < other.y + d.h - 1 && room.y + dim.h > other.y + 1)
        : (room.x < other.x + d.w - 1 && room.x + dim.w > other.x + 1);
      if (!perpOverlap) return;
      if (horizontal) {
        if (other.x >= far - 1) limitMax = Math.min(limitMax, other.x);
        if (other.x + d.w <= origin + 1) limitMin = Math.max(limitMin, other.x + d.w);
      } else {
        if (other.y >= far - 1) limitMax = Math.min(limitMax, other.y);
        if (other.y + d.h <= origin + 1) limitMin = Math.max(limitMin, other.y + d.h);
      }
    });
    target = Math.max(limitMin, Math.min(limitMax, target));
    if (forward && limitMax < axisMax && Math.abs(limitMax - target) <= SNAP_PX) target = limitMax;
    if (!forward && limitMin > 0 && Math.abs(target - limitMin) <= SNAP_PX) target = limitMin;
  } else if (growing) {
    let capacity = Infinity;
    neighbors.forEach(({ dim: d }) => {
      capacity = Math.min(capacity, (horizontal ? d.w : d.h) - MIN_ROOM_PX);
    });
    const wanted = Math.abs(target - currentEdge);
    const applied = Math.max(0, Math.min(wanted, capacity));
    target = forward ? currentEdge + applied : currentEdge - applied;
  }

  if (forward) target = Math.max(origin + MIN_ROOM_PX, Math.min(axisMax, Math.round(target)));
  else target = Math.round(Math.min(far - MIN_ROOM_PX, Math.max(0, target)));

  if (target === currentEdge) return false;

  neighbors.forEach(({ room: other, dim: d }) => {
    if (side === 'east') {
      const right = other.x + d.w;
      other.x = target;
      other.w = (right - target) / SCALE;
    } else if (side === 'west') {
      other.w = (target - other.x) / SCALE;
    } else if (side === 'south') {
      const bottom = other.y + d.h;
      other.y = target;
      other.l = (bottom - target) / SCALE;
    } else {
      other.l = (target - other.y) / SCALE;
    }
  });

  if (side === 'east') {
    room.w = (target - room.x) / SCALE;
  } else if (side === 'west') {
    room.x = target;
    room.w = (far - target) / SCALE;
  } else if (side === 'south') {
    room.l = (target - room.y) / SCALE;
  } else {
    room.y = target;
    room.l = (far - target) / SCALE;
  }
  return true;
}

function captureRoomSnapshot() {
  return activeCustomRoomsList.map((r) => ({ id: r.id, x: r.x, y: r.y, w: r.w, l: r.l }));
}

function restoreRoomSnapshot(snapshot) {
  if (!snapshot) return;
  snapshot.forEach((snap) => {
    const room = activeCustomRoomsList.find((r) => r.id === snap.id);
    if (!room) return;
    room.x = snap.x;
    room.y = snap.y;
    room.w = snap.w;
    room.l = snap.l;
  });
}

function analyzeCanvasFill(rooms, canvasW, canvasH) {
  const list = rooms || [];
  const canvasArea = canvasW * canvasH;
  if (!list.length) {
    return { full: false, coverage: 0, roomArea: 0, gapArea: canvasArea, overlaps: 0, outOfBounds: 0 };
  }
  let area = 0;
  let minX = Infinity;
  let minY = Infinity;
  let maxX = 0;
  let maxY = 0;
  let overlaps = 0;
  let outOfBounds = 0;
  for (let i = 0; i < list.length; i += 1) {
    const a = list[i];
    const da = getRoomPixelDimensions(a);
    if (a.x < -1 || a.y < -1 || a.x + da.w > canvasW + 1 || a.y + da.h > canvasH + 1) outOfBounds += 1;
    minX = Math.min(minX, a.x);
    minY = Math.min(minY, a.y);
    maxX = Math.max(maxX, a.x + da.w);
    maxY = Math.max(maxY, a.y + da.h);
    area += da.w * da.h;
    for (let j = i + 1; j < list.length; j += 1) {
      const b = list[j];
      const db = getRoomPixelDimensions(b);
      if (Math.min(a.x + da.w, b.x + db.w) - Math.max(a.x, b.x) > 1 &&
        Math.min(a.y + da.h, b.y + db.h) - Math.max(a.y, b.y) > 1) overlaps += 1;
    }
  }
  const full = minX <= 1 && minY <= 1 &&
    Math.abs(maxX - canvasW) <= 2 && Math.abs(maxY - canvasH) <= 2 &&
    overlaps === 0 && outOfBounds === 0 &&
    Math.abs(area - canvasArea) <= canvasArea * 0.005;
  return {
    full,
    coverage: area / canvasArea,
    roomArea: area,
    gapArea: Math.max(0, canvasArea - area),
    overlaps,
    outOfBounds
  };
}

// Area, bounds and overlaps together prove the rectangles still cover the canvas with no gap, even when internal seams realign.
function roomsTileCanvasWithoutGaps(canvasW, canvasH) {
  const rooms = activeCustomRoomsList || [];
  if (!rooms.length) return false;
  const canvasArea = canvasW * canvasH;
  let roomArea = 0;
  for (let i = 0; i < rooms.length; i += 1) {
    const a = rooms[i];
    const da = getRoomPixelDimensions(a);
    if (a.x < -1 || a.y < -1 || a.x + da.w > canvasW + 1 || a.y + da.h > canvasH + 1) return false;
    roomArea += da.w * da.h;
    for (let j = i + 1; j < rooms.length; j += 1) {
      const b = rooms[j];
      const db = getRoomPixelDimensions(b);
      const overlapX = Math.min(a.x + da.w, b.x + db.w) - Math.max(a.x, b.x);
      const overlapY = Math.min(a.y + da.h, b.y + db.h) - Math.max(a.y, b.y);
      if (overlapX > 1 && overlapY > 1) return false;
    }
  }
  return Math.abs(roomArea - canvasArea) <= canvasArea * 0.005;
}

function rectsOverlap(ax, ay, aw, ah, bx, by, bw, bh, tol = 1) {
  return Math.min(ax + aw, bx + bw) - Math.max(ax, bx) > tol &&
    Math.min(ay + ah, by + bh) - Math.max(ay, by) > tol;
}

function shrinkOverlappedRoomsForDrag(draggedRoom, targetX, targetY, dragW, dragH, canvasW, canvasH) {
  const MIN_ROOM_PX = 24;
  const clampedX = Math.max(0, Math.min(canvasW - dragW, Math.round(targetX)));
  const clampedY = Math.max(0, Math.min(canvasH - dragH, Math.round(targetY)));
  const dragRight = clampedX + dragW;
  const dragBottom = clampedY + dragH;

  const overlapped = [];
  const staticRooms = [];
  for (const other of activeCustomRoomsList) {
    if (other.id === draggedRoom.id) continue;
    const od = getRoomPixelDimensions(other);
    if (rectsOverlap(clampedX, clampedY, dragW, dragH, other.x, other.y, od.w, od.h, 0)) {
      overlapped.push({ room: other, x: other.x, y: other.y, w: od.w, h: od.h });
    } else {
      staticRooms.push({ room: other, x: other.x, y: other.y, w: od.w, h: od.h });
    }
  }

  const adjustments = [];
  const placedBoxes = [
    { x: clampedX, y: clampedY, w: dragW, h: dragH },
    ...staticRooms.map(s => ({ x: s.x, y: s.y, w: s.w, h: s.h }))
  ];

  const isFreeBox = (box) => box.w >= MIN_ROOM_PX && box.h >= MIN_ROOM_PX &&
    box.x >= -1 && box.y >= -1 && box.x + box.w <= canvasW + 1 && box.y + box.h <= canvasH + 1 &&
    !placedBoxes.some(p => rectsOverlap(box.x, box.y, box.w, box.h, p.x, p.y, p.w, p.h, 1));

  for (const item of overlapped) {
    const oRight = item.x + item.w;
    const oBottom = item.y + item.h;
    const candidates = [];

    // 1. Shrink in-place along left, right, top, or bottom of draggedRoom
    if (clampedX - item.x >= MIN_ROOM_PX) {
      candidates.push({ x: item.x, y: item.y, w: clampedX - item.x, h: item.h });
    }
    if (oRight - dragRight >= MIN_ROOM_PX) {
      candidates.push({ x: dragRight, y: item.y, w: oRight - dragRight, h: item.h });
    }
    if (clampedY - item.y >= MIN_ROOM_PX) {
      candidates.push({ x: item.x, y: item.y, w: item.w, h: clampedY - item.y });
    }
    if (oBottom - dragBottom >= MIN_ROOM_PX) {
      candidates.push({ x: item.x, y: dragBottom, w: item.w, h: oBottom - dragBottom });
    }

    let valid = candidates.filter(isFreeBox);

    // 2. If completely covered (e.g. horizontal/vertical swap), relocate into free strip on opposite side of draggedRoom
    if (!valid.length) {
      const relocateCandidates = [];
      let minLeft = 0;
      let maxRight = canvasW;
      let minTop = 0;
      let maxBottom = canvasH;

      placedBoxes.forEach((p) => {
        if (item.y < p.y + p.h - 1 && item.y + item.h > p.y + 1) {
          if (p.x + p.w <= clampedX + 1) minLeft = Math.max(minLeft, p.x + p.w);
          if (p.x >= dragRight - 1) maxRight = Math.min(maxRight, p.x);
        }
        if (item.x < p.x + p.w - 1 && item.x + item.w > p.x + 1) {
          if (p.y + p.h <= clampedY + 1) minTop = Math.max(minTop, p.y + p.h);
          if (p.y >= dragBottom - 1) maxBottom = Math.min(maxBottom, p.y);
        }
      });

      if (clampedX - minLeft >= MIN_ROOM_PX) {
        relocateCandidates.push({ x: minLeft, y: item.y, w: clampedX - minLeft, h: item.h });
      }
      if (maxRight - dragRight >= MIN_ROOM_PX) {
        relocateCandidates.push({ x: dragRight, y: item.y, w: maxRight - dragRight, h: item.h });
      }
      if (clampedY - minTop >= MIN_ROOM_PX) {
        relocateCandidates.push({ x: item.x, y: minTop, w: item.w, h: clampedY - minTop });
      }
      if (maxBottom - dragBottom >= MIN_ROOM_PX) {
        relocateCandidates.push({ x: item.x, y: dragBottom, w: item.w, h: maxBottom - dragBottom });
      }
      valid = relocateCandidates.filter(isFreeBox);
    }

    if (!valid.length) return false;

    valid.sort((a, b) => (b.w * b.h) - (a.w * a.h));
    const chosen = valid[0];
    adjustments.push({ room: item.room, rect: chosen });
    placedBoxes.push(chosen);
  }

  draggedRoom.x = clampedX;
  draggedRoom.y = clampedY;
  adjustments.forEach(({ room: target, rect }) => {
    target.x = rect.x;
    target.y = rect.y;
    target.w = parseFloat((rect.w / 50).toFixed(4));
    target.l = parseFloat((rect.h / 50).toFixed(4));
  });

  for (let i = 0; i < activeCustomRoomsList.length; i += 1) {
    const a = activeCustomRoomsList[i];
    const da = getRoomPixelDimensions(a);
    for (let j = i + 1; j < activeCustomRoomsList.length; j += 1) {
      const b = activeCustomRoomsList[j];
      const db = getRoomPixelDimensions(b);
      if (rectsOverlap(a.x, a.y, da.w, da.h, b.x, b.y, db.w, db.h, 1)) return false;
    }
  }
  return true;
}

// Expand neighbouring rooms into any empty strip so all rooms remain flush-connected with zero blank gaps.
function sealCanvasGaps(canvasW, canvasH, priorityExcludeId = null) {
  const SCALE = 50;
  const ordered = [...activeCustomRoomsList].sort((a, b) => {
    if (a.id === priorityExcludeId && b.id !== priorityExcludeId) return 1;
    if (b.id === priorityExcludeId && a.id !== priorityExcludeId) return -1;
    return (a.y - b.y) || (a.x - b.x);
  });

  for (let pass = 0; pass < 2; pass++) {
    if (roomsTileCanvasWithoutGaps(canvasW, canvasH)) break;
    ordered.forEach((room) => {
      const d = getRoomPixelDimensions(room);
      let maxRight = canvasW;
      activeCustomRoomsList.forEach((other) => {
        if (other.id === room.id) return;
        const od = getRoomPixelDimensions(other);
        if (room.y < other.y + od.h && room.y + d.h > other.y && other.x >= room.x + d.w - 1) {
          maxRight = Math.min(maxRight, other.x);
        }
      });
      if (maxRight > room.x + d.w + 1) {
        room.w = parseFloat(((maxRight - room.x) / SCALE).toFixed(4));
      }

      const dAfterE = getRoomPixelDimensions(room);
      let minLeft = 0;
      activeCustomRoomsList.forEach((other) => {
        if (other.id === room.id) return;
        const od = getRoomPixelDimensions(other);
        if (room.y < other.y + od.h && room.y + dAfterE.h > other.y && other.x + od.w <= room.x + 1) {
          minLeft = Math.max(minLeft, other.x + od.w);
        }
      });
      if (minLeft < room.x - 1) {
        const right = room.x + dAfterE.w;
        room.x = minLeft;
        room.w = parseFloat(((right - minLeft) / SCALE).toFixed(4));
      }

      const dAfterW = getRoomPixelDimensions(room);
      let maxBottom = canvasH;
      activeCustomRoomsList.forEach((other) => {
        if (other.id === room.id) return;
        const od = getRoomPixelDimensions(other);
        if (room.x < other.x + od.w && room.x + dAfterW.w > other.x && other.y >= room.y + dAfterW.h - 1) {
          maxBottom = Math.min(maxBottom, other.y);
        }
      });
      if (maxBottom > room.y + dAfterW.h + 1) {
        room.l = parseFloat(((maxBottom - room.y) / SCALE).toFixed(4));
      }

      const dAfterS = getRoomPixelDimensions(room);
      let minTop = 0;
      activeCustomRoomsList.forEach((other) => {
        if (other.id === room.id) return;
        const od = getRoomPixelDimensions(other);
        if (room.x < other.x + od.w && room.x + dAfterS.w > other.x && other.y + od.h <= room.y + 1) {
          minTop = Math.max(minTop, other.y + od.h);
        }
      });
      if (minTop < room.y - 1) {
        const bottom = room.y + dAfterS.h;
        room.y = minTop;
        room.l = parseFloat(((bottom - minTop) / SCALE).toFixed(4));
      }
    });
  }
}

function stepRoomSideDimension(roomId, side, delta, containerId) {
  const room = activeCustomRoomsList.find(r => r.id === roomId);
  if (!room) return;

  const SCALE = 50;
  const dim = getRoomPixelDimensions(room);
  const stepPx = delta * SCALE;
  const proposedEdge = side === 'east' ? room.x + dim.w + stepPx
    : side === 'west' ? room.x - stepPx
      : side === 'south' ? room.y + dim.h + stepPx
        : room.y - stepPx;

  if (!applyRoomEdgeResize(room, side, proposedEdge)) {
    const sideLabel = { north: 'atas', south: 'bawah', west: 'kiri', east: 'kanan' }[side] || side;
    showAppToast(`Sisi ${sideLabel} tidak dapat diubah: ruangan harus tetap terhubung tanpa celah.`, 2200);
    return;
  }

  rerenderRoomsAndInspector(containerId);
  updateCustomTotalAreaUI();
}

function stepRoomDimension(roomId, dim, delta, containerId) {
  const room = activeCustomRoomsList.find(r => r.id === roomId);
  if (!room) return;

  const SCALE = 50;
  const dimPx = getRoomPixelDimensions(room);
  const stepPx = delta * SCALE;
  const changed = dim === 'w'
    ? applyRoomEdgeResize(room, 'east', room.x + dimPx.w + stepPx)
    : applyRoomEdgeResize(room, 'south', room.y + dimPx.h + stepPx);

  if (!changed) {
    showAppToast('Ukuran melebihi batas bangunan atau tidak ada ruangan di sisi itu untuk menutup celah.', 2200);
    return;
  }

  rerenderRoomsAndInspector(containerId);
  updateCustomTotalAreaUI();
}

function updateCustomTotalAreaUI() {
  const total = calculateTotalCustomArea();
  const cfg = DENAHKU_LB_CONFIGS[currentCustomizerLb] || DENAHKU_LB_CONFIGS[75];
  const isOver = total > cfg.lb;
  document.querySelectorAll('.cdsb-val').forEach(el => {
    el.textContent = `${total.toFixed(1)} m² / LB ${cfg.lb} m²`;
  });
  document.querySelectorAll('.cdsb-status-badge').forEach(el => {
    el.className = `cdsb-status-badge ${isOver ? 'status-over' : 'status-ok'}`;
    el.textContent = isOver ? 'Melebihi Batas LB' : 'Dalam Batas LB';
  });
  document.querySelectorAll('[data-area-total]').forEach(el => {
    el.textContent = total.toFixed(1);
  });
  refreshStudioSelectionChips();
  refreshStudioMinimaps();
}

function stepInputNumber(inputId, delta, min, max) {
  const el = document.getElementById(inputId);
  if (!el) return;
  let val = parseFloat(el.value) || min;
  val = Math.max(min, Math.min(max, parseFloat((val + delta).toFixed(1))));
  el.value = val.toFixed(1);
}

function submitNewCustomRoom(containerId) {
  const nameInput = document.getElementById(`${containerId}_newRoomName`);
  const typeInput = document.getElementById(`${containerId}_newRoomType`);
  const widthInput = document.getElementById(`${containerId}_newRoomWidth`);
  const lengthInput = document.getElementById(`${containerId}_newRoomLength`);

  const name = shortenRoomName(nameInput ? nameInput.value : '') || 'Ruang Baru';
  const type = typeInput ? typeInput.value : 'living';
  const w = widthInput ? parseFloat(widthInput.value) || 2.5 : 2.5;
  const l = lengthInput ? parseFloat(lengthInput.value) || 2.0 : 2.0;

  addNewRoomToCanvas(name, type, w, l, containerId);
}

function defaultPropertyNameForRoomType(type) {
  if (type === 'master_bed' || type === 'kid_bed' || type === 'guest_bed') return 'Kasur King';
  if (type === 'living' || type === 'foyer') return 'Sofa Japandi';
  if (type === 'kitchen') return 'Kitchen Set';
  if (type === 'bathroom' || type === 'ensuite_bath') return 'Kloset Sanitair';
  if (type === 'carport' || type === 'carport_2') return 'Mobil Keluarga';
  if (type === 'garden' || type === 'front_garden' || type === 'balcony') return 'Pohon Tabebuya';
  if (type === 'office') return 'Meja Kerja WFH';
  return 'Interior';
}

function defaultImageForRoomType(type) {
  if (type.includes('bed')) return 'master-bedroom.svg';
  if (type.includes('bath')) return 'master-bathroom.svg';
  if (type.includes('kitchen')) return 'kitchen-dining.svg';
  if (type.includes('carport')) return 'carport.svg';
  if (type.includes('garden') || type === 'balcony') return 'zen-garden.svg';
  if (type.includes('office') || type === 'storage') return 'home-office.svg';
  return 'living-room.svg';
}

function createStudioEntityId(prefix) {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
}

function placeCustomRoomOnFloor(spec, containerId, dropPoint = null) {
  const SCALE = 50;
  const floor = currentCustomizerFloor;
  if (!customRoomsByFloor[floor]) customRoomsByFloor[floor] = [];
  if (!Array.isArray(activeCustomRoomsList) || customRoomsByFloor[floor] !== activeCustomRoomsList) {
    activeCustomRoomsList = customRoomsByFloor[floor];
  }
  const resolvedContainerId = typeof resolveStudioContainerId === 'function'
    ? resolveStudioContainerId(containerId)
    : containerId;
  const bounds = canvasPxByFloor[floor] || { w: 300, h: 525 };
  let finalW = Math.max(0.9, parseFloat(spec.w) || 2.0);
  let finalL = Math.max(0.7, parseFloat(spec.l) || 2.0);
  const newId = createStudioEntityId(`f${floor}_r`);
  const tempDim = getRoomPixelDimensions({ w: finalW, l: finalL });

  if (tempDim.w > bounds.w) {
    showAppToast(`Lebar ruangan ${finalW}m melebihi lebar bangunan ${(bounds.w / SCALE).toFixed(1)}m.`, 2600);
    return false;
  }

  let validPos = null;
  let didRepack = false;

  if (dropPoint && tempDim.h <= bounds.h) {
    const snap = (value) => Math.round(value / 8) * 8;
    const px = Math.max(0, Math.min(bounds.w - tempDim.w, snap(dropPoint.x - tempDim.w / 2)));
    const py = Math.max(0, Math.min(bounds.h - tempDim.h, snap(dropPoint.y - tempDim.h / 2)));
    if (!checkRoomsCollision(newId, px, py, tempDim.w, tempDim.h)) {
      validPos = { x: px, y: py };
    }
  }

  if (!validPos && tempDim.h <= bounds.h) {
    validPos = findFreeRoomSlot(tempDim.w, tempDim.h);
  }

  if (!validPos) {
    // Repack all floor rooms when the footprint is already full so the new room fits without overlapping or clipping.
    const prospective = [...activeCustomRoomsList, { id: '__new__', w: finalW, l: finalL, x: 0, y: 0 }];
    const packed = layoutRoomsInFootprint(prospective, bounds.w);
    const placedRoom = prospective[prospective.length - 1];
    validPos = { x: placedRoom.x, y: placedRoom.y };
    finalW = placedRoom.w;
    finalL = placedRoom.l;
    canvasPxByFloor[currentCustomizerFloor] = packed;
    didRepack = true;
  }

  const propName = defaultPropertyNameForRoomType(spec.type);
  const initialProp = [{ name: propName, icon: '' }];
  const newRoom = {
    id: newId,
    floor: currentCustomizerFloor,
    name: shortenRoomName(spec.name) || 'Ruangan',
    w: finalW,
    l: finalL,
    image: spec.image || defaultImageForRoomType(spec.type),
    x: validPos.x,
    y: validPos.y,
    type: spec.type,
    color: spec.color || '#3d4f45',
    properties: initialProp
  };

  activeCustomRoomsList.push(newRoom);
  if (customRoomsByFloor[currentCustomizerFloor]) {
    customRoomsByFloor[currentCustomizerFloor] = activeCustomRoomsList;
  }
  selectedCustomRoomId = newId;

  const roomPx = getRoomPixelDimensions(newRoom);
  const initialDef = findPropertyDefByName(propName);
  const basePropSize = initialDef ? getPropertyPixelSize(initialDef) : { w: 38, h: 38 };
  const propW = Math.min(basePropSize.w, Math.max(20, roomPx.w - 8));
  const propH = Math.min(basePropSize.h, Math.max(20, roomPx.h - 8));
  const propX = Math.max(validPos.x, validPos.x + Math.min(8, Math.max(0, roomPx.w - propW)));
  const propY = Math.max(validPos.y, validPos.y + Math.min(8, Math.max(0, roomPx.h - propH)));
  const pId = createStudioEntityId(`prop_f${floor}`);
  initialProp[0].id = pId;

  if (!checkPropertiesCollision(pId, propX, propY, propW, propH)) {
    if (!customPropertiesByFloor[currentCustomizerFloor]) customPropertiesByFloor[currentCustomizerFloor] = [];
    customPropertiesByFloor[currentCustomizerFloor].push({
      id: pId,
      roomId: newId,
      floor: currentCustomizerFloor,
      name: propName,
      icon: '',
      type: spec.type,
      x: propX,
      y: propY,
      w: propW,
      h: propH
    });
  }

  if (didRepack) {
    if (typeof clampPropertiesToRooms === 'function') clampPropertiesToRooms();
    renderDenahkuStudio(resolvedContainerId, { lb: currentCustomizerLb });
    showAppToast(`Ruangan "${newRoom.name}" ditambahkan ke Lantai ${currentCustomizerFloor}.`, 2400);
    return true;
  }

  document.querySelectorAll('.placed-rooms-wrapper, #placedRoomsWrapper').forEach(el => {
    el.innerHTML = renderPlacedRoomsHtml();
  });
  updatePlacedPropertiesDOM();
  document.querySelectorAll('.room-inspector-box').forEach(el => {
    el.innerHTML = renderRoomInspectorHtml(resolvedContainerId);
  });
  const studioHost = resolvedContainerId ? document.getElementById(resolvedContainerId) : null;
  if (studioHost && isCustomDenahStudioActive && !studioHost.querySelector('.canvas-room-item')) {
    renderDenahkuStudio(resolvedContainerId, { lb: currentCustomizerLb });
  }
  refreshOpenStudioDrawer();
  updateCustomTotalAreaUI();
  showAppToast(`Ruangan "${newRoom.name}" berhasil ditambahkan ke Lantai ${floor}!`, 2200);
  return true;
}

function addNewRoomToCanvas(name, type, w, l, containerId) {
  return placeCustomRoomOnFloor({ name, type, w, l }, containerId, null);
}

function addRoomFromPalette(typeKey, containerId, dropPoint = null) {
  const sample = ROOM_CATALOG_PALETTE.find(p => p.type === typeKey);
  if (!sample) return false;
  return placeCustomRoomOnFloor(sample, containerId, dropPoint);
}

function deleteCustomRoom(roomId, event) {
  if (event) event.stopPropagation();
  activeCustomRoomsList = activeCustomRoomsList.filter(r => r.id !== roomId);
  if (customRoomsByFloor[currentCustomizerFloor]) {
    customRoomsByFloor[currentCustomizerFloor] = activeCustomRoomsList;
  }

  // Remove attached properties for this room
  if (customPropertiesByFloor[currentCustomizerFloor]) {
    customPropertiesByFloor[currentCustomizerFloor] = customPropertiesByFloor[currentCustomizerFloor].filter(p => p.roomId !== roomId);
  }

  if (selectedCustomRoomId === roomId) {
    selectedCustomRoomId = activeCustomRoomsList.length > 0 ? activeCustomRoomsList[0].id : null;
  }

  const wrapper = document.getElementById('placedRoomsWrapper');
  if (wrapper) wrapper.innerHTML = renderPlacedRoomsHtml();
  updatePlacedPropertiesDOM();
  document.querySelectorAll('.room-inspector-box').forEach(insp => {
    insp.innerHTML = renderRoomInspectorHtml(resolveStudioContainerId(insp));
  });
  refreshOpenStudioDrawer();

  updateCustomTotalAreaUI();
}

function findEmptyCustomRooms() {
  const empties = [];
  [1, 2].forEach((floor) => {
    ((customRoomsByFloor && customRoomsByFloor[floor]) || []).forEach((room, idx) => {
      const name = shortenRoomName(room.name);
      const hasSize = Number(room.w) > 0 && Number(room.l) > 0;
      if (!name || !hasSize) {
        empties.push({ id: room.id, floor, position: idx + 1, name });
      }
    });
  });
  return empties;
}

function refreshEmptyRoomMarks(emptyRooms) {
  const ids = new Set(emptyRooms.map((room) => room.id));
  document.querySelectorAll('.canvas-room-item').forEach((el) => {
    el.classList.toggle('is-invalid-room', ids.has(el.getAttribute('data-room-id')));
  });
}

function showCustomLayoutSaveError(containerId, emptyRooms) {
  refreshEmptyRoomMarks(emptyRooms);
  const box = document.getElementById(`${containerId}_saveError`);
  if (!box) return;
  const details = emptyRooms.slice(0, 4).map((room) => (
    `Lantai ${room.floor} #${room.position}${room.name ? ` (${room.name})` : ''}`
  )).join(', ');
  const rest = emptyRooms.length > 4 ? `, +${emptyRooms.length - 4} lainnya` : '';
  box.textContent = `${emptyRooms.length} ruangan kosong: ${details}${rest}. Lengkapi nama dan ukuran atau hapus ruangan tersebut sebelum menyimpan.`;
  box.hidden = false;
}

function clearCustomLayoutSaveError(containerId) {
  const box = document.getElementById(`${containerId}_saveError`);
  if (box) {
    box.hidden = true;
    box.textContent = '';
  }
  document.querySelectorAll('.canvas-room-item.is-invalid-room').forEach((el) => {
    el.classList.remove('is-invalid-room');
  });
  document.querySelectorAll('.custom-land-canvas.has-canvas-gap').forEach((el) => {
    el.classList.remove('has-canvas-gap');
  });
  document.querySelectorAll('.denah-floor-btn.has-gap').forEach((el) => {
    el.classList.remove('has-gap');
  });
}

function findCanvasLayoutConflicts() {
  const conflicts = [];
  const cfg = DENAHKU_LB_CONFIGS[currentCustomizerLb] || DENAHKU_LB_CONFIGS[75];
  const fallbackBounds = { w: Math.round(cfg.lebar * 50), h: Math.round(cfg.panjang * 50) };
  [1, 2].forEach((floor) => {
    const rooms = (customRoomsByFloor && customRoomsByFloor[floor]) || [];
    if (!rooms.length) return;
    const bounds = canvasPxByFloor[floor] || fallbackBounds;
    const stats = analyzeCanvasFill(rooms, bounds.w, bounds.h);
    if (stats.overlaps || stats.outOfBounds) {
      conflicts.push({ floor, overlaps: stats.overlaps, outOfBounds: stats.outOfBounds });
    }
  });
  return conflicts;
}

function showCanvasConflictSaveError(containerId, conflicts) {
  const box = document.getElementById(`${containerId}_saveError`);
  if (!box) return;
  const details = conflicts.map((item) => {
    const parts = [];
    if (item.overlaps) parts.push(`${item.overlaps} ruangan bertumpuk`);
    if (item.outOfBounds) parts.push(`${item.outOfBounds} keluar kanvas`);
    return `Lantai ${item.floor} (${parts.join(', ')})`;
  }).join('; ');
  box.textContent = `Tata ruang belum bisa disimpan: ${details}. Pisahkan ruangan yang bertumpuk terlebih dahulu.`;
  box.hidden = false;
}


function saveCustomRoomLayout(containerId) {
  const emptyRooms = findEmptyCustomRooms();
  if (emptyRooms.length) {
    showCustomLayoutSaveError(containerId, emptyRooms);
    showAppToast(`Simpan dibatalkan: ${emptyRooms.length} ruangan kosong perlu dilengkapi atau dihapus.`, 3600);
    return;
  }
  const conflicts = findCanvasLayoutConflicts();
  if (conflicts.length) {
    showCanvasConflictSaveError(containerId, conflicts);
    showAppToast('Simpan dibatalkan: pisahkan ruangan yang saling bertumpuk terlebih dahulu.', 3600);
    return;
  }
  clearCustomLayoutSaveError(containerId);

  hasSavedRoomCustomization = true;
  saveCurrentConfigToStorage();
  if (containerId === 'detailCustomDenahSec') {
    detailCustomLayoutBaseline = captureDetailCustomLayout();
  }

  const total = calculateTotalCustomArea();
  const cfg = DENAHKU_LB_CONFIGS[currentCustomizerLb] || DENAHKU_LB_CONFIGS[75];

  try {
    localStorage.setItem('theParkDenahkuCustomLayout', JSON.stringify({
      lb: cfg.lb,
      title: cfg.title,
      floors: customRoomsByFloor,
      totalArea: total,
      timestamp: Date.now()
    }));
  } catch (_) { }

  const toast = document.getElementById('appToast');
  if (toast) {
    toast.textContent = `Desain Tata Ruang LB ${cfg.lb} m² (Total ${total.toFixed(1)} m²) berhasil disimpan!`;
    toast.classList.add('is-show');
    setTimeout(() => toast.classList.remove('is-show'), 2800);
  }

  if (typeof checkUnlockProgress === 'function') {
    checkUnlockProgress();
  }
}

const DETAIL_FLOORPLAN_IMAGES = {
  75: [
    { floor: 'Lantai 1', src: 'assets/drive/denah-75-lantai1.jpeg', alt: 'Denah lantai 1 unit tipe 75', width: 1600, height: 1547 },
    { floor: 'Lantai 2', src: 'assets/drive/denah-75-lantai2.jpeg', alt: 'Denah lantai 2 unit tipe 75', width: 1600, height: 1570 }
  ],
  95: [
    { floor: 'Lantai 1', src: 'assets/drive/denah-95-lantai1.jpeg', alt: 'Denah lantai 1 unit tipe 95', width: 1600, height: 1380 },
    { floor: 'Lantai 2', src: 'assets/drive/denah-95-lantai2.jpeg', alt: 'Denah lantai 2 unit tipe 95', width: 1600, height: 1194 }
  ],
  110: [
    { floor: 'Lantai 1', src: 'assets/drive/denah-110-lantai1.jpeg', alt: 'Denah lantai 1 unit tipe 110', width: 1600, height: 1479 },
    { floor: 'Lantai 2', src: 'assets/drive/denah-110-lantai2.jpeg', alt: 'Denah lantai 2 unit tipe 110', width: 1600, height: 1291 }
  ]
};

let floorplanLightboxZoom = 1;

function openFloorplanLightbox(src, title, alt) {
  const modal = document.getElementById('floorplanLightbox');
  const img = document.getElementById('floorplanLightboxImg');
  const titleEl = document.getElementById('floorplanLightboxTitle');
  if (!modal || !img) return;
  floorplanLightboxZoom = 1;
  img.style.zoom = '';
  img.src = src;
  img.alt = alt || title || 'Denah rumah';
  if (titleEl) titleEl.textContent = title || 'Denah Rumah';
  const zoomLabel = document.getElementById('floorplanLightboxZoomLabel');
  if (zoomLabel) zoomLabel.textContent = '100%';
  modal.hidden = false;
  document.body.classList.add('floorplan-lightbox-lock');
}

function closeFloorplanLightbox(event) {
  if (event && event.target !== event.currentTarget) return;
  const modal = document.getElementById('floorplanLightbox');
  if (modal) modal.hidden = true;
  document.body.classList.remove('floorplan-lightbox-lock');
}

function setFloorplanLightboxZoom(direction) {
  floorplanLightboxZoom = Math.max(1, Math.min(3, floorplanLightboxZoom + direction * 0.25));
  const img = document.getElementById('floorplanLightboxImg');
  if (img) img.style.zoom = floorplanLightboxZoom === 1 ? '' : String(floorplanLightboxZoom);
  const zoomLabel = document.getElementById('floorplanLightboxZoomLabel');
  if (zoomLabel) zoomLabel.textContent = `${Math.round(floorplanLightboxZoom * 100)}%`;
}

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  const modal = document.getElementById('floorplanLightbox');
  if (modal && !modal.hidden) closeFloorplanLightbox();
});

function renderUnitDetailFloorplanGallery(lb, targetContainerId = 'detailFloorplanGallerySec') {
  const container = document.getElementById(targetContainerId);
  if (!container) return;
  const targetLb = Number(lb);
  const floors = DETAIL_FLOORPLAN_IMAGES[targetLb];

  if (!floors) {
    container.hidden = false;
    container.innerHTML = `
      <div class="detail-sec-head ud-sec-head">
        <div>
          <span class="ud-kicker">TATA RUANG &amp; ARSITEKTUR</span>
          <h3 class="detail-sec-title ud-section-title">Denah Unit Tipe ${targetLb} m²</h3>
        </div>
      </div>
      <div class="ufg-unavailable" role="note">
        <strong>Denah gambar tidak tersedia.</strong>
        <span>LB 60, 70, dan 80 m² berada di luar paket prioritas denah resmi. Gunakan tombol Buka Kustomisasi Ruangan untuk menyusun tata ruang.</span>
      </div>
    `;
    return;
  }

  container.hidden = false;
  container.innerHTML = `
    <div class="detail-sec-head ud-sec-head">
      <div>
        <span class="ud-kicker">TATA RUANG &amp; ARSITEKTUR</span>
        <h3 class="detail-sec-title ud-section-title">Denah Unit Tipe ${targetLb} m²</h3>
      </div>
      ${floors.length > 1 ? `
        <span class="ud-swipe-hint" aria-hidden="true">
          <span>Geser</span>
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>
        </span>` : ''}
    </div>
    <div class="ufg-grid">
      ${floors.map(item => `
        <button type="button" class="ufg-card" onclick="openFloorplanLightbox('${item.src}', '${item.floor}', '${item.alt}')" aria-label="Perbesar ${item.alt}">
          <span class="ufg-media">
            <img src="${item.src}" alt="${item.alt}" width="${item.width}" height="${item.height}" loading="lazy" decoding="async" />
          </span>
          <span class="ufg-caption">
            <span class="ufg-floor">${item.floor} <span class="ud-dot">•</span> ${item.floor === 'Lantai 1' ? 'Ruang Publik' : 'Ruang Privat'}</span>
            <span class="ufg-hint">
              <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/><path d="M11 8v6M8 11h6"/></svg>
              <span>Perbesar</span>
            </span>
          </span>
        </button>
      `).join('')}
    </div>
  `;
}

function renderUnitDetailFloorplanAndCustomizer(unit) {
  const container = document.getElementById('detailCustomDenahSec');
  if (!container) return;
  const meta = getUnitPackageMeta(unit);
  const targetLb = meta ? meta.displayLb : (unit?.lb || 75);

  renderUnitDetailFloorplanGallery(targetLb);

  if (!detailCustomDenahExpanded) {
    container.innerHTML = buildCustomizerLauncherMarkup('toggleDetailCustomDenah(true)', true);
    return;
  }

  renderDenahkuStudio('detailCustomDenahSec', { unit: unit, lb: targetLb, showClose: true });
  if (detailCustomLayoutBaseline === null) {
    detailCustomLayoutBaseline = captureDetailCustomLayout();
  }
}

function toggleDetailCustomDenah(expand) {
  detailCustomDenahExpanded = !!expand;
  if (!detailCustomDenahExpanded && typeof closeStudioDrawer === 'function') closeStudioDrawer();
  if (currentDetailUnitObj) renderUnitDetailFloorplanAndCustomizer(currentDetailUnitObj);
  if (detailCustomDenahExpanded) {
    const sec = document.getElementById('detailCustomDenahSec');
    if (sec) setTimeout(() => sec.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
  }
}

let room4CustomDenahExpanded = false;

function buildCustomizerLauncherMarkup(expandCall, editorial = false) {
  if (editorial) {
    return `
      <div class="detail-customizer-launcher ud-customizer">
        <div class="dcl-copy ud-customizer-copy">
          <span class="ud-kicker">KUSTOMISASI RUANG</span>
          <h3 class="detail-sec-title ud-customizer-title">Kustomisasi Tata Ruang</h3>
        </div>
        <button type="button" class="btn-primary-forest detail-customizer-launcher-btn ud-customizer-btn" onclick="${expandCall}">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
          <span>Buka Kustomisasi Ruangan</span>
        </button>
        <p class="ud-customizer-hint">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M12 2l1.9 5.4L19 9l-5.1 1.6L12 16l-1.9-5.4L5 9l5.1-1.6L12 2z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z"/></svg>
          <span>Ubah tata letak sesuai kebutuhan Anda</span>
        </p>
      </div>
    `;
  }
  return `
    <div class="detail-customizer-launcher">
      <div class="dcl-copy">
        <h3 class="detail-sec-title">Kustomisasi Tata Ruang</h3>
      </div>
      <button type="button" class="btn-primary-forest detail-customizer-launcher-btn" onclick="${expandCall}">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
        <span>Buka Kustomisasi Ruangan</span>
      </button>
    </div>
  `;
}

function syncRoom4FloorplanAndCustomizer() {
  const card = document.getElementById('customizerCard');
  const gallerySec = document.getElementById('room4FloorplanGallerySec');
  const studioContainer = document.getElementById('room4DenahkuStudioContainer');
  if (!card) return;

  card.hidden = !hasSelectedSiteplanLot;
  if (!hasSelectedSiteplanLot) {
    if (gallerySec) {
      gallerySec.innerHTML = '';
      gallerySec.hidden = true;
    }
    if (studioContainer) studioContainer.innerHTML = '';
    return;
  }
  if (gallerySec) gallerySec.hidden = false;

  const cluster = currentClusterKey || 'nagoya';
  const lotCode = selectedLotId || 'B.04';
  const unitObj = typeof resolveCatalogUnit === 'function'
    ? resolveCatalogUnit(cluster, lotCode)
    : { id: lotCode, cluster, lt: 63, lb: 75 };
  const meta = typeof getUnitPackageMeta === 'function' ? getUnitPackageMeta(unitObj) : null;
  const targetLb = meta ? meta.displayLb : (unitObj?.lb || currentCustomizerLb || 75);

  if (gallerySec) {
    renderUnitDetailFloorplanGallery(targetLb, 'room4FloorplanGallerySec');
  }

  if (!studioContainer) return;
  if (!room4CustomDenahExpanded) {
    studioContainer.innerHTML = buildCustomizerLauncherMarkup('toggleRoom4CustomDenah(true)');
    return;
  }

  if (typeof renderDenahkuStudio === 'function') {
    renderDenahkuStudio('room4DenahkuStudioContainer', {
      unit: unitObj,
      lb: targetLb,
      showClose: true,
      closeFn: 'toggleRoom4CustomDenah(false)'
    });
  }
}

function toggleRoom4CustomDenah(expand) {
  room4CustomDenahExpanded = !!expand;
  if (!room4CustomDenahExpanded && typeof closeStudioDrawer === 'function') closeStudioDrawer();
  syncRoom4FloorplanAndCustomizer();
  if (room4CustomDenahExpanded) {
    const sec = document.getElementById('room4DenahkuStudioContainer');
    if (sec) setTimeout(() => sec.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
  }
}

function updateRoomInspectorValues(room) {
  if (!room) return;
  document.querySelectorAll('.room-inspector-box').forEach(insp => {
    const valEls = insp.querySelectorAll('.rib-step-val');
    if (valEls && valEls.length >= 2) {
      valEls[0].textContent = `${room.w.toFixed(1)} m`;
      valEls[1].textContent = `${room.l.toFixed(1)} m`;
    }
    const areaTag = insp.querySelector('.rib-header span[style*="font-weight:700"]');
    if (areaTag) {
      areaTag.textContent = `${(room.w * room.l).toFixed(1)} m²`;
    }
  });
}

function getDenahFrameZoom(canvasEl) {
  const frame = canvasEl ? canvasEl.closest('.lot-perimeter-frame') : null;
  const z = frame ? parseFloat(frame.style.zoom) : NaN;
  return z > 0 ? z : 1;
}

function updateStudioZoomReadouts(containerId, zoom) {
  const text = `${Math.round(zoom * 100)}%`;
  const main = document.getElementById(`${containerId}_zoomReadout`);
  if (main) main.textContent = text;
  const legacy = document.getElementById(`${containerId}_zoomReadoutLegacy`);
  if (legacy) legacy.textContent = `Zoom: ${text}`;
}

function applyDenahFrameZoom(containerId, frame, zoom) {
  const clamped = Math.max(0.5, Math.min(2, Math.round(zoom * 100) / 100));
  frame.style.zoom = clamped === 1 ? '' : String(clamped);
  const scaledTouch = clamped < 1 ? `${Math.ceil(44 / clamped)}px` : '';
  const menuBtn = frame.querySelector('.studio-menu-btn');
  if (menuBtn) {
    menuBtn.style.setProperty('width', scaledTouch, 'important');
    menuBtn.style.setProperty('min-width', scaledTouch, 'important');
    menuBtn.style.setProperty('height', scaledTouch, 'important');
    menuBtn.style.setProperty('min-height', scaledTouch, 'important');
    const label = menuBtn.querySelector('span');
    if (label) label.style.display = clamped < 1 ? 'none' : '';
  }
  frame.querySelectorAll('.studio-hist-btn').forEach((btn) => {
    btn.style.width = scaledTouch;
    btn.style.minWidth = scaledTouch;
    btn.style.height = scaledTouch;
    btn.style.minHeight = scaledTouch;
  });
  updateStudioZoomReadouts(containerId, clamped);
  return clamped;
}

function fitDenahCanvasToViewport(containerId, forceFit = false) {
  const root = document.getElementById(containerId);
  if (!root) return;
  const frame = root.querySelector('.lot-perimeter-frame');
  const viewport = root.querySelector('.canvas-scroll-viewport');
  if (!frame || !viewport) return;
  const studioView = root.querySelector(`[id="${containerId}_denahStudioView"]`);
  if (studioView && studioView.style.display === 'none') return;
  const intrinsic = parseFloat(frame.style.width) || frame.offsetWidth;
  const avail = viewport.clientWidth;
  if (!intrinsic || !avail) return;
  const fitZoom = avail >= intrinsic
    ? Math.min(1.25, Math.floor((avail / intrinsic) * 100) / 100)
    : Math.max(0.5, Math.floor((avail / intrinsic) * 100) / 100);
  const state = denahZoomState[containerId];
  if (forceFit || !state || state.mode !== 'manual') {
    denahZoomState[containerId] = { mode: 'fit', zoom: fitZoom };
    applyDenahFrameZoom(containerId, frame, fitZoom);
    return;
  }
  applyDenahFrameZoom(containerId, frame, state.zoom);
}

function adjustDenahZoom(delta, containerId) {
  const root = document.getElementById(containerId);
  if (!root) return;
  const frame = root.querySelector('.lot-perimeter-frame');
  const canvas = document.getElementById(`${containerId}_customLandCanvas`);
  if (!frame) return;
  const state = denahZoomState[containerId];
  const current = getDenahFrameZoom(canvas) || (state && state.zoom) || 1;
  const next = Math.max(0.5, Math.min(2, Math.round((current + delta) * 100) / 100));
  denahZoomState[containerId] = { mode: 'manual', zoom: next };
  applyDenahFrameZoom(containerId, frame, next);
}

function resetDenahZoom(containerId) {
  delete denahZoomState[containerId];
  fitDenahCanvasToViewport(containerId, true);
}

function snapRoomDragPosition(room, x, y, w, h, canvasW, canvasH, threshold = 14) {
  const xCandidates = [0, canvasW - w];
  const yCandidates = [0, canvasH - h];
  activeCustomRoomsList.forEach((other) => {
    if (other.id === room.id) return;
    const d = getRoomPixelDimensions(other);
    // Collinear wall alignments (denahku.com style)
    xCandidates.push(other.x, other.x + d.w - w);
    yCandidates.push(other.y, other.y + d.h - h);
  });

  const nearestEdge = (value, candidates, maxValue) => {
    let best = value;
    let bestDistance = threshold + 1;
    candidates.forEach((candidate) => {
      if (candidate < 0 || candidate > maxValue) return;
      const distance = Math.abs(candidate - value);
      if (distance <= threshold && distance < bestDistance) {
        best = candidate;
        bestDistance = distance;
      }
    });
    return best;
  };

  return {
    x: nearestEdge(x, xCandidates, canvasW - w),
    y: nearestEdge(y, yCandidates, canvasH - h)
  };
}

function clearWallAlignmentGuides(canvas) {
  if (!canvas) return;
  canvas.querySelectorAll('.canvas-wall-guide').forEach((el) => el.remove());
}

function renderWallAlignmentGuides(room, canvas) {
  if (!room || !canvas) return;
  clearWallAlignmentGuides(canvas);
  const dim = getRoomPixelDimensions(room);
  const EPS = 1.5;
  const xEdges = [room.x, room.x + dim.w];
  const yEdges = [room.y, room.y + dim.h];

  xEdges.forEach((edgeX) => {
    let minY = room.y;
    let maxY = room.y + dim.h;
    let hasMatch = false;
    activeCustomRoomsList.forEach((other) => {
      if (other.id === room.id) return;
      const od = getRoomPixelDimensions(other);
      if (Math.abs(other.x - edgeX) <= EPS || Math.abs(other.x + od.w - edgeX) <= EPS) {
        hasMatch = true;
        minY = Math.min(minY, other.y);
        maxY = Math.max(maxY, other.y + od.h);
      }
    });
    if (hasMatch && maxY > minY) {
      const guide = document.createElement('div');
      guide.className = 'canvas-wall-guide is-vertical';
      guide.style.left = `${edgeX}px`;
      guide.style.top = `${minY}px`;
      guide.style.height = `${maxY - minY}px`;
      canvas.appendChild(guide);
    }
  });

  yEdges.forEach((edgeY) => {
    let minX = room.x;
    let maxX = room.x + dim.w;
    let hasMatch = false;
    activeCustomRoomsList.forEach((other) => {
      if (other.id === room.id) return;
      const od = getRoomPixelDimensions(other);
      if (Math.abs(other.y - edgeY) <= EPS || Math.abs(other.y + od.h - edgeY) <= EPS) {
        hasMatch = true;
        minX = Math.min(minX, other.x);
        maxX = Math.max(maxX, other.x + od.w);
      }
    });
    if (hasMatch && maxX > minX) {
      const guide = document.createElement('div');
      guide.className = 'canvas-wall-guide is-horizontal';
      guide.style.top = `${edgeY}px`;
      guide.style.left = `${minX}px`;
      guide.style.width = `${maxX - minX}px`;
      canvas.appendChild(guide);
    }
  });
}

// Dragging a room slides the shared wall: the neighbour on the leading side gives way and the one behind expands, so the tiled floorplan never opens a gap.
function slideRoomWalls(room, deltaX, deltaY, canvasW, canvasH) {
  const MIN_ROOM_PX = 24;
  const dim = getRoomPixelDimensions(room);
  const horizontal = Math.abs(deltaX) >= Math.abs(deltaY);
  const changes = [];

  if (horizontal) {
    let dx = Math.round(deltaX);
    if (!dx) return true;
    let lower = -room.x;
    let upper = canvasW - (room.x + dim.w);
    let hasLeft = false;
    let hasRight = false;
    for (const other of activeCustomRoomsList) {
      if (other.id === room.id) continue;
      const d = getRoomPixelDimensions(other);
      if (!(room.y < other.y + d.h && room.y + dim.h > other.y)) continue;
      if (Math.abs(other.x - (room.x + dim.w)) <= 1) {
        hasRight = true;
        upper = Math.min(upper, other.x + d.w - (room.x + dim.w) - MIN_ROOM_PX);
      } else if (Math.abs(other.x + d.w - room.x) <= 1) {
        hasLeft = true;
        lower = Math.max(lower, other.x + MIN_ROOM_PX - room.x);
      }
    }
    dx = Math.max(lower, Math.min(upper, dx));
    if (dx > 0 && !hasLeft && room.x <= 1) dx = 0;
    if (dx < 0 && !hasRight && room.x + dim.w >= canvasW - 1) dx = 0;
    if (!dx) return true;

    const newLeft = room.x + dx;
    const newRight = newLeft + dim.w;
    for (const other of activeCustomRoomsList) {
      if (other.id === room.id) continue;
      const d = getRoomPixelDimensions(other);
      if (!(room.y < other.y + d.h && room.y + dim.h > other.y)) continue;
      if (Math.abs(other.x - (room.x + dim.w)) <= 1) {
        changes.push({ room: other, x: newRight, w: other.x + d.w - newRight });
      } else if (Math.abs(other.x + d.w - room.x) <= 1) {
        changes.push({ room: other, w: newLeft - other.x });
      }
    }

    room.x = newLeft;
    changes.forEach((change) => {
      if (typeof change.x === 'number') change.room.x = change.x;
      change.room.w = parseFloat((change.w / 50).toFixed(4));
    });
  } else {
    let dy = Math.round(deltaY);
    if (!dy) return true;
    let lower = -room.y;
    let upper = canvasH - (room.y + dim.h);
    let hasTop = false;
    let hasBottom = false;
    for (const other of activeCustomRoomsList) {
      if (other.id === room.id) continue;
      const d = getRoomPixelDimensions(other);
      if (!(room.x < other.x + d.w && room.x + dim.w > other.x)) continue;
      if (Math.abs(other.y - (room.y + dim.h)) <= 1) {
        hasBottom = true;
        upper = Math.min(upper, other.y + d.h - (room.y + dim.h) - MIN_ROOM_PX);
      } else if (Math.abs(other.y + d.h - room.y) <= 1) {
        hasTop = true;
        lower = Math.max(lower, other.y + MIN_ROOM_PX - room.y);
      }
    }
    dy = Math.max(lower, Math.min(upper, dy));
    if (dy > 0 && !hasTop && room.y <= 1) dy = 0;
    if (dy < 0 && !hasBottom && room.y + dim.h >= canvasH - 1) dy = 0;
    if (!dy) return true;

    const newTop = room.y + dy;
    const newBottom = newTop + dim.h;
    for (const other of activeCustomRoomsList) {
      if (other.id === room.id) continue;
      const d = getRoomPixelDimensions(other);
      if (!(room.x < other.x + d.w && room.x + dim.w > other.x)) continue;
      if (Math.abs(other.y - (room.y + dim.h)) <= 1) {
        changes.push({ room: other, y: newBottom, h: other.y + d.h - newBottom });
      } else if (Math.abs(other.y + d.h - room.y) <= 1) {
        changes.push({ room: other, h: newTop - other.y });
      }
    }

    room.y = newTop;
    changes.forEach((change) => {
      if (typeof change.y === 'number') change.room.y = change.y;
      change.room.l = parseFloat((change.h / 50).toFixed(4));
    });
  }
  return true;
}

function refreshRoomGeometryUI(room) {
  const d = getRoomPixelDimensions(room);
  document.querySelectorAll(`.canvas-room-item[data-room-id="${room.id}"]`).forEach((el) => {
    el.style.left = `${room.x}px`;
    el.style.top = `${room.y}px`;
    el.style.width = `${d.w}px`;
    el.style.height = `${d.h}px`;
    el.querySelectorAll('.cri-edge-dim.dim-top, .cri-edge-dim.dim-bottom').forEach((tag) => {
      tag.textContent = room.w.toFixed(1);
    });
    el.querySelectorAll('.cri-edge-dim.dim-left, .cri-edge-dim.dim-right').forEach((tag) => {
      tag.textContent = room.l.toFixed(1);
    });
    const areaTag = el.querySelector('.cri-area-tag');
    if (areaTag) areaTag.textContent = `${(room.w * room.l).toFixed(1)} m²`;
  });
  updateRoomInspectorValues(room);
}

function syncCanvasRoomsFromData(before, canvasW, canvasH) {
  const props = customPropertiesByFloor[currentCustomizerFloor] || [];
  activeCustomRoomsList.forEach((room) => {
    const prev = before.find((item) => item.id === room.id);
    if (!prev) return;
    const dx = room.x - prev.x;
    const dy = room.y - prev.y;
    if (!dx && !dy) return;

    document.querySelectorAll(`.canvas-room-item[data-room-id="${room.id}"]`).forEach((el) => {
      el.style.left = `${room.x}px`;
      el.style.top = `${room.y}px`;
    });

    props.forEach((p) => {
      if (p.roomId !== room.id) return;
      const nextX = Math.max(0, Math.min(canvasW - (p.w || 38), p.x + dx));
      const nextY = Math.max(0, Math.min(canvasH - (p.h || 38) - 24, p.y + dy));
      if (checkPropertiesCollision(p.id, nextX, nextY, p.w || 38, p.h || 38)) return;
      p.x = nextX;
      p.y = nextY;
      document.querySelectorAll(`.canvas-property-item[data-prop-id="${p.id}"]`).forEach((el) => {
        el.style.left = `${nextX}px`;
        el.style.top = `${nextY}px`;
      });
    });
  });
}

function initCanvasDragHandlers(targetContainerId) {
  bindPaletteDragHandlers();
  const container = targetContainerId ? document.getElementById(targetContainerId) : null;
  const canvases = container
    ? container.querySelectorAll('.custom-land-canvas')
    : document.querySelectorAll('.custom-land-canvas');
  if (!canvases || canvases.length === 0) return;

  canvases.forEach(canvas => {

    let activeMode = null;
    let activeRoomId = null;
    let activeRoomEl = null;
    let activePropId = null;
    let activePropEl = null;
    let startX = 0;
    let startY = 0;
    let startLeft = 0;
    let startTop = 0;
    let startPropLeft = 0;
    let startPropTop = 0;
    let startW = 0;
    let startL = 0;
    let gestureSnapshot = null;
    let gesturePropSnapshot = null;
    const SCALE = 50;
    const ROOM_DRAG_GAP = 4;

    canvas.onpointerdown = (e) => {
      const handle = e.target.closest('.cri-resize-handle');
      const roomEl = e.target.closest('.canvas-room-item');
      const propEl = e.target.closest('.canvas-property-item');
      if (e.target.closest('.cri-del-btn') || e.target.closest('.cpi-del-btn')) return;

      if (propEl) {
        activeMode = 'drag-prop';
        activePropEl = propEl;
        activePropId = propEl.getAttribute('data-prop-id');
        selectedCustomPropertyId = activePropId;
        gesturePropSnapshot = captureFurnitureSnapshot();

        document.querySelectorAll('.canvas-property-item').forEach(el => {
          el.classList.toggle('is-selected', el.getAttribute('data-prop-id') === activePropId);
        });
        updateFurniturePropertyPanel();

        const lockedProp = (customPropertiesByFloor[currentCustomizerFloor] || []).find(item => item.id === activePropId);
        if (lockedProp && lockedProp.locked) {
          showAppToast('Posisi furnitur terkunci. Buka kunci untuk memindahkan.', 1800);
          activeMode = null;
          activePropEl = null;
          activePropId = null;
          e.stopPropagation();
          e.preventDefault();
          return;
        }

        startPropLeft = parseInt(propEl.style.left, 10) || propEl.offsetLeft || 0;
        startPropTop = parseInt(propEl.style.top, 10) || propEl.offsetTop || 0;
        startX = e.clientX;
        startY = e.clientY;

        try { propEl.setPointerCapture(e.pointerId); } catch (_) { }
        e.stopPropagation();
        e.preventDefault();
        return;
      }

      if (handle) {
        activeMode = handle.getAttribute('data-action');
        activeRoomEl = handle.closest('.canvas-room-item');
        activeRoomId = activeRoomEl.getAttribute('data-room-id');
        selectCustomRoom(activeRoomId, e);

        const room = activeCustomRoomsList.find(r => r.id === activeRoomId);
        if (!room) return;

        startW = room.w;
        startL = room.l;
        startLeft = room.x;
        startTop = room.y;
        startX = e.clientX;
        startY = e.clientY;
        gestureSnapshot = captureRoomSnapshot();

        try { handle.setPointerCapture(e.pointerId); } catch (_) { }
        e.stopPropagation();
        e.preventDefault();
        return;
      }

      if (roomEl) {
        activeMode = 'drag';
        activeRoomEl = roomEl;
        activeRoomId = roomEl.getAttribute('data-room-id');
        selectCustomRoom(activeRoomId, e);

        const room = activeCustomRoomsList.find(r => r.id === activeRoomId);
        if (!room) return;

        startLeft = parseInt(roomEl.style.left, 10) || roomEl.offsetLeft || 0;
        startTop = parseInt(roomEl.style.top, 10) || roomEl.offsetTop || 0;
        startX = e.clientX;
        startY = e.clientY;
        gestureSnapshot = captureRoomSnapshot();

        try { roomEl.setPointerCapture(e.pointerId); } catch (_) { }
        e.stopPropagation();
        e.preventDefault();
      }
    };

    canvas.onpointermove = (e) => {
      if (!activeMode) return;

      const dragZoom = getDenahFrameZoom(canvas);

      const bounds = canvasPxByFloor[currentCustomizerFloor] || { w: 300, h: 525 };
      const canvasW = bounds.w;
      const canvasH = bounds.h;
      const maxWm = parseFloat((canvasW / SCALE).toFixed(1));
      const maxLm = parseFloat((canvasH / SCALE).toFixed(1));

      if (activeMode === 'drag-prop') {
        if (!activePropEl) return;
        const dx = (e.clientX - startX) / dragZoom;
        const dy = (e.clientY - startY) / dragZoom;
        let newLeft = startPropLeft + dx;
        let newTop = startPropTop + dy;

        const props = customPropertiesByFloor[currentCustomizerFloor] || [];
        const p = props.find(item => item.id === activePropId);
        const propW = (p && p.w) || activePropEl.offsetWidth || 38;
        const propH = (p && p.h) || activePropEl.offsetHeight || 38;
        const rot = (p && p.rotation) || 0;
        const maxW = canvasW - propW;
        const maxH = canvasH - propH - 24;

        newLeft = Math.max(0, Math.min(maxW, newLeft));
        newTop = Math.max(0, Math.min(maxH, newTop));

        // 4px snapping
        newLeft = Math.round(newLeft / 4) * 4;
        newTop = Math.round(newTop / 4) * 4;

        const targetRoom = findRoomFullyContainingRect(newLeft, newTop, propW, propH, rot);
        const collides = checkPropertiesCollision(activePropId, newLeft, newTop, propW, propH, rot);
        activePropEl.classList.toggle('is-collision', Boolean(collides || !targetRoom));
        activePropEl.dataset.dropRoomId = targetRoom ? targetRoom.id : '';
        activePropEl.style.left = `${newLeft}px`;
        activePropEl.style.top = `${newTop}px`;

        if (p) {
          p.x = newLeft;
          p.y = newTop;
        }
        return;
      }

      if (!activeRoomEl) return;
      const room = activeCustomRoomsList.find(r => r.id === activeRoomId);
      if (!room) return;

      if (activeMode === 'drag') {
        const dx = (e.clientX - startX) / dragZoom;
        const dy = (e.clientY - startY) / dragZoom;
        let newLeft = startLeft + dx;
        let newTop = startTop + dy;

        const maxW = canvasW - activeRoomEl.offsetWidth;
        const maxH = canvasH - activeRoomEl.offsetHeight;

        newLeft = Math.max(0, Math.min(maxW, newLeft));
        newTop = Math.max(0, Math.min(maxH, newTop));

        // 5px snapping
        newLeft = Math.round(newLeft / 5) * 5;
        newTop = Math.round(newTop / 5) * 5;

        const rDim = getRoomPixelDimensions(room);
        const snapped = snapRoomDragPosition(room, newLeft, newTop, rDim.w, rDim.h, canvasW, canvasH);
        newLeft = snapped.x;
        newTop = snapped.y;

        const before = activeCustomRoomsList.map(r => ({ id: r.id, x: r.x, y: r.y, w: r.w, l: r.l }));
        const restoreBefore = () => before.forEach(snap => {
          const target = activeCustomRoomsList.find(r => r.id === snap.id);
          if (target) {
            target.x = snap.x;
            target.y = snap.y;
            target.w = snap.w;
            target.l = snap.l;
          }
        });

        const prevX = room.x;
        const prevY = room.y;
        const moveX = newLeft - prevX;
        const moveY = newTop - prevY;
        const hasOverlapAtTarget = activeCustomRoomsList.some((other) => {
          if (other.id === room.id) return false;
          const od = getRoomPixelDimensions(other);
          const separatedAtStart = startLeft + rDim.w + ROOM_DRAG_GAP <= other.x
            || other.x + od.w + ROOM_DRAG_GAP <= startLeft
            || startTop + rDim.h + ROOM_DRAG_GAP <= other.y
            || other.y + od.h + ROOM_DRAG_GAP <= startTop;
          if (!separatedAtStart) {
            return rectsOverlap(newLeft, newTop, rDim.w, rDim.h, other.x, other.y, od.w, od.h, 1);
          }
          return !(newLeft + rDim.w + ROOM_DRAG_GAP <= other.x
            || other.x + od.w + ROOM_DRAG_GAP <= newLeft
            || newTop + rDim.h + ROOM_DRAG_GAP <= other.y
            || other.y + od.h + ROOM_DRAG_GAP <= newTop);
        });

        const applied = !hasOverlapAtTarget;
        if (applied) {
          room.x = newLeft;
          room.y = newTop;
        } else {
          restoreBefore();
          activeRoomEl.classList.add('is-collision');
          return;
        }

        activeRoomEl.classList.remove('is-collision');
        syncCanvasRoomsFromData(before, canvasW, canvasH);
        clampPropertiesToRooms();
        activeCustomRoomsList.forEach(refreshRoomGeometryUI);
        renderWallAlignmentGuides(room, canvas);
        updateCustomTotalAreaUI();
        return;
      } else {
        // 8-Direction Resize Actions: each edge drag also resizes the flush neighbour so no gap opens.
        const isEast = activeMode === 'resize-e' || activeMode === 'resize-se' || activeMode === 'resize-ne';
        const isWest = activeMode === 'resize-w' || activeMode === 'resize-sw' || activeMode === 'resize-nw';
        const isSouth = activeMode === 'resize-s' || activeMode === 'resize-se' || activeMode === 'resize-sw';
        const isNorth = activeMode === 'resize-n' || activeMode === 'resize-ne' || activeMode === 'resize-nw';
        const dxPx = (e.clientX - startX) / dragZoom;
        const dyPx = (e.clientY - startY) / dragZoom;

        let changed = false;
        if (isEast || isWest) {
          const proposedEdge = isEast
            ? startLeft + Math.round(startW * SCALE) + dxPx
            : startLeft + dxPx;
          changed = applyRoomEdgeResize(room, isEast ? 'east' : 'west', proposedEdge) || changed;
        }
        if (isSouth || isNorth) {
          const proposedEdge = isSouth
            ? startTop + Math.round(startL * SCALE) + dyPx
            : startTop + dyPx;
          changed = applyRoomEdgeResize(room, isSouth ? 'south' : 'north', proposedEdge) || changed;
        }

        if (!changed) return;

        let hasAnyOverlap = false;
        for (let i = 0; i < activeCustomRoomsList.length && !hasAnyOverlap; i += 1) {
          const a = activeCustomRoomsList[i];
          const da = getRoomPixelDimensions(a);
          for (let j = i + 1; j < activeCustomRoomsList.length; j += 1) {
            const b = activeCustomRoomsList[j];
            const db = getRoomPixelDimensions(b);
            if (rectsOverlap(a.x, a.y, da.w, da.h, b.x, b.y, db.w, db.h, 1)) {
              hasAnyOverlap = true;
              break;
            }
          }
        }
        if (hasAnyOverlap) {
          restoreRoomSnapshot(gestureSnapshot);
          clampPropertiesToRooms();
          activeCustomRoomsList.forEach(refreshRoomGeometryUI);
          return;
        }

        activeRoomEl.classList.remove('is-collision');
        clampPropertiesToRooms();
        activeCustomRoomsList.forEach(refreshRoomGeometryUI);
        renderWallAlignmentGuides(room, canvas);
        updateCustomTotalAreaUI();

        const badge = activeRoomEl.querySelector('.cri-dim-badge');
        if (badge) badge.textContent = `${room.w.toFixed(1)} × ${room.l.toFixed(1)}m`;
        const areaTag = activeRoomEl.querySelector('.cri-area-tag');
        if (areaTag) areaTag.textContent = `${(room.w * room.l).toFixed(1)} m²`;
      }
    };

    const endDragOrResize = (e) => {
      if (activeMode === 'drag-prop' && activePropEl) {
        activePropEl.classList.remove('is-collision');
        const props = customPropertiesByFloor[currentCustomizerFloor] || [];
        const p = props.find(item => item.id === activePropId);
        if (p) {
          const propW = p.w || 38;
          const propH = p.h || 38;
          const rot = p.rotation || 0;
          const targetRoom = findRoomFullyContainingRect(p.x, p.y, propW, propH, rot);
          let blockedMessage = '';
          if (!targetRoom) {
            blockedMessage = 'Properti tidak boleh berada di sekat atau di luar ruangan! Posisi dikembalikan.';
          } else if (checkPropertiesCollision(p.id, p.x, p.y, propW, propH, rot)) {
            blockedMessage = 'Properti tidak boleh menimpa properti lain! Posisi dikembalikan.';
          } else if (!movePropertyToRoom(p, targetRoom)) {
            blockedMessage = `Ruangan "${targetRoom.name}" sudah berisi 10 furnitur. Posisi dikembalikan.`;
          }

          if (blockedMessage) {
            p.x = startPropLeft;
            p.y = startPropTop;
            activePropEl.style.left = `${startPropLeft}px`;
            activePropEl.style.top = `${startPropTop}px`;
            showAppToast(blockedMessage, 2200);
          } else {
            if (gesturePropSnapshot) {
              const after = captureFurnitureSnapshot();
              if (JSON.stringify(gesturePropSnapshot.props) !== JSON.stringify(after.props)) {
                recordFurnitureHistory(gesturePropSnapshot);
              }
            }
            const containerId = activePropEl.closest('.denahku-studio-wrapper')?.dataset.containerId;
            if (containerId) {
              rerenderRoomsAndInspector(containerId);
              refreshOpenStudioDrawer();
            }
            updateFurniturePropertyPanel();
            showAppToast(`Furnitur "${p.name.split(' (')[0]}" dipindah ke ${targetRoom.name}.`, 1800);
          }
        }
        gesturePropSnapshot = null;
        activeMode = null;
        activePropEl = null;
        activePropId = null;
        return;
      }

      if (activeMode && activeRoomEl) {
        activeRoomEl.classList.remove('is-collision');
        const room = activeCustomRoomsList.find(r => r.id === activeRoomId);
        if (room) {
          const rDim = getRoomPixelDimensions(room);
          if (checkRoomsCollision(room.id, room.x, room.y, rDim.w, rDim.h)) {
            room.x = startLeft;
            room.y = startTop;
            activeRoomEl.style.left = `${startLeft}px`;
            activeRoomEl.style.top = `${startTop}px`;
            const toast = document.getElementById('appToast');
            if (toast) {
              toast.textContent = 'Ruangan tidak dapat tertumpuk! Posisi dikembalikan.';
              toast.classList.add('is-show');
              setTimeout(() => toast.classList.remove('is-show'), 2000);
            }
          }
        }
        clearWallAlignmentGuides(canvas);
        refreshStudioMinimaps();
        refreshStudioSelectionChips();
        activeMode = null;
        activeRoomEl = null;
        activeRoomId = null;
        gestureSnapshot = null;
      }
    };

    canvas.onpointerup = endDragOrResize;
    canvas.onpointercancel = endDragOrResize;
  });
}

let paletteDrag = null;
let paletteDragSuppressClickUntil = 0;

let html5DraggedProp = null;
let html5DraggedRoom = null;

function onPropertyPaletteDragStart(event, propKey, containerId) {
  html5DraggedProp = { propKey, containerId };
  if (event.dataTransfer) {
    event.dataTransfer.setData('text/plain', propKey);
    event.dataTransfer.effectAllowed = 'copy';
  }
}

function onPropertyPaletteDragEnd() {
  html5DraggedProp = null;
  document.querySelectorAll('.canvas-drop-preview').forEach((el) => el.remove());
  document.querySelectorAll('.custom-land-canvas.is-drop-target').forEach((el) => el.classList.remove('is-drop-target'));
}

function onRoomPaletteDragStart(event, roomType, containerId) {
  html5DraggedRoom = { roomType, containerId };
  if (event.dataTransfer) {
    event.dataTransfer.setData('text/plain', `room:${roomType}`);
    event.dataTransfer.effectAllowed = 'copy';
  }
}

function onRoomPaletteDragEnd() {
  html5DraggedRoom = null;
  document.querySelectorAll('.canvas-drop-preview').forEach((el) => el.remove());
  document.querySelectorAll('.custom-land-canvas.is-drop-target').forEach((el) => el.classList.remove('is-drop-target'));
}

function updateStudioMouseCoords(event, containerId) {
  const canvas = document.getElementById(`${containerId}_customLandCanvas`) || event.currentTarget;
  if (!canvas) return;
  const zoom = getDenahFrameZoom(canvas) || 1;
  const rect = canvas.getBoundingClientRect();
  const xPx = Math.max(0, Math.round((event.clientX - rect.left) / zoom));
  const yPx = Math.max(0, Math.round((event.clientY - rect.top) / zoom));
  const xMm = Math.round(xPx * PX_TO_MM);
  const yMm = Math.round(yPx * PX_TO_MM);
  const coordsEl = document.getElementById(`${containerId}_mouseCoords`);
  if (coordsEl) coordsEl.textContent = `Mouse: ${xMm} mm, ${yMm} mm`;
  updateStudioZoomReadouts(containerId, zoom);
}

function onCanvasPropertyDragOver(event, containerId) {
  event.preventDefault();
  const canvas = event.currentTarget;
  if (!canvas) return;
  canvas.classList.add('is-drop-target');
  updateStudioMouseCoords(event, containerId);

  if (html5DraggedRoom) {
    const sample = ROOM_CATALOG_PALETTE.find(p => p.type === html5DraggedRoom.roomType);
    if (!sample) return;
    const zoom = getDenahFrameZoom(canvas) || 1;
    const rect = canvas.getBoundingClientRect();
    const dropX = (event.clientX - rect.left) / zoom;
    const dropY = (event.clientY - rect.top) / zoom;
    const pW = Math.round(sample.w * 50);
    const pH = Math.round(sample.l * 50);
    const bounds = canvasPxByFloor[currentCustomizerFloor] || { w: 300, h: 525 };
    const px = Math.max(0, Math.min(bounds.w - pW, Math.round(dropX - pW / 2)));
    const py = Math.max(0, Math.min(bounds.h - pH, Math.round(dropY - pH / 2)));
    const collides = px + pW > bounds.w + 1 || py + pH > bounds.h + 1
      || Boolean(checkRoomsCollision('__preview__', px, py, pW, pH));
    if (event.dataTransfer) event.dataTransfer.dropEffect = collides ? 'none' : 'copy';
    let roomPreview = canvas.querySelector('.canvas-drop-preview');
    if (!roomPreview) {
      roomPreview = document.createElement('div');
      roomPreview.className = 'canvas-drop-preview';
      canvas.appendChild(roomPreview);
    }
    roomPreview.style.left = `${px}px`;
    roomPreview.style.top = `${py}px`;
    roomPreview.style.width = `${pW}px`;
    roomPreview.style.height = `${pH}px`;
    roomPreview.classList.toggle('is-collision', collides);
    return;
  }

  const propKey = (html5DraggedProp && html5DraggedProp.propKey) || (event.dataTransfer && event.dataTransfer.getData('text/plain'));
  const propDef = propKey ? ROOM_PROPERTY_CATALOG[propKey] : null;
  if (!propDef) return;

  const zoom = getDenahFrameZoom(canvas) || 1;
  const rect = canvas.getBoundingClientRect();
  const dropX = (event.clientX - rect.left) / zoom;
  const dropY = (event.clientY - rect.top) / zoom;
  const room = findRoomAtPoint(dropX, dropY);
  const propSize = getPropertyPixelSize(propDef);
  const pW = propSize.w;
  const pH = propSize.h;
  const px = Math.round(dropX - pW / 2);
  const py = Math.round(dropY - pH / 2);
  const collides = Boolean(checkPropertiesCollision('__preview__', px, py, pW, pH, 0)) || !room;

  if (event.dataTransfer) {
    event.dataTransfer.dropEffect = collides ? 'none' : 'copy';
  }

  let preview = canvas.querySelector('.canvas-drop-preview');
  if (!preview) {
    preview = document.createElement('div');
    preview.className = 'canvas-drop-preview';
    canvas.appendChild(preview);
  }
  preview.style.left = `${px}px`;
  preview.style.top = `${py}px`;
  preview.style.width = `${pW}px`;
  preview.style.height = `${pH}px`;
  preview.classList.toggle('is-collision', collides);
}

function onCanvasPropertyDragLeave(event) {
  const canvas = event.currentTarget;
  if (!canvas || canvas.contains(event.relatedTarget)) return;
  canvas.classList.remove('is-drop-target');
  canvas.querySelectorAll('.canvas-drop-preview').forEach((el) => el.remove());
}

function onCanvasPropertyDrop(event, containerId) {
  event.preventDefault();
  const canvas = event.currentTarget;
  if (!canvas) return;
  canvas.classList.remove('is-drop-target');
  canvas.querySelectorAll('.canvas-drop-preview').forEach((el) => el.remove());

  if (html5DraggedRoom) {
    const roomDrag = html5DraggedRoom;
    html5DraggedRoom = null;
    const zoom = getDenahFrameZoom(canvas) || 1;
    const rect = canvas.getBoundingClientRect();
    const dropX = (event.clientX - rect.left) / zoom;
    const dropY = (event.clientY - rect.top) / zoom;
    addRoomFromPalette(roomDrag.roomType, roomDrag.containerId || containerId, { x: dropX, y: dropY });
    return;
  }

  const propKey = (html5DraggedProp && html5DraggedProp.propKey) || (event.dataTransfer && event.dataTransfer.getData('text/plain'));
  html5DraggedProp = null;
  if (!propKey || !ROOM_PROPERTY_CATALOG[propKey]) return;

  const zoom = getDenahFrameZoom(canvas) || 1;
  const rect = canvas.getBoundingClientRect();
  const dropX = (event.clientX - rect.left) / zoom;
  const dropY = (event.clientY - rect.top) / zoom;
  const room = findRoomAtPoint(dropX, dropY);
  if (!room) {
    showAppToast('Letakkan furnitur di dalam ruangan pada kanvas.', 2200);
    return;
  }
  const added = addPropertyToRoom(room.id, propKey, containerId, { x: dropX, y: dropY });
  if (added) closeStudioDrawer();
}

function bindPaletteDragHandlers() {
  if (window.__paletteDragBound) return;
  window.__paletteDragBound = true;

  document.addEventListener('keydown', (event) => {
    if (!isCustomDenahStudioActive) return;
    if (event.target && (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA')) return;
    const isMod = event.ctrlKey || event.metaKey;
    if (!isMod) return;
    if (event.key.toLowerCase() === 'z' && !event.shiftKey) {
      event.preventDefault();
      undoFurnitureAction();
    } else if (event.key.toLowerCase() === 'y' || (event.key.toLowerCase() === 'z' && event.shiftKey)) {
      event.preventDefault();
      redoFurnitureAction();
    }
  });

  document.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || paletteDrag) return;
    const card = event.target.closest('[data-prop-palette-key], [data-room-palette-type]');
    if (!card) return;
    // Let native HTML5 drag-and-drop handle mouse drags for furniture cards
    if (card.hasAttribute('data-prop-palette-key') && event.pointerType === 'mouse') return;
    const drawer = card.closest('[data-drawer-container]');
    paletteDrag = {
      card,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      active: false,
      ghost: null,
      propKey: card.getAttribute('data-prop-palette-key'),
      roomType: card.getAttribute('data-room-palette-type'),
      containerId: drawer
        ? drawer.getAttribute('data-drawer-container')
        : (card.getAttribute('data-palette-container') || document.querySelector('.denahku-studio-wrapper')?.dataset.containerId || '')
    };
    window.addEventListener('pointermove', onPaletteDragMove, { passive: false });
    window.addEventListener('pointerup', onPaletteDragEnd);
    window.addEventListener('pointercancel', onPaletteDragEnd);
  }, { passive: true });

  document.addEventListener('click', (event) => {
    if (Date.now() > paletteDragSuppressClickUntil) return;
    if (!event.target.closest('[data-prop-palette-key], [data-room-palette-type]')) return;
    event.preventDefault();
    event.stopPropagation();
  }, true);
}

function startPaletteDrag(event) {
  const card = paletteDrag.card;
  paletteDrag.active = true;
  document.body.classList.add('is-palette-dragging');

  const ghost = card.cloneNode(true);
  ghost.removeAttribute('onclick');
  ghost.classList.remove('is-active');
  ghost.classList.add('palette-drag-ghost');
  ghost.setAttribute('aria-hidden', 'true');
  ghost.style.left = `${event.clientX}px`;
  ghost.style.top = `${event.clientY}px`;
  document.body.appendChild(ghost);
  paletteDrag.ghost = ghost;
}

function getPaletteDropCanvas(clientX, clientY) {
  const el = document.elementFromPoint(clientX, clientY);
  return el ? el.closest('.custom-land-canvas') : null;
}

function highlightPaletteDropTarget(canvas) {
  document.querySelectorAll('.custom-land-canvas.is-drop-target').forEach((el) => {
    if (el !== canvas) el.classList.remove('is-drop-target');
  });
  if (canvas) canvas.classList.add('is-drop-target');
}

function onPaletteDragMove(event) {
  if (!paletteDrag) return;
  if (!paletteDrag.active) {
    const distance = Math.hypot(event.clientX - paletteDrag.startX, event.clientY - paletteDrag.startY);
    if (distance < 8) return;
    startPaletteDrag(event);
  }
  event.preventDefault();
  if (paletteDrag.ghost) {
    paletteDrag.ghost.style.left = `${event.clientX}px`;
    paletteDrag.ghost.style.top = `${event.clientY}px`;
  }
  highlightPaletteDropTarget(getPaletteDropCanvas(event.clientX, event.clientY));
}

function onPaletteDragEnd(event) {
  if (!paletteDrag) return;
  window.removeEventListener('pointermove', onPaletteDragMove);
  window.removeEventListener('pointerup', onPaletteDragEnd);
  window.removeEventListener('pointercancel', onPaletteDragEnd);

  const drag = paletteDrag;
  paletteDrag = null;

  if (!drag.active) return;

  paletteDragSuppressClickUntil = Date.now() + 400;
  const canvas = event.type === 'pointercancel' ? null : getPaletteDropCanvas(event.clientX, event.clientY);
  highlightPaletteDropTarget(null);
  document.body.classList.remove('is-palette-dragging');
  if (drag.ghost) drag.ghost.remove();

  if (!canvas) return;

  const zoom = getDenahFrameZoom(canvas) || 1;
  const rect = canvas.getBoundingClientRect();
  const dropX = (event.clientX - rect.left) / zoom;
  const dropY = (event.clientY - rect.top) / zoom;
  const dropPoint = { x: dropX, y: dropY };
  let added = false;

  if (drag.propKey) {
    const room = findRoomAtPoint(dropX, dropY);
    if (!room) {
      showAppToast('Letakkan furnitur di dalam ruangan pada kanvas.', 2200);
      return;
    }
    added = addPropertyToRoom(room.id, drag.propKey, drag.containerId, dropPoint);
  } else if (drag.roomType) {
    added = addRoomFromPalette(drag.roomType, drag.containerId, dropPoint);
  }

  if (added) closeStudioDrawer();
}


/* ==========================================================================
   OFFICIAL NOVEMBER 2026 PRICELIST & PACKAGE TIER SPECIFICATIONS
   ========================================================================== */
const PRICELIST_30_UNITS = [
  // NAGOYA (14 Units) - Pricelist Konsumen Desember 2026 (Tipe Awal: CK, CT12, CT24, KPR)
  { id: 'A.02', altId: 'A.2', cluster: 'nagoya', lt: 88, lb: 95, ck: 990000000, ct12: 1040000000, ct24: 1139000000, kpr: 1040000000, tier: 'platinum', ecoLb: [70, 95] },
  { id: 'A.03', altId: 'A.3', cluster: 'nagoya', lt: 88, lb: 95, ck: 975000000, ct12: 1024000000, ct24: 1122000000, kpr: 1024000000, tier: 'platinum', ecoLb: [70, 95] },
  { id: 'A.04', altId: 'A.4', cluster: 'nagoya', lt: 88, lb: 95, ck: 955000000, ct12: 1003000000, ct24: 1099000000, kpr: 1003000000, tier: 'platinum', ecoLb: [70, 95] },
  { id: 'A.05', altId: 'A.5', cluster: 'nagoya', lt: 88, lb: 95, ck: 860000000, ct12: 903000000, ct24: 989000000, kpr: 903000000, tier: 'platinum', ecoLb: [70, 95] },
  { id: 'A.06', altId: 'A.6', cluster: 'nagoya', lt: 88, lb: 95, ck: 860000000, ct12: 903000000, ct24: 989000000, kpr: 903000000, tier: 'platinum', ecoLb: [70, 95] },
  { id: 'A.07', altId: 'A.7', cluster: 'nagoya', lt: 88, lb: 95, ck: 955000000, ct12: 1003000000, ct24: 1099000000, kpr: 1003000000, tier: 'platinum', ecoLb: [70, 95] },
  { id: 'A.08', altId: 'A.8', cluster: 'nagoya', lt: 88, lb: 95, ck: 985000000, ct12: 1035000000, ct24: 1133000000, kpr: 1035000000, tier: 'platinum', ecoLb: [70, 95] },
  { id: 'A.09', altId: 'A.9', cluster: 'nagoya', lt: 88, lb: 95, ck: 1005000000, ct12: 1056000000, ct24: 1156000000, kpr: 1056000000, tier: 'platinum', ecoLb: [70, 95] },
  { id: 'B.02', altId: 'B.2', cluster: 'nagoya', lt: 63, lb: 75, ck: 698000000, ct12: 733000000, ct24: 803000000, kpr: 733000000, tier: 'gold', ecoLb: [60, 75] },
  { id: 'B.03', altId: 'B.3', cluster: 'nagoya', lt: 63, lb: 75, ck: 698000000, ct12: 733000000, ct24: 803000000, kpr: 733000000, tier: 'gold', ecoLb: [60, 75] },
  { id: 'B.04', altId: 'B.4', cluster: 'nagoya', lt: 63, lb: 75, ck: 698000000, ct12: 733000000, ct24: 803000000, kpr: 733000000, tier: 'gold', ecoLb: [60, 75] },
  { id: 'B.05', altId: 'B.5', cluster: 'nagoya', lt: 99, lb: 110, ck: 990000000, ct12: 1040000000, ct24: 1139000000, kpr: 1040000000, tier: 'diamond', ecoLb: [80, 110] },
  { id: 'B.06', altId: 'B.6', cluster: 'nagoya', lt: 99, lb: 110, ck: 1120000000, ct12: 1176000000, ct24: 1288000000, kpr: 1176000000, tier: 'diamond', ecoLb: [80, 110] },
  { id: 'B.07', altId: 'B.7', cluster: 'nagoya', lt: 99, lb: 110, ck: 1175000000, ct12: 1234000000, ct24: 1352000000, kpr: 1234000000, tier: 'diamond', ecoLb: [80, 110] },

  // OSAKA (9 Units) - Pricelist Konsumen Desember 2026 (Tipe Awal: CK, CT12, CT24, KPR)
  { id: 'A.01', altId: 'A.1', cluster: 'osaka', lt: 90, lb: 95, ck: 1030000000, ct12: 1082000000, ct24: 1185000000, kpr: 1082000000, tier: 'platinum', ecoLb: [70, 95] },
  { id: 'A.02', altId: 'A.2', cluster: 'osaka', lt: 90, lb: 95, ck: 1000000000, ct12: 1050000000, ct24: 1150000000, kpr: 1050000000, tier: 'platinum', ecoLb: [70, 95] },
  { id: 'A.03', altId: 'A.3', cluster: 'osaka', lt: 90, lb: 95, ck: 900000000, ct12: 945000000, ct24: 1035000000, kpr: 945000000, tier: 'platinum', ecoLb: [70, 95] },
  { id: 'A.04', altId: 'A.4', cluster: 'osaka', lt: 90, lb: 95, ck: 1000000000, ct12: 1050000000, ct24: 1150000000, kpr: 1050000000, tier: 'platinum', ecoLb: [70, 95] },
  { id: 'A.05', altId: 'A.5', cluster: 'osaka', lt: 90, lb: 95, ck: 1030000000, ct12: 1082000000, ct24: 1185000000, kpr: 1082000000, tier: 'platinum', ecoLb: [70, 95] },
  { id: 'A.06', altId: 'A.6', cluster: 'osaka', lt: 100, lb: 95, ck: 1100000000, ct12: 1155000000, ct24: 1265000000, kpr: 1155000000, tier: 'platinum', ecoLb: [70, 95] },
  { id: 'A.07', altId: 'A.7', cluster: 'osaka', lt: 100, lb: 95, ck: 970000000, ct12: 1019000000, ct24: 1116000000, kpr: 1019000000, tier: 'platinum', ecoLb: [70, 95] },
  { id: 'A.08', altId: 'A.8', cluster: 'osaka', lt: 110, lb: 110, ck: 1080000000, ct12: 1134000000, ct24: 1242000000, kpr: 1134000000, tier: 'diamond', ecoLb: [80, 110] },
  { id: 'A.09', altId: 'A.9', cluster: 'osaka', lt: 110, lb: 110, ck: 1235000000, ct12: 1297000000, ct24: 1421000000, kpr: 1297000000, tier: 'diamond', ecoLb: [80, 110] },

  // TOKYO (7 Units) - Pricelist Konsumen Desember 2026 (Tipe Awal: CK, CT12, CT24, KPR)
  { id: 'B.01', altId: 'B.1', cluster: 'tokyo', lt: 90, lb: 95, ck: 1030000000, ct12: 1082000000, ct24: 1185000000, kpr: 1082000000, tier: 'platinum', ecoLb: [70, 95] },
  { id: 'B.02', altId: 'B.2', cluster: 'tokyo', lt: 90, lb: 95, ck: 1010000000, ct12: 1061000000, ct24: 1162000000, kpr: 1061000000, tier: 'platinum', ecoLb: [70, 95] },
  { id: 'B.03', altId: 'B.3', cluster: 'tokyo', lt: 93, lb: 75, ck: 830000000, ct12: 872000000, ct24: 955000000, kpr: 872000000, tier: 'ekonomis', ecoLb: [60, 75] },
  { id: 'B.04', altId: 'B.4', cluster: 'tokyo', lt: 90, lb: 95, ck: 1030000000, ct12: 1082000000, ct24: 1185000000, kpr: 1082000000, tier: 'platinum', ecoLb: [70, 95] },
  { id: 'B.05', altId: 'B.5', cluster: 'tokyo', lt: 90, lb: 95, ck: 1010000000, ct12: 1061000000, ct24: 1162000000, kpr: 1061000000, tier: 'platinum', ecoLb: [70, 95] },
  { id: 'B.06', altId: 'B.6', cluster: 'tokyo', lt: 90, lb: 95, ck: 910000000, ct12: 956000000, ct24: 1047000000, kpr: 956000000, tier: 'platinum', ecoLb: [70, 95] },
  { id: 'B.07', altId: 'B.7', cluster: 'tokyo', lt: 125, lb: 95, ck: 1170000000, ct12: 1229000000, ct24: 1346000000, kpr: 1229000000, tier: 'platinum', ecoLb: [70, 95] }
];

const ECONOMY_DOWNGRADE_PRICES = [
  // Desember 2026 - Opsi downgrade (Paket Ekonomis), sumber: PriceList permintaan Miss Fika
  { id: 'A.02', cluster: 'nagoya', lb: 70, ck: 895000000, ct12: 940000000, ct24: 1030000000, kpr: 940000000 },
  { id: 'A.03', cluster: 'nagoya', lb: 70, ck: 880000000, ct12: 924000000, ct24: 1012000000, kpr: 924000000 },
  { id: 'A.04', cluster: 'nagoya', lb: 70, ck: 860000000, ct12: 903000000, ct24: 989000000, kpr: 903000000 },
  { id: 'A.05', cluster: 'nagoya', lb: 70, ck: 860000000, ct12: 903000000, ct24: 989000000, kpr: 903000000 },
  { id: 'A.06', cluster: 'nagoya', lb: 70, ck: 860000000, ct12: 903000000, ct24: 989000000, kpr: 903000000 },
  { id: 'A.07', cluster: 'nagoya', lb: 70, ck: 860000000, ct12: 903000000, ct24: 989000000, kpr: 903000000 },
  { id: 'A.08', cluster: 'nagoya', lb: 70, ck: 890000000, ct12: 935000000, ct24: 1024000000, kpr: 935000000 },
  { id: 'A.09', cluster: 'nagoya', lb: 70, ck: 905000000, ct12: 951000000, ct24: 1041000000, kpr: 951000000 },
  { id: 'B.02', cluster: 'nagoya', lb: 60, ck: 645000000, ct12: 678000000, ct24: 742000000, kpr: 678000000 },
  { id: 'B.03', cluster: 'nagoya', lb: 60, ck: 645000000, ct12: 678000000, ct24: 742000000, kpr: 678000000 },
  { id: 'B.04', cluster: 'nagoya', lb: 60, ck: 645000000, ct12: 678000000, ct24: 742000000, kpr: 678000000 },
  { id: 'B.05', cluster: 'nagoya', lb: 80, ck: 990000000, ct12: 1040000000, ct24: 1139000000, kpr: 1040000000 },
  { id: 'B.06', cluster: 'nagoya', lb: 80, ck: 1005000000, ct12: 1056000000, ct24: 1156000000, kpr: 1056000000 },
  { id: 'B.07', cluster: 'nagoya', lb: 80, ck: 1055000000, ct12: 1108000000, ct24: 1214000000, kpr: 1108000000 },

  { id: 'A.01', cluster: 'osaka', lb: 70, ck: 935000000, ct12: 982000000, ct24: 1076000000, kpr: 982000000 },
  { id: 'A.02', cluster: 'osaka', lb: 70, ck: 900000000, ct12: 945000000, ct24: 1035000000, kpr: 945000000 },
  { id: 'A.03', cluster: 'osaka', lb: 70, ck: 900000000, ct12: 945000000, ct24: 1035000000, kpr: 945000000 },
  { id: 'A.04', cluster: 'osaka', lb: 70, ck: 900000000, ct12: 945000000, ct24: 1035000000, kpr: 945000000 },
  { id: 'A.05', cluster: 'osaka', lb: 70, ck: 935000000, ct12: 982000000, ct24: 1076000000, kpr: 982000000 },
  { id: 'A.06', cluster: 'osaka', lb: 70, ck: 1005000000, ct12: 1056000000, ct24: 1156000000, kpr: 1056000000 },
  { id: 'A.07', cluster: 'osaka', lb: 70, ck: 970000000, ct12: 1019000000, ct24: 1116000000, kpr: 1019000000 },
  { id: 'A.08', cluster: 'osaka', lb: 80, ck: 1080000000, ct12: 1134000000, ct24: 1242000000, kpr: 1134000000 },
  { id: 'A.09', cluster: 'osaka', lb: 80, ck: 1115000000, ct12: 1171000000, ct24: 1283000000, kpr: 1171000000 },

  { id: 'B.01', cluster: 'tokyo', lb: 70, ck: 935000000, ct12: 982000000, ct24: 1076000000, kpr: 982000000 },
  { id: 'B.02', cluster: 'tokyo', lb: 70, ck: 910000000, ct12: 956000000, ct24: 1047000000, kpr: 956000000 },
  { id: 'B.03', cluster: 'tokyo', lb: 60, ck: 835000000, ct12: 877000000, ct24: 961000000, kpr: 877000000 },
  { id: 'B.04', cluster: 'tokyo', lb: 70, ck: 935000000, ct12: 982000000, ct24: 1076000000, kpr: 982000000 },
  { id: 'B.05', cluster: 'tokyo', lb: 70, ck: 910000000, ct12: 956000000, ct24: 1047000000, kpr: 956000000 },
  { id: 'B.06', cluster: 'tokyo', lb: 70, ck: 910000000, ct12: 956000000, ct24: 1047000000, kpr: 956000000 },
  { id: 'B.07', cluster: 'tokyo', lb: 70, ck: 1070000000, ct12: 1124000000, ct24: 1231000000, kpr: 1124000000 }
];

const PACKAGE_TIER_CONFIG = {
  gold: {
    tier: 'gold',
    name: 'Paket Gold',
    targetLb: 75,
    targetLt: [63],
    priceSummary: 'Rp 698 Juta',
    desc: 'LB 75 m² · Khusus Lahan LT 63 m²',
    filterTitle: 'Lahan Khusus Paket Gold (LT 63 m²)',
    defaultCluster: 'nagoya',
    defaultLot: 'B.02'
  },
  platinum: {
    tier: 'platinum',
    name: 'Paket Platinum',
    targetLb: 95,
    targetLt: [88, 90, 100, 125],
    priceSummary: 'Rp 860 Jt – Rp 1,17 Milyar',
    desc: 'LB 95 m² · Lahan LT 88, 90, 100, 125 m²',
    filterTitle: 'Lahan Sesuai Paket Platinum (LT 88, 90, 100, 125 m²)',
    defaultCluster: 'nagoya',
    defaultLot: 'A.02'
  },
  diamond: {
    tier: 'diamond',
    name: 'Paket Diamond',
    targetLb: 110,
    targetLt: [99, 110],
    priceSummary: 'Rp 990 Jt – Rp 1,24 Milyar',
    desc: 'LB 110 m² · Lahan LT 99 & 110 m²',
    filterTitle: 'Lahan Sesuai Paket Diamond (LT 99 & 110 m²)',
    defaultCluster: 'nagoya',
    defaultLot: 'B.06'
  },
  ekonomis: {
    tier: 'ekonomis',
    name: 'Paket Ekonomis',
    isEco: true,
    priceSummary: 'Mulai Rp 645 Juta',
    desc: 'Fleksibel: Opsi LB Hemat vs Maksimal per Ukuran Lahan',
    filterTitle: 'Semua Lahan (Pilihan Luas Bangunan Fleksibel)',
    ecoMatrix: {
      63: [60, 75],
      88: [70, 95],
      90: [70, 95],
      93: [60, 75],
      99: [80, 110],
      100: [70, 95],
      110: [80, 110],
      125: [70, 95]
    },
    defaultCluster: 'nagoya',
    defaultLot: 'A.05'
  }
};

let currentSelectedPackageTier = null;
let isSiteplanPkgFilterActive = false;
let ecoSelectedLb = {};

function normalizeLotId(rawId) {
  if (!rawId) return '';
  const trimmed = rawId.trim().toUpperCase().replace(/B$/, '');
  // If e.g. "A.1" normalize to "A.01" or match both
  const match = trimmed.match(/^([A-Z])\.?0?(\d+)$/);
  if (match) {
    return `${match[1]}.${match[2].padStart(2, '0')}`;
  }
  return trimmed;
}

function getUnitPricelistData(cluster, lotId) {
  const normId = normalizeLotId(lotId);
  const clusterLower = (cluster || 'nagoya').toLowerCase();
  return PRICELIST_30_UNITS.find(u =>
    u.cluster === clusterLower && (normalizeLotId(u.id) === normId || normalizeLotId(u.altId) === normId)
  ) || null;
}

function getUnitDowngradeData(cluster, lotId) {
  const normId = normalizeLotId(lotId);
  const clusterLower = (cluster || 'nagoya').toLowerCase();
  return ECONOMY_DOWNGRADE_PRICES.find(u => u.cluster === clusterLower && normalizeLotId(u.id) === normId) || null;
}

function getUnitActivePricing(cluster, lotId) {
  const pl = getUnitPricelistData(cluster, lotId);
  if (!pl) return null;
  const cfg = currentSelectedPackageTier ? PACKAGE_TIER_CONFIG[currentSelectedPackageTier] : null;
  if (!cfg || !cfg.isEco) {
    return { lb: pl.lb, ck: pl.ck, ct12: pl.ct12, ct24: pl.ct24, kpr: pl.kpr, options: [], isDowngrade: false };
  }

  const down = getUnitDowngradeData(cluster, lotId);
  const options = (pl.ecoLb && pl.ecoLb.length ? pl.ecoLb : (down ? [down.lb, pl.lb] : [])).slice();
  const lotKey = `${(cluster || 'nagoya').toLowerCase()}_${normalizeLotId(lotId)}`;
  const selectedLb = ecoSelectedLb[lotKey] || options[0] || pl.lb;

  if (down && options.length > 1 && selectedLb === options[0]) {
    return { lb: options[0], ck: down.ck, ct12: down.ct12, ct24: down.ct24, kpr: down.kpr, options, isDowngrade: true };
  }
  return { lb: selectedLb, ck: pl.ck, ct12: pl.ct12, ct24: pl.ct24, kpr: pl.kpr, options, isDowngrade: false };
}

function isLotMatchingPackage(cluster, lotId, packageTier) {
  const tier = packageTier || currentSelectedPackageTier;
  if (!tier) return true;
  const cfg = PACKAGE_TIER_CONFIG[tier];
  if (!cfg) return true;
  if (cfg.isEco) return true; // Ekonomis applies to all lots

  const unitData = getUnitPricelistData(cluster, lotId);
  if (!unitData) {
    // Fallback: check area string in SITEPLAN_DATA
    const sData = SITEPLAN_DATA[cluster];
    if (sData) {
      const lot = sData.lots.find(l => l.id === lotId || normalizeLotId(l.id) === normalizeLotId(lotId));
      if (lot) {
        const ltMatch = (lot.area || '').match(/(\d+)/);
        const lt = ltMatch ? parseInt(ltMatch[1], 10) : 0;
        return cfg.targetLt.includes(lt);
      }
    }
    return false;
  }
  return cfg.targetLt.includes(unitData.lt);
}

function countMatchingLotsInCluster(cluster, packageTier) {
  const sData = SITEPLAN_DATA[cluster];
  if (!sData || !sData.lots) return 0;
  return sData.lots.filter(l => isLotMatchingPackage(cluster, l.id, packageTier)).length;
}

function countTotalMatchingLots(packageTier) {
  let total = 0;
  ['nagoya', 'osaka', 'tokyo'].forEach(c => {
    total += countMatchingLotsInCluster(c, packageTier);
  });
  return total;
}

function formatRupiahJuta(val) {
  if (!val) return 'Rp 650 Juta';
  if (val >= 1000000000) {
    const m = (val / 1000000000).toLocaleString('id-ID', { minimumFractionDigits: 0, maximumFractionDigits: 3 });
    return `Rp ${m} Milyar`;
  }
  const jt = (val / 1000000).toLocaleString('id-ID', { minimumFractionDigits: 0, maximumFractionDigits: 1 });
  return `Rp ${jt} Juta`;
}

let lastSiteplanTrigger = null;

function getMatchingUnitsForPackage(tier) {
  const units = (typeof PRICELIST_30_UNITS !== 'undefined' ? PRICELIST_30_UNITS : []);
  return units.filter(u => isLotMatchingPackage(u.cluster, u.id, tier));
}

function renderPkgSiteplanDropdownContent(tier, selectedCluster = null, selectedLotId = null) {
  const matching = getMatchingUnitsForPackage(tier);
  const clusters = Array.from(new Set(matching.map(u => u.cluster)));
  const cfg = PACKAGE_TIER_CONFIG[tier] || PACKAGE_TIER_CONFIG.gold;
  const activeCluster = (selectedCluster && clusters.includes(selectedCluster))
    ? selectedCluster
    : (clusters.includes(cfg.defaultCluster) ? cfg.defaultCluster : (clusters[0] || 'nagoya'));
  const siteData = (typeof SITEPLAN_DATA !== 'undefined' && SITEPLAN_DATA[activeCluster]) ? SITEPLAN_DATA[activeCluster] : null;
  const lots = siteData ? siteData.lots : [];
  const matchingLots = lots.filter(l => isLotMatchingPackage(activeCluster, l.id, tier));
  const activeLot = (selectedLotId && lots.find(l => l.id === selectedLotId))
    || matchingLots.find(l => !isLotLockedStatus(l.status))
    || matchingLots[0]
    || lots[0]
    || null;

  const lotsChipsHtml = matchingLots.map(lot => {
    const activeClass = activeLot && lot.id === activeLot.id ? 'is-active' : '';
    const st = (lot.status || '').toLowerCase();
    const statusCls = st.includes('booking') ? 'status-booked' : (st.includes('terjual') ? 'status-sold' : 'status-available');
    const lockedCls = isLotLockedStatus(lot.status) ? 'is-status-locked' : '';
    return `
      <button type="button" class="psd-lot-chip ${activeClass} ${statusCls} ${lockedCls}"
        onclick="selectPkgSiteplanLot('${tier}', '${activeCluster}', '${lot.id}', this)"
        data-lot-id="${lot.id}"
        title="${escapeStudioHtml(lot.name)} (${escapeStudioHtml(lot.status)})">
        <strong>${lot.id}</strong>
        <span>${escapeStudioHtml(lot.area || '')}</span>
      </button>
    `;
  }).join('');

  const mapMarkersHtml = lots.map(lot => {
    const isMatch = isLotMatchingPackage(activeCluster, lot.id, tier);
    const isLocked = isLotLockedStatus(lot.status);
    const activeClass = activeLot && lot.id === activeLot.id ? 'is-active' : '';
    const meta = getSiteplanLotRenderMeta(lot);
    const lotTitle = isMatch
      ? `Kavling ${lot.name} (${lot.status})`
      : `Kavling ${lot.id} di luar paket aktif`;
    return `
      <button type="button" class="siteplan-lot-marker psd-map-marker ${meta.extraClass} ${siteplanStatusClass(lot.status)} ${isLocked ? 'is-status-locked' : ''} ${activeClass} ${isMatch ? 'is-pkg-match' : 'is-pkg-dimmed'}"
        style="${meta.style}"
        onclick="selectPkgSiteplanLot('${tier}', '${activeCluster}', '${lot.id}', this)"
        ${isMatch ? '' : 'disabled aria-disabled="true"'}
        data-lot-id="${lot.id}"
        title="${lotTitle}">
        ${meta.outlineHtml}
        <span class="marker-id">${lot.markerLabel || lot.id}</span>
      </button>
    `;
  }).join('');

  const stats = siteData ? siteData.stats : null;
  const mapHtml = siteData ? `
    <div class="psd-map-stats">
      <span>Kavling <strong>${stats.kavling}</strong></span>
      <span>Prasarana <strong>${stats.prasarana}</strong></span>
      <span>Sarana <strong>${stats.sarana}</strong></span>
      <span>RTH <strong>${stats.rth}</strong></span>
    </div>
    <div class="psd-map-wrap">
      <img class="psd-map-img" src="${siteData.img}" alt="Site plan klaster ${activeCluster}" loading="lazy">
      <div class="siteplan-lots-overlay psd-map-overlay">${mapMarkersHtml}</div>
    </div>
    <div class="psd-map-legend" aria-label="Arti warna status kavling">
      <span class="psd-legend-item"><i class="psd-legend-dot is-tersedia"></i>Tersedia</span>
      <span class="psd-legend-item"><i class="psd-legend-dot is-booking"></i>Booking</span>
      <span class="psd-legend-item"><i class="psd-legend-dot is-terjual"></i>Terjual</span>
      <span class="psd-legend-note">Kavling redup di luar paket</span>
    </div>
  ` : '';

  let summaryHtml = '';
  if (activeLot) {
    const prevTier = currentSelectedPackageTier;
    currentSelectedPackageTier = tier;
    const pricing = getUnitActivePricing(activeCluster, activeLot.id);
    currentSelectedPackageTier = prevTier;
    const pl = getUnitPricelistData(activeCluster, activeLot.id);

    let activeLb = pl ? pl.lb : (activeCluster === 'osaka' ? 95 : (activeCluster === 'tokyo' ? 80 : 75));
    let ckVal = pl ? pl.ck : 650000000;

    if (cfg.tier === 'gold') activeLb = 75;
    else if (cfg.tier === 'platinum') activeLb = 95;
    else if (cfg.tier === 'diamond') activeLb = 110;
    else if (cfg.isEco && pricing) {
      activeLb = pricing.lb;
      ckVal = pricing.ck;
    }

    const ltVal = pl ? `${pl.lt} m²` : activeLot.area;
    const fmtPrice = (v) => (typeof formatRupiahJuta === 'function' ? formatRupiahJuta(v) : `Rp ${Math.round(v / 1000000)} Juta`);
    const stLower = (activeLot.status || '').toLowerCase();
    const statusCls = stLower.includes('booking') ? 'status-booked' : (stLower.includes('terjual') ? 'status-sold' : 'status-available');

    const ecoOptsHtml = (cfg.isEco && pricing && pricing.options && pricing.options.length > 1)
      ? `<div class="psd-eco-opts">
          ${pricing.options.map(optLb => `
            <button type="button" class="psd-eco-btn ${optLb === activeLb ? 'is-active' : ''}"
              onclick="selectPkgSiteplanEcoLb('${tier}', '${activeCluster}', '${activeLot.id}', ${optLb}, this)">
              Opsi LB ${optLb} m²
            </button>
          `).join('')}
        </div>`
      : '';

    summaryHtml = `
      <div class="psd-lot-summary">
        <div class="psd-ls-top">
          <div>
            <span class="psd-ls-eyebrow">KAVLING TERPILIH</span>
            <strong class="psd-ls-title">${escapeStudioHtml(activeLot.name)}</strong>
          </div>
          <span class="kavling-status-badge ${statusCls}">${escapeStudioHtml(activeLot.status.toUpperCase())}</span>
        </div>
        <div class="psd-spec-rows">
          <div class="psd-spec-row"><span>Luas Bangunan (LB)</span><strong>${activeLb} m²</strong></div>
          <div class="psd-spec-row"><span>Luas Tanah (LT)</span><strong>${ltVal}</strong></div>
          <div class="psd-spec-row"><span>Tipe Bangunan</span><strong>${activeCluster.toUpperCase()} ${activeLot.id} · LB ${activeLb}/${ltVal}</strong></div>
          <div class="psd-spec-row is-highlight"><span>Harga Cash Keras</span><strong>${ckVal > 0 ? fmtPrice(ckVal) : 'Terjual'}</strong></div>
        </div>
        ${ecoOptsHtml}
        <button type="button" class="btn-primary-forest psd-detail-btn"
          onclick="selectPkgSiteplanUnit('${tier}', '${activeCluster}', '${activeLot.id}')">
          <span>Lihat Detail Kavling ${activeLot.id}</span>
        </button>
      </div>
    `;
  }

  return `
    <div class="psd-head">
      <span class="psdh-eyebrow">${escapeStudioHtml(cfg.name)} · ${matching.length} Kavling</span>
      <div class="psd-cluster-tabs" role="tablist" aria-label="Pilih klaster ${escapeStudioHtml(cfg.name)}">
        ${clusters.map(cl => {
    const label = cl.charAt(0).toUpperCase() + cl.slice(1);
    const count = matching.filter(u => u.cluster === cl).length;
    return `<button type="button" role="tab" aria-selected="${cl === activeCluster}"
            class="psd-cluster-tab ${cl === activeCluster ? 'is-active' : ''}"
            onclick="selectPkgSiteplanCluster('${tier}', '${cl}', this)">${label} (${count})</button>`;
  }).join('')}
      </div>
    </div>
    ${mapHtml}
    <div class="psd-lots-grid" role="listbox" aria-label="Pilih kavling ${escapeStudioHtml(cfg.name)}">
      ${lotsChipsHtml}
    </div>
    ${summaryHtml}
  `;
}

function selectPkgSiteplanCluster(tier, cluster, btnEl) {
  const dropdown = btnEl ? btnEl.closest('.pkg-siteplan-dropdown') : null;
  if (!dropdown) return;
  dropdown.dataset.selectedCluster = cluster;
  dropdown.dataset.selectedLot = '';
  dropdown.innerHTML = renderPkgSiteplanDropdownContent(tier, cluster);
}

function selectPkgSiteplanLot(tier, cluster, lotId, btnEl) {
  const dropdown = btnEl ? btnEl.closest('.pkg-siteplan-dropdown') : null;
  if (!dropdown) return;
  const lot = getSiteplanLot(cluster, lotId);
  if (lot && isLotLockedStatus(lot.status)) {
    notifyLotLocked(lot);
    return;
  }
  const scrollTop = dropdown.scrollTop;
  dropdown.dataset.selectedCluster = cluster;
  dropdown.dataset.selectedLot = lotId;
  dropdown.innerHTML = renderPkgSiteplanDropdownContent(tier, cluster, lotId);
  dropdown.scrollTop = scrollTop;
}

function selectPkgSiteplanEcoLb(tier, cluster, lotId, lbVal, btnEl) {
  const lotKey = `${(cluster || 'nagoya').toLowerCase()}_${normalizeLotId(lotId)}`;
  ecoSelectedLb[lotKey] = lbVal;
  const dropdown = btnEl ? btnEl.closest('.pkg-siteplan-dropdown') : null;
  if (!dropdown) return;
  const scrollTop = dropdown.scrollTop;
  dropdown.innerHTML = renderPkgSiteplanDropdownContent(tier, cluster, lotId);
  dropdown.scrollTop = scrollTop;
}

function selectPkgSiteplanUnit(tier, cluster, lotId) {
  const lot = getSiteplanLot(cluster, lotId);
  if (lot && isLotLockedStatus(lot.status)) {
    notifyLotLocked(lot);
    return;
  }
  currentSelectedPackageTier = tier;
  isSiteplanPkgFilterActive = true;
  if (typeof openUnitDetail === 'function') {
    openUnitDetail(cluster, lotId);
  }
}

function openEmbeddedSiteplan(tier, event) {
  if (event) {
    event.preventDefault();
    event.stopPropagation();
    lastSiteplanTrigger = event.currentTarget;
  }

  const btn = event ? event.currentTarget : document.querySelector(`.btn-pkg-siteplan-toggle[onclick*="'${tier}'"]`);
  const card = btn ? btn.closest('.katalog-pkg-card') : null;
  if (!card) return;

  let dropdown = card.querySelector('.pkg-siteplan-dropdown');
  if (!dropdown) {
    dropdown = document.createElement('div');
    dropdown.className = 'pkg-siteplan-dropdown';
    dropdown.setAttribute('data-pkg-tier', tier);
    const actionsGroup = btn.closest('.pkg-card-actions-group');
    if (actionsGroup) {
      actionsGroup.insertAdjacentElement('afterend', dropdown);
    } else {
      card.appendChild(dropdown);
    }
  }

  const willOpen = !dropdown.classList.contains('is-open');

  // Close other open package dropdowns
  document.querySelectorAll('.pkg-siteplan-dropdown.is-open').forEach((el) => {
    if (el !== dropdown) el.classList.remove('is-open');
  });
  document.querySelectorAll('.btn-pkg-siteplan-toggle .pcdb-chevron.is-open').forEach((el) => {
    el.classList.remove('is-open');
  });
  document.querySelectorAll('.btn-pkg-siteplan-toggle[aria-expanded="true"]').forEach((el) => {
    el.setAttribute('aria-expanded', 'false');
  });

  if (willOpen) {
    dropdown.innerHTML = renderPkgSiteplanDropdownContent(tier);
    dropdown.classList.add('is-open');
    const chevron = btn.querySelector('.pcdb-chevron');
    if (chevron) chevron.classList.add('is-open');
    btn.setAttribute('aria-expanded', 'true');
  } else {
    dropdown.classList.remove('is-open');
    btn.setAttribute('aria-expanded', 'false');
  }
}

function closeEmbeddedSiteplan() {
  const panel = document.getElementById('panelSitePlan');
  if (!panel || !panel.classList.contains('is-embedded-overlay')) return;

  panel.classList.remove('is-embedded-overlay');
  panel.style.setProperty('display', 'none', 'important');
  panel.removeAttribute('role');
  panel.removeAttribute('aria-modal');
  panel.removeAttribute('aria-label');

  const shell = document.getElementById('phoneShell');
  if (shell) shell.classList.remove('is-siteplan-embedded');

  const unit = document.getElementById('panelUnit');
  if (unit) unit.inert = false;
  const bar = document.querySelector('.landing-bottom-bar');
  if (bar) bar.inert = false;

  if (lastSiteplanTrigger && lastSiteplanTrigger.isConnected) lastSiteplanTrigger.focus();
  lastSiteplanTrigger = null;
}

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  const panel = document.getElementById('panelSitePlan');
  if (panel && panel.classList.contains('is-embedded-overlay')) closeEmbeddedSiteplan();
});

function selectPackageTier(tier) {
  currentSelectedPackageTier = tier || 'gold';
  isSiteplanPkgFilterActive = true;

  const cfg = PACKAGE_TIER_CONFIG[tier] || PACKAGE_TIER_CONFIG.gold;

  // 1. Switch to Site Plan Tab
  switchLandingTab('SitePlan');

  // 2. Select initial target cluster for this package
  const targetCluster = cfg.defaultCluster || 'nagoya';

  setTimeout(() => {
    switchBerandaLotCluster(targetCluster);
    updateSiteplanPackageBanner(tier);
    renderBerandaMasterplanSiteplan(targetCluster);

    // Auto-inspect the default lot of that package
    if (cfg.defaultLot) {
      const defaultLot = getSiteplanLot(targetCluster, cfg.defaultLot);
      const fallbackMatch = (SITEPLAN_DATA[targetCluster] || SITEPLAN_DATA.nagoya).lots
        .find(l => isLotMatchingPackage(targetCluster, l.id, tier) && !isLotLockedStatus(l.status));
      const targetLotId = defaultLot && !isLotLockedStatus(defaultLot.status)
        ? cfg.defaultLot
        : (fallbackMatch ? fallbackMatch.id : cfg.defaultLot);
      selectBerandaLot(targetLotId, targetCluster);
    }

    const mapEl = document.getElementById('pageMasterPlan') || document.getElementById('secMasterPlan');
    if (mapEl) {
      mapEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, 160);

  const toast = document.getElementById('appToast');
  if (toast) {
    toast.textContent = `${cfg.name} dipilih! Menampilkan kavling sesuai di Site Plan.`;
    toast.classList.add('is-show');
    setTimeout(() => toast.classList.remove('is-show'), 2600);
  }
}

function updateSiteplanPackageBanner(tier) {
  const filterTitleEl = document.getElementById('txtSiteplanPkgFilterTitle');
  const badgeFilterCountEl = document.getElementById('badgeFilterPkgCount');
  const btnOnly = document.getElementById('btnFilterPkgOnly');
  const btnAll = document.getElementById('btnFilterPkgAll');
  const filterBar = document.getElementById('siteplanPkgFilterBar');

  const activeTier = tier || currentSelectedPackageTier;
  const cfg = activeTier ? PACKAGE_TIER_CONFIG[activeTier] : null;
  if (!cfg) {
    if (filterBar) filterBar.style.display = 'none';
    syncSiteplanPackageChooser();
    return;
  }

  if (filterTitleEl) filterTitleEl.textContent = cfg.filterTitle;

  const cluster = currentBerandaLotCluster || 'nagoya';
  const matchCount = countMatchingLotsInCluster(cluster, activeTier);
  if (badgeFilterCountEl) badgeFilterCountEl.textContent = matchCount;

  if (btnOnly) btnOnly.classList.toggle('is-active', isSiteplanPkgFilterActive);
  if (btnAll) btnAll.classList.toggle('is-active', !isSiteplanPkgFilterActive);

  if (filterBar) filterBar.style.display = 'flex';
  syncSiteplanPackageChooser();
}

function toggleSiteplanPkgFilter(pkgOnly) {
  isSiteplanPkgFilterActive = !!pkgOnly;
  const btnOnly = document.getElementById('btnFilterPkgOnly');
  const btnAll = document.getElementById('btnFilterPkgAll');
  if (btnOnly) btnOnly.classList.toggle('is-active', isSiteplanPkgFilterActive);
  if (btnAll) btnAll.classList.toggle('is-active', !isSiteplanPkgFilterActive);

  const cluster = currentBerandaLotCluster || 'nagoya';
  renderBerandaMasterplanSiteplan(cluster);
}

function syncSiteplanPackageChooser() {
  const chooser = document.getElementById('siteplanPackageChooser');
  const cluster = currentBerandaLotCluster || 'nagoya';
  const data = SITEPLAN_DATA[cluster] || SITEPLAN_DATA.nagoya;
  const total = data.lots.length;
  const activeTier = currentSelectedPackageTier;
  const cfg = activeTier ? PACKAGE_TIER_CONFIG[activeTier] : null;
  const count = activeTier ? countMatchingLotsInCluster(cluster, activeTier) : total;

  if (chooser) {
    chooser.querySelectorAll('.spc-chip').forEach((chip) => {
      const tier = chip.dataset.tier || null;
      const chipCount = tier ? countMatchingLotsInCluster(cluster, tier) : total;
      const countEl = chip.querySelector('.spc-chip-count');
      if (countEl) countEl.textContent = String(chipCount);
      const isActive = tier === activeTier;
      chip.classList.toggle('is-active', isActive);
      chip.classList.toggle('is-empty', !!tier && chipCount === 0);
      chip.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    const countEl = document.getElementById('spcClusterCount');
    if (countEl) countEl.textContent = `${total} kavling`;

    const activeLabel = document.getElementById('spcActiveLabel');
    if (activeLabel) activeLabel.textContent = cfg ? cfg.name : 'Semua paket';

    const note = document.getElementById('spcNote');
    const empty = document.getElementById('spcEmpty');
    const isEmpty = !!(cfg && count === 0);
    if (note) {
      note.hidden = isEmpty;
      note.textContent = cfg
        ? `${count} kavling ${cfg.name} tersedia di Klaster ${data.title}.`
        : 'Pilih paket untuk menyaring kavling di klaster ini.';
    }
    if (empty) {
      empty.hidden = !isEmpty;
      empty.textContent = isEmpty
        ? `Tidak ada unit ${cfg.name} di Klaster ${data.title}. Pilih paket lain atau pindah klaster.`
        : '';
    }
  }

  return { cluster, total, count, empty: !!(cfg && count === 0) };
}

function notifyNoPackageUnits(cluster, tier) {
  const cfg = tier ? PACKAGE_TIER_CONFIG[tier] : null;
  if (!cfg) return;
  const key = `${cluster}:${tier}`;
  const now = Date.now();
  if (notifyNoPackageUnits.lastKey === key && now - (notifyNoPackageUnits.lastAt || 0) < 3000) return;
  notifyNoPackageUnits.lastKey = key;
  notifyNoPackageUnits.lastAt = now;
  const title = (SITEPLAN_DATA[cluster] || SITEPLAN_DATA.nagoya).title;
  showAppToast(`Tidak ada unit ${cfg.name} di Klaster ${title}. Pilih paket atau klaster lain.`, 4200);
}
notifyNoPackageUnits.lastKey = '';
notifyNoPackageUnits.lastAt = 0;

function selectSiteplanPackageFilter(tier, btnEl, options = {}) {
  currentSelectedPackageTier = tier || null;
  isSiteplanPkgFilterActive = !!tier;
  updateSiteplanPackageBanner(currentSelectedPackageTier);
  renderBerandaMasterplanSiteplan(currentBerandaLotCluster || 'nagoya');
  const state = syncSiteplanPackageChooser();
  if (state.empty) {
    notifyNoPackageUnits(state.cluster, currentSelectedPackageTier);
  } else if (!options.silent) {
    const cfg = currentSelectedPackageTier ? PACKAGE_TIER_CONFIG[currentSelectedPackageTier] : null;
    showAppToast(cfg
      ? `${cfg.name}: ${state.count} kavling tersedia di Klaster ${(SITEPLAN_DATA[state.cluster] || SITEPLAN_DATA.nagoya).title}.`
      : 'Menampilkan semua kavling di klaster ini.', 2400);
  }
  if (btnEl) btnEl.focus({ preventScroll: true });
}

function focusSiteplanPackageChooser() {
  const chooser = document.getElementById('siteplanPackageChooser');
  if (!chooser) return;
  chooser.scrollIntoView({ behavior: 'smooth', block: 'center' });
  chooser.classList.add('is-attention');
  setTimeout(() => chooser.classList.remove('is-attention'), 1400);
  const active = chooser.querySelector('.spc-chip.is-active') || chooser.querySelector('.spc-chip');
  if (active) setTimeout(() => active.focus({ preventScroll: true }), 260);
}

function setEcoSelectedLb(lotKey, lbVal) {
  ecoSelectedLb[lotKey] = lbVal;
  const cluster = currentBerandaLotCluster || 'nagoya';
  selectBerandaLot(inspectedLotNumber, cluster);
}

function returnToPackageSelection() {
  switchLandingTab('Unit');
  setTimeout(() => {
    const sec = document.getElementById('katalogPackageSection');
    if (sec) {
      sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, 150);
}

function saveSiteplanChoiceAndProceed() {
  const cluster = currentBerandaLotCluster || 'nagoya';
  const lotId = inspectedLotNumber || 'A.01';

  try {
    localStorage.setItem('theParkSelectedSiteplanUnit', JSON.stringify({
      cluster: cluster,
      lotId: lotId,
      packageTier: currentSelectedPackageTier,
      timestamp: Date.now()
    }));
  } catch (_) { }

  const toast = document.getElementById('appToast');
  if (toast) {
    toast.textContent = `Pilihan Kavling ${lotId} (${cluster.toUpperCase()}) tersimpan! Membuka Detail Unit...`;
    toast.classList.add('is-show');
    setTimeout(() => toast.classList.remove('is-show'), 2000);
  }

  // Directly transition to Unit Detail View for the selected unit
  setTimeout(() => {
    openUnitDetail(cluster, lotId);
  }, 350);
}

/* ==========================================================================
   LEAFLET MAP: ALL CLUSTERS MARKERS & RADIUS + FACILITY FILTERING
   ========================================================================== */

function selectClusterFromMapAndGoToPackages(clusterKey) {
  closeUnitDetail();
  switchLandingTab('Unit');

  // Highlight the matching package card
  const pkgMap = { nagoya: 'gold', tokyo: 'diamond', osaka: 'platinum' };
  const targetPkg = pkgMap[clusterKey] || 'gold';

  setTimeout(() => {
    const pkgCard = document.querySelector(`.package-${targetPkg}`);
    if (pkgCard) {
      pkgCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      pkgCard.classList.add('highlight-pulse');
      setTimeout(() => {
        pkgCard.classList.remove('highlight-pulse');
      }, 2500);
    }
  }, 200);

  const toast = document.getElementById('appToast');
  if (toast) {
    const tierName = targetPkg.charAt(0).toUpperCase() + targetPkg.slice(1);
    toast.textContent = `Menampilkan Paket ${tierName} untuk Klaster ${clusterKey.toUpperCase()}!`;
    toast.classList.add('is-show');
    setTimeout(() => toast.classList.remove('is-show'), 2400);
  }
}

function applyDetailMapFilters() {
  const radSel = document.getElementById('detailMapRadiusSelect');
  const facSel = document.getElementById('detailMapFacilitySelect');

  currentDetailMapRadiusFilter = radSel ? radSel.value : 'all';
  currentDetailMapFacilityFilter = facSel ? facSel.value : 'all';

  if (!detailUnitLeafletMapInstance || !detailUnitPoiMarkers) return;

  detailUnitPoiMarkers.forEach(item => {
    const poi = item.poi;
    const marker = item.marker;

    // Check radius filter
    const matchesRadius = (currentDetailMapRadiusFilter === 'all') || (String(poi.circle) === String(currentDetailMapRadiusFilter));

    // Check facility filter
    let matchesFacility = (currentDetailMapFacilityFilter === 'all');
    if (!matchesFacility) {
      if (currentDetailMapFacilityFilter === 'internal') {
        matchesFacility = (poi.cat === 'internal' || poi.shortName.toLowerCase().includes('clubhouse') || poi.shortName.toLowerCase().includes('pool'));
      } else if (currentDetailMapFacilityFilter === 'edukasi') {
        matchesFacility = (poi.cat === 'edukasi');
      } else if (currentDetailMapFacilityFilter === 'kesehatan') {
        matchesFacility = (poi.cat === 'kesehatan');
      } else if (currentDetailMapFacilityFilter === 'belanja') {
        matchesFacility = (poi.cat === 'belanja' || poi.cat === 'kota');
      } else if (currentDetailMapFacilityFilter === 'transportasi') {
        matchesFacility = (poi.cat === 'transportasi');
      } else if (currentDetailMapFacilityFilter === 'olahraga') {
        matchesFacility = (poi.cat === 'olahraga');
      }
    }

    if (matchesRadius && matchesFacility) {
      marker.addTo(detailUnitLeafletMapInstance);
    } else {
      detailUnitLeafletMapInstance.removeLayer(marker);
    }
  });
}


const NEARBY_17_LOCATIONS = [
  {
    id: 'stadion-gelora',
    name: 'Stadion Gelora Merdeka Sukoharjo',
    short: 'Gelora Merdeka',
    category: 'OLAHRAGA & REKREASI',
    catSlug: 'olahraga',
    dualDist: '± 100 m (Nagoya) / ± 300 m (Tokyo/Osaka)',
    latLng: [-7.6745, 110.8445],
    distance: 0.1,
    duration: '± 100 m (Nagoya) / ± 300 m (Tokyo/Osaka)',
    iconType: 'sports',
    desc: 'Kompleks stadion olahraga kebanggaan Sukoharjo untuk jogging, sepakbola, dan kebugaran keluarga.',
    sellingPoint: 'Hanya sepelemparan batu dari Nagoya, sarana olahraga aktif setiap hari.'
  },
  {
    id: 'lapangan-basket',
    name: 'Lapangan Basket',
    short: 'Lap. Basket',
    category: 'OLAHRAGA & REKREASI',
    catSlug: 'olahraga',
    dualDist: '± 100 m (Nagoya) / ± 300 m (Tokyo/Osaka)',
    latLng: [-7.6748, 110.8448],
    distance: 0.1,
    duration: '± 100 m (Nagoya) / ± 300 m (Tokyo/Osaka)',
    iconType: 'sports',
    desc: 'Lapangan basket standar publik di kompleks Gelora Merdeka, aktif untuk latihan dan komunitas anak muda.',
    sellingPoint: 'Fasilitas olahraga rekreasi remaja dan anak-anak sangat dekat.'
  },
  {
    id: 'lapangan-tenis',
    name: 'Lapangan Tenis',
    short: 'Lap. Tenis',
    category: 'OLAHRAGA & REKREASI',
    catSlug: 'olahraga',
    dualDist: '± 100 m (Nagoya) / ± 300 m (Tokyo/Osaka)',
    latLng: [-7.6752, 110.8450],
    distance: 0.1,
    duration: '± 100 m (Nagoya) / ± 300 m (Tokyo/Osaka)',
    iconType: 'sports',
    desc: 'Lapangan tenis outdoor berkualitas untuk menjaga kebugaran fisik dan networking olahraga.',
    sellingPoint: 'Gaya hidup sehat tenis dan kebugaran dapat dinikmati setiap pagi/sore.'
  },
  {
    id: 'lapangan-skateboard',
    name: 'Lapangan Skateboard',
    short: 'Skatepark',
    category: 'OLAHRAGA & REKREASI',
    catSlug: 'olahraga',
    dualDist: '± 100 m (Nagoya) / ± 300 m (Tokyo/Osaka)',
    latLng: [-7.6742, 110.8452],
    distance: 0.1,
    duration: '± 100 m (Nagoya) / ± 300 m (Tokyo/Osaka)',
    iconType: 'sports',
    desc: 'Area skatepark terbuka untuk komunitas papan luncur dan inline skate di kawasan Gelora Merdeka.',
    sellingPoint: 'Wadah kreativitas dan hobi generasi muda langsung di samping kawasan.'
  },
  {
    id: 'lapangan-panahan',
    name: 'Lapangan Panahan',
    short: 'Lap. Panahan',
    category: 'OLAHRAGA & REKREASI',
    catSlug: 'olahraga',
    dualDist: '± 100 m (Nagoya) / ± 300 m (Tokyo/Osaka)',
    latLng: [-7.6739, 110.8455],
    distance: 0.1,
    duration: '± 100 m (Nagoya) / ± 300 m (Tokyo/Osaka)',
    iconType: 'sports',
    desc: 'Fasilitas panahan outdoor yang aman dan terstandar untuk latihan fokus dan konsentrasi.',
    sellingPoint: 'Olahraga rekreasi dan sunnah dalam jangkauan jalan kaki santai.'
  },
  {
    id: 'masjid-al-hidayah',
    name: 'Masjid Al-Hidayah',
    short: 'Masjid Hidayah',
    category: 'IBADAH',
    catSlug: 'ibadah',
    dualDist: '± 50 m (Tokyo/Osaka) / ± 700 m (Nagoya)',
    latLng: [-7.6708, 110.8395],
    distance: 0.05,
    duration: '± 50 m (Tokyo/Osaka) / ± 700 m (Nagoya)',
    iconType: 'mosque',
    desc: 'Masjid jami warga yang makmur dan nyaman untuk salat lima waktu berjamaah serta kegiatan keagamaan.',
    sellingPoint: 'Hanya 50 meter dari gerbang Tokyo & Osaka, langkah kaki menuju rumah ibadah.'
  },
  {
    id: 'smkn1-sukoharjo',
    name: 'SMKN 1 Sukoharjo',
    short: 'SMKN 1',
    category: 'PENDIDIKAN',
    catSlug: 'pendidikan',
    dualDist: '± 300 m (Tokyo/Osaka) / ± 750 m (Nagoya)',
    latLng: [-7.6715, 110.8410],
    distance: 0.3,
    duration: '± 300 m (Tokyo/Osaka) / ± 750 m (Nagoya)',
    iconType: 'school',
    desc: 'Sekolah Menengah Kejuruan Negeri rujukan favorit dengan jurusan teknologi dan kejuruan unggulan.',
    sellingPoint: 'Anak sekolah cukup berjalan kaki santai atau bersepeda beberapa menit.'
  },
  {
    id: 'rsud-ir-soekarno',
    name: 'RSUD IR Soekarno Kabupaten Sukoharjo',
    short: 'RSUD Soekarno',
    category: 'KESEHATAN',
    catSlug: 'kesehatan',
    dualDist: '± 2.2 km (Tokyo/Osaka) / ± 2.3 km (Nagoya)',
    latLng: [-7.6845, 110.8385],
    distance: 2.2,
    duration: '± 2.2 km (Tokyo/Osaka) / ± 2.3 km (Nagoya)',
    iconType: 'hospital',
    desc: 'Rumah Sakit Umum Daerah Tipe B rujukan utama dengan IGD 24 jam dan dokter spesialis lengkap.',
    sellingPoint: 'Ketenangan hati dengan akses fasilitas medis darurat terdepan di bawah 7 menit.'
  },
  {
    id: 'kejaksaan-negeri',
    name: 'Kejaksaan Negeri Sukoharjo',
    short: 'Kejaksaan',
    category: 'PEMERINTAHAN',
    catSlug: 'pemerintahan',
    dualDist: '± 250 m (Tokyo/Osaka) / ± 700 m (Nagoya)',
    latLng: [-7.6722, 110.8408],
    distance: 0.25,
    duration: '± 250 m (Tokyo/Osaka) / ± 700 m (Nagoya)',
    iconType: 'government',
    desc: 'Kantor Kejaksaan Negeri Sukoharjo di koridor pusat pemerintahan sipil daerah.',
    sellingPoint: 'Kawasan tertib hukum dan aman dengan presensi instansi penegak hukum di sekitar.'
  },
  {
    id: 'kemenag-sukoharjo',
    name: 'Kantor Kementerian Agama Kabupaten Sukoharjo',
    short: 'Kemenag',
    category: 'PEMERINTAHAN',
    catSlug: 'pemerintahan',
    dualDist: '± 250 m (Tokyo/Osaka) / ± 700 m (Nagoya)',
    latLng: [-7.6720, 110.8412],
    distance: 0.25,
    duration: '± 250 m (Tokyo/Osaka) / ± 700 m (Nagoya)',
    iconType: 'government',
    desc: 'Kantor Kemenag Sukoharjo untuk urusan administrasi keagamaan, madrasah, dan bimbingan masyarakat.',
    sellingPoint: 'Layanan administrasi publik instansi vertikal berada di koridor yang sama.'
  },
  {
    id: 'plhut-sukoharjo',
    name: 'Pusat Layanan Haji dan Umrah Terpadu',
    short: 'PLHUT',
    category: 'PEMERINTAHAN',
    catSlug: 'pemerintahan',
    dualDist: '± 250 m (Tokyo/Osaka) / ± 700 m (Nagoya)',
    latLng: [-7.6718, 110.8415],
    distance: 0.25,
    duration: '± 250 m (Tokyo/Osaka) / ± 700 m (Nagoya)',
    iconType: 'government',
    desc: 'Pusat administrasi dan pelayanan satu atap bagi calon jemaah haji dan umrah Kabupaten Sukoharjo.',
    sellingPoint: 'Akses mudah dan nyaman untuk pengurusan pendaftaran dan manasik ibadah ke tanah suci.'
  },
  {
    id: 'alun-alun-sukoharjo',
    name: 'Alun-Alun Kota Sukoharjo',
    short: 'Alun-Alun',
    category: 'REKREASI',
    catSlug: 'rekreasi',
    dualDist: '± 1,9 km (Tokyo/Osaka) / ± 1.7 km (Nagoya)',
    latLng: [-7.6865, 110.8355],
    distance: 1.7,
    duration: '± 1,9 km (Tokyo/Osaka) / ± 1.7 km (Nagoya)',
    iconType: 'park',
    desc: 'Jantung ruang terbuka publik, sentra kuliner malam khas, dan area bermain anak di pusat kota.',
    sellingPoint: 'Rekreasi keluarga murah meriah dan kuliner malam Sukoharjo hanya 5 menit berkendara.'
  },
  {
    id: 'taman-pramuka',
    name: 'Taman Pramuka',
    short: 'Taman Pramuka',
    category: 'REKREASI',
    catSlug: 'rekreasi',
    dualDist: '± 1,9 km (Tokyo/Osaka) / ± 1.7 km (Nagoya)',
    latLng: [-7.6835, 110.8360],
    distance: 1.7,
    duration: '± 1,9 km (Tokyo/Osaka) / ± 1.7 km (Nagoya)',
    iconType: 'park',
    desc: 'Taman hijau rindang untuk santai sore, jogging, dan kegiatan pramuka serta rekreasi alam terbuka.',
    sellingPoint: 'Oksigen segar dan pepohonan hijau penyejuk kota dekat dari kawasan hunian.'
  },
  {
    id: 'univ-bangun-nusantara',
    name: 'Universitas Veteran Bangun Nusantara',
    short: 'Univet',
    category: 'PENDIDIKAN',
    catSlug: 'pendidikan',
    dualDist: '± 500 m (Tokyo/Osaka) / ± 1.3 km (Nagoya)',
    latLng: [-7.6750, 110.8355],
    distance: 0.5,
    duration: '± 500 m (Tokyo/Osaka) / ± 1.3 km (Nagoya)',
    iconType: 'school',
    desc: 'Perguruan tinggi swasta terbesar di Sukoharjo dengan berbagai fakultas dan ribuan mahasiswa aktif.',
    sellingPoint: 'Daya tarik sewa dan kos dengan target pasar mahasiswa dan dosen.'
  },
  {
    id: 'sma3-sukoharjo',
    name: 'SMA 3 Sukoharjo',
    short: 'SMA 3',
    category: 'PENDIDIKAN',
    catSlug: 'pendidikan',
    dualDist: '± 400 m (Tokyo/Osaka) / ± 1.2 km (Nagoya)',
    latLng: [-7.6735, 110.8370],
    distance: 0.4,
    duration: '± 400 m (Tokyo/Osaka) / ± 1.2 km (Nagoya)',
    iconType: 'school',
    desc: 'Sekolah Menengah Atas favorit dengan prestasi akademik dan ekstrakurikuler unggulan.',
    sellingPoint: 'Pendidikan lanjutan bagi putra-putri tanpa terjebak kemacetan pagi.'
  },
  {
    id: 'sd-jombor-3',
    name: 'SD Negeri Jombor 3 Sukoharjo',
    short: 'SD Jombor 3',
    category: 'PENDIDIKAN',
    catSlug: 'pendidikan',
    dualDist: '± 400 m (Tokyo/Osaka) / ± 1.1 km (Nagoya)',
    latLng: [-7.6728, 110.8375],
    distance: 0.4,
    duration: '± 400 m (Tokyo/Osaka) / ± 1.1 km (Nagoya)',
    iconType: 'school',
    desc: 'Sekolah dasar negeri lingkungan terdekat yang ramah anak dan asri.',
    sellingPoint: 'Anak usia sekolah dasar aman diantar jemput dalam hitungan 2 menit.'
  },
  {
    id: 'pusat-perbelanjaan',
    name: 'Pusat Perbelanjaan',
    short: 'Pusat Belanja',
    category: 'BELANJA',
    catSlug: 'belanja',
    dualDist: '± 500 m (Tokyo/Osaka) / ± 700 m (Nagoya)',
    latLng: [-7.6755, 110.8400],
    distance: 0.5,
    duration: '± 500 m (Tokyo/Osaka) / ± 700 m (Nagoya)',
    iconType: 'market',
    desc: 'Sentra belanja kebutuhan harian, minimarket, pasar segar, dan pertokoan niaga lengkap.',
    sellingPoint: 'Kebutuhan dapur, logistik rumah tangga, dan perbankan terpenuhi tanpa keluar kota.'
  },
  {
    id: 'pasar-ir-soekarno',
    name: 'Pasar Ir. Soekarno Sukoharjo',
    short: 'Pasar Ir. Soekarno',
    category: 'BELANJA',
    catSlug: 'belanja',
    dualDist: '± 1,3 km (Tokyo/Osaka) / ± 1,4 km (Nagoya)',
    latLng: [-7.6828, 110.8402],
    distance: 1.3,
    duration: '± 1,3 km (Tokyo/Osaka) / ± 1,4 km (Nagoya)',
    iconType: 'market',
    desc: 'Pasar induk modern Sukoharjo untuk belanja bahan pangan segar, kuliner lokal, dan kebutuhan rumah tangga.',
    sellingPoint: 'Belanja kebutuhan harian segar dalam radius Circle 2 hanya 4 menit berkendara.'
  },
  {
    id: 'polres-sukoharjo',
    name: 'Polres Sukoharjo',
    short: 'Polres Sukoharjo',
    category: 'PEMERINTAHAN',
    catSlug: 'pemerintahan',
    dualDist: '± 1,4 km (Tokyo/Osaka) / ± 1,3 km (Nagoya)',
    latLng: [-7.6838, 110.8442],
    distance: 1.4,
    duration: '± 1,4 km (Tokyo/Osaka) / ± 1,3 km (Nagoya)',
    iconType: 'government',
    desc: 'Markas Kepolisian Resor Sukoharjo di koridor utama kota dengan layanan publik dan keamanan wilayah.',
    sellingPoint: 'Lingkungan hunian terjaga dengan kehadiran fasilitas keamanan tingkat kabupaten.'
  },
  {
    id: 'pemkab-sukoharjo',
    name: 'Kompleks Pemkab Sukoharjo',
    short: 'Pemkab Sukoharjo',
    category: 'PEMERINTAHAN',
    catSlug: 'pemerintahan',
    dualDist: '± 1,7 km (Tokyo/Osaka) / ± 1,8 km (Nagoya)',
    latLng: [-7.6860, 110.8372],
    distance: 1.7,
    duration: '± 1,7 km (Tokyo/Osaka) / ± 1,8 km (Nagoya)',
    iconType: 'government',
    desc: 'Pusat pemerintahan Kabupaten Sukoharjo dan layanan administrasi kependudukan serta perizinan.',
    sellingPoint: 'Akses cepat ke pusat layanan publik daerah di radius Circle 2.'
  },
  {
    id: 'masjid-agung-baiturrahmah',
    name: 'Masjid Agung Baiturrahmah',
    short: 'Masjid Agung',
    category: 'IBADAH',
    catSlug: 'ibadah',
    dualDist: '± 1,8 km (Tokyo/Osaka) / ± 1,9 km (Nagoya)',
    latLng: [-7.6869, 110.8364],
    distance: 1.8,
    duration: '± 1,8 km (Tokyo/Osaka) / ± 1,9 km (Nagoya)',
    iconType: 'mosque',
    desc: 'Masjid Agung Kabupaten Sukoharjo di sisi barat Alun-Alun Satya Negara dengan area parkir luas.',
    sellingPoint: 'Pusat ibadah dan kegiatan keagamaan besar kota dalam jangkauan 5 menit.'
  },
  {
    id: 'sman1-sukoharjo',
    name: 'SMA Negeri 1 Sukoharjo',
    short: 'SMAN 1',
    category: 'PENDIDIKAN',
    catSlug: 'pendidikan',
    dualDist: '± 1,9 km (Tokyo/Osaka) / ± 2,0 km (Nagoya)',
    latLng: [-7.6882, 110.8398],
    distance: 1.9,
    duration: '± 1,9 km (Tokyo/Osaka) / ± 2,0 km (Nagoya)',
    iconType: 'school',
    desc: 'Sekolah menengah atas negeri unggulan terfavorit dengan akreditasi A dan fasilitas belajar modern.',
    sellingPoint: 'Pendidikan anak dekat dari rumah di koridor utama kota.'
  },
  {
    id: 'stasiun-sukoharjo',
    name: 'Stasiun Sukoharjo',
    short: 'Stasiun',
    category: 'TRANSPORTASI',
    catSlug: 'transportasi',
    dualDist: '± 2,7 km (Tokyo/Osaka) / ± 2,6 km (Nagoya)',
    latLng: [-7.6928, 110.8432],
    distance: 2.7,
    duration: '± 2,7 km (Tokyo/Osaka) / ± 2,6 km (Nagoya)',
    iconType: 'train',
    desc: 'Stasiun kereta api aktif melayani komuter rute Solo-Wonogiri dengan akses cepat ke pusat Solo.',
    sellingPoint: 'Alternatif mobilitas rel bebas macet dalam radius Circle 3.'
  },
  {
    id: 'smpn1-sukoharjo',
    name: 'SMP Negeri 1 Sukoharjo',
    short: 'SMPN 1',
    category: 'PENDIDIKAN',
    catSlug: 'pendidikan',
    dualDist: '± 2,8 km (Tokyo/Osaka) / ± 2,9 km (Nagoya)',
    latLng: [-7.6958, 110.8415],
    distance: 2.8,
    duration: '± 2,8 km (Tokyo/Osaka) / ± 2,9 km (Nagoya)',
    iconType: 'school',
    desc: 'Sekolah menengah pertama negeri rujukan di pusat kota Sukoharjo dengan rekam prestasi akademik.',
    sellingPoint: 'Pilihan lengkap jenjang pendidikan dasar hingga menengah di radius Circle 3.'
  },
  {
    id: 'rs-nirmala-suri',
    name: 'RSU Nirmala Suri Sukoharjo',
    short: 'RS Nirmala Suri',
    category: 'KESEHATAN',
    catSlug: 'kesehatan',
    dualDist: '± 2,8 km (Tokyo/Osaka) / ± 3,1 km (Nagoya)',
    latLng: [-7.6505, 110.8315],
    distance: 2.8,
    duration: '± 2,8 km (Tokyo/Osaka) / ± 3,1 km (Nagoya)',
    iconType: 'hospital',
    desc: 'Rumah sakit umum di koridor utara arah Solo Baru dengan layanan poliklinik dan rawat inap lengkap.',
    sellingPoint: 'Opsi layanan kesehatan tambahan yang mudah dijangkau di radius Circle 3.'
  },
  {
    id: 'terminal-sukoharjo',
    name: 'Terminal Bus Sukoharjo',
    short: 'Terminal',
    category: 'TRANSPORTASI',
    catSlug: 'transportasi',
    dualDist: '± 2,9 km (Tokyo/Osaka) / ± 3,0 km (Nagoya)',
    latLng: [-7.6948, 110.8388],
    distance: 2.9,
    duration: '± 2,9 km (Tokyo/Osaka) / ± 3,0 km (Nagoya)',
    iconType: 'train',
    desc: 'Simpul transportasi bus antarkota dan angkutan kawasan yang menghubungkan koridor Solo Raya.',
    sellingPoint: 'Konektivitas angkutan umum antarwilayah mudah diakses di radius Circle 3.'
  },
  {
    id: 'taman-pakujoyo',
    name: 'Taman Pakujoyo Sukoharjo',
    short: 'Taman Pakujoyo',
    category: 'REKREASI',
    catSlug: 'rekreasi',
    dualDist: '± 3,1 km (Tokyo/Osaka) / ± 2,9 km (Nagoya)',
    latLng: [-7.6615, 110.8655],
    distance: 3.1,
    duration: '± 3,1 km (Tokyo/Osaka) / ± 2,9 km (Nagoya)',
    iconType: 'park',
    desc: 'Ruang terbuka hijau kota dan taman rekreasi keluarga di sisi timur dengan lintasan jalan santai.',
    sellingPoint: 'Destinasi ruang terbuka hijau alternatif untuk akhir pekan di radius Circle 3.'
  },
  {
    id: 'sentra-niaga-telukan',
    name: 'Sentra Niaga & Kuliner Telukan',
    short: 'Niaga Telukan',
    category: 'BELANJA',
    catSlug: 'belanja',
    dualDist: '± 3,8 km (Tokyo/Osaka) / ± 4,0 km (Nagoya)',
    latLng: [-7.6410, 110.8280],
    distance: 3.8,
    duration: '± 3,8 km (Tokyo/Osaka) / ± 4,0 km (Nagoya)',
    iconType: 'market',
    desc: 'Koridor komersial penghubung Sukoharjo menuju Solo Baru dengan pertokoan, perbankan, dan kuliner.',
    sellingPoint: 'Menghubungkan kawasan langsung ke sentra bisnis Telukan dan Solo Baru.'
  }
];

const NEARBY_CONTEXTS = {
  beranda: {
    gridId: 'berandaNearbyListGrid',
    chipsId: 'nearbyFilterChips',
    allBtnId: 'nearbyAllCountBtn',
    subId: 'berandaNearbyRadiusSub',
    radSelectId: 'berandaMapRadiusSelect',
    facSelectId: 'berandaMapFacilitySelect',
    isBeranda: true
  },
  room3: {
    gridId: 'room3NearbyListGrid',
    chipsId: 'room3NearbyFilterChips',
    allBtnId: 'room3NearbyAllCountBtn',
    subId: 'room3NearbyRadiusSub',
    radSelectId: 'mapRadiusSelect',
    facSelectId: 'mapFacilitySelect',
    isBeranda: false
  }
};

function syncNearbyChipsAndList(ctxKey, catSlug, radVal) {
  const cfg = NEARBY_CONTEXTS[ctxKey] || NEARBY_CONTEXTS.beranda;
  const chipContainer = document.getElementById(cfg.chipsId);
  if (chipContainer) {
    chipContainer.querySelectorAll('.nearby-filter-chip').forEach((b) => {
      const chipCat = b.dataset.cat || 'all';
      b.classList.toggle('is-active', chipCat === catSlug);
    });
  }
  renderNearbyListForContext(ctxKey, catSlug, radVal);
}

// Rough travel time from the estate gate. Short hops stay on foot, longer ones
// assume a 24 km/h town drive, then round up so the estimate never undercuts.
function estimateNearbyEta(distanceKm) {
  const km = Number(distanceKm);
  if (!Number.isFinite(km) || km <= 0) return '';
  const onFoot = km <= 1.2;
  const minutes = Math.max(1, Math.ceil((km / (onFoot ? 4.8 : 24)) * 60));
  return `± ${minutes} mnt ${onFoot ? 'jalan kaki' : 'berkendara'}`;
}

function renderNearbyListForContext(ctxKey, filterCategory = 'all', filterRadius = null) {
  const cfg = NEARBY_CONTEXTS[ctxKey] || NEARBY_CONTEXTS.beranda;
  const grid = document.getElementById(cfg.gridId);
  if (!grid) return;

  const radEl = document.getElementById(cfg.radSelectId);
  const radVal = filterRadius !== null ? filterRadius : (radEl ? radEl.value : 'all');
  const maxDist = getBerandaMaxRadiusKm(radVal);

  const byRadius = radVal === 'all'
    ? NEARBY_17_LOCATIONS
    : NEARBY_17_LOCATIONS.filter(loc => loc.distance <= maxDist);

  const allBtn = document.getElementById(cfg.allBtnId);
  if (allBtn) {
    allBtn.textContent = `Semua (${byRadius.length})`;
  }

  const subEl = document.getElementById(cfg.subId);
  if (subEl) {
    const rKey = normalizeRadiusKey(radVal);
    const radLabel = rKey === '1'
      ? 'Circle 1 (Radius 1,0 km)'
      : (rKey === '2' ? 'Circle 2 (Radius 2,5 km)' : (rKey === '3' ? 'Circle 3 (Radius 4,5 km)' : 'Semua Radius'));
    subEl.textContent = `Jarak tempuh terukur dari gerbang Klaster Nagoya & Tokyo/Osaka · ${radLabel}`;
  }

  const filtered = (filterCategory === 'all' || filterCategory === 'internal')
    ? byRadius
    : byRadius.filter(loc => loc.catSlug.toLowerCase() === filterCategory.toLowerCase());

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="nearby-empty-state" style="grid-column: 1 / -1; text-align: center; padding: 14px; font-size: 12px; color: #5c6860;">Tidak ada titik fasilitas kategori ini pada radius terpilih.</div>`;
    return;
  }

  grid.innerHTML = filtered.map(loc => {
    const distanceMatch = (loc.dualDist || '').match(/±\s*[\d.,]+\s*(?:km|m)\b/);
    const distanceText = distanceMatch ? distanceMatch[0].replace(/\s+/g, ' ') : '';
    const etaText = estimateNearbyEta(loc.distance);
    return `
    <div class="nearby-facility-card" data-facility="${loc.id}" onclick="openFacilityDetail('${loc.id}', this, ${cfg.isBeranda})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openFacilityDetail('${loc.id}',this,${cfg.isBeranda});}" role="button" tabindex="0">
      <div class="nearby-facility-top">
        <span class="nearby-facility-name">${loc.name}</span>
        <span class="nearby-cat-pill cat-${loc.catSlug}">${loc.category.split(' ')[0]}</span>
      </div>
      <div class="nearby-distance-box">
        <span class="nearby-distance-val">${distanceText}</span>
        <span class="nearby-distance-eta">${etaText}</span>
      </div>
    </div>
  `;
  }).join('');
}

function renderBerandaNearbyList(filterCategory = 'all', filterRadius = null) {
  renderNearbyListForContext('beranda', filterCategory, filterRadius);
}

function renderRoom3NearbyList(filterCategory = 'all', filterRadius = null) {
  renderNearbyListForContext('room3', filterCategory, filterRadius);
}

function filterNearbyFacilities(catSlug, btnEl) {
  activeNearbyCategoryFilter = catSlug;
  const container = document.getElementById('nearbyFilterChips');
  if (container) {
    container.querySelectorAll('.nearby-filter-chip').forEach(b => b.classList.remove('is-active'));
  }
  if (btnEl) btnEl.classList.add('is-active');

  const facSelect = document.getElementById('berandaMapFacilitySelect');
  if (facSelect) {
    const selectVal = catSlug === 'pendidikan' ? 'edukasi' : catSlug;
    if ([...facSelect.options].some(o => o.value === selectVal)) {
      facSelect.value = selectVal;
    }
  }
  applyBerandaMapFilters();
}

function filterRoom3NearbyFacilities(catSlug, btnEl) {
  const container = document.getElementById('room3NearbyFilterChips');
  if (container) {
    container.querySelectorAll('.nearby-filter-chip').forEach(b => b.classList.remove('is-active'));
  }
  if (btnEl) btnEl.classList.add('is-active');

  const facSelect = document.getElementById('mapFacilitySelect');
  const selectVal = catSlug === 'pendidikan' ? 'edukasi' : catSlug;
  if (facSelect && [...facSelect.options].some(o => o.value === selectVal)) {
    facSelect.value = selectVal;
  }
  handleMapFacilityFilter(selectVal);
}


// Initialize Room 4 floorplan/customizer visibility on startup
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    if (typeof syncRoom4FloorplanAndCustomizer === 'function') {
      syncRoom4FloorplanAndCustomizer();
    }
  }, 400);
});

initPersonaTypographyObserver();

/* Satu node #secBerandaUnitShowcase dipindah ke dasar halaman aktif agar ID carousel tetap unik. */
const unitShowcaseRelocator = (() => {
  let homeMarker = null;

  const isShown = (id) => {
    const el = document.getElementById(id);
    return !!el && getComputedStyle(el).display !== 'none';
  };

  const resolveTarget = () => {
    if (isShown('unitDetailView')) return document.getElementById('unitDetailView');
    if (isShown('panelSitePlan')) return document.getElementById('panelSitePlan');
    if (isShown('panelFasilitas')) return document.getElementById('panelFasilitas');
    return null;
  };

  const place = () => {
    const section = document.getElementById('secBerandaUnitShowcase');
    if (!section) return;
    if (!homeMarker) {
      homeMarker = document.createComment('unit-showcase-home');
      section.parentNode.insertBefore(homeMarker, section);
    }
    const target = resolveTarget();
    document.querySelectorAll('.has-unit-showcase').forEach((el) => {
      if (el !== target) el.classList.remove('has-unit-showcase');
    });
    if (target) {
      target.classList.add('has-unit-showcase');
      if (target.lastElementChild !== section) target.appendChild(section);
    } else if (homeMarker.parentNode && homeMarker.nextSibling !== section) {
      homeMarker.parentNode.insertBefore(section, homeMarker.nextSibling);
    }
  };

  const hook = (name) => {
    const original = window[name];
    if (typeof original !== 'function') return;
    window[name] = function (...args) {
      const result = original.apply(this, args);
      place();
      setTimeout(place, 60);
      return result;
    };
  };

  ['switchLandingTab', 'openFasilitasDetail', 'openUnitDetail', 'closeUnitDetail', 'switchLandingSiteplan']
    .forEach(hook);

  return { place };
})();

const mobileScrollReveal = (() => {
  const TARGET_SELECTOR = [
    '.beranda-home-siteplan',
    '.beranda-paket-unit',
    '.landing-section-card',
    '.estate-footer-card',
    '.beranda-visit-strip',
    '.unit-inventory-card',
    '.facility-space-card',
    '.surat-article-card',
    '.kpr-panel-card',
    '.mitra-pillar-card'
  ].join(', ');

  let observer = null;
  let scrollFallbackBound = false;

  const isMobileViewport = () => window.innerWidth < 768;

  const prefersReduced = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const getViewportBottom = () => {
    const root = document.getElementById('landingScrollContent');
    if (root && root.scrollHeight > root.clientHeight + 2) {
      return Math.min(root.getBoundingClientRect().bottom, window.innerHeight);
    }
    return window.innerHeight;
  };

  const revealElement = (el, delayMs = 0) => {
    if (!el || el.classList.contains('is-revealed')) return;
    if (delayMs > 0) {
      el.style.setProperty('--reveal-delay', `${delayMs}ms`);
    }
    requestAnimationFrame(() => {
      el.classList.add('is-revealed');
    });
    if (observer) observer.unobserve(el);
  };

  const revealVisibleElements = () => {
    if (!isMobileViewport()) return;
    const viewportBottom = getViewportBottom();
    let staggerIndex = 0;

    document.querySelectorAll('.landing-tab-panel.is-active .mobile-scroll-reveal:not(.is-revealed)').forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.height === 0 && rect.width === 0) return;
      if (rect.top <= viewportBottom - 24) {
        const delay = Math.min(staggerIndex * 65, 195);
        staggerIndex += 1;
        revealElement(el, delay);
      }
    });
  };

  const setup = () => {
    const allTargets = document.querySelectorAll(TARGET_SELECTOR);

    if (!isMobileViewport() || prefersReduced()) {
      if (observer) {
        observer.disconnect();
        observer = null;
      }
      allTargets.forEach((el) => {
        el.classList.remove('mobile-scroll-reveal', 'is-revealed');
        el.style.removeProperty('--reveal-delay');
      });
      return;
    }

    if (observer) observer.disconnect();

    observer = new IntersectionObserver(
      (entries) => {
        let batchIndex = 0;
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const delay = Math.min(batchIndex * 65, 195);
          batchIndex += 1;
          revealElement(entry.target, delay);
        });
      },
      {
        root: null,
        threshold: 0.08,
        rootMargin: '0px 0px -36px 0px'
      }
    );

    const viewportBottom = getViewportBottom();

    document.querySelectorAll('.landing-tab-panel.is-active').forEach((panel) => {
      panel.querySelectorAll(TARGET_SELECTOR).forEach((el) => {
        el.classList.add('mobile-scroll-reveal');
        const rect = el.getBoundingClientRect();
        const isInitiallyVisible = rect.top < viewportBottom - 16 && rect.height > 0;
        if (isInitiallyVisible) {
          el.classList.add('is-revealed');
        } else if (!el.classList.contains('is-revealed')) {
          observer.observe(el);
        }
      });
    });

    if (!scrollFallbackBound) {
      scrollFallbackBound = true;
      document.addEventListener('scroll', revealVisibleElements, { passive: true, capture: true });
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    setup();
    setTimeout(revealVisibleElements, 120);
  });

  window.addEventListener('resize', () => {
    setup();
  }, { passive: true });

  const origApply = window.applyLandingTabSwitch;
  if (typeof origApply === 'function') {
    window.applyLandingTabSwitch = function (...args) {
      const res = origApply.apply(this, args);
      requestAnimationFrame(() => {
        setup();
        setTimeout(revealVisibleElements, 80);
      });
      return res;
    };
  }

  return { setup, revealVisibleElements };
})();
