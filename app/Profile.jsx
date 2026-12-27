import Link from 'next/link';
import { FileDown, Laptop, Mail } from 'lucide-react';

export default function Profile() {
  return (
    <>
      <section id="about" className="relative pt-28 pb-12 sm:pt-32 sm:pb-16 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <div className="inline-block relative">
              <div className="absolute -top-3 -left-5 text-[#d7fc04] hidden sm:block animate-pulse">
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
                </svg>
              </div>
              <div
                className="absolute -bottom-2 -right-5 text-[#d7fc04] hidden sm:block animate-pulse"
                style={{ animationDelay: '0.7s' }}
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
                </svg>
              </div>
              <div className="canva-name-badge group">
                <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold font-display tracking-tight text-white">
                  DHARMA MUDITA
                </h1>
              </div>
              <div className="flex justify-center mt-2">
                <svg
                  className="w-32 sm:w-44 h-3 text-[#d7fc04]"
                  viewBox="0 0 160 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                >
                  <path d="M4 6 Q 40 1, 80 6 T 156 6" />
                </svg>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative">
            <div className="canva-crosshair -top-6 left-0 hidden sm:block"></div>
            <div className="canva-crosshair -top-6 right-0 hidden sm:block"></div>
            <div className="lg:col-span-4 flex flex-col items-center relative">
              <div className="canva-dot-grid -top-5 -left-5 w-28 h-28 hidden sm:block"></div>
              <div className="relative w-full max-w-[156px] lg:max-w-[240px] tilt-card" data-tilt>
                <div className="canva-tape canva-tape-strip canva-tape-blue canva-tape-top-left"></div>
                <div className="p-3 rounded-2xl bg-gradient-to-b from-[#0047ff]/30 to-slate-900/90 border border-white/15 shadow-2xl backdrop-blur-xl relative">
                  <div className="canva-photo-mount-tl"></div>
                  <div className="canva-photo-mount-br"></div>
                  <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden border-2 border-[#0047ff]/40 bg-blue-950">
                    <img
                      width="1086"
                      height="1448"
                      src="/assets/pasfoto.jpeg"
                      alt="Dharma Mudita"
                      className="w-full h-full object-cover object-top hover:scale-102 transition-transform duration-500"
                    />
                  </div>
                  <div className="flex items-center justify-center gap-5 py-2.5 text-[#d7fc04]">
                    <Link
                      href="/kontak" data-section="contact"
                      className="hover:scale-125 transition-transform text-[#d7fc04] cursor-pointer"
                      title="Kirim Pesan"
                      aria-label="Kirim Pesan"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                        />
                      </svg>
                    </Link>
                    <button
                      type="button"
                      className="hover:scale-125 transition-transform cursor-pointer"
                      title="Salin Link Portofolio"
                      id="hero-share-btn"
                      aria-label="Bagikan"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
              <a
                href="https://github.com/dharmamudita"
                target="_blank"
                rel="noopener noreferrer"
                className="canva-github-badge mt-6 group"
                title="Buka Profil GitHub Dharma Mudita"
              >
                <svg
                  className="w-4 h-4 text-[#d7fc04] group-hover:scale-110 transition-transform"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  />
                </svg>
                <span className="font-display font-extrabold text-sm tracking-wide">GitHub</span>
                <svg
                  className="w-3.5 h-3.5 text-[#d7fc04] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </a>
            </div>
            <div className="profile-intro lg:col-span-8 space-y-5">
              <p className="flex items-center gap-2 text-sm text-slate-300">
                <span className="w-2 h-2 rounded-full bg-[#d7fc04]"></span>
                <span data-en="Open to collaboration · Bandar Lampung">
                  Terbuka untuk kolaborasi · Bandar Lampung
                </span>
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight">
                Full-Stack Developer <span className="text-[#d7fc04] whitespace-nowrap">&amp; AI Engineer</span>
              </h2>
              <div className="profile-summary max-w-2xl space-y-3 text-base leading-relaxed text-slate-300">
                <p className="text-slate-200">
                  <span data-en="I’m Dharma Mudita, a final-year Informatics student at Universitas Teknokrat Indonesia. I have completed all my coursework and am awaiting my thesis defense. My focus is on">
                    Saya Dharma Mudita, mahasiswa tingkat akhir S1 Informatika di Universitas Teknokrat Indonesia. Saya sudah menyelesaikan seluruh mata kuliah dan kini menunggu sidang akhir. Saya berfokus pada
                  </span>
                  <strong
                    className="font-semibold text-white"
                    data-en="full-stack development, agentic AI, and creative technology."
                  >
                    Full-Stack Development, Agentic AI, dan Creative Technology.
                  </strong>
                </p>
                <p data-en="I build digital products from design through implementation, covering UI/UX, application development, API integration, and database architecture. I use AI agents to speed up development, explore new technologies, and solve problems across platforms.">
                  Saya membangun solusi digital dari tahap perancangan hingga implementasi, mencakup UI/UX,
                  pengembangan aplikasi, integrasi API, dan arsitektur database. Saya memadukan kemampuan teknis
                  dengan pemanfaatan AI Agent untuk mempercepat pengembangan, mengeksplorasi teknologi baru, dan
                  menyelesaikan permasalahan lintas platform.
                </p>
                <p data-en="My experience in multimedia production, graphic design, and data processing complements my software development skills and helps me handle both the technical and creative sides of a project.">
                  Selain pengembangan perangkat lunak, saya memiliki keahlian dalam produksi multimedia, desain
                  grafis, dan pengolahan data yang mendukung saya dalam mengerjakan proyek dari sisi teknis maupun
                  kreatif.
                </p>
              </div>
              <div className="profile-actions flex flex-wrap items-center gap-4 pt-1 font-display font-extrabold text-sm tracking-wide">
                <Link href="/proyek" data-section="demos" className="canva-github-badge">
                  <Laptop className="w-4 h-4" />
                  <span data-en="View projects">Lihat Proyek</span>
                </Link>
                <Link href="/kontak" data-section="contact" className="canva-github-badge">
                  <Mail className="w-4 h-4" />
                  <span data-en="Contact me">Hubungi Saya</span>
                </Link>
                <a
                  href="/CV.pdf?v=8"
                  target="_blank"
                  download="CV_Dharma_Mudita.pdf"
                  className="canva-github-badge action-print-cv group"
                >
                  <FileDown className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span data-en="Download CV (PDF)">Unduh CV (PDF)</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
