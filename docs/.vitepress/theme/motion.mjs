const KEY = 'ns-motion';

/** Draws lines once when they are first seen, and lets the reader stop the one thing that moves by itself.
 *  The page is complete without this file: styles hide or move nothing until `motion` is on the root element. */
export function startMotion(scope = document, root = document.documentElement) {
  const calm = !window.matchMedia || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (calm || !('IntersectionObserver' in window)) return () => {};

  let still = false;
  try { still = localStorage.getItem(KEY) === 'off'; } catch { /* private window: nothing remembered */ }
  root.classList.add('motion');
  root.classList.toggle('motion-off', still);

  const seen = new IntersectionObserver((entries) => entries.forEach((entry) => {
    // a third of a small thing, or a good strip of a tall one
    if (entry.intersectionRatio < 0.35 && entry.intersectionRect.height < 200) return;
    entry.target.classList.add('is-seen');
    seen.unobserve(entry.target);
  }), { threshold: [0.1, 0.2, 0.35] });
  scope.querySelectorAll('[data-seen]').forEach((element) => seen.observe(element));

  // A wallpaper drifts only while it is on screen.
  const near = new IntersectionObserver((entries) => entries.forEach((entry) =>
    entry.target.classList.toggle('is-near', entry.isIntersecting)));
  scope.querySelectorAll('[data-drift]').forEach((element) => near.observe(element));

  const buttons = [...scope.querySelectorAll('.motion-switch')];
  const show = () => buttons.forEach((button) => { button.textContent = still ? button.dataset.play : button.dataset.pause; });
  const press = () => {
    still = !still;
    root.classList.toggle('motion-off', still);
    try { localStorage.setItem(KEY, still ? 'off' : 'on'); } catch { /* see above */ }
    show();
  };
  buttons.forEach((button) => { button.hidden = false; button.addEventListener('click', press); });
  show();

  return () => {
    seen.disconnect();
    near.disconnect();
    buttons.forEach((button) => button.removeEventListener('click', press));
  };
}
