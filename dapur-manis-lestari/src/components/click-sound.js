/* Bunyi "pop" pendek saat tombol atau tautan diklik. Tanpa file audio. */
let ctx = null;

function pop() {
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();

    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(660, t);
    osc.frequency.exponentialRampToValueAtTime(880, t + 0.06);

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.15, t + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);

    osc.connect(gain).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.13);
  } catch { /* browser tidak mendukung audio: abaikan */ }
}

const TARGET = 'button, a, summary, [role="button"], input[type="submit"], input[type="radio"], input[type="checkbox"]';

export function initClickSound() {
  if (window.__clickSoundAktif) return;
  window.__clickSoundAktif = true;
  document.addEventListener('click', (e) => {
    const el = e.target.closest(TARGET);
    if (!el || el.disabled) return;
    pop();
  }, true);
}