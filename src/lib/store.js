/*
 * Penyimpanan simulasi (frontend saja): data formulir publik dan perubahan admin disimpan di
 * localStorage peramban, sehingga pengaduan yang dikirim di website langsung tampil di panel admin.
 * Saat backend dibuat, cukup ganti isi fungsi di file ini dengan panggilan API.
 */
import { useSyncExternalStore } from 'react';

const PREFIX = 'kemenag-lamsel:';
const listeners = new Set();
const cache = new Map();

const pad = (n) => String(n).padStart(2, '0');
export const nowStamp = () => {
  const d = new Date();
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

/* Data awal agar panel admin tidak kosong saat pertama dibuka (bertanda contoh). */
const SEED = {
  pengaduan: [
    { id: 'ADU-2612-0412', name: 'Rahmat Hidayat', contact: '0812-7xxx-xx21', category: 'Pelayanan PTSP', subject: 'Antrean layanan legalisir lama', message: 'Antrean layanan legalisir ijazah madrasah memakan waktu lebih dari dua jam.', date: '2026-12-08 09:14', status: 'diproses', anonymous: false },
    { id: 'ADU-2612-0398', name: 'Anonim', contact: '-', category: 'Pungutan liar', subject: 'Dugaan pungutan pada pendaftaran madrasah', message: 'Mohon ditindaklanjuti informasi adanya pungutan pada pendaftaran salah satu madrasah swasta.', date: '2026-12-05 15:02', status: 'baru', anonymous: true },
    { id: 'ADU-2611-0371', name: 'Siti Aminah', contact: 'siti.a@mail.com', category: 'Haji & Umrah', subject: 'Data porsi haji tidak sesuai', message: 'Nama pada nomor porsi berbeda dengan KTP.', date: '2026-11-28 10:40', status: 'selesai', anonymous: false },
  ],
  surat: [
    { id: '261208-0007', name: 'Andi Saputra', contact: 'andi.s@mail.com', instansi: 'Masjid Al-Ikhlas Way Urang', perihal: 'Undangan Pembacaan Doa', date: '2026-12-08 10:12', status: 'diterima' },
    { id: '261205-0004', name: 'Yayasan Darul Ulum', contact: '0813-xxxx-1190', instansi: 'Yayasan Darul Ulum Natar', perihal: 'Permohonan rekomendasi izin operasional TPQ', date: '2026-12-05 13:30', status: 'verifikasi' },
  ],
  ppid: [
    { id: 'PPID-2612-011', name: 'Budi Hartono', contact: 'budi.h@mail.com', info: 'Data jumlah madrasah per kecamatan tahun 2026', tujuan: 'Penelitian skripsi', date: '2026-12-07 08:47', status: 'baru' },
    { id: 'PPID-2611-009', name: 'LSM Peduli Pendidikan', contact: 'info@lsm.or.id', info: 'Realisasi anggaran BOS madrasah 2025', tujuan: 'Pengawasan publik', date: '2026-11-30 14:15', status: 'selesai' },
  ],
  pesan: [
    { id: 'MSG-01', name: 'Nur Aini', contact: 'nur.aini@mail.com', subject: 'Jadwal bimbingan perkawinan Desember', message: 'Kapan jadwal bimwin catin bulan Desember di KUA Kalianda?', date: '2026-12-09 11:20', status: 'baru' },
    { id: 'MSG-02', name: 'MTs Nurul Huda', contact: 'mts.nh@mail.com', subject: 'Undangan pembinaan guru', message: 'Mohon informasi apakah pembinaan guru terbuka untuk madrasah swasta.', date: '2026-12-06 09:05', status: 'dibalas' },
  ],
  ikm: [
    { id: 'IKM-1', layanan: 'Pendaftaran Haji', scores: [4, 4, 3, 4, 4, 4, 3, 4, 4], saran: 'Ruang tunggu sudah nyaman.', date: '2026-12-08 10:00' },
    { id: 'IKM-2', layanan: 'Rekomendasi Mutasi Peserta Didik', scores: [4, 3, 4, 4, 3, 4, 4, 3, 4], saran: '', date: '2026-12-06 14:20' },
    { id: 'IKM-3', layanan: 'Permohonan ID Masjid/Musala', scores: [3, 3, 3, 4, 3, 3, 4, 3, 3], saran: 'Persyaratan mohon dipajang di website.', date: '2026-12-02 09:30' },
  ],
};

function read(key) {
  if (cache.has(key)) return cache.get(key);
  let v;
  try { v = JSON.parse(localStorage.getItem(PREFIX + key)); } catch { v = null; }
  if (!Array.isArray(v)) v = SEED[key] ? [...SEED[key]] : [];
  cache.set(key, v);
  return v;
}
function write(key, value) {
  cache.set(key, value);
  try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); } catch { /* penyimpanan penuh/diblokir */ }
  listeners.forEach((l) => l());
}

export const store = {
  list: read,
  add(key, item) { write(key, [item, ...read(key)]); return item; },
  update(key, id, patch) { write(key, read(key).map((x) => (x.id === id ? { ...x, ...patch } : x))); },
  remove(key, id) { write(key, read(key).filter((x) => x.id !== id)); },
  find(key, id) { return read(key).find((x) => x.id.toLowerCase() === String(id).trim().toLowerCase()); },
  replaceAll(key, items) { write(key, items); },
  keys: () => Object.keys(SEED),
  reset() { Object.keys(SEED).forEach((k) => { cache.delete(k); try { localStorage.removeItem(PREFIX + k); } catch { /* abaikan */ } }); listeners.forEach((l) => l()); },
};

/** Hook React: daftar data yang otomatis diperbarui saat berubah. */
export function useCollection(key) {
  return useSyncExternalStore(
    (cb) => { listeners.add(cb); return () => listeners.delete(cb); },
    () => read(key),
  );
}

/** Nomor tiket, mis. ADU-2612-0413. */
export function ticket(prefix) {
  const d = new Date();
  return `${prefix}-${String(d.getFullYear()).slice(2)}${pad(d.getMonth() + 1)}-${String(Math.floor(Math.random() * 9000) + 1000)}`;
}

export const STATUS_LABEL = {
  baru: 'Diterima', diterima: 'Diterima', verifikasi: 'Verifikasi', diproses: 'Diproses', selesai: 'Selesai', ditolak: 'Ditolak', dibalas: 'Dibalas', dibaca: 'Dibaca',
};
