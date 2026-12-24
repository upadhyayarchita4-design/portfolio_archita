(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.documentElement.classList.add('js');
  const progress = document.querySelector('.scroll-progress');
  const cursor = document.querySelector('.cursor');

  const updateScroll = () => {
    if (progress) {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = `scaleX(${height > 0 ? window.scrollY / height : 0})`;
    }
  };
  window.addEventListener('scroll', updateScroll, { passive: true });
  updateScroll();

  if (cursor && !reduced) {
    window.addEventListener('pointermove', (event) => {
      cursor.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
    });
  }

  document.querySelectorAll('[data-depth]').forEach((element) => {
    window.addEventListener('pointermove', (event) => {
      if (reduced) return;
      const x = (event.clientX / window.innerWidth - 0.5) * 12;
      const y = (event.clientY / window.innerHeight - 0.5) * 12;
      element.style.marginLeft = `${x}px`;
      element.style.marginTop = `${y}px`;
    });
  });

  document.querySelectorAll('[data-magnetic]').forEach((element) => {
    element.addEventListener('pointermove', (event) => {
      if (reduced) return;
      const rect = element.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      element.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`;
    });
    element.addEventListener('pointerleave', () => {
      element.style.transform = '';
    });
  });

  const menuButton = document.querySelector('[data-menu]');
  const menu = document.querySelector('[data-menu-panel]');
  if (menuButton && menu) {
    menuButton.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
    });
  }

  if (!reduced && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
  } else {
    document.querySelectorAll('.reveal').forEach((element) => element.classList.add('revealed'));
  }

  const lightbox = document.querySelector('.lightbox');
  if (lightbox) {
    const image = lightbox.querySelector('img');
    const caption = lightbox.querySelector('[data-lightbox-caption]');
    const close = () => {
      lightbox.classList.remove('open');
      document.body.classList.remove('lightbox-open');
      image.removeAttribute('src');
    };
    document.querySelectorAll('[data-lightbox]').forEach((thumbnail) => {
      thumbnail.addEventListener('click', () => {
        const source = thumbnail.querySelector('img');
        if (!source) return;
        image.src = source.currentSrc || source.src;
        image.alt = source.alt;
        caption.textContent = source.alt;
        lightbox.classList.add('open');
        document.body.classList.add('lightbox-open');
      });
    });
    lightbox.querySelector('[data-lightbox-close]').addEventListener('click', close);
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) close();
    });
    window.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') close();
    });
  }

  document.querySelectorAll('[data-count]').forEach((element) => {
    const index = [...document.querySelectorAll('[data-count]')].indexOf(element) + 1;
    element.textContent = String(index).padStart(2, '0');
  });
})();
