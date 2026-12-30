(function () {
  const toggle = document.getElementById('theme-toggle');
  const navToggle = document.getElementById('nav-toggle');
  const siteNav = document.getElementById('site-nav');
  const body = document.body;

  function updateThemeLabel() {
    if (!toggle) return;
    const isLight = body.classList.contains('light-mode');
    toggle.setAttribute(
      'aria-label',
      isLight ? 'Switch to dark mode' : 'Switch to light mode'
    );
  }

  if (localStorage.getItem('theme') === 'light') {
    body.classList.add('light-mode');
  }
  updateThemeLabel();

  if (toggle) {
    toggle.addEventListener('click', function () {
      body.classList.toggle('light-mode');
      localStorage.setItem(
        'theme',
        body.classList.contains('light-mode') ? 'light' : 'dark'
      );
      updateThemeLabel();
      broadcastThemeToDemo();
    });
  }

  function broadcastThemeToDemo() {
    var theme = body.classList.contains('light-mode') ? 'light' : 'dark';
    var frame = document.getElementById('silmarils-demo-frame');
    if (frame && frame.contentWindow) {
      frame.contentWindow.postMessage({ type: 'qtl-theme', theme: theme }, '*');
    }
  }

  broadcastThemeToDemo();

  if (navToggle && siteNav) {
    navToggle.addEventListener('click', function () {
      const isOpen = siteNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      navToggle.setAttribute(
        'aria-label',
        isOpen ? 'Close navigation menu' : 'Open navigation menu'
      );
    });

    siteNav.querySelectorAll('.nav-link:not(.nav-dropdown__toggle), .nav-dropdown__link').forEach(function (link) {
      link.addEventListener('click', function () {
        siteNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Open navigation menu');
        closeNavDropdowns();
      });
    });

    document.addEventListener('click', function (event) {
      if (
        siteNav.classList.contains('is-open') &&
        !siteNav.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        siteNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Open navigation menu');
        closeNavDropdowns();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && siteNav.classList.contains('is-open')) {
        siteNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Open navigation menu');
        navToggle.focus();
        closeNavDropdowns();
      }
    });
  }

  initNavDropdowns();

  initScrollReveal();
  prefillContactTopic();
})();

function closeNavDropdowns() {
  document.querySelectorAll('.nav-dropdown.is-open').forEach(function (dropdown) {
    dropdown.classList.remove('is-open');
    var toggle = dropdown.querySelector('.nav-dropdown__toggle');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
  });
}

function initNavDropdowns() {
  var dropdowns = document.querySelectorAll('.nav-dropdown');
  if (!dropdowns.length) return;

  dropdowns.forEach(function (dropdown) {
    var toggle = dropdown.querySelector('.nav-dropdown__toggle');
    if (!toggle) return;

    toggle.addEventListener('click', function (event) {
      event.stopPropagation();
      var isOpen = dropdown.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');

      dropdowns.forEach(function (other) {
        if (other !== dropdown) {
          other.classList.remove('is-open');
          var otherToggle = other.querySelector('.nav-dropdown__toggle');
          if (otherToggle) otherToggle.setAttribute('aria-expanded', 'false');
        }
      });
    });
  });

  document.addEventListener('click', function (event) {
    if (!event.target.closest('.nav-dropdown')) {
      closeNavDropdowns();
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') closeNavDropdowns();
  });
}

function prefillContactTopic() {
  var params = new URLSearchParams(window.location.search);
  var topic = params.get('topic');
  if (!topic) return;
  var topicInput = document.getElementById('topic');
  if (topicInput) topicInput.value = topic;
}

function initScrollReveal() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const targets = document.querySelectorAll('.reveal-target');

  if (!targets.length) return;

  if (reducedMotion) {
    targets.forEach(function (el) {
      el.classList.add('reveal-active');
    });
    return;
  }

  const staggerContainers = '.card-grid, .capabilities-grid, .home-pillars, .home-solutions__grid, .demo-related__grid, .home-why-grid, .home-briefing__board, .home-signals, .edu-impact-grid, .edu-algo-grid, .edu-global-grid, .services-grid, .services-stats, .services-timeline, .services-engagement__grid, .research-grid, .timeline, .metrics-panel, .contact-grid, .contact-bullets, .readiness-faq__list, .news-list';
  document.querySelectorAll(staggerContainers).forEach(function (container) {
    container.querySelectorAll('.reveal-target').forEach(function (el, index) {
      el.style.transitionDelay = Math.min(index * 0.1, 0.5) + 's';
    });
  });

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-active');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  targets.forEach(function (el) {
    observer.observe(el);
  });
}
