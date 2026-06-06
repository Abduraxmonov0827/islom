(() => {
  const SECTION_ICONS = {
    destinations: 'fa-solid fa-location-dot',
    tours: 'fa-solid fa-map',
    features: 'fa-solid fa-wand-magic-sparkles',
    testimonials: 'fa-solid fa-comments',
    newsletter: 'fa-solid fa-envelope',
    deals: 'fa-solid fa-tag',
    categories: 'fa-solid fa-grid-2',
    guides: 'fa-solid fa-id-badge',
    search: 'fa-solid fa-magnifying-glass',
  };

  const initStars = () => {
    const container = document.getElementById('starsContainer');
    if (!container || container.dataset.ready === '1') return;
    container.dataset.ready = '1';
    for (let i = 0; i < 100; i++) {
      const star = document.createElement('div');
      star.className = 'star';
      const size = Math.random() * 2.5 + 0.5;
      star.style.cssText = `width:${size}px;height:${size}px;top:${Math.random() * 100}%;left:${Math.random() * 100}%;animation-delay:${Math.random() * 3}s;animation-duration:${2 + Math.random() * 3}s`;
      container.appendChild(star);
    }
  };

  const initMobileMenu = () => {
    const nav = document.getElementById('navbar') || document.getElementById('nav');
    if (!nav || document.getElementById('mobileMenu')) return;

    const sectionLinks = Array.from(nav.querySelectorAll('.nav-links a, .nav-center a'));
    const pageLinks = Array.from(nav.querySelectorAll('.nav-pages a'));
    const navCta = nav.querySelector('.nav-cta, .nav-signup');

    const menu = document.createElement('div');
    menu.className = 'mobile-menu';
    menu.id = 'mobileMenu';
    menu.setAttribute('aria-hidden', 'true');

    const sectionItems = sectionLinks
      .map((a) => {
        const href = a.getAttribute('href') || '#';
        const id = href.replace('#', '');
        const icon = SECTION_ICONS[id] || 'fa-solid fa-chevron-right';
        return `<li><a href="${href}"><i class="${icon}"></i>${a.textContent.trim()}</a></li>`;
      })
      .join('');

    const pageItems = pageLinks
      .map((a) => {
        const cls = a.classList.contains('active') ? ' class="active"' : '';
        return `<a href="${a.getAttribute('href')}"${cls}>${a.textContent.trim()}</a>`;
      })
      .join('');

    const ctaHtml = navCta
      ? `<div class="mobile-menu-cta"><button type="button" class="mm-cta-btn" id="mobileMenuCta">${navCta.innerHTML}</button></div>`
      : '';

    menu.innerHTML = `
      <div class="mobile-menu-backdrop" data-close></div>
      <div class="mobile-menu-panel" role="dialog" aria-modal="true" aria-label="Navigatsiya menyusi">
        <div class="mobile-menu-head">
          <span class="logo">Sky<span style="color:#fff">Wander</span></span>
          <button type="button" class="mobile-menu-close" aria-label="Yopish" data-close><i class="fa-solid fa-xmark"></i></button>
        </div>
        ${sectionItems ? `<p class="mobile-menu-label">Bo'limlar</p><ul class="mobile-menu-links">${sectionItems}</ul>` : ''}
        ${pageItems ? `<p class="mobile-menu-label">Sahifalar</p><div class="mobile-menu-pages">${pageItems}</div>` : ''}
        ${ctaHtml}
      </div>
    `;
    document.body.appendChild(menu);

    let toggle = nav.querySelector('#hamburger, .nav-toggle');
    if (!toggle) {
      toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = 'nav-toggle';
      toggle.setAttribute('aria-label', 'Menyuni ochish');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
      const insertBefore = nav.querySelector('.nav-cta, .nav-right');
      if (insertBefore) nav.insertBefore(toggle, insertBefore);
      else nav.appendChild(toggle);
    } else {
      toggle.setAttribute('aria-label', 'Menyuni ochish');
      toggle.setAttribute('aria-expanded', 'false');
    }

    const open = () => {
      menu.classList.add('open');
      menu.setAttribute('aria-hidden', 'false');
      document.body.classList.add('menu-open');
      toggle.setAttribute('aria-expanded', 'true');
      const icon = toggle.querySelector('i');
      if (icon) {
        icon.className = 'fa-solid fa-xmark';
      }
    };

    const close = () => {
      menu.classList.remove('open');
      menu.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('menu-open');
      toggle.setAttribute('aria-expanded', 'false');
      const icon = toggle.querySelector('i');
      if (icon) {
        icon.className = 'fa-solid fa-bars';
      }
    };

    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      if (menu.classList.contains('open')) close();
      else open();
    });

    menu.querySelectorAll('[data-close]').forEach((el) => el.addEventListener('click', close));
    menu.querySelectorAll('.mobile-menu-links a, .mobile-menu-pages a').forEach((a) => {
      a.addEventListener('click', () => close());
    });

    const mobileCta = document.getElementById('mobileMenuCta');
    if (mobileCta && navCta) {
      mobileCta.addEventListener('click', () => {
        close();
        navCta.click();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.classList.contains('open')) close();
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 992 && menu.classList.contains('open')) close();
    });
  };

  const initNavbar = () => {
    const nav = document.getElementById('navbar') || document.getElementById('nav');
    const scrollBtn = document.getElementById('scrollTop');
    if (!nav) return;

    const onScroll = () => {
      nav.classList.toggle('scrolled', window.scrollY > 60);
      nav.classList.toggle('solid', window.scrollY > 80);
      if (scrollBtn) scrollBtn.classList.toggle('visible', window.scrollY > 400);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const path = window.location.pathname.split('/').pop() || 'home.html';
    document.querySelectorAll('.nav-pages a, .mobile-menu-pages a').forEach((link) => {
      const href = link.getAttribute('href') || '';
      if (href.endsWith(path) || (path === 'index.html' && href.includes('home.html'))) {
        link.classList.add('active');
      }
    });
  };

  const applyAosTargets = () => {
    const headerAnim = 'fade-up';
    document.querySelectorAll('#search-section, .search-box').forEach((el, i) => {
      if (!el.hasAttribute('data-aos')) {
        el.setAttribute('data-aos', headerAnim);
        el.setAttribute('data-aos-delay', String(i * 80));
      }
    });

    document.querySelectorAll('section > .section-tag, section > .section-title, section .sec-tag, section .sec-title').forEach((el, i) => {
      if (!el.closest('[data-aos]') && !el.hasAttribute('data-aos')) {
        el.setAttribute('data-aos', 'fade-right');
        el.setAttribute('data-aos-delay', String(i * 60));
      }
    });

    const cards = document.querySelectorAll(
      '.dest-card, .tour-card, .feature-card, .testi-card, .tc-card, .cat-card, .deal-card, .guide-card'
    );
    cards.forEach((card, i) => {
      if (card.hasAttribute('data-aos')) return;
      card.setAttribute('data-aos', 'fade-up');
      card.setAttribute('data-aos-delay', String((i % 6) * 80));
      card.setAttribute('data-aos-duration', '700');
    });
  };

  const initAos = () => {
    if (typeof AOS === 'undefined') return;
    applyAosTargets();
    AOS.init({
      duration: 750,
      easing: 'ease-out-cubic',
      once: true,
      offset: 70,
      disable: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'all' : false,
    });
    document.body.classList.add('aos-ready');
    window.addEventListener('load', () => AOS.refresh());
  };

  const boot = () => {
    initStars();
    initMobileMenu();
    initNavbar();
    initAos();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
