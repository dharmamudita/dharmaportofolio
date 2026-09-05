/**
 * DHARMA MUDITA - PORTFOLIO INTERACTIVE LOGIC (V3)
 * Features: HeartGuard-inspired Capsule Pill Nav, Mobile touch menu, Audio synth,
 * Real projects (HeartGuard AI, Portal SPPG, MerahPutih-Mart, Video Showreel),
 * Dual-Power switcher, and WhatsApp direct integration.
 */

// ------------------------------ Audio Synthesizer ------------------------------
class CyberAudio {
  constructor() {
    this.ctx = null;
    this.enabled = false;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    if (this.enabled) {
      this.init();
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      this.playTone(520, 0.08, 'sine');
    }
    return this.enabled;
  }

  playTone(freq = 440, duration = 0.05, type = 'sine') {
    if (!this.enabled || !this.ctx) return;
    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      gain.gain.setValueAtTime(0.04, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (e) {}
  }

  click() {
    this.playTone(650, 0.03, 'sine');
  }

  switchMode() {
    if (!this.enabled || !this.ctx) return;
    this.playTone(420, 0.04, 'sine');
    setTimeout(() => this.playTone(780, 0.05, 'sine'), 40);
  }
}

const cyberAudio = new CyberAudio();

// ------------------------------ Royal Blue & Neon Lime Particle Canvas ------------------------------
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

  window.addEventListener('resize', resize);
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

  function animate() {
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

    particles.forEach(p => {
      p.update();
      p.draw();
    });

    requestAnimationFrame(animate);
  }

  animate();
}

// ------------------------------ Typewriter Text ------------------------------
function initTypewriter() {
  const target = document.getElementById('typewriter-text');
  if (!target) return;

  const phrases = [
    'Full-Stack & Agentic AI Engineer',
    'Hybrid Video & Photo Editor',
    'Microsoft Office Specialist'
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  const typeSpeed = 75;
  const backSpeed = 40;
  const pauseTime = 1900;

  function type() {
    const currentPhrase = phrases[phraseIndex];
    if (isDeleting) {
      const nextText = currentPhrase.substring(0, charIndex - 1);
      target.innerHTML = nextText || '&nbsp;';
      charIndex--;
    } else {
      target.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
    }

    let delay = isDeleting ? backSpeed : typeSpeed;

    if (!isDeleting && charIndex === currentPhrase.length) {
      delay = pauseTime;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 350;
    }

    setTimeout(type, delay);
  }

  type();
}

// ------------------------------ Mouse Spotlight ------------------------------
function initCursorSpotlight() {
  const spotlight = document.getElementById('cursor-spotlight');
  if (!spotlight || window.innerWidth < 768) return;

  window.addEventListener('mousemove', (e) => {
    spotlight.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
  });
}

// ------------------------------ 3D Tilt Effect ------------------------------
function init3DTilt() {
  if (window.innerWidth < 768) return; // disable on touch/mobile for performance

  const tiltElements = document.querySelectorAll('[data-tilt]');

  tiltElements.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 5;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.015, 1.015, 1.015)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
  });
}

// ------------------------------ Dual-Power Skill Switcher ------------------------------
function initDualPowerMatrix() {
  const buttons = document.querySelectorAll('.dual-toggle-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-mode');

      cyberAudio.switchMode();

      buttons.forEach(b => {
        b.classList.remove('active', 'active-royal');
      });

      if (mode === 'manual') {
        btn.classList.add('active-royal');
      } else {
        btn.classList.add('active');
      }

      skillCards.forEach(card => {
        const manualSide = card.querySelector('.skill-manual-side');
        const aiSide = card.querySelector('.skill-ai-side');
        const statusBadge = card.querySelector('.skill-power-badge');

        if (mode === 'manual') {
          manualSide.classList.remove('opacity-40', 'scale-98');
          manualSide.classList.add('ring-1', 'ring-blue-500/50', 'bg-blue-950/30');
          aiSide.classList.add('opacity-40', 'scale-98');
          aiSide.classList.remove('ring-1', 'ring-lime-400/50', 'bg-lime-950/30');
          if (statusBadge) {
            statusBadge.innerHTML = '<i data-lucide="wrench" class="w-3 h-3 text-blue-400"></i><span class="text-blue-300">Manual Craftsmanship Active</span>';
          }
        } else if (mode === 'ai') {
          aiSide.classList.remove('opacity-40', 'scale-98');
          aiSide.classList.add('ring-1', 'ring-lime-400/60', 'bg-lime-950/20');
          manualSide.classList.add('opacity-40', 'scale-98');
          manualSide.classList.remove('ring-1', 'ring-blue-500/50', 'bg-blue-950/30');
          if (statusBadge) {
            statusBadge.innerHTML = '<i data-lucide="sparkles" class="w-3 h-3 text-lime-400"></i><span class="text-lime-300">10x AI Augmented Power</span>';
          }
        } else {
          // Sinergi
          manualSide.classList.remove('opacity-40', 'scale-98', 'ring-1', 'ring-blue-500/50', 'bg-blue-950/30');
          aiSide.classList.remove('opacity-40', 'scale-98', 'ring-1', 'ring-lime-400/60', 'bg-lime-950/20');
          if (statusBadge) {
            statusBadge.innerHTML = '<i data-lucide="zap" class="w-3 h-3 text-lime-400"></i><span class="text-slate-200">Dual-Power Synergy Active</span>';
          }
        }
      });

      if (window.lucide) {
        window.lucide.createIcons();
      }
    });
  });
}

// ------------------------------ Real Projects Data (HeartGuard AI, Portal SPPG, WaqfChain, YouTube Video) ------------------------------
const projectsData = {
  'demo-web-1': {
    title: 'HeartGuard AI',
    subtitle: 'Prediksi Risiko Kardiovaskular Berbasis AI',
    badge: 'VERCEL LIVE',
    date: '2026',
    image: 'assets/projects/demo_heartguard_real.png',
    description: 'Sistem aplikasi web diagnostik kesehatan interaktif yang menganalisis indikator klinis untuk mendeteksi risiko kardiovaskular secara instan dengan visualisasi metrik real-time.',
    techStack: ['Next.js / React', 'Machine Learning', 'Chart.js', 'Tailwind CSS'],
    liveLink: 'https://heartguard-ai-three.vercel.app/',
    codeLink: 'https://github.com/dharmamudita'
  },
  'demo-web-2': {
    title: 'Portal SPPG',
    subtitle: 'Sistem Manajemen Makan Bergizi Gratis',
    badge: 'PORTAL RESMI',
    date: '2026',
    image: 'assets/projects/demo_sppg_real.png',
    description: 'Platform portal manajemen operasional dan distribusi terpusat untuk program pemenuhan gizi nasional dengan sistem autentikasi dan pelacakan logistik berkala.',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'REST API'],
    liveLink: 'https://portalspggdemo.vercel.app/',
    codeLink: 'https://github.com/dharmamudita'
  },
  'demo-web-3': {
    title: 'WaqfChain',
    subtitle: 'Platform Wakaf Digital Transparan Web3',
    badge: 'VERCEL LIVE',
    date: '2026',
    image: 'assets/projects/demo_waqfchain.png',
    description: 'Platform wakaf digital transparan berbasis blockchain dan smart contract dengan kemudahan berwakaf mulai Rp10.000, integrasi Midtrans, dan pelacakan dana publik akuntabel.',
    techStack: ['Next.js / React', 'TypeScript', 'Tailwind CSS', 'Midtrans API', 'Web3'],
    liveLink: 'https://waqfchain.vercel.app/',
    codeLink: 'https://github.com/dharmamudita'
  },
  'demo-video-1': {
    title: 'Video Production & Editing Showcase',
    subtitle: 'Cinematic Cutting, Pacing & Color Grading',
    badge: 'YOUTUBE',
    date: '2025',
    image: 'assets/projects/demo_video_production.jpg',
    description: 'Kompilasi showcase pengeditan video komprehensif Dharma Mudita yang memadukan keahlian pemotongan ritme dinamis, pacing sinematik, visual b-roll AI, serta grading warna profesional.',
    techStack: ['Adobe Premiere Pro', 'DaVinci Resolve', 'After Effects', 'Sound Leveling'],
    liveLink: 'https://youtu.be/xli3HyE-wRI?si=R0NyXejAD7dz4Z4H',
    codeLink: 'https://github.com/dharmamudita'
  }
};

function initProjectsAndModal() {
  const filterBtns = document.querySelectorAll('.project-filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const modal = document.getElementById('modal-project');
  const modalContent = document.getElementById('modal-detail-content');
  const closeModalBtn = document.getElementById('modal-close-btn');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      cyberAudio.click();
      const filter = btn.getAttribute('data-filter');

      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category.includes(filter)) {
          card.style.display = 'block';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 40);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.96)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 250);
        }
      });
    });
  });

  // Open Modal
  document.querySelectorAll('[data-open-modal]').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      cyberAudio.click();
      const projId = trigger.getAttribute('data-open-modal');
      const data = projectsData[projId];
      if (!data) return;

      const isVideo = projId.includes('video');

      const mediaHtml = isVideo
        ? `<div class="relative w-full aspect-video rounded-xl overflow-hidden border-2 border-[#d7fc04] mb-3 bg-slate-950 shadow-lg" style="border-radius: 255px 15px 225px 15px / 15px 225px 15px 255px;">
             <iframe class="w-full h-full" src="https://www.youtube.com/embed/xli3HyE-wRI?autoplay=1" title="Video Showcase Dharma Mudita" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
           </div>`
        : `<div class="relative w-full h-40 sm:h-48 rounded-xl overflow-hidden border-2 border-[#d7fc04] mb-3 bg-slate-900 shadow-lg" style="border-radius: 255px 15px 225px 15px / 15px 225px 15px 255px;">
             <img src="${data.image}" alt="${data.title}" class="w-full h-full object-cover">
             <div class="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
             <div class="absolute bottom-2.5 left-3 flex items-center gap-2">
               <span class="canva-stamp-badge canva-stamp-lime text-[10px]">
                 ${data.badge}
               </span>
             </div>
           </div>`;

      modalContent.innerHTML = `
        ${mediaHtml}

        <!-- Header: Title & Year Badge -->
        <div class="flex items-start justify-between gap-3 mb-1.5 pt-1">
          <div>
            <h3 class="text-lg sm:text-xl font-extrabold font-display text-white tracking-tight leading-snug">
              ${data.title}
            </h3>
            <p class="text-xs text-[#38bdf8] font-mono mt-0.5">${data.subtitle}</p>
          </div>
          <span class="text-[11px] font-mono text-[#d7fc04] px-2.5 py-0.5 rounded-full bg-[#d7fc04]/10 border border-[#d7fc04]/40 shrink-0">
            ${data.date}
          </span>
        </div>

        <!-- Short Description -->
        <p class="text-slate-300 text-xs sm:text-[13px] leading-relaxed mb-3">
          ${data.description}
        </p>

        <!-- Tech Stack Badges (Canva Sketch Pill Style) -->
        <div class="flex flex-wrap gap-1.5 mb-4">
          ${data.techStack.map(t => `<span class="canva-tech-tag">${t}</span>`).join('')}
        </div>

        <!-- Action Links -->
        <div class="flex flex-wrap items-center justify-between gap-2.5 pt-3 border-t border-white/10">
          <button type="button" class="btn-discuss-project text-xs font-semibold text-[#d7fc04] hover:underline flex items-center gap-1.5 cursor-pointer">
            <i data-lucide="message-circle" class="w-3.5 h-3.5"></i>
            <span>Diskusikan Proyek</span>
          </button>
          <div class="flex items-center gap-2">
            <a href="${data.codeLink}" target="_blank" rel="noopener noreferrer" class="canva-modal-btn-code" title="Lihat Kode di GitHub">
              <i data-lucide="github" class="w-3.5 h-3.5"></i>
              <span>GitHub</span>
            </a>
            <a href="${data.liveLink}" target="_blank" rel="noopener noreferrer" class="canva-modal-btn-live" title="Buka Link">
              <i data-lucide="${isVideo ? 'play' : 'external-link'}" class="w-3.5 h-3.5"></i>
              <span>${isVideo ? 'Tonton di YouTube' : 'Buka Live Demo'}</span>
            </a>
          </div>
        </div>
      `;

      if (window.lucide) {
        window.lucide.createIcons();
      }

      const discussBtn = modalContent.querySelector('.btn-discuss-project');
      if (discussBtn) {
        discussBtn.addEventListener('click', () => {
          closeModal();
          const targetSection = document.getElementById('contact-form-container');
          if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
            const msgInput = document.getElementById('form-message');
            if (msgInput) {
              msgInput.value = `Halo Dharma, saya tertarik dengan proyek "${data.title}" dan ingin berdiskusi lebih lanjut...`;
              msgInput.focus();
            }
          }
        });
      }

      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeModal() {
    cyberAudio.click();
    modal.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => {
      modalContent.innerHTML = '';
    }, 250);
  }

  if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });
}

// ------------------------------ Toast Notifications ------------------------------
function showToast(title, message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  cyberAudio.playTone(type === 'success' ? 680 : 380, 0.08);

  const toast = document.createElement('div');
  toast.className = 'toast';

  const iconName = type === 'success' ? 'check-circle-2' : 'alert-circle';
  const iconColor = type === 'success' ? 'text-lime-400' : 'text-amber-400';

  toast.innerHTML = `
    <i data-lucide="${iconName}" class="w-5 h-5 ${iconColor} shrink-0"></i>
    <div class="text-sm">
      <div class="font-bold text-white">${title}</div>
      <div class="text-slate-300 text-xs">${message}</div>
    </div>
  `;

  container.appendChild(toast);

  if (window.lucide) {
    window.lucide.createIcons();
  }

  requestAnimationFrame(() => {
    toast.classList.add('show');
  });

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 4000);
}

// ------------------------------ Contact Actions & Print ------------------------------
function initContactActions() {
  // Web3Forms Direct AJAX Submission (Direct to Inbox dharmamudita404@gmail.com)
  const contactForm = document.getElementById('contact-form');
  const submitBtn = contactForm ? contactForm.querySelector('button[type="submit"]') : null;

  if (contactForm && submitBtn) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      cyberAudio.click();

      const nameInput = document.getElementById('form-name');
      const emailInput = document.getElementById('form-email');
      const messageInput = document.getElementById('form-message');

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const message = messageInput.value.trim();

      if (!name || !email || !message) {
        showToast('Data Belum Lengkap', 'Mohon lengkapi formulir sebelum mengirim pesan.', 'error');
        return;
      }

      // Save button state and set animated loading spinner
      const originalBtnContent = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.style.opacity = '0.85';
      submitBtn.innerHTML = `
        <svg class="w-5 h-5 animate-spin text-slate-950" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <span class="font-extrabold tracking-wide text-slate-950">Mengirim Pesan...</span>
      `;

      showToast('Mengirim Pesan...', 'Sedang meneruskan pesan ke email Dharma Mudita.', 'info');

      try {
        const formData = new FormData(contactForm);
        const object = Object.fromEntries(formData);
        const json = JSON.stringify(object);

        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: json
        });

        const result = await response.json();

        if (result.success) {
          showToast('Pesan Berhasil Terkirim!', `Terima kasih ${name}, pesan Anda telah masuk ke Gmail Dharma Mudita.`, 'success');
          contactForm.reset();
        } else {
          showToast('Pengiriman Gagal', result.message || 'Terjadi kendala saat mengirim pesan.', 'error');
        }
      } catch (err) {
        console.error('Web3Forms submit error:', err);
        showToast('Koneksi Terkendala', 'Membuka aplikasi email sebagai alternatif...', 'info');
        const subject = encodeURIComponent(`Pesan Portofolio dari ${name}`);
        const body = encodeURIComponent(`Nama: ${name}\nEmail: ${email}\n\nPesan:\n${message}`);
        window.location.href = `mailto:dharmamudita404@gmail.com?subject=${subject}&body=${body}`;
      } finally {
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
        submitBtn.innerHTML = originalBtnContent;
      }
    });
  }

  // Hero Micro-Interactions (Heart & Share)
  const heroLikeBtn = document.getElementById('hero-like-btn');
  if (heroLikeBtn) {
    heroLikeBtn.addEventListener('click', () => {
      cyberAudio.click();
      showToast('Terima Kasih!', 'Apresiasi Anda sangat berharga bagi Dharma Mudita.');
    });
  }

  const heroShareBtn = document.getElementById('hero-share-btn');
  if (heroShareBtn) {
    heroShareBtn.addEventListener('click', () => {
      cyberAudio.click();
      navigator.clipboard.writeText(window.location.href).then(() => {
        showToast('Link Portofolio Tersalin', 'URL portofolio siap dibagikan!');
      });
    });
  }

  // Audio Toggle
  const audioBtn = document.getElementById('audio-toggle-btn');
  if (audioBtn) {
    audioBtn.addEventListener('click', () => {
      const isEnabled = cyberAudio.toggle();
      audioBtn.innerHTML = isEnabled 
        ? '<svg class="w-4 h-4 text-[#d7fc04]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"/></svg>'
        : '<svg class="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2"/></svg>';
      showToast('Audio Efek', isEnabled ? 'Efek audio interaktif diaktifkan.' : 'Efek audio dinonaktifkan.');
    });
  }

  // Print CV Button
  const printCVBtns = document.querySelectorAll('.action-print-cv');
  printCVBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      cyberAudio.click();
      showToast('Menyiapkan CV', 'Membuka dialog cetak / simpan ke PDF...');
      setTimeout(() => {
        window.print();
      }, 500);
    });
  });
}

// ------------------------------ Mobile Navigation Toggle ------------------------------
function initMobileNavigation() {
  const hamburgerBtn = document.getElementById('mobile-hamburger-btn');
  const dropdown = document.getElementById('mobile-dropdown');
  const navItems = document.querySelectorAll('.mobile-nav-item');

  if (!hamburgerBtn || !dropdown) return;

  hamburgerBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    cyberAudio.click();
    dropdown.classList.toggle('open');
    const isOpen = dropdown.classList.contains('open');
    hamburgerBtn.innerHTML = isOpen 
      ? '<svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>' 
      : '<svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>';
  });

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      dropdown.classList.remove('open');
      hamburgerBtn.innerHTML = '<svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>';
    });
  });

  document.addEventListener('click', (e) => {
    if (!dropdown.contains(e.target) && e.target !== hamburgerBtn) {
      dropdown.classList.remove('open');
      hamburgerBtn.innerHTML = '<svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>';
    }
  });
}

// ------------------------------ Floating Navbar Active Link on Scroll ------------------------------
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const desktopLinks = document.querySelectorAll('.nav-link-pill');
  const mobileLinks = document.querySelectorAll('.mobile-nav-item');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 180;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    desktopLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });

    mobileLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

// ------------------------------ DOM Ready ------------------------------
document.addEventListener('DOMContentLoaded', () => {
  initParticleCanvas();
  initCursorSpotlight();
  initTypewriter();
  init3DTilt();
  initDualPowerMatrix();
  initProjectsAndModal();
  initContactActions();
  initMobileNavigation();
  initScrollSpy();

  if (window.lucide) {
    window.lucide.createIcons();
  }
});
