# Pomodoro + Todo Kilat

Aplikasi web sederhana yang menggabungkan timer Pomodoro dengan daftar tugas (todo list), dibuat dengan HTML, CSS, dan JavaScript murni (tanpa framework).

## Fitur

- Timer dengan tiga mode: Fokus (25 menit), Istirahat Pendek (5 menit), Istirahat Panjang (15 menit)
- Notifikasi suara saat sesi selesai
- Hitungan sesi fokus yang selesai hari ini (tersimpan di `localStorage`)
- Daftar tugas: tambah, tandai selesai, dan hapus tugas (tersimpan di `localStorage`)

## Cara Menjalankan

Karena tidak ada proses build, cukup buka `index.html` langsung di browser, atau jalankan server statis lokal, misalnya:

```bash
python3 -m http.server 8734 --directory pomodoro-todo
```

Lalu buka `http://localhost:8734` di browser.

## Struktur File

- `index.html` — struktur halaman
- `style.css` — tampilan dan tema
- `app.js` — logika timer dan todo list
