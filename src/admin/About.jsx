import { useState } from 'react';
import Icon from '../components/Icon';
import { LOGO } from '../data/site';
import { Button, cn, PageHeader, Panel, PanelHeader, ring } from './ui';

/* Halaman "Tentang website": fitur, panduan penggunaan, keamanan, teknologi, dan pengembang. */

const FEATURES = [
  ['grid', 'Dashboard', 'Ringkasan pengunjung, antrean layanan yang perlu ditindaklanjuti, nilai IKM, agenda, dan aktivitas pengelola.'],
  ['newspaper', 'Berita, artikel & pengumuman', 'Tulis dengan editor lengkap, jadwalkan terbit, dan dapatkan SEO otomatis (judul meta, deskripsi, slug).'],
  ['calendar', 'Agenda', 'Jadwal rapat, pembinaan, bimbingan perkawinan, dan kegiatan kantor.'],
  ['folder', 'Dokumen', 'Unggah dokumen informasi publik dan formulir kepegawaian per kategori, lengkap dengan SEO dokumen.'],
  ['image', 'Galeri', 'Album foto kegiatan dengan unggah banyak foto sekaligus.'],
  ['badge', 'Standar layanan', 'Ubah persyaratan, waktu, dan biaya setiap layanan; sembunyikan layanan yang tidak aktif.'],
  ['inbox', 'Pengaduan & surat masuk', 'Tindak lanjuti pengaduan dan surat online; tanggapan langsung tampil di halaman Cek Status.'],
  ['file', 'Permohonan PPID', 'Kelola permohonan informasi publik sesuai tenggat UU 14/2008.'],
  ['star', 'Survei kepuasan (IKM)', 'Nilai IKM 9 unsur PermenPAN-RB 14/2017, mutu pelayanan, dan unduh CSV.'],
  ['lock', 'Keamanan', 'Pantau serangan, skor keamanan, blokir IP, dan panduan fitur keamanan.'],
  ['database', 'Cadangan data', 'Buat, jadwalkan, unduh (JSON/CSV), dan pulihkan cadangan, termasuk dari file.'],
  ['user', 'Pengguna', 'Tambah, ubah, nonaktifkan, dan hapus akun pengelola; atur peran dan verifikasi dua langkah.'],
];

const GUIDE = [
  ['Menerbitkan berita', ['Klik "Tulis berita" di sidebar.', 'Isi judul dan isi; gunakan toolbar untuk subjudul, gambar, dan tautan.', 'Pilih kategori, unggah foto sampul, cek skor SEO di panel kanan.', 'Klik "Terbitkan" atau atur jadwal terbit.']],
  ['Menindaklanjuti pengaduan', ['Buka Layanan & Partisipasi → Pengaduan.', 'Pilih pengaduan, baca uraian dan kategorinya.', 'Ubah status (Diproses/Selesai) dan tulis tanggapan.', 'Pelapor melihat tanggapan di halaman Cek Status dengan nomor tiketnya.']],
  ['Menambah pengguna', ['Buka Sistem → Pengguna → "Tambah pengguna".', 'Isi nama, email dinas, peran, dan unit kerja.', 'Aktifkan "Wajibkan verifikasi dua langkah" untuk akun penting.', 'Klik "Kirim undangan".']],
  ['Membuat & memulihkan cadangan', ['Buka Sistem → Cadangan data.', 'Klik "Cadangkan sekarang", atau atur jadwal otomatis.', 'Unduh data dalam format JSON atau CSV (Excel).', 'Untuk memulihkan, unggah file JSON di bagian "Pulihkan dari file".']],
];

const SECURITY = [
  ['HTTPS & SSL', 'Seluruh koneksi terenkripsi; HSTS mencegah akses tanpa enkripsi.'],
  ['Firewall (WAF)', 'Memblokir SQL Injection, XSS, path traversal, dan bot pemindai.'],
  ['Login aman', 'Batas percobaan login, verifikasi dua langkah (2FA), dan sesi otomatis berakhir.'],
  ['Hak akses', 'Setiap pengguna hanya bisa membuka menu sesuai perannya.'],
  ['Cadangan terenkripsi', 'Cadangan harian AES-256 di lokasi terpisah; bisa dipulihkan kapan saja.'],
  ['Pemantauan 24 jam', 'Uptime, malware, dan file sensitif dipindai berkala; serangan tinggi dikirim notifikasi.'],
];

const TECH = [['React 19', 'Antarmuka cepat & modern'], ['Vite 6', 'Build ringan & cepat'], ['Tailwind CSS v4', 'Tampilan konsisten & responsif'], ['Vercel', 'Hosting global berkinerja tinggi'], ['SEO & Open Graph', 'Mudah ditemukan di Google & medsos'], ['Aksesibilitas', 'Widget aksesibilitas untuk semua pengunjung']];

export default function AboutAdmin() {
  const [open, setOpen] = useState(0);
  return (
    <div>
      <PageHeader title="Tentang website" description="Penjelasan fitur, cara penggunaan, keamanan, dan informasi pengembang website Kantor Kementerian Agama Kabupaten Lampung Selatan." />

      {/* Kartu identitas */}
      <Panel padding={false} className="overflow-hidden">
        <div className="grid grid-cols-1 gap-6 bg-primary p-6 text-white sm:p-8 lg:grid-cols-[auto_1fr_auto] lg:items-center">
          <span className="grid size-20 place-items-center rounded-2xl bg-white p-2"><img src={LOGO} alt="Logo Kementerian Agama" className="size-full object-contain" /></span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/70">Portal resmi</p>
            <h2 className="mt-1 text-[22px] font-semibold leading-tight sm:text-[26px]">Website Kemenag Kabupaten Lampung Selatan</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/85">Sarana informasi publik, keterbukaan informasi (PPID), dan saluran aspirasi masyarakat Lampung, dikelola melalui panel admin ini.</p>
          </div>
          <div className="flex flex-wrap gap-2 lg:flex-col">
            {[['Versi', '1.0'], ['Rilis', 'Desember 2026'], ['Domain', 'kemenaglampungselatan.org']].map(([k, v]) => (
              <span key={k} className="rounded-xl bg-white/10 px-3 py-1.5 text-xs"><span className="text-white/70">{k}: </span><b className="font-semibold">{v}</b></span>
            ))}
          </div>
        </div>
      </Panel>

      {/* Fitur */}
      <Panel className="mt-4">
        <PanelHeader title="Fitur panel admin" subtitle={`${FEATURES.length} modul untuk mengelola seluruh isi website`} />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {FEATURES.map(([ic, t, d]) => (
            <div key={t} className={cn('flex gap-3 rounded-2xl p-4', ring)}>
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary"><Icon name={ic} size={18} strokeWidth={1.8} /></span>
              <div><p className="text-sm font-semibold text-ink">{t}</p><p className="mt-1 text-[13px] leading-relaxed text-muted">{d}</p></div>
            </div>
          ))}
        </div>
      </Panel>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-2">
        {/* Panduan */}
        <Panel>
          <PanelHeader title="Panduan penggunaan" subtitle="Langkah singkat untuk tugas yang paling sering dilakukan" />
          <div className="space-y-2">
            {GUIDE.map(([t, steps], i) => (
              <div key={t} className={cn('overflow-hidden rounded-2xl', ring)}>
                <button type="button" onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full cursor-pointer items-center gap-3 px-4 py-3 text-left hover:bg-surface-2">
                  <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-primary text-xs font-semibold text-white">{i + 1}</span>
                  <span className="flex-1 text-sm font-semibold text-ink">{t}</span>
                  <Icon name="chevronDown" size={16} className={cn('text-muted transition-transform', open === i && 'rotate-180')} />
                </button>
                {open === i && (
                  <ol className="space-y-2 border-t border-line px-4 py-3">
                    {steps.map((s, j) => <li key={j} className="flex gap-2.5 text-[13px] leading-relaxed text-ink-2"><span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary-soft text-[11px] font-semibold text-primary">{j + 1}</span>{s}</li>)}
                  </ol>
                )}
              </div>
            ))}
          </div>
        </Panel>

        {/* Keamanan */}
        <Panel>
          <PanelHeader title="Keamanan website" subtitle="Perlindungan berlapis untuk data dan pengunjung" action={<Button variant="secondary" size="sm" to="/admin/keamanan">Buka pemantauan</Button>} />
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {SECURITY.map(([t, d]) => (
              <li key={t} className={cn('rounded-2xl p-4', ring)}>
                <p className="flex items-center gap-2 text-sm font-semibold text-ink"><span className="grid size-5 place-items-center rounded-full bg-success text-white"><Icon name="check" size={12} strokeWidth={3} /></span>{t}</p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{d}</p>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      {/* Teknologi */}
      <Panel className="mt-4">
        <PanelHeader title="Teknologi" subtitle="Dibangun dengan teknologi web modern" />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
          {TECH.map(([t, d]) => <div key={t} className="rounded-2xl bg-surface-2 p-4"><p className="text-sm font-semibold text-ink">{t}</p><p className="mt-1 text-xs text-muted">{d}</p></div>)}
        </div>
      </Panel>

      {/* Pengembang */}
      <Panel className="mt-4" padding={false}>
        <div className="grid grid-cols-1 gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Dibangun oleh</p>
            <img src="/brand/arival-studio.svg" alt="Arival Studio" className="mt-3 h-10 w-auto sm:h-12" />
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-2">Website dan panel admin ini dirancang dan dikembangkan oleh <b className="text-ink">Arival Studio</b> — studio pengembangan website dan aplikasi untuk instansi pemerintah, pendidikan, dan bisnis. Hubungi kami untuk dukungan teknis, pelatihan admin, atau pengembangan fitur baru.</p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row lg:flex-col">
            <a href="https://arivalstudio.com" target="_blank" rel="noreferrer" className={cn('flex items-center gap-3 rounded-2xl px-4 py-3 transition-colors hover:bg-surface-2', ring)}>
              <span className="grid size-10 place-items-center rounded-xl bg-primary-soft text-primary"><Icon name="globe" size={18} /></span>
              <span><span className="block text-xs text-muted">Website</span><span className="block text-sm font-semibold text-ink">arivalstudio.com</span></span>
              <Icon name="external" size={14} className="ml-auto text-muted" />
            </a>
            <a href="https://wa.me/6282181361433" target="_blank" rel="noreferrer" className={cn('flex items-center gap-3 rounded-2xl px-4 py-3 transition-colors hover:bg-surface-2', ring)}>
              <span className="grid size-10 place-items-center rounded-xl bg-success/10 text-success"><Icon name="phone" size={18} /></span>
              <span><span className="block text-xs text-muted">Kontak developer (WhatsApp)</span><span className="block text-sm font-semibold tabular-nums text-ink">0821-8136-1433</span></span>
              <Icon name="external" size={14} className="ml-auto text-muted" />
            </a>
          </div>
        </div>
        <div className="border-t border-line bg-surface-2/60 px-6 py-3 text-xs text-muted sm:px-8">© 2026 Kantor Kementerian Agama Kabupaten Lampung Selatan · Dikembangkan oleh Arival Studio</div>
      </Panel>
    </div>
  );
}
