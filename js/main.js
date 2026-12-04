// ============================================
//   PITHORAGARH RESORT — MAIN JAVASCRIPT
// ============================================

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 80) {
    navbar.classList.add('scrolled');
    document.getElementById('scrollTop').classList.add('visible');
  } else {
    navbar.classList.remove('scrolled');
    document.getElementById('scrollTop').classList.remove('visible');
  }
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('active');
});
// Close menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('active');
  });
});

// ===== HERO SLIDER =====
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

if (slides.length > 0 && dots.length > 0) {
  function goToSlide(index) {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
  }

  let sliderInterval = setInterval(() => goToSlide(currentSlide + 1), 5000);

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      clearInterval(sliderInterval);
      goToSlide(parseInt(dot.dataset.slide));
      sliderInterval = setInterval(() => goToSlide(currentSlide + 1), 5000);
    });
  });
}

// ===== BOOKING TABS =====
function switchTab(e, type) {
  if (typeof e === 'string') { type = e; e = window.event; }
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
  
  if (e && e.currentTarget) e.currentTarget.classList.add('active');
  document.getElementById('tab-' + type).classList.add('active');
}

// ===== SET MIN DATE FOR DATE INPUTS =====
document.addEventListener('DOMContentLoaded', () => {
  const today = new Date().toISOString().split('T')[0];
  document.querySelectorAll('input[type="date"]').forEach(input => {
    input.min = today;
  });

  // Check-in / Check-out link
  const checkIn = document.getElementById('checkIn');
  const checkOut = document.getElementById('checkOut');
  if (checkIn && checkOut) {
    checkIn.addEventListener('change', () => {
      checkOut.min = checkIn.value;
      if (checkOut.value && checkOut.value <= checkIn.value) {
        const nextDay = new Date(checkIn.value);
        nextDay.setDate(nextDay.getDate() + 1);
        checkOut.value = nextDay.toISOString().split('T')[0];
      }
    });
  }
});

// ===== BOOKING FORM SUBMIT — WhatsApp Direct =====
const WHATSAPP_NUMBER = '919509279250'; // Hotel WhatsApp number

function submitBooking(event, type) {
  event.preventDefault();
  const form = event.target;
  const inputs = form.querySelectorAll('input, select, textarea');

  // Collect all form fields
  let details = '';
  inputs.forEach(el => {
    if (el.value && el.placeholder !== '' || el.tagName === 'SELECT') {
      const label = el.closest('.form-group')?.querySelector('label')?.innerText || '';
      if (el.value) details += `• ${label.replace(/[^\w\s]/g,'').trim()}: ${el.value}\n`;
    }
  });

  // Build WhatsApp message per booking type
  const prefix = {
    hotel:    '🏨 *HOTEL BOOKING REQUEST*\nPithora Garh Hotel & Resort, Jodhpur\n\n',
    wedding:  '💍 *WEDDING BOOKING REQUEST*\nPithora Garh Hotel & Resort, Jodhpur\n\n',
    function: '🎉 *NIGHT FUNCTION BOOKING*\nPithora Garh Hotel & Resort, Jodhpur\n\n'
  };

  const message = encodeURIComponent(
    (prefix[type] || '') + (details || 'New booking enquiry') + '\n📞 Please confirm my booking. Thank you!'
  );

  // Open WhatsApp
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');

  // Also show success modal
  const titles = {
    hotel: '🏨 Redirecting to WhatsApp!',
    wedding: '💍 Redirecting to WhatsApp!',
    function: '🎉 Redirecting to WhatsApp!'
  };
  const msgs = {
    hotel: 'WhatsApp खुल रहा है — आपकी booking details send हो जाएगी। Hotel 24 घंटे में confirm करेगा।',
    wedding: 'WhatsApp खुल रहा है — आपकी wedding booking details send होगी। Team जल्द contact करेगी।',
    function: 'WhatsApp खुल रहा है — आपका night function request send होगा।'
  };
  document.getElementById('modalTitle').textContent = titles[type];
  document.getElementById('modalMsg').textContent = msgs[type];
  document.getElementById('successModal').classList.add('open');
  form.reset();
}

function closeModal() {
  document.getElementById('successModal').classList.remove('open');
}

// Close modal on overlay click
document.getElementById('successModal').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});

// ===== GALLERY FILTER =====
function filterGallery(e, category) {
  if (typeof e === 'string') { category = e; e = window.event; }
  document.querySelectorAll('.gtab').forEach(tab => tab.classList.remove('active'));
  if (e && e.currentTarget) e.currentTarget.classList.add('active');
  
  document.querySelectorAll('#galleryGrid .gal-item').forEach(item => {
    if (category === 'all' || item.classList.contains(category)) {
      item.classList.remove('hidden');
    } else {
      item.classList.add('hidden');
    }
  });
}

// ===== LIGHTBOX =====
function openLightbox(el) {
  const img = el.querySelector('img');
  document.getElementById('lb-img').src = img.src;
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

// Close lightbox on ESC
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeLightbox();
    closeModal();
  }
});

// ===== SCROLL TO TOP =====
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== SMOOTH SCROLL for anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80; // navbar height
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Apply animation to cards
document.addEventListener('DOMContentLoaded', () => {
  const animateEls = document.querySelectorAll('.room-card, .event-card, .amenity-card, .pkg-card, .testi-card, .gal-item');
  animateEls.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = `opacity 0.45s ease ${(i % 6) * 0.05}s, transform 0.45s ease ${(i % 6) * 0.05}s`;
    observer.observe(el);
  });
});

// ===== ACTIVE NAV LINK on scroll =====
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === '#' + current) {
      link.style.color = '#c9a84c';
    }
  });
});

console.log('🏰 Pithoragarh Resort Jodhpur — Website Loaded Successfully!');
