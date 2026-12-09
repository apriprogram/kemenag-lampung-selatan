import { lazy, Suspense, useEffect } from 'react';
import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import Footer from './components/Footer';
import Header from './components/Header';
import { ScrollChrome, useRevealAll } from './components/Motion';
import A11y from './components/A11y';
import ThemePicker from './components/ThemePicker';
import Home from './pages/Home';
import { Kua, Lambang, Maklumat, Sambutan, Sejarah, Struktur, TugasFungsi, VisiMisi } from './pages/Profil';
import { Agenda, Cari, Galeri, Informasi, NewsDetail, NewsList, NotFound, Pengumuman, Statistik } from './pages/Info';
import { Lacak, LayananDetail, LayananList, SuratMasuk } from './pages/Layanan';
import { Ikm, Kontak, Pengaduan, Ppid, PpidPermohonan } from './pages/Partisipasi';

function Layout() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 60);
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  useRevealAll(pathname);
  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#konten" className="sr-only z-50 rounded-full bg-primary px-4 py-2 text-on-primary focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Lewati ke konten</a>
      <ScrollChrome />
      <A11y />
      <ThemePicker />
      <Header />
      <main id="konten" key={pathname} className="page-enter flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

/* Panel admin dimuat terpisah agar tidak menambah ukuran website publik. */
const AdminShell = lazy(() => import('./admin/AdminShell'));
const AdminLogin = lazy(() => import('./admin/Login'));
const AP = Object.fromEntries([
  'Dashboard', 'NewsAdmin', 'NewsEditor', 'ArticlesAdmin', 'AnnouncementsAdmin', 'AgendaAdmin', 'DocsAdmin', 'GalleryAdmin', 'ServicesAdmin',
  'ComplaintsAdmin', 'LettersAdmin', 'PpidAdmin', 'MessagesAdmin', 'IkmAdmin', 'UsersAdmin', 'SettingsAdmin', 'SecurityHub', 'BackupHub', 'AboutAdmin', 'AdminNotFound',
].map((k) => [k, lazy(() => import('./admin/pages').then((m) => ({ default: m[k] })))]));

const Loading = () => (
  <div className="flex min-h-dvh gap-2 bg-surface-2 p-2" aria-busy="true">
    <div className="hidden w-[248px] shrink-0 space-y-3 rounded-[20px] bg-surface p-4 lg:block">{Array.from({ length: 9 }, (_, i) => <span key={i} className={`skel block rounded-lg ${i ? 'h-8' : 'mb-6 h-10'}`} />)}</div>
    <div className="flex-1 overflow-hidden rounded-[20px] bg-surface">
      <div className="h-14 bg-primary" />
      <div className="space-y-4 p-8"><span className="skel block h-8 w-56 rounded-lg" /><span className="skel block h-4 w-80 rounded-lg" /><span className="skel mt-8 block h-64 rounded-[20px]" /></div>
    </div>
  </div>
);

export default function App() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route path="admin/login" element={<AdminLogin />} />
        <Route path="admin" element={<AdminShell />}>
          <Route index element={<AP.Dashboard />} />
          <Route path="berita" element={<AP.NewsAdmin />} />
          <Route path="berita/baru" element={<AP.NewsEditor />} />
          <Route path="artikel" element={<AP.ArticlesAdmin />} />
          <Route path="pengumuman" element={<AP.AnnouncementsAdmin />} />
          <Route path="agenda" element={<AP.AgendaAdmin />} />
          <Route path="dokumen" element={<AP.DocsAdmin />} />
          <Route path="galeri" element={<AP.GalleryAdmin />} />
          <Route path="layanan" element={<AP.ServicesAdmin />} />
          <Route path="pengaduan" element={<AP.ComplaintsAdmin />} />
          <Route path="surat" element={<AP.LettersAdmin />} />
          <Route path="ppid" element={<AP.PpidAdmin />} />
          <Route path="pesan" element={<AP.MessagesAdmin />} />
          <Route path="ikm" element={<AP.IkmAdmin />} />
          <Route path="keamanan" element={<AP.SecurityHub />} />
          <Route path="cadangan" element={<AP.BackupHub />} />
          <Route path="pengguna" element={<AP.UsersAdmin />} />
          <Route path="pengaturan" element={<AP.SettingsAdmin />} />
          <Route path="tentang" element={<AP.AboutAdmin />} />
          <Route path="*" element={<AP.AdminNotFound />} />
        </Route>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="profil" element={<Navigate to="/profil/sambutan" replace />} />
          <Route path="profil/sambutan" element={<Sambutan />} />
          <Route path="profil/sejarah" element={<Sejarah />} />
          <Route path="profil/tugas-fungsi" element={<TugasFungsi />} />
          <Route path="profil/visi-misi" element={<VisiMisi />} />
          <Route path="profil/struktur" element={<Struktur />} />
          <Route path="profil/kua" element={<Kua />} />
          <Route path="profil/lambang" element={<Lambang />} />
          <Route path="profil/maklumat" element={<Maklumat />} />
          <Route path="berita" element={<NewsList />} />
          <Route path="berita/:slug" element={<NewsDetail />} />
          <Route path="artikel" element={<NewsList kind="artikel" />} />
          <Route path="artikel/:slug" element={<NewsDetail kind="artikel" />} />
          <Route path="pengumuman" element={<Pengumuman />} />
          <Route path="agenda" element={<Agenda />} />
          <Route path="galeri" element={<Galeri />} />
          <Route path="informasi" element={<Informasi />} />
          <Route path="statistik" element={<Statistik />} />
          <Route path="layanan" element={<LayananList />} />
          <Route path="layanan/surat-masuk" element={<SuratMasuk />} />
          <Route path="layanan/:slug" element={<LayananDetail />} />
          <Route path="lacak" element={<Lacak />} />
          <Route path="pengaduan" element={<Pengaduan />} />
          <Route path="ikm" element={<Ikm />} />
          <Route path="kontak" element={<Kontak />} />
          <Route path="ppid" element={<Ppid />} />
          <Route path="ppid/permohonan" element={<PpidPermohonan />} />
          <Route path="cari" element={<Cari />} />
          {/* Alamat lama tetap berlaku */}
          <Route path="sejarah" element={<Navigate to="/profil/sejarah" replace />} />
          <Route path="tugas" element={<Navigate to="/profil/tugas-fungsi" replace />} />
          <Route path="visimisi" element={<Navigate to="/profil/visi-misi" replace />} />
          <Route path="struktur" element={<Navigate to="/profil/struktur" replace />} />
          <Route path="lambang" element={<Navigate to="/profil/lambang" replace />} />
          <Route path="maklumat" element={<Navigate to="/profil/maklumat" replace />} />
          <Route path="daftar-layanan" element={<Navigate to="/layanan" replace />} />
          <Route path="layanan-surat-masuk" element={<Navigate to="/layanan/surat-masuk" replace />} />
          <Route path="layanan-penmad" element={<Navigate to="/layanan/mutasi-siswa" replace />} />
          <Route path="layanan-halal" element={<Navigate to="/layanan/sertifikasi-halal" replace />} />
          <Route path="informasi-statistik" element={<Navigate to="/statistik" replace />} />
          <Route path="contact" element={<Navigate to="/kontak" replace />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
