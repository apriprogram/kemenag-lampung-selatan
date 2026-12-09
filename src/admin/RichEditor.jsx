import { useEffect, useRef, useState } from 'react';
import { cn } from './ui';
import { Popover, Select } from './Pickers';

/**
 * Editor teks kaya untuk berita & halaman (contentEditable + execCommand bawaan browser).
 * Toolbar lengkap dalam kelompok, outline jelas, fokus bercincin marun, hitung kata,
 * dan mode layar penuh. Tanpa dependensi tambahan.
 */
const P = {
  undo: 'M9 14 4 9l5-5M4 9h11a5 5 0 0 1 0 10h-3',
  redo: 'm15 14 5-5-5-5M20 9H9a5 5 0 0 0 0 10h3',
  bold: 'M7 5h6a3.5 3.5 0 0 1 0 7H7zM7 12h7a3.5 3.5 0 0 1 0 7H7z',
  italic: 'M14 5h-4M14 19h-4M14 5l-4 14',
  underline: 'M7 4v7a5 5 0 0 0 10 0V4M5 20h14',
  strike: 'M5 12h14M16 7a4 3 0 0 0-4-2c-2.5 0-4 1.2-4 3 0 1.5 1 2.3 3 3M8 17a4 3 0 0 0 4 2c2.5 0 4-1.2 4-3',
  sup: 'M4 18 11 9M4 9l7 9M15 5a2 2 0 1 1 3.5 1.3L15 10h4',
  sub: 'M4 15 11 6M4 6l7 9M15 15a2 2 0 1 1 3.5 1.3L15 20h4',
  left: 'M4 6h16M4 10h10M4 14h16M4 18h10',
  center: 'M4 6h16M7 10h10M4 14h16M7 18h10',
  right: 'M4 6h16M10 10h10M4 14h16M10 18h10',
  justify: 'M4 6h16M4 10h16M4 14h16M4 18h16',
  ul: 'M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01',
  ol: 'M10 6h10M10 12h10M10 18h10M4 5h1v4M4 9h2M4 14.5a1 1 0 0 1 2 .5L4 18h2',
  indent: 'M4 6h16M10 10h10M10 14h10M4 18h16M4 9l3 3-3 3',
  outdent: 'M4 6h16M10 10h10M10 14h10M4 18h16M7 9l-3 3 3 3',
  quote: 'M7 7H5a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h2v1a3 3 0 0 1-3 3M17 7h-2a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h2v1a3 3 0 0 1-3 3',
  link: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
  unlink: 'M10 14a4 4 0 0 0 5.7 0l1-1M14 10a4 4 0 0 0-5.7 0l-1 1M4 4l16 16M15 5.3l-1 1M9 18.7l1-1',
  image: 'M4 5h16v14H4zM4 16l5-5 5 5M13 14l2-2 5 5M15.5 9h.01',
  video: 'M3 6h13v12H3zM16 10l5-3v10l-5-3',
  table: 'M4 5h16v14H4zM4 10h16M4 15h16M10 5v14M15 5v14',
  hr: 'M4 12h16M8 7h8M8 17h8',
  code: 'm8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14',
  clear: 'M6 5h12M12 5l-3 14M15 13l5 5M20 13l-5 5',
  full: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',
  color: 'M6 16 12 4l6 12M8 12h8',
  mark: 'm9 15 7-7-3-3-7 7v3zM4 20h16',
};

function Svg({ d }) {
  return <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>;
}

const GROUPS = [
  [['undo', 'Urungkan (Ctrl+Z)', 'undo'], ['redo', 'Ulangi (Ctrl+Y)', 'redo']],
  'block',
  [['bold', 'Tebal (Ctrl+B)', 'bold'], ['italic', 'Miring (Ctrl+I)', 'italic'], ['underline', 'Garis bawah (Ctrl+U)', 'underline'], ['strike', 'Coret', 'strikeThrough'], ['sup', 'Superskrip', 'superscript'], ['sub', 'Subskrip', 'subscript']],
  'colors',
  [['left', 'Rata kiri', 'justifyLeft'], ['center', 'Rata tengah', 'justifyCenter'], ['right', 'Rata kanan', 'justifyRight'], ['justify', 'Rata kiri-kanan', 'justifyFull']],
  [['ul', 'Daftar berpoin', 'insertUnorderedList'], ['ol', 'Daftar bernomor', 'insertOrderedList'], ['outdent', 'Kurangi indentasi', 'outdent'], ['indent', 'Tambah indentasi', 'indent']],
  [['quote', 'Kutipan', 'quote'], ['link', 'Sisipkan tautan', 'link'], ['unlink', 'Hapus tautan', 'unlink'], ['image', 'Sisipkan gambar', 'image'], ['video', 'Sisipkan video YouTube', 'video'], ['table', 'Sisipkan tabel', 'table'], ['hr', 'Garis pemisah', 'insertHorizontalRule'], ['code', 'Kode', 'code']],
  [['clear', 'Hapus format', 'removeFormat']],
];

const COLORS = ['#141414', '#2635D9', '#B42318', '#9A7400', '#1F7A4D', '#2635D9', '#66625D'];

export default function RichEditor({ initial = '', placeholder = 'Tulis di sini…', minHeight = 360, onChange }) {
  const ref = useRef(null);
  const [full, setFull] = useState(false);
  const [words, setWords] = useState(0);
  const [, force] = useState(0);
  const saved = useRef(null);

  useEffect(() => { if (ref.current && initial) { ref.current.innerHTML = initial; count(); } }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const upd = () => {
      const sel = getSelection();
      if (sel.rangeCount && ref.current?.contains(sel.anchorNode)) saved.current = sel.getRangeAt(0).cloneRange();
      force((x) => x + 1);
    };
    document.addEventListener('selectionchange', upd);
    return () => document.removeEventListener('selectionchange', upd);
  }, []);
  useEffect(() => {
    if (!full) return undefined;
    const onKey = (e) => e.key === 'Escape' && setFull(false);
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [full]);

  const count = () => { setWords((ref.current?.innerText.trim().match(/\S+/g) || []).length); onChange?.(ref.current?.innerHTML || ''); };
  const exec = (cmd, val = null) => {
    ref.current?.focus();
    if (saved.current) { const sel = getSelection(); sel.removeAllRanges(); sel.addRange(saved.current); } document.execCommand(cmd, false, val); count(); };
  const active = (cmd) => { try { return document.queryCommandState(cmd); } catch { return false; } };

  const run = (cmd) => {
    switch (cmd) {
      case 'quote': return exec('formatBlock', 'blockquote');
      case 'code': return exec('formatBlock', 'pre');
      case 'link': { const u = prompt('Alamat tautan (URL):', 'https://'); return u && exec('createLink', u); }
      case 'image': { const u = prompt('Alamat gambar (URL):', '/images/galeri-08.webp'); return u && exec('insertHTML', `<img src="${u}" alt="" />`); }
      case 'video': {
        const u = prompt('Tautan video YouTube:', 'https://youtu.be/');
        const id = u && (u.match(/(?:v=|youtu\.be\/|embed\/)([\w-]{11})/) || [])[1];
        return id && exec('insertHTML', `<div class="embed"><iframe src="https://www.youtube.com/embed/${id}" allowfullscreen></iframe></div><p><br></p>`);
      }
      case 'table': return exec('insertHTML', `<table><thead><tr><th>Kolom 1</th><th>Kolom 2</th><th>Kolom 3</th></tr></thead><tbody>${'<tr><td>&nbsp;</td><td>&nbsp;</td><td>&nbsp;</td></tr>'.repeat(2)}</tbody></table><p><br></p>`);
      default: return exec(cmd);
    }
  };

  const btn = (key, label, cmd) => (
    <button key={key} type="button" title={label} aria-label={label} aria-pressed={active(cmd) || undefined}
      onMouseDown={(e) => e.preventDefault()} onClick={() => run(cmd)}
      className={cn('grid size-8 shrink-0 cursor-pointer place-items-center rounded-lg transition-colors', active(cmd) ? 'bg-primary-soft text-primary' : 'text-ink-2 hover:bg-surface hover:text-ink')}>
      <Svg d={P[key]} />
    </button>
  );

  return (
    <div className={cn('rte flex flex-col overflow-hidden rounded-2xl border border-line-strong bg-surface transition-[border-color,box-shadow] focus-within:border-primary/50 focus-within:ring-4 focus-within:ring-primary/10', full && 'fixed inset-3 z-[60] !rounded-2xl')}>
      <div role="toolbar" aria-label="Alat format teks" className="flex flex-wrap items-center gap-1 border-b border-line-strong bg-surface-2 px-2 py-1.5">
        {GROUPS.map((g, i) => (
          <div key={i} className={cn('flex items-center gap-0.5', i > 0 && 'border-l border-line-strong pl-1')}>
            {g === 'block' ? (
              <Select size="sm" ariaLabel="Gaya paragraf" value="" placeholder="Paragraf" className="w-[112px] bg-transparent ring-0 hover:bg-surface" onChange={(v) => exec('formatBlock', v)}
                options={[{ value: 'p', label: 'Paragraf' }, { value: 'h2', label: 'Judul 2' }, { value: 'h3', label: 'Judul 3' }, { value: 'h4', label: 'Judul 4' }]} />
            ) : g === 'colors' ? (
              <>
                <Popover width={176} className="p-2" trigger={({ ref: tr, open, toggle }) => (
                  <button ref={tr} type="button" title="Warna teks" aria-label="Warna teks" aria-expanded={open} onMouseDown={(e) => e.preventDefault()} onClick={toggle} className="relative grid size-8 cursor-pointer place-items-center rounded-lg text-ink-2 hover:bg-surface">
                    <Svg d={P.color} /><span className="absolute bottom-1 h-0.5 w-4 rounded bg-primary" />
                  </button>
                )}>
                  {({ close }) => (
                    <div className="grid grid-cols-4 gap-1.5">
                      {COLORS.map((c) => <button key={c} type="button" aria-label={c} onMouseDown={(e) => e.preventDefault()} onClick={() => { exec('foreColor', c); close(); }} className="size-8 cursor-pointer rounded-lg ring-1 ring-inset ring-black/10 transition-transform hover:scale-110" style={{ background: c }} />)}
                    </div>
                  )}
                </Popover>
                <button type="button" title="Sorot teks" aria-label="Sorot teks" onMouseDown={(e) => e.preventDefault()} onClick={() => exec('hiliteColor', '#FFF1B8')} className="grid size-8 cursor-pointer place-items-center rounded-lg text-ink-2 hover:bg-surface"><Svg d={P.mark} /></button>
              </>
            ) : g.map(([k, l, c]) => btn(k, l, c))}
          </div>
        ))}
        <button type="button" title={full ? 'Keluar layar penuh (Esc)' : 'Layar penuh'} aria-label="Layar penuh" onClick={() => setFull((f) => !f)} className="ml-auto grid size-8 cursor-pointer place-items-center rounded-lg text-ink-2 hover:bg-surface"><Svg d={P.full} /></button>
      </div>
      <div
        ref={ref}
        contentEditable
        suppressContentEditableWarning
        role="textbox"
        aria-multiline="true"
        aria-label="Isi konten"
        data-placeholder={placeholder}
        onInput={count}
        className="rte-body min-h-0 flex-1 overflow-y-auto px-5 py-4 text-[15px] leading-relaxed text-ink outline-none"
        style={{ minHeight: full ? undefined : minHeight }}
      />
      <div className="flex items-center justify-between border-t border-line bg-surface-2/60 px-4 py-2 text-xs text-muted">
        <span>{words.toLocaleString('id-ID')} kata · ±{Math.max(1, Math.round(words / 200))} menit baca</span>
        <span className="hidden sm:inline">Ctrl+B tebal · Ctrl+I miring · Ctrl+Z urungkan</span>
      </div>
    </div>
  );
}
