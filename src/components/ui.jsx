import { useEffect, useId, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import Icon from './Icon';
import { agenda, announcements, formatDate, formatNumber, MONTH_SHORT, news, services } from '../data/site';

export const Container = ({ className = '', children, ...props }) => (
  <div className={`w-full px-4 sm:px-6 lg:px-10 2xl:px-16 ${className}`} {...props}>{children}</div>
);

/**
 * Ornamen pola geometris Islami. tone: 'light' (biru tipis di latar terang) | 'dark' (putih tipis di latar biru) | 'gold'
 * corner: 'tl' | 'tr' | 'bl' | 'br' | 'full'
 */
const TONES = { light: 'text-primary opacity-[.07]', dark: 'text-white opacity-[.08]', gold: 'text-accent opacity-[.16]' };
const CORNERS = {
  full: 'inset-0',
  tl: 'left-0 top-0 h-[min(560px,100%)] w-[min(640px,70%)] corner-tl',
  tr: 'right-0 top-0 h-[min(560px,100%)] w-[min(640px,70%)] corner-tr',
  bl: 'bottom-0 left-0 h-[min(560px,100%)] w-[min(640px,70%)] corner-bl',
  br: 'bottom-0 right-0 h-[min(560px,100%)] w-[min(640px,70%)] corner-br',
};
export function Pattern({ tone = 'light', corner = 'full', size = 140, className = '' }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute ${CORNERS[corner]} ${className}`}>
      <div className={`pattern-k absolute inset-0 ${TONES[tone]}`} style={{ '--pattern-size': `${size}px` }} />
    </div>
  );
}

/** Judul bagian: judul + garis kuning pendek di bawahnya, tanpa label kecil di atas judul. */
export function SectionHead({ title, action, description }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between" data-reveal>
      <div className="max-w-2xl">
        <h2 className="text-2xl font-medium tracking-[-0.03em] text-ink sm:text-[2.5rem] sm:leading-[1.1]">{title}</h2>
        {description && <p className="mt-1.5 text-sm text-muted sm:text-base">{description}</p>}
      </div>
      {action}
    </div>
  );
}

export function PillLink({ to, children, variant = 'ghost' }) {
  const styles = {
    ghost: 'text-primary hover:bg-primary-soft',
    solid: 'bg-primary text-on-primary hover:bg-primary-ink',
    accent: 'bg-accent text-on-accent hover:brightness-105',
  };
  return (
    <Link to={to} className={`btn-shine inline-flex h-10 w-fit shrink-0 items-center gap-1.5 rounded-full px-3.5 text-sm font-semibold transition ${styles[variant]}`}>
      {children}
      <Icon name="arrowRight" size={16} />
    </Link>
  );
}

/** Label kecil untuk isi yang masih contoh (menunggu data resmi). */
export function ContohBadge({ className = '' }) {
  return <span title="Isi contoh: menunggu data resmi dari kantor" className={`inline-flex items-center gap-1 rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary ${className}`}>Contoh</span>;
}

/** Judul halaman dalam: pita biru tipis + latar terang, remah roti, judul besar. */
export function PageHero({ title, crumbs = [], subtitle, children }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary-soft to-bg">
      <Pattern tone="light" corner="tr" size={120} />
      <Container className="relative py-7 sm:py-12">
        <nav aria-label="Remah roti" className="flex flex-wrap items-center gap-1.5 text-xs text-muted">
          <Link to="/" className="flex items-center gap-1 hover:text-primary"><Icon name="home" size={14} />Beranda</Link>
          {crumbs.map(([t, to]) => (
            <span key={t} className="flex items-center gap-1.5">
              <Icon name="chevronRight" size={12} />
              {to ? <Link to={to} className="hover:text-primary">{t}</Link> : <span className="font-semibold text-primary">{t}</span>}
            </span>
          ))}
        </nav>
        <h1 className="reveal mt-4 max-w-4xl text-[1.9rem] font-medium leading-[1.08] tracking-[-0.03em] text-ink sm:mt-6 sm:text-[3.4rem]">{title}</h1>
        {subtitle && <p className="mt-3 max-w-2xl text-sm text-ink-2 sm:text-base">{subtitle}</p>}
        {children}
      </Container>
    </section>
  );
}

export function NewsCard({ item, variant = 'grid', base = '/berita', label = 'Berita' }) {
  const to = `${base}/${item.slug}`;
  if (variant === 'row') {
    return (
      <Link to={to} className="group flex gap-4">
        <div className="aspect-[4/3] w-24 shrink-0 overflow-hidden rounded-[var(--radius-tile)] bg-surface-3 sm:w-28">
          {item.thumb ? <img src={item.thumb} alt="" loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-105" /> : <span className="grid size-full place-items-center text-primary"><Icon name="edit" /></span>}
        </div>
        <div className="min-w-0">
          <p className="text-xs text-muted">{formatDate(item.date)}</p>
          <h3 className="mt-1 line-clamp-3 text-sm font-semibold leading-snug text-ink transition group-hover:text-primary">{item.title}</h3>
        </div>
      </Link>
    );
  }
  return (
    <Link to={to} className="card-modern group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface">
      <div className="relative aspect-[16/10] shrink-0 overflow-hidden bg-surface-3">
        {item.thumb && <img src={item.thumb} alt="" loading="lazy" className="size-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(.2,.7,.1,1)] group-hover:scale-110" />}
        <span className="absolute left-0 top-3 rounded-r-md bg-primary px-3 py-1 text-[11px] font-semibold text-on-primary">{item.category || label}</span>
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="line-clamp-2 min-h-[2.75em] text-base font-semibold leading-snug text-ink transition group-hover:text-primary">{item.title}</h3>
        {item.excerpt && <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{item.excerpt}</p>}
        <div className="mt-auto flex items-center justify-between border-t border-line pt-4 text-xs text-muted">
          <span className="flex items-center gap-3">
            <span className="flex items-center gap-1"><Icon name="calendar" size={13} />{formatDate(item.date)}</span>
            {item.views != null && <span className="flex items-center gap-1"><Icon name="eye" size={13} />{formatNumber(item.views)}</span>}
          </span>
          <span className="flex items-center gap-1 font-semibold text-primary">Baca <Icon name="arrowRight" size={14} /></span>
        </div>
      </div>
    </Link>
  );
}

/** Satu baris agenda: tanggal bertumpuk + judul + waktu & tempat. */
export function AgendaItem({ item, compact = false }) {
  const [, m, d] = item.date.split('-');
  return (
    <div className={`group flex gap-4 rounded-[var(--radius-tile)] transition hover:bg-surface-2 ${compact ? 'p-2' : 'border border-line bg-surface p-4 sm:p-5'}`}>
      <div className={`grid shrink-0 place-items-center rounded-xl bg-primary text-on-primary ${compact ? 'size-14' : 'size-16'}`}>
        <span className="text-center leading-none">
          <span className={`block font-bold ${compact ? 'text-xl' : 'text-2xl'}`}>{Number(d)}</span>
          <span className="mt-1 block text-[10px] font-semibold uppercase tracking-wider text-accent">{MONTH_SHORT[Number(m) - 1]}</span>
        </span>
      </div>
      <div className="min-w-0">
        {!compact && <span className="mb-1 inline-flex items-center gap-2"><span className="rounded-full bg-primary-soft px-2.5 py-0.5 text-[11px] font-semibold text-primary">{item.type}</span>{item.contoh && <ContohBadge />}</span>}
        <p className={`font-semibold leading-snug text-ink ${compact ? 'line-clamp-2 text-sm' : 'text-base'}`}>{item.title}</p>
        <p className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-xs text-muted">
          <span className="flex items-center gap-1"><Icon name="clock" size={12} />{item.time}</span>
          {!compact && <span className="flex items-center gap-1"><Icon name="pin" size={12} />{item.place}</span>}
        </p>
      </div>
    </div>
  );
}

export function EmptyState({ icon = 'inbox', title, children }) {
  return (
    <div className="grid place-items-center rounded-[var(--radius-card)] border border-dashed border-line-strong bg-surface px-6 py-12 text-center">
      <span className="grid size-12 place-items-center rounded-full bg-surface-2 text-muted"><Icon name={icon} size={22} /></span>
      <p className="mt-4 font-semibold text-ink">{title}</p>
      {children && <div className="mt-1 max-w-sm text-sm text-muted">{children}</div>}
    </div>
  );
}

export function Pagination({ page, total, onChange }) {
  if (total <= 1) return null;
  const nums = Array.from({ length: total }, (_, i) => i + 1).filter((n) => n === 1 || n === total || Math.abs(n - page) <= 1);
  const btn = 'grid h-10 min-w-10 place-items-center rounded-full px-3 text-sm transition';
  return (
    <nav aria-label="Halaman" className="mt-10 flex items-center justify-center gap-1.5">
      <button type="button" disabled={page === 1} onClick={() => onChange(page - 1)} aria-label="Sebelumnya" className={`${btn} border border-line-strong disabled:opacity-40`}><Icon name="chevronLeft" size={16} /></button>
      {nums.map((n, i) => (
        <span key={n} className="flex items-center gap-1.5">
          {i > 0 && n - nums[i - 1] > 1 && <span className="px-1 text-muted">…</span>}
          <button type="button" onClick={() => onChange(n)} aria-current={n === page ? 'page' : undefined} className={`${btn} ${n === page ? 'bg-primary text-on-primary' : 'border border-line-strong text-ink hover:border-primary'}`}>{n}</button>
        </span>
      ))}
      <button type="button" disabled={page === total} onClick={() => onChange(page + 1)} aria-label="Berikutnya" className={`${btn} border border-line-strong disabled:opacity-40`}><Icon name="chevronRight" size={16} /></button>
    </nav>
  );
}

/* ---------- Widget sidebar ---------- */
export function Widget({ title, icon, action, children }) {
  return (
    <section className="rounded-[var(--radius-card)] border border-line bg-surface p-4 sm:p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-[.12em] text-ink">
          <span className="grid size-8 place-items-center rounded-full bg-primary-soft text-primary"><Icon name={icon} size={16} /></span>
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  );
}

const smallLink = (to) => <Link to={to} className="text-xs font-semibold text-primary hover:underline">Semua</Link>;

export function Sidebar({ exclude }) {
  const headline = news.filter((n) => n.slug !== exclude).slice(0, 4);
  return (
    <aside className="grid content-start gap-5">
      <Widget title="Berita Lain" icon="newspaper" action={smallLink('/berita')}>
        <div className="grid gap-4">{headline.map((n) => <NewsCard key={n.slug} item={n} variant="row" />)}</div>
      </Widget>
      <Widget title="Pengumuman" icon="bell" action={smallLink('/pengumuman')}>
        <ul className="grid gap-1">
          {announcements.slice(0, 4).map((a) => (
            <li key={a.slug}><Link to="/pengumuman" className="block rounded-xl p-2 text-sm font-medium leading-snug text-ink-2 hover:bg-surface-2 hover:text-primary">{a.title}<span className="mt-0.5 block text-xs font-normal text-muted">{formatDate(a.date)}</span></Link></li>
          ))}
        </ul>
      </Widget>
      <Widget title="Agenda" icon="calendar" action={smallLink('/agenda')}>
        <div className="grid gap-2">{agenda.slice(0, 3).map((a) => <AgendaItem key={a.title} item={a} compact />)}</div>
      </Widget>
      <div className="relative overflow-hidden rounded-[var(--radius-card)] bg-gradient-to-br from-primary to-nav-deep p-5 text-white">
        <Pattern tone="dark" size={110} />
        <div className="relative">
          <Icon name="inbox" size={26} className="text-accent" />
          <p className="mt-3 text-lg font-bold leading-snug">Ada keluhan pelayanan?</p>
          <p className="mt-1 text-sm text-white/75">Sampaikan pengaduan, setiap laporan mendapat nomor tiket.</p>
          <Link to="/pengaduan" className="mt-4 inline-flex h-10 items-center gap-2 rounded-full bg-accent px-4 text-sm font-semibold text-on-accent">Buat pengaduan <Icon name="arrowRight" size={15} /></Link>
        </div>
      </div>
    </aside>
  );
}

/* ---------- Formulir ---------- */
export const inputCls = 'h-12 w-full rounded-xl border border-line-strong bg-surface px-4 text-sm text-ink placeholder:text-muted transition focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/10 aria-[invalid=true]:border-danger';
export function Field({ label, hint, error, required, children, className = '' }) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-ink">{label}{required && <span className="text-danger"> *</span>}</label>
      {typeof children === 'function' ? children(id) : children}
      {error ? <p className="mt-1.5 text-xs font-medium text-danger">{error}</p> : hint && <p className="mt-1.5 text-xs text-muted">{hint}</p>}
    </div>
  );
}

/** Kotak informasi berwarna. */
export function Notice({ tone = 'info', icon = 'info', title, children, className = '' }) {
  const t = { info: 'border-primary/20 bg-primary-soft text-ink-2', warn: 'border-accent/40 bg-accent-soft text-ink-2', success: 'border-success/30 bg-success/10 text-ink-2' }[tone];
  const ic = { info: 'text-primary', warn: 'text-[#9A7400] dark:text-[#FFC928]', success: 'text-success' }[tone];
  return (
    <div className={`flex gap-3 rounded-[var(--radius-tile)] border p-4 text-sm ${t} ${className}`}>
      <Icon name={icon} size={20} className={`mt-0.5 shrink-0 ${ic}`} />
      <div>{title && <p className="font-semibold text-ink">{title}</p>}<div className={title ? 'mt-0.5' : ''}>{children}</div></div>
    </div>
  );
}

/** Akordeon (FAQ, persyaratan). */
export function Accordion({ items, defaultOpen = 0 }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="grid gap-2.5">
      {items.map(([q, body], i) => (
        <div key={q} className={`overflow-hidden rounded-[12px] border transition-colors ${open === i ? 'border-primary/30 bg-primary-soft/40' : 'border-line bg-surface'}`}>
          <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 p-4 text-left sm:p-5">
            <span className="font-semibold text-ink">{q}</span>
            <span className={`grid size-8 shrink-0 place-items-center rounded-full transition ${open === i ? 'rotate-45 bg-primary-bright text-white' : 'bg-surface-2 text-ink'}`}><Icon name="plus" size={16} /></span>
          </button>
          {open === i && (
            <div className="reveal border-t border-line px-4 pb-5 pt-4 text-sm leading-relaxed text-ink-2 sm:px-5">
              {Array.isArray(body) ? <ol className="grid list-decimal gap-1.5 pl-5">{body.map((b) => <li key={b}>{b}</li>)}</ol> : body}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

/** Kartu layanan untuk daftar. */
export function ServiceCard({ s }) {
  return (
    <Link to={s.href || `/layanan/${s.slug}`} className="card-modern group flex h-full items-start gap-4 rounded-[12px] border border-line bg-surface p-4 transition hover:border-primary hover:bg-primary-soft/40">
      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary transition group-hover:bg-primary group-hover:text-on-primary"><Icon name={s.icon} size={20} /></span>
      <span className="min-w-0 flex-1">
        <span className="block font-semibold leading-snug text-ink group-hover:text-primary">{s.title}</span>
        <span className="mt-1 flex flex-wrap gap-x-3 text-xs text-muted"><span className="flex items-center gap-1"><Icon name="clock" size={12} />{s.time}</span><span>{s.fee}</span></span>
      </span>
      <Icon name="arrowRight" size={16} className="mt-1 shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:text-primary" />
    </Link>
  );
}
export const featuredServices = services.filter((s) => s.href);

/* ---------- Modal video & lightbox foto ---------- */
function useEscape(onClose) {
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', k);
      document.body.style.overflow = '';
    };
  }, [onClose]);
}

/** Tutup modal dengan animasi keluar dulu, baru dilepas dari DOM. */
function useAnimatedClose(onClose) {
  const [closing, setClosing] = useState(false);
  const close = () => { if (closing) return; setClosing(true); setTimeout(onClose, 260); };
  return [closing, close];
}

export function Lightbox({ photos, index, onClose: done }) {
  const [closing, onClose] = useAnimatedClose(done);
  const [i, setI] = useState(index);
  useEscape(onClose);
  useEffect(() => {
    const k = (e) => {
      if (e.key === 'ArrowRight') setI((v) => (v + 1) % photos.length);
      if (e.key === 'ArrowLeft') setI((v) => (v - 1 + photos.length) % photos.length);
    };
    document.addEventListener('keydown', k);
    return () => document.removeEventListener('keydown', k);
  }, [photos.length]);
  const p = photos[i];
  const nav = 'absolute top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20';
  return createPortal(
    <div className={`modal-backdrop fixed inset-0 z-50 grid place-items-center bg-black/90 p-4 backdrop-blur-sm ${closing ? 'is-closing' : ''}`} role="dialog" aria-modal="true" aria-label="Foto" onClick={onClose}>
      <button type="button" onClick={onClose} aria-label="Tutup" className="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"><Icon name="close" /></button>
      <figure className="modal-panel max-w-5xl" onClick={(e) => e.stopPropagation()}>
        <img src={p.src} alt={p.caption} className="max-h-[78vh] rounded-[var(--radius-tile)] object-contain" />
        <figcaption className="mt-3 text-center text-sm text-white/80">{p.caption} · {i + 1}/{photos.length}</figcaption>
      </figure>
      {photos.length > 1 && (
        <>
          <button type="button" aria-label="Sebelumnya" className={`${nav} left-3`} onClick={(e) => { e.stopPropagation(); setI((i - 1 + photos.length) % photos.length); }}><Icon name="chevronLeft" /></button>
          <button type="button" aria-label="Berikutnya" className={`${nav} right-3`} onClick={(e) => { e.stopPropagation(); setI((i + 1) % photos.length); }}><Icon name="chevronRight" /></button>
        </>
      )}
    </div>,
    document.body,
  );
}
