import { useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import Icon from '../components/Icon';
import { useTitle } from './Profil';
import { NotFound } from './Info';
import { Container, ContohBadge, EmptyState, Field, inputCls, Notice, PageHero, ServiceCard } from '../components/ui';
import { contact, serviceGroups, services, waLink } from '../data/site';
import { nowStamp, STATUS_LABEL, store, ticket } from '../lib/store';

export function LayananList() {
  useTitle('Daftar Layanan');
  const [q, setQ] = useState('');
  const [g, setG] = useState('');
  const rows = services.filter((s) => (!g || s.group === g) && s.title.toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <PageHero title="Daftar Layanan" crumbs={[['Layanan']]} subtitle={`${services.length} layanan Pelayanan Terpadu Satu Pintu (PTSP) Kemenag Lampung Selatan. Cek persyaratan sebelum datang.`}>
        <label className="relative mt-6 block max-w-xl"><span className="sr-only">Cari layanan</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari layanan, mis. haji, mutasi, cuti…" className="h-12 w-full rounded-lg border border-line-strong bg-surface pl-12 pr-4 text-sm text-ink focus:border-primary focus:outline-none" />
          <Icon name="search" size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
        </label>
      </PageHero>
      <Container className="mt-8 sm:mt-12">
        <div className="no-scrollbar -mx-4 mb-8 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
          {[['', 'Semua'], ...serviceGroups.map((x) => [x, x])].map(([v, l]) => (
            <button key={v} type="button" onClick={() => setG(v)} className={`h-10 shrink-0 rounded-lg px-4 text-sm font-medium transition ${g === v ? 'bg-primary text-on-primary' : 'border border-line-strong bg-surface text-ink-2 hover:border-primary'}`}>{l}</button>
          ))}
        </div>
        {serviceGroups.filter((x) => rows.some((s) => s.group === x)).map((x) => (
          <section key={x} className="mb-10">
            <h2 className="mb-4 flex items-center gap-3 text-lg font-bold text-ink sm:text-xl"><span className="h-6 w-1.5 rounded-full bg-accent" />{x}<span className="text-sm font-normal text-muted">({rows.filter((s) => s.group === x).length})</span></h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3" data-stagger="40">{rows.filter((s) => s.group === x).map((s) => <ServiceCard key={s.slug} s={s} />)}</div>
          </section>
        ))}
        {!rows.length && <EmptyState icon="search" title="Layanan tidak ditemukan">Coba kata kunci lain.</EmptyState>}
        <Notice className="mt-4" title="Butuh bantuan?">Hubungi petugas PTSP melalui <a href={waLink()} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline">WhatsApp {contact.phone}</a> pada jam layanan {contact.hours}.</Notice>
      </Container>
    </>
  );
}

const STEPS = [
  ['Siapkan berkas', 'Lengkapi persyaratan sesuai daftar di samping.'],
  ['Ajukan', 'Datang ke PTSP Kemenag Lampung Selatan atau ajukan daring melalui Surat Masuk Online.'],
  ['Verifikasi', 'Petugas memeriksa kelengkapan dan memberi nomor tiket.'],
  ['Selesai', 'Dokumen diterima langsung atau dikirim melalui WhatsApp/email.'],
];

/* Isi tambahan khusus beberapa layanan (dari situs lama). */
const EXTRA = {
  'mutasi-siswa': {
    steps: [
      ['Isi formulir', 'Pemohon mengisi formulir pengajuan secara daring.'],
      ['Unggah dokumen', 'Unggah seluruh dokumen sesuai persyaratan.'],
      ['Konfirmasi WhatsApp', 'Konfirmasi ke nomor WhatsApp petugas setelah mengisi formulir.'],
      ['Terima rekomendasi', 'Soft copy surat rekomendasi (PDF) dikirim via WhatsApp, atau hard copy melalui madrasah asal.'],
    ],
    note: 'Berkas diproses 30–60 menit sejak konfirmasi via WhatsApp bila berkas lengkap. Pelayanan tepat waktu selama pejabat berwenang tidak sedang dinas luar dan jaringan internet tidak terganggu.',
  },
  'pendaftaran-haji': {
    note: 'Cek estimasi keberangkatan di haji.kemenag.go.id atau aplikasi Haji Pintar dengan memasukkan nomor porsi. Bila data pendaftaran tidak tervalidasi, bawa KTP dan bukti setoran awal ke Seksi Penyelenggaraan Haji dan Umrah.',
    links: [['Cek estimasi keberangkatan', 'https://haji.kemenag.go.id']],
  },
  'sertifikasi-halal': {
    steps: [
      ['Buat akun SIHALAL', 'Daftar di ptsp.halal.go.id menggunakan NIB dari OSS.'],
      ['Pilih jalur', 'Reguler (melalui LPH) atau self declare untuk usaha mikro dan kecil dengan pendamping PPH.'],
      ['Pendampingan', 'Pendamping proses produk halal memverifikasi bahan dan proses produksi.'],
      ['Sertifikat terbit', 'Sertifikat halal elektronik diterbitkan BPJPH dan dapat diunduh di SIHALAL.'],
    ],
    note: 'Kemenag Lampung Selatan membantu sosialisasi dan pendampingan pelaku usaha. Penerbitan sertifikat dilakukan oleh BPJPH. Situs lama menampilkan halaman ini sebagai templat kosong dengan ikon dari situs pihak ketiga.',
    links: [['Buka SIHALAL BPJPH', 'https://ptsp.halal.go.id']],
  },
};

export function LayananDetail({ slug: fixed }) {
  const { slug: p } = useParams();
  const slug = fixed || p;
  const s = services.find((x) => x.slug === slug);
  useTitle(s?.title || 'Layanan');
  if (!s) return <NotFound />;
  const ex = EXTRA[slug] || {};
  const related = services.filter((x) => x.group === s.group && x.slug !== s.slug).slice(0, 4);
  return (
    <>
      <PageHero title={s.title} crumbs={[['Layanan', '/layanan'], [s.group]]}>
        <div className="mt-5 flex flex-wrap gap-2 text-sm">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-surface px-3 py-1.5 text-ink-2 ring-1 ring-inset ring-line"><Icon name="clock" size={15} className="text-primary" />{s.time}</span>
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-surface px-3 py-1.5 text-ink-2 ring-1 ring-inset ring-line"><Icon name="ticket" size={15} className="text-primary" />{s.fee}</span>
        </div>
      </PageHero>
      <Container className="mt-8 grid grid-cols-1 gap-8 sm:mt-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="flex items-center gap-2 text-lg font-bold text-ink sm:text-xl">Persyaratan {s.contoh && <ContohBadge />}</h2>
          <ol className="mt-4 grid gap-2.5" data-stagger="40">
            {s.reqs.map((r, i) => (
              <li key={r} className="flex gap-3 rounded-xl border border-line bg-surface p-4">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary-soft text-xs font-bold text-primary">{i + 1}</span>
                <span className="text-sm leading-relaxed text-ink-2">{r}</span>
              </li>
            ))}
          </ol>
          {s.contoh && <p className="mt-3 text-xs text-muted">Situs lama hanya mencantumkan nama layanan ini tanpa persyaratan. Persyaratan di atas bersifat umum dan perlu dilengkapi petugas.</p>}
          <h2 className="mt-10 text-lg font-bold text-ink sm:text-xl">Alur layanan</h2>
          <ol className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2" data-stagger="60">
            {(ex.steps || STEPS).map(([t, d], i) => (
              <li key={t} className="relative rounded-xl border border-line bg-surface p-4">
                <span className="text-xs font-bold text-accent">LANGKAH {i + 1}</span>
                <p className="mt-1 font-semibold text-ink">{t}</p>
                <p className="mt-1 text-sm text-muted">{d}</p>
              </li>
            ))}
          </ol>
          {ex.note && <Notice className="mt-6">{ex.note}</Notice>}
        </div>
        <aside className="grid content-start gap-4 lg:col-span-5">
          <div className="relative overflow-hidden rounded-[var(--radius-card)] bg-gradient-to-br from-primary to-nav-deep p-6 text-white">
            <div className="pattern-k absolute inset-0 text-white opacity-[.07]" style={{ '--pattern-size': '110px' }} />
            <div className="relative">
              <p className="text-lg font-bold">Ajukan layanan ini</p>
              <p className="mt-1 text-sm text-white/75">Kirim berkas secara daring dan dapatkan nomor tiket untuk memantau prosesnya.</p>
              <div className="mt-5 grid gap-2">
                <Link to={`/layanan/surat-masuk?perihal=${encodeURIComponent(s.title)}`} className="flex h-11 items-center justify-center gap-2 rounded-full bg-accent text-sm font-semibold text-on-accent hover:bg-white"><Icon name="send" size={16} />Ajukan daring</Link>
                <a href={waLink(`Assalamu'alaikum, saya ingin bertanya tentang layanan ${s.title}.`)} target="_blank" rel="noopener noreferrer" className="flex h-11 items-center justify-center gap-2 rounded-full text-sm font-semibold ring-1 ring-inset ring-white/35 hover:bg-white/10"><Icon name="whatsapp" size={16} />Tanya via WhatsApp</a>
                {(ex.links || []).map(([t, href]) => <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="flex h-11 items-center justify-center gap-2 rounded-full text-sm font-semibold ring-1 ring-inset ring-white/35 hover:bg-white/10">{t}<Icon name="arrowUpRight" size={15} /></a>)}
              </div>
            </div>
          </div>
          <div className="rounded-[var(--radius-card)] border border-line bg-surface p-5">
            <p className="text-sm font-bold text-ink">Waktu & tempat</p>
            <p className="mt-2 flex gap-2 text-sm text-ink-2"><Icon name="clock" size={16} className="mt-0.5 shrink-0 text-primary" />{contact.hours}</p>
            <p className="mt-1.5 flex gap-2 text-sm text-ink-2"><Icon name="pin" size={16} className="mt-0.5 shrink-0 text-primary" />PTSP, {contact.address}</p>
          </div>
          {related.length > 0 && (
            <div className="rounded-[var(--radius-card)] border border-line bg-surface p-5">
              <p className="mb-3 text-sm font-bold text-ink">Layanan terkait</p>
              <div className="grid gap-1">{related.map((r) => <Link key={r.slug} to={r.href || `/layanan/${r.slug}`} className="flex items-center gap-2 rounded-xl p-2 text-sm text-ink-2 hover:bg-surface-2 hover:text-primary"><Icon name={r.icon} size={16} className="text-primary" />{r.title}</Link>)}</div>
            </div>
          )}
        </aside>
      </Container>
    </>
  );
}

/* ---------------- Surat masuk online ---------------- */
export function SuratMasuk() {
  useTitle('Layanan Surat Masuk');
  const [params] = useSearchParams();
  const [done, setDone] = useState(null);
  const [err, setErr] = useState({});
  const [file, setFile] = useState(null);
  const submit = (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    const er = {};
    if (!f.name?.trim()) er.name = 'Nama wajib diisi.';
    if (!f.contact?.trim()) er.contact = 'Email atau nomor WhatsApp wajib diisi.';
    if (!f.perihal?.trim()) er.perihal = 'Perihal surat wajib diisi.';
    if (file && file.size > 10 * 1024 * 1024) er.file = 'Ukuran berkas maksimal 10 MB.';
    setErr(er);
    if (Object.keys(er).length) return;
    const d = new Date();
    const id = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}-${String(Math.floor(Math.random() * 9000) + 1000)}`;
    setDone(store.add('surat', { id, name: f.name, contact: f.contact, instansi: f.instansi, perihal: f.perihal, isi: f.isi, file: file?.name || null, date: nowStamp(), status: 'diterima' }));
  };
  return (
    <>
      <PageHero title="Layanan Surat Masuk Online" crumbs={[['Layanan', '/layanan'], ['Surat Masuk']]} subtitle="Ajukan dan lacak surat masuk secara mudah, transparan, dan daring. Terintegrasi dengan PTSP." />
      <Container className="mt-8 grid grid-cols-1 gap-8 sm:mt-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {done ? <TicketDone item={done} kind="surat" onReset={() => setDone(null)} /> : (
            <form onSubmit={submit} noValidate className="grid gap-4 rounded-[var(--radius-card)] border border-line bg-surface p-5 sm:p-7">
              <h2 className="text-lg font-bold text-ink">Formulir pengajuan surat</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Nama pemohon" required error={err.name}>{(id) => <input id={id} name="name" className={inputCls} aria-invalid={!!err.name} autoComplete="name" />}</Field>
                <Field label="Email / WhatsApp" required error={err.contact}>{(id) => <input id={id} name="contact" className={inputCls} aria-invalid={!!err.contact} placeholder="nama@mail.com atau 08…" />}</Field>
              </div>
              <Field label="Instansi / lembaga" hint="Kosongkan bila perorangan.">{(id) => <input id={id} name="instansi" className={inputCls} />}</Field>
              <Field label="Perihal surat" required error={err.perihal}>{(id) => <input id={id} name="perihal" defaultValue={params.get('perihal') || ''} className={inputCls} aria-invalid={!!err.perihal} />}</Field>
              <Field label="Ringkasan isi surat">{(id) => <textarea id={id} name="isi" rows={4} className={`${inputCls} h-auto py-3`} />}</Field>
              <Field label="Berkas pendukung" hint="PDF maks. 10 MB, JPG/PNG maks. 5 MB." error={err.file}>
                {(id) => (
                  <label htmlFor={id} className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-line-strong bg-surface-2 p-4 text-sm text-ink-2 hover:border-primary">
                    <Icon name="upload" size={20} className="text-primary" />{file ? file.name : 'Pilih berkas…'}
                    <input id={id} type="file" accept=".pdf,.jpg,.jpeg,.png" className="sr-only" onChange={(e) => setFile(e.target.files?.[0] || null)} />
                  </label>
                )}
              </Field>
              <button type="submit" className="mt-2 flex h-12 items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-on-primary hover:bg-primary-ink"><Icon name="send" size={16} />Kirim pengajuan</button>
              <p className="text-xs text-muted">Simulasi frontend: data tersimpan di perangkat ini dan tampil di panel admin, belum dikirim ke server.</p>
            </form>
          )}
        </div>
        <aside className="grid content-start gap-4 lg:col-span-5">
          <div className="rounded-[var(--radius-card)] border border-line bg-surface p-5">
            <p className="font-bold text-ink">Cara pengajuan</p>
            <ol className="mt-3 grid gap-2 text-sm text-ink-2">
              {['Isi data pemohon dan detail surat.', 'Unggah berkas pendukung bila ada.', 'Simpan nomor tracking yang muncul.', 'Tunggu verifikasi petugas PTSP melalui email/WhatsApp.', 'Lacak perkembangan di halaman Cek Status.'].map((t, i) => <li key={t} className="flex gap-2"><span className="grid size-6 shrink-0 place-items-center rounded-full bg-accent text-xs font-bold text-on-accent">{i + 1}</span>{t}</li>)}
            </ol>
          </div>
          <Notice title="Berapa lama verifikasi?">Rata-rata 1–3 hari kerja, tergantung kelengkapan data dan kepadatan layanan. Bila perlu verifikasi fisik, PTSP akan menghubungi Anda.</Notice>
          <Link to="/lacak" className="flex h-12 items-center justify-center gap-2 rounded-full border border-line-strong bg-surface text-sm font-semibold text-primary hover:border-primary"><Icon name="ticket" size={16} />Cek status surat</Link>
        </aside>
      </Container>
    </>
  );
}

export function TicketDone({ item, kind, onReset }) {
  const label = { surat: 'Nomor tracking surat', pengaduan: 'Nomor tiket pengaduan', ppid: 'Nomor registrasi permohonan' }[kind];
  return (
    <div className="reveal rounded-[var(--radius-card)] border border-success/30 bg-surface p-6 text-center sm:p-10">
      <span className="mx-auto grid size-14 place-items-center rounded-full bg-success/10 text-success"><Icon name="check" size={28} strokeWidth={2.4} /></span>
      <h2 className="mt-4 text-xl font-bold text-ink">Terkirim, terima kasih!</h2>
      <p className="mt-1 text-sm text-muted">{label} Anda:</p>
      <p className="mx-auto mt-3 w-fit rounded-xl border-2 border-dashed border-accent bg-accent-soft px-6 py-3 font-mono text-2xl font-bold tracking-wider text-ink">{item.id}</p>
      <p className="mt-3 text-sm text-muted">Simpan nomor ini untuk memantau status di halaman Cek Status.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        <Link to={`/lacak?id=${item.id}`} className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-on-primary"><Icon name="search" size={16} />Cek status</Link>
        <button type="button" onClick={() => navigator.clipboard?.writeText(item.id)} className="inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-sm font-semibold text-ink-2">Salin nomor</button>
        <button type="button" onClick={onReset} className="inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold text-primary">Kirim lagi</button>
      </div>
    </div>
  );
}

/* ---------------- Cek status (surat, pengaduan, PPID) ---------------- */
const FLOW = ['diterima', 'verifikasi', 'diproses', 'selesai'];
export function Lacak() {
  useTitle('Cek Status Layanan');
  const [params, setParams] = useSearchParams();
  const [v, setV] = useState(params.get('id') || '');
  const id = params.get('id') || '';
  const found = id && (['surat', 'pengaduan', 'ppid'].map((k) => [k, store.find(k, id)]).find(([, x]) => x));
  const [kind, item] = found || [];
  const st = item?.status === 'baru' ? 'diterima' : item?.status;
  const step = FLOW.indexOf(st);
  return (
    <>
      <PageHero title="Cek Status Layanan" crumbs={[['Layanan', '/layanan'], ['Cek Status']]} subtitle="Masukkan nomor tracking surat, nomor tiket pengaduan, atau nomor registrasi PPID.">
        <form onSubmit={(e) => { e.preventDefault(); setParams(v.trim() ? { id: v.trim() } : {}); }} className="mt-6 flex max-w-2xl gap-2">
          <label htmlFor="lacak" className="sr-only">Nomor tiket</label>
          <input id="lacak" value={v} onChange={(e) => setV(e.target.value)} placeholder="Contoh: 261208-0007 atau ADU-2612-0412" className="h-12 min-w-0 flex-1 rounded-lg border border-line-strong bg-surface px-4 font-mono text-sm text-ink focus:border-primary focus:outline-none" />
          <button type="submit" className="h-12 shrink-0 rounded-full bg-primary px-6 text-sm font-semibold text-on-primary hover:bg-primary-ink">Lacak</button>
        </form>
      </PageHero>
      <Container className="mt-8 max-w-3xl sm:mt-12">
        {!id && <Notice title="Contoh nomor untuk dicoba">Surat masuk <button type="button" className="font-mono font-semibold text-primary underline" onClick={() => { setV('261208-0007'); setParams({ id: '261208-0007' }); }}>261208-0007</button> · Pengaduan <button type="button" className="font-mono font-semibold text-primary underline" onClick={() => { setV('ADU-2612-0412'); setParams({ id: 'ADU-2612-0412' }); }}>ADU-2612-0412</button></Notice>}
        {id && !item && <EmptyState icon="search" title="Nomor tidak ditemukan">Periksa kembali nomor Anda. Tidak ingat nomornya? Cek email/WhatsApp pengajuan atau hubungi petugas PTSP.</EmptyState>}
        {item && (
          <div className="reveal rounded-[var(--radius-card)] border border-line bg-surface p-5 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">{{ surat: 'Surat masuk', pengaduan: 'Pengaduan', ppid: 'Permohonan informasi' }[kind]}</p>
                <p className="mt-1 font-mono text-xl font-bold text-ink">{item.id}</p>
              </div>
              <span className={`rounded-full px-3 py-1 text-sm font-semibold ${st === 'selesai' ? 'bg-success/10 text-success' : st === 'ditolak' ? 'bg-danger/10 text-danger' : 'bg-accent-soft text-primary'}`}>{STATUS_LABEL[item.status]}</span>
            </div>
            <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-line pt-5 text-sm sm:grid-cols-2">
              <div><dt className="text-muted">Nama</dt><dd className="font-semibold text-ink">{item.anonymous ? 'Dirahasiakan' : item.name}</dd></div>
              <div><dt className="text-muted">Tanggal</dt><dd className="font-semibold text-ink">{item.date}</dd></div>
              <div className="sm:col-span-2"><dt className="text-muted">Perihal</dt><dd className="font-semibold text-ink">{item.perihal || item.subject || item.info}</dd></div>
            </dl>
            {st !== 'ditolak' && (
              <ol className="mt-6 grid grid-cols-4 gap-2">
                {FLOW.map((f, i) => (
                  <li key={f} className="text-center">
                    <span className={`mx-auto grid size-9 place-items-center rounded-full text-xs font-bold ${i <= step ? 'bg-primary text-on-primary' : 'bg-surface-2 text-muted'}`}>{i < step ? <Icon name="check" size={16} strokeWidth={2.4} /> : i + 1}</span>
                    <span className={`mt-1.5 block text-[11px] sm:text-xs ${i <= step ? 'font-semibold text-ink' : 'text-muted'}`}>{STATUS_LABEL[f]}</span>
                  </li>
                ))}
              </ol>
            )}
            {item.reply && <Notice tone="success" className="mt-6" title="Tanggapan petugas">{item.reply}</Notice>}
          </div>
        )}
      </Container>
    </>
  );
}
