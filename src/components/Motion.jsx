import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';

/**
 * Mengaktifkan animasi `[data-reveal]` di seluruh halaman.
 * Anak dari `[data-stagger]` otomatis mendapat jeda bertahap (--d).
 */
/* Setelah animasi muncul selesai, lepas atribut reveal agar transisi hover milik elemen
   (warna outline, zoom, dll.) tidak ikut tertunda oleh delay/durasi animasi scroll. */
function reveal(el) {
  el.classList.add('is-in');
  const delay = parseFloat(getComputedStyle(el).getPropertyValue('--d')) || 0;
  setTimeout(() => {
    el.removeAttribute('data-reveal');
    el.classList.remove('is-in');
  }, delay + 1000);
}

export function useRevealAll(key) {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            reveal(e.target);
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    const scan = () => {
      document.querySelectorAll('[data-stagger]').forEach((parent) => {
        const step = Number(parent.dataset.stagger) || 80;
        [...parent.children].forEach((child, i) => {
          if (!child.hasAttribute('data-reveal') && !child.dataset.revealed) { child.setAttribute('data-reveal', ''); child.dataset.revealed = '1'; }
          child.style.setProperty('--d', `${Math.min(i, 10) * step}ms`);
        });
      });
      document.querySelectorAll('[data-reveal]:not(.is-in)').forEach((el) => {
        // Elemen yang sudah terlihat saat halaman dimuat langsung ditampilkan.
        const r = el.getBoundingClientRect();
        if (r.top < innerHeight * 0.92 && r.bottom > 0) requestAnimationFrame(() => reveal(el));
        else io.observe(el);
      });
    };
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.getElementById('konten') || document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [key]);
}

/**
 * Scroll halus untuk roda mouse/touchpad di desktop (inersia ringan).
 * HP/sentuh tetap scroll bawaan. Nonaktif bila pengguna memilih kurangi gerak,
 * jeda animasi (widget aksesibilitas), menekan Ctrl (zoom), atau sedang di dalam
 * area yang bisa di-scroll sendiri (modal, laci menu, dropdown).
 */
function useSmoothWheel() {
  useEffect(() => {
    if (matchMedia('(pointer: coarse)').matches) return undefined;
    let target = scrollY, current = scrollY, raf = 0;
    const off = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('a11y-pause-motion');
    const innerScrollable = (el) => {
      for (; el && el !== document.body; el = el.parentElement) {
        const s = getComputedStyle(el);
        if (/(auto|scroll)/.test(s.overflowY) && el.scrollHeight > el.clientHeight) return true;
      }
      return false;
    };
    const max = () => document.documentElement.scrollHeight - innerHeight;
    const loop = () => {
      current += (target - current) * 0.12;
      if (Math.abs(target - current) < 0.5) current = target;
      window.scrollTo({ top: current, behavior: 'instant' });
      raf = current === target ? 0 : requestAnimationFrame(loop);
    };
    const onWheel = (e) => {
      if (e.ctrlKey || e.defaultPrevented || off() || innerScrollable(e.target) || document.body.style.overflow === 'hidden') return;
      e.preventDefault();
      if (!raf) target = current = scrollY;
      const dy = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaMode === 2 ? e.deltaY * innerHeight : e.deltaY;
      target = Math.max(0, Math.min(max(), target + dy));
      if (!raf) raf = requestAnimationFrame(loop);
    };
    // Scroll dari sumber lain (keyboard, tautan, tombol ke atas) menyinkronkan posisi.
    const onScroll = () => { if (!raf) target = current = scrollY; };
    addEventListener('wheel', onWheel, { passive: false });
    addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('wheel', onWheel);
      removeEventListener('scroll', onScroll);
    };
  }, []);
}

/** Garis progres baca di atas layar + tombol kembali ke atas. */
export function ScrollChrome() {
  useSmoothWheel();
  const bar = useRef(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - innerHeight;
        const p = max > 0 ? scrollY / max : 0;
        if (bar.current) bar.current.style.transform = `scaleX(${p})`;
        setShow(scrollY > 700);
      });
    };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => removeEventListener('scroll', onScroll);
  }, []);
  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px]">
        <div ref={bar} className="h-full origin-left bg-gradient-to-r from-accent via-brand-bright to-accent" style={{ transform: 'scaleX(0)' }} />
      </div>
      <button
        type="button"
        aria-label="Kembali ke atas"
        onClick={() => scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-40 grid size-12 place-items-center rounded-full bg-primary text-on-primary transition-all duration-500 hover:-translate-y-1 hover:bg-primary-ink ${
          show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
        }`}
      >
        <Icon name="chevronDown" size={20} className="rotate-180" />
      </button>
    </>
  );
}

/** Angka yang menghitung naik saat terlihat. */
export function CountUp({ value, duration = 1600 }) {
  const ref = useRef(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t) => {
        const k = Math.min(1, (t - start) / duration);
        setN(Math.round(value * (1 - (1 - k) ** 3)));
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [value, duration]);
  return <span ref={ref}>{n.toLocaleString('id-ID')}</span>;
}
