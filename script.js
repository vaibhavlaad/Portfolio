document.documentElement.classList.add('js');

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const toast = $('#toast');
let toastTimer;
function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

// Mobile menu
const burger = $('#burger'), menu = $('#navLinks').parentElement;
const setMenu = open => {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
};
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
$$('#navLinks a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// Nav background + scroll progress
const nav = $('#nav'), bar = $('#progress');
const onScroll = () => {
    nav.classList.toggle('stuck', scrollY > 30);
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + '%';
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Reveal on scroll
const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
$$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });

// Active nav link
const links = $$('#navLinks a');
const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.hash === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
$$('main section[id]').forEach(s => spy.observe(s));

// Placeholder links (no invented URLs)
$$('a.placeholder').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    showToast((a.dataset.placeholder || 'Link') + ' – coming soon');
}));

// Contact form -> mailto
$('#contactForm').addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const body = `Name: ${f.get('name')}\nEmail: ${f.get('email')}\n\n${f.get('message')}`;
    location.href = `mailto:ladvaibhav9977@gmail.com?subject=${encodeURIComponent('Portfolio enquiry from ' + f.get('name'))}&body=${encodeURIComponent(body)}`;
    showToast('Opening your email app…');
    e.target.reset();
});

// Scale the dashboard preview iframe to fit its panel
const prev = $('.dash-preview');
if (prev) {
    const fit = () => { prev.style.setProperty('--s', (prev.clientWidth / 1100).toFixed(3)); };
    new ResizeObserver(fit).observe(prev);
    fit();
}

$('#year').textContent = new Date().getFullYear();
