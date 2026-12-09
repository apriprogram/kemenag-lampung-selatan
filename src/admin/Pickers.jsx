import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { cn } from './ui';

/* Popover + Select + Calendar + DateField + TimeField + DateTimeField
   (meniru belajar-cpns Dropdown/Calendar/DateTimeField, aksen marun, tanpa bayangan berat). */

const I = {
  down: 'm6 9 6 6 6-6', left: 'm15 6-6 6 6 6', right: 'm9 6 6 6-6 6', check: 'M5 12l5 5L20 7', x: 'M6 6l12 12M18 6 6 18',
  cal: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4', clock: 'M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z',
};
const Ico = ({ d, className = 'size-[18px]' }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden><path d={d} /></svg>;

export const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const BULAN_S = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const HARI_S = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];
const pad = (n) => String(n).padStart(2, '0');
export const toISO = (d) => (d ? `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}` : '');
const parseISO = (v) => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(v || ''); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; };
const same = (a, b) => a && b && a.toDateString() === b.toDateString();
export const fmtTanggal = (d, wd) => (d ? `${wd ? HARI[d.getDay()] + ', ' : ''}${d.getDate()} ${BULAN[d.getMonth()]} ${d.getFullYear()}` : '');

const trigCls = 'group flex h-10 w-full cursor-pointer items-center gap-2 rounded-xl bg-surface px-3 text-left text-sm ring-1 ring-inset ring-line transition-shadow hover:ring-line-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/45 aria-expanded:ring-2 aria-expanded:ring-primary/45 disabled:cursor-not-allowed disabled:opacity-50';

/** Popover ter-portal, posisi fixed, menutup saat klik luar / Esc. */
export function Popover({ trigger, children, align = 'start', width = 'trigger', className }) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ top: 0, left: 0, width: 0 });
  const tRef = useRef(null);
  const pRef = useRef(null);
  const close = useCallback(() => setOpen(false), []);

  const place = useCallback(() => {
    const r = tRef.current?.getBoundingClientRect();
    if (!r) return;
    const w = width === 'trigger' ? r.width : Math.min(width, innerWidth - 16);
    const h = pRef.current?.offsetHeight || 300;
    const up = r.bottom + h + 12 > innerHeight && r.top > h + 12;
    let left = align === 'end' ? r.right - w : r.left;
    left = Math.max(8, Math.min(left, innerWidth - w - 8));
    setPos({ top: up ? r.top - h - 6 : r.bottom + 6, left, width: w });
  }, [align, width]);

  useLayoutEffect(() => {
    if (!open) return undefined;
    place();
    const raf = requestAnimationFrame(place);
    addEventListener('resize', place); addEventListener('scroll', place, true);
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', place); removeEventListener('scroll', place, true); };
  }, [open, place]);

  useEffect(() => {
    if (!open) return undefined;
    const down = (e) => { if (!pRef.current?.contains(e.target) && !tRef.current?.contains(e.target)) close(); };
    const key = (e) => { if (e.key === 'Escape') { close(); tRef.current?.focus(); } };
    document.addEventListener('mousedown', down); document.addEventListener('keydown', key);
    return () => { document.removeEventListener('mousedown', down); document.removeEventListener('keydown', key); };
  }, [open, close]);

  return (
    <>
      {trigger({ ref: tRef, open, toggle: () => setOpen((o) => !o) })}
      {open && createPortal(
        <div ref={pRef} style={{ top: pos.top, left: pos.left, width: pos.width }}
          className={cn('pop-in fixed z-[90] max-h-[min(440px,calc(100vh-24px))] overflow-y-auto rounded-2xl bg-surface p-1.5 shadow-[0_18px_44px_-12px_rgba(20,20,20,.30),0_4px_12px_-4px_rgba(20,20,20,.08)] ring-1 ring-line', className)}>
          {children({ close })}
        </div>, document.body)}
    </>
  );
}

/** Select kustom. options: string[] | {value,label,description}[] */
export function Select({ value, onChange, options = [], placeholder = 'Pilih…', className, size = 'md', ariaLabel }) {
  const opts = options.map((o) => (typeof o === 'string' ? { value: o, label: o } : o));
  const cur = opts.find((o) => o.value === value);
  return (
    <Popover trigger={({ ref, open, toggle }) => (
      <button ref={ref} type="button" aria-haspopup="listbox" aria-expanded={open} aria-label={ariaLabel} onClick={toggle}
        onKeyDown={(e) => { if (e.key === 'ArrowDown' && !open) { e.preventDefault(); toggle(); } }}
        className={cn(trigCls, size === 'sm' && 'h-8 rounded-lg text-[13px]', className)}>
        <span className={cn('min-w-0 flex-1 truncate', cur ? 'text-ink' : 'text-muted')}>{cur ? cur.label : placeholder}</span>
        <Ico d={I.down} className="size-4 shrink-0 text-muted transition-transform group-aria-expanded:rotate-180" />
      </button>
    )}>
      {({ close }) => <OptionList opts={opts} value={value} onPick={(v) => { onChange?.(v); close(); }} />}
    </Popover>
  );
}

function OptionList({ opts, value, onPick }) {
  const ref = useRef(null);
  useEffect(() => { (ref.current?.querySelector('[aria-selected="true"]') || ref.current?.querySelector('button'))?.focus({ preventScroll: false }); }, []);
  const onKey = (e) => {
    const b = [...ref.current.querySelectorAll('button')];
    const i = b.indexOf(document.activeElement);
    const n = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: b.length - 1 }[e.key];
    if (n !== undefined) { e.preventDefault(); b[(n + b.length) % b.length]?.focus(); }
  };
  return (
    <div ref={ref} role="listbox" onKeyDown={onKey}>
      {opts.map((o) => {
        const sel = o.value === value;
        return (
          <button key={o.value} type="button" role="option" aria-selected={sel} onClick={() => onPick(o.value)}
            className={cn('flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm transition-colors focus-visible:outline-none', sel ? 'bg-primary-soft font-medium text-primary' : 'text-ink hover:bg-surface-2 focus:bg-surface-2')}>
            <span className="min-w-0 flex-1">
              <span className="block truncate">{o.label}</span>
              {o.description && <span className="block truncate text-xs text-muted">{o.description}</span>}
            </span>
            {sel && <Ico d={I.check} className="size-4 shrink-0" />}
          </button>
        );
      })}
    </div>
  );
}

/** Kalender bulan (minggu mulai Senin), judul bisa diklik → pilih bulan/tahun. */
export function Calendar({ value, onChange, className }) {
  const sel = value instanceof Date ? value : parseISO(value);
  const today = new Date();
  const [view, setView] = useState(() => new Date((sel || today).getFullYear(), (sel || today).getMonth(), 1));
  const [mode, setMode] = useState('day');
  const y = view.getFullYear(); const m = view.getMonth();

  const cells = useMemo(() => {
    const off = (new Date(y, m, 1).getDay() + 6) % 7;
    const n = new Date(y, m + 1, 0).getDate();
    const c = Array(off).fill(null).concat(Array.from({ length: n }, (_, i) => new Date(y, m, i + 1)));
    while (c.length % 7) c.push(null);
    return c;
  }, [y, m]);

  const nav = 'grid size-8 cursor-pointer place-items-center rounded-full text-ink-2 ring-1 ring-inset ring-line hover:bg-surface-2';
  const cell = (on, now) => cn('flex cursor-pointer items-center justify-center rounded-xl text-sm tabular-nums transition-colors',
    on ? 'bg-primary font-semibold text-white hover:bg-primary/90' : now ? 'font-bold text-primary hover:bg-primary-soft' : 'font-medium text-ink hover:bg-surface-2');

  return (
    <div className={cn('w-full min-w-[264px] select-none', className)}>
      <div className="mb-2 flex items-center justify-between">
        <button type="button" className={nav} aria-label="Sebelumnya" onClick={() => setView(new Date(mode === 'day' ? y : y - (mode === 'year' ? 12 : 1), mode === 'day' ? m - 1 : m, 1))}><Ico d={I.left} className="size-4" /></button>
        <button type="button" onClick={() => setMode(mode === 'day' ? 'month' : mode === 'month' ? 'year' : 'day')}
          className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-full px-3 text-[15px] font-semibold text-ink hover:bg-surface-2">
          {mode === 'day' ? `${BULAN[m]} ${y}` : mode === 'month' ? y : `${y - 5} – ${y + 6}`}
          <Ico d={I.down} className={cn('size-4 text-muted transition-transform', mode !== 'day' && 'rotate-180')} />
        </button>
        <button type="button" className={nav} aria-label="Berikutnya" onClick={() => setView(new Date(mode === 'day' ? y : y + (mode === 'year' ? 12 : 1), mode === 'day' ? m + 1 : m, 1))}><Ico d={I.right} className="size-4" /></button>
      </div>
      <div className="border-t border-line pt-2">
        {mode === 'day' && (
          <>
            <div className="grid grid-cols-7">{HARI_S.map((h) => <span key={h} className="grid h-8 place-items-center text-xs font-medium text-muted">{h}</span>)}</div>
            <div className="grid grid-cols-7 gap-y-0.5">
              {cells.map((d, i) => d ? (
                <button key={i} type="button" aria-label={fmtTanggal(d, true)} onClick={() => onChange?.(d)} className={cn(cell(same(d, sel), same(d, today)), 'mx-auto size-9')}>{d.getDate()}</button>
              ) : <span key={i} />)}
            </div>
          </>
        )}
        {mode === 'month' && (
          <div className="grid grid-cols-3 gap-1.5 pt-1">
            {BULAN_S.map((b, i) => <button key={b} type="button" onClick={() => { setView(new Date(y, i, 1)); setMode('day'); }} className={cn(cell(sel && sel.getFullYear() === y && sel.getMonth() === i, today.getFullYear() === y && today.getMonth() === i), 'h-12')}>{b}</button>)}
          </div>
        )}
        {mode === 'year' && (
          <div className="grid grid-cols-4 gap-1.5 pt-1">
            {Array.from({ length: 12 }, (_, i) => y - 5 + i).map((yy) => <button key={yy} type="button" onClick={() => { setView(new Date(yy, m, 1)); setMode('month'); }} className={cn(cell(sel?.getFullYear() === yy, today.getFullYear() === yy), 'h-10')}>{yy}</button>)}
          </div>
        )}
      </div>
    </div>
  );
}

function TimeList({ value, onChange, step = 15 }) {
  const ref = useRef(null);
  const times = useMemo(() => Array.from({ length: (24 * 60) / step }, (_, i) => `${pad(Math.floor((i * step) / 60))}:${pad((i * step) % 60)}`), [step]);
  useEffect(() => { const el = ref.current?.querySelector('[aria-selected="true"]'); if (el) ref.current.scrollTop = el.offsetTop - 120; }, []);
  return (
    <div ref={ref} role="listbox" className="relative max-h-[280px] space-y-0.5 overflow-y-auto pr-1">
      {times.map((t) => (
        <button key={t} type="button" role="option" aria-selected={t === value} onClick={() => onChange(t)}
          className={cn('block w-full cursor-pointer rounded-lg px-3 py-1.5 text-left text-sm tabular-nums', t === value ? 'bg-primary font-semibold text-white' : 'text-ink hover:bg-surface-2')}>{t.replace(':', '.')}</button>
      ))}
    </div>
  );
}

const Clear = ({ onClear }) => (
  <span role="button" tabIndex={-1} aria-label="Kosongkan" onClick={(e) => { e.stopPropagation(); onClear(); }}
    className="grid size-6 shrink-0 place-items-center rounded-md text-muted hover:bg-surface-2 hover:text-ink"><Ico d={I.x} className="size-3.5" /></span>
);

const FootBtns = ({ onToday, onClear, close, todayLabel = 'Hari ini' }) => (
  <div className="mt-3 flex items-center justify-between gap-2 border-t border-line pt-3">
    <button type="button" onClick={onToday} className="cursor-pointer rounded-lg px-2.5 py-1.5 text-[13px] font-medium text-primary hover:bg-primary-soft">{todayLabel}</button>
    <div className="flex gap-1.5">
      <button type="button" onClick={() => { onClear(); close(); }} className="cursor-pointer rounded-lg px-2.5 py-1.5 text-[13px] font-medium text-ink-2 hover:bg-surface-2">Kosongkan</button>
      <button type="button" onClick={close} className="cursor-pointer rounded-lg bg-primary px-3 py-1.5 text-[13px] font-semibold text-white hover:bg-primary/90">Selesai</button>
    </div>
  </div>
);

/** Pemilih tanggal. value/onChange: 'YYYY-MM-DD' */
export function DateField({ value, onChange, placeholder = 'Pilih tanggal', weekday = true, className }) {
  const d = parseISO(value);
  return (
    <Popover width={312} className="p-3" trigger={({ ref, open, toggle }) => (
      <button ref={ref} type="button" aria-expanded={open} onClick={toggle} className={cn(trigCls, className)}>
        <span className="text-muted group-aria-expanded:text-primary"><Ico d={I.cal} /></span>
        <span className={cn('min-w-0 flex-1 truncate', d ? 'text-ink' : 'text-muted')}>{d ? fmtTanggal(d, weekday) : placeholder}</span>
        {d && <Clear onClear={() => onChange?.('')} />}
      </button>
    )}>
      {({ close }) => (
        <>
          <Calendar value={d} onChange={(v) => { onChange?.(toISO(v)); close(); }} />
          <FootBtns close={close} onToday={() => { onChange?.(toISO(new Date())); close(); }} onClear={() => onChange?.('')} />
        </>
      )}
    </Popover>
  );
}

/** Pemilih jam. value/onChange: 'HH:mm' */
export function TimeField({ value, onChange, placeholder = 'Pilih jam', suffix = 'WIB', step = 15, className }) {
  return (
    <Popover width={180} className="p-2" trigger={({ ref, open, toggle }) => (
      <button ref={ref} type="button" aria-expanded={open} onClick={toggle} className={cn(trigCls, className)}>
        <span className="text-muted group-aria-expanded:text-primary"><Ico d={I.clock} /></span>
        <span className={cn('min-w-0 flex-1 truncate tabular-nums', value ? 'text-ink' : 'text-muted')}>{value ? `${value.replace(':', '.')} ${suffix}` : placeholder}</span>
        <Ico d={I.down} className="size-4 shrink-0 text-muted transition-transform group-aria-expanded:rotate-180" />
      </button>
    )}>
      {({ close }) => <TimeList value={value} step={step} onChange={(t) => { onChange?.(t); close(); }} />}
    </Popover>
  );
}

/** Tanggal + jam dalam satu popover. value/onChange: 'YYYY-MM-DDTHH:mm' (sama seperti datetime-local) */
export function DateTimeField({ value, onChange, placeholder = 'Pilih tanggal & jam', defaultTime = '08:00', suffix = 'WIB', className }) {
  const d = parseISO(value);
  const t = (/T(\d{2}:\d{2})/.exec(value || '') || [])[1] || '';
  const emit = (dd, tt) => onChange?.(dd ? `${toISO(dd)}T${tt || defaultTime}` : '');
  const text = d ? `${fmtTanggal(d, true)} · ${(t || defaultTime).replace(':', '.')} ${suffix}` : '';
  return (
    <Popover width={460} align="end" className="p-4" trigger={({ ref, open, toggle }) => (
      <button ref={ref} type="button" aria-expanded={open} onClick={toggle} className={cn(trigCls, className)}>
        <span className="text-muted group-aria-expanded:text-primary"><Ico d={I.cal} /></span>
        <span className={cn('min-w-0 flex-1 truncate', d ? 'text-ink' : 'text-muted')}>{text || placeholder}</span>
        {d && <Clear onClear={() => onChange?.('')} />}
      </button>
    )}>
      {({ close }) => (
        <>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Calendar value={d} onChange={(v) => emit(v, t)} className="min-w-0 flex-1" />
            <div className="sm:w-[112px] sm:border-l sm:border-line sm:pl-3">
              <p className="mb-2 text-xs font-medium text-muted">Jam ({suffix})</p>
              <TimeList value={t || (d ? defaultTime : '')} onChange={(tt) => emit(d || new Date(), tt)} />
            </div>
          </div>
          <p className="mt-3 truncate text-sm text-ink-2">{text || 'Belum diatur — terbit sekarang'}</p>
          <FootBtns close={close} todayLabel="Sekarang" onToday={() => { const n = new Date(); emit(n, `${pad(n.getHours())}:${pad(Math.ceil(n.getMinutes() / 15) * 15 % 60)}`); }} onClear={() => onChange?.('')} />
        </>
      )}
    </Popover>
  );
}
