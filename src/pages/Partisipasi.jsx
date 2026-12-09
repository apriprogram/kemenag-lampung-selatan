import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Icon from '../components/Icon';
import { useTitle } from './Profil';
import { TicketDone } from './Layanan';
import { Accordion, Container, Field, inputCls, Lightbox, Notice, PageHero } from '../components/ui';
import { contact, faqs, pengaduanStats, ppid, services, waLink } from '../data/site';
import { nowStamp, store, ticket, useCollection } from '../lib/store';

const textareaCls = `${inputCls} h-auto py-3`;

/* ---------------- Pengaduan ---------------- */
const KATEGORI = ['Pelayanan PTSP', 'Haji & Umrah', 'Pendidikan Madrasah', 'KUA & Pernikahan', 'Pungutan liar', 'Perilaku pegawai', 'Lainnya'];
export function Pengaduan() {
  useTitle('Pengaduan Masyarakat');
  const [done, setDone] = useState(null);
  const [anon, setAnon] = useState(false);
  const [err, setErr] = useState({});
  const list = useCollection('pengaduan');
  const extra = Math.max(0, list.length - 3); // 3 = data awal simulasi; laporan baru menambah rekap
  const total = pengaduanStats.diterima + extra;
  const submit = (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    const er = {};
    if (!anon && !f.name?.trim()) er.name = 'Nama wajib diisi, atau centang kirim sebagai anonim.';
    if (!f.contact?.trim()) er.contact = 'Isi email/WhatsApp agar kami bisa memberi kabar.';
    if (!f.subject?.trim()) er.subject = 'Judul laporan wajib diisi.';
    if ((f.message || '').trim().length < 20) er.message = 'Ceritakan kronologi minimal 20 karakter.';
    setErr(er);
    if (Object.keys(er).length) return;
    setDone(store.add('pengaduan', { id: ticket('ADU'), name: anon ? 'Anonim' : f.name, contact: f.contact, category: f.category, subject: f.subject, message: f.message, location: f.location, date: nowStamp(), status: 'baru', anonymous: anon }));
  };
  return (
    <>
      <PageHero title="Pengaduan Masyarakat" crumbs={[['Pengaduan']]} subtitle="Laporkan pelayanan yang tidak sesuai standar. Identitas pelapor dijaga kerahasiaannya." />
      <Container className="mt-8 grid grid-cols-1 gap-8 sm:mt-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {done ? <TicketDone item={done} kind="pengaduan" onReset={() => setDone(null)} /> : (
            <form onSubmit={submit} noValidate className="grid gap-4 rounded-[var(--radius-card)] border border-line bg-surface p-5 sm:p-7">
              <h2 className="text-lg font-bold text-ink">Formulir pengaduan</h2>
              <label className="flex items-center gap-3 rounded-xl bg-surface-2 p-3 text-sm text-ink-2"><input type="checkbox" checked={anon} onChange={(e) => setAnon(e.target.checked)} className="size-4 accent-brand" />Kirim sebagai anonim (nama tidak ditampilkan ke petugas)</label>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {!anon && <Field label="Nama lengkap" required error={err.name}>{(id) => <input id={id} name="name" className={inputCls} aria-invalid={!!err.name} autoComplete="name" />}</Field>}
                <Field label="Email / WhatsApp" required error={err.contact} className={anon ? 'sm:col-span-2' : ''}>{(id) => <input id={id} name="contact" className={inputCls} aria-invalid={!!err.contact} />}</Field>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Kategori">{(id) => <select id={id} name="category" className={inputCls}>{KATEGORI.map((k) => <option key={k}>{k}</option>)}</select>}</Field>
                <Field label="Lokasi kejadian" hint="Mis. PTSP Kalianda, KUA Natar">{(id) => <input id={id} name="location" className={inputCls} />}</Field>
              </div>
              <Field label="Judul laporan" required error={err.subject}>{(id) => <input id={id} name="subject" className={inputCls} aria-invalid={!!err.subject} />}</Field>
              <Field label="Kronologi" required error={err.message} hint="Apa, kapan, di mana, dan siapa yang terlibat.">{(id) => <textarea id={id} name="message" rows={5} className={textareaCls} aria-invalid={!!err.message} />}</Field>
              <button type="submit" className="mt-2 flex h-12 items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-on-primary hover:bg-primary-ink"><Icon name="send" size={16} />Kirim pengaduan</button>
              <p className="text-xs text-muted">Simulasi frontend: laporan tersimpan di perangkat ini dan langsung tampil di panel admin.</p>
            </form>
          )}
        </div>
        <aside className="grid content-start gap-4 lg:col-span-5">
          <div className="rounded-[var(--radius-card)] bg-gradient-to-br from-primary to-nav-deep p-6 text-white">
            <p className="text-sm font-semibold text-white/75">Rekap pengaduan Kemenag Lampung Selatan</p>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              {[['Diterima', total], ['Selesai', pengaduanStats.selesai], ['Diproses', total - pengaduanStats.selesai]].map(([k, v]) => (
                <div key={k} className="rounded-xl bg-white/10 p-3"><p className="text-2xl font-extrabold tabular-nums text-accent">{v}</p><p className="text-xs text-white/75">{k}</p></div>
              ))}
            </div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/15"><div className="h-full rounded-full bg-accent" style={{ width: `${(pengaduanStats.selesai / total) * 100}%` }} /></div>
            <p className="mt-2 text-xs text-white/70">{Math.round((pengaduanStats.selesai / total) * 100)}% laporan telah diselesaikan</p>
          </div>
          <Link to="/lacak" className="flex h-12 items-center justify-center gap-2 rounded-full border border-line-strong bg-surface text-sm font-semibold text-primary hover:border-primary"><Icon name="ticket" size={16} />Lacak tiket pengaduan</Link>
          <div className="rounded-[var(--radius-card)] border border-line bg-surface p-5">
            <p className="font-bold text-ink">Kanal pengaduan lain</p>
            <div className="mt-3 grid gap-2">
              {[['SP4N LAPOR!', 'https://www.lapor.go.id', '/images/span-lapor.webp'], ['Dumas Kemenag', 'https://dumas.kemenag.go.id', '/images/dumas.webp']].map(([t, href, img]) => (
                <a key={t} href={href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-xl border border-line p-3 hover:border-primary"><img src={img} alt="" className="h-9 w-16 rounded-lg bg-white object-contain" /><span className="flex-1 text-sm font-semibold text-ink">{t}</span><Icon name="arrowUpRight" size={15} className="text-muted" /></a>
              ))}
              <a href={waLink('Assalamu\'alaikum, saya ingin menyampaikan pengaduan.')} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-xl border border-line p-3 hover:border-primary"><span className="grid h-9 w-16 place-items-center rounded-lg bg-success/10 text-success"><Icon name="whatsapp" size={20} /></span><span className="flex-1 text-sm font-semibold text-ink">WhatsApp {contact.phone}</span><Icon name="arrowUpRight" size={15} className="text-muted" /></a>
            </div>
          </div>
        </aside>
      </Container>
    </>
  );
}

/* ---------------- Survei Kepuasan Masyarakat (9 unsur, PermenPAN-RB 14/2017) ---------------- */
const UNSUR = ['Persyaratan', 'Sistem, mekanisme, dan prosedur', 'Waktu penyelesaian', 'Biaya/tarif', 'Produk spesifikasi jenis pelayanan', 'Kompetensi pelaksana', 'Perilaku pelaksana', 'Penanganan pengaduan, saran, dan masukan', 'Sarana dan prasarana'];
const SKALA = [['Tidak baik', 1], ['Kurang baik', 2], ['Baik', 3], ['Sangat baik', 4]];
const mutu = (n) => (n >= 88.31 ? ['A', 'Sangat baik'] : n >= 76.61 ? ['B', 'Baik'] : n >= 65 ? ['C', 'Kurang baik'] : ['D', 'Tidak baik']);
export function Ikm() {
  useTitle('Survei Kepuasan Masyarakat');
  const rows = useCollection('ikm');
  const [scores, setScores] = useState({});
  const [sent, setSent] = useState(false);
  const avg = (rows.reduce((s, r) => s + r.scores.reduce((a, b) => a + b, 0) / r.scores.length, 0) / (rows.length || 1)) * 25;
  const [grade, label] = mutu(avg);
  const submit = (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    store.add('ikm', { id: `IKM-${Date.now()}`, layanan: f.layanan, scores: UNSUR.map((_, i) => scores[i] || 3), saran: f.saran, date: nowStamp() });
    setSent(true);
  };
  const complete = Object.keys(scores).length === UNSUR.length;
  return (
    <>
      <PageHero title="Survei Kepuasan Masyarakat" crumbs={[['Pengaduan', '/pengaduan'], ['IKM']]} subtitle="Nilai layanan yang baru Anda terima. Hanya butuh satu menit dan tanpa identitas." />
      <Container className="mt-8 grid grid-cols-1 gap-8 sm:mt-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          {sent ? (
            <div className="reveal rounded-[var(--radius-card)] border border-success/30 bg-surface p-8 text-center">
              <span className="mx-auto grid size-14 place-items-center rounded-full bg-success/10 text-success"><Icon name="heart" size={26} /></span>
              <h2 className="mt-4 text-xl font-bold text-ink">Jazakumullah khairan!</h2>
              <p className="mt-1 text-sm text-muted">Penilaian Anda membantu kami memperbaiki pelayanan.</p>
              <button type="button" onClick={() => { setSent(false); setScores({}); }} className="mt-5 h-11 rounded-full border border-line-strong px-5 text-sm font-semibold text-primary">Isi survei lain</button>
            </div>
          ) : (
            <form onSubmit={submit} className="grid gap-4 rounded-[var(--radius-card)] border border-line bg-surface p-5 sm:p-7">
              <Field label="Layanan yang diterima">{(id) => <select id={id} name="layanan" className={inputCls}>{services.map((s) => <option key={s.slug}>{s.title}</option>)}</select>}</Field>
              <div className="grid gap-3">
                {UNSUR.map((u, i) => (
                  <fieldset key={u} className="rounded-xl border border-line p-4">
                    <legend className="px-1 text-sm font-semibold text-ink">U{i + 1}. {u}</legend>
                    <div className="mt-1 grid grid-cols-4 gap-1.5">
                      {SKALA.map(([l, v]) => (
                        <label key={v} className={`flex cursor-pointer flex-col items-center gap-1 rounded-xl border p-2 text-center text-[11px] transition sm:text-xs ${scores[i] === v ? 'border-primary bg-primary text-on-primary' : 'border-line text-ink-2 hover:border-primary'}`}>
                          <input type="radio" name={`u${i}`} value={v} className="sr-only" onChange={() => setScores({ ...scores, [i]: v })} />
                          <span className="text-base">{['😞', '😐', '🙂', '😄'][v - 1]}</span>{l}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                ))}
              </div>
              <Field label="Saran dan masukan">{(id) => <textarea id={id} name="saran" rows={3} className={textareaCls} />}</Field>
              <button type="submit" disabled={!complete} className="flex h-12 items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-on-primary hover:bg-primary-ink disabled:opacity-50">{complete ? 'Kirim penilaian' : `Lengkapi ${UNSUR.length - Object.keys(scores).length} unsur lagi`}</button>
            </form>
          )}
        </div>
        <aside className="grid content-start gap-4 lg:col-span-4">
          <div className="rounded-[var(--radius-card)] bg-accent p-6 text-center text-on-accent">
            <p className="text-sm font-semibold text-nav-deep/75">Indeks Kepuasan Masyarakat</p>
            <p className="mt-2 text-6xl font-extrabold tabular-nums text-nav-deep">{avg.toFixed(1)}</p>
            <p className="mt-1 font-bold text-nav-deep">Mutu {grade} · {label}</p>
            <p className="mt-2 text-xs text-nav-deep/70">Dari {rows.length} responden (simulasi)</p>
          </div>
          <Notice>Halaman IKM di situs lama hanya berisi judul tanpa survei. Perhitungan mengikuti PermenPAN-RB Nomor 14 Tahun 2017 (9 unsur, nilai 25–100).</Notice>
        </aside>
      </Container>
    </>
  );
}

/* ---------------- Kontak + FAQ ---------------- */
export function Kontak() {
  useTitle('Hubungi Kami');
  const [sent, setSent] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    if (!f.name || !f.contact || !f.message) return;
    store.add('pesan', { id: `MSG-${Date.now()}`, ...f, date: nowStamp(), status: 'baru' });
    setSent(true);
    e.currentTarget.reset();
  };
  return (
    <>
      <PageHero title="Hubungi Kami" crumbs={[['Hubungi Kami']]} subtitle="Kami siap membantu pada jam layanan. Untuk keluhan resmi gunakan halaman Pengaduan." />
      <Container className="mt-8 grid grid-cols-1 gap-6 sm:mt-12 lg:grid-cols-3">
        {[['pin', 'Alamat kantor', contact.address, `https://www.google.com/maps/search/${encodeURIComponent(contact.mapQuery)}`], ['whatsapp', 'WhatsApp & telepon', contact.phone, waLink()], ['clock', 'Jam layanan', contact.hours, null]].map(([ic, t, v, href]) => {
          const C = href ? 'a' : 'div';
          return (
            <C key={t} {...(href ? { href, target: '_blank', rel: 'noopener noreferrer' } : {})} className="group flex gap-4 rounded-[var(--radius-card)] border border-line bg-surface p-5 transition hover:border-primary">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary text-on-primary group-hover:bg-accent group-hover:text-on-accent"><Icon name={ic} size={22} /></span>
              <span><span className="block text-xs font-semibold uppercase tracking-wider text-muted">{t}</span><span className="mt-1 block font-semibold leading-snug text-ink">{v}</span></span>
            </C>
          );
        })}
      </Container>
      <Container className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface-2 lg:col-span-7">
          <iframe title="Peta Kantor Kemenag Lampung Selatan" src={`https://maps.google.com/maps?q=${encodeURIComponent(contact.mapQuery)}&z=15&output=embed`} className="h-80 w-full lg:h-full lg:min-h-[420px]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
        <form onSubmit={submit} className="grid content-start gap-4 rounded-[var(--radius-card)] border border-line bg-surface p-5 sm:p-7 lg:col-span-5">
          <h2 className="text-lg font-bold text-ink">Kirim pesan</h2>
          <Field label="Nama" required>{(id) => <input id={id} name="name" required className={inputCls} />}</Field>
          <Field label="Email / WhatsApp" required>{(id) => <input id={id} name="contact" required className={inputCls} />}</Field>
          <Field label="Subjek">{(id) => <input id={id} name="subject" className={inputCls} />}</Field>
          <Field label="Pesan" required>{(id) => <textarea id={id} name="message" rows={4} required className={textareaCls} />}</Field>
          {sent && <Notice tone="success" icon="check">Pesan terkirim. Petugas akan membalas pada jam layanan.</Notice>}
          <button type="submit" className="flex h-12 items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-on-primary hover:bg-primary-ink"><Icon name="send" size={16} />Kirim pesan</button>
        </form>
      </Container>
      <Container id="faq" className="mt-16 max-w-4xl scroll-mt-24">
                <h2 className="mt-2 text-center text-2xl font-bold text-ink sm:text-3xl">Pertanyaan yang sering diajukan</h2>
        <div className="mt-8"><Accordion items={faqs} /></div>
      </Container>
    </>
  );
}

/* ---------------- PPID ---------------- */
export function Ppid() {
  useTitle('PPID');
  const [tab, setTab] = useState('profil');
  const [zoom, setZoom] = useState(false);
  const TABS = [['profil', 'Profil'], ['tugas', 'Tugas'], ['alur', 'Alur permohonan'], ['struktur', 'Struktur PPID']];
  return (
    <>
      <PageHero title="Pejabat Pengelola Informasi dan Dokumentasi" crumbs={[['PPID']]} subtitle="Keterbukaan informasi publik Kantor Kementerian Agama Kabupaten Lampung Selatan.">
        <div className="mt-6 flex flex-wrap gap-2">
          <Link to="/ppid/permohonan" className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-on-primary hover:bg-primary-ink"><Icon name="send" size={16} />Ajukan permohonan</Link>
          <Link to="/informasi" className="inline-flex h-11 items-center gap-2 rounded-full bg-surface px-5 text-sm font-semibold text-primary ring-1 ring-inset ring-line-strong hover:ring-primary"><Icon name="folder" size={16} />Daftar informasi publik</Link>
        </div>
      </PageHero>
      <Container className="mt-8 max-w-5xl sm:mt-12">
        <div className="no-scrollbar -mx-4 mb-6 flex gap-1 overflow-x-auto border-b border-line px-4 sm:mx-0 sm:px-0" role="tablist">
          {TABS.map(([v, l]) => <button key={v} type="button" role="tab" aria-selected={tab === v} onClick={() => setTab(v)} className={`-mb-px h-11 shrink-0 border-b-2 px-4 text-sm font-semibold transition ${tab === v ? 'border-accent text-primary' : 'border-transparent text-muted hover:text-ink'}`}>{l}</button>)}
        </div>
        <div key={tab} className="reveal">
          {tab === 'profil' && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-[var(--radius-card)] bg-primary p-6 text-on-primary"><p className="text-xs font-bold uppercase tracking-wider text-accent">Visi PPID</p><p className="mt-2 text-lg font-semibold leading-snug">{ppid.visi}</p></div>
              <div className="rounded-[var(--radius-card)] border border-line bg-surface p-6"><p className="text-xs font-bold uppercase tracking-wider text-primary">Misi PPID</p><ol className="mt-3 grid list-decimal gap-2 pl-5 text-sm text-ink-2">{ppid.misi.map((m) => <li key={m}>{m}</li>)}</ol></div>
              <div className="rounded-[var(--radius-card)] border border-line bg-surface p-6 md:col-span-2"><p className="text-xs font-bold uppercase tracking-wider text-primary">Dasar hukum</p><ul className="mt-3 grid grid-cols-1 gap-2 text-sm text-ink-2 sm:grid-cols-2">{ppid.dasar.map((d) => <li key={d} className="flex gap-2"><Icon name="scale" size={16} className="mt-0.5 shrink-0 text-accent" />{d}</li>)}</ul></div>
            </div>
          )}
          {tab === 'tugas' && <ol className="grid gap-2.5">{ppid.tugas.map((t, i) => <li key={t} className="flex gap-3 rounded-xl border border-line bg-surface p-4 text-sm text-ink-2"><span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary-soft text-xs font-bold text-primary">{i + 1}</span>{t}</li>)}</ol>}
          {tab === 'alur' && <ol className="grid grid-cols-1 gap-3 md:grid-cols-5">{ppid.alur.map(([t, d], i) => <li key={t} className="rounded-xl border border-line bg-surface p-4"><span className="grid size-9 place-items-center rounded-full bg-accent text-sm font-bold text-on-accent">{i + 1}</span><p className="mt-3 font-semibold text-ink">{t}</p><p className="mt-1 text-xs text-muted">{d}</p></li>)}</ol>}
          {tab === 'struktur' && <button type="button" onClick={() => setZoom(true)} className="block overflow-hidden rounded-[var(--radius-card)] border border-line bg-white"><img src="/images/struktur-ppid.webp" alt="Struktur organisasi PPID" className="w-full" /></button>}
        </div>
        <Notice tone="warn" className="mt-8">Misi PPID pada situs lama menyebut “Kantor Wilayah Kementerian Agama Provinsi Kalimantan Timur”. Teks ini sudah disesuaikan untuk Kabupaten Lampung Selatan.</Notice>
        {zoom && <Lightbox photos={[{ src: '/images/struktur-ppid.webp', caption: 'Struktur PPID' }]} index={0} onClose={() => setZoom(false)} />}
      </Container>
    </>
  );
}

export function PpidPermohonan() {
  useTitle('Permohonan Informasi');
  const [params] = useSearchParams();
  const [done, setDone] = useState(null);
  const submit = (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    if (!f.name || !f.contact || !f.info) return;
    setDone(store.add('ppid', { id: ticket('PPID'), ...f, date: nowStamp(), status: 'baru' }));
  };
  return (
    <>
      <PageHero title="Permohonan Informasi Publik" crumbs={[['PPID', '/ppid'], ['Permohonan']]} subtitle="Diproses paling lambat 10 hari kerja sesuai UU Nomor 14 Tahun 2008." />
      <Container className="mt-8 max-w-3xl sm:mt-12">
        {done ? <TicketDone item={done} kind="ppid" onReset={() => setDone(null)} /> : (
          <form onSubmit={submit} className="grid gap-4 rounded-[var(--radius-card)] border border-line bg-surface p-5 sm:p-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Nama pemohon" required>{(id) => <input id={id} name="name" required className={inputCls} />}</Field>
              <Field label="Email / WhatsApp" required>{(id) => <input id={id} name="contact" required className={inputCls} />}</Field>
            </div>
            <Field label="Pekerjaan / lembaga">{(id) => <input id={id} name="lembaga" className={inputCls} />}</Field>
            <Field label="Informasi yang dimohon" required>{(id) => <textarea id={id} name="info" rows={3} required defaultValue={params.get('info') || ''} className={textareaCls} />}</Field>
            <Field label="Tujuan penggunaan informasi">{(id) => <input id={id} name="tujuan" className={inputCls} />}</Field>
            <Field label="Cara memperoleh informasi">{(id) => <select id={id} name="cara" className={inputCls}><option>Salinan elektronik (email)</option><option>Salinan cetak, diambil langsung</option><option>Melihat/membaca di kantor</option></select>}</Field>
            <button type="submit" className="flex h-12 items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-on-primary hover:bg-primary-ink"><Icon name="send" size={16} />Kirim permohonan</button>
          </form>
        )}
      </Container>
    </>
  );
}
