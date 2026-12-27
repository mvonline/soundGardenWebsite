function renderWorlds() {
  const tabsEl = document.getElementById('world-tabs');
  tabsEl.innerHTML = '';
  WORLDS.forEach(w => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'world-tab';
    btn.dataset.world = w.id;
    btn.setAttribute('aria-pressed', String(w.id === activeWorldId));
    btn.textContent = w.titles[currentLang] || w.titles.en;
    const icon = new Image(); icon.src = 'assets/' + w.id + '.svg'; icon.alt = ''; btn.prepend(icon);
    btn.addEventListener('click', () => {
      activeWorldId = w.id;
      renderWorlds();
      tabsEl.querySelector('[aria-pressed=true]').focus({preventScroll:true});
    });
    tabsEl.appendChild(btn);
  });

  const world = WORLDS.find(w => w.id === activeWorldId) || WORLDS[0];
  const freeGame = world.games.find(g => g.id === world.free) || world.games[0];
  const c = COPY[currentLang];

  document.getElementById('world-title').textContent = world.titles[currentLang] || world.titles.en;
  document.getElementById('world-desc').textContent = world.descs[currentLang] || world.descs.en;
  document.getElementById('world-free-note').textContent =
    c.freeBadgePrefix + ' ' + (freeGame[currentLang] || freeGame.en);

  const listEl = document.getElementById('world-games');
  listEl.innerHTML = '';
  world.games.forEach(g => {
    const li = document.createElement('li');
    li.textContent = g[currentLang] || g.en;
    if (g.id === world.free) li.className = 'is-free';
    listEl.appendChild(li);
  });
}

function syncStoreButtons() {
  const c = COPY[currentLang];
  document.querySelectorAll('[data-store]').forEach(el => {
    const key = el.getAttribute('data-store');
    const url = (STORE_LINKS[key] || '').trim();
    const sub = el.querySelector('[data-store-sub]');
    if (url) {
      el.setAttribute('href', url);
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
      if (sub) {
        sub.textContent = key === 'appStore' ? c.storeDownloadIos : c.storeDownloadAndroid;
      }
    } else {
      el.setAttribute('href', '#store-coming-soon');
      el.removeAttribute('target');
      el.removeAttribute('rel');
      if (sub) sub.textContent = c.storeComingSoon;
    }
  });
}

const defaultTitle = document.title;
const metaDescEl = document.querySelector('meta[name="description"]');
const defaultDesc = metaDescEl ? metaDescEl.getAttribute('content') : '';
const canonicalEl = document.querySelector('link[rel="canonical"]');
function localizeControls(lang, c) {
  document.title = c.pageTitle || defaultTitle;
  if (metaDescEl) metaDescEl.setAttribute('content', c.heroLead || defaultDesc);
  if (canonicalEl) {
    canonicalEl.setAttribute('href', lang === 'en' ? 'https://soundgarden.vafa.one/' : 'https://soundgarden.vafa.one/?lang=' + lang);
  }
  document.querySelector('select').setAttribute('aria-label', c.languageLabel || 'Language');
  document.getElementById('world-tabs').setAttribute('aria-label', c.worldsHeading);
  document.querySelectorAll('[data-alt]').forEach(img => {
    img.dataset.originalAlt ??= img.alt;
    img.alt = c[img.dataset.alt] || img.dataset.originalAlt;
  });
  document.querySelectorAll('[data-store]').forEach(button => {
    const ios = button.dataset.store === 'appStore';
    button.querySelector('.store-btn-name').textContent = ios
      ? c.appStore || 'App Store' : c.googlePlay || 'Google Play';
  });
  document.querySelectorAll('[data-note]').forEach((key, index) => {
    const note = key.dataset.note.toUpperCase();
    const label = c.notes?.[index];
    key.querySelector('span').textContent = label || note[0];
    key.setAttribute('aria-label', label ? label + ' ' + (index === 7 ? '۵' : '۴') : note);
  });
  const suffix = lang === 'fa' ? '-fa.html' : '.html';
  document.querySelector('[data-i18n="footerPrivacy"]').href = 'privacy' + suffix;
  document.querySelector('[data-i18n="footerTerms"]').href = 'terms' + suffix;
}

function applyLanguage(lang) {
  if (!COPY[lang]) lang = 'en';
  currentLang = lang;
  const c = COPY[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = c.dir;

  document.querySelector('select').value = lang;
  localizeControls(lang, c);

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (c[key] !== undefined) {
      if (key.startsWith('trust')) {
        el.innerHTML = c[key];
      } else {
        el.textContent = c[key];
      }
    }
  });

  document.getElementById('store-status-hero').textContent = '';
  document.getElementById('store-status-closing').textContent = '';
  syncStoreButtons();
  renderWorlds();
  try { localStorage.setItem('sg_landing_lang', lang); } catch (_) {}
}

document.querySelector('select').onchange = e => {
  applyLanguage(e.target.value);
  const url = new URL(location.href);
  url.searchParams.set('lang', currentLang);
  if (url.protocol !== 'file:') history.replaceState(null, '', url);
};

document.querySelectorAll('[data-store]').forEach(btn => {
  btn.addEventListener('click', e => {
    const key = btn.getAttribute('data-store');
    if (!(STORE_LINKS[key] || '').trim()) {
      e.preventDefault();
      const msg = COPY[currentLang].storePendingNotice;
      const heroStatus = document.getElementById('store-status-hero');
      const closingStatus = document.getElementById('store-status-closing');
      if (btn.closest('.hero')) {
        heroStatus.textContent = msg;
      } else {
        closingStatus.textContent = msg;
      }
    }
  });
});

// Prefer a supported ?lang over the saved preference
const queryLang = new URLSearchParams(location.search).get('lang');
let savedLang = null;
try { savedLang = localStorage.getItem('sg_landing_lang'); } catch (_) {}
applyLanguage(Object.hasOwn(COPY,queryLang) ? queryLang : Object.hasOwn(COPY,savedLang) ? savedLang : 'en');

const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let lastNote;
document.querySelectorAll('[data-note]').forEach(key => {
  const note = new Audio('assets/note_' + key.dataset.note + '.wav');
  note.preload = 'none';
  note.volume = .35;
  function playNote() {
    const flower = key.querySelector('svg');
    flower.getAnimations().forEach(a => a.cancel());
    flower.animate(reduced.matches ? [{scale:1},{scale:1.04},{scale:1}] :
      [{translate:'0 0'}, {translate:'0 -16px',rotate:'-12deg'}, {translate:'0 0'}], {duration:420});
    lastNote?.pause();
    lastNote = note;
    note.currentTime = 0;
    return note.play();
  }

  let playedOnHover = false;
  key.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'mouse') return;
    playedOnHover = true;
    // A fresh tab may block audio until the first user activation.
    playNote().catch(() => { playedOnHover = false; });
  });
  key.addEventListener('pointerleave', () => { playedOnHover = false; });
  key.addEventListener('click', event => {
    if (playedOnHover && event.detail && event.pointerType !== 'touch') return;
    playNote().catch(() => {});
  });
});
const scene = document.querySelector('#scene');
const preview = document.querySelector('#preview');
let stopTimer;
function showPreview(playing) {
  clearTimeout(stopTimer);
  scene.src = playing ? 'assets/meadow-v4.gif' : 'assets/miloblue.png';
  preview.dataset.i18n = playing ? 'stop' : 'preview';
  preview.textContent = COPY[currentLang][preview.dataset.i18n];
  if (playing) stopTimer = setTimeout(() => showPreview(false),9000);
}
preview.onclick = () => showPreview(preview.dataset.i18n === 'preview');
