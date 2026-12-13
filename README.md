# Aplikasi Kasir — Fondasi Awal

Aplikasi awal berbasis HTML, CSS, JavaScript modular, Firebase Authentication, dan Realtime Database.

## Isi tahap pertama
- Login/logout Firebase Authentication (email dan password).
- Pengenalan Admin/Petugas berdasarkan UID.
- Kerangka dashboard.
- Helper database yang membatasi pemilihan node ke SI_A sampai SI_Z.
- Pembatasan UI berdasarkan peran. Keamanan sebenarnya tetap wajib ditegakkan oleh Firebase Rules.

## Menjalankan secara lokal
Jangan membuka `index.html` langsung melalui `file://`. Jalankan melalui server lokal, misalnya ekstensi Live Server di VS Code.

## Deploy ke GitHub Pages
1. Buat repository GitHub baru.
2. Unggah seluruh isi folder ini ke root repository.
3. Buka Settings → Pages.
4. Pilih Deploy from a branch, pilih `main` dan folder `/ (root)`.
5. Buka alamat GitHub Pages setelah proses deploy selesai.

## Pengaturan Firebase yang perlu diperiksa
- Authentication → Sign-in method → Email/Password harus aktif.
- Pastikan akun Admin dan Petugas memang ada pada proyek `cilok-d6474`.
- Pastikan UID kedua akun cocok dengan nilai di `js/access.js`.
- Realtime Database Rules harus dipasang pada database yang benar.
- Tambahkan domain GitHub Pages ke Authentication → Settings → Authorized domains jika belum tercantum.

## Catatan keamanan
- Firebase Web API key dan konfigurasi web bukan pengganti keamanan. Jangan pernah menaruh Firebase Admin SDK private key atau service-account key di frontend/GitHub.
- Rules menentukan akses database sebenarnya. Helper JavaScript hanya membantu aplikasi menampilkan dan mengarahkan fitur dengan benar.
- Versi ini belum menulis data operasional secara otomatis dan belum menyediakan validasi skema, transaksi atomik, audit log tepercaya, atau backup otomatis.
- Sebelum dipakai untuk transaksi sungguhan, uji akses Admin/Petugas dan buat backup database.
