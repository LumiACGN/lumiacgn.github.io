const pathEl = document.getElementById('notfound-path');
const searchBtn = document.getElementById('notfound-search-btn');

const currentPath = window.location.pathname || '/404';
if (pathEl) {
  pathEl.textContent = currentPath;
}

const segments = currentPath.split('/').filter(Boolean);
const query = decodeURIComponent(segments[segments.length - 1] || '');

searchBtn?.addEventListener('click', () => {
  window.dispatchEvent(new CustomEvent('lumi:cmdk-open', { detail: { query } }));
});
