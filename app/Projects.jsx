import { ArrowUpRight, Film, Play, Video } from 'lucide-react';
import ProjectGallery from './ProjectGallery';
import renderPhotos from './PhotoCards';

export default function Projects() {
  return (
    <>
      <section id="demos" className="py-24 relative border-t border-white/5 bg-[#081026]/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProjectGallery
            heading={
              <div className="space-y-2">
                <span className="canva-sketch-pill" data-en="Portfolio">
                  Portofolio
                </span>
                <h2
                  className="text-2xl sm:text-4xl font-extrabold font-display text-white"
                  data-en="Selected projects"
                >
                  Proyek Pilihan
                </h2>
                <p
                  className="text-slate-400 text-xs sm:text-sm"
                  data-en="Select a project to explore a website, watch a video or browse photos."
                >
                  Pilih proyek untuk menjelajahi situs, menonton video, atau melihat galeri foto.
                </p>
              </div>
            }
          >
            <article
              className="project-card glass-panel rounded-2xl overflow-hidden group cursor-pointer border-white/10 hover:border-[#0047ff]/50"
              data-category="web"
            >
              <div className="canva-tape canva-tape-strip canva-tape-blue canva-tape-top-right"></div>
              <div className="relative aspect-video overflow-hidden bg-slate-900">
                <img
                  width="1440"
                  height="810"
                  loading="lazy"
                  decoding="async"
                  src="/assets/projects/sman2.webp"
                  alt="Beranda SMA Negeri 2 Buay Bahuga"
                  className="project-img w-full h-full object-cover"
                />
                <div className="project-overlay absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-50 transition-opacity"></div>
                <span
                  className="absolute bottom-3 left-4 px-3 py-1 rounded-md text-[11px] font-bold bg-[#d7fc04] text-slate-950"
                  data-en="Education"
                >
                  Pendidikan
                </span>
              </div>
              <div className="p-5 sm:p-6 space-y-2">
                <h3 className="text-lg font-bold font-display text-white group-hover:text-[#38bdf8] transition-colors">
                  <button
                    type="button"
                    className="project-open text-left inline-flex items-center gap-2"
                    data-open-modal="sman2"
                    aria-haspopup="dialog"
                  >
                    SMA Negeri 2 Buay Bahuga
                    <ArrowUpRight className="w-4 h-4 shrink-0 text-[#38bdf8]" />
                  </button>
                </h3>
                <p
                  className="text-slate-300 text-xs leading-relaxed"
                  data-en="A school portal where students and teachers can find academic information, explore the school profile, and access online learning."
                >
                  Portal informasi sekolah yang menghubungkan siswa dan guru dengan profil sekolah, informasi
                  akademik, dan sistem pembelajaran daring.
                </p>
                <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
                  <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-white/5 text-slate-300">
                    Next.js
                  </span>
                  <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-white/5 text-slate-300">
                    LMS
                  </span>
                </div>
              </div>
            </article>
            <article
              className="project-card glass-panel rounded-2xl overflow-hidden group cursor-pointer border-white/10 hover:border-[#0047ff]/50"
              data-category="web"
            >
              <div className="canva-tape canva-tape-strip canva-tape-blue canva-tape-top-right"></div>
              <div className="relative aspect-video overflow-hidden bg-slate-900">
                <img
                  width="1440"
                  height="810"
                  loading="lazy"
                  decoding="async"
                  src="/assets/projects/standout.webp"
                  alt="Beranda Standout Barbershop"
                  className="project-img w-full h-full object-cover"
                />
                <div className="project-overlay absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-50 transition-opacity"></div>
                <span
                  className="absolute bottom-3 left-4 px-3 py-1 rounded-md text-[11px] font-bold bg-[#d7fc04] text-slate-950"
                  data-en="Local business"
                >
                  Bisnis lokal
                </span>
              </div>
              <div className="p-5 sm:p-6 space-y-2">
                <h3 className="text-lg font-bold font-display text-white group-hover:text-[#38bdf8] transition-colors">
                  <button
                    type="button"
                    className="project-open text-left inline-flex items-center gap-2"
                    data-open-modal="standout"
                    aria-haspopup="dialog"
                  >
                    Standout Barbershop
                    <ArrowUpRight className="w-4 h-4 shrink-0 text-[#38bdf8]" />
                  </button>
                </h3>
                <p
                  className="text-slate-300 text-xs leading-relaxed"
                  data-en="A barbershop website with a hairstyle catalog, service details, and a booking option."
                >
                  Situs barbershop dengan katalog gaya rambut, informasi layanan, dan akses reservasi kursi.
                </p>
                <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
                  <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-white/5 text-slate-300">
                    Next.js
                  </span>
                  <span
                    className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-white/5 text-slate-300"
                    data-en="Booking"
                  >
                    Reservasi
                  </span>
                </div>
              </div>
            </article>
            <article
              className="project-card glass-panel rounded-2xl overflow-hidden group cursor-pointer border-white/10 hover:border-[#0047ff]/50"
              data-category="web"
            >
              <div className="canva-tape canva-tape-strip canva-tape-blue canva-tape-top-right"></div>
              <div className="relative aspect-video overflow-hidden bg-slate-900">
                <img
                  width="1440"
                  height="810"
                  loading="lazy"
                  decoding="async"
                  src="/assets/projects/vonetis.webp"
                  alt="Beranda VONETIS"
                  className="project-img w-full h-full object-cover"
                />
                <div className="project-overlay absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-50 transition-opacity"></div>
                <span
                  className="absolute bottom-3 left-4 px-3 py-1 rounded-md text-[11px] font-bold bg-[#d7fc04] text-slate-950"
                  data-en="Digital services"
                >
                  Jasa digital
                </span>
              </div>
              <div className="p-5 sm:p-6 space-y-2">
                <h3 className="text-lg font-bold font-display text-white group-hover:text-[#38bdf8] transition-colors">
                  <button
                    type="button"
                    className="project-open text-left inline-flex items-center gap-2"
                    data-open-modal="vonetis"
                    aria-haspopup="dialog"
                  >
                    VONETIS
                    <ArrowUpRight className="w-4 h-4 shrink-0 text-[#38bdf8]" />
                  </button>
                </h3>
                <p
                  className="text-slate-300 text-xs leading-relaxed"
                  data-en="A digital services catalog with pricing, service options, and WhatsApp consultations."
                >
                  Katalog jasa digital dengan pilihan layanan, informasi harga, dan konsultasi melalui WhatsApp.
                </p>
                <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
                  <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-white/5 text-slate-300">
                    Next.js
                  </span>
                  <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-white/5 text-slate-300">
                    WhatsApp
                  </span>
                </div>
              </div>
            </article>
            <article
              className="project-card glass-panel rounded-2xl overflow-hidden group cursor-pointer border-white/10 hover:border-[#0047ff]/50"
              data-category="web"
            >
              <div className="canva-tape canva-tape-strip canva-tape-blue canva-tape-top-right"></div>
              <div className="relative aspect-video overflow-hidden bg-slate-900">
                <img
                  width="1440"
                  height="810"
                  loading="lazy"
                  decoding="async"
                  src="/assets/projects/zifora.webp"
                  alt="Beranda ZIFORA"
                  className="project-img w-full h-full object-cover"
                />
                <div className="project-overlay absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-50 transition-opacity"></div>
                <span
                  className="absolute bottom-3 left-4 px-3 py-1 rounded-md text-[11px] font-bold bg-[#d7fc04] text-slate-950"
                  data-en="Fintech"
                >
                  Teknologi finansial
                </span>
              </div>
              <div className="p-5 sm:p-6 space-y-2">
                <h3 className="text-lg font-bold font-display text-white group-hover:text-[#38bdf8] transition-colors">
                  <button
                    type="button"
                    className="project-open text-left inline-flex items-center gap-2"
                    data-open-modal="zifora"
                    aria-haspopup="dialog"
                  >
                    ZIFORA
                    <ArrowUpRight className="w-4 h-4 shrink-0 text-[#38bdf8]" />
                  </button>
                </h3>
                <p
                  className="text-slate-300 text-xs leading-relaxed"
                  data-en="A platform for managing zakat, infaq, and waqf with an income zakat calculator and interactive maps."
                >
                  Platform pengelolaan zakat, infak, dan wakaf dengan kalkulator zakat profesi dan peta interaktif.
                </p>
                <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
                  <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-white/5 text-slate-300">
                    GIS
                  </span>
                  <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-white/5 text-slate-300">
                    QRIS
                  </span>
                </div>
              </div>
            </article>
            <div
              className="project-card glass-panel rounded-2xl overflow-hidden group cursor-pointer border-white/10 hover:border-[#0047ff]/50 relative"
              data-category="web"
            >
              <div className="canva-tape canva-tape-strip canva-tape-blue canva-tape-top-right"></div>
              <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
                <img
                  width="1920"
                  height="970"
                  loading="lazy"
                  decoding="async"
                  src="/assets/projects/demo_heartguard_real.png"
                  alt="HeartGuard AI"
                  className="project-img w-full h-full object-cover"
                />
                <div className="project-overlay absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-50 transition-opacity"></div>
                <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                  <span
                    className="px-3 py-1 rounded-md text-[11px] font-bold bg-[#d7fc04] text-slate-950"
                    data-en="Web and AI"
                  >
                    Web dan AI
                  </span>
                  <span className="px-2.5 py-0.5 rounded-md text-[11px] font-mono font-bold bg-slate-950/85 text-[#d7fc04] border border-[#d7fc04]/40 shadow-sm">
                    2026
                  </span>
                </div>
                <div className="absolute bottom-3.5 right-3.5">
                  <div className="w-9 h-9 rounded-full bg-[#0047ff] text-white flex items-center justify-center shadow-lg transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
              <div className="p-5 sm:p-6 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-bold font-display text-white group-hover:text-[#38bdf8] transition-colors">
                    <button
                      type="button"
                      className="project-open"
                      data-open-modal="demo-web-1"
                      aria-haspopup="dialog"
                    >
                      HeartGuard AI
                    </button>
                  </h3>
                </div>
                <p
                  className="text-slate-300 text-xs leading-relaxed"
                  data-en="A web app that visualizes a model’s heart disease risk estimates based on user-provided health data."
                >
                  Aplikasi web yang menampilkan estimasi risiko penyakit jantung dari data kesehatan pengguna dalam
                  bentuk grafik.
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10">
                  <div className="flex flex-wrap gap-2">
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-white/5 text-slate-300">
                      Next.js / React
                    </span>
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-white/5 text-slate-300">
                      Machine Learning
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="project-card glass-panel rounded-2xl overflow-hidden group cursor-pointer border-white/10 hover:border-[#0047ff]/50"
              data-category="web"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
                <img
                  width="1920"
                  height="970"
                  src="/assets/projects/demo_sppg_real.png"
                  alt="Portal SPPG"
                  className="project-img w-full h-full object-cover"
                />
                <div className="project-overlay absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-50 transition-opacity"></div>
                <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                  <span className="px-3 py-1 rounded-md text-[11px] font-bold bg-[#d7fc04] text-slate-950">
                    Web
                  </span>
                  <span className="px-2.5 py-0.5 rounded-md text-[11px] font-mono font-bold bg-slate-950/85 text-[#d7fc04] border border-[#d7fc04]/40 shadow-sm">
                    2026
                  </span>
                </div>
                <div className="absolute bottom-3.5 right-3.5">
                  <div className="w-9 h-9 rounded-full bg-[#0047ff] text-white flex items-center justify-center shadow-lg transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
              <div className="p-5 sm:p-6 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-bold font-display text-white group-hover:text-[#38bdf8] transition-colors">
                    <button
                      type="button"
                      className="project-open"
                      data-open-modal="demo-web-2"
                      aria-haspopup="dialog"
                    >
                      Portal SPPG
                    </button>
                  </h3>
                </div>
                <p
                  className="text-slate-300 text-xs leading-relaxed"
                  data-en="An operations and meal distribution portal for Indonesia’s free nutritious meals program."
                >
                  Portal untuk memantau kegiatan operasional dan distribusi makanan dalam program Makan Bergizi
                  Gratis.
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10">
                  <div className="flex flex-wrap gap-2">
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-white/5 text-slate-300">
                      Next.js / React
                    </span>
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-white/5 text-slate-300">
                      Tailwind CSS
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="project-card glass-panel rounded-2xl overflow-hidden group cursor-pointer border-white/10 hover:border-[#0047ff]/50"
              data-category="web"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
                <img
                  width="1920"
                  height="970"
                  src="/assets/projects/demo_waqfchain.png"
                  alt="WaqfChain - Platform Wakaf Digital Transparan"
                  className="project-img w-full h-full object-cover"
                />
                <div className="project-overlay absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-50 transition-opacity"></div>
                <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                  <span
                    className="px-3 py-1 rounded-md text-[11px] font-bold bg-[#d7fc04] text-slate-950"
                    data-en="Fintech"
                  >
                    Teknologi finansial
                  </span>
                  <span className="px-2.5 py-0.5 rounded-md text-[11px] font-mono font-bold bg-slate-950/85 text-[#d7fc04] border border-[#d7fc04]/40 shadow-sm">
                    2026
                  </span>
                </div>
                <div className="absolute bottom-3.5 right-3.5">
                  <div className="w-9 h-9 rounded-full bg-[#0047ff] text-white flex items-center justify-center shadow-lg transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
              <div className="p-5 sm:p-6 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-bold font-display text-white group-hover:text-[#38bdf8] transition-colors">
                    <button
                      type="button"
                      className="project-open"
                      data-open-modal="demo-web-3"
                      aria-haspopup="dialog"
                    >
                      WaqfChain
                    </button>
                  </h3>
                </div>
                <p
                  className="text-slate-300 text-xs leading-relaxed"
                  data-en="A digital waqf platform connecting donors with productive projects and showing how funds are distributed."
                >
                  Platform wakaf digital yang menghubungkan wakif dengan proyek produktif dan menampilkan riwayat
                  penyaluran dana.
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10">
                  <div className="flex flex-wrap gap-2">
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-white/5 text-slate-300">
                      Next.js / React
                    </span>
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-white/5 text-slate-300">
                      TypeScript
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="project-card glass-panel rounded-2xl overflow-hidden group cursor-pointer border-[#0047ff]/40 hover:border-[#d7fc04]/60 relative"
              data-category="video"
            >
              <div className="canva-tape canva-tape-strip canva-tape-lime canva-tape-top-right"></div>
              <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
                <img
                  width="1280"
                  height="720"
                  loading="lazy"
                  decoding="async"
                  src="/assets/projects/demo_video_production.jpg"
                  alt="Video Production & Editing Showcase"
                  className="project-img w-full h-full object-cover"
                />
                <div className="project-overlay absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-60 transition-opacity"></div>
                <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                  <span className="px-3 py-1 rounded-md text-[11px] font-bold bg-[#0047ff] text-white flex items-center gap-1">
                    <Video className="w-3.5 h-3.5" /> Video
                  </span>
                  <span className="px-2.5 py-0.5 rounded-md text-[11px] font-mono font-bold bg-slate-950/85 text-[#d7fc04] border border-[#d7fc04]/40 shadow-sm">
                    2025
                  </span>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#d7fc04] text-slate-950 flex items-center justify-center shadow-xl">
                    <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-slate-950 ml-1" />
                  </div>
                </div>
                <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-xs text-slate-300 font-mono">
                  <span className="flex items-center gap-1.5">
                    <Film className="w-3.5 h-3.5 text-[#d7fc04]" /> YouTube
                  </span>
                </div>
              </div>
              <div className="p-5 sm:p-6 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-bold font-display text-white group-hover:text-[#d7fc04] transition-colors">
                    <button
                      type="button"
                      className="project-open"
                      data-open-modal="demo-video-1"
                      aria-haspopup="dialog"
                      data-en="Video editing"
                    >
                      Penyuntingan Video
                    </button>
                  </h3>
                </div>
                <p
                  className="text-slate-300 text-xs leading-relaxed"
                  data-en="An editing reel showing how I bring pacing, color, and sound together."
                >
                  Kompilasi video yang memperlihatkan cara saya menyelaraskan tempo potongan, warna, dan suara.
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10">
                  <div className="flex flex-wrap gap-2">
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-white/5 text-slate-300">
                      Adobe Premiere
                    </span>
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-white/5 text-slate-300">
                      DaVinci Resolve
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <article
              className="project-card glass-panel rounded-2xl overflow-hidden group hover:border-[#d7fc04]/60"
              data-category="video"
            >
              <div
                className="reel-cover aspect-video relative overflow-hidden"
                style={{ '--cover': "url('/assets/projects/carmen-01.jpg')" }}
              >
                <img
                  src="/assets/projects/carmen-01.jpg"
                  width="360"
                  height="640"
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
                <span className="absolute top-3 left-3 px-2 py-1 rounded bg-slate-950 text-[#d7fc04] font-mono text-xs">
                  VOL. 01
                </span>
              </div>
              <div className="p-5 sm:p-6 space-y-2">
                <h3 className="text-lg font-bold font-display text-white group-hover:text-[#d7fc04]">
                  <a
                    href="https://www.instagram.com/reel/DhLNMpyiDRp/"
                    className="project-open"
                    data-open-modal="reel-1"
                    data-video="/assets/projects/carmen-01.mp4"
                    aria-haspopup="dialog"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Typography · Fearless
                  </a>
                </h3>
                <p
                  className="text-slate-300 text-xs leading-relaxed"
                  data-en="Kinetic type follows the beat alongside a collage of flowers and butterflies."
                >
                  Tipografi bergerak mengikuti irama lagu, dengan kolase bunga dan kupu-kupu.
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/10 text-xs text-[#d7fc04]">
                  <Film className="w-4 h-4" /> Instagram Reels
                </div>
              </div>
            </article>
            <article
              className="project-card glass-panel rounded-2xl overflow-hidden group hover:border-[#d7fc04]/60"
              data-category="video"
            >
              <div
                className="reel-cover aspect-video relative overflow-hidden"
                style={{ '--cover': "url('/assets/projects/carmen-02.jpg')" }}
              >
                <img
                  src="/assets/projects/carmen-02.jpg"
                  width="360"
                  height="640"
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
                <span className="absolute top-3 left-3 px-2 py-1 rounded bg-slate-950 text-[#d7fc04] font-mono text-xs">
                  VOL. 02
                </span>
              </div>
              <div className="p-5 sm:p-6 space-y-2">
                <h3 className="text-lg font-bold font-display text-white group-hover:text-[#d7fc04]">
                  <a
                    href="https://www.instagram.com/reel/DhLVU34in8l/"
                    className="project-open"
                    data-open-modal="reel-2"
                    data-video="/assets/projects/carmen-02.mp4"
                    aria-haspopup="dialog"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Typography · You Belong With Me
                  </a>
                </h3>
                <p
                  className="text-slate-300 text-xs leading-relaxed"
                  data-en="The Pink Arcade edition combines bold type, pixel hearts and an audio waveform."
                >
                  Edisi Pink Arcade memadukan tipografi tebal, hati piksel, dan gelombang audio.
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/10 text-xs text-[#d7fc04]">
                  <Film className="w-4 h-4" /> Instagram Reels
                </div>
              </div>
            </article>
            <article
              className="project-card glass-panel rounded-2xl overflow-hidden group hover:border-[#d7fc04]/60"
              data-category="video"
            >
              <div
                className="reel-cover aspect-video relative overflow-hidden"
                style={{ '--cover': "url('/assets/projects/carmen-03.jpg')" }}
              >
                <img
                  src="/assets/projects/carmen-03.jpg"
                  width="360"
                  height="640"
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
                <span className="absolute top-3 left-3 px-2 py-1 rounded bg-slate-950 text-[#d7fc04] font-mono text-xs">
                  VOL. 03
                </span>
              </div>
              <div className="p-5 sm:p-6 space-y-2">
                <h3 className="text-lg font-bold font-display text-white group-hover:text-[#d7fc04]">
                  <a
                    href="https://www.instagram.com/reel/DhLoPnqiIt3/"
                    className="project-open"
                    data-open-modal="reel-3"
                    data-video="/assets/projects/carmen-03.mp4"
                    aria-haspopup="dialog"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Typography · Cruel Summer
                  </a>
                </h3>
                <p
                  className="text-slate-300 text-xs leading-relaxed"
                  data-en="The Pink Surf Club edition takes Carmen to the beach with waves and bright colors."
                >
                  Edisi Pink Surf Club membawa Carmen ke pantai dengan motif ombak dan warna cerah.
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/10 text-xs text-[#d7fc04]">
                  <Film className="w-4 h-4" /> Instagram Reels
                </div>
              </div>
            </article>
            {renderPhotos()}
          </ProjectGallery>
        </div>
      </section>
    </>
  );
}
