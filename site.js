const menu = document.querySelector('.menu');
const navigation = document.querySelector('#navigation');
const mobile = window.matchMedia('(max-width: 700px)');

function closeMenu() {
  menu.setAttribute('aria-expanded', 'false');
}

function updateMenu() {
  menu.hidden = !mobile.matches;
  closeMenu();
}

updateMenu();
mobile.addEventListener('change', updateMenu);
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') === 'false'));
});
navigation.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link || !mobile.matches) return;
  closeMenu();
  const section = document.querySelector(link.hash);
  section.tabIndex = -1;
  section.focus({ preventScroll: true });
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menu.focus();
  }
});

if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    gsap.timeline({ defaults: { ease: 'power3.out' } })
      .from('.hero-line > span', { yPercent: 110, duration: .85, stagger: .1 })
      .from('.portrait', { autoAlpha: 0, y: 24, duration: .85 }, 0)
      .from('.intro', { autoAlpha: 0, y: 14, duration: .55, stagger: .095 }, .18);

    gsap.utils.toArray('.reveal').forEach((element) => {
      gsap.from(element, {
        y: 28,
        opacity: 0,
        duration: .65,
        ease: 'power2.out',
        scrollTrigger: { trigger: element, start: 'top 95%', once: true },
      });
    });

    gsap.to('.progress', {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: { start: 0, end: 'max', scrub: .15 },
    });
  });
}
