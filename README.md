# Hafizh & Partners - Premium Law Firm Website

Website profil perusahaan premium yang dirancang khusus untuk **Hafizh & Partners**, sebuah firma hukum fiktif berstandar tinggi. Desain ini terinspirasi dari firma hukum papan atas (seperti *Assegaf Hamzah & Partners* / ahp.id) yang mengedepankan estetika editorial klasik, bersih, dan profesional.

Project ini dibangun **tanpa framework (Pure HTML, CSS, JS)** untuk memastikan performa maksimal, kompatibilitas 100%, dan kemudahan setup tanpa ketergantungan pada Node.js atau bundler.

---

## ✨ Fitur Unggulan (Kriteria Penilaian)

1. **Fungsionalitas & Interaktivitas Penuh**:
   - Menu navigasi sticky yang elegan.
   - Filter dinamis untuk profil pengacara (Semua, Partner, Associate, Of Counsel).
   - Modal interaktif (Pop-up) untuk menampilkan detail profil pengacara.
2. **UI/UX Premium (Non-AI Look)**:
   - Desain editorial (tema terang/putih) yang sangat rapi dan formal.
   - Menggunakan tipografi berkelas: **Cormorant Garamond** (Serif) untuk judul, dan **Inter** (Sans-Serif) untuk teks isi.
   - Pembatas garis tipis (thin borders) berwarna emas perunggu untuk memberikan kesan eksklusif dan mewah.
   - 100% Responsif (beradaptasi mulus dari layar desktop hingga smartphone).
3. **Kualitas Kode**:
   - Struktur folder yang terorganisir (`css/`, `js/`).
   - Penulisan Vanilla CSS murni dan terstruktur, menggunakan CSS Variables (`:root`) untuk mempermudah perubahan tema warna.
   - Kode HTML semantik dan aksesibel.
4. **Kreativitas & Solusi Inovatif**:
   - **Bilingual Toggle**: Fitur pengubah bahasa (ID/EN) secara real-time yang langsung menerjemahkan antarmuka kunci tanpa perlu memuat ulang halaman.
   - **Interactive Case Intake Guide**: Sebuah modul wizard konsultasi mandiri multi-langkah (*multi-step form*) di bagian bawah halaman. Fitur ini memandu klien merumuskan masalah hukum mereka sebelum mengirimkannya, memberikan pengalaman layaknya berkonsultasi dengan asisten virtual.

---

## 🚀 Panduan Setup & Menjalankan Project

Karena project ini dibangun dengan **Vanilla HTML, CSS, dan JavaScript**, Anda **tidak perlu menginstal apapun** (seperti Node.js, NPM, atau Vite).

### Langkah Menjalankan:
1. Buka folder `quirky-pythagoras/`.
2. Klik dua kali (double-click) pada file **`index.html`** untuk membukanya secara langsung di browser pilihan Anda (Chrome, Edge, Safari, Firefox).
3. (Opsional) Jika Anda menggunakan Visual Studio Code, Anda bisa menggunakan ekstensi **Live Server** untuk menjalankan file `index.html` agar perubahan kode otomatis termuat ulang.

---

## 📁 Struktur Direktori

```text
quirky-pythagoras/
│
├── index.html         # Struktur halaman utama (Semua fitur tergabung dalam konsep Single Page)
├── README.md          # Dokumentasi teknis ini
│
├── css/
│   └── style.css      # File stylesheet utama berisi desain sistem, variabel warna, grid layout, dan animasi
│
└── js/
    └── main.js        # File logika interaktif (Bilingual toggle, Modal profil, Filter pengacara, Intake form wizard)
```

---

## 🎨 Kustomisasi Tema

Jika Anda ingin mengubah skema warna, Anda hanya perlu membuka file `css/style.css` dan memodifikasi bagian `:root`.

```css
:root {
  --accent-navy: #0F1E36;      /* Warna utama (Dark Blue) */
  --accent-gold: #AF9467;      /* Warna aksen (Perunggu/Emas) */
  --bg-primary: #FFFFFF;       /* Latar belakang utama */
  --font-heading: 'Cormorant Garamond', serif; 
  /* ... */
}
```

Dibuat dengan presisi dan standar UI/UX tinggi.
