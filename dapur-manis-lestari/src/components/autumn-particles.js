/* Efek kue manis jatuh perlahan: ringan, tidak menghalangi klik. */
const kurangiGerak = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const acak = (a, b) => a + Math.random() * (b - a);

const KUE = ['🧁', '🍰', '🎂', '🍪', '🍩'];
const PEMANIS = ['✨', '🤍'];

export function initAutumnParticles({ jumlah = 12 } = {}) {
  if (kurangiGerak) return;
  if (document.querySelector('.autumn-layer')) return;

  const layer = document.createElement('div');
  layer.className = 'autumn-layer';
  layer.setAttribute('aria-hidden', 'true');

  for (let i = 0; i < jumlah; i++) {
    const kue = i % 3 !== 2;
    const daftar = kue ? KUE : PEMANIS;
    const el = document.createElement('span');
    el.className = 'autumn-particle';
    el.textContent = daftar[Math.floor(Math.random() * daftar.length)];
    el.style.left = `${acak(0, 100)}vw`;
    el.style.setProperty('--size', `${kue ? acak(22, 32) : acak(14, 20)}px`);
    el.style.setProperty('--dur', `${acak(16, 26)}s`);
    el.style.setProperty('--delay', `${-acak(0, 24)}s`);
    el.style.setProperty('--sway', `${acak(-50, 50)}px`);
    layer.append(el);
  }
  document.body.append(layer);
}