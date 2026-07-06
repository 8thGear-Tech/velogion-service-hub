// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
  const navToggle = document.getElementById('navToggle');
  const mobileNav = document.getElementById('mobileNav');
  const primaryNav = document.querySelector('.primary-nav');
  const mobileNavLinks = mobileNav.querySelectorAll('a');

  // Toggle menu when hamburger is clicked
  navToggle.addEventListener('click', function() {
    const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', !isOpen);
    mobileNav.classList.toggle('is-open');
  });

  // Close menu when a link is clicked
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', function() {
      navToggle.setAttribute('aria-expanded', 'false');
      mobileNav.classList.remove('is-open');
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', function(event) {
    const isClickInsideNav = mobileNav.contains(event.target);
    const isClickOnToggle = navToggle.contains(event.target);
    
    if (!isClickInsideNav && !isClickOnToggle && mobileNav.classList.contains('is-open')) {
      navToggle.setAttribute('aria-expanded', 'false');
      mobileNav.classList.remove('is-open');
    }
  });

  // Handle window resize - close mobile menu when resizing to desktop
  window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
      navToggle.setAttribute('aria-expanded', 'false');
      mobileNav.classList.remove('is-open');
    }
  });
});

// Optional: Header shadow on scroll
document.addEventListener('DOMContentLoaded', function() {
  const header = document.getElementById('siteHeader');
  
  window.addEventListener('scroll', function() {
    if (window.scrollY > 10) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  });
});