import './globals.css';

const title = 'Dharma Mudita | Full-Stack Developer & AI Engineer';
const description =
  'Portofolio Dharma Mudita, mahasiswa tingkat akhir Informatika di Bandar Lampung yang telah menyelesaikan seluruh mata kuliah dan menunggu sidang akhir. Jelajahi proyek pengembangan web, integrasi AI, desain grafis, dan penyuntingan video.';
const url = 'https://dharmamudita.my.id/';
const images = ['/assets/pasfoto.jpeg'];

export const metadata = {
  metadataBase: new URL(url),
  title,
  description,
  authors: [{ name: 'Dharma Mudita' }],
  keywords:
    'Dharma Mudita, dharmamudita, dharmamudita.my.id, Portofolio Dharma Mudita, AI Engineer, Web Developer, Video Editor, Bandar Lampung, Next.js, Machine Learning',
  icons: { icon: '/assets/dm.svg' },
  alternates: { canonical: url },
  robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  openGraph: { type: 'website', title, description, url, images },
  twitter: { card: 'summary_large_image', title, description, images },
};

export default function Layout({ children }) {
  return (
    <html lang="id" data-scroll-behavior="smooth">
      <body className="text-slate-100 bg-[#050a16] selection:bg-[#d7fc04] selection:text-slate-950 overflow-x-hidden">
        <div id="opening" role="status" aria-label="Memuat portofolio">
          <div className="opening-mark" aria-hidden="true">
            <span>DM<span>.</span></span>
            <div className="opening-line" />
            <small>DHARMA MUDITA</small>
          </div>
        </div>
        <noscript><style>{'#opening{display:none}'}</style></noscript>
        {children}
      </body>
    </html>
  );
}
