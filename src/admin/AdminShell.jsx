import { Suspense, useEffect, useState } from 'react';
import { Link, Navigate, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import Icon from '../components/Icon';
import { LOGO } from '../data/site';
import { useCollection } from '../lib/store';
import { Avatar, cn, focus, IconButton, ring } from './ui';
import { PageSkeleton, PageTransition } from './Skeleton';
import { useTheme } from '../components/Header';

export const ADMIN_NAV = [
  { to: '/admin', label: 'Dashboard', icon: 'grid', group: 'Utama', end: true },
  { to: '/admin/berita', label: 'Berita', icon: 'newspaper', group: 'Konten' },
  { to: '/admin/artikel', label: 'Artikel', icon: 'edit', group: 'Konten' },
  { to: '/admin/pengumuman', label: 'Pengumuman', icon: 'bell', group: 'Konten' },
  { to: '/admin/agenda', label: 'Agenda', icon: 'calendar', group: 'Konten' },
  { to: '/admin/dokumen', label: 'Dokumen', icon: 'folder', group: 'Konten' },
  { to: '/admin/galeri', label: 'Galeri', icon: 'image', group: 'Konten' },
  { to: '/admin/layanan', label: 'Standar layanan', icon: 'badge', group: 'Layanan & Partisipasi' },
  { to: '/admin/pengaduan', label: 'Pengaduan', icon: 'inbox', group: 'Layanan & Partisipasi', badge: 'pengaduan' },
  { to: '/admin/surat', label: 'Surat masuk', icon: 'mail', group: 'Layanan & Partisipasi', badge: 'surat' },
  { to: '/admin/ppid', label: 'Permohonan PPID', icon: 'file', group: 'Layanan & Partisipasi', badge: 'ppid' },
  { to: '/admin/pesan', label: 'Pesan masuk', icon: 'send', group: 'Layanan & Partisipasi', badge: 'pesan' },
  { to: '/admin/ikm', label: 'Survei kepuasan', icon: 'star', group: 'Layanan & Partisipasi' },
  { to: '/admin/keamanan', label: 'Keamanan', icon: 'lock', group: 'Sistem' },
  { to: '/admin/cadangan', label: 'Cadangan data', icon: 'database', group: 'Sistem' },
  { to: '/admin/pengguna', label: 'Pengguna', icon: 'user', group: 'Sistem' },
  { to: '/admin/pengaturan', label: 'Pengaturan', icon: 'settings', group: 'Sistem' },
];
const GROUPS = [...new Set(ADMIN_NAV.map((i) => i.group))];
const KEY = 'kemenag-lamsel-admin-session';
const COLLAPSE = 'kemenag-lamsel-admin-collapsed';

export const auth = {
  get: () => { try { return JSON.parse(sessionStorage.getItem(KEY)); } catch { return null; } },
  login: (user) => sessionStorage.setItem(KEY, JSON.stringify(user)),
  logout: () => sessionStorage.removeItem(KEY),
};

/** Jumlah item baru per koleksi layanan, untuk lencana di sidebar. */
function useUnread() {
  const c = { pengaduan: useCollection('pengaduan'), surat: useCollection('surat'), ppid: useCollection('ppid'), pesan: useCollection('pesan') };
  return (k) => (c[k] || []).filter((x) => x.status === 'baru' || x.status === 'diterima').length;
}

function ThemeButton() {
  const [dark, toggle] = useTheme();
  return (
    <button type="button" onClick={toggle} aria-label={dark ? 'Mode terang' : 'Mode gelap'} title={dark ? 'Mode terang' : 'Mode gelap'}
      className={cn('grid size-9 cursor-pointer place-items-center rounded-xl text-white ring-1 ring-inset ring-white/25 hover:bg-white/10', focus)}>
      <Icon name={dark ? 'sun' : 'moon'} size={17} strokeWidth={1.75} />
    </button>
  );
}

function Sidebar({ collapsed, onToggle, onClose }) {
  const unread = useUnread();
  return (
    <div className={cn('flex h-full flex-col rounded-[20px] bg-surface px-3 py-4', ring)}>
      <div className={cn('flex items-center', collapsed ? 'flex-col gap-3' : 'justify-between gap-2 pl-1')}>
        <Link to="/admin" className={cn('flex min-w-0 items-center gap-2.5 rounded-xl', focus)} aria-label="Dashboard admin">
          <img src={LOGO} alt="" className="size-9 shrink-0 object-contain" />
          {!collapsed && (
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-[13px] font-semibold text-ink">Admin Kemenag</span>
              <span className="block truncate text-[11px] text-muted">Lampung Selatan</span>
            </span>
          )}
        </Link>
        {onClose
          ? <IconButton icon="close" label="Tutup menu" onClick={onClose} />
          : <IconButton icon="panel" label={collapsed ? 'Lebarkan sidebar' : 'Ciutkan sidebar'} onClick={onToggle} className="text-muted" />}
      </div>

      <Link to="/admin/berita/baru" onClick={onClose} title={collapsed ? 'Tulis berita' : undefined} className={cn('group mt-5 flex h-10 items-center gap-3 rounded-xl text-sm font-medium text-ink transition-colors hover:bg-surface-2', collapsed ? 'justify-center' : 'px-1.5', focus)}>
        <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-primary text-white transition-colors group-hover:bg-primary-ink"><Icon name="plus" size={16} strokeWidth={2.2} /></span>
        {!collapsed && 'Tulis berita'}
      </Link>

      <nav aria-label="Navigasi admin" className="mt-4 min-h-0 flex-1 overflow-y-auto">
        {GROUPS.map((g, gi) => (
          <div key={g} className={cn(gi > 0 && 'mt-4 border-t border-line pt-4')}>
            {!collapsed && <p className="mb-1.5 px-3 text-[11px] font-medium uppercase tracking-[0.08em] text-muted">{g}</p>}
            <ul className="space-y-0.5">
              {ADMIN_NAV.filter((i) => i.group === g).map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to} end={item.end} onClick={onClose} title={collapsed ? item.label : undefined}
                    className={({ isActive }) => cn('flex h-10 items-center gap-3 rounded-xl text-sm transition-colors', collapsed ? 'justify-center' : 'px-3', isActive ? 'bg-surface-2 font-semibold text-ink' : 'font-medium text-ink-2 hover:bg-surface-2/70 hover:text-ink', focus)}>
                    {({ isActive }) => (
                      <>
                        <span className="relative shrink-0">
                          <Icon name={item.icon} size={18} strokeWidth={1.75} className={isActive ? 'text-primary' : 'text-muted'} />
                          {item.badge && collapsed && unread(item.badge) > 0 && <span className="absolute -right-1 -top-1 size-2 rounded-full bg-primary ring-2 ring-white" />}
                        </span>
                        {!collapsed && <span className="truncate">{item.label}</span>}
                        {item.badge && !collapsed && unread(item.badge) > 0 && <span className="ml-auto grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1.5 text-[11px] font-semibold text-on-accent">{unread(item.badge)}</span>}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <NavLink to="/admin/tentang" onClick={onClose} title={collapsed ? 'Tentang website' : undefined}
        className={({ isActive }) => cn('mt-3 flex h-10 items-center gap-3 rounded-xl text-sm', collapsed ? 'justify-center' : 'px-3', isActive ? 'bg-surface-2 font-semibold text-ink' : 'font-medium text-ink-2 hover:bg-surface-2', focus)}>
        {({ isActive }) => <><Icon name="info" size={18} strokeWidth={1.75} className={isActive ? 'text-primary' : 'text-muted'} />{!collapsed && 'Tentang website'}</>}
      </NavLink>
    </div>
  );
}

function UserMenu({ user }) {
  const [open, setOpen] = useState(false);
  const nav = useNavigate();
  return (
    <div className="relative">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className={cn('flex h-10 cursor-pointer items-center gap-2 rounded-xl pl-1.5 pr-2.5 text-white ring-1 ring-inset ring-white/25 hover:bg-white/10', focus)}>
        <Avatar name={user.name} size={28} />
        <span className="hidden max-w-[150px] truncate text-[13px] font-medium text-white sm:block">{user.name}</span>
        <Icon name="chevronDown" size={15} className="text-white/80" />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} aria-hidden />
          <div className={cn('pop-in absolute right-0 top-12 z-20 w-60 rounded-2xl bg-surface p-1.5 text-ink shadow-[0_16px_40px_-12px_rgba(20,20,20,.28)]', ring)}>
            <div className="border-b border-line px-3 pb-2.5 pt-1.5">
              <p className="truncate text-sm font-semibold text-ink">{user.name}</p>
              <p className="truncate text-xs text-muted">{user.email}</p>
            </div>
            <Link to="/admin/pengaturan" onClick={() => setOpen(false)} className="mt-1 flex h-9 items-center gap-2.5 rounded-lg px-3 text-sm text-ink-2 hover:bg-surface-2"><Icon name="settings" size={16} /> Pengaturan</Link>
            <button type="button" onClick={() => { auth.logout(); nav('/admin/login'); }} className="flex h-9 w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 text-sm text-danger hover:bg-danger/10"><Icon name="logout" size={16} /> Keluar</button>
          </div>
        </>
      )}
    </div>
  );
}

/**
 * Kerangka panel admin: latar abu + jarak 8px, sidebar putih terpisah (bisa diciutkan,
 * tersimpan di localStorage), panel konten putih dengan topbar tipis. HP: sidebar jadi laci.
 */
export default function AdminShell() {
  const { pathname } = useLocation();
  const user = auth.get();
  const [drawer, setDrawer] = useState(false);
  const [collapsed, setCollapsed] = useState(() => localStorage.getItem(COLLAPSE) === '1');
  const unread = useUnread();
  const current = pathname.startsWith('/admin/tentang') ? { to: '/admin/tentang', label: 'Tentang website' } : [...ADMIN_NAV].reverse().find((i) => (i.end ? pathname === i.to : pathname.startsWith(i.to))) || ADMIN_NAV[0];
  const sub = pathname.endsWith('/baru') ? 'Tulis baru' : null;

  useEffect(() => { setDrawer(false); window.scrollTo(0, 0); }, [pathname]);
  useEffect(() => { document.title = `${current.label} · Admin Kemenag Lampung Selatan`; }, [current]);
  useEffect(() => {
    if (!drawer) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && setDrawer(false);
    addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; removeEventListener('keydown', onKey); };
  }, [drawer]);

  if (!user) return <Navigate to="/admin/login" replace state={{ from: pathname }} />;

  const total = ['pengaduan', 'surat', 'ppid', 'pesan'].reduce((n, k) => n + unread(k), 0);
  const toggle = () => setCollapsed((c) => { localStorage.setItem(COLLAPSE, c ? '0' : '1'); return !c; });
  const today = new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <div className="min-h-dvh bg-surface-2 lg:flex lg:gap-2 lg:p-2">
      {/* Penutup celah atas 8px: konten yang digulir tidak terlihat di atas topbar. */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-30 hidden h-2 bg-surface-2 lg:block" aria-hidden />
      <aside className={cn('sticky top-2 z-30 hidden h-[calc(100dvh-16px)] shrink-0 transition-[width] duration-200 lg:block', collapsed ? 'w-[68px]' : 'w-[248px]')}>
        <Sidebar collapsed={collapsed} onToggle={toggle} />
      </aside>

      {drawer && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu admin">
          <div className="absolute inset-0 bg-ink/30" onClick={() => setDrawer(false)} aria-hidden />
          <div className="drawer-left absolute bottom-2 left-2 top-2 w-[272px] max-w-[85vw]">
            <Sidebar onClose={() => setDrawer(false)} />
          </div>
        </div>
      )}

      <div className={cn('flex min-h-dvh min-w-0 flex-1 flex-col bg-surface lg:min-h-[calc(100dvh-16px)] lg:rounded-[20px]', 'lg:ring-1 lg:ring-inset lg:ring-line')}>
        <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center justify-between gap-3 px-3 text-white before:absolute before:inset-0 before:-z-10 before:bg-surface-2 after:absolute after:inset-0 after:-z-10 after:bg-primary dark:after:bg-nav sm:px-6 lg:top-2 lg:after:rounded-t-[20px]">
          <div className="flex min-w-0 items-center gap-2">
            <IconButton icon="menu" label="Buka menu" className="text-white hover:bg-white/10 lg:hidden" onClick={() => setDrawer(true)} />
            <nav aria-label="Breadcrumb" className="min-w-0 text-[13px]">
              <ol className="flex min-w-0 items-center gap-1.5">
                <li className="hidden text-white/70 sm:block"><Link to="/admin" className="hover:text-white">Admin</Link></li>
                <li className="hidden text-white/50 sm:block" aria-hidden><Icon name="chevronRight" size={14} /></li>
                {sub ? (
                  <>
                    <li className="hidden truncate text-white/70 sm:block"><Link to={current.to} className="hover:text-white">{current.label}</Link></li>
                    <li className="hidden text-white/50 sm:block" aria-hidden><Icon name="chevronRight" size={14} /></li>
                    <li className="truncate font-semibold text-white" aria-current="page">{sub}</li>
                  </>
                ) : <li className="truncate font-semibold text-white" aria-current="page">{current.label}</li>}
              </ol>
            </nav>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <span className="hidden items-center gap-1.5 text-[13px] text-white/80 xl:inline-flex"><Icon name="calendar" size={16} strokeWidth={1.75} /> {today}</span>
            <span className="hidden h-4 w-px bg-white/25 xl:block" aria-hidden />
            <span className="hidden items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium text-white ring-1 ring-inset ring-white/30 sm:inline-flex">
              <span className="size-1.5 animate-pulse rounded-full bg-[#7CE0A8]" /> Sistem aktif
            </span>
            <Link to="/admin/pengaduan" aria-label={`Layanan masuk, ${total} baru`} className={cn('relative grid size-9 place-items-center rounded-xl text-white hover:bg-white/10', focus)}>
              <Icon name="bell" size={18} strokeWidth={1.75} />
              {total > 0 && <span className="absolute right-2 top-2 size-2 rounded-full bg-accent ring-2 ring-primary" />}
            </Link>
            <ThemeButton />
            <a href="/" target="_blank" rel="noreferrer" title="Lihat website" className={cn('inline-flex h-9 items-center gap-1.5 rounded-xl px-2.5 text-[13px] font-medium text-white ring-1 ring-inset ring-white/25 hover:bg-white/10', focus)}>
              <Icon name="globe" size={16} strokeWidth={1.75} /><span className="hidden md:inline">Lihat website</span><Icon name="external" size={13} className="hidden text-white/70 md:inline" />
            </a>
            <UserMenu user={user} />
          </div>
        </header>
        <main id="konten" className="w-full flex-1 px-4 pb-6 pt-5 sm:px-6 sm:pb-8 sm:pt-8 lg:px-8">
          <Suspense fallback={<PageSkeleton />}><PageTransition key={pathname}><Outlet /></PageTransition></Suspense>
        </main>
        <footer className="flex w-full flex-wrap items-center justify-between gap-2 border-t border-line px-4 py-4 text-xs text-muted sm:px-6 lg:px-8">
          <span>© 2026 Kantor Kementerian Agama Kabupaten Lampung Selatan</span>
          <span>Panel admin v1.0 · dibangun oleh <a href="https://arivalstudio.com" target="_blank" rel="noreferrer" className="font-medium text-ink-2 hover:text-primary">Arival Studio</a></span>
        </footer>
      </div>
    </div>
  );
}
