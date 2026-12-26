const THEME_COLORS = {
  dark: '#15141f',
  light: '#faf0f6',
} as const;

function syncThemeMeta(theme: 'dark' | 'light') {
  const meta = document.getElementById('meta-theme-color') as HTMLMetaElement | null;
  if (meta) {
    meta.content = THEME_COLORS[theme];
  }
}

function applyTheme(theme: 'dark' | 'light', persist: boolean) {
  document.documentElement.dataset.theme = theme;
  syncThemeMeta(theme);
  if (persist) {
    try {
      localStorage.setItem('lumi-theme', theme);
    } catch {
      // ignore storage errors
    }
  }
}

function toggleTheme() {
  const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  applyTheme(next, true);
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName.toLowerCase();
  return tag === 'input' || tag === 'textarea' || tag === 'select' || target.isContentEditable;
}

const themeBtn = document.getElementById('theme-toggle-btn');
themeBtn?.addEventListener('click', toggleTheme);

window.addEventListener('lumi:toggle-theme', toggleTheme);

// 初始化 theme-color 与系统主题跟随（仅当未保存手动偏好时）
const initialTheme = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
syncThemeMeta(initialTheme);

const mq = window.matchMedia('(prefers-color-scheme: light)');
mq.addEventListener('change', (e) => {
  try {
    const saved = localStorage.getItem('lumi-theme');
    const qTheme = new URLSearchParams(window.location.search).get('theme');
    if (saved === 'dark' || saved === 'light' || qTheme === 'dark' || qTheme === 'light') return;
  } catch {
    // ignore storage errors
  }
  applyTheme(e.matches ? 'light' : 'dark', false);
});

// T 键切换主题
document.addEventListener('keydown', (e) => {
  if (e.isComposing || e.keyCode === 229) return;
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (isEditableTarget(e.target)) return;
  if (document.querySelector('dialog[open]')) return;
  if (e.key.toLowerCase() === 't') {
    toggleTheme();
  }
});

// 平台修饰键提示（服务端默认渲染 Ctrl，Mac / iOS 替换为 ⌘）
const isApple = /Mac|iP(hone|ad|od)/.test(navigator.platform || navigator.userAgent);
if (isApple) {
  document.querySelectorAll<HTMLElement>('[data-kbd-mod]').forEach((el) => {
    el.textContent = '⌘';
  });
}
