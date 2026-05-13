// ── CUSTOM CURSOR ──
const cursor = document.getElementById('cursor');
const cursorRing = document.getElementById('cursorRing');
let mx = -100, my = -100;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top = my + 'px';
  setTimeout(() => {
    cursorRing.style.left = mx + 'px';
    cursorRing.style.top = my + 'px';
  }, 60);
});

document.querySelectorAll('a, button, .pack-card, .feat-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.width = '20px'; cursor.style.height = '20px';
    cursor.style.background = 'var(--gold-light)';
    cursorRing.style.width = '52px'; cursorRing.style.height = '52px';
    cursorRing.style.opacity = '1';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.width = '12px'; cursor.style.height = '12px';
    cursor.style.background = 'var(--gold)';
    cursorRing.style.width = '36px'; cursorRing.style.height = '36px';
    cursorRing.style.opacity = '0.6';
  });
});

// ── NAVBAR SCROLL ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.style.background = 'rgba(8,8,8,0.97)';
    navbar.style.borderBottomColor = 'rgba(201,168,76,0.2)';
  } else {
    navbar.style.background = 'linear-gradient(to bottom, rgba(8,8,8,0.95), transparent)';
    navbar.style.borderBottomColor = 'rgba(201,168,76,0.1)';
  }
});

// ── MOBILE MENU ──
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('mobileMenu').classList.add('open');
});
document.getElementById('closeMenu').addEventListener('click', () => {
  document.getElementById('mobileMenu').classList.remove('open');
});
document.querySelectorAll('.mobile-menu a').forEach(a => {
  a.addEventListener('click', () => document.getElementById('mobileMenu').classList.remove('open'));
});

// ── SCROLL REVEAL ──
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      entry.target.style.pointerEvents = 'auto';
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('[data-aos]').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(40px)';
  el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
  el.style.pointerEvents = 'none';
  observer.observe(el);
});

// ── STAT COUNTER ANIMATION ──
function animateCounter(el, target, suffix = '') {
  let start = 0;
  const duration = 1800;
  const step = timestamp => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target).toLocaleString() + suffix;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const statsObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const statNums = document.querySelectorAll('.stat-num');
      statNums[0] && animateCounter(statNums[0], 120, 'K+');
      statsObserver.disconnect();
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

// ── SMOOTH PACK CARD PARALLAX ──
document.querySelectorAll('.pack-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translateY(-8px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
    card.style.transition = 'transform 0.1s ease';
  });
  card.addEventListener('mouseleave', () => {
    const isFeatured = card.classList.contains('featured');
    card.style.transform = isFeatured ? 'scale(1.03)' : 'translateY(0)';
    card.style.transition = 'transform 0.4s ease';
  });
});

// ── FAQ ACCORDION ──
document.querySelectorAll('.faq-q').forEach(function(btn) {
  btn.addEventListener('click', function() {
    var faqItem = this.closest('.faq-item');
    var answer = faqItem.querySelector('.faq-a');
    var isOpen = this.classList.contains('open');

    // Close all first
    document.querySelectorAll('.faq-item').forEach(function(item) {
      item.querySelector('.faq-q').classList.remove('open');
      var a = item.querySelector('.faq-a');
      a.style.maxHeight = '0px';
      a.style.paddingBottom = '0px';
    });

    // If it was closed, open it
    if (!isOpen) {
      this.classList.add('open');
      // Force a reflow so transition plays
      answer.offsetHeight;
      answer.style.maxHeight = (answer.scrollHeight + 20) + 'px';
      answer.style.paddingBottom = '1.2rem';
    }
  });
});

// ── FLOAT IG HIDE ON SCROLL TO FOOTER ──
const floatIg = document.getElementById('floatIg');
if (floatIg) {
  window.addEventListener('scroll', () => {
    const footer = document.querySelector('footer');
    if (footer) {
      const footerTop = footer.getBoundingClientRect().top;
      floatIg.style.opacity = footerTop < window.innerHeight ? '0' : '1';
      floatIg.style.pointerEvents = footerTop < window.innerHeight ? 'none' : 'auto';
    }
  });
}
