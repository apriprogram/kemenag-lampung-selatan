import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import Icon from '../components/Icon';
import { cn } from './ui';

/** Modal rapi: header tetap, isi bergulir, footer tetap. size: sm | md | lg | xl */
export default function Modal({ title, subtitle, icon, onClose, footer, size = 'lg', children }) {
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose();
    addEventListener('keydown', k);
    const o = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { removeEventListener('keydown', k); document.body.style.overflow = o; };
  }, [onClose]);
  const w = { sm: 'max-w-md', md: 'max-w-xl', lg: 'max-w-3xl', xl: 'max-w-5xl' }[size];
  return createPortal(
    <div className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-label={title}>
      <div className="absolute inset-0 animate-[fadeIn_.2s_ease] bg-ink/45" onClick={onClose} />
      <div className={cn('pop-in relative flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-[20px] bg-surface shadow-[0_24px_60px_-16px_rgba(20,20,20,.4)] sm:rounded-[20px]', w)}>
        <header className="flex shrink-0 items-center gap-3 border-b border-line px-5 py-4 sm:px-6">
          {icon && <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary"><Icon name={icon} size={20} strokeWidth={1.8} /></span>}
          <div className="min-w-0 flex-1">
            <h2 className="truncate text-[16px] font-semibold text-ink sm:text-[17px]">{title}</h2>
            {subtitle && <p className="mt-0.5 text-[13px] text-muted">{subtitle}</p>}
          </div>
          <button type="button" onClick={onClose} aria-label="Tutup" className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-xl text-muted transition-colors hover:bg-surface-2 hover:text-ink"><Icon name="close" size={18} /></button>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-6">{children}</div>
        {footer && <footer className="flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-line bg-surface-2/60 px-5 py-3.5 sm:px-6">{footer}</footer>}
      </div>
    </div>,
    document.body,
  );
}
