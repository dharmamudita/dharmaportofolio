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

  let frame;
  let resumeTimer;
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

    frame = requestAnimationFrame(animate);
  }

  // Keep the last particle frame visible while the browser scrolls.
  window.addEventListener('scroll', () => {
    cancelAnimationFrame(frame);
    clearTimeout(resumeTimer);
    resumeTimer = setTimeout(() => {
      frame = requestAnimationFrame(animate);
    }, 140);
  }, { passive: true });
  animate();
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

function initFilters(selector, apply, initialFilter = 'all') {
  const buttons = document.querySelectorAll(selector);
  function select(button) {
    buttons.forEach(item => {
      item.classList.toggle('active', item === button);
      item.setAttribute('aria-pressed', String(item === button));
    });
    apply(button.dataset.filter);
  }
  buttons.forEach(button => button.addEventListener('click', () => {
    cyberAudio.click();
    select(button);
  }));
  select([...buttons].find(button => button.dataset.filter === initialFilter) || buttons[0]);
}

function initSkills() {
  const list = document.getElementById('tool-list');
  const tools = [...list.children];
  const more = document.getElementById('more-skills');
  const narrow = matchMedia('(max-width: 1023px)');
  let matches = tools;
  let expanded = false;
  function render() {
    const limit = narrow.matches ? 12 : 18;
    const visible = expanded ? matches : matches.slice(0, limit);
    list.dataset.visible = visible.length;
    tools.forEach(tool => { tool.hidden = !visible.includes(tool); });
    more.hidden = matches.length <= limit;
    more.setAttribute('aria-expanded', String(expanded));
    more.children[0].hidden = expanded;
    more.children[1].hidden = !expanded;
  }

  initFilters('.skill-filters button', category => {
    matches = tools.filter(tool => category === 'all' || tool.dataset.skill.split(' ').includes(category));
    expanded = false;
    render();
  });
  more.addEventListener('click', () => {
    expanded = !expanded;
    render();
    if (!expanded && more.getBoundingClientRect().top < 85) {
      document.querySelector('.skill-filters').scrollIntoView({ block: 'start' });
    }
  });
  narrow.addEventListener('change', () => {
    expanded = false;
    render();
  });
}

function translate(id, en) {
  return document.documentElement.lang === 'en' ? en : id;
}

function initLanguage() {
  const toggle = document.getElementById('language');
  const labels = {
    'Navigasi utama': 'Main navigation', 'Navigasi bawah': 'Footer navigation',
    'Profil': 'Profile', 'Proyek': 'Projects', 'Keahlian': 'Skills', 'Pengalaman': 'Experience',
    'Kontak': 'Contact', 'Efek suara': 'Sound effects', 'Unduh CV': 'Download CV',
    'Unduh CV PDF (Dharma Mudita)': 'Download CV (Dharma Mudita)',
    'Kirim Pesan': 'Send message', 'Salin Link Portofolio': 'Copy portfolio link',
    'Bagikan': 'Share', 'Buka Profil GitHub Dharma Mudita': 'Open Dharma Mudita’s GitHub profile',
    'Filter keahlian': 'Filter skills', 'Filter proyek': 'Filter projects', 'Halaman proyek': 'Project pages',
    'WaqfChain - Platform Wakaf Digital Transparan': 'WaqfChain - Digital waqf platform',
    'Nama Anda': 'Your name', 'nama@email.com': 'name@example.com',
    'Tuliskan pesan atau kebutuhan Anda di sini...': 'Tell me about your project...',
    'Tutup Modal': 'Close dialog', 'Tutup': 'Close', 'Teknologi dan alat': 'Tools and technologies',
    'Kembali ke atas': 'Back to top', 'Pratinjau proyek': 'Project preview'
  };
  const attributes = [];
  document.querySelectorAll('[aria-label], [title], [placeholder], [alt]').forEach(el => {
    for (const key of ['aria-label', 'title', 'placeholder', 'alt']) {
      const original = el.getAttribute(key);
      if (!original) continue;
      const english = labels[original] || (original.startsWith('Beranda ') && original.slice(8) + ' homepage');
      if (english) attributes.push({ el, key, original, english });
    }
  });
  function apply(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-en]').forEach(el => {
      el.dataset.id ??= el.textContent;
      el.textContent = translate(el.dataset.id, el.dataset.en);
    });
    attributes.forEach(({ el, key, original, english }) => el.setAttribute(key, translate(original, english)));
    toggle.lang = translate('en', 'id');
    toggle.textContent = toggle.lang.toUpperCase();
    toggle.title = translate('Switch to English', 'Ganti ke Bahasa Indonesia');
    toggle.setAttribute('aria-label', toggle.title);
  }
  let saved;
  try { saved = localStorage.getItem('portfolio-language'); } catch {}
  apply(saved === 'en' ? 'en' : 'id');
  toggle.addEventListener('click', () => {
    apply(toggle.lang);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      toggle.animate([{ transform: 'translateY(3px)', opacity: .5 }, { transform: 'none', opacity: 1 }], 240);
    }
    try { localStorage.setItem('portfolio-language', document.documentElement.lang); } catch {}
  });
}

function initPageControls() {
  const back = document.getElementById('return-top');
  const progress = document.getElementById('reading-progress');
  function update() {
    const height = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = 'scaleX(' + Math.min(1, Math.max(0, scrollY / (height || 1))) + ')';
    const hideBack = scrollY < innerHeight * 0.85;
    if (back.hidden !== hideBack) back.hidden = hideBack;
  }
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  new ResizeObserver(update).observe(document.body);
  update();
  document.querySelectorAll('.nav-link-pill').forEach(link => {
    let hide;
    link.addEventListener('click', () => {
      document.querySelectorAll('.show-hint').forEach(item => item.classList.remove('show-hint'));
      link.classList.add('show-hint');
      clearTimeout(hide);
      hide = setTimeout(() => link.classList.remove('show-hint'), 1100);
    });
  });
  document.querySelectorAll('.project-img').forEach(img => {
    const done = () => img.parentElement.classList.remove('loading-image');
    if (img.complete) return;
    img.parentElement.classList.add('loading-image');
    img.addEventListener('load', done, { once: true });
    img.addEventListener('error', done, { once: true });
  });
  document.getElementById('copy-email').addEventListener('click', async () => {
    const address = document.querySelector('#contact a[href^="mailto:"]').textContent.trim();
    try {
      await navigator.clipboard.writeText(address);
      showToast(translate('Email disalin', 'Email copied'), address);
    } catch {
      showToast(translate('Salin alamat ini', 'Copy this address'), address, 'info');
    }
  });
}

const projectsData = {
  'sman2': {
    title: 'SMA Negeri 2 Buay Bahuga',
    subtitle: 'Portal sekolah di Kabupaten Way Kanan',
    badge: 'Pendidikan',
    image: 'assets/projects/sman2.webp',
    description: 'Pengunjung dapat melihat profil, kurikulum, dan lokasi sekolah. Siswa dan guru dapat membuka dasbor dan sistem pembelajaran daring langsung dari beranda.',
    subtitleEn: 'School portal for Way Kanan Regency',
    descriptionEn: 'Visitors can explore the school profile, curriculum, and location. Students and teachers can open the dashboard and online learning platform from the home page.',
    techStack: ['Next.js', 'LMS'],
    liveLink: 'https://www.sman2buaybahuga.sch.id/'
  },
  'standout': {
    title: 'Standout Barbershop',
    subtitle: 'Studio cukur pria di Bandar Lampung',
    badge: 'Bisnis lokal',
    image: 'assets/projects/standout.webp',
    description: 'Pelanggan dapat melihat referensi gaya rambut dan galeri studio, memeriksa lokasi serta jam buka, lalu menghubungi barbershop untuk memesan kursi.',
    subtitleEn: 'Men’s barbershop in Bandar Lampung',
    descriptionEn: 'Clients can browse haircuts and photos of the studio, check opening hours and directions, and contact the team to reserve a chair.',
    techStack: ['Next.js', 'Reservasi'],
    liveLink: 'https://standoutbarbershop.vercel.app/'
  },
  'vonetis': {
    title: 'VONETIS',
    subtitle: 'Katalog layanan kreatif dan akademik',
    badge: 'Jasa digital',
    image: 'assets/projects/vonetis.webp',
    description: 'Pengunjung dapat membandingkan layanan dan harga awal, mulai dari pembuatan situs hingga produksi visual berbasis AI, lalu mendiskusikan kebutuhan melalui WhatsApp.',
    subtitleEn: 'Creative and academic services',
    descriptionEn: 'Visitors can compare services and starting prices, from web development to AI visuals, then discuss their needs on WhatsApp.',
    techStack: ['Next.js', 'WhatsApp'],
    liveLink: 'https://www.vonetisofficial.store/'
  },
  'zifora': {
    title: 'ZIFORA',
    subtitle: 'Pengelolaan zakat, infak, dan wakaf',
    badge: 'Teknologi finansial',
    image: 'assets/projects/zifora.webp',
    description: 'Pengguna dapat menghitung zakat berdasarkan penghasilan, menjelajahi peta penerima manfaat, dan melihat laporan penghimpunan dana serta aset wakaf.',
    subtitleEn: 'Managing zakat, infaq, and waqf',
    descriptionEn: 'Users can calculate zakat on income, explore a map of beneficiaries, and review fundraising and waqf asset reports.',
    techStack: ['GIS', 'QRIS'],
    liveLink: 'https://zifora-teammiaw.vercel.app/'
  },
  'demo-web-1': {
    title: 'HeartGuard AI',
    subtitle: 'Estimasi risiko penyakit jantung',
    badge: 'DEMO',
    date: '2026',
    image: 'assets/projects/demo_heartguard_real.png',
    description: 'Pengguna memasukkan data kesehatan untuk melihat estimasi model dalam bentuk grafik. Aplikasi ini merupakan demo dan tidak memberikan diagnosis medis.',
    subtitleEn: 'Heart disease risk estimation',
    descriptionEn: 'Users enter health data to view the model’s estimates in a chart. This demo does not provide a medical diagnosis.',
    techStack: ['Next.js / React', 'Machine Learning', 'Chart.js', 'Tailwind CSS'],
    liveLink: 'https://heartguard-ai-three.vercel.app/',

  },
  'demo-web-2': {
    title: 'Portal SPPG',
    subtitle: 'Distribusi makanan dalam program Makan Bergizi Gratis',
    badge: 'DEMO',
    date: '2026',
    image: 'assets/projects/demo_sppg_real.png',
    description: 'Portal ini menyatukan informasi operasional dan pelacakan distribusi makanan. Pengguna dapat masuk ke sistem dan memantau status pengiriman secara berkala.',
    subtitleEn: 'Meal distribution for Indonesia’s free nutritious meals program',
    descriptionEn: 'The portal brings operations and distribution tracking together. Users can sign in and monitor delivery status.',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'REST API'],
    liveLink: 'https://portalspggdemo.vercel.app/',

  },
  'demo-web-3': {
    title: 'WaqfChain',
    subtitle: 'Wakaf digital dan pelacakan dana',
    badge: 'DEMO',
    date: '2026',
    image: 'assets/projects/demo_waqfchain.png',
    description: 'Wakif dapat memilih proyek dan melakukan pembayaran melalui Midtrans. Aplikasi menggunakan smart contract untuk mencatat transaksi agar aliran dana dapat ditelusuri.',
    subtitleEn: 'Digital waqf and fund tracking',
    descriptionEn: 'Donors can choose a project and pay through Midtrans. Smart contracts record transactions so users can trace how funds move.',
    techStack: ['Next.js / React', 'TypeScript', 'Tailwind CSS', 'Midtrans API', 'Web3'],
    liveLink: 'https://waqfchain.vercel.app/',

  },
  'demo-video-1': {
    title: 'Penyuntingan Video',
    subtitle: 'Tempo, warna, dan suara',
    badge: 'YOUTUBE',
    date: '2025',
    image: 'assets/projects/demo_video_production.jpg',
    description: 'Saya menyusun urutan adegan, menyesuaikan warna, dan menyeimbangkan volume suara. Cuplikan tambahan yang dibuat dengan AI melengkapi rangkaian gambar utama.',
    subtitleEn: 'Pacing, color, and sound',
    descriptionEn: 'I edited sequences, matched colors, and balanced audio levels. AI-generated supporting footage complements the main shots.',
    techStack: ['Adobe Premiere Pro', 'DaVinci Resolve', 'After Effects', 'Sound Leveling'],
    liveLink: 'https://youtu.be/xli3HyE-wRI?si=R0NyXejAD7dz4Z4H',

  }
};

const photoProjects = [
  ['fragmented', 1, 'Fragmented Self', 'Potret cermin dalam grid asimetris dengan tekstur cetak dan potongan JavaScript.', 'A mirror portrait framed by an asymmetric grid, print textures and JavaScript snippets.'],
  ['river', 3, 'End of an Era', 'Tiga momen bersama teman, dari jembatan hingga tepi sungai, dalam bingkai tipografi piksel.', 'Three moments with friends, from the bridge to the riverbank, framed by pixel lettering.'],
  ['era', 1, 'An Era Gone By', 'Potret angkatan Informatika dengan kolase foto dan judul bergaya 8-bit.', 'An Informatics class portrait with photo strips and an 8-bit title.'],
  ['bieem', 1, 'This Place Again?', 'Potret di depan Warung Bi Eem dengan fasad monokrom dan huruf tebal.', 'A portrait outside Warung Bi Eem with a monochrome storefront and bold lettering.'],
  ['familiar', 1, 'A Familiar Place', 'Sebuah rumah di Bandung dibingkai pepohonan dan tipografi bertingkat.', 'Trees and staggered lettering frame a house in Bandung.'],
  ['itb', 1, 'Institut Teknologi Bandung', 'Potret di depan gerbang ITB dengan latar hitam putih dan judul melengkung.', 'A portrait at the ITB gates with a black-and-white backdrop and curved type.'],
  ['selected', 5, 'Selected Moments', 'Lima halaman album foto dengan bingkai transparan dan aksen tulisan tangan.', 'A five-page photo album with translucent frames and handwritten accents.'],
  ['ibu', 1, 'Selamat Hari Ibu', 'Potret keluarga dengan kolase bunga dan huruf berlapis.', 'A family portrait with a floral collage and layered lettering.'],
  ['nights', 3, 'Nights Like These', 'Foto malam METHAMORZ dalam tiga panel dengan judul merah bergelombang.', 'Nighttime snapshots of METHAMORZ across three panels with a flowing red headline.'],
  ['funday', 3, 'Funday ’24', 'Dokumentasi Funday dalam panorama merah dan emas dengan lambang angkatan.', 'A red and gold Funday panorama featuring the class emblem.'],
  ['dyah', 3, 'Terima Kasih, Miss Dyah', 'Tiga panel penghargaan untuk Miss Dyah dengan potret bersama mahasiswa.', 'A three-panel tribute to Miss Dyah featuring portraits with her students.'],
  ['march', 3, 'We March as One', 'Pita merah diagonal menyatukan tiga foto kegiatan METHAMORZ.', 'A diagonal red banner connects three panels of METHAMORZ event photos.'],
  ['kaderisasi', 3, 'Final Kaderisasi METHAMORZ', 'Foto angkatan 2023 dan rangkaian dokumentasi acara dalam tiga panel.', 'A three-panel spread combining the class of 2023 portrait and event photos.'],
  ['more', 3, 'One More Photo', 'Kolase foto instan di atas panorama kelompok bernuansa marun.', 'Instant photo prints layered over a maroon group panorama.'],
  ['bergerak', 3, 'Bergerak Menuju Perubahan', 'Tiga potret kelompok dalam rangkaian poster oranye dan merah.', 'Group photography across three orange and red poster panels.'],
  ['bersama', 1, 'METHAMORZ · Bersama', 'Sampul video dengan dua foto cetak bertumpuk.', 'A video cover featuring two overlapping photo prints.'],
  ['identity', 2, 'METHAMORZ · Informatika 2023', 'Monogram angkatan dan penerapannya pada poster Informatika 2023.', 'The class monogram and its use on an Informatics 2023 poster.'],
  ['always', 2, 'Always With You', 'Sepasang wallpaper desktop dalam palet biru dan merah muda.', 'A pair of desktop wallpapers in blue and pink.'],
  ['catalog', 2, 'VONETIS · Katalog Digital', 'Katalog dan poster layanan digital dengan susunan harga per paket.', 'A digital catalog and a service poster with pricing by plan.'],
  ['algorithm', 1, 'Brute Force vs. Backtracking', 'Infografik yang membandingkan cara kerja dua algoritma pencarian.', 'An infographic comparing two approaches to search problems.'],
  ['cure', 1, 'Pink FM · The Cure', 'Sampul edit tipografi The Cure dengan potret lingkaran dan palet merah muda.', 'A pink typography cover for The Cure with a circular portrait.'],
  ['bloom', 5, 'Palembang in Bloom', 'Lima potret perjalanan dengan kolase bunga dan gradasi merah muda.', 'A travel diary in five frames with floral collages and pink gradients.'],
  ['carmen', 4, 'Carmen · Fearless', 'Tiga panel tipografi yang menyatu menjadi satu poster, diikuti sampul video.', 'Three connected poster panels followed by the video cover.'],
  ['love', 1, 'Novi · Love Story', 'Sampul bergaya surat cinta dengan amplop merah dan potongan foto.', 'A love letter cover with a red envelope and photo cutouts.'],
  ['sore', 5, 'Sore di Palembang', 'Dari taman hingga senja, teks mengikuti garis arsitektur dan bentuk foto.', 'From gardens to dusk, type follows architectural lines and photo shapes.'],
  ['arcade', 1, 'Carmen · Pink Arcade', 'Sampul You Belong With Me dengan hati piksel dan pola kotak retro.', 'Pixel hearts and a retro grid frame the You Belong With Me cover.'],
  ['december', 5, 'Palembang in December', 'Catatan visual dari Monpera hingga suasana kota selepas gelap.', 'A visual journal from Monpera to the city after dark.'],
  ['novi', 1, 'Novi · Love Story in Pink', 'Potret dalam bingkai lingkaran dengan bunga dan huruf bergaya retro.', 'A circular portrait framed by flowers and retro lettering.'],
  ['surf', 1, 'Carmen · Pink Surf Club', 'Ombak, irisan jeruk, dan huruf tebal untuk sampul Cruel Summer.', 'Waves, citrus slices and bold type for the Cruel Summer cover.'],
  ['portraits', 5, 'Palembang · City Portraits', 'Kolase potret dan arsitektur dengan tata letak editorial.', 'Portraits and architecture in an editorial collage.'],
  ['dharma', 3, 'Dharma Mudita', 'Tiga poster profil yang menyambungkan dunia pemrograman dan desain.', 'Three profile posters connecting software development and design.'],
  ['city', 5, 'Palembang · Around the City', 'Cerita perjalanan dan kompetisi bisnis dalam lima halaman foto.', 'Five photo spreads documenting a trip and a business competition.'],
].map(([id, count, title, description, english]) => ({ id, count, title, description, english }));

function renderPhotoProjects() {
  const grid = document.getElementById('project-grid');
  for (const photo of photoProjects) {
    const series = photo.count > 1;
    const cover = `assets/projects/photos/${photo.id}-${series ? 'preview' : '1'}.jpg`;
    grid.insertAdjacentHTML('beforeend', `
      <article class="project-card glass-panel rounded-2xl overflow-hidden group hover:border-[#d7fc04]/60" data-category="photo">
        <div class="reel-cover photo-cover aspect-video relative overflow-hidden" style="--cover:url('${cover}')">
          <img src="${cover}" alt="" loading="lazy" decoding="async">
          <span class="absolute top-3 left-3 px-2 py-1 rounded bg-slate-950 text-[#d7fc04] font-mono text-xs"
            data-en="${series ? photo.count + ' slides' : 'Photo'}">${series ? photo.count + ' slide' : 'Foto'}</span>
        </div>
        <div class="p-5 sm:p-6 space-y-2">
          <h3 class="text-lg font-bold font-display text-white group-hover:text-[#d7fc04]">
            <button class="project-open" type="button" data-open-modal="photo-${photo.id}" aria-haspopup="dialog">${photo.title}</button>
          </h3>
          <p class="text-slate-300 text-xs leading-relaxed" data-en="${photo.english}">${photo.description}</p>
          <div class="flex items-center gap-2 pt-2 border-t border-white/10 text-xs text-[#d7fc04]">
            <i data-lucide="${series ? 'images' : 'image'}" class="w-4 h-4"></i>
            <span data-en="${series ? 'View series' : 'View photo'}">${series ? 'Lihat seri' : 'Lihat foto'}</span>
          </div>
        </div>
      </article>`);
  }
  document.querySelectorAll('.project-filter-btn').forEach(button => {
    const type = button.dataset.filter;
    const count = grid.querySelectorAll(type === 'all' ? '.project-card' : `[data-category="${type}"]`).length;
    button.textContent = button.textContent.trim() + ' (' + count + ')';
    if (button.dataset.en) button.dataset.en += ' (' + count + ')';
  });
}

function showPhotoProject(photo, modal, content) {
  const { count, title, id } = photo;
  content.innerHTML = `
    <h3 id="project-title" class="font-display font-bold text-lg pr-9">${title}</h3>
    <p class="text-slate-300 text-sm mt-1 mb-3">${translate(photo.description, photo.english)}</p>
    <div class="photo-track">
      ${Array.from({length: count}, (_, i) => `<img draggable="false" src="assets/projects/photos/${id}-${i+1}.jpg" alt="${title} · ${i+1} / ${count}">`).join('')}
    </div>
    <button type="button" class="photo-expand" aria-haspopup="dialog">${translate('Perbesar foto', 'Enlarge photo')} ↗</button>`;
  const track = content.querySelector('.photo-track');
  const expand = content.querySelector('.photo-expand');
  track.addEventListener('click', e => {
    if (e.target.matches('img')) expand.click();
  });
  if (count === 1) return;

  content.insertAdjacentHTML('beforeend', `
    <div class="photo-controls">
      <button type="button" aria-label="${translate('Foto sebelumnya','Previous photo')}">‹</button>
      <span></span>
      <button type="button" aria-label="${translate('Foto berikutnya','Next photo')}">›</button>
    </div>`);
  const controls = content.querySelector('.photo-controls');
  const [prev, next] = controls.querySelectorAll('button');
  const preview = document.getElementById('image-preview');
  const counter = controls.querySelector('span');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let index = 0;
  let timer;
  function move(step) {
    index = (index + step + count) % count;
    track.scrollTo({left: index * track.clientWidth, behavior: reduced ? 'instant' : 'smooth'});
  }
  function scheduleSlide() {
    clearTimeout(timer);
    if (document.hidden || preview.open || !modal.open || reduced) return;
    timer = setTimeout(() => move(1), 5000);
  }
  function manual(step) {
    clearTimeout(timer);
    move(step);
    scheduleSlide();
  }
  function keyboard(event) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      manual(event.key === 'ArrowLeft' ? -1 : 1);
    }
  }
  counter.textContent = '1 / ' + count;
  track.addEventListener('scroll', () => {
    index = Math.round(track.scrollLeft / track.clientWidth);
    counter.textContent = (index + 1) + ' / ' + count;
    scheduleSlide();
  });
  expand.addEventListener('click', () => clearTimeout(timer));
  preview.addEventListener('close', scheduleSlide);
  document.addEventListener('visibilitychange', scheduleSlide);
  prev.onclick = () => manual(-1);
  next.onclick = () => manual(1);
  modal.addEventListener('keydown', keyboard);
  modal.addEventListener('close', () => {
    clearTimeout(timer);
    document.removeEventListener('visibilitychange', scheduleSlide);
    preview.removeEventListener('close', scheduleSlide);
    modal.removeEventListener('keydown', keyboard);
  }, {once: true});
  // The caller opens the dialog after building the gallery.
  queueMicrotask(scheduleSlide);
}

function initProjectsAndModal() {

  const projectCards = document.querySelectorAll('.project-card');
  const modal = document.getElementById('modal-project');
  const modalContent = document.getElementById('modal-detail-content');
  const closeModalBtn = document.getElementById('modal-close-btn');

  const preview = document.getElementById('image-preview');
  const previewImage = preview.querySelector('img');
  preview.querySelector('button').addEventListener('click', () => preview.close());
  previewImage.addEventListener('click', e => {
    const bounds = previewImage.getBoundingClientRect();
    const x = (e.clientX - bounds.left) / bounds.width;
    const y = (e.clientY - bounds.top) / bounds.height;
    preview.classList.toggle('magnified');
    preview.scrollTo(x * preview.scrollWidth - preview.clientWidth / 2,
                     y * preview.scrollHeight - preview.clientHeight / 2);
  });
  preview.addEventListener('click', e => {
    if (e.target === preview) preview.close();
  });
  modalContent.addEventListener('click', e => {
    const zoom = e.target.closest('.zoom-project, .photo-expand');
    if (!zoom) return;
    const track = modalContent.querySelector('.photo-track');
    const image = track
      ? track.children[Math.round(track.scrollLeft / track.clientWidth)]
      : zoom.querySelector('img');
    preview.classList.remove('magnified');
    previewImage.src = image.src;
    previewImage.alt = image.alt;
    preview.showModal();
    preview.scrollTo(0, 0);
  });

  const mobile = window.matchMedia('(max-width: 767px)');
  const pages = document.getElementById('project-pages');
  const prev = document.getElementById('project-prev');
  const next = document.getElementById('project-next');
  const status = pages.querySelector('[role="status"]');
  let matches = [];
  let currentPage = 1;

  function showPage(page) {
    currentPage = page;
    const size = mobile.matches ? 4 : 6;
    const total = Math.ceil(matches.length / size);
    const visible = matches.slice((page - 1) * size, page * size);
    projectCards.forEach(card => { card.hidden = !visible.includes(card); });
    pages.hidden = total <= 1;
    prev.disabled = page === 1;
    next.disabled = page >= total;
    status.textContent = `${page} / ${total}`;
    return visible[0];
  }

  function changePage(target) {
    const firstCard = showPage(target);
    firstCard.querySelector('.project-open').focus({ preventScroll: true });
    const filters = document.querySelector('.project-filters');
    if (filters.getBoundingClientRect().top < 85) filters.scrollIntoView({ block: 'start' });
  }

  prev.addEventListener('click', () => changePage(currentPage - 1));
  next.addEventListener('click', () => changePage(currentPage + 1));
  let filterInitialized = false;
  const grid = document.getElementById('project-grid');
  const cards = Array.from(projectCards);
  const byCategory = type => cards.filter(card => card.dataset.category === type);
  const featuredPhoto = grid.querySelector('[data-open-modal="photo-dharma"]')?.closest('.project-card');
  let activeFilter;

  function arrangeProjects(filter) {
    activeFilter = filter;
    if (filter === 'all') {
      const perMedia = mobile.matches ? 1 : 2;
      const featured = [
        ...byCategory('web').slice(0, 2),
        ...byCategory('video').slice(0, perMedia),
        ...byCategory('photo').slice(0, perMedia)
      ];
      matches = [...featured, ...cards.filter(card => !featured.includes(card))];
    } else {
      matches = byCategory(filter);
      if (filter === 'photo' && featuredPhoto) {
        matches = [featuredPhoto, ...matches.filter(card => card !== featuredPhoto)];
      }
    }
    // Keep the visual order and keyboard navigation in sync.
    matches.forEach((card, i) => {
      if (grid.children[i] !== card) grid.insertBefore(card, grid.children[i]);
    });
    showPage(1);
  }

  initFilters('.project-filter-btn', filter => {
    arrangeProjects(filter);
    if (filterInitialized && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      matches.filter(card => !card.hidden).forEach(card => {
        card.animate([{ opacity: 0.35, translate: '0 6px' }, { opacity: 1, translate: '0 0' }], { duration: 220 });
      });
    }
    filterInitialized = true;
  }, new URLSearchParams(location.search).get('project'));
  mobile.addEventListener('change', () => arrangeProjects(activeFilter));

  function openModal() {
    modal.showModal();
    modal.querySelector('.modal-content-box').scrollTop = 0;
    modal.scrollTop = 0;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function openReel(trigger) {
    const link = trigger.cloneNode(false);
    link.removeAttribute('data-open-modal');
    link.removeAttribute('aria-haspopup');
    link.className = 'canva-modal-btn-live';
    link.textContent = translate('Tonton di Instagram', 'Watch on Instagram');
    const title = document.createElement('h3');
    title.id = 'project-title';
    title.className = 'font-display font-bold text-lg pr-9 mb-2';
    title.textContent = trigger.textContent;
    const player = document.createElement('video');
    player.className = 'reel-player';
    player.setAttribute('aria-label', title.textContent);
    player.controls = true;
    player.playsInline = true;
    player.src = trigger.dataset.video;
    player.addEventListener('error', () => {
      player.replaceWith(document.createTextNode(translate(
        'Video tidak dapat diputar. Buka di Instagram melalui tombol di bawah.',
        'Video unavailable. Use the button below to watch on Instagram.'
      )));
    });
    modalContent.replaceChildren(title, player, link);
    openModal();
    player.play().catch(() => { /* Native controls allow manual playback. */ });
  }

  document.querySelectorAll('[data-open-modal]').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      cyberAudio.click();
      const projId = trigger.getAttribute('data-open-modal');
      if (projId.startsWith('photo-')) {
        showPhotoProject(photoProjects.find(photo => 'photo-' + photo.id === projId), modal, modalContent);
        return openModal();
      }
      if (projId.startsWith('reel-')) return openReel(trigger);
      const project = projectsData[projId];
      if (!project) return;
      const data = {
        ...project,
        title: trigger.textContent.trim(),
        subtitle: translate(project.subtitle, project.subtitleEn),
        description: translate(project.description, project.descriptionEn),
        badge: trigger.closest('.project-card').querySelector('.aspect-video > span')?.textContent || project.badge
      };

      const isVideo = projId.includes('video');

      const mediaHtml = isVideo
        ? `<div class="relative w-full aspect-video rounded-xl overflow-hidden border-2 border-[#d7fc04] mb-3 bg-slate-950 shadow-lg" style="border-radius: 255px 15px 225px 15px / 15px 225px 15px 255px;">
             <iframe class="w-full h-full" src="https://www.youtube.com/embed/xli3HyE-wRI?autoplay=1" title="Video Showcase Dharma Mudita" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
           </div>`
        : `<div class="relative w-full h-40 sm:h-48 rounded-xl overflow-hidden border-2 border-[#d7fc04] mb-3 bg-slate-900 shadow-lg" style="border-radius: 255px 15px 225px 15px / 15px 225px 15px 255px;">
             <button class="zoom-project" type="button" aria-label="${translate('Perbesar gambar', 'Enlarge image')}">
               <img src="${data.image}" alt="${data.title}" class="w-full h-full object-cover">
               <i data-lucide="maximize-2"></i>
             </button>
             <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
             <div class="pointer-events-none absolute bottom-2.5 left-3 flex items-center gap-2">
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
            <h3 id="project-title" class="text-lg sm:text-xl font-extrabold font-display text-white tracking-tight leading-snug">
              ${data.title}
            </h3>
            <p class="text-xs text-[#38bdf8] font-mono mt-0.5">${data.subtitle}</p>
          </div>
          ${data.date ? `<span class="text-[11px] font-mono text-[#d7fc04] px-2.5 py-0.5 rounded-full bg-[#d7fc04]/10 border border-[#d7fc04]/40 shrink-0">
            ${data.date}
          </span>` : ''}
        </div>

        <!-- Short Description -->
        <p class="text-slate-300 text-xs sm:text-[13px] leading-relaxed mb-3">
          ${data.description}
        </p>

        <!-- Tech Stack Badges (Canva Sketch Pill Style) -->
        <div class="flex flex-wrap gap-1.5 mb-4">
          ${data.techStack.map(t => `<span class="canva-tech-tag">${t === 'Reservasi' ? translate(t, 'Booking') : t}</span>`).join('')}
        </div>

        <!-- Action Links -->
        <div class="flex flex-wrap items-center justify-between gap-2.5 pt-3 border-t border-white/10">
          <button type="button" class="btn-discuss-project text-xs font-semibold text-[#d7fc04] hover:underline flex items-center gap-1.5 cursor-pointer">
            <i data-lucide="message-circle" class="w-3.5 h-3.5"></i>
            <span>${translate('Diskusikan Proyek', 'Discuss project')}</span>
          </button>
          <div class="flex items-center gap-2">

            <a href="${data.liveLink}" target="_blank" rel="noopener noreferrer" class="canva-modal-btn-live">
              <i data-lucide="${isVideo ? 'play' : 'external-link'}" class="w-3.5 h-3.5"></i>
              <span>${isVideo ? translate('Tonton di YouTube', 'Watch on YouTube') : translate('Buka Situs', 'Visit site')}</span>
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
            targetSection.scrollIntoView({ behavior: 'auto' });
            const msgInput = document.getElementById('form-message');
            if (msgInput && !msgInput.value.trim()) {
              msgInput.value = translate(`Halo Dharma, saya tertarik dengan proyek "${data.title}" dan ingin berdiskusi lebih lanjut...`, `Hi Dharma, I’d like to discuss your project "${data.title}".`);
              msgInput.focus();
            }
          }
        });
      }

      openModal();
    });
  });

  function closeModal() {
    modal.close();
  }

  modal.addEventListener('close', () => {
    if (modal.open) return;
    const video = modalContent.querySelector('video');
    if (video) {
      video.pause();
      video.removeAttribute('src');
      video.load();
    }
    modal.classList.remove('open');
    document.body.style.overflow = '';
    modalContent.replaceChildren();
  });

  if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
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
      <div class="font-bold text-white"></div>
      <div class="text-slate-300 text-xs"></div>
    </div>
  `;
  toast.querySelector('.font-bold').textContent = title;
  toast.querySelector('.text-slate-300').textContent = message;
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
        showToast(translate('Data Belum Lengkap', 'Missing details'), translate('Mohon lengkapi formulir sebelum mengirim pesan.', 'Please complete the form before sending.'), 'error');
        return;
      }

      // Save button state and set animated loading spinner
      const originalContent = [...submitBtn.childNodes];
      submitBtn.disabled = true;
      submitBtn.style.opacity = '0.85';
      submitBtn.innerHTML = `
        <svg class="w-5 h-5 animate-spin text-slate-950" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <span class="font-extrabold tracking-wide text-slate-950">${translate('Mengirim Pesan...', 'Sending...')}</span>
      `;

      showToast(translate('Mengirim Pesan...', 'Sending...'), translate('Sedang meneruskan pesan ke email Dharma Mudita.', 'Forwarding your message to Dharma Mudita.'), 'info');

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
          showToast(translate('Pesan Berhasil Terkirim!', 'Message sent'), translate(`Terima kasih ${name}, pesan Anda berhasil dikirim.`, `Thank you, ${name}. Your message was sent.`), 'success');
          contactForm.reset();
        } else {
          showToast(translate('Pengiriman Gagal', 'Message not sent'), result.message || translate('Terjadi kendala saat mengirim pesan.', 'An error occurred while sending your message.'), 'error');
        }
      } catch (err) {
        console.error('Web3Forms submit error:', err);
        showToast(translate('Koneksi Terkendala', 'Connection error'), translate('Membuka aplikasi email sebagai alternatif...', 'Opening your email app instead...'), 'info');
        const subject = encodeURIComponent(translate(`Pesan Portofolio dari ${name}`, `Portfolio message from ${name}`));
        const body = encodeURIComponent(`${translate('Nama', 'Name')}: ${name}\nEmail: ${email}\n\n${translate('Pesan', 'Message')}:\n${message}`);
        window.location.href = `mailto:dharmamudita404@gmail.com?subject=${subject}&body=${body}`;
      } finally {
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
        submitBtn.replaceChildren(...originalContent);
        submitBtn.querySelector('[data-en]').textContent = translate('Kirim Pesan', 'Send message');
      }
    });
  }

  const heroShareBtn = document.getElementById('hero-share-btn');
  if (heroShareBtn) {
    heroShareBtn.addEventListener('click', () => {
      cyberAudio.click();
      navigator.clipboard?.writeText(window.location.href).then(() => {
        showToast(translate('Tautan disalin', 'Link copied'), translate('Tautan portofolio siap dibagikan.', 'The portfolio link is ready to share.'));
      }).catch(() => showToast(translate('Gagal menyalin', 'Copy failed'), translate('Salin tautan dari bilah alamat browser.', 'Copy the URL from the address bar.'), 'error'));

    });
  }

  // Audio Toggle
  const audioBtn = document.getElementById('audio-toggle-btn');
  if (audioBtn) {
    audioBtn.addEventListener('click', () => {
      const isEnabled = cyberAudio.toggle();
      audioBtn.setAttribute('aria-pressed', String(isEnabled));
      audioBtn.innerHTML = isEnabled 
        ? '<svg class="w-4 h-4 text-[#d7fc04]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"/></svg>'
        : '<svg class="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2"/></svg>';
      showToast(translate('Audio Efek', 'Sound effects'), isEnabled ? translate('Efek audio interaktif diaktifkan.', 'Sound effects enabled.') : translate('Efek audio dinonaktifkan.', 'Sound effects disabled.'));
    });
  }

  // CV Download / Open Button
  const printCVBtns = document.querySelectorAll('.action-print-cv');
  printCVBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      cyberAudio.click();
      showToast(translate('Unduh CV', 'Download CV'), translate('Unduhan CV Dharma Mudita dimulai.', 'Your CV download has started.'));
    });
  });
}

function initScrollSpy() {
  const bar = document.querySelector('.pill-navbar');
  const track = bar.querySelector('.nav-segmented-pill');
  const links = [...track.querySelectorAll('.nav-link-pill')];
  const sections = links.map(link => document.querySelector(link.hash));
  const pointerMotion = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  let active;

  function align() {
    track.style.setProperty('--tab-x', active.offsetLeft + 'px');
    track.style.setProperty('--tab-width', active.offsetWidth + 'px');
    track.style.setProperty('--tab-height', active.offsetHeight + 'px');
  }

  function update() {
    const index = sections.findLastIndex(section => section.getBoundingClientRect().top <= 180);
    const next = links[Math.max(0, index)];
    bar.classList.toggle('compact', scrollY > 75);
    if (next === active) return;
    active = next;
    links.forEach(link => {
      link.classList.toggle('active', link === active);
      if (link === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    align();
  }

  links.forEach(link => {
    link.addEventListener('pointermove', event => {
      if (!pointerMotion.matches || event.pointerType !== 'mouse') return;
      const box = link.getBoundingClientRect();
      link.style.setProperty('--pull-x', ((event.clientX - box.left) / box.width - .5) * 6 + 'px');
      link.style.setProperty('--pull-y', ((event.clientY - box.top) / box.height - .5) * 5 + 'px');
    });
    link.addEventListener('pointerleave', () => {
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
  [track, ...links, ...sections].forEach(element => resize.observe(element));
  window.addEventListener('scroll', update, { passive: true });
}

// Animate each element only on its first appearance. Content stays visible without JS.
function initSectionReveals() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches || !window.IntersectionObserver) return;
  const mobile = matchMedia('(max-width: 767px)');
  const finish = event => {
    if (event.animationName !== 'section-enter') return;
    event.target.classList.remove('reveal-once');
    event.target.style.removeProperty('--reveal-delay');
  };
  document.addEventListener('animationend', finish);
  document.addEventListener('animationcancel', finish);
  const observer = new IntersectionObserver(entries => {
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
  }, { rootMargin: '0px 0px -4% 0px' });
  document.querySelectorAll(
    '[data-reveal], .profile-intro > *, .project-card, .tool-list li, #journey .pl-6, #contact-form-container'
  ).forEach(el => observer.observe(el));
  reduced.addEventListener('change', () => {
    if (reduced.matches) observer.disconnect();
  });
}

// ------------------------------ DOM Ready ------------------------------
document.addEventListener('DOMContentLoaded', () => {
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    initParticleCanvas();
    initCursorSpotlight();
    init3DTilt();
  }
  renderPhotoProjects();
  initLanguage();
  initPageControls();
  initSkills();

  initProjectsAndModal();
  initContactActions();

  initScrollSpy();
  initSectionReveals();

  if (window.lucide) {
    window.lucide.createIcons();
  }
});
