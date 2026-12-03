// ── Baseline Genomics — Interaction & Accessibility Controller ──

document.addEventListener('DOMContentLoaded', () => {
  document.documentElement.classList.add('js-ready');

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // ── 1. Scroll Reveal Observer ──
  const revealElements = document.querySelectorAll('.reveal-on-scroll, .stagger-group');

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach(el => el.classList.add('is-revealed'));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -30px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  }

  // ── 2. Header Scroll Elevation & Dynamic Mobile Drawer Anchor ──
  const header = document.getElementById('header');
  const syncDrawerTop = () => {
    if (!header) return;
    const rect = header.getBoundingClientRect();
    document.documentElement.style.setProperty('--nav-top', `${Math.max(0, Math.round(rect.bottom))}px`);
  };

  if (header) {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 20);
      if (document.body.classList.contains('nav-locked')) {
        syncDrawerTop();
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', syncDrawerTop, { passive: true });
    onScroll();
    syncDrawerTop();
  }

  // ── 3. Mobile Navigation Drawer ──
  const menuToggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('nav');

  const closeMenu = () => {
    if (!menuToggle || !nav) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.classList.remove('active');
    nav.classList.remove('open');
    document.body.classList.remove('nav-locked');
  };

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      syncDrawerTop();
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      menuToggle.classList.toggle('active', !isOpen);
      nav.classList.toggle('open', !isOpen);
      document.body.classList.toggle('nav-locked', !isOpen);
    });

    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', (e) => {
      if (nav.classList.contains('open') && header && !header.contains(e.target)) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        closeMenu();
        menuToggle.focus();
      }
    });
  }

  // ── 4. Accessible Interactive Test Portfolio Tabs ──
  const tabList = document.querySelector('.test-tabs');
  const tabsShell = document.querySelector('.test-tabs-shell');
  const tabs = Array.from(document.querySelectorAll('.test-tab'));
  const panes = Array.from(document.querySelectorAll('.tab-pane'));

  const activateTab = (targetTab, shouldFocus = false) => {
    if (!targetTab) return;
    const targetName = targetTab.getAttribute('data-tab');
    const targetId = `pane-${targetName}`;

    tabs.forEach(t => {
      const isSelected = t === targetTab;
      t.classList.toggle('active', isSelected);
      t.setAttribute('aria-selected', String(isSelected));
      t.setAttribute('tabindex', isSelected ? '0' : '-1');
    });

    panes.forEach(pane => {
      const isMatch = pane.id === targetId;
      pane.classList.toggle('active', isMatch);
      pane.hidden = !isMatch;
    });

    if (shouldFocus) {
      targetTab.focus();
      targetTab.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', inline: 'nearest', block: 'nearest' });
    }
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateTab(tab, false));

    tab.addEventListener('keydown', (e) => {
      let nextIndex = null;
      if (e.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') nextIndex = 0;
      else if (e.key === 'End') nextIndex = tabs.length - 1;

      if (nextIndex !== null) {
        e.preventDefault();
        activateTab(tabs[nextIndex], true);
      }
    });
  });

  // Footer links that jump directly to a specific test tab
  document.querySelectorAll('[data-jump-tab]').forEach(link => {
    link.addEventListener('click', () => {
      const tabKey = link.getAttribute('data-jump-tab');
      const targetTab = tabs.find(t => t.getAttribute('data-tab') === tabKey);
      if (targetTab) activateTab(targetTab, false);
    });
  });

  // Mobile horizontal scroll hint fade state
  if (tabList && tabsShell) {
    const updateScrollCue = () => {
      const atEnd = tabList.scrollLeft + tabList.clientWidth >= tabList.scrollWidth - 8;
      tabsShell.classList.toggle('scrolled-end', atEnd);
    };
    tabList.addEventListener('scroll', updateScrollCue, { passive: true });
    window.addEventListener('resize', updateScrollCue, { passive: true });
    updateScrollCue();
  }

  // ── 5. Smooth Accordion Close for Native <details> FAQ ──
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const summary = item.querySelector('.faq-quest');
    const wrapper = item.querySelector('.faq-ans-wrapper');

    if (!summary || !wrapper || prefersReducedMotion) return;

    summary.addEventListener('click', (e) => {
      if (item.classList.contains('is-closing')) {
        e.preventDefault();
        return;
      }
      if (item.hasAttribute('open')) {
        e.preventDefault();
        item.classList.add('is-closing');
        wrapper.style.gridTemplateRows = '0fr';

        let done = false;
        const finishClose = () => {
          if (done) return;
          done = true;
          wrapper.removeEventListener('transitionend', finishClose);
          item.removeAttribute('open');
          item.classList.remove('is-closing');
          wrapper.style.gridTemplateRows = '';
        };

        wrapper.addEventListener('transitionend', finishClose);
        setTimeout(finishClose, 260);
      }
    });
  });

  // ── 6. Prefill Consultation Form from Test Cards ──
  const prefillButtons = document.querySelectorAll('[data-prefill]');
  const testSelect = document.getElementById('test');
  const roleSelect = document.getElementById('role');
  const messageInput = document.getElementById('message');

  const prefillMap = {
    'Comprehensive Gene Panel': { test: 'exome' },
    'Hereditary Cancer Panel': { test: 'cancer' },
    'Pediatric & Rare Conditions': { test: 'pediatric' },
    'Doctor Partnership': { test: 'doctor', role: 'doctor' },
    'Research Project': { test: 'research', role: 'researcher' }
  };

  prefillButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-prefill') || '';
      const mapped = prefillMap[key];

      if (mapped) {
        if (testSelect && mapped.test) testSelect.value = mapped.test;
        if (roleSelect && mapped.role) roleSelect.value = mapped.role;
      }

      if (messageInput) {
        messageInput.placeholder = `I am interested in ${key}...`;
        if (finePointer) {
          setTimeout(() => messageInput.focus({ preventScroll: true }), 250);
        }
      }
    });
  });

  // ── 7. Dynamic Form Guidance by Selected Role ──
  if (roleSelect && messageInput) {
    roleSelect.addEventListener('change', (e) => {
      const role = e.target.value;
      if (role === 'doctor') {
        messageInput.placeholder = 'Share patient indication, suspected condition, or custom panel inquiry...';
        if (testSelect) testSelect.value = 'doctor';
      } else if (role === 'researcher') {
        messageInput.placeholder = 'Describe your sample cohort, sequencing needs, or bioinformatics training goals...';
        if (testSelect) testSelect.value = 'research';
      } else if (role === 'patient') {
        messageInput.placeholder = 'Tell us briefly about what you or your family are seeking answers for...';
        if (testSelect && (testSelect.value === 'doctor' || testSelect.value === 'research')) {
          testSelect.value = 'exome';
        }
      } else {
        messageInput.placeholder = 'How can our clinical team help you today?';
      }
    });
  }

  // ── 8. Inline AJAX Formspree Submission ──
  const form = document.getElementById('consultation-form');
  const feedback = document.getElementById('form-feedback');
  const submitBtn = document.getElementById('submit-btn');

  const showFeedback = (type, html) => {
    if (!feedback) return;
    feedback.hidden = false;
    feedback.className = `form-feedback ${type}`;
    feedback.innerHTML = html;
    feedback.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'nearest' });
  };

  if (form && feedback) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const action = form.getAttribute('action') || '';

      if (action.includes('your-form-id')) {
        showFeedback('is-error', 'Form endpoint not configured yet. Please chat on WhatsApp (+92 333 5553255) or email <a href="mailto:info@dnabaseline.com">info@dnabaseline.com</a>.');
        return;
      }

      const originalLabel = submitBtn ? submitBtn.textContent : 'Send Consultation Request';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending request...';
      }

      try {
        const response = await fetch(action, {
          method: 'POST',
          body: new FormData(form),
          headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
          form.reset();
          showFeedback(
            'is-success',
            '<strong>Request received.</strong> Thank you for reaching out—our clinical coordinator in Peshawar will follow up shortly. For urgent questions, message us on <a href="https://wa.me/923335553255" target="_blank" rel="noopener noreferrer" style="text-decoration: underline; color: inherit;">WhatsApp</a>.'
          );
        } else {
          showFeedback(
            'is-error',
            'We could not submit the form right now. Please message us directly on <a href="https://wa.me/923335553255" target="_blank" rel="noopener noreferrer" style="text-decoration: underline; color: inherit;">WhatsApp (+92 333 5553255)</a> or email <a href="mailto:info@dnabaseline.com" style="text-decoration: underline; color: inherit;">info@dnabaseline.com</a>.'
          );
        }
      } catch (err) {
        showFeedback(
          'is-error',
          'Network error while sending your request. Please check your connection or contact us on <a href="https://wa.me/923335553255" target="_blank" rel="noopener noreferrer" style="text-decoration: underline; color: inherit;">WhatsApp (+92 333 5553255)</a>.'
        );
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalLabel;
        }
      }
    });
  }
});
