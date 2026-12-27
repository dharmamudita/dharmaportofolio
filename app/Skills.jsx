import {
  BrainCircuit,
  ChevronDown,
  Database,
  MapPinned,
  MessageSquareCode,
  Network,
  Palette,
  PanelsTopLeft,
  Workflow,
} from 'lucide-react';

export default function Skills() {
  return (
    <>
      <section id="skills" className="py-16 md:py-24 relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4">
            <span className="cv-sticker text-xs uppercase tracking-wider" data-en="My toolkit">
              Perangkat kerja
            </span>
            <h2
              className="text-2xl sm:text-4xl font-extrabold font-display text-white"
              data-en="Skills and technology"
            >
              Keahlian dan Teknologi
            </h2>
            <p
              className="text-slate-300 text-sm leading-relaxed max-w-2xl mx-auto"
              data-en="I choose tools to suit each project, from designing interfaces and building APIs to working with data and editing video."
            >
              Saya memilih alat sesuai kebutuhan proyek, mulai dari merancang antarmuka dan membangun API hingga
              mengolah data dan menyunting video.
            </p>
          </div>
          <div className="skill-filters" role="group" aria-label="Filter keahlian">
            <button type="button" data-filter="all" className="active" data-en="All">
              Semua
            </button>
            <button type="button" data-filter="web" data-en="Development">
              Pemrograman
            </button>
            <button type="button" data-filter="ai">
              AI
            </button>
            <button type="button" data-filter="creative" data-en="Creative">
              Kreatif
            </button>
            <button type="button" data-filter="data" data-en="Data &amp; tools">
              Data &amp; alat
            </button>
          </div>
          <ul id="tool-list" className="tool-list" aria-label="Teknologi dan alat">
            <li data-skill="ai">
              <Workflow aria-hidden="true" />
              <span data-en="AI agents">Agen AI</span>
            </li>
            <li data-skill="web">
              <img src="/assets/tech/react.svg" alt="" width="30" height="30" loading="lazy" />
              <span>React</span>
            </li>
            <li data-skill="web" className="logo-light">
              <img src="/assets/tech/nextjs.svg" alt="" width="30" height="30" loading="lazy" />
              <span>Next.js</span>
            </li>
            <li data-skill="web" className="logo-mono">
              <img src="/assets/tech/rust.svg" alt="" width="30" height="30" loading="lazy" />
              <span>Rust</span>
            </li>
            <li data-skill="data">
              <img src="/assets/tech/postgresql.svg" alt="" width="30" height="30" loading="lazy" />
              <span>PostgreSQL</span>
            </li>
            <li data-skill="creative">
              <PanelsTopLeft aria-hidden="true" />
              <span>UI/UX</span>
            </li>
            <li data-skill="creative">
              <img src="/assets/tech/canva.svg" alt="" width="30" height="30" loading="lazy" />
              <span>Canva</span>
            </li>
            <li data-skill="creative">
              <img src="/assets/tech/coreldraw.png" alt="" width="30" height="30" loading="lazy" />
              <span>CorelDRAW</span>
            </li>
            <li data-skill="creative" className="logo-mono">
              <img src="/assets/tech/capcut.svg" alt="" width="30" height="30" loading="lazy" />
              <span>CapCut</span>
            </li>
            <li data-skill="web">
              <img src="/assets/tech/typescript.svg" alt="" width="30" height="30" loading="lazy" />
              <span>TypeScript</span>
            </li>
            <li data-skill="data ai">
              <img src="/assets/tech/python.svg" alt="" width="30" height="30" loading="lazy" />
              <span>Python</span>
            </li>
            <li data-skill="ai" className="logo-mono">
              <img src="/assets/tech/cursor.svg" alt="" width="30" height="30" loading="lazy" />
              <span>Cursor</span>
            </li>
            <li data-skill="creative">
              <img src="/assets/tech/premierepro.svg" alt="" width="30" height="30" loading="lazy" />
              <span>Premiere Pro</span>
            </li>
            <li data-skill="web">
              <img src="/assets/tech/tailwindcss.svg" alt="" width="30" height="30" loading="lazy" />
              <span>Tailwind CSS</span>
            </li>
            <li data-skill="ai" className="logo-mono">
              <img src="/assets/tech/githubcopilot.svg" alt="" width="30" height="30" loading="lazy" />
              <span>GitHub Copilot</span>
            </li>
            <li data-skill="creative">
              <img src="/assets/tech/photoshop.svg" alt="" width="30" height="30" loading="lazy" />
              <span>Photoshop</span>
            </li>
            <li data-skill="creative" className="logo-mono">
              <img src="/assets/tech/davinciresolve-si.svg" alt="" width="30" height="30" loading="lazy" />
              <span>DaVinci Resolve</span>
            </li>
            <li data-skill="web">
              <img src="/assets/tech/javascript.svg" alt="" width="30" height="30" loading="lazy" />
              <span>JavaScript</span>
            </li>
            <li data-skill="web">
              <img src="/assets/tech/html5.svg" alt="" width="30" height="30" loading="lazy" />
              <span>HTML5</span>
            </li>
            <li data-skill="web">
              <img src="/assets/tech/css3.svg" alt="" width="30" height="30" loading="lazy" />
              <span>CSS3</span>
            </li>
            <li data-skill="web">
              <Network aria-hidden="true" />
              <span>REST API</span>
            </li>
            <li data-skill="ai">
              <BrainCircuit aria-hidden="true" />
              <span>Machine Learning</span>
            </li>
            <li data-skill="ai creative" className="logo-mono">
              <img src="/assets/tech/runway.svg" alt="" width="30" height="30" loading="lazy" />
              <span>Runway</span>
            </li>
            <li data-skill="ai creative" className="logo-mono">
              <img src="/assets/tech/midjourney.svg" alt="" width="30" height="30" loading="lazy" />
              <span>Midjourney</span>
            </li>
            <li data-skill="ai creative" className="logo-mono">
              <img src="/assets/tech/elevenlabs.svg" alt="" width="30" height="30" loading="lazy" />
              <span>ElevenLabs</span>
            </li>
            <li data-skill="creative">
              <img src="/assets/tech/illustrator.svg" alt="" width="30" height="30" loading="lazy" />
              <span>Illustrator</span>
            </li>
            <li data-skill="creative">
              <img src="/assets/tech/aftereffects.svg" alt="" width="30" height="30" loading="lazy" />
              <span>After Effects</span>
            </li>
            <li data-skill="data" className="logo-light">
              <img src="/assets/tech/pandas.svg" alt="" width="30" height="30" loading="lazy" />
              <span>pandas</span>
            </li>
            <li data-skill="data web" className="logo-mono">
              <img src="/assets/tech/chartdotjs-si.svg" alt="" width="30" height="30" loading="lazy" />
              <span>Chart.js</span>
            </li>
            <li data-skill="data web" className="logo-mono">
              <img src="/assets/tech/github.svg" alt="" width="30" height="30" loading="lazy" />
              <span>GitHub</span>
            </li>
            <li data-skill="data" className="logo-mono">
              <img src="/assets/tech/microsoftexcel.svg" alt="" width="30" height="30" loading="lazy" />
              <span>Excel</span>
            </li>
            <li data-skill="data" className="logo-mono">
              <img src="/assets/tech/microsoftword.svg" alt="" width="30" height="30" loading="lazy" />
              <span>Word</span>
            </li>
            <li data-skill="data" className="logo-mono">
              <img src="/assets/tech/microsoftpowerpoint.svg" alt="" width="30" height="30" loading="lazy" />
              <span>PowerPoint</span>
            </li>
            <li data-skill="web">
              <Database aria-hidden="true" />
              <span>SQL</span>
            </li>
            <li data-skill="data">
              <MapPinned aria-hidden="true" />
              <span>GIS</span>
            </li>
            <li data-skill="ai">
              <MessageSquareCode aria-hidden="true" />
              <span data-en="Prompt design">Penyusunan prompt</span>
            </li>
            <li data-skill="creative">
              <Palette aria-hidden="true" />
              <span data-en="Color correction">Koreksi warna</span>
            </li>
          </ul>
          <button id="more-skills" type="button" aria-controls="tool-list" aria-expanded="false" hidden>
            <span data-en="Show all tools">Lihat selengkapnya</span>
            <span data-en="Show fewer" hidden>
              Tampilkan lebih sedikit
            </span>
            <ChevronDown aria-hidden="true" />
          </button>
          <article className="agent-panel">
            <div>
              <span className="agent-label">
                <Workflow aria-hidden="true" /> Agentic AI Development
              </span>
              <h3 className="font-display text-2xl font-bold text-white" data-en="How I work with AI agents">
                Cara saya bekerja dengan agen AI
              </h3>
              <p data-en="When switching frameworks, I start with the project’s requirements and documentation. I use agents to explore options, then review and test their output.">
                Saat beralih framework, saya mulai dari kebutuhan proyek dan dokumentasi. Saya menggunakan agen AI
                untuk mencoba beberapa pendekatan, lalu meninjau dan menguji hasilnya.
              </p>
            </div>
            <ol>
              <li>
                <strong data-en="Set the context">Menyiapkan konteks</strong>
                <p data-en="I define the goal, constraints, and examples of expected behavior.">
                  Saya menentukan tujuan, batasan, dan contoh hasil yang diharapkan.
                </p>
              </li>
              <li>
                <strong data-en="Coordinate agents">Mengoordinasikan agen</strong>
                <p data-en="I divide the work among agents and choose which APIs and tools each one can use.">
                  Saya membagi tugas antaragen serta memilih API dan alat yang diperlukan tiap agen.
                </p>
              </li>
              <li>
                <strong data-en="Verify the result">Memeriksa hasil</strong>
                <p data-en="I review code changes, test user flows, and trace errors from the interface to the database.">
                  Saya meninjau perubahan kode, menguji alur pengguna, dan menelusuri kesalahan dari antarmuka
                  hingga basis data.
                </p>
              </li>
            </ol>
          </article>
        </div>
      </section>
    </>
  );
}
