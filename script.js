
      // ======= Theme toggle with persistence
      const root = document.documentElement;
      const themeToggle = document.getElementById('themeToggle');
      const saved = localStorage.getItem('theme');
      const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
      if (saved === 'light' || (!saved && prefersLight)) root.classList.add('light');
      themeToggle.textContent = root.classList.contains('light') ? '🌚' : '🌙';
      themeToggle.addEventListener('click', () => {
        root.classList.toggle('light');
        const isLight = root.classList.contains('light');
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
        themeToggle.textContent = isLight ? '🌚' : '🌙';
      });

      // ======= Mobile menu toggle
      const menuToggle = document.getElementById('menuToggle');
      const mobileMenu = document.getElementById('mobileMenu');
      menuToggle.addEventListener('click', () => {
        const open = mobileMenu.hasAttribute('hidden') ? false : true;
        if (open) {
          mobileMenu.setAttribute('hidden', '');
          mobileMenu.style.display = 'none';
        } else {
          mobileMenu.removeAttribute('hidden');
          mobileMenu.style.display = 'block';
        }
        menuToggle.setAttribute('aria-expanded', String(!open));
      });
      // Close mobile menu on link click
      mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
        mobileMenu.setAttribute('hidden', '');
        mobileMenu.style.display = 'none';
        menuToggle.setAttribute('aria-expanded', 'false');
      }));

      // ======= Back to top button
      const toTop = document.getElementById('toTop');
      const onScroll = () => {
        if (window.scrollY > 400) {
          toTop.style.display = 'inline-flex';
        } else {
          toTop.style.display = 'none';
        }
      };
      document.addEventListener('scroll', onScroll, { passive: true });

      // ======= Reveal on scroll
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

      // ======= Contact form: mailto fallback + simple validation
      const form = document.getElementById('contactForm');
      const status = document.getElementById('formStatus');
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const data = new FormData(form);
        const name = data.get('name');
        const email = data.get('email');
        const subject = data.get('subject');
        const message = data.get('message');

        // rudimentary validation
        if (!name || !email || !subject || !message) {
          status.textContent = 'Please fill in all fields.';
          return;
        }
        status.textContent = 'Opening your email app…';
        const body = encodeURIComponent(`From: ${name} <${email}>\n\n${message}`);
        const mailto = `mailto:hello@example.com?subject=${encodeURIComponent(subject)}&body=${body}`;
        window.location.href = mailto;
      });

      // ======= Year in footer
      document.getElementById('year').textContent = new Date().getFullYear();