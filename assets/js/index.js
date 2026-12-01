document.addEventListener('DOMContentLoaded', () => {
  const navbarContainer = document.querySelector('.navbar-container');
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const body = document.body;

  const backdrop = document.createElement('div');
  backdrop.className = 'menu-backdrop';
  body.appendChild(backdrop);

  let ticking = false;
  let isScrolled = false;

  const updateNavbar = () => {
    const shouldScroll = window.scrollY > 24;
    if (shouldScroll !== isScrolled && navbarContainer) {
      isScrolled = shouldScroll;
      navbarContainer.classList.toggle('scrolled', isScrolled);
    }
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateNavbar);
      ticking = true;
    }
  }, { passive: true });

  updateNavbar();

  let isAnimating = false;

  const toggleMenu = (forceState) => {
    if (!menuToggle || !mobileMenu || isAnimating) return;
    
    const isOpen = typeof forceState === 'boolean'
      ? forceState
      : !mobileMenu.classList.contains('open');

    isAnimating = true;

    if (isOpen) {
      body.classList.add('menu-open');
      menuToggle.classList.add('open');
      mobileMenu.classList.add('open');
      menuToggle.setAttribute('aria-expanded', 'true');
      
      setTimeout(() => {
        isAnimating = false;
      }, 500);
    } else {
      menuToggle.classList.remove('open');
      mobileMenu.classList.remove('open');
      body.classList.remove('menu-open');
      menuToggle.setAttribute('aria-expanded', 'false');

      setTimeout(() => {
        isAnimating = false;
      }, 500);
    }
  };

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMenu();
    });

    backdrop.addEventListener('click', () => toggleMenu(false));

    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => toggleMenu(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
        toggleMenu(false);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 768 && mobileMenu.classList.contains('open')) {
        toggleMenu(false);
      }
    }, { passive: true });
  }

  const localTimeEl = document.getElementById('local-time');
  if (localTimeEl) {
    const updateClock = () => {
      try {
        const now = new Date();
        const formatter = new Intl.DateTimeFormat('id-ID', {
          timeZone: 'Asia/Jakarta',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false
        });
        localTimeEl.textContent = `${formatter.format(now)} WIB (UTC+7)`;
      } catch (err) {
        localTimeEl.textContent = 'WIB (UTC+7)';
      }
    };
    updateClock();
    setInterval(updateClock, 1000);
  }

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });

    revealElements.forEach(el => observer.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('active'));
  }
});
