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
  }
};

function switchAdminTab(tab) {
  const target = tab === 'visits' ? 'visits' : 'lots';
  const showVisits = target === 'visits';
  state.activeTab = target;
  lotsPanel.hidden = showVisits;
  visitsPanel.hidden = !showVisits;
  for (const [button, active] of [[tabLots, !showVisits], [tabVisits, showVisits]]) {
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
