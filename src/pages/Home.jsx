import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import { CountUp } from '../components/Motion';
import { Accordion, Container, ContohBadge, Lightbox, Pattern } from '../components/ui';
import {
  agenda, announcements, articles, faqs, formatDate, formatNumber, gallery, kepala, MONTH_SHORT, news, pengaduanStats, quickServices, relatedLinks, serviceGroups, services, slides, statistik, visi,
} from '../data/site';

const SLIDE_MS = 7000;

function Hero() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  useEffect(() => {
    if (paused || reduced) return undefined;
    const t = setTimeout(() => setI((v) => (v + 1) % slides.length), SLIDE_MS);
    return () => clearTimeout(t);
  }, [i, paused, reduced]);
  const go = (d) => setI((v) => (v + d + slides.length) % slides.length);
  const s = slides[i];
  return (
    <section className="relative isolate overflow-hidden bg-deep text-white" aria-roledescription="carousel" aria-label="Sorotan"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {/* Latar: slider gambar */}
      {slides.map((sl, k) => (
        <div key={sl.image} aria-hidden={k !== i} className={`absolute inset-0 -z-30 transition-opacity duration-[1400ms] ${k === i ? 'opacity-100' : 'opacity-0'}`}>
          <img src={sl.image} alt="" className={`size-full object-cover ${k === i ? 'kenburns' : ''}`} fetchPriority={k === 0 ? 'high' : 'auto'} />
        </div>
      ))}
      {/* Lapisan warna: gelap di kiri, cahaya biru dari bawah */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-r from-deep/90 via-navy/70 to-navy/10" />
      <div className="absolute inset-0 -z-20 bg-gradient-to-t from-navy via-navy/20 to-transparent" />
      <div aria-hidden className="absolute -bottom-40 left-1/2 -z-10 h-80 w-[90%] -translate-x-1/2 rounded-full bg-brand-bright/45 blur-[110px]" />

      <Container className="relative flex min-h-[600px] flex-col py-20 sm:min-h-[680px] lg:min-h-[720px]">
        <div className="my-auto">
          <div key={`t${i}`} className="max-w-3xl">
            <h1 className="hero-line max-w-3xl text-[2.4rem] font-medium leading-[1.04] tracking-[-0.035em] sm:text-6xl xl:text-[4.6rem]" style={{ '--d': '0ms' }}>{s.title}</h1>
            <p className="hero-line mt-5 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base" style={{ '--d': '140ms' }}>{s.text}</p>
            <div className="hero-line mt-7 flex flex-wrap items-center gap-3" style={{ '--d': '260ms' }}>
              <Link to={s.cta[1]} className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-deep transition hover:bg-accent">{s.cta[0]}<Icon name="arrowRight" size={16} /></Link>
              <Link to="/lacak" className="inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold text-white ring-1 ring-inset ring-white/35 transition hover:bg-white/10"><Icon name="ticket" size={16} />Cek status</Link>
            </div>
          </div>
          <div className="absolute bottom-8 right-4 flex shrink-0 items-center gap-3 sm:right-6 lg:right-10 2xl:right-16">
            <span className="text-sm tabular-nums text-white/70"><span className="text-white">{String(i + 1).padStart(2, '0')}</span> / {String(slides.length).padStart(2, '0')}</span>
            <button type="button" onClick={() => go(-1)} aria-label="Slide sebelumnya" className="grid size-11 place-items-center rounded-full bg-white/10 backdrop-blur transition hover:bg-white hover:text-deep"><Icon name="chevronLeft" size={18} /></button>
            <button type="button" onClick={() => go(1)} aria-label="Slide berikutnya" className="grid size-11 place-items-center rounded-full bg-white text-deep transition hover:bg-accent"><Icon name="chevronRight" size={18} /></button>
          </div>
        </div>

      </Container>
    </section>
  );
}

/* Judul bagian bergaya referensi: judul besar tipis, satu kata disorot biru, keterangan di bawah. */
function Heading({ title, hl, text, center = false, dark = false, className = '' }) {
  return (
    <div className={`${center ? 'mx-auto text-center' : ''} max-w-2xl ${className}`} data-reveal>
      <h2 className={`text-[1.9rem] font-medium leading-[1.08] tracking-[-0.035em] sm:text-[2.9rem] ${dark ? 'text-white' : 'text-ink'}`}>
        {title} {hl && <span className={dark ? 'text-accent' : 'text-gradient'}>{hl}</span>}
      </h2>
      {text && <p className={`mt-3 text-sm leading-relaxed sm:text-base ${dark ? 'text-white/70' : 'text-muted'}`}>{text}</p>}
    </div>
  );
}

const MoreLink = ({ to, children, dark }) => (
  <Link to={to} className={`btn-shine group inline-flex h-11 shrink-0 items-center gap-2 rounded-full pl-5 pr-1.5 text-sm font-semibold transition ${dark ? 'bg-white text-deep hover:bg-accent' : 'bg-deep text-white hover:bg-primary dark:bg-white dark:text-deep'}`}>
    {children}
    <span className={`grid size-8 place-items-center rounded-full transition group-hover:rotate-45 ${dark ? 'bg-deep text-white' : 'bg-white text-deep'}`}><Icon name="arrowUpRight" size={15} /></span>
  </Link>
);

/* 1. Layanan cepat: ikon duotone besar tanpa latar */
const GLYPHS = {
  kaaba: (<>
    <path className="g-fill" d="M10 18 32 10l22 8v28L32 54 10 46Z" />
    <path d="M10 18 32 10l22 8v28L32 54 10 46Z" /><path d="M10 18l22 8 22-8M32 26v28" />
    <path className="g-accent" d="M10 26l22 8 22-8" strokeWidth="3.5" />
  </>),
  school: (<>
    <path className="g-fill" d="M18 30v10c0 4 6.3 7 14 7s14-3 14-7V30L32 37Z" />
    <path d="M4 24 32 12l28 12-28 12Z" /><path d="M18 30v10c0 4 6.3 7 14 7s14-3 14-7V30" />
    <path className="g-accent" d="M54 27v14" /><circle className="g-accent-fill" cx="54" cy="44" r="3" />
  </>),
  mosque: (<>
    <path className="g-fill" d="M20 34c0-7 5-11 12-15 7 4 12 8 12 15Z" />
    <path d="M20 34c0-7 5-11 12-15 7 4 12 8 12 15" /><path d="M32 19v-7M14 54V34h36v20M8 54h48" />
    <path d="M27 54v-9a5 5 0 0 1 10 0v9" /><path className="g-accent" d="M8 54V28m0 0-2 4h4Zm48 26V28m0 0-2 4h4Z" />
    <circle className="g-accent-fill" cx="32" cy="10" r="2.5" />
  </>),
  badge: (<>
    <path className="g-fill" d="m32 6 6 5 8-1 2 8 7 4-3 7 3 7-7 4-2 8-8-1-6 5-6-5-8 1-2-8-7-4 3-7-3-7 7-4 2-8 8 1Z" />
    <path d="m32 6 6 5 8-1 2 8 7 4-3 7 3 7-7 4-2 8-8-1-6 5-6-5-8 1-2-8-7-4 3-7-3-7 7-4 2-8 8 1Z" />
    <path className="g-accent" d="m23 29 6 6 12-12" strokeWidth="3.5" />
  </>),
  send: (<>
    <rect className="g-fill" x="6" y="16" width="44" height="32" rx="5" />
    <rect x="6" y="16" width="44" height="32" rx="5" /><path d="m6 20 22 15 22-15" />
    <path className="g-accent" d="M44 10h14m0 0-5-5m5 5-5 5" strokeWidth="3.5" />
  </>),
  inbox: (<>
    <path className="g-fill" d="M8 14a5 5 0 0 1 5-5h38a5 5 0 0 1 5 5v24a5 5 0 0 1-5 5H28l-12 10v-10h-3a5 5 0 0 1-5-5Z" />
    <path d="M8 14a5 5 0 0 1 5-5h38a5 5 0 0 1 5 5v24a5 5 0 0 1-5 5H28l-12 10v-10h-3a5 5 0 0 1-5-5Z" />
    <path className="g-accent" d="M32 17v10" strokeWidth="4" /><circle className="g-accent-fill" cx="32" cy="34" r="2.6" />
  </>),
};

function Glyph({ name }) {
  return (
    <svg viewBox="0 0 64 64" className="glyph size-16 transition duration-500 group-hover:-translate-y-1 group-hover:scale-110 sm:size-[72px]" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {GLYPHS[name]}
    </svg>
  );
}

const TINTS = ['bg-primary-soft text-primary', 'bg-[#E7F6EF] text-[#1F7A4D]', 'bg-[#F1ECFE] text-[#6B3FD9]', 'bg-[#FFF4E5] text-[#B45F06]'];

function QuickServices() {
  return (
    <Container className="relative z-10 mt-6 sm:mt-8">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6" data-stagger="60">
        {quickServices.map(([icon, title, text, to], k) => (
          <Link key={to} to={to} className="card-modern group relative flex flex-col items-center overflow-hidden rounded-[14px] border border-line bg-surface px-4 pb-6 pt-8 text-center">
            <span aria-hidden className="absolute left-1/2 top-6 size-24 -translate-x-1/2 rounded-full bg-primary-bright/0 blur-2xl transition duration-500 group-hover:bg-primary-bright/20" />
            <span className="absolute left-4 top-4 font-mono text-[11px] text-muted/70">{String(k + 1).padStart(2, '0')}</span>
            <span className="absolute right-3 top-3 grid size-8 place-items-center rounded-full text-muted opacity-0 transition duration-300 group-hover:rotate-45 group-hover:bg-primary group-hover:text-white group-hover:opacity-100"><Icon name="arrowUpRight" size={14} /></span>
            <span className="relative text-primary"><Glyph name={icon} /></span>
            <span className="relative mt-5 font-semibold tracking-[-0.01em] text-ink group-hover:text-primary">{title}</span>
            <span className="relative mt-1.5 text-xs leading-snug text-muted">{text}</span>
          </Link>
        ))}
      </div>
    </Container>
  );
}

/* Rekap pengaduan (dipindah dari hero) */
function ComplaintSummary() {
  const p = pengaduanStats;
  const pct = Math.round((p.selesai / p.diterima) * 100);
  return (
    <Container className="mt-5">
      <div className="relative grid grid-cols-1 items-center gap-6 overflow-hidden rounded-[14px] bg-gradient-to-r from-primary-ink via-primary to-primary-bright p-6 text-white sm:grid-cols-[auto_1fr_auto] sm:gap-10 sm:p-8 dark:from-navy dark:to-brand" data-reveal>
        <div aria-hidden className="absolute -right-10 -top-20 size-60 rounded-full bg-white/10 blur-2xl" />
        <div className="relative">
          <p className="text-xs text-white/70">Pengaduan ditangani</p>
          <p className="mt-1 text-5xl font-light tracking-tight tabular-nums"><CountUp value={p.selesai} /><span className="text-2xl text-white/60">/{p.diterima}</span></p>
        </div>
        <div className="relative">
          <div className="flex justify-between text-xs text-white/75"><span>{pct}% selesai ditindaklanjuti</span><span>{p.diterima - p.selesai} belum selesai</span></div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/15"><div className="h-full rounded-full bg-white" style={{ width: `${pct}%` }} /></div>
        </div>
        <Link to="/pengaduan" className="btn-shine relative inline-flex h-11 w-fit items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-deep hover:bg-accent">Sampaikan pengaduan<Icon name="arrowUpRight" size={15} /></Link>
      </div>
    </Container>
  );
}

function Ticker() {
  const items = [...announcements, ...announcements];
  return (
    <Container className="mt-6">
      <div className="ticker flex items-center gap-3 overflow-hidden rounded-full bg-surface-2 p-1.5">
        <Link to="/pengumuman" className="flex h-9 shrink-0 items-center gap-2 rounded-full bg-primary px-4 text-xs font-semibold text-white"><span className="ping-soft size-2 rounded-full bg-white" />Pengumuman</Link>
        <div className="min-w-0 flex-1 overflow-hidden" style={{ maskImage: 'linear-gradient(90deg,transparent,#000 4%,#000 90%,transparent)' }}>
          <div className="ticker-track flex w-max gap-10 whitespace-nowrap pl-2 text-sm text-ink-2">
            {items.map((x, k) => <Link key={k} to="/pengumuman" className="flex items-center gap-2 hover:text-primary"><span className="size-1.5 rounded-full bg-primary-bright" />{x.title}</Link>)}
          </div>
        </div>
      </div>
    </Container>
  );
}

/* 2. Tentang: foto besar + kartu nama mengambang, bento 2x2 di kanan */
function About() {
  const tiles = [
    ['star', 'Visi Kemenag', visi.split(' ').slice(0, 12).join(' ') + '…', '/profil/visi-misi'],
    ['grid', 'Pelayanan Terpadu', `${services.length} layanan PTSP dengan persyaratan, waktu, dan biaya yang jelas.`, '/layanan'],
    ['inbox', 'Pengaduan bertiket', 'Setiap laporan mendapat nomor tiket yang bisa dilacak kapan saja.', '/pengaduan'],
    ['folder', 'Informasi publik', 'Dokumen anggaran, kepegawaian, dan permohonan informasi PPID.', '/ppid'],
  ];
  return (
    <Container className="relative">
      <Heading center className="relative" title="Tentang" hl="kami" text="Kantor Kementerian Agama Kabupaten Lampung Selatan melayani umat di 17 kecamatan: keagamaan, pendidikan madrasah, haji dan umrah, hingga informasi publik." />
      <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-8">
        <div className="relative overflow-hidden rounded-[16px] bg-gradient-to-br from-primary-bright to-primary-ink" data-reveal="left">
          <Pattern tone="dark" size={100} />
          <div aria-hidden className="absolute -right-16 -top-16 size-64 rounded-full bg-white/10 blur-2xl" />
          <img src={kepala.photo} alt={kepala.name} className="relative mx-auto mt-8 w-[80%] max-w-[360px] object-contain" />
          <div className="floaty absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-xl bg-white/95 p-3 pr-4 backdrop-blur dark:bg-surface/95">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary"><Icon name="user" size={20} /></span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-semibold text-ink">{kepala.name}</span>
              <span className="block text-xs text-muted">Kepala Kantor</span>
            </span>
            <Link to="/profil/sambutan" aria-label="Baca sambutan" className="grid size-9 shrink-0 place-items-center rounded-full bg-deep text-white hover:bg-primary"><Icon name="arrowUpRight" size={15} /></Link>
          </div>
        </div>
        <div className="flex flex-col">
          <blockquote className="rounded-[16px] bg-surface-2 p-6 sm:p-8" data-reveal="right">
            <Icon name="star" size={22} className="text-primary-bright" />
            <p className="mt-3 text-lg font-medium leading-snug tracking-[-0.01em] text-ink sm:text-2xl">“Melayani umat dengan hati, untuk Lampung Selatan yang rukun dan maju.”</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">{kepala.greeting[1]}</p>
          </blockquote>
          <div className="mt-5 grid grid-cols-1 flex-1 gap-4 sm:grid-cols-2" data-stagger="70">
            {tiles.map(([icon, t, d, to], k) => (
              <Link key={t} to={to} className="card-modern group flex flex-col rounded-[14px] border border-line bg-surface p-5">
                <span className={`grid size-11 place-items-center rounded-xl ${TINTS[k]}`}><Icon name={icon} size={20} /></span>
                <span className="mt-4 font-semibold text-ink group-hover:text-primary">{t}</span>
                <span className="mt-1 text-sm leading-relaxed text-muted">{d}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </Container>
  );
}

/* 3. Angka besar bergaris pemisah (gaya AutoBiz) */
function Numbers() {
  const p = pengaduanStats;
  const rows = [[statistik.ringkas[0][2], statistik.ringkas[0][1], false], [services.length, 'Layanan PTSP', false], [p.diterima, 'Pengaduan diterima', false], [Math.round((p.selesai / p.diterima) * 100), 'Pengaduan selesai (%)', false]];
  return (
    <Container className="mt-20 sm:mt-24">
      <div className="grid grid-cols-2 gap-y-8 border-y border-line py-10 lg:grid-cols-4 lg:divide-x lg:divide-line" data-stagger="80">
        {rows.map(([v, label]) => (
          <div key={label} className="px-2 lg:px-8 lg:first:pl-0">
            <p className="text-5xl font-light tracking-[-0.05em] text-ink tabular-nums sm:text-6xl"><CountUp value={v} /><span className="text-primary-bright">+</span></p>
            <p className="mt-2 text-sm text-muted">{label}</p>
          </div>
        ))}
      </div>
    </Container>
  );
}

/* 4. Berita: satu sorotan besar di kiri, empat kartu bertumpuk di kanan */
function LatestNews() {
  const [f, ...rest] = news;
  return (
    <Container className="mt-20 sm:mt-28">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <Heading title="Kabar" hl="terbaru" text="Kegiatan Kemenag Lampung Selatan, KUA, dan madrasah." />
        <MoreLink to="/berita">Semua berita</MoreLink>
      </div>
      <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        {/* Sorotan */}
        <Link to={`/berita/${f.slug}`} className="card-modern group relative flex min-h-[380px] flex-col justify-end overflow-hidden rounded-[16px] bg-surface-3 p-5 text-white sm:min-h-[480px] sm:p-8" data-reveal="left">
          <img src={f.thumb} alt="" className="absolute inset-0 size-full object-cover transition duration-1000 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-night via-night/55 to-transparent" />
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-night/70 to-transparent" />
          <div className="absolute left-5 top-5 flex items-center gap-2 sm:left-8 sm:top-8">
            <span className="rounded-full bg-primary-bright px-3 py-1 text-[11px] font-semibold">Sorotan</span>
            <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium backdrop-blur">{f.category}</span>
          </div>
          <div className="relative">
            <h3 className="max-w-2xl text-2xl font-medium leading-tight tracking-[-0.02em] sm:text-[2rem]">{f.title}</h3>
            <p className="mt-3 line-clamp-2 max-w-xl text-sm leading-relaxed text-white/75">{f.excerpt}</p>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5 text-xs text-white/70">
              <span className="flex items-center gap-4"><span className="flex items-center gap-1.5"><Icon name="calendar" size={14} />{formatDate(f.date)}</span><span className="flex items-center gap-1.5"><Icon name="eye" size={14} />{formatNumber(f.views)} dibaca</span></span>
              <span className="inline-flex items-center gap-2 font-semibold text-white">Baca selengkapnya<span className="grid size-9 place-items-center rounded-full bg-white text-deep transition group-hover:rotate-45"><Icon name="arrowUpRight" size={15} /></span></span>
            </div>
          </div>
        </Link>

        {/* Empat kartu bertumpuk */}
        <ul className="grid gap-3" data-stagger="70">
          {rest.slice(0, 4).map((n) => (
            <li key={n.slug}>
              <Link to={`/berita/${n.slug}`} className="card-modern group flex h-full items-center gap-4 rounded-[14px] border border-line bg-surface p-2.5 pr-4">
                <span className="relative aspect-[4/3] w-28 shrink-0 overflow-hidden rounded-[10px] bg-surface-3 sm:w-36">
                  <img src={n.thumb} alt="" loading="lazy" className="size-full object-cover transition duration-700 group-hover:scale-110" />
                </span>
                <span className="min-w-0 flex-1 py-1">
                  <span className="flex items-center gap-2 text-[11px] text-muted"><span className="rounded-full bg-primary-soft px-2 py-0.5 font-semibold text-primary">{n.category}</span>{formatDate(n.date)}</span>
                  <span className="mt-1.5 line-clamp-2 text-[15px] font-semibold leading-snug text-ink transition group-hover:text-primary">{n.title}</span>
                  <span className="mt-1 flex items-center gap-1 text-xs text-muted"><Icon name="eye" size={12} />{formatNumber(n.views)} dibaca</span>
                </span>
                <span className="hidden size-9 shrink-0 place-items-center rounded-full bg-surface-2 text-ink transition group-hover:rotate-45 group-hover:bg-primary group-hover:text-white sm:grid"><Icon name="arrowUpRight" size={15} /></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Container>
  );
}

/* 4b. Slider banner peringatan (gambar 1280x212) di bawah berita */
const BANNERS = [
  { img: '/images/banner-hut-ri-80.webp', alt: '80 tahun Indonesia: Bersatu Berdaulat, Rakyat Sejahtera, Indonesia Maju' },
  { img: '/images/banner-hab-kemenag-79.webp', alt: 'Dirgahayu Kementerian Agama RI ke-79, Hari Amal Bhakti: Umat Rukun Menuju Indonesia Emas' },
  { img: '/images/banner-korpri-53.webp', alt: 'Dirgahayu KORPRI ke-53: KORPRI untuk Indonesia' },
  { img: '/images/banner-hari-guru-2024.webp', alt: 'Selamat Hari Guru Nasional 2024: Guru Hebat, Indonesia Kuat' },
];
const BANNER_MS = 5000;

function BannerSlider() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = BANNERS.length;
  useEffect(() => {
    if (paused || matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setTimeout(() => setI((v) => (v + 1) % n), BANNER_MS);
    return () => clearTimeout(t);
  }, [i, paused, n]);
  const go = (d) => setI((v) => (v + d + n) % n);
  const arrow = 'grid size-10 shrink-0 place-items-center rounded-full border border-line bg-surface text-ink transition hover:-translate-y-0.5 hover:border-primary hover:bg-primary hover:text-on-primary sm:size-12';
  return (
    <Container className="mt-14 sm:mt-20">
      <section aria-roledescription="carousel" aria-label="Banner peringatan" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} data-reveal>
        <div className="flex items-center gap-3 sm:gap-5">
        <button type="button" onClick={() => go(-1)} aria-label="Banner sebelumnya" className={`${arrow} hidden sm:grid`}><Icon name="chevronLeft" size={22} /></button>

        <div className="min-w-0 flex-1">
          <div className="relative overflow-hidden rounded-[14px] bg-surface-3 ring-1 ring-line" style={{ aspectRatio: '1280 / 212' }}>
            <div className="flex h-full transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)]" style={{ transform: `translateX(-${i * 100}%)` }}>
              {BANNERS.map((b, k) => (
                <img key={b.img} src={b.img} alt={b.alt} aria-hidden={k !== i} loading={k === 0 ? 'eager' : 'lazy'} className="h-full w-full shrink-0 object-cover" />
              ))}
            </div>
            {/* Garis waktu tampil */}
            <span className="absolute inset-x-0 bottom-0 h-[3px] bg-black/10">
              <span key={`p${i}${paused}`} className={`block h-full bg-primary ${paused ? 'w-0' : 'slide-progress'}`} style={{ animationDuration: `${BANNER_MS}ms` }} />
            </span>
          </div>

        </div>

        <button type="button" onClick={() => go(1)} aria-label="Banner berikutnya" className={`${arrow} hidden sm:grid`}><Icon name="chevronRight" size={22} /></button>
        </div>
        <div className="mt-4 flex items-center justify-center gap-3">
          <button type="button" onClick={() => go(-1)} aria-label="Banner sebelumnya" className={`${arrow} sm:hidden`}><Icon name="chevronLeft" size={18} /></button>
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Pilih banner">
            {BANNERS.map((b, k) => (
              <button key={b.img} type="button" role="tab" aria-selected={k === i} aria-label={`Banner ${k + 1}`} onClick={() => setI(k)}
                className={`h-2 rounded-full transition-all duration-500 ${k === i ? 'w-8 bg-primary' : 'w-2 bg-line-strong hover:bg-muted'}`} />
            ))}
          </div>
          <button type="button" onClick={() => go(1)} aria-label="Banner berikutnya" className={`${arrow} sm:hidden`}><Icon name="chevronRight" size={18} /></button>
        </div>
      </section>
    </Container>
  );
}

/* 5. Layanan: judul lengket di kiri, daftar baris bertag + panah (gaya Zailar) */
function ServicesList() {
  const [open, setOpen] = useState(serviceGroups[0]);
  return (
    <section className="bg-surface-2 py-16 sm:py-24">
      <Container className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Heading title="Satu pintu untuk" hl={`${services.length} layanan`} text="Cek persyaratan sebelum datang, ajukan berkas secara daring, lalu pantau statusnya dengan nomor tiket." />
          <div className="mt-6 flex flex-wrap gap-3"><MoreLink to="/layanan">Semua layanan</MoreLink></div>
          <img src="/images/galeri-03.webp" alt="" loading="lazy" className="mt-8 hidden aspect-[4/3] w-full max-w-md rounded-[14px] object-cover lg:block" />
        </div>
        <ul className="divide-y divide-line-strong border-y border-line-strong" data-stagger="50">
          {serviceGroups.map((g) => {
            const list = services.filter((sv) => sv.group === g);
            const isOpen = open === g;
            return (
              <li key={g}>
                <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : g)} className="group flex w-full items-center gap-4 py-6 text-left">
                  <span className="min-w-0 flex-1">
                    <span className="inline-block rounded-full bg-surface px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider text-muted ring-1 ring-inset ring-line">{list.length} layanan</span>
                    <span className="mt-2 block text-xl font-medium tracking-[-0.02em] text-ink group-hover:text-primary sm:text-2xl">{g}</span>
                  </span>
                  <span className={`grid size-11 shrink-0 place-items-center rounded-full transition ${isOpen ? 'rotate-90 bg-primary text-white' : 'text-ink ring-1 ring-inset ring-line-strong group-hover:bg-deep group-hover:text-white'}`}><Icon name="arrowUpRight" size={18} /></span>
                </button>
                {isOpen && (
                  <div className="grid grid-cols-1 gap-2 pb-6 sm:grid-cols-2">
                    {list.map((sv) => (
                      <Link key={sv.slug} to={sv.href || `/layanan/${sv.slug}`} className="flex items-center gap-3 rounded-xl bg-surface p-3 text-sm text-ink-2 transition hover:text-primary">
                        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary"><Icon name={sv.icon} size={17} /></span>
                        <span className="min-w-0 flex-1"><span className="line-clamp-1 font-medium">{sv.title}</span><span className="block text-xs text-muted">{sv.time} · {sv.fee}</span></span>
                      </Link>
                    ))}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

/* 6. Data keagamaan: blok gelap dengan daftar besar (gaya "Industries we served") */
function DataBand() {
  return (
    <section className="relative overflow-hidden bg-deep py-16 text-white sm:py-24">
      <div aria-hidden className="absolute -left-40 top-1/2 size-[480px] -translate-y-1/2 rounded-full bg-primary-bright/25 blur-[120px]" />
      <Container className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
        <div>
          <Heading dark title="Lampung Selatan" hl="dalam angka" text="Sekilas data layanan keagamaan dan pendidikan di 17 kecamatan." />
          <div className="mt-6"><MoreLink dark to="/statistik">Statistik lengkap</MoreLink></div>
        </div>
        <ul className="grid gap-1" data-stagger="70">
          {statistik.ringkas.map(([icon, label, v], k) => (
            <li key={label} className="group flex items-baseline justify-between gap-4 border-b border-white/10 py-4">
              <span className="flex items-center gap-3 text-xl font-light tracking-[-0.02em] text-white/60 transition group-hover:text-white sm:text-3xl"><Icon name={icon} size={22} className="text-accent" />{label}{k > 0 && <ContohBadge />}</span>
              <span className="text-2xl font-medium tabular-nums sm:text-4xl"><CountUp value={v} /></span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* 7. Agenda (kartu terdekat + linimasa) dan artikel (kartu kutipan 2x2) */
const daysUntil = (iso) => Math.ceil((new Date(`${iso}T00:00:00`) - new Date(new Date().toDateString())) / 86400000);
const initialsOf = (name) => name.replace(/^H\.\s*/, '').split(/[ ,]/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();

function AgendaArticles() {
  const [next, ...later] = agenda;
  const [, nm, nd] = next.date.split('-');
  const left = daysUntil(next.date);
  return (
    <section className="mt-20 bg-surface-2 py-16 sm:mt-28 sm:py-24">
      <Container className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
        {/* Agenda */}
        <div>
          <div className="flex items-end justify-between gap-4">
            <Heading title="Agenda" hl="kegiatan" />
            <Link to="/agenda" className="link-underline shrink-0 text-sm font-semibold text-primary">Semua agenda</Link>
          </div>

          <Link to="/agenda" className="card-modern group relative mt-8 block overflow-hidden rounded-[16px] bg-gradient-to-br from-primary-bright via-primary to-primary-ink p-6 text-white" data-reveal>
            <div aria-hidden className="absolute -right-12 -top-12 size-48 rounded-full bg-white/10 blur-2xl" />
            <div className="relative flex items-start justify-between gap-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-medium"><span className="ping-soft size-2 rounded-full bg-white" />Agenda terdekat</span>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-primary">{left > 0 ? `${left} hari lagi` : left === 0 ? 'Hari ini' : 'Selesai'}</span>
            </div>
            <div className="relative mt-6 flex items-end gap-5">
              <span className="leading-none">
                <span className="block text-6xl font-light tracking-[-0.05em] tabular-nums">{nd}</span>
                <span className="mt-1 block text-sm font-semibold uppercase tracking-wider text-accent">{MONTH_SHORT[Number(nm) - 1]}</span>
              </span>
              <span className="min-w-0 pb-1">
                <span className="block text-xs text-white/70">{next.type}</span>
                <span className="mt-1 block text-lg font-semibold leading-snug">{next.title}</span>
              </span>
            </div>
            <div className="relative mt-5 flex flex-wrap gap-2 text-xs">
              <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5"><Icon name="clock" size={13} />{next.time}</span>
              <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5"><Icon name="pin" size={13} />{next.place}</span>
              {next.contoh && <ContohBadge />}
            </div>
          </Link>

          <ol className="relative mt-6 grid gap-1 before:absolute before:bottom-6 before:left-[27px] before:top-6 before:w-px before:bg-line-strong" data-stagger="70">
            {later.slice(0, 3).map((x) => {
              const [, m, d] = x.date.split('-');
              return (
                <li key={x.title}>
                  <Link to="/agenda" className="group relative flex items-center gap-4 rounded-xl p-2 pr-3 transition hover:bg-surface">
                    <span className="relative z-10 grid size-[56px] shrink-0 place-items-center rounded-xl border border-line bg-surface text-center leading-none transition group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                      <span><span className="block text-lg font-semibold">{Number(d)}</span><span className="mt-0.5 block text-[10px] font-semibold uppercase text-primary group-hover:text-white/80">{MONTH_SHORT[Number(m) - 1]}</span></span>
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="line-clamp-1 text-sm font-semibold text-ink group-hover:text-primary">{x.title}</span>
                      <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted"><span className="flex items-center gap-1"><Icon name="clock" size={12} />{x.time}</span><span className="flex items-center gap-1"><Icon name="pin" size={12} />{x.place}</span>{x.contoh && <ContohBadge />}</span>
                    </span>
                    <Icon name="chevronRight" size={16} className="shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:text-primary" />
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Artikel */}
        <div>
          <div className="flex items-end justify-between gap-4">
            <Heading title="Tulisan" hl="ASN & penyuluh" />
            <Link to="/artikel" className="link-underline shrink-0 text-sm font-semibold text-primary">Semua tulisan</Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2" data-stagger="70">
            {articles.slice(0, 4).map((x, k) => {
              const dark = k === 0;
              return (
                <Link key={x.slug} to={`/artikel/${x.slug}`} className={`card-modern group flex flex-col rounded-[14px] p-6 ${dark ? 'bg-deep text-white' : 'border border-line bg-surface'}`}>
                  <div className="flex items-center justify-between">
                    <svg viewBox="0 0 32 24" className={`h-6 w-8 ${dark ? 'text-accent' : 'text-primary-bright'}`} fill="currentColor" aria-hidden="true"><path d="M0 24V14C0 6 4 1 12 0l1 4c-4 1-6 4-6 8h5v12Zm19 0V14c0-8 4-13 12-14l1 4c-4 1-6 4-6 8h5v12Z" /></svg>
                    <span className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] ${dark ? 'bg-white/10 text-white/75' : 'bg-surface-2 text-muted'}`}><Icon name="eye" size={12} />{formatNumber(x.views)}</span>
                  </div>
                  <h3 className={`mt-5 line-clamp-3 text-[17px] font-semibold leading-snug tracking-[-0.01em] ${dark ? '' : 'text-ink group-hover:text-primary'}`}>{x.title}</h3>
                  <p className={`mt-2 line-clamp-2 text-sm leading-relaxed ${dark ? 'text-white/60' : 'text-muted'}`}>{x.excerpt}</p>
                  <div className="mt-auto pt-6" />
                  <div className={`flex items-center gap-3 border-t pt-4 ${dark ? 'border-white/10' : 'border-line'}`}>
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-primary-bright to-primary-ink text-xs font-semibold text-white">{initialsOf(x.author)}</span>
                    <span className="min-w-0 flex-1">
                      <span className={`block truncate text-sm font-medium ${dark ? '' : 'text-ink'}`}>{x.author}</span>
                      <span className={`block truncate text-xs ${dark ? 'text-white/55' : 'text-muted'}`}>{x.role} · {formatDate(x.date)}</span>
                    </span>
                    <span className={`grid size-9 shrink-0 place-items-center rounded-full transition group-hover:rotate-45 ${dark ? 'bg-white text-deep' : 'bg-surface-2 text-ink group-hover:bg-primary group-hover:text-white'}`}><Icon name="arrowUpRight" size={15} /></span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}

/* 8. Galeri: mosaik dengan keterangan */
function Gallery() {
  const [idx, setIdx] = useState(null);
  const photos = gallery.slice(0, 5);
  return (
    <Container className="mt-20 sm:mt-28">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <Heading title="Galeri" hl="kegiatan" text="Dokumentasi kegiatan kantor, KUA, madrasah, dan penyelenggaraan haji." />
        <MoreLink to="/galeri">Semua foto</MoreLink>
      </div>
      <div className="mt-10 grid auto-rows-[140px] grid-cols-2 gap-3 sm:auto-rows-[200px] lg:grid-cols-4" data-stagger="50">
        {photos.map((ph, k) => (
          <button key={ph.src} type="button" onClick={() => setIdx(k)} className={`group relative overflow-hidden rounded-[14px] bg-surface-3 ${k === 0 ? 'col-span-2 row-span-2' : ''}`}>
            <img src={ph.src} alt={ph.caption} loading="lazy" className="size-full object-cover transition duration-700 group-hover:scale-105" />
            <span className="absolute inset-x-2 bottom-2 flex items-center justify-between gap-2 rounded-xl bg-white/90 px-3 py-2 text-left text-xs font-medium text-ink opacity-0 backdrop-blur transition group-hover:opacity-100">{ph.caption}<Icon name="arrowUpRight" size={14} /></span>
          </button>
        ))}
      </div>
      {idx !== null && <Lightbox photos={photos} index={idx} onClose={() => setIdx(null)} />}
    </Container>
  );
}

/* 9. Ajakan: kartu biru dengan foto */
function Cta() {
  return (
    <Container className="mt-20 sm:mt-28">
      <div className="relative grid grid-cols-1 gap-6 overflow-hidden rounded-[20px] bg-gradient-to-br from-primary-bright via-primary to-primary-ink p-3 text-white sm:p-4 lg:grid-cols-2 lg:items-stretch" data-reveal="zoom">
        <Pattern tone="dark" corner="tl" size={110} />
        <div aria-hidden className="absolute -bottom-24 -left-24 size-72 rounded-full bg-white/10 blur-3xl" />
        <div className="relative flex flex-col justify-center p-5 sm:p-10">
          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium ring-1 ring-inset ring-white/20"><span className="ping-soft size-2 rounded-full bg-white" />Suara masyarakat</span>
          <h2 className="mt-5 text-[1.9rem] font-medium leading-[1.08] tracking-[-0.035em] sm:text-[2.8rem]">Bantu kami <span className="text-accent">melayani lebih baik.</span></h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/80 sm:text-base">Isi survei kepuasan setelah menerima layanan, atau laporkan pelayanan yang tidak sesuai standar. Identitas pelapor dijaga.</p>
          <ul className="mt-6 grid grid-cols-1 gap-2.5 text-sm text-white/90 sm:grid-cols-3">
            {[['ticket', 'Nomor tiket'], ['shield', 'Bisa anonim'], ['users', 'Ditanggapi petugas']].map(([ic, t]) => (
              <li key={t} className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2.5 ring-1 ring-inset ring-white/15"><Icon name={ic} size={16} className="shrink-0 text-accent" />{t}</li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <MoreLink dark to="/pengaduan">Buat pengaduan</MoreLink>
            <Link to="/ikm" className="inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold ring-1 ring-inset ring-white/40 transition hover:bg-white/10"><Icon name="star" size={16} />Isi survei IKM</Link>
          </div>
        </div>
        <div className="relative min-h-[280px] overflow-hidden rounded-[14px] sm:min-h-[360px]">
          <img src="/images/galeri-05.webp" alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-deep/50 via-transparent to-transparent" />
          <div className="floaty absolute bottom-4 left-4 flex items-center gap-4 rounded-xl bg-white/95 p-4 pr-5 text-ink backdrop-blur sm:bottom-6 sm:left-6">
            <span className="grid size-12 place-items-center rounded-xl bg-primary-soft text-primary"><Icon name="star" size={22} /></span>
            <span>
              <span className="block text-xs text-muted">Indeks kepuasan masyarakat</span>
              <span className="mt-0.5 block text-2xl font-semibold tracking-tight">88,9<span className="ml-1 text-sm font-normal text-muted">/100</span></span>
            </span>
          </div>
        </div>
      </div>
    </Container>
  );
}

/* 10. FAQ terbelah (gaya AutoBiz) + strip tautan terkait */
function FaqLinks() {
  return (
    <>
      <Container className="mt-20 grid grid-cols-1 gap-8 sm:mt-28 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-16">
        <div>
          <Heading title="Pertanyaan" hl="umum" text="Jawaban singkat untuk pertanyaan yang paling sering diajukan masyarakat." />
          <Link to="/kontak#faq" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline">Semua FAQ<Icon name="arrowRight" size={15} /></Link>
        </div>
        <Accordion items={faqs.slice(0, 5)} />
      </Container>
      <Container className="mt-20 sm:mt-28">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <Heading title="Tautan" hl="terkait" text="Aplikasi dan situs resmi Kementerian Agama serta pemerintah daerah." />
        </div>
        <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5" data-stagger="40">
          {relatedLinks.map(([t, href], k) => {
            const host = href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
            const initials = t.replace(/[^A-Za-z0-9 ]/g, '').split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
            return (
              <li key={href}>
                <a href={href} target="_blank" rel="noopener noreferrer" className="card-modern group flex h-full items-center gap-3 rounded-[12px] border border-line bg-surface p-3 pr-4">
                  <span className={`grid size-11 shrink-0 place-items-center rounded-xl text-sm font-semibold transition group-hover:bg-primary group-hover:text-white ${TINTS[k % TINTS.length]}`}>{initials}</span>
                  <span className="min-w-0 flex-1">
                    <span className="line-clamp-2 text-sm font-semibold leading-snug text-ink group-hover:text-primary">{t}</span>
                    <span className="block truncate text-xs text-muted">{host}</span>
                  </span>
                  <Icon name="arrowUpRight" size={16} className="shrink-0 text-muted transition group-hover:rotate-45 group-hover:text-primary" />
                </a>
              </li>
            );
          })}
        </ul>
      </Container>
    </>
  );
}

export default function Home() {
  useEffect(() => { document.title = 'Kantor Kementerian Agama Kabupaten Lampung Selatan'; }, []);
  return (
    <>
      <Hero />
      <Ticker />
      <QuickServices />
      <ComplaintSummary />
      <div className="mt-16 bg-surface py-20 sm:mt-24 sm:py-28">
        <About />
        <Numbers />
        <LatestNews />
        <BannerSlider />
      </div>
      <ServicesList />
      <DataBand />
      <AgendaArticles />
      <Gallery />
      <Cta />
      <FaqLinks />
    </>
  );
}
