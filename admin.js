const state = {
  lots: [],
  username: '',
  mustChangePassword: false,
  passwordForced: false,
  editingLot: null,
  loading: false,
  activeTab: 'lots',
  visitStats: null,
  visits: [],
  visitors: [],
  visitsLoading: false
};

const el = (id) => document.getElementById(id);

const loginView = el('loginView');
const dashboardView = el('dashboardView');
const adminTopbar = el('adminTopbar');
const loginForm = el('loginForm');
const loginError = el('loginError');
const adminError = el('adminError');
const loadingState = el('loadingState');
const emptyState = el('emptyState');
const tableWrap = el('tableWrap');
const tableBody = el('lotTableBody');
const cardList = el('lotCardList');
const priceDialog = el('priceDialog');
const priceForm = el('priceForm');
const priceError = el('priceError');
const passwordDialog = el('passwordDialog');
const passwordForm = el('passwordForm');
const passwordError = el('passwordError');
const toast = el('toast');
const tabLots = el('tabLots');
const tabVisits = el('tabVisits');
const lotsPanel = el('lotsPanel');
const visitsPanel = el('visitsPanel');
const visitsError = el('visitsError');
const visitsLoading = el('visitsLoading');
const visitTableBody = el('visitTableBody');
const visitCardList = el('visitCardList');
const visitsTableWrap = el('visitsTableWrap');
const visitsEmpty = el('visitsEmpty');
const visitorTableBody = el('visitorTableBody');
const visitorCardList = el('visitorCardList');
const visitorsTableWrap = el('visitorsTableWrap');
const visitorsEmpty = el('visitorsEmpty');

const currency = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0
});
const countNumber = new Intl.NumberFormat('id-ID');
const dateTime = new Intl.DateTimeFormat('id-ID', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit'
});

let toastTimer = null;

function formatMoney(value) {
  return currency.format(Number(value) || 0);
}

function formatDate(value) {
  if (!value) return '-';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '-' : dateTime.format(date);
}

function formatCount(value) {
  return countNumber.format(Number(value) || 0);
}

function deviceLabel(value) {
  if (value === 'mobile') return 'Ponsel';
  if (value === 'tablet') return 'Tablet';
  if (value === 'desktop') return 'Desktop';
  return '-';
}

function referrerText(value) {
  if (!value) return 'Langsung';
  try {
    const url = new URL(value);
    const pathPart = url.pathname && url.pathname !== '/' ? url.pathname : '';
    return `${url.hostname}${pathPart}`;
  } catch {
    return value;
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[char]));
}

function statusClass(status) {
  return `is-${String(status).toLowerCase()}`;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 3200);
}

function showBanner(message) {
  adminError.textContent = message;
  adminError.hidden = false;
}

function clearBanner() {
  adminError.hidden = true;
  adminError.textContent = '';
}

function showFieldError(node, message) {
  node.textContent = message;
  node.hidden = !message;
}

async function api(path, options = {}) {
  const init = {
    method: options.method || 'GET',
    headers: { Accept: 'application/json' },
    credentials: 'same-origin'
  };
  if (options.body !== undefined) {
    init.headers['Content-Type'] = 'application/json';
    init.body = JSON.stringify(options.body);
  }
  const response = await fetch(path, init);
  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }
  if (!response.ok) {
    const error = new Error(data?.error?.message || `Permintaan gagal (${response.status}).`);
    error.status = response.status;
    error.payload = data;
    throw error;
  }
  return data;
}

function showLogin() {
  adminTopbar.hidden = true;
  dashboardView.hidden = true;
  loginView.hidden = false;
  clearBanner();
  loginError.hidden = true;
  el('loginUsername').focus();
}

function enterDashboard(profile) {
  state.username = profile.username || 'admin';
  state.mustChangePassword = Boolean(profile.mustChangePassword);
  loginView.hidden = true;
  adminTopbar.hidden = false;
  dashboardView.hidden = false;
  switchAdminTab('lots');
  loadLots();
  loadVisits();
  loadProjectAdmin();
  if (state.mustChangePassword) openPasswordDialog(true);
}

const TAB_COPY = {
  lots: {
    eyebrow: 'MANAJEMEN UNIT',
    title: 'Status dan Harga Kavling',
    sub: 'Perubahan langsung tersimpan ke database dan dipakai situs publik setelah halaman dimuat ulang.'
  },
  visits: {
    eyebrow: 'KUNJUNGAN SITUS',
    title: 'Data Kunjungan Website',
    sub: 'Ringkasan kunjungan dan cache pengunjung dari situs publik.'
  },
  project: {
    eyebrow: 'KONFIGURASI PROYEK',
    title: 'Pengaturan Proyek dan Konten',
    sub: 'Kelola identitas, harga, promo, siteplan, peta, dan konten modular. Draft bisa dipratinjau sebelum publish.'
  }
};

function switchAdminTab(tab) {
  const target = tab === 'visits' ? 'visits' : (tab === 'project' ? 'project' : 'lots');
  const showLots = target === 'lots';
  const showVisits = target === 'visits';
  const showProject = target === 'project';
  state.activeTab = target;
  lotsPanel.hidden = !showLots;
  visitsPanel.hidden = !showVisits;
  const projectPanel = el('projectPanel');
  if (projectPanel) projectPanel.hidden = !showProject;
  for (const [button, active] of [[tabLots, showLots], [tabVisits, showVisits], [el('tabProject'), showProject]]) {
    if (!button) continue;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-selected', active ? 'true' : 'false');
    button.tabIndex = active ? 0 : -1;
  }
  const copy = TAB_COPY[target];
  el('dashboardEyebrow').textContent = copy.eyebrow;
  el('dashboardTitle').textContent = copy.title;
  el('dashboardSub').textContent = copy.sub;
}

async function loadLots() {
  clearBanner();
  state.loading = true;
  loadingState.hidden = false;
  tableWrap.hidden = true;
  cardList.hidden = true;
  emptyState.hidden = true;
  try {
    const data = await api('/api/admin/lots');
    state.lots = Array.isArray(data.lots) ? data.lots : [];
    render();
  } catch (error) {
    if (error.status === 401) {
      showLogin();
      loginError.textContent = 'Sesi berakhir. Silakan masuk lagi.';
      loginError.hidden = false;
      return;
    }
    showBanner(`${error.message} Muat ulang halaman untuk mencoba lagi.`);
  } finally {
    state.loading = false;
    loadingState.hidden = true;
  }
}

async function loadVisits() {
  visitsError.hidden = true;
  visitsError.textContent = '';
  state.visitsLoading = true;
  visitsLoading.hidden = false;
  try {
    const data = await api('/api/admin/visits');
    state.visitStats = data.stats || null;
    state.visits = Array.isArray(data.visits) ? data.visits : [];
    state.visitors = Array.isArray(data.visitors) ? data.visitors : [];
    renderVisits();
  } catch (error) {
    if (error.status === 401) {
      showLogin();
      loginError.textContent = 'Sesi berakhir. Silakan masuk lagi.';
      loginError.hidden = false;
      return;
    }
    visitsError.textContent = `${error.message} Muat ulang halaman untuk mencoba lagi.`;
    visitsError.hidden = false;
  } finally {
    state.visitsLoading = false;
    visitsLoading.hidden = true;
  }
}

function renderVisitSummary() {
  const stats = state.visitStats || {};
  el('visitTotal').textContent = formatCount(stats.totalVisits);
  el('visitUnique').textContent = formatCount(stats.uniqueVisitors);
  el('visitToday').textContent = formatCount(stats.visitsToday);
  el('visitWeek').textContent = formatCount(stats.visitsWeek);
}

function visitRowsHtml(visit) {
  const code = escapeHtml(visit.visitorCode || '-');
  const path = escapeHtml(visit.path || '/');
  const referrer = escapeHtml(referrerText(visit.referrer));
  return {
    code,
    path,
    referrer,
    device: deviceLabel(visit.deviceType),
    time: formatDate(visit.visitedAt)
  };
}

function visitorRowsHtml(visitor) {
  const code = escapeHtml(visitor.visitorCode || '-');
  return {
    code,
    count: formatCount(visitor.visitCount),
    first: formatDate(visitor.firstSeenAt),
    last: formatDate(visitor.lastSeenAt),
    path: escapeHtml(visitor.lastPath || '/'),
    referrer: escapeHtml(referrerText(visitor.lastReferrer)),
    device: deviceLabel(visitor.deviceType)
  };
}

function renderVisits() {
  renderVisitSummary();

  const visits = state.visits;
  const hasVisits = visits.length > 0;
  visitsEmpty.hidden = hasVisits;
  visitsTableWrap.hidden = !hasVisits;
  visitCardList.hidden = !hasVisits;

  if (!hasVisits) {
    visitTableBody.innerHTML = '';
    visitCardList.innerHTML = '';
  } else {
    visitTableBody.innerHTML = visits.map((visit) => {
      const row = visitRowsHtml(visit);
      return `
        <tr>
          <td>${row.time}</td>
          <td class="admin-visit-code">${row.code}</td>
          <td class="admin-visit-path" title="${row.path}">${row.path}</td>
          <td>${row.device}</td>
          <td class="admin-visit-referrer" title="${escapeHtml(visit.referrer || 'Langsung')}">${row.referrer}</td>
        </tr>
      `;
    }).join('');
    visitCardList.innerHTML = visits.map((visit) => {
      const row = visitRowsHtml(visit);
      return `
        <article class="admin-card admin-visit-card">
          <div class="admin-card-head">
            <span class="admin-card-code">${row.code}</span>
            <span class="admin-card-cluster">${row.device}</span>
          </div>
          <div class="admin-card-rows">
            <div class="admin-card-row"><span>Waktu</span><strong>${row.time}</strong></div>
            <div class="admin-card-row"><span>Halaman</span><strong>${row.path}</strong></div>
            <div class="admin-card-row"><span>Referrer</span><strong>${row.referrer}</strong></div>
          </div>
        </article>
      `;
    }).join('');
  }

  const visitors = state.visitors;
  const hasVisitors = visitors.length > 0;
  visitorsEmpty.hidden = hasVisitors;
  visitorsTableWrap.hidden = !hasVisitors;
  visitorCardList.hidden = !hasVisitors;

  if (!hasVisitors) {
    visitorTableBody.innerHTML = '';
    visitorCardList.innerHTML = '';
    return;
  }

  visitorTableBody.innerHTML = visitors.map((visitor) => {
    const row = visitorRowsHtml(visitor);
    return `
      <tr>
        <td class="admin-visit-code">${row.code}</td>
        <td>${row.count}</td>
        <td>${row.first}</td>
        <td>${row.last}</td>
        <td class="admin-visit-path" title="${row.path}">${row.path}</td>
        <td>${row.device}</td>
      </tr>
    `;
  }).join('');
  visitorCardList.innerHTML = visitors.map((visitor) => {
    const row = visitorRowsHtml(visitor);
    return `
      <article class="admin-card admin-visit-card">
        <div class="admin-card-head">
          <span class="admin-card-code">${row.code}</span>
          <span class="admin-card-cluster">${row.device}</span>
        </div>
        <div class="admin-card-rows">
          <div class="admin-card-row"><span>Kunjungan</span><strong>${row.count}</strong></div>
          <div class="admin-card-row"><span>Pertama</span><strong>${row.first}</strong></div>
          <div class="admin-card-row"><span>Terakhir</span><strong>${row.last}</strong></div>
          <div class="admin-card-row"><span>Halaman</span><strong>${row.path}</strong></div>
          <div class="admin-card-row"><span>Referrer</span><strong>${row.referrer}</strong></div>
        </div>
      </article>
    `;
  }).join('');
}

function getFilteredLots() {
  const cluster = el('filterCluster').value;
  const status = el('filterStatus').value;
  const query = el('filterQuery').value.trim().toLowerCase();
  return state.lots.filter((lot) => {
    if (cluster !== 'all' && lot.cluster !== cluster) return false;
    if (status !== 'all' && lot.status !== status) return false;
    if (query && !lot.code.toLowerCase().includes(query)) return false;
    return true;
  });
}

function renderSummary() {
  const counts = { Tersedia: 0, Booking: 0, Terjual: 0 };
  for (const lot of state.lots) {
    if (counts[lot.status] !== undefined) counts[lot.status] += 1;
  }
  el('countTersedia').textContent = String(counts.Tersedia);
  el('countBooking').textContent = String(counts.Booking);
  el('countTerjual').textContent = String(counts.Terjual);
  el('countTotal').textContent = String(state.lots.length);
}

function statusOptions(selected) {
  return ['Tersedia', 'Booking', 'Terjual'].map((status) => (
    `<option value="${status}"${status === selected ? ' selected' : ''}>${status}</option>`
  )).join('');
}

function renderTable(lots) {
  tableBody.innerHTML = lots.map((lot) => `
    <tr data-cluster="${escapeHtml(lot.cluster)}" data-code="${escapeHtml(lot.code)}">
      <td class="admin-lot-code">${escapeHtml(lot.code)}</td>
      <td class="admin-lot-cluster">${escapeHtml(lot.cluster)}</td>
      <td>${lot.lt} / ${lot.lb} m&sup2;</td>
      <td class="admin-price-cell">${formatMoney(lot.ck)}</td>
      <td class="admin-price-cell">${formatMoney(lot.ct12)}</td>
      <td class="admin-price-cell">${formatMoney(lot.ct24)}</td>
      <td class="admin-price-cell">${formatMoney(lot.kpr)}</td>
      <td class="admin-price-cell">${lot.eco_ck ? formatMoney(lot.eco_ck) : '-'}</td>
      <td>
        <select class="status-select ${statusClass(lot.status)}" data-action="status"
          aria-label="Status kavling ${escapeHtml(lot.code)}">
          ${statusOptions(lot.status)}
        </select>
      </td>
      <td>${formatDate(lot.updated_at)}</td>
      <td>
        <button type="button" class="admin-price-btn" data-action="price"
          aria-label="Ubah harga kavling ${escapeHtml(lot.code)}">Ubah Harga</button>
      </td>
    </tr>
  `).join('');
}

function renderCards(lots) {
  cardList.innerHTML = lots.map((lot) => `
    <article class="admin-card" data-cluster="${escapeHtml(lot.cluster)}" data-code="${escapeHtml(lot.code)}">
      <div class="admin-card-head">
        <span class="admin-card-code">${escapeHtml(lot.code)}</span>
        <span class="admin-card-cluster">${escapeHtml(lot.cluster)}</span>
      </div>
      <div class="admin-card-rows">
        <div class="admin-card-row"><span>LT / LB</span><strong>${lot.lt} / ${lot.lb} m&sup2;</strong></div>
        <div class="admin-card-row"><span>Harga Cash</span><strong>${formatMoney(lot.ck)}</strong></div>
        <div class="admin-card-row"><span>CT12</span><strong>${formatMoney(lot.ct12)}</strong></div>
        <div class="admin-card-row"><span>CT24</span><strong>${formatMoney(lot.ct24)}</strong></div>
        <div class="admin-card-row"><span>KPR</span><strong>${formatMoney(lot.kpr)}</strong></div>
        <div class="admin-card-row"><span>Cash Ekonomis</span><strong>${lot.eco_ck ? formatMoney(lot.eco_ck) : '-'}</strong></div>
        <div class="admin-card-row"><span>Diperbarui</span><strong>${formatDate(lot.updated_at)}</strong></div>
      </div>
      <div class="admin-card-actions">
        <select class="status-select ${statusClass(lot.status)}" data-action="status"
          aria-label="Status kavling ${escapeHtml(lot.code)}">
          ${statusOptions(lot.status)}
        </select>
        <button type="button" class="admin-price-btn" data-action="price"
          aria-label="Ubah harga kavling ${escapeHtml(lot.code)}">Ubah Harga</button>
      </div>
    </article>
  `).join('');
}

function render() {
  renderSummary();
  const lots = getFilteredLots();
  const hasRows = lots.length > 0;
  emptyState.hidden = hasRows;
  tableWrap.hidden = !hasRows;
  cardList.hidden = !hasRows;
  if (!hasRows) {
    tableBody.innerHTML = '';
    cardList.innerHTML = '';
    return;
  }
  renderTable(lots);
  renderCards(lots);
}

function findLot(cluster, code) {
  return state.lots.find((lot) => lot.cluster === cluster && lot.code === code) || null;
}

async function patchLot(lot, payload) {
  const data = await api(`/api/admin/lots/${lot.cluster}/${lot.code}`, {
    method: 'PATCH',
    body: payload
  });
  const index = state.lots.findIndex((item) => item.cluster === lot.cluster && item.code === lot.code);
  if (index !== -1) state.lots[index] = data.lot;
  return data.lot;
}

async function handleStatusChange(select) {
  const card = select.closest('[data-cluster][data-code]');
  if (!card) return;
  const lot = findLot(card.dataset.cluster, card.dataset.code);
  if (!lot || select.value === lot.status) return;
  const nextStatus = select.value;
  const previous = lot.status;
  select.disabled = true;
  clearBanner();
  try {
    await patchLot(lot, { status: nextStatus });
    render();
    showToast(`Status ${lot.code} menjadi ${nextStatus}.`);
  } catch (error) {
    select.value = previous;
    select.disabled = false;
    showBanner(error.message);
  }
}

function openPriceDialog(lot) {
  state.editingLot = lot;
  el('priceDialogTitle').textContent = `Kavling ${lot.code} (${lot.cluster})`;
  el('priceCk').value = String(lot.ck);
  el('priceCt12').value = String(lot.ct12);
  el('priceCt24').value = String(lot.ct24);
  el('priceKpr').value = String(lot.kpr);
  el('priceEcoCk').value = String(lot.eco_ck || 0);
  el('priceEcoCt12').value = String(lot.eco_ct12 || 0);
  el('priceEcoCt24').value = String(lot.eco_ct24 || 0);
  el('priceEcoKpr').value = String(lot.eco_kpr || 0);
  el('priceNote').value = lot.note || '';
  showFieldError(priceError, '');
  priceDialog.showModal();
  el('priceCk').focus();
}

function closePriceDialog() {
  state.editingLot = null;
  priceDialog.close();
}

function readPriceValue(id) {
  const raw = el(id).value.trim();
  if (raw === '') return null;
  const value = Number(raw);
  return Number.isSafeInteger(value) && value >= 0 && value <= 50000000000 ? value : null;
}

async function handlePriceSubmit(event) {
  event.preventDefault();
  const lot = state.editingLot;
  if (!lot) return;
  const values = {
    ck: readPriceValue('priceCk'),
    ct12: readPriceValue('priceCt12'),
    ct24: readPriceValue('priceCt24'),
    kpr: readPriceValue('priceKpr'),
    eco_ck: readPriceValue('priceEcoCk'),
    eco_ct12: readPriceValue('priceEcoCt12'),
    eco_ct24: readPriceValue('priceEcoCt24'),
    eco_kpr: readPriceValue('priceEcoKpr')
  };
  if (Object.values(values).some((value) => value === null)) {
    showFieldError(priceError, 'Semua harga wajib diisi dengan angka 0 sampai 50 miliar.');
    return;
  }
  const note = el('priceNote').value.trim();
  if (note.length > 120) {
    showFieldError(priceError, 'Catatan maksimal 120 karakter.');
    return;
  }
  const submit = priceForm.querySelector('button[type="submit"]');
  submit.disabled = true;
  showFieldError(priceError, '');
  try {
    await patchLot(lot, { ...values, note });
    closePriceDialog();
    render();
    showToast(`Harga ${lot.code} tersimpan.`);
  } catch (error) {
    showFieldError(priceError, error.message);
  } finally {
    submit.disabled = false;
  }
}

function openPasswordDialog(forced) {
  state.passwordForced = Boolean(forced);
  passwordForm.reset();
  showFieldError(passwordError, '');
  el('passwordEyebrow').textContent = forced ? 'WAJIB DIGANTI' : 'KEAMANAN';
  el('passwordNote').textContent = forced
    ? 'Password awal masih dipakai. Ganti sebelum mengelola data kavling.'
    : 'Gunakan minimal 8 karakter dan jangan pakai password yang sama dengan username.';
  el('closePasswordBtn').hidden = state.passwordForced;
  el('cancelPasswordBtn').hidden = state.passwordForced;
  el('logoutForcedBtn').hidden = !state.passwordForced;
  passwordDialog.showModal();
  el('passwordCurrent').focus();
}

function closePasswordDialog() {
  if (state.passwordForced) return;
  passwordDialog.close();
}

async function handlePasswordSubmit(event) {
  event.preventDefault();
  const current = el('passwordCurrent').value;
  const next = el('passwordNext').value;
  const confirm = el('passwordConfirm').value;
  if (!current || !next || !confirm) {
    showFieldError(passwordError, 'Semua kolom password wajib diisi.');
    return;
  }
  if (next.length < 8 || next.length > 128) {
    showFieldError(passwordError, 'Password baru harus 8 sampai 128 karakter.');
    return;
  }
  if (next !== confirm) {
    showFieldError(passwordError, 'Ulangi password baru dengan nilai yang sama.');
    return;
  }
  const submit = passwordForm.querySelector('button[type="submit"]');
  submit.disabled = true;
  showFieldError(passwordError, '');
  try {
    await api('/api/admin/password', { method: 'POST', body: { current, next } });
    state.mustChangePassword = false;
    state.passwordForced = false;
    passwordDialog.close();
    showToast('Password admin diperbarui.');
  } catch (error) {
    showFieldError(passwordError, error.message);
  } finally {
    submit.disabled = false;
  }
}

async function handleLogout() {
  try {
    await api('/api/admin/logout', { method: 'POST', body: {} });
  } catch {
    // Session may already be gone; still return to the login view.
  }
  state.lots = [];
  state.username = '';
  state.mustChangePassword = false;
  state.passwordForced = false;
  state.visitStats = null;
  state.visits = [];
  state.visitors = [];
  state.activeTab = 'lots';
  if (priceDialog.open) priceDialog.close();
  if (passwordDialog.open) passwordDialog.close();
  showLogin();
  showToast('Anda sudah keluar.');
}

function handleActionClick(event) {
  const button = event.target.closest('button[data-action="price"]');
  if (!button) return;
  const card = button.closest('[data-cluster][data-code]');
  if (!card) return;
  const lot = findLot(card.dataset.cluster, card.dataset.code);
  if (lot) openPriceDialog(lot);
}

function handleStatusEvent(event) {
  const select = event.target.closest('select[data-action="status"]');
  if (!select) return;
  handleStatusChange(select);
}

function bindEvents() {
  loginForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    loginError.hidden = true;
    const submit = loginForm.querySelector('button[type="submit"]');
    submit.disabled = true;
    try {
      const data = await api('/api/admin/login', {
        method: 'POST',
        body: {
          username: el('loginUsername').value.trim(),
          password: el('loginPassword').value
        }
      });
      loginForm.reset();
      enterDashboard({ username: data.username, mustChangePassword: data.mustChangePassword });
    } catch (error) {
      loginError.textContent = error.message;
      loginError.hidden = false;
    } finally {
      submit.disabled = false;
    }
  });

  tabLots.addEventListener('click', () => switchAdminTab('lots'));
  tabVisits.addEventListener('click', () => switchAdminTab('visits'));
  el('refreshVisitsBtn').addEventListener('click', loadVisits);

  el('logoutBtn').addEventListener('click', handleLogout);
  el('logoutForcedBtn').addEventListener('click', handleLogout);
  el('openPasswordBtn').addEventListener('click', () => openPasswordDialog(false));
  el('closePriceBtn').addEventListener('click', closePriceDialog);
  el('cancelPriceBtn').addEventListener('click', closePriceDialog);
  el('closePasswordBtn').addEventListener('click', closePasswordDialog);
  el('cancelPasswordBtn').addEventListener('click', closePasswordDialog);
  el('resetFiltersBtn').addEventListener('click', () => {
    el('filterCluster').value = 'all';
    el('filterStatus').value = 'all';
    el('filterQuery').value = '';
    render();
  });

  for (const id of ['filterCluster', 'filterStatus']) {
    el(id).addEventListener('change', render);
  }
  el('filterQuery').addEventListener('input', render);

  tableWrap.addEventListener('change', handleStatusEvent);
  cardList.addEventListener('change', handleStatusEvent);
  tableWrap.addEventListener('click', handleActionClick);
  cardList.addEventListener('click', handleActionClick);

  priceForm.addEventListener('submit', handlePriceSubmit);
  passwordForm.addEventListener('submit', handlePasswordSubmit);

  passwordDialog.addEventListener('cancel', (event) => {
    if (state.passwordForced) event.preventDefault();
  });
  priceDialog.addEventListener('cancel', () => {
    state.editingLot = null;
  });
  bindProjectEvents();
}

async function init() {
  bindEvents();
  try {
    const profile = await api('/api/admin/me');
    enterDashboard(profile);
  } catch {
    showLogin();
  }
}

document.addEventListener('DOMContentLoaded', init);

/* Project configuration admin */

const PROJECT_LISTS = {
  'pricing.schemes': { get: (p) => p.pricing.schemes, render: renderSchemeRows },
  'siteplan.points': { get: (p) => p.siteplan.points, render: renderPointRows },
  'map.pins': { get: (p) => p.map.pins, render: renderPinRows },
  promos: { get: (p) => p.promos, render: renderPromoRows },
  media: { get: (p) => p.media, render: renderMediaRows },
  sections: { get: (p) => p.sections, render: renderSectionRows },
  faq: { get: (p) => p.faq, render: renderFaqRows },
  legal: { get: (p) => p.legal, render: renderLegalRows },
  testimonials: { get: (p) => p.testimonials, render: renderTestimonialRows }
};

const PROJECT_LIST_CONTAINERS = {
  'pricing.schemes': 'projectSchemes',
  'siteplan.points': 'projectPointsList',
  'map.pins': 'projectPinsList',
  promos: 'projectPromosList',
  media: 'projectMediaList',
  sections: 'projectSectionsList',
  faq: 'projectFaqList',
  legal: 'projectLegalList',
  testimonials: 'projectTestimonialList'
};

const PROJECT_STATUS_OPTIONS = ['Tersedia', 'Booking', 'Terjual', 'Promo'];
const PROJECT_MEDIA_CATEGORIES = ['fasilitas', 'interior', 'progres', 'legalitas', 'siteplan', 'lainnya'];
let projectPreviewTimer = null;
let projectSyncTimer = null;

function projectModel(listPath) {
  const project = state.project;
  if (!project) return [];
  if (!Array.isArray(project.__lists)) project.__lists = {};
  if (Array.isArray(project[listPath])) return project[listPath];
  const parts = listPath.split('.');
  let node = project;
  for (const part of parts) {
    if (!node || typeof node !== 'object') return [];
    if (!node[part]) node[part] = [];
    node = node[part];
  }
  return Array.isArray(node) ? node : [];
}

function projectValue(id) {
  const node = el(id);
  return node ? node.value : '';
}

function projectChecked(id) {
  const node = el(id);
  return node ? Boolean(node.checked) : false;
}

function projectSet(id, value) {
  const node = el(id);
  if (node) node.value = value == null ? '' : value;
}

function projectSelect(id, value) {
  const node = el(id);
  if (node) node.value = value;
}

function projectCheck(id, value) {
  const node = el(id);
  if (node) node.checked = Boolean(value);
}

function toDatetimeLocal(value) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function projectSlugify(value) {
  return String(value || '').trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);
}

function renderProjectList(listPath) {
  const config = PROJECT_LISTS[listPath];
  const containerId = PROJECT_LIST_CONTAINERS[listPath];
  const container = el(containerId);
  if (!config || !container) return;
  const list = projectModel(listPath);
  config.render(container, list);
}

function renderAllProjectLists() {
  for (const listPath of Object.keys(PROJECT_LISTS)) renderProjectList(listPath);
}

function rowRemoveButton(listPath, index) {
  return `<button type="button" class="admin-btn admin-btn-ghost admin-row-remove" data-remove-row="${listPath}" data-row="${index}">Hapus</button>`;
}

function renderSchemeRows(container, list) {
  container.innerHTML = list.map((scheme, index) => `
    <div class="admin-row-card" data-row="${index}">
      <div class="admin-form-grid admin-form-grid-2">
        <div class="admin-field">
          <label class="admin-label">ID skema</label>
          <input class="admin-input" type="text" value="${escapeHtml(scheme.id || '')}" data-row="${index}" data-key="id" data-list="pricing.schemes" maxlength="32" />
        </div>
        <div class="admin-field">
          <label class="admin-label">Label</label>
          <input class="admin-input" type="text" value="${escapeHtml(scheme.label || '')}" data-row="${index}" data-key="label" data-list="pricing.schemes" maxlength="60" />
        </div>
        <div class="admin-field admin-field-full">
          <label class="admin-label">Deskripsi singkat</label>
          <input class="admin-input" type="text" value="${escapeHtml(scheme.description || '')}" data-row="${index}" data-key="description" data-list="pricing.schemes" maxlength="240" />
        </div>
        <label class="admin-checkline"><input type="checkbox" ${scheme.enabled !== false ? 'checked' : ''} data-row="${index}" data-key="enabled" data-type="bool" data-list="pricing.schemes" /> Aktif</label>
        ${rowRemoveButton('pricing.schemes', index)}
      </div>
    </div>
  `).join('');
}

function renderPointRows(container, list) {
  container.innerHTML = list.length ? list.map((point, index) => `
    <div class="admin-row-card" data-row="${index}">
      <div class="admin-form-grid admin-form-grid-4">
        <div class="admin-field">
          <label class="admin-label">Kode</label>
          <input class="admin-input" type="text" value="${escapeHtml(point.code || '')}" data-row="${index}" data-key="code" data-list="siteplan.points" maxlength="24" />
        </div>
        <div class="admin-field">
          <label class="admin-label">Cluster</label>
          <input class="admin-input" type="text" value="${escapeHtml(point.cluster || '')}" data-row="${index}" data-key="cluster" data-list="siteplan.points" maxlength="32" />
        </div>
        <div class="admin-field">
          <label class="admin-label">Status</label>
          <select class="admin-input" data-row="${index}" data-key="status" data-list="siteplan.points">
            ${PROJECT_STATUS_OPTIONS.map((status) => `<option value="${status}" ${point.status === status ? 'selected' : ''}>${status}</option>`).join('')}
          </select>
        </div>
        <div class="admin-field">
          <label class="admin-label">Label</label>
          <input class="admin-input" type="text" value="${escapeHtml(point.label || '')}" data-row="${index}" data-key="label" data-list="siteplan.points" maxlength="40" />
        </div>
        <div class="admin-field">
          <label class="admin-label">X (%)</label>
          <input class="admin-input" type="number" min="0" max="100" step="0.01" value="${Number(point.x) || 0}" data-row="${index}" data-key="x" data-type="number" data-list="siteplan.points" />
        </div>
        <div class="admin-field">
          <label class="admin-label">Y (%)</label>
          <input class="admin-input" type="number" min="0" max="100" step="0.01" value="${Number(point.y) || 0}" data-row="${index}" data-key="y" data-type="number" data-list="siteplan.points" />
        </div>
        <div class="admin-field">
          <label class="admin-label">Lebar (%)</label>
          <input class="admin-input" type="number" min="0" max="100" step="0.01" value="${Number(point.w) || 0}" data-row="${index}" data-key="w" data-type="number" data-list="siteplan.points" />
        </div>
        <div class="admin-field">
          <label class="admin-label">Tinggi (%)</label>
          <input class="admin-input" type="number" min="0" max="100" step="0.01" value="${Number(point.h) || 0}" data-row="${index}" data-key="h" data-type="number" data-list="siteplan.points" />
        </div>
        <div class="admin-field admin-field-full">
          <label class="admin-label">Detail singkat</label>
          <input class="admin-input" type="text" value="${escapeHtml(point.detail || '')}" data-row="${index}" data-key="detail" data-list="siteplan.points" maxlength="240" />
        </div>
        ${rowRemoveButton('siteplan.points', index)}
      </div>
    </div>
  `).join('') : '<p class="admin-project-note">Belum ada titik kavling.</p>';
}

function renderPinRows(container, list) {
  container.innerHTML = list.length ? list.map((pin, index) => `
    <div class="admin-row-card" data-row="${index}">
      <div class="admin-form-grid admin-form-grid-4">
        <div class="admin-field">
          <label class="admin-label">Nama</label>
          <input class="admin-input" type="text" value="${escapeHtml(pin.name || '')}" data-row="${index}" data-key="name" data-list="map.pins" maxlength="120" />
        </div>
        <div class="admin-field">
          <label class="admin-label">Kategori</label>
          <input class="admin-input" type="text" value="${escapeHtml(pin.category || 'fasilitas')}" data-row="${index}" data-key="category" data-list="map.pins" maxlength="40" />
        </div>
        <div class="admin-field">
          <label class="admin-label">Latitude</label>
          <input class="admin-input" type="number" min="-90" max="90" step="0.000001" value="${Number(pin.lat) || 0}" data-row="${index}" data-key="lat" data-type="number" data-list="map.pins" />
        </div>
        <div class="admin-field">
          <label class="admin-label">Longitude</label>
          <input class="admin-input" type="number" min="-180" max="180" step="0.000001" value="${Number(pin.lng) || 0}" data-row="${index}" data-key="lng" data-type="number" data-list="map.pins" />
        </div>
        <div class="admin-field">
          <label class="admin-label">Jarak (km)</label>
          <input class="admin-input" type="number" min="0" step="0.01" value="${Number(pin.distanceKm) || 0}" data-row="${index}" data-key="distanceKm" data-type="number" data-list="map.pins" />
        </div>
        <div class="admin-field">
          <label class="admin-label">Menit tempuh</label>
          <input class="admin-input" type="number" min="0" step="1" value="${Number(pin.travelMinutes) || 0}" data-row="${index}" data-key="travelMinutes" data-type="number" data-list="map.pins" />
        </div>
        <div class="admin-field">
          <label class="admin-label">Alamat</label>
          <input class="admin-input" type="text" value="${escapeHtml(pin.address || '')}" data-row="${index}" data-key="address" data-list="map.pins" maxlength="200" />
        </div>
        <div class="admin-field">
          <label class="admin-label">Deskripsi</label>
          <input class="admin-input" type="text" value="${escapeHtml(pin.description || '')}" data-row="${index}" data-key="description" data-list="map.pins" maxlength="300" />
        </div>
        ${rowRemoveButton('map.pins', index)}
      </div>
    </div>
  `).join('') : '<p class="admin-project-note">Belum ada pin. Pin bawaan aplikasi tetap dipakai.</p>';
}

function renderPromoRows(container, list) {
  container.innerHTML = list.length ? list.map((promo, index) => `
    <div class="admin-row-card" data-row="${index}">
      <div class="admin-form-grid admin-form-grid-4">
        <div class="admin-field">
          <label class="admin-label">Kode</label>
          <input class="admin-input" type="text" value="${escapeHtml(promo.code || '')}" data-row="${index}" data-key="code" data-list="promos" data-upper="1" maxlength="32" />
        </div>
        <div class="admin-field">
          <label class="admin-label">Label</label>
          <input class="admin-input" type="text" value="${escapeHtml(promo.label || '')}" data-row="${index}" data-key="label" data-list="promos" maxlength="120" />
        </div>
        <div class="admin-field">
          <label class="admin-label">Tipe</label>
          <select class="admin-input" data-row="${index}" data-key="type" data-list="promos">
            <option value="fixed" ${promo.type === 'fixed' ? 'selected' : ''}>Nominal</option>
            <option value="percent" ${promo.type === 'percent' ? 'selected' : ''}>Persen</option>
          </select>
        </div>
        <div class="admin-field">
          <label class="admin-label">Nilai</label>
          <input class="admin-input" type="number" min="0" step="1" value="${Number(promo.value) || 0}" data-row="${index}" data-key="value" data-type="number" data-list="promos" />
        </div>
        <div class="admin-field">
          <label class="admin-label">Kuota (0 = tanpa batas)</label>
          <input class="admin-input" type="number" min="0" step="1" value="${Number(promo.quota) || 0}" data-row="${index}" data-key="quota" data-type="number" data-list="promos" />
        </div>
        <div class="admin-field">
          <label class="admin-label">Terpakai</label>
          <input class="admin-input" type="number" min="0" step="1" value="${Number(promo.used) || 0}" data-row="${index}" data-key="used" data-type="number" data-list="promos" />
        </div>
        <div class="admin-field">
          <label class="admin-label">Mulai (ISO / tanggal)</label>
          <input class="admin-input" type="text" value="${escapeHtml(promo.startsAt || '')}" placeholder="2026-12-01" data-row="${index}" data-key="startsAt" data-list="promos" maxlength="40" />
        </div>
        <div class="admin-field">
          <label class="admin-label">Selesai (ISO / tanggal)</label>
          <input class="admin-input" type="text" value="${escapeHtml(promo.endsAt || '')}" placeholder="2026-12-31" data-row="${index}" data-key="endsAt" data-list="promos" maxlength="40" />
        </div>
        <div class="admin-field">
          <label class="admin-label">Prioritas (-100 s.d 100)</label>
          <input class="admin-input" type="number" min="-100" max="100" step="1" value="${Number(promo.priority) || 0}" data-row="${index}" data-key="priority" data-type="number" data-list="promos" />
        </div>
        <div class="admin-field">
          <label class="admin-label">Kode unit (pisahkan koma, kosong = semua)</label>
          <input class="admin-input" type="text" value="${escapeHtml((promo.unitCodes || []).join(', '))}" data-row="${index}" data-key="unitCodes" data-type="list" data-list="promos" />
        </div>
        <div class="admin-field">
          <label class="admin-label">Teks badge</label>
          <input class="admin-input" type="text" value="${escapeHtml(promo.badge || '')}" data-row="${index}" data-key="badge" data-list="promos" maxlength="40" />
        </div>
        <div class="admin-field admin-check-cell">
          <label class="admin-checkline"><input type="checkbox" ${promo.stackable ? 'checked' : ''} data-row="${index}" data-key="stackable" data-type="bool" data-list="promos" /> Bisa digabung</label>
          <label class="admin-checkline"><input type="checkbox" ${promo.active !== false ? 'checked' : ''} data-row="${index}" data-key="active" data-type="bool" data-list="promos" /> Aktif</label>
        </div>
        ${rowRemoveButton('promos', index)}
      </div>
    </div>
  `).join('') : '<p class="admin-project-note">Belum ada promo.</p>';
}

function renderMediaRows(container, list) {
  container.innerHTML = list.length ? list.map((media, index) => `
    <div class="admin-row-card" data-row="${index}">
      <div class="admin-form-grid admin-form-grid-4">
        <div class="admin-field admin-field-full">
          <label class="admin-label">URL atau path gambar</label>
          <input class="admin-input" type="text" value="${escapeHtml(media.url || '')}" data-row="${index}" data-key="url" data-list="media" maxlength="500" />
        </div>
        <div class="admin-field">
          <label class="admin-label">Alt text</label>
          <input class="admin-input" type="text" value="${escapeHtml(media.alt || '')}" data-row="${index}" data-key="alt" data-list="media" maxlength="200" />
        </div>
        <div class="admin-field">
          <label class="admin-label">Kategori</label>
          <select class="admin-input" data-row="${index}" data-key="category" data-list="media">
            ${PROJECT_MEDIA_CATEGORIES.map((category) => `<option value="${category}" ${media.category === category ? 'selected' : ''}>${category}</option>`).join('')}
          </select>
        </div>
        <div class="admin-field">
          <label class="admin-label">Urutan</label>
          <input class="admin-input" type="number" step="1" value="${Number(media.sortOrder) || 0}" data-row="${index}" data-key="sortOrder" data-type="number" data-list="media" />
        </div>
        <div class="admin-field admin-check-cell">
          <label class="admin-checkline"><input type="checkbox" ${media.active !== false ? 'checked' : ''} data-row="${index}" data-key="active" data-type="bool" data-list="media" /> Aktif</label>
        </div>
        ${rowRemoveButton('media', index)}
      </div>
    </div>
  `).join('') : '<p class="admin-project-note">Belum ada media.</p>';
}

function renderSectionRows(container, list) {
  container.innerHTML = list.map((section, index) => `
    <div class="admin-row-card" data-row="${index}">
      <div class="admin-form-grid admin-form-grid-4">
        <div class="admin-field">
          <label class="admin-label">Section</label>
          <input class="admin-input" type="text" value="${escapeHtml(section.id || '')}" disabled />
        </div>
        <div class="admin-field">
          <label class="admin-label">Label</label>
          <input class="admin-input" type="text" value="${escapeHtml(section.label || '')}" data-row="${index}" data-key="label" data-list="sections" maxlength="60" />
        </div>
        <div class="admin-field">
          <label class="admin-label">Urutan</label>
          <input class="admin-input" type="number" step="1" value="${Number(section.order) || 0}" data-row="${index}" data-key="order" data-type="number" data-list="sections" />
        </div>
        <div class="admin-field admin-check-cell">
          <label class="admin-checkline"><input type="checkbox" ${section.enabled !== false ? 'checked' : ''} data-row="${index}" data-key="enabled" data-type="bool" data-list="sections" /> Tampilkan</label>
        </div>
      </div>
    </div>
  `).join('');
}

function renderFaqRows(container, list) {
  container.innerHTML = list.length ? list.map((item, index) => `
    <div class="admin-row-card" data-row="${index}">
      <div class="admin-form-grid admin-form-grid-2">
        <div class="admin-field">
          <label class="admin-label">Kategori</label>
          <input class="admin-input" type="text" value="${escapeHtml(item.category || 'umum')}" data-row="${index}" data-key="category" data-list="faq" maxlength="40" />
        </div>
        <div class="admin-field">
          <label class="admin-label">Pertanyaan</label>
          <input class="admin-input" type="text" value="${escapeHtml(item.question || '')}" data-row="${index}" data-key="question" data-list="faq" maxlength="240" />
        </div>
        <div class="admin-field admin-field-full">
          <label class="admin-label">Jawaban (HTML aman)</label>
          <textarea class="admin-input" rows="2" data-row="${index}" data-key="answer" data-list="faq" maxlength="3000">${escapeHtml(item.answer || '')}</textarea>
        </div>
        ${rowRemoveButton('faq', index)}
      </div>
    </div>
  `).join('') : '<p class="admin-project-note">Belum ada FAQ.</p>';
}

function renderLegalRows(container, list) {
  container.innerHTML = list.length ? list.map((item, index) => `
    <div class="admin-row-card" data-row="${index}">
      <div class="admin-form-grid admin-form-grid-2">
        <div class="admin-field">
          <label class="admin-label">Judul</label>
          <input class="admin-input" type="text" value="${escapeHtml(item.title || '')}" data-row="${index}" data-key="title" data-list="legal" maxlength="120" />
        </div>
        <div class="admin-field">
          <label class="admin-label">URL file (opsional)</label>
          <input class="admin-input" type="text" value="${escapeHtml(item.fileUrl || '')}" data-row="${index}" data-key="fileUrl" data-list="legal" maxlength="500" />
        </div>
        <div class="admin-field admin-field-full">
          <label class="admin-label">Deskripsi (HTML aman)</label>
          <textarea class="admin-input" rows="2" data-row="${index}" data-key="description" data-list="legal" maxlength="2000">${escapeHtml(item.description || '')}</textarea>
        </div>
        ${rowRemoveButton('legal', index)}
      </div>
    </div>
  `).join('') : '<p class="admin-project-note">Belum ada dokumen legalitas.</p>';
}

function renderTestimonialRows(container, list) {
  container.innerHTML = list.length ? list.map((item, index) => `
    <div class="admin-row-card" data-row="${index}">
      <div class="admin-form-grid admin-form-grid-2">
        <div class="admin-field">
          <label class="admin-label">Nama</label>
          <input class="admin-input" type="text" value="${escapeHtml(item.name || '')}" data-row="${index}" data-key="name" data-list="testimonials" maxlength="100" />
        </div>
        <div class="admin-field">
          <label class="admin-label">Peran atau lokasi</label>
          <input class="admin-input" type="text" value="${escapeHtml(item.role || '')}" data-row="${index}" data-key="role" data-list="testimonials" maxlength="100" />
        </div>
        <div class="admin-field admin-field-full">
          <label class="admin-label">Kutipan (HTML aman)</label>
          <textarea class="admin-input" rows="2" data-row="${index}" data-key="quote" data-list="testimonials" maxlength="2000">${escapeHtml(item.quote || '')}</textarea>
        </div>
        <div class="admin-field">
          <label class="admin-label">Sumber URL</label>
          <input class="admin-input" type="text" value="${escapeHtml(item.source || '')}" data-row="${index}" data-key="source" data-list="testimonials" maxlength="500" />
        </div>
        <label class="admin-checkline"><input type="checkbox" ${item.verified ? 'checked' : ''} data-row="${index}" data-key="verified" data-type="bool" data-list="testimonials" /> Terverifikasi</label>
        ${rowRemoveButton('testimonials', index)}
      </div>
    </div>
  `).join('') : '<p class="admin-project-note">Belum ada testimoni.</p>';
}

function fillProjectForm() {
  const project = state.project;
  if (!project) return;
  projectSet('projName', project.name);
  projectSet('projSlug', project.slug);
  projectSelect('projPreset', project.preset || 'subtle');
  projectSelect('projStatus', project.status || 'draft');
  projectSet('projPublishAt', toDatetimeLocal(project.publishAt));
  projectSet('projBrandName', project.brand.name);
  projectSet('projBrandTagline', project.brand.tagline);
  projectSet('projBrandLocation', project.brand.location);
  projectSet('projBrandLogo', project.brand.logo);
  projectSet('projBrandWhatsapp', project.brand.whatsapp);
  projectSet('projBrandEmail', project.brand.email);
  projectSet('projBrandAddress', project.brand.address);
  projectSet('projCurrency', project.pricing.currency);
  projectSet('projLocale', project.pricing.locale);
  projectSet('projBasePrice', project.pricing.basePrice);
  projectSet('projRangeMin', project.pricing.priceRange.min);
  projectSet('projRangeMax', project.pricing.priceRange.max);
  projectSet('projDp', project.pricing.downPaymentPct);
  projectSet('projTenor', project.pricing.tenorYears);
  projectSet('projPricingNotes', project.pricing.notes);
  projectSet('projTermsUrl', project.pricing.termsUrl);
  projectSelect('projSiteMode', project.siteplan.mode);
  projectSet('projSiteImage', project.siteplan.image);
  projectSet('projSiteFallback', project.siteplan.fallbackImage);
  projectSet('projSiteAspect', project.siteplan.aspectRatio);
  projectSet('projSiteClusters', (project.siteplan.clusters || []).join(', '));
  projectSet('projLoveKicker', project.loveLetter.kicker);
  projectSet('projLoveTone', project.loveLetter.tone);
  projectSet('projLoveTitle', project.loveLetter.title);
  projectSet('projLoveOpening', project.loveLetter.opening);
  projectSet('projLoveBody', project.loveLetter.body);
  projectSet('projLoveQuote', project.loveLetter.quote);
  projectSet('projLoveClosing', project.loveLetter.closing);
  projectSet('projLoveCtaLabel', project.loveLetter.ctaLabel);
  projectSet('projLoveCtaUrl', project.loveLetter.ctaUrl);
  projectSelect('projMapProvider', project.map.provider);
  projectSet('projMapLat', project.map.center.lat);
  projectSet('projMapLng', project.map.center.lng);
  projectSet('projMapZoom', project.map.zoom);
  projectSet('projMapEmbed', project.map.embedUrl);
  projectSet('projMapStatic', project.map.staticImage);
  projectSet('projMapNavigation', project.map.navigationUrl);
  projectCheck('projPromoEnabled', project.promo.enabled);
  projectCheck('projPromoBadge', project.promo.showBadge);
  projectCheck('projPromoBanner', project.promo.showBanner);
  projectSet('projSeoTitle', project.seo.title);
  projectSet('projSeoDescription', project.seo.description);
  projectSet('projSeoOgImage', project.seo.ogImage);
  projectSet('projSeoCanonical', project.seo.canonical);
  projectSet('projSeoTracking', project.seo.trackingPixel);
  renderAllProjectLists();
}

function collectProjectForm() {
  const project = state.project;
  if (!project) return null;
  project.name = projectValue('projName').trim();
  project.slug = projectSlugify(projectValue('projSlug'));
  project.preset = projectValue('projPreset');
  project.status = projectValue('projStatus');
  const publishLocal = projectValue('projPublishAt');
  project.publishAt = publishLocal ? new Date(publishLocal).toISOString() : null;
  project.brand.name = projectValue('projBrandName').trim();
  project.brand.tagline = projectValue('projBrandTagline').trim();
  project.brand.location = projectValue('projBrandLocation').trim();
  project.brand.logo = projectValue('projBrandLogo').trim();
  project.brand.whatsapp = projectValue('projBrandWhatsapp').trim();
  project.brand.email = projectValue('projBrandEmail').trim();
  project.brand.address = projectValue('projBrandAddress').trim();
  project.pricing.currency = projectValue('projCurrency').trim().toUpperCase();
  project.pricing.locale = projectValue('projLocale').trim();
  project.pricing.basePrice = Number(projectValue('projBasePrice'));
  project.pricing.priceRange.min = Number(projectValue('projRangeMin'));
  project.pricing.priceRange.max = Number(projectValue('projRangeMax'));
  project.pricing.downPaymentPct = Number(projectValue('projDp'));
  project.pricing.tenorYears = Number(projectValue('projTenor'));
  project.pricing.notes = projectValue('projPricingNotes').trim();
  project.pricing.termsUrl = projectValue('projTermsUrl').trim();
  project.siteplan.mode = projectValue('projSiteMode');
  project.siteplan.image = projectValue('projSiteImage').trim();
  project.siteplan.fallbackImage = projectValue('projSiteFallback').trim();
  project.siteplan.aspectRatio = projectValue('projSiteAspect').trim() || '4 / 3';
  project.siteplan.clusters = projectValue('projSiteClusters').split(',').map((item) => item.trim().toLowerCase()).filter(Boolean);
  project.loveLetter.kicker = projectValue('projLoveKicker').trim();
  project.loveLetter.tone = projectValue('projLoveTone').trim() || 'tenang';
  project.loveLetter.title = projectValue('projLoveTitle').trim();
  project.loveLetter.opening = projectValue('projLoveOpening').trim();
  project.loveLetter.body = projectValue('projLoveBody').trim();
  project.loveLetter.quote = projectValue('projLoveQuote').trim();
  project.loveLetter.closing = projectValue('projLoveClosing').trim();
  project.loveLetter.ctaLabel = projectValue('projLoveCtaLabel').trim();
  project.loveLetter.ctaUrl = projectValue('projLoveCtaUrl').trim();
  project.map.provider = projectValue('projMapProvider');
  project.map.center.lat = Number(projectValue('projMapLat'));
  project.map.center.lng = Number(projectValue('projMapLng'));
  project.map.zoom = Number(projectValue('projMapZoom'));
  project.map.embedUrl = projectValue('projMapEmbed').trim();
  project.map.staticImage = projectValue('projMapStatic').trim();
  project.map.navigationUrl = projectValue('projMapNavigation').trim();
  project.promo.enabled = projectChecked('projPromoEnabled');
  project.promo.showBadge = projectChecked('projPromoBadge');
  project.promo.showBanner = projectChecked('projPromoBanner');
  project.seo.title = projectValue('projSeoTitle').trim();
  project.seo.description = projectValue('projSeoDescription').trim();
  project.seo.ogImage = projectValue('projSeoOgImage').trim();
  project.seo.canonical = projectValue('projSeoCanonical').trim();
  project.seo.trackingPixel = projectValue('projSeoTracking').trim();
  return project;
}

function setProjectError(message, fields) {
  const node = el('projectError');
  if (!node) return;
  const list = fields && typeof fields === 'object' ? Object.values(fields) : [];
  node.textContent = list.length ? `${message} ${list.slice(0, 4).join(' ')}` : (message || '');
  node.hidden = !node.textContent;
}

function projectPayload() {
  const project = collectProjectForm();
  if (!project) return null;
  const copy = JSON.parse(JSON.stringify(project));
  delete copy.id;
  delete copy.createdAt;
  delete copy.updatedAt;
  delete copy.__lists;
  return copy;
}

function writePreviewDraft() {
  const project = projectPayload();
  if (!project) return;
  try {
    window.localStorage.setItem(`tpt:preview:${project.slug}`, JSON.stringify(project));
  } catch (_) { /* storage may be disabled */ }
}

function projectPreviewUrl(project) {
  const base = project && project.template === 'brochure' ? '/brochure.html' : '/';
  return `${base}?preview=1&slug=${encodeURIComponent(project.slug)}`;
}

function refreshPreviewFrame(force) {
  const project = state.project;
  const frame = el('projectPreviewFrame');
  const panel = el('projectPreviewPanel');
  if (!project || !frame || !panel) return;
  panel.hidden = false;
  writePreviewDraft();
  const nextSrc = projectPreviewUrl(project);
  if (force || !frame.getAttribute('src')) frame.setAttribute('src', nextSrc);
  else if (frame.dataset.slug !== project.slug) {
    frame.dataset.slug = project.slug;
    frame.setAttribute('src', nextSrc);
  }
  el('projectPreviewNote').textContent = `Pratinjau draft ${project.name} (${project.preset}). Perubahan tersimpan otomatis ke iframe.`;
}

function schedulePreview() {
  clearTimeout(projectSyncTimer);
  projectSyncTimer = setTimeout(() => {
    const panel = el('projectPreviewPanel');
    if (panel && !panel.hidden) refreshPreviewFrame(false);
    else writePreviewDraft();
  }, 350);
}

async function loadProjectList(selectId) {
  const data = await api('/api/admin/projects');
  state.projects = Array.isArray(data.projects) ? data.projects : [];
  const select = el('projectSelect');
  if (!select) return;
  select.innerHTML = state.projects.map((item) => (
    `<option value="${item.id}">${escapeHtml(item.name)} (${escapeHtml(item.slug)}) - ${escapeHtml(item.status)}</option>`
  )).join('');
  if (selectId) select.value = String(selectId);
}

async function openProject(id) {
  setProjectError('');
  el('projectLoading').hidden = false;
  el('projectEditor').hidden = true;
  try {
    const data = await api(`/api/admin/projects/${id}`);
    state.project = data.project;
    state.projectId = data.project.id;
    state.project.__lists = {};
    fillProjectForm();
    el('projectEditor').hidden = false;
    el('projectSelect').value = String(state.projectId);
    const panel = el('projectPreviewPanel');
    const frame = el('projectPreviewFrame');
    if (panel && !panel.hidden && frame) {
      writePreviewDraft();
      frame.dataset.slug = state.project.slug;
      frame.setAttribute('src', projectPreviewUrl(state.project));
    }
  } catch (error) {
    if (error.status === 401) { showLogin(); return; }
    setProjectError(error.message);
  } finally {
    el('projectLoading').hidden = true;
  }
}

async function loadProjectAdmin() {
  try {
    await loadProjectList();
    if (!state.projectId && state.projects.length) state.projectId = state.projects[0].id;
    if (state.projectId) await openProject(state.projectId);
  } catch (error) {
    if (error.status === 401) { showLogin(); return; }
    setProjectError(error.message);
  }
}

async function saveProject(showMessage) {
  const payload = projectPayload();
  if (!payload) return false;
  setProjectError('');
  try {
    const data = await api(`/api/admin/projects/${state.projectId}`, { method: 'PUT', body: { project: payload } });
    state.project = data.project;
    state.project.__lists = {};
    fillProjectForm();
    writePreviewDraft();
    await loadProjectList(state.projectId);
    if (showMessage !== false) showToast('Draft proyek tersimpan.');
    return true;
  } catch (error) {
    if (error.status === 401) { showLogin(); return false; }
    const fields = error.payload && error.payload.error && error.payload.error.details && error.payload.error.fields;
    setProjectError(error.message, fields);
    return false;
  }
}

async function publishProject() {
  const saved = await saveProject(false);
  if (!saved) return;
  try {
    const data = await api(`/api/admin/projects/${state.projectId}/publish`, { method: 'POST', body: {} });
    state.project = data.project;
    state.project.__lists = {};
    fillProjectForm();
    await loadProjectList(state.projectId);
    showToast('Proyek berhasil dipublikasikan.');
  } catch (error) {
    if (error.status === 401) { showLogin(); return; }
    setProjectError(error.message);
  }
}

async function cloneCurrentProject() {
  const project = collectProjectForm();
  if (!project) return;
  const suggestedSlug = `${project.slug}-salinan`.slice(0, 60);
  const slugInput = window.prompt('Slug proyek baru (huruf kecil, angka, strip):', suggestedSlug);
  if (!slugInput) return;
  const slug = projectSlugify(slugInput);
  if (!slug) { showToast('Slug tidak valid.'); return; }
  const nameInput = window.prompt('Nama proyek baru:', `${project.name} Salinan`);
  if (nameInput === null) return;
  try {
    const data = await api(`/api/admin/projects/${state.projectId}/clone`, {
      method: 'POST',
      body: { slug, name: nameInput.trim() || `${project.name} Salinan`, copyUnits: window.confirm('Salin juga data kavling dan harga dari proyek ini?') }
    });
    await loadProjectList(data.project.id);
    await openProject(data.project.id);
    showToast(`Proyek baru dibuat: ${data.project.slug}`);
  } catch (error) {
    if (error.status === 401) { showLogin(); return; }
    const fields = error.payload && error.payload.error && error.payload.error.details && error.payload.error.fields;
    setProjectError(error.message, fields);
  }
}

async function exportCurrentProject() {
  const saved = await saveProject(false);
  if (!saved) return;
  try {
    const data = await api(`/api/admin/projects/${state.projectId}/export`);
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${state.project.slug}-config.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    showToast('Konfigurasi proyek diexport.');
  } catch (error) {
    if (error.status === 401) { showLogin(); return; }
    setProjectError(error.message);
  }
}

async function importProjectFile(file) {
  try {
    const text = await file.text();
    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch (_) {
      setProjectError('File JSON tidak bisa dibaca.');
      return;
    }
    const project = parsed && parsed.project && typeof parsed.project === 'object' ? parsed.project : parsed;
    let overwriteSlug = false;
    let data;
    try {
      data = await api('/api/admin/projects/import', { method: 'POST', body: { project, overwriteSlug } });
    } catch (error) {
      if (error.status === 409 && window.confirm('Slug sudah dipakai. Timpa proyek dengan slug yang sama?')) {
        overwriteSlug = true;
        data = await api('/api/admin/projects/import', { method: 'POST', body: { project, overwriteSlug } });
      } else if (error.status === 409) {
        return;
      } else {
        throw error;
      }
    }
    await loadProjectList(data.project.id);
    await openProject(data.project.id);
    showToast(overwriteSlug ? 'Proyek berhasil ditimpa dari JSON.' : 'Proyek baru berhasil diimport.');
  } catch (error) {
    if (error.status === 401) { showLogin(); return; }
    const fields = error.payload && error.payload.error && error.payload.error.details && error.payload.error.fields;
    setProjectError(error.message, fields);
  }
}

function openSnapshotDialog() {
  const existing = el('projectSnapshotDialog');
  if (existing) existing.remove();
  const dialog = document.createElement('dialog');
  dialog.id = 'projectSnapshotDialog';
  dialog.className = 'admin-dialog';
  dialog.innerHTML = `
    <div class="admin-dialog-card">
      <div class="admin-dialog-head">
        <h2 class="admin-dialog-title">Riwayat Snapshot</h2>
        <button type="button" class="admin-btn admin-btn-ghost" data-close-dialog>Tutup</button>
      </div>
      <p class="admin-project-note">Pulihkan konfigurasi proyek ke salah satu snapshot. Snapshot otomatis dibuat setiap kali proyek disimpan atau dipublish.</p>
      <div class="admin-project-rows" id="projectSnapshotList"><p class="admin-loading">Memuat snapshot...</p></div>
    </div>`;
  document.body.appendChild(dialog);
  dialog.addEventListener('click', async (event) => {
    if (event.target.closest('[data-close-dialog]')) { dialog.close(); dialog.remove(); return; }
    const restoreBtn = event.target.closest('[data-restore-snapshot]');
    if (!restoreBtn) return;
    const snapshotId = Number(restoreBtn.dataset.restoreSnapshot);
    if (!window.confirm('Pulihkan snapshot ini? Konfigurasi saat ini akan diganti dan snapshot otomatis dibuat sebelumnya.')) return;
    try {
      await api(`/api/admin/projects/${state.projectId}/restore`, { method: 'POST', body: { snapshotId } });
      dialog.close();
      dialog.remove();
      await openProject(state.projectId);
      showToast('Snapshot berhasil dipulihkan.');
    } catch (error) {
      if (error.status === 401) { showLogin(); return; }
      setProjectError(error.message);
    }
  });
  dialog.showModal();
  api(`/api/admin/projects/${state.projectId}/snapshots`)
    .then((data) => {
      const list = el('projectSnapshotList');
      const snapshots = Array.isArray(data.snapshots) ? data.snapshots : [];
      if (!snapshots.length) { list.innerHTML = '<p class="admin-project-note">Belum ada snapshot.</p>'; return; }
      list.innerHTML = snapshots.map((item) => `
        <div class="admin-row-card admin-snapshot-row">
          <div>
            <strong>${escapeHtml(item.label || 'Snapshot')}</strong>
            <span class="admin-project-note">${escapeHtml(formatDate(item.createdAt))}</span>
          </div>
          <button type="button" class="admin-btn admin-btn-ghost" data-restore-snapshot="${item.id}">Pulihkan</button>
        </div>
      `).join('');
    })
    .catch((error) => {
      const list = el('projectSnapshotList');
      if (list) list.innerHTML = `<p class="admin-error">${escapeHtml(error.message)}</p>`;
    });
}

async function createProjectSnapshot() {
  const saved = await saveProject(false);
  if (!saved) return;
  try {
    await api(`/api/admin/projects/${state.projectId}/snapshots`, {
      method: 'POST',
      body: { label: `Snapshot manual ${formatDate(new Date().toISOString())}` }
    });
    showToast('Snapshot dibuat.');
  } catch (error) {
    if (error.status === 401) { showLogin(); return; }
    setProjectError(error.message);
  }
}

async function uploadProjectMedia() {
  const input = el('projectUploadInput');
  const file = input && input.files && input.files[0];
  if (!file) { showToast('Pilih file gambar terlebih dahulu.'); return; }
  const button = el('projectUploadBtn');
  button.disabled = true;
  try {
    const alt = projectValue('projectUploadAlt').trim();
    const category = projectValue('projectUploadCategory') || 'lainnya';
    const query = new URLSearchParams({ filename: file.name, alt, category });
    const response = await fetch(`/api/admin/projects/${state.projectId}/media/upload?${query.toString()}`, {
      method: 'POST',
      headers: { 'Content-Type': file.type || 'application/octet-stream', Accept: 'application/json' },
      credentials: 'same-origin',
      body: file
    });
    let data = null;
    try { data = await response.json(); } catch (_) { data = null; }
    if (!response.ok) {
      if (response.status === 401) { showLogin(); return; }
      throw new Error((data && data.error && data.error.message) || `Upload gagal (${response.status}).`);
    }
    state.project.media.push(data.media);
    renderProjectList('media');
    setProjectError('');
    showToast('Gambar diunggah dan ditambahkan ke daftar. Simpan draft untuk menerapkan.');
    input.value = '';
  } catch (error) {
    setProjectError(error.message || 'Upload gagal.');
  } finally {
    button.disabled = false;
  }
}

function applyRowInput(target) {
  const listPath = target.dataset.list;
  if (!listPath) return;
  const list = projectModel(listPath);
  const index = Number(target.dataset.row);
  const item = list[index];
  if (!item) return;
  const key = target.dataset.key;
  const type = target.dataset.type || 'string';
  let value;
  if (type === 'bool') value = Boolean(target.checked);
  else if (type === 'number') value = target.value === '' ? 0 : Number(target.value);
  else if (type === 'list') value = target.value.split(',').map((part) => part.trim().toUpperCase()).filter(Boolean);
  else value = target.dataset.upper ? target.value.toUpperCase() : target.value;
  const parts = key.split('.');
  let node = item;
  for (let i = 0; i < parts.length - 1; i += 1) {
    if (!node[parts[i]] || typeof node[parts[i]] !== 'object') node[parts[i]] = {};
    node = node[parts[i]];
  }
  node[parts[parts.length - 1]] = value;
  schedulePreview();
}

function handleProjectRowChange(event) {
  const target = event.target;
  if (!target || !target.dataset || !target.dataset.list) return;
  applyRowInput(target);
}

function handleProjectRowClick(event) {
  const removeBtn = event.target.closest('[data-remove-row]');
  if (!removeBtn) return;
  const listPath = removeBtn.dataset.removeRow;
  const index = Number(removeBtn.dataset.row);
  const list = projectModel(listPath);
  if (!Number.isInteger(index) || index < 0 || index >= list.length) return;
  list.splice(index, 1);
  renderProjectList(listPath);
  schedulePreview();
}

function addProjectRow(listPath, defaults) {
  const list = projectModel(listPath);
  list.push(typeof defaults === 'function' ? defaults(list.length) : defaults);
  renderProjectList(listPath);
  schedulePreview();
}

function bindProjectEvents() {
  const bind = (id, eventName, handler) => {
    const node = el(id);
    if (node) node.addEventListener(eventName, handler);
  };
  const tab = el('tabProject');
  if (tab) tab.addEventListener('click', () => switchAdminTab('project'));
  bind('projectSelect', 'change', (event) => {
    state.projectId = Number(event.target.value);
    openProject(state.projectId);
  });
  bind('projectReloadBtn', 'click', () => openProject(state.projectId));
  bind('projectSaveBtn', 'click', async () => {
    const button = el('projectSaveBtn');
    button.disabled = true;
    try { await saveProject(true); } finally { button.disabled = false; }
  });
  bind('projectPublishBtn', 'click', publishProject);
  bind('projectCloneBtn', 'click', cloneCurrentProject);
  bind('projectExportBtn', 'click', exportCurrentProject);
  bind('projectImportInput', 'change', (event) => {
    const file = event.target.files && event.target.files[0];
    if (file) importProjectFile(file);
    event.target.value = '';
  });
  bind('projectSnapshotBtn', 'click', createProjectSnapshot);
  bind('projectRestoreBtn', 'click', openSnapshotDialog);
  bind('projectPreviewBtn', 'click', (event) => {
    const panel = el('projectPreviewPanel');
    const wasHidden = panel.hidden;
    panel.hidden = false;
    refreshPreviewFrame(wasHidden || !el('projectPreviewFrame').getAttribute('src'));
    event.currentTarget.textContent = wasHidden ? 'Tutup Pratinjau' : 'Pratinjau';
    if (!wasHidden) {
      panel.hidden = true;
      event.currentTarget.textContent = 'Pratinjau';
    }
  });
  bind('projectPreviewReloadBtn', 'click', () => refreshPreviewFrame(true));
  bind('projectAddPointBtn', 'click', () => addProjectRow('siteplan.points', (index) => ({
    id: `pt-${index + 1}`, code: `A${index + 1}`, cluster: (state.project.siteplan.clusters || ['nagoya'])[0], x: 50, y: 50, w: 6, h: 6, label: '', status: 'Tersedia', detail: ''
  })));
  bind('projectAddPinBtn', 'click', () => addProjectRow('map.pins', (index) => ({
    id: `pin-${index + 1}`, name: 'Lokasi baru', category: 'fasilitas', lat: state.project.map.center.lat, lng: state.project.map.center.lng, distanceKm: 0, travelMinutes: 0, address: '', description: ''
  })));
  bind('projectAddPromoBtn', 'click', () => addProjectRow('promos', (index) => ({
    code: `PROMO${index + 1}`, label: 'Promo baru', type: 'fixed', value: 10000000, quota: 0, used: 0, startsAt: null, endsAt: null, priority: 0, stackable: false, active: true, unitCodes: [], badge: 'Promo'
  })));
  bind('projectAddFaqBtn', 'click', () => addProjectRow('faq', { category: 'umum', question: 'Pertanyaan baru', answer: '<p>Jawaban singkat.</p>' }));
  bind('projectAddLegalBtn', 'click', () => addProjectRow('legal', { title: 'Dokumen baru', description: '<p>Ringkasan dokumen.</p>', image: '', fileUrl: '' }));
  bind('projectAddTestimonialBtn', 'click', () => addProjectRow('testimonials', { name: 'Nama penghuni', role: '', quote: '<p>Cerita singkat.</p>', source: '', verified: false }));
  bind('projectUploadBtn', 'click', uploadProjectMedia);

  const form = el('projectEditor');
  if (form) {
    form.addEventListener('input', (event) => {
      if (event.target && event.target.dataset && event.target.dataset.list) applyRowInput(event.target);
      else schedulePreview();
    });
    form.addEventListener('change', (event) => {
      if (event.target && event.target.dataset && event.target.dataset.list) {
        handleProjectRowChange(event);
        if (event.target.dataset.key === 'type') renderProjectList(event.target.dataset.list);
      } else if (event.target && event.target.id) {
        schedulePreview();
      }
    });
    for (const [listPath, containerId] of Object.entries(PROJECT_LIST_CONTAINERS)) {
      const container = el(containerId);
      if (!container) continue;
      container.addEventListener('click', (event) => {
        if (event.target.closest('[data-remove-row]')) handleProjectRowClick(event);
      });
    }
  }
  bind('logoutBtn', 'click', () => { clearTimeout(projectPreviewTimer); });
  bind('logoutForcedBtn', 'click', () => { clearTimeout(projectPreviewTimer); });
}
