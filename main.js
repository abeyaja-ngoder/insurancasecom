import { GUIDES } from './guides.js';
import { EN } from './i18n-fallback.js';

// Use the platform i18n service when available (miniapps.ai preview);
// otherwise fall back to the built-in English dictionary (static deploy, e.g. Vercel).
function translate(key, values) {
  const service = window.miniappI18n;
  if (service && typeof service.t === 'function') {
    const translated = service.t(key, values);
    if (translated && translated !== key) return translated;
  }
  let text = Object.prototype.hasOwnProperty.call(EN, key) ? EN[key] : key;
  if (values) {
    for (const [name, value] of Object.entries(values)) {
      text = text.split(`{${name}}`).join(String(value));
    }
  }
  return text;
}

const t = translate;

const els = {};
const state = { activeGuide: null, activeCategory: 'all', featuredIndex: 0 };

const TOPICS = [
  { key: 'basics', label: 'guides_filter_basics', color: '#16a34a' },
  { key: 'health', label: 'guides_filter_health', color: '#3b82f6' },
  { key: 'life', label: 'guides_filter_life', color: '#8b5cf6' },
  { key: 'auto', label: 'guides_filter_auto', color: '#ef4444' },
  { key: 'home', label: 'guides_filter_home', color: '#f59e0b' },
  { key: 'travel', label: 'guides_filter_travel', color: '#14b8a6' },
  { key: 'claims', label: 'guides_filter_claims', color: '#ec4899' }
];

function collectElements() {
  [
    'nav-home', 'nav-guides', 'nav-about', 'nav-contact',
    'tab-home', 'tab-guides', 'tab-guide-detail', 'tab-about', 'tab-contact', 'tab-privacy', 'tab-terms',
    'menuToggle', 'topbarNav', 'searchToggle',
    'featuredMedia', 'featuredLetter', 'featuredTitle', 'featuredSummary', 'featuredMeta', 'featuredPrev', 'featuredNext',
    'seeAllGuides', 'featuredGrid', 'topicGrid',
    'newsletterForm', 'newsletterEmail', 'newsletterStatus',
    'guidesGrid', 'guidesEmpty', 'guidesSearchInput',
    'guideDetailTitle', 'guideMeta', 'guideBody', 'guideStats', 'guideLede', 'guideBackButton', 'breadcrumbGuides', 'breadcrumbCurrent',
    'contactForm', 'contactName', 'contactEmail', 'contactMessage', 'contactError', 'contactStatus',
    'footerPrivacyButton', 'footerTermsButton', 'footerContactButton',
    'popularList', 'sidebarTopics'
  ].forEach((id) => { els[id] = document.getElementById(id); });
}

function closeMenu() {
  if (!els.topbarNav) return;
  els.topbarNav.classList.remove('is-open');
  if (els.menuToggle) els.menuToggle.setAttribute('aria-expanded', 'false');
}

function toggleMenu() {
  if (!els.topbarNav) return;
  const open = els.topbarNav.classList.toggle('is-open');
  if (els.menuToggle) els.menuToggle.setAttribute('aria-expanded', String(open));
}

function setTab(name) {
  const tabs = ['home', 'guides', 'guide-detail', 'about', 'contact', 'privacy', 'terms'];
  for (const tab of tabs) {
    const panel = els[`tab-${tab}`];
    if (panel) panel.hidden = tab !== name;
  }
  const active = name === 'guide-detail' ? 'guides' : (name === 'privacy' || name === 'terms' ? 'about' : name);
  for (const id of ['nav-home', 'nav-guides', 'nav-about', 'nav-contact']) {
    const el = els[id];
    if (!el) continue;
    const isActive = id === `nav-${active}`;
    el.classList.toggle('is-active', isActive);
    el.setAttribute('aria-selected', String(isActive));
  }
  closeMenu();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goToCategory(category) {
  state.activeCategory = category;
  syncFilterButtons();
  renderGuides(els.guidesSearchInput?.value || '');
  setTab('guides');
}

/* ---------- Featured carousel ---------- */
function renderFeatured() {
  const featured = GUIDES.slice(0, 3);
  const guide = featured[state.featuredIndex % featured.length];
  if (!guide || !els.featuredTitle) return;

  els.featuredTitle.textContent = guide.title;
  if (els.featuredSummary) els.featuredSummary.textContent = guide.summary || '';
  if (els.featuredLetter) els.featuredLetter.textContent = (guide.title || 'G').charAt(0).toUpperCase();
  const categoryLabel = guide.category ? t(`guides_filter_${guide.category}`) : '';
  if (els.featuredMeta) {
    els.featuredMeta.textContent = [categoryLabel, guide.readTime].filter(Boolean).join(' · ');
  }
}

function nextFeatured() {
  const count = Math.min(3, GUIDES.length);
  state.featuredIndex = (state.featuredIndex + 1) % count;
  renderFeatured();
}

function prevFeatured() {
  const count = Math.min(3, GUIDES.length);
  state.featuredIndex = (state.featuredIndex - 1 + count) % count;
  renderFeatured();
}

/* ---------- Topic grid ---------- */
function renderTopics() {
  const grid = els.topicGrid;
  if (!grid) return;
  grid.innerHTML = '';
  for (const topic of TOPICS.slice(0, 6)) {
    const count = GUIDES.filter((g) => g.category === topic.key).length;
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'topic-card';
    card.setAttribute('aria-label', t('home_topic_aria', { topic: t(topic.label), count }));

    const letter = document.createElement('span');
    letter.className = 'topic-letter';
    letter.style.backgroundColor = topic.color;
    letter.textContent = t(topic.label).slice(0, 2);

    const title = document.createElement('span');
    title.className = 'topic-card-title';
    title.textContent = t(topic.label);

    const countEl = document.createElement('span');
    countEl.className = 'topic-card-count';
    countEl.textContent = t('home_topic_count', { count });

    card.append(letter, title, countEl);
    card.addEventListener('click', () => goToCategory(topic.key));
    grid.appendChild(card);
  }
}

/* ---------- Guide cards ---------- */
function createGuideCard(guide) {
  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'guide-card';
  card.setAttribute('aria-label', t('guides_open_aria', { title: guide.title }));

  const icon = document.createElement('span');
  icon.className = 'guide-icon';
  icon.textContent = (guide.title || 'G').charAt(0).toUpperCase();

  const body = document.createElement('span');
  body.className = 'guide-card-body';

  const badge = document.createElement('span');
  badge.className = 'guide-badge';
  badge.textContent = t(`guides_filter_${guide.category}`);

  const title = document.createElement('span');
  title.className = 'guide-card-title';
  title.textContent = guide.title;

  const summary = document.createElement('span');
  summary.className = 'guide-card-summary';
  summary.textContent = guide.summary;

  const meta = document.createElement('span');
  meta.className = 'guide-card-meta';
  meta.textContent = guide.readTime;

  body.append(badge, title, summary, meta);
  card.append(icon, body);
  card.addEventListener('click', () => openGuide(guide.id));
  return card;
}

function renderFeaturedGrid() {
  const grid = els.featuredGrid;
  if (!grid) return;
  grid.innerHTML = '';
  for (const guide of GUIDES.slice(0, 4)) {
    grid.appendChild(createGuideCard(guide));
  }
}

function renderGuides(filter = '') {
  const grid = els.guidesGrid;
  const empty = els.guidesEmpty;
  if (!grid) return;
  grid.innerHTML = '';
  const q = filter.trim().toLowerCase();
  const category = state.activeCategory;
  const filtered = GUIDES.filter((g) => {
    const matchesCategory = category === 'all' || g.category === category;
    const matchesQuery = !q || (g.title + ' ' + g.summary).toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });
  for (const guide of filtered) {
    grid.appendChild(createGuideCard(guide));
  }
  if (empty) empty.hidden = filtered.length > 0;
}

function syncFilterButtons() {
  document.querySelectorAll('.guides-filter').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.category === state.activeCategory);
  });
}

/* ---------- Sidebar ---------- */
function renderPopular() {
  const list = els.popularList;
  if (!list) return;
  list.innerHTML = '';
  for (const guide of GUIDES.slice(0, 5)) {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'popular-link';
    btn.setAttribute('aria-label', t('guides_open_aria', { title: guide.title }));
    const title = document.createElement('span');
    title.className = 'popular-title';
    title.textContent = guide.title;
    btn.appendChild(title);
    btn.addEventListener('click', () => openGuide(guide.id));
    li.appendChild(btn);
    list.appendChild(li);
  }
}

function renderSidebarTopics() {
  const wrap = els.sidebarTopics;
  if (!wrap) return;
  wrap.innerHTML = '';
  for (const topic of TOPICS) {
    const count = GUIDES.filter((g) => g.category === topic.key).length;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'side-topic';
    btn.setAttribute('aria-label', t('home_topic_aria', { topic: t(topic.label), count }));
    btn.textContent = `${t(topic.label)} (${count})`;
    btn.addEventListener('click', () => goToCategory(topic.key));
    wrap.appendChild(btn);
  }
}

/* ---------- Guide detail ---------- */
function openGuide(id) {
  const guide = GUIDES.find((g) => g.id === id);
  if (!guide) return;
  state.activeGuide = guide;

  els.guideDetailTitle.textContent = guide.title;
  if (els.breadcrumbCurrent) els.breadcrumbCurrent.textContent = guide.title;
  if (els.guideLede) els.guideLede.textContent = guide.lede || '';
  const metaParts = [guide.readTime];
  if (guide.category) metaParts.push(t(`guides_filter_${guide.category}`));
  if (guide.published) metaParts.push(t('guides_published', { date: guide.published }));
  if (guide.updated) metaParts.push(t('guides_updated', { date: guide.updated }));
  if (els.guideMeta) els.guideMeta.textContent = metaParts.join(' · ');

  const statsEl = els.guideStats;
  if (statsEl) {
    statsEl.innerHTML = '';
    if (Array.isArray(guide.stats) && guide.stats.length) {
      for (const s of guide.stats) {
        const cell = document.createElement('div');
        cell.className = 'guide-stat-cell';
        const label = document.createElement('span');
        label.className = 'guide-stat-label';
        label.textContent = s.label;
        const value = document.createElement('span');
        value.className = 'guide-stat-value';
        value.textContent = s.value;
        cell.append(label, value);
        statsEl.appendChild(cell);
      }
      statsEl.hidden = false;
    } else {
      statsEl.hidden = true;
    }
  }

  const body = els.guideBody;
  body.innerHTML = '';
  if (guide.sourceUrl) {
    const source = document.createElement('p');
    source.className = 'guide-source';
    const sourceLabel = document.createElement('span');
    sourceLabel.textContent = t('guides_source_label') + ' ';
    const sourceLink = document.createElement('a');
    sourceLink.href = guide.sourceUrl;
    sourceLink.target = '_blank';
    sourceLink.rel = 'noopener noreferrer';
    sourceLink.textContent = guide.source;
    source.append(sourceLabel, sourceLink);
    body.appendChild(source);
  }
  for (const section of guide.sections) {
    const h2 = document.createElement('h2');
    h2.textContent = section.heading;
    const p = document.createElement('p');
    p.textContent = section.body;
    body.append(h2, p);
  }
  if (Array.isArray(guide.faq) && guide.faq.length) {
    const faqHeading = document.createElement('h2');
    faqHeading.textContent = t('guides_faq_heading');
    body.appendChild(faqHeading);
    for (const item of guide.faq) {
      const faqItem = document.createElement('div');
      faqItem.className = 'guide-faq-item';
      const q = document.createElement('p');
      q.className = 'guide-faq-q';
      q.textContent = item.q;
      const a = document.createElement('p');
      a.className = 'guide-faq-a';
      a.textContent = item.a;
      faqItem.append(q, a);
      body.appendChild(faqItem);
    }
  }

  setTab('guide-detail');
}

/* ---------- Events ---------- */
function wireEvents() {
  els.menuToggle?.addEventListener('click', toggleMenu);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });

  els['nav-home']?.addEventListener('click', () => setTab('home'));
  els['nav-guides']?.addEventListener('click', () => setTab('guides'));
  els['nav-about']?.addEventListener('click', () => setTab('about'));
  els['nav-contact']?.addEventListener('click', () => setTab('contact'));

  document.querySelectorAll('[data-category-link]').forEach((btn) => {
    btn.addEventListener('click', () => goToCategory(btn.dataset.categoryLink || 'all'));
  });

  els.searchToggle?.addEventListener('click', () => {
    setTab('guides');
    window.setTimeout(() => els.guidesSearchInput?.focus(), 250);
  });

  els.featuredPrev?.addEventListener('click', prevFeatured);
  els.featuredNext?.addEventListener('click', nextFeatured);
  els.seeAllGuides?.addEventListener('click', () => setTab('guides'));

  els.guideBackButton?.addEventListener('click', () => setTab('guides'));
  els.breadcrumbGuides?.addEventListener('click', () => setTab('guides'));

  if (els.guidesSearchInput) {
    els.guidesSearchInput.addEventListener('input', (e) => renderGuides(e.target.value));
  }
  document.querySelectorAll('.guides-filter').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeCategory = btn.dataset.category || 'all';
      syncFilterButtons();
      renderGuides(els.guidesSearchInput?.value || '');
    });
  });

  els.footerPrivacyButton?.addEventListener('click', () => setTab('privacy'));
  els.footerTermsButton?.addEventListener('click', () => setTab('terms'));
  els.footerContactButton?.addEventListener('click', () => setTab('contact'));

  els.contactForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = els.contactName.value.trim();
    const email = els.contactEmail.value.trim();
    const message = els.contactMessage.value.trim();
    els.contactError.hidden = true;
    els.contactStatus.hidden = true;
    if (!name) { els.contactError.textContent = t('contact_error_name'); els.contactError.hidden = false; return; }
    if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { els.contactError.textContent = t('contact_error_email'); els.contactError.hidden = false; return; }
    if (!message) { els.contactError.textContent = t('contact_error_message'); els.contactError.hidden = false; return; }
    const mailto = `mailto:insurancecase@gmail.com?subject=${encodeURIComponent(`[InsuranceCase] ${name}`)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
    window.location.href = mailto;
    els.contactStatus.textContent = t('contact_success');
    els.contactStatus.hidden = false;
    els.contactForm.reset();
    window.clearTimeout(els.contactStatus._timer);
    els.contactStatus._timer = window.setTimeout(() => { els.contactStatus.hidden = true; }, 5000);
  });

  els.newsletterForm?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const email = els.newsletterEmail.value.trim();
    els.newsletterStatus.hidden = true;
    if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      els.newsletterStatus.textContent = t('newsletter_error');
      els.newsletterStatus.hidden = false;
      els.newsletterStatus.className = 'newsletter-status error';
      return;
    }
    try {
      await window.miniappsAI?.storage?.setItem('newsletter-email', email);
      els.newsletterStatus.textContent = t('newsletter_success');
      els.newsletterStatus.hidden = false;
      els.newsletterStatus.className = 'newsletter-status success';
      els.newsletterForm.reset();
    } catch (error) {
      els.newsletterStatus.textContent = t('newsletter_error');
      els.newsletterStatus.hidden = false;
      els.newsletterStatus.className = 'newsletter-status error';
    }
  });
}

async function init() {
  collectElements();
  wireEvents();
  renderFeatured();
  renderTopics();
  renderFeaturedGrid();
  renderPopular();
  renderSidebarTopics();
  renderGuides();
}

init();
