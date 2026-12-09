import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import Icon from '../components/Icon';
import { Container, ContohBadge, Lightbox, Notice, PageHero } from '../components/ui';
import {
  fungsi, kecamatan, kepala, lambang, lambangMotto, LOGO, maklumat, menu, ministers, misi, nilaiLayanan, ruangLingkup, sejarah, struktur, tugas, visi, visiSource,
} from '../data/site';

const PROFIL_NAV = menu.find((m) => m.label === 'Profil').children;

export function useTitle(t) {
  useEffect(() => { document.title = `${t} · Kemenag Lampung Selatan`; }, [t]);
}

/** Kerangka halaman profil: judul + menu samping profil. */
function ProfilPage({ title, subtitle, children }) {
  useTitle(title);
  return (
    <>
      <PageHero title={title} subtitle={subtitle} crumbs={[['Profil', '/profil/sambutan'], [title]]} />
      <Container className="mt-8 grid grid-cols-1 gap-8 sm:mt-12 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-12">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <nav aria-label="Menu profil" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:grid lg:gap-1 lg:overflow-visible lg:rounded-[var(--radius-card)] lg:border lg:border-line lg:bg-surface lg:p-2 lg:px-2">
            {PROFIL_NAV.map((c) => (
              <NavLink key={c.href} to={c.href} className={({ isActive }) => `flex h-10 shrink-0 items-center gap-2.5 rounded-full px-4 text-sm font-medium transition lg:h-11 lg:rounded-xl ${isActive ? 'bg-primary text-on-primary' : 'border border-line bg-surface text-ink-2 hover:text-primary lg:border-0'}`}>
                {({ isActive }) => <><Icon name={c.icon} size={16} className={isActive ? 'text-accent' : 'text-primary'} />{c.label}</>}
              </NavLink>
            ))}
          </nav>
        </aside>
        <div className="min-w-0">{children}</div>
      </Container>
    </>
  );
}

export function Sambutan() {
  return (
    <ProfilPage title="Sambutan Kepala Kantor">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-[280px_minmax(0,1fr)]">
        <figure className="relative self-start overflow-hidden rounded-[var(--radius-card)] bg-gradient-to-b from-primary-soft to-surface-2" data-reveal="left">
          <img src={kepala.photo} alt={kepala.name} className="w-full object-contain" />
          <figcaption className="border-t border-line bg-surface p-4">
            <p className="font-bold text-ink">{kepala.name}</p>
            <p className="text-xs text-muted">{kepala.role}</p>
          </figcaption>
        </figure>
        <article className="prose-k" data-reveal="right">
          <p className="font-arabic text-2xl text-primary" lang="ar">السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللهِ وَبَرَكَاتُهُ</p>
          {kepala.greeting.map((t) => <p key={t}>{t}</p>)}
          <p>Kami terus berbenah agar layanan semakin mudah dijangkau. Melalui website ini, masyarakat dapat melihat persyaratan layanan, mengajukan surat dan permohonan informasi secara daring, memantau status layanan, serta memberikan penilaian atas pelayanan kami.</p>
          <p>Wassalamu’alaikum warahmatullahi wabarakatuh.</p>
          <p className="mt-6 font-semibold text-ink">{kepala.name}<br /><span className="text-sm font-normal text-muted">Kepala Kantor</span></p>
          <ContohBadge /> <span className="text-xs text-muted">Naskah sambutan menunggu persetujuan Kepala Kantor.</span>
        </article>
      </div>
    </ProfilPage>
  );
}

export function Sejarah() {
  return (
    <ProfilPage title="Sejarah Singkat" subtitle="Perjalanan Kementerian Agama sejak 1946 hingga hadir di Kabupaten Lampung Selatan.">
      <ol className="relative grid gap-5 border-l-2 border-primary/20 pl-6 sm:pl-8" data-stagger="80">
        {sejarah.map((t, i) => (
          <li key={t} className="relative">
            <span className="absolute -left-[33px] top-1 grid size-4 place-items-center rounded-full bg-accent ring-4 ring-bg sm:-left-[41px]" />
            <p className="text-xs font-bold uppercase tracking-wider text-primary">{['1946', 'Yogyakarta → Jakarta', 'Perubahan nama', 'Di daerah'][i]}</p>
            <p className="mt-1 leading-relaxed text-ink-2">{t}</p>
          </li>
        ))}
      </ol>
      <h2 className="mt-12 text-xl font-bold text-ink sm:text-2xl">Menteri Agama dari masa ke masa</h2>
      <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3" data-stagger="30">
        {ministers.map(([n, y], i) => (
          <div key={n + y} className={`flex items-center gap-3 rounded-xl border p-3 ${i === ministers.length - 1 ? 'border-primary bg-primary-soft' : 'border-line bg-surface'}`}>
            <span className={`grid size-9 shrink-0 place-items-center rounded-xl text-xs font-bold ${i === ministers.length - 1 ? 'bg-accent text-on-accent' : 'bg-surface-2 text-primary'}`}>{i + 1}</span>
            <span className="min-w-0"><span className="block truncate text-sm font-semibold text-ink">{n}</span><span className="text-xs text-muted">{y}</span></span>
          </div>
        ))}
      </div>
      <Notice tone="warn" className="mt-8" title="Sejarah Kankemenag Lampung Selatan">Situs lama hanya memuat sejarah Kementerian Agama RI. Riwayat berdirinya Kantor Kemenag Lampung Selatan dan daftar kepala kantor dari masa ke masa dapat ditambahkan admin.</Notice>
    </ProfilPage>
  );
}

export function TugasFungsi() {
  return (
    <ProfilPage title="Tugas dan Fungsi">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-[var(--radius-card)] bg-primary p-6 text-on-primary" data-reveal>
          <Icon name="shield" size={26} className="text-accent" />
          <p className="mt-4 text-xs font-bold uppercase tracking-wider text-white/70">Tugas</p>
          <p className="mt-1 text-lg font-semibold leading-snug">{tugas}</p>
        </div>
        <div className="rounded-[var(--radius-card)] border border-line bg-surface p-6" data-reveal>
          <Icon name="grid" size={26} className="text-primary" />
          <p className="mt-4 text-xs font-bold uppercase tracking-wider text-muted">Ruang lingkup</p>
          <p className="mt-1 leading-relaxed text-ink-2">{ruangLingkup}</p>
        </div>
      </div>
      <h2 className="mt-10 text-xl font-bold text-ink sm:text-2xl">Fungsi</h2>
      <ol className="mt-4 grid gap-2.5" data-stagger="50">
        {fungsi.map((f, i) => (
          <li key={f} className="flex gap-4 rounded-xl border border-line bg-surface p-4">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary-soft text-sm font-bold text-primary">{i + 1}</span>
            <span className="leading-relaxed text-ink-2">{f}</span>
          </li>
        ))}
      </ol>
    </ProfilPage>
  );
}

export function VisiMisi() {
  return (
    <ProfilPage title="Visi dan Misi">
      <div className="relative overflow-hidden rounded-[var(--radius-card)] bg-gradient-to-br from-primary to-nav-deep p-6 text-white sm:p-10" data-reveal>
        <div className="pattern-k absolute inset-0 text-white opacity-[.07]" style={{ '--pattern-size': '120px' }} />
        <div className="relative">
          <h2 className="text-lg font-bold text-accent">Visi</h2>
          <p className="mt-4 text-xl font-semibold leading-snug sm:text-3xl">“{visi}”</p>
          <p className="mt-4 text-sm text-white/65">{visiSource}</p>
        </div>
      </div>
      <h2 className="mt-10 text-xl font-bold text-ink sm:text-2xl">Misi</h2>
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2" data-stagger="60">
        {misi.map((m, i) => (
          <div key={m} className="rounded-[var(--radius-tile)] border border-line bg-surface p-5">
            <span className="text-3xl font-extrabold text-accent">{String(i + 1).padStart(2, '0')}</span>
            <p className="mt-2 font-medium leading-snug text-ink">{m}</p>
          </div>
        ))}
      </div>
    </ProfilPage>
  );
}

export function Struktur() {
  const [zoom, setZoom] = useState(false);
  return (
    <ProfilPage title="Struktur Organisasi" subtitle="Susunan organisasi Kantor Kementerian Agama Kabupaten Lampung Selatan.">
      <div className="overflow-x-auto pb-2">
        <div className="min-w-[640px]">
          <div className="mx-auto w-72 rounded-xl bg-primary p-4 text-center text-on-primary" data-reveal>
            <img src={kepala.photo} alt="" className="mx-auto size-16 rounded-full bg-white object-cover object-top" />
            <p className="mt-2 text-xs font-bold uppercase tracking-wider text-accent">Kepala Kantor</p>
            <p className="font-bold">{struktur.kepala}</p>
          </div>
          <div className="mx-auto h-8 w-px bg-line-strong" />
          <div className="mx-auto w-64 rounded-xl border-2 border-accent bg-accent-soft p-3 text-center" data-reveal>
            <p className="text-sm font-bold text-ink">{struktur.units[0]}</p>
            <p className="text-xs text-muted">Kepegawaian, keuangan, umum, humas</p>
          </div>
          <div className="mx-auto h-8 w-px bg-line-strong" />
          <div className="border-t border-line-strong" />
          <div className="mt-6 grid grid-cols-3 gap-3 lg:grid-cols-3 xl:grid-cols-5" data-stagger="40">
            {struktur.units.slice(1).map((u) => (
              <div key={u} className="rounded-xl border border-line bg-surface p-3 text-center">
                <span className="mx-auto grid size-9 place-items-center rounded-xl bg-primary-soft text-primary"><Icon name="users" size={17} /></span>
                <p className="mt-2 text-xs font-semibold leading-snug text-ink">{u}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-xl border border-dashed border-line-strong p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-muted">Kelompok jabatan fungsional</p>
            <div className="mt-2 flex flex-wrap gap-2">{struktur.fungsional.map((f) => <span key={f} className="rounded-full bg-surface-2 px-3 py-1 text-xs font-medium text-ink-2">{f}</span>)}</div>
          </div>
        </div>
      </div>
      <Notice tone="warn" className="mt-6" title="Perlu data dari kantor">Susunan disusun dari PMA Nomor 19 Tahun 2019 tentang organisasi Kantor Kemenag kabupaten/kota. Nama pejabat selain Kepala Kantor menunggu data resmi. Situs lama justru menampilkan bagan struktur Kementerian Agama RI (pusat).</Notice>
      <button type="button" onClick={() => setZoom(true)} className="group mt-6 block w-full overflow-hidden rounded-[var(--radius-card)] border border-line text-left">
        <img src="/images/struktur-kemenag-ri.webp" alt="Struktur organisasi Kementerian Agama RI" loading="lazy" className="w-full transition duration-700 group-hover:scale-[1.02]" />
        <p className="flex items-center justify-between bg-surface p-4 text-sm font-medium text-ink">Struktur Organisasi Kementerian Agama RI (pusat) <Icon name="search" size={16} className="text-primary" /></p>
      </button>
      {zoom && <Lightbox photos={[{ src: '/images/struktur-kemenag-ri.webp', caption: 'Struktur Organisasi Kementerian Agama RI' }]} index={0} onClose={() => setZoom(false)} />}
    </ProfilPage>
  );
}

export function Kua() {
  return (
    <ProfilPage title="KUA Kecamatan" subtitle="Kantor Urusan Agama melayani pencatatan nikah, rujuk, bimbingan keluarga, wakaf, dan arah kiblat di tingkat kecamatan.">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3" data-stagger="30">
        {kecamatan.map((k) => (
          <a key={k} href={`https://www.google.com/maps/search/${encodeURIComponent(`KUA ${k} Lampung Selatan`)}`} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 rounded-xl border border-line bg-surface p-4 transition hover:border-primary">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary group-hover:bg-primary group-hover:text-on-primary"><Icon name="landmark" size={19} /></span>
            <span className="min-w-0 flex-1"><span className="block font-semibold text-ink">KUA {k}</span><span className="text-xs text-muted">Kecamatan {k}</span></span>
            <Icon name="pin" size={16} className="text-muted group-hover:text-accent" />
          </a>
        ))}
      </div>
      <Notice className="mt-6" title="Layanan nikah">Pendaftaran nikah dilakukan melalui <a className="font-semibold text-primary underline" href="https://simkah4.kemenag.go.id" target="_blank" rel="noopener noreferrer">SIMKAH</a> atau langsung di KUA kecamatan tempat akad. Alamat dan kontak tiap KUA dapat dilengkapi admin.</Notice>
    </ProfilPage>
  );
}

export function Lambang() {
  return (
    <ProfilPage title="Lambang Kementerian Agama">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-[240px_minmax(0,1fr)]">
        <div className="self-start rounded-[var(--radius-card)] border border-line bg-surface p-8" data-reveal="zoom"><img src={LOGO} alt="Lambang Kementerian Agama" className="mx-auto w-full max-w-[200px]" /></div>
        <div className="grid gap-3" data-stagger="50">
          {lambang.map(([t, d]) => (
            <div key={t} className="rounded-xl border border-line bg-surface p-4">
              <p className="flex items-center gap-2 font-semibold text-ink"><span className="size-2 rounded-full bg-accent" />{t}</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-2">{d}</p>
            </div>
          ))}
        </div>
      </div>
      <blockquote className="mt-8 rounded-[var(--radius-card)] border-l-4 border-accent bg-primary-soft p-5 text-ink-2 sm:p-6">{lambangMotto}</blockquote>
    </ProfilPage>
  );
}

export function Maklumat() {
  const [zoom, setZoom] = useState(false);
  return (
    <ProfilPage title="Maklumat Pelayanan">
      <div className="relative overflow-hidden rounded-[var(--radius-card)] bg-gradient-to-br from-primary to-nav-deep p-6 text-white sm:p-10" data-reveal>
        <div className="pattern-k absolute inset-0 text-accent opacity-[.1]" style={{ '--pattern-size': '120px' }} />
        <div className="relative text-center">
          <img src={LOGO} alt="" className="mx-auto size-16" />
          <p className="mt-4 text-xs font-bold uppercase tracking-[.2em] text-accent">Maklumat Pelayanan</p>
          <p className="mx-auto mt-4 max-w-3xl text-lg font-medium leading-relaxed sm:text-2xl">“{maklumat}”</p>
          <p className="mt-5 text-sm text-white/70">Kantor Kementerian Agama Kabupaten Lampung Selatan</p>
        </div>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-5" data-stagger="60">
        {nilaiLayanan.map(([ic, t, d]) => (
          <div key={t} className="rounded-xl border border-line bg-surface p-4">
            <span className="grid size-10 place-items-center rounded-xl bg-accent text-on-accent"><Icon name={ic} size={18} /></span>
            <p className="mt-3 font-bold text-ink">{t}</p>
            <p className="mt-0.5 text-xs leading-snug text-muted">{d}</p>
          </div>
        ))}
      </div>
      <button type="button" onClick={() => setZoom(true)} className="mt-6 block overflow-hidden rounded-[var(--radius-card)] border border-line"><img src="/images/maklumat.webp" alt="Maklumat Pelayanan Kementerian Agama RI" loading="lazy" className="w-full" /></button>
      {zoom && <Lightbox photos={[{ src: '/images/maklumat.webp', caption: 'Maklumat Pelayanan Kementerian Agama RI' }]} index={0} onClose={() => setZoom(false)} />}
    </ProfilPage>
  );
}
