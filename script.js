document.documentElement.classList.add('js');

// Light and dark mode
const themeBtn = document.querySelector('.theme-btn');

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeBtn.textContent = theme === 'light' ? '☾' : '☀';
  themeBtn.setAttribute('aria-label', `Switch to ${theme === 'light' ? 'dark' : 'light'} mode`);
}

try {
  setTheme(localStorage.getItem('theme') || 'dark');
} catch {
  setTheme('dark');
}

themeBtn.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  setTheme(next);
  try {
    localStorage.setItem('theme', next);
  } catch { /* storage can be blocked; the switch still works */ }
});

// Mobile menu
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');

function setMenu(open) {
  navLinks.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
}

menuBtn.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
navLinks.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenu(false);
});

// Project filter
const filters = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.card');

filters.forEach((button) => {
  button.addEventListener('click', () => {
    filters.forEach((item) => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });

    const { filter } = button.dataset;
    cards.forEach((card) => {
      card.hidden = filter !== 'all' && !card.dataset.category.split(' ').includes(filter);
    });
  });
});

// Reveal sections on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    observer.unobserve(entry.target);
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach((section) => observer.observe(section));

// Highlight the menu link for the section on screen
const spy = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    const link = navLinks.querySelector(`a[href="#${entry.target.id}"]`);
    if (link) link.classList.toggle('current', entry.isIntersecting);
  });
}, { rootMargin: '-45% 0px -50% 0px' });

document.querySelectorAll('main section').forEach((section) => spy.observe(section));

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
