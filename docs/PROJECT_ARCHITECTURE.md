# Project Layer Architecture

Dokumen ini menjelaskan lapisan konfigurasi proyek yang ditambahkan di atas runtime The Park Townhouse. Tujuannya: satu basis kode, banyak proyek, data proyek dari database dan admin, validasi ketat, serta semua fitur dan animasi lama tetap berjalan.

## 1. Audit Ringkas Kondisi Awal

- Frontend publik: `index.html` (5516 baris), `styles.css` (lebih dari 46 ribu baris), `app.js` (lebih dari 21 ribu baris, sekitar 1 MB). Tidak ada framework atau build step.
- Backend: `server.js` (Node `http`) dan `db.js` (`node:sqlite`). Data tersimpan di `data/app.db` dan tidak masuk git.
- Admin: `admin.html`, `admin.js`, `admin.css`, dengan tab `Data Kavling` dan `Kunjungan Situs`.
- Konten yang sebelumnya hardcoded di HTML/JS: nama merek, tagline, nomor WhatsApp, harga dasar dan rentang harga, skema pembayaran, copy Surat Cinta, pusat peta dan pin fasilitas, siteplan mode aplikasi, serta daftar section.
- Peta memakai Leaflet dan tile eksternal. Animasi memakai CSS transition/animation, Web Animations API, Canvas, dan GSAP.
- Aturan proyek: tanpa emoji dan em dash di UI/kode/dokumen, mobile memakai bottom bar tetap, target sentuh minimal 44 px, tanpa overflow horizontal di 360/375/390/414 px.

### Inventaris Animasi yang Dipertahankan

| Animasi | Lokasi utama | Perilaku |
| --- | --- | --- |
| Opening door sequence | `index.html`, `styles.css`, `app.js` | Urutan pintu pembuka sebelum Beranda terlihat. |
| Transisi ruang | Atribut `data-transition` (`arch`, `mirror`, `map`, `shutter`, `horizon`, `precision`, `finale`), `app.js` | Perpindahan antar ruang presentasi. |
| `SparkSystem` dan `NatureTransitionFX` | `app.js`, canvas di `index.html` | Partikel dan transisi alam saat perpindahan. |
| Hero sparks | `index.html`, `styles.css`, `app.js` | Kilau halus di area hero. |
| Stagger reveal | Kelas `stagger-item`, `data-delay`, `app.js` | Elemen muncul bertahap. |
| GSAP timeline | `assets/vendor/gsap.min.js`, `app.js` | Animasi timeline dan easing. Time scale mengikuti preset motion. |
| Siteplan zoom dan pan | `#pageSiteplanZoomStage`, `app.js` | Zoom, geser, dan pilih kavling. |
| Marker peta | Leaflet di `app.js` | Marker fasilitas, radius, dan fokus cluster. |
| Carousel dan lightbox | `app.js`, `styles.css` | Galeri fasilitas dan foto unit. |
| Count-up statistik | `app.js` | Angka statistik naik saat terlihat. |
| Hover dan badge promo | `styles.css`, `motion.css`, `project-runtime.js` | Efek hover dan badge promo baru. |
| Reveal modul proyek | `motion.css`, `project-runtime.js` | Fade dan geser untuk modul FAQ, legalitas, testimoni, banner. |
| Surat Cinta magazine | `index.html`, `app.js`, `project-runtime.js` | Editorial dan CTA; copy bisa dioverride dari konfigurasi. |

Semua animasi lama tidak dihapus. Preset motion hanya menambahkan token CSS dan pengali waktu GSAP, sehingga animasi lama ikut menyesuaikan.

## 2. Struktur Folder

```text
config/
  promo-engine.js                 UMD, logika status dan diskon promo
  motion-presets.js               UMD, token motion subtle/expressive/off
  project-schema.js               CommonJS, default proyek, validator, sanitizer
  projects/the-park-sukoharjo.json  Seed proyek benchmark
  projects/andara-property-klaten.json  Seed brosur Desember Golden Deals
brochure.html                     Template publik berbasis brosur
brochure.css                      Gaya template brosur
brochure.js                       Runtime template brosur dari config proyek
lib/
  project-routes.js               Handler API proyek publik dan admin
motion.css                        Token motion, modul proyek, reduced motion
project-runtime.js                Runtime publik berbasis konfigurasi
tests/
  project-layer.test.js           Test schema, promo, motion, DB, HTTP
docs/
  PROJECT_ARCHITECTURE.md         Dokumen ini
```

## 3. Lapisan dan Batas Tanggung Jawab

1. Domain: `config/project-schema.js`, `config/promo-engine.js`, `config/motion-presets.js`. Tidak bergantung pada HTTP atau UI.
2. Penyimpanan: `db.js`. Tabel proyek, promo, media, snapshot, dan kolom `project_id` pada `lots`.
3. Aplikasi: `lib/project-routes.js`. Validasi, otorisasi admin, publish, clone, export/import, snapshot, upload gambar.
4. Presentasi publik: `project-runtime.js` dan `motion.css`. Membaca bootstrap lalu mengikat konfigurasi ke DOM yang ada secara konservatif.
5. Presentasi admin: tab `Proyek` di `admin.html`, `admin.js`, `admin.css`.

## 4. Skema Data

Tabel baru:

- `projects`: `id`, `slug` unik, `name`, `status` (`draft`, `published`, `scheduled`), `preset`, `config_json`, timestamp.
- `project_promos`: relasi ke proyek, `code`, `label`, `type` (`percent`, `fixed`), `value`, `quota`, `used`, `starts_at`, `ends_at`, `priority`, `stackable`, `active`, `unit_codes` JSON, `badge`.
- `project_media`: relasi ke proyek, `url`, `alt`, `category`, `sort_order`, `active`.
- `project_snapshots`: relasi ke proyek, `label`, `config_json`, `created_at`.
- `lots`: ditambah kolom `project_id INTEGER NOT NULL DEFAULT 1`, dengan keunikan `(project_id, cluster, code)`. Data lama otomatis menjadi milik proyek 1.

### Struktur `config_json`

| Bagian | Isi |
| --- | --- |
| `slug`, `name`, `status`, `publishAt`, `preset`, `template` | Identitas, status publikasi, dan template (`estate` atau `brochure`). |
| `brand` | Nama, tagline, lokasi, logo, WhatsApp, email, alamat. |
| `pricing` | Mata uang, locale, harga dasar, rentang harga, DP, tenor, catatan, URL ketentuan, skema pembayaran. |
| `siteplan` | Mode `app` atau `config`, gambar, fallback, rasio, cluster, titik kavling. |
| `loveLetter` | Kicker, judul, pembuka, isi, kutipan, penutup, label CTA, URL CTA, tone, varian. |
| `map` | Provider `leaflet`, `embed`, atau `static`, pusat, zoom, embed URL, gambar statis, URL navigasi, pin. |
| `promo` | Sakelar global promo, badge, dan banner. |
| `promos` | Daftar promo (disimpan di tabel `project_promos`). |
| `media` | Daftar media (disimpan di tabel `project_media`). |
| `sections` | Sepuluh section yang dikenal: `Beranda`, `Unit`, `Fasilitas`, `SuratCinta`, `SitePlan`, `Mitra`, `Promo`, `Faq`, `Testimoni`, `Legal`, masing-masing dengan label, enabled, order. |
| `seo` | Judul, deskripsi, OG image, canonical, ID tracking pixel. |
| `faq`, `legal`, `testimonials` | Konten modular opsional. Default kosong agar tampilan lama tidak berubah. |
| `brochure` | Data terstruktur template brosur: hero, alasan, tipe hunian, kartu harga, lima lokasi dengan unit dan fasilitas jarak, bukti sosial, tren, langkah, dan kontak. |

### Validasi dan Sanitasi

- Slug: 3 sampai 60 karakter huruf kecil, angka, atau strip.
- Status `scheduled` wajib punya `publishAt`; format tanggal ISO divalidasi.
- Harga: bilangan bulat 0 sampai 50 miliar; DP 0 sampai 100; tenor 1 sampai 40; harga minimum tidak boleh lebih besar dari maksimum.
- Siteplan: koordinat `x`, `y`, `w`, `h` dan titik poligon dibatasi 0 sampai 100 persen; kode kavling wajib.
- Peta: latitude -90 sampai 90, longitude -180 sampai 180, zoom 1 sampai 22; embed hanya URL http(s).
- Promo: kode 2 sampai 32 karakter huruf/angka/strip/garis bawah dan unik per proyek; persen 1 sampai 100; nominal bilangan bulat 1 sampai 50 miliar; kuota dan pemakaian bilangan bulat dan pemakaian tidak melebihi kuota; prioritas -100 sampai 100; tanggal selesai tidak mendahului tanggal mulai.
- Rich text: hanya `b, strong, i, em, u, p, br, ul, ol, li, blockquote, h3, h4, a`; atribut event, tag script/style/iframe/object/embed/svg, dan URL `javascript:` atau `data:` dibuang. Aturan yang sama diterapkan lagi di klien saat merender.
- URL: hanya path lokal dan http(s); `javascript:`, `data:`, `vbscript:`, dan `file:` ditolak.
- Tracking pixel: hanya karakter aman untuk ID.
- Template: hanya `estate` atau `brochure`; nilai lain kembali ke `estate`.
- Brosur: `periodStart` tidak boleh setelah `periodEnd`; harga, luas, dan menit tempuh bilangan bulat non-negatif; kode unit wajib; URL gambar tervalidasi; daftar dibatasi jumlah item dan panjang teks.

## 5. Mesin Promo

`config/promo-engine.js` dipakai di server dan browser.

- `percent` atau `fixed`; diskon tidak pernah melebihi harga.
- Tanggal saja (`YYYY-MM-DD`) dianggap berlaku sampai 23:59:59.999 UTC pada hari tersebut.
- Status efektif: `active`, `scheduled`, `expired`, `exhausted`, `inactive`. Hanya `active` yang tampil publik.
- Promo dengan `unitCodes` hanya berlaku untuk unit tersebut; kosong berarti semua unit.
- Promo `stackable` dihitung berurutan sesuai prioritas menurun di atas harga berjalan. Promo tidak stackable bersaing sebagai satu diskon terbaik. Jika diskon sama, plan dengan jumlah promo lebih sedikit dipilih.
- Kuota: `quota` 0 berarti tanpa batas; `used >= quota` menjadi `exhausted`.

## 6. Motion Token dan Preset

`config/motion-presets.js` menetapkan variabel CSS `--motion-fast`, `--motion-base`, `--motion-slow`, `--motion-ease`, `--motion-stagger`, `--motion-reveal-y`, `--motion-scale`, `--motion-hover-lift`, dan `timeScale` GSAP.

| Preset | Ciri |
| --- | --- |
| `subtle` (default) | Cepat, geseran kecil, time scale GSAP 0.8. |
| `expressive` | Lebih lambat, geseran lebih besar, time scale 1. |
| `off` | Durasi 1 ms, tanpa transform, time scale mendekati nol. |

- Elemen `html` mendapat atribut `data-motion`.
- `prefers-reduced-motion: reduce` memaksa `off` di CSS dan runtime, kecuali mode pratinjau admin.
- `motion.css` memuat override global untuk animasi dan transisi, reset `scroll-behavior`, serta gaya modul proyek.
- Override manual per proyek di browser memakai kunci localStorage `tpt:motion:<slug>`.

## 7. API

Publik:

- `GET /api/project?slug=...` mengembalikan konfigurasi proyek yang sudah dipublikasikan beserta status promo aktif.
- `GET /api/project.js` mengembalikan `window.TPT_BOOTSTRAP_PROJECT = ...` untuk dimuat sebelum `app.js`.

Admin (wajib sesi, origin sama, dan JSON untuk request yang mengubah data):

- `GET /api/admin/projects`
- `GET /api/admin/projects/:id`
- `PUT /api/admin/projects/:id` (validasi penuh, snapshot otomatis sebelum simpan)
- `POST /api/admin/projects/:id/publish`
- `POST /api/admin/projects/:id/clone` (`slug`, `name`, `copyUnits`)
- `GET /api/admin/projects/:id/export`
- `POST /api/admin/projects/import` (`project`, `overwriteSlug`)
- `GET|POST /api/admin/projects/:id/snapshots`
- `POST /api/admin/projects/:id/restore` (`snapshotId`)
- `POST /api/admin/projects/:id/promos`, `PATCH|DELETE /api/admin/promos/:id`
- `POST /api/admin/projects/:id/media`, `POST /api/admin/projects/:id/media/upload`, `PATCH|DELETE /api/admin/media/:id`

Upload media menerima `image/jpeg`, `image/png`, atau `image/webp` sampai 8 MB, memeriksa magic bytes, dan menyimpan ke `assets/uploads/<slug>/`.

## 8. Runtime Publik

- `index.html` memuat `/api/project.js`, `config/promo-engine.js`, dan `config/motion-presets.js` secara sinkron sebelum `app.js` yang `defer`.
- `project-runtime.js` menerapkan motion, SEO, merek, kontak WhatsApp, visibilitas dan urutan section, skema pembayaran, catatan harga, CTA Surat Cinta, banner promo, badge promo, modul FAQ/legal/testimoni, siteplan mode konfigurasi, serta peta embed/statis.
- Mode siteplan `app` tetap memakai renderer lama. Mode `config` menampilkan titik dari konfigurasi di atas gambar, dengan fallback ke gambar statis atau catatan bila gambar gagal dimuat.
- Pin peta dari konfigurasi ditambahkan ke `MAP_FACILITIES` di `app.js`; pusat peta mengikuti `map.center`.
- Badge promo ditempel ke marker kavling lewat `MutationObserver` agar tetap muncul setelah render ulang.
- Mode pratinjau admin memakai `?preview=1&slug=...`. Draft dibaca dari localStorage `tpt:preview:<slug>` dan perubahan disiarkan lewat event `storage` ke iframe.

## 8A. Template Brosur Andara Property Klaten

- Proyek default saat ini adalah `andara-property-klaten` dengan `template: "brochure"`. Permintaan `/` diarahkan ke `brochure.html`; proyek `estate` tetap diarahkan ke `index.html` sehingga situs The Park Townhouse tidak berubah.
- Seluruh konten template berasal dari `brochure` di konfigurasi proyek. Sumber data hanya PDF `November Golden Deals - Andara Property Klaten` (halaman 1 sampai 14): identitas, alasan membeli, Tipe 29, tiga skema harga, lima lokasi beserta jarak fasilitas, pricelist per unit, bukti sosial 19/22, ilustrasi tren harga tanah, enam langkah, dan kontak.
- Angka yang tidak konsisten di brosur dipertahankan apa adanya: badge Gayamprit `Tersisa 3 Unit (19 Sold)` dengan dua unit berstatus Tersedia, harga B.02 Tempo 6 Bln `Rp 136.000.000`, serta tabel B.03 `Rp 185.500.000` dibanding contoh rumus `188,5 JT`. Tidak ada rekonsiliasi atau data karangan.
- Unit berstatus SOLD ditampilkan redup dan tanpa tautan tanya. Setiap tautan tanya membuka `wa.me/62882007392379` dengan pesan awal yang menyebut kode unit dan lokasi.
- Template memakai header desktop, bottom bar tetap khusus mobile dengan lima tujuan, target sentuh minimal 44 px, reservasi tinggi bottom bar, serta `reveal` yang menghormati `prefers-reduced-motion`.
- Mode pratinjau admin memakai `/brochure.html?preview=1&slug=...`; draft dibaca dari localStorage `tpt:preview:<slug>`.
- Gambar diambil dari aset PDF (`assets/andara/rumah-deret.jpg`, `rumah-tipe-29.jpg`, `rumah-b04.jpg`, `logo-andara.png`).

## 9. Rencana Migrasi dan Kompatibilitas Mundur

1. Database lama tanpa tabel proyek: `openDatabase()` membuat tabel baru, menambahkan kolom `project_id` pada `lots` lewat rebuild tabel dalam transaksi, lalu menyalin data dengan `project_id = 1`.
2. Seed proyek default dibaca dari `config/projects/the-park-sukoharjo.json` hanya jika tabel `projects` kosong.
3. `/api/lots` tetap mengembalikan bentuk data yang sama untuk proyek 1.
4. `siteplan.mode` default `app`, dan `faq`, `legal`, `testimonials`, `media` default kosong, sehingga situs lama tampil sama sampai admin mengubah konfigurasi.
5. Aset `styles.css`, `app.js`, `motion.css`, `project-runtime.js`, dan `admin.js` memakai query versi `20261230_project_layer` di `index.html` atau `admin.html`.
6. Rollback aman: hapus empat tabel baru dan kolom `project_id` tidak diperlukan untuk menjalankan versi lama, tetapi disarankan backup `data/app.db` sebelum migrasi.

## 10. Panduan Clone Project sebagai Benchmark

1. Jalankan `npm start`, buka `/admin.html` (di deployment DSOS, akses admin lewat aplikasi DSOS yang menunjuk ke server ini).
2. Perbarui kata sandi saat diminta.
3. Buka tab `Proyek`, pilih proyek `The Park Townhouse` sebagai benchmark.
4. Klik `Duplikat`. Isi slug baru (contoh `the-park-surakarta`), nama proyek, dan pilih apakah data kavling ikut disalin.
5. Proyek hasil duplikat berstatus `draft`. Ubah identitas, harga, skema pembayaran, siteplan, Surat Cinta, peta, promo, media, section, SEO, FAQ, legalitas, dan testimoni.
6. Klik `Pratinjau` untuk melihat draft di iframe. Perubahan form otomatis menulis draft ke localStorage dan iframe memuat ulang data lewat event `storage`.
7. Klik `Simpan Draft` untuk menyimpan ke database. Snapshot otomatis dibuat sebelum simpan.
8. Klik `Publish` untuk membuat proyek dapat diakses publik. Proyek `scheduled` baru tampil setelah `publishAt` lewat.
9. Buka proyek lewat `/?slug=the-park-surakarta` atau endpoint `GET /api/project?slug=the-park-surakarta`. Untuk menjadikan proyek baru sebagai default situs, ubah `PROJECT_SLUG` di environment server atau sesuaikan seed.
10. `Export JSON` menghasilkan berkas konfigurasi lengkap. `Import JSON` membuat proyek baru atau menimpa proyek dengan slug sama setelah konfirmasi.
11. `Riwayat` menampilkan snapshot. `Pulihkan` mengembalikan konfigurasi dan membuat snapshot otomatis sebelum pemulihan.
12. Untuk mengunggah gambar, gunakan bagian `Manajemen gambar dan galeri`, lalu simpan draft agar daftar media tersimpan bersama konfigurasi.

## 11. Checklist Pengujian

Perintah wajib:

```bash
node --check app.js
node --check server.js
node --check admin.js
node --check db.js
node --check project-runtime.js
node --check brochure.js
node --check lib/project-routes.js
node --check config/project-schema.js
node --check config/promo-engine.js
node --check config/motion-presets.js
npm test
```

Checklist manual dan otomatis:

- [x] `npm test`: 12 test lulus (schema termasuk seed brosur, sanitizer, promo engine, motion, DB clone/snapshot/promo/media, HTTP API publik dan admin).
- [x] Template brosur: 4 alasan, 3 kartu harga, 5 lokasi, 5 tabel dengan 14 baris unit, 1 siteplan mini, 5 kartu lokasi, 6 langkah, 6 FAQ, 17 tautan WhatsApp; harga hero `Rp166 Juta`.
- [x] Playwright template brosur pada 360/375/390/414 px: bottom bar tampil, target sentuh minimal 44 px, overflow 0, tanpa error aplikasi; 1366 px tanpa bottom bar, overflow 0.
- [x] Pratinjau admin proyek brosur memuat `/brochure.html?preview=1&slug=andara-property-klaten` di iframe dengan data draft.
- [x] `GET /api/project` dan `GET /api/project.js` mengembalikan proyek published; proyek draft menghasilkan 404 publik.
- [x] Admin tanpa sesi mendapat 401; origin asing ditolak 403; validasi negatif mengembalikan 400 dengan field error.
- [x] Clone membuat draft baru dan tidak tampil publik sampai publish.
- [x] Export/import JSON dan konflik slug 409.
- [x] Snapshot otomatis dan manual, restore mengembalikan data.
- [x] Promo aktif tampil di banner dan status `exhausted`/`inactive` tidak tampil publik.
- [x] Siteplan mode `config` merender titik dan status; kavling `Terjual` tidak bisa dipilih.
- [x] Section yang dimatikan menyembunyikan tab dan panelnya; urutan section mengikuti konfigurasi.
- [x] Modul FAQ, legalitas, dan testimoni muncul hanya jika diisi.
- [x] Playwright Chrome headless: 360, 375, 390, 414, dan 1366 px tanpa overflow horizontal dan tanpa error aplikasi.
- [x] Playwright admin desktop dan mobile 375 px: login, paksa ganti sandi, tab Proyek, simpan draft, pratinjau iframe, dan overflow 0.
- [x] `prefers-reduced-motion: reduce` memaksa durasi animasi 1 ms.
- [ ] Uji manual Safari iOS dan perangkat fisik sebelum rilis produksi.
- [ ] Uji manual unggah gambar di lingkungan produksi dengan reverse proxy dan batas body yang sesuai.
