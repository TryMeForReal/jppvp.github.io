const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');
const pageURL = `${window.location.pathname}${window.location.search}`;
const navLinks = [...(nav?.querySelectorAll('[data-scroll-target]') ?? [])];
const discordSection = document.getElementById('discord');

function updateCurrentNav() {
  if (!nav || !discordSection) return;
  const headerOffset = (document.querySelector('.site-header')?.offsetHeight ?? 0) + 20;
  const bounds = discordSection.getBoundingClientRect();
  const currentTarget = bounds.top <= headerOffset && bounds.bottom > headerOffset ? 'discord' : 'top';
  navLinks.forEach((link) => {
    if (link.dataset.scrollTarget === currentTarget) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

window.addEventListener('scroll', updateCurrentNav, { passive: true });
window.addEventListener('resize', updateCurrentNav);
updateCurrentNav();

const legacyTarget = window.location.hash.slice(1);
if (legacyTarget && document.getElementById(legacyTarget)) {
  window.history.replaceState(null, '', pageURL);
}

document.querySelectorAll('[data-scroll-target]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const target = document.getElementById(link.dataset.scrollTarget);
    if (!target) return;
    window.history.replaceState(null, '', pageURL);
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

toggle?.addEventListener('click', () => {
  const expanded = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!expanded));
  toggle.setAttribute('aria-label', expanded ? 'メニューを開く' : 'メニューを閉じる');
  nav?.classList.toggle('is-open', !expanded);
});

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    toggle?.setAttribute('aria-expanded', 'false');
    toggle?.setAttribute('aria-label', 'メニューを開く');
    nav.classList.remove('is-open');
  });
});
