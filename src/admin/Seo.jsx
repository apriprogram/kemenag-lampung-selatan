import { useMemo, useState } from 'react';
import Icon from '../components/Icon';
import { cn, inputCls, ring } from './ui';
import { LOGO } from '../data/site';

/* ===== SEO otomatis: dibuat dari judul + isi, bisa ditimpa manual ===== */
const STOP = new Set('yang dan di ke dari untuk dengan pada dalam ini itu atau juga akan oleh sebagai adalah tidak telah sudah serta para kami kita mereka bagi agar karena secara antara lebih tersebut dapat ada bisa hal tahun saat setelah sebelum hingga masih baik pun nya lah kah per the of a an to in on for is'.split(' '));
const SITE = 'Kemenag Lampung Selatan';
const DOMAIN = 'kemenaglampungselatan.org';

export const stripHtml = (h = '') => h.replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
export const slugify = (s = '') => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-').replace(/-+/g, '-').slice(0, 80).replace(/-$/, '');
const cut = (s, n) => (s.length <= n ? s : `${s.slice(0, n - 1).replace(/\s+\S*$/, '')}…`);

export function autoSeo({ title = '', html = '', category = '', basePath = '/detail-post/' }) {
  const text = stripHtml(html);
  const words = (title + ' ' + text).toLowerCase().match(/[a-z0-9à-ÿ]{3,}/g) || [];
  const freq = {};
  words.forEach((w) => { if (!STOP.has(w) && !/^\d+$/.test(w)) freq[w] = (freq[w] || 0) + 1; });
  const titleWords = new Set((title.toLowerCase().match(/[a-z0-9]{3,}/g) || []));
  const keywords = Object.entries(freq).sort((a, b) => (b[1] + (titleWords.has(b[0]) ? 3 : 0)) - (a[1] + (titleWords.has(a[0]) ? 3 : 0))).slice(0, 6).map(([w]) => w);
  if (category) keywords.unshift(category.toLowerCase());
  const metaTitle = title ? cut(`${title} | Kemenag Lamsel`.length <= 60 ? `${title} | Kemenag Lamsel` : title, 60) : '';
  const desc = text ? cut(text, 158) : title ? cut(`${title}. Informasi resmi dari ${SITE}.`, 158) : '';
  const slug = slugify(title);
  return { metaTitle, desc, slug, keywords: [...new Set(keywords)].slice(0, 6), url: `https://${DOMAIN}${basePath}${slug}`, wordCount: text ? text.split(' ').length : 0, text };
}

function checks({ title, html, seo, focus }) {
  const text = stripHtml(html).toLowerCase();
  const f = (focus || '').toLowerCase();
  const wc = text ? text.split(' ').length : 0;
  return [
    [seo.metaTitle.length >= 30 && seo.metaTitle.length <= 60, `Panjang judul meta ${seo.metaTitle.length}/60 karakter`, 'Idealnya 30–60 karakter'],
    [seo.desc.length >= 70 && seo.desc.length <= 160, `Panjang deskripsi ${seo.desc.length}/160 karakter`, 'Idealnya 70–160 karakter'],
    [!!f && title.toLowerCase().includes(f), 'Kata kunci utama ada di judul', 'Masukkan kata kunci ke judul'],
    [!!f && text.slice(0, 400).includes(f), 'Kata kunci muncul di paragraf pembuka', 'Sebutkan kata kunci di awal isi'],
    [wc >= 300, `Panjang isi ${wc} kata`, 'Minimal 300 kata agar mudah ditemukan'],
    [/<h[2-4]/i.test(html), 'Isi memakai subjudul (H2/H3)', 'Tambahkan subjudul'],
    [!/<img(?![^>]*alt="[^"]+")/i.test(html), 'Semua gambar punya teks alt', 'Isi teks alt gambar'],
    [seo.slug.length > 0 && seo.slug.length <= 75, 'URL ringkas & rapi', 'Persingkat URL'],
  ];
}

/** Panel SEO. title/html/category dari editor; mengembalikan UI pratinjau Google + medsos + skor. */
export default function SeoPanel({ title = '', html = '', category = '', basePath, image = '/images/galeri-08.webp', compact = false }) {
  const auto = useMemo(() => autoSeo({ title, html, category, basePath }), [title, html, category, basePath]);
  const [over, setOver] = useState({});
  const [focus, setFocus] = useState('');
  const [tab, setTab] = useState('google');
  const seo = { ...auto, ...Object.fromEntries(Object.entries(over).filter(([, v]) => v != null)) };
  if (over.slug != null) seo.url = `https://${DOMAIN}${basePath || '/detail-post/'}${over.slug}`;
  const focusKw = focus || auto.keywords[1] || auto.keywords[0] || '';
  const list = checks({ title, html, seo, focus: focusKw });
  const score = Math.round((list.filter((c) => c[0]).length / list.length) * 100);
  const tone = score >= 75 ? ['text-success', 'bg-success', 'Baik'] : score >= 50 ? ['text-[#9A7400]', 'bg-accent', 'Cukup'] : ['text-danger', 'bg-danger', 'Perlu perbaikan'];

  const field = (key, label, max, area) => {
    const isAuto = over[key] == null;
    const val = seo[key];
    return (
      <div>
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <span className="text-[13px] font-medium text-ink">{label}</span>
          <span className="flex items-center gap-2">
            {max && <span className={cn('text-[11px] tabular-nums', val.length > max ? 'text-danger' : 'text-muted')}>{val.length}/{max}</span>}
            <button type="button" onClick={() => setOver((o) => ({ ...o, [key]: isAuto ? val : null }))}
              className={cn('inline-flex h-6 cursor-pointer items-center gap-1 rounded-full px-2 text-[11px] font-semibold', isAuto ? 'bg-primary-soft text-primary' : 'bg-surface-2 text-muted hover:text-ink')}>
              {isAuto ? <><Icon name="activity" size={11} /> Otomatis</> : 'Manual · kembalikan'}
            </button>
          </span>
        </div>
        {area
          ? <textarea rows={3} value={val} onChange={(e) => setOver((o) => ({ ...o, [key]: e.target.value }))} className={cn(inputCls, 'h-auto resize-none py-2 leading-relaxed')} placeholder="Terisi otomatis dari isi…" />
          : <input value={val} onChange={(e) => setOver((o) => ({ ...o, [key]: key === 'slug' ? slugify(e.target.value) : e.target.value }))} className={inputCls} placeholder="Terisi otomatis dari judul…" />}
      </div>
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="relative grid size-14 shrink-0 place-items-center">
          <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90"><circle cx="18" cy="18" r="15.5" fill="none" stroke="var(--surface-2)" strokeWidth="3.5" /><circle cx="18" cy="18" r="15.5" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="97.4" strokeDashoffset={97.4 * (1 - score / 100)} className={cn(tone[0], 'transition-[stroke-dashoffset] duration-500')} /></svg>
          <span className="text-sm font-semibold tabular-nums text-ink">{score}</span>
        </div>
        <div className="min-w-0">
          <p className={cn('text-sm font-semibold', tone[0])}>SEO {tone[2]}</p>
          <p className="text-xs text-muted">Diperbarui otomatis saat Anda mengetik</p>
        </div>
      </div>

      {/* Pratinjau */}
      <div>
        <div className="mb-2 inline-flex rounded-lg bg-surface-2 p-0.5">
          {[['google', 'Google'], ['sosial', 'WhatsApp / Facebook']].map(([v, l]) => (
            <button key={v} type="button" onClick={() => setTab(v)} className={cn('h-7 cursor-pointer rounded-md px-2.5 text-xs font-medium', tab === v ? cn('bg-surface text-ink', ring) : 'text-muted')}>{l}</button>
          ))}
        </div>
        {tab === 'google' ? (
          <div className={cn('rounded-xl bg-white p-3.5', ring)}>
            <div className="flex items-center gap-2">
              <img src={LOGO} alt="" className="size-6 rounded-full bg-surface-2 object-contain p-0.5" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
              <div className="min-w-0 leading-tight"><p className="truncate text-xs text-[#202124]">{SITE}</p><p className="truncate text-[11px] text-[#4d5156]">{seo.url}</p></div>
            </div>
            <p className="mt-1.5 line-clamp-2 text-[17px] leading-snug text-[#1a0dab]">{seo.metaTitle || 'Judul halaman akan tampil di sini'}</p>
            <p className="mt-1 line-clamp-2 text-[13px] leading-snug text-[#4d5156]">{seo.desc || 'Deskripsi diambil otomatis dari paragraf pertama.'}</p>
          </div>
        ) : (
          <div className={cn('overflow-hidden rounded-xl bg-white', ring)}>
            <div className="aspect-[1.91/1] bg-surface-2 bg-cover bg-center" style={{ backgroundImage: `url(${image})` }} />
            <div className="border-t border-line bg-[#F0F2F5] p-3">
              <p className="text-[11px] uppercase text-[#65676B]">{DOMAIN}</p>
              <p className="line-clamp-1 text-sm font-semibold text-[#050505]">{seo.metaTitle || 'Judul halaman'}</p>
              <p className="line-clamp-1 text-xs text-[#65676B]">{seo.desc || 'Deskripsi singkat'}</p>
            </div>
          </div>
        )}
      </div>

      {field('metaTitle', 'Judul meta', 60)}
      {field('desc', 'Deskripsi meta', 160, true)}
      {field('slug', 'Slug URL')}

      <div>
        <span className="mb-1.5 block text-[13px] font-medium text-ink">Kata kunci utama</span>
        <input value={focus} onChange={(e) => setFocus(e.target.value)} className={inputCls} placeholder={focusKw ? `Saran: ${focusKw}` : 'mis. paripurna'} />
        {auto.keywords.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {auto.keywords.map((k) => <button key={k} type="button" onClick={() => setFocus(k)} className={cn('h-6 cursor-pointer rounded-full px-2.5 text-xs', focusKw === k ? 'bg-primary text-white' : 'bg-surface-2 text-ink-2 hover:bg-primary-soft hover:text-primary')}>{k}</button>)}
          </div>
        )}
      </div>

      {!compact && (
        <ul className="space-y-1.5 border-t border-line pt-3">
          {list.map(([ok, good, tip]) => (
            <li key={good} className="flex items-start gap-2 text-[13px]">
              <span className={cn('mt-0.5 grid size-4 shrink-0 place-items-center rounded-full text-[10px] font-bold text-white', ok ? 'bg-success' : 'bg-line-strong')}>{ok ? '✓' : '!'}</span>
              <span className={ok ? 'text-ink-2' : 'text-muted'}>{ok ? good : `${good} — ${tip}`}</span>
            </li>
          ))}
        </ul>
      )}
      <p className="rounded-xl bg-surface-2 p-3 text-xs leading-relaxed text-muted">Otomatis dibuat: meta title, description, Open Graph, Twitter Card, URL kanonik, data terstruktur <code>NewsArticle</code>, dan entri sitemap.xml.</p>
    </div>
  );
}
