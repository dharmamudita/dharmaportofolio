import { Briefcase, GraduationCap } from 'lucide-react';

export default function Experience() {
  return (
    <>
      <section id="journey" className="py-24 relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14 space-y-2">
            <span className="cv-sticker text-xs uppercase" data-en="Background">
              Riwayat
            </span>
            <h2
              className="text-2xl sm:text-4xl font-extrabold font-display text-white"
              data-en="Experience and education"
            >
              Pengalaman dan Pendidikan
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-panel p-6 sm:p-7 rounded-2xl space-y-6 border-white/10">
              <div className="flex items-center gap-3 pb-3 border-b border-white/10">
                <div className="p-2 rounded-lg bg-[#0047ff]/20 text-[#38bdf8]">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <h3
                    className="text-lg font-bold text-white font-display"
                    data-en="Internships and campus activities"
                  >
                    Magang dan Organisasi
                  </h3>
                </div>
              </div>
              <div className="relative pl-6 before:content-[''] before:absolute before:left-1 before:top-2 before:bottom-2 before:w-[2px] before:bg-[#0047ff] space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-1">
                  <h4 className="text-sm font-bold text-white">PT Microdata Indonesia</h4>
                  <span className="text-xs font-mono text-[#d7fc04] px-2 py-0.5 rounded bg-[#d7fc04]/10 border border-[#d7fc04]/30">
                    2025–2026
                  </span>
                </div>
                <div className="text-xs text-[#38bdf8] font-mono">
                  <span data-en="Bandar Lampung · Internship">Bandar Lampung • Magang</span>
                </div>
                <p
                  className="text-xs text-slate-300 leading-relaxed pt-1"
                  data-en="I learned how the team works and how the company manages administrative data."
                >
                  Saya mempelajari alur kerja tim dan cara perusahaan mengelola data administrasi.
                </p>
              </div>
              <div className="relative pl-6 before:content-[''] before:absolute before:left-1 before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-600 space-y-2 pt-2">
                <div className="flex flex-wrap items-center justify-between gap-1">
                  <h4 className="text-sm font-bold text-white">HIMA Informatika</h4>
                  <span className="text-xs font-mono text-slate-400" data-en="2023–present">
                    2023–sekarang
                  </span>
                </div>
                <div className="text-xs text-slate-400 font-mono">Universitas Teknokrat Indonesia</div>
                <p
                  className="text-xs text-slate-300 leading-relaxed pt-1"
                  data-en="I help coordinate student activities and organize campus technology events."
                >
                  Saya ikut mengoordinasikan kegiatan mahasiswa dan terlibat dalam kepanitiaan acara teknologi di
                  kampus.
                </p>
              </div>
            </div>
            <div className="glass-panel p-6 sm:p-7 rounded-2xl space-y-6 border-white/10">
              <div className="flex items-center gap-3 pb-3 border-b border-white/10">
                <div className="p-2 rounded-lg bg-[#d7fc04]/20 text-[#d7fc04]">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white font-display" data-en="Education">
                    Pendidikan Formal
                  </h3>
                </div>
              </div>
              <div className="relative pl-6 before:content-[''] before:absolute before:left-1 before:top-2 before:bottom-2 before:w-[2px] before:bg-[#d7fc04] space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-1">
                  <h4 className="text-sm font-bold text-white">Universitas Teknokrat Indonesia</h4>
                  <span
                    className="text-xs font-mono text-[#d7fc04] px-2 py-0.5 rounded bg-[#d7fc04]/10 border border-[#d7fc04]/30"
                    data-en="2023–present"
                  >
                    2023–sekarang
                  </span>
                </div>
                <div className="text-xs text-[#d7fc04] font-mono">
                  <span data-en="Bachelor’s degree in Informatics">S1 Informatika</span>
                </div>
                <p
                  className="text-xs text-slate-300 leading-relaxed pt-1"
                  data-en="I have completed all coursework, including software engineering, artificial intelligence, and database management. I am awaiting my thesis defense."
                >
                  Saya telah menyelesaikan seluruh mata kuliah, termasuk rekayasa perangkat lunak, kecerdasan buatan, dan pengelolaan basis data. Saat ini saya menunggu sidang akhir.
                </p>
              </div>
              <div className="relative pl-6 before:content-[''] before:absolute before:left-1 before:top-2 before:bottom-2 before:w-[2px] before:bg-slate-600 space-y-2 pt-2">
                <div className="flex flex-wrap items-center justify-between gap-1">
                  <h4 className="text-sm font-bold text-white">SMA Negeri 2 Buay Bahuga</h4>
                  <span className="text-xs font-mono text-slate-400">2019–2022</span>
                </div>
                <div className="text-xs text-slate-400 font-mono">
                  <span data-en="Mathematics and natural sciences">MIPA</span>
                </div>
                <p
                  className="text-xs text-slate-300 leading-relaxed pt-1"
                  data-en="I participated in extracurricular science and computing activities."
                >
                  Saya mengikuti kegiatan ekstrakurikuler sains dan komputer.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
