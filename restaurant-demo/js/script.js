/**
 * MATI – The Taste of Odisha | Interactive Frontend Logic
 * Pure Vanilla JavaScript (ES6+)
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  initDynamicYear();
  initHeaderAndBackToTop();
  initMobileNav();
  initActiveSectionSpy();
  initMenuFilters();
  initGalleryLightbox();
  initReservationForm();
  initScrollReveal();
});

/**
 * Sets the dynamic copyright year in the footer.
 */
function initDynamicYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/**
 * Controls sticky header elevation and the back-to-top button visibility.
 */
function initHeaderAndBackToTop() {
  const header = document.getElementById('site-header');
  const backToTopBtn = document.getElementById('back-to-top');

  const onScroll = () => {
    const y = window.scrollY;
    if (header) {
      header.classList.toggle('is-scrolled', y > 16);
    }
    if (backToTopBtn) {
      backToTopBtn.hidden = y < 480;
    }
  };

  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({
        top: 0,
        behavior: reducedMotion ? 'auto' : 'smooth'
      });
    });
  }
}

/**
 * Accessible mobile drawer with Escape handling, backdrop close, and focus trap.
 */
function initMobileNav() {
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const closeBtn = document.getElementById('mobile-nav-close');
  const backdrop = document.getElementById('mobile-nav-backdrop');

  if (!menuToggle || !mobileNav || !closeBtn) return;

  const navLinks = mobileNav.querySelectorAll('.mobile-nav-link, .mobile-nav-cta');
  const backgroundRegions = [
    document.getElementById('site-header'),
    document.getElementById('main-content'),
    document.getElementById('site-footer')
  ].filter(Boolean);

  let isOpen = false;

  const setBackgroundInert = (shouldInert) => {
    backgroundRegions.forEach((region) => {
      if ('inert' in region) {
        region.inert = shouldInert;
      }
      if (shouldInert) {
        region.setAttribute('aria-hidden', 'true');
      } else {
        region.removeAttribute('aria-hidden');
      }
    });
  };

  const getFocusable = () =>
    Array.from(
      mobileNav.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    );

  const openMenu = () => {
    if (isOpen) return;
    isOpen = true;
    setBackgroundInert(true);
    mobileNav.hidden = false;
    mobileNav.setAttribute('aria-hidden', 'false');
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('modal-open');
    closeBtn.focus();
  };

  const closeMenu = (restoreFocus = true) => {
    if (!isOpen) return;
    isOpen = false;
    setBackgroundInert(false);
    mobileNav.hidden = true;
    mobileNav.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('modal-open');
    if (restoreFocus) {
      menuToggle.focus();
    }
  };

  menuToggle.addEventListener('click', openMenu);
  closeBtn.addEventListener('click', () => closeMenu(true));

  if (backdrop) {
    backdrop.addEventListener('click', () => closeMenu(true));
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const targetHref = link.getAttribute('href');
      closeMenu(false);
      if (targetHref && targetHref.startsWith('#')) {
        const targetSection = document.getElementById(targetHref.slice(1));
        if (targetSection) {
          requestAnimationFrame(() => {
            targetSection.focus({ preventScroll: true });
          });
        }
      }
    });
  });

  document.addEventListener('keydown', (event) => {
    if (!isOpen) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      closeMenu(true);
      return;
    }

    if (event.key === 'Tab') {
      const focusable = getFocusable();
      if (focusable.length === 0) return;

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
    if (isOpen && window.innerWidth > 960) {
      closeMenu(false);
    }
  });
}

/**
 * Updates active navigation link styling based on visible section.
 */
function initActiveSectionSpy() {
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');

  if (sections.length === 0 || navLinks.length === 0) return;

  const setActive = (id) => {
    navLinks.forEach((link) => {
      const matches = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('is-active', matches);
    });
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-32% 0px -58% 0px',
        threshold: 0
      }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  window.addEventListener(
    'scroll',
    () => {
      if (window.scrollY < 40) {
        setActive('home');
        return;
      }
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8;
      if (atBottom) {
        setActive(sections[sections.length - 1].id);
      }
    },
    { passive: true }
  );
}

/**
 * Interactive category filtering for the traditional Odia menu.
 */
function initMenuFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const menuCards = document.querySelectorAll('#menu-grid .menu-card');
  const statusEl = document.getElementById('menu-filter-status');

  if (filterBtns.length === 0 || menuCards.length === 0) return;

  const categoryLabels = {
    all: 'all traditional dishes',
    'main-course': 'Main Course dishes',
    'traditional-meals': 'Traditional Meals',
    sweets: 'Sweets',
    beverages: 'Beverages'
  };

  const applyFilter = (category) => {
    let visibleCount = 0;

    menuCards.forEach((card) => {
      const cardCat = card.getAttribute('data-category');
      const shouldShow = category === 'all' || cardCat === category;
      card.hidden = !shouldShow;

      if (shouldShow) {
        visibleCount += 1;
        card.classList.add('is-visible');
      }
    });

    filterBtns.forEach((btn) => {
      const isSelected = btn.getAttribute('data-filter') === category;
      btn.classList.toggle('is-active', isSelected);
      btn.setAttribute('aria-pressed', String(isSelected));
    });

    if (statusEl) {
      const label = categoryLabels[category] || 'dishes';
      statusEl.textContent = `Showing ${visibleCount} ${label}.`;
    }
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.getAttribute('data-filter') || 'all';
      applyFilter(category);
    });
  });
}

/**
 * Accessible lightbox modal for the restaurant photo gallery.
 */
function initGalleryLightbox() {
  const items = Array.from(document.querySelectorAll('#gallery-grid .gallery-item'));
  const lightbox = document.getElementById('gallery-lightbox');
  const backdrop = document.getElementById('lightbox-backdrop');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');
  const imgEl = document.getElementById('lightbox-img');
  const captionEl = document.getElementById('lightbox-caption');

  if (items.length === 0 || !lightbox || !closeBtn || !imgEl || !captionEl) return;

  const backgroundRegions = [
    document.getElementById('site-header'),
    document.getElementById('main-content'),
    document.getElementById('site-footer')
  ].filter(Boolean);

  let currentIndex = 0;
  let lastTrigger = null;

  const setBackgroundInert = (shouldInert) => {
    backgroundRegions.forEach((region) => {
      if ('inert' in region) {
        region.inert = shouldInert;
      }
      if (shouldInert) {
        region.setAttribute('aria-hidden', 'true');
      } else {
        region.removeAttribute('aria-hidden');
      }
    });
  };

  const renderSlide = (index) => {
    currentIndex = (index + items.length) % items.length;
    const item = items[currentIndex];
    const thumb = item.querySelector('img');
    imgEl.src = item.getAttribute('data-full') || (thumb ? thumb.src : '');
    imgEl.alt = thumb ? thumb.alt : '';
    captionEl.textContent = item.getAttribute('data-caption') || '';
  };

  const openLightbox = (index, triggerEl) => {
    lastTrigger = triggerEl;
    renderSlide(index);
    setBackgroundInert(true);
    lightbox.hidden = false;
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    closeBtn.focus();
  };

  const closeLightbox = () => {
    if (lightbox.hidden) return;
    setBackgroundInert(false);
    lightbox.hidden = true;
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastTrigger) {
      lastTrigger.focus();
    }
  };

  items.forEach((item, index) => {
    item.addEventListener('click', () => openLightbox(index, item));
  });

  closeBtn.addEventListener('click', closeLightbox);
  if (backdrop) backdrop.addEventListener('click', closeLightbox);
  if (prevBtn) prevBtn.addEventListener('click', () => renderSlide(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => renderSlide(currentIndex + 1));

  const getLightboxFocusable = () =>
    Array.from(
      lightbox.querySelectorAll('button:not([disabled]), [tabindex]:not([tabindex="-1"])')
    );

  document.addEventListener('keydown', (event) => {
    if (lightbox.hidden) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      closeLightbox();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      renderSlide(currentIndex - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      renderSlide(currentIndex + 1);
    } else if (event.key === 'Tab') {
      const focusable = getLightboxFocusable();
      if (focusable.length === 0) return;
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
}

/**
 * Reservation enquiry form validation & honest demo-only feedback.
 */
function initReservationForm() {
  const form = document.getElementById('reservation-form');
  const feedbackBox = document.getElementById('reservation-feedback');
  const dateInput = document.getElementById('res-date');

  if (!form || !feedbackBox) return;

  const todayISO = new Date().toISOString().split('T')[0];
  if (dateInput) {
    dateInput.setAttribute('min', todayISO);
  }

  const fields = {
    fullName: {
      input: document.getElementById('res-name'),
      error: document.getElementById('err-res-name'),
      validate: (val) =>
        val.trim().length >= 2 ? '' : 'Please enter your full name (at least 2 characters).'
    },
    phone: {
      input: document.getElementById('res-phone'),
      error: document.getElementById('err-res-phone'),
      validate: (val) => {
        const digits = val.replace(/\D/g, '');
        return digits.length >= 10 && digits.length <= 15
          ? ''
          : 'Please enter a valid phone number (10–15 digits).';
      }
    },
    email: {
      input: document.getElementById('res-email'),
      error: document.getElementById('err-res-email'),
      validate: (val) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim())
          ? ''
          : 'Please enter a valid email address.'
    },
    guests: {
      input: document.getElementById('res-guests'),
      error: document.getElementById('err-res-guests'),
      validate: (val) => (val.trim() !== '' ? '' : 'Please select the number of guests.')
    },
    preferredDate: {
      input: dateInput,
      error: document.getElementById('err-res-date'),
      validate: (val) => {
        if (!val) return 'Please choose a preferred date.';
        if (val < todayISO) return 'Please select today or a future date.';
        return '';
      }
    },
    preferredTime: {
      input: document.getElementById('res-time'),
      error: document.getElementById('err-res-time'),
      validate: (val) => (val.trim() !== '' ? '' : 'Please select a preferred dining time.')
    }
  };

  const setError = (field, message) => {
    if (!field.input || !field.error) return;
    field.error.textContent = message;
    if (message) {
      field.input.setAttribute('aria-invalid', 'true');
    } else {
      field.input.removeAttribute('aria-invalid');
    }
  };

  Object.values(fields).forEach((field) => {
    if (!field.input) return;
    const evt = field.input.tagName === 'SELECT' || field.input.type === 'date' ? 'change' : 'input';
    field.input.addEventListener(evt, () => {
      if (field.input.hasAttribute('aria-invalid')) {
        setError(field, field.validate(field.input.value));
      }
      if (!feedbackBox.hidden) {
        feedbackBox.hidden = true;
      }
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    let firstInvalid = null;
    Object.values(fields).forEach((field) => {
      if (!field.input) return;
      const err = field.validate(field.input.value);
      setError(field, err);
      if (err && !firstInvalid) {
        firstInvalid = field.input;
      }
    });

    if (firstInvalid) {
      feedbackBox.hidden = true;
      firstInvalid.focus();
      return;
    }

    const name = fields.fullName.input.value.trim();
    const guests = fields.guests.input.value;
    const date = fields.preferredDate.input.value;
    const time = fields.preferredTime.input.value;

    feedbackBox.replaceChildren();
    const title = document.createElement('strong');
    title.textContent = 'Demo Form Preview — No Real Reservation Submitted: ';
    const body = document.createTextNode(
      `Thank you, ${name}. Your sample enquiry (${guests} on ${date} at ${time}) passed client-side validation. ` +
      'Because MATI is a static portfolio demonstration with no backend connected, no table booking has been sent or confirmed.'
    );
    feedbackBox.append(title, body);
    feedbackBox.hidden = false;

    form.reset();
  });
}

/**
 * Progressive-enhancement scroll reveal respecting reduced motion.
 */
function initScrollReveal() {
  const revealEls = document.querySelectorAll('[data-reveal]');
  if (revealEls.length === 0) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const thresholdY = window.innerHeight * 0.95;
  revealEls.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (el.closest('#home') || rect.top <= thresholdY) {
      el.classList.add('is-visible');
    }
  });

  document.documentElement.classList.add('js-reveal-ready');

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      rootMargin: '0px 0px -8% 0px',
      threshold: 0.08
    }
  );

  revealEls.forEach((el) => {
    if (!el.classList.contains('is-visible')) {
      observer.observe(el);
    }
  });
}
