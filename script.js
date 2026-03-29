/* ============================================================
   FIGHT NIGHT — script.js  (v3)
   Slideshow · Countdown · Events Filter · Modal · Newsletter
   ============================================================ */

// ══════════════════════════════════════════════════════════════
//  STICKY NAV
// ══════════════════════════════════════════════════════════════
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ══════════════════════════════════════════════════════════════
//  HAMBURGER
// ══════════════════════════════════════════════════════════════
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

// ══════════════════════════════════════════════════════════════
//  HERO SLIDESHOW
// ══════════════════════════════════════════════════════════════
const slides    = document.querySelectorAll('.slide');
const dots      = document.querySelectorAll('.dot');
let currentSlide = 0;
let slideshowTimer;

function goToSlide(index) {
  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');
  currentSlide = (index + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
}

function nextSlide() {
  goToSlide(currentSlide + 1);
}

function startSlideshow() {
  slideshowTimer = setInterval(nextSlide, 5000);
}

// Dot click
dots.forEach(dot => {
  dot.addEventListener('click', () => {
    clearInterval(slideshowTimer);
    goToSlide(parseInt(dot.dataset.index));
    startSlideshow();
  });
});

startSlideshow();

// ══════════════════════════════════════════════════════════════
//  COUNTDOWN — July 19, 2026 20:00 UTC
// ══════════════════════════════════════════════════════════════
const TARGET_DATE = new Date('2026-07-19T20:00:00Z');
const prevVals = {};

function pad(n) { return String(n).padStart(2, '0'); }

function animateNum(id, val) {
  const el = document.getElementById(id);
  if (!el || prevVals[id] === val) return;
  prevVals[id] = val;
  el.style.transition = 'none';
  el.style.transform = 'translateY(-6px)';
  el.style.opacity = '0';
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      el.textContent = val;
      el.style.transition = 'transform 0.22s ease, opacity 0.22s ease';
      el.style.transform = 'translateY(0)';
      el.style.opacity = '1';
    });
  });
}

function updateCountdown() {
  const diff = TARGET_DATE - new Date();
  if (diff <= 0) {
    ['cd-days','cd-hours','cd-mins','cd-secs'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = '00';
    });
    return;
  }
  animateNum('cd-days',  pad(Math.floor(diff / 86400000)));
  animateNum('cd-hours', pad(Math.floor((diff / 3600000) % 24)));
  animateNum('cd-mins',  pad(Math.floor((diff / 60000) % 60)));
  animateNum('cd-secs',  pad(Math.floor((diff / 1000) % 60)));
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ══════════════════════════════════════════════════════════════
//  EVENTS DATA + RENDER
// ══════════════════════════════════════════════════════════════
const EVENTS = [
  // BOXING
  { id:1,  sport:'boxing',   sportLabel:'Boxing',   matchup:'Vega vs Cole',
    date:'Jul 19, 2026',  venue:'Madison Square Garden, NYC',     detail:'WBC Heavyweight Title — 12 Rounds' },
  { id:2,  sport:'boxing',   sportLabel:'Boxing',   matchup:'Williams vs Ortega',
    date:'Aug 8, 2026',   venue:'Barclays Center, Brooklyn',      detail:'IBF Super Middleweight Title' },
  { id:3,  sport:'boxing',   sportLabel:'Boxing',   matchup:'Ramirez vs Diaz',
    date:'Sep 5, 2026',   venue:'Staples Center, Los Angeles',    detail:'WBO Welterweight Championship' },
  { id:4,  sport:'boxing',   sportLabel:'Boxing',   matchup:'Khan vs Alvarez',
    date:'Oct 11, 2026',  venue:'O2 Arena, London',               detail:'WBA Super Lightweight — 10 Rounds' },

  // MMA
  { id:5,  sport:'mma',      sportLabel:'MMA',      matchup:'Santos vs Nakamura',
    date:'Aug 3, 2026',   venue:'T-Mobile Arena, Las Vegas',      detail:'UFC 320 — Lightweight Main Card' },
  { id:6,  sport:'mma',      sportLabel:'MMA',      matchup:'Torres vs Ivanov',
    date:'Sep 20, 2026',  venue:'United Center, Chicago',         detail:'Bellator 300 — Welterweight Title' },
  { id:7,  sport:'mma',      sportLabel:'MMA',      matchup:'Park vs Oliveira',
    date:'Oct 4, 2026',   venue:'Kaseya Center, Miami',           detail:'UFC 322 — Featherweight Title Fight' },
  { id:8,  sport:'mma',      sportLabel:'MMA',      matchup:'Nunes vs Zhang',
    date:'Nov 1, 2026',   venue:'Barclays Center, Brooklyn',      detail:'ONE Championship — Women\'s Bantamweight' },

  // NBA
  { id:9,  sport:'nba',      sportLabel:'NBA',      matchup:'Lakers vs Celtics',
    date:'Aug 10, 2026',  venue:'Crypto.com Arena, Los Angeles',  detail:'NBA Finals — Game 3' },
  { id:10, sport:'nba',      sportLabel:'NBA',      matchup:'Warriors vs Heat',
    date:'Aug 14, 2026',  venue:'Chase Center, San Francisco',    detail:'NBA Finals — Game 5' },
  { id:11, sport:'nba',      sportLabel:'NBA',      matchup:'Bucks vs Nuggets',
    date:'Sep 2, 2026',   venue:'Fiserv Forum, Milwaukee',        detail:'NBA Preseason — Opening Night' },
  { id:12, sport:'nba',      sportLabel:'NBA',      matchup:'Knicks vs Bulls',
    date:'Oct 22, 2026',  venue:'Madison Square Garden, NYC',     detail:'NBA Regular Season Opener' },

  // FOOTBALL
  { id:13, sport:'football', sportLabel:'Football', matchup:'Man City vs Real Madrid',
    date:'Aug 17, 2026',  venue:'Etihad Stadium, Manchester',     detail:'UEFA Champions League — Final' },
  { id:14, sport:'football', sportLabel:'Football', matchup:'Arsenal vs PSG',
    date:'Sep 3, 2026',   venue:'Emirates Stadium, London',       detail:'UEFA Champions League — Group Stage' },
  { id:15, sport:'football', sportLabel:'Football', matchup:'Barcelona vs Bayern',
    date:'Sep 18, 2026',  venue:'Camp Nou, Barcelona',            detail:'UEFA Champions League — Quarter Final' },
  { id:16, sport:'football', sportLabel:'Football', matchup:'Brazil vs Argentina',
    date:'Oct 8, 2026',   venue:'Maracanã, Rio de Janeiro',       detail:'FIFA World Cup Qualifier — CONMEBOL' },
];

let activeFilter = 'all';

function renderEvents(filter) {
  const grid = document.getElementById('eventsGrid');
  const list = filter === 'all' ? EVENTS : EVENTS.filter(e => e.sport === filter);

  // Update count badge in section title
  const title = document.querySelector('#events .section-title');
  if (title) {
    title.innerHTML = `UPCOMING EVENTS <span class="event-count">${list.length}</span>`;
  }

  grid.innerHTML = '';

  if (list.length === 0) {
    grid.innerHTML = `<div class="events-empty">No events found for this category.</div>`;
    return;
  }

  list.forEach((ev, i) => {
    const card = document.createElement('div');
    card.className = 'event-card reveal';
    card.style.transitionDelay = `${i * 50}ms`;
    card.innerHTML = `
      <div class="event-sport">${ev.sportLabel}</div>
      <div class="event-matchup">${ev.matchup}</div>
      <div class="event-details">
        <div class="event-detail-row"><strong>Date</strong> ${ev.date}</div>
        <div class="event-detail-row"><strong>Venue</strong> ${ev.venue}</div>
        <div class="event-detail-row"><strong>Info</strong> ${ev.detail}</div>
      </div>
      <button class="btn-ghost view-btn" data-id="${ev.id}">View Details</button>
    `;
    grid.appendChild(card);
    requestAnimationFrame(() => setTimeout(() => card.classList.add('visible'), 30 + i * 50));
  });

  grid.querySelectorAll('.view-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const ev = EVENTS.find(e => e.id === parseInt(btn.dataset.id));
      if (!ev) return;
      document.getElementById('modalBody').innerHTML =
        `<strong>${ev.matchup}</strong><br/>${ev.date} &mdash; ${ev.venue}<br/><br/>Tickets are now on sale.`;
      document.getElementById('modalOk').textContent = 'Get Tickets';
      document.getElementById('modalOk').onclick = () => {
        closeModal();
        document.getElementById('tickets').scrollIntoView({ behavior: 'smooth' });
      };
      openModal();
    });
  });
}

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderEvents(btn.dataset.filter);
  });
});

renderEvents('all');

// ══════════════════════════════════════════════════════════════
//  MODAL
// ══════════════════════════════════════════════════════════════
const modalOverlay = document.getElementById('modalOverlay');

function openModal()  { modalOverlay.classList.add('open'); }
function closeModal() { modalOverlay.classList.remove('open'); }

document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('modalOk').addEventListener('click', closeModal);
modalOverlay.addEventListener('click', e => { if (e.target === modalOverlay) closeModal(); });

document.querySelectorAll('.ticket-buy').forEach(btn => {
  btn.addEventListener('click', () => {
    const tier = btn.dataset.tier;
    const price = { General: '$89', Standard: '$179', VIP: '$449' }[tier];
    document.getElementById('modalBody').innerHTML =
      `Your <strong>${tier}</strong> ticket (${price} / person) request has been received.<br/>Check your email for confirmation.`;
    document.getElementById('modalOk').textContent = 'Awesome';
    document.getElementById('modalOk').onclick = closeModal;
    openModal();
  });
});

// ══════════════════════════════════════════════════════════════
//  NEWSLETTER
// ══════════════════════════════════════════════════════════════
document.getElementById('newsletterForm').addEventListener('submit', function(e) {
  e.preventDefault();
  if (!document.getElementById('nlName').value.trim() ||
      !document.getElementById('nlEmail').value.trim()) return;
  this.style.opacity = '0';
  this.style.transition = 'opacity 0.35s ease';
  setTimeout(() => {
    this.style.display = 'none';
    const s = document.getElementById('nlSuccess');
    s.style.display = 'block';
    s.style.opacity = '0';
    s.style.transition = 'opacity 0.5s ease';
    requestAnimationFrame(() => { s.style.opacity = '1'; });
  }, 350);
});

// ══════════════════════════════════════════════════════════════
//  SCROLL REVEAL
// ══════════════════════════════════════════════════════════════
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

function observeAll() {
  document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));
}

// Mark static cards
document.querySelectorAll('.ticket-card, .fighter, .fight-meta').forEach((el, i) => {
  el.classList.add('reveal');
  el.style.transitionDelay = `${i * 80}ms`;
  revealObs.observe(el);
});

observeAll();