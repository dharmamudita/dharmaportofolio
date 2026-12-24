// The root layout persists during client navigation, so this runs once per document.
export async function finishOpening(signal) {
  const screen = document.getElementById('opening');
  if (!screen || screen.hidden) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
  const frame = () => new Promise(resolve => requestAnimationFrame(resolve));
  const ready = async () => {
    await frame();
    const images = [...document.querySelectorAll('main img[src]')].filter(img => {
      const rect = img.getBoundingClientRect();
      return rect.width && rect.top < innerHeight && rect.bottom > 0;
    });
    await Promise.allSettled([document.fonts.ready, ...images.map(img => img.decode())]);
    await frame();
  };
  await Promise.race([Promise.all([ready(), delay(reduced ? 0 : 520)]), delay(4500)]);
  if (signal.aborted) return;
  if (!reduced) {
    screen.classList.add('opening-done');
    await delay(440);
  }
  screen.hidden = true;
}
