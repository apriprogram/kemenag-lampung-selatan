import { Link } from 'react-router-dom';
import { Brand } from './Header';
import Icon from './Icon';
import { contact, ORG, relatedLinks, social, waLink } from '../data/site';

const LAYANAN = [
  ['Daftar Layanan', '/layanan'],
  ['Pendaftaran Haji', '/layanan/pendaftaran-haji'],
  ['Mutasi Siswa', '/layanan/mutasi-siswa'],
  ['Surat Masuk Online', '/layanan/surat-masuk'],
  ['Cek Status Layanan', '/lacak'],
  ['Pengaduan', '/pengaduan'],
  ['Survei Kepuasan (IKM)', '/ikm'],
];
const PROFIL = [
  ['Sambutan Kepala', '/profil/sambutan'],
  ['Visi dan Misi', '/profil/visi-misi'],
  ['Struktur Organisasi', '/profil/struktur'],
  ['KUA Kecamatan', '/profil/kua'],
  ['Maklumat Pelayanan', '/profil/maklumat'],
  ['PPID', '/ppid'],
  ['Hubungi Kami', '/kontak'],
];

export default function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-night text-white">
      <div aria-hidden className="absolute -top-40 left-1/4 size-[520px] rounded-full bg-primary-bright/25 blur-[140px]" />
      <div aria-hidden className="absolute -bottom-32 right-0 size-[420px] rounded-full bg-[#7B84FF]/15 blur-[120px]" />

      {/* Ajakan besar di atas footer */}
      <div className="relative mx-auto w-full px-4 pt-14 sm:px-6 sm:pt-20 lg:px-10 2xl:px-16">
        <div className="flex flex-col gap-6 border-b border-white/10 pb-12 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="max-w-3xl text-[2rem] font-medium leading-[1.05] tracking-[-0.04em] sm:text-[3.6rem]">Ada yang bisa kami <span className="text-accent">bantu hari ini?</span></h2>
          <div className="flex flex-wrap gap-3">
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn-shine inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-deep hover:bg-accent"><Icon name="whatsapp" size={18} />Chat WhatsApp</a>
            <Link to="/kontak" className="inline-flex h-12 items-center gap-2 rounded-full px-6 text-sm font-semibold ring-1 ring-inset ring-white/30 hover:bg-white/10">Hubungi kami<Icon name="arrowUpRight" size={16} /></Link>
          </div>
        </div>
      </div>

      <div className="relative grid grid-cols-1 w-full gap-10 px-4 py-12 sm:px-6 sm:py-14 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr] lg:px-10 2xl:px-16">
        <div>
          <Brand inverted />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">{ORG}. Melayani umat dengan profesional, transparan, akuntabel, dan tanpa diskriminasi.</p>
          <div className="mt-6 grid gap-2.5 text-sm text-white/75">
            <p className="flex gap-3"><Icon name="pin" size={17} className="mt-0.5 shrink-0 text-accent" />{contact.address}</p>
            <a href={`mailto:${contact.email}`} className="link-underline flex w-fit gap-3 break-all hover:text-white"><Icon name="mail" size={17} className="shrink-0 text-accent" />{contact.email}</a>
            <p className="flex gap-3"><Icon name="clock" size={17} className="shrink-0 text-accent" />{contact.hours}</p>
          </div>
          <div className="mt-6 flex gap-2">
            {social.map(([icon, label, href]) => (
              <a key={icon} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid size-10 place-items-center rounded-full bg-white/5 text-white/80 ring-1 ring-inset ring-white/10 transition hover:-translate-y-0.5 hover:bg-primary-bright hover:text-white">
                <Icon name={icon} size={17} />
              </a>
            ))}
          </div>
        </div>

        <FooterList title="Layanan" items={LAYANAN} />
        <FooterList title="Profil" items={PROFIL} />

        <div>
          <p className="text-sm font-semibold text-white">Tautan terkait</p>
          <ul className="mt-4 grid gap-2.5 text-sm text-white/65">
            {relatedLinks.slice(0, 7).map(([t, href]) => (
              <li key={href}><a href={href} target="_blank" rel="noopener noreferrer" className="link-underline inline-flex items-center gap-1 hover:text-white">{t}<Icon name="arrowUpRight" size={13} className="text-white/40" /></a></li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="flex w-full flex-col gap-3 px-4 py-5 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-10 2xl:px-16">
          <p>© {new Date().getFullYear()} Kantor Kementerian Agama Kabupaten Lampung Selatan.</p>
          <div className="flex flex-wrap gap-5">
            <Link to="/ppid" className="hover:text-white">Keterbukaan Informasi</Link>
            <Link to="/kontak#faq" className="hover:text-white">FAQ</Link>
            <Link to="/admin/login" className="hover:text-white">Masuk Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterList({ title, items }) {
  return (
    <div>
      <p className="text-sm font-semibold text-white">{title}</p>
      <ul className="mt-4 grid gap-2.5 text-sm text-white/65">
        {items.map(([t, to]) => <li key={to}><Link to={to} className="link-underline hover:text-white">{t}</Link></li>)}
      </ul>
    </div>
  );
}
