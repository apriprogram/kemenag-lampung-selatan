/*
 * Data website Kantor Kementerian Agama Kabupaten Lampung Selatan.
 * Sumber: situs lama kemenaglampungselatan.org (diarsipkan di ../bahan/situs-lama, 10 Des 2026).
 * Isi yang belum punya sumber resmi diberi `contoh: true` dan tampil dengan label "Contoh".
 * Berita dari Kemenag Kota Samarinda yang ikut tampil di situs lama sengaja tidak dipakai (lihat audit.md).
 */

export const ORG = 'Kantor Kementerian Agama Kabupaten Lampung Selatan';
export const ORG_SHORT = 'Kemenag Lampung Selatan';
export const LOGO = '/brand/logo-kemenag.svg';
export const DOMAIN = 'kemenaglampungselatan.org';

export const contact = {
  address: 'Jl. Lintas Sumatera No. 03, Kalianda, Kabupaten Lampung Selatan, Lampung',
  phone: '0821-3483-3549',
  phoneRaw: '+6282134833549',
  whatsapp: '6282134833549',
  email: 'info@kemenag.go.id',
  hours: 'Senin–Jumat, 08.00–16.00 WIB',
  mapQuery: 'Kantor Kementerian Agama Kabupaten Lampung Selatan, Kalianda',
};
export const waLink = (text = '') => `https://wa.me/${contact.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

export const social = [
  ['facebook', 'Facebook', 'https://facebook.com/kemenag.ri'],
  ['instagram', 'Instagram', 'https://instagram.com/kemenag_ri'],
  ['x', 'X (Twitter)', 'https://twitter.com/kemenag_ri'],
  ['youtube', 'YouTube', 'https://youtube.com/@KemenagRI'],
];

export const kepala = {
  name: 'H. Aji Mulyadi, S.Ag., M.Pd.',
  role: 'Kepala Kantor Kementerian Agama Kabupaten Lampung Selatan',
  photo: '/images/kepala-kantor.webp',
  greeting: [
    'Assalamu’alaikum warahmatullahi wabarakatuh. Selamat datang di website resmi Kantor Kementerian Agama Kabupaten Lampung Selatan.',
    'Website ini kami hadirkan sebagai pintu layanan dan informasi bagi masyarakat: mulai dari layanan keagamaan, pendidikan madrasah, haji dan umrah, hingga pengaduan dan keterbukaan informasi publik. Semua dapat diakses kapan saja, dari mana saja.',
    'Semoga kehadirannya memperkuat pelayanan yang profesional, transparan, dan tanpa diskriminasi, sejalan dengan semangat Ikhlas Beramal.',
  ],
  contoh: true,
};

/* ---------------- Menu ---------------- */
export const menu = [
  { label: 'Beranda', href: '/' },
  {
    label: 'Profil',
    feature: { text: 'Sejarah, tugas dan fungsi, visi misi, struktur organisasi, serta maklumat pelayanan.', cta: 'Sambutan Kepala', href: '/profil/sambutan' },
    children: [
      { label: 'Sambutan Kepala Kantor', href: '/profil/sambutan', icon: 'user' },
      { label: 'Sejarah Singkat', href: '/profil/sejarah', icon: 'book' },
      { label: 'Tugas dan Fungsi', href: '/profil/tugas-fungsi', icon: 'shield' },
      { label: 'Visi dan Misi', href: '/profil/visi-misi', icon: 'eye' },
      { label: 'Struktur Organisasi', href: '/profil/struktur', icon: 'users' },
      { label: 'KUA Kecamatan', href: '/profil/kua', icon: 'landmark' },
      { label: 'Lambang', href: '/profil/lambang', icon: 'star' },
      { label: 'Maklumat Pelayanan', href: '/profil/maklumat', icon: 'scale' },
    ],
  },
  {
    label: 'Layanan',
    feature: { text: 'Persyaratan, alur, dan formulir daring layanan Kemenag Lampung Selatan melalui PTSP.', cta: 'Semua Layanan', href: '/layanan' },
    children: [
      { label: 'Daftar Layanan (PTSP)', href: '/layanan', icon: 'grid' },
      { label: 'Layanan Surat Masuk', href: '/layanan/surat-masuk', icon: 'send' },
      { label: 'Rekomendasi Mutasi Siswa', href: '/layanan/mutasi-siswa', icon: 'school' },
      { label: 'Sertifikasi Halal', href: '/layanan/sertifikasi-halal', icon: 'badge' },
      { label: 'Pendaftaran Haji', href: '/layanan/pendaftaran-haji', icon: 'kaaba' },
      { label: 'Cek Status Layanan', href: '/lacak', icon: 'search' },
    ],
  },
  {
    label: 'Informasi',
    feature: { text: 'Berita, pengumuman, artikel, dokumen informasi publik, dan statistik keagamaan.', cta: 'Berita Terbaru', href: '/berita' },
    children: [
      { label: 'Berita', href: '/berita', icon: 'newspaper' },
      { label: 'Pengumuman', href: '/pengumuman', icon: 'bell' },
      { label: 'Artikel', href: '/artikel', icon: 'edit' },
      { label: 'Agenda', href: '/agenda', icon: 'calendar' },
      { label: 'Galeri', href: '/galeri', icon: 'image' },
      { label: 'Dokumen Informasi', href: '/informasi', icon: 'folder' },
      { label: 'Statistik', href: '/statistik', icon: 'chart' },
      { label: 'Produk Hukum (JDIH)', href: 'https://jdih.kemenag.go.id/', icon: 'scale' },
    ],
  },
  {
    label: 'PPID',
    feature: { text: 'Layanan keterbukaan informasi publik sesuai UU Nomor 14 Tahun 2008.', cta: 'Ajukan Permohonan', href: '/ppid/permohonan' },
    children: [
      { label: 'Profil PPID', href: '/ppid', icon: 'shield' },
      { label: 'Permohonan Informasi', href: '/ppid/permohonan', icon: 'send' },
      { label: 'Daftar Informasi Publik', href: '/informasi', icon: 'folder' },
    ],
  },
  {
    label: 'Pengaduan',
    feature: { text: 'Sampaikan pengaduan dan nilai pelayanan kami. Setiap laporan mendapat nomor tiket.', cta: 'Buat Pengaduan', href: '/pengaduan' },
    children: [
      { label: 'Pengaduan Masyarakat', href: '/pengaduan', icon: 'inbox' },
      { label: 'Survei Kepuasan (IKM)', href: '/ikm', icon: 'star' },
      { label: 'FAQ', href: '/kontak#faq', icon: 'info' },
      { label: 'Hubungi Kami', href: '/kontak', icon: 'phone' },
    ],
  },
];

/* ---------------- Beranda ---------------- */
export const slides = [
  {
    image: '/images/galeri-08.webp',
    eyebrow: 'Melayani Umat, untuk Indonesia Hebat',
    title: 'Layanan Kemenag Lampung Selatan kini lebih dekat',
    text: 'Ajukan layanan, pantau status, dan sampaikan pengaduan secara daring melalui PTSP.',
    cta: ['Lihat Layanan', '/layanan'],
  },
  {
    image: '/images/galeri-09.webp',
    eyebrow: 'Pendidikan Madrasah',
    title: 'Madrasah hebat, bermartabat',
    text: 'Informasi madrasah, rekomendasi mutasi peserta didik, dan program pendidikan Islam di Lampung Selatan.',
    cta: ['Mutasi Siswa', '/layanan/mutasi-siswa'],
  },
  {
    image: '/images/galeri-13.webp',
    eyebrow: 'Kerukunan & Moderasi',
    title: 'Rukun, moderat, dan berkeadaban',
    text: 'Bersama tokoh agama dan masyarakat merawat kerukunan umat beragama di Bumi Khagom Mufakat.',
    cta: ['Berita Terbaru', '/berita'],
  },
];

export const quickServices = [
  ['kaaba', 'Haji & Umrah', 'Pendaftaran, pembatalan, dan pelimpahan porsi', '/layanan/pendaftaran-haji'],
  ['school', 'Mutasi Siswa', 'Rekomendasi pindah madrasah', '/layanan/mutasi-siswa'],
  ['mosque', 'Rumah Ibadah', 'ID masjid & rekomendasi pendirian', '/layanan/id-masjid'],
  ['badge', 'Sertifikasi Halal', 'Pendampingan & self declare', '/layanan/sertifikasi-halal'],
  ['send', 'Surat Masuk', 'Ajukan surat & lacak nomor', '/layanan/surat-masuk'],
  ['inbox', 'Pengaduan', 'Laporkan & pantau tiket', '/pengaduan'],
];

export const pengaduanStats = { diterima: 54, selesai: 33, diproses: 0 };

export const relatedLinks = [
  ['Kementerian Agama RI', 'https://kemenag.go.id'],
  ['Kanwil Kemenag Provinsi Lampung', 'https://lampung.kemenag.go.id'],
  ['Pemkab Lampung Selatan', 'https://lampungselatankab.go.id'],
  ['Haji Kemenag', 'https://haji.kemenag.go.id'],
  ['SIMKAH', 'https://simkah4.kemenag.go.id'],
  ['SIMAS (Masjid)', 'https://simas.kemenag.go.id'],
  ['Al-Qur’an Kemenag', 'https://quran.kemenag.go.id'],
  ['SIHALAL BPJPH', 'https://ptsp.halal.go.id'],
  ['JDIH Kemenag', 'https://jdih.kemenag.go.id'],
  ['SP4N LAPOR!', 'https://www.lapor.go.id'],
];

/* ---------------- Berita ---------------- */
const P = (...a) => a.map((t) => `<p>${t}</p>`).join('');
export const news = [
  {
    slug: 'monitoring-ujian-madrasah-mts-al-mujahidah-nahdlatul-wathan',
    title: 'Kemenag Kabupaten Lampung Selatan Laksanakan Monitoring Ujian Madrasah di MTs Al Mujahidah Nahdlatul Wathan',
    date: '2026-04-24', author: 'Humas', category: 'Pendidikan Madrasah', views: 128,
    thumb: '/images/berita-ujian-madrasah.webp',
    excerpt: 'Tim Kemenag Lampung Selatan memantau langsung pelaksanaan ujian madrasah untuk memastikan berjalan tertib, jujur, dan sesuai prosedur operasional standar.',
    html: P(
      'Kalianda (Humas) — Kantor Kementerian Agama Kabupaten Lampung Selatan melaksanakan monitoring ujian madrasah di MTs Al Mujahidah Nahdlatul Wathan. Kegiatan ini memastikan ujian berlangsung tertib, jujur, dan sesuai prosedur operasional standar yang telah ditetapkan.',
      'Tim monitoring meninjau kesiapan ruang ujian, kehadiran peserta, dan kelengkapan administrasi pengawas. Kepala madrasah menyampaikan seluruh peserta mengikuti ujian dengan lancar.',
      'Monitoring serupa dilakukan bergiliran ke madrasah lain di Kabupaten Lampung Selatan sebagai bagian dari penjaminan mutu pendidikan madrasah.',
    ),
    contoh: true,
  },
  {
    slug: 'monitoring-e-kinerja-dan-absensi-pusaka',
    title: 'Monitoring e-Kinerja dan Absensi PUSAKA Perkuat Disiplin ASN',
    date: '2026-04-30', author: 'Humas', category: 'Sekretariat', views: 17,
    thumb: '/images/berita-pusaka.webp',
    excerpt: 'Dalam upaya meningkatkan kedisiplinan dan akuntabilitas kinerja pegawai, kantor melakukan monitoring e-Kinerja dan absensi melalui aplikasi PUSAKA.',
    html: P(
      'Kalianda (Humas) — Dalam upaya meningkatkan kedisiplinan dan akuntabilitas kinerja pegawai, Kantor Kementerian Agama Kabupaten Lampung Selatan melakukan monitoring e-Kinerja dan absensi melalui aplikasi PUSAKA (Pusat Layanan Keagamaan).',
      'Monitoring mencakup kepatuhan pengisian rencana dan realisasi kinerja harian serta kehadiran pegawai. Hasilnya menjadi bahan evaluasi pimpinan untuk pembinaan aparatur.',
    ),
    contoh: true,
  },
  {
    slug: 'kemenag-dan-bgn-perkuat-validasi-data-penerima-mbg-di-pesantren',
    title: 'Kemenag dan BGN Perkuat Validasi Data Penerima MBG di Pesantren',
    date: '2026-04-29', author: 'Humas', category: 'Pondok Pesantren', views: 8,
    thumb: '/images/berita-mbg-validasi.webp',
    excerpt: 'Kementerian Agama bersama BGN memperkuat validasi data penerima MBG di pesantren agar bantuan tersalurkan tepat sasaran dan lebih akurat.',
    html: P(
      'Kementerian Agama Republik Indonesia bersama Badan Gizi Nasional (BGN) memperkuat validasi data penerima Makan Bergizi Gratis (MBG) di pesantren guna memastikan bantuan tersalurkan tepat sasaran dan lebih akurat.',
      'Seksi Pendidikan Diniyah dan Pondok Pesantren Kemenag Lampung Selatan mendampingi pesantren memperbarui data santri pada sistem yang ditetapkan.',
    ),
    contoh: true,
  },
  {
    slug: 'pesantren-kini-bisa-kelola-dapur-mbg-secara-mandiri',
    title: 'Pesantren Kini Bisa Kelola Dapur MBG Secara Mandiri',
    date: '2026-04-29', author: 'Humas', category: 'Pondok Pesantren', views: 33,
    thumb: '/images/berita-dapur-mbg.webp',
    excerpt: 'Pengelolaan dapur MBG secara mandiri membantu pesantren meningkatkan kemandirian, kualitas layanan, serta pemberdayaan lingkungan sekitar.',
    html: P(
      'Pengelolaan dapur Makan Bergizi Gratis (MBG) secara mandiri membantu pesantren meningkatkan kemandirian, kualitas layanan, serta pemberdayaan lingkungan sekitar.',
      'Pesantren yang memenuhi syarat dapat mengajukan diri sebagai pengelola dapur dengan pendampingan Kemenag dan BGN, termasuk pelatihan keamanan pangan.',
    ),
    contoh: true,
  },
  {
    slug: 'edukasi-sembelih-halal-pelatihan-manajemen-qurban',
    title: 'Edukasi Sembelih Halal Diperkuat Lewat Pelatihan Manajemen Qurban',
    date: '2026-04-29', author: 'Humas', category: 'Bimas Islam', views: 85,
    thumb: '/images/galeri-07.webp',
    excerpt: 'Pelatihan manajemen hewan qurban dan juru sembelih halal digelar untuk memastikan penyembelihan sesuai syariat dan standar kesehatan.',
    html: P(
      'Kementerian Agama menggelar Pelatihan Manajemen Hewan Qurban dan Juru Sembelih Halal untuk memastikan penyembelihan sesuai syariat, higienis, dan memperhatikan kesejahteraan hewan.',
      'Peserta dari unsur takmir masjid dan panitia qurban mendapatkan materi fikih qurban, teknik penyembelihan, hingga penanganan daging yang aman.',
    ),
    contoh: true,
  },
  {
    slug: 'penguatan-moderasi-beragama-penyuluh-agama',
    title: 'Penyuluh Agama Islam Lampung Selatan Perkuat Moderasi Beragama di Desa',
    date: '2026-04-20', author: 'Humas', category: 'Bimas Islam', views: 64,
    thumb: '/images/galeri-14.webp',
    excerpt: 'Penyuluh agama Islam turun ke majelis taklim desa membawa pesan moderasi beragama dan kerukunan antarumat.',
    html: P(
      'Kalianda (Humas) — Penyuluh agama Islam Kemenag Lampung Selatan turun ke majelis taklim di desa-desa membawa pesan moderasi beragama dan kerukunan antarumat.',
      'Kegiatan ini menjadi bagian program penguatan moderasi beragama yang menyasar tokoh agama, pemuda, dan ibu-ibu majelis taklim.',
    ),
    contoh: true,
  },
];

/* ---------------- Artikel (situs lama: 4 halaman, ditampilkan 6 terbaru) ---------------- */
export const articles = [
  { slug: 'pendidikan-berbasis-hati-tasawuf-profesionalisme-guru-gen-alpha', title: 'Pendidikan Berbasis Hati: Dimensi Tasawuf dalam Profesionalisme Guru Era Gen Alpha', author: 'H. Mugni Al Hakim, M.Sos.', role: 'Penyuluh Agama Ahli Pertama', date: '2025-11-18', views: 412, excerpt: 'Generasi Alpha adalah generasi yang lahir sejak tahun 2010 hingga sekarang. Mereka tumbuh dalam dunia digital yang serba cepat.' },
  { slug: 'pernikahan-momen-sakral-yang-penuh-makna', title: 'Pernikahan Momen Sakral yang Penuh Makna', author: 'Johansyah', role: 'Pengadministrasi Perkantoran', date: '2025-10-27', views: 1090, excerpt: 'Pernikahan adalah salah satu momen terpenting dalam hidup seseorang. Pernikahan bukan hanya sekadar ikatan dua insan.' },
  { slug: 'membumikan-tasawuf-dalam-birokrasi', title: 'Membumikan Tasawuf dalam Birokrasi: Jalan ASN Menuju Amanah dan Profesional', author: 'H. Mugni Al Hakim, M.Sos.', role: 'Penyuluh Agama Ahli Pertama', date: '2025-10-20', views: 474, excerpt: 'Sebagai pelayan publik, Aparatur Sipil Negara (ASN) dituntut untuk bekerja dengan penuh tanggung jawab dan integritas.' },
  { slug: 'masjid-ramah-milenial', title: 'Masjid Ramah Milenial: Dari Ibadah ke Kreativitas Sosial', author: 'Abdul Muhid', role: 'Pengembang Teknologi Pembelajaran', date: '2025-10-08', views: 642, excerpt: 'Masjid sejak masa Rasulullah ﷺ bukan hanya menjadi tempat ibadah, melainkan juga pusat peradaban umat.' },
  { slug: 'spiritualitas-tasawuf-jalan-sunyi-modernitas', title: 'Spiritualitas Tasawuf: Jalan Sunyi di Tengah Hiruk Pikuk Modernitas', author: 'H. Mugni Al Hakim, M.Sos.', role: 'Penyuluh Agama Ahli Pertama', date: '2025-10-06', views: 1198, excerpt: 'Di era modern yang penuh kesibukan, persaingan, dan hiruk pikuk teknologi, manusia sering kali kehilangan ketenangan batin.' },
  { slug: 'masjid-pusat-peradaban-digital', title: 'Masjid sebagai Pusat Peradaban Digital: Menyambut Generasi Milenial dan Gen Z', author: 'Abdul Muhid', role: 'Pengembang Teknologi Pembelajaran', date: '2025-10-02', views: 1161, excerpt: 'Sejak masa Rasulullah ﷺ, masjid telah memainkan peran vital dalam kehidupan umat Islam, dari Masjid Nabawi hingga hari ini.' },
].map((a) => ({
  ...a,
  html: P(a.excerpt, 'Naskah lengkap artikel ini tersedia di arsip situs lama dan akan dipindahkan oleh admin melalui panel pengelola.'),
  contoh: true,
}));

/* ---------------- Pengumuman (judul dari situs lama; tanggal & berkas menunggu admin) ---------------- */
export const announcements = [
  { slug: 'rekrutmen-ppih-kloter-dan-arab-saudi-2026', title: 'Rekrutmen PPIH Kloter & PPIH Arab Saudi Tahun 2026', date: '2026-01-15', tag: 'Haji', important: true },
  { slug: 'hasil-cat-tahap-1-petugas-haji-2026', title: 'Hasil CAT Tahap 1 Petugas Haji Tahun 2026', date: '2026-02-10', tag: 'Haji', important: true },
  { slug: 'daftar-calon-jemaah-haji-lampung-selatan', title: 'Daftar Calon Jemaah Haji Kabupaten Lampung Selatan', date: '2026-02-20', tag: 'Haji' },
  { slug: 'jadwal-puasa-1447-h-2026', title: 'Jadwal Puasa 1447 H/2026 M', date: '2026-02-12', tag: 'Bimas Islam' },
  { slug: 'informasi-absensi-pengaduan-ketidakhadiran-cuti', title: 'Informasi Absensi, Pengaduan Ketidakhadiran, Cuti, dan Lain-lain', date: '2026-01-05', tag: 'Kepegawaian' },
].map((a) => ({ ...a, contoh: true }));

/* ---------------- Agenda (situs lama: kosong) ---------------- */
export const agenda = [
  { title: 'Rapat Koordinasi Kepala KUA se-Kabupaten Lampung Selatan', date: '2026-12-15', time: '08.30 WIB', place: 'Aula Kemenag Lampung Selatan', type: 'Rapat' },
  { title: 'Bimbingan Perkawinan Calon Pengantin Angkatan XII', date: '2026-12-17', time: '08.00 WIB', place: 'KUA Kecamatan Kalianda', type: 'Bimas Islam' },
  { title: 'Pembinaan Guru Madrasah: Kurikulum Berbasis Cinta', date: '2026-12-19', time: '09.00 WIB', place: 'MAN 1 Lampung Selatan', type: 'Pendidikan' },
  { title: 'Manasik Haji Kabupaten Tahap I', date: '2027-01-08', time: '08.00 WIB', place: 'Masjid Agung Kalianda', type: 'Haji' },
  { title: 'Dialog Kerukunan Umat Beragama bersama FKUB', date: '2027-01-14', time: '13.30 WIB', place: 'Aula Kemenag Lampung Selatan', type: 'Kerukunan' },
].map((a) => ({ ...a, contoh: true }));

/* ---------------- Galeri (16 foto dari situs lama) ---------------- */
const GAL = [
  ['Prestasi santri pesantren tingkat nasional & internasional', 'Pontren'],
  ['Penyerahan penghargaan madrasah berprestasi', 'Penmad'],
  ['Siswa madrasah peraih medali kompetisi', 'Penmad'],
  ['Madrasah juara Jakarta National Science Fair 2026', 'Penmad'],
  ['Pembinaan keagamaan di pondok pesantren', 'Pontren'],
  ['Dialog pendidikan Islam', 'PAI'],
  ['Rapat koordinasi lintas kementerian', 'Sekjen'],
  ['Rapat pimpinan Kementerian Agama', 'Sekjen'],
  ['Audiensi tokoh agama', 'Bimas Islam'],
  ['Silaturahmi dan penyerahan cendera mata', 'Sekjen'],
  ['Tausiah dalam peringatan hari besar Islam', 'Bimas Islam'],
  ['Kolaborasi pengelolaan zakat bersama BAZNAS', 'Zakat Wakaf'],
  ['Wisuda dan pelepasan santri', 'Pontren'],
  ['Ngobrol publik: gotong royong untuk sekolah dan madrasah', 'PAI'],
  ['Pertemuan dengan guru dan penyuluh', 'Bimas Islam'],
  ['Penandatanganan kerja sama', 'Sekjen'],
];
export const gallery = GAL.map(([caption, category], i) => ({ src: `/images/galeri-${String(i + 1).padStart(2, '0')}.webp`, caption, category }));
export const galleryCategories = [...new Set(gallery.map((g) => g.category))];

/* ---------------- Layanan (25 layanan pada situs lama, dikelompokkan) ---------------- */
const GENERIC = ['Surat permohonan ditujukan kepada Kepala Kantor Kementerian Agama Kabupaten Lampung Selatan', 'Fotokopi KTP pemohon', 'Dokumen pendukung sesuai jenis layanan', 'Nomor WhatsApp/telepon aktif untuk konfirmasi'];
export const services = [
  /* Bimas Islam */
  { slug: 'rekomendasi-rumah-ibadat', group: 'Bimas Islam & Rumah Ibadah', icon: 'mosque', title: 'Rekomendasi Pendirian Rumah Ibadat', time: '7 hari kerja', fee: 'Gratis', reqs: GENERIC, contoh: true },
  { slug: 'id-masjid', group: 'Bimas Islam & Rumah Ibadah', icon: 'mosque', title: 'Permohonan ID Masjid/Musala', time: '3 hari kerja', fee: 'Gratis', reqs: ['Surat permohonan (sudah terdaftar di SIMAS Kemenag)', 'SK pendirian/pembentukan takmir masjid/langgar/musala', 'Surat keterangan status tanah, wakaf, atau sertifikat', 'Formulir data langgar/musala', 'Foto bangunan masjid atau langgar (softcopy maks. 1 MB)', 'Surat rekomendasi dari kelurahan/desa', 'Surat rekomendasi dari KUA', 'Surat keterangan domisili dari kelurahan/desa'] },
  { slug: 'rekomendasi-pendirian-masjid', group: 'Bimas Islam & Rumah Ibadah', icon: 'mosque', title: 'Rekomendasi Pendirian Masjid', time: '7 hari kerja', fee: 'Gratis', reqs: GENERIC, contoh: true },
  { slug: 'perubahan-status-langgar', group: 'Bimas Islam & Rumah Ibadah', icon: 'mosque', title: 'Perubahan Status Langgar/Musala menjadi Masjid', time: '7 hari kerja', fee: 'Gratis', reqs: GENERIC, contoh: true },
  { slug: 'izin-majelis-taklim', group: 'Bimas Islam & Rumah Ibadah', icon: 'users', title: 'Izin Operasional Majelis Taklim', time: '5 hari kerja', fee: 'Gratis', reqs: ['Surat permohonan pendirian dari majelis taklim', 'Struktur/SK pengurus (ketua, sekretaris, bendahara) dan fotokopi KTP pengurus', 'SK yayasan/SK pendirian majelis taklim', 'Surat keterangan domisili dari kelurahan/desa', 'Surat rekomendasi dari kelurahan/desa', 'Surat rekomendasi dari KUA', 'Profil majelis taklim (KTP min. 15 anggota, sejarah, alamat, visi misi, struktur, foto kegiatan)', 'Berita acara pembentukan majelis taklim'] },
  { slug: 'izin-operasional-tpq', group: 'Bimas Islam & Rumah Ibadah', icon: 'book', title: 'Izin Operasional TPQ/LPQ', time: '7 hari kerja', fee: 'Gratis', reqs: GENERIC, contoh: true },
  /* Pendidikan */
  { slug: 'mutasi-siswa', group: 'Pendidikan Madrasah', icon: 'school', title: 'Rekomendasi Mutasi Peserta Didik', time: '30–60 menit setelah berkas lengkap', fee: 'Gratis', href: '/layanan/mutasi-siswa', reqs: ['Surat keterangan pindah sekolah yang diterbitkan madrasah asal', 'Surat permohonan rekomendasi mutasi dari orang tua/wali kepada madrasah asal', 'Surat keterangan dari madrasah/sekolah tujuan bahwa siap menerima peserta didik'] },
  { slug: 'tunjangan-profesi-guru', group: 'Pendidikan Madrasah', icon: 'award', title: 'Tunjangan Profesi Guru (TPG)', time: 'Sesuai jadwal pencairan', fee: 'Gratis', reqs: GENERIC, contoh: true },
  /* Haji */
  { slug: 'pendaftaran-haji', group: 'Haji & Umrah', icon: 'kaaba', title: 'Pendaftaran Haji Reguler', time: '1 hari kerja', fee: 'Setoran awal BPIH di bank BPS-BPIH', href: '/layanan/pendaftaran-haji', reqs: ['Beragama Islam', 'Berusia paling rendah 12 tahun saat mendaftar', 'KTP Kabupaten Lampung Selatan yang masih berlaku', 'Kartu keluarga dan akta kelahiran/surat kenal lahir/kutipan akta nikah/ijazah', 'Tabungan atas nama calon jemaah pada bank BPS-BPIH'] },
  { slug: 'pembatalan-haji', group: 'Haji & Umrah', icon: 'kaaba', title: 'Pembatalan Haji (Jemaah Wafat)', time: '5 hari kerja', fee: 'Gratis', reqs: ['Surat pembatalan bermeterai Rp10.000', 'Bukti setoran awal BPIH asli', 'Surat Pendaftaran Pergi Haji (SPPH) asli', 'Bukti transfer pelunasan setoran awal BPIH', 'Fotokopi buku tabungan penerima kuasa (bank sama dengan almarhum)', 'Fotokopi KTP penerima kuasa', 'Akta kematian', 'Surat keterangan waris dan surat kuasa waris'] },
  { slug: 'pelimpahan-porsi', group: 'Haji & Umrah', icon: 'kaaba', title: 'Pelimpahan Porsi Jemaah', time: '5 hari kerja', fee: 'Gratis', reqs: ['Salinan akta kematian dari Dukcapil (jemaah wafat) atau surat keterangan sakit permanen dari rumah sakit pemerintah', 'Asli surat keterangan tanggung jawab mutlak ditandatangani penerima pelimpahan porsi', 'Asli surat kuasa penunjukan pelimpahan nomor porsi bermeterai Rp10.000 dari ahli waris, mengetahui RT/RW dan desa/kelurahan', 'Asli setoran awal/setoran lunas BIPIH dari bank BPS-BIPIH', 'Salinan KTP, KK, akta kelahiran, dan surat nikah yang dilegalisasi', 'Rekening baru atas nama penerima pelimpahan di bank penerima setoran awal'] },
  /* Kepegawaian */
  ...[
    ['usul-pencantuman-gelar', 'Usul Pencantuman Gelar'], ['daftar-gaji', 'Permintaan Daftar Gaji (PNS/PPPK)'], ['kp4', 'Permintaan KP4 Pegawai'],
    ['perubahan-data-keluarga', 'Perubahan Data Keluarga pada Gaji Induk'], ['kenaikan-pangkat', 'Usul Kenaikan Pangkat'], ['mutasi-kerja', 'Usul Mutasi Kerja'],
    ['perubahan-status-kawin', 'Perubahan Status Kawin'], ['usul-cuti', 'Usul Cuti (Tahunan, Sakit, Melahirkan, Alasan Penting, Besar)'], ['tanggungan-bpjs', 'Perubahan Tanggungan BPJS'],
    ['surat-tugas', 'Surat Tugas'], ['surat-rekomendasi', 'Surat Rekomendasi'], ['satyalencana', 'Pengusulan Satyalencana'], ['peninjauan-masa-kerja', 'Usul Peninjauan Masa Kerja'],
  ].map(([slug, title]) => ({ slug, group: 'Kepegawaian (internal ASN)', icon: 'briefcase', title, time: '3–7 hari kerja', fee: 'Gratis', reqs: GENERIC, contoh: true })),
  /* Lainnya */
  { slug: 'sertifikasi-halal', group: 'Produk Halal', icon: 'badge', title: 'Pendampingan Sertifikasi Halal', time: 'Sesuai alur BPJPH', fee: 'Gratis (self declare, kuota SEHATI)', href: '/layanan/sertifikasi-halal', reqs: ['NIB (Nomor Induk Berusaha) dari OSS', 'Akun SIHALAL (ptsp.halal.go.id)', 'Daftar bahan dan proses produksi', 'Foto produk dan tempat produksi'] },
  { slug: 'surat-masuk', group: 'Administrasi Umum', icon: 'send', title: 'Layanan Surat Masuk Online', time: '1–3 hari kerja (verifikasi)', fee: 'Gratis', href: '/layanan/surat-masuk', reqs: ['Data pemohon lengkap dan valid', 'Detail surat jelas dan ringkas', 'Berkas pendukung PDF maks. 10 MB atau JPG/PNG maks. 5 MB', 'Email/nomor WhatsApp aktif untuk notifikasi'] },
];
export const serviceGroups = [...new Set(services.map((s) => s.group))];

/* ---------------- Dokumen informasi (struktur dari situs lama; berkas belum pernah diunggah) ---------------- */
export const documents = [
  ...['DIPA (Daftar Isian Pelaksanaan Anggaran)', 'CaLK (Catatan atas Laporan Keuangan)', 'LRA (Laporan Realisasi Anggaran)', 'LO (Laporan Operasional)', 'LPE (Laporan Perubahan Ekuitas)', 'Neraca'].map((t) => ({ title: `${t} 2026`, category: 'Keuangan' })),
  ...['Buku SOP Layanan', 'SK PAK Integrasi', 'SK Grade', 'KGB (Kenaikan Gaji Berkala)', 'Format Surat Tugas', 'Format Surat Cuti', 'Format Surat Rekomendasi', 'Surat Keterangan Cuti & Absen Error'].map((t) => ({ title: t, category: 'Kepegawaian' })),
  { title: 'Data Lembaga Zakat dan Wakaf', category: 'Bimas Islam' },
  { title: 'Data Madrasah Kabupaten Lampung Selatan', category: 'Pendidikan Madrasah' },
  { title: 'Data Pendidikan Diniyah dan Pondok Pesantren', category: 'Pendidikan Madrasah' },
  { title: 'Format Surat Permohonan Mutasi (Orang Tua/Wali ke Madrasah)', category: 'Formulir' },
  { title: 'Standar Pelayanan PTSP', category: 'Formulir' },
].map((d, i) => ({ ...d, id: i + 1, size: `${(0.3 + ((i * 37) % 40) / 10).toFixed(1)} MB`, year: 2026, available: false }));
export const docCategories = [...new Set(documents.map((d) => d.category))];

/* ---------------- FAQ (dari halaman Hubungi Kami situs lama, sudah dirapikan) ---------------- */
export const faqs = [
  ['Bagaimana prosedur menikah bila salah satu pihak berasal dari luar kota?', ['Calon pengantin mengurus surat rekomendasi nikah dari KUA asal masing-masing.', 'Bawa dokumen tersebut ke KUA tempat akad nikah akan dilaksanakan.', 'Lengkapi persyaratan administrasi seperti KTP, KK, dan formulir N1–N4.']],
  ['Apa syarat pendirian majelis taklim?', services.find((s) => s.slug === 'izin-majelis-taklim').reqs],
  ['Bagaimana cara mengajukan rekomendasi bantuan untuk majelis taklim?', ['Surat permohonan, salinan SK izin pendirian, dan proposal majelis taklim', 'SK pengurus dari KUA/masjid/RT/kelurahan serta fotokopi KTP pengurus', 'Foto sekretariat dan foto kegiatan', 'Surat keterangan domisili dan surat rekomendasi dari kelurahan dan KUA', 'Peta lokasi, RAB, biodata majelis taklim, dan rekening aktif atas nama majelis taklim', 'Akta notaris pendirian (jika ada)']],
  ['Apa saja syarat penerbitan ID masjid/musala?', services.find((s) => s.slug === 'id-masjid').reqs],
  ['Bagaimana mengajukan permohonan pengecekan arah kiblat?', ['Ajukan surat permohonan pengecekan arah kiblat kepada Kepala Kantor Kementerian Agama Kabupaten Lampung Selatan melalui PTSP atau KUA kecamatan setempat.']],
  ['Bagaimana cara mendaftar haji reguler?', services.find((s) => s.slug === 'pendaftaran-haji').reqs],
  ['Bagaimana cara mengecek estimasi keberangkatan haji?', ['Kunjungi haji.kemenag.go.id atau gunakan aplikasi Haji Pintar.', 'Masukkan nomor porsi untuk melihat perkiraan keberangkatan.']],
  ['Apa yang harus dilakukan jika data pendaftaran haji tidak tervalidasi?', ['Hubungi Seksi Penyelenggaraan Haji dan Umrah dengan membawa KTP dan bukti setoran awal.', 'Petugas akan memeriksa dan membetulkan data.']],
  ['Bagaimana prosedur pelimpahan porsi haji (misalnya karena wafat)?', services.find((s) => s.slug === 'pelimpahan-porsi').reqs],
  ['Bagaimana mengurus pembatalan keberangkatan haji karena jemaah meninggal?', services.find((s) => s.slug === 'pembatalan-haji').reqs],
];

/* ---------------- Profil ---------------- */
export const visi = 'Kementerian Agama yang profesional dan andal dalam membangun masyarakat yang saleh, moderat, cerdas dan unggul untuk mewujudkan Indonesia maju yang berdaulat, mandiri, dan berkepribadian berdasarkan gotong royong.';
export const visiSource = 'Peraturan Menteri Agama Nomor 18 Tahun 2020';
export const misi = [
  'Meningkatkan kualitas kesalehan umat beragama.',
  'Memperkuat moderasi beragama dan kerukunan umat beragama.',
  'Meningkatkan layanan keagamaan yang adil, mudah, dan merata.',
  'Meningkatkan layanan pendidikan yang merata dan bermutu.',
  'Meningkatkan produktivitas dan daya saing pendidikan.',
  'Memantapkan tata kelola pemerintahan yang baik (good governance).',
];

export const tugas = 'Kementerian Agama mempunyai tugas menyelenggarakan urusan pemerintahan di bidang agama untuk membantu Presiden dalam menyelenggarakan pemerintahan negara.';
export const ruangLingkup = 'Kementerian Agama melaksanakan perumusan, penetapan, dan pelaksanaan kebijakan di bidang bimbingan masyarakat, pelayanan agama dan keagamaan, penyelenggaraan pendidikan agama dan keagamaan, penyelenggaraan haji dan umrah, dan penyelenggaraan jaminan produk halal.';
export const fungsi = [
  'Perumusan, penetapan, dan pelaksanaan kebijakan di bidang bimbingan masyarakat Islam, Kristen, Katolik, Hindu, Buddha, dan Khonghucu, penyelenggaraan haji dan umrah, serta pendidikan agama dan keagamaan.',
  'Koordinasi pelaksanaan tugas, pembinaan, dan pemberian dukungan administrasi kepada seluruh unsur organisasi di lingkungan Kementerian Agama.',
  'Pengelolaan barang milik/kekayaan negara yang menjadi tanggung jawab Kementerian Agama.',
  'Pengawasan atas pelaksanaan tugas di lingkungan Kementerian Agama.',
  'Pelaksanaan bimbingan teknis dan supervisi atas pelaksanaan urusan Kementerian Agama di daerah.',
  'Pelaksanaan kegiatan teknis dari pusat sampai ke daerah.',
  'Pelaksanaan pendidikan, pelatihan, penelitian, dan pengembangan di bidang agama dan keagamaan.',
  'Pelaksanaan penyelenggaraan jaminan produk halal.',
  'Pelaksanaan dukungan substantif kepada seluruh unsur organisasi di lingkungan Kementerian Agama.',
];

export const sejarah = [
  'Kementerian Agama Republik Indonesia resmi dibentuk pada 3 Januari 1946 berdasarkan Penetapan Pemerintah Nomor 1/S.D/1946 pada masa Kabinet Sjahrir II, untuk mengatur dan menyelenggarakan urusan keagamaan sesuai amanat Pasal 29 UUD 1945.',
  'Pada awal berdirinya, kantor pusat Kementerian Agama berada di Yogyakarta karena pemerintahan masih dalam masa perjuangan kemerdekaan. Setelah ibu kota kembali ke Jakarta, kantor pusat dipindahkan dan kini berkedudukan di Jl. Lapangan Banteng Barat No. 3–4, Jakarta Pusat.',
  'Nama kelembagaannya sempat berubah dari Kementerian Agama (1946) menjadi Departemen Agama, lalu kembali menjadi Kementerian Agama sejak 2009 hingga sekarang.',
  'Di daerah, Kementerian Agama hadir melalui Kantor Wilayah di tingkat provinsi dan Kantor Kementerian Agama di tingkat kabupaten/kota, termasuk Kantor Kementerian Agama Kabupaten Lampung Selatan yang berkedudukan di Kalianda, dengan Kantor Urusan Agama (KUA) di setiap kecamatan.',
];
export const ministers = [
  ['H. Mohammad Rasjidi', '1946–1947'], ['K.H. Fathurrahman Kafrawi', '1947'], ['K.H. Masjkur', '1947–1949'], ['K.H. Wahid Hasyim', '1949–1952'],
  ['K.H. Fakih Usman', '1952–1953'], ['K.H. Masjkur', '1953–1955'], ['K.H. Muhammad Ilyas', '1955–1959'], ['K.H. Wahib Wahab', '1959–1962'],
  ['K.H. Saifuddin Zuhri', '1962–1967'], ['K.H. Muhammad Dahlan', '1967–1971'], ['Prof. Dr. H.A. Mukti Ali', '1971–1978'], ['H. Alamsjah Ratu Perwiranegara', '1978–1983'],
  ['H. Munawir Sjadzali', '1983–1993'], ['H. Tarmizi Taher', '1993–1998'], ['Prof. Dr. H.A. Malik Fadjar', '1998–1999'], ['K.H. Muhammad Tolchah Hasan', '1999–2001'],
  ['Prof. Dr. H. Said Agil Husin Al Munawar', '2001–2004'], ['H. Muhammad Maftuh Basyuni', '2004–2009'], ['Drs. H. Suryadharma Ali', '2009–2014'], ['H. Lukman Hakim Saifuddin', '2014–2019'],
  ['Jenderal TNI (Purn.) Fachrul Razi', '2019–2020'], ['H. Yaqut Cholil Qoumas', '2020–2024'], ['Prof. Dr. K.H. Nasaruddin Umar, M.A.', '2024–sekarang'],
];

export const lambang = [
  ['Bintang bersudut lima', 'Melambangkan sila Ketuhanan Yang Maha Esa dalam Pancasila: karyawan Kementerian Agama selalu menaati dan menjunjung tinggi norma agama dalam melaksanakan tugas pemerintahan.'],
  ['17 kuntum kapas, 8 baris tulisan, 45 butir padi', 'Bermakna Proklamasi Kemerdekaan 17 Agustus 1945, menunjukkan kebulatan tekad karyawan Kementerian Agama membela kemerdekaan Negara Kesatuan Republik Indonesia.'],
  ['Padi dan kapas melingkar', 'Karyawan Kementerian Agama mengemban tugas mewujudkan masyarakat yang sejahtera, adil, makmur, dan merata.'],
  ['Kitab suci', 'Pedoman hidup dan kehidupan yang serasi antara kebahagiaan duniawi dan ukhrawi, materiil dan spiritual, dengan rida Allah SWT.'],
  ['Alas kitab suci', 'Pedoman hidup dan kehidupan harus ditempatkan pada proporsi yang sebenarnya sesuai potensi dinamis kitab suci.'],
  ['Kalimat “Ikhlas Beramal”', 'Pengabdian kepada masyarakat dan negara berlandaskan niat beribadah yang tulus dan ikhlas.'],
  ['Perisai segi lima sama sisi', 'Kerukunan hidup antarumat beragama berdasarkan Pancasila dilindungi sepenuhnya sesuai Undang-Undang Dasar 1945.'],
];
export const lambangMotto = 'Dengan iman yang teguh dan hati yang suci serta menghayati dan mengamalkan Pancasila, karyawan Kementerian Agama bertekad bahwa mengabdi kepada negara adalah ibadah. (KMA Nomor 717 Tahun 2006)';

export const maklumat = 'Dengan ini kami menyatakan sanggup menyelenggarakan pelayanan sesuai dengan standar pelayanan yang telah ditetapkan, memberikan pelayanan secara profesional, transparan, akuntabel, dan tanpa diskriminasi. Apabila kami tidak menepati janji ini, kami siap menerima sanksi sesuai dengan peraturan perundang-undangan yang berlaku.';
export const nilaiLayanan = [
  ['users', 'Profesional', 'Bekerja dengan kompeten dan bertanggung jawab'],
  ['shield', 'Integritas', 'Jujur, disiplin, dan dapat dipercaya'],
  ['eye', 'Transparan', 'Terbuka dalam informasi dan proses pelayanan'],
  ['check', 'Akuntabel', 'Dapat dipertanggungjawabkan sesuai ketentuan'],
  ['heart', 'Tanpa diskriminasi', 'Melayani semua tanpa membedakan latar belakang'],
];

/* Susunan Kankemenag kabupaten (PMA 19/2019). Nama pejabat selain Kepala menunggu data resmi. */
export const struktur = {
  kepala: kepala.name,
  units: [
    'Subbagian Tata Usaha', 'Seksi Pendidikan Madrasah', 'Seksi Pendidikan Agama Islam', 'Seksi Pendidikan Diniyah dan Pondok Pesantren',
    'Seksi Penyelenggaraan Haji dan Umrah', 'Seksi Bimbingan Masyarakat Islam', 'Penyelenggara Zakat dan Wakaf', 'Penyelenggara Kristen', 'Penyelenggara Hindu', 'Penyelenggara Buddha',
  ],
  fungsional: ['Pengawas Madrasah & PAI', 'Penyuluh Agama', 'Penghulu', 'Pranata Humas', 'Analis Kepegawaian'],
};

export const kecamatan = ['Bakauheni', 'Candipuro', 'Jati Agung', 'Kalianda', 'Katibung', 'Ketapang', 'Merbau Mataram', 'Natar', 'Palas', 'Penengahan', 'Rajabasa', 'Sidomulyo', 'Sragi', 'Tanjung Bintang', 'Tanjung Sari', 'Way Panji', 'Way Sulan'];

/* Statistik keagamaan (situs lama menampilkan gambar dasbor generik; angka di bawah contoh). */
export const statistik = {
  contoh: true,
  ringkas: [
    ['landmark', 'KUA Kecamatan', 17],
    ['school', 'Madrasah', 312],
    ['book', 'Pondok Pesantren', 168],
    ['mosque', 'Masjid & Musala', 2410],
  ],
  madrasah: [['RA', 98], ['MI', 84], ['MTs', 92], ['MA', 38]],
  umat: [['Islam', 91.8], ['Kristen', 3.1], ['Katolik', 1.2], ['Hindu', 3.0], ['Buddha', 0.8], ['Khonghucu', 0.1]],
  nikah: [['2022', 9120], ['2023', 8840], ['2024', 8610], ['2025', 8390], ['2026', 7980]],
};

/* PPID */
export const ppid = {
  visi: 'Terwujudnya pelayanan informasi yang transparan dan akuntabel untuk memenuhi hak pemohon informasi sesuai ketentuan peraturan perundang-undangan.',
  misi: [
    'Meningkatkan pengelolaan dan pelayanan informasi yang berkualitas, benar, dan bertanggung jawab.',
    'Membangun dan mengembangkan sistem penyediaan dan layanan informasi.',
    'Meningkatkan kompetensi dan kualitas SDM di bidang pelayanan informasi.',
    'Mewujudkan keterbukaan informasi Kantor Kementerian Agama Kabupaten Lampung Selatan dengan proses yang cepat, tepat, mudah, dan sederhana.',
  ],
  dasar: [
    'Undang-Undang Nomor 14 Tahun 2008 tentang Keterbukaan Informasi Publik',
    'Peraturan Pemerintah Nomor 61 Tahun 2010 tentang Pelaksanaan UU Nomor 14 Tahun 2008',
    'KMA Nomor 533 Tahun 2018 tentang PPID Kementerian Agama',
    'KMA Nomor 92 Tahun 2019 tentang Pedoman Layanan Informasi Publik Kementerian Agama',
  ],
  tugas: [
    'Menyediakan dan mengamankan informasi publik.',
    'Memberikan pelayanan informasi publik yang cepat, tepat, dan sederhana.',
    'Menetapkan daftar informasi publik paling lambat akhir Januari tahun berjalan.',
    'Mengoordinasikan pengumpulan informasi berkala, serta-merta, dan tersedia setiap saat.',
    'Memberikan alasan tertulis atas pengecualian informasi bila permohonan ditolak.',
    'Memutakhirkan informasi di situs unit kerja minimal satu kali dalam sebulan.',
    'Membuat dan mengumumkan laporan tahunan layanan informasi publik.',
  ],
  alur: [
    ['Ajukan permohonan', 'Isi formulir daring atau datang ke meja PPID di PTSP.'],
    ['Registrasi', 'Petugas mencatat permohonan dan memberi nomor registrasi.'],
    ['Pemrosesan', 'Paling lambat 10 hari kerja, dapat diperpanjang 7 hari kerja.'],
    ['Pemberitahuan tertulis', 'Informasi diberikan atau ditolak beserta alasannya.'],
    ['Keberatan', 'Pemohon dapat mengajukan keberatan dalam 30 hari kerja.'],
  ],
};

/* ---------------- Helper ---------------- */
const MONTH_ID = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
export const MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
/** "2026-04-24" → "24 April 2026". */
export function formatDate(iso) {
  if (!iso) return '';
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number);
  return `${d} ${MONTH_ID[m - 1]} ${y}`;
}
export const formatNumber = (v) => Number(v || 0).toLocaleString('id-ID');
export const isExternal = (href) => /^https?:/.test(href || '');
export const normalizeHref = (h) => h;

/** Indeks pencarian sederhana untuk seluruh isi situs. */
export function searchAll(q) {
  const s = q.trim().toLowerCase();
  if (!s) return [];
  const hit = (t) => t.toLowerCase().includes(s);
  return [
    ...news.filter((n) => hit(n.title) || hit(n.excerpt)).map((n) => ({ type: 'Berita', title: n.title, to: `/berita/${n.slug}`, text: n.excerpt })),
    ...articles.filter((n) => hit(n.title) || hit(n.excerpt)).map((n) => ({ type: 'Artikel', title: n.title, to: `/artikel/${n.slug}`, text: n.excerpt })),
    ...announcements.filter((n) => hit(n.title)).map((n) => ({ type: 'Pengumuman', title: n.title, to: '/pengumuman', text: formatDate(n.date) })),
    ...services.filter((n) => hit(n.title) || n.reqs.some(hit)).map((n) => ({ type: 'Layanan', title: n.title, to: n.href || `/layanan/${n.slug}`, text: n.group })),
    ...documents.filter((n) => hit(n.title)).map((n) => ({ type: 'Dokumen', title: n.title, to: '/informasi', text: n.category })),
    ...faqs.filter(([qq, a]) => hit(qq) || a.some(hit)).map(([qq]) => ({ type: 'FAQ', title: qq, to: '/kontak#faq', text: 'Pertanyaan yang sering diajukan' })),
  ];
}
