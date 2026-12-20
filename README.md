# Zidane Ramadhan – Portfolio (Astro + Tailwind CSS v4)

Website 100% statis. Semua konten ada di `src/data/portfolio.js`.

## Menjalankan
```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output ke ./dist
npm run preview
```

## Aset yang perlu Anda siapkan
- `public/images/zidane-hero.jpg`  → sudah terisi (foto berjas gelap, dari DSC02938.JPG)
- `public/images/zidane-formal.jpg` → TAMBAHKAN foto formal berjas biru (rasio ± 4:5). Selama belum ada, bagian About menampilkan inisial "ZR".
- `public/cv-zidane-ramadhan.pdf`  → sudah terisi (CV Anda)

## Deploy
- **Vercel**: import repo, framework Astro terdeteksi otomatis.
- **GitHub Pages**: di `astro.config.mjs` isi `site: 'https://USERNAME.github.io'` dan `base: '/NAMA-REPO'`, lalu deploy folder `dist` (GitHub Actions: `withastro/action`).
