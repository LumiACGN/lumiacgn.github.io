interface SearchItem {
  group: string;
  title: string;
  subtitle?: string;
  keywords?: string;
  body?: string;
  href?: string;
  external?: boolean;
  run?: () => void;
}

const dialog = document.getElementById('cmdk') as HTMLDialogElement | null;
const input = document.getElementById('cmdk-input') as HTMLInputElement | null;
const resultsEl = document.getElementById('cmdk-results');
const openBtn = document.getElementById('cmdk-open-btn');

let items: SearchItem[] | null = null;
let filtered: SearchItem[] = [];
let activeTokens: string[] = [];
let selectedIndex = 0;
let lastTrigger: HTMLElement | null = null;

const actions: SearchItem[] = [
  {
    group: '快捷操作',
    title: '切换主题：墨夜樱 / 素笺樱',
    subtitle: 'Theme (T)',
    keywords: 'theme dark light 主题 暗色 浅色 墨夜樱 素笺樱',
    run: () => window.dispatchEvent(new CustomEvent('lumi:toggle-theme')),
  },
  {
    group: '快捷操作',
    title: '复制当前页面链接',
    subtitle: 'Copy URL',
    keywords: 'copy url link 复制 链接 分享',
    run: async () => {
      try {
        await navigator.clipboard.writeText(window.location.href);
        window.dispatchEvent(new CustomEvent('lumi:toast', { detail: { message: '已复制当前页链接 ✓' } }));
      } catch {
        window.dispatchEvent(new CustomEvent('lumi:toast', { detail: { message: '复制失败' } }));
      }
    },
  },
  {
    group: '快捷操作',
    title: '前往 GitHub · LumiACGN',
    subtitle: 'External',
    keywords: 'github repo code 仓库',
    href: 'https://github.com/LumiACGN',
    external: true,
  },
  {
    group: '快捷操作',
    title: '订阅 RSS Feed',
    subtitle: '/rss.xml',
    keywords: 'rss feed 订阅 xml',
    href: '/rss.xml',
  },
];

async function loadIndex(): Promise<SearchItem[]> {
  if (items) return items;
  try {
    const res = await fetch('/search-index.json');
    const data = (await res.json()) as SearchItem[];
    items = [...data, ...actions];
  } catch {
    items = [...actions];
  }
  return items;
}

function escapeHtml(s: string): string {
  return String(s).replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] ?? c)
  );
}

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function highlight(text: string, tokens: string[]): string {
  const escaped = escapeHtml(text);
  if (tokens.length === 0) return escaped;
  const pattern = tokens
    .map((t) => escapeRegex(escapeHtml(t)))
    .filter(Boolean)
    .sort((a, b) => b.length - a.length)
    .join('|');
  if (!pattern) return escaped;
  return escaped.replace(new RegExp(`(${pattern})`, 'gi'), '<mark>$1</mark>');
}

function syncActiveDescendant() {
  if (!input || !resultsEl) return;
  if (filtered.length === 0) {
    input.removeAttribute('aria-activedescendant');
    return;
  }
  const activeId = `cmdk-opt-${selectedIndex}`;
  input.setAttribute('aria-activedescendant', activeId);
  resultsEl.querySelectorAll('[role="option"]').forEach((el) => {
    const isSel = el.id === activeId;
    el.classList.toggle('is-selected', isSel);
    el.setAttribute('aria-selected', String(isSel));
    if (isSel) {
      el.scrollIntoView({ block: 'nearest' });
    }
  });
}

function renderList() {
  if (!resultsEl) return;
  if (filtered.length === 0) {
    resultsEl.innerHTML =
      '<div class="cmdk-empty">未找到匹配条目，试试「niri」、「Python」或「CSS」。</div>';
    syncActiveDescendant();
    return;
  }

  const groups = new Map<string, Array<{ item: SearchItem; idx: number }>>();
  filtered.forEach((item, idx) => {
    const g = item.group || '结果';
    const list = groups.get(g) ?? [];
    list.push({ item, idx });
    groups.set(g, list);
  });

  let html = '';
  for (const [groupName, groupItems] of groups.entries()) {
    html += `<div class="cmdk-group-label" role="presentation">${escapeHtml(groupName)}</div>`;
    for (const { item, idx } of groupItems) {
      const activeClass = idx === selectedIndex ? ' is-selected' : '';
      html += `<div id="cmdk-opt-${idx}" class="cmdk-item${activeClass}" role="option" aria-selected="${idx === selectedIndex}" data-cmdk-idx="${idx}">
        <span class="cmdk-item-title">${highlight(item.title, activeTokens)}</span>
        <span class="cmdk-item-sub">${highlight(item.subtitle || '', activeTokens)}</span>
      </div>`;
    }
  }
  resultsEl.innerHTML = html;
  syncActiveDescendant();
}

function updateFilter(query: string) {
  const tokens = query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);
  activeTokens = tokens;

  const pool = items ?? [];
  if (tokens.length === 0) {
    filtered = pool.slice(0, 14);
  } else {
    const scored: Array<{ item: SearchItem; score: number }> = [];
    for (const it of pool) {
      const titleLower = it.title.toLowerCase();
      const hay = `${it.title} ${it.subtitle || ''} ${it.keywords || ''} ${it.group || ''} ${it.body || ''}`.toLowerCase();
      if (!tokens.every((t) => hay.includes(t))) continue;
      let score = 0;
      for (const t of tokens) {
        if (titleLower.includes(t)) score += 10;
      }
      scored.push({ item: it, score });
    }
    scored.sort((a, b) => b.score - a.score);
    filtered = scored.map((s) => s.item);
  }

  selectedIndex = 0;
  renderList();
}

function closeDialog() {
  if (!dialog?.open) return;
  dialog.close();
}

function execute(item?: SearchItem) {
  if (!item) return;
  closeDialog();
  if (typeof item.run === 'function') {
    item.run();
  } else if (item.href) {
    if (item.external) {
      window.open(item.href, '_blank', 'noopener,noreferrer');
    } else {
      window.location.href = item.href;
    }
  }
}

async function openDialog(prefill = '') {
  if (!dialog || !input) return;
  if (!dialog.open) {
    lastTrigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    dialog.showModal();
  }
  input.value = prefill;
  input.focus();
  await loadIndex();
  updateFilter(input.value);
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName.toLowerCase();
  return tag === 'input' || tag === 'textarea' || tag === 'select' || target.isContentEditable;
}

openBtn?.addEventListener('click', () => {
  void openDialog('');
});

dialog?.addEventListener('click', (e) => {
  if (e.target === dialog) {
    closeDialog();
  }
});

dialog?.addEventListener('close', () => {
  if (lastTrigger && document.contains(lastTrigger)) {
    lastTrigger.focus();
  }
  lastTrigger = null;
});

resultsEl?.addEventListener('click', (e) => {
  const el = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-cmdk-idx]');
  if (!el) return;
  const idx = Number(el.getAttribute('data-cmdk-idx'));
  execute(filtered[idx]);
});

input?.addEventListener('input', () => {
  updateFilter(input.value);
});

input?.addEventListener('keydown', (e) => {
  if (e.isComposing || e.keyCode === 229) return;
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    if (filtered.length > 0) {
      selectedIndex = (selectedIndex + 1) % filtered.length;
      syncActiveDescendant();
    }
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    if (filtered.length > 0) {
      selectedIndex = (selectedIndex - 1 + filtered.length) % filtered.length;
      syncActiveDescendant();
    }
  } else if (e.key === 'Enter') {
    e.preventDefault();
    execute(filtered[selectedIndex]);
  }
});

window.addEventListener('lumi:cmdk-open', (e) => {
  const detail = (e as CustomEvent<{ query?: string }>).detail;
  void openDialog(detail?.query ?? '');
});

document.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (dialog?.open) closeDialog();
    else void openDialog('');
    return;
  }
  if (e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey) {
    if (e.isComposing || e.keyCode === 229) return;
    if (dialog?.open || isEditableTarget(e.target)) return;
    e.preventDefault();
    void openDialog('');
  }
});
