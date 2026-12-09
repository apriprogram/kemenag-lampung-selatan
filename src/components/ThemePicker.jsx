import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';

/** Pilihan tema warna. Disimpan di localStorage `palette`, diterapkan lewat atribut data-palette di <html>. */
const PALETTES = [
  { id: 'blue', name: 'Biru', desc: 'Royal & Electric Blue', meta: '#2635D9', swatch: ['#F7F8FC', '#3B46F2', '#2635D9', '#1B2452'] },
  { id: 'green', name: 'Hijau', desc: 'Mint, Lime & Forest', meta: '#012F13', swatch: ['#E2F0CC', '#8BC53D', '#012F13', '#011207'] },
];

export function applyPalette(id) {
  const root = document.documentElement;
  root.classList.add('palette-switching');
  if (id === 'blue') root.removeAttribute('data-palette');
  else root.setAttribute('data-palette', id);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', PALETTES.find((p) => p.id === id)?.meta || '#2635D9');
  try { localStorage.palette = id; } catch { /* abaikan */ }
  window.setTimeout(() => root.classList.remove('palette-switching'), 600);
}

export default function ThemePicker() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(() => document.documentElement.getAttribute('data-palette') || 'blue');
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey); };
  }, [open]);

  const choose = (id) => { applyPalette(id); setCurrent(id); };

  return (
    <div ref={ref} className="fixed right-0 top-1/2 z-[65] -translate-y-1/2 print:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="theme-picker"
        aria-label="Ganti tema warna"
        className="flex items-center gap-2 rounded-l-xl bg-nav py-3 pl-3 pr-2.5 text-white shadow-[0_10px_30px_-12px_color-mix(in_srgb,var(--navy)_70%,transparent)] transition hover:pl-4"
      >
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3a9 9 0 1 0 0 18c1 0 1.6-.8 1.6-1.6 0-.5-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.9.7-1.6 1.6-1.6H16a5 5 0 0 0 5-5C21 6.6 17 3 12 3Z" />
          <circle cx="7.5" cy="11" r="1" fill="currentColor" /><circle cx="10" cy="7" r="1" fill="currentColor" /><circle cx="14.5" cy="7" r="1" fill="currentColor" />
        </svg>
      </button>

      {open && (
        <div id="theme-picker" role="dialog" aria-label="Tema warna" className="dropdown-in absolute right-full top-1/2 mr-3 w-72 -translate-y-1/2 rounded-2xl border border-line bg-surface p-4 shadow-[0_24px_48px_-20px_color-mix(in_srgb,var(--navy)_45%,transparent)]">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-ink">Tema warna</p>
            <button type="button" onClick={() => setOpen(false)} aria-label="Tutup" className="grid size-8 place-items-center rounded-full text-muted hover:bg-surface-2 hover:text-ink"><Icon name="close" size={16} /></button>
          </div>
          <p className="mt-0.5 text-xs text-muted">Pilihan disimpan di peramban ini.</p>
          <div className="mt-4 grid gap-2.5" role="radiogroup" aria-label="Pilih tema warna">
            {PALETTES.map((p) => {
              const active = current === p.id;
              return (
                <button key={p.id} type="button" role="radio" aria-checked={active} onClick={() => choose(p.id)}
                  className={`group flex items-center gap-3 rounded-xl border p-2.5 text-left transition ${active ? 'border-primary bg-primary-soft' : 'border-line hover:border-line-strong hover:bg-surface-2'}`}>
                  <span className="flex h-12 w-20 shrink-0 overflow-hidden rounded-lg ring-1 ring-inset ring-black/5">
                    {p.swatch.map((c) => <span key={c} className="h-full flex-1 transition-all duration-300 group-hover:first:flex-[1.6]" style={{ background: c }} />)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-ink">{p.name}</span>
                    <span className="block truncate text-xs text-muted">{p.desc}</span>
                  </span>
                  <span className={`grid size-6 shrink-0 place-items-center rounded-full transition ${active ? 'bg-primary text-on-primary' : 'ring-1 ring-inset ring-line-strong'}`}>{active && <Icon name="check" size={14} />}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
