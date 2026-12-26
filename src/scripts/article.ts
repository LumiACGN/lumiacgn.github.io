// 文章页阅读进度兜底（不支持 animation-timeline: scroll() 时）与 rAF 节流目录高亮

const supportsScrollTimeline =
  typeof CSS !== 'undefined' && typeof CSS.supports === 'function' && CSS.supports('animation-timeline: scroll()');

const bar = document.getElementById('reading-progress');
const tocLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-toc-slug]'));
const headings = Array.from(document.querySelectorAll<HTMLElement>('#article-prose h2[id], #article-prose h3[id]'));
const tocMap = new Map(tocLinks.map((a) => [a.getAttribute('data-toc-slug') || '', a]));

function getHeaderHeight(): number {
  const header = document.querySelector<HTMLElement>('.site-header');
  return header ? header.getBoundingClientRect().height : 64;
}

function updateProgress() {
  if (!bar || supportsScrollTimeline) return;
  const doc = document.documentElement;
  const max = doc.scrollHeight - doc.clientHeight;
  const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
  bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
}

function updateActiveToc() {
  if (headings.length === 0 || tocLinks.length === 0) return;
  const threshold = getHeaderHeight() + 24;
  let activeId = headings[0].id;
  for (const h of headings) {
    if (h.getBoundingClientRect().top <= threshold) {
      activeId = h.id;
    } else {
      break;
    }
  }
  tocLinks.forEach((a) => a.classList.remove('is-active'));
  tocMap.get(activeId)?.classList.add('is-active');
}

let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  window.requestAnimationFrame(() => {
    updateProgress();
    updateActiveToc();
    ticking = false;
  });
}

window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll, { passive: true });
updateProgress();
updateActiveToc();
