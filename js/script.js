/* Portfolio Interactions */

document.addEventListener('DOMContentLoaded', () => {
  const html = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const navItems = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const emailAddress = document.getElementById('emailAddress');
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const currentYear = document.getElementById('currentYear');
  const scrollProgress = document.getElementById('scrollProgress');
  const heroBio = document.getElementById('heroBio');
  const toneButtons = document.querySelectorAll('.tone-btn');
  const generateBioBtn = document.getElementById('generateBioBtn');
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');

  // Footer Year
  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  // Theme Toggle
  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    html.setAttribute('data-theme', savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const nextTheme = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', nextTheme);
      localStorage.setItem('portfolio-theme', nextTheme);
    });
  }

  // Mobile Navigation Menu
  const closeMenu = () => {
    if (!menuToggle || !navLinks) return;
    menuToggle.classList.remove('open');
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  };

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.classList.toggle('open', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navItems.forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', (event) => {
      if (!navLinks.contains(event.target) && !menuToggle.contains(event.target)) {
        closeMenu();
      }
    });
  }

  // Active Nav Link Highlighting
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navItems.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
  );

  sections.forEach((section) => sectionObserver.observe(section));

  // Scroll Reveal and Skill Bars
  const revealElements = document.querySelectorAll('.reveal');
  const progressBars = document.querySelectorAll('.progress-fill');

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  const barObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const targetWidth = entry.target.getAttribute('data-width');
          if (targetWidth) {
            entry.target.style.width = targetWidth;
          }
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.25 }
  );

  progressBars.forEach((bar) => barObserver.observe(bar));

  // Project Filter
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');

      filterButtons.forEach((other) => {
        const isActive = other === btn;
        other.classList.toggle('active', isActive);
        other.setAttribute('aria-selected', String(isActive));
      });

      projectCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        const show = filter === 'all' || category === filter;
        card.classList.toggle('hidden', !show);
      });
    });
  });

  // Copy Email Button
  if (copyEmailBtn && emailAddress) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = emailAddress.textContent.trim();
      try {
        await navigator.clipboard.writeText(email);
        copyEmailBtn.textContent = 'Copied!';
      } catch {
        const temp = document.createElement('textarea');
        temp.value = email;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        temp.remove();
        copyEmailBtn.textContent = 'Copied!';
      }

      setTimeout(() => {
        copyEmailBtn.textContent = 'Copy';
      }, 2000);
    });
  }

  // Contact Form Validation
  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const subject = document.getElementById('subject').value.trim() || `Portfolio message from ${name}`;
      const message = document.getElementById('message').value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      formStatus.className = 'form-status';

      if (!name || !email || !message) {
        formStatus.textContent = 'Please fill in your name, email, and message.';
        formStatus.classList.add('error');
        return;
      }

      if (!emailPattern.test(email)) {
        formStatus.textContent = 'Please enter a valid email address.';
        formStatus.classList.add('error');
        return;
      }

      const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
      const mailtoUrl = `mailto:saifulmenon61@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailtoUrl;

      formStatus.textContent = 'Opening your email client to send this message to saifulmenon61@gmail.com.';
      formStatus.classList.add('success');
      contactForm.reset();
    });
  }

  // Scroll Progress Bar
  if (scrollProgress) {
    const updateScrollProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      scrollProgress.style.width = `${Math.min(100, Math.max(0, percent))}%`;
    };
    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    updateScrollProgress();
  }

  // Bio Preset Switcher
  if (heroBio && generateBioBtn && toneButtons.length) {
    const bioLibrary = {
      balanced: [
        'IT student building reliable web applications with Python, Django, and modern frontend technologies — driven by a deep curiosity about how computer hardware and systems work beneath the surface.',
        'I combine Python, Django, and clean frontend engineering to create responsive web apps while researching computer hardware and how machines interact with people.',
        'Information Technology student passionate about web development and practical IT troubleshooting, working toward a career in hardware engineering, embedded systems, or systems infrastructure.'
      ],
      hardware: [
        'Practical computer troubleshooting and curiosity about how computers really interact with us drive my work — I build web software with Python, Django, and JavaScript while aiming for embedded systems and systems infrastructure.',
        'From Django backends to diagnosing and repairing everyday PC issues, I study IT to connect software development with hardware engineering and systems infrastructure.',
        'Focused on how computers really interact with us. Currently building with Python, Django, and frontend tools while applying practical IT diagnostics and exploring hardware and embedded fundamentals.'
      ],
      recruiter: [
        'IT student skilled in Python, Django, REST APIs, and responsive frontend development, with hands-on PC troubleshooting and repair skills. Seeking internship and junior opportunities to contribute and grow.',
        'Hands-on developer experienced in building Django web platforms and JavaScript interfaces, bringing solid basic IT computing and diagnostic skills alongside a goal in hardware and systems infrastructure.',
        'Results-driven IT student ready to build reliable web solutions with Python and Django, backed by practical troubleshooting experience and a focus on future hardware and systems work.'
      ]
    };

    let currentTone = 'balanced';
    let lastIndex = { balanced: 0, hardware: -1, recruiter: -1 };
    let typingTimer = null;

    const typeText = (text) => {
      if (typingTimer) clearTimeout(typingTimer);
      heroBio.textContent = '';

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) {
        heroBio.textContent = text;
        return;
      }

      const caret = document.createElement('span');
      caret.className = 'bio-caret';
      let index = 0;

      const step = () => {
        heroBio.textContent = text.slice(0, index);
        heroBio.appendChild(caret);
        if (index < text.length) {
          index += 2;
          typingTimer = setTimeout(step, 18);
        } else {
          setTimeout(() => caret.remove(), 900);
        }
      };

      step();
    };

    const generateNextBio = () => {
      const list = bioLibrary[currentTone];
      const nextIndex = (lastIndex[currentTone] + 1) % list.length;
      lastIndex[currentTone] = nextIndex;
      typeText(list[nextIndex]);
    };

    toneButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentTone = btn.getAttribute('data-tone');
        toneButtons.forEach((other) => other.classList.toggle('active', other === btn));
        generateNextBio();
      });
    });

    generateBioBtn.addEventListener('click', generateNextBio);
  }

  // Custom Cursor Animation
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (cursorDot && cursorRing && finePointer && !reducedMotion) {
    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;

    document.addEventListener('mousemove', (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
      document.body.classList.add('cursor-visible');
    });

    document.addEventListener('mouseleave', () => {
      document.body.classList.remove('cursor-visible');
    });

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;
      requestAnimationFrame(animateRing);
    };

    requestAnimationFrame(animateRing);

    const interactiveSelector = 'a, button, input, textarea, .project-card, .skill-card';
    document.addEventListener('mouseover', (event) => {
      if (event.target.closest(interactiveSelector)) {
        document.body.classList.add('cursor-hover');
      }
    });
    document.addEventListener('mouseout', (event) => {
      if (event.target.closest(interactiveSelector)) {
        document.body.classList.remove('cursor-hover');
      }
    });
  }
});
