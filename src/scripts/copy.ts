let toastTimer: number | undefined;

function showToast(message: string) {
  const el = document.getElementById('lumi-toast');
  if (!el) return;
  el.textContent = message;
  el.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    el.classList.remove('is-visible');
  }, 1800);
}

window.addEventListener('lumi:toast', (e) => {
  const msg = (e as CustomEvent<{ message?: string }>).detail?.message;
  if (msg) showToast(msg);
});

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

document.addEventListener('click', async (e) => {
  const target = e.target as HTMLElement | null;
  if (!target) return;

  const copyBtn = target.closest<HTMLButtonElement>('.code-copy-btn[data-copy]');
  if (copyBtn) {
    const pre = copyBtn.closest('.code-block-wrapper')?.querySelector('pre');
    if (!pre) return;
    const ok = await copyText(pre.innerText || pre.textContent || '');
    copyBtn.textContent = ok ? '已复制 ✓' : '复制失败';
    showToast(ok ? '代码已复制到剪贴板' : '复制失败，请手动选择');
    window.setTimeout(() => {
      copyBtn.textContent = '复制';
    }, 1800);
    return;
  }

  const anchor = target.closest<HTMLAnchorElement>('[data-copy-link], .heading-anchor');
  if (anchor) {
    const href = anchor.getAttribute('href');
    if (!href || !href.startsWith('#')) return;
    const url = `${window.location.origin}${window.location.pathname}${href}`;
    const ok = await copyText(url);
    showToast(ok ? '已复制锚点链接 ✓' : '复制链接失败');
  }
});
