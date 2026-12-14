# Portfolio Template v2 (HTML + CSS + JS)

Struktur
- index.html        kerangka halaman
- css/style.css     semua gaya & efek (warna di :root)
- js/data.js        SEMUA konten: pengalaman, teknologi, proyek, sertifikat, terjemahan ID/EN
- js/main.js        render, filter, efek scroll, ganti bahasa, form
- css/theme.css     mode dark/light, sistem halaman, tampilan Home (warna di :root dan [data-theme=light])
- assets/img/       taruh gambar: profile.png (PNG tanpa background, sangat disarankan; profile.jpg juga bisa), edu-1.jpg, edu-2.jpg (opsional)

Gambar proyek/sertifikat: isi field `img` di js/data.js (mis. "assets/img/gashub.png").
Jika kosong atau file tidak ada, otomatis dipakai gambar placeholder.

Ikon teknologi & sosial dimuat dari cdn.simpleicons.org dan bendera dari flagcdn.com (perlu internet).

Jalankan: klik index.html, atau `python -m http.server 5500` lalu buka http://localhost:5500

Identitas Home (nama, peran, lokasi, email) diubah di `profile` pada js/data.js.
Navigasi per halaman memakai hash: #home #about #projects #certs #contact.
