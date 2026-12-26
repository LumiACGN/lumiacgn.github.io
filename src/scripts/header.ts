const menuBtn = document.getElementById('mobile-menu-btn') as HTMLButtonElement | null;
const drawer = document.getElementById('mobile-drawer');

function setOpen(open: boolean, returnFocus = false) {
  if (!drawer || !menuBtn) return;
  drawer.classList.toggle('is-open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? '收起导航菜单' : '展开导航菜单');
  if (!open && returnFocus) {
    menuBtn.focus();
  }
}

menuBtn?.addEventListener('click', () => {
  const next = !(drawer?.classList.contains('is-open') ?? false);
  setOpen(next);
});

drawer?.addEventListener('click', (e) => {
  const target = e.target as HTMLElement | null;
  if (target?.closest('a')) {
    setOpen(false);
  }
});

document.addEventListener('click', (e) => {
  if (!drawer?.classList.contains('is-open')) return;
  const target = e.target as Node | null;
  if (target && (drawer.contains(target) || menuBtn?.contains(target))) return;
  setOpen(false);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && drawer?.classList.contains('is-open')) {
    e.preventDefault();
    setOpen(false, true);
  }
});
