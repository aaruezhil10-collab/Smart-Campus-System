const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

const state = {
  user: null,
  view: 'overview',
  data: {},
  filters: {},
  loginRole: 'warden',
  busy: false
};

const ICONS = {
  home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5 10.5V20h14v-9.5M9 20v-6h6v6"/>',
  bed: '<path d="M3 5v15M21 20v-8a3 3 0 0 0-3-3H8a3 3 0 0 0-3 3v3h16"/><path d="M8 9V6h5a3 3 0 0 1 3 3M3 15h18"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  user: '<path d="M20 21a8 8 0 0 0-16 0"/><circle cx="12" cy="7" r="4"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
  wallet: '<path d="M20 7V5a2 2 0 0 0-2-2H5a3 3 0 0 0 0 6h16v11H5a3 3 0 0 1-3-3V6"/><path d="M16 13h2"/>',
  wrench: '<path d="M14.7 6.3a4 4 0 0 0-5-5l2.1 2.1-2.4 2.4-2.1-2.1a4 4 0 0 0 5 5l6.8 6.8a2.1 2.1 0 0 0 3-3z"/><path d="m5 13-3.4 3.4a2 2 0 0 0 2.8 2.8L8 15.7"/>',
  visitor: '<path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><path d="M18 8v6M15 11h6"/>',
  report: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h2M8 17h8M14 13h2"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06-2.83 2.83-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21h-4v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06-2.83-2.83.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3v-4h.09A1.65 1.65 0 0 0 4.6 9 1.65 1.65 0 0 0 4.27 7.2l-.06-.06L7.04 4.3l.06.06A1.65 1.65 0 0 0 8.9 4a1.65 1.65 0 0 0 1-1.51V2h4v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06 2.83 2.83-.06.06A1.65 1.65 0 0 0 19.4 9c.12.6.64 1.02 1.25 1.02H21v4h-.09c-.61 0-1.13.42-1.51.98z"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  x: '<path d="m18 6-12 12M6 6l12 12"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  lock: '<rect x="4" y="10" width="16" height="12" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  'eye-off': '<path d="m3 3 18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.1A10.8 10.8 0 0 1 12 5c6.5 0 10 7 10 7a18 18 0 0 1-2.2 3.2M6.6 6.6C3.6 8.5 2 12 2 12s3.5 7 10 7a9.8 9.8 0 0 0 4.1-.9"/>',
  key: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m11.5 11.5 8-8M15 8l2 2M18 5l2 2"/>',
  'arrow-right': '<path d="M5 12h14M13 6l6 6-6 6"/>',
  'chevron-right': '<path d="m9 18 6-6-6-6"/>',
  'chevron-down': '<path d="m6 9 6 6 6-6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>',
  filter: '<path d="M4 5h16M7 12h10M10 19h4"/>',
  edit: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4z"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 15H6L5 6M10 11v6M14 11v6"/>',
  more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  check: '<path d="m20 6-11 11-5-5"/>',
  alert: '<path d="M10.3 2.9 1.8 17a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 2.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  rupee: '<path d="M6 4h12M6 8h12M8 4c5 0 5 7 0 7H6l8 9"/>',
  building: '<path d="M3 21h18M6 21V5l6-3 6 3v16M9 9h1M14 9h1M9 13h1M14 13h1M10 21v-4h4v4"/>',
  activity: '<path d="M3 12h4l2-7 4 14 2-7h6"/>',
  arrowup: '<path d="m18 15-6-6-6 6"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
  map: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  tag: '<path d="M20.6 13.6 11 4H4v7l9.6 9.6a2 2 0 0 0 2.8 0l4.2-4.2a2 2 0 0 0 0-2.8z"/><circle cx="7.5" cy="7.5" r=".5"/>',
  copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  receipt: '<path d="M6 2v20l3-2 3 2 3-2 3 2V2l-3 2-3-2-3 2z"/><path d="M9 9h6M9 13h6M9 17h3"/>',
  sparkles: '<path d="m12 3-1.2 3.2L8 7.5l2.8 1.3L12 12l1.2-3.2L16 7.5l-2.8-1.3zM5 14l-.8 2.2L2 17l2.2.8L5 20l.8-2.2L8 17l-2.2-.8zM19 13l-.7 1.8-1.8.7 1.8.7L19 18l.7-1.8 1.8-.7-1.8-.7z"/>',
  menu2: '<path d="M4 6h16M4 12h10M4 18h16"/>'
};

const ICON_CACHE = new Map();
function icon(name, size = 19, className = '') {
  const key = `${name}:${size}:${className}`;
  let cached = ICON_CACHE.get(key);
  if (!cached) {
    cached = `<svg class="${className}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.info}</svg>`;
    ICON_CACHE.set(key, cached);
  }
  return cached;
}

function hydrateIcons(scope = document) {
  const nodes = scope.querySelectorAll('[data-icon]');
  for (let i = 0; i < nodes.length; i++) {
    const node = nodes[i];
    if (!node.dataset.hydrated) {
      node.innerHTML = icon(node.dataset.icon, Number(node.dataset.size) || 19);
      node.dataset.hydrated = 'true';
    }
  }
}

function debounce(fn, wait = 150) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), wait);
  };
}

// Detect low-hardware devices to apply lightweight performance tweaks
if ((navigator.deviceMemory && navigator.deviceMemory < 4) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4)) {
  document.documentElement.classList.add('low-end-device');
}

const NAV = {
  warden: [
    ['overview', 'home', 'Overview'], ['rooms', 'bed', 'Rooms'], ['students', 'users', 'Students'],
    ['leaves', 'calendar', 'Leave requests'], ['fees', 'wallet', 'Fees'], ['complaints', 'wrench', 'Complaints'],
    ['visitors', 'visitor', 'Visitors'], ['reports', 'report', 'Reports'], ['profile', 'settings', 'Profile & security']
  ],
  student: [
    ['overview', 'home', 'My dashboard'], ['room', 'bed', 'My room'], ['leaves', 'calendar', 'Leave requests'],
    ['fees', 'wallet', 'My fees'], ['complaints', 'wrench', 'Complaints'], ['visitors', 'visitor', 'Visitor passes'],
    ['profile', 'settings', 'Profile & security']
  ]
};

const TITLES = {
  overview: 'Overview', rooms: 'Room management', room: 'My room', students: 'Student directory', leaves: 'Leave requests',
  fees: 'Fees & payments', complaints: 'Complaints', visitors: 'Visitor records', reports: 'Reports & exports', profile: 'Profile & security'
};

const TAB_TOKEN_KEY = 'smartstay_tab_token';
const getTabToken = () => { try { return sessionStorage.getItem(TAB_TOKEN_KEY) || ''; } catch (_) { return ''; } };
const setTabToken = (token) => { try { if (token) sessionStorage.setItem(TAB_TOKEN_KEY, token); else sessionStorage.removeItem(TAB_TOKEN_KEY); } catch (_) { } };
const SYNC_CHANNEL = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('smartstay-sync') : null;
const SYNC_STORAGE_KEY = 'smartstay_sync_event';

function notifyPortalSync(moduleName = 'all') {
  const payload = { module: moduleName, byRole: state.user?.role || '', at: Date.now(), nonce: Math.random().toString(36).slice(2, 7) };
  try { SYNC_CHANNEL?.postMessage(payload); } catch (_) { }
  try { localStorage.setItem(SYNC_STORAGE_KEY, JSON.stringify(payload)); } catch (_) { }
}

async function api(url, options = {}) {
  const token = getTabToken();
  const config = {
    credentials: 'same-origin',
    ...options,
    headers: {
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {})
    }
  };
  const response = await fetch(url, config);
  const contentType = response.headers.get('content-type') || '';
  const payload = contentType.includes('application/json') ? await response.json() : null;
  if (!response.ok) {
    if (response.status === 401 && state.user) showLogin();
    throw new Error(payload?.message || 'The request could not be completed.');
  }
  return payload;
}

const esc = (value = '') => String(value).replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[char]);
const initials = (name = '') => name.split(/\s+/).filter(Boolean).slice(0, 2).map((x) => x[0]).join('').toUpperCase() || 'ST';
const formatDate = (value, short = false) => value ? new Intl.DateTimeFormat('en-IN', short ? { day: '2-digit', month: 'short' } : { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(value)) : '—';
const formatDateTime = (value) => value ? new Intl.DateTimeFormat('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }).format(new Date(value)) : '—';
const money = (value) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(Number(value) || 0);
const relative = (value) => {
  if (!value) return 'Recently';
  const diff = Date.now() - new Date(value).getTime();
  const minutes = Math.max(1, Math.floor(diff / 60000));
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return days < 8 ? `${days}d ago` : formatDate(value, true);
};

function statusBadge(status) {
  const key = String(status || '').toLowerCase();
  let styles = 'bg-slate-100 text-slate-600';
  if (['approved', 'paid', 'resolved', 'available', 'active', 'checked out'].includes(key)) styles = 'bg-emerald-50 text-emerald-700';
  if (['pending', 'in progress', 'maintenance'].includes(key)) styles = 'bg-amber-50 text-amber-700';
  if (['rejected', 'overdue', 'inactive'].includes(key)) styles = 'bg-red-50 text-red-700';
  if (['checked in', 'occupied'].includes(key)) styles = 'bg-sky-50 text-sky-700';
  return `<span class="badge ${styles}"><span class="status-dot"></span>${esc(status)}</span>`;
}

function priorityBadge(priority) {
  const styles = priority === 'High' ? 'bg-red-50 text-red-700' : priority === 'Medium' ? 'bg-amber-50 text-amber-700' : 'bg-slate-100 text-slate-600';
  return `<span class="badge ${styles}">${esc(priority)}</span>`;
}

function genderBadge(gender) {
  if (!gender) return '';
  const isFemale = String(gender).toLowerCase() === 'female';
  const styles = isFemale ? 'bg-rose-50 text-rose-700' : 'bg-sky-50 text-sky-700';
  return `<span class="badge ${styles}">${esc(gender)}</span>`;
}

function programBadge(level) {
  if (!level) return '';
  const isPg = String(level).toUpperCase() === 'PG';
  const styles = isPg ? 'bg-violet-50 text-violet-700' : 'bg-teal-50 text-teal-700';
  return `<span class="badge ${styles}">${esc(level)}</span>`;
}

function toast(message, type = 'success') {
  const colors = type === 'error' ? 'bg-red-50 text-red-600' : type === 'info' ? 'bg-sky-50 text-sky-600' : 'bg-emerald-50 text-emerald-600';
  const name = type === 'error' ? 'alert' : type === 'info' ? 'info' : 'check';
  const node = document.createElement('div');
  node.className = 'toast';
  node.innerHTML = `<div class="toast-icon ${colors}">${icon(name, 18)}</div><div class="min-w-0 flex-1"><p class="text-sm font-extrabold text-navy-900">${type === 'error' ? 'Action needed' : type === 'info' ? 'Good to know' : 'Success'}</p><p class="mt-0.5 text-xs leading-5 text-slate-500">${esc(message)}</p></div><button class="text-slate-400 hover:text-slate-700" aria-label="Dismiss">${icon('x', 17)}</button>`;
  $('#toastRoot').append(node);
  const dismiss = () => { node.classList.add('out'); setTimeout(() => node.remove(), 220); };
  $('button', node).onclick = dismiss;
  setTimeout(dismiss, 5000);
}

function confirmAction({ title, message, confirmText = 'Confirm', danger = false }) {
  return new Promise((resolve) => {
    $('#confirmRoot').innerHTML = `<div class="modal-backdrop"><div class="modal-panel modal-sm"><div class="modal-body p-6 text-center"><div class="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl ${danger ? 'bg-red-50 text-red-600' : 'bg-brand-50 text-brand-700'}">${icon(danger ? 'alert' : 'check', 25)}</div><h3 class="text-xl font-black text-navy-950">${esc(title)}</h3><p class="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">${esc(message)}</p><div class="mt-6 flex gap-3"><button class="btn-secondary flex-1" data-confirm="false">Cancel</button><button class="${danger ? 'btn-danger' : 'btn-brand'} flex-1" data-confirm="true">${esc(confirmText)}</button></div></div></div></div>`;
    $$('[data-confirm]', $('#confirmRoot')).forEach((button) => button.onclick = () => { const result = button.dataset.confirm === 'true'; $('#confirmRoot').innerHTML = ''; resolve(result); });
  });
}

function modal({ title, subtitle = '', body, footer = '', size = '' }) {
  $('#modalRoot').innerHTML = `<div class="modal-backdrop" data-action="modal-backdrop"><div class="modal-panel ${size}"><div class="modal-header"><div class="min-w-0 flex-1"><h3 class="truncate text-base font-black tracking-tight text-navy-950 sm:text-lg">${esc(title)}</h3>${subtitle ? `<p class="mt-0.5 text-xs text-slate-500">${esc(subtitle)}</p>` : ''}</div><button type="button" class="action-btn shrink-0" data-action="close-modal" aria-label="Close">${icon('x')}</button></div><div class="modal-body">${body}</div>${footer ? `<div class="modal-footer">${footer}</div>` : ''}</div></div>`;
  hydrateIcons($('#modalRoot'));
  setTimeout(() => $('input:not([type="hidden"]),select,textarea', $('#modalRoot'))?.focus(), 60);
}

function closeModal() { $('#modalRoot').innerHTML = ''; }
function todayInput(offset = 0) { const date = new Date(Date.now() + offset * 86400000); return date.toISOString().slice(0, 10); }
function field(label, name, options = {}) {
  const { type = 'text', value = '', placeholder = '', required = true, min = '', max = '', readonly = false } = options;
  return `<div><label class="label" for="f-${name}">${esc(label)}${required ? ' *' : ''}</label><input id="f-${name}" class="input" name="${name}" type="${type}" value="${esc(value)}" placeholder="${esc(placeholder)}" ${required ? 'required' : ''} ${min !== '' ? `min="${esc(min)}"` : ''} ${max !== '' ? `max="${esc(max)}"` : ''} ${readonly ? 'readonly' : ''}></div>`;
}
function selectField(label, name, values, selected = '', required = true) {
  return `<div><label class="label" for="f-${name}">${esc(label)}${required ? ' *' : ''}</label><select id="f-${name}" class="input" name="${name}" ${required ? 'required' : ''}>${!required ? '<option value="">Select</option>' : ''}${values.map((value) => { const pair = Array.isArray(value) ? value : [value, value]; return `<option value="${esc(pair[0])}" ${String(pair[0]) === String(selected) ? 'selected' : ''}>${esc(pair[1])}</option>`; }).join('')}</select></div>`;
}
function textArea(label, name, value = '', placeholder = '', required = true) {
  return `<div><label class="label" for="f-${name}">${esc(label)}${required ? ' *' : ''}</label><textarea id="f-${name}" class="input min-h-24 resize-y" name="${name}" placeholder="${esc(placeholder)}" ${required ? 'required' : ''}>${esc(value)}</textarea></div>`;
}
function formPayload(form) { return Object.fromEntries(new FormData(form).entries()); }
function modalButtons(label, danger = false) { return `<button type="button" class="btn-secondary" data-action="close-modal">Cancel</button><button type="submit" class="${danger ? 'btn-danger' : 'btn-brand'}" data-submit-button>${esc(label)}</button>`; }

function skeletonPage() {
  $('#appContent').innerHTML = `<div class="mb-7 flex items-end justify-between"><div><div class="skeleton h-3 w-24"></div><div class="skeleton mt-3 h-7 w-64"></div></div><div class="skeleton h-10 w-28"></div></div><div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">${Array(4).fill('<div class="card p-5"><div class="skeleton h-10 w-10"></div><div class="skeleton mt-6 h-8 w-28"></div><div class="skeleton mt-3 h-3 w-40"></div></div>').join('')}</div><div class="mt-6 grid gap-5 xl:grid-cols-3"><div class="card p-5 xl:col-span-2"><div class="skeleton h-5 w-40"></div><div class="skeleton mt-6 h-64 w-full"></div></div><div class="card p-5"><div class="skeleton h-5 w-32"></div><div class="space-y-5 pt-6">${Array(4).fill('<div class="flex gap-3"><div class="skeleton h-10 w-10"></div><div class="flex-1"><div class="skeleton h-3 w-full"></div><div class="skeleton mt-3 h-3 w-2/3"></div></div></div>').join('')}</div></div></div>`;
}

function emptyState(iconName, title, message, action = '') {
  return `<div class="empty-state"><div class="empty-icon">${icon(iconName, 25)}</div><h3 class="text-sm font-extrabold text-navy-900">${esc(title)}</h3><p class="mt-1 max-w-sm text-xs leading-5 text-slate-500">${esc(message)}</p>${action}</div>`;
}

function pageHeader(kicker, title, description, actions = '') {
  return `<div class="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div class="min-w-0"><p class="mb-1 text-[10px] font-extrabold uppercase tracking-[.18em] text-brand-700">${esc(kicker)}</p><h2 class="text-xl font-black tracking-[-.035em] text-navy-950 sm:text-2xl">${esc(title)}</h2><p class="mt-1 text-xs leading-5 text-slate-500 sm:text-sm">${esc(description)}</p></div>${actions ? `<div class="flex flex-wrap gap-2">${actions}</div>` : ''}</div>`;
}

function metric(iconName, value, label, trend, colors = ['#0b7c6c', '#ecfdf9']) {
  return `<div class="card metric-card" style="--metric-color:${colors[0]};--metric-bg:${colors[1]}"><div class="metric-icon">${icon(iconName, 20)}</div><div class="metric-value">${value}</div><div class="metric-label">${esc(label)}</div><div class="metric-trend">${icon('arrowup', 12)} ${esc(trend)}</div></div>`;
}

function renderNav() {
  const nav = NAV[state.user.role];
  $('#mainNav').innerHTML = nav.map(([view, iconName, label]) => `<button class="nav-link ${state.view === view ? 'active' : ''}" data-view="${view}">${icon(iconName, 18)}<span>${esc(label)}</span>${['leaves', 'complaints', 'visitors'].includes(view) && state.data.badges?.[view] ? `<span class="ml-auto rounded-full bg-amber-400 px-2 py-0.5 text-[9px] font-black text-navy-950">${state.data.badges[view]}</span>` : ''}</button>`).join('');
}

function updateBadgesFromDashboard(data) {
  const s = data?.stats;
  if (!s || !state.user) return;
  if (state.user.role === 'warden') {
    state.data.badges = {
      leaves: s.pendingLeaves || 0,
      complaints: s.openComplaints || 0,
      visitors: s.pendingVisitors || 0
    };
  } else {
    state.data.badges = {
      leaves: s.pendingLeaves || 0,
      complaints: s.openComplaints || 0,
      visitors: (s.pendingVisitors || 0) + (s.approvedVisitors || 0)
    };
  }
  renderNav();
}

function renderDbStatus(connected) {
  const topStatus = $('#dbStatus');
  const sidebarStatus = $('#sidebarDbStatus');
  if (topStatus) {
    topStatus.className = `hidden items-center gap-2 rounded-full px-3 py-1.5 text-[11px] font-bold md:flex ${connected ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`;
    topStatus.innerHTML = `<span class="h-2 w-2 rounded-full ${connected ? 'bg-emerald-500' : 'bg-amber-500'}"></span><span>${connected ? 'MongoDB connected' : 'Demo mode'}</span>`;
  }
  if (sidebarStatus) {
    sidebarStatus.className = `mb-3 flex items-center gap-2 rounded-xl border px-3 py-2 text-[11px] font-bold ${connected ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200' : 'border-amber-500/30 bg-amber-500/10 text-amber-200'}`;
    sidebarStatus.innerHTML = `<span class="h-2 w-2 shrink-0 rounded-full ${connected ? 'bg-emerald-400' : 'bg-amber-400'}"></span><span>${connected ? 'MongoDB connected' : 'Demo data mode'}</span>`;
  }
}

function renderLoginDbStatus(connected, temporary = false) {
  const node = $('#loginDbStatus');
  if (!node) return;
  if (!connected) {
    node.className = 'mb-5 flex items-center gap-2 rounded-xl border border-amber-500/30 bg-amber-50 px-3 py-2 text-[11px] font-bold text-amber-700';
    node.innerHTML = '<span class="h-2 w-2 shrink-0 rounded-full bg-amber-500"></span><span>MongoDB disconnected — demo mode active</span>';
    return;
  }
  node.className = 'mb-5 flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-50 px-3 py-2 text-[11px] font-bold text-emerald-700';
  node.innerHTML = '<span class="h-2 w-2 shrink-0 rounded-full bg-emerald-500"></span><span>MongoDB connected</span>';
  if (temporary) {
    clearTimeout(node._hideTimer);
    node._hideTimer = setTimeout(() => {
      node.classList.add('hidden');
      node.innerHTML = '';
    }, 2000);
  }
}

async function refreshDbStatus() {
  try {
    const health = await api('/api/health');
    const connected = Boolean(health.connected ?? /mongo/i.test(String(health.database || '')));
    renderDbStatus(connected);
    if (document.getElementById('loginScreen') && !document.getElementById('loginScreen').classList.contains('hidden')) {
      renderLoginDbStatus(connected, connected);
    }
  } catch (_error) {
    renderDbStatus(false);
    if (document.getElementById('loginScreen') && !document.getElementById('loginScreen').classList.contains('hidden')) {
      renderLoginDbStatus(false, false);
    }
  }
}

function setupApp() {
  const user = state.user;
  const initialsText = initials(user.name);
  $('#sideAvatar').textContent = initialsText;
  $('#topAvatar').textContent = initialsText;
  $('#sideName').textContent = user.name;
  $('#sideMeta').textContent = user.role === 'student' ? user.studentId : 'Chief Warden';
  $('#topName').textContent = user.name;
  $('#topRole').textContent = user.role;
  $('#portalLabel').textContent = user.role === 'warden' ? 'Warden portal' : 'Student portal';
  renderNav();
}

function hasCachedViewData(view) {
  if (view === 'reports' || view === 'profile') return true;
  if (view === 'overview') return Boolean(state.data.dashboard);
  if (view === 'room') return Boolean(state.data.rooms);
  if (view === 'rooms') return Boolean(state.data.rooms && state.data.students);
  if (view === 'students') return Boolean(state.data.students);
  if (view === 'leaves') return Boolean(state.data.leaves);
  if (view === 'fees') return Boolean(state.data.fees && (state.user.role !== 'warden' || state.data.students));
  if (view === 'complaints') return Boolean(state.data.complaints);
  if (view === 'visitors') return Boolean(state.data.visitors && (state.user.role !== 'warden' || state.data.students));
  return false;
}

async function navigate(view, { fresh = false } = {}) {
  state.view = view;
  state.filters = {};
  $('#pageTitle').textContent = TITLES[view] || 'Smart Campus System';
  $('#breadcrumb').textContent = `Smart Campus System / ${state.user.role === 'warden' ? 'Warden' : 'Student'} portal`;
  renderNav();
  closeSidebar();
  const useCache = !fresh && hasCachedViewData(view);
  if (!useCache) skeletonPage();
  try {
    if (view === 'overview') await renderOverview(useCache);
    else if (view === 'rooms') await renderRooms(useCache);
    else if (view === 'room') await renderMyRoom(useCache);
    else if (view === 'students') await renderStudents(useCache);
    else if (view === 'leaves') await renderLeaves(useCache);
    else if (view === 'fees') await renderFees(useCache);
    else if (view === 'complaints') await renderComplaints(useCache);
    else if (view === 'visitors') await renderVisitors(useCache);
    else if (view === 'reports') renderReports();
    else if (view === 'profile') renderProfile();
    if (useCache) {
      silentSync('nav');
    } else if (view !== 'overview') {
      api('/api/dashboard').then((d) => { state.data.dashboard = d; updateBadgesFromDashboard(d); }).catch(() => { });
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  } catch (error) {
    $('#appContent').innerHTML = emptyState('alert', 'Unable to load this page', error.message, `<button class="btn-secondary mt-4" data-view="${view}">Try again</button>`);
    toast(error.message, 'error');
  }
}

async function renderOverview(skipFetch = false) {
  const data = skipFetch && state.data.dashboard ? state.data.dashboard : await api('/api/dashboard');
  state.data.dashboard = data;
  updateBadgesFromDashboard(data);
  if (state.user.role === 'warden') renderWardenOverview(data); else renderStudentOverview(data);
}

function renderWardenOverview(data) {
  const s = data.stats;
  const occupancy = s.totalBeds ? Math.round((s.occupiedBeds / s.totalBeds) * 100) : 0;
  const breakdown = data.studentBreakdown || { counts: { total: 0, ugTotal: 0, pgTotal: 0, ugMale: 0, ugFemale: 0, pgMale: 0, pgFemale: 0 }, ugTotal: [], pgTotal: [], ugMale: [], ugFemale: [], pgMale: [], pgFemale: [] };
  state.data.overviewStudents = [...breakdown.ugTotal, ...breakdown.pgTotal];
  state.filters.overviewList ||= 'all';
  const c = breakdown.counts;
  const listTabs = [
    ['all', `All lists (${c.total})`],
    ['ugTotal', `UG Total (${c.ugTotal})`],
    ['pgTotal', `PG Total (${c.pgTotal})`],
    ['ugMale', `UG Male (${c.ugMale})`],
    ['ugFemale', `UG Female (${c.ugFemale})`],
    ['pgMale', `PG Male (${c.pgMale})`],
    ['pgFemale', `PG Female (${c.pgFemale})`]
  ];
  $('#appContent').innerHTML = `${pageHeader('Operations at a glance', `Good ${new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 17 ? 'afternoon' : 'evening'}, ${state.user.name.split(' ')[0]}`, 'Here’s what is happening across the hostel today.', `<button class="btn-secondary" data-action="download-report" data-type="students">${icon('download', 17)} Export students</button><button class="btn-brand" data-action="add-student">${icon('plus', 17)} Add student</button>`)}
  <div class="grid gap-4 min-[480px]:grid-cols-2 xl:grid-cols-4">
    ${metric('users', s.students, 'Active students', `UG ${c.ugTotal} · PG ${c.pgTotal}`, ['#2563eb', '#eff6ff'])}
    ${metric('bed', `${s.occupiedBeds}/${s.totalBeds}`, 'Beds occupied', `${occupancy}% current occupancy`, ['#0b7c6c', '#ecfdf9'])}
    ${metric('calendar', s.pendingLeaves, 'Pending leave requests', 'Awaiting your review', ['#d97706', '#fffbeb'])}
    ${metric('rupee', money(s.collected), 'Fees collected', `${money(s.pendingAmount)} outstanding`, ['#7c3aed', '#f5f3ff'])}
  </div>
  <div class="mt-5 grid gap-5 xl:grid-cols-[1.65fr_1fr]">
    <div class="card p-4 sm:p-6">
      <div class="flex flex-wrap items-center justify-between gap-2"><div><h3 class="section-title">Room occupancy</h3><p class="mt-1 text-xs text-slate-500">Bed utilization by hostel block</p></div><button class="filter-pill" data-view="rooms">View rooms ${icon('chevron-right', 14)}</button></div>
      <div class="mt-6 grid items-center gap-6 md:grid-cols-[170px_1fr]">
        <div class="mx-auto"><div class="donut" style="--value:${occupancy};--color:#14b89a"><div class="donut-label"><b class="text-xl font-black text-navy-950 sm:text-2xl">${occupancy}%</b><span class="text-[10px] font-bold text-slate-400">OCCUPIED</span></div></div></div>
        <div class="min-w-0 space-y-4">${blockRows(data.roomOccupancy)}</div>
      </div>
    </div>
    <div class="card p-4 sm:p-6">
      <div class="flex items-center justify-between"><div><h3 class="section-title">Today’s attention</h3><p class="mt-1 text-xs text-slate-500">Items requiring action</p></div>${icon('activity', 19, 'text-brand-700')}</div>
      <div class="mt-5 grid grid-cols-1 min-[360px]:grid-cols-2 gap-3">
        <button class="rounded-2xl bg-amber-50 p-4 text-left transition hover:bg-amber-100" data-view="leaves"><span class="text-2xl font-black text-amber-700">${s.pendingLeaves}</span><span class="mt-1 block text-[11px] font-bold text-amber-800">Leave requests</span></button>
        <button class="rounded-2xl bg-red-50 p-4 text-left transition hover:bg-red-100" data-view="complaints"><span class="text-2xl font-black text-red-700">${s.openComplaints}</span><span class="mt-1 block text-[11px] font-bold text-red-800">Open complaints</span></button>
        <button class="rounded-2xl bg-sky-50 p-4 text-left transition hover:bg-sky-100" data-view="visitors"><span class="text-2xl font-black text-sky-700">${s.pendingVisitors || 0}</span><span class="mt-1 block text-[11px] font-bold text-sky-800">Pending visitors (${s.visitorsToday || 0} today)</span></button>
        <button class="rounded-2xl bg-violet-50 p-4 text-left transition hover:bg-violet-100" data-view="fees"><span class="break-words text-lg font-black text-violet-700">${money(s.pendingAmount)}</span><span class="mt-1 block text-[11px] font-bold text-violet-800">Pending fees</span></button>
      </div>
    </div>
  </div>
  <div class="card mt-5 p-4 sm:p-6">
    <div class="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
      <div class="min-w-0"><h3 class="section-title">UG &amp; PG student directory</h3><p class="mt-1 text-xs text-slate-500">Admin-only breakdown of UG &amp; PG totals, UG Male, UG Female, PG Male and PG Female students</p></div>
      <button class="filter-pill self-start sm:self-auto" data-view="students">Manage directory ${icon('chevron-right', 14)}</button>
    </div>
    <div id="overviewListTabs" class="mt-4 flex flex-wrap gap-2">${listTabs.map(([key, label]) => `<button class="filter-pill ${state.filters.overviewList === key ? 'active' : ''}" data-overview-list="${key}">${esc(label)}</button>`).join('')}</div>
    <div id="overviewStudentLists" class="mt-5">${renderOverviewStudentListsBody(breakdown, state.filters.overviewList)}</div>
  </div>
  <div class="card mt-5 p-4 sm:p-6"><div class="flex items-center justify-between"><div><h3 class="section-title">Recent activity</h3><p class="mt-1 text-xs text-slate-500">Latest events across all modules</p></div><span class="text-xs font-bold text-slate-400">Live feed</span></div><div class="mt-5 grid gap-x-8 md:grid-cols-2">${data.recent.length ? data.recent.map(activityRow).join('') : emptyState('activity', 'No recent activity', 'New updates will appear here.')}</div></div>`;
}

function renderOverviewStudentRow(student) {
  return `<button type="button" class="flex min-h-[56px] w-full items-center gap-3 rounded-xl border border-slate-100 bg-white px-3 py-2.5 text-left transition hover:border-brand-500/40 hover:bg-slate-50/70" data-action="view-overview-student" data-id="${student._id}">
    <div class="avatar avatar-sm">${initials(student.name)}</div>
    <div class="min-w-0 flex-1">
      <div class="flex flex-wrap items-center gap-1.5"><span class="truncate text-xs font-bold text-navy-900">${esc(student.name)}</span>${programBadge(student.programLevel)}${genderBadge(student.gender)}</div>
      <p class="mt-0.5 truncate text-[10px] text-slate-400">${esc(student.studentId || '')} · ${esc(student.course || '—')} (${esc(student.year || '')})</p>
    </div>
    <div class="text-right shrink-0">${student.room ? `<span class="badge bg-slate-100 text-navy-900">${esc(student.room.number)}</span>` : '<span class="text-[10px] font-bold text-amber-600">Unallocated</span>'}</div>
  </button>`;
}

function renderOverviewStudentGroup(title, badgesHtml, students, emptyMessage) {
  return `<div class="min-w-0 rounded-2xl border border-slate-100 bg-slate-50/60 p-3 sm:p-4">
    <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
      <div class="flex flex-wrap items-center gap-2"><h4 class="text-xs font-black uppercase tracking-wider text-navy-900">${esc(title)}</h4>${badgesHtml}</div>
      <span class="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-extrabold text-navy-900 shadow-sm">${students.length}</span>
    </div>
    <div class="space-y-2">${students.length ? students.map(renderOverviewStudentRow).join('') : `<p class="rounded-xl bg-white p-3 text-center text-xs text-slate-400">${esc(emptyMessage)}</p>`}</div>
  </div>`;
}

function renderOverviewStudentListsBody(breakdown, activeTab = 'all') {
  const c = breakdown.counts;
  const summaryBar = `<div class="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
    <div class="rounded-2xl border border-teal-100 bg-teal-50/60 p-3.5 sm:col-span-1 xl:col-span-1"><p class="text-[10px] font-bold uppercase tracking-wider text-teal-700">UG Total</p><p class="mt-1 text-2xl font-black text-navy-950">${c.ugTotal}</p></div>
    <div class="rounded-2xl border border-violet-100 bg-violet-50/60 p-3.5 sm:col-span-1 xl:col-span-1"><p class="text-[10px] font-bold uppercase tracking-wider text-violet-700">PG Total</p><p class="mt-1 text-2xl font-black text-navy-950">${c.pgTotal}</p></div>
    <div class="rounded-2xl border border-sky-100 bg-sky-50/60 p-3.5"><p class="text-[10px] font-bold uppercase tracking-wider text-sky-700">UG Male</p><p class="mt-1 text-2xl font-black text-sky-700">${c.ugMale}</p></div>
    <div class="rounded-2xl border border-rose-100 bg-rose-50/60 p-3.5"><p class="text-[10px] font-bold uppercase tracking-wider text-rose-700">UG Female</p><p class="mt-1 text-2xl font-black text-rose-700">${c.ugFemale}</p></div>
    <div class="rounded-2xl border border-sky-100 bg-sky-50/60 p-3.5"><p class="text-[10px] font-bold uppercase tracking-wider text-sky-700">PG Male</p><p class="mt-1 text-2xl font-black text-sky-700">${c.pgMale}</p></div>
    <div class="rounded-2xl border border-rose-100 bg-rose-50/60 p-3.5"><p class="text-[10px] font-bold uppercase tracking-wider text-rose-700">PG Female</p><p class="mt-1 text-2xl font-black text-rose-700">${c.pgFemale}</p></div>
  </div>`;

  if (activeTab === 'ugTotal') {
    return summaryBar + renderOverviewStudentGroup('UG Students — Total List', programBadge('UG'), breakdown.ugTotal, 'No UG students found.');
  }
  if (activeTab === 'pgTotal') {
    return summaryBar + renderOverviewStudentGroup('PG Students — Total List', programBadge('PG'), breakdown.pgTotal, 'No PG students found.');
  }
  if (activeTab === 'ugMale') {
    return summaryBar + renderOverviewStudentGroup('UG Male Students', `${programBadge('UG')}${genderBadge('Male')}`, breakdown.ugMale, 'No UG male students found.');
  }
  if (activeTab === 'ugFemale') {
    return summaryBar + renderOverviewStudentGroup('UG Female Students', `${programBadge('UG')}${genderBadge('Female')}`, breakdown.ugFemale, 'No UG female students found.');
  }
  if (activeTab === 'pgMale') {
    return summaryBar + renderOverviewStudentGroup('PG Male Students', `${programBadge('PG')}${genderBadge('Male')}`, breakdown.pgMale, 'No PG male students found.');
  }
  if (activeTab === 'pgFemale') {
    return summaryBar + renderOverviewStudentGroup('PG Female Students', `${programBadge('PG')}${genderBadge('Female')}`, breakdown.pgFemale, 'No PG female students found.');
  }

  return `${summaryBar}<div class="grid gap-5 lg:grid-cols-2">
    <div class="min-w-0 space-y-4">
      <div class="flex items-center justify-between border-b border-slate-100 pb-2">
        <div class="flex items-center gap-2">${programBadge('UG')}<h4 class="text-sm font-black text-navy-950">UG Students Total</h4></div>
        <span class="text-xs font-extrabold text-teal-700">${c.ugTotal} students</span>
      </div>
      ${renderOverviewStudentGroup('UG Male', genderBadge('Male'), breakdown.ugMale, 'No UG male students.')}
      ${renderOverviewStudentGroup('UG Female', genderBadge('Female'), breakdown.ugFemale, 'No UG female students.')}
    </div>
    <div class="min-w-0 space-y-4">
      <div class="flex items-center justify-between border-b border-slate-100 pb-2">
        <div class="flex items-center gap-2">${programBadge('PG')}<h4 class="text-sm font-black text-navy-950">PG Students Total</h4></div>
        <span class="text-xs font-extrabold text-violet-700">${c.pgTotal} students</span>
      </div>
      ${renderOverviewStudentGroup('PG Male', genderBadge('Male'), breakdown.pgMale, 'No PG male students.')}
      ${renderOverviewStudentGroup('PG Female', genderBadge('Female'), breakdown.pgFemale, 'No PG female students.')}
    </div>
  </div>`;
}

function blockRows(rooms) {
  const grouped = {};
  rooms.forEach((room) => { grouped[room.block] ||= { used: 0, total: 0 }; grouped[room.block].used += room.occupiedBeds; grouped[room.block].total += room.capacity; });
  const genderSummary = ['Male', 'Female'].map((g) => {
    const list = rooms.filter((r) => r.gender === g);
    const used = list.reduce((s, r) => s + r.occupiedBeds, 0);
    const total = list.reduce((s, r) => s + r.capacity, 0);
    return `<div class="rounded-xl bg-slate-50 px-3 py-2 text-xs flex items-center justify-between"><span class="flex items-center gap-2 font-bold text-navy-900">${genderBadge(g)} Wing</span><span class="text-slate-500">${used}/${total} beds</span></div>`;
  }).join('');
  return `<div class="grid grid-cols-1 min-[380px]:grid-cols-2 gap-2.5">${genderSummary}</div>` + Object.entries(grouped).map(([block, item]) => { const pct = item.total ? Math.round(item.used / item.total * 100) : 0; return `<div><div class="mb-2 flex justify-between text-xs"><span class="font-bold text-navy-900">${esc(block)}</span><span class="text-slate-500">${item.used} of ${item.total} beds</span></div><div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div></div>`; }).join('');
}

function activityRow(item) {
  const info = item.type === 'leave'
    ? ['calendar', 'bg-amber-50 text-amber-700']
    : item.type === 'complaint'
      ? ['wrench', 'bg-red-50 text-red-600']
      : item.type === 'fee'
        ? ['wallet', 'bg-violet-50 text-violet-700']
        : ['visitor', 'bg-sky-50 text-sky-600'];
  const view = item.view || (item.type === 'leave' ? 'leaves' : item.type === 'complaint' ? 'complaints' : item.type === 'fee' ? 'fees' : 'visitors');
  return `<button type="button" data-view="${esc(view)}" class="activity-row relative flex w-full gap-3 rounded-xl px-2 py-3 text-left transition hover:bg-slate-50"><div class="relative z-10 flex h-9 w-9 flex-none items-center justify-center rounded-xl ${info[1]}">${icon(info[0], 16)}</div><span class="timeline-line"></span><div class="min-w-0 flex-1"><p class="truncate text-xs font-bold text-navy-900">${esc(item.title)}</p><div class="mt-1 flex items-center gap-2"><span class="text-[10px] text-slate-400">${relative(item.at)}</span>${statusBadge(item.status)}</div></div></button>`;
}

function renderStudentOverview(data) {
  const s = data.stats;
  const recentRequests = data.recent || [];
  $('#appContent').innerHTML = `${pageHeader('My hostel', `Welcome back, ${state.user.name.split(' ')[0]}`, 'Your room, requests and payments — all in one place.', `<button class="btn-secondary" data-action="request-visitor">${icon('visitor', 17)} Visitor pass</button><button class="btn-brand" data-action="request-leave">${icon('plus', 17)} Request leave</button>`)}
  <div class="grid gap-4 min-[480px]:grid-cols-2 xl:grid-cols-4">
    ${metric('rupee', money(s.pendingFees), 'Fees due', s.pendingFees ? 'Review payment details' : 'You are all caught up', ['#7c3aed', '#f5f3ff'])}
    ${metric('calendar', s.pendingLeaves, 'Leave awaiting approval', 'Track warden decisions', ['#d97706', '#fffbeb'])}
    ${metric('wrench', s.openComplaints, 'Open complaints', 'Maintenance requests', ['#dc2626', '#fef2f2'])}
    ${metric('visitor', s.approvedVisitors, 'Active visitor passes', `${s.pendingVisitors || 0} pending · Approved / checked in`, ['#0284c7', '#f0f9ff'])}
  </div>
  <div class="mt-5 grid gap-5 xl:grid-cols-[1.4fr_1fr]">
    ${studentRoomCard(data.room)}
    <div class="card overflow-hidden"><div class="bg-navy-950 p-5 text-white"><div class="flex items-start justify-between gap-3"><div class="min-w-0"><p class="text-[10px] font-extrabold uppercase tracking-[.16em] text-brand-500">Digital hostel ID</p><h3 class="mt-2 truncate text-lg font-black">${esc(state.user.name)}</h3><p class="mt-1 text-xs text-slate-400">${esc(state.user.studentId)}</p></div><div class="logo-mark"><span class="logo-building"></span></div></div></div><div class="grid grid-cols-2 gap-4 p-5 text-xs"><div class="min-w-0"><span class="text-slate-400">Course</span><b class="mt-1 block break-words text-navy-900">${esc(state.user.course || '—')}</b></div><div class="min-w-0"><span class="text-slate-400">Year</span><b class="mt-1 block text-navy-900">${esc(state.user.year || '—')}</b></div><div class="min-w-0"><span class="text-slate-400">Room</span><b class="mt-1 block text-navy-900">${esc(data.room?.number || 'Not allocated')}</b></div><div class="min-w-0"><span class="text-slate-400">Status</span><div class="mt-1">${statusBadge('Active')}</div></div></div></div>
  </div>
  <div class="card mt-5 p-4 sm:p-6">
    <div class="flex flex-wrap items-center justify-between gap-2"><div><h3 class="section-title">Recent requests &amp; warden updates</h3><p class="mt-1 text-xs text-slate-500">Live updates on your visitor passes, leave approvals, fees and complaints</p></div><button class="filter-pill" data-view="visitors">Visitor passes ${icon('chevron-right', 14)}</button></div>
    <div class="mt-4 grid gap-x-8 md:grid-cols-2">${recentRequests.length ? recentRequests.map(activityRow).join('') : emptyState('activity', 'No activity yet', 'Requests and approvals will appear here.')}</div>
  </div>
  <div class="mt-5 grid gap-5 xl:grid-cols-2">
    <div class="card p-4 sm:p-6"><div class="flex flex-wrap items-center justify-between gap-2"><div><h3 class="section-title">Recent fees</h3><p class="mt-1 text-xs text-slate-500">Your latest charges and payments</p></div><button class="filter-pill" data-view="fees">View all ${icon('chevron-right', 14)}</button></div><div class="mt-4">${data.recentFees.length ? data.recentFees.map((f) => `<div class="flex items-center gap-3 border-b border-slate-100 py-3 last:border-0"><div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">${icon('receipt', 18)}</div><div class="min-w-0 flex-1"><p class="truncate text-xs font-bold text-navy-900">${esc(f.title)}</p><p class="mt-1 text-[10px] text-slate-400">Due ${formatDate(f.dueDate)}</p></div><div class="shrink-0 text-right"><b class="text-xs text-navy-900">${money(f.amount)}</b><div class="mt-1">${statusBadge(f.status)}</div></div></div>`).join('') : emptyState('wallet', 'No fees yet', 'Your charges will appear here.')}</div></div>
    <div class="card p-4 sm:p-6"><div class="flex flex-wrap items-center justify-between gap-2"><div><h3 class="section-title">Complaint updates</h3><p class="mt-1 text-xs text-slate-500">Status of your recent service requests</p></div><button class="filter-pill" data-view="complaints">View all ${icon('chevron-right', 14)}</button></div><div class="mt-4">${data.recentComplaints.length ? data.recentComplaints.map((c) => `<div class="flex items-center gap-3 border-b border-slate-100 py-3 last:border-0"><div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">${icon('wrench', 18)}</div><div class="min-w-0 flex-1"><p class="truncate text-xs font-bold text-navy-900">${esc(c.subject)}</p><p class="mt-1 text-[10px] text-slate-400">${esc(c.category)} · ${relative(c.createdAt)}</p></div>${statusBadge(c.status)}</div>`).join('') : emptyState('wrench', 'No complaints', 'Everything looks good.')}</div></div>
  </div>`;
}

function studentRoomCard(room) {
  if (!room) return `<div class="card p-6">${emptyState('bed', 'Room not yet allocated', 'Your warden will assign a room. You can still use all other portal services.')}</div>`;
  return `<div class="card overflow-hidden"><div class="flex flex-col gap-5 p-4 sm:flex-row sm:p-6"><div class="flex h-28 w-full shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-50 to-sky-50 text-brand-700 sm:w-36">${icon('building', 58)}</div><div class="min-w-0 flex-1"><div class="flex flex-wrap items-start justify-between gap-2"><div class="min-w-0"><div class="flex flex-wrap items-center gap-2"><span class="badge bg-brand-50 text-brand-700">${esc(room.block)}</span>${genderBadge(room.gender)}</div><h3 class="mt-3 text-2xl font-black tracking-tight text-navy-950 sm:text-3xl">Room ${esc(room.number)}</h3><p class="mt-1 text-sm text-slate-500">Floor ${room.floor} · ${esc(room.type)}</p></div>${statusBadge(room.status)}</div><div class="mt-4 flex flex-wrap gap-2">${(room.amenities || []).map((a) => `<span class="rounded-lg bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-600">${esc(a)}</span>`).join('')}</div></div></div><div class="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-slate-50 px-4 py-3 sm:px-6"><p class="text-xs text-slate-500"><b class="text-navy-900">${room.occupiedBeds}</b> of ${room.capacity} beds occupied</p><button class="text-xs font-extrabold text-brand-700" data-view="room">View room details →</button></div></div>`;
}

async function renderRooms(skipFetch = false) {
  if (!skipFetch) {
    const [roomData, studentData] = await Promise.all([api('/api/rooms'), api('/api/students')]);
    state.data.rooms = roomData.rooms; state.data.students = studentData.students;
  }
  const search = normalizeQuery(state.filters.search || '');
  const status = state.filters.status || 'All';
  const gender = state.filters.gender || 'All';
  const rooms = state.data.rooms.filter((r) => {
    let matchesSearch = !search;
    if (search === 'male' || search === 'female') matchesSearch = (r.gender || '').toLowerCase() === search;
    else if (['available', 'occupied', 'maintenance'].includes(search)) matchesSearch = (r.status || '').toLowerCase() === search;
    else if (['single', 'double', 'triple', 'four sharing'].includes(search)) matchesSearch = (r.type || '').toLowerCase() === search;
    else if (search) matchesSearch = matchesText(`${r.number} ${r.block} ${r.type} ${r.gender || ''} ${r.status || ''} ${(r.amenities || []).join(' ')} ${(r.occupants || []).map((o) => o.name).join(' ')}`, search);
    return matchesSearch && (status === 'All' || r.status === status) && (gender === 'All' || r.gender === gender);
  });
  const all = state.data.rooms;
  const maleRooms = all.filter((r) => r.gender === 'Male');
  const femaleRooms = all.filter((r) => r.gender === 'Female');
  const totalBeds = all.reduce((s, r) => s + r.capacity, 0); const occupied = all.reduce((s, r) => s + r.occupiedBeds, 0);
  $('#appContent').innerHTML = `${pageHeader('Hostel inventory', 'Rooms & occupancy', 'Create separate male and female rooms, monitor vacancies and assign residents.', `<button class="btn-secondary" data-action="download-report" data-type="rooms">${icon('download', 17)} Export</button><button class="btn-brand" data-action="add-room">${icon('plus', 17)} Add room</button>`)}
  <div class="mb-5 grid grid-cols-2 gap-3 xl:grid-cols-4"><div class="card p-4"><p class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total rooms</p><p class="mt-1 text-2xl font-black text-navy-950">${all.length}</p><p class="mt-0.5 text-[11px] text-slate-500">${totalBeds ? Math.round(occupied / totalBeds * 100) : 0}% occupancy</p></div><div class="card p-4"><p class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Male rooms</p><p class="mt-1 text-2xl font-black text-sky-700">${maleRooms.length}</p><p class="mt-0.5 text-[11px] text-slate-500">${maleRooms.reduce((s, r) => s + r.vacantBeds, 0)} vacant beds</p></div><div class="card p-4"><p class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Female rooms</p><p class="mt-1 text-2xl font-black text-rose-700">${femaleRooms.length}</p><p class="mt-0.5 text-[11px] text-slate-500">${femaleRooms.reduce((s, r) => s + r.vacantBeds, 0)} vacant beds</p></div><div class="card p-4"><p class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Vacant beds</p><p class="mt-1 text-2xl font-black text-brand-700">${Math.max(0, totalBeds - occupied)}</p><p class="mt-0.5 text-[11px] text-slate-500">${occupied} of ${totalBeds} occupied</p></div></div>
  <div class="card mb-5 flex flex-col gap-3 p-3 xl:flex-row xl:items-center"><div class="input-wrap flex-1 min-w-0"><span>${icon('search', 17)}</span><input id="tableSearch" class="input pl-11" placeholder="Search room, block, type or gender…" value="${esc(state.filters.search || '')}"></div><div class="flex flex-wrap gap-2">${['All', 'Male', 'Female'].map((g) => `<button class="filter-pill ${gender === g ? 'active' : ''}" data-filter-gender="${g}">${g === 'All' ? 'All wings' : `${g} rooms`}</button>`).join('')}<span class="hidden h-6 w-px self-center bg-slate-200 sm:block"></span>${['All', 'Available', 'Occupied', 'Maintenance'].map((x) => `<button class="filter-pill ${status === x ? 'active' : ''}" data-filter-status="${x}">${x}</button>`).join('')}</div></div>
  ${rooms.length ? `<div class="grid gap-4 sm:grid-cols-2 2xl:grid-cols-3">${rooms.map(roomCard).join('')}</div>` : `<div class="card">${emptyState('bed', 'No rooms found', 'Try changing your search or filter.', `<button class="btn-brand mt-4" data-action="add-room">${icon('plus', 16)} Add room</button>`)}</div>`}`;
  $('#tableSearch')?.addEventListener('input', (e) => { state.filters.search = e.target.value; renderRooms(true); const input = $('#tableSearch'); input.focus(); input.setSelectionRange(input.value.length, input.value.length); });
}

function roomCard(room) {
  const pct = Math.min(100, Math.round(room.occupiedBeds / room.capacity * 100));
  return `<div class="card room-card"><div class="flex items-start justify-between gap-2"><div><span class="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">${esc(room.block)} · Floor ${room.floor}</span><h3 class="mt-1 text-2xl font-black text-navy-950">${esc(room.number)}</h3><p class="text-xs text-slate-500">${esc(room.type)} room</p></div><div class="flex flex-col items-end gap-1.5">${statusBadge(room.status)}${genderBadge(room.gender)}</div></div><div class="mt-5"><div class="mb-2 flex justify-between text-[11px]"><span class="font-bold text-slate-600">${room.occupiedBeds}/${room.capacity} beds occupied</span><span class="font-extrabold ${room.vacantBeds ? 'text-brand-700' : 'text-slate-400'}">${room.vacantBeds} vacant</span></div><div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div></div><div class="mt-4 flex min-h-8 items-center justify-between"><div class="occupant-stack">${room.occupants.length ? room.occupants.slice(0, 4).map((o) => `<div class="mini-avatar" title="${esc(o.name)} (${esc(o.gender || '')})">${initials(o.name)}</div>`).join('') : '<span class="text-[11px] text-slate-400">No occupants</span>'}</div><div class="flex"><button class="action-btn" data-action="room-details" data-id="${room._id}" title="View">${icon('eye', 17)}</button><button class="action-btn" data-action="allocate-room" data-id="${room._id}" title="Allocate">${icon('users', 17)}</button><button class="action-btn" data-action="edit-room" data-id="${room._id}" title="Edit">${icon('edit', 17)}</button><button class="action-btn danger" data-action="delete-room" data-id="${room._id}" title="Delete">${icon('trash', 17)}</button></div></div></div>`;
}

async function renderMyRoom(skipFetch = false) {
  if (!skipFetch || !state.data.rooms) state.data.rooms = (await api('/api/rooms')).rooms;
  const rooms = state.data.rooms;
  const room = rooms.find((r) => String(r._id) === String(state.user.roomId));
  if (!room) { $('#appContent').innerHTML = pageHeader('Accommodation', 'My room', 'Room and roommate information.') + `<div class="card">${emptyState('bed', 'No room allocated', 'Please contact your warden if you believe this is a mistake.')}</div>`; return; }
  $('#appContent').innerHTML = `${pageHeader('Accommodation', 'My room', 'Room amenities, roommates and guardian contact.', `<button class="btn-brand" data-action="raise-complaint">${icon('wrench', 17)} Report an issue</button>`)}
  <div class="grid gap-5 lg:grid-cols-[1.25fr_.75fr]"><div class="card overflow-hidden"><div class="relative bg-gradient-to-br from-navy-950 to-navy-800 p-7 text-white"><div class="absolute -right-8 -top-12 text-white/[.05]">${icon('building', 190)}</div><div class="flex flex-wrap items-center gap-2"><span class="badge bg-white/10 text-brand-500">${esc(room.block)}</span>${room.gender ? `<span class="badge bg-white/10 text-white">${esc(room.gender)} wing</span>` : ''}</div><h3 class="mt-4 text-4xl font-black">${esc(room.number)}</h3><p class="mt-2 text-sm text-slate-300">Floor ${room.floor} · ${esc(room.type)} · ${room.capacity} beds</p></div><div class="p-6"><h4 class="text-xs font-extrabold uppercase tracking-wider text-slate-400">Room amenities</h4><div class="mt-4 grid gap-3 sm:grid-cols-2">${room.amenities.map((a) => `<div class="flex items-center gap-3 rounded-xl bg-slate-50 p-3 text-sm font-bold text-slate-700"><span class="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-brand-700">${icon('check', 15)}</span>${esc(a)}</div>`).join('')}</div></div></div>
  <div class="min-w-0 space-y-5"><div class="card p-5"><h3 class="section-title">Roommates</h3><p class="mt-1 text-xs text-slate-500">${room.occupiedBeds} resident${room.occupiedBeds === 1 ? '' : 's'} in this room</p><div class="mt-4 space-y-3">${room.occupants.map((o) => `<div class="flex items-center gap-3 rounded-xl border border-slate-100 p-3"><div class="avatar avatar-sm">${initials(o.name)}</div><div class="min-w-0"><p class="truncate text-xs font-bold text-navy-900">${esc(o.name)} ${String(o._id) === String(state.user._id) ? '<span class="text-brand-700">(You)</span>' : ''}</p><p class="mt-0.5 text-[10px] text-slate-400">${esc(o.course || 'Student')} · ${esc(o.studentId || '')}</p></div></div>`).join('')}</div></div><div class="card p-5"><h3 class="section-title">Need help?</h3><p class="mt-2 text-xs leading-5 text-slate-500">Raise a complaint for electrical, plumbing, internet, furniture or housekeeping issues.</p><button class="btn-secondary mt-4 w-full" data-action="raise-complaint">${icon('wrench', 16)} Raise complaint</button></div></div></div>`;
}

function filterStudentsList(allStudents) {
  const search = normalizeQuery(state.filters.search || '');
  const status = state.filters.status || 'All';
  const gender = state.filters.gender || 'All';
  const program = state.filters.program || 'All';
  return allStudents.filter((s) => {
    let matchesSearch = !search;
    if (search === 'ug' || search === 'pg') matchesSearch = (s.programLevel || '').toLowerCase() === search;
    else if (search === 'male' || search === 'female') matchesSearch = (s.gender || '').toLowerCase() === search;
    else if (search === 'active' || search === 'inactive') matchesSearch = (s.active ? 'active' : 'inactive') === search;
    else if (search) {
      const roomText = s.room ? `${s.room.number} ${s.room.block}` : 'unallocated not allocated';
      matchesSearch = matchesText(`${s.name} ${s.email} ${s.studentId} ${s.course || ''} ${s.year || ''} ${s.gender || ''} ${s.programLevel || ''} ${roomText} ${s.phone || ''} ${s.guardianName || ''}`, search);
    }
    return matchesSearch && (status === 'All' || (status === 'Active' ? s.active : !s.active)) && (gender === 'All' || s.gender === gender) && (program === 'All' || s.programLevel === program);
  });
}

function renderStudentsResultsHtml(students) {
  return students.length ? `
    <div class="space-y-3 md:hidden">${students.map(studentMobileCard).join('')}</div>
    <div class="card hidden overflow-hidden md:block"><div class="table-wrap"><table class="data-table"><thead><tr><th class="table-cell">Student</th><th class="table-cell">Gender / Program</th><th class="table-cell">Course</th><th class="table-cell">Room</th><th class="table-cell">Contact</th><th class="table-cell">Status</th><th class="table-cell text-right">Actions</th></tr></thead><tbody>${students.map(studentRow).join('')}</tbody></table></div></div>
  ` : `<div class="card overflow-hidden">${emptyState('users', 'No students found', 'Try changing your search or add a new student.')}</div>`;
}

async function renderStudents(skipFetch = false) {
  if (!skipFetch) state.data.students = (await api('/api/students')).students;
  const status = state.filters.status || 'All'; const gender = state.filters.gender || 'All'; const program = state.filters.program || 'All';
  const students = filterStudentsList(state.data.students);
  $('#appContent').innerHTML = `${pageHeader('Residents', 'Student directory', 'Manage profiles, guardians, account access and room allocation.', `<button class="btn-secondary" data-action="download-report" data-type="students">${icon('download', 17)} Excel</button><button class="btn-brand" data-action="add-student">${icon('plus', 17)} Add student</button>`)}
  <div class="card mb-5 flex flex-col gap-3 p-3.5"><div class="input-wrap w-full min-w-0"><span>${icon('search', 17)}</span><input id="tableSearch" class="input pl-11" value="${esc(state.filters.search || '')}" placeholder="Search by name, ID, department/course, room no (e.g. A-101), or UG/PG…"></div><div class="flex flex-wrap items-center gap-2">${['All', 'UG', 'PG'].map(p => `<button class="filter-pill ${program === p ? 'active' : ''}" data-filter-program="${p}">${p}</button>`).join('')}<span class="hidden h-6 w-px self-center bg-slate-200 sm:block"></span>${['All', 'Male', 'Female'].map(g => `<button class="filter-pill ${gender === g ? 'active' : ''}" data-filter-gender="${g}">${g}</button>`).join('')}<span class="hidden h-6 w-px self-center bg-slate-200 sm:block"></span>${['All', 'Active', 'Inactive'].map(x => `<button class="filter-pill ${status === x ? 'active' : ''}" data-filter-status="${x}">${x}${x === 'All' ? ` (${state.data.students.length})` : ''}</button>`).join('')}</div></div>
  <div id="studentsResults">${renderStudentsResultsHtml(students)}</div>`;
  $('#tableSearch')?.addEventListener('input', (e) => {
    state.filters.search = e.target.value;
    const box = $('#studentsResults');
    if (box) box.innerHTML = renderStudentsResultsHtml(filterStudentsList(state.data.students || []));
  });
}

function studentMobileCard(s) {
  return `<div class="card p-4">
    <div class="flex items-start justify-between gap-3">
      <div class="flex min-w-0 items-center gap-3">
        <div class="avatar avatar-sm">${initials(s.name)}</div>
        <div class="min-w-0">
          <p class="truncate text-sm font-bold text-navy-900">${esc(s.name)}</p>
          <p class="truncate text-[11px] text-slate-400">${esc(s.studentId)} · ${esc(s.email)}</p>
        </div>
      </div>
      ${statusBadge(s.active ? 'Active' : 'Inactive')}
    </div>
    <div class="mt-3 flex flex-wrap items-center gap-1.5">${genderBadge(s.gender)}${programBadge(s.programLevel)}${s.room ? `<span class="badge bg-slate-100 text-navy-900">Room ${esc(s.room.number)}</span>` : '<span class="badge bg-amber-50 text-amber-700">Unallocated</span>'}</div>
    <div class="mt-3 grid grid-cols-2 gap-2 rounded-xl bg-slate-50 p-3 text-xs">
      <div class="min-w-0"><span class="text-[10px] text-slate-400">Course</span><p class="truncate font-semibold text-navy-900">${esc(s.course || '—')}</p><p class="text-[10px] text-slate-400">${esc(s.year || '')}</p></div>
      <div class="min-w-0"><span class="text-[10px] text-slate-400">Phone</span><p class="truncate font-semibold text-navy-900">${esc(s.phone || '—')}</p><p class="truncate text-[10px] text-slate-400">${esc(s.guardianName || '—')}</p></div>
    </div>
    <div class="mt-3 flex items-center justify-end gap-1.5 border-t border-slate-100 pt-2.5">
      <button class="action-btn" data-action="view-student" data-id="${s._id}" title="View" aria-label="View student">${icon('eye', 18)}</button>
      <button class="action-btn" data-action="edit-student" data-id="${s._id}" title="Edit" aria-label="Edit student">${icon('edit', 18)}</button>
      <button class="action-btn ${s.active ? 'danger' : ''}" data-action="toggle-student" data-id="${s._id}" title="${s.active ? 'Deactivate' : 'Activate'}" aria-label="${s.active ? 'Deactivate' : 'Activate'} student">${icon(s.active ? 'lock' : 'check', 18)}</button>
    </div>
  </div>`;
}

function studentRow(s) {
  return `<tr><td class="table-cell"><div class="flex items-center gap-3"><div class="avatar avatar-sm">${initials(s.name)}</div><div><p class="font-bold text-navy-900">${esc(s.name)}</p><p class="mt-0.5 text-[10px] text-slate-400">${esc(s.studentId)} · ${esc(s.email)}</p></div></div></td><td class="table-cell"><div class="flex flex-wrap gap-1.5">${genderBadge(s.gender) || '<span class="text-xs text-slate-400">—</span>'}${programBadge(s.programLevel)}</div></td><td class="table-cell"><p class="font-semibold text-slate-700">${esc(s.course || '—')}</p><p class="text-[10px] text-slate-400">${esc(s.year || '')}</p></td><td class="table-cell">${s.room ? `<span class="font-bold text-navy-900">${esc(s.room.number)}</span><p class="text-[10px] text-slate-400">${esc(s.room.block)}</p>` : '<span class="text-xs text-amber-600">Not allocated</span>'}</td><td class="table-cell"><p class="text-xs">${esc(s.phone || '—')}</p><p class="mt-0.5 text-[10px] text-slate-400">Guardian: ${esc(s.guardianName || '—')}</p></td><td class="table-cell">${statusBadge(s.active ? 'Active' : 'Inactive')}</td><td class="table-cell"><div class="flex justify-end"><button class="action-btn" data-action="view-student" data-id="${s._id}" title="View">${icon('eye', 17)}</button><button class="action-btn" data-action="edit-student" data-id="${s._id}" title="Edit">${icon('edit', 17)}</button><button class="action-btn ${s.active ? 'danger' : ''}" data-action="toggle-student" data-id="${s._id}" title="${s.active ? 'Deactivate' : 'Activate'}">${icon(s.active ? 'lock' : 'check', 17)}</button></div></td></tr>`;
}

async function renderLeaves(skipFetch = false) {
  if (!skipFetch) state.data.leaves = (await api('/api/leaves')).leaves;
  const status = state.filters.status || 'All';
  const items = state.data.leaves.filter((x) => status === 'All' || x.status === status);
  const actions = state.user.role === 'student' ? `<button class="btn-brand" data-action="request-leave">${icon('plus', 17)} New request</button>` : `<button class="btn-secondary" data-action="download-report" data-type="leaves">${icon('download', 17)} Export Excel</button>`;
  $('#appContent').innerHTML = `${pageHeader('Attendance', 'Leave requests', state.user.role === 'warden' ? 'Review and decide student leave applications.' : 'Plan time away and track your approvals.', actions)}
  <div class="mb-5 flex flex-wrap gap-2">${['All', 'Pending', 'Approved', 'Rejected'].map((x) => `<button class="filter-pill ${status === x ? 'active' : ''}" data-filter-status="${x}">${x} <span class="rounded-full bg-white/80 px-1.5">${state.data.leaves.filter(i => x === 'All' || i.status === x).length}</span></button>`).join('')}</div>
  <div class="space-y-3">${items.length ? items.map(leaveCard).join('') : `<div class="card">${emptyState('calendar', 'No leave requests', state.user.role === 'student' ? 'Submit a request whenever you need to travel away from campus.' : 'There are no requests in this category.', state.user.role === 'student' ? `<button class="btn-brand mt-4" data-action="request-leave">${icon('plus', 16)} Request leave</button>` : '')}</div>`}</div>`;
}

function leaveCard(l) {
  const student = l.student || state.user;
  const days = Math.max(1, Math.round((new Date(l.toDate) - new Date(l.fromDate)) / 86400000) + 1);
  return `<div class="card p-4 sm:p-5"><div class="flex flex-col gap-4 sm:flex-row sm:items-center"><div class="flex items-center gap-3 sm:block"><div class="flex h-14 w-14 sm:h-16 sm:w-16 flex-none flex-col items-center justify-center rounded-2xl bg-slate-100"><span class="text-[9px] font-black uppercase text-slate-400">${new Date(l.fromDate).toLocaleString('en', { month: 'short' })}</span><b class="text-lg sm:text-xl font-black text-navy-950">${new Date(l.fromDate).getDate()}</b></div><div class="min-w-0 sm:hidden"><h3 class="truncate text-sm font-extrabold text-navy-900">${state.user.role === 'warden' ? esc(student.name) : esc(l.reason)}</h3><div class="mt-1">${statusBadge(l.status)}</div></div></div><div class="min-w-0 flex-1"><div class="hidden sm:flex flex-wrap items-center gap-2"><h3 class="text-sm font-extrabold text-navy-900">${state.user.role === 'warden' ? esc(student.name) : esc(l.reason)}</h3>${statusBadge(l.status)}</div><p class="mt-1 text-xs text-slate-500">${formatDate(l.fromDate)} → ${formatDate(l.toDate)} · ${days} day${days === 1 ? '' : 's'} · ${esc(l.destination)}</p><p class="mt-2 break-words text-xs text-slate-600">${state.user.role === 'warden' ? esc(l.reason) : `Emergency contact: ${esc(l.emergencyContact)}`}</p>${l.wardenNote ? `<div class="mt-2 rounded-lg bg-slate-50 px-3 py-2 text-[11px] text-slate-500"><b class="text-slate-700">Warden note:</b> ${esc(l.wardenNote)}</div>` : ''}</div><div class="flex flex-wrap sm:flex-none gap-2">${state.user.role === 'warden' && l.status === 'Pending' ? `<button class="btn-secondary flex-1 sm:flex-none" data-action="decide-leave" data-decision="Rejected" data-id="${l._id}">${icon('x', 15)} Reject</button><button class="btn-brand flex-1 sm:flex-none" data-action="decide-leave" data-decision="Approved" data-id="${l._id}">${icon('check', 15)} Approve</button>` : ''}${state.user.role === 'student' && l.status === 'Pending' ? `<button class="btn-danger w-full sm:w-auto" data-action="cancel-leave" data-id="${l._id}">Cancel</button>` : ''}</div></div></div>`;
}

function feeTotals(list) {
  let paid = 0, pending = 0, overdue = 0;
  for (let i = 0; i < list.length; i++) {
    const f = list[i];
    const amt = Number(f.amount) || 0;
    if (f.status === 'Paid') paid += amt;
    else if (f.status === 'Pending') pending += amt;
    else if (f.status === 'Overdue') overdue += amt;
  }
  return { paid, pending, overdue, total: paid + pending + overdue };
}

function renderFeesResultsHtml(items, students, _allFees, status, search) {
  const shownTotals = feeTotals(items);
  const studentSummaryHtml = state.user.role === 'warden' ? renderWardenStudentFeeSummary(students, items, status, search) : '';
  const colSpanBeforeAmount = state.user.role === 'warden' ? 3 : 2;
  const sectionBar = `<div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-slate-50/70 px-4 py-3 text-xs sm:px-5">
    <span class="font-extrabold text-navy-900">${status === 'All' ? 'All fee records' : `${esc(status)} fee records`} (${items.length})</span>
    <div class="flex flex-wrap items-center gap-3 font-bold">
      <span class="text-navy-950">Total: ${money(shownTotals.total)}</span>
      <span class="text-emerald-700">Paid: ${money(shownTotals.paid)}</span>
      <span class="text-amber-700">Pending: ${money(shownTotals.pending)}</span>
      <span class="text-red-700">Overdue: ${money(shownTotals.overdue)}</span>
    </div>
  </div>`;
  return `${items.length ? `
    <div class="space-y-3 md:hidden">
      <div class="card overflow-hidden">${sectionBar}</div>
      ${items.map(feeMobileCard).join('')}
    </div>
    <div class="card hidden overflow-hidden md:block">${sectionBar}<div class="table-wrap"><table class="data-table"><thead><tr>${state.user.role === 'warden' ? '<th class="table-cell">Student</th>' : ''}<th class="table-cell">Description</th><th class="table-cell">Due date</th><th class="table-cell">Amount</th><th class="table-cell">Status</th><th class="table-cell text-right">Action</th></tr></thead><tbody>${items.map(feeRow).join('')}</tbody><tfoot><tr class="border-t border-slate-200 bg-slate-50 font-extrabold text-navy-950"><td class="table-cell" colspan="${colSpanBeforeAmount}">Section total (${items.length} record${items.length === 1 ? '' : 's'})</td><td class="table-cell">${money(shownTotals.total)}</td><td class="table-cell text-xs font-semibold text-slate-600" colspan="2">Paid ${money(shownTotals.paid)} · Pending ${money(shownTotals.pending)} · Overdue ${money(shownTotals.overdue)}</td></tr></tfoot></table></div></div>
  ` : `<div class="card overflow-hidden">${sectionBar}${emptyState('wallet', 'No fee records', 'No transactions match this filter.')}</div>`}
  ${studentSummaryHtml}`;
}

function filterFeesList(allFees) {
  const status = state.filters.status || 'All';
  const search = normalizeQuery(state.filters.search || '');
  const isStatusQuery = ['pending', 'paid', 'overdue'].includes(search);
  const statusMatches = allFees.filter((x) => status === 'All' || x.status === status);
  return statusMatches.filter((x) => !search || (isStatusQuery
    ? (x.status || '').toLowerCase() === search
    : matchesText(`${x.student?.name || ''} ${x.student?.studentId || ''} ${x.title} ${x.transactionId || ''} ${x.status || ''}`, search)));
}

async function renderFees(skipFetch = false) {
  if (!skipFetch) {
    if (state.user.role === 'warden') {
      const [feeData, studentData] = await Promise.all([api('/api/fees'), api('/api/students')]);
      state.data.fees = feeData.fees;
      state.data.students = studentData.students;
    } else {
      state.data.fees = (await api('/api/fees')).fees;
    }
  }
  const status = state.filters.status || 'All';
  const search = normalizeQuery(state.filters.search || '');
  const items = filterFeesList(state.data.fees);
  const totals = feeTotals(state.data.fees);
  const pct = (part) => totals.total ? Math.round((part / totals.total) * 100) : 0;
  const paidCount = state.data.fees.filter(x => x.status === 'Paid').length;
  const pendingCount = state.data.fees.filter(x => x.status === 'Pending').length;
  const overdueCount = state.data.fees.filter(x => x.status === 'Overdue').length;
  const actions = state.user.role === 'warden' ? `<button class="btn-secondary" data-action="download-report" data-type="fees">${icon('download', 17)} Excel</button><button class="btn-brand" data-action="assign-fee">${icon('plus', 17)} Assign fee</button>` : '';
  $('#appContent').innerHTML = `${pageHeader('Finance', 'Fees & payments', state.user.role === 'warden' ? 'Track total, paid, pending and overdue hostel charges.' : 'Review total amount split across paid, pending and overdue charges.', actions)}
  <div class="mb-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
    <button type="button" class="card p-4 text-left transition hover:border-slate-300 ${status === 'All' ? 'ring-2 ring-brand-500/30' : ''}" data-filter-status="All"><p class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total amount</p><p class="mt-1 text-xl font-black text-navy-950 sm:text-2xl">${money(totals.total)}</p><p class="mt-0.5 text-[11px] text-slate-500">${state.data.fees.length} records · Paid + Pending + Overdue</p></button>
    <button type="button" class="card p-4 text-left transition hover:border-emerald-300 ${status === 'Paid' ? 'ring-2 ring-emerald-500/30' : ''}" data-filter-status="Paid"><p class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Paid amount</p><p class="mt-1 text-xl font-black text-emerald-700 sm:text-2xl">${money(totals.paid)}</p><p class="mt-0.5 text-[11px] text-slate-500">${paidCount} paid · ${pct(totals.paid)}% of total</p></button>
    <button type="button" class="card p-4 text-left transition hover:border-amber-300 ${status === 'Pending' ? 'ring-2 ring-amber-500/30' : ''}" data-filter-status="Pending"><p class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Pending amount</p><p class="mt-1 text-xl font-black text-amber-700 sm:text-2xl">${money(totals.pending)}</p><p class="mt-0.5 text-[11px] text-slate-500">${pendingCount} pending · ${pct(totals.pending)}% of total</p></button>
    <button type="button" class="card p-4 text-left transition hover:border-red-300 ${status === 'Overdue' ? 'ring-2 ring-red-500/30' : ''}" data-filter-status="Overdue"><p class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Overdue amount</p><p class="mt-1 text-xl font-black text-red-700 sm:text-2xl">${money(totals.overdue)}</p><p class="mt-0.5 text-[11px] text-slate-500">${overdueCount} overdue · ${pct(totals.overdue)}% of total</p></button>
  </div>
  <div class="card mb-5 flex flex-col gap-3 p-3 xl:flex-row xl:items-center"><div class="input-wrap flex-1 min-w-0"><span>${icon('search', 17)}</span><input id="tableSearch" class="input pl-11" value="${esc(state.filters.search || '')}" placeholder="${state.user.role === 'warden' ? 'Search student, fee title, or status (Pending, Paid, Overdue)…' : 'Search fee title, transaction ID, or status (Pending, Paid, Overdue)…'}"></div><div class="flex flex-wrap gap-2">${['All', 'Pending', 'Paid', 'Overdue'].map(x => `<button class="filter-pill ${status === x ? 'active' : ''}" data-filter-status="${x}">${x} (${state.data.fees.filter(i => x === 'All' || i.status === x).length})</button>`).join('')}</div></div>
  <div id="feesResults">${renderFeesResultsHtml(items, state.data.students || [], state.data.fees, status, search)}</div>`;
  $('#tableSearch')?.addEventListener('input', (e) => {
    state.filters.search = e.target.value;
    const box = $('#feesResults');
    if (box) box.innerHTML = renderFeesResultsHtml(filterFeesList(state.data.fees), state.data.students || [], state.data.fees, state.filters.status || 'All', normalizeQuery(state.filters.search || ''));
  });
}

function renderWardenStudentFeeSummary(students, filteredFees, status, search) {
  const isStatusQuery = ['pending', 'paid', 'overdue'].includes(search);
  const byStudent = new Map();
  filteredFees.forEach((f) => {
    const sid = String(f.studentId || f.student?._id || '');
    if (!sid) return;
    if (!byStudent.has(sid)) byStudent.set(sid, []);
    byStudent.get(sid).push(f);
  });
  const rows = students.map((s) => {
    const list = byStudent.get(String(s._id)) || [];
    const t = feeTotals(list);
    const hasOverdue = t.overdue > 0 || list.some((f) => f.status === 'Overdue');
    const hasPending = t.pending > 0 || list.some((f) => f.status === 'Pending');
    const standing = !list.length ? 'No Fees' : hasOverdue ? 'Overdue' : hasPending ? 'Pending' : 'Paid';
    return { student: s, fees: list, totalAmt: t.total, paidAmt: t.paid, pendingAmt: t.pending, overdueAmt: t.overdue, standing };
  }).filter((row) => {
    if (status !== 'All' || isStatusQuery) return row.fees.length > 0;
    if (!search) return true;
    return row.fees.length > 0 || matchesText(`${row.student.name} ${row.student.studentId} ${row.student.course || ''} ${row.standing}`, search);
  });

  const sumTotal = rows.reduce((sum, r) => sum + r.totalAmt, 0);
  const sumPaid = rows.reduce((sum, r) => sum + r.paidAmt, 0);
  const sumPending = rows.reduce((sum, r) => sum + r.pendingAmt, 0);
  const sumOverdue = rows.reduce((sum, r) => sum + r.overdueAmt, 0);

  return `<div class="card mt-5 overflow-hidden">
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 p-4 sm:p-5">
      <div class="min-w-0"><h3 class="section-title">Students fee directory</h3><p class="mt-0.5 text-xs text-slate-500">Showing ${rows.length} student${rows.length === 1 ? '' : 's'}${status === 'All' ? '' : ` with ${status.toLowerCase()} fees`} · Total = Paid + Pending + Overdue</p></div>
      <div class="flex flex-wrap items-center gap-2 text-xs font-bold">
        <span class="badge bg-slate-100 text-navy-950">Total: ${money(sumTotal)}</span>
        <span class="badge bg-emerald-50 text-emerald-700">Paid: ${money(sumPaid)}</span>
        <span class="badge bg-amber-50 text-amber-700">Pending: ${money(sumPending)}</span>
        <span class="badge bg-red-50 text-red-700">Overdue: ${money(sumOverdue)}</span>
      </div>
    </div>
    ${rows.length ? `
      <div class="divide-y divide-slate-100 md:hidden">${rows.map((r) => `<div class="p-4">
        <div class="flex items-start justify-between gap-2">
          <div class="flex min-w-0 items-center gap-3"><div class="avatar avatar-sm">${initials(r.student.name)}</div><div class="min-w-0"><p class="truncate font-bold text-navy-900">${esc(r.student.name)}</p><p class="truncate text-[10px] text-slate-400">${esc(r.student.studentId)} · ${esc(r.student.programLevel || 'UG')} · ${esc(r.student.gender || '')}</p></div></div>
          ${statusBadge(r.standing)}
        </div>
        <div class="mt-3 grid grid-cols-2 gap-2 rounded-xl bg-slate-50 p-2.5 text-xs">
          <div><span class="text-[10px] text-slate-400">Total</span><b class="block text-navy-950">${money(r.totalAmt)}</b></div>
          <div><span class="text-[10px] text-slate-400">Paid</span><b class="block text-emerald-700">${money(r.paidAmt)}</b></div>
          <div><span class="text-[10px] text-slate-400">Pending</span><b class="block text-amber-700">${money(r.pendingAmt)}</b></div>
          <div><span class="text-[10px] text-slate-400">Overdue</span><b class="block text-red-700">${money(r.overdueAmt)}</b></div>
        </div>
        <div class="mt-3"><button class="btn-secondary w-full" data-action="assign-fee" data-student="${r.student._id}">${icon('plus', 15)} Assign fee</button></div>
      </div>`).join('')}</div>
      <div class="hidden md:block"><div class="table-wrap"><table class="data-table"><thead><tr><th class="table-cell">Student</th><th class="table-cell">Program / Gender</th><th class="table-cell">Total</th><th class="table-cell">Paid</th><th class="table-cell">Pending</th><th class="table-cell">Overdue</th><th class="table-cell">Standing</th><th class="table-cell text-right">Action</th></tr></thead><tbody>${rows.map((r) => `<tr>
        <td class="table-cell"><div class="flex items-center gap-3"><div class="avatar avatar-sm">${initials(r.student.name)}</div><div><p class="font-bold text-navy-900">${esc(r.student.name)}</p><p class="text-[10px] text-slate-400">${esc(r.student.studentId)} · ${esc(r.student.room?.number || 'Unallocated')}</p></div></div></td>
        <td class="table-cell"><div class="flex flex-wrap gap-1.5">${programBadge(r.student.programLevel)}${genderBadge(r.student.gender)}</div></td>
        <td class="table-cell"><b class="text-navy-950">${money(r.totalAmt)}</b></td>
        <td class="table-cell"><b class="text-emerald-700">${money(r.paidAmt)}</b></td>
        <td class="table-cell"><b class="${r.pendingAmt ? 'text-amber-700' : 'text-slate-400'}">${money(r.pendingAmt)}</b></td>
        <td class="table-cell"><b class="${r.overdueAmt ? 'text-red-700' : 'text-slate-400'}">${money(r.overdueAmt)}</b></td>
        <td class="table-cell">${statusBadge(r.standing)}</td>
        <td class="table-cell text-right"><button class="btn-secondary py-1.5" data-action="assign-fee" data-student="${r.student._id}">${icon('plus', 15)} Assign fee</button></td>
      </tr>`).join('')}</tbody><tfoot><tr class="border-t border-slate-200 bg-slate-50 font-extrabold text-navy-950"><td class="table-cell" colspan="2">Section total (${rows.length} student${rows.length === 1 ? '' : 's'})</td><td class="table-cell">${money(sumTotal)}</td><td class="table-cell text-emerald-700">${money(sumPaid)}</td><td class="table-cell text-amber-700">${money(sumPending)}</td><td class="table-cell text-red-700">${money(sumOverdue)}</td><td class="table-cell" colspan="2"></td></tr></tfoot></table></div></div>
    ` : emptyState('users', 'No students match', 'Try clearing your search or selecting All.')}
  </div>`;
}

function feeMobileCard(f) {
  const actionBtn = state.user.role === 'student' && f.status !== 'Paid'
    ? `<button class="btn-brand w-full" data-action="pay-fee" data-id="${f._id}">${icon('wallet', 15)} Pay now</button>`
    : state.user.role === 'student'
      ? `<button class="btn-secondary w-full" data-action="view-receipt" data-id="${f._id}">${icon('receipt', 15)} Receipt</button>`
      : `<button class="btn-secondary w-full" data-action="update-fee" data-id="${f._id}">${icon('edit', 15)} Update status</button>`;
  return `<div class="card p-4">
    <div class="flex items-start justify-between gap-2">
      <div class="min-w-0">
        <p class="font-bold text-navy-900">${esc(f.title)}</p>
        ${state.user.role === 'warden' ? `<p class="mt-0.5 text-xs text-slate-500">${esc(f.student?.name || 'Unknown')} · ${esc(f.student?.studentId || '')}</p>` : ''}
      </div>
      ${statusBadge(f.status)}
    </div>
    <div class="mt-3 flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2.5">
      <div><span class="text-[10px] text-slate-400">Due ${formatDate(f.dueDate)}</span>${f.transactionId ? `<p class="text-[10px] text-slate-400">Txn: ${esc(f.transactionId)}</p>` : ''}</div>
      <b class="text-base font-black text-navy-950">${money(f.amount)}</b>
    </div>
    <div class="mt-3">${actionBtn}</div>
  </div>`;
}

function feeRow(f) {
  return `<tr>${state.user.role === 'warden' ? `<td class="table-cell"><div class="flex items-center gap-2"><div class="avatar avatar-sm">${initials(f.student?.name)}</div><div><p class="font-bold text-navy-900">${esc(f.student?.name || 'Unknown')}</p><p class="text-[10px] text-slate-400">${esc(f.student?.studentId || '')}</p></div></div></td>` : ''}<td class="table-cell"><p class="font-bold text-navy-900">${esc(f.title)}</p>${f.transactionId ? `<p class="mt-0.5 text-[10px] text-slate-400">Txn: ${esc(f.transactionId)}</p>` : ''}</td><td class="table-cell"><p class="text-xs ${f.status === 'Overdue' ? 'font-bold text-red-600' : ''}">${formatDate(f.dueDate)}</p>${f.paidAt ? `<p class="text-[10px] text-slate-400">Paid ${formatDate(f.paidAt)}</p>` : ''}</td><td class="table-cell"><b class="text-sm text-navy-950">${money(f.amount)}</b></td><td class="table-cell">${statusBadge(f.status)}</td><td class="table-cell text-right">${state.user.role === 'student' && f.status !== 'Paid' ? `<button class="btn-brand py-1.5" data-action="pay-fee" data-id="${f._id}">${icon('wallet', 15)} Pay now</button>` : state.user.role === 'student' ? `<button class="btn-secondary py-1.5" data-action="view-receipt" data-id="${f._id}">${icon('receipt', 15)} Receipt</button>` : `<button class="action-btn ml-auto" data-action="update-fee" data-id="${f._id}">${icon('edit', 17)}</button>`}</td></tr>`;
}

async function renderComplaints(skipFetch = false) {
  if (!skipFetch) state.data.complaints = (await api('/api/complaints')).complaints;
  const status = state.filters.status || 'All'; const items = state.data.complaints.filter(x => status === 'All' || x.status === status);
  const action = state.user.role === 'student' ? `<button class="btn-brand" data-action="raise-complaint">${icon('plus', 17)} Raise complaint</button>` : `<button class="btn-secondary" data-action="download-report" data-type="complaints">${icon('download', 17)} Export Excel</button>`;
  $('#appContent').innerHTML = `${pageHeader('Service desk', 'Complaints', state.user.role === 'warden' ? 'Resolve resident issues and keep service levels visible.' : 'Report maintenance issues and follow their progress.', action)}<div class="mb-5 flex flex-wrap gap-2">${['All', 'Open', 'In Progress', 'Resolved'].map(x => `<button class="filter-pill ${status === x ? 'active' : ''}" data-filter-status="${x}">${x} (${state.data.complaints.filter(i => x === 'All' || i.status === x).length})</button>`).join('')}</div><div class="grid gap-4 ${state.user.role === 'warden' ? 'xl:grid-cols-2' : ''}">${items.length ? items.map(complaintCard).join('') : `<div class="card ${state.user.role === 'warden' ? 'xl:col-span-2' : ''}">${emptyState('wrench', 'No complaints found', 'No service requests match this status.', state.user.role === 'student' ? `<button class="btn-brand mt-4" data-action="raise-complaint">Raise complaint</button>` : '')}</div>`}</div>`;
}

function complaintCard(c) {
  return `<div class="card p-5"><div class="flex items-start gap-4"><div class="flex h-11 w-11 flex-none items-center justify-center rounded-xl ${c.priority === 'High' ? 'bg-red-50 text-red-600' : c.priority === 'Medium' ? 'bg-amber-50 text-amber-600' : 'bg-slate-100 text-slate-500'}">${icon('wrench', 19)}</div><div class="min-w-0 flex-1"><div class="flex flex-wrap items-center gap-2"><span class="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">${esc(c.category)}</span>${priorityBadge(c.priority)}</div><h3 class="mt-1 text-sm font-extrabold text-navy-950">${esc(c.subject)}</h3><p class="mt-2 line-clamp-2 text-xs leading-5 text-slate-500">${esc(c.description)}</p><div class="mt-3 flex flex-wrap items-center gap-2">${statusBadge(c.status)}<span class="text-[10px] text-slate-400">${relative(c.createdAt)}</span>${state.user.role === 'warden' ? `<span class="text-[10px] text-slate-400">· ${esc(c.student?.name || 'Unknown')} ${c.student?.room ? `(${esc(c.student.room.number)})` : ''}</span>` : ''}</div>${c.resolution ? `<div class="mt-3 rounded-xl bg-emerald-50 p-3 text-[11px] leading-5 text-emerald-800"><b>Update:</b> ${esc(c.resolution)}</div>` : ''}</div>${state.user.role === 'warden' ? `<button class="action-btn" data-action="update-complaint" data-id="${c._id}">${icon('edit', 17)}</button>` : ''}</div></div>`;
}

function filterVisitorsList(all) {
  const status = state.filters.status || 'All';
  const search = normalizeQuery(state.filters.search || '');
  return all.filter((x) => {
    const matchesStatus = status === 'All' || x.status === status;
    let matchesSearch = !search;
    if (search === 'check in' || search === 'checked in' || search === 'checkin') matchesSearch = x.status === 'Checked In';
    else if (search === 'check out' || search === 'checked out' || search === 'checkout') matchesSearch = x.status === 'Checked Out';
    else if (['pending', 'approved', 'rejected'].includes(search)) matchesSearch = (x.status || '').toLowerCase() === search;
    else if (search) matchesSearch = matchesText(`${x.visitorName} ${x.relation} ${x.phone || ''} ${x.purpose || ''} ${x.status} ${x.student?.name || ''} ${x.student?.studentId || ''}`, search);
    return matchesStatus && matchesSearch;
  });
}

function renderVisitorsResultsHtml(items) {
  return items.length ? `<div class="space-y-3 md:hidden">${items.map(visitorMobileCard).join('')}</div><div class="card hidden overflow-hidden md:block"><div class="table-wrap"><table class="data-table"><thead><tr><th class="table-cell">Visitor</th>${state.user.role === 'warden' ? '<th class="table-cell">Visiting</th>' : ''}<th class="table-cell">Schedule</th><th class="table-cell">Purpose</th><th class="table-cell">Status</th>${state.user.role === 'warden' ? '<th class="table-cell text-right">Gate action</th>' : ''}</tr></thead><tbody>${items.map(visitorRow).join('')}</tbody></table></div></div>` : `<div class="card overflow-hidden">${emptyState('visitor', 'No visitors found', 'Visitor passes matching this filter will appear here.')}</div>`;
}

async function renderVisitors(skipFetch = false) {
  if (!skipFetch) {
    if (state.user.role === 'warden') {
      const [visData, studentData] = await Promise.all([
        api('/api/visitors'),
        state.data.students ? Promise.resolve({ students: state.data.students }) : api('/api/students')
      ]);
      state.data.visitors = visData.visitors;
      state.data.students = studentData.students;
    } else {
      state.data.visitors = (await api('/api/visitors')).visitors;
    }
  }
  const all = state.data.visitors;
  const status = state.filters.status || 'All';
  const statusCounts = ['All', 'Pending', 'Approved', 'Checked In', 'Checked Out', 'Rejected'];
  const items = filterVisitorsList(all);
  const action = `${state.user.role === 'warden' ? `<button class="btn-secondary" data-action="download-report" data-type="visitors">${icon('download', 17)} Excel</button>` : ''}<button class="btn-brand" data-action="request-visitor">${icon('plus', 17)} ${state.user.role === 'warden' ? 'Add visitor' : 'Request pass'}</button>`;
  $('#appContent').innerHTML = `${pageHeader('Gate register', 'Visitor records', state.user.role === 'warden' ? 'Approve visits and manage live check-ins.' : 'Request entry for a guardian, relative or guest.', action)}
  <div class="card mb-5 flex flex-col gap-3 p-3 xl:flex-row xl:items-center"><div class="input-wrap flex-1 min-w-0"><span>${icon('search', 17)}</span><input id="tableSearch" class="input pl-11" value="${esc(state.filters.search || '')}" placeholder="${state.user.role === 'warden' ? 'Search visitor, student name, relation or status…' : 'Search visitor name, relation, purpose or status…'}"></div><div class="flex flex-wrap gap-2">${statusCounts.map(x => `<button class="filter-pill ${status === x ? 'active' : ''}" data-filter-status="${x}">${x} (${all.filter(i => x === 'All' || i.status === x).length})</button>`).join('')}</div></div>
  <div id="visitorsResults">${renderVisitorsResultsHtml(items)}</div>`;
  $('#tableSearch')?.addEventListener('input', (e) => {
    state.filters.search = e.target.value;
    const box = $('#visitorsResults');
    if (box) box.innerHTML = renderVisitorsResultsHtml(filterVisitorsList(state.data.visitors));
  });
}

function visitorMobileCard(v) {
  let action = '';
  if (state.user.role === 'warden') {
    if (v.status === 'Pending') action = `<button class="btn-secondary flex-1" data-action="visitor-status" data-id="${v._id}" data-status="Rejected">Reject</button><button class="btn-brand flex-1" data-action="visitor-status" data-id="${v._id}" data-status="Approved">Approve</button>`;
    else if (v.status === 'Approved') action = `<button class="btn-brand w-full" data-action="visitor-status" data-id="${v._id}" data-status="Checked In">Check in</button>`;
    else if (v.status === 'Checked In') action = `<button class="btn-secondary w-full" data-action="visitor-status" data-id="${v._id}" data-status="Checked Out">Check out</button>`;
  }
  return `<div class="card p-4">
    <div class="flex items-start justify-between gap-2">
      <div class="flex min-w-0 items-center gap-3"><div class="avatar avatar-sm">${initials(v.visitorName)}</div><div class="min-w-0"><p class="truncate font-bold text-navy-900">${esc(v.visitorName)}</p><p class="truncate text-[11px] text-slate-400">${esc(v.relation)} · ${esc(v.phone)}</p></div></div>
      ${statusBadge(v.status)}
    </div>
    <div class="mt-3 space-y-1.5 rounded-xl bg-slate-50 p-3 text-xs">
      ${state.user.role === 'warden' ? `<p class="text-slate-600">Visiting: <b class="text-navy-900">${esc(v.student?.name || 'Unknown')}</b> (${esc(v.student?.studentId || '')})</p>` : ''}
      <p class="text-slate-600">Schedule: <b class="text-navy-900">${formatDate(v.visitDate)}</b> · ${esc(v.visitTime || '—')}</p>
      <p class="break-words text-slate-600">Purpose: ${esc(v.purpose)}</p>
    </div>
    ${action ? `<div class="mt-3 flex gap-2">${action}</div>` : ''}
  </div>`;
}

function visitorRow(v) {
  let action = '';
  if (state.user.role === 'warden') {
    if (v.status === 'Pending') action = `<button class="btn-secondary py-1.5" data-action="visitor-status" data-id="${v._id}" data-status="Rejected">Reject</button><button class="btn-brand py-1.5" data-action="visitor-status" data-id="${v._id}" data-status="Approved">Approve</button>`;
    else if (v.status === 'Approved') action = `<button class="btn-brand py-1.5" data-action="visitor-status" data-id="${v._id}" data-status="Checked In">Check in</button>`;
    else if (v.status === 'Checked In') action = `<button class="btn-secondary py-1.5" data-action="visitor-status" data-id="${v._id}" data-status="Checked Out">Check out</button>`;
  }
  return `<tr><td class="table-cell"><div class="flex items-center gap-3"><div class="avatar avatar-sm">${initials(v.visitorName)}</div><div><p class="font-bold text-navy-900">${esc(v.visitorName)}</p><p class="text-[10px] text-slate-400">${esc(v.relation)} · ${esc(v.phone)}</p></div></div></td>${state.user.role === 'warden' ? `<td class="table-cell"><p class="font-semibold text-slate-700">${esc(v.student?.name || 'Unknown')}</p><p class="text-[10px] text-slate-400">${esc(v.student?.studentId || '')}</p></td>` : ''}<td class="table-cell"><p class="text-xs font-semibold text-slate-700">${formatDate(v.visitDate)}</p><p class="text-[10px] text-slate-400">${esc(v.visitTime || '—')}</p></td><td class="table-cell"><p class="max-w-52 truncate text-xs">${esc(v.purpose)}</p></td><td class="table-cell">${statusBadge(v.status)}</td>${state.user.role === 'warden' ? `<td class="table-cell"><div class="flex justify-end gap-2">${action || '<span class="text-[10px] text-slate-400">No action</span>'}</div></td>` : ''}</tr>`;
}

function renderReports() {
  const reports = [['students', 'users', 'Student register', 'Profiles, room, course and guardian details'], ['rooms', 'bed', 'Room occupancy', 'Capacity, availability and bed utilization'], ['fees', 'wallet', 'Fee collection', 'Amounts, status, due dates and transactions'], ['leaves', 'calendar', 'Leave register', 'Travel dates, reasons and decisions'], ['complaints', 'wrench', 'Complaint log', 'Categories, priorities, status and resolutions'], ['visitors', 'visitor', 'Visitor register', 'Guest identity, schedule and gate status']];
  $('#appContent').innerHTML = `${pageHeader('Warden only', 'Reports & exports', 'Download formatted Excel workbooks for records and submission.')}<div class="mb-5 flex items-start gap-3 rounded-2xl border border-brand-100 bg-brand-50 p-4 text-brand-800"><div class="mt-0.5">${icon('shield', 20)}</div><div><p class="text-xs font-extrabold">Protected administrative feature</p><p class="mt-1 text-[11px] leading-5">All reports are generated securely on demand. Student accounts cannot access these endpoints.</p></div></div><div class="grid gap-4 md:grid-cols-2 xl:grid-cols-3">${reports.map(r => `<div class="card report-card p-5"><div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">${icon(r[1], 21)}</div><h3 class="mt-5 text-base font-black text-navy-950">${r[2]}</h3><p class="mt-1 min-h-10 text-xs leading-5 text-slate-500">${r[3]}</p><div class="mt-5 flex items-center justify-between border-t border-slate-100 pt-4"><span class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Excel .xlsx</span><button class="btn-secondary py-1.5" data-action="download-report" data-type="${r[0]}">${icon('download', 15)} Download</button></div></div>`).join('')}</div>`;
}

function renderProfile() {
  const u = state.user;
  $('#appContent').innerHTML = `${pageHeader('Account', 'Profile & security', 'Keep your contact information and credentials up to date.')}<div class="grid gap-5 xl:grid-cols-[1fr_360px]"><div class="card"><div class="border-b border-slate-100 p-5 sm:p-6"><h3 class="section-title">Personal information</h3><p class="mt-1 text-xs text-slate-500">Fields you can update from this portal.</p></div><form data-form="profile" class="p-5 sm:p-6"><div class="grid gap-4 sm:grid-cols-2">${field('Full name', 'name', { value: u.name })}${field('Email address', 'email', { type: 'email', value: u.email, readonly: true })}${field('Phone number', 'phone', { value: u.phone || '', placeholder: '+91 98765 43210' })}${u.role === 'student' ? `${field('Student ID', 'studentId', { value: u.studentId || '', readonly: true })}${field('Gender', 'gender', { value: u.gender || '—', readonly: true })}${field('Program', 'programLevel', { value: u.programLevel || 'UG', readonly: true })}${field('Course', 'course', { value: u.course || '', readonly: true })}${field('Year', 'year', { value: u.year || '', readonly: true })}${field('Guardian name', 'guardianName', { value: u.guardianName || '' })}${field('Guardian phone', 'guardianPhone', { value: u.guardianPhone || '' })}<div class="sm:col-span-2">${textArea('Home address', 'address', u.address || '', 'Full postal address', false)}</div>` : ''}</div><div class="mt-6 flex justify-end"><button class="btn-brand" type="submit" data-submit-button>${icon('check', 16)} Save changes</button></div></form></div><div class="space-y-5"><div class="card p-5"><div class="flex items-center gap-4"><div class="avatar h-16 w-16 rounded-2xl text-lg">${initials(u.name)}</div><div><h3 class="text-base font-black text-navy-950">${esc(u.name)}</h3><p class="mt-1 text-xs text-slate-500">${u.role === 'warden' ? 'Chief Warden' : esc(u.studentId)}</p><div class="mt-2">${statusBadge('Active')}</div></div></div></div><div class="card p-5"><div class="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">${icon('lock', 19)}</div><h3 class="mt-4 text-sm font-black text-navy-950">Password & security</h3><p class="mt-1 text-xs leading-5 text-slate-500">Use at least 8 characters and never share your password.</p><button class="btn-secondary mt-4 w-full" data-action="change-password">Change password</button></div><div class="card border-emerald-100 bg-emerald-50 p-5"><div class="flex items-center gap-2 text-emerald-700">${icon('shield', 18)}<b class="text-xs">Secure session active</b></div><p class="mt-2 text-[11px] leading-5 text-emerald-700/80">Your session is protected with an HttpOnly authentication cookie and automatically expires.</p></div></div></div>`;
}

const normalizeQuery = (q = '') => String(q || '').toLowerCase().replace(/[-_\s]+/g, ' ').trim();
const matchesText = (haystack, query) => {
  if (!query) return true;
  const normHaystack = normalizeQuery(haystack);
  const compactHaystack = normHaystack.replace(/[\s.]+/g, '');
  const compactQuery = query.replace(/[\s.]+/g, '');
  return normHaystack.includes(query) || (compactQuery.length > 0 && compactHaystack.includes(compactQuery));
};
const STATUS_SEARCH_WORDS = new Set([
  'pending', 'approved', 'rejected', 'paid', 'overdue',
  'active', 'inactive', 'available', 'occupied', 'maintenance',
  'check', 'check in', 'checked in', 'checkin', 'check out', 'checked out', 'checkout',
  'open', 'in progress', 'resolved', 'ug', 'pg', 'male', 'female'
]);

function renderFilter() {
  if (state.view === 'rooms') renderRooms(true); else if (state.view === 'students') renderStudents(true); else if (state.view === 'leaves') renderLeaves(true); else if (state.view === 'fees') renderFees(true); else if (state.view === 'complaints') renderComplaints(true); else if (state.view === 'visitors') renderVisitors(true);
}

function openRoomForm(room = null) {
  modal({ title: room ? 'Edit room' : 'Add a new room', subtitle: room ? 'Update inventory and maintenance status.' : 'Create a separate male or female room in the hostel inventory.', body: `<form data-form="room" data-id="${room ? room._id : ''}"><div class="grid gap-4 sm:grid-cols-2">${field('Room number', 'number', { value: room?.number || '', placeholder: 'A-101' })}${field('Block', 'block', { value: room?.block || '', placeholder: 'A Block' })}${selectField('Room gender', 'gender', [['Male', 'Male students'], ['Female', 'Female students']], room?.gender || 'Male')}${field('Floor', 'floor', { type: 'number', value: room?.floor || 1, min: 0, max: 20 })}${selectField('Room type', 'type', ['Single', 'Double', 'Triple', 'Four Sharing'], room?.type || 'Double')}${field('Bed capacity', 'capacity', { type: 'number', value: room?.capacity || 2, min: 1, max: 8 })}${selectField('Status', 'status', ['Available', 'Occupied', 'Maintenance'], room?.status || 'Available')}${field('Amenities (comma separated)', 'amenities', { value: (room?.amenities || []).join(', '), placeholder: 'Wi-Fi, Study table, Attached bath', required: false })}</div><div class="modal-footer modal-form-footer">${modalButtons(room ? 'Save changes' : 'Create room')}</div></form>` });
}

function openRoomDetails(room) {
  modal({ title: `Room ${room.number}`, subtitle: `${room.block} · Floor ${room.floor} · ${room.type} · ${room.gender || 'Unassigned'} wing`, size: 'modal-lg', body: `<div class="grid gap-5 sm:grid-cols-[200px_1fr]"><div class="flex min-h-36 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-50 to-sky-50 text-brand-700">${icon('building', 72)}</div><div class="min-w-0"><div class="flex flex-wrap gap-2">${statusBadge(room.status)}${genderBadge(room.gender)}<span class="badge bg-slate-100 text-slate-600">${room.occupiedBeds}/${room.capacity} beds</span></div><h4 class="mt-5 text-xs font-extrabold uppercase tracking-wider text-slate-400">Amenities</h4><div class="mt-2 flex flex-wrap gap-2">${room.amenities.map(a => `<span class="rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-semibold">${esc(a)}</span>`).join('') || '—'}</div></div></div><div class="mt-6"><div class="flex flex-wrap items-center justify-between gap-2"><h4 class="text-sm font-black text-navy-950">Current occupants</h4><button class="btn-secondary py-1.5" data-action="allocate-room" data-id="${room._id}">${icon('plus', 15)} Allocate</button></div><div class="mt-3 space-y-2">${room.occupants.length ? room.occupants.map(o => `<div class="flex flex-wrap items-center gap-3 rounded-xl border border-slate-100 p-3"><div class="avatar avatar-sm">${initials(o.name)}</div><div class="min-w-0 flex-1"><p class="truncate text-xs font-bold text-navy-900">${esc(o.name)}</p><p class="truncate text-[10px] text-slate-400">${esc(o.studentId)} · ${esc(o.gender || '')} · ${esc(o.course || '')}</p></div><button class="btn-danger py-1.5" data-action="remove-allocation" data-room="${room._id}" data-id="${o._id}">Remove</button></div>`).join('') : `<div class="rounded-xl bg-slate-50 p-4 text-center text-xs text-slate-400">No occupants assigned</div>`}</div></div>` });
}

function openAllocation(room) {
  const students = state.data.students || [];
  const roomGender = room.gender || '';
  const options = students.filter(s => s.active && (!roomGender || s.gender === roomGender) && String(s.roomId || '') !== String(room._id)).map(s => [s._id, `${s.name} · ${s.studentId}${s.room ? ` (currently ${s.room.number})` : ' (unallocated)'}`]);
  modal({ title: `Allocate room ${room.number}`, subtitle: `${roomGender ? `${roomGender} room · ` : ''}${room.vacantBeds} vacant bed${room.vacantBeds === 1 ? '' : 's'} available.`, body: options.length ? `<form data-form="allocation" data-id="${room._id}">${roomGender ? `<div class="mb-4 rounded-xl bg-sky-50 p-3 text-[11px] font-semibold text-sky-800">Only ${esc(roomGender.toLowerCase())} students are shown for this ${esc(roomGender.toLowerCase())} room.</div>` : ''}${selectField('Select student', 'studentId', options)}<div class="mt-4 rounded-xl bg-amber-50 p-3 text-[11px] leading-5 text-amber-800">If the selected student already has a room, they will be moved to ${esc(room.number)}.</div><div class="modal-footer modal-form-footer">${modalButtons('Allocate room')}</div></form>` : emptyState('users', 'No eligible students', roomGender ? `No active ${roomGender.toLowerCase()} students are available for this room.` : 'All active students are already assigned to this room.') });
}

function openStudentForm(student = null) {
  modal({ title: student ? 'Edit student' : 'Register a student', subtitle: student ? 'Update resident and guardian details.' : 'A student account will be created automatically.', size: 'modal-lg', body: `<form data-form="student" data-id="${student ? student._id : ''}"><div class="grid gap-4 sm:grid-cols-2">${field('Full name', 'name', { value: student?.name || '' })}${field('Student ID', 'studentId', { value: student?.studentId || '', placeholder: 'SH2026012' })}${selectField('Gender', 'gender', ['Male', 'Female'], student?.gender || 'Male')}${selectField('Program level', 'programLevel', [['UG', 'UG (Undergraduate)'], ['PG', 'PG (Postgraduate)']], student?.programLevel || 'UG')}${field('Email', 'email', { type: 'email', value: student?.email || '', placeholder: 'student@smartstay.edu' })}${field('Phone', 'phone', { value: student?.phone || '' })}${field('Course', 'course', { value: student?.course || '' })}${selectField('Year', 'year', ['1st Year', '2nd Year', '3rd Year', '4th Year', '5th Year'], student?.year || '1st Year')}${field('Guardian name', 'guardianName', { value: student?.guardianName || '', required: false })}${field('Guardian phone', 'guardianPhone', { value: student?.guardianPhone || '', required: false })}${!student ? field('Temporary password', 'password', { value: 'Student@123', min: 8 }) : ''}<div class="sm:col-span-2">${textArea('Address', 'address', student?.address || '', 'Home address', false)}</div></div><div class="modal-footer modal-form-footer">${modalButtons(student ? 'Save changes' : 'Create student account')}</div></form>` });
}

function openStudentDetails(s) {
  modal({ title: s.name, subtitle: `${s.studentId} · ${s.year}`, body: `<div class="flex items-center gap-4 rounded-2xl bg-slate-50 p-4"><div class="avatar h-14 w-14 rounded-2xl text-base">${initials(s.name)}</div><div class="min-w-0"><p class="truncate text-sm font-black text-navy-950">${esc(s.course || '—')}</p><div class="mt-1 flex flex-wrap gap-2">${statusBadge(s.active ? 'Active' : 'Inactive')}${genderBadge(s.gender)}${programBadge(s.programLevel)}</div></div></div><div class="mt-5 grid grid-cols-2 gap-4 text-xs"><div class="min-w-0"><span class="text-slate-400">Email</span><b class="mt-1 block break-all text-navy-900">${esc(s.email)}</b></div><div class="min-w-0"><span class="text-slate-400">Phone</span><b class="mt-1 block text-navy-900">${esc(s.phone || '—')}</b></div><div class="min-w-0"><span class="text-slate-400">Gender</span><b class="mt-1 block text-navy-900">${esc(s.gender || '—')}</b></div><div class="min-w-0"><span class="text-slate-400">Program</span><b class="mt-1 block text-navy-900">${esc(s.programLevel || 'UG')}</b></div><div class="min-w-0"><span class="text-slate-400">Room</span><b class="mt-1 block text-navy-900">${esc(s.room?.number || 'Not allocated')}</b></div><div class="min-w-0"><span class="text-slate-400">Guardian</span><b class="mt-1 block text-navy-900">${esc(s.guardianName || '—')}</b><small class="text-slate-400">${esc(s.guardianPhone || '')}</small></div><div class="col-span-2 min-w-0"><span class="text-slate-400">Address</span><b class="mt-1 block break-words text-navy-900">${esc(s.address || '—')}</b></div></div>` });
}

function openLeaveRequest() {
  modal({ title: 'Request hostel leave', subtitle: 'Complete all travel and emergency details.', body: `<form data-form="leave"><div class="grid gap-4 sm:grid-cols-2">${field('Departure date', 'fromDate', { type: 'date', value: todayInput(1), min: todayInput(0) })}${field('Return date', 'toDate', { type: 'date', value: todayInput(2), min: todayInput(0) })}${field('Destination', 'destination', { placeholder: 'City / hometown' })}${field('Emergency contact', 'emergencyContact', { value: state.user.guardianPhone || state.user.phone || '' })}</div><div class="mt-4">${textArea('Reason for leave', 'reason', '', 'Explain why you need leave')}</div><div class="modal-footer modal-form-footer">${modalButtons('Submit request')}</div></form>` });
}

function openLeaveDecision(leave, decision) {
  modal({ title: `${decision} leave request`, subtitle: `${leave.student?.name} · ${formatDate(leave.fromDate)} to ${formatDate(leave.toDate)}`, body: `<form data-form="leave-decision" data-id="${leave._id}" data-decision="${decision}">${textArea('Warden note', 'wardenNote', '', decision === 'Approved' ? 'Optional travel instructions' : 'Reason for rejection', decision === 'Rejected')}<div class="modal-footer modal-form-footer">${modalButtons(decision, decision === 'Rejected')}</div></form>`, size: 'modal-sm' });
}

function openFeeForm(studentId = '') {
  const students = (state.data.students || []).filter(s => s.active).map(s => [s._id, `${s.name} · ${s.studentId}`]);
  modal({ title: 'Assign a new fee', subtitle: 'Create a charge for a student account.', body: `<form data-form="fee">${selectField('Student', 'studentId', students, studentId)}<div class="mt-4">${field('Fee description', 'title', { placeholder: 'Hostel Fee — Semester 1' })}</div><div class="mt-4 grid gap-4 sm:grid-cols-2">${field('Amount (₹)', 'amount', { type: 'number', min: 1, placeholder: '40000' })}${field('Due date', 'dueDate', { type: 'date', value: todayInput(14), min: todayInput(0) })}</div><div class="modal-footer modal-form-footer">${modalButtons('Assign fee')}</div></form>` });
}

function openFeeStatus(fee) {
  modal({ title: 'Update fee status', subtitle: `${fee.student?.name} · ${fee.title}`, size: 'modal-sm', body: `<form data-form="fee-status" data-id="${fee._id}">${selectField('Payment status', 'status', ['Pending', 'Paid', 'Overdue'], fee.status)}<div class="mt-4">${field('Transaction / reference ID', 'transactionId', { value: fee.transactionId || '', required: false })}</div><div class="modal-footer modal-form-footer">${modalButtons('Update status')}</div></form>` });
}

function openComplaintForm() {
  modal({ title: 'Raise a complaint', subtitle: 'Give enough detail for the maintenance team.', body: `<form data-form="complaint"><div class="grid gap-4 sm:grid-cols-2">${selectField('Category', 'category', ['Electrical', 'Plumbing', 'Internet', 'Furniture', 'Housekeeping', 'Security', 'Other'], 'Electrical')}${selectField('Priority', 'priority', ['Low', 'Medium', 'High'], 'Medium')}</div><div class="mt-4">${field('Subject', 'subject', { placeholder: 'Short description of the issue' })}</div><div class="mt-4">${textArea('Details', 'description', '', 'Where is the issue and what is happening?')}</div><div class="modal-footer modal-form-footer">${modalButtons('Submit complaint')}</div></form>` });
}

function openComplaintUpdate(c) {
  modal({ title: 'Update complaint', subtitle: `${c.student?.name || ''} · ${c.subject}`, body: `<form data-form="complaint-status" data-id="${c._id}">${selectField('Status', 'status', ['Open', 'In Progress', 'Resolved'], c.status)}<div class="mt-4">${textArea('Resolution / update', 'resolution', c.resolution || '', 'Work completed or next action', false)}</div><div class="modal-footer modal-form-footer">${modalButtons('Save update')}</div></form>` });
}

function openVisitorForm() {
  const studentSelect = state.user.role === 'warden' ? `<div class="mb-4">${selectField('Student to visit', 'studentId', (state.data.students || []).filter(s => s.active).map(s => [s._id, `${s.name} · ${s.studentId}`]))}</div>` : '';
  modal({ title: state.user.role === 'warden' ? 'Add visitor record' : 'Request a visitor pass', subtitle: 'Visitors must carry a valid identity document.', body: `<form data-form="visitor">${studentSelect}<div class="grid gap-4 sm:grid-cols-2">${field('Visitor name', 'visitorName')}${field('Relation', 'relation', { placeholder: 'Father / Mother / Friend' })}${field('Phone number', 'phone')}${field('Visit date', 'visitDate', { type: 'date', value: todayInput(1), min: todayInput(0) })}${field('Visit time', 'visitTime', { type: 'time', value: '10:00' })}${field('Purpose', 'purpose', { placeholder: 'Purpose of visit' })}</div><div class="modal-footer modal-form-footer">${modalButtons(state.user.role === 'warden' ? 'Add record' : 'Request pass')}</div></form>` });
}

function openPasswordForm() {
  modal({ title: 'Change password', subtitle: 'Choose a strong password with at least 8 characters.', size: 'modal-sm', body: `<form data-form="password">${field('Current password', 'currentPassword', { type: 'password' })}<div class="mt-4">${field('New password', 'newPassword', { type: 'password', min: 8 })}</div><div class="mt-4">${field('Confirm new password', 'confirmPassword', { type: 'password', min: 8 })}</div><div class="modal-footer modal-form-footer">${modalButtons('Change password')}</div></form>` });
}

function showReceipt(fee) {
  modal({ title: 'Payment receipt', subtitle: 'Smart Campus System digital payment record', size: 'modal-sm', body: `<div class="text-center"><div class="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">${icon('check', 25)}</div><h3 class="mt-4 text-lg font-black text-navy-950">Payment successful</h3><p class="mt-1 text-xs text-slate-500">${esc(fee.title)}</p></div><div class="mt-6 space-y-3 rounded-2xl bg-slate-50 p-4 text-xs"><div class="flex justify-between"><span class="text-slate-500">Amount</span><b class="text-navy-950">${money(fee.amount)}</b></div><div class="flex justify-between"><span class="text-slate-500">Paid on</span><b class="text-navy-950">${formatDate(fee.paidAt)}</b></div><div class="flex justify-between gap-4"><span class="text-slate-500">Transaction ID</span><b class="break-all text-right text-navy-950">${esc(fee.transactionId || '—')}</b></div></div><button class="btn-secondary mt-5 w-full" data-action="copy-transaction" data-value="${esc(fee.transactionId || '')}">${icon('copy', 16)} Copy transaction ID</button>` });
}

async function submitForm(form) {
  const type = form.dataset.form; const data = formPayload(form); const button = $('[data-submit-button]', form); const original = button?.innerHTML;
  if (button) { button.disabled = true; button.innerHTML = `<span class="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"></span> Please wait` }
  try {
    let result;
    if (type === 'room') { result = await api(`/api/rooms${form.dataset.id ? `/${form.dataset.id}` : ''}`, { method: form.dataset.id ? 'PUT' : 'POST', body: JSON.stringify(data) }); }
    else if (type === 'allocation') { result = await api(`/api/rooms/${form.dataset.id}/allocate`, { method: 'POST', body: JSON.stringify(data) }); }
    else if (type === 'student') { result = await api(`/api/students${form.dataset.id ? `/${form.dataset.id}` : ''}`, { method: form.dataset.id ? 'PUT' : 'POST', body: JSON.stringify(data) }); }
    else if (type === 'leave') { result = await api('/api/leaves', { method: 'POST', body: JSON.stringify(data) }); }
    else if (type === 'leave-decision') { result = await api(`/api/leaves/${form.dataset.id}/status`, { method: 'PATCH', body: JSON.stringify({ ...data, status: form.dataset.decision }) }); }
    else if (type === 'fee') { result = await api('/api/fees', { method: 'POST', body: JSON.stringify(data) }); }
    else if (type === 'fee-status') { result = await api(`/api/fees/${form.dataset.id}/status`, { method: 'PATCH', body: JSON.stringify(data) }); }
    else if (type === 'complaint') { result = await api('/api/complaints', { method: 'POST', body: JSON.stringify(data) }); }
    else if (type === 'complaint-status') { result = await api(`/api/complaints/${form.dataset.id}/status`, { method: 'PATCH', body: JSON.stringify(data) }); }
    else if (type === 'visitor') { result = await api('/api/visitors', { method: 'POST', body: JSON.stringify(data) }); }
    else if (type === 'profile') { result = await api('/api/profile', { method: 'PUT', body: JSON.stringify(data) }); state.user = { ...state.user, ...result.user }; setupApp(); }
    else if (type === 'password') { if (data.newPassword !== data.confirmPassword) throw new Error('New passwords do not match.'); result = await api('/api/profile/password', { method: 'PUT', body: JSON.stringify(data) }); }
    toast(result.message); closeModal();
    if (type === 'profile') renderProfile(); else if (type === 'password') { } else { notifyPortalSync(type); await navigate(state.view, { fresh: true }); }
  } catch (error) { toast(error.message, 'error'); if (button) { button.disabled = false; button.innerHTML = original; } }
}

async function handleAction(action, element, clickTarget) {
  const idValue = element.dataset.id;
  try {
    if (action === 'open-sidebar') openSidebar();
    else if (action === 'close-sidebar') closeSidebar();
    else if (action === 'close-modal') closeModal();
    else if (action === 'modal-backdrop' && element === clickTarget) closeModal();
    else if (action === 'logout') await logout();
    else if (action === 'profile') navigate('profile');
    else if (action === 'notifications') { toast(state.user.role === 'warden' ? 'Pending leave and complaint items are highlighted on your overview.' : 'New approval and payment updates appear on your dashboard.', 'info'); $('#notificationDot').classList.add('hidden'); }
    else if (action === 'add-room') openRoomForm();
    else if (action === 'edit-room') openRoomForm(state.data.rooms.find(x => String(x._id) === idValue));
    else if (action === 'room-details') openRoomDetails(state.data.rooms.find(x => String(x._id) === idValue));
    else if (action === 'allocate-room') { const room = state.data.rooms.find(x => String(x._id) === idValue); if (room.status === 'Maintenance') return toast('Finish maintenance before allocating this room.', 'error'); if (room.vacantBeds < 1) return toast('This room has no vacant beds.', 'error'); openAllocation(room); }
    else if (action === 'delete-room') { const room = state.data.rooms.find(x => String(x._id) === idValue); if (await confirmAction({ title: 'Delete this room?', message: `Room ${room.number} will be permanently removed from inventory.`, confirmText: 'Delete room', danger: true })) { const r = await api(`/api/rooms/${idValue}`, { method: 'DELETE' }); toast(r.message); notifyPortalSync('rooms'); navigate('rooms', { fresh: true }); } }
    else if (action === 'remove-allocation') { if (await confirmAction({ title: 'Remove room allocation?', message: 'The student will become unallocated until a new room is assigned.', confirmText: 'Remove', danger: true })) { const r = await api(`/api/rooms/${element.dataset.room}/allocate/${idValue}`, { method: 'DELETE' }); toast(r.message); closeModal(); notifyPortalSync('rooms'); navigate('rooms', { fresh: true }); } }
    else if (action === 'add-student') openStudentForm();
    else if (action === 'edit-student') openStudentForm(state.data.students.find(x => String(x._id) === idValue));
    else if (action === 'view-student') openStudentDetails(state.data.students.find(x => String(x._id) === idValue));
    else if (action === 'view-overview-student') { const s = (state.data.overviewStudents || []).find(x => String(x._id) === idValue); if (s) openStudentDetails(s); }
    else if (action === 'toggle-student') { const s = state.data.students.find(x => String(x._id) === idValue); if (await confirmAction({ title: `${s.active ? 'Deactivate' : 'Activate'} account?`, message: `${s.name} will ${s.active ? 'lose access to the student portal' : 'regain portal access'}.`, confirmText: s.active ? 'Deactivate' : 'Activate', danger: s.active })) { const r = await api(`/api/students/${idValue}/status`, { method: 'PATCH', body: JSON.stringify({ active: !s.active }) }); toast(r.message); notifyPortalSync('students'); navigate('students', { fresh: true }); } }
    else if (action === 'request-leave') openLeaveRequest();
    else if (action === 'decide-leave') openLeaveDecision(state.data.leaves.find(x => String(x._id) === idValue), element.dataset.decision);
    else if (action === 'cancel-leave') { if (await confirmAction({ title: 'Cancel leave request?', message: 'This pending application will be removed.', confirmText: 'Cancel request', danger: true })) { const r = await api(`/api/leaves/${idValue}`, { method: 'DELETE' }); toast(r.message); notifyPortalSync('leaves'); navigate('leaves', { fresh: true }); } }
    else if (action === 'assign-fee') openFeeForm(element.dataset.student || '');
    else if (action === 'update-fee') openFeeStatus(state.data.fees.find(x => String(x._id) === idValue));
    else if (action === 'pay-fee') { const f = state.data.fees.find(x => String(x._id) === idValue); if (await confirmAction({ title: `Pay ${money(f.amount)}?`, message: `This demo records payment for “${f.title}” and generates a transaction ID. No real money is charged.`, confirmText: 'Confirm payment' })) { const r = await api(`/api/fees/${idValue}/pay`, { method: 'PATCH', body: '{}' }); toast(r.message); notifyPortalSync('fees'); navigate('fees', { fresh: true }); } }
    else if (action === 'view-receipt') showReceipt(state.data.fees.find(x => String(x._id) === idValue));
    else if (action === 'raise-complaint') openComplaintForm();
    else if (action === 'update-complaint') openComplaintUpdate(state.data.complaints.find(x => String(x._id) === idValue));
    else if (action === 'request-visitor') openVisitorForm();
    else if (action === 'visitor-status') { const r = await api(`/api/visitors/${idValue}/status`, { method: 'PATCH', body: JSON.stringify({ status: element.dataset.status }) }); toast(r.message); notifyPortalSync('visitors'); navigate('visitors', { fresh: true }); }
    else if (action === 'download-report') {
      const type = element.dataset.type;
      toast(`Preparing ${type} workbook…`, 'info');
      const token = getTabToken();
      const res = await fetch(`/api/reports/${type}`, { credentials: 'same-origin', headers: token ? { Authorization: `Bearer ${token}` } : {} });
      if (!res.ok) { let msg = 'Unable to download report.'; try { msg = (await res.json()).message || msg; } catch (_) { } throw new Error(msg); }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `smartstay-${type}-${new Date().toISOString().slice(0, 10)}.xlsx`;
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
    else if (action === 'change-password') openPasswordForm();
    else if (action === 'copy-transaction') { await navigator.clipboard.writeText(element.dataset.value); toast('Transaction ID copied.'); }
    else if (action === 'toggle-password') { const input = $('#loginPassword'); input.type = input.type === 'password' ? 'text' : 'password'; element.innerHTML = icon(input.type === 'password' ? 'eye' : 'eye-off'); }
    else if (action === 'use-demo') fillDemo();
    else if (action === 'forgot-password') modal({ title: 'Password assistance', subtitle: 'Demo recovery information', size: 'modal-sm', body: `<div class="flex gap-3 rounded-xl bg-sky-50 p-4 text-sky-800"><div>${icon('info', 19)}</div><p class="text-xs leading-5">For this mini project, use the demo credentials shown below the login form. In production, connect this action to an email OTP or administrator-assisted reset flow.</p></div>` });
  } catch (error) { toast(error.message, 'error'); }
}

function openSidebar() {
  const sidebar = $('#sidebar');
  const overlay = $('#sidebarOverlay');
  if (sidebar) sidebar.classList.add('open');
  if (overlay) overlay.classList.add('open');
  document.body.classList.add('overflow-hidden', 'lg:overflow-auto');
}
function closeSidebar() {
  const sidebar = $('#sidebar');
  const overlay = $('#sidebarOverlay');
  if (sidebar) sidebar.classList.remove('open');
  if (overlay) overlay.classList.remove('open');
  document.body.classList.remove('overflow-hidden', 'lg:overflow-auto');
}

function fillDemo() {
  const role = state.loginRole; $('#loginEmail').value = role === 'warden' ? 'warden@smartstay.edu' : 'dhanush@smartstay.edu'; $('#loginPassword').value = role === 'warden' ? 'Warden@123' : 'Student@123'; $('#loginPassword').focus();
}

function selectLoginRole(role) {
  state.loginRole = role; $('#loginRole').value = role;
  $$('[data-login-role]').forEach(b => b.classList.toggle('active', b.dataset.loginRole === role));
  $('#demoTitle').textContent = role === 'warden' ? 'Warden demo' : 'Student demo';
  $('#demoEmail').textContent = role === 'warden' ? 'warden@smartstay.edu · Warden@123' : 'dhanush@smartstay.edu · Student@123';
}

async function login(event) {
  event.preventDefault(); const button = $('#loginButton'); const original = button.innerHTML; button.disabled = true; button.innerHTML = `<span class="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></span> Signing in…`;
  try {
    const email = $('#loginEmail').value.trim(); const result = await api('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, password: $('#loginPassword').value, role: state.loginRole }) });
    if ($('#rememberEmail').checked) localStorage.setItem('smartstay_email', email); else localStorage.removeItem('smartstay_email');
    if (result.token) setTabToken(result.token);
    state.user = result.user; state.view = 'overview'; showApp(); toast(`Welcome back, ${state.user.name.split(' ')[0]}.`); await navigate('overview');
  } catch (error) { toast(error.message, 'error'); } finally { button.disabled = false; button.innerHTML = original; hydrateIcons(button); }
}

async function logout() {
  const okay = await confirmAction({ title: 'Sign out of Smart Campus System?', message: 'Your secure session will end on this device.', confirmText: 'Sign out' }); if (!okay) return;
  try { await api('/api/auth/logout', { method: 'POST', body: '{}' }); } catch (_) { }
  setTabToken('');
  state.user = null; state.data = {}; showLogin(); toast('You have been signed out.');
}

function showLogin() {
  setTabToken('');
  state.user = null; $('#appScreen').classList.add('hidden'); $('#loginScreen').classList.remove('hidden'); closeModal();
  const node = $('#loginDbStatus');
  if (node) {
    node.classList.add('hidden');
    node.innerHTML = '';
  }
  refreshDbStatus();
}
function showApp() { $('#loginScreen').classList.add('hidden'); $('#appScreen').classList.remove('hidden'); setupApp(); }

function setLoadingProgress(percent, statusText = '') {
  const bar = $('#loadingBar');
  if (bar) bar.style.width = `${percent}%`;
  const text = $('#loadingStatus');
  if (text && statusText) text.textContent = statusText;
}

function hideLoadingScreen() {
  setLoadingProgress(100, 'READY');
  const screen = $('#loadingScreen');
  if (screen) {
    screen.classList.add('fade-out');
    setTimeout(() => screen.classList.add('hidden'), 190);
  }
}

function showLoadingScreen(statusText = 'LOADING PORTAL…') {
  const screen = $('#loadingScreen');
  if (screen) {
    screen.classList.remove('hidden', 'fade-out');
    setLoadingProgress(15, statusText);
  }
}

let lazyObserver;
function initLazyLoaders(scope = document) {
  if (!('IntersectionObserver' in window)) {
    $$('.lazy-element', scope).forEach((el) => el.classList.add('loaded'));
    return;
  }
  if (!lazyObserver) {
    lazyObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('loaded');
          if (entry.target.tagName === 'IMG' && entry.target.dataset.src) {
            entry.target.src = entry.target.dataset.src;
          }
          lazyObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '60px 0px', threshold: 0.01 });
  }
  $$('.card, .table-row-item, [data-lazy]', scope).forEach((el) => {
    if (!el.classList.contains('lazy-element')) el.classList.add('lazy-element');
    lazyObserver.observe(el);
  });
}

async function initialize() {
  setLoadingProgress(30, 'INITIALIZING SMART CAMPUS…');
  hydrateIcons();
  $('#loginForm').addEventListener('submit', login);
  const legacyEmails = { 'arun@smartstay.edu': 'dhanush@smartstay.edu', 'priya@smartstay.edu': 'aarthi@smartstay.edu', 'rahul@smartstay.edu': 'deepeesh@smartstay.edu', 'nisha@smartstay.edu': 'jeevitha@smartstay.edu', 'aisha@smartstay.edu': 'vishnupriya@smartstay.edu', 'vikram@smartstay.edu': 'saravanan@smartstay.edu', 'divya@smartstay.edu': 'sumitha@smartstay.edu', 'karthik@smartstay.edu': 'suganth@smartstay.edu' };
  let saved = localStorage.getItem('smartstay_email');
  if (saved && legacyEmails[saved.toLowerCase()]) {
    saved = legacyEmails[saved.toLowerCase()];
    localStorage.setItem('smartstay_email', saved);
  }
  if (saved) { $('#loginEmail').value = saved; $('#rememberEmail').checked = true; }
  setLoadingProgress(55, 'CONNECTING TO SERVICES…');
  setInterval(refreshDbStatus, 30000);
  try {
    const [, result] = await Promise.all([refreshDbStatus(), api('/api/auth/me')]);
    setLoadingProgress(90, 'LOADING PORTAL DATA…');
    if (result.user) { if (result.token && !getTabToken()) setTabToken(result.token); state.user = result.user; state.view = 'overview'; showApp(); await navigate('overview', { fresh: true }); }
    else showLogin();
  } catch (_) { showLogin(); }
  finally {
    hideLoadingScreen();
  }
}

let liveSyncRunning = false;
async function silentSync(source = 'poll', eventInfo = null) {
  if (!state.user || liveSyncRunning) return;
  if (source === 'poll' && document.hidden) return;
  liveSyncRunning = true;
  try {
    const view = state.view;
    const prevRecentKey = JSON.stringify(state.data.dashboard?.recent?.[0] || null);
    const prevStatsKey = JSON.stringify(state.data.dashboard?.stats || null);
    const modalOpen = Boolean($('#modalRoot')?.innerHTML || $('#confirmRoot')?.innerHTML);

    const viewFetch = (() => {
      if (modalOpen) return Promise.resolve(null);
      if (view === 'visitors') return state.user.role === 'warden' ? Promise.all([api('/api/visitors'), api('/api/students')]) : api('/api/visitors');
      if (view === 'leaves') return api('/api/leaves');
      if (view === 'fees') return state.user.role === 'warden' ? Promise.all([api('/api/fees'), api('/api/students')]) : api('/api/fees');
      if (view === 'complaints') return api('/api/complaints');
      if (view === 'rooms') return Promise.all([api('/api/rooms'), api('/api/students')]);
      if (view === 'room') return api('/api/rooms');
      if (view === 'students') return api('/api/students');
      return Promise.resolve(null);
    })();

    const [dashboard, viewPayload] = await Promise.all([api('/api/dashboard'), viewFetch]);
    const nextRecentKey = JSON.stringify(dashboard.recent?.[0] || null);
    const nextStatsKey = JSON.stringify(dashboard.stats || null);
    const dashboardChanged = prevRecentKey !== nextRecentKey || prevStatsKey !== nextStatsKey;
    state.data.dashboard = dashboard;
    updateBadgesFromDashboard(dashboard);
    if (dashboardChanged) {
      $('#notificationDot')?.classList.remove('hidden');
      if (source === 'event' && eventInfo?.byRole && eventInfo.byRole !== state.user.role) {
        toast(state.user.role === 'warden' ? 'New student activity received.' : 'Updated by the hostel warden.', 'info');
      }
    }

    if (modalOpen || state.view !== view) return;

    const preserveSearchFocus = () => {
      const active = document.activeElement;
      return active && active.id === 'tableSearch'
        ? { focused: true, start: active.selectionStart, end: active.selectionEnd, value: active.value }
        : null;
    };
    const restoreSearchFocus = (snap) => {
      if (!snap?.focused) return;
      const input = $('#tableSearch');
      if (input) {
        input.focus();
        const pos = Math.min(snap.start ?? input.value.length, input.value.length);
        input.setSelectionRange(pos, Math.min(snap.end ?? pos, input.value.length));
      }
    };

    const y = window.scrollY;
    const focusSnap = preserveSearchFocus();
    let rerendered = false;
    if (view === 'overview' && dashboardChanged) {
      renderOverview(true);
      rerendered = true;
    } else if (view === 'room' && viewPayload?.rooms) {
      const nextRoomId = dashboard.room?._id || null;
      if (String(state.user.roomId || '') !== String(nextRoomId || '') || JSON.stringify(viewPayload.rooms) !== JSON.stringify(state.data.rooms)) {
        state.user.roomId = nextRoomId;
        state.data.rooms = viewPayload.rooms;
        await renderMyRoom(true);
        rerendered = true;
      }
    } else if (view === 'visitors' && viewPayload) {
      const freshVis = Array.isArray(viewPayload) ? viewPayload[0].visitors : viewPayload.visitors;
      const freshStu = Array.isArray(viewPayload) ? viewPayload[1].students : null;
      if (JSON.stringify(freshVis) !== JSON.stringify(state.data.visitors) || (freshStu && JSON.stringify(freshStu) !== JSON.stringify(state.data.students))) {
        state.data.visitors = freshVis;
        if (freshStu) state.data.students = freshStu;
        await renderVisitors(true);
        rerendered = true;
      }
    } else if (view === 'leaves' && viewPayload?.leaves) {
      if (JSON.stringify(viewPayload.leaves) !== JSON.stringify(state.data.leaves)) {
        state.data.leaves = viewPayload.leaves;
        await renderLeaves(true);
        rerendered = true;
      }
    } else if (view === 'fees' && viewPayload) {
      const freshFees = Array.isArray(viewPayload) ? viewPayload[0].fees : viewPayload.fees;
      const freshStu = Array.isArray(viewPayload) ? viewPayload[1].students : null;
      if (JSON.stringify(freshFees) !== JSON.stringify(state.data.fees) || (freshStu && JSON.stringify(freshStu) !== JSON.stringify(state.data.students))) {
        state.data.fees = freshFees;
        if (freshStu) state.data.students = freshStu;
        await renderFees(true);
        rerendered = true;
      }
    } else if (view === 'complaints' && viewPayload?.complaints) {
      if (JSON.stringify(viewPayload.complaints) !== JSON.stringify(state.data.complaints)) {
        state.data.complaints = viewPayload.complaints;
        await renderComplaints(true);
        rerendered = true;
      }
    } else if (view === 'rooms' && Array.isArray(viewPayload)) {
      const [rData, sData] = viewPayload;
      if (JSON.stringify(rData.rooms) !== JSON.stringify(state.data.rooms) || JSON.stringify(sData.students) !== JSON.stringify(state.data.students)) {
        state.data.rooms = rData.rooms;
        state.data.students = sData.students;
        await renderRooms(true);
        rerendered = true;
      }
    } else if (view === 'students' && viewPayload?.students) {
      if (JSON.stringify(viewPayload.students) !== JSON.stringify(state.data.students)) {
        state.data.students = viewPayload.students;
        await renderStudents(true);
        rerendered = true;
      }
    }
    if (rerendered) {
      restoreSearchFocus(focusSnap);
      if (window.scrollY !== y) window.scrollTo({ top: y, behavior: 'auto' });
    }
  } catch (_) {
  } finally {
    liveSyncRunning = false;
  }
}

SYNC_CHANNEL?.addEventListener('message', (e) => { silentSync('event', e.data); });
window.addEventListener('storage', (e) => {
  if (e.key === SYNC_STORAGE_KEY && e.newValue) {
    try { silentSync('event', JSON.parse(e.newValue)); } catch (_) { silentSync('event'); }
  }
});
document.addEventListener('visibilitychange', () => { if (!document.hidden && state.user) silentSync('focus'); });
window.addEventListener('focus', () => { if (state.user) silentSync('focus'); });
setInterval(() => { if (state.user && !document.hidden) silentSync('poll'); }, 6000);

document.addEventListener('click', (event) => {
  const sidebar = $('#sidebar');
  if (sidebar && sidebar.classList.contains('open')) {
    if (!event.target.closest('#sidebar') && !event.target.closest('[data-action="open-sidebar"]')) {
      closeSidebar();
      return;
    }
  }

  const roleButton = event.target.closest('[data-login-role]');
  if (roleButton) { selectLoginRole(roleButton.dataset.loginRole); return; }
  const nav = event.target.closest('[data-view]');
  if (nav) { navigate(nav.dataset.view); return; }
  const filter = event.target.closest('[data-filter-status]');
  if (filter) {
    if (STATUS_SEARCH_WORDS.has(normalizeQuery(state.filters.search))) state.filters.search = '';
    state.filters.status = filter.dataset.filterStatus;
    renderFilter();
    return;
  }
  const genderFilter = event.target.closest('[data-filter-gender]');
  if (genderFilter) {
    if (STATUS_SEARCH_WORDS.has(normalizeQuery(state.filters.search))) state.filters.search = '';
    state.filters.gender = genderFilter.dataset.filterGender;
    renderFilter();
    return;
  }
  const programFilter = event.target.closest('[data-filter-program]');
  if (programFilter) {
    if (STATUS_SEARCH_WORDS.has(normalizeQuery(state.filters.search))) state.filters.search = '';
    state.filters.program = programFilter.dataset.filterProgram;
    renderFilter();
    return;
  }
  const overviewListBtn = event.target.closest('[data-overview-list]');
  if (overviewListBtn) {
    state.filters.overviewList = overviewListBtn.dataset.overviewList;
    $$('#overviewListTabs [data-overview-list]').forEach((b) => b.classList.toggle('active', b.dataset.overviewList === state.filters.overviewList));
    const container = $('#overviewStudentLists');
    if (container && state.data.dashboard?.studentBreakdown) {
      container.innerHTML = renderOverviewStudentListsBody(state.data.dashboard.studentBreakdown, state.filters.overviewList);
    }
    return;
  }
  const action = event.target.closest('[data-action]');
  if (action) handleAction(action.dataset.action, action, event.target);
});
document.addEventListener('submit', (event) => { const form = event.target.closest('[data-form]'); if (form) { event.preventDefault(); submitForm(form); } });
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') { if ($('#confirmRoot').innerHTML) return; if ($('#modalRoot').innerHTML) closeModal(); else closeSidebar(); } });
window.addEventListener('resize', () => { if (window.innerWidth >= 1024) closeSidebar(); });

initialize();
;
