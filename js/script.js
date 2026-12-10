document.addEventListener('DOMContentLoaded', () => {
  const heroSection = document.querySelector('.hero');
  const heroImage = document.getElementById('hero-parallax-img');

  // Subtle 3D mouse-tracking parallax effect on your portrait
  if (heroSection && heroImage) {
    heroSection.addEventListener('mousemove', (e) => {
      const { width, height } = heroSection.getBoundingClientRect();
      const offsetX = (e.clientX / width - 0.5) * 20; // Max 20px tilt
      const offsetY = (e.clientY / height - 0.5) * 15;

      heroImage.style.transform = `translate(${-offsetX}px, ${-offsetY}px)`;
    });

    // Reset smoothly when mouse leaves the hero section
    heroSection.addEventListener('mouseleave', () => {
      heroImage.style.transform = 'translate(0px, 0px)';
    });
  }
});

// Navigation
document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // 1. Mobile Menu Toggle
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      navToggle.classList.toggle('active');
      navToggle.setAttribute('aria-expanded', isOpen);
    });

    // Close mobile menu when a link is clicked
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Sticky Scroll Shadow & Active Link Highlighting
  window.addEventListener('scroll', () => {
    if (navbar) {
      if (window.scrollY > 20) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
  });
});

// Footer Code
document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic Copyright Year
  const yearSpan = document.getElementById('current-year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // 2. Smooth Scroll Back to Top
  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
});