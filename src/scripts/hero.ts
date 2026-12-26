const hero = document.querySelector('.hero');
const svg = document.querySelector('.hero-atmosphere svg') as SVGSVGElement | null;

if (hero && svg && 'IntersectionObserver' in window && typeof svg.pauseAnimations === 'function') {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          svg.unpauseAnimations();
        } else {
          svg.pauseAnimations();
        }
      }
    },
    { threshold: 0 }
  );
  observer.observe(hero);
}
