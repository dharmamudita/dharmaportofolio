export function initMotion(listen, cleanup) {
  function initParticleCanvas() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];
    const particleCount = window.innerWidth < 768 ? 24 : 40;

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }

    listen(window, 'resize', resize);
    resize();

    class Particle {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.35;
        this.vy = (Math.random() - 0.5) * 0.35;
        this.radius = Math.random() * 1.5 + 0.8;
        this.color = Math.random() > 0.3 ? 'rgba(0, 71, 255, ' : 'rgba(215, 252, 4, ';
        this.alpha = Math.random() * 0.45 + 0.15;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color + this.alpha + ')';
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    let frame;
    let resumeTimer;
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    function animate() {
      if (document.hidden || reducedMotion.matches) return;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0, 71, 255, ${0.12 * (1 - dist / 110)})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      frame = requestAnimationFrame(animate);
    }

    // Keep the last particle frame visible while the browser scrolls.
    function resetCanvas() {
      cancelAnimationFrame(frame);
      clearTimeout(resumeTimer);
      if (reducedMotion.matches) ctx.clearRect(0, 0, width, height);
      else if (!document.hidden) frame = requestAnimationFrame(animate);
    }
    listen(document, 'visibilitychange', resetCanvas);
    listen(reducedMotion, 'change', resetCanvas);
    listen(
      window,
      'scroll',
      () => {
        cancelAnimationFrame(frame);
        clearTimeout(resumeTimer);
        resumeTimer = setTimeout(() => {
          frame = requestAnimationFrame(animate);
        }, 140);
      },
      { passive: true },
    );
    cleanup.push(() => {
      cancelAnimationFrame(frame);
      clearTimeout(resumeTimer);
    });
    animate();
  }

  // ------------------------------ Mouse Spotlight ------------------------------
  function initCursorSpotlight() {
    const spotlight = document.getElementById('cursor-spotlight');
    if (!spotlight || window.innerWidth < 768) return;

    listen(window, 'mousemove', (e) => {
      spotlight.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    });
  }

  // ------------------------------ 3D Tilt Effect ------------------------------
  function init3DTilt() {
    if (window.innerWidth < 768) return; // disable on touch/mobile for performance

    const tiltElements = document.querySelectorAll('[data-tilt]');

    tiltElements.forEach((card) => {
      listen(card, 'mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -5;
        const rotateY = ((x - centerX) / centerX) * 5;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.015, 1.015, 1.015)`;
      });

      listen(card, 'mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      });
    });
  }

  function initScrollSpy() {
    const bar = document.querySelector('.pill-navbar');
    const track = bar.querySelector('.nav-segmented-pill');
    const links = [...track.querySelectorAll('.nav-link-pill')];
    const sections = links.map((link) => document.getElementById(link.dataset.section));
    const pointerMotion = matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    );
    let active;

    function align() {
      track.style.setProperty('--tab-x', active.offsetLeft + 'px');
      track.style.setProperty('--tab-width', active.offsetWidth + 'px');
      track.style.setProperty('--tab-height', active.offsetHeight + 'px');
    }

    function update() {
      const index = sections.findLastIndex((section) => section && section.getBoundingClientRect().top <= 180);
      const next = links[index] || links.find(link => link.pathname === location.pathname) || links[0];
      bar.classList.toggle('compact', scrollY > 75);
      if (next === active) return;
      active = next;
      links.forEach((link) => {
        link.classList.toggle('active', link === active);
        if (link === active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
      align();
    }

    links.forEach((link) => {
      listen(link, 'pointermove', (event) => {
        if (!pointerMotion.matches || event.pointerType !== 'mouse') return;
        const box = link.getBoundingClientRect();
        link.style.setProperty('--pull-x', ((event.clientX - box.left) / box.width - 0.5) * 6 + 'px');
        link.style.setProperty('--pull-y', ((event.clientY - box.top) / box.height - 0.5) * 5 + 'px');
      });
      listen(link, 'pointerleave', () => {
        link.style.removeProperty('--pull-x');
        link.style.removeProperty('--pull-y');
      });
    });
    update();
    requestAnimationFrame(() => track.classList.add('ready'));
    const resize = new ResizeObserver(() => {
      update();
      align();
    });
    cleanup.push(() => resize.disconnect());
    [track, ...links, ...sections.filter(Boolean)].forEach((element) => resize.observe(element));
    listen(window, 'scroll', update, { passive: true });
  }

  // Animate each element only on its first appearance. Content stays visible without JS.
  function initSectionReveals() {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches || !window.IntersectionObserver) return;
    const mobile = matchMedia('(max-width: 767px)');
    const finish = (event) => {
      if (event.animationName !== 'section-enter') return;
      event.target.classList.remove('reveal-once');
      event.target.style.removeProperty('--reveal-delay');
    };
    listen(document, 'animationend', finish);
    listen(document, 'animationcancel', finish);
    const observer = new IntersectionObserver(
      (entries) => {
        const order = new Map();
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting || !target.getClientRects().length) continue;
          observer.unobserve(target);
          if (target.matches(':focus-within') || reduced.matches) continue;
          const section = target.closest('section');
          const step = order.get(section) || 0;
          order.set(section, step + 1);
          const interval = target.matches('.tool-list li') ? 24 : 70;
          const delay = Math.min(step * interval, 280);
          target.style.setProperty('--reveal-delay', (mobile.matches ? delay / 2 : delay) + 'ms');
          target.classList.add('reveal-once');
        }
      },
      { rootMargin: '0px 0px -4% 0px' },
    );
    document
      .querySelectorAll(
        '[data-reveal], .profile-intro > *, .tool-list li, #journey .pl-6, #contact-form-container',
      )
      .forEach((el) => observer.observe(el));
    cleanup.push(() => observer.disconnect());
    listen(reduced, 'change', () => {
      if (reduced.matches) observer.disconnect();
    });
  }

  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    initParticleCanvas();
    initCursorSpotlight();
    init3DTilt();
  }
  initScrollSpy();
  initSectionReveals();
}
