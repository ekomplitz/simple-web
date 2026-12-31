# ekomplitz — Personal Website

Website personal satu halaman menggunakan HTML, CSS, dan JavaScript murni.

## Cara menjalankan
1. Extract folder project.
2. Buka folder `eternyx-website` di Visual Studio Code.
3. Pasang extension **Live Server**.
4. Klik kanan `index.html` → **Open with Live Server**.

Tidak perlu XAMPP, PHP, MySQL, Composer, atau Node.js.

## Yang perlu lu ganti sebelum publish
- `assets/profile.jpg`: masukkan foto profil lu (nama file harus persis `profile.jpg`).
- Buka `index.html`, cari `href="#"` pada masing-masing kartu sosial, lalu ganti dengan URL akun asli:
  - Instagram
  - X
  - YouTube
  - Facebook
  - Steam

Contoh: `href="https://www.instagram.com/username/"`

## Publish lewat browser GitHub
1. Login ke https://github.com
2. Klik tombol **+** → **New repository**.
3. Buat repository bernama `eternyx.github.io` (ganti `eternyx` dengan username GitHub lu).
4. Pilih **Public**, lalu buat repository.
5. Di halaman repository, pilih **Add file** → **Upload files**.
6. Upload semua isi folder project ini (index.html, css, js, assets, README.md). Pastikan `index.html` ada di root repository, bukan di dalam folder tambahan.
7. Klik **Commit changes**.
8. Buka **Settings** → **Pages**.
9. Pada bagian Build and deployment, pilih **Deploy from a branch**, branch `main`, folder `/(root)`, lalu Save.
10. Tunggu proses deploy. Website akan tersedia di `https://USERNAME.github.io`.

Catatan: nama repository `USERNAME.github.io` membuat alamat website menjadi root domain GitHub Pages. Repository public dapat dilihat orang lain.


## Identitas dan tautan yang sudah dipasang
Brand website: **ekomplitz**. ETERNYX tetap menjadi nama in-game.

- Instagram: https://www.instagram.com/ekomplitz/
- X: https://x.com/FXELVNZY
- YouTube: https://www.youtube.com/@ZenithRayChannel
- TikTok: https://www.tiktok.com/@ekomplitz
- Steam: https://steamcommunity.com/id/ekomplitz/
