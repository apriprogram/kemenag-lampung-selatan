# Design — Website Sekretariat DPRD Provinsi Lampung

Gaya visual mengikuti **Arival Studio** (netral, garis tipis, radius besar, tombol pil, Bricolage Grotesque).
Warna mengikuti **identitas DPRD Lampung**: marun latar logo (#830302) + emas. Logo: `public/brand/logo-dprd-256.png` (PNG, bukan SVG — permintaan pemilik).
Layout **full-width** (padding samping 16/24/40/64px), animasi muncul saat discroll (`data-reveal`, `data-stagger`) di `components/Motion.jsx`.
Tata letak mengikuti **situs lama** (topbar → header + cari → menu gelap → slider → berita + sidebar → video → galeri → footer)
supaya pengguna lama tetap merasa familiar.

## Token (sumber tunggal: `src/index.css`)

| Peran | Terang | Gelap |
|---|---|---|
| `bg` | #FAFAF9 | #0B0B0C |
| `surface` / `surface-2` / `surface-3` | #FFF / #F4F3F1 / #ECEAE6 | #141416 / #1B1B1E / #232327 |
| `ink` / `ink-2` / `muted` | #141414 / #2E2E2E / #66625D | #F4F4F5 / #D4D4D8 / #A1A1AA |
| `primary` (marun latar logo) | #830302 | #F0675F |
| `accent` (emas padi/kapas logo) | #E0A800 | #FCC302 |
| `nav` / `nav-deep` (menu, hero, footer) | #830302 / #4A0101 | #3A0201 / #1C0100 |

- Radius: kartu `--radius-card` 24px, ubin/gambar `--radius-tile` 16px, tombol `rounded-full`.
- Garis: `border-line` (8%) dan `border-line-strong` (14%); bayangan hanya saat hover.
- Font: Bricolage Grotesque; judul `font-semibold tracking-tight`, angka statistik `font-medium`.
- Skala font HP mengecil otomatis di bawah 640px (`--fs-*`); input tetap 16px agar iOS tidak zoom.

## Komponen (`src/components`)

- `Header`: topbar layanan, identitas + cari + mode gelap, menu lengket gelap dengan mega menu, drawer HP.
- `ui.jsx`: `PageHero` (remah roti), `NewsCard` (grid/row), `Widget` + `Sidebar` (Headline, Agenda, Dokumen, Statistik),
  `Pagination`, `EmptyState`, `VideoCard` + `VideoModal`, `Lightbox`.
- Nada bahasa: formal instansi ("Anda"), kalimat pendek.

## Aturan

- Rute sama dengan situs lama (`/pages/:slug`, `/detail-post/:slug`, `/download/:kategori`, dll.).
- Link relatif rusak di menu lama dibetulkan oleh `normalizeHref()`.
- Data berasal dari `scripts/scrape.py` → `src/data/site.json`; gambar di `public/images/uploads` (WebP ≤1600px).
