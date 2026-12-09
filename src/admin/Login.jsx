import { useEffect, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import Icon from '../components/Icon';
import { LOGO } from '../data/site';
import { auth } from './AdminShell';
import { cn, Field, inputCls } from './ui';

/** Halaman masuk panel admin (simulasi: belum ada backend, input apa pun diterima). */
export default function Login() {
  const nav = useNavigate();
  const { state } = useLocation();
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  useEffect(() => { document.title = 'Masuk · Admin Kemenag Lampung Selatan'; }, []);
  if (auth.get()) return <Navigate to="/admin" replace />;

  const submit = (e) => {
    e.preventDefault();
    // Mode demo: boleh masuk langsung tanpa mengisi form.
    setErr('');
    setBusy(true);
    setTimeout(() => {
      auth.login({ name: 'Administrator', email: email || 'admin@kemenaglampungselatan.org' });
      nav(state?.from || '/admin', { replace: true });
    }, 700);
  };

  return (
    <div className="grid grid-cols-1 min-h-dvh bg-surface-2 p-2 lg:grid-cols-[1.05fr_1fr] lg:gap-2">
      {/* Panel identitas */}
      <div className="relative isolate hidden overflow-hidden rounded-[20px] bg-nav-deep p-10 text-white lg:flex lg:flex-col">
        <img src="/images/galeri-08.webp" alt="" className="absolute inset-0 -z-20 size-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-nav-deep via-nav-deep/75 to-nav/40" />
        <div className="flex items-center gap-3">
          <img src={LOGO} alt="" className="size-12 object-contain" />
          <div className="leading-tight">
            <p className="text-[15px] font-semibold">Kementerian Agama</p>
            <p className="text-sm text-accent">Kabupaten Lampung Selatan</p>
          </div>
        </div>
        <div className="mt-auto max-w-md">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium ring-1 ring-inset ring-white/20 backdrop-blur"><Icon name="lock" size={13} /> Area terbatas</span>
          <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight">Panel pengelola portal Kemenag Lampung Selatan</h1>
          <p className="mt-3 text-white/75">Kelola berita, layanan, pengaduan, permohonan informasi, pengguna, keamanan, dan cadangan data dari satu tempat, tanpa coding.</p>
        </div>
      </div>

      {/* Formulir */}
      <div className="flex flex-col rounded-[20px] bg-surface px-5 py-6 ring-1 ring-inset ring-line sm:px-10">
        <div className="flex items-center justify-between">
          <Link to="/" className="inline-flex items-center gap-1.5 text-[13px] font-medium text-muted hover:text-ink"><Icon name="chevronLeft" size={16} /> Kembali ke website</Link>
          <img src={LOGO} alt="" className="size-9 object-contain lg:hidden" />
        </div>
        <form onSubmit={submit} className="m-auto w-full max-w-sm py-10" noValidate>
          <h2 className="text-[26px] font-semibold tracking-[-0.02em] text-ink">Masuk ke panel admin</h2>
          <p className="mt-1.5 text-sm text-muted">Gunakan akun dinas yang diberikan Administrator.</p>

          <div className="mt-8 space-y-4">
            <Field label="Email">
              <input type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nama@kemenaglampungselatan.org" className={inputCls} />
            </Field>
            <Field label="Kata sandi">
              <div className="relative">
                <input type={show ? 'text' : 'password'} autoComplete="current-password" value={pass} onChange={(e) => setPass(e.target.value)} placeholder="••••••••" className={cn(inputCls, 'pr-11')} />
                <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'} className="absolute right-1 top-1 grid size-8 cursor-pointer place-items-center rounded-lg text-muted hover:bg-surface-2"><Icon name="eye" size={16} /></button>
              </div>
            </Field>
            <div className="flex items-center justify-between text-[13px]">
              <label className="flex cursor-pointer items-center gap-2 text-ink-2"><input type="checkbox" className="size-4 accent-[#2635D9]" /> Ingat saya</label>
              <button type="button" className="cursor-pointer font-medium text-primary hover:underline">Lupa kata sandi?</button>
            </div>
          </div>

          {err && <p role="alert" className="mt-4 rounded-xl bg-danger/10 px-3 py-2 text-[13px] text-danger">{err}</p>}

          <button type="submit" disabled={busy} className="mt-6 flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-white transition-colors hover:bg-primary-ink disabled:opacity-70">
            {busy ? <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> : <Icon name="lock" size={16} />}
            {busy ? 'Memeriksa…' : 'Masuk'}
          </button>
          <p className="mt-4 rounded-xl bg-accent-soft px-3 py-2 text-xs text-ink-2">Mode demo: klik Masuk langsung tanpa mengisi apa pun.</p>
        </form>
        <p className="text-center text-xs text-muted">© 2026 Kantor Kementerian Agama Kabupaten Lampung Selatan</p>
      </div>
    </div>
  );
}
