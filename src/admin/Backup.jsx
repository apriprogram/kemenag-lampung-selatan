import { useEffect, useRef, useState } from 'react';
import Icon from '../components/Icon';
import { Button, cn, Field, PageHeader, Panel, PanelHeader, StatTile, Table, Toast, ring } from './ui';
import { Select, TimeField } from './Pickers';
import Modal from './Modal';
import { adminAgenda, adminAlbums, adminAnnouncements, adminArticles, adminDocs, adminNews, adminServices, users } from './data';
import { menu, ORG } from '../data/site';
import { store } from '../lib/store';
import FileUpload from './FileUpload';

/* ===== Ekspor data nyata (dari data situs & penyimpanan layanan) ===== */
const DATASETS = {
  berita: ['Berita', () => adminNews.map(({ id, title, category, author, date, status, views, slug }) => ({ id, title, category, author, date, status, views, slug }))],
  artikel: ['Artikel', () => adminArticles],
  pengumuman: ['Pengumuman', () => adminAnnouncements],
  agenda: ['Agenda', () => adminAgenda],
  dokumen: ['Dokumen', () => adminDocs],
  galeri: ['Galeri', () => adminAlbums],
  layanan: ['Standar layanan', () => adminServices],
  pengaduan: ['Pengaduan masyarakat', () => store.list('pengaduan')],
  surat: ['Surat masuk', () => store.list('surat')],
  ppid: ['Permohonan PPID', () => store.list('ppid')],
  pesan: ['Pesan masuk', () => store.list('pesan')],
  ikm: ['Survei kepuasan (IKM)', () => store.list('ikm')],
  pengguna: ['Pengguna (tanpa kata sandi)', () => users],
  menu: ['Menu website', () => menu],
};
/** Koleksi yang bisa dipulihkan dari file cadangan (tersimpan di penyimpanan layanan). */
const RESTORABLE = ['pengaduan', 'surat', 'ppid', 'pesan', 'ikm'];
const stamp = () => { const d = new Date(); return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}`; };
const saveFile = (name, text, type) => {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = Object.assign(document.createElement('a'), { href: url, download: name });
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
const toCSV = (arr) => {
  const rows = Array.isArray(arr) ? arr : [arr];
  const cols = [...new Set(rows.flatMap((o) => Object.keys(o || {})))];
  const cell = (v) => { const s = v == null ? '' : typeof v === 'object' ? JSON.stringify(v) : String(v); return /[",\n;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
  return '﻿' + [cols.join(','), ...rows.map((o) => cols.map((c) => cell(o?.[c])).join(','))].join('\n');
};
const buildBackup = (keys, meta = {}) => ({
  aplikasi: `Website ${ORG}`,
  versi: '1.0',
  dibuat: new Date().toISOString(),
  ...meta,
  data: Object.fromEntries(keys.map((k) => [k, DATASETS[k][1]()])),
});

/* ===== Data simulasi cadangan ===== */
const TYPE = { full: ['Lengkap', 'Database + file media'], db: ['Database', 'Konten, layanan, pengguna, pengaturan'], files: ['File media', 'Gambar, dokumen, unggahan'] };
const LOC = { cloud: 'Cloud (Google Drive)', server: 'Server lokal', off: 'Server cadangan luar' };
const pad = (n) => String(n).padStart(2, '0');
const fmt = (d) => `${d.getDate()} ${['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'][d.getMonth()]} ${d.getFullYear()}, ${pad(d.getHours())}.${pad(d.getMinutes())}`;
const seed = Array.from({ length: 9 }, (_, i) => {
  const d = new Date(Date.now() - i * 864e5); d.setHours(2, 0);
  const type = i % 7 === 0 ? 'full' : i % 3 === 1 ? 'files' : 'db';
  return { id: `b${i}`, date: fmt(d), type, size: type === 'full' ? 2.41 - i * 0.01 : type === 'db' ? 0.18 + (9 - i) * 0.004 : 2.2 - i * 0.01, loc: i % 2 ? 'cloud' : 'server', auto: i !== 3, status: i === 5 ? 'gagal' : 'ok' };
});
const STEPS = ['Menyiapkan snapshot', 'Mengekspor database', 'Mengarsipkan file media', 'Mengenkripsi (AES-256)', 'Mengunggah ke penyimpanan', 'Memverifikasi checksum'];

export default function BackupAdmin() {
  const [rows, setRows] = useState(seed);
  const [run, setRun] = useState(null); // { step, type }
  const [kind, setKind] = useState('full');
  const [freq, setFreq] = useState('harian');
  const [time, setTime] = useState('02:00');
  const [keep, setKeep] = useState('30');
  const [locs, setLocs] = useState({ cloud: true, server: true, off: false });
  const [enc, setEnc] = useState(true);
  const [restore, setRestore] = useState(null);
  const [del, setDel] = useState(null);
  const [toast, setToast] = useState('');
  const [pick, setPick] = useState(() => Object.fromEntries(Object.keys(DATASETS).map((k) => [k, true])));
  const [format, setFormat] = useState('json');
  const [imp, setImp] = useState(null); // { name, data, keys }
  const readBackup = (files) => {
    const f = files[0]?.file || files[0];
    if (!(f instanceof Blob)) return;
    f.text().then((txt) => {
      try {
        const j = JSON.parse(txt);
        const keys = RESTORABLE.filter((k) => Array.isArray(j?.data?.[k]));
        if (!keys.length) return show('File bukan cadangan website ini atau tidak berisi data layanan');
        setImp({ name: f.name, data: j.data, keys, dibuat: j.dibuat });
      } catch { show('File tidak bisa dibaca: format JSON tidak valid'); }
    });
  };
  const applyImport = () => {
    imp.keys.forEach((k) => store.replaceAll(k, imp.data[k].filter((x) => x && typeof x.id === 'string')));
    show(`${imp.keys.length} data layanan dipulihkan dari ${imp.name}`);
    setImp(null);
  };
  const chosen = Object.keys(pick).filter((k) => pick[k]);
  const exportData = () => {
    if (!chosen.length) return show('Pilih minimal satu data');
    if (format === 'json') saveFile(`data-kemenag-lamsel-${stamp()}.json`, JSON.stringify(buildBackup(chosen), null, 2), 'application/json');
    else chosen.forEach((k, i) => setTimeout(() => { const d = DATASETS[k][1](); saveFile(`${k}-${stamp()}.csv`, toCSV(Array.isArray(d) ? d : Object.values(d).flat()), 'text/csv;charset=utf-8'); }, i * 250));
    show(`${chosen.length} data diekspor sebagai ${format.toUpperCase()}`);
  };
  const t = useRef();
  const show = (x) => { setToast(x); clearTimeout(t.current); t.current = setTimeout(() => setToast(''), 2400); };

  useEffect(() => {
    if (!run) return undefined;
    if (run.step >= STEPS.length) {
      const size = run.type === 'full' ? 2.43 : run.type === 'db' ? 0.22 : 2.21;
      setRows((r) => [{ id: Date.now().toString(), date: fmt(new Date()), type: run.type, size, loc: locs.cloud ? 'cloud' : 'server', auto: false, status: 'ok' }, ...r]);
      setRun(null);
      show('Cadangan berhasil dibuat dan diverifikasi');
      return undefined;
    }
    const x = setTimeout(() => setRun((r) => ({ ...r, step: r.step + 1 })), 700);
    return () => clearTimeout(x);
  }, [run]); // eslint-disable-line react-hooks/exhaustive-deps

  const used = rows.reduce((s, r) => s + (r.status === 'ok' ? r.size : 0), 0);
  const quota = 50;
  const last = rows.find((r) => r.status === 'ok');
  const toggle = (k) => setLocs((l) => ({ ...l, [k]: !l[k] }));

  return (
    <div>
      <PageHeader
        title="Cadangan data"
        description="Buat, jadwalkan, unduh, dan pulihkan cadangan database serta file website. Data simulasi."
        actions={<Button icon="download" onClick={() => !run && setRun({ step: 0, type: kind })} disabled={!!run}>{run ? 'Mencadangkan…' : 'Cadangkan sekarang'}</Button>}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatTile title="Cadangan terakhir" icon="check" tone="success" value={last ? last.date.split(',')[1].trim() : '-'} suffix="WIB" delta="Berhasil" deltaTone="success" caption={last ? `${last.date.split(',')[0]} · ${TYPE[last.type][0]}` : ''} />
        <StatTile title="Jumlah cadangan" icon="folder" value={rows.length} delta={`${keep} hari`} deltaTone="mute" caption="Cadangan lama dihapus otomatis sesuai masa simpan" />
        <StatTile title="Penyimpanan terpakai" icon="chart" tone="primary" value={used.toFixed(1).replace('.', ',')} suffix={`/ ${quota} GB`} delta={`${Math.round((used / quota) * 100)}%`} deltaTone="mute"
          chart={<div className="h-2 overflow-hidden rounded-full bg-surface-2"><div className="h-full rounded-full bg-primary" style={{ width: `${(used / quota) * 100}%` }} /></div>} />
        <StatTile title="Jadwal berikutnya" icon="clock" tone="accent" value={time.replace(':', '.')} suffix="WIB" delta={freq === 'harian' ? 'Besok' : freq === 'mingguan' ? 'Minggu' : 'Tgl 1'} deltaTone="mute" caption={`Otomatis ${freq} · ${TYPE[kind][0].toLowerCase()}`} />
      </div>

      {run && (
        <Panel className="mt-4">
          <div className="flex items-center justify-between gap-3">
            <p className="flex items-center gap-2 text-sm font-semibold text-ink"><span className="size-2 animate-pulse rounded-full bg-primary" />Mencadangkan {TYPE[run.type][0].toLowerCase()}…</p>
            <span className="text-sm font-semibold tabular-nums text-primary">{Math.round((run.step / STEPS.length) * 100)}%</span>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-surface-2"><div className="h-full rounded-full bg-primary transition-[width] duration-500" style={{ width: `${(run.step / STEPS.length) * 100}%` }} /></div>
          <ol className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3 xl:grid-cols-6">
            {STEPS.map((s, i) => (
              <li key={s} className={cn('flex items-center gap-2 text-xs', i < run.step ? 'text-success' : i === run.step ? 'font-semibold text-ink' : 'text-muted')}>
                <span className={cn('grid size-5 shrink-0 place-items-center rounded-full text-[10px] ring-1 ring-inset', i < run.step ? 'bg-success text-white ring-success' : i === run.step ? 'ring-primary text-primary' : 'ring-line')}>{i < run.step ? '✓' : i + 1}</span>{s}
              </li>
            ))}
          </ol>
        </Panel>
      )}

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-[1fr_2fr]">
        <Panel>
          <PanelHeader title="Pengaturan cadangan otomatis" subtitle="Berlaku untuk cadangan terjadwal" />
          <div className="space-y-4">
            <Field label="Jenis cadangan"><Select value={kind} onChange={setKind} options={Object.entries(TYPE).map(([v, [l, d]]) => ({ value: v, label: l, description: d }))} /></Field>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Frekuensi"><Select value={freq} onChange={setFreq} options={[{ value: 'harian', label: 'Harian' }, { value: 'mingguan', label: 'Mingguan' }, { value: 'bulanan', label: 'Bulanan' }]} /></Field>
              <Field label="Jam"><TimeField value={time} onChange={setTime} step={30} /></Field>
            </div>
            <Field label="Masa simpan"><Select value={keep} onChange={setKeep} options={[['7', '7 hari'], ['14', '14 hari'], ['30', '30 hari'], ['90', '90 hari']].map(([value, label]) => ({ value, label }))} /></Field>
            <div>
              <p className="mb-1.5 text-[13px] font-medium text-ink">Lokasi penyimpanan</p>
              <div className="space-y-2">
                {Object.entries(LOC).map(([k, l]) => (
                  <button key={k} type="button" onClick={() => toggle(k)} className={cn('flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors', locs[k] ? 'bg-primary-soft/60 ring-1 ring-inset ring-primary/30' : ring)}>
                    <span className={cn('grid size-5 shrink-0 place-items-center rounded-md ring-1 ring-inset', locs[k] ? 'bg-primary text-white ring-primary' : 'ring-line-strong')}>{locs[k] && <Icon name="check" size={13} strokeWidth={2.5} />}</span>
                    <span className="flex-1 text-ink">{l}</span>
                  </button>
                ))}
              </div>
            </div>
            <button type="button" onClick={() => setEnc((e) => !e)} className={cn('flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left', ring)}>
              <span><span className="block text-sm font-medium text-ink">Enkripsi AES-256</span><span className="block text-xs text-muted">File cadangan tidak bisa dibaca tanpa kunci</span></span>
              <span className={cn('relative h-6 w-11 shrink-0 rounded-full transition-colors', enc ? 'bg-primary' : 'bg-line-strong')}><span className={cn('absolute top-0.5 size-5 rounded-full bg-white transition-all', enc ? 'left-[22px]' : 'left-0.5')} /></span>
            </button>
            <Button className="w-full" icon="check" onClick={() => show('Jadwal cadangan disimpan')}>Simpan pengaturan</Button>
          </div>
        </Panel>

        <Panel padding={false}>
          <div className="p-4 sm:p-5"><PanelHeader className="!mb-0" title="Riwayat cadangan" subtitle="Unduh atau pulihkan website ke titik waktu tertentu" /></div>
          <Table head={[['Waktu'], ['Jenis'], ['Ukuran'], ['Lokasi'], ['Status'], ['']]}>
            {rows.map((r) => (
              <tr key={r.id}>
                <td className="whitespace-nowrap"><span className="block font-medium text-ink">{r.date}</span><span className="text-xs text-muted">{r.auto ? 'Otomatis' : 'Manual'}</span></td>
                <td className="whitespace-nowrap text-ink-2">{TYPE[r.type][0]}</td>
                <td className="whitespace-nowrap tabular-nums text-ink-2">{r.size < 1 ? `${Math.round(r.size * 1024)} MB` : `${r.size.toFixed(2).replace('.', ',')} GB`}</td>
                <td className="whitespace-nowrap text-xs text-muted">{LOC[r.loc]}</td>
                <td>{r.status === 'ok'
                  ? <span className="inline-flex h-6 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium text-success ring-1 ring-inset ring-success/30"><span className="size-1.5 rounded-full bg-success" />Berhasil</span>
                  : <span className="inline-flex h-6 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium text-danger ring-1 ring-inset ring-danger/30"><span className="size-1.5 rounded-full bg-danger" />Gagal</span>}</td>
                <td>
                  <div className="flex justify-end gap-1">
                    {r.status === 'ok' && <>
                      <button type="button" title="Unduh" onClick={() => { const keys = r.type === 'files' ? ['dokumen', 'galeri'] : Object.keys(DATASETS); saveFile(`cadangan-kemenag-lamsel-${r.type}-${r.id}.json`, JSON.stringify(buildBackup(keys, { jenis: TYPE[r.type][0], waktu_cadangan: r.date }), null, 2), 'application/json'); show('File cadangan diunduh'); }} className="grid size-8 cursor-pointer place-items-center rounded-lg text-ink-2 hover:bg-surface-2"><Icon name="download" size={16} /></button>
                      <button type="button" onClick={() => setRestore(r)} className="h-8 cursor-pointer whitespace-nowrap rounded-lg px-2.5 text-xs font-semibold text-primary hover:bg-primary-soft">Pulihkan</button>
                    </>}
                    <button type="button" title="Hapus" onClick={() => setDel(r)} className="grid size-8 cursor-pointer place-items-center rounded-lg text-muted hover:bg-danger/10 hover:text-danger"><Icon name="trash" size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </Table>
        </Panel>
      </div>

      <Panel className="mt-4">
        <PanelHeader title="Unduh data website" subtitle="Ekspor isi website ke file yang bisa disimpan atau dibuka di Excel" action={<span className="text-xs text-muted">{chosen.length} dari {Object.keys(DATASETS).length} dipilih</span>} />
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3">
          {Object.entries(DATASETS).map(([k, [label, get]]) => {
            const d = get(); const n = Array.isArray(d) ? d.length : Object.values(d).reduce((s, v) => s + (Array.isArray(v) ? v.length : Object.keys(v || {}).length), 0);
            return (
              <button key={k} type="button" onClick={() => setPick((p) => ({ ...p, [k]: !p[k] }))} className={cn('flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors', pick[k] ? 'bg-primary-soft/60 ring-1 ring-inset ring-primary/30' : ring)}>
                <span className={cn('grid size-5 shrink-0 place-items-center rounded-md ring-1 ring-inset', pick[k] ? 'bg-primary text-white ring-primary' : 'ring-line-strong')}>{pick[k] && <Icon name="check" size={13} strokeWidth={2.5} />}</span>
                <span className="flex-1 text-ink">{label}</span>
                <span className="text-xs tabular-nums text-muted">{n} item</span>
              </button>
            );
          })}
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
          <div className="flex items-center gap-2">
            <span className="text-[13px] font-medium text-ink">Format</span>
            <div className="inline-flex rounded-xl bg-surface-2 p-1">
              {[['json', 'JSON (cadangan lengkap)'], ['csv', 'CSV (Excel)']].map(([v, l]) => (
                <button key={v} type="button" onClick={() => setFormat(v)} className={cn('h-8 cursor-pointer rounded-lg px-3 text-[13px] font-medium', format === v ? cn('bg-surface text-ink', ring) : 'text-muted hover:text-ink')}>{l}</button>
              ))}
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" onClick={() => setPick((p) => Object.fromEntries(Object.keys(p).map((k) => [k, !chosen.length || chosen.length < Object.keys(p).length])))}>{chosen.length === Object.keys(pick).length ? 'Kosongkan' : 'Pilih semua'}</Button>
            <Button icon="download" onClick={exportData}>Unduh data</Button>
          </div>
        </div>
      </Panel>

      <Panel className="mt-4">
        <PanelHeader title="Pulihkan dari file" subtitle="Unggah file cadangan JSON hasil 'Unduh data' untuk mengembalikan data pengaduan, surat, PPID, pesan, dan IKM." />
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_320px]">
          <FileUpload accept=".json,application/json" maxSize={20} title="Seret file cadangan (.json) ke sini" hint="Hanya file JSON dari menu Unduh data" buttonText="Pilih file" onFiles={readBackup} />
          <div className="rounded-2xl bg-surface-2 p-4 text-[13px] leading-relaxed text-ink-2">
            <p className="flex items-center gap-2 font-semibold text-ink"><Icon name="shield" size={16} className="text-primary" />Aman sebelum menimpa</p>
            <p className="mt-2">Sistem memeriksa isi file dan menampilkan ringkasan sebelum data ditimpa. Data yang tidak dikenali diabaikan.</p>
            <button type="button" onClick={() => { store.reset(); show('Data layanan dikembalikan ke data awal'); }} className="mt-3 cursor-pointer text-xs font-semibold text-danger hover:underline">Kembalikan data layanan ke awal</button>
          </div>
        </div>
      </Panel>

      {imp && (
        <Modal size="md" icon="upload" title="Pulihkan data dari file?" subtitle={imp.name} onClose={() => setImp(null)}
          footer={<><Button variant="secondary" onClick={() => setImp(null)}>Batal</Button><Button icon="check" onClick={applyImport}>Ya, pulihkan</Button></>}>
          <p className="text-sm text-ink-2">Data berikut akan menggantikan data saat ini{imp.dibuat ? <> (cadangan dibuat {new Date(imp.dibuat).toLocaleString('id-ID')})</> : null}:</p>
          <ul className="mt-3 divide-y divide-line rounded-xl ring-1 ring-inset ring-line">
            {imp.keys.map((k) => <li key={k} className="flex justify-between px-3 py-2 text-sm"><span className="text-ink">{DATASETS[k][0]}</span><span className="tabular-nums text-muted">{imp.data[k].length} item (sekarang {store.list(k).length})</span></li>)}
          </ul>
        </Modal>
      )}
      {restore && (
        <Modal size="md" icon="download" title="Pulihkan cadangan?" subtitle={`${TYPE[restore.type][0]} · ${restore.date}`} onClose={() => setRestore(null)}
          footer={<><Button variant="secondary" onClick={() => setRestore(null)}>Batal</Button><Button onClick={() => { setRestore(null); show('Website dipulihkan ke titik cadangan (simulasi)'); }}>Ya, pulihkan</Button></>}>
          <p className="text-sm leading-relaxed text-ink-2">Website akan dikembalikan ke kondisi pada <b className="text-ink">{restore.date} WIB</b>. Perubahan setelah waktu itu akan hilang.</p>
          <div className="mt-4 rounded-xl bg-accent-soft p-3.5 text-[13px] leading-relaxed text-ink-2">Sebelum memulihkan, sistem otomatis membuat cadangan kondisi saat ini sehingga pemulihan bisa dibatalkan.</div>
        </Modal>
      )}
      {del && (
        <Modal size="sm" icon="trash" title="Hapus cadangan?" subtitle={del.date} onClose={() => setDel(null)}
          footer={<><Button variant="secondary" onClick={() => setDel(null)}>Batal</Button><Button className="!bg-danger" onClick={() => { setRows((r) => r.filter((x) => x.id !== del.id)); setDel(null); show('Cadangan dihapus'); }}>Hapus</Button></>}>
          <p className="text-sm text-ink-2">File cadangan ini akan dihapus permanen dari semua lokasi penyimpanan.</p>
        </Modal>
      )}
      <Toast text={toast} />
    </div>
  );
}
