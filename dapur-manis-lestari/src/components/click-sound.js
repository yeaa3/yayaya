/* Efek kue kecil muncul dan melayang naik di titik klik. Tanpa suara. */
const kurangiGerak = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const KUE = ['🧁', '🍰', '🍩', '🍪', '🎂'];
const TARGET = 'button, a, summary, [role="button"], input[type="submit"], input[type="radio"], input[type="checkbox"]';
let terakhir = 0;

function munculkanKue(x, y) {
  const el = document.createElement('span');
  el.className = 'klik-kue';
  el.textContent = KUE[Math.floor(Math.random() * KUE.length)];
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  el.style.setProperty('--geser', `${Math.round((Math.random() - 0.5) * 60)}px`);
  el.setAttribute('aria-hidden', 'true');
  document.body.append(el);
  el.addEventListener('animationend', () => el.remove());
  setTimeout(() => el.remove(), 1200); // jaga-jaga bila animasi tidak selesai
}

export function initClickSound() {
  if (window.__klikKueAktif || kurangiGerak) return;
  window.__klikKueAktif = true;
  document.addEventListener('click', (e) => {
    const el = e.target.closest(TARGET);
    if (!el || el.disabled) return;
    const sekarang = Date.now();
    if (sekarang - terakhir < 120) return; // batasi bila diklik cepat-cepat
    terakhir = sekarang;
    // Klik dari keyboard tidak punya koordinat: pakai tengah elemen.
    const r = el.getBoundingClientRect();
    const x = e.clientX || r.left + r.width / 2;
    const y = e.clientY || r.top + r.height / 2;
    munculkanKue(x, y);
  }, true);
}