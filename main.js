const nav = document.querySelector('.nav');
const btn = document.querySelector('.menu-btn');
const links = document.getElementById('nav-links');

const setMenu = (open) => {
  links.classList.toggle('show', open);
  btn.setAttribute('aria-expanded', open);
  onScroll();
};
const onScroll = () =>
  nav.classList.toggle('solid', scrollY > 20 || links.classList.contains('show'));

btn.addEventListener('click', () => setMenu(!links.classList.contains('show')));
links.addEventListener('click', (e) => e.target.closest('a') && setMenu(false));
addEventListener('keydown', (e) => e.key === 'Escape' && setMenu(false));
addEventListener('scroll', onScroll, { passive: true });
onScroll();

const reveal = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    e.target.classList.add('in');
    reveal.unobserve(e.target);
  }
}, { rootMargin: '0px 0px -60px' });
document.querySelectorAll('.reveal').forEach((el) => reveal.observe(el));

document.getElementById('year').textContent = new Date().getFullYear();
