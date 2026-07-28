document.addEventListener('DOMContentLoaded', function() {
  try {
    document.documentElement.classList.add('js');

  // Header scroll effect
  const header = document.getElementById('header');
  window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Mobile menu toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const nav = document.getElementById('nav');
  mobileToggle.addEventListener('click', function() {
    mobileToggle.classList.toggle('active');
    nav.classList.toggle('open');
  });

  // Close mobile menu on link click
  document.querySelectorAll('.nav-link').forEach(function(link) {
    link.addEventListener('click', function() {
      mobileToggle.classList.remove('active');
      nav.classList.remove('open');
    });
  });

  // Active nav link on scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', function() {
    let current = '';
    sections.forEach(function(section) {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(function(link) {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  });

  // Scroll animations with Intersection Observer
  const animatedElements = document.querySelectorAll('[data-animate]');
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        const delay = entry.target.getAttribute('data-delay') || 0;
        setTimeout(function() {
          entry.target.classList.add('animated');
        }, parseInt(delay));
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  animatedElements.forEach(function(el) {
    observer.observe(el);
  });

  // Counter animation
  const counters = document.querySelectorAll('[data-count]');
  let countersAnimated = false;

  function animateCounters() {
    counters.forEach(function(counter) {
      const target = parseInt(counter.getAttribute('data-count'));
      const duration = 2000;
      const increment = target / (duration / 16);
      let current = 0;

      const updateCounter = function() {
        current += increment;
        if (current < target) {
          counter.textContent = Math.floor(current);
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = target;
        }
      };

      updateCounter();
    });
  }

  const statsSections = document.querySelectorAll('.stats-section, .stats-section-alt');

  statsSections.forEach(function(statsSection) {
    const statsObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting && !countersAnimated) {
          countersAnimated = true;
          animateCounters();
          statsObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    statsObserver.observe(statsSection);
  });

  // Lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.querySelector('.lightbox-img');
  const lightboxClose = document.querySelector('.lightbox-close');
  const galleryItems = document.querySelectorAll('.gallery-item, .hangar-item, .brgolat-item, .material-card');

  galleryItems.forEach(function(item) {
    item.addEventListener('click', function() {
      const img = item.querySelector('img');
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function(e) {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      closeLightbox();
    }
  });

  // Back to top button
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', function() {
    if (window.scrollY > 500) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });

  backToTop.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Contact form submission
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const name = document.getElementById('formName').value.trim();
      const phone = document.getElementById('formPhone').value.trim();
      const service = document.getElementById('formService').value;
      const message = document.getElementById('formMessage').value.trim();

      if (!name || !phone) {
        alert('الرجاء ملء جميع الحقول المطلوبة');
        return;
      }

      const whatsappMsg = `مرحبا، اسمي ${name}\nرقم الجوال: ${phone}\nالخدمة: ${service || 'غير محدد'}\nتفاصيل المشروع: ${message || 'لا توجد'}`;
      const whatsappUrl = `https://wa.me/966583772790?text=${encodeURIComponent(whatsappMsg)}`;
      window.open(whatsappUrl, '_blank');

      contactForm.reset();
    });
  }

  // Parallax effect on hero
  const heroBgImg = document.querySelector('.hero-bg-img');
  window.addEventListener('scroll', function() {
    const scrolled = window.scrollY;
    if (heroBgImg && scrolled < window.innerHeight) {
      heroBgImg.style.transform = 'scale(1.08) translateY(' + (scrolled * 0.3) + 'px)';
    }
  });

  // Testimonials carousel
  const testimonialPrev = document.querySelector('.testimonial-prev');
  const testimonialNext = document.querySelector('.testimonial-next');
  const testimonialsTrack = document.querySelector('.testimonials-track');

  if (testimonialsTrack && testimonialPrev && testimonialNext) {
    const card = testimonialsTrack.querySelector('.testimonial-card');
    const gap = 24;
    const scrollAmount = card ? card.offsetWidth + gap : 340;

    testimonialPrev.addEventListener('click', function() {
      testimonialsTrack.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });

    testimonialNext.addEventListener('click', function() {
      testimonialsTrack.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });
  }
  } catch (e) {
    console.error('JS Error:', e);
  }

});

// });