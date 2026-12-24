import { Copy } from 'lucide-react';

export default function Contact() {
  return (
    <>
      <section id="contact" className="py-20 relative border-t border-white/10 bg-[#050a16] overflow-hidden">
        <div className="canva-dot-grid top-6 left-8 w-36 h-28 opacity-20 hidden sm:block"></div>
        <div className="canva-dot-grid bottom-6 right-8 w-36 h-28 opacity-20 hidden sm:block"></div>
        <div className="max-w-xl mx-auto px-4 sm:px-6 relative z-10">
          <div data-reveal className="text-center mb-8 space-y-2">
            <span className="cv-sticker text-xs uppercase" data-en="Contact">
              KONTAK
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-white" data-en="Contact me">
              Hubungi Saya
            </h2>
            <p
              className="text-slate-300 text-xs sm:text-sm"
              data-en="Have a project or job opportunity in mind? Tell me what you need and when you need it."
            >
              Punya proyek atau peluang kerja? Ceritakan kebutuhan dan perkiraan waktunya melalui formulir ini.
            </p>
          </div>
          <div id="contact-form-container" className="contact-cyber-card relative">
            <div className="canva-tape canva-tape-strip canva-tape-lime canva-tape-top-center"></div>
            <div className="canva-crosshair top-3 left-3 opacity-40"></div>
            <div className="canva-crosshair top-3 right-3 opacity-40"></div>
            <div className="cyber-corner cyber-corner-tl"></div>
            <div className="cyber-corner cyber-corner-tr"></div>
            <div className="cyber-corner cyber-corner-bl"></div>
            <div className="cyber-corner cyber-corner-br"></div>
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/10 pt-1">
              <div className="flex items-center gap-2.5 text-white">
                <div className="p-1.5 rounded-lg bg-[#0047ff]/20 text-[#38bdf8]">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <span className="font-display font-bold text-sm text-white" data-en="Message form">
                  Formulir Pesan
                </span>
              </div>
            </div>
            <form id="contact-form" className="space-y-4">
              <input type="hidden" name="access_key" value="f8ebf52c-20b6-41eb-9b0f-213144749023" />
              <input type="hidden" name="subject" value="Pesan Baru dari Formulir Portofolio Dharma Mudita" />
              <input type="hidden" name="from_name" value="Portofolio Dharma Mudita" />
              <div className="space-y-1.5">
                <label htmlFor="form-name" className="text-xs font-mono text-slate-300" data-en="Full name">
                  Nama Lengkap
                </label>
                <div className="cyber-input-group">
                  <span className="cyber-input-icon">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                  </span>
                  <input
                    type="text"
                    id="form-name"
                    name="name"
                    maxLength="100"
                    required
                    placeholder="Nama Anda"
                    className="cyber-input"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label htmlFor="form-email" className="text-xs font-mono text-slate-300" data-en="Email address">
                  Alamat Email Anda
                </label>
                <div className="cyber-input-group">
                  <span className="cyber-input-icon">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </span>
                  <input
                    type="email"
                    id="form-email"
                    name="email"
                    maxLength="254"
                    required
                    placeholder="nama@email.com"
                    className="cyber-input"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label htmlFor="form-message" className="text-xs font-mono text-slate-300" data-en="Message">
                  Pesan
                </label>
                <div className="cyber-input-group">
                  <span className="cyber-input-icon" style={{ top: '14px' }}>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                      />
                    </svg>
                  </span>
                  <textarea
                    id="form-message"
                    name="message"
                    rows="4"
                    maxLength="4000"
                    required
                    placeholder="Tuliskan pesan atau kebutuhan Anda di sini..."
                    className="cyber-textarea"
                  ></textarea>
                </div>
              </div>
              <button
                type="submit"
                className="cyber-btn-whatsapp cyber-btn-email w-full py-3.5 px-5 rounded-xl font-display font-extrabold text-sm text-slate-950 bg-gradient-to-r from-[#d7fc04] to-[#a3e635] shadow-lg shadow-[#d7fc04]/30 hover:scale-[1.01] hover:shadow-[#d7fc04]/50 flex items-center justify-center gap-2.5 transition-all duration-300 cursor-pointer border-0"
              >
                <svg className="w-5 h-5 text-slate-950" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <span className="font-extrabold tracking-wide text-slate-950" data-en="Send message">
                  Kirim Pesan
                </span>
              </button>
            </form>
            <div className="mt-4 pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono text-slate-400">
              <div className="flex items-center gap-1.5 text-slate-400">
                <svg className="w-3.5 h-3.5 text-[#38bdf8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <span data-en="Direct email">Email langsung</span>
              </div>
              <a href="mailto:dharmamudita404@gmail.com" className="text-[#d7fc04] hover:underline font-semibold">
                dharmamudita404@gmail.com
              </a>
            </div>
            <div className="contact-shortcuts">
              <button id="copy-email" type="button">
                <Copy />
                <span data-en="Copy email">Salin email</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
