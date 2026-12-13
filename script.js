const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
function closeMenu() { toggle.setAttribute('aria-expanded', 'false'); nav.classList.remove('is-open'); }
toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!open));
  nav.classList.toggle('is-open', !open);
});
nav.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { closeMenu(); toggle.focus(); } });

// Avoid playing decorative motion when the visitor requests reduced motion.
const heroVideo = document.querySelector('.hero-video');
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
function syncMotion() {
  if (motion.matches) { heroVideo.pause(); }
  else { heroVideo.play().catch(() => {}); }
}
syncMotion();
motion.addEventListener('change', syncMotion);
