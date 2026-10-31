# X-banner Gelar Karya

X-banner 60 x 160 cm yang menonjolkan portal orang tua: nilai, kehadiran, dan rapor anak.

- `banner.html` — desain banner, 1 px = 1 mm
- `attendance.html` — layar Kehadiran anak di HP kiri
- `grades.png` — screenshot asli halaman Nilai anak (akun `10001`, data seed)
- `mockup.html` — banner berdiri di X-stand

File cetak (PDF, JPG) dan mockup ada di Release `xbanner-v1`. Render ulang ke `out/`:

```bash
PW=$(ls -d ~/.nvm/versions/node/*/lib/node_modules/@playwright/mcp/node_modules/playwright-core | head -1) node docs/xbanner/render.cjs
```
