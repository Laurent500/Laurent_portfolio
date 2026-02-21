/* ============================================
   PORTFOLIO - FANOMEZANTSOA Andriniaina Laurent
   script.js
   ============================================ */

'use strict';

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== MOBILE MENU TOGGLE =====
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
// Close menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ===== SMOOTH ACTIVE NAV LINK =====
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 120;
  sections.forEach(sec => {
    const top = sec.offsetTop;
    const h = sec.offsetHeight;
    const id = sec.getAttribute('id');
    const link = document.querySelector(`.nav-links a[href="#${id}"]`);
    if (link) {
      if (scrollY >= top && scrollY < top + h) {
        document.querySelectorAll('.nav-links a').forEach(l => l.style.color = '');
        link.style.color = '#f39c12';
      }
    }
  });
});

// ===== SCROLL REVEAL =====
function addRevealAttrs() {
  document.querySelectorAll('.section-header, .about-grid, .skill-cat, .project-card, .contact-wrap, .comment-item')
    .forEach((el, i) => {
      el.setAttribute('data-reveal', '');
      el.style.transitionDelay = `${(i % 4) * 0.1}s`;
    });
}

function revealOnScroll() {
  document.querySelectorAll('[data-reveal]').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 60) {
      el.classList.add('revealed');
    }
  });
}

// ===== SKILL BARS ANIMATION =====
let barsAnimated = false;
function animateBars() {
  if (barsAnimated) return;
  const skillsSection = document.getElementById('skills');
  if (!skillsSection) return;
  const rect = skillsSection.getBoundingClientRect();
  if (rect.top < window.innerHeight - 100) {
    barsAnimated = true;
    document.querySelectorAll('.fill').forEach(fill => {
      const pct = fill.getAttribute('data-pct') || 0;
      fill.style.width = pct + '%';
    });
  }
}

// ===== FORM HANDLING & COMMENTS =====
const STORAGE_KEY = 'portfolio_comments_fanomeza';

function getComments() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch { return []; }
}

function saveComments(comments) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
}

function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

function renderComments() {
  const list = document.getElementById('commentsList');
  const comments = getComments();
  if (!list) return;
  if (comments.length === 0) {
    list.innerHTML = '<p class="no-comments">Aucun commentaire pour le moment. Soyez le premier à laisser un message !</p>';
    return;
  }
  list.innerHTML = comments.slice().reverse().map(c => `
    <div class="comment-item">
      <div class="comment-header">
        <span class="comment-name"><i class="fas fa-user-circle"></i> ${escapeHTML(c.name)}</span>
        <span class="comment-date">${formatDate(c.date)}</span>
      </div>
      <p class="comment-text">${escapeHTML(c.message)}</p>
    </div>
  `).join('');
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Form submit
const contactForm = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');

if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    // Basic validation
    if (!name || !email || !message) {
      formMsg.className = 'form-feedback error';
      formMsg.textContent = 'Veuillez remplir tous les champs obligatoires (*)';
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      formMsg.className = 'form-feedback error';
      formMsg.textContent = 'Veuillez entrer une adresse email valide.';
      return;
    }

    // Save comment
    const comments = getComments();
    comments.push({ name, email, subject, message, date: new Date().toISOString() });
    saveComments(comments);

    // Success feedback
    formMsg.className = 'form-feedback success';
    formMsg.textContent = `Merci ${name} ! Votre message a bien été envoyé et publié. 🎉`;
    contactForm.reset();
    renderComments();

    // Auto hide message
    setTimeout(() => {
      formMsg.className = 'form-feedback';
      formMsg.textContent = '';
    }, 5000);
  });
}

// ===== CV DOWNLOAD TRACKING =====
document.querySelectorAll('a[download]').forEach(link => {
  link.addEventListener('click', () => {
    console.log('CV téléchargé par le visiteur');
    // Could add analytics tracking here
  });
});

// ===== TYPING EFFECT on hero name =====
function typeEffect() {
  const heroSub = document.querySelector('.hero-sub');
  if (!heroSub) return;
  const phrases = [
    'Étudiant en Informatique',
    'Développeur Web',
    'Passionné de Technologie',
    'EMIT - Université de Fianarantsoa'
  ];
  let phraseIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let speed = 80;

  function type() {
    const current = phrases[phraseIdx];
    if (isDeleting) {
      heroSub.textContent = current.substring(0, charIdx--);
      speed = 40;
    } else {
      heroSub.textContent = current.substring(0, charIdx++);
      speed = 80;
    }
    if (!isDeleting && charIdx > current.length) {
      isDeleting = true;
      speed = 1500; // pause before deleting
    } else if (isDeleting && charIdx < 0) {
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      speed = 300;
    }
    setTimeout(type, speed);
  }
  setTimeout(type, 1200);
}

// ===== COUNTER ANIMATION (stats) =====
function animateCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.getAttribute('data-count'));
    let current = 0;
    const step = Math.ceil(target / 50);
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(timer); }
      el.textContent = current;
    }, 30);
  });
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  addRevealAttrs();
  revealOnScroll();
  renderComments();
  typeEffect();

  window.addEventListener('scroll', () => {
    revealOnScroll();
    animateBars();
  }, { passive: true });

  // Initial bar animation if skills already visible
  animateBars();
});
