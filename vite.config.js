import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// GH_PAGES_BASE diisi saat build untuk GitHub Pages (mis. "/dprd-lampung/").
// Build biasa (Hostinger / domain sendiri) tetap memakai "/".
const base = process.env.GH_PAGES_BASE || '/';

// Data & komponen memakai path absolut ("/images/...", "/brand/...").
// Saat situs berjalan di sub-folder, tambahkan prefix base ke path tersebut.
function prefixPublicPaths() {
  return {
    name: 'prefix-public-paths',
    enforce: 'pre',
    transform(code, id) {
      if (base === '/' || !/\/src\/.*\.(jsx?|json)$/.test(id.replace(/\\/g, '/'))) return null;
      return code.replace(/(["'`(])\/(images|brand)\//g, `$1${base}$2/`);
    },
  };
}

export default defineConfig({
  base,
  plugins: [prefixPublicPaths(), react(), tailwindcss()],
  server: { port: 5180 },
});
