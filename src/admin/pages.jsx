import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Icon from '../components/Icon';
import RichEditor from './RichEditor';
import SeoPanel from './Seo';
import Modal from './Modal';
import FileUpload from './FileUpload';
import SecurityPage from './Security';
import BackupPage from './Backup';
import { DateField, DateTimeField, Select, TimeField } from './Pickers';
import { contact, LOGO as BRAND_LOGO, ORG, serviceGroups } from '../data/site';
import { STATUS_LABEL, store, useCollection } from '../lib/store';
import {
  activity, adminAgenda, adminAlbums, adminAnnouncements, adminArticles, adminDocs, adminNews, adminServices, docCategories, newsCategories,
  recentActivity, ROLES, users as seedUsers, visitorStats,
} from './data';
import {
  Avatar, BarChart, Button, cn, DeltaPill, Empty, Field, IconBox, IconButton, inputCls, Legend, MeterBars, MiniBars, PageHeader, Pagination,
  Panel, PanelHeader, ring, SearchInput, Segmented, Sparkline, StatTile, StatusPill, Table, ThinProgress, Toast,
} from './ui';

const fmt = (v) => Number(v).toLocaleString('id-ID');
const sum = (a, k) => a.reduce((s, d) => s + d[k], 0);
const TODAY = '2026-12-10';
const shortDate = (iso) => (iso ? new Date(iso.replace(' ', 'T')).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) : '-');
const dangerBtn = 'hover:!bg-danger/10 hover:!text-danger';

/** Toast sederhana untuk aksi simulasi. */
function useToast() {
  const [text, setText] = useState('');
  const show = (t) => { setText(t); clearTimeout(show.t); show.t = setTimeout(() => setText(''), 2200); };
  return [text, show];
}

/** Daftar berfilter + berhalaman (dipakai beberapa tabel). */
function usePaged(rows, per = 10) {
  const [page, setPage] = useState(1);
  const pages = Math.max(1, Math.ceil(rows.length / per));
  const p = Math.min(page, pages);
  return { slice: rows.slice((p - 1) * per, p * per), page: p, pages, setPage };
}

function Switch({ on, onChange, label }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-label={label} onClick={() => onChange(!on)}
      className={cn('relative h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors', on ? 'bg-primary' : 'bg-line-strong')}>
      <span className={cn('absolute top-0.5 size-5 rounded-full bg-white transition-all', on ? 'left-[22px]' : 'left-0.5')} />
    </button>
  );
}

function ConfirmDelete({ what, onCancel, onConfirm }) {
  return (
    <Modal size="sm" icon="trash" title="Hapus data?" subtitle={what} onClose={onCancel}
      footer={<><Button variant="secondary" onClick={onCancel}>Batal</Button><Button icon="trash" className="!bg-danger hover:!bg-danger/90" onClick={onConfirm}>Hapus</Button></>}>
      <p className="text-sm text-ink-2">Data yang dihapus tidak tampil lagi di website. Pastikan sudah ada cadangan bila masih dibutuhkan.</p>
    </Modal>
  );
}

const DateChip = ({ iso }) => {
  const d = new Date(iso);
  return (
    <span className="grid w-11 shrink-0 place-items-center rounded-lg bg-primary-soft py-1 leading-none text-primary">
      <b className="text-base">{d.getDate()}</b><span className="text-[10px] uppercase">{d.toLocaleDateString('id-ID', { month: 'short' })}</span>
    </span>
  );
};

/* ------------------------------------------------------------------ */
/* Dashboard                                                            */
/* ------------------------------------------------------------------ */
const OPEN = ['baru', 'diterima', 'verifikasi', 'diproses'];

export function Dashboard() {
  const pengaduan = useCollection('pengaduan');
  const surat = useCollection('surat');
  const ppid = useCollection('ppid');
  const ikm = useCollection('ikm');
  const v7 = sum(activity.slice(-7), 'visits');
  const vPrev = sum(activity.slice(0, 7), 'visits');
  const change = Math.round(((v7 - vPrev) / vPrev) * 100);
  const published = adminNews.filter((n) => n.status === 'terbit').length;
  const upcoming = adminAgenda.filter((a) => a.date >= TODAY);
  const openAdu = pengaduan.filter((p) => OPEN.includes(p.status)).length;
  const ikmScore = ikm.length ? (ikm.flatMap((r) => r.scores).reduce((s, v) => s + v, 0) / ikm.flatMap((r) => r.scores).length) * 25 : 0;
  const queue = [
    ...pengaduan.map((x) => ({ ...x, kind: 'Pengaduan', title: x.subject, to: '/admin/pengaduan' })),
    ...surat.map((x) => ({ ...x, kind: 'Surat masuk', title: x.perihal, to: '/admin/surat' })),
    ...ppid.map((x) => ({ ...x, kind: 'PPID', title: x.info, to: '/admin/ppid' })),
  ].filter((x) => OPEN.includes(x.status)).sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description={`Halo, Administrator. Ringkasan layanan dan konten portal ${ORG}.`}
        actions={<>
          <Button variant="secondary" icon="calendar" to="/admin/agenda">Tambah agenda</Button>
          <Button variant="secondary" icon="inbox" to="/admin/pengaduan">Pengaduan</Button>
          <Button icon="plus" to="/admin/berita/baru">Tulis berita</Button>
        </>}
      />

      <div className="space-y-3 sm:space-y-4">
        <div className="grid grid-cols-1 gap-3 sm:gap-4 xl:grid-cols-12">
          <section aria-label="Statistik utama" className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:col-span-7">
            <StatTile title="Kunjungan hari ini" icon="eye" value={fmt(visitorStats.today)} delta={`${change > 0 ? '+' : ''}${change}%`} deltaTone={change < 0 ? 'danger' : 'success'}
              caption={<><b className="font-semibold text-ink">{fmt(visitorStats.yesterday)}</b> kunjungan kemarin</>} chart={<Sparkline values={activity.map((d) => d.visits)} />} />
            <StatTile title="Berita terbit" icon="newspaper" value={fmt(published)} delta={`+${sum(activity.slice(-7), 'posts')}`} to="/admin/berita"
              caption={<><b className="font-semibold text-ink">{adminArticles.length}</b> artikel & <b className="font-semibold text-ink">{adminAnnouncements.length}</b> pengumuman</>} chart={<MiniBars values={activity.map((d) => d.posts)} />} />
            <StatTile title="Pengaduan terbuka" icon="inbox" tone="accent" value={openAdu} delta={`${pengaduan.length} total`} deltaTone="mute" to="/admin/pengaduan"
              caption={<>Selesai <b className="font-semibold text-ink">{pengaduan.filter((p) => p.status === 'selesai').length}</b> pengaduan</>} chart={<ThinProgress value={pengaduan.length - openAdu} max={pengaduan.length || 1} />} />
            <StatTile title="Indeks kepuasan (IKM)" icon="star" tone="primary" value={ikmScore.toFixed(1)} suffix="/100" to="/admin/ikm"
              caption={<>Dari <b className="font-semibold text-ink">{ikm.length}</b> responden survei</>} chart={<MeterBars value={ikmScore} max={100} />} />
          </section>

          <Panel className="flex flex-col xl:col-span-5">
            <PanelHeader title="Kunjungan 14 hari" subtitle="Pengunjung website per hari" action={<Legend items={[{ label: 'Kunjungan', color: 'var(--brand)' }]} />} />
            <div className="flex items-center gap-3">
              <IconBox icon="activity" />
              <p className="text-[22px] font-semibold leading-none tracking-[-0.02em] tabular-nums sm:text-[30px]">{fmt(sum(activity, 'visits'))}</p>
              <DeltaPill tone={change < 0 ? 'danger' : 'success'}>{change > 0 ? '+' : ''}{change}%</DeltaPill>
            </div>
            <p className="mt-2 text-xs text-muted">Total kunjungan sepanjang waktu · <b className="font-semibold text-ink">{fmt(visitorStats.total)}</b></p>
            <div className="mt-4 flex-1"><BarChart data={activity} series={[{ key: 'visits', label: 'Kunjungan', color: 'var(--brand)' }]} height={200} /></div>
          </Panel>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:gap-4 xl:grid-cols-12">
          <Panel padding={false} className="overflow-hidden xl:col-span-8">
            <div className="px-4 pt-4 sm:px-5 sm:pt-5"><PanelHeader title="Perlu tindak lanjut" subtitle="Pengaduan, surat masuk, dan permohonan informasi yang belum selesai" /></div>
            <Table head={[['Nomor'], ['Perihal'], ['Jenis'], ['Status'], ['']]} empty={!queue.length && <Empty title="Semua layanan sudah ditangani" text="Tidak ada antrean yang terbuka." />}>
              {queue.slice(0, 6).map((x) => (
                <tr key={x.id} className="hover:bg-surface-2/50">
                  <td className="whitespace-nowrap font-mono text-xs text-ink-2">{x.id}</td>
                  <td><span className="line-clamp-1 max-w-[320px] font-medium text-ink">{x.title}</span><span className="block text-xs text-muted">{x.name} · {shortDate(x.date)}</span></td>
                  <td className="whitespace-nowrap text-muted">{x.kind}</td>
                  <td><StatusPill status={x.status} /></td>
                  <td><span className="flex justify-end"><Button variant="secondary" size="sm" to={x.to}>Buka</Button></span></td>
                </tr>
              ))}
            </Table>
          </Panel>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:col-span-4 xl:grid-cols-1">
            <Panel>
              <PanelHeader title="Agenda terdekat" subtitle={`${upcoming.length} kegiatan akan datang`} action={<Button variant="secondary" size="sm" to="/admin/agenda">Kelola</Button>} />
              <ol className="divide-y divide-line">
                {upcoming.slice(0, 3).map((a) => (
                  <li key={a.id} className="flex items-center gap-3 py-2.5">
                    <DateChip iso={a.date} />
                    <span className="min-w-0"><span className="line-clamp-1 text-[13px] font-semibold text-ink">{a.title}</span><span className="block text-xs text-muted">{a.time} · {a.type}</span></span>
                  </li>
                ))}
              </ol>
            </Panel>
            <Panel>
              <PanelHeader title="Berita terpopuler" subtitle="Berdasarkan jumlah dibaca" />
              <ul className="space-y-3">
                {[...adminNews].sort((a, b) => b.views - a.views).slice(0, 4).map((n, i, arr) => (
                  <li key={n.id}>
                    <div className="mb-1.5 flex justify-between gap-3 text-[13px]"><span className="truncate font-medium text-ink">{n.title}</span><span className="tabular-nums text-muted">{fmt(n.views)}</span></div>
                    <ThinProgress value={n.views} max={arr[0].views} />
                  </li>
                ))}
              </ul>
            </Panel>
          </div>
        </div>

        <Panel>
          <PanelHeader title="Aktivitas tim" subtitle="Perubahan terakhir oleh pengelola" />
          <ul className="grid grid-cols-1 gap-x-6 gap-y-1 md:grid-cols-2">
            {recentActivity.map(([ic, who, what, when]) => (
              <li key={what} className="flex items-center gap-3 py-2">
                <IconBox icon={ic} size="sm" />
                <span className="min-w-0 flex-1"><span className="block truncate text-[13px] text-ink-2">{who}</span><span className="block truncate text-[13px] font-semibold text-ink">{what}</span></span>
                <span className="shrink-0 text-xs text-muted">{when}</span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Berita, artikel, pengumuman (daftar konten)                          */
/* ------------------------------------------------------------------ */
function ContentList({ title, description, initial, addLabel, addTo, onAdd, viewBase, cols, head }) {
  const [rows, setRows] = useState(initial);
  const [q, setQ] = useState('');
  const [tab, setTab] = useState('semua');
  const [del, setDel] = useState(null);
  const [toast, show] = useToast();
  const filtered = useMemo(() => rows.filter((n) => (tab === 'semua' || n.status === tab) && n.title.toLowerCase().includes(q.toLowerCase())), [rows, q, tab]);
  const { slice, page, pages, setPage } = usePaged(filtered);
  const count = (s) => rows.filter((n) => n.status === s).length;
  const toggle = (n) => { setRows((r) => r.map((x) => (x.id === n.id ? { ...x, status: x.status === 'terbit' ? 'draf' : 'terbit' } : x))); show(n.status === 'terbit' ? 'Dikembalikan ke draf' : 'Diterbitkan'); };

  return (
    <div>
      <PageHeader title={title} description={description} actions={<Button icon="plus" to={addTo} onClick={onAdd && (() => onAdd(setRows, show))}>{addLabel}</Button>} />
      <Panel padding={false} className="overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-line px-4 py-3 sm:px-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="overflow-x-auto"><Segmented value={tab} onChange={(v) => { setTab(v); setPage(1); }} options={[['semua', 'Semua', rows.length], ['terbit', 'Terbit', count('terbit')], ['draf', 'Draf', count('draf')], ['jadwal', 'Terjadwal', count('jadwal')]]} /></div>
          <SearchInput value={q} onChange={(v) => { setQ(v); setPage(1); }} placeholder="Cari judul…" />
        </div>
        <Table head={[...head, ['Status'], ['']]} empty={!filtered.length && <Empty title="Tidak ada data" text="Coba kata kunci atau filter lain." />}>
          {slice.map((n) => (
            <tr key={n.id} className="hover:bg-surface-2/50">
              {cols(n)}
              <td><StatusPill status={n.status} /></td>
              <td>
                <span className="flex justify-end gap-1">
                  {viewBase && <IconButton icon="eye" label="Lihat di website" onClick={() => window.open(`${viewBase}${n.slug || ''}`, '_blank')} />}
                  <IconButton icon={n.status === 'terbit' ? 'file' : 'check'} label={n.status === 'terbit' ? 'Jadikan draf' : 'Terbitkan'} onClick={() => toggle(n)} />
                  <IconButton icon="trash" label="Hapus" className={dangerBtn} onClick={() => setDel(n)} />
                </span>
              </td>
            </tr>
          ))}
        </Table>
        <Pagination page={page} pages={pages} total={filtered.length} onPage={setPage} />
      </Panel>
      {del && <ConfirmDelete what={del.title} onCancel={() => setDel(null)} onConfirm={() => { setRows((r) => r.filter((x) => x.id !== del.id)); setDel(null); show('Data dihapus (simulasi)'); }} />}
      <Toast text={toast} />
    </div>
  );
}

export function NewsAdmin() {
  return (
    <ContentList title="Berita" description="Tulis, jadwalkan, dan kelola kabar kegiatan Kemenag Lampung Selatan." initial={adminNews} addLabel="Tulis berita" addTo="/admin/berita/baru" viewBase="/berita/"
      head={[['Judul'], ['Kategori'], ['Penulis'], ['Tanggal'], ['Dilihat', 'right']]}
      cols={(n) => <>
        <td><span className="flex items-center gap-3"><img src={n.thumb} alt="" className="size-11 shrink-0 rounded-lg object-cover" /><span className="line-clamp-2 max-w-[360px] font-medium text-ink">{n.title}</span></span></td>
        <td className="whitespace-nowrap text-muted">{n.category}</td>
        <td className="whitespace-nowrap text-muted">{n.author}</td>
        <td className="whitespace-nowrap text-muted">{shortDate(n.date)}</td>
        <td className="text-right font-semibold tabular-nums">{fmt(n.views)}</td>
      </>} />
  );
}

export function ArticlesAdmin() {
  return (
    <ContentList title="Artikel" description="Tulisan opini dan kajian dari ASN, penyuluh, dan guru madrasah." initial={adminArticles} addLabel="Tulis artikel" addTo="/admin/berita/baru?jenis=artikel" viewBase="/artikel/"
      head={[['Judul'], ['Penulis'], ['Tanggal'], ['Dilihat', 'right']]}
      cols={(n) => <>
        <td><span className="line-clamp-2 max-w-[420px] font-medium text-ink">{n.title}</span></td>
        <td><span className="block whitespace-nowrap text-ink-2">{n.author}</span><span className="block text-xs text-muted">{n.role}</span></td>
        <td className="whitespace-nowrap text-muted">{shortDate(n.date)}</td>
        <td className="text-right font-semibold tabular-nums">{fmt(n.views)}</td>
      </>} />
  );
}

export function AnnouncementsAdmin() {
  const [open, setOpen] = useState(false);
  const [adder, setAdder] = useState(null);
  const [form, setForm] = useState({ title: '', tag: 'Umum', date: TODAY, important: false });
  return (
    <>
      <ContentList title="Pengumuman" description="Pengumuman resmi: rekrutmen, hasil seleksi, jadwal layanan, dan edaran." initial={adminAnnouncements} addLabel="Buat pengumuman" viewBase="/pengumuman"
        onAdd={(setRows, show) => { setAdder(() => (item) => { setRows((r) => [item, ...r]); show('Pengumuman diterbitkan (simulasi)'); }); setOpen(true); }}
        head={[['Judul'], ['Label'], ['Tanggal']]}
        cols={(n) => <>
          <td><span className="flex items-center gap-2"><span className="line-clamp-2 max-w-[420px] font-medium text-ink">{n.title}</span>{n.important && <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[11px] font-semibold text-on-accent">Penting</span>}</span></td>
          <td className="whitespace-nowrap text-muted">{n.tag}</td>
          <td className="whitespace-nowrap text-muted">{shortDate(n.date)}</td>
        </>} />
      {open && (
        <Modal size="md" icon="bell" title="Buat pengumuman" subtitle="Tampil di beranda dan halaman Pengumuman." onClose={() => setOpen(false)}
          footer={<><Button variant="secondary" onClick={() => setOpen(false)}>Batal</Button><Button icon="check" disabled={!form.title.trim()} onClick={() => { adder({ ...form, id: Date.now(), slug: '', status: 'terbit' }); setOpen(false); setForm({ title: '', tag: 'Umum', date: TODAY, important: false }); }}>Terbitkan</Button></>}>
          <div className="space-y-4">
            <Field label="Judul pengumuman"><input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className={inputCls} placeholder="Contoh: Jadwal Pelayanan PTSP Libur Akhir Tahun" /></Field>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Label"><Select value={form.tag} onChange={(tag) => setForm({ ...form, tag })} options={['Umum', 'Haji', 'Kepegawaian', 'Pendidikan', 'Bimas Islam']} /></Field>
              <Field label="Tanggal"><DateField value={form.date} onChange={(date) => setForm({ ...form, date })} /></Field>
            </div>
            <div className="flex items-center justify-between gap-4 rounded-xl p-3 ring-1 ring-inset ring-line">
              <span><span className="block text-sm font-medium text-ink">Tandai penting</span><span className="block text-xs text-muted">Disorot dengan warna kuning di website.</span></span>
              <Switch on={form.important} onChange={(important) => setForm({ ...form, important })} label="Tandai penting" />
            </div>
            <FileUpload accept=".pdf,image/*" maxSize={10} compact title="Lampiran (opsional)" buttonText="Pilih file" />
          </div>
        </Modal>
      )}
    </>
  );
}

export function NewsEditor() {
  const nav = useNavigate();
  const [toast, show] = useToast();
  const isArticle = new URLSearchParams(window.location.search).get('jenis') === 'artikel';
  const [title, setTitle] = useState('');
  const [cat, setCat] = useState(isArticle ? 'Artikel' : newsCategories[0]);
  const [when, setWhen] = useState('');
  const [html, setHtml] = useState('');
  const back = isArticle ? '/admin/artikel' : '/admin/berita';
  return (
    <div>
      <PageHeader eyebrow={isArticle ? 'Artikel' : 'Berita'} title={isArticle ? 'Tulis artikel' : 'Tulis berita'} description="Tulisan tersimpan sebagai draf sampai diterbitkan."
        actions={<><Button variant="secondary" onClick={() => show('Draf disimpan (simulasi)')}>Simpan draf</Button><Button icon="check" disabled={!title.trim()} onClick={() => { show('Diterbitkan (simulasi)'); setTimeout(() => nav(back), 900); }}>Terbitkan</Button></>} />
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <Panel className="space-y-4 xl:col-span-8">
          <Field label="Judul"><input value={title} onChange={(e) => setTitle(e.target.value)} className={cn(inputCls, 'h-12 text-base font-medium')} placeholder="Contoh: Kemenag Lampung Selatan Gelar Bimbingan Perkawinan…" /></Field>
          <div><span className="mb-1.5 block text-[13px] font-medium text-ink">Isi</span><RichEditor placeholder="KALIANDA – Tulis paragraf pembuka di sini…" minHeight={420} onChange={setHtml} /></div>
        </Panel>
        <div className="space-y-4 xl:col-span-4">
          <Panel className="space-y-4">
            <PanelHeader title="Pengaturan terbit" className="!mb-0" />
            <Field label="Kategori"><Select value={cat} onChange={setCat} options={isArticle ? ['Artikel', 'Opini', 'Kajian'] : [...newsCategories, 'Haji & Umrah', 'Pendidikan Madrasah', 'Bimas Islam']} /></Field>
            <Field label="Jadwal terbit" hint="Kosongkan untuk terbit sekarang."><DateTimeField value={when} onChange={setWhen} placeholder="Terbit sekarang" /></Field>
            <Field label="Tag"><input className={inputCls} placeholder="madrasah, KUA, haji" /></Field>
          </Panel>
          <Panel>
            <PanelHeader title="SEO otomatis" subtitle="Dibuat dari judul & isi" />
            <SeoPanel title={title} html={html} category={cat} basePath={isArticle ? '/artikel/' : '/berita/'} />
          </Panel>
          <Panel>
            <PanelHeader title="Foto sampul" subtitle="Otomatis dikompres & diubah ke WebP." />
            <FileUpload accept="image/*" maxSize={5} title="Seret foto sampul ke sini" buttonText="Pilih foto" onFiles={(f) => f.length && show('Foto sampul diunggah (simulasi)')} />
          </Panel>
        </div>
      </div>
      <Toast text={toast} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Agenda                                                               */
/* ------------------------------------------------------------------ */
const AGENDA_TYPES = ['Rapat', 'Bimas Islam', 'Pendidikan', 'Haji & Umrah', 'Kepegawaian', 'Umum'];

export function AgendaAdmin() {
  const [rows, setRows] = useState(adminAgenda);
  const [edit, setEdit] = useState(null);
  const [del, setDel] = useState(null);
  const [toast, show] = useToast();
  const blank = { title: '', date: '', time: '09:00', place: '', type: 'Rapat' };
  const save = () => {
    const item = { ...edit, time: edit.time.includes('WIB') ? edit.time : `${edit.time.replace(':', '.')} WIB`, title: edit.title || 'Agenda baru', date: edit.date || TODAY };
    setRows((r) => (edit.id ? r.map((x) => (x.id === edit.id ? item : x)) : [...r, { ...item, id: Date.now() }]).sort((a, b) => a.date.localeCompare(b.date)));
    show(edit.id ? 'Agenda diperbarui (simulasi)' : 'Agenda ditambahkan (simulasi)');
    setEdit(null);
  };
  return (
    <div>
      <PageHeader title="Agenda" description="Jadwal rapat, pembinaan, bimbingan perkawinan, dan kegiatan kantor." actions={<Button icon="plus" onClick={() => setEdit(blank)}>Tambah agenda</Button>} />
      <Panel padding={false} className="overflow-hidden">
        <Table head={[['Tanggal'], ['Kegiatan'], ['Tempat'], ['Jenis'], ['Status'], ['']]} empty={!rows.length && <Empty title="Belum ada agenda" />}>
          {rows.map((a) => (
            <tr key={a.id} className="hover:bg-surface-2/50">
              <td><span className="flex items-center gap-3"><DateChip iso={a.date} /><span className="whitespace-nowrap text-muted">{a.time}</span></span></td>
              <td className="max-w-[360px] font-medium text-ink">{a.title}</td>
              <td className="text-muted">{a.place}</td>
              <td className="whitespace-nowrap text-muted">{a.type}</td>
              <td><StatusPill status={a.date >= TODAY ? 'akan' : 'selesai'} /></td>
              <td><span className="flex justify-end gap-1"><IconButton icon="edit" label="Ubah" onClick={() => setEdit({ ...a, time: a.time.replace(' WIB', '').replace('.', ':') })} /><IconButton icon="trash" label="Hapus" className={dangerBtn} onClick={() => setDel(a)} /></span></td>
            </tr>
          ))}
        </Table>
      </Panel>
      {edit && (
        <Modal size="md" icon="calendar" title={edit.id ? 'Ubah agenda' : 'Tambah agenda'} onClose={() => setEdit(null)}
          footer={<><Button variant="secondary" onClick={() => setEdit(null)}>Batal</Button><Button icon="check" onClick={save}>Simpan</Button></>}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2"><Field label="Nama kegiatan"><input value={edit.title} onChange={(e) => setEdit({ ...edit, title: e.target.value })} className={inputCls} placeholder="Rapat Koordinasi Kepala KUA…" /></Field></div>
            <Field label="Tanggal"><DateField value={edit.date} onChange={(date) => setEdit({ ...edit, date })} /></Field>
            <Field label="Jam"><TimeField value={edit.time} onChange={(time) => setEdit({ ...edit, time })} /></Field>
            <Field label="Jenis"><Select value={edit.type} onChange={(type) => setEdit({ ...edit, type })} options={AGENDA_TYPES} /></Field>
            <Field label="Tempat"><input value={edit.place} onChange={(e) => setEdit({ ...edit, place: e.target.value })} className={inputCls} placeholder="Aula Kemenag Lampung Selatan" /></Field>
          </div>
        </Modal>
      )}
      {del && <ConfirmDelete what={del.title} onCancel={() => setDel(null)} onConfirm={() => { setRows((r) => r.filter((x) => x.id !== del.id)); setDel(null); show('Agenda dihapus (simulasi)'); }} />}
      <Toast text={toast} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Dokumen informasi publik                                             */
/* ------------------------------------------------------------------ */
export function DocsAdmin() {
  const [rows, setRows] = useState(adminDocs);
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('');
  const [toast, show] = useToast();
  const [seoDoc, setSeoDoc] = useState(null);
  const [up, setUp] = useState(null);
  const [upCat, setUpCat] = useState(docCategories[0]);
  const filtered = rows.filter((d) => (!cat || d.category === cat) && d.title.toLowerCase().includes(q.toLowerCase()));
  const { slice, page, pages, setPage } = usePaged(filtered);
  const missing = rows.filter((d) => d.status === 'nofile').length;
  return (
    <div>
      <PageHeader title="Dokumen" description="Dokumen informasi publik dan formulir yang dapat diunduh masyarakat." actions={<Button icon="plus" onClick={() => setUp({})}>Unggah dokumen</Button>} />
      {missing > 0 && (
        <div className="mb-4 flex items-start gap-3 rounded-2xl bg-accent-soft p-4 text-sm text-on-accent">
          <Icon name="bell" size={18} className="mt-0.5 shrink-0" />
          <p><b>{missing} dokumen belum memiliki file.</b> Di situs lama, judul-judul ini tampil tanpa tautan unduhan. Unggah file aslinya agar dapat diakses publik.</p>
        </div>
      )}
      <Panel padding={false} className="overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-line px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <Select value={cat} onChange={(v) => { setCat(v); setPage(1); }} className="sm:w-64" options={[{ value: '', label: `Semua kategori (${rows.length})` }, ...docCategories]} />
          <SearchInput value={q} onChange={(v) => { setQ(v); setPage(1); }} placeholder="Cari dokumen…" />
        </div>
        <Table head={[['Dokumen'], ['Kategori'], ['Ukuran'], ['Status'], ['Diunduh', 'right'], ['']]} empty={!filtered.length && <Empty title="Dokumen tidak ditemukan" />}>
          {slice.map((d) => (
            <tr key={d.id} className="hover:bg-surface-2/50">
              <td><span className="flex items-center gap-3"><span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary-soft text-[10px] font-bold text-primary">PDF</span><span className="line-clamp-1 max-w-[380px] font-medium text-ink">{d.title}</span></span></td>
              <td className="whitespace-nowrap text-muted">{d.category}</td>
              <td className="whitespace-nowrap tabular-nums text-muted">{d.status === 'nofile' ? '-' : d.size}</td>
              <td><StatusPill status={d.status} /></td>
              <td className="text-right font-semibold tabular-nums">{fmt(d.downloads)}</td>
              <td><span className="flex justify-end gap-1">
                <button type="button" onClick={() => setSeoDoc(d)} className="h-8 cursor-pointer rounded-lg px-2.5 text-xs font-semibold text-primary hover:bg-primary-soft">SEO</button>
                <IconButton icon="upload" label="Unggah file" onClick={() => { setUpCat(d.category); setUp(d); }} />
                <IconButton icon="trash" label="Hapus" className={dangerBtn} onClick={() => { setRows((r) => r.filter((x) => x.id !== d.id)); show('Dokumen dihapus (simulasi)'); }} />
              </span></td>
            </tr>
          ))}
        </Table>
        <Pagination page={page} pages={pages} total={filtered.length} onPage={setPage} />
      </Panel>
      {up && (
        <Modal size="md" icon="folder" title={up.id ? 'Unggah file dokumen' : 'Unggah dokumen'} subtitle={up.title || 'Dokumen langsung tampil di halaman Informasi website.'} onClose={() => setUp(null)}
          footer={<><Button variant="secondary" onClick={() => setUp(null)}>Batal</Button><Button icon="check" onClick={() => {
            if (up.id) setRows((r) => r.map((x) => (x.id === up.id ? { ...x, status: 'terbit', category: upCat } : x)));
            setUp(null); show('Dokumen diunggah (simulasi)');
          }}>Simpan</Button></>}>
          <div className="space-y-4">
            <Field label="Kategori"><Select value={upCat} onChange={setUpCat} options={docCategories} /></Field>
            {!up.id && <Field label="Judul dokumen"><input className={inputCls} placeholder="Otomatis dari nama file bila dikosongkan" /></Field>}
            <FileUpload accept=".pdf,.doc,.docx,.xls,.xlsx" multiple={!up.id} maxFiles={10} maxSize={20} title="Seret dokumen ke sini" buttonText="Pilih dokumen" />
          </div>
        </Modal>
      )}
      {seoDoc && (
        <Modal size="md" icon="globe" title="SEO dokumen" subtitle={seoDoc.title} onClose={() => setSeoDoc(null)}
          footer={<><Button variant="secondary" onClick={() => setSeoDoc(null)}>Batal</Button><Button icon="check" onClick={() => { setSeoDoc(null); show('SEO dokumen disimpan (simulasi)'); }}>Simpan</Button></>}>
          <SeoPanel title={seoDoc.title} category={seoDoc.category} basePath="/informasi/" html={`<p>Dokumen ${seoDoc.category} ${seoDoc.title} diterbitkan oleh ${ORG} dan dapat diunduh gratis sebagai bagian dari keterbukaan informasi publik (PPID).</p>`} />
        </Modal>
      )}
      <Toast text={toast} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Galeri                                                               */
/* ------------------------------------------------------------------ */
export function GalleryAdmin() {
  const [toast, show] = useToast();
  const [up, setUp] = useState(false);
  return (
    <div>
      <PageHeader title="Galeri" description="Album foto kegiatan kantor, KUA, madrasah, dan penyelenggaraan haji." actions={<Button icon="plus" onClick={() => setUp(true)}>Album baru</Button>} />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
        {adminAlbums.map((it) => (
          <Panel key={it.id} padding={false} className="group overflow-hidden">
            <div className="relative aspect-video overflow-hidden bg-surface-2">
              <img src={it.cover} alt="" loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="flex items-start justify-between gap-2 p-4">
              <div className="min-w-0">
                <p className="line-clamp-2 text-[13px] font-semibold text-ink">{it.title}</p>
                <p className="mt-1 text-xs text-muted">{it.count} foto</p>
              </div>
              <IconButton icon="upload" label="Tambah foto" className="size-8" onClick={() => setUp(true)} />
            </div>
          </Panel>
        ))}
      </div>
      {up && (
        <Modal size="md" icon="image" title="Unggah foto" onClose={() => setUp(false)}
          footer={<><Button variant="secondary" onClick={() => setUp(false)}>Batal</Button><Button icon="check" onClick={() => { setUp(false); show('Foto diunggah (simulasi)'); }}>Simpan</Button></>}>
          <div className="space-y-4">
            <Field label="Nama album"><input className={inputCls} placeholder="Bimbingan Perkawinan KUA Kalianda…" /></Field>
            <FileUpload accept="image/*" multiple maxFiles={50} maxSize={10} title="Seret foto kegiatan ke sini" hint="JPG, PNG, WebP · maks. 10 MB per foto · hingga 50 foto" buttonText="Pilih foto" />
          </div>
        </Modal>
      )}
      <Toast text={toast} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Standar layanan                                                      */
/* ------------------------------------------------------------------ */
export function ServicesAdmin() {
  const [rows, setRows] = useState(adminServices);
  const [group, setGroup] = useState('');
  const [q, setQ] = useState('');
  const [edit, setEdit] = useState(null);
  const [toast, show] = useToast();
  const filtered = rows.filter((s) => (!group || s.group === group) && s.title.toLowerCase().includes(q.toLowerCase()));
  const { slice, page, pages, setPage } = usePaged(filtered, 12);
  const save = () => { setRows((r) => r.map((x) => (x.id === edit.id ? { ...edit, reqs: edit.reqsText.split('\n').map((t) => t.trim()).filter(Boolean) } : x))); setEdit(null); show('Standar layanan disimpan (simulasi)'); };
  return (
    <div>
      <PageHeader title="Standar layanan" description="Persyaratan, waktu, dan biaya setiap layanan yang tampil di halaman Layanan." />
      <Panel padding={false} className="overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-line px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <Select value={group} onChange={(v) => { setGroup(v); setPage(1); }} className="sm:w-72" options={[{ value: '', label: `Semua kelompok (${rows.length})` }, ...serviceGroups]} />
          <SearchInput value={q} onChange={(v) => { setQ(v); setPage(1); }} placeholder="Cari layanan…" />
        </div>
        <Table head={[['Layanan'], ['Kelompok'], ['Waktu'], ['Biaya'], ['Syarat', 'right'], ['Tampil'], ['']]} empty={!filtered.length && <Empty title="Layanan tidak ditemukan" />}>
          {slice.map((s) => (
            <tr key={s.id} className="hover:bg-surface-2/50">
              <td><span className="flex items-center gap-3"><IconBox icon={s.icon} size="sm" /><span className="min-w-0"><span className="line-clamp-1 max-w-[320px] font-medium text-ink">{s.title}</span>{s.contoh && <span className="text-[11px] text-muted">Persyaratan contoh · perlu verifikasi</span>}</span></span></td>
              <td className="whitespace-nowrap text-muted">{s.group}</td>
              <td className="whitespace-nowrap text-muted">{s.time}</td>
              <td className="whitespace-nowrap text-muted">{s.fee}</td>
              <td className="text-right tabular-nums text-ink-2">{s.reqs?.length || 0}</td>
              <td><Switch on={s.active} label={`Tampilkan ${s.title}`} onChange={(active) => { setRows((r) => r.map((x) => (x.id === s.id ? { ...x, active } : x))); show(active ? 'Layanan ditampilkan' : 'Layanan disembunyikan'); }} /></td>
              <td><span className="flex justify-end gap-1"><IconButton icon="eye" label="Lihat di website" onClick={() => window.open(`/layanan/${s.slug}`, '_blank')} /><IconButton icon="edit" label="Ubah" onClick={() => setEdit({ ...s, reqsText: (s.reqs || []).join('\n') })} /></span></td>
            </tr>
          ))}
        </Table>
        <Pagination page={page} pages={pages} total={filtered.length} onPage={setPage} />
      </Panel>
      {edit && (
        <Modal size="lg" icon={edit.icon} title="Ubah standar layanan" subtitle={edit.group} onClose={() => setEdit(null)}
          footer={<><Button variant="secondary" onClick={() => setEdit(null)}>Batal</Button><Button icon="check" onClick={save}>Simpan</Button></>}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2"><Field label="Nama layanan"><input value={edit.title} onChange={(e) => setEdit({ ...edit, title: e.target.value })} className={inputCls} /></Field></div>
            <Field label="Waktu penyelesaian"><input value={edit.time} onChange={(e) => setEdit({ ...edit, time: e.target.value })} className={inputCls} /></Field>
            <Field label="Biaya/tarif"><input value={edit.fee} onChange={(e) => setEdit({ ...edit, fee: e.target.value })} className={inputCls} /></Field>
            <div className="sm:col-span-2"><Field label="Persyaratan" hint="Satu persyaratan per baris."><textarea rows={7} value={edit.reqsText} onChange={(e) => setEdit({ ...edit, reqsText: e.target.value })} className={cn(inputCls, 'h-auto py-2.5')} /></Field></div>
          </div>
        </Modal>
      )}
      <Toast text={toast} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Kotak masuk layanan: pengaduan, surat, PPID, pesan                   */
/* ------------------------------------------------------------------ */
function InboxAdmin({ collection, title, description, statuses, subject, details, publicNote = true }) {
  const rows = useCollection(collection);
  const [tab, setTab] = useState('semua');
  const [q, setQ] = useState('');
  const [selId, setSelId] = useState(rows[0]?.id);
  const [reply, setReply] = useState('');
  const [del, setDel] = useState(false);
  const [toast, show] = useToast();
  const filtered = rows.filter((r) => (tab === 'semua' || r.status === tab) && `${r.id} ${r.name} ${subject(r)}`.toLowerCase().includes(q.toLowerCase()));
  const sel = rows.find((r) => r.id === selId) || filtered[0];
  const pick = (r) => { setSelId(r.id); setReply(r.reply || ''); if (r.status === 'baru' && collection === 'pesan') store.update(collection, r.id, { status: 'dibaca' }); };
  const setStatus = (status) => { store.update(collection, sel.id, { status, updated: new Date().toISOString() }); show(`Status diubah menjadi ${STATUS_LABEL[status] || status}`); };

  return (
    <div>
      <PageHeader title={title} description={description} />
      <Panel padding={false} className="mb-4 overflow-hidden">
        <div className="flex flex-col gap-3 px-4 py-3 sm:px-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="overflow-x-auto"><Segmented value={tab} onChange={setTab} options={[['semua', 'Semua', rows.length], ...statuses.map((s) => [s, STATUS_LABEL[s] || s, rows.filter((r) => r.status === s).length])]} /></div>
          <SearchInput value={q} onChange={setQ} placeholder="Cari nomor, nama, perihal…" />
        </div>
      </Panel>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Panel padding={false} className="overflow-hidden lg:col-span-5">
          {filtered.length ? (
            <ul className="divide-y divide-line">
              {filtered.map((m) => (
                <li key={m.id}>
                  <button type="button" onClick={() => pick(m)} className={cn('flex w-full cursor-pointer items-start gap-3 px-4 py-3.5 text-left transition-colors sm:px-5', sel?.id === m.id ? 'bg-surface-2' : 'hover:bg-surface-2/50')}>
                    <Avatar name={m.name || 'Anonim'} size={36} />
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-2"><span className={cn('truncate text-[13px]', m.status === 'baru' ? 'font-semibold text-ink' : 'font-medium text-ink-2')}>{m.name}</span><span className="shrink-0 text-[11px] text-muted">{shortDate(m.date)}</span></span>
                      <span className="mt-0.5 block truncate text-[13px] text-muted">{subject(m)}</span>
                      <span className="mt-1.5 flex items-center gap-2"><span className="font-mono text-[11px] text-muted">{m.id}</span><StatusPill status={m.status} /></span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ) : <Empty title="Tidak ada data" text="Coba filter atau kata kunci lain." />}
        </Panel>
        {sel && (
          <Panel className="lg:col-span-7">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-4">
              <div className="flex min-w-0 items-center gap-3"><Avatar name={sel.name || 'Anonim'} size={40} /><div className="min-w-0"><p className="truncate font-semibold text-ink">{sel.name}</p><p className="truncate text-xs text-muted">{sel.contact || '-'} · {sel.date}</p></div></div>
              <div className="flex items-center gap-2"><span className="font-mono text-xs text-muted">{sel.id}</span><StatusPill status={sel.status} /></div>
            </div>
            <h2 className="mt-4 text-lg font-semibold text-ink">{subject(sel)}</h2>
            <dl className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {details(sel).filter(([, v]) => v).map(([k, v, wide]) => (
                <div key={k} className={cn('rounded-xl bg-surface-2 p-3', wide && 'sm:col-span-2')}><dt className="text-xs text-muted">{k}</dt><dd className="mt-0.5 whitespace-pre-line text-sm text-ink">{v}</dd></div>
              ))}
            </dl>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-[220px_1fr]">
              <Field label="Ubah status"><Select value={sel.status} onChange={setStatus} options={statuses.map((s) => ({ value: s, label: STATUS_LABEL[s] || s }))} /></Field>
              <Field label={publicNote ? 'Tanggapan untuk pemohon' : 'Balasan'} hint={publicNote ? 'Tampil di halaman Cek Status (Lacak) untuk nomor ini.' : `Dikirim ke ${sel.contact}.`}>
                <textarea rows={4} value={reply} onChange={(e) => setReply(e.target.value)} className={cn(inputCls, 'h-auto py-2.5')} placeholder="Tulis tanggapan…" />
              </Field>
            </div>
            <div className="mt-3 flex flex-wrap justify-end gap-2">
              <Button variant="secondary" icon="trash" className={dangerBtn} onClick={() => setDel(true)}>Hapus</Button>
              <Button icon="send" disabled={!reply.trim()} onClick={() => {
                store.update(collection, sel.id, { reply: reply.trim(), status: collection === 'pesan' ? 'dibalas' : sel.status === 'baru' || sel.status === 'diterima' ? 'diproses' : sel.status });
                show(publicNote ? 'Tanggapan disimpan & tampil di Cek Status' : 'Balasan terkirim (simulasi)');
              }}>Simpan tanggapan</Button>
            </div>
          </Panel>
        )}
      </div>
      {del && sel && <ConfirmDelete what={`${sel.id} · ${subject(sel)}`} onCancel={() => setDel(false)} onConfirm={() => { store.remove(collection, sel.id); setDel(false); setSelId(null); show('Data dihapus'); }} />}
      <Toast text={toast} />
    </div>
  );
}

export const ComplaintsAdmin = () => (
  <InboxAdmin collection="pengaduan" title="Pengaduan masyarakat" description="Pengaduan dari formulir website. Tanggapan tampil di halaman Cek Status sesuai nomor tiket."
    statuses={['baru', 'diproses', 'selesai', 'ditolak']} subject={(r) => r.subject}
    details={(r) => [['Kategori', r.category], ['Lokasi kejadian', r.location], ['Identitas', r.anonymous ? 'Dirahasiakan (anonim)' : 'Dicantumkan'], ['Uraian pengaduan', r.message, true]]} />
);

export const LettersAdmin = () => (
  <InboxAdmin collection="surat" title="Surat masuk online" description="Surat yang dikirim lewat layanan Surat Masuk. Nomor agenda dipakai pemohon untuk cek status."
    statuses={['diterima', 'verifikasi', 'diproses', 'selesai', 'ditolak']} subject={(r) => r.perihal}
    details={(r) => [['Instansi/lembaga', r.instansi], ['Lampiran', r.file], ['Ringkasan isi', r.isi, true]]} />
);

export const PpidAdmin = () => (
  <InboxAdmin collection="ppid" title="Permohonan informasi (PPID)" description="Wajib dijawab paling lambat 10 hari kerja, dapat diperpanjang 7 hari kerja (UU 14/2008 Pasal 22)."
    statuses={['baru', 'diproses', 'selesai', 'ditolak']} subject={(r) => r.info}
    details={(r) => [['Lembaga', r.lembaga], ['Tujuan penggunaan', r.tujuan], ['Cara memperoleh', r.cara]]} />
);

export const MessagesAdmin = () => (
  <InboxAdmin collection="pesan" title="Pesan masuk" description="Pesan dari formulir Kontak website." publicNote={false}
    statuses={['baru', 'dibaca', 'dibalas']} subject={(r) => r.subject}
    details={(r) => [['Isi pesan', r.message, true]]} />
);

/* ------------------------------------------------------------------ */
/* Survei kepuasan (IKM)                                                */
/* ------------------------------------------------------------------ */
const UNSUR = ['Persyaratan', 'Sistem, mekanisme, dan prosedur', 'Waktu penyelesaian', 'Biaya/tarif', 'Produk spesifikasi jenis pelayanan', 'Kompetensi pelaksana', 'Perilaku pelaksana', 'Penanganan pengaduan, saran, dan masukan', 'Sarana dan prasarana'];
const mutu = (v) => (v >= 88.31 ? ['A', 'Sangat baik'] : v >= 76.61 ? ['B', 'Baik'] : v >= 65 ? ['C', 'Kurang baik'] : ['D', 'Tidak baik']);

export function IkmAdmin() {
  const rows = useCollection('ikm');
  const avg = UNSUR.map((_, i) => (rows.length ? rows.reduce((s, r) => s + (r.scores[i] || 0), 0) / rows.length : 0));
  const ikm = rows.length ? (avg.reduce((s, v) => s + v, 0) / UNSUR.length) * 25 : 0;
  const [grade, label] = mutu(ikm);
  const download = () => {
    const csv = [['Tanggal', 'Layanan', ...UNSUR, 'Saran'], ...rows.map((r) => [r.date, r.layanan, ...r.scores, r.saran || ''])]
      .map((l) => l.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([`﻿${csv}`], { type: 'text/csv' })), download: `ikm-kemenag-lamsel-${TODAY}.csv` });
    a.click(); URL.revokeObjectURL(a.href);
  };
  return (
    <div>
      <PageHeader title="Survei kepuasan (IKM)" description="Indeks Kepuasan Masyarakat sesuai PermenPAN-RB Nomor 14 Tahun 2017 (9 unsur, skala 1–4)." actions={<Button variant="secondary" icon="download" onClick={download} disabled={!rows.length}>Unduh CSV</Button>} />
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <Panel className="flex flex-col items-center justify-center text-center xl:col-span-4">
          <p className="text-[13px] font-semibold text-muted">Nilai IKM</p>
          <p className="mt-2 text-5xl font-semibold tabular-nums tracking-tight text-ink">{ikm.toFixed(2)}</p>
          <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-primary-soft px-3 py-1 text-sm font-semibold text-primary">Mutu {grade} · {label}</p>
          <p className="mt-3 text-xs text-muted">{rows.length} responden · nilai interval konversi 25–100</p>
        </Panel>
        <Panel className="xl:col-span-8">
          <PanelHeader title="Nilai per unsur" subtitle="Rata-rata skor 1–4" />
          <ul className="space-y-3">
            {UNSUR.map((u, i) => (
              <li key={u}>
                <div className="mb-1.5 flex justify-between gap-3 text-[13px]"><span className="truncate text-ink-2"><span className="mr-1.5 tabular-nums text-muted">U{i + 1}</span>{u}</span><span className="font-semibold tabular-nums text-ink">{avg[i].toFixed(2)}</span></div>
                <ThinProgress value={avg[i]} max={4} />
              </li>
            ))}
          </ul>
        </Panel>
      </div>
      <Panel padding={false} className="mt-4 overflow-hidden">
        <div className="px-4 pt-4 sm:px-5 sm:pt-5"><PanelHeader title="Respons terbaru" subtitle="Masuk dari halaman Survei Kepuasan di website" /></div>
        <Table head={[['Tanggal'], ['Layanan'], ['Rata-rata', 'right'], ['Saran']]} empty={!rows.length && <Empty title="Belum ada respons" />}>
          {rows.map((r) => {
            const a = r.scores.reduce((s, v) => s + v, 0) / r.scores.length;
            return (
              <tr key={r.id} className="hover:bg-surface-2/50">
                <td className="whitespace-nowrap text-muted">{shortDate(r.date)}</td>
                <td className="font-medium text-ink">{r.layanan}</td>
                <td className="text-right font-semibold tabular-nums">{(a * 25).toFixed(1)}</td>
                <td className="max-w-[380px] text-muted">{r.saran || '-'}</td>
              </tr>
            );
          })}
        </Table>
      </Panel>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Pengguna                                                             */
/* ------------------------------------------------------------------ */
const USERS_KEY = 'kemenag-lamsel:users';
const loadUsers = () => { try { const v = JSON.parse(localStorage.getItem(USERS_KEY)); return Array.isArray(v) ? v : seedUsers; } catch { return seedUsers; } };
const UNITS = ['Subbag Tata Usaha', 'PTSP', 'Seksi Pendidikan Madrasah', 'Seksi PHU', 'Seksi Bimas Islam', 'Seksi PAI', 'Penyelenggara Zakat & Wakaf', 'Penyelenggara Kristen', 'Penyelenggara Hindu', 'KUA Kecamatan'];

export function UsersAdmin() {
  const [rows, setRowsRaw] = useState(loadUsers);
  const setRows = (fn) => setRowsRaw((r) => { const next = fn(r); try { localStorage.setItem(USERS_KEY, JSON.stringify(next)); } catch { /* abaikan */ } return next; });
  const [edit, setEdit] = useState(null);
  const [del, setDel] = useState(null);
  const [role, setRole] = useState('');
  const [q, setQ] = useState('');
  const [toast, show] = useToast();
  const filtered = rows.filter((u) => (!role || u.role === role) && `${u.name} ${u.email}`.toLowerCase().includes(q.toLowerCase()));
  const emailOk = edit && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(edit.email);
  const dup = edit && rows.some((u) => u.email.toLowerCase() === edit.email.toLowerCase() && u.id !== edit.id);
  const save = () => {
    if (!edit.name.trim() || !emailOk || dup) return;
    setRows((r) => (edit.id ? r.map((u) => (u.id === edit.id ? edit : u)) : [...r, { ...edit, id: Date.now(), last: 'Belum pernah masuk' }]));
    show(edit.id ? 'Pengguna diperbarui' : `Undangan dikirim ke ${edit.email} (simulasi)`);
    setEdit(null);
  };
  const isSelf = (u) => u.id === 1;

  return (
    <div>
      <PageHeader title="Pengguna" description="Akun pengelola panel admin dan hak aksesnya." actions={<Button icon="plus" onClick={() => setEdit({ name: '', email: '', role: 'Editor', unit: UNITS[0], status: 'aktif', twofa: false })}>Tambah pengguna</Button>} />
      <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {ROLES.map(([r, d, ic]) => (
          <button key={r} type="button" onClick={() => setRole(role === r ? '' : r)} className={cn('cursor-pointer rounded-2xl bg-surface p-4 text-left transition-colors sm:p-5', role === r ? 'ring-2 ring-inset ring-primary' : cn(ring, 'hover:bg-surface-2/60'))}>
            <span className="flex items-center justify-between"><IconBox icon={ic} size="sm" /><span className="text-2xl font-semibold tabular-nums text-ink">{rows.filter((u) => u.role === r).length}</span></span>
            <p className="mt-3 text-[13px] font-semibold text-ink">{r}</p><p className="mt-0.5 text-xs text-muted">{d}</p>
          </button>
        ))}
      </div>
      <Panel padding={false} className="overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-line px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <p className="text-sm text-muted">{role ? <>Peran <b className="text-ink">{role}</b> · <button type="button" className="cursor-pointer text-primary hover:underline" onClick={() => setRole('')}>tampilkan semua</button></> : `${rows.length} akun · ${rows.filter((u) => u.status === 'aktif').length} aktif`}</p>
          <SearchInput value={q} onChange={setQ} placeholder="Cari nama atau email…" />
        </div>
        <Table head={[['Pengguna'], ['Peran'], ['Unit kerja'], ['2FA'], ['Terakhir aktif'], ['Status'], ['']]} empty={!filtered.length && <Empty title="Pengguna tidak ditemukan" />}>
          {filtered.map((u) => (
            <tr key={u.id} className="hover:bg-surface-2/50">
              <td><span className="flex items-center gap-3"><Avatar name={u.name} size={36} /><span className="min-w-0"><span className="block font-medium text-ink">{u.name}{isSelf(u) && <span className="ml-1.5 text-xs font-normal text-muted">(kamu)</span>}</span><span className="block truncate text-xs text-muted">{u.email}</span></span></span></td>
              <td className="whitespace-nowrap text-muted">{u.role}</td>
              <td className="whitespace-nowrap text-muted">{u.unit}</td>
              <td>{u.twofa ? <span className="inline-flex items-center gap-1 text-xs font-medium text-success"><Icon name="check" size={14} />Aktif</span> : <span className="text-xs text-danger">Belum</span>}</td>
              <td className="whitespace-nowrap text-muted">{u.last}</td>
              <td><Switch on={u.status === 'aktif'} label={`Aktifkan ${u.name}`} onChange={(on) => { if (isSelf(u)) return show('Akun sendiri tidak bisa dinonaktifkan'); setRows((r) => r.map((x) => (x.id === u.id ? { ...x, status: on ? 'aktif' : 'nonaktif' } : x))); show(on ? 'Akun diaktifkan' : 'Akun dinonaktifkan'); }} /></td>
              <td><span className="flex justify-end gap-1">
                <IconButton icon="key" label="Atur ulang kata sandi" onClick={() => show(`Tautan atur ulang kata sandi dikirim ke ${u.email} (simulasi)`)} />
                <IconButton icon="edit" label="Ubah" onClick={() => setEdit(u)} />
                <IconButton icon="trash" label="Hapus" className={dangerBtn} onClick={() => (isSelf(u) ? show('Akun sendiri tidak bisa dihapus') : setDel(u))} />
              </span></td>
            </tr>
          ))}
        </Table>
      </Panel>
      {edit && (
        <Modal size="md" icon="user" title={edit.id ? 'Ubah pengguna' : 'Tambah pengguna'} subtitle={edit.id ? edit.email : 'Undangan berisi tautan untuk membuat kata sandi.'} onClose={() => setEdit(null)}
          footer={<><Button variant="secondary" onClick={() => setEdit(null)}>Batal</Button><Button icon="check" disabled={!edit.name.trim() || !emailOk || dup} onClick={save}>{edit.id ? 'Simpan' : 'Kirim undangan'}</Button></>}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2"><Field label="Nama lengkap"><input value={edit.name} onChange={(e) => setEdit({ ...edit, name: e.target.value })} className={inputCls} placeholder="Nama pengelola" /></Field></div>
            <div className="sm:col-span-2"><Field label="Email dinas" hint={dup ? 'Email sudah dipakai akun lain.' : edit.email && !emailOk ? 'Format email belum benar.' : 'Gunakan email @kemenaglampungselatan.org atau @kemenag.go.id.'}>
              <input type="email" value={edit.email} onChange={(e) => setEdit({ ...edit, email: e.target.value })} className={cn(inputCls, (dup || (edit.email && !emailOk)) && 'ring-danger/60')} placeholder="nama@kemenaglampungselatan.org" />
            </Field></div>
            <Field label="Peran"><Select value={edit.role} onChange={(r) => setEdit({ ...edit, role: r })} options={ROLES.map(([r]) => r)} /></Field>
            <Field label="Unit kerja"><Select value={edit.unit} onChange={(unit) => setEdit({ ...edit, unit })} options={UNITS} /></Field>
            <div className="flex items-center justify-between gap-4 rounded-xl p-3 ring-1 ring-inset ring-line sm:col-span-2">
              <span><span className="block text-sm font-medium text-ink">Wajibkan verifikasi dua langkah</span><span className="block text-xs text-muted">Pengguna harus memasang aplikasi autentikator saat masuk.</span></span>
              <Switch on={edit.twofa} onChange={(twofa) => setEdit({ ...edit, twofa })} label="Wajibkan 2FA" />
            </div>
            <p className="rounded-xl bg-surface-2 p-3 text-xs leading-relaxed text-muted sm:col-span-2"><b className="text-ink">{edit.role}:</b> {ROLES.find(([r]) => r === edit.role)?.[1]}.</p>
          </div>
        </Modal>
      )}
      {del && <ConfirmDelete what={`${del.name} · ${del.email}`} onCancel={() => setDel(null)} onConfirm={() => { setRows((r) => r.filter((u) => u.id !== del.id)); setDel(null); show('Pengguna dihapus'); }} />}
      <Toast text={toast} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Pengaturan                                                           */
/* ------------------------------------------------------------------ */
export function SettingsAdmin() {
  const [toast, show] = useToast();
  const [toggles, setToggles] = useState({ maintenance: false, notify: true, a11y: true, backup: true });
  const [logos, setLogos] = useState({});
  const Toggle = ({ k, label, hint }) => (
    <div className="flex items-center justify-between gap-4 py-3">
      <span><span className="block text-sm font-medium text-ink">{label}</span><span className="block text-xs text-muted">{hint}</span></span>
      <Switch on={toggles[k]} label={label} onChange={(v) => setToggles((t) => ({ ...t, [k]: v }))} />
    </div>
  );
  return (
    <div>
      <PageHeader title="Pengaturan" description="Identitas situs, kontak resmi, dan preferensi sistem." actions={<Button icon="check" onClick={() => show('Pengaturan disimpan (simulasi)')}>Simpan perubahan</Button>} />
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        <Panel className="xl:col-span-12">
          <PanelHeader title="Logo & branding" subtitle="Logo Kementerian Agama yang tampil di header, footer, panel admin, dan ikon tab browser." />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-4">
            {[['Logo utama', 'Header website & admin · SVG atau PNG transparan', BRAND_LOGO, 'bg-surface-2'], ['Logo versi gelap', 'Footer & latar gelap', BRAND_LOGO, 'bg-nav-deep'], ['Favicon', 'Ikon tab browser · 64×64 px', BRAND_LOGO, 'bg-surface-2'], ['Gambar bagikan (OG)', 'Pratinjau saat dibagikan · 1200×630 px', '/images/galeri-08.webp', 'bg-surface-2']].map(([t, h, src, bg], i) => (
              <div key={t} className={cn('rounded-2xl p-3', ring)}>
                <div className={cn('mb-3 grid h-32 place-items-center overflow-hidden rounded-xl', bg)}>
                  <img src={logos[i] || src} alt="" className={i === 3 ? 'size-full object-cover' : i === 2 ? 'size-12 object-contain' : 'h-20 w-auto object-contain'} />
                </div>
                <p className="text-sm font-semibold text-ink">{t}</p>
                <p className="mb-3 text-xs text-muted">{h}</p>
                <FileUpload accept={i === 3 ? 'image/*' : '.png,.svg,.webp'} maxSize={2} compact title="Ganti" hint={i === 3 ? 'JPG, PNG, WebP' : 'PNG, SVG, WebP'} buttonText="Unggah" onFiles={(f) => { if (f[0]?.preview) { setLogos((l) => ({ ...l, [i]: f[0].preview })); show(`${t} diperbarui (simulasi)`); } }} />
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-line pt-4">
            {[['Royal Blue (utama)', '#2635D9'], ['Electric Blue (aksen)', '#3B46F2'], ['Navy (navigasi)', '#1B2452']].map(([l, c]) => (
              <label key={l} className="flex items-center gap-2.5 text-sm text-ink"><input type="color" defaultValue={c} className="size-9 cursor-pointer rounded-lg border-0 bg-transparent p-0" />{l}<span className="font-mono text-xs text-muted">{c}</span></label>
            ))}
          </div>
        </Panel>
        <Panel className="space-y-4 xl:col-span-7">
          <PanelHeader title="Identitas situs" className="!mb-0" />
          <Field label="Nama situs"><input className={inputCls} defaultValue={ORG} /></Field>
          <Field label="Deskripsi singkat" hint="Dipakai untuk mesin pencari dan pratinjau tautan."><textarea rows={3} className={cn(inputCls, 'h-auto py-2.5')} defaultValue={`Portal resmi ${ORG}: layanan keagamaan, pendidikan madrasah, haji dan umrah, serta informasi publik.`} /></Field>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Telepon / WhatsApp"><input className={inputCls} defaultValue={contact.phone} /></Field>
            <Field label="Email resmi"><input className={inputCls} defaultValue={contact.email} /></Field>
          </div>
          <Field label="Alamat"><input className={inputCls} defaultValue={contact.address} /></Field>
          <Field label="Jam layanan"><input className={inputCls} defaultValue={contact.hours} /></Field>
        </Panel>
        <div className="space-y-4 xl:col-span-5">
          <Panel>
            <PanelHeader title="Sistem" className="!mb-1" />
            <div className="divide-y divide-line">
              <Toggle k="maintenance" label="Mode perawatan" hint="Tampilkan halaman perbaikan ke pengunjung." />
              <Toggle k="a11y" label="Widget aksesibilitas" hint="Tombol aksesibilitas di setiap halaman." />
              <Toggle k="backup" label="Cadangan harian otomatis" hint="Pukul 02.00 WIB, disimpan 30 hari." />
              <Toggle k="notify" label="Notifikasi layanan masuk" hint="Email & WhatsApp saat ada pengaduan atau permohonan baru." />
            </div>
          </Panel>
          <Panel>
            <PanelHeader title="Keamanan" subtitle="Terakhir dipindai hari ini, 06.00 WIB" action={<Button variant="secondary" size="sm" to="/admin/keamanan">Detail</Button>} />
            {['HTTPS & HSTS', 'Firewall aplikasi web (WAF)', 'Cadangan terakhir · hari ini 02.00', 'Batas percobaan login'].map((t) => (
              <p key={t} className="flex items-center gap-2 py-1.5 text-sm text-ink-2"><span className="grid size-5 place-items-center rounded-full bg-success/10 text-success"><Icon name="check" size={13} strokeWidth={2.4} /></span>{t}</p>
            ))}
          </Panel>
        </div>
      </div>
      <Toast text={toast} />
    </div>
  );
}

export function AdminNotFound() {
  return <Panel><Empty title="Halaman admin tidak ditemukan" text={<Link to="/admin" className="text-primary hover:underline">Kembali ke dashboard</Link>} /></Panel>;
}

/** Keamanan & cadangan data dalam satu menu dengan tab. */
export function SecurityHub({ initial = 'keamanan' }) {
  const [tab, setTab] = useState(initial);
  return (
    <div>
      <div className="mb-6 flex border-b border-line" role="tablist">
        {[['keamanan', 'Keamanan', 'lock'], ['cadangan', 'Cadangan data', 'database']].map(([v, l, ic]) => (
          <button key={v} type="button" role="tab" aria-selected={tab === v} onClick={() => setTab(v)}
            className={cn('-mb-px flex h-11 cursor-pointer items-center gap-2 border-b-2 px-4 text-sm font-medium transition-colors', tab === v ? 'border-primary text-primary' : 'border-transparent text-muted hover:text-ink')}>
            <Icon name={ic} size={16} />{l}
          </button>
        ))}
      </div>
      <div key={tab} className="admin-page-in">{tab === 'keamanan' ? <SecurityPage /> : <BackupPage />}</div>
    </div>
  );
}
export const BackupHub = () => <SecurityHub initial="cadangan" />;
export { default as AboutAdmin } from './About';
