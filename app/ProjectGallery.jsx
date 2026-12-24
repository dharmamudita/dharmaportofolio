'use client';

import { Children, cloneElement, useEffect, useRef, useState } from 'react';

const filters = [
  ['all', 'Semua', 'All'],
  ['web', 'Web', 'Web'],
  ['video', 'Video', 'Video'],
  ['photo', 'Foto', 'Photos'],
];

function orderedCards(cards, filter, mobile) {
  const category = (type) => cards.filter((card) => card.props['data-category'] === type);
  if (filter === 'photo') {
    const photos = category(filter);
    return [
      ...photos.filter((card) => card.props['data-featured']),
      ...photos.filter((card) => !card.props['data-featured']),
    ];
  }
  if (filter !== 'all') return category(filter);
  const limit = mobile ? 1 : 2;
  const featured = [
    ...category('web').slice(0, 2),
    ...category('video').slice(0, limit),
    ...category('photo').slice(0, limit),
  ];
  return [...featured, ...cards.filter((card) => !featured.includes(card))];
}

export default function ProjectGallery({ heading, children }) {
  const [filter, setFilter] = useState('all');
  const [mobile, setMobile] = useState(false);
  const [page, setPage] = useState(1);
  const focusPage = useRef(false);
  const grid = useRef(null);
  const controls = useRef(null);
  const cards = Children.toArray(children);
  const matches = orderedCards(cards, filter, mobile);
  const size = mobile ? 4 : 6;
  const total = Math.ceil(matches.length / size);
  const start = (page - 1) * size;

  useEffect(() => {
    const media = matchMedia('(max-width: 767px)');
    function resize() {
      setMobile(media.matches);
      setPage(1);
    }
    function restore() {
      const value = new URLSearchParams(location.search).get('project');
      setFilter(filters.some(([id]) => id === value) ? value : 'all');
      setPage(1);
    }
    resize();
    restore();
    media.addEventListener('change', resize);
    window.addEventListener('popstate', restore);
    return () => {
      media.removeEventListener('change', resize);
      window.removeEventListener('popstate', restore);
    };
  }, []);

  useEffect(() => {
    const visible = grid.current.querySelectorAll('article:not([hidden])');
    if (focusPage.current) {
      visible[0]?.querySelector('.project-open')?.focus({ preventScroll: true });
      if (controls.current.getBoundingClientRect().top < 85) controls.current.scrollIntoView({ block: 'start' });
      focusPage.current = false;
    }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const animations = Array.from(visible, (card, i) =>
      card.animate(
        [
          { opacity: 0.45, translate: '0 8px' },
          { opacity: 1, translate: '0 0' },
        ],
        { duration: 240, delay: Math.floor(i / 2) * 35, easing: 'ease-out', fill: 'backwards' },
      ),
    );
    return () => animations.forEach((animation) => animation.cancel());
  }, [filter, page, mobile]);

  function select(id) {
    const url = new URL(location.href);
    if (id === 'all') url.searchParams.delete('project');
    else url.searchParams.set('project', id);
    url.hash = url.pathname === '/' ? 'demos' : '';
    history.replaceState(history.state, '', url);
    setFilter(id);
    setPage(1);
  }

  function changePage(number) {
    focusPage.current = true;
    setPage(number);
  }

  // Keep inactive cards mounted so translated content and dialog triggers stay intact.
  const ordered = [...matches, ...cards.filter((card) => !matches.includes(card))];
  return (
    <>
      <div data-reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-6 md:mb-12">
        {heading}
        <div
          ref={controls}
          className="project-filters flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-slate-900/90 border border-white/15"
          role="group"
          aria-label="Filter proyek"
        >
          {filters.map(([id, label, english]) => {
            const count =
              id === 'all' ? cards.length : cards.filter((card) => card.props['data-category'] === id).length;
            return (
              <button
                key={id}
                type="button"
                data-filter={id}
                aria-pressed={filter === id}
                className={`project-filter-btn px-3 sm:px-4 py-1.5 rounded-lg text-xs ${filter === id ? 'active font-bold' : 'font-medium text-slate-300'}`}
                data-en={`${english} (${count})`}
                onClick={() => select(id)}
              >{`${label} (${count})`}</button>
            );
          })}
        </div>
      </div>
      <div ref={grid} id="project-grid" className="grid grid-cols-2 gap-3 md:gap-7">
        {ordered.map((card, i) =>
          cloneElement(card, { hidden: i < start || i >= start + size || i >= matches.length }),
        )}
      </div>
      <nav id="project-pages" aria-label="Halaman proyek" hidden={total <= 1}>
        <button
          type="button"
          id="project-prev"
          disabled={page === 1}
          onClick={() => changePage(page - 1)}
          aria-controls="project-grid"
          data-en="Previous"
        >
          Sebelumnya
        </button>
        <span role="status" aria-atomic="true">
          {page} / {total}
        </span>
        <button
          type="button"
          id="project-next"
          disabled={page === total}
          onClick={() => changePage(page + 1)}
          aria-controls="project-grid"
          data-en="Next"
        >
          Selanjutnya
        </button>
      </nav>
    </>
  );
}
