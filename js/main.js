// NJ PET SHOP - main script
document.addEventListener('contextmenu', e => e.preventDefault());

// Loader
window.addEventListener('load', () => {
  const l = document.getElementById('loader');
  if (l) setTimeout(() => l.classList.add('hide'), 400);
});

// Navbar scroll
const nav = document.querySelector('.navbar');
const onScroll = () => {
  if (!nav) return;
  nav.classList.toggle('scrolled', window.scrollY > 30);
  const top = document.querySelector('.scroll-top');
  if (top) top.classList.toggle('show', window.scrollY > 500);
};
window.addEventListener('scroll', onScroll);
onScroll();

// Burger
const burger = document.querySelector('.burger');
const links = document.querySelector('.nav-links');
if (burger && links) {
  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    links.classList.toggle('open');
  });
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    burger.classList.remove('open'); links.classList.remove('open');
  }));
}

// Scroll top
const st = document.querySelector('.scroll-top');
if (st) st.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Reveal
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Counters
const cio = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const target = +el.dataset.count;
    const dur = 1500; const start = performance.now();
    const step = (t) => {
      const p = Math.min((t - start) / dur, 1);
      el.textContent = Math.floor(target * (0.2 + 0.8 * p * (2 - p))) + (el.dataset.suffix || '');
      if (p < 1) requestAnimationFrame(step); else el.textContent = target + (el.dataset.suffix || '');
    };
    requestAnimationFrame(step);
    cio.unobserve(el);
  });
}, { threshold: 0.4 });
document.querySelectorAll('[data-count]').forEach(el => cio.observe(el));

// FAQ
document.querySelectorAll('.faq-item').forEach(item => {
  item.querySelector('.faq-q').addEventListener('click', () => item.classList.toggle('open'));
});

// Lightbox
const lb = document.querySelector('.lightbox');
if (lb) {
  const lbImg = lb.querySelector('img');
  document.querySelectorAll('.gallery-grid .g img').forEach(img => {
    img.parentElement.addEventListener('click', () => {
      lbImg.src = img.src; lb.classList.add('open');
    });
  });
  lb.addEventListener('click', () => lb.classList.remove('open'));
}

// Contact form
const cf = document.querySelector('.contact-form');
if (cf) {
  cf.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = cf.querySelector('[name=name]').value;
    const msg = cf.querySelector('[name=message]').value;
    const text = `Hi NJ PET SHOP! I'm ${name}. ${msg}`;
    window.open(`https://wa.me/919696212939?text=${encodeURIComponent(text)}`, '_blank');
  });
}
