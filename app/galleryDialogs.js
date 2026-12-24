import { projectsData, photoProjects } from './projects';

export function initProjectsAndModal({ router, listen, translate, cyberAudio, fillIcons, signal }) {
  function showPhotoProject(photo, modal, content) {
    const { count, title, id } = photo;
    content.innerHTML = `
    <h3 id="project-title" class="font-display font-bold text-lg pr-9">${title}</h3>
    <p class="text-slate-300 text-sm mt-1 mb-3">${translate(photo.description, photo.english)}</p>
    <div class="photo-track">
      ${Array.from({ length: count }, (_, i) => `<img draggable="false" src="/assets/projects/photos/${id}-${i + 1}.jpg" alt="${title} · ${i + 1} / ${count}">`).join('')}
    </div>
    <button type="button" class="photo-expand" aria-haspopup="dialog">${translate('Perbesar foto', 'Enlarge photo')} ↗</button>`;
    const track = content.querySelector('.photo-track');
    const expand = content.querySelector('.photo-expand');
    listen(track, 'click', (e) => {
      if (e.target.matches('img')) expand.click();
    });
    if (count === 1) return;

    content.insertAdjacentHTML(
      'beforeend',
      `
    <div class="photo-controls">
      <button type="button" aria-label="${translate('Foto sebelumnya', 'Previous photo')}">‹</button>
      <span></span>
      <button type="button" aria-label="${translate('Foto berikutnya', 'Next photo')}">›</button>
    </div>`,
    );
    const controls = content.querySelector('.photo-controls');
    const [prev, next] = controls.querySelectorAll('button');
    const preview = document.getElementById('image-preview');
    const counter = controls.querySelector('span');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let index = 0;
    let timer;
    function move(step) {
      index = (index + step + count) % count;
      track.scrollTo({ left: index * track.clientWidth, behavior: reduced ? 'instant' : 'smooth' });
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
    listen(track, 'scroll', () => {
      index = Math.round(track.scrollLeft / track.clientWidth);
      counter.textContent = index + 1 + ' / ' + count;
      scheduleSlide();
    });
    listen(expand, 'click', () => clearTimeout(timer));
    listen(preview, 'close', scheduleSlide);
    listen(document, 'visibilitychange', scheduleSlide);
    prev.onclick = () => manual(-1);
    next.onclick = () => manual(1);
    listen(modal, 'keydown', keyboard);
    listen(
      modal,
      'close',
      () => {
        clearTimeout(timer);
        document.removeEventListener('visibilitychange', scheduleSlide);
        preview.removeEventListener('close', scheduleSlide);
        modal.removeEventListener('keydown', keyboard);
      },
      { once: true },
    );
    // The caller opens the dialog after building the gallery.
    signal.addEventListener('abort', () => clearTimeout(timer), { once: true });
    queueMicrotask(scheduleSlide);
  }

  document
    .querySelectorAll('.project-filter-btn')
    .forEach((button) => listen(button, 'click', () => cyberAudio.click()));
  const modal = document.getElementById('modal-project');
  const modalContent = document.getElementById('modal-detail-content');
  const closeModalBtn = document.getElementById('modal-close-btn');

  const preview = document.getElementById('image-preview');
  const previewImage = preview.querySelector('img');
  listen(preview.querySelector('button'), 'click', () => preview.close());
  listen(previewImage, 'click', (e) => {
    const bounds = previewImage.getBoundingClientRect();
    const x = (e.clientX - bounds.left) / bounds.width;
    const y = (e.clientY - bounds.top) / bounds.height;
    preview.classList.toggle('magnified');
    preview.scrollTo(
      x * preview.scrollWidth - preview.clientWidth / 2,
      y * preview.scrollHeight - preview.clientHeight / 2,
    );
  });
  listen(preview, 'click', (e) => {
    if (e.target === preview) preview.close();
  });
  listen(modalContent, 'click', (e) => {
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

  function openModal() {
    modal.showModal();
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      modal.querySelector('.modal-content-box').animate(
        [
          { opacity: 0, translate: '0 12px' },
          { opacity: 1, translate: '0 0' },
        ],
        { duration: 220, easing: 'cubic-bezier(.2,.75,.25,1)' },
      );
    }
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
    listen(player, 'error', () => {
      player.replaceWith(
        document.createTextNode(
          translate(
            'Video tidak dapat diputar. Buka di Instagram melalui tombol di bawah.',
            'Video unavailable. Use the button below to watch on Instagram.',
          ),
        ),
      );
    });
    modalContent.replaceChildren(title, player, link);
    openModal();
    player.play().catch(() => {
      /* Native controls allow manual playback. */
    });
  }

  document.querySelectorAll('[data-open-modal]').forEach((trigger) => {
    listen(trigger, 'click', (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      cyberAudio.click();
      const projId = trigger.getAttribute('data-open-modal');
      if (projId.startsWith('photo-')) {
        showPhotoProject(
          photoProjects.find((photo) => 'photo-' + photo.id === projId),
          modal,
          modalContent,
        );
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
        badge:
          trigger.closest('.project-card').querySelector('.aspect-video > span')?.textContent || project.badge,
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
          ${
            data.date
              ? `<span class="text-[11px] font-mono text-[#d7fc04] px-2.5 py-0.5 rounded-full bg-[#d7fc04]/10 border border-[#d7fc04]/40 shrink-0">
            ${data.date}
          </span>`
              : ''
          }
        </div>

        <!-- Short Description -->
        <p class="text-slate-300 text-xs sm:text-[13px] leading-relaxed mb-3">
          ${data.description}
        </p>

        <!-- Tech Stack Badges (Canva Sketch Pill Style) -->
        <div class="flex flex-wrap gap-1.5 mb-4">
          ${data.techStack.map((t) => `<span class="canva-tech-tag">${t === 'Reservasi' ? translate(t, 'Booking') : t}</span>`).join('')}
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

      fillIcons();

      const discussBtn = modalContent.querySelector('.btn-discuss-project');
      if (discussBtn) {
        listen(discussBtn, 'click', () => {
          closeModal();
          const targetSection = document.getElementById('contact-form-container');
          if (!targetSection) {
              router.push('/kontak?diskusi=' + encodeURIComponent(data.title));
              return;
            }
            if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'auto' });
            const msgInput = document.getElementById('form-message');
            if (msgInput && !msgInput.value.trim()) {
              msgInput.value = translate(
                `Halo Dharma, saya tertarik dengan proyek "${data.title}" dan ingin berdiskusi lebih lanjut...`,
                `Hi Dharma, I’d like to discuss your project "${data.title}".`,
              );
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

  listen(modal, 'close', () => {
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

  if (closeModalBtn) listen(closeModalBtn, 'click', closeModal);
  listen(modal, 'click', (e) => {
    if (e.target === modal) closeModal();
  });

  signal.addEventListener(
    'abort',
    () => {
      document.body.style.overflow = '';
      modalContent.querySelector('video')?.pause();
    },
    { once: true },
  );
}
