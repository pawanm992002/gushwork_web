/**
 * script.js – Mangalam HDPE Pipes Product Page
 *
 * Features:
 *  1. Sticky header (slides in when hero scrolls past viewport)
 *  2. Hero image carousel with thumbnail navigation + prev/next arrows
 *  3. Image zoom (magnifier lens + result panel) on carousel hover
 *  4. Applications section carousel (prev/next)
 *  5. Manufacturing process tab switching
 *  6. Mobile navigation toggle
 */

'use strict';

/* ============================================================
   DATA – Carousel images
   Using Unsplash URLs as placeholder product images
   ============================================================ */
const carouselImages = [
  {
    src: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=85',
    alt: 'HDPE pipe installation on water surface'
  },
  {
    src: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=85',
    alt: 'Industrial HDPE pipe manufacturing'
  },
  {
    src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=85',
    alt: 'HDPE pipe technical specifications'
  },
  {
    src: 'https://images.unsplash.com/photo-1565814636199-ae8133055c1c?w=800&q=85',
    alt: 'HDPE pipe coil product'
  },
  {
    src: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=85',
    alt: 'Pipe installation in field'
  },
  {
    src: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=85',
    alt: 'Close-up pipe detail'
  }
];

/* ============================================================
   DATA – Manufacturing process tabs
   ============================================================ */
const processData = {
  raw:       { title: 'High-Grade Raw Material Selection',   desc: 'Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness and wall thickness uniformity.',             points: ['PE100 grade material', 'Optimal molecular weight distribution'],              img: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=700&q=80' },
  extrusion: { title: 'Precision Extrusion Process',         desc: 'State-of-the-art twin-screw extruders melt and homogenise PE100 compound at precisely controlled temperatures and pressures.',                   points: ['Twin-screw extruder technology', 'Controlled melt temperature'],               img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=700&q=80' },
  cooling:   { title: 'Controlled Cooling System',           desc: 'Uniform water-bath cooling locks in molecular structure and ensures consistent wall thickness across the entire pipe length.',                      points: ['Multi-stage water bath', 'Temperature-controlled process'],                   img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=700&q=80' },
  sizing:    { title: 'Vacuum Sizing & Calibration',         desc: 'Precision vacuum sizing calibrators ensure that outer diameter tolerances stay within ±0.2% of the nominal dimension.',                            points: ['ISO 4427 tolerance compliance', 'Inline dimensional checks'],                 img: 'https://images.unsplash.com/photo-1565814636199-ae8133055c1c?w=700&q=80' },
  quality:   { title: 'Quality Control & Testing',           desc: 'Every batch undergoes hydrostatic pressure testing, impact testing, and dimensional verification per IS 5984 / ISO 4427 standards.',                points: ['Hydrostatic pressure test', '100% batch traceability'],                       img: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=700&q=80' },
  marking:   { title: 'Identification Marking',              desc: 'Permanent hot-stamping or inkjet marking includes pipe class, pressure rating, date of manufacture, and certification logos for full traceability.', points: ['IS / ISO certification marks', 'Lot number & date code'],                    img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=700&q=80' },
  cutting:   { title: 'Precision Cutting & Length Control',  desc: 'CNC-controlled flying saws produce burr-free cuts at exact programmed lengths with squareness tolerances within 0.5°.',                             points: ['CNC flying saw', 'Custom lengths available'],                                img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=700&q=80' },
  packaging: { title: 'Packaging & Dispatch',                desc: 'Pipes are bundled, banded, and wrapped with UV-resistant PE film. Coils are strapped on wooden pallets for safe long-distance transport.',           points: ['UV-resistant PE film wrap', 'Export-grade wooden pallet bundling'],           img: 'https://images.unsplash.com/photo-1565814636199-ae8133055c1c?w=700&q=80' }
};

/* ============================================================
   1. STICKY HEADER
   Shows when the main navigation scrolls out of viewport
   ============================================================ */
(function initStickyHeader() {
  const stickyHeader = document.getElementById('stickyHeader');
  const mainNav      = document.getElementById('mainNav');
  if (!stickyHeader || !mainNav) return;

  let lastScrollY  = 0;
  let ticking      = false;

  function onScroll() {
    lastScrollY = window.scrollY;
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  }

  function update() {
    const navBottom = mainNav.getBoundingClientRect().bottom;

    if (navBottom < 0) {
      // Nav is above viewport – show sticky header
      stickyHeader.classList.add('visible');
      stickyHeader.setAttribute('aria-hidden', 'false');
    } else {
      // Nav is still visible – hide sticky header
      stickyHeader.classList.remove('visible');
      stickyHeader.setAttribute('aria-hidden', 'true');
    }
    ticking = false;
  }

  window.addEventListener('scroll', onScroll, { passive: true });
})();


/* ============================================================
   2. HERO IMAGE CAROUSEL
   ============================================================ */
(function initCarousel() {
  const mainWrap   = document.getElementById('carouselMainWrap');
  const thumbsWrap = document.getElementById('carouselThumbs');
  const prevBtn    = document.getElementById('carouselPrev');
  const nextBtn    = document.getElementById('carouselNext');

  if (!mainWrap || !thumbsWrap) return;

  let currentIndex = 0;
  const imgs       = [];
  const thumbEls   = [];

  /* ---- Build main images ---- */
  carouselImages.forEach((item, i) => {
    const img = document.createElement('img');
    img.src   = item.src;
    img.alt   = item.alt;
    img.style.opacity  = i === 0 ? '1' : '0';
    img.style.zIndex   = i === 0 ? '2' : '1';
    img.style.position = 'absolute';
    img.style.inset    = '0';
    img.style.width    = '100%';
    img.style.height   = '100%';
    img.style.objectFit = 'cover';
    img.style.transition = 'opacity 0.45s ease';
    mainWrap.appendChild(img);
    imgs.push(img);
  });

  /* ---- Build thumbnails ---- */
  carouselImages.forEach((item, i) => {
    const li  = document.createElement('div');
    li.className = 'carousel__thumb' + (i === 0 ? ' active' : '');
    li.setAttribute('role', 'listitem');
    li.setAttribute('tabindex', '0');
    li.setAttribute('aria-label', `View image ${i + 1}: ${item.alt}`);

    const img = document.createElement('img');
    img.src   = item.src;
    img.alt   = '';

    li.appendChild(img);
    thumbsWrap.appendChild(li);
    thumbEls.push(li);

    li.addEventListener('click',   () => goTo(i));
    li.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') goTo(i); });
  });

  /* ---- Navigate ---- */
  function goTo(index) {
    // Fade out current
    imgs[currentIndex].style.opacity = '0';
    imgs[currentIndex].style.zIndex  = '1';
    thumbEls[currentIndex].classList.remove('active');

    currentIndex = (index + carouselImages.length) % carouselImages.length;

    // Fade in next
    imgs[currentIndex].style.opacity = '1';
    imgs[currentIndex].style.zIndex  = '2';
    thumbEls[currentIndex].classList.add('active');

    // Reset zoom
    hideZoom();
  }

  if (prevBtn) prevBtn.addEventListener('click', () => goTo(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => goTo(currentIndex + 1));

  /* ---- Keyboard navigation ---- */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft')  goTo(currentIndex - 1);
    if (e.key === 'ArrowRight') goTo(currentIndex + 1);
  });

  /* ---- Auto-advance every 5 s ---- */
  let autoTimer = setInterval(() => goTo(currentIndex + 1), 5000);
  mainWrap.addEventListener('mouseenter', () => clearInterval(autoTimer));
  mainWrap.addEventListener('mouseleave', () => {
    autoTimer = setInterval(() => goTo(currentIndex + 1), 5000);
  });


  /* ==========================================================
     3. ZOOM FUNCTIONALITY
     Magnifying-lens style zoom on hover over the main image
     ========================================================== */
  const stage     = document.getElementById('carousel');
  const zoomLens  = document.getElementById('zoomLens');
  const zoomResult = document.getElementById('zoomResult');

  const ZOOM_FACTOR = 2.5;  // how much to magnify
  const LENS_SIZE   = 100;  // px, size of the lens square

  if (!zoomLens || !zoomResult) return;

  function showZoom() {
    zoomLens.style.display  = 'block';
    zoomResult.style.display = 'block';
  }

  function hideZoom() {
    zoomLens.style.display   = 'none';
    zoomResult.style.display = 'none';
  }

  function getActiveImg() {
    return imgs[currentIndex];
  }

  mainWrap.addEventListener('mouseenter', () => {
    // Only show zoom on desktop (result panel needs space)
    if (window.innerWidth < 1024) return;
    const img = getActiveImg();
    if (!img.complete || !img.naturalWidth) return;

    // Set the zoom result background to the same image
    zoomResult.style.backgroundImage = `url('${img.src}')`;
    // Size the background to be ZOOM_FACTOR times larger than the stage
    const stageRect = mainWrap.getBoundingClientRect();
    const bw = stageRect.width  * ZOOM_FACTOR;
    const bh = stageRect.height * ZOOM_FACTOR;
    zoomResult.style.backgroundSize = `${bw}px ${bh}px`;

    showZoom();
  });

  mainWrap.addEventListener('mouseleave', hideZoom);

  mainWrap.addEventListener('mousemove', (e) => {
    if (window.innerWidth < 1024) return;
    const img       = getActiveImg();
    const stageRect = mainWrap.getBoundingClientRect();

    // Cursor position relative to stage
    let x = e.clientX - stageRect.left;
    let y = e.clientY - stageRect.top;

    // Clamp lens so it stays fully inside the stage
    const half = LENS_SIZE / 2;
    x = Math.max(half, Math.min(stageRect.width  - half, x));
    y = Math.max(half, Math.min(stageRect.height - half, y));

    // Position the lens
    zoomLens.style.width  = `${LENS_SIZE}px`;
    zoomLens.style.height = `${LENS_SIZE}px`;
    zoomLens.style.left   = `${x - half}px`;
    zoomLens.style.top    = `${y - half}px`;

    // Calculate background-position for the zoom result
    const ratioX = x / stageRect.width;
    const ratioY = y / stageRect.height;

    const bw = stageRect.width  * ZOOM_FACTOR;
    const bh = stageRect.height * ZOOM_FACTOR;

    const resultW = zoomResult.offsetWidth;
    const resultH = zoomResult.offsetHeight;

    const bgX = ratioX * bw - resultW / 2;
    const bgY = ratioY * bh - resultH / 2;

    zoomResult.style.backgroundPosition = `-${bgX}px -${bgY}px`;

    // Update background image in case slide changed
    zoomResult.style.backgroundImage = `url('${img.src}')`;
    zoomResult.style.backgroundSize  = `${bw}px ${bh}px`;
  });
})();


/* ============================================================
   4. APPLICATIONS CAROUSEL (Versatile Applications section)
   ============================================================ */
(function initAppCarousel() {
  const carousel = document.getElementById('appCarousel');
  const prevBtn  = document.getElementById('appPrev');
  const nextBtn  = document.getElementById('appNext');
  if (!carousel || !prevBtn || !nextBtn) return;

  let offset = 0;

  function getCardWidth() {
    const card = carousel.querySelector('.app-card');
    if (!card) return 260;
    const style = window.getComputedStyle(carousel);
    const gap   = parseFloat(style.gap) || 20;
    return card.offsetWidth + gap;
  }

  function getMaxOffset() {
    const wrapWidth = carousel.parentElement.offsetWidth;
    const totalWidth = carousel.scrollWidth;
    return Math.max(0, totalWidth - wrapWidth);
  }

  prevBtn.addEventListener('click', () => {
    offset = Math.max(0, offset - getCardWidth());
    carousel.style.transform = `translateX(-${offset}px)`;
  });

  nextBtn.addEventListener('click', () => {
    offset = Math.min(getMaxOffset(), offset + getCardWidth());
    carousel.style.transform = `translateX(-${offset}px)`;
  });

  // Reset on resize
  window.addEventListener('resize', () => {
    offset = 0;
    carousel.style.transform = 'translateX(0)';
  });
})();


/* ============================================================
   5. MANUFACTURING PROCESS – TABS
   ============================================================ */
(function initProcessTabs() {
  const tabs        = document.querySelectorAll('.process-tab');
  const textEl      = document.getElementById('processText');
  const imgEl       = document.getElementById('processImg');
  if (!tabs.length || !textEl || !imgEl) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Update active tab
      tabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      // Get data
      const key  = tab.dataset.tab;
      const data = processData[key];
      if (!data) return;

      // Fade transition
      textEl.style.opacity = '0';
      imgEl.style.opacity  = '0';

      setTimeout(() => {
        // Update text
        const pointsHTML = data.points.map(p => `<li>${p}</li>`).join('');
        textEl.innerHTML = `
          <h3>${data.title}</h3>
          <p>${data.desc}</p>
          <ul>${pointsHTML}</ul>
        `;

        // Update image
        imgEl.src = data.img;
        imgEl.alt = data.title;

        textEl.style.opacity = '1';
        imgEl.style.opacity  = '1';
      }, 200);
    });
  });

  // Set transition on text and img
  textEl.style.transition = 'opacity 0.2s ease';
  imgEl.style.transition  = 'opacity 0.2s ease';
})();


/* ============================================================
   6. MOBILE NAVIGATION TOGGLE
   ============================================================ */
(function initMobileNav() {
  const toggle = document.getElementById('navToggle');
  const nav    = document.getElementById('mainNav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('mobile-open');
    toggle.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target)) {
      nav.classList.remove('mobile-open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
})();


/* ============================================================
   7. SMOOTH SCROLL for anchor links
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const id = link.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});


/* ============================================================
   8. INTERSECTION OBSERVER – fade-in sections
   ============================================================ */
(function initFadeIn() {
  const sections = document.querySelectorAll(
    '.tech-specs, .features-section, .faq-section, .applications-section, .process-section, .testimonials-section, .portfolio-section, .resources-section, .contact-section'
  );

  const style = document.createElement('style');
  style.textContent = `
    .fade-observe {
      opacity: 0;
      transform: translateY(24px);
      transition: opacity 0.6s ease, transform 0.6s ease;
    }
    .fade-observe.visible {
      opacity: 1;
      transform: translateY(0);
    }
  `;
  document.head.appendChild(style);

  sections.forEach(el => el.classList.add('fade-observe'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  sections.forEach(el => observer.observe(el));
})();


/* ============================================================
   MODAL SYSTEM
   Two modals:
    • Brochure modal  – triggered by "Download Full Technical Datasheet"
    • Quote modal     – triggered by "Request a Quote"

   Features:
    - Backdrop blur overlay matching Figma design
    - Slide-up / scale-in animation
    - Form validation with inline errors
    - Success state after submit
    - Close on: X button, overlay click, Escape key
    - Focus trap for accessibility
    - Body scroll lock while open
   ============================================================ */

(function initModals() {

  /* ----------------------------------------------------------
     Utility: open / close a modal
  ---------------------------------------------------------- */
  function openModal(overlayId) {
    const overlay = document.getElementById(overlayId);
    if (!overlay) return;
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');

    // Move focus into the modal (first focusable element)
    requestAnimationFrame(() => {
      const firstFocusable = overlay.querySelector(
        'input, select, button, [tabindex]:not([tabindex="-1"])'
      );
      if (firstFocusable) firstFocusable.focus();
    });
  }

  function closeModal(overlayId) {
    const overlay = document.getElementById(overlayId);
    if (!overlay) return;
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');

    // Only unlock body scroll if no other modals are open
    const anyOpen = document.querySelector('.modal-overlay.is-open');
    if (!anyOpen) document.body.classList.remove('modal-open');

    // Return focus to the trigger that opened this modal
    const trigger = document.querySelector(`[data-modal-trigger="${overlayId}"]`);
    if (trigger) trigger.focus();
  }

  /* ----------------------------------------------------------
     Utility: focus trap – keeps Tab key inside the modal
  ---------------------------------------------------------- */
  function trapFocus(overlay, e) {
    const focusable = Array.from(
      overlay.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter(el => !el.closest('[hidden]'));

    if (!focusable.length) return;
    const first = focusable[0];
    const last  = focusable[focusable.length - 1];

    if (e.shiftKey) {
      if (document.activeElement === first) { e.preventDefault(); last.focus(); }
    } else {
      if (document.activeElement === last)  { e.preventDefault(); first.focus(); }
    }
  }

  /* ----------------------------------------------------------
     Utility: show inline error on an input
  ---------------------------------------------------------- */
  function setError(inputEl, errorEl, msg) {
    inputEl.classList.add('has-error');
    if (errorEl) errorEl.textContent = msg;
  }
  function clearError(inputEl, errorEl) {
    inputEl.classList.remove('has-error');
    if (errorEl) errorEl.textContent = '';
  }

  /* ----------------------------------------------------------
     Wire up overlay click & Escape key globally
  ---------------------------------------------------------- */
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    // Click on the dark backdrop (not the modal box itself) → close
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal(overlay.id);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const openOverlay = document.querySelector('.modal-overlay.is-open');
    if (openOverlay) closeModal(openOverlay.id);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const openOverlay = document.querySelector('.modal-overlay.is-open');
    if (openOverlay) trapFocus(openOverlay, e);
  });

  /* ==========================================================
     MODAL 1 – Brochure / Catalogue
     Trigger: "Download Full Technical Datasheet" button
     ========================================================== */
  const BROCHURE_OVERLAY = 'brochureModalOverlay';

  // Tag trigger so we can return focus on close
  const brochureOpenBtn = document.getElementById('openBrochureModal');
  if (brochureOpenBtn) {
    brochureOpenBtn.setAttribute('data-modal-trigger', BROCHURE_OVERLAY);
    brochureOpenBtn.addEventListener('click', () => openModal(BROCHURE_OVERLAY));
  }

  // Close button
  const brochureCloseBtn = document.getElementById('closeBrochureModal');
  if (brochureCloseBtn) {
    brochureCloseBtn.addEventListener('click', () => closeModal(BROCHURE_OVERLAY));
  }

  // Validate & submit
  const brochureSubmitBtn = document.getElementById('brochureSubmitBtn');
  const brochureEmailInput = document.getElementById('brochureEmail');
  const brochureEmailError = document.getElementById('brochureEmailError');
  const brochureSuccess    = document.getElementById('brochureSuccess');
  const brochureBody       = document.querySelector('#brochureModal .modal__body');
  const brochureFooter     = document.querySelector('#brochureModal .modal__footer');

  if (brochureEmailInput) {
    // Clear error on input
    brochureEmailInput.addEventListener('input', () =>
      clearError(brochureEmailInput, brochureEmailError)
    );
  }

  if (brochureSubmitBtn) {
    brochureSubmitBtn.addEventListener('click', () => {
      let valid = true;

      // Email validation
      const emailVal = (brochureEmailInput ? brochureEmailInput.value : '').trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailVal) {
        setError(brochureEmailInput, brochureEmailError, 'Email is required.');
        valid = false;
      } else if (!emailRegex.test(emailVal)) {
        setError(brochureEmailInput, brochureEmailError, 'Please enter a valid email address.');
        valid = false;
      }

      if (!valid) return;

      // Simulate async submission
      brochureSubmitBtn.disabled = true;
      brochureSubmitBtn.textContent = 'Sending…';

      setTimeout(() => {
        // Hide body/footer, show success
        if (brochureBody)   brochureBody.hidden   = true;
        if (brochureFooter) brochureFooter.hidden = true;
        if (brochureSuccess) brochureSuccess.hidden = false;

        // Auto-close after 2.5 s
        setTimeout(() => {
          closeModal(BROCHURE_OVERLAY);
          // Reset form for next open
          setTimeout(() => {
            if (brochureBody)    brochureBody.hidden   = false;
            if (brochureFooter)  brochureFooter.hidden = false;
            if (brochureSuccess) brochureSuccess.hidden = true;
            brochureSubmitBtn.disabled    = false;
            brochureSubmitBtn.innerHTML   = `
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3v12m0 0l-4-4m4 4l4-4M3 21h18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              Download Brochure`;
            if (brochureEmailInput) brochureEmailInput.value = '';
          }, 400);
        }, 2500);

      }, 1000); // simulated network delay
    });
  }

  /* ==========================================================
     MODAL 2 – Request a Call Back / Quote
     Trigger: "Request a Quote" button
     ========================================================== */
  const QUOTE_OVERLAY = 'quoteModalOverlay';

  // Multiple buttons can open the quote modal – wire all of them
  const quoteOpenBtns = [
    document.getElementById('openQuoteModal'),
    // Hero "Get Custom Quote" also opens the quote modal
    ...Array.from(document.querySelectorAll('.cta-row .btn--primary'))
  ].filter(Boolean);

  quoteOpenBtns.forEach(btn => {
    btn.setAttribute('data-modal-trigger', QUOTE_OVERLAY);
    btn.addEventListener('click', () => openModal(QUOTE_OVERLAY));
  });

  // Close button
  const quoteCloseBtn = document.getElementById('closeQuoteModal');
  if (quoteCloseBtn) {
    quoteCloseBtn.addEventListener('click', () => closeModal(QUOTE_OVERLAY));
  }

  // Form fields & error elements
  const quoteNameInput  = document.getElementById('quoteFullName');
  const quoteNameError  = document.getElementById('quoteNameError');
  const quoteEmailInput = document.getElementById('quoteEmail');
  const quoteEmailError = document.getElementById('quoteEmailError');
  const quoteSuccess    = document.getElementById('quoteSuccess');
  const quoteBody       = document.querySelector('#quoteModal .modal__body');
  const quoteFooter     = document.querySelector('#quoteModal .modal__footer');
  const quoteSubmitBtn  = document.getElementById('quoteSubmitBtn');

  // Clear errors on input
  if (quoteNameInput) {
    quoteNameInput.addEventListener('input',  () => clearError(quoteNameInput,  quoteNameError));
  }
  if (quoteEmailInput) {
    quoteEmailInput.addEventListener('input', () => clearError(quoteEmailInput, quoteEmailError));
  }

  if (quoteSubmitBtn) {
    quoteSubmitBtn.addEventListener('click', () => {
      let valid = true;
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      // Name required
      const nameVal = (quoteNameInput ? quoteNameInput.value : '').trim();
      if (!nameVal) {
        setError(quoteNameInput, quoteNameError, 'Full name is required.');
        valid = false;
      }

      // Email required + format
      const emailVal = (quoteEmailInput ? quoteEmailInput.value : '').trim();
      if (!emailVal) {
        setError(quoteEmailInput, quoteEmailError, 'Email address is required.');
        valid = false;
      } else if (!emailRegex.test(emailVal)) {
        setError(quoteEmailInput, quoteEmailError, 'Please enter a valid email address.');
        valid = false;
      }

      if (!valid) return;

      // Simulate submission
      quoteSubmitBtn.disabled    = true;
      quoteSubmitBtn.textContent = 'Submitting…';

      setTimeout(() => {
        if (quoteBody)    quoteBody.hidden    = true;
        if (quoteFooter)  quoteFooter.hidden  = true;
        if (quoteSuccess) quoteSuccess.hidden = false;

        setTimeout(() => {
          closeModal(QUOTE_OVERLAY);
          setTimeout(() => {
            if (quoteBody)    quoteBody.hidden    = false;
            if (quoteFooter)  quoteFooter.hidden  = false;
            if (quoteSuccess) quoteSuccess.hidden = true;
            quoteSubmitBtn.disabled    = false;
            quoteSubmitBtn.textContent = 'Submit Form';
            // Reset inputs
            [quoteNameInput, quoteEmailInput,
             document.getElementById('quoteCompany'),
             document.getElementById('quotePhone')]
              .filter(Boolean)
              .forEach(el => el.value = '');
          }, 400);
        }, 2500);

      }, 1000);
    });
  }

})(); // end initModals