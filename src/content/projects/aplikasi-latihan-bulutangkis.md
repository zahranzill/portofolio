---
title: "Aplikasi Latihan Mandiri Bulutangkis Berbasis Web"
description: "Rancang bangun aplikasi web latihan mandiri sebagai media pendukung pembinaan atlet bulutangkis dengan pelacakan progres, program latihan, notifikasi, dan evaluasi SUS."
category: "Web App"
thumbnail: "../../assets/images/projects/badminton-app.svg"
technologies: ["PHP", "Laravel", "MySQL", "JavaScript", "Black Box Testing", "System Usability Scale (SUS)"]
liveUrl: "https://example.com/badminton-app"
githubUrl: "https://github.com/zahranzillulah/badminton-training-app"
featured: true
publishDate: 2025-01-15
status: "completed"
order: 2
---

## Ringkasan Proyek

Proyek akademik ini berfokus pada **Rancang Bangun Aplikasi Latihan Mandiri Bulutangkis Berbasis Web sebagai Media Pendukung Pembinaan Atlet**. Aplikasi ini lahir dari kebutuhan mendasar pelatih dan atlet bulutangkis untuk memiliki media pembinaan terstruktur di luar jam latihan lapangan tatap muka, sehingga atlet dapat memantau porsi latihan fisik, penguasaan teknik dasar, dan target kebugaran secara mandiri.

## Latar Belakang & Rumusan Masalah

Dalam pembinaan olahraga prestasi bulutangkis, konsistensi latihan mandiri di rumah atau mess merupakan faktor krusial. Namun, pemantauan latihan mandiri sering kali terhambat karena ketiadaan media pencatatan resmi. Atlet kesulitan mengingat modul latihan yang harus diselesaikan, sementara pelatih tidak memiliki data faktual untuk mengevaluasi kepatuhan atlet dalam menjalankan instruksi program harian.

## Solusi & Arsitektur Sistem

Aplikasi ini dibangun menggunakan arsitektur web berbasis **PHP & Framework Laravel** dengan basis data relasional **MySQL**. Sistem menghubungkan peran atlet dan pelatih dalam satu platform terpadu.

### Fitur-Fitur Utama

1. **Pengelolaan Data Atlet & Materi Latihan**: Pelatih dapat mengunggah silabus materi latihan, video panduan teknik pukulan (*smash, dropshot, netting, footwork*), dan target repetisi latihan fisik.
2. **Program Latihan & Akses Mandiri**: Atlet dapat mengakses jadwal latihan personal yang disesuaikan dengan kebutuhan kategori usia dan spesialisasi bermain (tunggal/ganda).
3. **Pencatatan Progres & Monitoring Latihan**: Fitur input capaian harian di mana atlet mencatat sesi yang telah diselesaikan, durasi, dan catatan kondisi fisik. Pelatih dapat langsung memantau grafik progres secara berkala.
4. **Fitur Notifikasi Aktivitas Pengguna**: Pengingat otomatis untuk memberitahukan jadwal latihan yang belum diselesaikan atau instruksi terbaru dari tim pelatih.
5. **Antarmuka Pengguna Interaktif**: Desain antarmuka yang bersih dan ramah gawai, memudahkan atlet mengoperasikan sistem di sela-sela aktivitas lapangan.

## Pengujian Kualitas: Black Box Testing & SUS

Aplikasi ini telah melalui dua tahapan evaluasi ketat:

### 1. Black Box Testing
Pengujian fungsionalitas sistem secara menyeluruh untuk memastikan alur kerja sistem berjalan sesuai spesifikasi:
- Validasi input form pencatatan progres atlet.
- Keandalan hak akses antara akun pelatih dan akun atlet.
- Integritas data saat pembaruan status program latihan.

### 2. System Usability Scale (SUS)
Pengujian aspek kebergunaan (*usability*) yang melibatkan responden pengguna akhir (atlet dan pelatih) dengan kuesioner terstandarisasi SUS 10 butir pertanyaan. Hasil skor SUS membuktikan bahwa sistem memiliki tingkat akseptabilitas dan kemudahan pengoperasian yang sangat baik (*Acceptable / Good Usability*).

## Hasil & Kesimpulan

Aplikasi ini berhasil menjadi media pendukung pembinaan atlet yang efektif, mempermudah pelatih dalam mendistribusikan materi teknik, serta meningkatkan disiplin atlet dalam menjalankan porsi latihan mandiri secara terukur.
