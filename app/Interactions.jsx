'use client';
import { CyberAudio } from './soundControls';
import { initSkillFilters } from './skillFilters';

import { initMotion } from './motion';
import { useRouter } from 'next/navigation';
import { finishOpening } from './opening';
import { useEffect } from 'react';
import { initProjectsAndModal } from './galleryDialogs';

function fillIcons() {
  document.querySelectorAll('i[data-lucide]').forEach((node) => {
    const svg = document
      .getElementById('dialog-icons')
      .querySelector('[data-icon="' + node.dataset.lucide + '"]')
      .cloneNode(true);
    svg.setAttribute('class', node.className);
    node.replaceWith(svg);
  });
}

export default function Interactions() {
  const router = useRouter();
  useEffect(() => {
    const controller = new AbortController();
    const cleanup = [];
    function listen(target, type, handler, options) {
      target.addEventListener(type, handler, { ...options, signal: controller.signal });
    }
    // Defer DOM enhancements until the page has hydrated.
    const start = requestAnimationFrame(() => {
      const cyberAudio = new CyberAudio();

      function translate(id, en) {
        return document.documentElement.lang === 'en' ? en : id;
      }

      function initLanguage() {
        const toggle = document.getElementById('language');
        const labels = {
          'Navigasi utama': 'Main navigation',
          'Navigasi bawah': 'Footer navigation',
          Profil: 'Profile',
          Proyek: 'Projects',
          Keahlian: 'Skills',
          Pengalaman: 'Experience',
          Kontak: 'Contact',
          'Efek suara': 'Sound effects',
          'Unduh CV': 'Download CV',
          'Unduh CV PDF (Dharma Mudita)': 'Download CV (Dharma Mudita)',
          'Kirim Pesan': 'Send message',
          'Salin Link Portofolio': 'Copy portfolio link',
          Bagikan: 'Share',
          'Buka Profil GitHub Dharma Mudita': 'Open Dharma Mudita’s GitHub profile',
          'Filter keahlian': 'Filter skills',
          'Filter proyek': 'Filter projects',
          'Halaman proyek': 'Project pages',
          'WaqfChain - Platform Wakaf Digital Transparan': 'WaqfChain - Digital waqf platform',
          'Nama Anda': 'Your name',
          'nama@email.com': 'name@example.com',
          'Tuliskan pesan atau kebutuhan Anda di sini...': 'Tell me about your project...',
          'Tutup Modal': 'Close dialog',
          Tutup: 'Close',
          'Teknologi dan alat': 'Tools and technologies',
          'Kembali ke atas': 'Back to top',
          'Pratinjau proyek': 'Project preview',
        };
        const attributes = [];
        document.querySelectorAll('[aria-label], [title], [placeholder], [alt]').forEach((el) => {
          for (const key of ['aria-label', 'title', 'placeholder', 'alt']) {
            const original = el.getAttribute(key);
            if (!original) continue;
            const english =
              labels[original] || (original.startsWith('Beranda ') && original.slice(8) + ' homepage');
            if (english) attributes.push({ el, key, original, english });
          }
        });
        function apply(lang) {
          document.documentElement.lang = lang;
          document.querySelectorAll('[data-en]').forEach((el) => {
            el.dataset.id ??= el.textContent;
            el.textContent = translate(el.dataset.id, el.dataset.en);
          });
          attributes.forEach(({ el, key, original, english }) =>
            el.setAttribute(key, translate(original, english)),
          );
          toggle.lang = translate('en', 'id');
          toggle.textContent = toggle.lang.toUpperCase();
          toggle.title = translate('Switch to English', 'Ganti ke Bahasa Indonesia');
          toggle.setAttribute('aria-label', toggle.title);
        }
        let saved;
        try {
          saved = localStorage.getItem('portfolio-language');
        } catch {}
        apply(saved === 'en' ? 'en' : 'id');
        listen(toggle, 'click', () => {
          apply(toggle.lang);
          if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
            toggle.animate(
              [
                { transform: 'translateY(3px)', opacity: 0.5 },
                { transform: 'none', opacity: 1 },
              ],
              240,
            );
          }
          try {
            localStorage.setItem('portfolio-language', document.documentElement.lang);
          } catch {}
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
        listen(window, 'scroll', update, { passive: true });
        listen(window, 'resize', update);
        const resize = new ResizeObserver(update);
        resize.observe(document.body);
        cleanup.push(() => resize.disconnect());
        update();
        document.querySelectorAll('.nav-link-pill').forEach((link) => {
          let hide;
          listen(link, 'click', () => {
            document.querySelectorAll('.show-hint').forEach((item) => item.classList.remove('show-hint'));
            link.classList.add('show-hint');
            clearTimeout(hide);
            hide = setTimeout(() => link.classList.remove('show-hint'), 1100);
          });
        });
        document.querySelectorAll('.project-img').forEach((img) => {
          const done = () => img.parentElement.classList.remove('loading-image');
          if (img.complete) return;
          img.parentElement.classList.add('loading-image');
          listen(img, 'load', done, { once: true });
          listen(img, 'error', done, { once: true });
        });
        if (!document.getElementById('copy-email')) return;
        listen(document.getElementById('copy-email'), 'click', async () => {
          const address = document.querySelector('#contact a[href^="mailto:"]').textContent.trim();
          try {
            await navigator.clipboard.writeText(address);
            showToast(translate('Email disalin', 'Email copied'), address);
          } catch {
            showToast(translate('Salin alamat ini', 'Copy this address'), address, 'info');
          }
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

        fillIcons();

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
          listen(contactForm, 'submit', async (e) => {
            e.preventDefault();
            cyberAudio.click();

            const nameInput = document.getElementById('form-name');
            const emailInput = document.getElementById('form-email');
            const messageInput = document.getElementById('form-message');

            const name = nameInput.value.trim();
            const email = emailInput.value.trim();
            const message = messageInput.value.trim();

            if (!name || !email || !message) {
              showToast(
                translate('Data Belum Lengkap', 'Missing details'),
                translate(
                  'Mohon lengkapi formulir sebelum mengirim pesan.',
                  'Please complete the form before sending.',
                ),
                'error',
              );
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

            showToast(
              translate('Mengirim Pesan...', 'Sending...'),
              translate(
                'Sedang meneruskan pesan ke email Dharma Mudita.',
                'Forwarding your message to Dharma Mudita.',
              ),
              'info',
            );

            try {
              const formData = new FormData(contactForm);
              const object = Object.fromEntries(formData);
              const json = JSON.stringify(object);

              const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  Accept: 'application/json',
                },
                signal: controller.signal,
                body: json,
              });

              const result = await response.json();

              if (result.success) {
                showToast(
                  translate('Pesan Berhasil Terkirim!', 'Message sent'),
                  translate(
                    `Terima kasih ${name}, pesan Anda berhasil dikirim.`,
                    `Thank you, ${name}. Your message was sent.`,
                  ),
                  'success',
                );
                contactForm.reset();
              } else {
                showToast(
                  translate('Pengiriman Gagal', 'Message not sent'),
                  result.message ||
                    translate(
                      'Terjadi kendala saat mengirim pesan.',
                      'An error occurred while sending your message.',
                    ),
                  'error',
                );
              }
            } catch (err) {
              console.error('Web3Forms submit error:', err);
              showToast(
                translate('Koneksi Terkendala', 'Connection error'),
                translate('Membuka aplikasi email sebagai alternatif...', 'Opening your email app instead...'),
                'info',
              );
              const subject = encodeURIComponent(
                translate(`Pesan Portofolio dari ${name}`, `Portfolio message from ${name}`),
              );
              const body = encodeURIComponent(
                `${translate('Nama', 'Name')}: ${name}\nEmail: ${email}\n\n${translate('Pesan', 'Message')}:\n${message}`,
              );
              if (controller.signal.aborted) return;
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
          listen(heroShareBtn, 'click', () => {
            cyberAudio.click();
            navigator.clipboard
              ?.writeText(window.location.href)
              .then(() => {
                showToast(
                  translate('Tautan disalin', 'Link copied'),
                  translate('Tautan portofolio siap dibagikan.', 'The portfolio link is ready to share.'),
                );
              })
              .catch(() =>
                showToast(
                  translate('Gagal menyalin', 'Copy failed'),
                  translate('Salin tautan dari bilah alamat browser.', 'Copy the URL from the address bar.'),
                  'error',
                ),
              );
          });
        }

        // Audio Toggle
        const audioBtn = document.getElementById('audio-toggle-btn');
        if (audioBtn) {
          listen(audioBtn, 'click', () => {
            const isEnabled = cyberAudio.toggle();
            audioBtn.setAttribute('aria-pressed', String(isEnabled));
            audioBtn.innerHTML = isEnabled
              ? '<svg class="w-4 h-4 text-[#d7fc04]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"/></svg>'
              : '<svg class="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2"/></svg>';
            showToast(
              translate('Audio Efek', 'Sound effects'),
              isEnabled
                ? translate('Efek audio interaktif diaktifkan.', 'Sound effects enabled.')
                : translate('Efek audio dinonaktifkan.', 'Sound effects disabled.'),
            );
          });
        }

        // CV Download / Open Button
        const printCVBtns = document.querySelectorAll('.action-print-cv');
        printCVBtns.forEach((btn) => {
          listen(btn, 'click', () => {
            cyberAudio.click();
            showToast(
              translate('Unduh CV', 'Download CV'),
              translate('Unduhan CV Dharma Mudita dimulai.', 'Your CV download has started.'),
            );
          });
        });
      }

      initLanguage();
      initPageControls();
      if (document.getElementById('tool-list')) initSkillFilters(listen, cyberAudio);

      initProjectsAndModal({ router, listen, translate, cyberAudio, fillIcons, signal: controller.signal });
      initContactActions();

      initMotion(listen, cleanup);
      const topic = new URLSearchParams(location.search).get('diskusi');
      const field = document.getElementById('form-message');
      if (topic && field && !field.value) {
        const title = topic.slice(0, 120);
        field.value = translate(`Halo Dharma, saya tertarik dengan proyek "${title}" dan ingin berdiskusi lebih lanjut.`, `Hi Dharma, I'd like to discuss your project "${title}".`);
        field.focus();
      }
      finishOpening(controller.signal);

      cleanup.push(() => cyberAudio.ctx?.close());
    });
    return () => {
      cancelAnimationFrame(start);
      controller.abort();
      cleanup.forEach((dispose) => dispose());
    };
  }, [router]);
  return null;
}
