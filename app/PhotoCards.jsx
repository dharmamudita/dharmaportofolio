import { Image, Images } from 'lucide-react';
import { photoProjects } from './projects';

export default function renderPhotos() {
  return photoProjects.map((photo) => {
    const series = photo.count > 1;
    const Icon = series ? Images : Image;
    const cover = `/assets/projects/photos/${photo.id}-${series ? 'preview' : '1'}.jpg`;
    return (
      <article
        key={photo.id}
        data-featured={photo.id === 'dharma' || undefined}
        className="project-card glass-panel rounded-2xl overflow-hidden group hover:border-[#d7fc04]/60"
        data-category="photo"
      >
        <div
          className="reel-cover photo-cover aspect-video relative overflow-hidden"
          style={{ '--cover': `url(${cover})` }}
        >
          <img src={cover} alt="" loading="lazy" decoding="async" />
          <span
            className="absolute top-3 left-3 px-2 py-1 rounded bg-slate-950 text-[#d7fc04] font-mono text-xs"
            data-en={series ? photo.count + ' slides' : 'Photo'}
          >
            {series ? photo.count + ' slide' : 'Foto'}
          </span>
        </div>
        <div className="p-5 sm:p-6 space-y-2">
          <h3 className="text-lg font-bold font-display text-white group-hover:text-[#d7fc04]">
            <button
              className="project-open"
              type="button"
              data-open-modal={`photo-${photo.id}`}
              aria-haspopup="dialog"
            >
              {photo.title}
            </button>
          </h3>
          <p className="text-slate-300 text-xs leading-relaxed" data-en={photo.english}>
            {photo.description}
          </p>
          <div className="flex items-center gap-2 pt-2 border-t border-white/10 text-xs text-[#d7fc04]">
            <Icon className="w-4 h-4" />
            <span data-en={series ? 'View series' : 'View photo'}>{series ? 'Lihat seri' : 'Lihat foto'}</span>
          </div>
        </div>
      </article>
    );
  });
}
