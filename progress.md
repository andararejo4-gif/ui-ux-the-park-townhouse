### [2026-12-21] Progress #438: Perbaiki transisi daun Japandi dan alur Unit Tersimpan

- Context: Perbaiki sinkronisasi transisi daun agar mulai bergerak tepat saat navigasi ditekan, tanpa jeda awal, dengan aset daun dipreload dan animasi daun serta transisi halaman berjalan paralel dalam satu urutan berdurasi sekitar 1,6 sampai 1,9 detik; perbaiki ukuran font Halaman Unit Tersimpan sesuai skala Beranda; perbaiki alur back detail unit ke Unit Tersimpan (bukan Beranda); bottom bar Beranda tetap tampil setelah kembali; haluskan cahaya kuning bottom bar.

- Changes:
  - app.js:
    * Update LEAF_NAV constants (LEAF_NAV_LEAF_MS=1020, LEAF_NAV_STAGGER_MS=420, LEAF_PAGE_SWAP_MS=350, LEAF_PAGE_ENTER_MS=750) total ~1.8s
    * Update leafSvgMarkup() warna Japandi (#293831, #465447, #747762); replace leaf color gold with deep green natural palette
    * Tambah fungsi primeLeafNav() dan scheduleLeafPrime() untuk preload aset sebelum navigasi
    * Perbaiki buildLeafField() dengan animasi move + fade yang cepat mulai opacity 1 agar daun langsung terlihat
    * Hapus early-return di startLeafFlight yang memotong flight
    * Mainkan playLeafSweep() setiap switch tab
    * Perbaiki closeUnitDetail agar fromSaved tetap tampil ke Unit Tersimpan
    * Perbaiki openUnitDetailFromSaved membawa options.fromSaved
    * Perbaiki typografi .suc-title 16px, .suc-price 18px, .suc-btn 12.5px, .saved-empty-title 17px
    * Perbaiki .bottom-nav-tab hover/active warna tanpa box-shadow keras
    * Perbaiki .landing-bottom-bar warna dan box-shadow halus
    * Perbaiki scheduleLeafPrime() pemanggilan di initLandingPage
  - styles.css:
    * Update .leaf-nav-layer.is-running::before animation 1.52s dari 1.95s
    * Update .landing-tab-panel.is-leaf-out/is-leaf-in transition 0.38s/0.7s
    * Update .bottom-nav-tab:hover hanya color change
    * Update .bottom-nav-tab.is-active .b-icon box-shadow lembut
    * Update .landing-bottom-bar .bottom-nav-tab.is-active .b-icon box-shadow lembut
    * Update veil duration; update panel transition durasi; update warna bottom bar
  - index.html:
    * Update asset version queries dari v=20261221_booking_single ke v=20261221_leaf_saved_polish (4 stylesheet + 1 script)

- Verification:
  - node --check app.js lulus
  - node css_check.js lulus (depth: 0, bad: [])
  - Playwright saved flow checks PASS di 360/375/390/414 px (saved-open, saved-detail, saved-back, saved-close, bottom-glow, fonts)
  - leaf priming check PASS
  - nol overflow horizontal di 360/375/390/414 px

- Status: done

### Files Modified
- `app.js` - leaf transition constants, color palette, preload functions, animation fixes, Unit Tersimpan flow
- `index.html` - asset version queries updated
- `styles.css` - bottom bar styling, veil duration, panel transitions, leaf colors
- `progress.md` - added Progress #438 entry

### Git
- Commit: 8b2df51 - "feat: perbaiki transisi daun Japandi dan alur Unit Tersimpan"
- Push: main branch

### [2026-12-22] Progress #439: Perbaiki daun transisi navigasi agar terlihat terbang

- Context: Daun tidak pernah tampil karena buildLeafField() tidak memasukkan elemen ke DocumentFragment, warna currentColor tidak di-set, dan posisi awal left/top tidak diterapkan sehingga daun bergerak di luar layar; overlay veil putih juga dihapus.
- Changes: app.js menambahkan frag.appendChild(el), fill="currentColor" pada path daun, el.style.color hijau Japandi per varian, serta el.style.left/top dari startX/startY; jumlah daun mobile menjadi 20. styles.css menghapus veil putih dan opacity 0 statis. index.html menambah defer pada app.js dan memperbarui query versi aset ke v=20261222_leaf_flight_fix.
- Verification: node --check app.js lulus; node css_check.js lulus (depth 0, bad []); Playwright mobile 390px: 20 daun hijau, semua mulai di kanan dan bergerak ke kiri atas, layer hidden dan panel normal setelahnya, bodyOpacity 1, overflow 0, nol error aplikasi; reduced-motion tanpa daun; desktop 1280px 36 daun.
- Status: done

### [2026-12-22] Progress #440: Transisi daun sinematik dengan bingkai tepi layar

- Context: Transisi navigasi perlu lebih halus, lebih banyak daun diagonal dari kanan ke kiri atas, dan bingkai daun rapat di empat tepi agar latar putih tidak menyela saat panel berganti.
- Changes: app.js menaikkan durasi daun menjadi 1240ms dan stagger 520ms, menambah daun terbang menjadi 32 mobile dan 48 desktop, serta membuat 50 sampai 62 daun bingkai SVG di tepi atas, bawah, kiri, dan kanan dengan drift diagonal. openFasilitasDetail menerima opsi skipLoader agar transisi sweep tidak tertimpa drift 7 daun saat pindah ke tab Fasilitas. styles.css mempertahankan panel tetap terbaca (opacity minimal 0.93) dan menghapus fade kosong, sedangkan index.html memperbarui query versi aset ke v=20261222_leaf_cinematic_frame.
- Verification: node --check app.js lulus; node css_check.js lulus (depth 0, bad []); Playwright 390px: 82 daun (50 bingkai, 32 terbang) berwarna hijau #293831, #465447, #747762, cakupan tepi 100 persen di awal, tengah, akhir, koordinat mulai di kanan dan bergerak ke kiri atas, klik tetap tembus saat transisi, semua 4 tab mobile berfungsi, overflow 0; reduced-motion tanpa daun; desktop 1280px 110 daun; Console bersih tanpa error aplikasi atau request gagal.
- Status: done

### [2026-12-22] Progress #441: Sapuan tunggal daun kanan ke kiri atas tanpa bingkai

- Context: Pengguna meminta bingkai daun di tepi layar dihapus dan transisi menjadi satu sapuan alami daun hijau tua dari kanan ke kiri atas yang selesai sekitar 1,8 sampai 2 detik.
- Changes: app.js menghapus seluruh blok pembuat daun bingkai di buildLeafField() beserta helper dan kelas is-frame; jumlah daun sweep menjadi 18 mobile dan 30 desktop; durasi daun 1420ms, stagger 400ms, easing ease-out halus untuk gerak diagonal kanan ke kiri atas; panel lama dan baru tetap terbaca tanpa fade kosong. styles.css memperbarui komentar transisi sesuai sapuan tunggal tanpa bingkai. index.html memperbarui query versi aset ke v=20261222_leaf_single_gust.
- Verification: node --check app.js lulus; node css_check.js lulus (depth 0, bad []); Playwright 390px empat tab mobile: 18 daun, 0 is-frame, 0 warna salah, semua mulai di kanan lalu bergerak ke kiri atas, overlay hidden dan 0 daun setelah 1921 sampai 1967ms, panel normal opacity 1, klik tembus saat transisi, active panel benar, overflow 0; SuratCinta, reduced-motion tanpa daun, desktop 30 daun, lebar 360/375/390/414 overflow 0; Console tanpa error aplikasi.
- Status: done

### [2026-12-22] Progress #442: Transisi buku dengan sapuan daun tersinkron

- Context: Pengguna meminta transisi daun lama diganti total menjadi efek buka halaman buku yang berjalan bersamaan dengan sapuan 12 sampai 18 daun dari kanan tengah ke kiri atas, tanpa bingkai atau daun yang berhenti di tepi layar.
- Changes: app.js mengganti seluruh logika lama dengan kelas is-page-turn-old, is-page-turn-new, dan is-page-turning; buildLeafField() kini membuat 16 daun mobile dan 18 desktop berukuran 22 sampai 40px dengan warna #293831, #465447, #747762, variasi rotasi dan delay, gerak diagonal kanan tengah ke kiri atas; switchLandingTab() memutar panel lama sebagai lembar atas dan membuka panel baru di belakangnya secara sinkron, lalu membersihkan overlay dan kelas setelah 1600ms; tap cepat menyelesaikan transisi berjalan dan memulai putaran baru ke tab terbaru. styles.css menambah perspective, animasi rotateY lama 0 ke -7 derajat dan baru 7 ke 0 derajat, serta aturan reduced-motion. index.html memperbarui query versi aset ke v=20261222_leaf_book_turn.
- Verification: node --check app.js lulus; node css_check.js lulus (depth 0, bad []); Playwright 390px empat tab: 16 daun, 0 is-frame, 0 warna salah, ukuran 22.7 sampai 39px, 16 dari 16 daun bergerak ke kiri atas pada 500ms, panel lama dan baru sama-sama 3D dengan z-index 3 dan 1, overlay hidden dan 0 daun tanpa sisa kelas setelah 1672 sampai 1717ms, panel aktif benar, bodyOpacity 1, overflow 0; tap kedua cepat mendarat di Fasilitas; reduced-motion 0 daun dan tanpa kelas turn; lebar 360/375/390/414 overflow 0; desktop 1280px 18 daun; Console tanpa error aplikasi.
- Status: done

### [2026-12-22] Progress #443: Terapkan animasi transisi dari file upload fix

- Context: Pengguna meminta animasi transisi navigasi memakai latest-upload-fix.patch, styles-2-fixed.css, dan app-3-fixed.js.
- Changes: app.js dan styles.css diganti dengan versi fixed dari Downloads; durasi daun 1580ms, stagger 200ms, cleanup 1880ms, 18 daun mobile dan 22 desktop, opacity puncak 0.48 sampai 0.62, lintasan tiga keyframe dengan detail urat daun; panel lama menjadi overlay absolute dengan overflow visible, panel baru tetap in-flow, animasi horizontal translateX dan scaleX 1.72s tanpa perspective atau rotateY; index.html memperbarui query versi aset ke v=20261222_leaf_upload_fix.
- Verification: node --check app.js lulus; node css_check.js lulus (depth 0, bad []); Playwright 390px empat tab: 18 daun, 0 is-frame, 0 warna salah, ukuran 23.3 sampai 39px, 18 dari 18 daun bergerak ke kiri dan atas pada 500ms, opacity maksimum 0.62, perspective none, panel lama z-index 3 dan baru 1, overlay hidden dan 0 daun tanpa sisa kelas setelah 1931 sampai 1957ms, panel aktif benar, bodyOpacity 1, overflow 0; tap cepat dan klik nyata empat tab berfungsi; reduced-motion 0 daun dan tanpa kelas turn; lebar 360/375/390/414 overflow 0; desktop 1280px 22 daun; Console tanpa error aplikasi.
- Status: done

### [2026-12-22] Progress #444: Kanopi daun perlahan menutupi layar dengan warna daun

- Context: Pengguna meminta animasi transisi memakai latest-upload-fix (2).patch, app-3-fixed (2).js, dan styles-2-fixed (1).css agar daun mulai sedikit menutupi layar lalu makin banyak, warna penutup sesuai warna daun, dan gerak lebih lambat.
- Changes: app.js dan styles.css diganti versi fixed terbaru; sweep menjadi kanopi grid 40 daun mobile dan 128 desktop berukuran sekitar 85 sampai 102px, durasi daun 3500ms, stagger 620ms, opacity puncak 0.72 sampai 0.90; layer ::before menampilkan gradien #293831, #465447, #747762 dengan clip-path ellipse yang membesar lalu meredup dalam 4.35s; panel baru diganti di bawah kanopi pada 2550ms dan cleanup total 4400ms; tap cepat menghentikan penerbangan dan memulai kanopi baru; index.html memperbarui query versi aset ke v=20261222_leaf_canopy.
- Verification: node --check app.js lulus; node css_check.js lulus (depth 0, bad []); Playwright 390px empat tab: 40 daun, 0 is-frame, 0 warna salah, rata-rata skala 0.06 pada awal, 1.02 pada 1600ms, 1.3 pada 2400ms, opacity kanopi 0 ke 0.96 lalu 0.02 pada 3900ms, panel lama bertahan sampai 2400ms dan berganti pada 2700ms saat kanopi padat, overlay hidden dan 0 daun tanpa sisa kelas setelah 4446 sampai 4453ms, active panel benar, bodyOpacity 1, overflow 0; tap cepat sebelum dan sesudah ganti panel serta klik nyata berfungsi; reduced-motion 0 daun dan tanpa kelas turn; lebar 360/375/390/414 overflow 0; desktop 1280px 128 daun; Console tanpa error aplikasi.
- Status: done

### [2026-12-22] Progress #445: Transisi kanopi dari pinggir lebih halus dan natural

- Context: Pengguna meminta transisi memakai latest-upload-fix (3).patch, app-3-fixed (3).js, dan styles-2-fixed (2).css agar daun masuk dari pinggir, lebih smooth, dan terasa tertiup angin.
- Changes: app.js dan styles.css diganti versi fixed terbaru; ukuran daun sweep turun ke 56 sampai 96px dengan skala puncak 1.18, delay dihitung dari jarak ke tepi terdekat sehingga daun pinggir tumbuh lebih dulu dan bagian tengah menyusul; pseudo ::before dan ::after membentuk kanopi gradien #293831, #465447, #747762 dari tepi kiri dan kanan dengan clip-path ellipse horizontal dan opacity maksimal 0.68; durasi daun 3500ms, stagger 620ms, ganti panel 2550ms, cleanup 4400ms; index.html memperbarui query versi aset ke v=20261222_leaf_canopy_edge.
- Verification: node --check app.js lulus; node css_check.js lulus (depth 0, bad []); Playwright 390px empat tab: 40 daun ukuran 61.4 sampai 69.7px, 0 is-frame, 0 warna salah, pada 350ms skala daun tepi 0.32 sedangkan tengah 0.06 dan clip-path kanopi baru 15 persen dari kiri dan kanan, pada 2400ms daun tepi 1.15 dan tengah 0.97 dengan opacity kanopi 0.68, panel berganti pada 2700ms, overlay hidden dan 0 daun tanpa sisa kelas setelah 4432 sampai 4554ms, active panel benar, bodyOpacity 1, overflow 0; tap cepat, klik nyata, reduced-motion tanpa daun, lebar 360/375/390/414 overflow 0, desktop 1280px 128 daun ukuran 62.4 sampai 71.9px; Console tanpa error aplikasi.
- Status: done

### [2026-12-22] Progress #446: Transisi kanopi menyapu dari sisi kiri seperti tertiup angin

- Context: Pengguna meminta transisi memakai latest-upload-fix (4).patch, app-3-fixed (4).js, dan styles-2-fixed (3).css agar daun masuk dari pinggir dan terasa seperti tertiup angin dari bawah samping dengan gerak lebih natural.
- Changes: app.js dan styles.css diganti versi fixed terbaru; delay daun sekarang memakai sweepProgress (kolom dominan dengan offset baris 0.12) sehingga daun menyapu dari sisi kiri ke kanan; kanopi memakai satu pseudo ::before dengan gradien #293831, #465447 52%, #747762 dan animasi leafCanopySweep 4.35s dari clip-path ellipse kiri -5% dengan opacity maksimal 0.48; .leaf-nav-field diberi z-index 1 di atas kanopi; transisi halaman memakai geser horizontal 5px 1.72s tanpa perspective; durasi daun 3500ms, stagger 620ms, ganti panel 2550ms, cleanup 4400ms; index.html memperbarui query versi aset ke v=20261222_leaf_canopy_wind.
- Verification: node --check app.js lulus; node css_check.js lulus (depth 0, bad []); Playwright 390px empat tab: 40 daun ukuran 61.4 sampai 69.7px, 0 is-frame, 0 warna salah, pada 350ms skala kolom kiri 0.26 sampai 0.31 dan kanan 0.06 dengan clip-path kanopi baru 17 persen, pada 1600ms rata-rata skala 0.78 dan kanopi 112 persen opacity 0.47, pada 2400ms skala kiri 1.15 dan kanan 0.88 opacity kanopi 0.48, panel berganti pada 2700ms, overlay hidden dan 0 daun tanpa sisa kelas setelah 4440 sampai 4455ms, active panel benar, bodyOpacity 1, overflow 0; tap cepat, klik nyata, reduced-motion tanpa daun, lebar 360/375/390/414 overflow 0, desktop 1280px 128 daun ukuran 62.4 sampai 71.9px; Console tanpa error aplikasi.
- Status: done

### [2026-12-22] Progress #447: Transisi badai daun tertiup angin sinematik

- Context: Pengguna meminta transisi memakai latest-upload-fix (5).patch, app-3-fixed (5).js, dan styles-2-fixed (4).css agar terasa smart animate, cinematic, dan seperti daun tertiup angin.
- Changes: app.js dan styles.css diganti versi fixed terbaru; sweep daun bukan grid lagi melainkan badai 42 daun mobile dan 72 desktop berukuran 30 sampai 68px yang masuk dari tepi kanan dan menyapu ke kiri dengan lintasan melengkung windBow, drift vertikal, spin 95 sampai 310 derajat, skala 0.72 sampai 1.06, durasi 3275 sampai 4325ms, stagger 980ms; kanopi menjadi tint lembut gradien 118deg rgba #293831, #465447, #747762 dengan opacity maksimal 0.24 dalam 5.3s; ganti panel 2150ms, cleanup kelas halaman 4250ms, overlay selesai sekitar 5400ms; index.html memperbarui query versi aset ke v=20261222_leaf_wind_gust.
- Verification: node --check app.js lulus; node css_check.js lulus (depth 0, bad []); Playwright 390px empat tab: 42 daun ukuran 30.3 sampai 68px, 0 is-frame, 0 warna salah, field z-index 1, pada 300ms 8 daun terlihat semuanya di sisi kanan, pada 900ms 34 daun di kanan, pada 1600ms 38 dari 42 di kanan dengan coverage 57 persen dan opacity maksimal 0.82, pada 2100ms menyebar ke tengah dengan tint 0.24, pada 2500ms 34 daun di kiri dan panel baru aktif, overlay hidden dan 0 daun tanpa sisa kelas setelah 5389 sampai 5396ms, active panel benar, bodyOpacity 1, overflow 0; tap cepat, klik nyata, reduced-motion tanpa daun dan tint, lebar 360/375/390/414 overflow 0, desktop 1280px 72 daun; Console tanpa error aplikasi.
- Status: done


### [2026-12-22] Progress #448: Warna tint layar #1e4d40 saat badai daun melintas

- Context: Pengguna meminta penerapan styles-2-fixed (5).css, latest-upload-fix (6).patch, dan app-3-fixed (5).js agar layar yang dilewati daun berubah warna ke #1e4d40.
- Changes: .leaf-nav-layer.is-running::before di styles.css diubah ke background #1e4d40 dan @keyframes leafWindTint disesuaikan (puncak opacity 0.22 di 42%, 0.2 di 60%, 0.1 di 78% dalam 5.3s); app.js sudah identik dengan app-3-fixed (5).js; index.html diperbarui ke v=20261222_leaf_wind_tint.
- Verification: node --check app.js lulus; node css_check.js lulus (depth 0, bad []); Playwright scratch/leaf-wind-gust-check.js pada 360/375/390/414 px dan desktop 1280px lulus tanpa error (42 daun mobile, 72 desktop, tintOpacity puncak 0.22, overflow 0, reduced-motion 0 daun).
- Status: done


### [2026-12-22] Progress #449: Lintasan daun cubic Bezier 9-sampel dan color wake #1e4d40 bergerak

- Context: Pengguna meminta penerapan styles-2-fixed (6).css, app-3-fixed (6).js, dan latest-upload-fix (7).patch agar transisi lebih halus dan layar yang dilewati daun berubah warna mengikuti #1e4d40.
- Changes: app.js memperpanjang LEAF_NAV_STAGGER_MS ke 1150ms dan memakai kurva cubic Bezier 9-sampel dengan flutter sinus dan fade-in/fade-out lembut; styles.css mengubah .leaf-nav-layer.is-running::before menjadi radial-gradient rgba(30, 77, 64, ...) berukuran 160vw x 130vh yang ikut bergeser lewat leafWindTint dari 115vw ke -115vw dalam 5.3s; index.html diperbarui ke v=20261222_leaf_wind_wake.
- Verification: node --check app.js lulus; node css_check.js lulus (depth 0, bad []); Playwright scratch/leaf-wind-gust-check.js pada 360/375/390/414 px dan desktop 1280px lulus tanpa error (42 daun mobile, 72 desktop, tintOpacity puncak 0.88 di 2503ms, overflow 0, reduced-motion 0 daun).
- Status: done


### [2026-12-22] Progress #450: Tint penuh #1e4d40 hingga opacity 0.76 saat badai daun melintas

- Context: Pengguna meminta penerapan styles-2-fixed (7).css dan latest-upload-fix (8).patch agar layar penuh berubah warna ke #1e4d40 saat dilewati daun.
- Changes: .leaf-nav-layer.is-running::before di styles.css diubah ke inset 0 dengan background #1e4d40, will-change opacity, dan @keyframes leafWindTint (puncak opacity 0.76 di 48%, 0.72 di 63%, 0.3 di 80% dalam 5.3s); index.html diperbarui ke v=20261222_leaf_wind_tint_full.
- Verification: node --check app.js lulus; node css_check.js lulus (depth 0, bad []); Playwright scratch/leaf-wind-gust-check.js pada 360/375/390/414 px dan desktop 1280px lulus tanpa error (42 daun mobile, 72 desktop, tintOpacity puncak 0.76 di 2524ms, overflow 0, reduced-motion 0 daun).
- Status: done


### [2026-12-23] Progress #451: Transisi daun v3 frontier wave dan banner hero full-bleed desktop

- Context: Pengguna meminta backup state sebelumnya lalu menerapkan prompt-lengkap.md (transisi daun v3 frontier wave, banner hero full-bleed + mask sinkron desktop, hapus kartu metrik Beranda desktop, layout 1024/1440px).
- Changes: Backup dibuat di branch backup-20261223-pre-v3 dan scratch/backup-20261223/. index.html menambah canvas #leafNavPaint dan memperbarui query aset ke v=20261223_leaf_mask_sync. app.js mengimplementasikan v3 (15 daun, sizeScale max 1.45, LEAF_COVER_MS 700, LEAF_REVEAL_MS 850, cubic-bezier(0.65, 0, 0.35, 1), frontier gelombang #1e4d40/#293831/#465447 via drawLeafWash, tukar panel setelah full cover, reveal terbalik, antre tap cepat leafPendingTab). styles.css menghapus tint/book-turn lama, menambah .leaf-nav-paint, banner full-bleed + mask sinkron + sembunyi #berandaMetricsGrid (>=768px), scrollbar emas + judul 58px + grid 4 kolom (>=1024px), dan max-width 1320px (>=1440px).
- Verification: node --check app.js dan node css_check.js ({ depth: 0, bad: [] }) lulus; Playwright scratch/leaf-v3-hero-check.js pada 1440px, 900px, dan mobile 360/375/390/414px lulus tanpa error (errors: [], heroX 0, titleSize 58px, metricsDisplay none, 15 daun cover, vis hidden pasca-transisi, rapid tap ke Fasilitas, reduced-motion 0 daun, overflow 0).
- Status: done

### [2026-12-23] Progress #452: Fade hijau hero ke putih dan perbaikan teks terpotong desktop lebar

- Context: Pengguna meminta latar hijau Beranda bertransisi ke putih dengan batas di kalimat KETERSEDIAAN KAVLING, lalu melaporkan judul hero dan heading siteplan terpotong pada layar lebar.
- Changes: styles.css memindahkan gradien hijau ke #panelBeranda .beranda-top-video-banner::before (penuh dari -24px sampai -8px, berakhir tepat di atas .beranda-home-siteplan) dengan stop #11332a, #1e4d40, rgba(30, 77, 64, 0.55), dan #ffffff, serta latar hero-unit menjadi #ffffff. Pada lebar 1241px ke atas, .beranda-top-hero-unit dibatasi ke kolom panel terpusat (tanpa margin negatif) agar sejajar dengan siteplan, tab klaster, dan peta; tampilan full-bleed tetap untuk lebar lebih kecil. index.html memperbarui query aset ke v=20261223_hero_fade_align.
- Verification: node css_check.js lulus ({ depth: 0, bad: [] }); node --check app.js lulus; Playwright 1800/1440/1280/1024/940/768/390px overflow 0 tanpa error halaman; pada 1800px hero, banner, siteplan, tag, tab, dan header peta sejajar x=264; pada 1440px x=84; pada 1024px dan 940px hero full-bleed x=0; pemeriksaan piksel fixed-1800.png dan fixed-1440.png menunjukkan latar rgb(255,255,255) di garis KETERSEDIAAN KAVLING dan seluruh area bawahnya.
- Status: done

### [2026-12-23] Progress #453: Banner hero Beranda full-bleed di desktop lebar

- Context: Pengguna meminta foto hero Beranda penuh dari kiri ke kanan seperti acuan openrouter pada desktop, tanpa mengubah tampilan mobile.
- Changes: styles.css pada @media (min-width: 1241px) membuat #panelBeranda dan .beranda-top-hero-unit overflow visible, .beranda-top-video-banner selebar 100vw dengan margin calc(50% - 50vw), dan .top-photo-content terpusat max-width 1192px (1272px pada >= 1440px). index.html memperbarui query aset ke v=20261223_hero_fullbleed.
- Verification: node css_check.js lulus ({ depth: 0, bad: [] }); node --check app.js dan server.js lulus; Playwright 1800/1440/1280/1024/940/768/414/390/375/360px menunjukkan banner x=0 dan selebar viewport pada 1800/1440/1280, judul tx=292 pada 1800px (offset 28px dari kolom siteplan x=264) dan x=112 pada 1440px (siteplan x=84), overflow horizontal 0, scroll landing tetap jalan (scrollTop 600), error halaman 0 (hanya tile peta eksternal yang gagal); lebar 1024px ke bawah tidak berubah.
- Status: done

### [2026-12-23] Progress #454: Perbaikan tampilan mobile dan scroll fade-in

- Context: Pengguna meminta tampilan mobile lebih proporsional (mengacu ukuran/tata letak OpenRouter tanpa mengubah tema brand) serta efek fade-in saat scroll pada elemen di bawah layar dengan durasi yang nyaman.
- Changes: styles.css menambah blok @media (max-width: 767.98px) untuk memisahkan foto hero dari teks (mask fade lembut ke putih, judul 28-34px bersih tanpa shadow, metrik horizontal tanpa kotak melayang, jarak antar bagian lebih lega) serta kelas .mobile-scroll-reveal (680ms cubic-bezier(0.22, 1, 0.36, 1), translateY 16px, nonaktif pada prefers-reduced-motion). app.js menambah modul mobileScrollReveal berbasis IntersectionObserver + fallback scroll. index.html memperbarui query aset ke v=20261223_mobile_openrouter_fade.
- Verification: node css_check.js ({ depth: 0, bad: [] }) dan node --check app.js lulus; Playwright pada 360/375/390/414px serta desktop 1440px dan reduced-motion lulus (overflow 0, errors [], elemen bawah terungkap ke opacity 1 saat scroll, desktop tetap utuh).
- Status: done

### [2026-12-23] Progress #455: Integrasi DSOS (OTP WhatsApp customer, redirect admin/mitra, migrasi 31 unit)

- Context: Pengguna menyetujui integrasi website The Park Townhouse ke Developer Sales OS (DSOS) menggunakan sesi Baileys internal untuk OTP WhatsApp, redirect /admin dan mitra ke DSOS, serta seed non-destruktif 31 unit.
- Changes: Pada branch feat/the-park-integration di scratch/dsos-repo ditambah migrasi 0070 (customer_otp_codes, website_visits, customer_saved_units) dan 0071 (seed non-destruktif 31 unit The Park termasuk Nagoya A.01 sold), endpoint OTP login & ganti nomor HP (OTP ke nomor lama) di customer-portal.ts & index.ts, resolve custom_domain + includeSold di /api/public/site, serta preview iframe & label giivepro.com di ProjectWebsitePreview.tsx. Pada website The Park: server.js mengalihkan /admin ke login DSOS dan mem-proxy /api/customer/* serta /api/public/* ke DSOS_API_URL; index.html dan app.js mengganti login email/password menjadi nomor HP + OTP WhatsApp, menambah ganti nomor HP (OTP ke nomor lama), dan mengarahkan form mitra ke https://developerproperti.giivepro.com/login?tab=mitra.
- Verification: node --check server.js dan node --check app.js lulus; scratch/verify-dsos-integration.js memastikan /admin mengembalikan 302 ke DSOS, form HP + OTP + ganti nomor aktif, dan form email/password lama terhapus.
- Status: done

### [2026-12-23] Progress #456: Hapus duplikasi tombol simpan dan bagikan di ud-location-strip

- Context: Halaman detail unit memiliki duplikasi tombol simpan dan bagikan di `.ud-location-strip` padahal sudah ada di bagian atas hero dan `.ud-share-row`.
- Changes: Menghapus dua tombol `.ud-loc-circle-btn` dari `.ud-location-strip` di `index.html`, menyesuaikan padding dan min-height `.ud-location-strip`/`.ud-location-main` serta menghapus aturan CSS `.ud-loc-circle-btn` di `styles.css`, dan memperbarui query aset ke `v=20261223_ud_loc_dedup`.
- Verification: `node css_check.js` (`{ depth: 0, bad: [] }`), `node --check app.js`, dan Playwright pada 360/375/390/414 px lulus (`circleBtns: 0`, `stripHeight: 64`, `petaH: 44`, `overflow: false`, `errors: []`).
- Status: done

### [2026-12-23] Progress #457: Sejajarkan ud-share-row dengan margin kiri-kanan detail unit

- Context: Baris tombol bagikan `.ud-share-row` sebelumnya rata kiri dengan lebar 44px per tombol sehingga menyisakan ruang kosong di kanan dan tidak sejajar dengan `.ud-location-strip`.
- Changes: Mengubah `.unit-share-referral-card.ud-share-row` di `styles.css` menjadi `width: 100%`, `flex-wrap: nowrap`, `justify-content: space-between` dengan `.usr-icon-btn` `flex: 1 1 0` dan `min-width: 44px; min-height: 44px`, serta memperbarui query aset di `index.html` ke `v=20261223_ud_share_align`.
- Verification: `node css_check.js` (`{ depth: 0, bad: [] }`), `node --check app.js`, dan Playwright pada 360/375/390/414 px lulus (`stripL/stripR` identik dengan `shareL/shareR`: 16-344, 16-359, 16-374, 16-398; `minBtnW >= 59`, `minBtnH: 44`, `overflow: false`, `errors: []`).
- Status: done

### [2026-12-24] Progress #458: Warna putih dan sembunyikan badge bookmark saat unit tersimpan kosong

- Context: Pengguna meminta tombol bookmark di navbar berwarna putih dan tanpa angka badge ketika belum ada unit tersimpan.
- Changes: `styles.css` menambahkan aturan `.landing-navbar .landing-bookmark-btn:not(.has-saved)` dan `.unit-detail-floating-header .landing-bookmark-btn:not(.has-saved)` berwarna `#ffffff`, serta menyembunyikan `.bookmark-badge` saat tidak `.has-saved` atau `[hidden]`. `app.js` memperbarui `updateSavedUnitsBadge()` untuk mengatur `hidden`, `textContent`, `display`, dan kelas `has-saved` pada `landingBookmarkBtn` dan `detailSavedUnitsBtn`. `index.html` menghapus `has-saved` bawaan di `#detailSavedUnitsBtn` dan memperbarui query aset ke `v=20261224_bookmark_empty_white`.
- Verification: `node --check app.js` dan `node css_check.js` (`{ depth: 0, bad: [], bytes: 1108222 }`) lulus; verifikasi Playwright lokal dilewati karena modul `playwright` tidak terpasang di proyek.
- Status: done

### [2026-12-24] Progress #459: Hapus opening-logo-emblem pada opening-brand

- Context: Pengguna meminta menghapus elemen `class="opening-logo-emblem"` di dalam frame `class="opening-brand"` pada tampilan opening.
- Changes: Menghapus `<img ... class="opening-logo-emblem" />` di `index.html`, menghapus aturan `.opening-logo-emblem` di `styles.css`, dan memperbarui query `styles.css` ke `v=20261224_remove_opening_emblem`.
- Verification: `node css_check.js` (`{ depth: 0, bad: [], bytes: 1108088 }`) lulus.
- Status: done

### [2026-12-24] Progress #460: Samakan margin halaman via :root dan kunci ukuran frame saat zoom

- Context: Menyamakan margin kanan-kiri semua halaman dengan Katalog Unit (#panelUnit / .unit-catalog-page-container), mengecualikan frame house.jpeg, serta mengunci ukuran frame saat zoom/pan/hover/Ken Burns.
- Changes: `styles.css` menambahkan `--page-pad-x` dan `--page-max` di `:root` pada `<768px`, `>=768px`, `>=900px`, dan `>=1440px`, menyatukan kontainer halaman termasuk `.saved-units-page .saved-page-scroll` dan `#panelBeranda` (dengan `.beranda-top-video-banner` full-bleed), menambahkan penanda `/* EXCEPTION: house.jpeg frame — jangan disamakan */`, serta mengunci `.room-visual-frame` dan `#unitPhotoLightboxModal .photo-lightbox-stage` dengan `aspect-ratio: 16 / 10`, `overflow: hidden`, dan `transform-origin: center center`. `app.js` memastikan `transformOrigin = 'center center'` di `setupRoomImagePanZoom()`. `index.html` memperbarui query aset ke `v=20261224_margin_zoom_lock`.
- Verification: `node css_check.js` (`{ depth: 0, bad: [], bytes: ... }`) dan `node --check app.js` lulus.
- Status: done

### [2026-12-24] Progress #461: Halaman login email-password dan daftar dropdown alamat dengan gradasi hijau-putih

- Context: Pengguna meminta halaman auth default ke Login (email + password) dengan tombol Daftar di bawahnya (email, password, nomor HP, dropdown alamat) dan tampilan gradasi hijau-putih yang halus, setelah backup ke `backups/auth-redesign-20261224/`.
- Changes: `db.js` dan `server.js` menambah tabel `customers` dan `customer_sessions` serta endpoint `/api/auth/register`, `/api/auth/login`, `/api/auth/me`, `/api/auth/logout`. `index.html` dan `app.js` memperbarui form Login (email + password), form Daftar (email, password, nomor HP, dropdown alamat), panel akun, serta toggle visibilitas password. `styles.css` menerapkan gradasi halus forest green (`#11332a`/`#1b4538`) ke putih (`#ffffff`) dan target sentuh >= 44px; query aset diperbarui ke `v=20261224_auth_email_password`.
- Verification: `node --check app.js`, `node --check server.js`, `node --check db.js`, `node css_check.js` (`{ depth: 0, bad: [], bytes: 1113347 }`), dan uji API lokal (`reg: 201`, `dup: 409`, `bad: 401`, `login: 200`, `me: 200`, `out: 200`, `meAfter: 401`) lulus.
- Status: done

### [2026-12-24] Progress #462: Hapus foto di sisi atas halaman login dan register

- Context: Pengguna meminta menghilangkan foto gerbang di sisi atas halaman login dan register.
- Changes: Menghapus `<aside class="auth-visual">` di `index.html`, mengubah `.auth-shell` dan `.auth-panel` di `styles.css` menjadi layout satu kolom penuh tanpa slot foto atas, serta memperbarui query aset ke `v=20261224_auth_no_photo`.
- Verification: `node --check app.js`, `node --check server.js`, `node --check db.js`, dan `node css_check.js` lulus.
- Status: done

### [2026-12-24] Progress #463: Perbaiki parsing pesan error auth agar tidak tampil [object Object]

- Context: Saat endpoint mengembalikan error JSON `{ ok: false, error: { code, message } }`, UI menampilkan `[object Object]` di kotak error register/login.
- Changes: Menambahkan `extractAuthErrorMessage(data, fallback)` di `app.js` untuk membaca `data.error.message` (atau string `data.error`) pada `submitLogin()` dan `submitRegister()`, serta memperbarui query aset di `index.html` ke `v=20261224_auth_err_fix`.
- Verification: `node --check app.js` dan `node css_check.js` lulus.
- Status: done

### [2026-12-24] Progress #464: Tingkatkan animasi transisi menu hijau menjadi lebih kaya dan mewah

- Context: Pengguna meminta animasi transisi hijau saat berpindah menu dibuat lebih mewah, berlapis, dan tidak flat.
- Changes: `index.html` menambah `.leaf-nav-crest` (wordmark dan label tujuan) serta memperbarui query aset ke `v=20261224_luxury_nav_transition`. `styles.css` menata `.leaf-nav-crest`, drop-shadow daun per kedalaman, serta gerak keluar/masuk panel (`is-curtain-leaving`, `is-curtain-entering`). `app.js` menambah tirai berlapis (sheer veil, forest green curtain, kilau diagonal, garis tepi gold), 18 partikel debu emas, 20 daun dengan flutter 3D, dan koreografi crest tujuan.
- Verification: `node --check app.js` dan `node css_check.js` (`{ depth: 0, bad: [], bytes: 1115472 }`) lulus; verifikasi visual localhost menunggu pengguna menjalankan server.
- Status: done

### [2026-12-24] Progress #465: Perlambat tempo transisi menu, perbanyak daun, dan optimalkan performa GPU

- Context: Pengguna meminta animasi transisi lebih lambat, lebih megah, lebih banyak daun, serta lebih smooth dan ringan di akses.
- Changes: `index.html` menambah `.leaf-nav-frame`, `#leafNavSr` (`aria-live="polite"`), dan update query aset ke `v=20261224_luxury_nav_v2`. `styles.css` menata `.leaf-nav-frame`, stagger `.leaf-nav-crest`, menghapus filter SVG mahal per-frame agar pure GPU, dan menyelaraskan durasi panel (`0.72s` / `0.86s`). `app.js` memperlambat tempo (`820ms` cover, `220ms` hold, `980ms` reveal) dengan easing quartic halus, cache gradient kanvas, kurva `quadraticCurveTo` (24 langkah, DPR max 1.5), serta memperbanyak daun menjadi 28 (mobile) / 38 (desktop) yang tersebar di dua lapis gelombang.
- Verification: `node --check app.js` dan `node css_check.js` (`{ depth: 0, bad: [], bytes: 1116002 }`) lulus.
- Status: done

### [2026-12-24] Progress #466: Perbaiki subpath canvas traceSmoothFrontier agar tirai menutup layar penuh

- Context: Screenshot uji lokal menunjukkan tirai hijau membentuk segitiga diagonal karena `traceSmoothFrontier` memanggil `ctx.moveTo` setelah `ctx.moveTo(vw + 4, 0)`, memutus subpath poligon.
- Changes: `app.js` menambah parameter `connectFromCurrent` pada `traceSmoothFrontier` (`ctx.lineTo` untuk poligon tirai dan `ctx.moveTo` untuk stroke garis tepi emas) serta memperkaya variasi ukuran daun (`26px - 50px`).
- Verification: `node --check app.js` dan `node css_check.js` siap dijalankan.
- Status: done

### [2026-12-24] Progress #467: Selaraskan koordinat, rotasi, dan poligon kavling Site Plan (Nagoya, Osaka, Tokyo)

- Context: Kotak kavling pada Site Plan sebelumnya tegak lurus (0 deg) sehingga bergeser dari garis batas gambar pada klaster miring (Osaka, Tokyo) dan sudut trapesium (Tokyo B.3, B.7).
- Changes: `app.js` mengkalibrasi koordinat `SITEPLAN_DATA` untuk Tokyo (`rot: 5.8` dan `poly` trapesium `B.3`/`B.7`), Osaka (`rot: 4.3` pada `A.1`-`A.9`), dan Nagoya (`A.01`-`B.07`), serta menambah helper terpusat `getSiteplanLotRenderMeta(lot)` untuk keempat renderer site plan. `styles.css` mempertahankan `--lot-rot` saat hover/active serta menata `.is-poly-lot` dan `.lot-poly-outline`. `index.html` memperbarui query aset ke `v=20261224_siteplan_align`.
- Verification: `node --check app.js` dan `node css_check.js` (`{ depth: 0, bad: [], bytes: 1116863 }`) lulus.
- Status: done

### [2026-12-24] Progress #468: Seragamkan layout card unit pada tab Platinum, Diamond, dan Gold dengan tab Semua

- Context: Saat memilih tab paket (Platinum, Diamond, Gold), marker site plan kehilangan rotasi (`--lot-rot`), pill kavling berubah warna/menambah tanda `*`, dan card paket memiliki warna gradasi berbeda.
- Changes: `app.js` menghapus tanda `*` pada `.kavling-pill-btn`. `styles.css` mempertahankan `rotate(var(--lot-rot, 0deg))` dan ukuran alami tanpa `scale(0.94)` maupun animasi `pulsePkgMatch` pada `.siteplan-lot-marker.is-pkg-match` / `.is-pkg-dimmed`, menyeragamkan `.kavling-pill-btn.is-pkg-match` dengan target sentuh >= 44px, serta menyatukan permukaan `.katalog-pkg-card` (`#ffffff`, border `#e6dfd2`). `index.html` memperbarui query aset ke `v=20261224_pkg_card_uniform`.
- Verification: `node --check app.js` dan `node css_check.js` (`{ depth: 0, bad: [], bytes: 1114933 }`) lulus.
- Status: done

### [2026-12-24] Progress #469: Perombakan transisi antar-menu Shoji 3D berarah dengan GSAP

- Context: Transisi antar-menu sebelumnya terasa flat karena gerak 2D searah tanpa kedalaman 3D, orientasi arah tab, maupun koreografi masuk konten.
- Changes: `index.html` menghapus duplikasi link `styles.css`, menambah `.shoji-blade-edge.is-right`, dan memperbarui query aset ke `v=20261224_shoji_3d_depth`. `styles.css` menambah `perspective: 1400px`, `preserve-3d`, bayangan bilah ganda, dan `.landing-tab-panel.is-gsap-transitioning`. `app.js` menambah `LEAF_TAB_ORDER`, `getLeafTabDirection`, `getPanelStaggerTargets`, flutter daun 3D, serta `runShojiGsapTransition` berarah dengan pushback/arrival 3D dan stagger konten atas.
- Verification: `node --check app.js`, `node --check server.js`, `node css_check.js` (`{ depth: 0, bad: [], bytes: 1117378 }`), dan verifikasi hook DOM/CSS/JS lulus.
- Status: done

### [2026-12-24] Progress #470: Tunda kemunculan card crest menu hingga tirai Shoji menutup penuh

- Context: `#leafNavCrest` sebelumnya di-set `opacity: 1` pada `t = 0`, sehingga kotak gelap bingkai menu muncul duluan sebelum bilah tirai Shoji menutup layar.
- Changes: `app.js` menyetel `#leafNavCrest` ke `opacity: 0` saat inisialisasi `runShojiGsapTransition`, lalu baru memunculkannya pada `t = 0.76s` setelah tirai menutup penuh (`coverEnd = 0.76`), menahan sejenak sebelum membuka di `1.24s`. `index.html` memperbarui query aset ke `v=20261224_shoji_3d_crest_timing`.
- Verification: `node --check app.js` dan `node css_check.js` (`{ depth: 0, bad: [], bytes: 1117378 }`) lulus.
- Status: done

### [2026-12-24] Progress #471: Hapus margin frame Beranda & Fasilitas serta hilangkan wrapper card Site Plan

- Context: Pengguna meminta menghapus margin pada `.landing-section-card` (termasuk `.kpr-sim-section`) di Beranda, `.clubhouse-areas-grid` di Fasilitas, serta menghapus tampilan card `.sync-masterplan-card` di Site Plan tanpa mengubah frame atau tampilan lainnya.
- Changes: `styles.css` menambah override terfokus untuk `#panelBeranda .landing-section-card` (`margin: 0; padding: 0`), `.clubhouse-areas-grid` (`margin: 0; padding: 0`), dan `#panelSitePlan #pageMasterPlan.landing-section-card.sync-masterplan-card` (`background: transparent; border: 0; border-radius: 0; box-shadow: none; padding: 0; margin: 0`). `index.html` memperbarui query aset ke `v=20261224_zero_frame_margin`.
- Verification: `node css_check.js` (`{ depth: 0, bad: [], bytes: 1117915 }`) lulus.
- Status: done

### [2026-12-24] Progress #472: Urutkan tema filter Surat Cinta dan sinkronkan bar saat tema berganti

- Context: Urutan tombol kategori pada `.surat-concept-filter-bar` sebelumnya tidak urut terhadap `SURAT_THEMES` (1-11), dan berpindah tema tidak memperbarui pill aktif pada `.surat-concept-filter-bar`.
- Changes: `index.html` mengurutkan pill `.surat-concept-filter-bar` menjadi `all -> lokasi -> arsitektur -> fasilitas -> keamanan -> struktur -> utilitas -> legalitas` dan memperbarui query aset ke `v=20261224_surat_theme_sync`. `app.js` menambah `syncSuratConceptFilterBar(catKey)` dan memanggilnya dari `renderSuratTheme(idx, options)` agar pill aktif serta scroll bar ikut berubah mengikuti tema aktif.
- Verification: `node --check app.js`, `node css_check.js` (`{ depth: 0, bad: [], bytes: 1117994 }`), dan cek urutan `data-cat` lulus.
- Status: done

### [2026-12-24] Progress #473: Kunci rasio penuh dan overflow frame foto hero Beranda (house.jpeg)

- Context: Foto `house.jpeg` pada `.beranda-top-video-banner` di Beranda menampilkan celah/garis putih di sisi dan membesar keluar batas saat animasi zoom in/out karena `overflow: visible` dan padding samping pada `.beranda-top-hero-unit`.
- Changes: `index.html` membungkus `<img class="top-photo-img">` di dalam `.top-photo-media-frame` dan memperbarui query aset ke `v=20261224_hero_photo_ratio`. `styles.css` mengunci `.top-photo-media-frame` dengan `aspect-ratio: 2000 / 1106` (rasio asli penuh `house.jpeg`) serta `overflow: hidden` dan menghapus padding samping `.beranda-top-hero-unit` agar foto selalu full-bleed tanpa garis putih saat zoom in/out.
- Verification: `node css_check.js` (`{ depth: 0, bad: [], bytes: 1119402 }`) lulus.
- Status: done

### [2026-12-24] Progress #474: Buat top-photo-media-frame full-bleed tanpa margin dan kembalikan margin beranda-hero-box

- Context: Override sebelumnya pada `.beranda-top-hero-unit` ikut menghilangkan margin kiri/kanan `.beranda-hero-box`, sementara `.beranda-top-video-banner` perlu tetap full-bleed ke tepi viewport.
- Changes: `styles.css` menghapus override `.beranda-top-hero-unit` sehingga `.beranda-hero-box` kembali memiliki margin kiri/kanan standar `#panelBeranda`, dan mengembalikan `.beranda-top-video-banner` ke `width: 100vw; margin-left: calc(50% - 50vw); margin-right: calc(50% - 50vw); overflow: hidden` agar `.top-photo-media-frame` menempel penuh ke tepi kiri/kanan. `index.html` memperbarui query aset ke `v=20261224_hero_box_margin`.
- Verification: `node css_check.js` (`{ depth: 0, bad: [], bytes: 1119194 }`) lulus.
- Status: done

### [2026-12-24] Progress #475: Hilangkan padding samping .top-photo-viewport dan kembalikan margin atas Beranda

- Context: Foto `.top-photo-media-frame` masih memiliki celah putih kiri/kanan karena `.top-photo-viewport` mewarisi `padding: 18px clamp(16px, 4vw, 28px) 0` serta `.beranda-top-hero-unit` kehilangan `margin-top`.
- Changes: `styles.css` menyetel `padding: 0 !important` pada `#panelBeranda .beranda-top-video-banner .top-photo-viewport`, membuat `#panelBeranda .beranda-top-video-banner` full-bleed `calc(100% + 2 * var(--page-pad-x, 16px))` di mobile (dan `100vw` di desktop), serta mengembalikan `margin-top: 14px` (mobile) / `16px` (desktop) pada `#panelBeranda .beranda-top-hero-unit`. `index.html` memperbarui query aset ke `v=20261224_hero_top_pad_fix`.
- Verification: `node css_check.js` (`{ depth: 0, bad: [], bytes: 1119697 }`) lulus.
- Status: done

### [2026-12-24] Progress #476: Kembalikan padding-top Beranda di bawah navbar agar foto hero tidak terpotong

- Context: Foto `.top-photo-media-frame` di Beranda terpotong di bagian atas karena `#panelBeranda` memiliki `padding-top: 0 !important` di bawah `.landing-navbar` yang fixed pada mobile.
- Changes: `styles.css` mengembalikan `#panelBeranda { padding-top: 75px !important; }` pada `@media (max-width: 767.98px)` (seragam dengan tab Unit, Fasilitas, Surat Cinta, Site Plan) dan `padding-top: 16px !important;` pada `@media (min-width: 768px)` dengan `margin-top: 0` pada `.beranda-top-hero-unit`. `index.html` memperbarui query aset ke `v=20261224_beranda_navbar_clearance`.
- Verification: `node css_check.js` (`{ depth: 0, bad: [], bytes: 1119806 }`) lulus.
- Status: done

### [2026-12-24] Progress #477: Nolkan jarak antara navbar dan top video Beranda tanpa memotong gambar

- Context: `padding-top: 75px` di mobile menyisakan celah ~16 px di bawah `.landing-navbar` (tinggi ~59 px), serta `border-radius: 18px` membuat sudut atas foto melengkung.
- Changes: `styles.css` menyetel `#panelBeranda { padding-top: 59px !important; }` di `@media (max-width: 767.98px)` (tepat setinggi `.landing-navbar`), `padding-top: 0 !important;` di `@media (min-width: 768px)`, serta `border-radius: 0 !important;` pada `.beranda-top-hero-unit` dan `.top-photo-viewport` agar menempel rapat tanpa celah atau terpotong. `index.html` memperbarui query aset ke `v=20261224_beranda_zero_nav_gap`.
- Verification: `node css_check.js` (`{ depth: 0, bad: [], bytes: 1119918 }`) lulus.
- Status: done

### [2026-12-24] Progress #478: Susun laporan harian Divisi IT 24 Desember 2026 (Format L.4)

- Context: Pengguna meminta laporan harian terkait pekerjaan hari ini.
- Changes: Menyusun `reports/laporan-2026-12-24/laporan.html` dan `Laporan_IT_24-12-2026.pdf` berisi 6 bagian Format L.4 yang merangkum progress #458 sampai #477 dan 16 commit `1b347cb` sampai `4e409df`, termasuk KPI, rincian pekerjaan, RCA, rencana aksi, dan lembar pengesahan.
- Verification: `node --check app.js`, `node --check server.js`, `node --check db.js`, `node css_check.js` (`{ depth: 0, bad: [], bytes: 1119942 }`), PDF terbentuk 3 halaman (118.904 byte), seluruh referensi #458-#477 ada, tanpa em dash.
- Status: done

### [2026-12-24] Progress #479: Hilangkan celah antara navbar dan foto hero Beranda

- Context: Pada desktop/tablet `.beranda-top-hero-unit` masih memiliki `padding-top: 24px`, sedangkan pada mobile `#panelBeranda` memakai `padding-top: 59px` sementara tinggi navbar aktual 61px.
- Changes: `styles.css` mengubah padding atas `.beranda-top-hero-unit` menjadi 0 pada breakpoint `>=768px` dan `>=1241px`, serta menaikkan `#panelBeranda` padding-top mobile menjadi 61px agar sama dengan tinggi `.landing-navbar`. `index.html` memperbarui query aset ke `v=20261224_beranda_nav_flush_video`.
- Verification: Playwright Chrome mengukur `gapFrameToNavbar: 0` dan `overflowX: 0` tanpa error konsol pada 360, 375, 390, 414, 768, 1024, 1280, dan 1440 px; `node css_check.js` (`{ depth: 0, bad: [], bytes: 1119936 }`), `node --check app.js`, `node --check server.js` lulus.
- Status: done

### [2026-12-29] Progress #480: Navbar transparan dengan komponen krem #f7ecd6 di semua halaman

- Context: Pengguna meminta seluruh navbar memakai warna #f7ecd6 untuk komponen, sementara frame tetap transparan.
- Changes: `index.html` mengubah inline guard navbar menjadi latar, border, shadow, dan backdrop transparan serta memperbarui query aset ke `v=20261229_navbar_transparent_cream`. `styles.css` menambahkan override final untuk semua header, topbar, bottom bar, link, judul, tombol kembali, badge, ikon SVG, tab bawah, CTA Site Plan, Room 1-7, dan halaman Unit Tersimpan agar komponen memakai #f7ecd6 dengan frame transparan.
- Verification: `node css_check.js` (`{ depth: 0, bad: [], bytes: 1131834 }`), `node --check app.js`, `node --check server.js` lulus. Playwright Chrome di 1280 px dan 360/375/390/414 px pada tab Beranda, Unit, Fasilitas, SitePlan, Mitra, dan SuratCinta: frame transparan, warna komponen rgb(247, 236, 214), overflow 0, tanpa error konsol.
- Status: done

### [2026-12-29] Progress #481: Kembalikan frame navbar seperti semula dengan elemen #f7ecd6

- Context: Pengguna meminta seluruh navbar dikembalikan seperti semula, tetap memakai #f7ecd6 untuk elemen dan komponen di semua halaman.
- Changes: `styles.css` dan `index.html` dikembalikan ke kondisi sebelum commit d0034b1 sehingga frame, gradient, border, shadow, dan guard inline navbar kembali seperti semula. `styles.css` ditambah override terpisah khusus warna komponen menjadi #f7ecd6 tanpa mengubah frame. `index.html` memperbarui query aset ke `v=20261229_navbar_original_cream_components`.
- Verification: `node css_check.js` (`{ depth: 0, bad: [], bytes: 1184356 }`), `node --check app.js`, `node --check server.js` lulus. Playwright Chrome: frame navbar dan bottom bar kembali gradient hijau, komponen rgb(247, 236, 214), CTA Site Plan berlatar #f7ecd6, overflow 0 di 360/375/390/414 px, tanpa error konsol.
- Status: done

### [2026-12-29] Progress #482: Kembalikan bottom bar seperti semula

- Context: Pengguna meminta bottom bar dikembalikan ke tampilan semula setelah navbar utama dipulihkan.
- Changes: `styles.css` menghapus override warna komponen untuk `.landing-bottom-bar` (tab, ikon aktif, teks aktif, CTA Site Plan) dan `.room-bottom-bar`, sehingga gradient, lingkaran emas aktif, teks, dan tombol kembali ke gaya asli. Override komponen navbar atas dan halaman lain tetap dipertahankan. `index.html` memperbarui query aset ke `v=20261229_navbar_original_bottom_bar`.
- Verification: `node css_check.js` (`{ depth: 0, bad: [], bytes: 1181487 }`), `node --check app.js`, `node --check server.js` lulus. Playwright Chrome: tab bawah kembali rgba(247, 236, 214, 0.72), teks aktif rgb(223, 185, 109), ikon aktif gradient emas, CTA Site Plan gradient hijau, overflow 0 di 360/375/390/414 px, tanpa error konsol.
- Status: done

### [2026-12-29] Progress #483: Rapikan kolom tabel mitra-reward-table

- Context: Tabel `mitra-reward-table` di halaman Mitra tampak tidak rapi karena lebar kolom tidak seimbang, isi baris tidak sejajar vertikal, dan label kolom Jalur tidak sejajar dengan pill.
- Changes: `styles.css` menyetel grid `.mrt-row` menjadi kolom proporsional `minmax(140px, 0.9fr) minmax(0, 1.8fr) minmax(150px, 0.9fr)`, `align-items: center`, dan padding konsisten. Header Jalur dibuat rata kanan mengikuti pill, semua sel diberi `min-width: 0`, deskripsi boleh wrap, dan aturan mobile memakai kolom proporsional dengan gap 8px. `index.html` memperbarui query aset ke `v=20261229_mitra_reward_table_grid`.
- Verification: `node css_check.js` (`{ depth: 0, bad: [], bytes: 1181821 }`), `node --check app.js`, `node --check server.js` lulus. Playwright Chrome: kolom header dan isi sejajar di 1456px dan 390px, overflow 0, tanpa error konsol.
- Status: done

### [2026-12-29] Progress #484: Samakan tampilan pendaftaran mitra desktop dengan mobile

- Context: Halaman pendaftaran mitra di desktop berbeda dari mobile (tanpa header subpage, kartu luar putih, pil peran tampil, form dua kolom, gaya kartu dan checkbox berbeda).
- Changes: `styles.css` memindahkan blok gaya pendaftaran mitra keluar dari media query max-width 767.98px sehingga berlaku di semua lebar, lalu menambah media min-width 768px yang membatasi `#mitraRegisterView` ke kolom tengah 480px, menampilkan header subpage fixed dengan tombol kembali dan judul tengah, serta menyembunyikan badge peran. `index.html` memperbarui query aset ke `v=20261229_mitra_register_mobile_layout`.
- Verification: `node css_check.js` (`{ depth: 0, bad: [], bytes: 1182582 }`), `node --check app.js`, `node --check server.js` lulus. Playwright Chrome 1440px dan 390px: header hijau dengan tombol kembali, kartu panduan 22px, form satu kolom, pil peran tersembunyi, checkbox bulat, tombol submit hijau #11332a, overflow 0 di 360/375/390/414/768/1024/1440px, tanpa error konsol.
- Status: done

### [2026-12-29] Progress #485: Samakan transisi Site Plan ke Detail Unit dan buat pendaftaran mitra auto layout

- Context: Transisi Site Plan ke Detail Unit hanya memakai leaf drift, berbeda dari transisi shoji antar halaman. Halaman pendaftaran mitra desktop juga masih berupa kolom sempit 480px sehingga banyak ruang kosong.
- Changes: `app.js` menggeneralisasi `runShojiGsapTransition` dengan opsi oldEl, newEl, dir, meta, dan onCover, menambah wrapper transisi shoji pada `openUnitDetail` dengan judul crest Detail Unit, serta menghapus pemanggilan loader ganda di `closeUnitDetail` saat kembali ke tab. `styles.css` mengubah layout desktop pendaftaran mitra menjadi fluid penuh dengan grid auto-fit kolom form minimal 320px, padding clamp, dan kartu panduan dua kolom pada layar 1000px ke atas. `index.html` memperbarui query aset styles.css dan app.js.
- Verification: `node css_check.js` (`{ depth: 0, bad: [], bytes: 1183767 }`), `node --check app.js`, `node --check server.js` lulus. Playwright Chrome: transisi Site Plan ke Detail Unit memakai layer shoji covering, crest Detail Unit, lalu revealing; kembali ke Site Plan memakai transisi Site Plan; tanpa error. Pendaftaran mitra: form 3 kolom di 1280/1440px, 2 kolom di 768/900/1024px, 1 kolom di 390px; panduan dua kolom mulai 1000px; overflow 0 di 360/375/390/414/768/1024/1440px.
- Status: done

### [2026-12-29] Progress #486: Samakan transisi subhalaman Mitra dengan transisi Beranda

- Context: Perpindahan Hub Mitra ke halaman pendaftaran dan kembali masih memakai leaf drift dan swap instan, sehingga bisa tampak berbeda dari transisi shoji Beranda dan sempat menampilkan formulir di bawah blades yang belum selesai.
- Changes: `app.js` menambah `runShojiSubpageTransition` berbasis `runShojiGsapTransition`, memakai transisi shoji untuk buka/tutup pendaftaran Mitra dengan crest yang sesuai, dan mengantrekan aksi subhalaman atau tab yang dipicu saat transisi masih berjalan lewat `pendingLeafAction` serta `runPendingLeafTransition`. `openUnitDetail` ikut memakai antrean dan helper yang sama. `index.html` memperbarui query `app.js`.
- Verification: `node --check app.js`, `node --check server.js` lulus; `node css_check.js` `{ depth: 0, bad: [], bytes: 1183767 }`. Playwright Chrome desktop 1440px dan mobile 390px: buka/tutup pendaftaran memakai shoji covering lalu revealing, klik daftar saat reveal tab Mitra diantrekan tanpa glitch, overflow 0, error 0. Regresi Site Plan ke Detail Unit dan kembali tetap berjalan.
- Status: done

### [2026-12-29] Progress #487: Tampilkan kembali navbar desktop di halaman Mitra

- Context: Navbar desktop hilang di halaman Mitra karena `canShowLandingNavbar` tidak memasukkan tab Mitra, dan header subpage pendaftaran memakai posisi fixed sehingga menutupi navbar saat ditampilkan.
- Changes: `app.js` mengizinkan `Mitra` pada navbar desktop. `styles.css` mengubah header subpage pendaftaran Mitra di desktop menjadi sticky di dalam area scroll tepat di bawah navbar, menghapus padding-top 77px khusus desktop agar tidak ada celah, dan mempertahankan header fixed mobile. `index.html` memperbarui query `styles.css` dan `app.js`.
- Verification: `node --check app.js`, `node --check server.js` lulus; `node css_check.js` `{ depth: 0, bad: [], bytes: 1183799 }`. Playwright Chrome 768/900/1024/1280/1440px: navbar grid tampil di Hub dan pendaftaran, header sekunder mulai tepat di bawah navbar tanpa tumpang tindih, overflow 0, error 0. Mobile 390px: navbar tetap tersembunyi, header fixed dan padding 77px tidak berubah, overflow 0.
- Status: done

### [2026-12-29] Progress #488: Satukan navbar desktop halaman Mitra dan pendaftaran

- Context: Header subpage pendaftaran Mitra tampil sebagai bar hijau kedua di bawah navbar desktop sehingga terlihat bertumpuk.
- Changes: `index.html` menambah tombol kembali khusus desktop di dalam halaman pendaftaran Mitra dan memperbarui query `styles.css`. `styles.css` menyembunyikan header subpage pendaftaran pada desktop, menghapus padding-top 77px, dan menampilkan tombol pil Kembali ke Info Kemitraan di atas kartu. Mobile tetap memakai header subpage fixed dengan tombol kembali bawaan.
- Verification: `node --check app.js`, `node --check server.js` lulus; `node css_check.js` `{ depth: 0, bad: [], bytes: 1184380 }`. Playwright Chrome 768/900/1024/1280/1440px: hanya satu header terlihat di Hub dan pendaftaran, tombol kembali desktop aktif dan mengembalikan ke Hub via transisi shoji, overflow 0, error 0. Mobile 360/390/414px: navbar tersembunyi, header subpage tetap tampil, tombol kembali desktop tersembunyi, overflow 0.
- Status: done

### [2026-12-29] Progress #489: Perbaiki bottom bar, booking login, dan navbar Mitra

- Context: Bottom bar Detail Unit bocor karena sisa inline transform dari tween GSAP di luar timeline, padding bar Site Plan/Detail Unit tidak mengikuti `--page-max`, booking desktop sempit, kartu skema pembayaran Detail Unit masih tampil, booking belum wajib login, dan navbar Mitra desktop belum seragam dengan mobile.
- Changes: `app.js` memindahkan tween panel/stagger ke timeline shoji agar `clearProps` membersihkan transform, menggate `startUnitBooking`/`proceedBooking` ke login dengan lanjutan `afterLogin: 'booking'`, mengisi form booking dari session termasuk domisili, serta memvalidasi dan mengirim nama saat registrasi. `db.js` dan `server.js` menambah kolom/migrasi `name` serta validasi dan respons nama di register, login, dan me. `index.html` menghapus `.ud-payment-scheme-card`, menambah input Nama dan baris Nama akun, memberi area grid booking, memperbarui query aset. `styles.css` memakai `var(--page-max)` untuk gutter/max-width terkait, menghapus CSS kartu skema, membuat grid booking desktop, dan menampilkan header subpage Mitra yang sama dengan mobile di desktop.
- Verification: `node --check app.js`, `node --check server.js`, `node --check admin.js`, `node --check db.js` lulus; `node css_check.js` `{ depth: 0, bad: [], bytes: 1185716 }`. API register/login/me mengembalikan nama `Budi Santoso`; nama 1 karakter ditolak `invalid_name`. Playwright Chrome: bar Detail Unit sejajar konten dengan gap 24px di 768/1024/1440/1687px, transform none; gate login tampil sebelum booking; registrasi dan login membuka wizard terisi nama, handphone, email, domisili; grid booking 2 kolom di 1024/1440/1687px, 1 kolom max 760px di 768px, bertumpuk di 360/375/390/414px; header Mitra 768/1440px sama dengan 390px; overflow horizontal dokumen/shell 0 dan error konsol 0.
- Status: done

### [2026-12-29] Progress #490: Perbesar tipografi dan target sentuh form serta Site Plan

- Context: Audit persona menemukan input booking 13.5px, label form 11px, opsi/consent 11-12.5px, chip paket dan tombol kembali Site Plan sedikit di bawah 44px.
- Changes: `styles.css` menaikkan input booking dan auth menjadi 16px dengan tinggi minimum 48px, label 12.5px, opsi booking 56px dengan radio/checkbox 20px, teks opsi 12.5-14px, chip paket Site Plan 48px, tombol kembali Site Plan 46px, dan pil klaster minimal 44px. `index.html` memperbarui query `styles.css`.
- Verification: `node --check app.js`, `node --check server.js`, `node --check admin.js`, `node --check db.js` lulus; `node css_check.js` `{ depth: 0, bad: [], bytes: 1187062 }`. Playwright Chrome 360/375/390/414 dan 768/1024/1440/1687px: overflow dokumen, shell, dan booking 0, error konsol 0, grid booking tetap 2 kolom desktop dan bertumpuk mobile, input booking 16px tinggi 48px, chip paket 48px, tombol kembali 46px.
- Status: done

### [2026-12-29] Progress #491: Samakan frame login, daftar, booking dengan Beranda dan kunci data akun

- Context: Halaman login, daftar, dan booking memakai kolom sempit atau padding berbeda dari Beranda di desktop. Data pemesan di booking juga masih bisa diedit walau sudah diambil dari akun.
- Changes: `styles.css` memakai frame `var(--page-max)` dengan gutter `var(--page-pad-x)` untuk auth dan booking, membuat login/daftar dua kolom grid di 960px ke atas dengan kartu hero hijau di kiri dan form di kanan, serta meratakan lebar booking dengan Beranda. `index.html` menandai input `bwName/bwPhone/bwEmail/bwCity` readonly dan menambah badge serta catatan data dari akun. `app.js` memprioritaskan data sesi saat mengisi dan membaca data pemesan, mengunci input saat wizard dibuka, dan tidak memfokuskan input readonly.
- Verification: `node --check app.js`, `node --check server.js`, `node --check admin.js`, `node --check db.js` lulus; `node css_check.js` `{ depth: 0, bad: [], bytes: 1191324 }`. Playwright Chrome 360/375/390/414/768/1024/1440/1687px: frame auth dan booking sejajar Beranda (1440px x60 lebar 1320, konten x84 lebar 1272; 1687px x183.5 lebar 1320; 1024px gutter 24), login/daftar 2 kolom di 960px ke atas, booking 2 kolom di 1024px ke atas dan 1 kolom di 768px, overflow dokumen/auth/booking 0, error konsol 0. Mutasi nilai input lewat DOM tetap menghasilkan data pemesan dari sesi dan gate login ke booking tetap lulus.
- Status: done

### [2026-12-29] Progress #492: Rapikan tombol kartu konfirmasi booking

- Context: Tombol `bw-card-confirm` tampil inline-block dengan max-width 420px sehingga berdampingan di kiri dan menyisakan ruang kosong besar di kanan kartu.
- Changes: `styles.css` menghapus batas max-width 420px dan mengubah `.bw-card-confirm` menjadi flex wrap. Eyebrow, consent, dan status memenuhi satu baris penuh, dua tombol memakai `flex: 1 1 300px` tanpa max-width sehingga mengisi lebar kartu secara merata dan bertumpuk penuh di mobile. `index.html` memperbarui query `styles.css`.
- Verification: `node --check app.js`, `node --check server.js`, `node --check admin.js`, `node --check db.js` lulus; `node css_check.js` `{ depth: 0, bad: [], bytes: 1191899 }`. Playwright Chrome 360/375/390/414/768/1024/1440/1687px: tombol mengisi penuh kartu, 2 kolom sama lebar di 768px ke atas (1440px masing-masing 613px dari kartu 1272px), bertumpuk di 360-414px, overflow 0, error konsol 0.
- Status: done

### [2026-12-29] Progress #493: Sinkronisasi KPR ke Booking Wizard dan perbaikan iOS Safari

- Context: Skema KPR dan hasil simulasi Detail Unit belum terbawa ke Booking Wizard, serta audit iOS Safari menemukan input mobile < 16px, hilangnya `viewport-fit=cover`, `100vh`, dan 35 `backdrop-filter` tanpa prefix `-webkit-`.
- Changes: `app.js` menyinkronkan `detailCalcScheme` dan `kprSimulation` ke `buildBookingOrder()`, memperbarui `#bwPrice` dan `#bwKprSummaryRow` saat membuka atau mengganti skema di `openBookingWizard()`, dan menyertakan estimasi KPR di `buildBookingSummaryText()`. `index.html` menambah `viewport-fit=cover`, `#bwKprSummaryRow`, serta memperbarui query `styles.css` dan `app.js`. `styles.css` menaikkan `.map-filter-select`, `.kpr-sim-percent input`, dan `.kpr-sim-suffix input` ke `16px` (`44px` untuk select), menambah `100dvh` setelah `100vh`, dan menambah `-webkit-backdrop-filter` pada 35 aturan.
- Verification: `node --check app.js`, `node --check server.js`, `node --check admin.js` lulus; `node css_check.js` `{ depth: 0, bad: [], bytes: 1193353 }`. Playwright Chromium 1024/1280/1440px: Booking Wizard otomatis memilih `kpr`, `#bwPrice` `Rp 733.000.000`, `#bwKprSummaryRow` tampil (`DP 30% · 15 thn · Rp 4.756.500/bln`), overflow 0. Mobile 360/390px: semua input teks/angka/select >= 16px, `viewport-fit=cover` aktif, overflow 0, error non-jaringan 0.
- Status: done

### [2026-12-29] Progress #494: Samakan layout mobile Kurasi Hidup Tenang dengan bento desktop

- Context: Pada mobile dan tablet, frame `#secNilaiLebihInvestasi` (Kurasi Hidup Tenang) bertumpuk menjadi 1 atau 2 kolom, berbeda dengan komposisi bento 12 kolom desktop.
- Changes: `styles.css` mengubah breakpoint `@media (min-width: 768px) and (max-width: 1023px)` dan `@media (max-width: 767px)` pada `#panelBeranda #secNilaiLebihInvestasi` agar tetap memakai grid bento 12 kolom (atas: Skala Tenang 6 col, Clubhouse 3 col, Booking Fee 3 col span 2 row; bawah: Sukoharjo 4 col, Interior 5 col) dengan skala tipografi, padding, dan tinggi proporsional untuk mobile. `index.html` memperbarui query `styles.css`.
- Verification: `node css_check.js` `{ depth: 0, bad: [], bytes: 1198264 }`. Playwright Chromium 360/375/390/414/768/1440px: 12 kolom bento sejajar baris atas dan bawah, `docOverflow: 0`, `gridOverflow: 0`, error 0; screenshot 390px terverifikasi visual.
- Status: done

### [2026-12-30] Progress #495: Lapisan proyek modular, config-driven, multi-proyek, dan admin proyek

- Context: Situs perlu dijadikan template modular multi-proyek tanpa menghapus fitur dan animasi lama, dengan data proyek tervalidasi dari database dan admin.
- Changes: Menambah `config/project-schema.js`, `config/promo-engine.js`, `config/motion-presets.js`, `config/projects/the-park-sukoharjo.json`, `lib/project-routes.js`, `project-runtime.js`, `motion.css`; memperluas `db.js` dengan tabel `projects`, `project_promos`, `project_media`, `project_snapshots` dan migrasi `project_id` di `lots`; menyambungkan API proyek publik dan admin di `server.js`; menambah hook peta di `app.js`; memuat bootstrap proyek dan versi aset baru di `index.html`; menambah tab Proyek di `admin.html`, `admin.js`, `admin.css` (form lengkap, promo, media upload, siteplan, section, snapshot, clone, export/import, pratinjau iframe); menambah `tests/project-layer.test.js` dan `docs/PROJECT_ARCHITECTURE.md`.
- Verification: `node --check` lulus untuk semua file JS; `npm test` 11/11 lulus; Playwright Chrome headless pada 360/375/390/414/1366 px overflow 0, runtime proyek aktif, promo/banner/badge/siteplan config/FAQ/legal/testimoni tampil, admin desktop dan 375 px simpan draft serta pratinjau iframe berhasil; error konsol hanya dari request eksternal yang diblokir jaringan.
- Status: done

### [2026-12-30] Progress #496: Template brosur Desember Golden Deals Andara Property Klaten

- Context: Situs perlu mengikuti brosur PDF Desember Golden Deals dengan data hanya dari brosur, tanpa mengubah situs The Park Townhouse.
- Changes: Menambah template `brochure` di `config/project-schema.js` (validasi dan sanitasi data brosur), seed `config/projects/andara-property-klaten.json`, serta `brochure.html`, `brochure.css`, `brochure.js` dengan seluruh section brosur dan bottom bar mobile. `db.js` kini men-seed semua JSON di `config/projects`; `server.js` memilih template dari slug default atau `?slug=`; `admin.js` memakai URL pratinjau sesuai template. Aset PDF disalin ke `assets/andara/`. Test dan dokumen arsitektur diperbarui.
- Verification: `node --check` lulus untuk brochure.js, config/project-schema.js, db.js, server.js, admin.js; `npm test` 12/12 lulus; Playwright Chrome headless 360/375/390/414 px bottom bar tampil, target sentuh minimal 44 px, overflow 0, error aplikasi 0; 1366 px overflow 0; pratinjau admin iframe brosur tampil.
- Status: done

### [2026-12-30] Progress #497: Sinkronisasi detail brosur PDF Desember Golden Deals

- Context: Memastikan data dan tampilan `brochure` sesuai 100% dengan PDF brosur `November Golden Deals — Andara Property Klaten Master Draft` (isi Desember Golden Deals).
- Changes: Menambah `phone` dan `facebook` pada skema kontak brosur di `config/project-schema.js`; melengkapi kontak (`0882-0073-92379`, Facebook `Andara Property`), akses `Stadion Trikoyo` (4 menit) di Tegalyoso, dan harga acuan Tipe 30 + Tanah 70+ m² di `config/projects/andara-property-klaten.json`; merender `brand.logo`, telepon, dan Facebook di `brochure.js`; menambah favicon dan versi aset baru di `brochure.html`; menyinkronkan SQLite lokal.
- Verification: `node --check` lulus untuk `brochure.js`, `config/project-schema.js`, `db.js`, `server.js`, `admin.js`; `npm test` 12/12 lulus; Playwright Chrome headless pada 360/375/390/414/1366 px `docOverflow: 0`, `logoOk: true`, bottom bar 63 px di mobile, FAQ toggle aktif, `errors: []`, `notFound: []`.
- Status: done

### [2026-12-30] Progress #498: Audit penuh brosur Desember Golden Deals dan sinkronisasi DB

- Context: Memastikan 100% data website hanya berasal dari brosur PDF (menghapus FAQ yang tidak ada di brosur), menyamakan copy hero lokasi, dan memperbaiki spasi `splitHeadline`.
- Changes: `config/projects/andara-property-klaten.json` menyelaraskan teks `Puri Alam Gayamprit` ("Dua lokasi emas dalam kota Klaten") dan mengosongkan `faq`; `brochure.js` menambah spasi di `splitHeadline`; `brochure.html` memperbarui versi `brochure.js`; SQLite lokal disinkronkan.
- Verification: `node --check brochure.js`, `npm test` 12/12 lulus; Chrome DevTools di `http://localhost:3499/` (mobile 502px dan desktop 1368px) zero console errors, `faqHidden: true`, `docOverflow <= 0`, bottom bar 64px dengan target sentuh 63px.
- Status: done
