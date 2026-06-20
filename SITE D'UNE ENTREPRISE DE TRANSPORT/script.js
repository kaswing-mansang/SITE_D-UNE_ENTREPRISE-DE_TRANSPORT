/* ===== SCRIPT.JS - Site Transport ===== */
/* Couleurs principales : Bleu #0056b3, Blanc #ffffff, Orange #ff8c00 */

document.addEventListener('DOMContentLoaded', function() {

  // ===== 1. BURGER MENU (MOBILE) =====
  const burger = document.querySelector('.burger');
  const navLinks = document.querySelector('.nav-links');

  if (burger) {
    burger.addEventListener('click', function() {
      navLinks.classList.toggle('open');
      // Animer le burger en croix
      const spans = burger.querySelectorAll('span');
      spans.forEach(s => s.classList.toggle('active'));
    });
  }

  // Fermer le menu après un clic sur un lien
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function() {
      navLinks.classList.remove('open');
    });
  });

  // ===== 2. ACTIVE LINK HIGHLIGHTING =====
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    }
  });

  // ===== 3. HERO CAROUSEL (INDEX.HTML) =====
  const heroSlides = document.querySelectorAll('.hero-slide');
  const indicators = document.querySelectorAll('.carousel-indicators span');
  const prevBtn = document.querySelector('.carousel-arrows .prev');
  const nextBtn = document.querySelector('.carousel-arrows .next');
  let currentSlide = 0;
  let autoSlideInterval;

  function showSlide(index) {
    if (!heroSlides.length) return;
    
    heroSlides.forEach(s => s.classList.remove('active'));
    indicators.forEach(i => i.classList.remove('active'));
    
    currentSlide = (index + heroSlides.length) % heroSlides.length;
    
    heroSlides[currentSlide].classList.add('active');
    if (indicators[currentSlide]) indicators[currentSlide].classList.add('active');
  }

  function nextSlide() { showSlide(currentSlide + 1); }
  function prevSlide() { showSlide(currentSlide - 1); }

  function startAutoSlide() {
    stopAutoSlide();
    autoSlideInterval = setInterval(nextSlide, 5000);
  }
  function stopAutoSlide() { clearInterval(autoSlideInterval); }

  // Event listeners pour le carrousel
  if (prevBtn) prevBtn.addEventListener('click', function() { prevSlide(); startAutoSlide(); });
  if (nextBtn) nextBtn.addEventListener('click', function() { nextSlide(); startAutoSlide(); });

  // Indicateurs cliquables
  if (indicators.length) {
    indicators.forEach((dot, idx) => {
      dot.addEventListener('click', function() { showSlide(idx); startAutoSlide(); });
    });
  }

  // Démarrer le carrousel automatique
  if (heroSlides.length) startAutoSlide();

  // ===== 4. CARROUSEL TÉMOIGNAGES (INDEX.HTML) =====
  const testiSlides = document.querySelectorAll('.testimonial-slide');
  const testiIndicators = document.querySelectorAll('.testimonials-indicators span');
  const testiPrev = document.querySelector('.testimonials-arrows .testi-prev');
  const testiNext = document.querySelector('.testimonials-arrows .testi-next');
  const testiTrack = document.querySelector('.testimonials-track');
  let currentTesti = 0;
  let autoTestiInterval;

  function showTestimonial(index) {
    if (!testiSlides.length) return;

    testiSlides.forEach(s => s.classList.remove('active'));
    testiIndicators.forEach(i => i.classList.remove('active'));

    currentTesti = (index + testiSlides.length) % testiSlides.length;

    testiSlides[currentTesti].classList.add('active');
    if (testiIndicators[currentTesti]) testiIndicators[currentTesti].classList.add('active');

    // Déplacer le track
    if (testiTrack) {
      testiTrack.style.transform = `translateX(-${currentTesti * 100}%)`;
    }
  }

  function nextTestimonial() { showTestimonial(currentTesti + 1); }
  function prevTestimonial() { showTestimonial(currentTesti - 1); }

  function startAutoTesti() {
    stopAutoTesti();
    autoTestiInterval = setInterval(nextTestimonial, 6000);
  }
  function stopAutoTesti() { clearInterval(autoTestiInterval); }

  if (testiPrev) testiPrev.addEventListener('click', function() { prevTestimonial(); startAutoTesti(); });
  if (testiNext) testiNext.addEventListener('click', function() { nextTestimonial(); startAutoTesti(); });

  if (testiIndicators.length) {
    testiIndicators.forEach((dot, idx) => {
      dot.addEventListener('click', function() { showTestimonial(idx); startAutoTesti(); });
    });
  }

  if (testiSlides.length) startAutoTesti();

  // ===== 5. CONTACT FORM VALIDATION =====
  const contactForm = document.querySelector('.contact-form form');
  const formSuccess = document.querySelector('.form-success');

  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();

      // Validation simple
      const name = contactForm.querySelector('#name');
      const email = contactForm.querySelector('#email');
      const message = contactForm.querySelector('#message');
      let valid = true;

      // Réinitialiser les erreurs
      contactForm.querySelectorAll('.form-group input, .form-group textarea').forEach(el => {
        el.style.borderColor = '';
      });

      if (name && name.value.trim() === '') {
        name.style.borderColor = '#dc3545';
        valid = false;
      }
      if (email && email.value.trim() === '') {
        email.style.borderColor = '#dc3545';
        valid = false;
      } else if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        email.style.borderColor = '#dc3545';
        valid = false;
      }
      if (message && message.value.trim() === '') {
        message.style.borderColor = '#dc3545';
        valid = false;
      }

      if (valid) {
        // Afficher le message de succès
        if (formSuccess) {
          formSuccess.classList.add('show');
          contactForm.reset();
          setTimeout(() => formSuccess.classList.remove('show'), 5000);
        } else {
          alert('Merci pour votre message ! Nous vous répondrons dans les plus brefs délais.');
          contactForm.reset();
        }
      } else {
        alert('Veuillez remplir tous les champs obligatoires correctement.');
      }
    });
  }

  // ===== 6. ANIMATION DES STATISTIQUES (INDEX) =====
  const statNumbers = document.querySelectorAll('.stat-item h3');
  
  function animateStats() {
    statNumbers.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-target'));
      if (!target) return;
      
      const increment = Math.ceil(target / 60); // Animé sur ~60 frames
      let current = 0;
      
      const updateCounter = setInterval(() => {
        current += increment;
        if (current >= target) {
          stat.textContent = target + (stat.textContent.includes('+') ? '+' : '');
          clearInterval(updateCounter);
        } else {
          stat.textContent = current + (stat.textContent.includes('+') ? '+' : '');
        }
      }, 30);
    });
  }

  // Observer pour lancer l'animation des stats au scroll
  const statsSection = document.querySelector('.stats-section');
  if (statsSection && statNumbers.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateStats();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    
    observer.observe(statsSection);
  }

  // ===== 7. SCROLL SMOOTH POUR LES LIENS ANCRES =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

});