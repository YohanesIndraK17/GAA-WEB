# Publish Perubahan Admin ke Semua Pengunjung

Perubahan dari dashboard admin (teks, gambar, galeri) secara default hanya tersimpan
di browser admin (localStorage), jadi pengunjung lain tidak melihatnya. Untuk
menampilkannya ke semua orang, "publish" lewat file `published.json`.

## Langkah

1. Buka website, klik logo GAA 3x, login admin.
2. Edit konten/gambar sesuai keinginan, lalu klik **Simpan & Terapkan**.
3. Klik **Export** di dashboard. Akan ter-download file `gaa-website-backup.json`.
4. Simpan file itu di root project dengan nama `published.json`.
5. Regenerate halaman statis:

   ```powershell
   php index.php | Set-Content -Encoding UTF8 index.html
   ```

6. Commit dan push `published.json` + `index.html`:

   ```bash
   git add published.json index.html
   git commit -m "Publish konten admin"
   git push
   ```

Setelah deploy, semua pengunjung melihat konten/gambar yang di-publish.

## Catatan

- Konten yang di-publish menjadi versi dasar website. Perubahan admin di browser
  tertentu tetap menimpa versi published hanya di browser itu (draft lokal).
- Tombol **Reset Awal** di dashboard menghapus draft lokal dan kembali ke versi
  published (atau konten bawaan jika belum ada yang di-publish).
- File backup lama (format flat / v2) tetap bisa di-import, dan bisa juga dipakai
  sebagai `published.json` (konten teks + gambar lama akan dimigrasikan).
- Ukuran `published.json` membesar jika berisi gambar hasil upload (data URL),
  karena gambar ikut tersimpan di dalamnya.
