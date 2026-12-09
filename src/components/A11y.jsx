import { useEffect, useState } from 'react';
import Icon from './Icon';

/** Menu aksesibilitas untuk penyandang disabilitas. Pilihan disimpan di perangkat pengguna. */
const GROUPS = [
  ['Tampilan & warna', [
    ['contrast-dark', 'Kontras gelap', '◐'],
    ['contrast-light', 'Kontras terang', '◑'],
    ['invert', 'Balikkan warna', '⇄'],
    ['saturate', 'Kejenuhan', '◍'],
    ['hide-images', 'Sembunyikan gambar', '▢'],
    ['links', 'Sorot tautan', '🔗'],
  ]],
  ['Teks & bacaan', [
    ['big-text', 'Teks lebih besar', 'A+'],
    ['letter-spacing', 'Spasi huruf', 'A↔'],
    ['line-height', 'Jarak baris', '↕'],
    ['align', 'Rata teks', '≡'],
    ['dyslexia', 'Ramah disleksia', 'Df'],
    ['narrator', 'Narator', '🔊'],
  ]],
  ['Navigasi', [
    ['big-cursor', 'Kursor besar', '➤'],
    ['pause-motion', 'Jeda animasi', '❚❚'],
    ['focus', 'Sorot fokus', '◎'],
  ]],
];
const KEY = 'a11y-settings';
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };

export default function A11y() {
  const [open, setOpen] = useState(false);
  const [s, setS] = useState(load);
  const zoom = s.zoom || 100;

  useEffect(() => {
    const html = document.documentElement;
    GROUPS.flatMap(([, items]) => items).forEach(([k]) => html.classList.toggle(`a11y-${k}`, !!s[k]));
    html.style.zoom = zoom === 100 ? '' : `${zoom}%`;
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* abaikan */ }
  }, [s, zoom]);

  // Narator: bacakan teks yang diklik memakai suara bawaan browser.
  useEffect(() => {
    if (!s.narrator || !('speechSynthesis' in window)) return undefined;
    const onClick = (e) => {
      if (e.target.closest('.a11y-panel')) return;
      const text = (e.target.closest('p, h1, h2, h3, h4, li, a, button, dd, dt, span')?.innerText || '').trim();
      if (!text) return;
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text.slice(0, 600));
      u.lang = 'id-ID';
      speechSynthesis.speak(u);
    };
    document.addEventListener('click', onClick, true);
    return () => { document.removeEventListener('click', onClick, true); speechSynthesis.cancel(); };
  }, [s.narrator]);

  useEffect(() => {
    const k = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', k);
    return () => document.removeEventListener('keydown', k);
  }, []);

  const toggle = (k) => setS((v) => {
    const next = { ...v, [k]: !v[k] };
    // Pilihan warna saling meniadakan
    const color = ['contrast-dark', 'contrast-light', 'invert'];
    if (color.includes(k) && next[k]) color.filter((c) => c !== k).forEach((c) => { next[c] = false; });
    return next;
  });
  const setZoom = (z) => setS((v) => ({ ...v, zoom: Math.min(150, Math.max(80, z)) }));
  const active = Object.entries(s).filter(([k, v]) => k !== 'zoom' && v).length + (zoom !== 100 ? 1 : 0);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="a11y-panel"
        aria-label="Menu aksesibilitas"
        className="a11y-panel fixed bottom-5 left-5 z-[70] grid size-11 place-items-center rounded-full bg-brand text-white transition hover:scale-110"
      >
        {/* Ikon aksesibilitas universal (orang dalam lingkaran) */}
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="7" r="1.3" fill="currentColor" stroke="none" /><path d="M7 9.5c3.3.8 6.7.8 10 0M12 10.3v3.4M12 13.7 9.6 18M12 13.7l2.4 4.3" /></svg>
        {active > 0 && <span className="absolute -right-1.5 -top-1.5 grid size-5 text-[10px] place-items-center rounded-full bg-accent text-xs font-bold text-nav-deep">{active}</span>}
      </button>

      {open && (
        <div id="a11y-panel" role="dialog" aria-label="Pengaturan aksesibilitas" className="a11y-panel reveal fixed bottom-20 left-5 z-[70] flex max-h-[calc(100dvh-8rem)] w-[min(380px,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface text-ink">
          <div className="flex items-center justify-between bg-brand px-5 py-4 text-white">
            <p className="font-semibold">Aksesibilitas</p>
            <button type="button" onClick={() => setOpen(false)} aria-label="Tutup" className="grid size-9 place-items-center rounded-full hover:bg-white/15"><Icon name="close" size={18} /></button>
          </div>
          <div className="overflow-y-auto p-4">
            <p className="text-xs font-semibold uppercase tracking-[.14em] text-muted">Ukuran tampilan</p>
            <div className="mt-2 flex items-center gap-2">
              <button type="button" onClick={() => setZoom(zoom - 10)} aria-label="Perkecil" className="grid size-10 place-items-center rounded-xl border border-line-strong text-lg font-semibold hover:border-primary">−</button>
              <span className="flex-1 text-center text-lg font-semibold tabular-nums">{zoom}%</span>
              <button type="button" onClick={() => setZoom(zoom + 10)} aria-label="Perbesar" className="grid size-10 place-items-center rounded-xl border border-line-strong text-lg font-semibold hover:border-primary">+</button>
              <button type="button" onClick={() => setS({})} className="h-10 rounded-xl bg-surface-2 px-3 text-sm font-medium hover:bg-primary-soft hover:text-primary">Reset</button>
            </div>
            {GROUPS.map(([title, items]) => (
              <div key={title} className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-[.14em] text-muted">{title}</p>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {items.map(([k, label, glyph]) => (
                    <button
                      key={k}
                      type="button"
                      aria-pressed={!!s[k]}
                      onClick={() => toggle(k)}
                      className={`flex min-h-[84px] flex-col items-center justify-center gap-1.5 rounded-xl border p-2 text-center text-xs font-medium transition ${s[k] ? 'border-brand bg-brand text-white' : 'border-line bg-surface-2 hover:border-brand'}`}
                    >
                      <span className="text-lg leading-none" aria-hidden="true">{glyph}</span>
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
            {s.narrator && <p className="mt-4 rounded-xl bg-accent-soft p-3 text-xs text-ink-2">Narator aktif: klik teks mana pun untuk dibacakan.</p>}
          </div>
        </div>
      )}
    </>
  );
}
