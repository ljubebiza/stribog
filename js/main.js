const hamburger = document.querySelector('.site-nav__hamburger');
const navLinks  = document.getElementById('site-nav-links');

hamburger?.addEventListener('click', () => {
  const open = navLinks.classList.toggle('is-open');
  hamburger.setAttribute('aria-expanded', String(open));
});

navLinks?.querySelectorAll('.site-nav__link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('is-open');
    hamburger?.setAttribute('aria-expanded', 'false');
  });
});
