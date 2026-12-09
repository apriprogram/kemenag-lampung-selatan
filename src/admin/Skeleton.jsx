import { useEffect, useState } from 'react';
import { cn } from './ui';

export const Bone = ({ className }) => <span className={cn('skel block rounded-lg', className)} />;

/** Kerangka halaman generik: judul, kartu statistik, dan tabel. */
export function PageSkeleton() {
  return (
    <div aria-busy="true" aria-label="Memuat halaman" className="animate-[fadeIn_.2s_ease]">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-3"><Bone className="h-8 w-56" /><Bone className="h-4 w-80 max-w-[70vw]" /></div>
        <Bone className="h-10 w-36 rounded-xl" />
      </div>
      <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="space-y-3 rounded-[20px] p-5 ring-1 ring-inset ring-line">
            <div className="flex items-center gap-3"><Bone className="size-9 rounded-xl" /><Bone className="h-4 w-24" /></div>
            <Bone className="h-7 w-28" /><Bone className="h-3 w-full" />
          </div>
        ))}
      </div>
      <div className="rounded-[20px] ring-1 ring-inset ring-line">
        <div className="flex items-center justify-between gap-3 border-b border-line p-4"><Bone className="h-9 w-64 rounded-xl" /><Bone className="h-9 w-56 rounded-xl" /></div>
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="flex items-center gap-4 border-b border-line px-4 py-4 last:border-0">
            <Bone className="size-11 shrink-0 rounded-lg" />
            <div className="flex-1 space-y-2"><Bone className="h-4 w-3/4" /><Bone className="h-3 w-1/3" /></div>
            <Bone className="hidden h-4 w-24 md:block" /><Bone className="hidden h-6 w-16 rounded-full sm:block" />
          </div>
        ))}
      </div>
    </div>
  );
}

/** Tiap pindah halaman: tampilkan kerangka sebentar (simulasi muat data), lalu konten masuk beranimasi. */
export function PageTransition({ children, delay = 450 }) {
  const [ready, setReady] = useState(false);
  useEffect(() => { const t = setTimeout(() => setReady(true), delay); return () => clearTimeout(t); }, [delay]);
  return ready ? <div className="admin-page-in">{children}</div> : <PageSkeleton />;
}
