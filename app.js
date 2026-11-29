/* ============================================================
   ICONS
   ============================================================ */
const ICONS = {
  checklist: `<svg class="icon w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"/></svg>`,
  comment: `<svg class="icon w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>`,
  attachment: `<svg class="icon w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"/></svg>`,
  calendar: `<svg class="icon w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>`,
  close: `<svg class="icon w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>`,
  plus: `<svg class="icon w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>`,
  check: `<svg class="icon w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/></svg>`,
  ellipsis: `<svg class="icon w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zm6 0a2 2 0 11-4 0 2 2 0 014 0zm6 0a2 2 0 11-4 0 2 2 0 014 0z"/></svg>`,
  drag: `<svg class="icon w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M7 4a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zm0 6a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zm0 6a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zm9-12a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zm0 6a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zm0 6a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"/></svg>`,
  file: `<svg class="icon w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21h10a2 2 0 002-2V9l-6-6H7a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>`,
  download: `<svg class="icon w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>`,
  image: `<svg class="icon w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14M5 20h14a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v14a1 1 0 001 1z"/></svg>`,
  repeat: `<svg class="icon w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h5M20 20v-5h-5M20 9A8 8 0 007 5.6L4 9m16 6l-3 3.4A8 8 0 014 15"/></svg>`,
};

/* ============================================================
   CONFIG
   ============================================================ */
const STORAGE_KEY = 'trello-personal-v4';
const LEGACY_KEYS = ['trello-personal-v3', 'trello-personal'];
const MAX_ATTACHMENT = 25 * 1024 * 1024;
const MAX_COVER_EDGE = 1800;
const AGE_DAYS = 14;
const VIEWS = ['board', 'agenda', 'calendar', 'timeline', 'table', 'dashboard'];
const CHUNK = 40;

const LABEL_COLORS = [
  { id: 'green', bg: '#61BD4F', name: 'Green' },
  { id: 'yellow', bg: '#F2D600', name: 'Yellow' },
  { id: 'orange', bg: '#FF9F1A', name: 'Orange' },
  { id: 'red', bg: '#EB5A46', name: 'Red' },
  { id: 'purple', bg: '#C377E0', name: 'Purple' },
  { id: 'blue', bg: '#0079BF', name: 'Blue' },
];
const CARD_COLORS = ['#61BD4F', '#F2D600', '#FF9F1A', '#EB5A46', '#C377E0', '#0079BF'];
const COVER_COLORS = CARD_COLORS;
const STICKERS = ['⭐', '🔥', '✅', '🚀', '🐞', '💡', '❤️', '⚡', '🎯', '📌', '🧠', '☕'];
const REACTIONS = ['👍', '❤️', '😂', '🎉', '👀'];
const BACKGROUNDS = {
  blue: 'linear-gradient(135deg,#0C66E4 0%,#0055CC 100%)',
  purple: 'linear-gradient(135deg,#8E4EC6 0%,#5A2D9E 100%)',
  green: 'linear-gradient(135deg,#1F845A 0%,#166B47 100%)',
  dark: 'linear-gradient(135deg,#2C3E50 0%,#1A252F 100%)',
  sunset: 'linear-gradient(135deg,#FF6B6B 0%,#FFB347 100%)',
  ocean: 'linear-gradient(135deg,#0E7490 0%,#0891B2 100%)',
};
const BACKGROUND_NAMES = { blue: 'Blue', purple: 'Purple', green: 'Green', dark: 'Dark', sunset: 'Sunset', ocean: 'Ocean' };
const DARK_BACKGROUNDS = {
  blue: 'linear-gradient(135deg,#0B2E63 0%,#061C3D 100%)',
  purple: 'linear-gradient(135deg,#3F2359 0%,#25143A 100%)',
  green: 'linear-gradient(135deg,#123A29 0%,#0A231A 100%)',
  dark: 'linear-gradient(135deg,#1A2229 0%,#0E1418 100%)',
  sunset: 'linear-gradient(135deg,#5C2A2A 0%,#4A2C15 100%)',
  ocean: 'linear-gradient(135deg,#083442 0%,#05222C 100%)',
};

/* ============================================================
   I18N
   ============================================================ */
const I18N = {
  en: {
    menu: 'Menu', favourite: 'Favourite board', boards: 'Switch board', theme: 'Toggle dark mode',
    stats: 'Statistics', settings: 'Settings', activity: 'Activity & notifications', saved: 'Saved', saving: 'Saving…', notSaved: 'Not saved',
    board: 'Board', agenda: 'Upcoming', calendar: 'Calendar', timeline: 'Timeline', table: 'Table', dashboard: 'Dashboard',
    filter: 'Filter', archive: 'Archive', search: 'Search…',
    newBoard: 'New board', templates: 'Templates', rules: 'Automation', history: 'Version history',
    backup: 'Backup & export', sync: 'Folder sync', tools: 'Tools', clearAll: 'Clear all data',
    cards: 'Cards', lists: 'Lists', today: 'Today', tomorrow: 'Tomorrow', clear: 'Clear',
    dueToday: 'Due today', overdue: 'Overdue', noDue: 'No due date',
  },
  ms: {
    menu: 'Menu', favourite: 'Papan kegemaran', boards: 'Tukar papan', theme: 'Mod gelap',
    stats: 'Statistik', settings: 'Tetapan', activity: 'Aktiviti & pemberitahuan', saved: 'Disimpan', saving: 'Menyimpan…', notSaved: 'Tidak disimpan',
    board: 'Papan', agenda: 'Akan datang', calendar: 'Kalendar', timeline: 'Garis masa', table: 'Jadual', dashboard: 'Papan pemuka',
    filter: 'Tapis', archive: 'Arkib', search: 'Cari…',
    newBoard: 'Papan baharu', templates: 'Templat', rules: 'Automasi', history: 'Sejarah versi',
    backup: 'Sandaran & eksport', sync: 'Segerak folder', tools: 'Alatan', clearAll: 'Padam semua data',
    cards: 'Kad', lists: 'Senarai', today: 'Hari ini', tomorrow: 'Esok', clear: 'Kosongkan',
    dueToday: 'Perlu hari ini', overdue: 'Lewat', noDue: 'Tiada tarikh',
  },
};
let lang = 'en';
const t = (key, vars) => {
  const s = (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  return vars ? s.replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? '')) : s;
};
function applyI18n() {
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    const v = t(el.dataset.i18nTitle);
    el.title = v;
    el.setAttribute('aria-label', v);
  });
  document.querySelectorAll('.view-tab').forEach(el => {
    const k = el.dataset.view;
    if (I18N[lang][k]) el.textContent = t(k);
  });
}

/* ============================================================
   SMALL UTILITIES
   ============================================================ */
const $ = id => document.getElementById(id);
const uid = (p = 'id') => p + Math.random().toString(36).slice(2, 9);
const esc = (s = '') => String(s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const isPlainObject = v => !!v && typeof v === 'object' && !Array.isArray(v);
const asArray = v => Array.isArray(v) ? v : [];
const asString = (v, fb = '') => typeof v === 'string' ? v : (v == null ? fb : String(v));
const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));

function localDateStr(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
const today = () => localDateStr();
function addDaysStr(base, n) {
  const d = new Date(base + 'T00:00:00');
  d.setDate(d.getDate() + n);
  return localDateStr(d);
}
function addMonthsStr(base, n) {
  const d = new Date(base + 'T00:00:00');
  d.setMonth(d.getMonth() + n);
  return localDateStr(d);
}
function daysBetween(a, b) {
  return Math.round((new Date(b + 'T00:00:00') - new Date(a + 'T00:00:00')) / 86400000);
}
function formatBytes(n) {
  if (!n) return '';
  if (n < 1024) return n + ' B';
  if (n < 1024 * 1024) return Math.round(n / 1024) + ' KB';
  return (n / 1024 / 1024).toFixed(1) + ' MB';
}
function daysAgo(ts) { return Math.floor((Date.now() - (Number(ts) || Date.now())) / 86400000); }
/* "1 card" / "3 cards" */
const plural = (n, one, many) => `${n} ${n === 1 ? one : (many || one + 's')}`;

/* due date + optional time */
function cardDueMs(card) {
  if (!card.due) return null;
  const time = card.dueTime || '23:59';
  const ms = new Date(`${card.due}T${time}:00`).getTime();
  return Number.isNaN(ms) ? null : ms;
}
function isOverdue(card) {
  const ms = cardDueMs(card);
  return ms != null && ms < Date.now();
}
function fmtDue(card) {
  if (!card.due) return '';
  const base = new Date(card.due + 'T00:00:00').toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  return card.dueTime ? `${base} · ${card.dueTime}` : base;
}

/* checklists */
const checkItems = card => card.checklists.flatMap(cl => cl.items);
function checkStats(card) {
  const items = checkItems(card);
  return { total: items.length, done: items.filter(i => i.done).length };
}
function isComplete(card) {
  const s = checkStats(card);
  return s.total > 0 && s.done === s.total;
}

/* ============================================================
   MARKDOWN (tiny, escaped first, links restricted to http/https)
   ============================================================ */
function inlineMd(text) {
  let s = esc(text);
  s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>');
  s = s.replace(/_([^_\n]+)_/g, '<em>$1</em>');
  s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
  s = s.replace(/(^|\s)(https?:\/\/[^\s<]+)/g, '$1<a href="$2" target="_blank" rel="noopener noreferrer">$2</a>');
  return s;
}
function mdToHtml(md) {
  const lines = asString(md).split(/\r?\n/);
  const out = [];
  let inList = false;
  const closeList = () => { if (inList) { out.push('</ul>'); inList = false; } };
  for (const raw of lines) {
    const line = raw.replace(/\s+$/, '');
    if (!line.trim()) { closeList(); out.push(''); continue; }
    const bullet = line.match(/^\s*[-*]\s+(.*)$/);
    if (bullet) {
      if (!inList) { out.push('<ul>'); inList = true; }
      out.push(`<li>${inlineMd(bullet[1])}</li>`);
      continue;
    }
    closeList();
    out.push(`<p>${inlineMd(line)}</p>`);
  }
  closeList();
  return out.join('\n');
}

/* ============================================================
   STORAGE
   ============================================================ */
const idb = {
  db: null,
  async open() {
    if (this.db) return this.db;
    if (!('indexedDB' in window)) return null;
    this.db = await new Promise(resolve => {
      let req;
      try { req = indexedDB.open('trello-personal', 1); } catch { resolve(null); return; }
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains('assets')) db.createObjectStore('assets');
        if (!db.objectStoreNames.contains('snapshots')) db.createObjectStore('snapshots', { keyPath: 'id' });
        if (!db.objectStoreNames.contains('meta')) db.createObjectStore('meta');
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    });
    return this.db;
  },
  async tx(store, mode, fn) {
    const db = await this.open();
    if (!db) throw new Error('IndexedDB unavailable');
    return new Promise((resolve, reject) => {
      const tx = db.transaction(store, mode);
      const req = fn(tx.objectStore(store));
      tx.onerror = () => reject(tx.error);
      tx.oncomplete = () => resolve(req ? req.result : undefined);
    });
  },
  put(store, key, val) { return this.tx(store, 'readwrite', s => key === undefined ? s.put(val) : s.put(val, key)); },
  putValue(store, val) { return this.tx(store, 'readwrite', s => s.put(val)); },
  get(store, key) { return this.tx(store, 'readonly', s => s.get(key)); },
  del(store, key) { return this.tx(store, 'readwrite', s => s.delete(key)); },
  all(store) { return this.tx(store, 'readonly', s => s.getAll()); },
  allKeys(store) { return this.tx(store, 'readonly', s => s.getAllKeys()); },
};

const assetUrls = new Map();
async function assetUrl(id) {
  if (!id) return '';
  if (assetUrls.has(id)) return assetUrls.get(id);
  try {
    const blob = await idb.get('assets', id);
    if (!blob) { assetUrls.set(id, ''); return ''; }
    const url = URL.createObjectURL(blob);
    assetUrls.set(id, url);
    return url;
  } catch { assetUrls.set(id, ''); return ''; }
}
async function preloadAssets(ids) { await Promise.all([...new Set(ids.filter(Boolean))].map(assetUrl)); }
const cachedAsset = id => assetUrls.get(id) || '';
async function putAsset(id, blob) { assetUrls.set(id, URL.createObjectURL(blob)); await idb.put('assets', id, blob); }
async function dropAsset(id) {
  const url = assetUrls.get(id);
  if (url) { URL.revokeObjectURL(url); assetUrls.delete(id); }
  try { await idb.del('assets', id); } catch {}
}

/* ============================================================
   NORMALISATION / MIGRATION
   ============================================================ */
function normalizeCheckItem(x) {
  if (!isPlainObject(x)) return null;
  return {
    id: asString(x.id) || uid('ci'),
    text: asString(x.text),
    done: !!x.done,
    due: typeof x.due === 'string' && x.due ? x.due : null,
  };
}
function normalizeChecklist(cl) {
  if (!isPlainObject(cl)) return null;
  return {
    id: asString(cl.id) || uid('cl'),
    title: asString(cl.title, 'Checklist'),
    items: asArray(cl.items).map(normalizeCheckItem).filter(Boolean),
  };
}
function normalizeCard(c) {
  if (!isPlainObject(c)) return null;
  let cover = null;
  if (typeof c.cover === 'string' && c.cover) cover = { type: 'color', value: c.cover };
  else if (isPlainObject(c.cover) && c.cover.value) cover = { type: c.cover.type === 'image' ? 'image' : 'color', value: asString(c.cover.value) };

  let checklists = [];
  if (Array.isArray(c.checklists)) checklists = c.checklists.map(normalizeChecklist).filter(Boolean);
  else if (Array.isArray(c.checklist) && c.checklist.length) {
    checklists = [{ id: uid('cl'), title: 'Checklist', items: asArray(c.checklist).map(normalizeCheckItem).filter(Boolean) }];
  }

  const now = Date.now();
  return {
    id: asString(c.id) || uid('c'),
    title: asString(c.title, 'Untitled'),
    desc: asString(c.desc),
    labels: asArray(c.labels).filter(id => LABEL_COLORS.some(l => l.id === id)),
    color: CARD_COLORS.includes(c.color) ? c.color : null,
    stickers: asArray(c.stickers).filter(s => STICKERS.includes(s)).slice(0, 6),
    checklists,
    due: typeof c.due === 'string' && c.due ? c.due : null,
    dueTime: /^\d{2}:\d{2}$/.test(asString(c.dueTime)) ? c.dueTime : null,
    cover,
    archived: !!c.archived,
    comments: asArray(c.comments).filter(isPlainObject).map(x => ({
      id: asString(x.id) || uid('cm'),
      text: asString(x.text),
      ts: Number(x.ts) || now,
      reactions: isPlainObject(x.reactions) ? { ...x.reactions } : {},
    })),
    attachments: asArray(c.attachments).filter(isPlainObject).map(x => ({
      id: asString(x.id) || uid('a'),
      name: asString(x.name, 'file'),
      type: asString(x.type),
      size: Number(x.size) || 0,
    })),
    customFields: isPlainObject(c.customFields) ? { ...c.customFields } : {},
    repeat: ['daily', 'weekly', 'monthly'].includes(c.repeat) ? c.repeat : 'none',
    createdAt: Number(c.createdAt) || now,
    enteredAt: Number(c.enteredAt) || Number(c.createdAt) || now,
    updatedAt: Number(c.updatedAt) || Number(c.createdAt) || now,
  };
}
function normalizeList(l) {
  if (!isPlainObject(l)) return null;
  return {
    id: asString(l.id) || uid('l'),
    title: asString(l.title, 'Untitled'),
    wipLimit: Number(l.wipLimit) || 0,
    cards: asArray(l.cards).map(normalizeCard).filter(Boolean),
  };
}
function normalizeRule(r) {
  if (!isPlainObject(r)) return null;
  const on = ['create', 'move', 'schedule'].includes(r.on) ? r.on : 'create';
  const doWhat = ['label', 'due', 'archive', 'move'].includes(r.do) ? r.do : 'label';
  return {
    id: asString(r.id) || uid('r'),
    on,
    listId: asString(r.listId),
    do: doWhat,
    value: asString(r.value),
    days: Number(r.days) || 7,
    every: ['daily', 'weekly', 'monthly'].includes(r.every) ? r.every : 'daily',
    olderThan: Number(r.olderThan) || 0,
    lastRun: asString(r.lastRun),
  };
}
function normalizeActivity(a) {
  if (!isPlainObject(a)) return null;
  return {
    id: asString(a.id) || uid('ac'),
    ts: Number(a.ts) || Date.now(),
    type: asString(a.type, 'card'),
    text: asString(a.text),
    listId: asString(a.listId),
    cardId: asString(a.cardId),
  };
}
function normalizeBoard(b) {
  if (!isPlainObject(b)) return null;
  return {
    id: asString(b.id) || uid('b'),
    title: asString(b.title, 'Untitled board'),
    background: BACKGROUNDS[b.background] ? b.background : 'blue',
    favourite: !!b.favourite,
    lists: asArray(b.lists).map(normalizeList).filter(Boolean),
    archivedLists: asArray(b.archivedLists).filter(isPlainObject).map(l => ({
      id: asString(l.id) || uid('l'),
      title: asString(l.title, 'Untitled'),
      archivedAt: Number(l.archivedAt) || Date.now(),
      cards: asArray(l.cards).map(normalizeCard).filter(Boolean),
    })),
    customFieldDefs: asArray(b.customFieldDefs).filter(isPlainObject)
      .map(d => ({ name: asString(d.name).trim() })).filter(d => d.name),
    rules: asArray(b.rules).map(normalizeRule).filter(Boolean),
    activity: asArray(b.activity).map(normalizeActivity).filter(Boolean).slice(0, 200),
  };
}
function normalizeSavedFilter(f) {
  return {
    id: asString(f.id) || uid('sf'),
    name: asString(f.name, 'Filter'),
    filter: { ...defaultFilter(), ...(isPlainObject(f.filter) ? f.filter : {}) },
    q: asString(f.q),
  };
}
function normalizeState(raw) {
  if (!isPlainObject(raw)) return null;

  if (Array.isArray(raw.lists) && !Array.isArray(raw.boards)) {
    const board = normalizeBoard({ id: uid('b'), title: raw.boardTitle, background: raw.background, lists: raw.lists, customFieldDefs: raw.customFieldDefs });
    return {
      version: 4, activeBoardId: board.id, boards: [board],
      templates: [], boardTemplates: [], savedFilters: [],
      settings: { darkMode: !!raw.darkMode, view: 'board', cardAging: true, reminders: false, lang: 'en' },
    };
  }
  if (!Array.isArray(raw.boards)) return null;

  const boards = raw.boards.map(normalizeBoard).filter(Boolean);
  if (!boards.length) return null;
  const settings = isPlainObject(raw.settings) ? raw.settings : {};
  const activeId = boards.some(b => b.id === raw.activeBoardId) ? raw.activeBoardId : boards[0].id;

  return {
    version: 4,
    activeBoardId: activeId,
    boards,
    templates: asArray(raw.templates).filter(isPlainObject).map(x => ({
      id: asString(x.id) || uid('t'),
      name: asString(x.name, 'Template'),
      card: normalizeCard(x.card || {}),
    })).filter(x => x.card),
    boardTemplates: asArray(raw.boardTemplates).filter(isPlainObject).map(x => ({
      id: asString(x.id) || uid('bt'),
      name: asString(x.name, 'Board template'),
      lists: asArray(x.lists).map(l => ({ title: asString(l.title, 'List'), wipLimit: Number(l.wipLimit) || 0 })),
    })).filter(x => x.lists.length),
    savedFilters: asArray(raw.savedFilters).filter(isPlainObject).map(normalizeSavedFilter),
    settings: {
      darkMode: !!settings.darkMode,
      view: VIEWS.includes(settings.view) ? settings.view : 'board',
      cardAging: settings.cardAging !== false,
      reminders: !!settings.reminders,
      lang: settings.lang === 'ms' ? 'ms' : 'en',
    },
  };
}

/* ============================================================
   STATE
   ============================================================ */
function mkCard(title, ts, extra = {}) {
  return {
    id: uid('c'), title, desc: '', labels: [], color: null, stickers: [], checklists: [],
    due: null, dueTime: null, cover: null, archived: false, comments: [], attachments: [],
    customFields: {}, repeat: 'none', createdAt: ts, enteredAt: ts, updatedAt: ts, ...extra,
  };
}
function seedBoard(title = 'My Board') {
  const now = Date.now();
  const done = mkCard('Set up project repo', now);
  done.checklists = [{ id: uid('cl'), title: 'Checklist', items: [
    { id: uid('ci'), text: 'Install deps', done: true, due: null },
    { id: uid('ci'), text: 'Write first card', done: false, due: null },
  ] }];
  return {
    id: uid('b'), title, background: 'blue', favourite: false,
    lists: [
      { id: uid('l'), title: 'To Do', wipLimit: 0, cards: [done, mkCard('Design database schema', now, { labels: ['blue'], due: addDaysStr(today(), 2) })] },
      { id: uid('l'), title: 'Doing', wipLimit: 3, cards: [mkCard('Build auth flow', now, { desc: 'OAuth + JWT', labels: ['yellow'] })] },
      { id: uid('l'), title: 'Done', wipLimit: 0, cards: [] },
    ],
    archivedLists: [], customFieldDefs: [], rules: [], activity: [],
  };
}
const DEFAULTS = () => {
  const board = seedBoard('My Board');
  return {
    version: 4, activeBoardId: board.id, boards: [board],
    templates: [], boardTemplates: [], savedFilters: [],
    settings: { darkMode: false, view: 'board', cardAging: true, reminders: false, lang: 'en' },
  };
};

const loadedState = loadState();
let state = loadedState || DEFAULTS();
lang = state.settings.lang;

let activeCtx = null;
let filterState = defaultFilter();
let tmpFilter = { labels: [] };
let undoStack = [];
let redoStack = [];
let selected = new Set();
let listMenuEl = null;
let popMenuEl = null;
let popMenuOpenedAt = 0;
let subMenuEl = null;
let subMenuTimer = null;
let dueView = null;
let dueTarget = 'card';
let calView = null;
let tableSort = { key: 'due', dir: 1 };
let archiveTab = 'cards';
let templateTab = 'cards';
let moveCtx = null;
let saveTimer = null;
let folderHandle = null;
let folderSyncTimer = null;
let renderLimit = new Map();
let searchQuery = '';

const activeBoard = () => state.boards.find(b => b.id === state.activeBoardId) || state.boards[0];
const findList = id => activeBoard().lists.find(l => l.id === id);
const findCard = (listId, cardId) => findList(listId)?.cards.find(c => c.id === cardId);
const currentCard = () => activeCtx ? findCard(activeCtx.listId, activeCtx.cardId) : null;
const allCards = (board = activeBoard()) => board.lists.flatMap(l => l.cards.map(c => ({ list: l, card: c })));
const getLabel = id => LABEL_COLORS.find(l => l.id === id);

/* ============================================================
   PERSISTENCE
   ============================================================ */
function loadState() {
  for (const key of [STORAGE_KEY, ...LEGACY_KEYS]) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) continue;
      const next = normalizeState(JSON.parse(raw));
      if (next) return next;
    } catch {}
  }
  return null;
}
function save() {
  clearTimeout(saveTimer);
  setSaveStatus(t('saving'));
  saveTimer = setTimeout(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      setSaveStatus(t('saved'));
      scheduleFolderSync();
    } catch (e) {
      setSaveStatus(t('notSaved'));
      toast('Save failed: ' + e.message, 'error');
    }
  }, 150);
}
function setSaveStatus(text) {
  const el = $('saveStatus');
  if (!el) return;
  el.textContent = text;
  el.classList.toggle('is-saved', text === t('saved'));
}
function pushUndo() {
  undoStack.push(JSON.stringify(state));
  if (undoStack.length > 60) undoStack.shift();
  redoStack = [];
}
function undo() { restoreFrom('undo'); }
function redo() { restoreFrom('redo'); }
function restoreFrom(dir) {
  const from = dir === 'undo' ? undoStack : redoStack;
  const to = dir === 'undo' ? redoStack : undoStack;
  if (!from.length) return toast(dir === 'undo' ? 'Nothing to undo' : 'Nothing to redo');
  to.push(JSON.stringify(state));
  state = normalizeState(JSON.parse(from.pop())) || state;
  selected.clear();
  save(); render();
  if (activeCtx) refreshModal();
  toast(dir === 'undo' ? 'Undone' : 'Redone');
}

/* ============================================================
   ACTIVITY LOG
   ============================================================ */
function logActivity(type, text, opts = {}) {
  const board = activeBoard();
  board.activity.unshift({ id: uid('ac'), ts: Date.now(), type, text, listId: opts.listId || '', cardId: opts.cardId || '' });
  board.activity = board.activity.slice(0, 200);
}

/* ============================================================
   TOASTS (with optional inline action)
   ============================================================ */
function toast(msg, type = 'info', action = null) {
  const cls = { info: 'bg-t-ink', success: 'bg-t-green', error: 'bg-t-red' }[type] || 'bg-t-ink';
  const wrap = document.createElement('div');
  wrap.className = `${cls} text-white text-sm px-4 py-2 rounded-lg shadow-modal animate-slide-up flex items-center gap-3`;
  const span = document.createElement('span');
  span.textContent = msg;
  wrap.appendChild(span);
  let timer = setTimeout(() => wrap.remove(), action ? 6000 : 2600);
  if (action) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'toast-action';
    btn.textContent = action.label;
    btn.onclick = () => {
      clearTimeout(timer);
      wrap.remove();
      action.onClick();
    };
    wrap.appendChild(btn);
    wrap.addEventListener('mouseenter', () => { clearTimeout(timer); timer = setTimeout(() => wrap.remove(), 8000); });
  }
  $('toastContainer').appendChild(wrap);
}

/* ============================================================
   CUSTOM SELECT
   Chromium draws the native <option> list with the OS, so it can't be
   themed. The native <select> is kept as the source of truth (id, value,
   options) and hidden; a styled listbox drives it.
   ============================================================ */
const SELECT_UI = new WeakMap();
let selPop = null;
let selCtx = null;

function upgradeSelects() {
  document.querySelectorAll('select').forEach(sel => {
    if (SELECT_UI.has(sel)) return;
    const wrap = document.createElement('div');
    wrap.className = 'sel';
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'sel-trigger';
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.innerHTML = `<span class="sel-label"></span>
      <svg class="sel-caret" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 9l6 6 6-6"/></svg>`;
    /* keep layout utilities (mt-1, flex-1) but drop the field chrome */
    const extra = sel.className.split(/\s+/).filter(c => c && c !== 'field');
    if (extra.length) trigger.classList.add(...extra);
    sel.classList.add('sel-native');
    sel.parentNode.insertBefore(wrap, sel);
    wrap.appendChild(trigger);
    wrap.appendChild(sel);
    SELECT_UI.set(sel, { wrap, trigger });
    trigger.addEventListener('click', e => { e.stopPropagation(); if (selPop && selCtx === sel) closeSelect(); else openSelect(sel); });
    trigger.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openSelect(sel); }
    });
    refreshSelect(sel);
  });
}
function refreshSelect(sel) {
  const ui = SELECT_UI.get(sel);
  if (!ui) return;
  const opt = sel.options[sel.selectedIndex];
  ui.trigger.querySelector('.sel-label').textContent = opt ? opt.textContent.trim() : '';
  ui.trigger.classList.toggle('is-empty', !sel.value);
  ui.trigger.disabled = sel.disabled;
  ui.trigger.title = opt ? opt.textContent.trim() : '';
}
function refreshAllSelects() { document.querySelectorAll('select').forEach(refreshSelect); }

function openSelect(sel) {
  const ui = SELECT_UI.get(sel);
  if (!ui) return;
  closeSelect();
  selCtx = sel;
  const opts = [...sel.options];
  const pop = document.createElement('div');
  pop.className = 'sel-pop';
  pop.setAttribute('role', 'listbox');
  pop.tabIndex = -1;
  const list = document.createElement('div');
  list.className = 'sel-list';
  let filter = '';
  let active = Math.max(0, opts.findIndex(o => o.value === sel.value));

  const visible = () => opts.filter(o => !filter || o.textContent.toLowerCase().includes(filter.toLowerCase()));

  const choose = (opt) => {
    if (!opt || opt.disabled) return;
    sel.value = opt.value;
    sel.dispatchEvent(new Event('change', { bubbles: true }));
    refreshSelect(sel);
    closeSelect();
  };

  const render = () => {
    const rows = visible();
    active = clamp(active, 0, Math.max(0, rows.length - 1));
    list.innerHTML = '';
    rows.forEach((o, i) => {
      const row = document.createElement('button');
      row.type = 'button';
      row.className = `sel-option${i === active ? ' is-active' : ''}`;
      row.setAttribute('role', 'option');
      row.setAttribute('aria-selected', String(o.value === sel.value));
      row.disabled = o.disabled;
      row.innerHTML = `<span class="flex-1 truncate">${esc(o.textContent.trim())}</span>${o.value === sel.value ? `<span class="sel-tick">${ICONS.check}</span>` : ''}`;
      row.onclick = (e) => { e.stopPropagation(); choose(o); };
      row.onmouseenter = () => { active = i; [...list.children].forEach((el, idx) => el.classList.toggle('is-active', idx === i)); };
      list.appendChild(row);
    });
    if (!rows.length) list.innerHTML = '<div class="sel-empty">No matches</div>';
  };

  let input = null;
  if (opts.length > 8) {
    input = document.createElement('input');
    input.className = 'field sel-search';
    input.placeholder = 'Filter…';
    input.setAttribute('aria-label', 'Filter options');
    input.oninput = () => { filter = input.value; active = 0; render(); };
    pop.appendChild(input);
  }
  pop.appendChild(list);
  render();
  document.body.appendChild(pop);

  const r = ui.trigger.getBoundingClientRect();
  const width = Math.max(Math.round(r.width), 180);
  pop.style.width = width + 'px';
  pop.style.left = Math.round(clamp(r.left, 8, window.innerWidth - width - 8)) + 'px';
  pop.style.top = Math.round(Math.min(r.bottom + 6, window.innerHeight - pop.offsetHeight - 8)) + 'px';
  ui.trigger.setAttribute('aria-expanded', 'true');
  selPop = pop;

  pop.addEventListener('keydown', e => {
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeSelect(); ui.trigger.focus(); return; }
    if (e.key === 'ArrowDown') { e.preventDefault(); active += 1; render(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); active -= 1; render(); }
    else if (e.key === 'Enter') { e.preventDefault(); choose(visible()[active]); }
  });
  const onDoc = (ev) => { if (!pop.contains(ev.target) && !ui.trigger.contains(ev.target)) closeSelect(); };
  setTimeout(() => document.addEventListener('click', onDoc), 0);
  pop._cleanup = () => document.removeEventListener('click', onDoc);

  if (input) setTimeout(() => input.focus(), 20);
  else pop.focus({ preventScroll: true });
}
function closeSelect() {
  if (selPop) { selPop._cleanup?.(); selPop.remove(); selPop = null; }
  if (selCtx) { SELECT_UI.get(selCtx)?.trigger.setAttribute('aria-expanded', 'false'); selCtx = null; }
}

/* ============================================================
   CONFIRM MODAL (replaces every native confirm())
   ============================================================ */
function askConfirm({ title, message, confirmLabel = 'Confirm', cancelLabel = 'Cancel', danger = true, onConfirm }) {
  closeConfirm();
  const wrap = document.createElement('div');
  wrap.id = 'confirmModal';
  wrap.className = 'confirm-modal';
  wrap.innerHTML = `
    <div class="confirm-backdrop" data-confirm-cancel></div>
    <div class="confirm-card modal-content" role="alertdialog" aria-modal="true" aria-labelledby="confirmTitle" aria-describedby="confirmText">
      <h3 id="confirmTitle" class="confirm-title">${esc(title)}</h3>
      <p id="confirmText" class="confirm-text">${esc(message)}</p>
      <div class="confirm-actions">
        <button type="button" class="btn-secondary flex-1" data-confirm-cancel>${esc(cancelLabel)}</button>
        <button type="button" class="btn-primary flex-1${danger ? ' is-danger' : ''}" data-confirm-ok>${esc(confirmLabel)}</button>
      </div>
    </div>`;
  document.body.appendChild(wrap);
  const okBtn = wrap.querySelector('[data-confirm-ok]');
  const run = () => { closeConfirm(); onConfirm?.(); };
  okBtn.onclick = run;
  wrap.querySelectorAll('[data-confirm-cancel]').forEach(el => { el.onclick = () => closeConfirm(); });
  wrap.addEventListener('keydown', e => {
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeConfirm(); }
    else if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); run(); }
  });
  requestAnimationFrame(() => okBtn.focus({ preventScroll: true }));
}
function closeConfirm() {
  document.getElementById('confirmModal')?.remove();
}
function confirmOpen() { return !!document.getElementById('confirmModal'); }

/* ============================================================
   POPOVERS / PANELS
   ============================================================ */
function positionPopover(el, anchor, width) {
  const r = anchor.getBoundingClientRect();
  el.style.top = Math.round(clamp(r.bottom + 6, 8, window.innerHeight - el.offsetHeight - 8)) + 'px';
  el.style.left = Math.round(clamp(r.left, 8, window.innerWidth - width - 8)) + 'px';
}
function closePopMenu() { if (popMenuEl) { popMenuEl.remove(); popMenuEl = null; } }
function closeListMenu() { if (listMenuEl) { listMenuEl.remove(); listMenuEl = null; } }
function closeSubmenu() {
  clearTimeout(subMenuTimer);
  if (subMenuEl) { subMenuEl.remove(); subMenuEl = null; }
  document.querySelectorAll('.menu-group.is-open').forEach(el => {
    el.classList.remove('is-open');
    el.setAttribute('aria-expanded', 'false');
  });
}
function scheduleCloseSubmenu() {
  clearTimeout(subMenuTimer);
  subMenuTimer = setTimeout(closeSubmenu, 160);
}

const PANELS = ['mainMenu', 'boardMenu', 'filterPanel', 'archivePanel', 'templatesPanel', 'rulesPanel', 'snapshotsPanel', 'searchPanel', 'statsPanel', 'activityPanel', 'settingsPanel', 'movePanel'];
const isDrawer = el => !!el && el.classList.contains('drawer');
const panelOpen = el => isDrawer(el) ? el.classList.contains('is-open') : !el.classList.contains('hidden');

function openDrawer(id) {
  const el = $(id);
  if (!el) return;
  el.classList.add('is-open');
  el.setAttribute('aria-hidden', 'false');
  trapFocus(el);
}
function closeDrawer(id) {
  const el = $(id);
  if (!el) return;
  el.classList.remove('is-open');
  el.setAttribute('aria-hidden', 'true');
  releaseFocus(el);
}
function toggleDrawer(id) {
  const el = $(id);
  if (!el) return false;
  const willOpen = !el.classList.contains('is-open');
  closePanels(willOpen ? id : undefined);
  if (willOpen) openDrawer(id); else closeDrawer(id);
  return willOpen;
}
function closePanels(keep) {
  closeListMenu();
  closePopMenu();
  closeDuePicker();
  closeSubmenu();
  closeSelect();
  PANELS.forEach(id => {
    if (id === keep) return;
    const el = $(id);
    if (!el) return;
    if (isDrawer(el)) { el.classList.remove('is-open'); el.setAttribute('aria-hidden', 'true'); }
    else { el.classList.add('hidden'); el.setAttribute('aria-hidden', 'true'); }
  });
}
function openPanel(id, anchor, width) {
  const el = $(id);
  if (!el) return false;
  const wasOpen = panelOpen(el);
  closePanels(id);
  if (wasOpen) return false;
  if (isDrawer(el)) {
    el.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');
    trapFocus(el);
  } else {
    el.classList.remove('hidden');
    el.setAttribute('aria-hidden', 'false');
    if (anchor) positionPopover(el, anchor, width);
  }
  return true;
}

/* ============================================================
   FOCUS MANAGEMENT (a11y)
   ============================================================ */
const focusStack = new WeakMap();
const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),textarea:not([disabled]),select:not([disabled]),[tabindex]:not([tabindex="-1"])';
function trapFocus(container) {
  const prev = document.activeElement;
  focusStack.set(container, prev);
  setTimeout(() => {
    const first = container.querySelector(FOCUSABLE);
    if (first) first.focus({ preventScroll: true });
  }, 30);
}
function releaseFocus(container) {
  const prev = focusStack.get(container);
  focusStack.delete(container);
  if (prev && document.contains(prev)) prev.focus({ preventScroll: true });
}
function focusables(root) { return [...root.querySelectorAll(FOCUSABLE)].filter(el => el.offsetParent !== null); }
document.addEventListener('keydown', e => {
  if (e.key !== 'Tab') return;
  const layer = [...document.querySelectorAll('.drawer.is-open, #cardModal:not(.hidden), #shortcutsPanel:not(.hidden)')].pop();
  if (!layer) return;
  const list = focusables(layer);
  if (!list.length) return;
  const first = list[0], last = list[list.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});

/* ============================================================
   FILTERING
   ============================================================ */
function defaultFilter() {
  return { keyword: '', labels: [], due: '', checklist: '', hasAtt: false };
}
function activeFilterCount() {
  let n = 0;
  if (filterState.keyword) n++;
  if (filterState.labels.length) n++;
  if (filterState.due) n++;
  if (filterState.checklist) n++;
  if (filterState.hasAtt) n++;
  return n;
}
function matchesFilter(card) {
  const f = filterState;
  if (f.keyword) {
    const kw = f.keyword.toLowerCase();
    const hit = card.title.toLowerCase().includes(kw)
      || card.desc.toLowerCase().includes(kw)
      || card.comments.some(c => c.text.toLowerCase().includes(kw));
    if (!hit) return false;
  }
  if (f.labels.length && !f.labels.some(l => card.labels.includes(l))) return false;
  if (f.hasAtt && !card.attachments.length) return false;
  if (f.due) {
    const t0 = today();
    if (f.due === 'none' && card.due) return false;
    if (f.due === 'overdue' && !isOverdue(card)) return false;
    if (f.due === 'today' && card.due !== t0) return false;
    if (f.due === 'week') {
      if (!card.due) return false;
      if (!(card.due >= t0 && card.due <= addDaysStr(t0, 7))) return false;
    }
  }
  if (f.checklist) {
    const s = checkStats(card);
    if (f.checklist === 'none' && s.total) return false;
    if (f.checklist === 'complete' && !(s.total && s.done === s.total)) return false;
    if (f.checklist === 'incomplete' && !(s.total && s.done < s.total)) return false;
  }
  return true;
}
const visibleCard = card => !card.archived && matchesFilter(card);

/* ============================================================
   SEARCH (global, with operators)
   ============================================================ */
function tokenize(q) {
  const out = [];
  const re = /"([^"]*)"|(\S+)/g;
  let m;
  while ((m = re.exec(q))) out.push(m[1] !== undefined ? m[1] : m[2]);
  return out;
}
function withinDays(ts, n) {
  return Date.now() - (Number(ts) || 0) <= n * 86400000;
}
function runSearch(q) {
  const tokens = tokenize(q.trim());
  const text = [];
  const labels = [];
  let due = null, archived = false, hasAtt = false, done = false, listName = null;
  let createdWithin = null, editedWithin = null, movedWithin = null;

  const parseWithin = v => {
    const m = /^(\d+)d$/.exec(v);
    if (m) return Number(m[1]);
    if (v === 'today') return 1;
    if (v === 'week') return 7;
    if (v === 'month') return 30;
    return null;
  };

  tokens.forEach(tok => {
    const lower = tok.toLowerCase();
    if (lower.startsWith('label:')) labels.push(lower.slice(6));
    else if (lower.startsWith('list:')) listName = lower.slice(5).replace(/^"|"$/g, '');
    else if (lower.startsWith('due:')) {
      const v = lower.slice(4);
      if (['overdue', 'today', 'week', 'none'].includes(v)) due = v;
    }
    else if (lower.startsWith('created:')) createdWithin = parseWithin(lower.slice(8));
    else if (lower.startsWith('edited:')) editedWithin = parseWithin(lower.slice(7));
    else if (lower.startsWith('moved:')) movedWithin = parseWithin(lower.slice(6));
    else if (lower === 'is:archived') archived = true;
    else if (lower === 'is:done') done = true;
    else if (lower === 'is:open') archived = false;
    else if (lower === 'has:attachment') hasAtt = true;
    else text.push(lower);
  });

  const results = [];
  for (const board of state.boards) {
    for (const list of board.lists) {
      for (const card of list.cards) {
        if (archived && !card.archived) continue;
        if (!archived && card.archived) continue;
        if (listName && !list.title.toLowerCase().includes(listName.toLowerCase())) continue;
        if (labels.length && !labels.every(l => card.labels.includes(l))) continue;
        if (hasAtt && !card.attachments.length) continue;
        if (createdWithin != null && !withinDays(card.createdAt, createdWithin)) continue;
        if (editedWithin != null && !withinDays(card.updatedAt, editedWithin)) continue;
        if (movedWithin != null && !withinDays(card.enteredAt, movedWithin)) continue;
        if (due) {
          const t0 = today();
          if (due === 'none' && card.due) continue;
          if (due === 'overdue' && !isOverdue(card)) continue;
          if (due === 'today' && card.due !== t0) continue;
          if (due === 'week' && (!card.due || !(card.due >= t0 && card.due <= addDaysStr(t0, 7)))) continue;
        }
        if (done && !isComplete(card)) continue;
        const hay = `${card.title}\n${card.desc}\n${card.comments.map(c => c.text).join('\n')}`.toLowerCase();
        if (text.length && !text.every(s => hay.includes(s))) continue;
        results.push({ board, list, card });
      }
    }
  }
  return results;
}


/* ============================================================
   SHELL RENDER
   ============================================================ */
function applyBackground() {
  const board = activeBoard();
  const table = state.settings.darkMode ? DARK_BACKGROUNDS : BACKGROUNDS;
  $('boardRoot').style.background = table[board.background] || table.blue;
  document.body.dataset.theme = board.background;
  document.body.classList.toggle('dark-mode', state.settings.darkMode);
  $('themeBtn').setAttribute('aria-pressed', String(state.settings.darkMode));
  $('favBtn').setAttribute('aria-pressed', String(!!board.favourite));
  $('favBtn').classList.toggle('is-on', !!board.favourite);
  $('activityDot').classList.toggle('hidden', !hasAttention());
  document.querySelectorAll('.view-tab').forEach(tb => {
    const on = tb.dataset.view === state.settings.view;
    tb.classList.toggle('is-active', on);
    tb.setAttribute('aria-selected', String(on));
  });
}
function hasAttention() {
  return allCards().some(({ card }) => !card.archived && isOverdue(card));
}
function render() {
  $('boardTitle').value = activeBoard().title;
  applyBackground();
  updateFilterBadge();
  renderSelectedCount();
  const v = state.settings.view;
  if (v === 'board') renderBoardView();
  else if (v === 'agenda') renderAgendaView();
  else if (v === 'calendar') renderCalendarView();
  else if (v === 'timeline') renderTimelineView();
  else if (v === 'table') renderTableView();
  else renderDashboardView();
  refreshAllSelects();
}
function updateFilterBadge() {
  const n = activeFilterCount();
  const badge = $('filterCount');
  badge.textContent = String(n);
  badge.classList.toggle('hidden', n === 0);
  $('filterBtn').classList.toggle('is-active', n > 0);
}
function renderSelectedCount() {
  const n = selected.size;
  $('bulkBar').classList.toggle('hidden', n === 0);
  $('bulkCount').textContent = `${n} selected`;
  /* the due button shows the shared date when the selection agrees on one */
  if (n) {
    const dates = new Set(selectedCards().map(({ card }) => card.due || ''));
    const label = $('bulkDueLabel');
    if (dates.size === 1) {
      const only = [...dates][0];
      label.textContent = only ? fmtDue({ due: only }) : 'Due date';
    } else {
      label.textContent = 'Due date';
    }
  }
}
function setView(view) {
  if (!VIEWS.includes(view)) return;
  state.settings.view = view;
  save(); render();
}
const viewRoot = () => $('viewRoot');

/* ============================================================
   BOARD VIEW
   ============================================================ */
function renderBoardView() {
  const board = activeBoard();
  viewRoot().innerHTML = '<div id="listsContainer" class="flex gap-3 items-start"></div>';
  const container = $('listsContainer');

  board.lists.forEach(list => {
    const el = document.createElement('div');
    el.className = 'list-column';
    el.dataset.listId = list.id;
    const cards = list.cards.filter(visibleCard);
    const count = list.cards.filter(c => !c.archived).length;
    const over = list.wipLimit > 0 && count > list.wipLimit;
    const limit = renderLimit.get(list.id) || CHUNK;
    const shown = cards.slice(0, limit);

    el.innerHTML = `
      <div class="list-head group">
        <button class="list-drag-handle" data-list-id="${list.id}" title="Drag list" aria-label="Reorder list">${ICONS.drag}</button>
        <h2 class="list-title" data-list-id="${list.id}">${esc(list.title)}</h2>
        <span class="list-count ${over ? 'over' : ''}" data-count-for="${list.id}" title="${list.wipLimit ? `WIP limit ${list.wipLimit}` : ''}">${count}${list.wipLimit ? '/' + list.wipLimit : ''}</span>
        <button class="list-menu-btn" data-list-id="${list.id}" title="List actions" aria-haspopup="menu">${ICONS.ellipsis}</button>
      </div>
      <div class="cards-container" data-list-id="${list.id}">${shown.map(c => cardHTML(c, list.id)).join('')}</div>
      ${cards.length > shown.length ? `<button class="load-more" data-list-id="${list.id}">Show ${Math.min(CHUNK, cards.length - shown.length)} more (${cards.length - shown.length} left)</button>` : ''}
      <button class="add-card-btn" data-list-id="${list.id}">${ICONS.plus} Add a card</button>`;
    container.appendChild(el);
    initCardSortable(el.querySelector('.cards-container'), list.id);
  });

  const addList = document.createElement('button');
  addList.className = 'add-list-btn';
  addList.innerHTML = `${ICONS.plus} Add another list`;
  /* click is handled by the delegated #viewRoot listener — no inline handler, or it fires twice */
  container.appendChild(addList);

  initListSortable(container);
  container.querySelectorAll('[data-cover-url]').forEach(el => {
    const url = cachedAsset(el.dataset.coverUrl);
    if (url) el.style.backgroundImage = `url('${url}')`;
  });
}

function cardHTML(card, listId) {
  const labels = card.labels.map(id => {
    const l = getLabel(id);
    return l ? `<div class="label-chip" style="background:${l.bg}" title="${l.name}"></div>` : '';
  }).join('');
  const s = checkStats(card);
  const cover = card.cover ? coverHTML(card) : '';
  const cf = Object.entries(card.customFields).map(([k, v]) =>
    v ? `<div class="card-cf"><span>${esc(k)}:</span> ${esc(v)}</div>` : '').join('');
  const aging = state.settings.cardAging && daysAgo(card.enteredAt) >= AGE_DAYS ? ' aging' : '';
  const isSel = selected.has(card.id);
  const stickers = card.stickers.length
    ? `<div class="card-stickers">${card.stickers.map(x => `<span>${esc(x)}</span>`).join('')}</div>` : '';
  const colorBar = card.color ? `<span class="card-color" style="background:${card.color}"></span>` : '';

  let dueBadge = '';
  if (card.due) {
    const t0 = today();
    let cls = 'badge-neutral';
    if (isOverdue(card)) cls = 'badge-overdue';
    else if (card.due === t0) cls = 'badge-due-soon';
    else if (s.total && s.done === s.total) cls = 'badge-done';
    dueBadge = `<span class="card-badge ${cls}">${ICONS.calendar}${fmtDue(card)}</span>`;
  }

  return `
    <div class="card${aging}${isSel ? ' is-selected' : ''}" data-card-id="${card.id}" data-list-id="${listId}" tabindex="0" role="button" aria-label="${esc(card.title)}">
      ${colorBar}
      ${stickers}
      ${cover}
      <div class="card-body">
        ${labels ? `<div class="card-labels">${labels}</div>` : ''}
        <div class="card-title-row">
          <button class="card-check" data-check-id="${card.id}" aria-label="Select card" aria-pressed="${isSel}" tabindex="-1">${isSel ? ICONS.check : ''}</button>
          <p class="card-title">${esc(card.title)}</p>
        </div>
        ${cf}
        <div class="card-foot">
          <div class="card-meta">
            ${s.total ? `<span class="${s.done === s.total ? 'text-t-green' : ''}">${ICONS.checklist}${s.done}/${s.total}</span>` : ''}
            ${card.comments.length ? `<span>${ICONS.comment}${card.comments.length}</span>` : ''}
            ${card.attachments.length ? `<span>${ICONS.attachment}${card.attachments.length}</span>` : ''}
            ${card.repeat !== 'none' ? `<span title="Repeats ${card.repeat}">${ICONS.repeat}</span>` : ''}
            ${dueBadge}
          </div>
        </div>
      </div>
    </div>`;
}
function coverHTML(card) {
  const cover = card.cover;
  if (cover.type === 'image') {
    return `<div class="card-cover cover-image" data-cover-url="${cover.value}"></div>`;
  }
  return `<div class="card-cover" style="background:${cover.value}"></div>`;
}

/* ============================================================
   DRAG & DROP
   ============================================================ */
function initCardSortable(container, listId) {
  if (typeof Sortable === 'undefined') return;
  Sortable.create(container, {
    group: 'cards', animation: 150, ghostClass: 'sortable-ghost', dragClass: 'sortable-drag',
    onStart: () => pushUndo(),
    onEnd: (evt) => {
      const cardId = evt.item.dataset.cardId;
      const from = findList(evt.from.dataset.listId);
      const to = findList(evt.to.dataset.listId);
      if (!cardId || !from || !to) return;

      /* multi-select drag: move every selected card along with this one */
      const ids = selected.has(cardId) && selected.size > 1 ? [...selected] : [cardId];

      const prevId = evt.item.previousElementSibling?.dataset?.cardId;
      const nextId = evt.item.nextElementSibling?.dataset?.cardId;
      let at;
      if (prevId) {
        const i = to.cards.findIndex(c => c.id === prevId);
        at = i === -1 ? to.cards.length : i + 1;
      } else if (nextId) {
        const i = to.cards.findIndex(c => c.id === nextId);
        at = i === -1 ? 0 : i;
      } else at = to.cards.length;

      const moved = [];
      ids.forEach(id => {
        const idx = from.cards.findIndex(c => c.id === id);
        if (idx === -1) return;
        const [card] = from.cards.splice(idx, 1);
        if (from.id !== to.id) card.enteredAt = Date.now();
        moved.push(card);
      });
      if (!moved.length) return;
      to.cards.splice(at, 0, ...moved);
      save(); render();
      if (from.id !== to.id) {
        moved.forEach(card => runRules(to.id, card, 'move'));
        logActivity('move', `${moved.length > 1 ? moved.length + ' cards' : `"${moved[0].title}"`} → ${to.title}`, { listId: to.id, cardId: moved[0].id });
      }
    },
  });
}

function initListSortable(container) {
  if (typeof Sortable === 'undefined') return;
  Sortable.create(container, {
    animation: 150, draggable: '.list-column', handle: '.list-drag-handle', ghostClass: 'list-ghost',
    onStart: () => pushUndo(),
    onEnd: () => {
      const order = Array.from(container.querySelectorAll('.list-column')).map(el => el.dataset.listId);
      activeBoard().lists.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
      save(); render();
    },
  });
}

/* ============================================================
   LIST INTERACTIONS
   ============================================================ */
function startTitleEdit(h) {
  if (!h) return;
  const list = findList(h.dataset.listId);
  if (!list) return;
  const input = document.createElement('input');
  input.value = list.title;
  input.className = 'list-title-input';
  h.replaceWith(input);
  input.focus(); input.select();
  input.onblur = () => {
    pushUndo();
    list.title = input.value.trim() || 'Untitled';
    save(); render();
  };
  input.onkeydown = e => {
    if (e.key === 'Enter') input.blur();
    else if (e.key === 'Escape') { input.onblur = null; render(); }
  };
}

function startAddCard(btn) {
  const listId = btn.dataset.listId;
  const wrap = document.createElement('div');
  wrap.className = 'add-card-composer';
  wrap.innerHTML = `<textarea rows="2" placeholder="Enter a title…" aria-label="New card title"></textarea>
    <div class="flex gap-2 mt-1">
      <button class="btn-primary text-sm px-3 py-1.5" data-act="submit">Add card</button>
      <button class="btn-secondary text-sm px-2 py-1.5" data-act="cancel" aria-label="Cancel">${ICONS.close}</button>
    </div>`;
  btn.replaceWith(wrap);
  const ta = wrap.querySelector('textarea');
  ta.focus();
  const submit = () => {
    const title = ta.value.trim();
    if (!title) return render();
    pushUndo();
    const card = mkCard(title, Date.now());
    findList(listId)?.cards.push(card);
    logActivity('create', `Created "${title}"`, { listId, cardId: card.id });
    save(); render();
    runRules(listId, card, 'create');
  };
  wrap.querySelector('[data-act="submit"]').onclick = submit;
  wrap.querySelector('[data-act="cancel"]').onclick = () => render();
  ta.onkeydown = e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); submit(); }
    if (e.key === 'Escape') render();
  };
}

function startWipEdit(listId) {
  const list = findList(listId);
  if (!list) return;
  const badge = document.querySelector(`[data-count-for="${listId}"]`);
  if (!badge) return;
  const input = document.createElement('input');
  input.type = 'number'; input.min = '0'; input.max = '99';
  input.value = String(list.wipLimit || 0);
  input.className = 'wip-input';
  input.title = 'WIP limit (0 = none)';
  badge.replaceWith(input);
  input.focus(); input.select();
  input.onblur = () => {
    pushUndo();
    list.wipLimit = clamp(Number(input.value) || 0, 0, 99);
    save(); render();
  };
  input.onkeydown = e => {
    if (e.key === 'Enter') input.blur();
    if (e.key === 'Escape') { input.onblur = null; render(); }
  };
}

function openListMenu(anchor, listId) {
  const list = findList(listId);
  if (!list) return;
  openPopMenu(anchor, [
    { label: 'Rename list', onClick: () => { render(); startTitleEdit(document.querySelector(`.list-title[data-list-id="${listId}"]`)); } },
    { label: 'Copy list', onClick: () => {
      pushUndo();
      const copy = JSON.parse(JSON.stringify(list));
      copy.id = uid('l'); copy.title = list.title + ' (copy)';
      copy.cards.forEach(c => {
        c.id = uid('c');
        c.checklists.forEach(cl => { cl.id = uid('cl'); cl.items.forEach(i => { i.id = uid('ci'); }); });
        c.comments.forEach(x => { x.id = uid('cm'); });
        c.attachments.forEach(x => { x.id = uid('a'); });
      });
      const idx = activeBoard().lists.findIndex(l => l.id === listId);
      activeBoard().lists.splice(idx + 1, 0, copy);
      save(); render();
    }},
    { label: `WIP limit${list.wipLimit ? ' (' + list.wipLimit + ')' : ''}`, onClick: () => startWipEdit(listId) },
    { label: 'Move all cards…', onClick: () => openMovePanel({ mode: 'move-all', fromListId: listId }) },
    { label: 'Sort by due date', onClick: () => { pushUndo(); list.cards.sort((a, b) => (a.due || '9999-99-99').localeCompare(b.due || '9999-99-99')); save(); render(); } },
    { label: 'Sort by title', onClick: () => { pushUndo(); list.cards.sort((a, b) => a.title.localeCompare(b.title)); save(); render(); } },
    { label: 'Sort by newest', onClick: () => { pushUndo(); list.cards.sort((a, b) => b.createdAt - a.createdAt); save(); render(); } },
    { label: 'Archive all cards', onClick: () => {
      pushUndo();
      const n = list.cards.filter(c => !c.archived).length;
      list.cards.forEach(c => { c.archived = true; });
      logActivity('archive', `Archived ${n} card(s) from ${list.title}`, { listId });
      save(); render();
      toast(`Archived ${n} card${n === 1 ? '' : 's'}`, 'success', { label: 'Undo', onClick: undo });
    }},
    { label: 'Delete completed cards', danger: true, onClick: () => {
      const doomed = list.cards.filter(isComplete);
      if (!doomed.length) return toast('No completed cards in this list');
      askConfirm({
        title: 'Delete completed cards?',
        message: `${doomed.length} card${doomed.length === 1 ? '' : 's'} will be removed from "${list.title}". You can undo this.`,
        confirmLabel: 'Delete',
        onConfirm: () => {
          pushUndo();
          list.cards = list.cards.filter(c => !isComplete(c));
          save(); render();
        },
      });
    }},
    { label: 'Archive list', danger: true, onClick: () => {
      askConfirm({
        title: 'Archive this list?',
        message: `"${list.title}" and its ${plural(list.cards.length, 'card')} move to the archive. You can restore it later.`,
        confirmLabel: 'Archive',
        danger: false,
        onConfirm: () => {
          pushUndo();
          const board = activeBoard();
          board.archivedLists.unshift({ id: list.id, title: list.title, archivedAt: Date.now(), cards: list.cards });
          board.lists = board.lists.filter(l => l.id !== listId);
          logActivity('archive', `Archived list "${list.title}"`, { listId });
          save(); render();
          toast('List archived', 'success');
        },
      });
    }},
    { label: 'Delete list', danger: true, onClick: () => {
      askConfirm({
        title: 'Delete this list?',
        message: `"${list.title}" and its ${plural(list.cards.length, 'card')} will be deleted. You can undo with Ctrl+Z.`,
        confirmLabel: 'Delete',
        onConfirm: () => {
          pushUndo();
          activeBoard().lists = activeBoard().lists.filter(l => l.id !== listId);
          save(); render();
        },
      });
    }},
  ], 210);
}

/* ============================================================
   VIEW: agenda (next 7 days)
   ============================================================ */
function renderAgendaView() {
  const days = 8;
  const start = today();
  const dated = allCards().filter(({ card }) => visibleCard(card) && card.due)
    .sort((a, b) => (a.card.due + (a.card.dueTime || '')).localeCompare(b.card.due + (b.card.dueTime || '')));
  const overdue = dated.filter(({ card }) => isOverdue(card));
  const groups = [];
  for (let i = 0; i < days; i++) {
    const key = addDaysStr(start, i);
    const items = dated.filter(({ card }) => card.due === key && !isOverdue(card));
    if (items.length || i === 0) groups.push({ key, items, label: dayLabel(key) });
  }
  const later = dated.filter(({ card }) => !isOverdue(card) && card.due > addDaysStr(start, days - 1));

  const cardRow = ({ list, card }) => `
    <button class="agenda-item" data-card-id="${card.id}" data-list-id="${list.id}">
      <span class="agenda-time">${card.dueTime || ''}</span>
      <span class="agenda-title">${esc(card.title)}</span>
      <span class="agenda-meta">${esc(list.title)}</span>
    </button>`;

  viewRoot().innerHTML = `
    <div class="view-panel">
      <h2 class="view-title mb-3">Upcoming</h2>
      ${overdue.length ? `<div class="agenda-group is-overdue">
        <h3 class="agenda-head">${t('overdue')} · ${overdue.length}</h3>
        ${overdue.map(cardRow).join('')}
      </div>` : ''}
      ${groups.map(g => `<div class="agenda-group">
        <h3 class="agenda-head">${esc(g.label)}</h3>
        ${g.items.length ? g.items.map(cardRow).join('') : '<p class="text-sm text-t-muted italic px-1">Nothing due.</p>'}
      </div>`).join('')}
      ${later.length ? `<div class="agenda-group">
        <h3 class="agenda-head">Later · ${later.length}</h3>
        ${later.slice(0, 20).map(cardRow).join('')}
      </div>` : ''}
    </div>`;
}
function dayLabel(key) {
  const t0 = today();
  if (key === t0) return t('today');
  if (key === addDaysStr(t0, 1)) return t('tomorrow');
  return new Date(key + 'T00:00:00').toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' });
}

/* ============================================================
   VIEW: calendar (with drag-to-reschedule)
   ============================================================ */
function renderCalendarView() {
  const base = calView || (calView = { y: new Date().getFullYear(), m: new Date().getMonth() });
  const monthName = new Date(base.y, base.m, 1).toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
  const offset = (new Date(base.y, base.m, 1).getDay() + 6) % 7;
  const days = new Date(base.y, base.m + 1, 0).getDate();
  const prevDays = new Date(base.y, base.m, 0).getDate();
  const byDate = new Map();
  allCards().filter(({ card }) => visibleCard(card) && card.due).forEach(x => {
    if (!byDate.has(x.card.due)) byDate.set(x.card.due, []);
    byDate.get(x.card.due).push(x);
  });

  let cells = '';
  for (let i = 0; i < 42; i++) {
    const n = i - offset + 1;
    let out = false, dd = n, mm = base.m;
    if (n < 1) { out = true; mm = base.m - 1; dd = prevDays + n; }
    else if (n > days) { out = true; mm = base.m + 1; dd = n - days; }
    const date = new Date(base.y, mm, dd);
    const key = localDateStr(date);
    const items = byDate.get(key) || [];
    cells += `<div class="cal-cell${out ? ' is-out' : ''}${key === today() ? ' is-today' : ''}" data-date="${key}">
      <div class="cal-date">${dd}</div>
      <div class="cal-items">
        ${items.slice(0, 5).map(({ list, card }) => `<button class="cal-chip${isOverdue(card) ? ' is-overdue' : ''}" draggable="true" data-card-id="${card.id}" data-list-id="${list.id}" title="${esc(card.title)}">${esc(card.title)}</button>`).join('')}
        ${items.length > 5 ? `<div class="cal-more">+${items.length - 5} more</div>` : ''}
      </div>
    </div>`;
  }

  viewRoot().innerHTML = `
    <div class="view-panel">
      <div class="flex items-center justify-between mb-3">
        <h2 class="view-title">${monthName}</h2>
        <div class="flex gap-1">
          <button class="cal-nav" id="calPrev" aria-label="Previous month">‹</button>
          <button class="cal-nav" id="calToday">Today</button>
          <button class="cal-nav" id="calNext" aria-label="Next month">›</button>
        </div>
      </div>
      <div class="cal-grid-head">${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d => `<div>${d}</div>`).join('')}</div>
      <div class="cal-grid">${cells}</div>
      <p class="text-xs text-t-muted mt-2">Drag a card to another day to reschedule it.</p>
    </div>`;

  $('calPrev').onclick = () => { calView.m -= 1; if (calView.m < 0) { calView.m = 11; calView.y -= 1; } renderCalendarView(); };
  $('calNext').onclick = () => { calView.m += 1; if (calView.m > 11) { calView.m = 0; calView.y += 1; } renderCalendarView(); };
  $('calToday').onclick = () => { const d = new Date(); calView = { y: d.getFullYear(), m: d.getMonth() }; renderCalendarView(); };

  viewRoot().querySelectorAll('.cal-chip').forEach(chip => {
    chip.addEventListener('dragstart', e => {
      e.dataTransfer.setData('text/plain', chip.dataset.cardId);
      e.dataTransfer.effectAllowed = 'move';
      chip.classList.add('is-dragging');
    });
    chip.addEventListener('dragend', () => chip.classList.remove('is-dragging'));
  });
  viewRoot().querySelectorAll('.cal-cell').forEach(cell => {
    cell.addEventListener('dragover', e => { e.preventDefault(); cell.classList.add('is-drop'); });
    cell.addEventListener('dragleave', () => cell.classList.remove('is-drop'));
    cell.addEventListener('drop', e => {
      e.preventDefault();
      cell.classList.remove('is-drop');
      const cardId = e.dataTransfer.getData('text/plain');
      if (!cardId || !cell.dataset.date) return;
      const found = allCards().find(x => x.card.id === cardId);
      if (!found) return;
      pushUndo();
      found.card.due = cell.dataset.date;
      found.card.updatedAt = Date.now();
      logActivity('reschedule', `"${found.card.title}" → ${cell.dataset.date}`, { listId: found.list.id, cardId });
      save(); render();
      toast('Rescheduled', 'success');
    });
  });
}

/* ============================================================
   VIEW: timeline
   ============================================================ */
function renderTimelineView() {
  const board = activeBoard();
  const days = 28;
  const start = today();
  const dates = Array.from({ length: days }, (_, i) => addDaysStr(start, i));
  const rows = board.lists.map(list => {
    const placed = new Map();
    list.cards.filter(c => visibleCard(c) && c.due && c.due >= start && c.due <= dates[days - 1]).forEach(c => {
      const col = dates.indexOf(c.due) + 2;
      if (!placed.has(col)) placed.set(col, []);
      placed.get(col).push(c);
    });
    const undated = list.cards.filter(c => visibleCard(c) && !c.due).length;
    const cells = dates.map((d, i) => {
      const items = placed.get(i + 2) || [];
      return `<div class="tl-cell">
        ${items.map(c => `<button class="tl-chip" data-card-id="${c.id}" data-list-id="${list.id}" title="${esc(c.title)} · ${c.due}">${esc(c.title)}</button>`).join('')}
      </div>`;
    }).join('');
    return `<div class="tl-row">
      <div class="tl-label"><span>${esc(list.title)}</span>${undated ? `<span class="tl-undated">${undated} undated</span>` : ''}</div>
      ${cells}
    </div>`;
  }).join('');

  viewRoot().innerHTML = `
    <div class="view-panel overflow-x-auto">
      <h2 class="view-title mb-3">Timeline · next 28 days</h2>
      <div class="tl-grid" style="grid-template-columns:140px repeat(${days}, minmax(38px,1fr))">
        <div></div>
        ${dates.map(d => {
          const dt = new Date(d + 'T00:00:00');
          const weekend = dt.getDay() === 0 || dt.getDay() === 6;
          return `<div class="tl-head${d === today() ? ' is-today' : ''}${weekend ? ' is-weekend' : ''}">
            <span>${dt.toLocaleDateString(undefined, { weekday: 'narrow' })}</span>
            <strong>${dt.getDate()}</strong>
          </div>`;
        }).join('')}
        ${rows}
      </div>
    </div>`;
}

/* ============================================================
   VIEW: table (inline editing)
   ============================================================ */
function renderTableView() {
  const rows = allCards().filter(({ card }) => visibleCard(card));
  const key = tableSort.key, dir = tableSort.dir;
  const val = (r, k) => {
    if (k === 'list') return r.list.title.toLowerCase();
    if (k === 'title') return r.card.title.toLowerCase();
    if (k === 'due') return r.card.due || '9999-99-99';
    if (k === 'labels') return r.card.labels.join(',');
    if (k === 'check') { const s = checkStats(r.card); return s.total ? s.done / s.total : -1; }
    return '';
  };
  rows.sort((a, b) => String(val(a, key)).localeCompare(String(val(b, key))) * dir);
  const head = (k, label) => `<th><button data-sort="${k}" class="th-btn">${label}${key === k ? (dir > 0 ? ' ▲' : ' ▼') : ''}</button></th>`;

  viewRoot().innerHTML = `
    <div class="view-panel overflow-x-auto">
      <h2 class="view-title mb-3">Table · ${rows.length} cards</h2>
      <table class="data-table">
        <thead><tr>${head('title','Card')}${head('list','List')}${head('labels','Labels')}${head('due','Due')}${head('check','Checklist')}<th>Files</th></tr></thead>
        <tbody>
          ${rows.map(({ list, card }) => {
            const s = checkStats(card);
            const labels = card.labels.map(getLabel).filter(Boolean)
              .map(l => `<span class="dot" style="background:${l.bg}" title="${l.name}"></span>`).join('');
            return `<tr class="row" data-card-id="${card.id}" data-list-id="${list.id}">
              <td class="cell-title" data-edit="title">${esc(card.title)}${card.archived ? ' <span class="text-xs text-t-muted">(archived)</span>' : ''}</td>
              <td>${esc(list.title)}</td>
              <td><span class="flex gap-1">${labels || '<span class="text-t-muted">—</span>'}</span></td>
              <td data-edit="due">${card.due ? `<span class="card-badge ${isOverdue(card) ? 'badge-overdue' : card.due === today() ? 'badge-due-soon' : 'badge-neutral'}">${fmtDue(card)}</span>` : '<span class="text-t-muted">—</span>'}</td>
              <td>${s.total ? `${s.done}/${s.total}` : '<span class="text-t-muted">—</span>'}</td>
              <td>${card.attachments.length || '<span class="text-t-muted">—</span>'}</td>
            </tr>`;
          }).join('')}
        </tbody>
      </table>
      <p class="text-xs text-t-muted mt-2">Click a title or due date to edit it inline.</p>
    </div>`;

  viewRoot().querySelectorAll('[data-sort]').forEach(btn => {
    btn.onclick = () => {
      const k = btn.dataset.sort;
      if (tableSort.key === k) tableSort.dir *= -1;
      else tableSort = { key: k, dir: 1 };
      renderTableView();
    };
  });
  viewRoot().querySelectorAll('[data-edit]').forEach(cell => {
    cell.onclick = (e) => {
      e.stopPropagation();
      const row = cell.closest('tr');
      const card = findCard(row.dataset.listId, row.dataset.cardId);
      if (!card) return;
      if (cell.dataset.edit === 'title') {
        const input = document.createElement('input');
        input.className = 'field';
        input.value = card.title;
        cell.replaceChildren(input);
        input.focus(); input.select();
        const commit = () => {
          const v = input.value.trim();
          if (v && v !== card.title) { pushUndo(); card.title = v; card.updatedAt = Date.now(); save(); }
          renderTableView();
        };
        input.onblur = commit;
        input.onkeydown = ev => { if (ev.key === 'Enter') input.blur(); if (ev.key === 'Escape') { input.onblur = null; renderTableView(); } };
      } else {
        const input = document.createElement('input');
        input.type = 'date';
        input.className = 'field';
        input.value = card.due || '';
        cell.replaceChildren(input);
        input.focus();
        const commit = () => {
          const v = input.value || null;
          if (v !== card.due) { pushUndo(); card.due = v; card.updatedAt = Date.now(); save(); }
          renderTableView();
        };
        input.onchange = commit;
        input.onblur = commit;
      }
    };
  });
}

/* ============================================================
   VIEW: dashboard
   ============================================================ */
function renderDashboardView() {
  const board = activeBoard();
  const cards = allCards().filter(({ card }) => !card.archived);
  const total = cards.length;
  const done = cards.filter(({ card }) => isComplete(card)).length;
  const overdue = cards.filter(({ card }) => isOverdue(card)).length;
  const withDue = cards.filter(({ card }) => card.due).length;
  const items = cards.flatMap(({ card }) => checkItems(card));
  const totalChecks = items.length;
  const doneChecks = items.filter(i => i.done).length;
  const archived = board.lists.flatMap(l => l.cards.filter(c => c.archived)).length;

  const perList = board.lists.map(l => {
    const n = l.cards.filter(c => !c.archived).length;
    const max = Math.max(1, ...board.lists.map(x => x.cards.filter(c => !c.archived).length));
    return `<div class="bar-row">
      <span class="bar-label">${esc(l.title)}</span>
      <span class="bar-track"><span class="bar-fill" style="width:${Math.round(n / max * 100)}%"></span></span>
      <span class="bar-value">${n}${l.wipLimit ? '/' + l.wipLimit : ''}</span>
    </div>`;
  }).join('');

  const byLabel = LABEL_COLORS.map(l => ({ ...l, n: cards.filter(({ card }) => card.labels.includes(l.id)).length })).filter(l => l.n);
  const nextWeek = cards.filter(({ card }) => card.due && card.due >= today() && card.due <= addDaysStr(today(), 7));
  const upcoming = nextWeek.slice(0, 6).map(({ list, card }) => `
    <button class="dash-row" data-card-id="${card.id}" data-list-id="${list.id}">
      <span class="text-t-ink truncate">${esc(card.title)}</span>
      <span class="text-xs text-t-muted shrink-0">${esc(fmtDue(card))} · ${esc(list.title)}</span>
    </button>`).join('') || '<p class="text-sm text-t-muted italic">Nothing due this week.</p>';

  viewRoot().innerHTML = `
    <div class="view-panel">
      <h2 class="view-title mb-3">Dashboard · ${esc(board.title)}</h2>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div class="stat-card blue"><div class="stat-num">${total}</div><div class="stat-label">Cards</div></div>
        <div class="stat-card green"><div class="stat-num">${done}</div><div class="stat-label">Completed</div></div>
        <div class="stat-card red"><div class="stat-num">${overdue}</div><div class="stat-label">Overdue</div></div>
        <div class="stat-card amber"><div class="stat-num">${withDue}</div><div class="stat-label">With due date</div></div>
      </div>
      <div class="grid md:grid-cols-2 gap-4 mt-4">
        <div class="panel-block">
          <h3 class="panel-heading">Cards per list</h3>
          ${perList}
          <p class="text-xs text-t-muted mt-2">${archived} archived</p>
        </div>
        <div class="panel-block">
          <h3 class="panel-heading">Checklist progress</h3>
          <div class="progress-track"><div class="progress-fill" style="width:${totalChecks ? Math.round(doneChecks / totalChecks * 100) : 0}%"></div></div>
          <p class="text-xs text-t-muted mt-1">${doneChecks} / ${totalChecks} items</p>
          ${byLabel.length ? `<h3 class="panel-heading mt-4">Labels</h3><div class="flex flex-wrap gap-2 mt-1">
            ${byLabel.map(l => `<span class="label-stat"><span class="dot" style="background:${l.bg}"></span>${l.name} ${l.n}</span>`).join('')}
          </div>` : ''}
        </div>
      </div>
      <div class="panel-block mt-4">
        <h3 class="panel-heading">Due this week</h3>
        <div class="space-y-1 mt-1">${upcoming}</div>
      </div>
    </div>`;
}

/* ============================================================
   VIEW EVENT DELEGATION
   ============================================================ */
$('viewRoot').addEventListener('click', e => {
  const check = e.target.closest('[data-check-id]');
  if (check) {
    e.stopPropagation();
    const id = check.dataset.checkId;
    if (selected.has(id)) selected.delete(id); else selected.add(id);
    render();
    return;
  }
  const menuBtn = e.target.closest('.list-menu-btn');
  if (menuBtn) { e.stopPropagation(); openListMenu(menuBtn, menuBtn.dataset.listId); return; }
  const title = e.target.closest('.list-title');
  if (title) { startTitleEdit(title); return; }
  const addBtn = e.target.closest('.add-card-btn');
  if (addBtn) { startAddCard(addBtn); return; }
  const more = e.target.closest('.load-more');
  if (more) { renderLimit.set(more.dataset.listId, (renderLimit.get(more.dataset.listId) || CHUNK) + CHUNK); render(); return; }
  const addList = e.target.closest('.add-list-btn');
  if (addList) {
    pushUndo();
    activeBoard().lists.push({ id: uid('l'), title: 'New List', wipLimit: 0, cards: [] });
    save(); render();
    return;
  }
  const cell = e.target.closest('[data-edit]');
  if (cell) return; /* handled by the table's own listener */
  const cardEl = e.target.closest('[data-card-id]');
  if (cardEl) {
    if (e.ctrlKey || e.metaKey) {
      const id = cardEl.dataset.cardId;
      if (selected.has(id)) selected.delete(id); else selected.add(id);
      render();
      return;
    }
    openCardModal(cardEl.dataset.listId, cardEl.dataset.cardId);
  }
});

/* touch swipe on cards: left = archive, right = select */
let swipeStart = null;
$('viewRoot').addEventListener('touchstart', e => {
  const cardEl = e.target.closest('.card');
  if (!cardEl || e.touches.length !== 1) return;
  swipeStart = { x: e.touches[0].clientX, y: e.touches[0].clientY, el: cardEl };
}, { passive: true });
$('viewRoot').addEventListener('touchend', e => {
  if (!swipeStart) return;
  const dx = e.changedTouches[0].clientX - swipeStart.x;
  const dy = e.changedTouches[0].clientY - swipeStart.y;
  const el = swipeStart.el;
  swipeStart = null;
  if (Math.abs(dx) < 90 || Math.abs(dy) > 60) return;
  const listId = el.dataset.listId;
  const cardId = el.dataset.cardId;
  if (dx < 0) {
    const card = findCard(listId, cardId);
    if (!card) return;
    pushUndo();
    card.archived = true;
    logActivity('archive', `Archived "${card.title}"`, { listId, cardId });
    save(); render();
    toast('Card archived', 'success', { label: 'Undo', onClick: undo });
  } else {
    if (selected.has(cardId)) selected.delete(cardId); else selected.add(cardId);
    render();
  }
}, { passive: true });

/* keyboard: roving focus across cards, Enter opens, X selects */
$('viewRoot').addEventListener('keydown', e => {
  if (e.target.closest('input, textarea, select, [contenteditable="true"]')) return;
  const cardEl = e.target.closest('.card, .agenda-item, [data-card-id]');
  if (!cardEl) return;
  const cards = [...document.querySelectorAll('.card')];
  const idx = cards.indexOf(cardEl);
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    openCardModal(cardEl.dataset.listId, cardEl.dataset.cardId);
  } else if (e.key.toLowerCase() === 'x') {
    e.preventDefault();
    const id = cardEl.dataset.cardId;
    if (selected.has(id)) selected.delete(id); else selected.add(id);
    render();
    setTimeout(() => document.querySelector(`.card[data-card-id="${id}"]`)?.focus(), 10);
  } else if (['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'].includes(e.key) && idx !== -1) {
    e.preventDefault();
    let next = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      const delta = e.key === 'ArrowRight' ? 1 : -1;
      next = cards[idx + delta];
      if (!next) {
        const lists = [...document.querySelectorAll('.list-column')];
        const cur = cardEl.closest('.list-column');
        const li = lists.indexOf(cur) + delta;
        if (li >= 0 && li < lists.length) next = lists[li].querySelector('.card');
      }
    } else {
      next = cards[idx + (e.key === 'ArrowDown' ? 1 : -1)];
    }
    if (next) next.focus();
  }
});


/* ============================================================
   CARD MODAL
   ============================================================ */
const els = {
  title: $('cardTitleInput'),
  desc: $('cardDescInput'),
  descPreview: $('cardDescPreview'),
  checklists: $('checklistContainer'),
  comments: $('commentsContainer'),
  newComment: $('newComment'),
  labels: $('labelPicker'),
  colors: $('colorPicker'),
  stickers: $('stickerPicker'),
  cover: $('coverPicker'),
  cf: $('customFieldsContainer'),
  attachments: $('attachmentsContainer'),
  fileInput: $('fileInput'),
  dueLabel: $('dueLabel'),
  dueHint: $('dueHint'),
  dueClear: $('dueClear'),
  dueTime: $('dueTime'),
  repeat: $('repeatSelect'),
};

let descPreviewOn = false;

async function openCardModal(listId, cardId) {
  const card = findCard(listId, cardId);
  if (!card) return;
  activeCtx = { listId, cardId };
  const ids = card.attachments.map(a => a.id);
  if (card.cover?.type === 'image') ids.push(card.cover.value);
  await preloadAssets(ids);
  refreshModal();
  $('cardModal').classList.remove('hidden');
  setTimeout(() => els.title.focus({ preventScroll: true }), 40);
}

function closeCardModal() {
  if (document.activeElement && $('cardModal').contains(document.activeElement)) document.activeElement.blur();
  $('cardModal').classList.add('hidden');
  activeCtx = null;
  descPreviewOn = false;
}

function refreshModal() {
  const card = currentCard();
  if (!card) { closeCardModal(); return; }
  els.title.value = card.title;
  els.desc.value = card.desc;
  els.dueTime.value = card.dueTime || '';
  els.repeat.value = card.repeat;
  renderDescPreview();
  renderDueField();
  closeCfComposer();
  renderChecklists(); renderComments(); renderColors(); renderStickers(); renderLabels(); renderCover(); renderCF(); renderAttachments();
  refreshAllSelects();
}

function renderDescPreview() {
  const card = currentCard();
  els.desc.classList.toggle('hidden', descPreviewOn);
  els.descPreview.classList.toggle('hidden', !descPreviewOn);
  $('descPreviewBtn').textContent = descPreviewOn ? 'Edit' : 'Preview';
  if (descPreviewOn && card) {
    els.descPreview.innerHTML = card.desc.trim() ? mdToHtml(card.desc) : '<p class="text-sm text-t-muted italic">Nothing to preview.</p>';
  }
}

function renderDueField() {
  const card = currentCard(); if (!card) return;
  if (card.due) {
    const diff = daysBetween(today(), card.due);
    els.dueLabel.textContent = fmtDue(card);
    els.dueLabel.className = 'truncate text-t-ink font-medium';
    els.dueHint.textContent = isOverdue(card) ? 'Overdue' : diff === 0 ? 'Due today' : diff === 1 ? 'Due tomorrow' : diff < 0 ? 'Overdue' : `Due in ${diff} days`;
    els.dueHint.className = 'text-[11px] mt-1 ' + (isOverdue(card) ? 'text-t-red' : 'text-t-muted');
    els.dueClear.classList.remove('hidden');
  } else {
    els.dueLabel.textContent = 'Set a due date';
    els.dueLabel.className = 'truncate text-t-muted';
    els.dueHint.textContent = '';
    els.dueClear.classList.add('hidden');
  }
}

/* ---------- checklists (multiple) ---------- */
function renderChecklists() {
  const card = currentCard(); if (!card) return;
  els.checklists.innerHTML = '';
  if (!card.checklists.length) {
    els.checklists.innerHTML = '<p class="text-xs text-t-muted italic">No checklists yet.</p>';
  }
  card.checklists.forEach(cl => {
    const wrap = document.createElement('div');
    wrap.className = 'checklist-block';
    const done = cl.items.filter(i => i.done).length;
    wrap.innerHTML = `
      <div class="flex items-center gap-1.5">
        <input class="cl-title" value="${esc(cl.title)}" aria-label="Checklist title" />
        <span class="text-[11px] text-t-muted shrink-0">${done}/${cl.items.length}</span>
        <button class="cl-convert" title="Convert items to cards" aria-label="Convert items to cards">${ICONS.plus}</button>
        <button class="row-del cl-del" title="Delete checklist" aria-label="Delete checklist">${ICONS.close}</button>
      </div>
      <div class="check-items" data-cl="${cl.id}"></div>
      <div class="flex gap-1.5 mt-1.5">
        <input class="field flex-1 cl-new" placeholder="Add an item…" aria-label="Add checklist item" />
        <button class="btn-primary text-sm px-3 cl-add">Add</button>
      </div>`;

    const itemsWrap = wrap.querySelector('.check-items');
    cl.items.forEach(item => {
      const row = document.createElement('div');
      row.className = 'check-row group';
      row.dataset.id = item.id;
      row.innerHTML = `
        <span class="check-drag" title="Drag to reorder">${ICONS.drag}</span>
        <input type="checkbox" ${item.done ? 'checked' : ''} class="rounded text-t-blue focus:ring-t-blue" aria-label="${esc(item.text)}" />
        <span class="check-text ${item.done ? 'is-done' : ''}">${esc(item.text)}</span>
        <input type="date" class="check-due" value="${item.due || ''}" title="Item due date" aria-label="Item due date" />
        <button class="row-del" title="Delete item" aria-label="Delete item">${ICONS.close}</button>`;
      row.querySelector('input[type="checkbox"]').onchange = e => {
        const live = currentCard(); if (!live) return;
        const target = live.checklists.flatMap(c => c.items).find(x => x.id === item.id);
        if (!target) return;
        pushUndo(); target.done = e.target.checked;
        const c = currentCard();
        if (c) c.updatedAt = Date.now();
        save(); renderChecklists(); render();
        if (e.target.checked && isComplete(live)) onCardCompleted(live);
      };
      row.querySelector('.check-due').onchange = e => {
        const live = currentCard(); if (!live) return;
        const target = live.checklists.flatMap(c => c.items).find(x => x.id === item.id);
        if (!target) return;
        pushUndo(); target.due = e.target.value || null; save();
      };
      row.querySelector('.row-del').onclick = () => {
        const live = currentCard(); if (!live) return;
        pushUndo();
        live.checklists = live.checklists.map(c => c.id === cl.id ? { ...c, items: c.items.filter(x => x.id !== item.id) } : c);
        save(); renderChecklists(); render();
      };
      itemsWrap.appendChild(row);
    });
    if (typeof Sortable !== 'undefined') {
      Sortable.create(itemsWrap, {
        animation: 120, handle: '.check-drag',
        onEnd: () => {
          const live = currentCard(); if (!live) return;
          const target = live.checklists.find(c => c.id === cl.id);
          if (!target) return;
          const order = [...itemsWrap.children].map(el => el.dataset.id);
          target.items.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
          save(); renderChecklists();
        },
      });
    }

    const titleInput = wrap.querySelector('.cl-title');
    titleInput.onblur = () => {
      const live = currentCard(); if (!live) return;
      const target = live.checklists.find(c => c.id === cl.id);
      if (!target || target.title === titleInput.value) return;
      pushUndo(); target.title = titleInput.value.trim() || 'Checklist'; save();
    };
    wrap.querySelector('.cl-del').onclick = () => {
      const live = currentCard(); if (!live) return;
      askConfirm({
        title: 'Delete this checklist?',
        message: `"${cl.title}" and its ${plural(cl.items.length, 'item')} will be removed from this card.`,
        confirmLabel: 'Delete',
        onConfirm: () => {
          pushUndo(); live.checklists = live.checklists.filter(c => c.id !== cl.id);
          save(); renderChecklists(); render();
        },
      });
    };
    wrap.querySelector('.cl-convert').onclick = () => {
      const live = currentCard(); if (!live) return;
      const target = live.checklists.find(c => c.id === cl.id);
      if (!target || !target.items.length) return toast('This checklist is empty');
      const list = findList(activeCtx.listId);
      if (!list) return;
      askConfirm({
        title: 'Turn items into cards?',
        message: `${plural(target.items.length, 'checklist item')} become cards at the end of "${list.title}", and this checklist is removed.`,
        confirmLabel: 'Convert',
        danger: false,
        onConfirm: () => {
          pushUndo();
          target.items.forEach(item => {
            list.cards.push(mkCard(item.text, Date.now(), { labels: [...live.labels], due: item.due || null }));
          });
          live.checklists = live.checklists.filter(c => c.id !== cl.id);
          logActivity('convert', `Converted ${target.items.length} checklist item(s) to cards`, { listId: list.id, cardId: live.id });
          save(); renderChecklists(); render();
          toast('Converted to cards', 'success');
        },
      });
    };
    const addItem = () => {
      const text = wrap.querySelector('.cl-new').value.trim();
      if (!text) return;
      const live = currentCard(); if (!live) return;
      const target = live.checklists.find(c => c.id === cl.id);
      if (!target) return;
      pushUndo(); target.items.push({ id: uid('ci'), text, done: false, due: null });
      save(); renderChecklists(); render();
      const again = [...els.checklists.querySelectorAll('.checklist-block')].find(el => el.contains(itemsWrap))
        ?.querySelector('.cl-new');
      if (again) again.focus();
    };
    wrap.querySelector('.cl-add').onclick = addItem;
    wrap.querySelector('.cl-new').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); addItem(); } };
    els.checklists.appendChild(wrap);
  });
}

function onCardCompleted(card) {
  if (card.repeat === 'none') return;
  const list = findList(activeCtx.listId);
  if (!list) return;
  const next = JSON.parse(JSON.stringify(card));
  next.id = uid('c');
  next.done = false;
  next.archived = false;
  next.checklists = next.checklists.map(cl => ({ ...cl, id: uid('cl'), items: cl.items.map(i => ({ ...i, id: uid('ci'), done: false })) }));
  next.comments = [];
  next.attachments = [];
  if (card.due) {
    next.due = card.repeat === 'daily' ? addDaysStr(card.due, 1)
      : card.repeat === 'weekly' ? addDaysStr(card.due, 7)
      : addMonthsStr(card.due, 1);
  }
  next.createdAt = next.enteredAt = next.updatedAt = Date.now();
  list.cards.push(next);
  logActivity('repeat', `Repeated "${card.title}"`, { listId: list.id, cardId: next.id });
  toast('Next occurrence created', 'success');
}

/* ---------- comments: markdown + reactions ---------- */
function renderComments() {
  const card = currentCard(); if (!card) return;
  els.comments.innerHTML = '';
  if (!card.comments.length) { els.comments.innerHTML = '<p class="text-xs text-t-muted italic">No comments yet.</p>'; return; }
  card.comments.slice().reverse().forEach(cm => {
    const row = document.createElement('div');
    row.className = 'comment-row group';
    const reactions = Object.entries(cm.reactions || {}).filter(([, n]) => n > 0)
      .map(([emoji, n]) => `<button class="reaction is-on" data-emoji="${emoji}">${emoji}${n > 1 ? ' ' + n : ''}</button>`).join('');
    row.innerHTML = `
      <div class="flex-1 min-w-0">
        <span class="text-[11px] text-t-muted">${new Date(cm.ts).toLocaleString()}</span>
        <div class="markdown text-sm text-t-ink break-words">${mdToHtml(cm.text)}</div>
        <div class="flex items-center gap-1 mt-1">
          ${reactions}
          ${REACTIONS.map(e => `<button class="reaction-add" data-emoji="${e}" title="React ${e}">${e}</button>`).join('')}
        </div>
      </div>
      <button class="row-del" title="Delete comment" aria-label="Delete comment">${ICONS.close}</button>`;
    row.querySelectorAll('[data-emoji]').forEach(btn => {
      btn.onclick = () => {
        const live = currentCard(); if (!live) return;
        const target = live.comments.find(c => c.id === cm.id); if (!target) return;
        const emoji = btn.dataset.emoji;
        pushUndo();
        target.reactions = target.reactions || {};
        const cur = target.reactions[emoji] || 0;
        if (cur > 0) delete target.reactions[emoji]; else target.reactions[emoji] = cur + 1;
        save(); renderComments();
      };
    });
    row.querySelector('.row-del').onclick = () => {
      const live = currentCard(); if (!live) return;
      pushUndo(); live.comments = live.comments.filter(x => x.id !== cm.id);
      save(); renderComments(); render();
    };
    els.comments.appendChild(row);
  });
}

/* ---------- colour + stickers + labels ---------- */
function renderColors() {
  const card = currentCard(); if (!card) return;
  els.colors.innerHTML = '';
  CARD_COLORS.forEach(col => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `cover-swatch${card.color === col ? ' is-on' : ''}`;
    btn.style.background = col;
    btn.title = col;
    btn.setAttribute('aria-pressed', String(card.color === col));
    btn.onclick = () => {
      const live = currentCard(); if (!live) return;
      pushUndo();
      live.color = live.color === col ? null : col;
      save(); renderColors(); render();
    };
    els.colors.appendChild(btn);
  });
  const none = document.createElement('button');
  none.type = 'button';
  none.className = 'text-xs text-t-muted hover:underline px-1';
  none.textContent = 'None';
  none.onclick = () => { const live = currentCard(); if (!live) return; pushUndo(); live.color = null; save(); renderColors(); render(); };
  els.colors.appendChild(none);
}

function renderStickers() {
  const card = currentCard(); if (!card) return;
  els.stickers.innerHTML = '';
  STICKERS.forEach(emoji => {
    const on = card.stickers.includes(emoji);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `sticker-btn${on ? ' is-on' : ''}`;
    btn.textContent = emoji;
    btn.title = emoji;
    btn.setAttribute('aria-pressed', String(on));
    btn.onclick = () => {
      const live = currentCard(); if (!live) return;
      pushUndo();
      if (live.stickers.includes(emoji)) live.stickers = live.stickers.filter(s => s !== emoji);
      else if (live.stickers.length < 6) live.stickers.push(emoji);
      save(); renderStickers(); render();
    };
    els.stickers.appendChild(btn);
  });
}

function renderLabels() {
  const card = currentCard(); if (!card) return;
  els.labels.innerHTML = '';
  LABEL_COLORS.forEach(l => {
    const on = card.labels.includes(l.id);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'label-btn';
    btn.style.background = l.bg;
    btn.title = l.name;
    btn.setAttribute('aria-pressed', String(on));
    btn.innerHTML = on ? `<span class="text-white">${ICONS.check}</span>` : '';
    btn.onclick = () => {
      const live = currentCard(); if (!live) return;
      pushUndo();
      live.labels = on ? live.labels.filter(x => x !== l.id) : [...live.labels, l.id];
      save(); renderLabels(); render();
    };
    els.labels.appendChild(btn);
  });
}

function renderCover() {
  const card = currentCard(); if (!card) return;
  els.cover.innerHTML = '';
  COVER_COLORS.forEach(col => {
    const on = card.cover?.type === 'color' && card.cover.value === col;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `cover-swatch${on ? ' is-on' : ''}`;
    btn.style.background = col;
    btn.title = col;
    btn.onclick = () => {
      const live = currentCard(); if (!live) return;
      pushUndo();
      live.cover = on ? null : { type: 'color', value: col };
      save(); renderCover(); render();
    };
    els.cover.appendChild(btn);
  });
  if (card.cover?.type === 'image') {
    const url = cachedAsset(card.cover.value);
    const thumb = document.createElement('span');
    thumb.className = 'cover-thumb';
    if (url) thumb.style.backgroundImage = `url('${url}')`;
    thumb.title = 'Image cover';
    els.cover.appendChild(thumb);
  }
  const none = document.createElement('button');
  none.type = 'button';
  none.className = 'text-xs text-t-muted hover:underline px-1';
  none.textContent = 'None';
  none.onclick = () => { const live = currentCard(); if (!live) return; pushUndo(); live.cover = null; save(); renderCover(); render(); };
  els.cover.appendChild(none);
}

function renderCF() {
  const card = currentCard(); if (!card) return;
  els.cf.innerHTML = '';
  const defs = activeBoard().customFieldDefs;
  if (!defs.length) { els.cf.innerHTML = '<p class="text-xs text-t-muted italic">No custom fields.</p>'; return; }
  defs.forEach(def => {
    const row = document.createElement('div');
    row.className = 'flex items-end gap-1';
    row.innerHTML = `<div class="flex-1"><label class="text-xs text-t-muted">${esc(def.name)}</label>
      <input class="field w-full mt-0.5" value="${esc(card.customFields[def.name] || '')}" /></div>
      <button class="row-del p-2" title="Delete field" aria-label="Delete field">${ICONS.close}</button>`;
    row.querySelector('input').onblur = e => {
      const live = currentCard(); if (!live) return;
      live.customFields[def.name] = e.target.value;
      save(); render();
    };
    row.querySelector('.row-del').onclick = () => {
      askConfirm({
        title: 'Delete this field?',
        message: `"${def.name}" will be removed from every card on this board.`,
        confirmLabel: 'Delete',
        onConfirm: () => {
          pushUndo();
          activeBoard().customFieldDefs = activeBoard().customFieldDefs.filter(d => d.name !== def.name);
          allCards().forEach(({ card: c }) => { delete c.customFields[def.name]; });
          save(); renderCF(); render();
        },
      });
    };
    els.cf.appendChild(row);
  });
}

/* ---------- attachments ---------- */
function renderAttachments() {
  const card = currentCard(); if (!card) return;
  els.attachments.innerHTML = '';
  if (!card.attachments.length) return;
  card.attachments.forEach(a => {
    const url = cachedAsset(a.id);
    const isImg = (a.type || '').startsWith('image/');
    const row = document.createElement('div');
    row.className = 'attach-row';
    row.innerHTML = `
      <span class="attach-thumb">${isImg && url ? `<img src="${url}" alt="" />` : ICONS.file}</span>
      <span class="attach-info">
        <span class="attach-name" title="${esc(a.name)}">${esc(a.name)}</span>
        <span class="attach-size">${formatBytes(a.size)}</span>
      </span>
      ${isImg ? `<button class="attach-act cover-this" title="Use as cover" aria-label="Use as cover">${ICONS.image}</button>` : ''}
      <a class="attach-act" ${url ? `href="${url}" download="${esc(a.name)}"` : 'aria-disabled="true"'} title="Download" aria-label="Download">${ICONS.download}</a>
      <button class="attach-act danger" title="Remove" aria-label="Remove attachment">${ICONS.close}</button>`;
    const coverBtn = row.querySelector('.cover-this');
    if (coverBtn) coverBtn.onclick = () => {
      const live = currentCard(); if (!live) return;
      pushUndo();
      live.cover = { type: 'image', value: a.id };
      save(); renderCover(); render();
      toast('Cover updated', 'success');
    };
    row.querySelector('button.danger').onclick = async () => {
      const live = currentCard(); if (!live) return;
      pushUndo();
      live.attachments = live.attachments.filter(x => x.id !== a.id);
      if (live.cover?.type === 'image' && live.cover.value === a.id) live.cover = null;
      await dropAsset(a.id);
      save(); renderAttachments(); renderCover(); render();
    };
    els.attachments.appendChild(row);
  });
}

async function addFilesTo(listId, cardId, files) {
  const card = findCard(listId, cardId);
  if (!card) return;
  const list = Array.from(files || []);
  if (!list.length) return;
  let added = 0;
  for (const file of list) {
    if (file.size > MAX_ATTACHMENT) { toast(`${file.name} is over ${formatBytes(MAX_ATTACHMENT)}`, 'error'); continue; }
    const id = uid('a');
    try {
      await putAsset(id, file);
      card.attachments.push({ id, name: file.name, type: file.type, size: file.size });
      added++;
    } catch { toast(`Could not store ${file.name}`, 'error'); }
  }
  if (added) {
    pushUndo();
    logActivity('attach', `Added ${added} file(s) to "${card.title}"`, { listId, cardId });
    save();
    if (activeCtx && activeCtx.cardId === cardId) { await preloadAssets(card.attachments.map(a => a.id)); renderAttachments(); }
    render();
    toast(`${added} file${added === 1 ? '' : 's'} attached`, 'success');
  }
}

const dropZoneEl = $('dropZone');
$('pickFileBtn').onclick = (e) => { e.preventDefault(); e.stopPropagation(); els.fileInput.click(); };
dropZoneEl.onclick = () => els.fileInput.click();
dropZoneEl.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); els.fileInput.click(); } };
els.fileInput.onchange = async e => {
  const files = Array.from(e.target.files || []);
  e.target.value = '';
  if (!activeCtx) return;
  await addFilesTo(activeCtx.listId, activeCtx.cardId, files);
};
['dragenter', 'dragover'].forEach(ev => dropZoneEl.addEventListener(ev, e => { e.preventDefault(); dropZoneEl.classList.add('is-over'); }));
['dragleave', 'drop'].forEach(ev => dropZoneEl.addEventListener(ev, e => { e.preventDefault(); dropZoneEl.classList.remove('is-over'); }));
dropZoneEl.addEventListener('drop', async e => {
  e.preventDefault();
  if (!activeCtx) return;
  await addFilesTo(activeCtx.listId, activeCtx.cardId, e.dataTransfer.files);
});

/* paste an image anywhere while the card modal is open */
document.addEventListener('paste', async e => {
  if ($('cardModal').classList.contains('hidden') || !activeCtx) return;
  const items = [...(e.clipboardData?.items || [])].filter(i => i.kind === 'file' && i.type.startsWith('image/'));
  if (!items.length) return;
  e.preventDefault();
  const files = items.map(i => i.getAsFile()).filter(Boolean);
  await addFilesTo(activeCtx.listId, activeCtx.cardId, files);
});

/* drop files straight onto a card on the board */
$('viewRoot').addEventListener('dragover', e => {
  const cardEl = e.target.closest('.card');
  if (!cardEl) return;
  e.preventDefault();
  cardEl.classList.add('is-drop');
});
$('viewRoot').addEventListener('dragleave', e => {
  const cardEl = e.target.closest('.card');
  if (cardEl) cardEl.classList.remove('is-drop');
});
$('viewRoot').addEventListener('drop', async e => {
  const cardEl = e.target.closest('.card');
  if (!cardEl) return;
  if (!e.dataTransfer?.files?.length) return;
  e.preventDefault();
  cardEl.classList.remove('is-drop');
  await addFilesTo(cardEl.dataset.listId, cardEl.dataset.cardId, e.dataTransfer.files);
});

/* ---------- cover upload ---------- */
$('coverUploadBtn').onclick = () => $('coverFileInput').click();
$('coverFileInput').onchange = async e => {
  const file = e.target.files[0];
  e.target.value = '';
  const card = currentCard();
  if (!file || !card) return;
  if (!(file.type || '').startsWith('image/')) { toast('Pick an image file', 'error'); return; }
  try {
    const blob = await resizeImage(file, MAX_COVER_EDGE);
    const id = uid('cv');
    await putAsset(id, blob);
    pushUndo();
    card.cover = { type: 'image', value: id };
    save(); renderCover(); render();
    toast('Cover added', 'success');
  } catch { toast('Could not read that image', 'error'); }
};
$('coverRemoveBtn').onclick = () => {
  const card = currentCard(); if (!card || !card.cover) return;
  pushUndo(); card.cover = null; save(); renderCover(); render();
};
function resizeImage(file, maxEdge) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const scale = Math.min(1, maxEdge / Math.max(img.width, img.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      canvas.toBlob(b => b ? resolve(b) : reject(new Error('encode failed')), 'image/jpeg', 0.82);
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('decode failed')); };
    img.src = url;
  });
}

/* ============================================================
   MODAL EVENTS
   ============================================================ */
document.querySelectorAll('[data-close-modal]').forEach(el => { el.onclick = () => closeCardModal(); });
$('descPreviewBtn').onclick = () => {
  if (!descPreviewOn) { const c = currentCard(); if (c) c.desc = els.desc.value; }
  descPreviewOn = !descPreviewOn;
  renderDescPreview();
};
els.title.onblur = () => {
  const c = currentCard(); if (!c) return;
  const next = els.title.value.trim() || 'Untitled';
  if (next === c.title) return;
  pushUndo(); c.title = next; c.updatedAt = Date.now(); save(); render();
};
els.desc.onblur = () => {
  const c = currentCard(); if (!c) return;
  if (els.desc.value === c.desc) return;
  pushUndo(); c.desc = els.desc.value; c.updatedAt = Date.now(); save();
};
els.dueTime.onchange = () => {
  const c = currentCard(); if (!c) return;
  pushUndo(); c.dueTime = els.dueTime.value || null; save(); renderDueField(); render();
};
els.repeat.onchange = () => {
  const c = currentCard(); if (!c) return;
  pushUndo(); c.repeat = els.repeat.value; save();
};
$('addChecklistBtn').onclick = () => {
  const c = currentCard(); if (!c) return;
  askText($('addChecklistBtn'), 'Checklist name', 'Checklist', (name) => {
    pushUndo();
    c.checklists.push({ id: uid('cl'), title: name, items: [] });
    save(); renderChecklists();
  });
};
$('addCommentBtn').onclick = () => {
  const c = currentCard(); if (!c) return;
  const text = els.newComment.value.trim(); if (!text) return;
  pushUndo();
  c.comments.push({ id: uid('cm'), text, ts: Date.now(), reactions: {} });
  els.newComment.value = '';
  logActivity('comment', `Commented on "${c.title}"`, { listId: activeCtx.listId, cardId: c.id });
  save(); renderComments(); render();
};
els.newComment.onkeydown = e => { if (e.key === 'Enter') $('addCommentBtn').click(); };

const cfComposer = $('cfComposer'), cfInput = $('newFieldName'), cfAddBtn = $('addCustomFieldBtn');
function openCfComposer() { cfComposer.classList.remove('hidden'); cfAddBtn.classList.add('hidden'); cfInput.value = ''; cfInput.focus(); }
function closeCfComposer() { cfComposer.classList.add('hidden'); cfAddBtn.classList.remove('hidden'); cfInput.value = ''; }
function commitCf() {
  const name = cfInput.value.trim();
  if (!name) return closeCfComposer();
  if (activeBoard().customFieldDefs.some(d => d.name.toLowerCase() === name.toLowerCase())) {
    toast('That field already exists', 'error'); cfInput.select(); return;
  }
  pushUndo();
  activeBoard().customFieldDefs.push({ name });
  save(); closeCfComposer(); renderCF(); render();
}
cfAddBtn.onclick = openCfComposer;
$('saveFieldBtn').onclick = commitCf;
$('cancelFieldBtn').onclick = closeCfComposer;
cfInput.onkeydown = e => {
  if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); commitCf(); }
  else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeCfComposer(); }
};

$('moveCardBtn').onclick = (e) => openMovePanel({ mode: 'card' });
$('templateCardBtn').onclick = (e) => {
  const c = currentCard(); if (!c) return;
  askText(e.currentTarget, 'Template name', c.title, (name) => {
    pushUndo();
    const proto = JSON.parse(JSON.stringify(c));
    delete proto.id; delete proto.archived; delete proto.comments; delete proto.attachments;
    proto.checklists.forEach(cl => { cl.id = uid('cl'); cl.items.forEach(i => { i.id = uid('ci'); i.done = false; }); });
    proto.due = null; proto.dueTime = null;
    state.templates.push({ id: uid('t'), name, card: normalizeCard(proto) });
    save();
    toast('Template saved', 'success');
  });
};
$('archiveCardBtn').onclick = () => {
  const c = currentCard(); if (!c) return;
  pushUndo(); c.archived = true;
  logActivity('archive', `Archived "${c.title}"`, { listId: activeCtx.listId, cardId: c.id });
  save(); closeCardModal(); render();
  toast('Card archived', 'success', { label: 'Undo', onClick: undo });
};
$('deleteCardBtn').onclick = async () => {
  const c = currentCard(); if (!c) return;
  askConfirm({
    title: 'Delete this card?',
    message: `"${c.title}" will be deleted. You can undo with Ctrl+Z.`,
    confirmLabel: 'Delete',
    onConfirm: async () => {
      const list = findList(activeCtx.lid || activeCtx.listId); if (!list) return;
      pushUndo();
      const atts = c.attachments.map(a => a.id);
      list.cards = list.cards.filter(x => x.id !== c.id);
      for (const id of atts) await dropAsset(id);
      save(); closeCardModal(); render();
      toast('Card deleted', 'success', { label: 'Undo', onClick: undo });
    },
  });
};

/* ============================================================
   DUE DATE PICKER
   ============================================================ */
const duePop = $('duePop');
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const WEEKDAYS = ['M','T','W','T','F','S','S'];
function dueSelectedDate() {
  if (dueTarget === 'bulk') {
    const dates = new Set(selectedCards().map(({ card }) => card.due || ''));
    return dates.size === 1 ? ([...dates][0] || null) : null;
  }
  return currentCard()?.due || null;
}
function renderDuePicker() {
  $('dueMonth').textContent = `${MONTHS[dueView.m]} ${dueView.y}`;
  const offset = (new Date(dueView.y, dueView.m, 1).getDay() + 6) % 7;
  const days = new Date(dueView.y, dueView.m + 1, 0).getDate();
  const prevDays = new Date(dueView.y, dueView.m, 0).getDate();
  const sel = dueSelectedDate();
  const t0 = today();
  let html = WEEKDAYS.map(d => `<div class="cal-head" aria-hidden="true">${d}</div>`).join('');
  for (let i = 0; i < 42; i++) {
    const n = i - offset + 1;
    let out = false, dd = n, mm = dueView.m;
    if (n < 1) { out = true; mm = dueView.m - 1; dd = prevDays + n; }
    else if (n > days) { out = true; mm = dueView.m + 1; dd = n - days; }
    const date = new Date(dueView.y, mm, dd);
    const key = localDateStr(date);
    const weekend = date.getDay() === 0 || date.getDay() === 6;
    html += `<button type="button" class="cal-day${out ? ' is-out' : ''}${weekend ? ' is-weekend' : ''}${key === t0 ? ' is-today' : ''}${key === sel ? ' is-sel' : ''}"
      data-date="${key}" aria-label="${key}">${dd}</button>`;
  }
  $('dueGrid').innerHTML = html;
  $('dueGrid').querySelectorAll('.cal-day').forEach(btn => { btn.onclick = () => setCardDue(btn.dataset.date); });
}
function setCardDue(value) {
  if (dueTarget === 'bulk') {
    const picked = selectedCards();
    closeDuePicker();
    if (!picked.length) return;
    pushUndo();
    picked.forEach(({ card }) => { card.due = value; card.updatedAt = Date.now(); });
    save(); render();
    toast(value ? 'Due date set' : 'Due date cleared', 'success');
    return;
  }
  const c = currentCard(); if (!c) return;
  pushUndo(); c.due = value; c.updatedAt = Date.now();
  save(); renderDueField(); render(); closeDuePicker();
}
function openDuePicker(anchor) {
  const sel = dueSelectedDate();
  const base = sel ? new Date(sel + 'T00:00:00') : new Date();
  dueView = { y: base.getFullYear(), m: base.getMonth() };
  renderDuePicker();
  duePop.classList.remove('hidden');
  positionPopover(duePop, anchor || (dueTarget === 'bulk' ? $('bulkDue') : $('dueBtn')), 256);
}
function closeDuePicker() { duePop.classList.add('hidden'); }
$('dueBtn').onclick = (e) => {
  e.stopPropagation();
  dueTarget = 'card';
  const willOpen = duePop.classList.contains('hidden');
  closeDuePicker();
  if (willOpen) openDuePicker(e.currentTarget);
};
els.dueClear.onclick = () => setCardDue(null);
$('duePrev').onclick = () => { dueView.m -= 1; if (dueView.m < 0) { dueView.m = 11; dueView.y -= 1; } renderDuePicker(); };
$('dueNext').onclick = () => { dueView.m += 1; if (dueView.m > 11) { dueView.m = 0; dueView.y += 1; } renderDuePicker(); };
$('dueToday').onclick = () => setCardDue(today());
$('dueTomorrow').onclick = () => setCardDue(addDaysStr(today(), 1));
$('dueNone').onclick = () => setCardDue(null);

/* ============================================================
   MOVE / COPY
   ============================================================ */
function openMovePanel(ctx) {
  moveCtx = ctx;
  const boardSel = $('moveBoard');
  boardSel.innerHTML = state.boards.map(b => `<option value="${b.id}">${esc(b.title)}</option>`).join('');
  boardSel.value = state.activeBoardId;
  fillMoveLists(state.activeBoardId);
  refreshAllSelects();
  boardSel.onchange = () => fillMoveLists(boardSel.value);
  $('movePanel').classList.add('is-open');
  $('movePanel').setAttribute('aria-hidden', 'false');
  trapFocus($('movePanel'));
}
function fillMoveLists(boardId) {
  const board = state.boards.find(b => b.id === boardId);
  const sel = $('moveList');
  sel.innerHTML = (board?.lists || []).map(l => `<option value="${l.id}">${esc(l.title)}</option>`).join('');
  refreshSelect(sel);
}
$('closeMove').onclick = () => closeDrawer('movePanel');

async function cloneAssets(card) {
  const map = new Map();
  for (const a of card.attachments) {
    try {
      const blob = await idb.get('assets', a.id);
      if (blob) { const nid = uid('a'); await putAsset(nid, blob); map.set(a.id, nid); }
    } catch {}
  }
  return map;
}

function performMove(copy) {
  const targetBoard = state.boards.find(b => b.id === $('moveBoard').value);
  const targetList = targetBoard?.lists.find(l => l.id === $('moveList').value);
  if (!targetBoard || !targetList) return toast('Pick a board and list', 'error');

  const keep = {
    labels: $('moveKeepLabels').checked,
    checklists: $('moveKeepChecklists').checked,
    comments: $('moveKeepComments').checked,
    attachments: $('moveKeepAttachments').checked,
  };

  let cards = [];
  if (moveCtx?.mode === 'card') {
    const c = currentCard();
    if (c) cards = [{ list: findList(activeCtx.listId), card: c }];
  } else if (moveCtx?.mode === 'bulk') {
    cards = selectedCards();
  } else if (moveCtx?.mode === 'move-all') {
    const list = findList(moveCtx.fromListId);
    if (list) cards = list.cards.map(card => ({ list, card }));
  }
  cards = cards.filter(x => x && x.card);
  if (!cards.length) return toast('Nothing to move', 'error');

  pushUndo();
  const run = async () => {
    for (const { list, card } of cards) {
      let payload = card;
      if (!keep.labels) payload.labels = [];
      if (!keep.checklists) payload.checklists = [];
      if (!keep.comments) payload.comments = [];
      if (!keep.attachments) payload.attachments = [];

      if (copy) {
        payload = JSON.parse(JSON.stringify(payload));
        payload.id = uid('c');
        payload.title = card.title + ' (copy)';
        payload.checklists = payload.checklists.map(cl => ({ ...cl, id: uid('cl'), items: cl.items.map(i => ({ ...i, id: uid('ci') })) }));
        payload.comments = payload.comments.map(c => ({ ...c, id: uid('cm') }));
        if (keep.attachments && payload.attachments.length) {
          const map = await cloneAssets(card);
          payload.attachments = payload.attachments.map(a => ({ ...a, id: map.get(a.id) || a.id }));
          if (payload.cover?.type === 'image' && map.has(payload.cover.value)) payload.cover = { ...payload.cover, value: map.get(payload.cover.value) };
        }
        payload.createdAt = payload.enteredAt = payload.updatedAt = Date.now();
        targetList.cards.push(payload);
      } else {
        list.cards = list.cards.filter(c => c.id !== card.id);
        card.enteredAt = Date.now();
        targetList.cards.push(card);
        /* moving into another list can trigger "when a card moves into…" rules */
        if (list.id !== targetList.id) runRules(targetList.id, card, 'move');
      }
    }
    selected.clear();
    state.activeBoardId = targetBoard.id;
    save(); render(); closeDrawer('movePanel'); closeCardModal();
    toast(`${cards.length} card${cards.length === 1 ? '' : 's'} ${copy ? 'copied' : 'moved'}`, 'success');
  };
  run();
}
$('doMove').onclick = () => performMove(false);
$('doCopy').onclick = () => performMove(true);

/* ============================================================
   SELECTION + BULK
   ============================================================ */
function selectedCards() {
  const out = [];
  activeBoard().lists.forEach(list => list.cards.forEach(card => { if (selected.has(card.id)) out.push({ list, card }); }));
  return out;
}
$('bulkMove').onclick = () => { if (selected.size) openMovePanel({ mode: 'bulk' }); };
$('bulkLabel').onclick = (e) => openLabelMenu(e.currentTarget);

/* label picker for the current selection: swatch + name + check (dash when mixed),
   stays open so you can toggle several labels on/off. */
function openLabelMenu(anchor) {
  closePopMenu();
  const el = document.createElement('div');
  el.className = 'pop-menu label-menu animate-slide-up';
  el.setAttribute('role', 'menu');

  const renderRows = () => {
    const picked = selectedCards();
    el.innerHTML = '';
    LABEL_COLORS.forEach(l => {
      const withIt = picked.filter(({ card }) => card.labels.includes(l.id)).length;
      const all = picked.length > 0 && withIt === picked.length;
      const mixed = withIt > 0 && !all;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('role', 'menuitemcheckbox');
      btn.setAttribute('aria-checked', all ? 'true' : mixed ? 'mixed' : 'false');
      btn.className = `label-opt${all ? ' is-on' : ''}${mixed ? ' is-mixed' : ''}`;
      btn.innerHTML = `<span class="pop-swatch" style="background:${l.bg}"></span>
        <span class="flex-1 truncate">${l.name}</span>
        <span class="label-check">${all ? ICONS.check : mixed ? '–' : ''}</span>`;
      btn.onclick = (ev) => {
        ev.stopPropagation();
        const live = selectedCards();
        if (!live.length) return;
        pushUndo();
        const removing = all;
        live.forEach(({ card }) => {
          if (removing) card.labels = card.labels.filter(x => x !== l.id);
          else if (!card.labels.includes(l.id)) card.labels.push(l.id);
        });
        save(); render();
        renderRows();
        if (popMenuEl === el) positionPopover(el, anchor, 210);
      };
      el.appendChild(btn);
    });
  };

  renderRows();
  el.onmouseenter = () => clearTimeout(subMenuTimer);
  popMenuEl = el;
  popMenuOpenedAt = Date.now();
  requestAnimationFrame(() => {
    if (popMenuEl !== el) return;
    document.body.appendChild(el);
    positionPopover(el, anchor, 210);
  });
}
$('bulkColor').onclick = (e) => {
  const colorName = hex => (LABEL_COLORS.find(l => l.bg.toLowerCase() === String(hex).toLowerCase())?.name) || hex;
  openPopMenu(e.currentTarget, [
    ...CARD_COLORS.map(col => ({
      label: colorName(col),
      swatch: col,
      onClick: () => {
        const picked = selectedCards(); if (!picked.length) return;
        pushUndo(); picked.forEach(({ card }) => { card.color = col; });
        save(); render();
      },
    })),
    {
      label: 'No colour',
      onClick: () => { const picked = selectedCards(); if (!picked.length) return; pushUndo(); picked.forEach(({ card }) => { card.color = null; }); save(); render(); },
    },
  ]);
};
$('bulkDue').onclick = (e) => {
  e.stopPropagation();
  dueTarget = 'bulk';
  const willOpen = duePop.classList.contains('hidden');
  closeDuePicker();
  if (willOpen) openDuePicker();
};
$('bulkArchive').onclick = () => {
  const picked = selectedCards(); if (!picked.length) return;
  pushUndo(); picked.forEach(({ card }) => { card.archived = true; });
  selected.clear(); save(); render();
  toast(`Archived ${picked.length}`, 'success', { label: 'Undo', onClick: undo });
};
$('bulkDelete').onclick = () => {
  const picked = selectedCards(); if (!picked.length) return;
  askConfirm({
    title: 'Delete selected cards?',
    message: `${plural(picked.length, 'card')} will be deleted. You can undo with Ctrl+Z.`,
    confirmLabel: 'Delete',
    onConfirm: () => {
      pushUndo();
      picked.forEach(({ list, card }) => { list.cards = list.cards.filter(c => c.id !== card.id); });
      selected.clear(); save(); render();
      toast(`Deleted ${picked.length}`, 'success', { label: 'Undo', onClick: undo });
    },
  });
};
$('bulkClear').onclick = () => { selected.clear(); render(); };

/* ============================================================
   FILTER + SAVED FILTERS/SEARCHES
   ============================================================ */
function syncFilterUI() {
  tmpFilter = { labels: [...filterState.labels] };
  $('filterKeyword').value = filterState.keyword;
  $('filterDue').value = filterState.due;
  $('filterChecklist').value = filterState.checklist;
  $('filterHasAtt').checked = filterState.hasAtt;
  $('filterLabels').innerHTML = LABEL_COLORS.map(l =>
    `<button type="button" class="label-btn ${filterState.labels.includes(l.id) ? 'is-on' : ''}" data-label="${l.id}" style="background:${l.bg}" title="${l.name}" aria-pressed="${filterState.labels.includes(l.id)}"></button>`).join('');
  $('filterLabels').querySelectorAll('[data-label]').forEach(btn => {
    btn.onclick = () => {
      const id = btn.dataset.label;
      tmpFilter.labels = tmpFilter.labels.includes(id) ? tmpFilter.labels.filter(x => x !== id) : [...tmpFilter.labels, id];
      btn.classList.toggle('is-on');
      btn.setAttribute('aria-pressed', String(tmpFilter.labels.includes(id)));
      applyLiveFilter();
    };
  });
  renderSavedFilters();
}
function applyLiveFilter() {
  filterState = {
    keyword: $('filterKeyword').value.trim(),
    labels: [...tmpFilter.labels],
    due: $('filterDue').value,
    checklist: $('filterChecklist').value,
    hasAtt: $('filterHasAtt').checked,
  };
  updateFilterBadge(); render();
}
$('filterKeyword').oninput = applyLiveFilter;
$('filterDue').onchange = applyLiveFilter;
$('filterChecklist').onchange = applyLiveFilter;
$('filterHasAtt').onchange = applyLiveFilter;
$('filterReset').onclick = () => { filterState = defaultFilter(); syncFilterUI(); updateFilterBadge(); render(); };
$('filterClose').onclick = () => closeDrawer('filterPanel');

function renderSavedFilters() {
  const wrap = $('savedFilters');
  wrap.innerHTML = '';
  if (!state.savedFilters.length) { wrap.innerHTML = '<p class="text-xs text-t-muted italic mb-1">None saved.</p>'; return; }
  state.savedFilters.forEach(sf => {
    const row = document.createElement('div');
    row.className = 'saved-filter-row';
    const apply = document.createElement('button');
    apply.className = 'flex-1 text-left text-sm text-t-ink truncate hover:underline';
    apply.textContent = sf.q ? `🔍 ${sf.name}` : sf.name;
    apply.onclick = () => {
      if (sf.q) {
        searchQuery = sf.q;
        $('searchInput').value = sf.q;
        $('searchClear').classList.remove('hidden');
        renderSearch(sf.q);
        closeDrawer('filterPanel');
        return;
      }
      filterState = { ...defaultFilter(), ...sf.filter };
      syncFilterUI(); updateFilterBadge(); render();
    };
    const del = document.createElement('button');
    del.className = 'row-del';
    del.innerHTML = ICONS.close;
    del.title = 'Delete';
    del.onclick = () => { pushUndo(); state.savedFilters = state.savedFilters.filter(x => x.id !== sf.id); save(); renderSavedFilters(); };
    row.appendChild(apply); row.appendChild(del);
    wrap.appendChild(row);
  });
}
$('saveFilterBtn').onclick = () => {
  const name = $('savedFilterName').value.trim();
  if (!name) return toast('Name it first');
  if (!activeFilterCount()) return toast('No filter applied yet');
  pushUndo();
  state.savedFilters.push({ id: uid('sf'), name, filter: { ...filterState }, q: '' });
  $('savedFilterName').value = '';
  save(); renderSavedFilters();
  toast('Filter saved', 'success');
};


/* ============================================================
   ARCHIVE (cards + lists)
   ============================================================ */
function renderArchive() {
  const list = $('archiveList');
  list.innerHTML = '';
  document.querySelectorAll('[data-arch]').forEach(b => {
    b.classList.toggle('is-active', b.dataset.arch === archiveTab);
    b.setAttribute('aria-selected', String(b.dataset.arch === archiveTab));
  });
  const board = activeBoard();

  if (archiveTab === 'lists') {
    if (!board.archivedLists.length) { list.innerHTML = '<p class="text-sm text-t-muted">No archived lists.</p>'; return; }
    board.archivedLists.forEach(al => {
      const row = document.createElement('div');
      row.className = 'archive-row';
      row.innerHTML = `<span class="flex-1 min-w-0"><span class="block text-sm text-t-ink truncate">${esc(al.title)}</span>
        <span class="block text-xs text-t-muted">${al.cards.length} cards · ${new Date(al.archivedAt).toLocaleDateString()}</span></span>`;
      const restore = document.createElement('button');
      restore.className = 'text-xs text-t-blue hover:underline';
      restore.textContent = 'Restore';
      restore.onclick = () => {
        pushUndo();
        board.lists.push({ id: al.id, title: al.title, wipLimit: 0, cards: al.cards });
        board.archivedLists = board.archivedLists.filter(x => x.id !== al.id);
        logActivity('restore', `Restored list "${al.title}"`, { listId: al.id });
        save(); renderArchive(); render();
        toast('List restored', 'success');
      };
      const del = document.createElement('button');
      del.className = 'row-del';
      del.innerHTML = ICONS.close;
      del.title = 'Delete forever';
      del.onclick = async () => {
        askConfirm({
          title: 'Delete this list forever?',
          message: `"${al.title}" and its ${plural(al.cards.length, 'card')}, including attachments, will be permanently removed.`,
          confirmLabel: 'Delete forever',
          onConfirm: async () => {
            pushUndo();
            for (const c of al.cards) for (const a of c.attachments) await dropAsset(a.id);
            board.archivedLists = board.archivedLists.filter(x => x.id !== al.id);
            save(); renderArchive(); render();
          },
        });
      };
      row.appendChild(restore); row.appendChild(del);
      list.appendChild(row);
    });
    return;
  }

  let n = 0;
  board.lists.forEach(l => l.cards.filter(c => c.archived).forEach(c => {
    n++;
    const row = document.createElement('div');
    row.className = 'archive-row';
    row.innerHTML = `<span class="flex-1 min-w-0"><span class="block text-sm text-t-ink truncate">${esc(c.title)}</span>
      <span class="block text-xs text-t-muted">${esc(l.title)}</span></span>`;
    const restore = document.createElement('button');
    restore.className = 'text-xs text-t-blue hover:underline';
    restore.textContent = 'Restore';
    restore.onclick = () => {
      pushUndo(); c.archived = false; c.enteredAt = Date.now();
      save(); renderArchive(); render();
    };
    const del = document.createElement('button');
    del.className = 'row-del';
    del.innerHTML = ICONS.close;
    del.title = 'Delete forever';
    del.onclick = async () => {
      askConfirm({
        title: 'Delete this card forever?',
        message: `"${c.title}" and its attachments will be permanently removed.`,
        confirmLabel: 'Delete forever',
        onConfirm: async () => {
          pushUndo();
          l.cards = l.cards.filter(x => x.id !== c.id);
          for (const a of c.attachments) await dropAsset(a.id);
          save(); renderArchive(); render();
        },
      });
    };
    row.appendChild(restore); row.appendChild(del);
    list.appendChild(row);
  }));
  if (!n) list.innerHTML = '<p class="text-sm text-t-muted">No archived cards.</p>';
}
document.querySelectorAll('[data-arch]').forEach(b => {
  b.onclick = () => { archiveTab = b.dataset.arch; renderArchive(); };
});
$('closeArchive').onclick = () => closeDrawer('archivePanel');

/* ============================================================
   TEMPLATES (cards + boards)
   ============================================================ */
function renderTemplatesPanel() {
  const list = $('templatesList');
  list.innerHTML = '';
  document.querySelectorAll('[data-tpl]').forEach(b => {
    b.classList.toggle('is-active', b.dataset.tpl === templateTab);
    b.setAttribute('aria-selected', String(b.dataset.tpl === templateTab));
  });

  if (templateTab === 'boards') {
    const saveBtn = document.createElement('button');
    saveBtn.className = 'btn-secondary w-full text-sm py-1.5 mb-2';
    saveBtn.textContent = 'Save current board as template';
    saveBtn.onclick = () => {
      const board = activeBoard();
      askText(saveBtn, 'Template name', board.title, (name) => {
        pushUndo();
        state.boardTemplates.push({
          id: uid('bt'), name,
          lists: board.lists.map(l => ({ title: l.title, wipLimit: l.wipLimit })),
        });
        save(); renderTemplatesPanel();
        toast('Board template saved', 'success');
      });
    };
    list.appendChild(saveBtn);

    if (!state.boardTemplates.length) {
      const p = document.createElement('p');
      p.className = 'text-sm text-t-muted italic';
      p.textContent = 'No board templates yet.';
      list.appendChild(p);
      return;
    }
    state.boardTemplates.forEach(bt => {
      const row = document.createElement('div');
      row.className = 'template-row';
      row.innerHTML = `<span class="flex-1 min-w-0"><span class="block text-sm text-t-ink truncate">${esc(bt.name)}</span>
        <span class="block text-xs text-t-muted truncate">${bt.lists.length} lists</span></span>`;
      const use = document.createElement('button');
      use.className = 'text-xs text-t-blue hover:underline shrink-0';
      use.textContent = 'Use';
      use.onclick = () => {
        pushUndo();
        const board = seedBoard(bt.name);
        board.lists = bt.lists.map(l => ({ id: uid('l'), title: l.title, wipLimit: l.wipLimit || 0, cards: [] }));
        state.boards.push(board);
        state.activeBoardId = board.id;
        save(); render(); closePanels();
        toast('Board created from template', 'success');
      };
      const del = document.createElement('button');
      del.className = 'row-del';
      del.innerHTML = ICONS.close;
      del.title = 'Delete template';
      del.onclick = () => { pushUndo(); state.boardTemplates = state.boardTemplates.filter(x => x.id !== bt.id); save(); renderTemplatesPanel(); };
      row.appendChild(use); row.appendChild(del);
      list.appendChild(row);
    });
    return;
  }

  if (!state.templates.length) {
    list.innerHTML = '<p class="text-sm text-t-muted italic">No templates yet. Open a card → “Save as template”.</p>';
    return;
  }
  state.templates.forEach(tpl => {
    const row = document.createElement('div');
    row.className = 'template-row';
    row.innerHTML = `<span class="flex-1 min-w-0"><span class="block text-sm text-t-ink truncate">${esc(tpl.name)}</span>
      <span class="block text-xs text-t-muted truncate">${esc(tpl.card.title)}</span></span>`;
    const add = document.createElement('button');
    add.className = 'text-xs text-t-blue hover:underline shrink-0';
    add.textContent = 'Use';
    add.onclick = () => {
      const board = activeBoard();
      if (!board.lists.length) return toast('No lists to add to', 'error');
      const listId = activeCtx?.listId && findList(activeCtx.listId) ? activeCtx.listId : board.lists[0].id;
      pushUndo();
      const card = normalizeCard(JSON.parse(JSON.stringify(tpl.card)));
      card.id = uid('c'); card.createdAt = card.enteredAt = card.updatedAt = Date.now(); card.archived = false;
      findList(listId)?.cards.push(card);
      save(); render(); closePanels();
      toast('Card created from template', 'success');
    };
    const del = document.createElement('button');
    del.className = 'row-del';
    del.innerHTML = ICONS.close;
    del.title = 'Delete template';
    del.onclick = () => { pushUndo(); state.templates = state.templates.filter(t => t.id !== tpl.id); save(); renderTemplatesPanel(); };
    row.appendChild(add); row.appendChild(del);
    list.appendChild(row);
  });
}
document.querySelectorAll('[data-tpl]').forEach(b => {
  b.onclick = () => { templateTab = b.dataset.tpl; renderTemplatesPanel(); };
});
$('closeTemplates').onclick = () => closeDrawer('templatesPanel');

/* ============================================================
   AUTOMATION
   ============================================================ */
function applyRuleAction(rule, card, listId) {
  let changed = false;
  if (rule.do === 'label' && rule.value && !card.labels.includes(rule.value)) { card.labels.push(rule.value); changed = true; }
  else if (rule.do === 'due' && !card.due) { card.due = addDaysStr(today(), rule.days); changed = true; }
  else if (rule.do === 'archive' && !card.archived) { card.archived = true; changed = true; }
  else if (rule.do === 'move' && rule.value) {
    const board = activeBoard();
    const target = board.lists.find(l => l.id === rule.value);
    if (target && target.id !== listId) {
      const src = board.lists.find(l => l.id === listId);
      if (src) {
        src.cards = src.cards.filter(c => c.id !== card.id);
        card.enteredAt = Date.now();
        target.cards.push(card);
        changed = true;
      }
    }
  }
  return changed;
}
function runRules(listId, card, trigger) {
  let changed = false;
  activeBoard().rules.filter(r => r.on === trigger && r.listId === listId).forEach(rule => {
    if (applyRuleAction(rule, card, listId)) changed = true;
  });
  if (changed) { save(); render(); }
}
function runScheduledRules() {
  const board = activeBoard();
  let changed = false;
  const now = Date.now();
  board.rules.filter(r => r.on === 'schedule').forEach(rule => {
    const period = rule.every === 'weekly' ? 7 * 86400000 : rule.every === 'monthly' ? 30 * 86400000 : 86400000;
    if (now - (Date.parse(rule.lastRun) || 0) < period) return;
    const list = board.lists.find(l => l.id === rule.listId);
    if (!list) return;
    const targets = list.cards.filter(c => !c.archived && (!rule.olderThan || daysAgo(c.enteredAt) >= rule.olderThan));
    targets.forEach(c => { if (applyRuleAction(rule, c, list.id)) changed = true; });
    if (targets.length) logActivity('rule', `${rule.every} rule ran on ${targets.length} card(s) in ${list.title}`, { listId: list.id });
    rule.lastRun = new Date().toISOString();
    changed = true;
  });
  if (changed) { save(); render(); }
}

function renderRulesPanel() {
  const board = activeBoard();
  const list = $('rulesList');
  list.innerHTML = '';
  if (!board.rules.length) list.innerHTML = '<p class="text-sm text-t-muted italic">No rules yet.</p>';
  board.rules.forEach(rule => {
    const listName = board.lists.find(l => l.id === rule.listId)?.title || '—';
    let when = rule.on === 'move' ? `a card moves into ${listName}` : rule.on === 'schedule' ? `${rule.every} (on open) · ${listName}` : `a card is created in ${listName}`;
    let then = 'add a label';
    if (rule.do === 'due') then = `set due in ${rule.days} days`;
    if (rule.do === 'archive') then = 'archive it';
    if (rule.do === 'move') then = `move to "${board.lists.find(l => l.id === rule.value)?.title || '—'}"`;
    if (rule.do === 'label') then = `add the ${getLabel(rule.value)?.name || '—'} label`;
    const row = document.createElement('div');
    row.className = 'rule-row';
    row.innerHTML = `<span class="flex-1">When <b>${esc(when)}</b> → ${esc(then)}${rule.olderThan ? `<span class="text-xs text-t-muted"> (older than ${rule.olderThan}d)</span>` : ''}</span>`;
    const del = document.createElement('button');
    del.className = 'row-del';
    del.innerHTML = ICONS.close;
    del.title = 'Delete rule';
    del.onclick = () => { pushUndo(); board.rules = board.rules.filter(r => r.id !== rule.id); save(); renderRulesPanel(); };
    row.appendChild(del);
    list.appendChild(row);
  });

  const listSel = $('ruleList');
  const previous = listSel.value;
  listSel.innerHTML = board.lists.map(l => `<option value="${l.id}">${esc(l.title)}</option>`).join('');
  if (previous && board.lists.some(l => l.id === previous)) listSel.value = previous;
  syncRuleForm();
}
function showSelect(sel, visible) {
  const ui = SELECT_UI.get(sel);
  sel.classList.toggle('hidden', !visible);
  if (ui) ui.wrap.classList.toggle('hidden', !visible);
}
function syncRuleForm() {
  const on = $('ruleOn').value;
  const action = $('ruleAction').value;
  const valueSel = $('ruleValue');
  const board = activeBoard();
  $('ruleSchedule').classList.toggle('hidden', on !== 'schedule');
  if (action === 'label') {
    showSelect(valueSel, true);
    $('ruleDays').classList.add('hidden');
    valueSel.innerHTML = LABEL_COLORS.map(l => `<option value="${l.id}">${l.name}</option>`).join('');
  } else if (action === 'move') {
    showSelect(valueSel, true);
    $('ruleDays').classList.add('hidden');
    valueSel.innerHTML = board.lists.map(l => `<option value="${l.id}">${esc(l.title)}</option>`).join('');
  } else {
    showSelect(valueSel, false);
    $('ruleDays').classList.toggle('hidden', action !== 'due');
  }
  refreshAllSelects();
}
$('ruleOn').onchange = syncRuleForm;
$('ruleAction').onchange = syncRuleForm;
$('addRuleBtn').onclick = () => {
  const board = activeBoard();
  const action = $('ruleAction').value;
  const on = $('ruleOn').value;
  pushUndo();
  board.rules.push({
    id: uid('r'), on,
    listId: $('ruleList').value,
    do: action,
    value: action === 'label' || action === 'move' ? $('ruleValue').value : '',
    days: clamp(Number($('ruleDays').value) || 7, 0, 365),
    every: $('ruleEvery').value,
    olderThan: clamp(Number($('ruleOlder').value) || 0, 0, 365),
    lastRun: '',
  });
  save(); renderRulesPanel();
  toast('Rule added', 'success');
};
$('closeRules').onclick = () => closeDrawer('rulesPanel');

/* ============================================================
   ACTIVITY
   ============================================================ */
function renderActivity() {
  const board = activeBoard();
  const due = allCards().filter(({ card }) => !card.archived && card.due).sort((a, b) => a.card.due.localeCompare(b.card.due));
  const dueWrap = $('activityDue');
  dueWrap.innerHTML = '';
  const relevant = due.filter(({ card }) => isOverdue(card) || card.due <= addDaysStr(today(), 2));
  if (!relevant.length) dueWrap.innerHTML = '<p class="text-sm text-t-muted italic">Nothing due in the next two days.</p>';
  relevant.slice(0, 12).forEach(({ list, card }) => {
    const b = document.createElement('button');
    b.className = 'dash-row';
    b.innerHTML = `<span class="text-t-ink truncate">${esc(card.title)}</span>
      <span class="text-xs ${isOverdue(card) ? 'text-t-red' : 'text-t-muted'} shrink-0">${esc(fmtDue(card))}</span>`;
    b.onclick = () => { closeDrawer('activityPanel'); openCardModal(list.id, card.id); };
    dueWrap.appendChild(b);
  });

  const wrap = $('activityList');
  wrap.innerHTML = '';
  if (!board.activity.length) { wrap.innerHTML = '<p class="text-sm text-t-muted italic">No activity yet.</p>'; return; }
  board.activity.slice(0, 60).forEach(a => {
    const row = document.createElement('div');
    row.className = 'activity-row';
    row.innerHTML = `<span class="activity-dot"></span>
      <span class="flex-1 min-w-0"><span class="block text-sm text-t-ink">${esc(a.text)}</span>
      <span class="block text-[11px] text-t-muted">${new Date(a.ts).toLocaleString()}</span></span>`;
    if (a.cardId) {
      row.style.cursor = 'pointer';
      row.onclick = () => {
        const found = allCards().find(x => x.card.id === a.cardId);
        if (!found) return;
        closeDrawer('activityPanel');
        openCardModal(found.list.id, found.card.id);
      };
    }
    wrap.appendChild(row);
  });
  $('activityDot').classList.add('hidden');
  localStorage.setItem('tp-activity-seen', String(Date.now()));
}
$('activityBtn').onclick = (e) => {
  e.stopPropagation();
  if (toggleDrawer('activityPanel')) renderActivity();
};
$('closeActivity').onclick = () => closeDrawer('activityPanel');

/* ============================================================
   SETTINGS + STORAGE
   ============================================================ */
async function renderSettings() {
  $('langSelect').value = state.settings.lang;
  $('setAging').checked = state.settings.cardAging;
  $('setReminders').checked = state.settings.reminders;
  refreshAllSelects();
  await renderQuota();
}
async function renderQuota() {
  let used = 0;
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || '';
    used += raw.length * 2;
  } catch {}
  let assets = 0, assetBytes = 0;
  try {
    const keys = await idb.allKeys('assets');
    assets = keys.length;
    for (const k of keys) {
      const b = await idb.get('assets', k);
      if (b) assetBytes += b.size;
    }
  } catch {}
  const limit = 5 * 1024 * 1024;
  const pct = clamp(Math.round(used / limit * 100), 0, 100);
  $('quotaFill').style.width = pct + '%';
  $('quotaFill').classList.toggle('is-high', pct > 80);
  $('quotaText').textContent = `${(used / 1024).toFixed(0)} KB of ~5 MB localStorage (${pct}%) · ${assets} stored file(s), ${formatBytes(assetBytes) || '0 B'} in IndexedDB`;
  return pct;
}
$('langSelect').onchange = () => {
  state.settings.lang = $('langSelect').value === 'ms' ? 'ms' : 'en';
  lang = state.settings.lang;
  save(); applyI18n(); renderMainMenu();
  setSaveStatus(t('saved'));
  updateFilterBadge();
};
$('setAging').onchange = () => { state.settings.cardAging = $('setAging').checked; save(); render(); };
$('setReminders').onchange = () => { state.settings.reminders = $('setReminders').checked; save(); if (state.settings.reminders) startReminders(); else clearInterval(reminderTimer); };
$('recountBtn').onclick = () => renderQuota();
$('pruneBtn').onclick = async () => {
  try {
    const all = await idb.all('snapshots');
    all.sort((a, b) => b.ts - a.ts);
    for (const s of all.slice(5)) await idb.del('snapshots', s.id);
    for (const key of Object.keys(localStorage)) {
      if (key.startsWith('tp-notified')) localStorage.removeItem(key);
    }
    toast(`Pruned ${Math.max(0, all.length - 5)} snapshot(s)`, 'success');
    renderQuota(); renderSnapshotsPanel();
  } catch { toast('Could not prune', 'error'); }
};
$('settingsBtn').onclick = (e) => {
  e.stopPropagation();
  if (toggleDrawer('settingsPanel')) renderSettings();
};
$('closeSettings').onclick = () => closeDrawer('settingsPanel');

/* ============================================================
   VERSION HISTORY
   ============================================================ */
async function takeSnapshot(reason = 'auto') {
  try {
    await idb.putValue('snapshots', { id: uid('s'), ts: Date.now(), reason, json: JSON.stringify(state) });
    const all = await idb.all('snapshots');
    all.sort((a, b) => b.ts - a.ts);
    for (const old of all.slice(20)) await idb.del('snapshots', old.id);
    const pct = await renderQuota();
    if (pct > 85) {
      for (const old of all.slice(5)) await idb.del('snapshots', old.id);
    }
  } catch {}
}
async function renderSnapshotsPanel() {
  const list = $('snapshotsList');
  list.innerHTML = '<p class="text-sm text-t-muted italic">Loading…</p>';
  let all = [];
  try { all = await idb.all('snapshots'); } catch {}
  all.sort((a, b) => b.ts - a.ts);
  list.innerHTML = '';
  if (!all.length) { list.innerHTML = '<p class="text-sm text-t-muted italic">No snapshots yet.</p>'; return; }
  all.forEach(snap => {
    const row = document.createElement('div');
    row.className = 'rule-row';
    row.innerHTML = `<span class="flex-1">${new Date(snap.ts).toLocaleString()}<span class="text-xs text-t-muted"> · ${snap.reason}</span></span>`;
    const btn = document.createElement('button');
    btn.className = 'text-xs text-t-blue hover:underline';
    btn.textContent = 'Restore';
    btn.onclick = () => {
      askConfirm({
        title: 'Restore this snapshot?',
        message: `The board will go back to ${new Date(snap.ts).toLocaleString()}. Your current state is snapshotted first.`,
        confirmLabel: 'Restore',
        danger: false,
        onConfirm: () => {
          takeSnapshot('before restore');
          pushUndo();
          const next = normalizeState(JSON.parse(snap.json));
          if (!next) return toast('Snapshot unreadable', 'error');
          state = next; selected.clear(); save(); render();
          toast('Restored', 'success');
        },
      });
    };
    row.appendChild(btn);
    list.appendChild(row);
  });
}
$('snapshotNowBtn').onclick = async () => { await takeSnapshot('manual'); renderSnapshotsPanel(); toast('Snapshot saved', 'success'); };
$('closeSnapshots').onclick = () => closeDrawer('snapshotsPanel');

/* ============================================================
   SEARCH PANEL
   ============================================================ */
function renderSearch(q) {
  const panel = $('searchPanel');
  if (!q.trim()) { panel.classList.add('hidden'); return; }
  const hits = runSearch(q);
  $('searchMeta').textContent = `${hits.length} result${hits.length === 1 ? '' : 's'} · try label:red due:overdue created:7d edited:today has:attachment is:done`;
  const results = $('searchResults');
  results.innerHTML = '';
  if (!hits.length) results.innerHTML = '<p class="text-sm text-t-muted italic py-2">Nothing found.</p>';
  hits.slice(0, 60).forEach(({ board, list, card }) => {
    const row = document.createElement('button');
    row.type = 'button';
    row.className = 'search-hit';
    row.innerHTML = `<span class="search-hit-title">${esc(card.title)}</span>
      <span class="search-hit-meta">${esc(board.title)} · ${esc(list.title)}${card.due ? ' · ' + esc(fmtDue(card)) : ''}${card.archived ? ' · archived' : ''}</span>`;
    row.onclick = () => {
      state.activeBoardId = board.id;
      closePanels();
      save(); render();
      openCardModal(list.id, card.id);
    };
    results.appendChild(row);
  });
  panel.classList.remove('hidden');
  positionPopover(panel, $('searchInput'), 416);
}
$('searchInput').oninput = (e) => {
  searchQuery = e.target.value;
  $('searchClear').classList.toggle('hidden', !e.target.value);
  renderSearch(e.target.value);
};
$('searchClear').onclick = () => {
  searchQuery = '';
  $('searchInput').value = '';
  $('searchClear').classList.add('hidden');
  $('searchPanel').classList.add('hidden');
  $('searchInput').focus();
};
$('searchInput').onfocus = (e) => { if (e.target.value) renderSearch(e.target.value); };
$('saveSearchBtn').onclick = () => {
  const name = $('saveSearchName').value.trim();
  const q = $('searchInput').value.trim();
  if (!q) return toast('Type a search first');
  if (!name) return toast('Name it first');
  pushUndo();
  state.savedFilters.push({ id: uid('sf'), name, filter: defaultFilter(), q });
  $('saveSearchName').value = '';
  save(); renderSavedFilters();
  toast('Search saved', 'success');
};

/* ============================================================
   BOARD SWITCHER
   ============================================================ */
function renderBoardMenu() {
  const wrap = $('boardMenu');
  wrap.innerHTML = '';
  const sorted = [...state.boards].sort((a, b) => Number(b.favourite) - Number(a.favourite) || a.title.localeCompare(b.title));
  const lastOne = state.boards.length <= 1;

  sorted.forEach(board => {
    const row = document.createElement('div');
    row.className = `board-row${board.id === state.activeBoardId ? ' is-active' : ''}`;
    const pick = document.createElement('button');
    pick.type = 'button';
    pick.className = 'board-pick';
    const star = board.favourite
      ? `<svg class="icon w-3.5 h-3.5" style="color:#f5cd47" fill="currentColor" viewBox="0 0 24 24"><path d="M12 3.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8-5.3-2.8-5.3 2.8 1-5.8L3.5 9.7l5.9-.9z"/></svg>`
      : '';
    pick.innerHTML = `<span class="flex-1 min-w-0 truncate text-left flex items-center gap-1.5">${star}<span class="truncate">${esc(board.title)}</span></span>
      <span class="board-count">${board.lists.reduce((n, l) => n + l.cards.filter(c => !c.archived).length, 0)}</span>`;
    pick.onclick = () => {
      if (board.id === state.activeBoardId) return closePanels();
      state.activeBoardId = board.id;
      selected.clear();
      save(); render(); closePanels();
    };
    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'board-del';
    del.title = lastOne ? 'Keep at least one board' : `Delete "${board.title}"`;
    del.setAttribute('aria-label', `Delete board ${board.title}`);
    del.disabled = lastOne;
    del.innerHTML = `<svg class="icon w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>`;
    del.onclick = (e) => { e.stopPropagation(); deleteBoard(board.id); };
    row.appendChild(pick); row.appendChild(del);
    wrap.appendChild(row);
  });

  const sep = document.createElement('div');
  sep.className = 'menu-sep';
  wrap.appendChild(sep);

  const newBtn = document.createElement('button');
  newBtn.className = 'board-row board-new';
  newBtn.innerHTML = `${ICONS.plus} ${t('newBoard')}`;
  newBtn.onclick = () => { createBoard(); closePanels(); };
  wrap.appendChild(newBtn);

  if (state.boardTemplates.length) {
    state.boardTemplates.forEach(bt => {
      const b = document.createElement('button');
      b.className = 'board-row board-new';
      b.innerHTML = `${ICONS.plus} <span class="truncate">${esc(bt.name)}</span><span class="text-[10px] text-t-muted">template</span>`;
      b.onclick = () => {
        pushUndo();
        const board = seedBoard(bt.name);
        board.lists = bt.lists.map(l => ({ id: uid('l'), title: l.title, wipLimit: l.wipLimit || 0, cards: [] }));
        state.boards.push(board);
        state.activeBoardId = board.id;
        save(); render(); closePanels();
      };
      wrap.appendChild(b);
    });
  }

  const bgWrap = document.createElement('div');
  bgWrap.className = 'bg-row-wrap';
  bgWrap.innerHTML = `<div class="field-label mb-1">Background</div>`;
  const swatches = document.createElement('div');
  swatches.className = 'flex gap-1.5 flex-wrap';
  Object.keys(BACKGROUNDS).forEach(key => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `bg-swatch${activeBoard().background === key ? ' is-on' : ''}`;
    b.style.background = BACKGROUNDS[key];
    b.title = BACKGROUND_NAMES[key];
    b.setAttribute('aria-label', BACKGROUND_NAMES[key]);
    b.onclick = () => { pushUndo(); activeBoard().background = key; save(); applyBackground(); renderBoardMenu(); };
    swatches.appendChild(b);
  });
  bgWrap.appendChild(swatches);
  wrap.appendChild(bgWrap);
}
function createBoard() {
  pushUndo();
  const board = seedBoard(t('newBoard'));
  board.lists = [{ id: uid('l'), title: 'To Do', wipLimit: 0, cards: [] }, { id: uid('l'), title: 'Doing', wipLimit: 0, cards: [] }, { id: uid('l'), title: 'Done', wipLimit: 0, cards: [] }];
  state.boards.push(board);
  state.activeBoardId = board.id;
  save(); render();
  toast('Board created', 'success');
}
function deleteBoard(id) {
  const board = state.boards.find(b => b.id === id);
  if (!board) return;
  if (state.boards.length <= 1) return toast('You need at least one board — create another first', 'error');
  const cards = board.lists.reduce((n, l) => n + l.cards.length, 0);
  askConfirm({
    title: 'Delete this board?',
    message: `"${board.title}" and its ${plural(cards, 'card')} will be deleted. You can undo with Ctrl+Z.`,
    confirmLabel: 'Delete board',
    onConfirm: () => {
      pushUndo();
      const wasActive = board.id === state.activeBoardId;
      state.boards = state.boards.filter(b => b.id !== id);
      if (wasActive) {
        const next = state.boards.find(b => b.favourite) || state.boards[0];
        state.activeBoardId = next.id;
        selected.clear();
        filterState = defaultFilter();
        syncFilterUI();
        closeCardModal();
      }
      save(); render(); renderBoardMenu();
      toast('Board deleted — Ctrl+Z to undo', 'success');
    },
  });
}


/* ============================================================
   POPOVER PRIMITIVES
   ============================================================ */
function openPopMenu(anchor, items, width = 190) {
  closePopMenu();
  const el = document.createElement('div');
  el.className = 'pop-menu animate-slide-up';
  el.setAttribute('role', 'menu');
  items.forEach(item => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.setAttribute('role', 'menuitem');
    btn.className = item.danger ? 'danger' : '';
    if (item.swatch) {
      const dot = document.createElement('span');
      dot.className = 'pop-swatch';
      dot.style.background = item.swatch;
      btn.appendChild(dot);
    }
    const text = document.createElement('span');
    text.textContent = item.label;
    btn.appendChild(text);
    if (item.disabled) btn.disabled = true;
    btn.onclick = (e) => { e.stopPropagation(); closePopMenu(); item.onClick(); };
    el.appendChild(btn);
  });
  popMenuEl = el;
  popMenuOpenedAt = Date.now();
  requestAnimationFrame(() => {
    if (popMenuEl !== el) return;
    document.body.appendChild(el);
    positionPopover(el, anchor, width);
  });
}
function askText(anchor, label, value, onOk) {
  closePopMenu();
  const el = document.createElement('div');
  el.className = 'pop-menu ask-pop animate-slide-up';
  el.innerHTML = `<label class="field-label">${esc(label)}</label>
    <input class="field w-full mt-1" value="${esc(value)}" />
    <div class="flex gap-1.5 mt-2">
      <button class="btn-primary flex-1 text-sm py-1">OK</button>
      <button class="btn-secondary text-sm px-3 py-1">Cancel</button>
    </div>`;
  popMenuEl = el;
  popMenuOpenedAt = Date.now();
  const input = el.querySelector('input');
  const ok = () => { const v = input.value.trim(); closePopMenu(); if (v) onOk(v); };
  el.querySelector('.btn-primary').onclick = ok;
  el.querySelector('.btn-secondary').onclick = () => closePopMenu();
  input.onkeydown = e => {
    if (e.key === 'Enter') { e.preventDefault(); ok(); }
    else if (e.key === 'Escape') { e.preventDefault(); closePopMenu(); }
  };
  requestAnimationFrame(() => {
    if (popMenuEl !== el) return;
    document.body.appendChild(el);
    positionPopover(el, anchor, 224);
    input.focus(); input.select();
  });
}

/* ============================================================
   MAIN MENU
   ============================================================ */
const MENU_GROUPS = [
  {
    id: 'board', labelKey: 'board',
    icon: `<svg class="icon w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5h6v14H4zM14 5h6v8h-6z"/></svg>`,
    items: [
      { label: 'New board', action: 'new-board' },
      { label: 'Templates', action: 'templates' },
      { label: 'Delete this board', action: 'delete-board', danger: true },
    ],
  },
  {
    id: 'data', labelKey: 'backup',
    icon: `<svg class="icon w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10a2 2 0 002 2h12a2 2 0 002-2V7M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2M12 11v6m0 0l-2.5-2.5M12 17l2.5-2.5"/></svg>`,
    items: [
      { label: 'Export JSON', action: 'export-json' },
      { label: 'Export Markdown', action: 'export-md' },
      { label: 'Export CSV', action: 'export-csv' },
      { label: 'Print / save as PDF', action: 'print' },
      { label: 'Import board JSON', action: 'import-json' },
      { label: 'Import Trello export…', action: 'import-trello' },
    ],
  },
  {
    id: 'auto', labelKey: 'rules',
    icon: `<svg class="icon w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 3L4 14h6l-1 7 9-11h-6l1-7z"/></svg>`,
    items: [
      { label: 'Rules', action: 'rules' },
      { label: 'Version history', action: 'snapshots' },
    ],
  },
  {
    id: 'sync', labelKey: 'sync',
    icon: `<svg class="icon w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 18a4 4 0 01.9-7.9 5 5 0 019.6 1.4A3.5 3.5 0 0117 18H7z"/></svg>`,
    items: [
      { label: 'Sync to folder…', action: 'sync-connect' },
      { label: 'Stop folder sync', action: 'sync-disconnect' },
    ],
  },
  {
    id: 'tools', labelKey: 'tools',
    icon: `<svg class="icon w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.7 6.3a4 4 0 105.3 5.3l-5.3-5.3zM12.6 8.4L4 17v3h3l8.6-8.6"/></svg>`,
    items: [
      { label: 'Activity', action: 'activity' },
      { label: 'Settings', action: 'settings' },
      { label: 'Archive Done cards', action: 'bulk-archive' },
      { label: 'Keyboard shortcuts', action: 'shortcuts' },
    ],
  },
];

function openSubmenu(anchor, items) {
  closeSubmenu();
  const el = document.createElement('div');
  el.className = 'pop-menu submenu animate-slide-up';
  el.setAttribute('role', 'menu');
  items.forEach(item => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.setAttribute('role', 'menuitem');
    btn.className = item.danger ? 'danger' : '';
    btn.textContent = item.label;
    btn.onclick = (e) => { e.stopPropagation(); closePanels(); runMenuAction(item.action); };
    el.appendChild(btn);
  });
  document.body.appendChild(el);
  const r = anchor.getBoundingClientRect();
  const w = el.offsetWidth || 200;
  let left = r.right + 6;
  if (left + w > window.innerWidth - 8) left = Math.max(8, r.left - w - 6);
  el.style.left = Math.round(left) + 'px';
  el.style.top = Math.round(clamp(r.top, 8, window.innerHeight - el.offsetHeight - 8)) + 'px';
  subMenuEl = el;
  el.onmouseenter = () => clearTimeout(subMenuTimer);
  el.onmouseleave = scheduleCloseSubmenu;
  anchor.classList.add('is-open');
  anchor.setAttribute('aria-expanded', 'true');
}

function renderMainMenu() {
  const menu = $('mainMenu');
  menu.innerHTML = '';
  menu.onmouseleave = scheduleCloseSubmenu;
  MENU_GROUPS.forEach(group => {
    const row = document.createElement('button');
    row.type = 'button';
    row.className = 'menu-item menu-group';
    row.setAttribute('role', 'menuitem');
    row.setAttribute('aria-haspopup', 'menu');
    row.setAttribute('aria-expanded', 'false');
    row.innerHTML = `${group.icon}<span class="flex-1 text-left">${t(group.labelKey)}</span>
      <svg class="icon chev w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7"/></svg>`;
    row.onmouseenter = () => openSubmenu(row, group.items);
    row.onfocus = () => openSubmenu(row, group.items);
    row.onclick = (e) => {
      e.stopPropagation();
      if (subMenuEl && row.classList.contains('is-open')) closeSubmenu();
      else openSubmenu(row, group.items);
    };
    row.onkeydown = e => {
      if (e.key === 'ArrowRight' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openSubmenu(row, group.items);
        subMenuEl?.querySelector('button')?.focus();
      }
    };
    menu.appendChild(row);
  });
  const sep = document.createElement('div');
  sep.className = 'menu-sep';
  menu.appendChild(sep);
  const danger = document.createElement('button');
  danger.type = 'button';
  danger.className = 'menu-item danger';
  danger.setAttribute('role', 'menuitem');
  danger.innerHTML = `<svg class="icon w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>${t('clearAll')}`;
  danger.onclick = () => { closePanels(); runMenuAction('clear-all'); };
  menu.appendChild(danger);
}

function runMenuAction(action) {
  if (action === 'new-board') createBoard();
  else if (action === 'delete-board') deleteBoard(state.activeBoardId);
  else if (action === 'templates') { templateTab = 'cards'; renderTemplatesPanel(); openPanel('templatesPanel'); }
  else if (action === 'rules') { renderRulesPanel(); openPanel('rulesPanel'); }
  else if (action === 'snapshots') { renderSnapshotsPanel(); openPanel('snapshotsPanel'); }
  else if (action === 'activity') { renderActivity(); openPanel('activityPanel'); }
  else if (action === 'settings') { renderSettings(); openPanel('settingsPanel'); }
  else if (action === 'export-json') exportJSON();
  else if (action === 'import-json') pickJsonFile(importJSON);
  else if (action === 'import-trello') pickJsonFile(importTrelloFile);
  else if (action === 'export-md') exportMarkdown();
  else if (action === 'export-csv') exportCSV();
  else if (action === 'print') window.print();
  else if (action === 'sync-connect') connectFolder();
  else if (action === 'sync-disconnect') disconnectFolder();
  else if (action === 'bulk-archive') {
    const done = activeBoard().lists.find(l => l.title.trim().toLowerCase() === 'done');
    if (!done) return toast('No "Done" list on this board', 'error');
    const targets = done.cards.filter(c => !c.archived);
    if (!targets.length) return toast('The "Done" list is already empty');
    pushUndo(); targets.forEach(c => { c.archived = true; });
    save(); render();
    toast(`Archived ${targets.length} card(s)`, 'success', { label: 'Undo', onClick: undo });
  }
  else if (action === 'shortcuts') $('shortcutsPanel').classList.remove('hidden');
  else if (action === 'clear-all') {
    askConfirm({
      title: 'Delete everything?',
      message: 'All boards, cards, attachments and settings will be removed. This cannot be undone.',
      confirmLabel: 'Delete everything',
      onConfirm: () => {
        localStorage.removeItem(STORAGE_KEY);
        LEGACY_KEYS.forEach(k => localStorage.removeItem(k));
        state = DEFAULTS();
        undoStack = []; redoStack = []; selected.clear(); activeCtx = null;
        filterState = defaultFilter();
        closeCardModal(); syncFilterUI(); applyI18n();
        save(); render();
        toast('Cleared', 'success');
      },
    });
  }
}
function pickJsonFile(handler) {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.json,application/json';
  input.onchange = () => { if (input.files[0]) handler(input.files[0]); };
  input.click();
}

/* ============================================================
   EXPORT / IMPORT
   ============================================================ */
function download(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
const blobToDataURL = blob => new Promise(resolve => {
  const r = new FileReader();
  r.onload = () => resolve(r.result);
  r.onerror = () => resolve(null);
  r.readAsDataURL(blob);
});

async function exportJSON() {
  const clone = JSON.parse(JSON.stringify(state));
  for (const board of clone.boards) {
    const cards = [...board.lists.flatMap(l => l.cards), ...board.archivedLists.flatMap(l => l.cards)];
    for (const card of cards) {
      if (card.cover?.type === 'image') {
        const blob = await idb.get('assets', card.cover.value).catch(() => null);
        if (blob) card.cover.data = await blobToDataURL(blob);
      }
      for (const att of card.attachments) {
        const blob = await idb.get('assets', att.id).catch(() => null);
        if (blob) att.data = await blobToDataURL(blob);
      }
    }
  }
  download(`trello-${today()}.json`, JSON.stringify(clone, null, 2), 'application/json');
  toast('Exported JSON', 'success');
}

async function restoreInlineAssets(next) {
  for (const board of next.boards) {
    const cards = [...board.lists.flatMap(l => l.cards), ...board.archivedLists.flatMap(l => l.cards)];
    for (const card of cards) {
      if (card.cover?.type === 'image' && card.cover.data) {
        const blob = await (await fetch(card.cover.data)).blob();
        await putAsset(card.cover.value, blob);
        delete card.cover.data;
      }
      for (const att of card.attachments) {
        if (att.data) {
          const blob = await (await fetch(att.data)).blob();
          await putAsset(att.id, blob);
          delete att.data;
        }
      }
    }
  }
}

async function importJSON(file) {
  let parsed;
  try { parsed = JSON.parse(await file.text()); }
  catch { return toast('That file is not valid JSON', 'error'); }
  const next = normalizeState(parsed);
  if (!next) return toast('That file is not a board backup', 'error');
  const prev = state;
  pushUndo();
  state = next;
  try { render(); }
  catch (e) { state = prev; render(); return toast('Import failed: ' + e.message, 'error'); }
  await restoreInlineAssets(state);
  save(); render();
  toast('Imported!', 'success');
}

/* Trello board export -> our schema */
function looksLikeTrello(raw) {
  return isPlainObject(raw) && Array.isArray(raw.lists) && Array.isArray(raw.cards) && raw.cards.some(c => isPlainObject(c) && 'idList' in c);
}
async function importTrelloFile(file) {
  let raw;
  try { raw = JSON.parse(await file.text()); }
  catch { return toast('That file is not valid JSON', 'error'); }
  if (!looksLikeTrello(raw)) return toast('That does not look like a Trello board export', 'error');

  const labelMap = new Map();
  asArray(raw.labels).forEach(l => { if (isPlainObject(l) && LABEL_COLORS.some(x => x.id === l.color)) labelMap.set(l.id, l.color); });

  const checksByCard = new Map();
  asArray(raw.checklists).forEach(cl => {
    if (!isPlainObject(cl) || !cl.idCard) return;
    if (!checksByCard.has(cl.idCard)) checksByCard.set(cl.idCard, []);
    checksByCard.get(cl.idCard).push({
      id: uid('cl'),
      title: asString(cl.name, 'Checklist'),
      items: asArray(cl.checkItems).filter(isPlainObject).map(i => ({
        id: uid('ci'), text: asString(i.name), done: i.state === 'complete', due: null,
      })),
    });
  });

  const openLists = asArray(raw.lists).filter(l => isPlainObject(l) && !l.closed).sort((a, b) => (a.pos || 0) - (b.pos || 0));
  const listMap = new Map();
  const lists = openLists.map(l => {
    const ours = { id: uid('l'), title: asString(l.name, 'List'), wipLimit: 0, cards: [] };
    listMap.set(l.id, ours);
    return ours;
  });

  const now = Date.now();
  asArray(raw.cards).filter(c => isPlainObject(c) && !c.closed).forEach(c => {
    const target = listMap.get(c.idList);
    if (!target) return;
    let due = null, dueTime = null;
    if (c.due) {
      const d = new Date(c.due);
      if (!Number.isNaN(d.getTime())) {
        due = localDateStr(d);
        dueTime = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
        if (dueTime === '12:00' && !c.dueTime) dueTime = null;
      }
    }
    const card = mkCard(asString(c.name, 'Untitled'), Number(c.dateLastActivity) || now, {
      desc: asString(c.desc),
      labels: [...new Set(asArray(c.idLabels).map(id => labelMap.get(id)).filter(Boolean))],
      due, dueTime,
      checklists: checksByCard.get(c.id) || [],
      archived: false,
    });
    card.createdAt = Number(c.dateLastActivity) || now;
    card.enteredAt = card.createdAt;
    target.cards.push(card);
  });

  const board = {
    id: uid('b'),
    title: asString(raw.name, 'Imported board'),
    background: 'blue',
    favourite: false,
    lists, archivedLists: [],
    customFieldDefs: [],
    rules: [],
    activity: [{ id: uid('ac'), ts: now, type: 'import', text: `Imported from Trello: ${asString(raw.name, 'board')}`, listId: '', cardId: '' }],
  };

  pushUndo();
  state.boards.push(board);
  state.activeBoardId = board.id;
  save(); render();
  toast(`Imported "${board.title}" (${lists.reduce((n, l) => n + l.cards.length, 0)} cards)`, 'success');
}

function exportMarkdown() {
  let md = '';
  state.boards.forEach(board => {
    md += `# ${board.title}\n\n`;
    board.lists.forEach(l => {
      md += `## ${l.title}\n\n`;
      l.cards.filter(c => !c.archived).forEach(c => {
        md += `- [${isComplete(c) ? 'x' : ' '}] ${c.title}`;
        if (c.due) md += ` (due: ${fmtDue(c)})`;
        md += '\n';
        if (c.desc) md += `  > ${c.desc.replace(/\n/g, '\n  > ')}\n`;
      });
      md += '\n';
    });
  });
  download(`trello-${today()}.md`, md, 'text/markdown');
  toast('Exported Markdown', 'success');
}
function exportCSV() {
  const rows = [['board', 'list', 'card', 'labels', 'due', 'repeat', 'checklist_done', 'checklist_total', 'attachments', 'archived', 'created', 'description']];
  state.boards.forEach(board => board.lists.forEach(list => list.cards.forEach(card => {
    const s = checkStats(card);
    rows.push([
      board.title, list.title, card.title, card.labels.join(' '), card.due || '', card.repeat,
      s.done, s.total, card.attachments.length, card.archived ? 'yes' : 'no',
      new Date(card.createdAt).toISOString().slice(0, 10), card.desc.replace(/\s+/g, ' '),
    ]);
  })));
  const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\r\n');
  download(`trello-${today()}.csv`, '\uFEFF' + csv, 'text/csv');
  toast('Exported CSV', 'success');
}

/* ============================================================
   FOLDER SYNC
   ============================================================ */
const supportsFolder = typeof window !== 'undefined' && 'showDirectoryPicker' in window;
async function restoreFolderHandle() {
  if (!supportsFolder) return;
  try {
    const h = await idb.get('meta', 'dir');
    if (!h) return;
    const perm = await h.queryPermission({ mode: 'readwrite' });
    folderHandle = h;
    if (perm !== 'granted') return;
    const fh = await h.getFileHandle('trello-board.json').catch(() => null);
    if (!fh) return writeFolder();
    const file = await fh.getFile();
    const text = await file.text();
    if (!text.trim()) return writeFolder();
    const parsed = JSON.parse(text);
    const incoming = normalizeState(parsed);
    const fileTs = Number(parsed.__savedAt) || file.lastModified || 0;
    const localTs = Number(localStorage.getItem(STORAGE_KEY + ':ts')) || 0;
    if (incoming && fileTs > localTs) {
      state = incoming; selected.clear(); save(); render();
      toast('Loaded newer version from folder', 'success');
    } else {
      writeFolder();
    }
  } catch {}
}
async function connectFolder() {
  if (!supportsFolder) return toast('This browser cannot sync to a folder', 'error');
  try {
    folderHandle = await window.showDirectoryPicker({ mode: 'readwrite' });
    await idb.put('meta', 'dir', folderHandle);
    await writeFolder();
    toast('Folder sync connected', 'success');
  } catch (e) { if (e.name !== 'AbortError') toast('Folder sync failed: ' + e.message, 'error'); }
}
function scheduleFolderSync() {
  if (!folderHandle) return;
  clearTimeout(folderSyncTimer);
  folderSyncTimer = setTimeout(writeFolder, 800);
}
async function writeFolder() {
  if (!folderHandle) return;
  try {
    const perm = await folderHandle.queryPermission({ mode: 'readwrite' });
    if (perm !== 'granted') return;
    const payload = JSON.parse(JSON.stringify(state));
    payload.__savedAt = Date.now();
    const fh = await folderHandle.getFileHandle('trello-board.json', { create: true });
    const w = await fh.createWritable();
    await w.write(JSON.stringify(payload, null, 2));
    await w.close();
    localStorage.setItem(STORAGE_KEY + ':ts', String(payload.__savedAt));
  } catch (e) { toast('Folder sync failed: ' + e.message, 'error'); folderHandle = null; }
}
async function disconnectFolder() {
  folderHandle = null;
  try { await idb.del('meta', 'dir'); } catch {}
  toast('Folder sync stopped');
}

/* ============================================================
   REMINDERS
   ============================================================ */
let reminderTimer = null;
async function toggleReminders() {
  if (state.settings.reminders) {
    state.settings.reminders = false;
    clearInterval(reminderTimer);
    save(); $('setReminders').checked = false;
    applyBackground();
    return toast('Reminders off');
  }
  if (!('Notification' in window)) return toast('This browser has no notifications', 'error');
  const perm = Notification.permission === 'granted' ? 'granted' : await Notification.requestPermission();
  if (perm !== 'granted') return toast('Notification permission denied', 'error');
  state.settings.reminders = true;
  save(); startReminders();
  $('setReminders').checked = true;
  toast('Reminders on while the app is open', 'success');
}
function startReminders() {
  if (!state.settings.reminders || !('Notification' in window)) return;
  clearInterval(reminderTimer);
  const check = () => {
    const notified = new Set(JSON.parse(localStorage.getItem('tp-notified') || '[]'));
    allCards().forEach(({ list, card }) => {
      if (card.archived || !card.due || !isOverdue(card)) return;
      const key = `${card.id}:${today()}`;
      if (notified.has(key)) return;
      notified.add(key);
      if (Notification.permission === 'granted') {
        new Notification('Due', { body: `${card.title} — ${list.title}`, tag: key });
      }
    });
    localStorage.setItem('tp-notified', JSON.stringify([...notified].slice(-500)));
  };
  check();
  reminderTimer = setInterval(check, 60000);
}

/* ============================================================
   STATS
   ============================================================ */
function renderStats() {
  const board = activeBoard();
  const cards = allCards().filter(({ card }) => !card.archived);
  const done = cards.filter(({ card }) => isComplete(card)).length;
  const overdue = cards.filter(({ card }) => isOverdue(card)).length;
  const withDue = cards.filter(({ card }) => card.due).length;
  const items = cards.flatMap(({ card }) => checkItems(card));
  const totalChecks = items.length;
  const doneChecks = items.filter(i => i.done).length;
  const archived = board.lists.flatMap(l => l.cards.filter(c => c.archived)).length;

  const perList = board.lists.map(l => {
    const n = l.cards.filter(c => !c.archived).length;
    return `<div class="flex items-center justify-between py-1"><span class="text-sm text-t-ink">${esc(l.title)}</span><span class="text-xs text-t-muted">${n} card${n === 1 ? '' : 's'}</span></div>`;
  }).join('');

  $('statsContent').innerHTML = `
    <div class="grid grid-cols-2 gap-3">
      <div class="stat-card blue"><div class="stat-num">${cards.length}</div><div class="stat-label">Total cards</div></div>
      <div class="stat-card green"><div class="stat-num">${done}</div><div class="stat-label">Completed</div></div>
      <div class="stat-card red"><div class="stat-num">${overdue}</div><div class="stat-label">Overdue</div></div>
      <div class="stat-card amber"><div class="stat-num">${withDue}</div><div class="stat-label">With due date</div></div>
    </div>
    <div>
      <h4 class="font-semibold text-t-ink mb-2">Checklist progress</h4>
      <div class="progress-track"><div class="progress-fill" style="width:${totalChecks ? Math.round(doneChecks / totalChecks * 100) : 0}%"></div></div>
      <p class="text-xs text-t-muted mt-1">${doneChecks} / ${totalChecks} items · ${archived} archived</p>
    </div>
    <div>
      <h4 class="font-semibold text-t-ink mb-2">Cards per list</h4>
      ${perList}
    </div>`;
}
$('statsBtn').onclick = () => { if (toggleDrawer('statsPanel')) renderStats(); };
document.querySelectorAll('[data-close-stats]').forEach(el => { el.onclick = () => closeDrawer('statsPanel'); });

/* ============================================================
   HEADER EVENTS
   ============================================================ */
$('hamburgerBtn').onclick = (e) => {
  e.stopPropagation();
  const willOpen = $('mainMenu').classList.contains('hidden');
  closePanels('mainMenu');
  if (willOpen) {
    $('mainMenu').classList.remove('hidden');
    $('mainMenu').setAttribute('aria-hidden', 'false');
    positionPopover($('mainMenu'), e.currentTarget, 240);
    $('hamburgerBtn').setAttribute('aria-expanded', 'true');
  } else {
    $('hamburgerBtn').setAttribute('aria-expanded', 'false');
  }
};
$('boardSwitcherBtn').onclick = (e) => {
  e.stopPropagation();
  const willOpen = $('boardMenu').classList.contains('hidden');
  closePanels('boardMenu');
  if (willOpen) {
    renderBoardMenu();
    $('boardMenu').classList.remove('hidden');
    $('boardMenu').setAttribute('aria-hidden', 'false');
    positionPopover($('boardMenu'), e.currentTarget, 288);
  }
};
$('favBtn').onclick = () => {
  pushUndo();
  activeBoard().favourite = !activeBoard().favourite;
  save(); applyBackground();
};
$('themeBtn').onclick = () => { state.settings.darkMode = !state.settings.darkMode; save(); applyBackground(); };
$('activityBtn').onclick = (e) => { e.stopPropagation(); if (toggleDrawer('activityPanel')) renderActivity(); };
$('settingsBtn').onclick = (e) => { e.stopPropagation(); if (toggleDrawer('settingsPanel')) renderSettings(); };
$('boardTitle').onblur = e => {
  const next = e.target.value.trim() || 'My Board';
  if (next === activeBoard().title) return;
  pushUndo();
  activeBoard().title = next;
  e.target.value = next;
  save();
};
$('viewTabs').querySelectorAll('.view-tab').forEach(tab => { tab.onclick = () => setView(tab.dataset.view); });
$('filterBtn').onclick = (e) => {
  e.stopPropagation();
  if (toggleDrawer('filterPanel')) syncFilterUI();
};
$('archiveBtn').onclick = (e) => {
  e.stopPropagation();
  if (toggleDrawer('archivePanel')) renderArchive();
};
document.querySelectorAll('[data-close-shortcuts]').forEach(el => { el.onclick = () => $('shortcutsPanel').classList.add('hidden'); });

/* click-away */
document.addEventListener('click', e => {
  const inMenu = $('mainMenu').contains(e.target);
  const inSub = subMenuEl && subMenuEl.contains(e.target);
  if (!inMenu && !inSub && !e.target.closest('#hamburgerBtn')) {
    closeSubmenu();
    $('mainMenu').classList.add('hidden');
    $('hamburgerBtn').setAttribute('aria-expanded', 'false');
  }
  if (!$('boardMenu').contains(e.target) && !e.target.closest('#boardSwitcherBtn')) $('boardMenu').classList.add('hidden');
  if (!$('searchPanel').contains(e.target) && !e.target.closest('#searchInput')) $('searchPanel').classList.add('hidden');
  if (popMenuEl && Date.now() - popMenuOpenedAt > 120 && !popMenuEl.contains(e.target)) closePopMenu();
  if (listMenuEl && !listMenuEl.contains(e.target)) closeListMenu();
  if (!$('duePop').contains(e.target) && !e.target.closest('#dueBtn') && !e.target.closest('#bulkDue')) closeDuePicker();
});
window.addEventListener('resize', () => {
  closeListMenu(); closePopMenu(); closeSubmenu();
  $('mainMenu').classList.add('hidden');
  $('boardMenu').classList.add('hidden');
  $('searchPanel').classList.add('hidden');
});
window.addEventListener('scroll', () => { closeDuePicker(); }, true);

/* ============================================================
   KEYBOARD
   ============================================================ */
document.addEventListener('keydown', e => {
  const tag = document.activeElement?.tagName;
  const inInput = ['INPUT', 'TEXTAREA', 'SELECT'].includes(tag) || document.activeElement?.isContentEditable;
  const modalOpen = !$('cardModal').classList.contains('hidden');

  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !inInput) {
    e.preventDefault();
    if (e.shiftKey) redo(); else undo();
    return;
  }
  if (e.key === 'Escape') {
    if (confirmOpen()) { closeConfirm(); return; }
    if (selPop) { closeSelect(); return; }
    if (!duePop.classList.contains('hidden')) { closeDuePicker(); return; }
    if (popMenuEl) { closePopMenu(); return; }
    if (subMenuEl) { closeSubmenu(); return; }
    if (modalOpen) { closeCardModal(); return; }
    if (!$('shortcutsPanel').classList.contains('hidden')) { $('shortcutsPanel').classList.add('hidden'); return; }
    closePanels();
    return;
  }
  if (inInput) return;
  if (e.key === '/') { e.preventDefault(); $('searchInput').focus(); }
  else if (e.key.toLowerCase() === 'f' && !e.ctrlKey && !e.metaKey) { $('filterBtn').click(); }
  else if (e.key.toLowerCase() === 'd') { $('themeBtn').click(); }
  else if (e.key.toLowerCase() === 'n' && !e.ctrlKey && !e.metaKey) {
    e.preventDefault();
    const first = activeBoard().lists[0];
    if (!first) return;
    if (state.settings.view !== 'board') setView('board');
    setTimeout(() => {
      const btn = document.querySelector(`.add-card-btn[data-list-id="${first.id}"]`);
      if (btn) startAddCard(btn);
    }, 40);
  }
  else if (['1', '2', '3', '4', '5', '6'].includes(e.key)) setView(VIEWS[Number(e.key) - 1]);
});

/* ============================================================
   BOOT
   ============================================================ */
async function boot() {
  lang = state.settings.lang;
  applyI18n();
  upgradeSelects();
  renderMainMenu();
  syncFilterUI();
  render();

  /* first run on a legacy payload: write the migrated shape and drop the old key */
  const hadLegacy = !localStorage.getItem(STORAGE_KEY) && LEGACY_KEYS.some(k => localStorage.getItem(k));
  if (hadLegacy) {
    save();
    LEGACY_KEYS.forEach(k => localStorage.removeItem(k));
  }

  const coverIds = allCardsAcrossBoards().filter(({ card }) => card.cover?.type === 'image').map(({ card }) => card.cover.value);
  if (coverIds.length) { await preloadAssets(coverIds); render(); }

  runScheduledRules();
  if (state.settings.reminders) startReminders();
  setInterval(() => takeSnapshot('auto'), 5 * 60 * 1000);
  restoreFolderHandle();

  const seen = Number(localStorage.getItem('tp-activity-seen')) || 0;
  const latest = activeBoard().activity[0]?.ts || 0;
  $('activityDot').classList.toggle('hidden', latest <= seen);

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
}
function allCardsAcrossBoards() {
  const out = [];
  state.boards.forEach(board => board.lists.forEach(list => list.cards.forEach(card => out.push({ board, list, card }))));
  return out;
}

boot();
