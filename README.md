# Website Sekretariat DPRD Provinsi Lampung (redesain)

Redesain modern situs https://setwan-dprd.lampungprov.go.id dengan React 19, Vite, dan Tailwind CSS v4.
Isi (menu, halaman, berita, dokumen, galeri, video) diambil dari situs asli.

## Menjalankan

```powershell
npm install
npm run dev        # http://localhost:5180
npm run build      # hasil di dist/
```

## Memperbarui data dari situs asli

```powershell
python scripts/scrape.py 10   # 10 = jumlah halaman daftar berita yang diambil
```

Butuh Python dengan `beautifulsoup4` dan `pillow`, serta `curl`. Hasilnya `src/data/site.json` dan gambar di
`public/images/uploads/` (otomatis dikompres ke WebP).

## Struktur

- `src/components/` — Header (menu bertingkat), Footer, komponen UI bersama
- `src/pages/` — Beranda dan semua halaman isi
- `src/data/` — data hasil scraping + halaman legal (draf)
- `design.md` — token dan aturan desain
