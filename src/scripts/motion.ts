export {};

const menu = document.querySelector<HTMLDetailsElement>('.mobile-nav');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
let observer: IntersectionObserver | undefined;

function clearReveals() {
  observer?.disconnect();
  document.querySelectorAll('[data-waiting]').forEach((node) => node.removeAttribute('data-waiting'));
}

if (!reduce.matches && 'IntersectionObserver' in window) {
  // The first observation already includes layout information. Never force a synchronous layout.
  observer = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target, boundingClientRect, rootBounds } of entries) {
        if (!isIntersecting && rootBounds && boundingClientRect.top > rootBounds.bottom) {
          target.setAttribute('data-waiting', '');
          continue;
        }
        target.removeAttribute('data-waiting');
        observer?.unobserve(target);
      }
    },
    { rootMargin: '0px 0px 50px' },
  );
  document.querySelectorAll('[data-reveal]').forEach((element) => observer?.observe(element));
  reduce.addEventListener('change', clearReveals, { once: true });
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu?.open) {
    menu.open = false;
    menu.querySelector('summary')?.focus();
  }
});
function dismissMenu(event: Event) {
  if (menu?.open && event.target instanceof Node && !menu.contains(event.target)) menu.open = false;
}
document.addEventListener('click', dismissMenu);
document.addEventListener('focusin', dismissMenu);

window.addEventListener('pagehide', () => {
  document.documentElement.removeAttribute('data-welcome');
  if (menu) menu.open = false;
  clearReveals();
});
