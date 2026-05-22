document.addEventListener('DOMContentLoaded', function() {
  // Mobile menu toggle
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  // Close menu on link click (mobile)
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });

  // Smooth scroll for navigation links (older Safari fallback)
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Scroll reveal animation
  const revealElements = document.querySelectorAll('.service-card, .gallery-item, .testimonial-card, .about-image, .about-text');
  const revealOptions = { threshold: 0.15 };

  const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  };

  const observer = new IntersectionObserver(revealCallback, revealOptions);
  revealElements.forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });

  // Contact form handling (simulated)
  const form = document.getElementById('contactForm');
  const formMessage = document.getElementById('formMessage');

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    // Basic validation
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
      displayFormMessage('Veuillez remplir tous les champs obligatoires.', 'error');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      displayFormMessage('Adresse email invalide.', 'error');
      return;
    }

    // Simulate submission (replace with actual AJAX later)
    formMessage.innerHTML = '';
    displayFormMessage('Message envoyé avec succès ! Nous vous répondrons rapidement.', 'success');
    form.reset();

    // Here you could add an AJAX POST to a backend endpoint
  });

  function displayFormMessage(msg, type) {
    formMessage.textContent = msg;
    formMessage.style.color = type === 'success' ? '#2d6a4f' : '#d00000';
    setTimeout(() => { formMessage.textContent = ''; }, 5000);
  }
});
