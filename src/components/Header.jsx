import { useEffect, useId, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import Icon from './Icon';
import SmartLink from './SmartLink';
import { contact, isExternal, LOGO, menu, waLink } from '../data/site';

export function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
  const toggle = () => {
    const next = !dark;
    document.documentElement.classList.toggle('dark', next);
    try { localStorage.theme = next ? 'dark' : 'light'; } catch { /* abaikan */ }
    setDark(next);
  };
  return [dark, toggle];
}

/** Identitas lembaga: logo + garis pemisah + nama. Dipakai di header dan footer. */
export function Brand({ className = '', inverted = false }) {
  return (
    <Link to="/" className={`group flex items-center gap-3 sm:gap-4 ${className}`} aria-label="Beranda Kemenag Kabupaten Lampung Selatan">
      <img src={LOGO} alt="Logo Kementerian Agama" className="size-10 shrink-0 object-contain sm:size-12" />
            <span className="min-w-0 leading-none">
        <span className={`block text-[11px] font-semibold sm:text-xs ${inverted ? 'text-accent' : 'text-primary'}`}>Kementerian Agama</span>
        <span className={`mt-1 block text-[15px] font-bold leading-tight tracking-tight sm:text-[1.1rem] ${inverted ? 'text-white' : 'text-ink'}`}>
          Kabupaten Lampung Selatan
        </span>
      </span>
    </Link>
  );
}

export function SearchBox({ className = '', onDone }) {
  const navigate = useNavigate();
  const id = useId();
  const [q, setQ] = useState('');
  return (
    <form
      role="search"
      className={`relative ${className}`}
      onSubmit={(e) => {
        e.preventDefault();
        if (!q.trim()) return;
        navigate(`/cari?q=${encodeURIComponent(q.trim())}`);
        onDone?.();
      }}
    >
      <label htmlFor={id} className="sr-only">Cari informasi</label>
      <input
        id={id}
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Cari layanan, berita, dokumen…"
        className="h-11 w-full rounded-full border border-line-strong bg-surface pl-11 pr-4 text-sm text-ink placeholder:text-muted transition focus:border-primary focus:outline-none"
      />
      <Icon name="search" size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
    </form>
  );
}

/* Panel dropdown desktop: daftar tautan datar berbingkai, ringkasan menu di bawah. */
function DropPanel({ item, onClose }) {
  const cols = item.children.length > 5 ? 2 : 1;
  return (
    <div className="absolute left-0 top-full z-40 pt-1" style={{ width: cols === 2 ? 520 : 300 }}>
      <div className="dropdown-in overflow-hidden rounded-xl border border-line bg-surface shadow-[0_24px_48px_-20px_color-mix(in_srgb,var(--brand)_30%,transparent),0_4px_12px_-4px_rgba(14,26,47,.08)]">
        <div className="grid gap-0.5 p-2" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
          {item.children.map((c) => (
            <SmartLink key={c.href} href={c.href} onClick={onClose} className="group/link flex items-center gap-3 rounded-lg px-3 py-2.5 transition hover:bg-primary-soft">
              <Icon name={c.icon || 'chevronRight'} size={17} className="shrink-0 text-primary" />
              <span className="flex-1 text-sm font-medium text-ink-2 group-hover/link:text-primary">{c.label}</span>
              {isExternal(c.href) && <Icon name="arrowUpRight" size={13} className="text-muted" />}
            </SmartLink>
          ))}
        </div>
        <SmartLink href={item.feature.href} onClick={onClose} className="flex items-center justify-between gap-3 border-t border-line bg-surface-2 px-5 py-3 text-xs text-muted hover:text-primary">
          <span className="line-clamp-1">{item.feature.text}</span>
          <span className="flex shrink-0 items-center gap-1 font-semibold text-primary">{item.feature.cta}<Icon name="arrowRight" size={13} /></span>
        </SmartLink>
      </div>
    </div>
  );
}

function DesktopNav() {
  const [open, setOpen] = useState(null);
  const ref = useRef(null);
  const hoverAt = useRef(0);
  const closeTimer = useRef(0);
  const { pathname } = useLocation();
  useEffect(() => () => clearTimeout(closeTimer.current), []);
  useEffect(() => { setOpen(null); }, [pathname]);
  useEffect(() => {
    const onDoc = (e) => ref.current && !ref.current.contains(e.target) && setOpen(null);
    const onKey = (e) => e.key === 'Escape' && setOpen(null);
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDoc); document.removeEventListener('keydown', onKey); };
  }, []);
  const activeTop = (item) => item.children?.some((c) => !isExternal(c.href) && c.href !== '/' && pathname.startsWith(c.href.split('#')[0]));
  const base = 'relative flex h-[72px] items-center gap-1 px-3 text-[15px] font-medium transition after:absolute after:inset-x-3 after:bottom-0 after:h-[3px] after:rounded-t after:transition';
  return (
    <ul ref={ref} className="hidden items-center xl:flex">
      {menu.map((item, i) =>
        item.children?.length ? (
          <li
            key={item.label}
            className="relative"
            onMouseEnter={() => { clearTimeout(closeTimer.current); hoverAt.current = Date.now(); setOpen(i); }}
            onMouseLeave={() => { closeTimer.current = setTimeout(() => setOpen(null), 220); }}
          >
            <button
              type="button"
              aria-expanded={open === i}
              onClick={() => setOpen(open === i && Date.now() - hoverAt.current > 400 ? null : i)}
              className={`${base} ${open === i || activeTop(item) ? 'text-white after:bg-white' : 'text-white/80 after:bg-transparent hover:text-white'}`}
            >
              {item.label}
              <Icon name="chevronDown" size={15} className={`transition ${open === i ? 'rotate-180' : ''}`} />
            </button>
            {open === i && <DropPanel item={item} onClose={() => setOpen(null)} />}
          </li>
        ) : (
          <li key={item.label}>
            <NavLink to={item.href} end className={({ isActive }) => `${base} ${isActive ? 'text-white after:bg-white' : 'text-white/80 after:bg-transparent hover:text-white'}`}>
              {item.label}
            </NavLink>
          </li>
        ),
      )}
    </ul>
  );
}

function MobileItem({ item, onClose }) {
  const [open, setOpen] = useState(false);
  if (!item.children?.length) {
    return <SmartLink href={item.href} onClick={onClose} className="flex min-h-11 items-center rounded-xl px-3 text-sm font-medium text-ink hover:bg-surface-2">{item.label}</SmartLink>;
  }
  return (
    <div>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex min-h-11 w-full items-center justify-between rounded-xl px-3 text-left text-sm font-medium text-ink hover:bg-surface-2">
        {item.label}
        <Icon name="chevronDown" size={16} className={`text-muted transition ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="mb-1 ml-3 border-l border-line pl-1">
          {item.children.map((c) => (
            <SmartLink key={c.href} href={c.href} onClick={onClose} className="flex min-h-11 items-center gap-2.5 rounded-xl px-3 text-sm text-ink-2 hover:bg-surface-2">
              <Icon name={c.icon || 'chevronRight'} size={16} className="text-primary" />{c.label}
            </SmartLink>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Header() {
  const [drawer, setDrawer] = useState(false);
  const [dark, toggleTheme] = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setDrawer(false); }, [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 120);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => { document.body.style.overflow = drawer ? 'hidden' : ''; }, [drawer]);

  return (
    <>
      {/* Strip informasi: biru tua, teks kecil */}
      <div className="topbar hidden border-b border-primary/10 bg-tint text-xs text-navy/80 md:block dark:bg-surface-2 dark:text-ink-2">
        <div className="flex h-9 w-full items-center justify-between gap-6 whitespace-nowrap px-6 lg:px-10 2xl:px-16">
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5"><Icon name="clock" size={13} />{contact.hours}</span>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-primary"><Icon name="whatsapp" size={13} />{contact.phone}</a>
            <span className="hidden items-center gap-1.5 lg:flex"><Icon name="pin" size={13} />Kalianda, Lampung Selatan</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/lacak" className="flex items-center gap-1.5 hover:text-primary"><Icon name="ticket" size={13} />Cek Status</Link>
            <Link to="/ppid" className="hidden items-center gap-1.5 hover:text-primary lg:flex"><Icon name="file" size={13} />PPID</Link>
            <Link to="/admin/login" className="flex h-6 items-center gap-1.5 rounded-full bg-primary px-2.5 font-semibold text-white hover:bg-primary-bright"><Icon name="lock" size={12} />Masuk Admin</Link>
          </div>
        </div>
      </div>

      {/* Header utama: satu baris putih, logo + menu + aksi */}
      <header className={`sticky top-0 z-30 bg-nav text-white transition-shadow dark:bg-nav ${scrolled ? 'shadow-[0_10px_30px_-14px_color-mix(in_srgb,var(--navy)_55%,transparent)]' : ''}`}>
        <div className="flex h-16 w-full items-center gap-3 px-4 sm:px-6 lg:h-[72px] lg:px-10 2xl:px-16">
          <Brand inverted className="mr-auto min-w-0 xl:mr-6" />
          <nav aria-label="Menu utama" className="mr-auto hidden xl:block"><DesktopNav /></nav>
          <div className="flex items-center gap-2">
            <Link to="/cari" aria-label="Cari" className="grid size-10 place-items-center rounded-full text-white/85 hover:bg-white/10 hover:text-white"><Icon name="search" size={19} /></Link>
            <button type="button" onClick={toggleTheme} aria-label={dark ? 'Mode terang' : 'Mode gelap'} className="grid size-10 place-items-center rounded-full text-white/85 hover:bg-white/10 hover:text-white">
              <Icon name={dark ? 'sun' : 'moon'} size={18} />
            </button>
            <Link to="/pengaduan" className="hidden h-10 items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-primary transition hover:bg-accent hover:text-on-accent sm:flex">
              <Icon name="inbox" size={16} /> Pengaduan
            </Link>
            <button type="button" onClick={() => setDrawer(true)} aria-label="Buka menu" className="grid size-10 place-items-center rounded-full text-white ring-1 ring-inset ring-white/30 xl:hidden">
              <Icon name="menu" size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Drawer HP */}
      {drawer && (
        <div className="fixed inset-0 z-50 xl:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <button type="button" aria-label="Tutup menu" className="absolute inset-0 bg-black/50" onClick={() => setDrawer(false)} />
          <div className="drawer-left absolute inset-y-0 left-0 flex w-[min(340px,86vw)] flex-col bg-surface pb-[env(safe-area-inset-bottom)] shadow-[24px_0_48px_-24px_color-mix(in_srgb,var(--brand)_35%,transparent)]">
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <span className="flex items-center gap-2 text-sm font-semibold"><img src={LOGO} alt="" className="size-7" />Menu</span>
              <button type="button" onClick={() => setDrawer(false)} aria-label="Tutup" className="grid size-11 place-items-center rounded-full hover:bg-surface-2"><Icon name="close" size={20} /></button>
            </div>
            <div className="p-4"><SearchBox onDone={() => setDrawer(false)} /></div>
            <div className="flex-1 overflow-y-auto px-3 pb-6">
              {menu.map((m) => <MobileItem key={m.label} item={m} onClose={() => setDrawer(false)} />)}
            </div>
            <div className="grid gap-2 border-t border-line p-4">
              <Link to="/pengaduan" className="flex h-11 items-center justify-center gap-2 rounded-full bg-accent text-sm font-semibold text-on-accent"><Icon name="inbox" size={16} />Buat Pengaduan</Link>
              <Link to="/admin/login" className="flex h-11 items-center justify-center gap-2 rounded-full border border-line-strong text-sm font-semibold text-primary"><Icon name="lock" size={15} />Masuk Admin</Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
