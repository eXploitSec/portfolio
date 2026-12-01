document.addEventListener('DOMContentLoaded', () => {
  const navbarContainer = document.querySelector('.navbar-container');
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const body = document.body;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let backdrop = document.querySelector('.menu-backdrop');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.className = 'menu-backdrop';
    body.appendChild(backdrop);
  }

  let scrollFrame = 0;
  const updateNavbar = () => {
    if (navbarContainer) navbarContainer.classList.toggle('scrolled', window.scrollY > 24);
    scrollFrame = 0;
  };

  window.addEventListener('scroll', () => {
    if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateNavbar);
  }, { passive: true });
  updateNavbar();

  const setMenu = (open) => {
    if (!menuToggle || !mobileMenu) return;
    const shouldOpen = Boolean(open);
    menuToggle.classList.toggle('open', shouldOpen);
    mobileMenu.classList.toggle('open', shouldOpen);
    body.classList.toggle('menu-open', shouldOpen);
    menuToggle.setAttribute('aria-expanded', String(shouldOpen));
    mobileMenu.setAttribute('aria-hidden', String(!shouldOpen));
    if (shouldOpen) {
      const firstLink = mobileMenu.querySelector('a');
      if (firstLink && window.innerWidth <= 768) {
        window.setTimeout(() => firstLink.focus({ preventScroll: true }), reducedMotion ? 0 : 180);
      }
    } else {
      menuToggle.focus({ preventScroll: true });
    }
  };

  if (menuToggle && mobileMenu) {
    mobileMenu.setAttribute('aria-hidden', 'true');
    menuToggle.addEventListener('click', (event) => {
      event.stopPropagation();
      setMenu(!mobileMenu.classList.contains('open'));
    });

    backdrop.addEventListener('click', () => setMenu(false));
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenu(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && mobileMenu.classList.contains('open')) {
        setMenu(false);
      }
      if (event.key === 'Tab' && mobileMenu.classList.contains('open') && window.innerWidth <= 768) {
        const focusable = [...mobileMenu.querySelectorAll('a[href], button:not([disabled])')];
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 768) setMenu(false);
    }, { passive: true });
  }

  const localTimeEl = document.getElementById('local-time');
  if (localTimeEl) {
    const formatter = new Intl.DateTimeFormat('id-ID', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });
    const updateClock = () => {
      localTimeEl.textContent = `${formatter.format(new Date())} WIB (UTC+7)`;
    };
    updateClock();
    window.setInterval(updateClock, 1000);
  }

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    });
  }

  const revealElements = document.querySelectorAll('.reveal');
  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((element) => element.classList.add('active'));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -35px 0px' });
    revealElements.forEach((element) => revealObserver.observe(element));
  }

  const interactiveCards = document.querySelectorAll('.service-card');
  interactiveCards.forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--pointer-x', `${event.clientX - rect.left}px`);
      card.style.setProperty('--pointer-y', `${event.clientY - rect.top}px`);
    }, { passive: true });
  });

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
      history.replaceState(null, '', anchor.getAttribute('href'));
    });
  });
});
