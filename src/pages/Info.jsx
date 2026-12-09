import { useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import Icon from '../components/Icon';
import { useTitle } from './Profil';
import {
  AgendaItem, Container, ContohBadge, EmptyState, Lightbox, NewsCard, Notice, PageHero, Pagination, PillLink, Sidebar,
} from '../components/ui';
import {
  agenda, announcements, articles, docCategories, documents, formatDate, formatNumber, gallery, galleryCategories, news, searchAll, statistik, waLink,
} from '../data/site';

const PER = 6;

function Chips({ options, value, onChange }) {
  return (
    <div className="no-scrollbar -mx-4 mb-6 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0" role="tablist">
      {options.map(([v, l]) => (
        <button key={v} type="button" role="tab" aria-selected={value === v} onClick={() => onChange(v)} className={`h-10 shrink-0 rounded-lg px-4 text-sm font-medium transition ${value === v ? 'bg-primary text-on-primary' : 'border border-line-strong bg-surface text-ink-2 hover:border-primary hover:text-primary'}`}>{l}</button>
      ))}
    </div>
  );
}

/* ---------------- Berita & artikel ---------------- */
export function NewsList({ kind = 'berita' }) {
  const isArt = kind === 'artikel';
  const all = isArt ? articles : news;
  const title = isArt ? 'Artikel' : 'Berita';
  useTitle(title);
  const cats = isArt ? [] : [...new Set(news.map((n) => n.category))];
  const [cat, setCat] = useState('');
  const [page, setPage] = useState(1);
  const rows = all.filter((n) => !cat || n.category === cat);
  const slice = rows.slice((page - 1) * PER, page * PER);
  return (
    <>
      <PageHero title={title} crumbs={[['Informasi', '/berita'], [title]]} subtitle={isArt ? 'Tulisan ASN, penyuluh, dan guru madrasah di lingkungan Kemenag Lampung Selatan.' : 'Kabar kegiatan Kantor Kementerian Agama Kabupaten Lampung Selatan.'} />
      <Container className="mt-8 grid grid-cols-1 gap-8 sm:mt-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          {!isArt && <Chips value={cat} onChange={(v) => { setCat(v); setPage(1); }} options={[['', 'Semua'], ...cats.map((c) => [c, c])]} />}
          {isArt ? (
            <div className="grid gap-4" data-stagger="60">
              {slice.map((a) => (
                <Link key={a.slug} to={`/artikel/${a.slug}`} className="group rounded-[var(--radius-card)] border border-line bg-surface p-5 transition hover:border-primary sm:p-6">
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted"><span className="font-semibold text-primary">{a.author}</span><span>{a.role}</span><span>· {formatDate(a.date)}</span><span>· {formatNumber(a.views)} kali dibaca</span></p>
                  <h2 className="mt-2 text-lg font-bold leading-snug text-ink group-hover:text-primary sm:text-xl">{a.title}</h2>
                  <p className="mt-2 line-clamp-2 text-sm text-muted">{a.excerpt}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">Baca artikel <Icon name="arrowRight" size={15} /></span>
                </Link>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2" data-stagger="60">{slice.map((n) => <NewsCard key={n.slug} item={n} />)}</div>
          )}
          {!rows.length && <EmptyState title="Belum ada tulisan">Coba pilih kategori lain.</EmptyState>}
          <Pagination page={page} total={Math.ceil(rows.length / PER)} onChange={setPage} />
        </div>
        <div className="lg:col-span-4"><Sidebar /></div>
      </Container>
    </>
  );
}

function Share({ title }) {
  const url = typeof location !== 'undefined' ? location.href : '';
  const [copied, setCopied] = useState(false);
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm font-semibold text-ink">Bagikan:</span>
      <a href={`https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`} target="_blank" rel="noopener noreferrer" className="grid size-10 place-items-center rounded-full border border-line-strong text-ink-2 hover:border-primary hover:text-primary" aria-label="Bagikan ke WhatsApp"><Icon name="whatsapp" size={17} /></a>
      <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer" className="grid size-10 place-items-center rounded-full border border-line-strong text-ink-2 hover:border-primary hover:text-primary" aria-label="Bagikan ke Facebook"><Icon name="facebook" size={17} /></a>
      <button type="button" onClick={() => { navigator.clipboard?.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 1800); }} className="h-10 rounded-full border border-line-strong px-4 text-sm text-ink-2 hover:border-primary hover:text-primary">{copied ? 'Tautan disalin ✓' : 'Salin tautan'}</button>
    </div>
  );
}

export function NewsDetail({ kind = 'berita' }) {
  const { slug } = useParams();
  const isArt = kind === 'artikel';
  const list = isArt ? articles : news;
  const item = list.find((n) => n.slug === slug);
  useTitle(item?.title || 'Tidak ditemukan');
  if (!item) return <NotFound />;
  const idx = list.indexOf(item);
  const next = list[idx + 1];
  return (
    <>
      <PageHero title={item.title} crumbs={[[isArt ? 'Artikel' : 'Berita', `/${kind}`], [isArt ? item.author : item.category]]}>
        <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-2">
          <span className="flex items-center gap-1.5"><Icon name="user" size={15} />{item.author}{item.role ? `, ${item.role}` : ''}</span>
          <span className="flex items-center gap-1.5"><Icon name="calendar" size={15} />{formatDate(item.date)}</span>
          <span className="flex items-center gap-1.5"><Icon name="eye" size={15} />{formatNumber(item.views)} kali dibaca</span>
        </p>
      </PageHero>
      <Container className="mt-8 grid grid-cols-1 gap-10 sm:mt-12 lg:grid-cols-12">
        <article className="lg:col-span-8">
          {item.thumb && <img src={item.thumb} alt="" className="mb-8 w-full rounded-[var(--radius-card)] object-cover" />}
          {item.contoh && <Notice tone="warn" className="mb-6" title="Isi ringkas">Judul, tanggal, dan foto berasal dari situs lama. Di situs lama tombol “Selengkapnya” tidak berfungsi, sehingga naskah lengkap perlu diunggah ulang oleh admin.</Notice>}
          <div className="prose-k text-base" dangerouslySetInnerHTML={{ __html: item.html }} />
          <div className="mt-10 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
            <Share title={item.title} />
            {next && <Link to={`/${kind}/${next.slug}`} className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">Berikutnya <Icon name="arrowRight" size={15} /></Link>}
          </div>
        </article>
        <div className="lg:col-span-4"><Sidebar exclude={slug} /></div>
      </Container>
    </>
  );
}

/* ---------------- Pengumuman & agenda ---------------- */
export function Pengumuman() {
  useTitle('Pengumuman');
  return (
    <>
      <PageHero title="Pengumuman" crumbs={[['Informasi', '/berita'], ['Pengumuman']]} subtitle="Informasi resmi terbaru untuk masyarakat, calon jemaah haji, dan pegawai." />
      <Container className="mt-8 grid grid-cols-1 gap-8 sm:mt-12 lg:grid-cols-12">
        <div className="grid content-start gap-3 lg:col-span-8" data-stagger="60">
          {[...announcements].sort((a, b) => b.date.localeCompare(a.date)).map((a) => (
            <div key={a.slug} className="flex flex-col gap-4 rounded-[var(--radius-card)] border border-line bg-surface p-5 sm:flex-row sm:items-center">
              <span className={`grid size-12 shrink-0 place-items-center rounded-xl ${a.important ? 'bg-accent text-on-accent' : 'bg-primary-soft text-primary'}`}><Icon name="bell" size={20} /></span>
              <div className="min-w-0 flex-1">
                <p className="flex flex-wrap items-center gap-2 text-xs text-muted"><span className="rounded-full bg-primary-soft px-2.5 py-0.5 font-semibold text-primary">{a.tag}</span>{formatDate(a.date)}{a.important && <span className="font-semibold text-danger">· Penting</span>}</p>
                <p className="mt-1.5 font-semibold leading-snug text-ink">{a.title}</p>
              </div>
              <button type="button" disabled title="Berkas menunggu diunggah admin" className="inline-flex h-10 shrink-0 items-center gap-2 rounded-lg border border-line-strong px-4 text-sm text-muted"><Icon name="download" size={15} />Lampiran</button>
            </div>
          ))}
          <Notice tone="warn">Judul pengumuman berasal dari situs lama. Di situs lama, setiap pengumuman hanya kembali ke halaman daftar dan tidak memiliki lampiran atau tanggal, sehingga tanggal di atas masih contoh.</Notice>
        </div>
        <div className="lg:col-span-4"><Sidebar /></div>
      </Container>
    </>
  );
}

export function Agenda() {
  useTitle('Agenda');
  return (
    <>
      <PageHero title="Agenda Kegiatan" crumbs={[['Informasi', '/berita'], ['Agenda']]} subtitle="Jadwal kegiatan Kantor Kementerian Agama Kabupaten Lampung Selatan." />
      <Container className="mt-8 max-w-5xl sm:mt-12">
        <Notice tone="warn" className="mb-6">Bagian “Agenda Kegiatan” di situs lama selalu kosong. Agenda di bawah adalah contoh tampilan dan dapat diisi admin.</Notice>
        <div className="grid gap-3" data-stagger="60">{agenda.map((a) => <AgendaItem key={a.title} item={a} />)}</div>
      </Container>
    </>
  );
}

/* ---------------- Galeri ---------------- */
export function Galeri() {
  useTitle('Galeri');
  const [cat, setCat] = useState('');
  const [idx, setIdx] = useState(null);
  const photos = gallery.filter((g) => !cat || g.category === cat);
  return (
    <>
      <PageHero title="Galeri Kegiatan" crumbs={[['Informasi', '/berita'], ['Galeri']]} subtitle={`${gallery.length} foto dokumentasi kegiatan.`} />
      <Container className="mt-8 sm:mt-12">
        <Chips value={cat} onChange={setCat} options={[['', 'Semua'], ...galleryCategories.map((c) => [c, c])]} />
        <div className="columns-2 gap-3 sm:columns-3 lg:columns-4 [&>*]:mb-3">
          {photos.map((p, k) => (
            <button key={p.src} type="button" onClick={() => setIdx(k)} className="group relative block w-full break-inside-avoid overflow-hidden rounded-[var(--radius-tile)] bg-surface-3 text-left">
              <img src={p.src} alt={p.caption} loading="lazy" className="w-full transition duration-700 group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-nav-deep/90 to-transparent p-3 pt-10 text-xs font-medium text-white opacity-0 transition group-hover:opacity-100 sm:text-sm">{p.caption}<span className="mt-0.5 block text-[11px] text-accent">{p.category}</span></span>
            </button>
          ))}
        </div>
        {idx !== null && <Lightbox photos={photos} index={idx} onClose={() => setIdx(null)} />}
      </Container>
    </>
  );
}

/* ---------------- Dokumen informasi publik ---------------- */
export function Informasi() {
  useTitle('Dokumen Informasi');
  const [cat, setCat] = useState('');
  const [q, setQ] = useState('');
  const rows = documents.filter((d) => (!cat || d.category === cat) && d.title.toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <PageHero title="Dokumen Informasi Publik" crumbs={[['Informasi', '/berita'], ['Dokumen']]} subtitle="Laporan keuangan, kepegawaian, data keagamaan, dan formulir layanan." />
      <Container className="mt-8 max-w-6xl sm:mt-12">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Chips value={cat} onChange={setCat} options={[['', `Semua (${documents.length})`], ...docCategories.map((c) => [c, c])]} />
          <label className="relative sm:w-72"><span className="sr-only">Cari dokumen</span><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari dokumen…" className="h-11 w-full rounded-full border border-line-strong bg-surface pl-11 pr-4 text-sm focus:border-primary focus:outline-none" /><Icon name="search" size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" /></label>
        </div>
        <div className="overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface">
          <ul className="divide-y divide-line">
            {rows.map((d) => (
              <li key={d.id} className="flex items-center gap-4 p-4 sm:px-5">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary-soft text-[10px] font-bold text-primary">PDF</span>
                <span className="min-w-0 flex-1"><span className="block font-semibold leading-snug text-ink">{d.title}</span><span className="text-xs text-muted">{d.category} · {d.year}</span></span>
                <Link to={`/ppid/permohonan?info=${encodeURIComponent(d.title)}`} className="hidden h-9 shrink-0 items-center gap-1.5 rounded-full border border-line-strong px-3.5 text-xs font-semibold text-ink-2 hover:border-primary hover:text-primary sm:inline-flex">Minta dokumen</Link>
                <span className="shrink-0 rounded-full bg-accent-soft px-2.5 py-1 text-[11px] font-semibold text-primary">Segera</span>
              </li>
            ))}
          </ul>
          {!rows.length && <div className="p-6"><EmptyState title="Dokumen tidak ditemukan" /></div>}
        </div>
        <Notice tone="warn" className="mt-6" title="Berkas belum tersedia">Di situs lama, daftar dokumen ini hanya berupa judul tanpa berkas yang bisa diunduh. Setelah admin mengunggah PDF, tombol unduh muncul otomatis. Sementara itu, masyarakat dapat meminta dokumen melalui permohonan informasi PPID.</Notice>
      </Container>
    </>
  );
}

/* ---------------- Statistik ---------------- */
function Bars({ data, unit = '', color = 'bg-primary' }) {
  const max = Math.max(...data.map(([, v]) => v));
  return (
    <div className="grid gap-3">
      {data.map(([k, v]) => (
        <div key={k}>
          <div className="mb-1 flex justify-between text-sm"><span className="font-medium text-ink">{k}</span><span className="tabular-nums text-muted">{formatNumber(v)}{unit}</span></div>
          <div className="h-2.5 overflow-hidden rounded-full bg-surface-2"><div className={`h-full rounded-full ${color}`} style={{ width: `${(v / max) * 100}%` }} /></div>
        </div>
      ))}
    </div>
  );
}
export function Statistik() {
  useTitle('Statistik');
  const s = statistik;
  const maxN = Math.max(...s.nikah.map(([, v]) => v));
  return (
    <>
      <PageHero title="Statistik Keagamaan" crumbs={[['Informasi', '/berita'], ['Statistik']]} subtitle="Data layanan keagamaan dan pendidikan Kabupaten Lampung Selatan." />
      <Container className="mt-8 sm:mt-12">
        <Notice tone="warn" className="mb-6" title="Angka contoh">Situs lama menampilkan gambar dasbor generik (“Kementerian Republik Indonesia”, data Mei 2024) yang bukan data Lampung Selatan. Angka di bawah adalah contoh tampilan; sumber resminya EMIS, SIMKAH, SIMAS, dan Siskohat.</Notice>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4" data-stagger="60">
          {s.ringkas.map(([ic, l, v]) => (
            <div key={l} className="rounded-[var(--radius-card)] border border-line bg-surface p-5"><Icon name={ic} size={24} className="text-primary" /><p className="mt-4 text-3xl font-extrabold tabular-nums text-ink">{formatNumber(v)}</p><p className="text-sm text-muted">{l}</p></div>
          ))}
        </div>
        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
          <section className="rounded-[var(--radius-card)] border border-line bg-surface p-5 sm:p-6"><h2 className="mb-5 flex items-center justify-between font-bold text-ink">Madrasah per jenjang <ContohBadge /></h2><Bars data={s.madrasah} /></section>
          <section className="rounded-[var(--radius-card)] border border-line bg-surface p-5 sm:p-6"><h2 className="mb-5 flex items-center justify-between font-bold text-ink">Komposisi umat beragama <ContohBadge /></h2><Bars data={s.umat} unit="%" color="bg-accent" /></section>
          <section className="rounded-[var(--radius-card)] border border-line bg-surface p-5 sm:p-6">
            <h2 className="mb-5 flex items-center justify-between font-bold text-ink">Peristiwa nikah per tahun <ContohBadge /></h2>
            <div className="flex h-48 items-end gap-3">
              {s.nikah.map(([y, v], k) => (
                <div key={y} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                  <span className="text-[11px] font-semibold tabular-nums text-ink">{(v / 1000).toFixed(1)}rb</span>
                  <div className={`w-full rounded-t-lg ${k === s.nikah.length - 1 ? 'bg-accent' : 'bg-primary'}`} style={{ height: `${(v / maxN) * 100}%` }} title={`${y}: ${formatNumber(v)}`} />
                  <span className="text-xs text-muted">{y}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </Container>
    </>
  );
}

/* ---------------- Cari & 404 ---------------- */
export function Cari() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || '';
  const [v, setV] = useState(q);
  useTitle(q ? `Cari “${q}”` : 'Cari');
  const results = useMemo(() => searchAll(q), [q]);
  return (
    <>
      <PageHero title={q ? `Hasil pencarian “${q}”` : 'Cari informasi'} crumbs={[['Cari']]}>
        <form onSubmit={(e) => { e.preventDefault(); setParams(v.trim() ? { q: v.trim() } : {}); }} className="mt-6 flex max-w-2xl gap-2">
          <label className="sr-only" htmlFor="cari">Kata kunci</label>
          <input id="cari" value={v} onChange={(e) => setV(e.target.value)} placeholder="Contoh: haji, mutasi, majelis taklim" className="h-12 min-w-0 flex-1 rounded-lg border border-line-strong bg-surface px-4 text-sm text-ink focus:border-primary focus:outline-none" />
          <button type="submit" className="h-12 shrink-0 rounded-full bg-primary px-6 text-sm font-semibold text-on-primary hover:bg-primary-ink">Cari</button>
        </form>
      </PageHero>
      <Container className="mt-8 max-w-4xl sm:mt-12">
        {q && <p className="mb-4 text-sm text-muted">{results.length} hasil ditemukan</p>}
        <div className="grid gap-3">
          {results.map((r) => (
            <Link key={r.type + r.title} to={r.to} className="group rounded-[var(--radius-tile)] border border-line bg-surface p-4 transition hover:border-primary sm:p-5">
              <span className="rounded-full bg-primary-soft px-2.5 py-0.5 text-[11px] font-semibold text-primary">{r.type}</span>
              <p className="mt-2 font-semibold text-ink group-hover:text-primary">{r.title}</p>
              <p className="mt-0.5 line-clamp-1 text-sm text-muted">{r.text}</p>
            </Link>
          ))}
        </div>
        {q && !results.length && <EmptyState icon="search" title="Tidak ada hasil">Coba kata kunci lain, atau <a href={waLink(`Assalamu'alaikum, saya mencari informasi tentang ${q}`)} className="font-semibold text-primary underline" target="_blank" rel="noopener noreferrer">tanya lewat WhatsApp</a>.</EmptyState>}
      </Container>
    </>
  );
}

export function NotFound() {
  useTitle('Halaman tidak ditemukan');
  return (
    <Container className="grid min-h-[60vh] place-items-center py-16 text-center">
      <div>
        <p className="text-7xl font-extrabold tracking-tight text-primary sm:text-9xl">4<span className="text-accent">0</span>4</p>
        <h1 className="mt-4 text-2xl font-bold text-ink">Halaman tidak ditemukan</h1>
        <p className="mt-2 text-muted">Alamat yang Anda buka mungkin sudah dipindahkan.</p>
        <div className="mt-6 flex justify-center gap-3"><PillLink to="/" variant="solid">Ke beranda</PillLink><PillLink to="/layanan">Daftar layanan</PillLink></div>
      </div>
    </Container>
  );
}
