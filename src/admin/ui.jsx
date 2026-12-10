import { Link } from 'react-router-dom';
import Icon from '../components/Icon';

/**
 * Primitif panel admin — gaya "Calm Workspace" (mengikuti panel admin BISA-PNS):
 * latar abu lembut, kartu putih rounded-[20px] bergaris 1px tanpa bayangan,
 * biru Kemenag dengan aksen kuning. Hanya tampilan; data masih simulasi.
 */
export const cn = (...a) => a.filter(Boolean).join(' ');
export const ring = 'ring-1 ring-inset ring-line';
export const focus = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50';

export function PageHeader({ title, description, actions, eyebrow }) {
  return (
    <header className="mb-5 flex flex-col gap-4 sm:mb-8 lg:flex-row lg:items-end lg:justify-between">
      <div className="min-w-0">
        {eyebrow && <p className="mb-1.5 text-xs font-medium text-muted sm:text-[13px]">{eyebrow}</p>}
        <h1 className="text-[20px] font-semibold leading-tight tracking-[-0.01em] text-ink sm:text-[28px] sm:tracking-[-0.02em]">{title}</h1>
        {description && <p className="mt-1.5 max-w-2xl text-sm text-muted">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
    </header>
  );
}

export function Panel({ className, padding = true, children, ...p }) {
  return (
    <div className={cn('min-w-0 rounded-[20px] bg-surface', ring, padding && 'p-4 sm:p-5', className)} {...p}>
      {children}
    </div>
  );
}

export function PanelHeader({ title, subtitle, action, className }) {
  return (
    <div className={cn('mb-4 flex items-start justify-between gap-3', className)}>
      <div className="min-w-0">
        <h2 className="truncate text-[14px] font-semibold text-ink sm:text-[15px]">{title}</h2>
        {subtitle && <p className="mt-0.5 text-xs text-muted sm:text-[13px]">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function IconBox({ icon, tone = 'default', size = 'md' }) {
  const t = { default: 'text-ink-2', primary: 'text-primary', accent: 'text-[#9A7400]', success: 'text-success' }[tone];
  return (
    <span className={cn('grid shrink-0 place-items-center rounded-xl bg-surface', ring, t, size === 'sm' ? 'size-8 rounded-lg' : 'size-9')} aria-hidden>
      <Icon name={icon} size={size === 'sm' ? 16 : 18} strokeWidth={1.75} />
    </span>
  );
}

const BTN = {
  primary: 'bg-primary text-on-primary hover:bg-primary-ink',
  secondary: cn('bg-surface text-ink hover:bg-surface-2', ring),
  ghost: 'text-ink-2 hover:bg-surface-2',
  danger: 'text-danger hover:bg-danger/10',
};

export function Button({ variant = 'primary', icon, to, size = 'md', className, children, ...p }) {
  const cls = cn(
    'inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl font-medium transition-colors disabled:opacity-50',
    size === 'sm' ? 'h-8 px-3 text-[13px]' : 'h-10 px-4 text-sm',
    BTN[variant], focus, className,
  );
  const inner = <>{icon && <Icon name={icon} size={size === 'sm' ? 15 : 17} strokeWidth={1.9} />}{children}</>;
  return to ? <Link to={to} className={cls} {...p}>{inner}</Link> : <button type="button" className={cls} {...p}>{inner}</button>;
}

export function IconButton({ icon, label, className, ...p }) {
  return (
    <button type="button" aria-label={label} title={label} className={cn('grid size-9 shrink-0 cursor-pointer place-items-center rounded-xl text-ink-2 transition-colors hover:bg-surface-2 hover:text-ink', focus, className)} {...p}>
      <Icon name={icon} size={18} strokeWidth={1.75} />
    </button>
  );
}

export function DeltaPill({ children, tone = 'success' }) {
  if (children == null) return null;
  const t = { success: 'bg-success/10 text-success', danger: 'bg-danger/10 text-danger', mute: 'bg-surface-2 text-muted' }[tone];
  return <span className={cn('inline-flex h-6 shrink-0 items-center rounded-full px-2 text-xs font-semibold tabular-nums', t)}>{children}</span>;
}

const PILL = {
  terbit: ['Terbit', 'success'], draf: ['Draf', 'mute'], jadwal: ['Terjadwal', 'accent'], arsip: ['Arsip', 'ink'],
  baru: ['Baru', 'primary'], dibaca: ['Dibaca', 'mute'], dibalas: ['Dibalas', 'success'],
  diterima: ['Diterima', 'primary'], verifikasi: ['Verifikasi', 'accent'], diproses: ['Diproses', 'accent'], ditolak: ['Ditolak', 'ink'], nofile: ['Belum ada file', 'accent'],
  aktif: ['Aktif', 'success'], nonaktif: ['Nonaktif', 'mute'], selesai: ['Selesai', 'mute'], akan: ['Akan datang', 'primary'],
};
const PILL_T = {
  success: 'text-success ring-success/30', mute: 'text-muted ring-line-strong', accent: 'text-[#8A6800] ring-accent/50',
  ink: 'text-ink-2 ring-ink/20', primary: 'text-primary ring-primary/30',
};
const DOT = { success: 'bg-success', mute: 'bg-muted', accent: 'bg-accent', ink: 'bg-ink-2', primary: 'bg-primary' };

export function StatusPill({ status }) {
  const [label, t] = PILL[status] || [status, 'mute'];
  return (
    <span className={cn('inline-flex h-6 items-center gap-1.5 whitespace-nowrap rounded-full bg-surface px-2.5 text-xs font-medium ring-1 ring-inset', PILL_T[t])}>
      <span className={cn('size-1.5 rounded-full', DOT[t])} aria-hidden />
      {label}
    </span>
  );
}

/** Kartu statistik: judul, ikon + angka besar + delta, keterangan + grafik mini. */
export function StatTile({ title, icon, tone, value, suffix, delta, deltaTone, caption, chart, to }) {
  return (
    <Panel className="flex flex-col">
      <div className="flex items-center justify-between gap-3">
        <h3 className="truncate text-[13px] font-semibold text-ink sm:text-[14px]">{title}</h3>
        {to && <Button variant="secondary" size="sm" to={to}>Detail</Button>}
      </div>
      <div className="mt-3 flex items-center gap-3 sm:mt-4">
        <IconBox icon={icon} tone={tone} />
        <p className="flex items-baseline gap-1 text-[22px] font-semibold leading-none tracking-[-0.02em] tabular-nums text-ink sm:text-[30px]">
          {value}{suffix && <span className="text-sm font-medium text-muted">{suffix}</span>}
        </p>
        <DeltaPill tone={deltaTone}>{delta}</DeltaPill>
      </div>
      <div className="mt-3 flex min-h-[40px] items-end gap-4 sm:mt-4">
        {chart && <div className="w-[46%] shrink-0">{chart}</div>}
        {caption && <p className="min-w-0 flex-1 text-xs leading-relaxed text-muted">{caption}</p>}
      </div>
    </Panel>
  );
}

export function Sparkline({ values, color = 'var(--brand)' }) {
  const w = 120, h = 36, max = Math.max(1, ...values), min = Math.min(...values);
  const xy = values.map((v, i) => [(i / (values.length - 1)) * w, h - 4 - ((v - min) / (max - min || 1)) * (h - 8)]);
  let d = `M${xy[0][0]},${xy[0][1]}`;
  for (let i = 1; i < xy.length; i++) { const cx = (xy[i - 1][0] + xy[i][0]) / 2; d += ` C${cx},${xy[i - 1][1]} ${cx},${xy[i][1]} ${xy[i][0]},${xy[i][1]}`; }
  return <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="block h-9 w-full overflow-visible" aria-hidden><path d={d} fill="none" style={{ stroke: color }} strokeWidth="2.25" strokeLinecap="round" vectorEffect="non-scaling-stroke" /></svg>;
}

export function MiniBars({ values }) {
  const max = Math.max(1, ...values);
  return (
    <div className="flex h-9 items-end gap-[3px]" aria-hidden>
      {values.map((v, i) => <span key={i} className={cn('min-w-[3px] flex-1 rounded-sm', i === values.length - 1 ? 'bg-primary' : 'bg-primary/60')} style={{ height: `${Math.max(8, (v / max) * 100)}%` }} />)}
    </div>
  );
}

export function MeterBars({ value, max, bars = 16 }) {
  const on = Math.round((Math.min(value, max) / max) * bars);
  return <div className="flex h-9 gap-[3px]" aria-hidden>{Array.from({ length: bars }, (_, i) => <span key={i} className={cn('flex-1 rounded-sm', i < on ? 'bg-accent' : 'bg-accent/20')} />)}</div>;
}

export function ThinProgress({ value, max = 100 }) {
  return <div className="h-2.5 w-full overflow-hidden rounded-full bg-primary-soft"><span className="block h-full rounded-full bg-primary" style={{ width: `${(value / max) * 100}%` }} /></div>;
}

/** Grafik batang kelompok sederhana (SVG + flex), dengan label sumbu X. */
export function BarChart({ data, series, height = 220 }) {
  const max = Math.max(1, ...data.flatMap((d) => series.map((s) => d[s.key])));
  return (
    <div>
      <div className="flex items-end gap-1.5 sm:gap-2.5" style={{ height }}>
        {data.map((d) => (
          <div key={d.label} className="group relative flex h-full flex-1 items-end justify-center gap-[3px]" title={`${d.label}: ${series.map((s) => `${s.label} ${d[s.key].toLocaleString('id-ID')}`).join(' · ')}`}>
            {series.map((s) => <span key={s.key} className="w-full max-w-3.5 rounded-t-[4px] transition-opacity group-hover:opacity-80" style={{ height: `${(d[s.key] / max) * 100}%`, background: s.color }} />)}
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-1.5 sm:gap-2.5">{data.map((d, i) => <span key={d.label} className={cn('flex-1 text-center text-[10px] tabular-nums text-muted', i % 2 && 'max-sm:invisible')}>{d.label}</span>)}</div>
    </div>
  );
}

export function Legend({ items }) {
  return <div className="flex flex-wrap items-center gap-3 text-xs text-muted">{items.map((i) => <span key={i.label} className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full" style={{ background: i.color }} />{i.label}</span>)}</div>;
}

export function SearchInput({ value, onChange, placeholder = 'Cari…' }) {
  return (
    <label className={cn('flex h-10 min-w-0 items-center gap-2 rounded-xl bg-surface px-3 sm:w-64', ring, 'focus-within:ring-primary/40')}>
      <Icon name="search" size={16} className="shrink-0 text-muted" />
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted" />
    </label>
  );
}

/** Kontrol tersegmentasi (tab filter). */
export function Segmented({ options, value, onChange }) {
  return (
    <div className="inline-flex rounded-xl bg-surface-2 p-1">
      {options.map(([v, label, n]) => (
        <button key={v} type="button" onClick={() => onChange(v)} className={cn('flex h-8 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg px-3 text-[13px] font-medium transition-colors', value === v ? cn('bg-surface text-ink', ring) : 'text-muted hover:text-ink')}>
          {label}{n != null && <span className="tabular-nums text-muted">{n}</span>}
        </button>
      ))}
    </div>
  );
}

/** Tabel admin: header kecil uppercase di latar abu, baris bergaris tipis. */
export function Table({ head, children, empty }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead>
          <tr>{head.map(([h, align]) => <th key={h} className={cn('border-b border-line bg-surface-2 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-muted first:pl-5 last:pr-5', align === 'right' && 'text-right')}>{h}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-line [&_td]:px-4 [&_td]:py-3.5 [&_td:first-child]:pl-5 [&_td:last-child]:pr-5">
          {children}
        </tbody>
      </table>
      {empty}
    </div>
  );
}

export function Empty({ title, text }) {
  return (
    <div className="grid place-items-center px-6 py-14 text-center">
      <IconBox icon="inbox" />
      <p className="mt-3 text-sm font-semibold text-ink">{title}</p>
      {text && <p className="mt-1 text-xs text-muted">{text}</p>}
    </div>
  );
}

export function Pagination({ page, pages, total, onPage }) {
  return (
    <div className="flex items-center justify-between gap-3 border-t border-line px-5 py-3 text-xs text-muted">
      <span>Total <b className="font-semibold text-ink">{total}</b> data</span>
      <div className="flex items-center gap-1">
        <IconButton icon="chevronLeft" label="Sebelumnya" disabled={page <= 1} onClick={() => onPage(page - 1)} className="size-8 disabled:opacity-40" />
        <span className="px-2 tabular-nums">{page} / {pages}</span>
        <IconButton icon="chevronRight" label="Berikutnya" disabled={page >= pages} onClick={() => onPage(page + 1)} className="size-8 disabled:opacity-40" />
      </div>
    </div>
  );
}

export function Field({ label, hint, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[13px] font-medium text-ink">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-muted">{hint}</span>}
    </label>
  );
}
export const inputCls = cn('h-10 w-full rounded-xl bg-surface px-3 text-sm outline-none', ring, 'focus:ring-primary/45');

export function Avatar({ name, src, size = 32 }) {
  const ini = name.replace(/[^A-Za-z ]/g, '').split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
  return src
    ? <img src={src} alt="" className="shrink-0 rounded-full object-cover object-top" style={{ width: size, height: size }} />
    : <span className="grid shrink-0 place-items-center rounded-full bg-primary-soft text-[11px] font-semibold text-primary" style={{ width: size, height: size }}>{ini}</span>;
}

/** Notifikasi kecil di pojok bawah (simulasi aksi simpan/hapus). */
export function Toast({ text }) {
  if (!text) return null;
  return (
    <div role="status" className="fixed bottom-5 left-1/2 z-[70] flex -translate-x-1/2 items-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm text-white">
      <Icon name="check" size={16} className="text-accent" /> {text}
    </div>
  );
}
