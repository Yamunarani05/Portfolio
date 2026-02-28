// =============================================
//   THEME — apply immediately before paint
// =============================================
(function () {
  const saved = localStorage.getItem('theme');
  if (saved === 'dark') document.documentElement.classList.add('dark');
})();

document.addEventListener('DOMContentLoaded', function () {

  // =============================================
  //   THEME TOGGLE
  // =============================================
  const html = document.documentElement;
  const themeBtn = document.getElementById('themeToggle');

  function applyTheme(isDark) {
    if (isDark) {
      html.classList.add('dark');
      if (themeBtn) themeBtn.textContent = '☀️';
      localStorage.setItem('theme', 'dark');
    } else {
      html.classList.remove('dark');
      if (themeBtn) themeBtn.textContent = '🌙';
      localStorage.setItem('theme', 'light');
    }
  }

  // Set initial icon
  if (themeBtn) {
    themeBtn.textContent = html.classList.contains('dark') ? '☀️' : '🌙';
    themeBtn.addEventListener('click', function () {
      applyTheme(!html.classList.contains('dark'));
    });
  }

  // =============================================
  //   NAVBAR SCROLL EFFECT
  // =============================================
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 20) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }, { passive: true });
  }

  // =============================================
  //   MOBILE NAV TOGGLE
  // =============================================
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', function () {
      const isOpen = mobileNav.classList.toggle('open');
      menuToggle.textContent = isOpen ? '✕' : '☰';
    });

    // Close menu when a mobile link is clicked
    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileNav.classList.remove('open');
        menuToggle.textContent = '☰';
      });
    });
  }

  // =============================================
  //   SCROLL-TRIGGERED FADE-UP ANIMATIONS
  // =============================================
  const fadeEls = document.querySelectorAll('.fade-up');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    fadeEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback: show all
    fadeEls.forEach(function (el) { el.classList.add('visible'); });
  }

  // =============================================
  //   MARQUEE BUILDER
  // =============================================
  const marqueeRow1 = [
    'Zero Trust Architecture', 'Cloud Security', 'Cybersecurity', 'React JS',
    'Full-Stack Dev', 'Machine Learning', 'Computer Vision', 'Geospatial AI',
    'Java', 'TensorFlow', 'Secure Web Gateways', 'Python',
  ];
  const marqueeRow2 = [
    'PostGIS', 'Google Earth Engine', 'ZTCA — Global Certification', 'Flask',
    'Data Structures', 'SQL', 'Linux', 'Anomaly Detection',
    'Enterprise Security', 'Access Control', 'Threat Prevention', 'HTML/CSS/JS',
  ];

  const dotColors1 = ['#F57799', '#FB9B8F', '#FDC3A1'];
  const dotColors2 = ['#FDC3A1', '#FB9B8F', '#F57799'];

  function buildMarqueeInner(container, items, dotColors) {
    if (!container) return;
    // Triplicate for seamless loop
    const tripled = [...items, ...items, ...items];
    container.innerHTML = tripled.map(function (item, i) {
      const color = dotColors[i % dotColors.length];
      return `<span class="marquee-item">
        <span class="marquee-dot" style="background:${color}"></span>
        ${item}
      </span>`;
    }).join('');
  }

  buildMarqueeInner(document.getElementById('marquee1'), marqueeRow1, dotColors1);
  buildMarqueeInner(document.getElementById('marquee2'), marqueeRow2, dotColors2);

  // =============================================
  //   SMOOTH SCROLL FOR ANCHOR LINKS
  // =============================================
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offset = 80; // navbar height
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  // =============================================
  //   CARD HOVER: lift effect on touch devices
  // =============================================
  document.querySelectorAll('.card-hover').forEach(function (card) {
    card.addEventListener('touchstart', function () {
      this.style.transform = 'translateY(-8px)';
      this.style.boxShadow = '0 25px 60px rgba(0,0,0,0.15)';
    }, { passive: true });
    card.addEventListener('touchend', function () {
      this.style.transform = '';
      this.style.boxShadow = '';
    }, { passive: true });
  });

  // =============================================
  //   ACTIVE NAV LINK HIGHLIGHT ON SCROLL
  // =============================================
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');

  function highlightNav() {
    let current = '';
    sections.forEach(function (section) {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) {
        current = '#' + section.id;
      }
    });
    navAnchors.forEach(function (a) {
      if (a.getAttribute('href') === current) {
        a.style.color = 'var(--foreground)';
        a.style.fontWeight = '700';
      } else {
        a.style.color = '';
        a.style.fontWeight = '';
      }
    });
  }

  window.addEventListener('scroll', highlightNav, { passive: true });
  highlightNav();

});
