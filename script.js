// Smooth scrolling and active nav highlighting
document.querySelectorAll('nav a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const id = link.getAttribute('href');
    const target = document.querySelector(id);
    if (!target) return;
    const y = target.getBoundingClientRect().top + window.pageYOffset - 60;
    window.scrollTo({ top: y, behavior: 'smooth' });
  });
});

const navLinks = Array.from(document.querySelectorAll('nav a[href^="#"]'));
const sections = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
const onScroll = () => {
  const fromTop = window.scrollY + 70;
  let active = null;
  for (const sec of sections) {
    if (sec.offsetTop <= fromTop) active = sec;
  }
  navLinks.forEach(a => a.classList.toggle('active', active && a.getAttribute('href') === `#${active.id}`));
};
window.addEventListener('scroll', onScroll);
onScroll();

// Typing effect for tagline (progressive enhancement)
const tagline = document.querySelector('.tagline');
if (tagline) {
  const text = tagline.textContent.trim();
  tagline.textContent = '';
  let i = 0;
  const type = () => {
    if (i <= text.length) {
      tagline.textContent = text.slice(0, i);
      i++;
      setTimeout(type, 60);
    }
  };
  type();
}

// Ripple effect on buttons
document.querySelectorAll('.ripple').forEach(btn => {
  btn.addEventListener('click', function (e) {
    const rect = this.getBoundingClientRect();
    const span = document.createElement('span');
    const size = Math.max(rect.width, rect.height);
    span.style.width = span.style.height = `${size}px`;
    span.style.left = `${e.clientX - rect.left - size / 2}px`;
    span.style.top = `${e.clientY - rect.top - size / 2}px`;
    this.appendChild(span);
    setTimeout(() => span.remove(), 600);
  });
});

// Skill bars animate on intersection
const skillObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const skill = entry.target;
      const percent = parseInt(skill.getAttribute('data-skill') || '0', 10);
      const fill = skill.querySelector('.skill-fill');
      if (fill) fill.style.width = `${percent}%`;
      skillObserver.unobserve(skill);
    }
  });
}, { threshold: 0.4 });
document.querySelectorAll('.skill').forEach(el => skillObserver.observe(el));

// Education modal: click list item to open
const eduModal = document.getElementById('eduModal');
const eduContent = document.getElementById('eduContent');
document.querySelectorAll('#education li').forEach(li => {
  li.style.cursor = 'pointer';
  li.addEventListener('click', () => {
    eduContent.textContent = li.textContent;
    eduModal.style.display = 'flex';
    requestAnimationFrame(() => eduModal.classList.add('show'));
  });
});
eduModal?.addEventListener('click', e => {
  if (e.target === eduModal || (e.target instanceof HTMLElement && e.target.matches('[data-close]'))) {
    eduModal.classList.remove('show');
    setTimeout(() => { eduModal.style.display = ''; }, 250);
  }
});

// Project filters
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.getAttribute('data-filter');
    projectCards.forEach(card => {
      const match = f === 'all' || card.getAttribute('data-cat') === f;
      card.style.display = match ? '' : 'none';
    });
  });
});

// Hover overlay is handled by CSS; add confetti on click
const confetti = (x, y) => {
  const colors = ['#FFCA28','#6A1B9A','#4A148C','#34d399','#60a5fa'];
  for (let i = 0; i < 20; i++) {
    const piece = document.createElement('div');
    piece.style.position = 'fixed';
    piece.style.left = `${x}px`;
    piece.style.top = `${y}px`;
    piece.style.width = '6px';
    piece.style.height = '10px';
    piece.style.background = colors[Math.floor(Math.random()*colors.length)];
    piece.style.transform = `rotate(${Math.random()*360}deg)`;
    piece.style.borderRadius = '2px';
    piece.style.zIndex = 2200;
    document.body.appendChild(piece);
    const dx = (Math.random() - 0.5) * 200;
    const dy = Math.random() * -200 - 80;
    const duration = 800 + Math.random()*600;
    piece.animate([
      { transform: piece.style.transform, opacity: 1 },
      { transform: `translate(${dx}px, ${dy}px) rotate(${Math.random()*720}deg)`, opacity: 0 }
    ], { duration, easing: 'cubic-bezier(.2,.8,.2,1)' }).onfinish = () => piece.remove();
  }
};
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('click', e => {
    confetti(e.clientX, e.clientY);
  });
});

// Contact form validation + toast
const toast = document.getElementById('toast');
const showToast = (msg) => {
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
};
const form = document.getElementById('contactForm');
form?.addEventListener('submit', e => {
  e.preventDefault();
  const data = new FormData(form);
  const name = String(data.get('name') || '').trim();
  const email = String(data.get('email') || '').trim();
  const msg = String(data.get('message') || '').trim();
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!name || !emailOk || !msg) {
    showToast('Please fill all fields with a valid email.');
    return;
  }
  form.reset();
  showToast('Thank you! Your message has been sent.');
});

// Theme toggle with persistence
const toggleBtn = document.querySelector('.theme-toggle');
const setTheme = (dark) => {
  document.body.classList.toggle('dark', dark);
  if (toggleBtn) toggleBtn.textContent = dark ? '☀️' : '🌙';
  try { localStorage.setItem('prefers-dark', dark ? '1' : '0'); } catch {}
};
try {
  const pref = localStorage.getItem('prefers-dark');
  if (pref === '1') setTheme(true);
} catch {}
toggleBtn?.addEventListener('click', () => setTheme(!document.body.classList.contains('dark')));

// Color palette switching with CSS variables
const applyPalette = (palette) => {
  if (!palette) return;
  const root = document.documentElement;
  root.style.setProperty('--color-primary', palette.primary);
  root.style.setProperty('--color-primary-2', palette.primary2);
  root.style.setProperty('--color-accent', palette.accent);
  // Derive overlay from primary
  const overlay = 'rgba(' + hexToRgb(palette.primary).join(',') + ',0.9)';
  root.style.setProperty('--overlay', overlay);
  try { localStorage.setItem('palette', JSON.stringify(palette)); } catch {}
};

const hexToRgb = (hex) => {
  const h = hex.replace('#','');
  const bigint = parseInt(h.length === 3 ? h.split('').map(c=>c+c).join('') : h, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return [r,g,b];
};

try {
  const saved = localStorage.getItem('palette');
  if (saved) applyPalette(JSON.parse(saved));
} catch {}

document.querySelectorAll('.color-swatch').forEach(btn => {
  btn.addEventListener('click', () => {
    const json = btn.getAttribute('data-theme');
    try { applyPalette(JSON.parse(json)); } catch {}
  });
});

// Social tooltips
document.querySelectorAll('.social-sidebar a').forEach(a => {
  a.addEventListener('mouseenter', () => a.setAttribute('aria-label', a.title));
});

// Live clock in footer
const clock = document.getElementById('clock');
if (clock) {
  const updateClock = () => {
    const now = new Date();
    clock.textContent = now.toLocaleString();
  };
  updateClock();
  setInterval(updateClock, 1000);
}

// Scroll reveal: add .reveal to cards/sections and reveal when in view
const revealEls = [
  ...document.querySelectorAll('.project-card'),
  ...document.querySelectorAll('section > *:not(h2):not(h1)')
];
revealEls.forEach(el => el.classList.add('reveal'));
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });
revealEls.forEach(el => revealObserver.observe(el));


