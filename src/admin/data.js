// Data simulasi panel admin — diturunkan dari isi website (src/data/site.js) agar terasa nyata.
// Belum terhubung ke backend: perubahan konten hidup di memori halaman, sedangkan data
// layanan (pengaduan, surat, PPID, pesan, IKM) tersimpan di localStorage lewat src/lib/store.js.
import { agenda, announcements, articles, documents, gallery, galleryCategories, news, services } from '../data/site';

const STATUSES = ['terbit', 'terbit', 'terbit', 'terbit', 'draf', 'jadwal'];

export const adminNews = news.map((n, i) => ({
  id: i + 1,
  slug: n.slug,
  title: n.title,
  thumb: n.thumb,
  date: n.date,
  views: n.views || 0,
  category: n.category,
  status: i < 3 ? 'terbit' : STATUSES[i % STATUSES.length],
  author: n.author || 'Humas Kemenag',
}));
export const newsCategories = [...new Set(news.map((n) => n.category))];

export const adminArticles = articles.map((a, i) => ({ id: i + 1, ...a, status: i === articles.length - 1 ? 'draf' : 'terbit' }));
export const adminAnnouncements = announcements.map((a, i) => ({ id: i + 1, ...a, status: 'terbit' }));
export const adminAgenda = agenda.map((a, i) => ({ id: i + 1, ...a }));

export const adminDocs = documents.map((d, i) => ({
  id: i + 1,
  title: d.title,
  category: d.category,
  size: `${(((i * 53) % 900) / 100 + 0.2).toFixed(1)} MB`,
  downloads: d.available === false ? 0 : (i * 29) % 340 + 12,
  status: d.available === false ? 'nofile' : 'terbit',
}));
export const docCategories = [...new Set(adminDocs.map((d) => d.category))];

export const adminAlbums = galleryCategories.map((c, i) => {
  const items = gallery.filter((g) => g.category === c);
  return { id: i + 1, title: c, cover: items[0]?.src, count: items.length, date: '2026' };
});

export const adminServices = services.map((s, i) => ({ id: i + 1, ...s, active: true }));

export const ROLES = [
  ['Super Admin', 'Semua akses, termasuk pengguna, keamanan & cadangan', 'shield'],
  ['Editor', 'Menerbitkan & mengubah semua konten', 'edit'],
  ['Operator Layanan', 'Pengaduan, surat masuk & standar layanan', 'inbox'],
  ['Pengelola PPID', 'Dokumen & permohonan informasi publik', 'folder'],
];

export const users = [
  { id: 1, name: 'Administrator', email: 'admin@kemenaglampungselatan.org', role: 'Super Admin', unit: 'Subbag Tata Usaha', status: 'aktif', twofa: true, last: 'Baru saja' },
  { id: 2, name: 'Humas Kemenag Lamsel', email: 'humas@kemenaglampungselatan.org', role: 'Editor', unit: 'Subbag Tata Usaha', status: 'aktif', twofa: true, last: '2 jam lalu' },
  { id: 3, name: 'Petugas PTSP', email: 'ptsp@kemenaglampungselatan.org', role: 'Operator Layanan', unit: 'PTSP', status: 'aktif', twofa: false, last: 'Kemarin' },
  { id: 4, name: 'Operator Penmad', email: 'penmad@kemenaglampungselatan.org', role: 'Editor', unit: 'Seksi Pendidikan Madrasah', status: 'aktif', twofa: false, last: '3 hari lalu' },
  { id: 5, name: 'Petugas PPID', email: 'ppid@kemenaglampungselatan.org', role: 'Pengelola PPID', unit: 'Subbag Tata Usaha', status: 'nonaktif', twofa: false, last: '2 minggu lalu' },
];

export const visitorStats = { today: 1284, yesterday: 1173, year: 312480, total: 1046392 };

// 14 hari terakhir: kunjungan & tulisan terbit.
export const activity = Array.from({ length: 14 }, (_, i) => {
  const d = new Date(2026, 11, 10 - 13 + i);
  return {
    label: `${d.getDate()}/${d.getMonth() + 1}`,
    visits: Math.round(820 + i * 28 + 160 * Math.sin(i / 1.7) + ((i * 97) % 200)),
    posts: Math.round(1 + ((i * 7) % 4)),
  };
});
activity[13].visits = visitorStats.today;

export const recentActivity = [
  ['edit', 'Humas Kemenag Lamsel memperbarui berita', 'Validasi Data Penerima MBG Madrasah', '15 menit lalu'],
  ['inbox', 'Petugas PTSP memproses pengaduan', 'ADU-2612-0412 · Antrean legalisir', '1 jam lalu'],
  ['calendar', 'Administrator menambah agenda', 'Rapat Koordinasi Kepala KUA', '3 jam lalu'],
  ['folder', 'Petugas PPID mengunggah dokumen', 'LRA (Laporan Realisasi Anggaran) 2026', 'Kemarin'],
];
