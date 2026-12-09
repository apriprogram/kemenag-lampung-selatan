import { useEffect, useId, useRef, useState } from 'react';
import Icon from '../components/Icon';
import { cn } from './ui';

/* Diadaptasi dari belajar-cpns FileUpload: dropzone putus-putus + daftar file,
   ditambah pratinjau gambar & progres unggah simulasi. Aksen marun. */

export function formatUkuranFile(bytes = 0) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1).replace('.', ',')} MB`;
}
function matchesAccept(file, accept) {
  if (!accept) return true;
  const name = file.name.toLowerCase(); const type = (file.type || '').toLowerCase();
  return accept.split(',').map((a) => a.trim().toLowerCase()).filter(Boolean)
    .some((a) => (a.startsWith('.') ? name.endsWith(a) : a.endsWith('/*') ? type.startsWith(a.slice(0, -1)) : type === a));
}
function acceptLabel(accept) {
  if (!accept) return '';
  return accept.split(',').map((a) => a.trim()).filter(Boolean)
    .map((a) => (a.startsWith('.') ? a.slice(1).toUpperCase() : a.endsWith('/*') ? (a.startsWith('image') ? 'JPG, PNG, WebP' : a.replace('/*', '')) : a.split('/').pop().toUpperCase())).join(', ');
}

const CloudUp = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    <path d="M12 13v8M8 17l4-4 4 4" /><path d="M20.4 16.6A5 5 0 0 0 18 7h-1.3A8 8 0 1 0 4 15.3" />
  </svg>
);

/**
 * accept · multiple · maxSize (MB) · maxFiles · onFiles(files) · title · hint · buttonText · compact
 * Tiap file mendapat progres unggah simulasi lalu status "Terunggah". Gambar tampil sebagai thumbnail.
 */
export default function FileUpload({ accept, multiple = false, maxSize, maxFiles, onFiles, disabled, title = 'Pilih file atau seret ke sini', hint, buttonText = 'Pilih file', compact = false, className }) {
  const [files, setFiles] = useState([]); // { f, url, p }
  const [drag, setDrag] = useState(false);
  const [error, setError] = useState('');
  const inputRef = useRef(null);
  const iid = useId();

  // progres unggah simulasi
  useEffect(() => {
    if (!files.some((x) => x.p < 100)) return undefined;
    const t = setInterval(() => setFiles((fs) => fs.map((x) => (x.p < 100 ? { ...x, p: Math.min(100, x.p + 8 + Math.random() * 22) } : x))), 180);
    return () => clearInterval(t);
  }, [files]);
  useEffect(() => () => files.forEach((x) => x.url && URL.revokeObjectURL(x.url)), []); // eslint-disable-line react-hooks/exhaustive-deps

  const commit = (next) => { setFiles(next); onFiles?.(next.map((x) => Object.assign(x.f, { preview: x.url }))); };
  const add = (list) => {
    if (disabled) return;
    const incoming = Array.from(list || []);
    if (!incoming.length) return;
    const errs = [];
    const ok = incoming.filter((f) => {
      if (!matchesAccept(f, accept)) { errs.push(`Format "${f.name}" tidak didukung.`); return false; }
      if (maxSize && f.size > maxSize * 1024 * 1024) { errs.push(`"${f.name}" melebihi ${maxSize} MB.`); return false; }
      return true;
    }).map((f) => ({ f, url: f.type.startsWith('image/') ? URL.createObjectURL(f) : null, p: 0 }));
    let next = multiple ? [...files, ...ok.filter((n) => !files.some((x) => x.f.name === n.f.name && x.f.size === n.f.size))] : ok.slice(0, 1);
    if (!multiple && ok.length > 1) errs.push('Hanya satu file yang dapat dipilih.');
    if (maxFiles && next.length > maxFiles) { errs.push(`Maksimal ${maxFiles} file.`); next = next.slice(0, maxFiles); }
    setError(errs.join(' '));
    if (ok.length) commit(next);
  };
  const remove = (i) => { setError(''); commit(files.filter((_, j) => j !== i)); };

  const autoHint = [acceptLabel(accept), maxSize ? `Maks. ${maxSize} MB` : null].filter(Boolean).join(' · ');
  const single = !multiple && files[0]?.url;

  return (
    <div className={className}>
      <div
        onDragOver={(e) => { e.preventDefault(); if (!disabled) setDrag(true); }}
        onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setDrag(false); }}
        onDrop={(e) => { e.preventDefault(); setDrag(false); add(e.dataTransfer.files); }}
        onClick={(e) => { if (disabled || e.target === inputRef.current || e.target.closest('button')) return; inputRef.current?.click(); }}
        className={cn('relative flex cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed px-6 text-center transition-colors',
          compact ? 'py-5' : 'py-10',
          drag ? 'border-primary bg-primary-soft/60' : error ? 'border-danger/50 bg-danger/5' : 'border-line-strong bg-surface-2/60 hover:border-primary/40 hover:bg-primary-soft/25',
          disabled && 'cursor-not-allowed opacity-60')}
      >
        {single && <img src={files[0].url} alt="" className="absolute inset-0 size-full object-cover opacity-20" />}
        <span className={cn('relative mb-3 grid place-items-center rounded-2xl bg-surface ring-1 ring-inset ring-line', compact ? 'size-10' : 'size-12', drag ? 'text-primary' : 'text-muted')}>
          <CloudUp className={compact ? 'size-5' : 'size-6'} />
        </span>
        <p className="relative text-sm font-semibold text-ink">{drag ? 'Lepaskan file di sini' : title}</p>
        {(hint || autoHint) && <p className="relative mt-1 text-[13px] text-muted">{hint || autoHint}</p>}
        <button type="button" disabled={disabled} onClick={() => inputRef.current?.click()}
          className="relative mt-4 inline-flex h-9 cursor-pointer items-center gap-2 rounded-xl bg-surface px-3.5 text-[13px] font-medium text-ink ring-1 ring-inset ring-line hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/45">
          <Icon name="plus" size={15} /> {buttonText}
        </button>
        <input ref={inputRef} id={iid} type="file" accept={accept} multiple={multiple} disabled={disabled} className="sr-only" tabIndex={-1}
          onChange={(e) => { add(e.target.files); e.target.value = ''; }} />
      </div>

      {error && (
        <p role="alert" className="mt-2 flex items-start gap-1.5 text-[13px] leading-snug text-danger">
          <span className="mt-px grid size-4 shrink-0 place-items-center rounded-full bg-danger text-[10px] font-bold text-white">!</span><span>{error}</span>
        </p>
      )}

      {files.length > 0 && (
        <ul className="mt-3 space-y-2" aria-label="File terpilih">
          {files.map((x, i) => {
            const done = x.p >= 100;
            const ext = (x.f.name.split('.').pop() || '').toUpperCase().slice(0, 4);
            return (
              <li key={`${x.f.name}-${x.f.size}-${i}`} className="flex items-center gap-3 rounded-xl bg-surface px-3 py-2.5 ring-1 ring-inset ring-line">
                {x.url
                  ? <img src={x.url} alt="" className="size-10 shrink-0 rounded-lg object-cover" />
                  : <span className={cn('grid size-10 shrink-0 place-items-center rounded-lg text-[10px] font-bold', ext === 'PDF' ? 'bg-danger/10 text-danger' : 'bg-surface-2 text-ink-2')}>{ext || 'FILE'}</span>}
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium text-ink">{x.f.name}</span>
                  {done
                    ? <span className="flex items-center gap-1 text-xs text-success"><Icon name="check" size={12} strokeWidth={2.5} />Terunggah · {formatUkuranFile(x.f.size)}</span>
                    : <span className="mt-1 flex items-center gap-2"><span className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-2"><span className="block h-full rounded-full bg-primary transition-[width] duration-200" style={{ width: `${x.p}%` }} /></span><span className="w-8 text-right text-[11px] tabular-nums text-muted">{Math.round(x.p)}%</span></span>}
                </span>
                <button type="button" onClick={() => remove(i)} disabled={disabled} aria-label={`Hapus ${x.f.name}`}
                  className="grid size-8 shrink-0 cursor-pointer place-items-center rounded-lg text-muted transition-colors hover:bg-danger/10 hover:text-danger">
                  <Icon name="close" size={16} />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
