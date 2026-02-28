/* xal.js — shared scripts */

// Nav sticky + burger
(function () {
  const nav = document.querySelector('.nav');
  const burger = document.querySelector('.nav__burger');
  const drawer = document.querySelector('.nav__drawer');

  window.addEventListener('scroll', () => {
    nav?.classList.toggle('sticky', window.scrollY > 20);
  }, { passive: true });

  burger?.addEventListener('click', () => {
    drawer?.classList.toggle('open');
  });

  // highlight active link
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav__links a').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });
})();

// Intersection reveal
(function () {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal, .reveal--left, .reveal--right').forEach(el => io.observe(el));
})();

// Stagger children
document.querySelectorAll('[data-stagger]').forEach(parent => {
  [...parent.children].forEach((child, i) => {
    child.style.transitionDelay = `${i * 80}ms`;
  });
});