# 🧥 HOODIE — Streetwear & Editorial Fashion

Aplikasi web e-commerce *lookbook* bertema **high-fashion minimalist & brutalist streetwear**. Dirancang dengan estetika visual editorial modern, tipografi arsitektural yang berani, layout asimetris yang dinamis, serta pengalaman pengguna (UX) interaktif yang lengkap dan mulus.

---

## 📸 Tampilan & Fitur Utama

- **🏛️ Brutalist Editorial Aesthetic**: Tipografi tebal (*Anybody*, *Hanken Grotesk*, dan *JetBrains Mono*) dengan palet warna monokrom dan aksen earth-tone.
- **🖼️ Hero Lookbook Slider**: Slider editorial interaktif dengan transisi mulus dan indikator musim/koleksi.
- **⚡ Infinite Marquee Banner**: Ticker animasi berjalan tanpa henti untuk pengumuman drop pakaian terbaru.
- **🔍 Filter & Pencarian Cepat**: Filter multi-kategori (*HOODIE*, *CAPS & BAGS*, *OUTWEARS*, *SHOES*, *POPULAR*) dan segmen audiens (*MEN*, *WOMEN*, *CHILDREN*), dilengkapi kolom pencarian produk seketika (*instant search*).
- **🛍️ Modal Detail Produk Interaktif**: Preview foto berkualitas tinggi, pemilihan ukuran (*Size Selector*), pemilihan varian warna (*Color Swatches*), panduan ukuran (*Size Guide*), dan deskripsi material (480 GSM Cotton).
- **🛒 Shopping Bag (Cart Drawer)**:
  - Manajemen kuantitas produk (*Add, Subtract, Remove*).
  - Progress bar dinamis untuk *Free Worldwide Shipping* (otomatis aktif jika belanja > $50).
  - Sistem kode promo (contoh: gunakan `HOODIE10` atau `BRUTALIST` untuk diskon 15%).
  - Kalkulasi subtotal, diskon, dan estimasi ongkir otomatis.
  - Simulasi *Checkout* dengan notifikasi toast.
- **👤 VIP Member Account Modal**: Manajemen profil pelanggan, pelacakan pesanan (*Order History & Tracking*), dan daftar keinginan (*Wishlist*).
- **📩 Customer Inquiry Concierge**: Formulir pengajuan pesan/pertanyaan pelanggan dan kolaborasi dengan feedback instan.
- **📬 Newsletter Subscription Banner**: Banner pendaftaran newsletter interaktif dengan efek visual terintegrasi.
- **🔔 Toast Notification System**: Feedback interaktif pada setiap aksi pengguna (tambah ke keranjang, hapus item, kirim pesan, dll).

---

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Bundler & Dev Server**: [Vite 6](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`) + Custom CSS Animations
- **Icons**: [Lucide React](https://lucide.dev/)
- **Motion & Animations**: CSS Keyframes & [Motion](https://motion.dev/)

---

## 📁 Struktur Direktori Proyek

```text
hoodie---streetwear-&-editorial-fashion/
├── assets/                    # Aset statis & metadata
├── src/
│   ├── components/            # Komponen modular UI
│   │   ├── CartDrawer.tsx          # Drawer keranjang belanja & checkout
│   │   ├── CollectionSection.tsx   # Grid daftar produk "OUR COLLECTION"
│   │   ├── EditorialCategories.tsx # Sorotan kategori bernomor (01 & 02)
│   │   ├── FeaturedGrid.tsx        # Grid editorial 3-kolom
│   │   ├── Footer.tsx              # Footer brutalist dengan backdrop title
│   │   ├── Hero.tsx                # Hero section & slide lookbook
│   │   ├── InquiryModal.tsx        # Modal kontak / customer service
│   │   ├── MarqueeTicker.tsx       # Ticker berjalan teks promosi
│   │   ├── MenuDrawer.tsx          # Drawer menu navigasi utama
│   │   ├── Navbar.tsx              # Navigasi atas & bar pencarian
│   │   ├── NewsletterSection.tsx   # Banner langganan newsletter
│   │   ├── ProductModal.tsx        # Modal popup detail & varian produk
│   │   ├── Toast.tsx               # Notifikasi toast global
│   │   ├── UserModal.tsx           # Modal akun member, order & wishlist
│   │   └── WinterSpotlight.tsx     # Sorotan koleksi musim dingin & sepatu
│   ├── data/
│   │   └── products.ts        # Data mockup katalog produk & lookbook
│   ├── App.tsx                # Komponen root & manajemen state aplikasi
│   ├── index.css              # Setup Tailwind v4, tema font & keyframes
│   ├── main.tsx               # Titik masuk React DOM
│   └── types.ts               # Definisi tipe data TypeScript (Product, CartItem)
├── index.html                 # Template HTML & Google Web Fonts
├── metadata.json              # Metadata konfigurasi proyek
├── package.json               # Dependensi dan skrip proyek
├── tsconfig.json              # Konfigurasi TypeScript
└── vite.config.ts             # Konfigurasi Vite & Tailwind plugin
```

---

## 🚀 Panduan Menjalankan di Komputer Lokal

### 1. Prasyarat Sistem
Pastikan Anda telah menginstal:
- **Node.js** (versi 18.x atau lebih baru disarankan)
- **npm** (atau package manager pilihan Anda seperti `pnpm` / `yarn`)

### 2. Instal Dependensi
Buka terminal pada direktori proyek dan jalankan:
```bash
npm install
```

### 3. Jalankan Development Server
Untuk memulai aplikasi di lingkungan pengembangan:
```bash
npm run dev
```
Setelah server aktif, buka browser Anda di:
👉 **[http://localhost:3000](http://localhost:3000)**

### 4. Perintah Tambahan

- **Type Check / Linting**:
  ```bash
  npm run lint
  ```
- **Build Produksi**:
  ```bash
  npm run build
  ```
- **Preview Hasil Build Produksi**:
  ```bash
  npm run preview
  ```

---

## 💡 Tips Pengujian Fitur
1. **Promo Code**: Pada Cart Drawer, coba masukkan kode `HOODIE10` atau `BRUTALIST` untuk mendapatkan diskon 15%.
2. **Free Shipping Meter**: Masukkan barang hingga subtotal mencapai **$50.00** untuk melihat progress bar ongkir gratis terisi penuh.
3. **Filter Interaktif**: Klik kategori pada navbar atau tombol filter segmen (*MEN*, *WOMEN*, *CHILDREN*, *POPULAR*) untuk memfilter katalog secara real-time.
4. **Member Modal**: Klik ikon akun di kanan atas navbar untuk melihat tab Profile, status pesanan aktif, dan Wishlist.
