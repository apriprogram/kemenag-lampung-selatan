import { useEffect, useMemo, useRef, useState } from 'react';
import Icon from '../components/Icon';
import { Button, cn, inputCls, Legend, PageHeader, Panel, PanelHeader, BarChart, StatTile, Sparkline, Table, Toast, ring } from './ui';
import { Select } from './Pickers';
import Modal from './Modal';

/* ===== Data simulasi keamanan ===== */
const TYPES = [
  ['SQL Injection', '/home/search?q=\' OR 1=1--'],
  ['XSS', '/detail-post/<script>alert(1)</script>'],
  ['Brute force login', '/admin/login'],
  ['Path traversal', '/download/../../etc/passwd'],
  ['Bot pemindai', '/wp-admin/setup-config.php'],
  ['File sensitif', '/.env'],
  ['DDoS ringan (rate limit)', '/'],
];
const SRC = [['185.220.101.4', 'DE'], ['45.155.205.233', 'RU'], ['103.147.92.18', 'ID'], ['89.248.165.52', 'NL'], ['193.32.162.70', 'US'], ['36.81.14.209', 'ID'], ['61.177.172.140', 'CN'], ['141.98.11.23', 'LT']];
const rnd = (a) => a[Math.floor(Math.random() * a.length)];
const pad = (n) => String(n).padStart(2, '0');
const clock = (d = new Date()) => `${pad(d.getHours())}.${pad(d.getMinutes())}.${pad(d.getSeconds())}`;
const makeEvent = (ago = 0) => {
  const [type, path] = rnd(TYPES);
  const [ip, cc] = rnd(SRC);
  const sev = /SQL|traversal|sensitif/.test(type) ? 'tinggi' : /XSS|Brute/.test(type) ? 'sedang' : 'rendah';
  return { id: Math.random().toString(36).slice(2), time: clock(new Date(Date.now() - ago * 1000)), ip, cc, type, path, sev, action: Math.random() < 0.88 ? 'Diblokir' : 'Dipantau' };
};

const CHECKS = [
  { id: 'ssl', label: 'Sertifikat SSL/TLS', detail: 'Let’s Encrypt · TLS 1.3 · berlaku s.d. 4 Mar 2027', status: 'ok' },
  { id: 'https', label: 'Paksa HTTPS & HSTS', detail: 'Semua HTTP dialihkan; HSTS max-age 1 tahun', status: 'ok' },
  { id: 'headers', label: 'Header keamanan (CSP, X-Frame-Options)', detail: 'Content-Security-Policy belum diatur', status: 'warn', fix: 'Header CSP ditambahkan' },
  { id: 'waf', label: 'Firewall aplikasi web (WAF)', detail: 'Aturan OWASP Top 10 aktif', status: 'ok' },
  { id: 'deps', label: 'Versi dependensi', detail: '2 paket memiliki pembaruan keamanan', status: 'warn', fix: 'Dependensi diperbarui' },
  { id: '2fa', label: 'Verifikasi dua langkah admin', detail: '3 dari 5 akun belum mengaktifkan 2FA', status: 'fail', fix: '2FA diwajibkan untuk semua akun' },
  { id: 'rate', label: 'Batas percobaan login', detail: 'Kunci 15 menit setelah 5 kali gagal', status: 'ok' },
  { id: 'backup', label: 'Cadangan otomatis', detail: 'Harian 02.00 WIB · terakhir berhasil hari ini', status: 'ok' },
  { id: 'files', label: 'File sensitif terbuka', detail: 'Tidak ditemukan .env, .git, atau backup publik', status: 'ok' },
  { id: 'malware', label: 'Pemindaian malware', detail: '1.284 file dipindai · bersih', status: 'ok' },
];
const STEPS = ['Memeriksa sertifikat SSL', 'Menguji header HTTP', 'Memindai file & malware', 'Mengecek dependensi', 'Menguji form & login', 'Menyusun laporan'];

const days = Array.from({ length: 14 }, (_, i) => {
  const d = new Date(Date.now() - (13 - i) * 864e5);
  return { label: `${d.getDate()}/${d.getMonth() + 1}`, blocked: 180 + Math.round(Math.sin(i * 1.3) * 60 + i * 9 + (i === 9 ? 260 : 0)), suspect: 20 + Math.round(Math.cos(i) * 10 + 15) };
});

const SEV = { tinggi: 'text-danger ring-danger/30', sedang: 'text-[#9A7400] ring-accent/40', rendah: 'text-muted ring-line' };
const ST = {
  ok: ['Aman', 'text-success', 'check'],
  warn: ['Perlu perhatian', 'text-[#9A7400]', 'bell'],
  fail: ['Berisiko', 'text-danger', 'lock'],
};

const GUIDE = [
  ['lock', 'Sertifikat SSL/TLS', 'Mengenkripsi data antara browser pengunjung dan server (ikon gembok di browser).', 'Mencegah data formulir, login, dan pesan disadap atau diubah di tengah jalan.'],
  ['globe', 'Paksa HTTPS & HSTS', 'Semua akses http:// dialihkan ke https://, dan browser diingatkan untuk selalu memakai HTTPS.', 'Menutup celah serangan downgrade dan pembajakan koneksi di Wi-Fi publik.'],
  ['file', 'Header keamanan (CSP, X-Frame-Options)', 'Aturan yang dikirim server agar browser hanya menjalankan skrip/gambar dari sumber tepercaya.', 'Mencegah XSS (skrip jahat disisipkan) dan clickjacking (situs dibungkus dalam iframe palsu).'],
  ['shield', 'Firewall aplikasi web (WAF)', 'Penyaring yang memeriksa setiap permintaan sebelum sampai ke website, memakai aturan OWASP Top 10.', 'Memblokir SQL Injection, XSS, path traversal, dan bot pemindai secara otomatis.'],
  ['settings', 'Pembaruan dependensi', 'Pemeriksaan versi pustaka/paket yang dipakai website terhadap daftar celah keamanan publik (CVE).', 'Menutup celah yang sudah diketahui penyerang sebelum dimanfaatkan.'],
  ['user', 'Verifikasi dua langkah (2FA)', 'Login admin memerlukan kode tambahan dari aplikasi autentikator selain kata sandi.', 'Akun tetap aman walau kata sandi bocor atau ditebak.'],
  ['clock', 'Batas percobaan login', 'Akun/IP dikunci 15 menit setelah 5 kali salah kata sandi.', 'Menggagalkan serangan brute force yang menebak kata sandi ribuan kali.'],
  ['download', 'Cadangan otomatis', 'Salinan database dan file dibuat setiap hari pukul 02.00 WIB dan disimpan di lokasi terpisah.', 'Website bisa dipulihkan cepat bila terjadi peretasan, ransomware, atau salah hapus.'],
  ['eye', 'Pemantauan file sensitif', 'Memastikan file seperti .env, .git, dan backup tidak bisa diakses publik.', 'Mencegah bocornya kata sandi database, kunci API, dan kode sumber.'],
  ['activity', 'Pemindaian malware & uptime', 'Memindai file website dari kode berbahaya dan memeriksa website tetap bisa diakses tiap menit.', 'Mendeteksi defacement/backdoor sejak dini dan memberi peringatan saat website down.'],
  ['bell', 'Notifikasi & blokir IP', 'Peringatan ke email/WhatsApp tim TI untuk serangan tingkat tinggi, dan daftar IP yang ditolak permanen.', 'Tim bisa bertindak cepat; sumber serangan berulang langsung diputus.'],
];

function GuideModal({ onClose }) {
  return (
    <Modal size="xl" icon="shield" title="Panduan fitur keamanan" subtitle="Perlindungan yang dipakai website ini dan fungsinya masing-masing." onClose={onClose}
      footer={<Button onClick={onClose}>Mengerti</Button>}>
      <ol className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {GUIDE.map(([ic, name, what, fn], i) => (
          <li key={name} className={cn('flex gap-3.5 rounded-2xl p-4', ring)}>
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary"><Icon name={ic} size={18} strokeWidth={1.8} /></span>
            <div className="min-w-0 flex-1">
              <h3 className="text-sm font-semibold text-ink"><span className="mr-1.5 tabular-nums text-muted">{String(i + 1).padStart(2, '0')}</span>{name}</h3>
              <p className="mt-1 text-[13px] leading-relaxed text-ink-2">{what}</p>
              <p className="mt-2.5 flex gap-2 border-t border-line pt-2.5 text-[13px] leading-relaxed text-ink-2">
                <Icon name="check" size={15} className="mt-0.5 shrink-0 text-success" />
                <span><b className="font-semibold text-ink">Fungsi:</b> {fn}</span>
              </p>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-2xl bg-surface-2 p-4 text-[13px] leading-relaxed text-ink-2">
          <p className="mb-1 font-semibold text-ink">Cara membaca skor</p>
          Tiap pemeriksaan bernilai 10 poin: Aman 10, Perlu perhatian 6, Berisiko 2. Nilai <b>A</b> ≥ 90 · <b>B</b> ≥ 80 · <b>C</b> ≥ 65 · di bawahnya <b>D</b>.
        </div>
        <div className="rounded-2xl bg-surface-2 p-4 text-[13px] leading-relaxed text-ink-2">
          <p className="mb-1 font-semibold text-ink">Tingkat ancaman</p>
          <span className="font-semibold text-danger">Tinggi</span>: SQL Injection, path traversal, file sensitif. <span className="font-semibold text-[#9A7400]">Sedang</span>: XSS, brute force. <span className="font-semibold text-muted">Rendah</span>: bot, rate limit.
        </div>
      </div>
    </Modal>
  );
}

function ScoreRing({ score }) {
  const r = 52; const c = 2 * Math.PI * r;
  const col = score >= 85 ? 'var(--success)' : score >= 65 ? 'var(--accent)' : 'var(--danger)';
  return (
    <div className="relative grid size-[140px] shrink-0 place-items-center">
      <svg viewBox="0 0 120 120" className="absolute inset-0 -rotate-90">
        <circle cx="60" cy="60" r={r} fill="none" stroke="var(--surface-2)" strokeWidth="10" />
        <circle cx="60" cy="60" r={r} fill="none" stroke={col} strokeWidth="10" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - score / 100)} style={{ transition: 'stroke-dashoffset .8s ease, stroke .4s' }} />
      </svg>
      <div className="text-center">
        <p className="text-[34px] font-semibold leading-none tabular-nums text-ink">{score}</p>
        <p className="mt-1 text-xs font-medium text-muted">dari 100</p>
      </div>
    </div>
  );
}

export default function SecurityAdmin() {
  const [checks, setChecks] = useState(CHECKS);
  const [scan, setScan] = useState(null); // index langkah, null = diam
  const [lastScan, setLastScan] = useState('Hari ini, 06.00 WIB');
  const [events, setEvents] = useState(() => Array.from({ length: 8 }, (_, i) => makeEvent(i * 37)));
  const [live, setLive] = useState(true);
  const [filter, setFilter] = useState('semua');
  const [blocked, setBlocked] = useState(['45.155.205.233', '61.177.172.140', '141.98.11.23']);
  const [ipInput, setIpInput] = useState('');
  const [count, setCount] = useState(1287);
  const [toast, setToast] = useState('');
  const [guide, setGuide] = useState(false);
  const tRef = useRef();
  const show = (t) => { setToast(t); clearTimeout(tRef.current); tRef.current = setTimeout(() => setToast(''), 2200); };

  const score = useMemo(() => Math.round(checks.reduce((s, c) => s + (c.status === 'ok' ? 10 : c.status === 'warn' ? 6 : 2), 0)), [checks]);
  const grade = score >= 90 ? 'A' : score >= 80 ? 'B' : score >= 65 ? 'C' : 'D';

  // Umpan ancaman langsung (simulasi)
  useEffect(() => {
    if (!live) return undefined;
    const t = setInterval(() => {
      const e = makeEvent();
      if (blocked.includes(e.ip)) e.action = 'Diblokir';
      setEvents((x) => [e, ...x].slice(0, 40));
      if (e.action === 'Diblokir') setCount((n) => n + 1);
    }, 3200);
    return () => clearInterval(t);
  }, [live, blocked]);

  // Pemindaian bertahap
  useEffect(() => {
    if (scan === null) return undefined;
    if (scan >= STEPS.length) {
      setScan(null);
      setLastScan(`Hari ini, ${clock().slice(0, 5)} WIB`);
      show('Pemindaian selesai — laporan diperbarui');
      return undefined;
    }
    const t = setTimeout(() => setScan((s) => s + 1), 650);
    return () => clearTimeout(t);
  }, [scan]);

  const fix = (id) => {
    const c = checks.find((x) => x.id === id);
    setChecks((xs) => xs.map((x) => (x.id === id ? { ...x, status: 'ok', detail: `${x.fix} · diperbaiki ${clock().slice(0, 5)}` } : x)));
    show(`${c.fix} (simulasi)`);
  };
  const blockIp = (ip) => {
    const v = ip.trim();
    if (!/^\d{1,3}(\.\d{1,3}){3}$/.test(v)) return show('Alamat IP tidak valid');
    if (blocked.includes(v)) return show('IP sudah diblokir');
    setBlocked((b) => [v, ...b]); setIpInput(''); show(`IP ${v} diblokir`);
  };

  const shown = events.filter((e) => filter === 'semua' || e.sev === filter);
  const byType = TYPES.map(([t]) => [t, events.filter((e) => e.type === t).length]).sort((a, b) => b[1] - a[1]);
  const maxType = Math.max(1, ...byType.map((x) => x[1]));
  const issues = checks.filter((c) => c.status !== 'ok').length;

  return (
    <div>
      <PageHeader
        title="Keamanan website"
        description="Pantau serangan, kesehatan konfigurasi, dan akses mencurigakan secara langsung. Data simulasi."
        actions={<>
          <Button variant="secondary" icon="info" onClick={() => setGuide(true)}>Panduan keamanan</Button>
          <Button variant="secondary" icon={live ? 'clock' : 'play'} onClick={() => setLive((l) => !l)}>{live ? 'Jeda pantauan' : 'Lanjutkan'}</Button>
          <Button icon="shield" onClick={() => scan === null && setScan(0)} disabled={scan !== null}>{scan !== null ? 'Memindai…' : 'Pindai sekarang'}</Button>
        </>}
      />

      {/* Skor + progres pindai */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.1fr_2fr]">
        <Panel className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <ScoreRing score={scan !== null ? Math.max(10, Math.round((score * scan) / STEPS.length)) : score} />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-muted">Skor keamanan</p>
            <p className="mt-1 text-[22px] font-semibold text-ink">Nilai {grade} · {issues ? `${issues} temuan` : 'Semua aman'}</p>
            <p className="mt-1 text-[13px] text-muted">Pemindaian terakhir: {lastScan}</p>
            {scan !== null ? (
              <div className="mt-4">
                <div className="h-1.5 overflow-hidden rounded-full bg-surface-2"><div className="h-full rounded-full bg-primary transition-[width] duration-500" style={{ width: `${(scan / STEPS.length) * 100}%` }} /></div>
                <p className="mt-2 flex items-center gap-2 text-[13px] text-ink-2"><span className="size-1.5 animate-pulse rounded-full bg-primary" />{STEPS[Math.min(scan, STEPS.length - 1)]}…</p>
              </div>
            ) : (
              <div className="mt-4 flex flex-wrap gap-2 text-xs">
                {['ok', 'warn', 'fail'].map((s) => <span key={s} className={cn('inline-flex h-6 items-center gap-1.5 rounded-full px-2.5 font-medium', ring, ST[s][1])}>{checks.filter((c) => c.status === s).length} {ST[s][0].toLowerCase()}</span>)}
              </div>
            )}
          </div>
        </Panel>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatTile title="Serangan diblokir" icon="shield" tone="primary" value={count.toLocaleString('id-ID')} delta="24 jam" deltaTone="mute" chart={<Sparkline values={days.map((d) => d.blocked)} />} />
          <StatTile title="Login gagal" icon="lock" tone="accent" value="37" delta="+12" deltaTone="danger" caption="5 IP dikunci sementara" />
          <StatTile title="Uptime" icon="activity" tone="success" value="99,98" suffix="%" delta="30 hari" deltaTone="success" caption="Waktu respons rata-rata 182 ms" />
          <StatTile title="SSL berlaku" icon="globe" tone="success" value="88" suffix="hari" delta="Valid" deltaTone="success" caption="Perpanjang otomatis aktif" />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-[2fr_1fr]">
        <Panel>
          <PanelHeader title="Lalu lintas berbahaya 14 hari" subtitle="Lonjakan pada hari ke-10: percobaan brute force dari 3 IP" action={<Legend items={[{ label: 'Diblokir', color: 'var(--brand)' }, { label: 'Mencurigakan', color: 'var(--brand-bright)' }]} />} />
          <BarChart data={days} series={[{ key: 'blocked', label: 'Diblokir', color: 'var(--brand)' }, { key: 'suspect', label: 'Mencurigakan', color: 'var(--brand-bright)' }]} height={200} />
        </Panel>
        <Panel>
          <PanelHeader title="Jenis serangan" subtitle="Dari umpan langsung saat ini" />
          <ul className="space-y-3">
            {byType.map(([t, n]) => (
              <li key={t}>
                <div className="mb-1 flex justify-between text-[13px]"><span className="text-ink-2">{t}</span><span className="font-semibold tabular-nums text-ink">{n}</span></div>
                <div className="h-1.5 rounded-full bg-surface-2"><div className="h-full rounded-full bg-primary transition-[width] duration-500" style={{ width: `${(n / maxType) * 100}%` }} /></div>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      {/* Pemeriksaan konfigurasi */}
      <Panel className="mt-4" padding={false}>
        <div className="p-4 sm:p-5"><PanelHeader className="!mb-0" title="Pemeriksaan keamanan" subtitle="Hasil pemindaian konfigurasi server & aplikasi" /></div>
        <ul className="divide-y divide-line border-t border-line">
          {checks.map((c) => {
            const [lbl, col, ic] = ST[c.status];
            return (
              <li key={c.id} className="flex flex-wrap items-center gap-3 px-4 py-3.5 sm:px-5">
                <span className={cn('grid size-9 shrink-0 place-items-center rounded-xl', ring, col)}><Icon name={ic} size={17} strokeWidth={1.8} /></span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-ink">{c.label}</p>
                  <p className="truncate text-xs text-muted">{c.detail}</p>
                </div>
                <span className={cn('text-xs font-semibold', col)}>{lbl}</span>
                {c.status !== 'ok' && <Button size="sm" variant="secondary" onClick={() => fix(c.id)}>Perbaiki</Button>}
              </li>
            );
          })}
        </ul>
      </Panel>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-[2fr_1fr]">
        {/* Umpan ancaman langsung */}
        <Panel padding={false}>
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 sm:p-5">
            <div>
              <h2 className="flex items-center gap-2 text-[15px] font-semibold text-ink">
                Aktivitas ancaman {live && <span className="inline-flex items-center gap-1.5 rounded-full bg-danger/10 px-2 py-0.5 text-[11px] font-semibold text-danger"><span className="size-1.5 animate-pulse rounded-full bg-danger" />LANGSUNG</span>}
              </h2>
              <p className="mt-0.5 text-[13px] text-muted">Permintaan yang ditangkap firewall</p>
            </div>
            <Select value={filter} onChange={setFilter} className="w-44" options={[{ value: 'semua', label: 'Semua tingkat' }, { value: 'tinggi', label: 'Tingkat tinggi' }, { value: 'sedang', label: 'Tingkat sedang' }, { value: 'rendah', label: 'Tingkat rendah' }]} />
          </div>
          <div className="max-h-[460px] overflow-y-auto">
            <Table head={[['Waktu'], ['Sumber'], ['Jenis'], ['Target'], ['Tindakan'], ['']]}>
              {shown.map((e, i) => (
                <tr key={e.id} className={cn(i === 0 && live && 'animate-[adminPageIn_.4s_ease]')}>
                  <td className="whitespace-nowrap tabular-nums text-muted">{e.time}</td>
                  <td className="whitespace-nowrap"><span className="font-medium tabular-nums text-ink">{e.ip}</span> <span className="ml-1 rounded bg-surface-2 px-1 text-[10px] font-semibold text-muted">{e.cc}</span></td>
                  <td><span className={cn('inline-flex h-6 items-center whitespace-nowrap rounded-full px-2.5 text-xs font-medium ring-1 ring-inset', SEV[e.sev])}>{e.type}</span></td>
                  <td className="max-w-[220px] truncate font-mono text-xs text-ink-2" title={e.path}>{e.path}</td>
                  <td><span className={cn('text-xs font-semibold', e.action === 'Diblokir' ? 'text-success' : 'text-[#9A7400]')}>{e.action}</span></td>
                  <td className="text-right">{!blocked.includes(e.ip) && <button type="button" onClick={() => blockIp(e.ip)} className="cursor-pointer whitespace-nowrap text-xs font-medium text-primary hover:underline">Blokir IP</button>}</td>
                </tr>
              ))}
            </Table>
          </div>
        </Panel>

        {/* Daftar blokir */}
        <Panel>
          <PanelHeader title="IP diblokir" subtitle={`${blocked.length} alamat ditolak permanen`} />
          <form onSubmit={(e) => { e.preventDefault(); blockIp(ipInput); }} className="mb-3 flex gap-2">
            <input value={ipInput} onChange={(e) => setIpInput(e.target.value)} placeholder="cth. 192.168.1.10" className={inputCls} />
            <Button type="submit" icon="plus">Blokir</Button>
          </form>
          <ul className="divide-y divide-line">
            {blocked.map((ip) => (
              <li key={ip} className="flex items-center gap-3 py-2.5">
                <Icon name="lock" size={15} className="text-danger" />
                <span className="flex-1 font-mono text-[13px] text-ink">{ip}</span>
                <button type="button" onClick={() => { setBlocked((b) => b.filter((x) => x !== ip)); show(`Blokir ${ip} dicabut`); }} className="cursor-pointer text-xs font-medium text-muted hover:text-danger">Cabut</button>
              </li>
            ))}
          </ul>
          <div className="mt-4 rounded-xl bg-surface-2 p-3 text-xs leading-relaxed text-muted">
            Notifikasi serangan tingkat tinggi dikirim ke email admin & WhatsApp tim TI.
          </div>
        </Panel>
      </div>
      <Toast text={toast} />
      {guide && <GuideModal onClose={() => setGuide(false)} />}
    </div>
  );
}
