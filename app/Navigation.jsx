import RouteLink from './RouteLink';
import { Briefcase, Code, LayoutGrid, Mail, User } from 'lucide-react';

export default function Navigation({ path }) {
  return (
    <>
      <div className="ambient-glow ambient-glow-1"></div>
      <div className="ambient-glow ambient-glow-2"></div>
      <div id="cursor-spotlight"></div>
      <canvas id="particle-canvas"></canvas>
      <div role="status" id="toast-container"></div>
      <div id="reading-progress" aria-hidden="true"></div>
      <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pointer-events-none">
        <nav
          aria-label="Navigasi utama"
          className="pill-navbar pointer-events-auto flex items-center justify-center gap-3 sm:gap-4"
        >
          <div className="nav-segmented-pill">
            <RouteLink from={path} href="/" data-section="about" className={path === '/' ? 'nav-link-pill active' : 'nav-link-pill'} aria-label="Profil" title="Profil">
              <User className="w-4 h-4" />
              <span data-en="Profile">Profil</span>
            </RouteLink>
            <RouteLink from={path} href="/proyek" data-section="demos" className={path === '/proyek' ? 'nav-link-pill active' : 'nav-link-pill'} aria-label="Proyek" title="Proyek">
              <LayoutGrid className="w-4 h-4" />
              <span data-en="Projects">Proyek</span>
            </RouteLink>
            <RouteLink from={path} href="/keahlian" data-section="skills" className={path === '/keahlian' ? 'nav-link-pill active' : 'nav-link-pill'} aria-label="Keahlian" title="Keahlian">
              <Code className="w-4 h-4" />
              <span data-en="Skills">Keahlian</span>
            </RouteLink>
            <RouteLink from={path} href="/pengalaman" data-section="journey" className={path === '/pengalaman' ? 'nav-link-pill active' : 'nav-link-pill'} aria-label="Pengalaman" title="Pengalaman">
              <Briefcase className="w-4 h-4" />
              <span data-en="Experience">Pengalaman</span>
            </RouteLink>
            <RouteLink from={path} href="/kontak" data-section="contact" className={path === '/kontak' ? 'nav-link-pill active' : 'nav-link-pill'} aria-label="Kontak" title="Kontak">
              <Mail className="w-4 h-4" />
              <span data-en="Contact">Kontak</span>
            </RouteLink>
          </div>
          <div className="h-5 w-[1px] bg-white/15 shrink-0 mx-1"></div>
          <div className="flex items-center gap-2 shrink-0">
            <button id="language" type="button" aria-label="Switch to English" lang="en" title="Switch to English">
              EN
            </button>
            <button
              aria-pressed="false"
              id="audio-toggle-btn"
              className="nav-action-pill"
              title="Efek suara"
              aria-label="Efek suara"
            >
              <svg className="w-4 h-4 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"
                />
              </svg>
            </button>
            <a
              href="/CV.pdf?v=7"
              target="_blank"
              download="CV_Dharma_Mudita.pdf"
              className="action-print-cv nav-action-pill"
              title="Unduh CV PDF (Dharma Mudita)"
              aria-label="Unduh CV"
            >
              <svg className="w-4 h-4 text-[#d7fc04]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </a>
          </div>
        </nav>
      </header>
    </>
  );
}
