// ===== AOS INIT =====
AOS.init({ duration: 800, once: true, offset: 80 });

// ===== NAVBAR SCROLL =====
window.addEventListener('scroll', () => {
  const nav = document.getElementById('mainNav');
  if (window.scrollY > 60) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

// ===== BACK TO TOP =====
const backBtn = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    backBtn.classList.add('show');
  } else {
    backBtn.classList.remove('show');
  }
});
backBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== GALLERY LIGHTBOX =====
const galItems = document.querySelectorAll('.gal-item');
const imgModal = new bootstrap.Modal(document.getElementById('imgModal'));
const modalImg = document.getElementById('modalImg');

galItems.forEach(item => {
  item.addEventListener('click', () => {
    const src = item.querySelector('img').src;
    modalImg.src = src;
    imgModal.show();
  });
});

// ===== SMOOTH SCROLL FOR NAV LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // Close mobile menu if open
      const navMenu = document.getElementById('navMenu');
      if (navMenu.classList.contains('show')) {
        new bootstrap.Collapse(navMenu).hide();
      }
    }
  });
});

// ===== COUNTER ANIMATION =====
function animateCounter(el, target, duration = 2000) {
  let start = 0;
  const isRating = el.textContent.includes('★');
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      start = target;
      clearInterval(timer);
    }
    if (isRating) {
      el.textContent = start.toFixed(1) + '★';
    } else {
      el.textContent = Math.floor(start) + '+';
    }
  }, 16);
}

// Trigger counter when stats section is visible
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.stat-num').forEach(el => {
        const text = el.textContent;
        if (text.includes('500')) animateCounter(el, 500);
        else if (text.includes('50')) animateCounter(el, 50);
        else if (text.includes('10')) animateCounter(el, 10);
        else if (text.includes('4.8')) {
          let val = 0;
          const t = setInterval(() => {
            val += 0.1;
            if (val >= 4.8) { val = 4.8; clearInterval(t); }
            el.textContent = val.toFixed(1) + '★';
          }, 50);
        }
      });
      statsObserver.disconnect();
    }
  });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats-section');
if (statsSection) statsObserver.observe(statsSection);
