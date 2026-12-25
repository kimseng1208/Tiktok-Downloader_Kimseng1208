// =====================  i18n  =====================
const I18N = {
  en: {
    title: 'TikTok Downloader',
    subtitle: 'Paste a link · save video, MP3 or image',
    placeholder: 'https://vm.tiktok.com/…',
    linkLabel: 'Link',
    linkHint: 'TikTok URL',
    inputHint: 'Tip: tap Paste to grab a link from your clipboard',
    pasteBtn: 'Paste',
    parse: 'Parse',
    download: 'Download',
    parsing: 'Parsing...',
    downloading: 'Downloading...',
    dlVideoShort: 'Video',
    dlMp3Short: 'MP3',
    dlImgShort: 'Image',
    freeBadge: '100% Free · Open Source',
    shareApp: 'Share',
    supportBtn: 'Support',
    historyBtn: 'History',
    historyTitle: 'Download History',
    historySub: 'Recently downloaded videos',
    historyClear: 'Clear all',
    historyEmpty: 'No downloads yet.',
    historySaved: 'Saved to history.',
    historyCleared: 'History cleared.',
    qrTitle: 'Support Project',
    qrSub: 'Scan QR to donate & support development',
    qrBank: 'ABA Bank',
    qrName: 'SIHONG KIMSENG',
    qrSave: 'Save QR',
    qrClose: 'Close',
    qrSaved: 'QR saved.',
    qrSaveFail: 'Could not save QR.',
    mp3Started: 'MP3 download started.',
    mp3Failed: 'Could not download MP3.',
    imgStarted: 'Image download started.',
    imgFailed: 'Could not download image.',
    emptyLink:   'Please paste a TikTok link first.',
    invalidLink: 'Please enter a valid TikTok link.',
    parseFailed: 'Parse failed. Link invalid or private.',
    noUrl:       'No video URL returned.',
    parseOk:     'Parsed. Tap a download button.',
    dlFailed:    'Download failed. Try again.',
    sharePrompt: 'Choose "Save Video" in share sheet.',
    shareCancel: 'Share cancelled.',
    dlStarted:   'Download started. Check downloads.',
    needParse:   'Parse a video first.',
    pasteOk:     'Link pasted.',
    pasteFail:   'Clipboard empty or blocked.',
    pasteHint:   'Long-press the box and paste manually.',
    cleared:     'Cleared.',
    copyOk:      'Caption copied.',
    copyFail:    'Could not copy caption.',
    linkCopied:  'Link copied. Paste it to share with friends!',
    linkCopyFail: 'Could not copy link. Please copy manually.',
    installHint: 'Install as app for quick access.'
  },
  km: {
    title: 'ទាញយកវីដេអូ TikTok',
    subtitle: 'បិទភ្ជាប់តំណ · រក្សាទុកវីដេអូ MP3 ឬរូបភាព',
    placeholder: 'https://vm.tiktok.com/…',
    linkLabel: 'តំណភ្ជាប់',
    linkHint: 'URL TikTok',
    inputHint: 'គន្លឹះ៖ ចុច បិទភ្ជាប់ ដើម្បីយកតំណពីក្ដារតម្បៀតខ្ទង់',
    pasteBtn: 'បិទភ្ជាប់',
    parse: 'វិភាគ',
    download: 'ទាញយក',
    parsing: 'កំពុងវិភាគ...',
    downloading: 'កំពុងទាញយក...',
    dlVideoShort: 'វីដេអូ',
    dlMp3Short: 'MP3',
    dlImgShort: 'រូបភាព',
    freeBadge: '100% ឥតគិតថ្លៃ · ប្រភពបើកចំហ',
    shareApp: 'ចែករំលែក',
    supportBtn: 'ឧបត្ថម្ភ',
    historyBtn: 'ប្រវត្តិ',
    historyTitle: 'ប្រវត្តិទាញយក',
    historySub: 'វីដេអូដែលបានទាញយកថ្មីៗ',
    historyClear: 'លុបទាំងអស់',
    historyEmpty: 'មិនទាន់មានប្រវត្តិទាញយកនៅឡើយទេ។',
    historySaved: 'បានរក្សាទុកក្នុងប្រវត្តិ។',
    historyCleared: 'បានលុបប្រវត្តិ។',
    qrTitle: 'ឧបត្ថម្ភគម្រោង',
    qrSub: 'ស្កេន QR ដើម្បីជួយគាំទ្រ និងអភិវឌ្ឍន៍',
    qrBank: 'ABA Bank',
    qrName: 'Kimseng',
    qrSave: 'រក្សាទុក QR',
    qrClose: 'បិទ',
    qrSaved: 'បានរក្សាទុក QR។',
    qrSaveFail: 'មិនអាចរក្សាទុក QR បានទេ។',
    mp3Started: 'ការទាញយក MP3 បានចាប់ផ្ដើម។',
    mp3Failed: 'មិនអាចទាញយក MP3 បានទេ។',
    imgStarted: 'ការទាញយករូបភាពបានចាប់ផ្ដើម។',
    imgFailed: 'មិនអាចទាញយករូបភាពបានទេ។',
    emptyLink:   'សូមបិទភ្ជាប់តំណ TikTok ជាមុនសិន។',
    invalidLink: 'សូមបញ្ចូលតំណ TikTok ត្រឹមត្រូវ។',
    parseFailed: 'ការវិភាគបរាជ័យ។ តំណមិនត្រឹមត្រូវ ឬឯកជន។',
    noUrl:       'រកមិនឃើញតំណវីដេអូទេ។',
    parseOk:     'វិភាគបានជោគជ័យ។ ចុចប៊ូតុងទាញយក។',
    dlFailed:    'ការទាញយកបរាជ័យ។ ព្យាយាមម្ដងទៀត។',
    sharePrompt: 'ជ្រើស "រក្សាទុកវីដេអូ" ក្នុងផ្ទាំងចែករំលែក។',
    shareCancel: 'បានបោះបង់ការចែករំលែក។',
    dlStarted:   'ការទាញយកបានចាប់ផ្ដើម។ ពិនិត្យបញ្ជីទាញយក។',
    needParse:   'សូមវិភាគវីដេអូជាមុនសិន។',
    pasteOk:     'បានបិទភ្ជាប់តំណ។',
    pasteFail:   'ក្ដារតម្បៀតខ្ទង់ទទេ ឬត្រូវបានហាមឃាត់។',
    pasteHint:   'ចុចឱ្យយូរលើប្រអប់ រួចបិទភ្ជាប់ដោយដៃ។',
    cleared:     'បានសម្អាត។',
    copyOk:      'បានចម្លងចំណងជើង។',
    copyFail:    'មិនអាចចម្លងចំណងជើងបានទេ។',
    linkCopied:  'បានចម្លងតំណភ្ជាប់! យកវាទៅបិទភ្ជាប់ប្រាប់មិត្តភក្តិបាន។',
    linkCopyFail: 'មិនអាចចម្លងតំណបានទេ។ សូមចម្លងដោយដៃ។',
    installHint: 'ដំឡើងជា app សម្រាប់ការចូលប្រើរហ័ស។'
  }
};

let LANG = 'en';
const t = key => (I18N[LANG] && I18N[LANG][key]) || (I18N.en[key]) || key;

// =====================  State  =====================
let videoData = null;
let downloading = false;
let busyType = null;

const HISTORY_KEY = 'tt-history';
const MAX_HISTORY = 30;

// =====================  DOM  =====================
const $ = id => document.getElementById(id);
const urlInput     = $('urlInput');
const parseBtn     = $('parseBtn');
const skeleton     = $('skeleton');
const previewEl    = $('preview');
const thumbEl      = $('thumb');
const captionText  = $('captionText');
const copyBtn      = $('copyBtn');
const copyIcon     = $('copyIcon');
const progressEl   = $('progress');
const progressBar  = $('progressBar');
const toastEl      = $('toast');
const themeBtn     = $('themeBtn');
const themeIcon    = $('themeIcon');
const themeColor   = $('themeColor');
const langEn       = $('langEn');
const langKm       = $('langKm');
const clearBtn     = $('clearBtn');
const inputHint    = $('inputHint');
const qrModal      = $('qrModal');
const qrImage      = $('qrImage');
const historyModal = $('historyModal');
const historyList  = $('historyList');
const dlActions    = $('dlActions');
const dlVideoBtn   = $('dlVideoBtn');
const dlMp3Btn     = $('dlMp3Btn');
const dlImgBtn     = $('dlImgBtn');

const ICON_SEARCH = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>`;
const ICON_COPY = `<rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>`;
const ICON_CHECK = `<polyline points="20 6 9 17 4 12"/>`;
const ICON_TRASH = `<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>`;

// =====================  Toast  =====================
let toastTimer = null;
function toast(msg, type = 'info') {
  toastEl.textContent = msg;
  toastEl.className = 'toast show ' + type;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
}

// =====================  Haptics  =====================
function vibrate(ms = 10) {
  if (navigator.vibrate) navigator.vibrate(ms);
}

// =====================  History  =====================
function loadHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr : [];
  } catch { return []; }
}
function saveHistory(list) {
  try { localStorage.setItem(HISTORY_KEY, JSON.stringify(list.slice(0, MAX_HISTORY))); } catch {}
}
function addToHistory(entry) {
  if (!entry || !entry.url) return;
  const list = loadHistory().filter(x => x.url !== entry.url);
  list.unshift({
    url: entry.url,
    thumb: entry.thumb || '',
    title: entry.title || '',
    author: entry.author || '',
    ts: Date.now()
  });
  saveHistory(list);
}
function removeFromHistory(url) {
  const list = loadHistory().filter(x => x.url !== url);
  saveHistory(list);
  renderHistory();
}
function clearHistory() {
  vibrate(10);
  try { localStorage.removeItem(HISTORY_KEY); } catch {}
  renderHistory();
  toast('✓ ' + t('historyCleared'), 'info');
}
function renderHistory() {
  const list = loadHistory();
  historyList.innerHTML = '';
  if (!list.length) {
    const empty = document.createElement('div');
    empty.className = 'history-empty';
    empty.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 15"/></svg><div>${t('historyEmpty')}</div>`;
    historyList.appendChild(empty);
    return;
  }
  list.forEach(item => {
    const el = document.createElement('div');
    el.className = 'history-item';

    const img = document.createElement('img');
    img.className = 'history-thumb';
    img.src = item.thumb || '';
    img.alt = '';
    img.loading = 'lazy';
    img.onerror = () => { img.style.visibility = 'hidden'; };
    el.appendChild(img);

    const info = document.createElement('div');
    info.className = 'history-info';
    const author = document.createElement('div');
    author.className = 'history-author';
    author.textContent = '@' + (item.author || 'unknown');
    info.appendChild(author);
    const title = document.createElement('div');
    title.className = 'history-title';
    title.textContent = item.title || '';
    info.appendChild(title);
    const meta = document.createElement('div');
    meta.className = 'history-meta';
    try {
      const d = new Date(item.ts);
      meta.textContent = d.toLocaleDateString() + ' ' + d.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'});
    } catch { meta.textContent = ''; }
    info.appendChild(meta);
    el.appendChild(info);

    const del = document.createElement('button');
    del.className = 'history-del';
    del.setAttribute('aria-label', 'Delete');
    del.innerHTML = ICON_TRASH;
    del.onclick = (e) => { e.stopPropagation(); vibrate(8); removeFromHistory(item.url); };
    el.appendChild(del);

    el.onclick = () => {
      closeHistoryModal();
      urlInput.value = item.url;
      refreshInputState();
      parseVideo();
    };
    historyList.appendChild(el);
  });
}
function openHistoryModal() {
  vibrate(10);
  renderHistory();
  historyModal.classList.add('show');
}
function closeHistoryModal() {
  vibrate(8);
  historyModal.classList.remove('show');
}

// =====================  QR Modal  =====================
function openQrModal() {
  vibrate(10);
  qrModal.classList.add('show');
}
function closeQrModal() {
  vibrate(8);
  qrModal.classList.remove('show');
}
async function downloadQrImage() {
  vibrate(10);
  try {
    const src = qrImage.currentSrc || qrImage.src;
    const resp = await fetch(src, { mode: 'cors' });
    if (!resp.ok) throw new Error('fetch failed');
    const blob = await resp.blob();
    const ext = (blob.type.split('/')[1] || 'png').replace('jpeg', 'jpg');
    const fileName = `kimseng_qr.${ext}`;
    const file = new File([blob], fileName, { type: blob.type });

    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({ files: [file], title: 'Support QR' });
        return;
      } catch (e) {
        if (e.name === 'AbortError') return;
      }
    }

    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 10000);
    toast('✓ ' + t('qrSaved'), 'ok');
  } catch (err) {
    console.error(err);
    try { window.open(qrImage.src, '_blank'); } catch {}
    toast(t('qrSaveFail'), 'err');
  }
}

// =====================  Language  =====================
function applyLang() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    el.setAttribute('placeholder', t(key));
  });
  if (parseBtn.dataset.mode === 'parse') {
    parseBtn.querySelector('#parseBtnText').textContent = t('parse');
  } else if (parseBtn.dataset.mode === 'download') {
    parseBtn.querySelector('#parseBtnText').textContent = t('download');
  }
  langEn.classList.toggle('active', LANG === 'en');
  langKm.classList.toggle('active', LANG === 'km');
}

function setLang(lang) {
  if (lang === LANG) return;
  LANG = lang;
  try { localStorage.setItem('tt-lang', lang); } catch {}
  vibrate(8);
  applyLang();
}

(function initLang() {
  let saved = null;
  try { saved = localStorage.getItem('tt-lang'); } catch {}
  if (!saved) {
    saved = (navigator.language || 'en').toLowerCase().startsWith('km') ? 'km' : 'en';
  }
  LANG = saved;
  applyLang();
})();

// =====================  Theme  =====================
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  themeIcon.innerHTML = theme === 'light'
    ? `<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>`
    : `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>`;
  themeColor.setAttribute('content', theme === 'light' ? '#f6f7fc' : '#05050a');
  try { localStorage.setItem('tt-theme', theme); } catch {}
}
function toggleTheme() {
  vibrate(8);
  const cur = document.documentElement.getAttribute('data-theme') || 'dark';
  applyTheme(cur === 'dark' ? 'light' : 'dark');
}
(function initTheme() {
  let saved = null;
  try { saved = localStorage.getItem('tt-theme'); } catch {}
  if (!saved) saved = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  applyTheme(saved);
})();

// =====================  Input helpers  =====================
function isValidLink(url) {
  return ['tiktok.com', 'vm.tiktok.com', 'vt.tiktok.com'].some(d => url.includes(d));
}

function refreshInputState() {
  const v = urlInput.value.trim();
  clearBtn.classList.toggle('show', v.length > 0);
  urlInput.classList.toggle('valid', isValidLink(v));
}

function clearInput() {
  vibrate(8);
  urlInput.value = '';
  urlInput.dispatchEvent(new Event('input'));
  urlInput.focus();
  toast('✓ ' + t('cleared'), 'info');
}

// =====================  Paste  =====================
async function pasteFromClipboard() {
  vibrate(10);
  try {
    const text = await navigator.clipboard.readText();
    if (text && text.trim()) {
      const urlMatch = text.match(/(https?:\/\/[^\s]*tiktok\.com[^\s]*)/i);
      const extracted = urlMatch ? urlMatch[1] : text.trim();
      urlInput.value = extracted;
      urlInput.dispatchEvent(new Event('input'));
      toast('✓ ' + t('pasteOk'), 'ok');
    } else {
      toast(t('pasteFail') + ' · ' + t('pasteHint'), 'err');
    }
  } catch {
    urlInput.focus();
    toast(t('pasteHint'), 'info');
  }
}

// =====================  Button state helper  =====================
function setParseBtn(icon, text, cls, disabled, handler, mode) {
  parseBtn.innerHTML = icon + `<span id="parseBtnText">${text}</span>`;
  parseBtn.className = 'btn ' + cls;
  parseBtn.disabled = disabled;
  parseBtn.dataset.mode = mode || 'parse';
  if (handler) parseBtn.onclick = handler;
}

function setDlActionsEnabled(enabled) {
  [dlVideoBtn, dlMp3Btn, dlImgBtn].forEach(b => { b.disabled = !enabled; });
}

function resetDlActions() {
  dlActions.style.display = 'none';
  dlVideoBtn.classList.remove('busy');
  dlMp3Btn.classList.remove('busy');
  dlImgBtn.classList.remove('busy');
  downloading = false;
  busyType = null;
  setDlActionsEnabled(true);
  progressEl.classList.remove('show');
  progressBar.style.width = '0%';
}

// =====================  Parse  =====================
async function parseVideo() {
  vibrate(10);
  const rawUrl = urlInput.value.trim();
  if (!rawUrl) { toast(t('emptyLink'), 'err'); return; }

  if (!isValidLink(rawUrl)) { toast(t('invalidLink'), 'err'); return; }

  videoData = null;
  resetDlActions();
  previewEl.classList.remove('show');
  skeleton.classList.add('show');
  setParseBtn(ICON_SEARCH, t('parsing'), 'btn-primary', true, null, 'parse');
  parseBtn.querySelector('#parseBtnText').textContent = t('parsing');

  try {
    const apiUrl = `https://www.tikwm.com/api/?url=${encodeURIComponent(rawUrl)}`;
    const resp = await fetch(apiUrl);
    const json = await resp.json();

    if (json.code !== 0 || !json.data) throw new Error(t('parseFailed'));

    const d = json.data;
    const playUrl = d.play || d.wmplay;
    if (!playUrl) throw new Error(t('noUrl'));

    const base = 'https://www.tikwm.com';
    const musicUrl = d.music || '';
    videoData = {
      url:    playUrl.startsWith('http') ? playUrl : base + playUrl,
      thumb:  d.cover ? (d.cover.startsWith('http') ? d.cover : base + d.cover) : '',
      title:  d.title || '',
      author: d.author?.unique_id || d.author?.nickname || '',
      mp3:    musicUrl ? (musicUrl.startsWith('http') ? musicUrl : base + musicUrl) : '',
      sourceUrl: rawUrl
    };

    thumbEl.src = videoData.thumb;
    renderCaption();
    previewEl.classList.add('show');
    dlActions.style.display = 'grid';
    setDlActionsEnabled(true);

    setParseBtn(ICON_SEARCH, t('parse'), 'btn-primary', false, parseVideo, 'parse');
    parseBtn.querySelector('#parseBtnText').textContent = t('parse');

    vibrate(18);
    toast('✓ ' + t('parseOk'), 'ok');

  } catch (err) {
    console.error(err);
    toast(t('parseFailed'), 'err');
    setParseBtn(ICON_SEARCH, t('parse'), 'btn-primary', false, parseVideo, 'parse');
    parseBtn.querySelector('#parseBtnText').textContent = t('parse');
  } finally {
    skeleton.classList.remove('show');
  }
}

// =====================  Caption  =====================
function renderCaption() {
  captionText.innerHTML = '';
  if (!videoData) return;
  const author = document.createElement('span');
  author.className = 'author';
  author.textContent = '@' + (videoData.author || 'unknown');
  captionText.appendChild(author);
  if (videoData.title) {
    captionText.appendChild(document.createTextNode(' — ' + videoData.title));
  }
}

async function copyCaption() {
  if (!videoData) { toast(t('needParse'), 'err'); return; }
  const text = '@' + (videoData.author || 'unknown')
    + (videoData.title ? ' — ' + videoData.title : '');

  let ok = false;
  try {
    await navigator.clipboard.writeText(text);
    ok = true;
  } catch {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      ok = document.execCommand('copy');
      document.body.removeChild(ta);
    } catch { ok = false; }
  }

  if (ok) {
    vibrate(12);
    toast('✓ ' + t('copyOk'), 'ok');
    copyBtn.classList.add('copied');
    copyIcon.innerHTML = ICON_CHECK;
    setTimeout(() => {
      copyBtn.classList.remove('copied');
      copyIcon.innerHTML = ICON_COPY;
    }, 1400);
  } else {
    toast(t('copyFail'), 'err');
  }
}

// =====================  Shared download pipeline  =====================
async function fetchBlobWithProgress(url, barEl) {
  const resp = await fetch(url);
  if (!resp.ok) throw new Error('http ' + resp.status);
  const total = parseInt(resp.headers.get('Content-Length') || '0', 10);
  if (resp.body && total > 0) {
    const reader = resp.body.getReader();
    const chunks = [];
    let received = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      chunks.push(value);
      received += value.length;
      if (barEl) barEl.style.width = Math.min(100, (received / total) * 100) + '%';
    }
    return new Blob(chunks, { type: resp.headers.get('Content-Type') || '' });
  } else {
    const blob = await resp.blob();
    if (barEl) barEl.style.width = '100%';
    return blob;
  }
}

async function saveBlob(blob, fileName, mime) {
  const file = new File([blob], fileName, { type: mime || blob.type || 'application/octet-stream' });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: fileName });
      return 'shared';
    } catch (shareErr) {
      if (shareErr.name === 'AbortError') return 'cancelled';
    }
  }
  const blobUrl = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = blobUrl;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);
  return 'downloaded';
}

function safeBaseName() {
  const base = (videoData && (videoData.title || videoData.author) || 'tiktok')
    .replace(/[^a-zA-Z0-9\u4e00-\u9fa5]/g, '_').slice(0, 40);
  return base || 'tiktok';
}

// =====================  Download Video  =====================
async function downloadVideo() {
  if (downloading) return;
  if (!videoData || !videoData.url) { toast(t('needParse'), 'err'); return; }

  vibrate(10);
  downloading = true;
  busyType = 'video';
  dlVideoBtn.classList.add('busy');
  setDlActionsEnabled(false);
  progressEl.classList.add('show');
  progressBar.style.width = '0%';

  try {
    const blob = await fetchBlobWithProgress(videoData.url, progressBar);
    const fileName = `tiktok_${safeBaseName()}_${Date.now()}.mp4`;
    const res = await saveBlob(blob, fileName, 'video/mp4');

    if (res === 'shared') {
      toast('✓ ' + t('sharePrompt'), 'ok');
    } else if (res === 'cancelled') {
      toast(t('shareCancel'), 'info');
    } else {
      toast('✓ ' + t('dlStarted'), 'ok');
    }

    if (res !== 'cancelled' && videoData) {
      addToHistory({
        url: videoData.sourceUrl || videoData.url,
        thumb: videoData.thumb,
        title: videoData.title,
        author: videoData.author
      });
    }
  } catch (err) {
    console.error(err);
    toast(t('dlFailed'), 'err');
  } finally {
    resetDlActions();
  }
}

// =====================  Download MP3  =====================
async function downloadMp3() {
  if (downloading) return;
  if (!videoData || !videoData.mp3) {
    toast(t('needParse'), 'err');
    return;
  }
  vibrate(10);
  downloading = true;
  busyType = 'mp3';
  dlMp3Btn.classList.add('busy');
  setDlActionsEnabled(false);
  progressEl.classList.add('show');
  progressBar.style.width = '0%';

  try {
    const blob = await fetchBlobWithProgress(videoData.mp3, progressBar);
    const fileName = `tiktok_${safeBaseName()}_${Date.now()}.mp3`;
    const res = await saveBlob(blob, fileName, 'audio/mpeg');

    if (res === 'shared') {
      toast('✓ ' + t('sharePrompt'), 'ok');
    } else if (res === 'cancelled') {
      toast(t('shareCancel'), 'info');
    } else {
      toast('✓ ' + t('mp3Started'), 'ok');
    }

    if (res !== 'cancelled' && videoData) {
      addToHistory({
        url: videoData.sourceUrl || videoData.url,
        thumb: videoData.thumb,
        title: videoData.title,
        author: videoData.author
      });
    }
  } catch (err) {
    console.error(err);
    toast(t('mp3Failed'), 'err');
  } finally {
    resetDlActions();
  }
}

// =====================  Download Image (cover)  =====================
async function downloadImage() {
  if (downloading) return;
  if (!videoData || !videoData.thumb) {
    toast(t('needParse'), 'err');
    return;
  }
  vibrate(10);
  downloading = true;
  busyType = 'image';
  dlImgBtn.classList.add('busy');
  setDlActionsEnabled(false);
  progressEl.classList.add('show');
  progressBar.style.width = '0%';

  try {
    const blob = await fetchBlobWithProgress(videoData.thumb, progressBar);
    const ext = (blob.type.split('/')[1] || 'jpg').replace('jpeg', 'jpg');
    const fileName = `tiktok_${safeBaseName()}_${Date.now()}.${ext}`;
    const res = await saveBlob(blob, fileName, blob.type || 'image/jpeg');

    if (res === 'shared') {
      toast('✓ ' + t('sharePrompt'), 'ok');
    } else if (res === 'cancelled') {
      toast(t('shareCancel'), 'info');
    } else {
      toast('✓ ' + t('imgStarted'), 'ok');
    }
  } catch (err) {
    console.error(err);
    toast(t('imgFailed'), 'err');
  } finally {
    resetDlActions();
  }
}

// =====================  Share app — copy URL  =====================
async function shareApp() {
  vibrate(12);
  const url = location.href;

  if (navigator.share) {
    try {
      await navigator.share({
        title: 'TikTok Downloader',
        text: 'Free TikTok video downloader — no ads, no tracking, open source',
        url: url
      });
      return;
    } catch (e) {
      if (e && e.name === 'AbortError') {
        // continue to copy
      }
    }
  }

  let copied = false;
  try {
    await navigator.clipboard.writeText(url);
    copied = true;
  } catch {
    try {
      const ta = document.createElement('textarea');
      ta.value = url;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      copied = document.execCommand('copy');
      document.body.removeChild(ta);
    } catch { copied = false; }
  }

  if (copied) {
    toast('✓ ' + t('linkCopied'), 'ok');
  } else {
    toast(t('linkCopyFail'), 'err');
  }
}

// =====================  Input listeners  =====================
urlInput.addEventListener('input', () => {
  refreshInputState();
  if (videoData) {
    videoData = null;
    previewEl.classList.remove('show');
    resetDlActions();
    setParseBtn(ICON_SEARCH, t('parse'), 'btn-primary', false, parseVideo, 'parse');
    parseBtn.querySelector('#parseBtnText').textContent = t('parse');
  }
});

urlInput.addEventListener('focus', () => {
  if (urlInput.value.trim()) {
    setTimeout(() => urlInput.select(), 0);
  }
});

// =====================  Auto-paste on load  =====================
(async function autoPasteOnLoad() {
  try {
    if (!navigator.clipboard || !navigator.clipboard.readText) return;
    const text = await navigator.clipboard.readText();
    if (text && isValidLink(text) && !urlInput.value.trim()) {
      urlInput.value = text.trim();
      refreshInputState();
      urlInput.classList.add('valid');
    }
  } catch { /* ignore */ }
})();

// =====================  PWA  =====================
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js')
      .catch(err => console.log('SW registration failed:', err));
  });
}

let deferredPrompt = null;
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  deferredPrompt = e;
  toast(t('installHint'), 'info');
});
window.installApp = async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
};