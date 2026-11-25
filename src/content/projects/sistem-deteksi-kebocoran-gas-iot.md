---
title: "Sistem Deteksi Kebocoran Gas Berbasis IoT & Dashboard Monitoring"
description: "Rancang bangun perangkat deteksi kebocoran gas LPG/metana berbasis mikrokontroler ESP8266, sensor MQ-2, buzzer alarm, dan dashboard monitoring real-time Node-RED."
category: "IoT"
thumbnail: "../../assets/images/projects/iot-gas.svg"
technologies: ["IoT", "ESP8266", "Sensor MQ-2", "Node-RED", "Arduino IDE", "C++", "MQTT"]
liveUrl: "https://example.com/iot-gas-monitoring"
githubUrl: "https://github.com/zahranzillulah/iot-gas-detector"
featured: true
publishDate: 2024-11-20
status: "completed"
order: 3
---

## Ringkasan Proyek

Proyek ini adalah **Sistem Deteksi Kebocoran Gas Berbasis Internet of Things (IoT) dengan Dashboard Monitoring**. Sistem ini dirancang untuk mendeteksi potensi bahaya kebocoran gas (seperti gas LPG, propana, dan asap) secara dini pada area dapur perumahan maupun instalasi industri kecil, memicu sistem peringatan bahaya di lokasi fisik, serta mentransmisikan data konsentrasi gas secara *real-time* ke dashboard visualisasi berbasis **Node-RED**.

## Latar Belakang & Urgensi Keselamatan

Kebocoran gas LPG sering kali tidak disadari oleh penghuni hingga mencapai konsentrasi yang mudah tersulut api, memicu ledakan atau kebakaran yang fatal. Mengandalkan indra penciuman manusia sangat berisiko, terutama saat ruangan kosong atau penghuni sedang tertidur. Oleh karena itu, dibutuhkan sebuah sistem otomasi proteksi dini yang mampu bereaksi dalam hitungan detik dan dapat dipantau dari jarak jauh.

## Arsitektur Hardware & Komponen Elektronika

Sistem perangkat keras dibangun menggunakan integrasi komponen:

1. **Mikrokontroler ESP8266 (NodeMCU)**: Berfungsi sebagai unit pemroses sentral yang membaca data analog tegangan sensor, memproses logika ambang batas (*threshold*), dan mengirimkan paket telemetri melalui jaringan WiFi.
2. **Sensor Gas MQ-2**: Sensor elektrokimia yang memiliki sensitivitas tinggi terhadap gas hidrokarbon (LPG, gas alam, metana) serta asap.
3. **Buzzer Alarm & Indikator LED**:
   - **LED Hijau**: Indikator kondisi ruangan aman (kadar gas di bawah batas aman).
   - **LED Merah & Buzzer Aktif**: Sistem alarm peringatan dini yang menyala dan berbunyi keras secara instan saat konsentrasi gas terdeteksi melampaui batas ambang bahaya (*early warning system*).
4. **Firmware Arduino IDE (C++)**: Diprogram dengan algoritma kalibrasi sensor, filter pembacaan derau (*noise filtering*), dan pengiriman data berkala.

## Dashboard Monitoring Real-Time Node-RED

Untuk memberikan visibilitas yang transparan kepada pengguna:

- **Pengembangan Flow Node-RED**: Menghubungkan jalur komunikasi data dari mikrokontroler menuju server dashboard visualisasi.
- **Tampilan Gauge & Nilai Sensor Dinamis**: Menampilkan indikator angka PPM / nilai sensor gas secara *live* detik demi detik.
- **Riwayat Grafik Konsentrasi Gas**: Memvisualisasikan fluktuasi konsentrasi gas dari waktu ke waktu untuk kebutuhan analisis dan audit keselamatan lingkungan.

## Hasil Pengujian & Performa Sistem

Pengujian dilakukan dengan mengalirkan sampel gas uji pada berbagai jarak dan durasi:
- **Waktu Respon Deteksi**: Sensor dan mikrokontroler mampu mendeteksi kenaikan kadar gas dan mengaktifkan buzzer serta LED alarm dalam waktu kurang dari 2 detik.
- **Keandalan Dashboard**: Dashboard Node-RED berhasil menampilkan pembacaan sensor secara konsisten tanpa kehilangan paket data selama pengujian jaringan lokal.
- **Keselamatan Pengguna**: Memberikan perlindungan dini yang efektif sebelum konsentrasi gas mencapai batas *Lower Explosive Limit (LEL)*.
