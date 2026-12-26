// 统一处理 /posts/、/notes/、/projects/ 的筛选与 URL 查询参数同步

function initUrlState() {
  return new URLSearchParams(window.location.search);
}

function writeUrlState(params: { cat?: string; tag?: string; q?: string }) {
  const url = new URL(window.location.href);
  for (const [k, v] of Object.entries(params)) {
    if (v && v !== '全部') url.searchParams.set(k, v);
    else url.searchParams.delete(k);
  }
  history.replaceState(null, '', url.pathname + url.search + url.hash);
}

function initPostsFilter() {
  const list = document.getElementById('archive-list');
  if (!list) return;

  const items = Array.from(list.querySelectorAll<HTMLElement>('[data-post-item]'));
  const catButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-cat-filter]'));
  const tagButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-tag-filter]'));
  const searchInput = document.getElementById('archive-search') as HTMLInputElement | null;
  const countEl = document.getElementById('archive-count');
  const emptyEl = document.getElementById('archive-empty');

  const sp = initUrlState();
  let activeCat = sp.get('cat') || '全部';
  let activeTag = sp.get('tag') || '';
  if (searchInput && sp.has('q')) searchInput.value = sp.get('q') || '';

  function syncButtons() {
    catButtons.forEach((b) => {
      const on = (b.getAttribute('data-cat-filter') || '全部') === activeCat;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    tagButtons.forEach((b) => {
      const val = b.getAttribute('data-tag-filter') || '';
      const slug = b.getAttribute('data-tag-slug') || '';
      const on = (!activeTag && !val) || (Boolean(activeTag) && (val === activeTag || slug === activeTag));
      b.classList.toggle('chip-sakura', on);
      b.setAttribute('aria-pressed', String(on));
    });
  }

  function applyFilter(updateUrl = true) {
    const q = (searchInput?.value || '').trim().toLowerCase();
    let shown = 0;

    items.forEach((el) => {
      const cat = el.getAttribute('data-category') || '';
      const tags = (el.getAttribute('data-tags') || '').split(',').filter(Boolean);
      const hay = el.getAttribute('data-search') || '';

      const matchCat = activeCat === '全部' || cat === activeCat;
      const matchTag =
        !activeTag ||
        tags.some((t) => t === activeTag || t.trim().toLowerCase().replace(/\s+/g, '-') === activeTag.toLowerCase());
      const matchQ = !q || hay.includes(q);
      const visible = matchCat && matchTag && matchQ;

      el.hidden = !visible;
      if (visible) shown += 1;
    });

    if (countEl) countEl.textContent = `显示 ${shown} / ${items.length} 篇`;
    if (emptyEl) emptyEl.hidden = shown > 0;
    if (updateUrl) writeUrlState({ cat: activeCat, tag: activeTag, q: searchInput?.value.trim() });
  }

  catButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCat = btn.getAttribute('data-cat-filter') || '全部';
      syncButtons();
      applyFilter();
    });
  });

  tagButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTag = btn.getAttribute('data-tag-slug') || btn.getAttribute('data-tag-filter') || '';
      syncButtons();
      applyFilter();
    });
  });

  searchInput?.addEventListener('input', () => applyFilter());

  syncButtons();
  applyFilter(false);
}

function initNotesFilter() {
  const grid = document.getElementById('notes-grid');
  if (!grid) return;

  const cards = Array.from(grid.querySelectorAll<HTMLElement>('[data-note-card]'));
  const catBtns = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-note-cat]'));
  const searchInput = document.getElementById('note-search') as HTMLInputElement | null;
  const countEl = document.getElementById('notes-count');
  const emptyEl = document.getElementById('notes-empty');

  const sp = initUrlState();
  let activeCat = sp.get('cat') || '全部';
  if (searchInput && sp.has('q')) searchInput.value = sp.get('q') || '';

  function syncButtons() {
    catBtns.forEach((b) => {
      const on = (b.getAttribute('data-note-cat') || '全部') === activeCat;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
  }

  function applyFilter(updateUrl = true) {
    const q = (searchInput?.value || '').trim().toLowerCase();
    let shown = 0;

    cards.forEach((card) => {
      const matchCat = activeCat === '全部' || card.getAttribute('data-category') === activeCat;
      const matchQ = !q || (card.getAttribute('data-search') || '').includes(q);
      const visible = matchCat && matchQ;
      card.hidden = !visible;
      if (visible) shown += 1;
    });

    if (countEl) countEl.textContent = `显示 ${shown} / ${cards.length} 条`;
    if (emptyEl) emptyEl.hidden = shown > 0;
    if (updateUrl) writeUrlState({ cat: activeCat, q: searchInput?.value.trim() });
  }

  catBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCat = btn.getAttribute('data-note-cat') || '全部';
      syncButtons();
      applyFilter();
    });
  });

  searchInput?.addEventListener('input', () => applyFilter());

  syncButtons();
  applyFilter(false);
}

function initProjectsFilter() {
  const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-proj-filter]'));
  if (buttons.length === 0) return;

  const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-proj-card]'));
  const countEl = document.getElementById('proj-count');
  const emptyEl = document.getElementById('proj-empty');

  const sp = initUrlState();
  let activeCat = sp.get('cat') || '全部';

  function applyFilter(updateUrl = true) {
    buttons.forEach((b) => {
      const on = (b.getAttribute('data-proj-filter') || '全部') === activeCat;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    let shown = 0;
    cards.forEach((card) => {
      const match = activeCat === '全部' || card.getAttribute('data-category') === activeCat;
      card.hidden = !match;
      if (match) shown += 1;
    });
    if (countEl) countEl.textContent = `显示 ${shown} / ${cards.length} 项`;
    if (emptyEl) emptyEl.hidden = shown > 0;
    if (updateUrl) writeUrlState({ cat: activeCat });
  }

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCat = btn.getAttribute('data-proj-filter') || '全部';
      applyFilter();
    });
  });

  applyFilter(false);
}

initPostsFilter();
initNotesFilter();
initProjectsFilter();
