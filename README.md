# PinjamRuang
Buka `index.html` di browser. Akun demo: mahasiswa / demo123.
Ini prototipe: data tersimpan di browser masing-masing (localStorage) dan login belum aman.
Agar jadwal dipakai bersama, dibutuhkan server dan database.

## Pembagian
| Dev | Branch | File utama |
|---|---|---|
| A | feature/login | js/login.js |
| B | feature/booking | js/booking.js |
| C | feature/schedule-validation | js/schedule-validation.js |
| D | feature/notification | js/notification.js |

## Workflow Git
1. Planning: buat satu Issue di GitHub untuk tiap tugas.
2. Satu orang membuat repo dan push kerangka awal ke `main`:
   `index.html`, `css/style.css`, `js/app.js`, `README.md`
   (file JS fitur belum ada; error "file not found" di console wajar pada tahap ini).

       git init
       git add index.html css js/app.js README.md
       git commit -m "chore: kerangka awal proyek"
       git branch -M main
       git remote add origin https://github.com/USERNAME/pinjamruang.git
       git push -u origin main

3. Tiap Dev clone repo, lalu (contoh Dev A):

       git clone https://github.com/USERNAME/pinjamruang.git
       cd pinjamruang
       git checkout -b feature/login
       # salin js/login.js ke folder js
       git add js/login.js
       git commit -m "feat: tambah fitur login"
       git push -u origin feature/login

4. Buka Pull Request ke `main`. Tulis `Closes #1` (sesuai nomor Issue).
5. Code Review: minimal satu teman memberi persetujuan.
6. Merge. Urutan disarankan: notification, schedule-validation, booking, login
   (karena ada fungsi yang saling dipakai; aplikasi baru utuh setelah semua di-merge).
7. Integration & Testing:

       git checkout main
       git pull

## Skenario uji
- [ ] Password salah ditolak, akun demo bisa masuk
- [ ] Peminjaman valid muncul di daftar
- [ ] Ruangan sama dengan jam beririsan ditolak
- [ ] Jam berurutan (09-10 lalu 10-11) diterima
- [ ] Jam selesai sebelum jam mulai ditolak
- [ ] Notifikasi muncul saat booking dan pembatalan
