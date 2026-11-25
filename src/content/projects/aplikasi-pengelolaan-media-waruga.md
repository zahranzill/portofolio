---
title: "WARUGA — Aplikasi Pengelolaan Media Berbasis Web"
description: "Sistem informasi pengelolaan media dan kemitraan pers berbasis web menggunakan Laravel di Divisi Informasi Komunikasi Publik (IKP) Diskominfo Kabupaten Garut."
category: "Web App"
thumbnail: "../../assets/images/projects/waruga-media.svg"
technologies: ["Laravel", "PHP", "MySQL", "Tailwind CSS", "GitLab", "Black Box Testing"]
liveUrl: "https://garutkab.go.id"
githubUrl: "https://gitlab.com/zahranzillulah/waruga-diskominfo"
featured: true
publishDate: 2025-06-01
status: "completed"
order: 1
---

## Ringkasan Proyek

**WARUGA** adalah sistem informasi berbasis web yang dikembangkan untuk **Dinas Komunikasi dan Informatika (Diskominfo) Kabupaten Garut**, khususnya di bawah naungan **Divisi Informasi Komunikasi Publik (IKP)** pada tahun 2025. Aplikasi ini dirancang untuk memfasilitasi kerja sama kemitraan dengan mitra media, mendukung penyebaran publikasi berita dinas, mendata wartawan secara terverifikasi, serta mendigitalisasi proses kearsipan dokumen kerja sama media secara terpusat.

## Latar Belakang & Kebutuhan Instansi

Sebagai instansi yang bertanggung jawab atas keterbukaan informasi publik dan hubungan pers di Kabupaten Garut, Divisi IKP mengelola kemitraan dengan puluhan organisasi media dan ratusan jurnalis. Sebelumnya, pendataan media, monitoring tayangan berita, dan pengarsipan bukti kerja sama masih menghadapi kendala administratif manual, seperti risiko tercecernya dokumen fisik dan kesulitan pencarian histori arsip.

Oleh karena itu, diperlukan aplikasi pengelolaan media modern berbasis web yang terstruktur, aman, dan mudah diakses oleh pihak internal dinas maupun perwakilan media mitra.

## Kontribusi & Fitur Utama

Dalam proyek pengembangan aplikasi ini, kontribusi utama yang dilaksanakan meliputi:

1. **Pengembangan Berbasis Framework Laravel**: Membangun arsitektur backend dan routing yang modular, menerapkan pola MVC (*Model-View-Controller*), dan memastikan kebersihan kode serta skalabilitas aplikasi.
2. **Manajemen Konten Publikasi Berita**: Menyediakan fitur CRUD (*Create, Read, Update, Delete*) rilis berita dinas secara berkala guna mendukung keterbukaan informasi publik yang aktual.
3. **Pengelolaan Data Media & Wartawan**: Mengembangkan sistem verifikasi database mitra media, biodata wartawan terdaftar, kontak korespondensi, dan riwayat kerja sama kemitraan.
4. **Fitur Pengarsipan Digital Terpusat**: Membangun modul *digital archiving* untuk penyimpanan dokumen kerja sama, surat tugas, kliping berita, dan tanda bukti tayang sehingga pencarian dokumen arsip dapat dilakukan secara instan.
5. **Antarmuka Pengguna Responsif**: Merancang antarmuka aplikasi yang sederhana, bersih, dan intuitif agar nyaman digunakan baik dari komputer kantor maupun perangkat seluler.
6. **Pengujian Fungsionalitas Aplikasi**: Melakukan serangkaian pengujian perangkat lunak menggunakan metode **Black Box Testing** untuk memastikan seluruh alur validasi input, autentikasi peran (*role-based access*), dan manajemen data berjalan bebas dari celah kesalahan fungsional.

## Metodologi Pengujian: Black Box Testing

Pengujian aplikasi dilakukan dengan berfokus pada fungsionalitas antarmuka dan respon sistem tanpa melihat struktur internal kode program (*behavioral testing*):

- **Pengujian Autentikasi & Otorisasi**: Memvalidasi hak akses admin dinas dan pengguna media.
- **Pengujian Validasi Form**: Memastikan dokumen yang diunggah memenuhi kriteria format, batas ukuran file, dan data wajib terisi.
- **Pengujian Pencarian & Filter Arsip**: Memverifikasi kecepatan respon kueri database MySQL saat melakukan filter berita berdasarkan tanggal dan nama media.

## Hasil & Dampak Implementasi

- Mempercepat proses verifikasi data wartawan dan penerbitan bukti kerja sama dinas.
- Mengurangi ketergantungan dokumen kertas (*paperless transition*) dengan sistem pengarsipan digital terintegrasi.
- Menyediakan dashboard pemantauan publikasi berita yang terstruktur dan siap diaudit.
