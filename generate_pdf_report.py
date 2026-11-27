# -*- coding: utf-8 -*-
import base64
import os
import subprocess

brain_dir = r"C:\Users\ASUS\.gemini\antigravity\brain\2e99fcad-0688-480b-88cb-e06300881e3a"
output_html = os.path.join(os.getcwd(), "laporan_harian_27_nov.html")
output_pdf = os.path.join(os.getcwd(), "Laporan_Harian_Divisi_IT_27_November_2026.pdf")

def get_base64_img(filename):
    p = os.path.join(brain_dir, filename)
    if os.path.exists(p):
        with open(p, "rb") as f:
            return "data:image/png;base64," + base64.b64encode(f.read()).decode("utf-8")
    return ""

img_map = get_base64_img("beranda_map_enlarged_fixed.png")
img_nearby = get_base64_img("beranda_nearby_17_verified.png")
img_mitra_hub = get_base64_img("mitra_hub_action_cards_verified.png")
img_mitra_reg = get_base64_img("mitra_register_subpage_verified.png")

html_content = f"""<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<title>Laporan Harian Divisi IT — 27 November 2026</title>
<style>
  @page {{
    size: A4 portrait;
    margin: 16mm 14mm 16mm 14mm;
    @top-right {{
      content: "CONFIDENTIAL INTERNAL • Laporan Harian Divisi IT • 27 November 2026";
      font-size: 8pt;
      font-family: 'Segoe UI', Arial, sans-serif;
      color: #64748b;
    }}
    @bottom-center {{
      content: "— PT Andara Rejo Makmur —";
      font-size: 8pt;
      font-family: 'Segoe UI', Arial, sans-serif;
      color: #64748b;
    }}
  }}

  * {{
    box-sizing: border-box;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }}

  body {{
    font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, Helvetica, Arial, sans-serif;
    font-size: 9.2pt;
    line-height: 1.45;
    color: #1e293b;
    margin: 0;
    padding: 0;
    background: #fff;
  }}

  .doc-header {{
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    border-bottom: 2px solid #0f2942;
    padding-bottom: 12px;
    margin-bottom: 16px;
  }}

  .brand-block {{
    display: flex;
    align-items: center;
    gap: 10px;
  }}

  .brand-logo-text {{
    display: flex;
    flex-direction: column;
  }}

  .brand-logo-title {{
    font-size: 11pt;
    font-weight: 800;
    letter-spacing: 0.5px;
    color: #0f2942;
    text-transform: uppercase;
  }}

  .brand-logo-sub {{
    font-size: 7.5pt;
    font-weight: 600;
    color: #64748b;
    letter-spacing: 0.3px;
  }}

  .header-meta {{
    text-align: right;
  }}

  .confidential-tag {{
    display: inline-block;
    font-size: 7pt;
    font-weight: 800;
    color: #b91c1c;
    background: #fef2f2;
    padding: 2px 6px;
    border-radius: 3px;
    border: 1px solid #fecaca;
    letter-spacing: 0.5px;
    margin-bottom: 3px;
  }}

  .header-doc-num {{
    font-size: 8pt;
    font-weight: 600;
    color: #475569;
  }}

  .main-title-block {{
    text-align: center;
    margin-bottom: 18px;
  }}

  .main-title-block h1 {{
    font-size: 14pt;
    font-weight: 800;
    color: #0f2942;
    margin: 0 0 4px 0;
    text-transform: uppercase;
    letter-spacing: 0.3px;
  }}

  .main-title-block h2 {{
    font-size: 10pt;
    font-weight: 700;
    color: #1e3a8a;
    margin: 0 0 4px 0;
  }}

  .main-title-block p {{
    font-size: 8.5pt;
    color: #475569;
    margin: 0;
    font-style: italic;
  }}

  h3.section-heading {{
    font-size: 10.5pt;
    font-weight: 800;
    color: #0f2942;
    border-left: 4px solid #1e3a8a;
    padding-left: 8px;
    margin: 18px 0 10px 0;
    text-transform: uppercase;
    letter-spacing: 0.3px;
  }}

  table {{
    width: 100%;
    border-collapse: collapse;
    margin-bottom: 14px;
    font-size: 8.2pt;
    page-break-inside: auto;
  }}

  tr {{
    page-break-inside: avoid;
    page-break-after: auto;
  }}

  th {{
    background-color: #1a365d;
    color: #ffffff;
    font-weight: 700;
    text-align: left;
    padding: 6px 8px;
    border: 1px solid #1a365d;
    font-size: 8pt;
    letter-spacing: 0.2px;
  }}

  td {{
    padding: 5.5px 8px;
    border: 1px solid #cbd5e1;
    vertical-align: top;
    line-height: 1.35;
  }}

  tbody tr:nth-child(even) {{
    background-color: #f8fafc;
  }}

  .badge-selesai {{
    display: inline-block;
    background-color: #dcfce7;
    color: #15803d;
    font-weight: 800;
    font-size: 7.5pt;
    padding: 2px 6px;
    border-radius: 3px;
    border: 1px solid #86efac;
  }}

  .badge-final {{
    display: inline-block;
    background-color: #dbeafe;
    color: #1d4ed8;
    font-weight: 800;
    font-size: 7.5pt;
    padding: 2px 6px;
    border-radius: 3px;
    border: 1px solid #93c5fd;
  }}

  .badge-rencana {{
    display: inline-block;
    background-color: #fef3c7;
    color: #b45309;
    font-weight: 800;
    font-size: 7.5pt;
    padding: 2px 6px;
    border-radius: 3px;
    border: 1px solid #fde68a;
  }}

  .p-narrative {{
    text-align: justify;
    margin-bottom: 10px;
    line-height: 1.45;
  }}

  .page-break {{
    page-break-before: always;
  }}

  .sign-off-block {{
    margin-top: 24px;
    display: flex;
    justify-content: flex-end;
    page-break-inside: avoid;
  }}

  .sign-box {{
    width: 250px;
    text-align: center;
    border: 1px solid #e2e8f0;
    padding: 14px;
    background: #f8fafc;
    border-radius: 6px;
  }}

  .sign-title {{
    font-size: 8pt;
    color: #64748b;
    margin-bottom: 40px;
    text-transform: uppercase;
    font-weight: 600;
  }}

  .sign-name {{
    font-size: 10pt;
    font-weight: 800;
    color: #0f2942;
    text-decoration: underline;
  }}

  .sign-dept {{
    font-size: 8pt;
    font-weight: 600;
    color: #475569;
  }}

  .evidence-grid {{
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
    margin-top: 10px;
  }}

  .evidence-card {{
    border: 1px solid #cbd5e1;
    border-radius: 4px;
    padding: 8px;
    background: #fff;
    page-break-inside: avoid;
  }}

  .evidence-img {{
    width: 100%;
    height: auto;
    border: 1px solid #e2e8f0;
    border-radius: 3px;
    display: block;
    margin-bottom: 6px;
  }}

  .evidence-caption {{
    font-size: 7.5pt;
    color: #334155;
    line-height: 1.3;
    font-weight: 500;
  }}

  .note-box {{
    background: #f1f5f9;
    border-left: 3px solid #64748b;
    padding: 8px 10px;
    font-size: 7.8pt;
    color: #334155;
    margin: 8px 0 12px 0;
    line-height: 1.4;
  }}
</style>
</head>
<body>

<!-- HEADER -->
<div class="doc-header">
  <div class="brand-block">
    <div class="brand-logo-text">
      <span class="brand-logo-title">PT ANDARA REJO MAKMUR</span>
      <span class="brand-logo-sub">Developer & Management Ecosystem • Jawa Tengah</span>
    </div>
  </div>
  <div class="header-meta">
    <div><span class="confidential-tag">CONFIDENTIAL INTERNAL</span></div>
    <div class="header-doc-num">Dokumen: IT-LH-27-NOV-2026</div>
    <div style="font-size: 7.5pt; color: #64748b;">Tanggal: 27 November 2026</div>
  </div>
</div>

<!-- TITLE -->
<div class="main-title-block">
  <h1>LAPORAN HARIAN DIVISI IT</h1>
  <h2>THE PARK TOWNHOUSE & DEVELOPER SALES OS</h2>
  <p>Harmonisasi Modul Kemitraan (Referral, Sales & Kreator), Infrastruktur Peta Interaktif & Rekayasa Landing Page Beranda</p>
</div>

<!-- IDENTITAS LAPORAN (WAJIB PALING ATAS) -->
<h3 class="section-heading">Identitas Laporan</h3>
<table>
  <thead>
    <tr>
      <th style="width: 28%;">Parameter</th>
      <th style="width: 72%;">Keterangan Resmi</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Perusahaan / Proyek</strong></td>
      <td>PT Andara Rejo Makmur • The Park Townhouse & Developer Sales OS (Multi-Tenant Ecosystem)</td>
    </tr>
    <tr>
      <td><strong>Divisi</strong></td>
      <td>IT (Product, Architecture & Engineering)</td>
    </tr>
    <tr>
      <td><strong>Tanggal Penyusunan</strong></td>
      <td>Jumat, 27 November 2026</td>
    </tr>
    <tr>
      <td><strong>Periode Capaian</strong></td>
      <td>Jumat, 27 November 2026 — pekerjaan siklus sprint 27 November dilaporkan per tanggal hari ini</td>
    </tr>
    <tr>
      <td><strong>Nomor Laporan</strong></td>
      <td><strong>IT-LH-27-NOV-2026</strong> — laporan harian implementasi & harmonisasi arsitektur</td>
    </tr>
    <tr>
      <td><strong>Referensi Dokumen & Acuan</strong></td>
      <td>
        • Laporan Harian 23 November 2026 (IT-LH-23-NOV-2026) [R1]<br>
        • Master Blueprint Referral & Sales Partner Developer Sales OS v1.0 (24 Nov 2026) [R2]<br>
        • Adendum Rekomendasi Clipper/Live/KOL Website The Park Townhouse v1.0 (26 Nov 2026) [R3]<br>
        • Blueprint Developer Sales OS v1.5 (20 November 2026, Katalog 100 Fitur) [R4]
      </td>
    </tr>
    <tr>
      <td><strong>Status Laporan</strong></td>
      <td><span class="badge-final">FINAL / VERIFIED</span> — Implementasi kode produksi teruji dengan zero error runtime</td>
    </tr>
  </tbody>
</table>

<p class="p-narrative">
Laporan ini merangkum delapan fokus rekayasa sistem yang diselesaikan oleh Divisi IT pada 27 November 2026. Fokus utama adalah melakukan optimalisasi visual peta konektivitas regional, restrukturisasi modul kemitraan multikanal (Referral Partner, Sales Partner, dan Konten Kreator), perbaikan layout banner video beranda, serta restorasi integritas landing page publik murni dan tur virtual 7 ruang sesuai standar enterprise PT Andara Rejo Makmur.
</p>

<!-- 1. FOKUS DAN REALISASI PENGEMBANGAN -->
<h3 class="section-heading">1. Fokus dan Realisasi Pengembangan</h3>
<p class="p-narrative">
Pembaruan 27 November 2026 mencakup 8 area utama: pembesaran viewport peta Leaflet, docking filter radius & fasilitas, penambahan 17 titik fasilitas dual-distance, restrukturisasi Mitra Hub & subpage registrasi mandiri 3 peran, perbaikan layout banner video beranda, pemulihan narasi Tur 7 Ruang, dan restorasi landing page beranda publik murni.
</p>

<table>
  <thead>
    <tr>
      <th style="width: 14%;">Bagian</th>
      <th style="width: 24%;">Target / Fokus</th>
      <th style="width: 38%;">Realisasi yang Dilaporkan</th>
      <th style="width: 10%;">Status*</th>
      <th style="width: 14%;">Acuan Dokumen</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Peta & GIS</strong></td>
      <td>Pembesaran Viewport Peta Leaflet</td>
      <td>Tinggi kontainer dinaikkan 480px ke 640px (min-height 580px desktop, 480px mobile), Leaflet map resize trigger otomatis.</td>
      <td><span class="badge-selesai">SELESAI*</span></td>
      <td>Master Blueprint v1.0; F63/F98 POI Spatial</td>
    </tr>
    <tr>
      <td><strong>Peta & GIS</strong></td>
      <td>Docking Filter Radius & Fasilitas</td>
      <td>Memindahkan bar filter <code>#mapFilterDropdownBar</code> ke bawah frame peta. Peta kini bersih tanpa elemen yang menutupi marker atas.</td>
      <td><span class="badge-selesai">SELESAI*</span></td>
      <td>Master Blueprint v1.0; UI Ergonomics</td>
    </tr>
    <tr>
      <td><strong>Konektivitas</strong></td>
      <td>17 Fasilitas Terdekat (Dual Distance)</td>
      <td>Integrasi 17 titik radius resmi dengan pengukuran ganda (Klaster Nagoya vs Klaster Tokyo/Osaka) + Leaflet interactive flyTo onClick.</td>
      <td><span class="badge-selesai">SELESAI*</span></td>
      <td>Master Blueprint v1.0 Bab 3; Riset Pasar Nov 2026</td>
    </tr>
    <tr>
      <td><strong>Kemitraan</strong></td>
      <td>Restrukturisasi Mitra Hub & Edukasi</td>
      <td>Halaman <code>#mitraHubView</code> diubah menjadi hub edukatif & benefit kemitraan (Peluang Karir, Skema Reward, Syarat & Ketentuan).</td>
      <td><span class="badge-selesai">SELESAI*</span></td>
      <td>Master Blueprint v1.0; Adendum v1.0 Hal 2</td>
    </tr>
    <tr>
      <td><strong>Kemitraan</strong></td>
      <td>Subpage Registrasi 3 Peran</td>
      <td>Pemisahan form pendaftaran mandiri di <code>#mitraRegisterView</code> dengan toggle tab peran (Referral Partner, Sales Partner, Konten Kreator).</td>
      <td><span class="badge-selesai">SELESAI*</span></td>
      <td>Master Blueprint v1.0 Bab 4-5; Adendum v1.0</td>
    </tr>
    <tr>
      <td><strong>Frontend Beranda</strong></td>
      <td>Eliminasi Celah Visual Banner Video</td>
      <td>Menghapus gap abu-abu/hitam di bawah banner video beranda. Header dan top photo menyatu seamlessly dengan latar cream luxury.</td>
      <td><span class="badge-selesai">SELESAI*</span></td>
      <td>Anti-Slop UI Standard; Clean Architecture</td>
    </tr>
    <tr>
      <td><strong>Pengalaman Ruang</strong></td>
      <td>Pemulihan Tur 7 Ruang</td>
      <td>Mengembalikan narasi, audio visual, dan opsi kuis Ruang Cermin (02/07) ke naskah otentik ("Ritme Pagi", "Jalan Pulang").</td>
      <td><span class="badge-selesai">SELESAI*</span></td>
      <td>Playbook SE 1.2; 7 Ruang Narrative Baseline</td>
    </tr>
    <tr>
      <td><strong>Landing Page</strong></td>
      <td>Restorasi Beranda Publik Murni</td>
      <td>Mengembalikan landing page publik tanpa hook parameter injeksi paksa. Beranda kembali anggun dengan identitas <em>"Ada Rumah Ada Rasa Pulang"</em>.</td>
      <td><span class="badge-selesai">SELESAI*</span></td>
      <td>User Acceptance Gate; Corporate Integrity</td>
    </tr>
  </tbody>
</table>
<div class="note-box">
* <strong>SELESAI*</strong>: Seluruh 8 target rekayasa telah diimplementasikan dalam kode produksi, divalidasi responsivitasnya di resolusi mobile & desktop, serta lolos pengujian runtime zero regression.
</div>

<div class="page-break"></div>

<!-- 2. REKAP PROGRESS -->
<h3 class="section-heading">2. Rekap Progress — Capaian 27 November 2026</h3>
<table>
  <thead>
    <tr>
      <th style="width: 45%;">Fokus Pengembangan</th>
      <th style="width: 15%; text-align: center;">Jumlah Item</th>
      <th style="width: 20%; text-align: center;">Selesai Dilaporkan</th>
      <th style="width: 20%; text-align: center;">Progress Harian</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>
        Infrastruktur Peta Leaflet, Docking Filter, 17 Fasilitas Dual-Distance, Mitra Hub Edukasi, Registrasi Mandiri 3 Peran, Perbaikan Layout Banner, Restorasi Tur 7 Ruang, dan Beranda Publik Murni.
      </td>
      <td style="text-align: center; font-weight: 700;">8 item</td>
      <td style="text-align: center; font-weight: 700; color: #15803d;">8 item</td>
      <td style="text-align: center; font-weight: 800; color: #15803d; background: #f0fdf4;">100% Selesai Dilaporkan</td>
    </tr>
  </tbody>
</table>
<p class="p-narrative">
<strong>Catatan Perhitungan:</strong> Persentase di atas merupakan pencapaian rekayasa harian 27 November 2026 (tercatat dalam changelog teknis Progress #121 s.d. #131). Seluruh modul yang ditugaskan telah berhasil diselesaikan secara utuh tanpa meninggalkan backlog tertunda.
</p>

<!-- 3. DETAIL CHECKLIST PENGEMBANGAN (DEV-27 s.d. DEV-34) -->
<h3 class="section-heading">3. Detail Checklist Pengembangan — DEV-27 s.d. DEV-34</h3>
<p class="p-narrative">
Kode DEV-27 s.d. DEV-34 merupakan kelanjutan kronologis dari DEV-01 s.d. DEV-18 (Laporan 17 November) dan DEV-19 s.d. DEV-26 (Laporan 23 November 2026).
</p>

<table>
  <thead>
    <tr>
      <th style="width: 9%;">Kode</th>
      <th style="width: 17%;">Area / Fitur</th>
      <th style="width: 38%;">Realisasi yang Dilaporkan</th>
      <th style="width: 11%;">Status*</th>
      <th style="width: 25%;">Acuan Dokumen</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>DEV-27</strong></td>
      <td>Leaflet Map Container Resizing</td>
      <td>Viewport <code>#berandaMapContainer</code> diperbesar menjadi 640px di desktop dan min 480px di mobile. Kontras kontur satelit diperjelas dengan overlay border rounded luxury.</td>
      <td><span class="badge-selesai">SELESAI*</span></td>
      <td>Master Blueprint v1.0 (Bab 03); F63 Regional POI Map Engine</td>
    </tr>
    <tr>
      <td><strong>DEV-28</strong></td>
      <td>Docking Filter Radius & Fasilitas</td>
      <td>Memindahkan elemen <code>#mapFilterDropdownBar</code> dari overlay bagian atas ke fixed bottom docking di bawah kanvas peta Leaflet. Menghindari tabrakan visual marker utara.</td>
      <td><span class="badge-selesai">SELESAI*</span></td>
      <td>Master Blueprint v1.0; Ergonomi Touch-Target Anti-Slop (min 44px)</td>
    </tr>
    <tr>
      <td><strong>DEV-29</strong></td>
      <td>17 Fasilitas Terdekat (Dual Distance)</td>
      <td>Menampilkan 17 lokasi terdekat lengkap dengan komparasi jarak Klaster Nagoya vs Tokyo/Osaka. Dilengkapi event handler Leaflet <code>flyTo()</code> dan highlight popup interaktif.</td>
      <td><span class="badge-selesai">SELESAI*</span></td>
      <td>Master Blueprint v1.0 Bab 03; Riset Pasar 19 Nov 2026; F63/F98</td>
    </tr>
    <tr>
      <td><strong>DEV-30</strong></td>
      <td>Restrukturisasi Mitra Hub Edukatif</td>
      <td>Mengubah <code>#mitraHubView</code> menjadi pusat edukasi kemitraan komprehensif: transparansi komisi, benefit, alur verifikasi, serta action card menuju pendaftaran per peran.</td>
      <td><span class="badge-selesai">SELESAI*</span></td>
      <td>Master Blueprint v1.0 Bab 04 & 05; Adendum Kreator v1.0 Hal 2</td>
    </tr>
    <tr>
      <td><strong>DEV-31</strong></td>
      <td>Subpage Registrasi Mandiri 3 Peran</td>
      <td>Membangun subpage <code>#mitraRegisterView</code> lengkap dengan tab selector (Referral Partner, Sales Partner, Konten Kreator), input form tervalidasi, dan submit handler terarah.</td>
      <td><span class="badge-selesai">SELESAI*</span></td>
      <td>Master Blueprint v1.0 Bab 04; Adendum v1.0; F91 RBAC Ecosystem</td>
    </tr>
    <tr>
      <td><strong>DEV-32</strong></td>
      <td>Eliminasi Celah Visual Banner Video</td>
      <td>Mengatasi clipping gap pada <code>#berandaTopVideoBanner</code>. Menghapus ruang kosong di bawah viewport video sehingga transisi ke section berikutnya menyatu mulus.</td>
      <td><span class="badge-selesai">SELESAI*</span></td>
      <td>Anti-Slop UI Standard; Clean Presentation Architecture</td>
    </tr>
    <tr>
      <td><strong>DEV-33</strong></td>
      <td>Restorasi Narasi Asli Tur 7 Ruang</td>
      <td>Memulihkan Ruang Cermin (02/07) ke narasi asli ("Pagi seperti apa yang ingin Anda bangun?"), mengembalikan mood audio, dan mengisolasi logika eksperimental.</td>
      <td><span class="badge-selesai">SELESAI*</span></td>
      <td>Playbook SE 1.2 Bab 5; Filosofi Hospitality The Park Townhouse</td>
    </tr>
    <tr>
      <td><strong>DEV-34</strong></td>
      <td>Restorasi Beranda Publik Murni</td>
      <td>Mengembalikan landing page publik ke struktur murni ("Ada Rumah Ada Rasa Pulang"), menjamin kenyamanan akses organik calon konsumen non-kampanye.</td>
      <td><span class="badge-selesai">SELESAI*</span></td>
      <td>Corporate Marketing Standard; Zero Slop Interface Policy</td>
    </tr>
  </tbody>
</table>

<!-- 4. POSISI PEKERJAAN AKHIR PELAPORAN -->
<h3 class="section-heading">4. Posisi Pekerjaan Akhir Pelaporan</h3>
<table>
  <thead>
    <tr>
      <th style="width: 20%;">Kategori</th>
      <th style="width: 45%;">Posisi yang Dilaporkan</th>
      <th style="width: 35%;">Verifikasi / Tindak Lanjut</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Frontend UI/UX</strong></td>
      <td>Viewport Leaflet 640px, docking filter bar di bawah peta, grid 17 fasilitas dual distance responsif, dan layout banner video seamless.</td>
      <td>Telah divalidasi melalui automated browser inspection pada resolusi mobile (390px-440px) & desktop (1440px).</td>
    </tr>
    <tr>
      <td><strong>Kemitraan & Routing</strong></td>
      <td>Mitra Hub edukatif (<code>#mitraHubView</code>) dan Form Registrasi (<code>#mitraRegisterView</code>) terintegrasi dengan validasi data mandiri.</td>
      <td>Navigasi bolak-balik via tombol back navbar dan submit form teruji bebas error runtime.</td>
    </tr>
    <tr>
      <td><strong>Data & Spatial Engine</strong></td>
      <td>17 POI fasilitas terpetakan secara presisi dengan marker SVG kustom, tooltip radius, dan integrasi flyTo kamera koordinat.</td>
      <td>Akurasi koordinat sinkron terhadap master data GIS regional Sukoharjo.</td>
    </tr>
    <tr>
      <td><strong>Integritas Kode (DevOps)</strong></td>
      <td>Seluruh pembaruan telah dikomit ke Git repository lokal dengan dokumentasi Progress #121 s.d. #131 pada <code>progress.md</code>.</td>
      <td>Build production bersih, status branch sinkron, dan server lokal beroperasi stabil di port 8085.</td>
    </tr>
  </tbody>
</table>

<div class="page-break"></div>

<!-- 5. RINGKASAN LAPORAN PENGEMBANGAN & DAMPAK BISNIS -->
<h3 class="section-heading">5. Ringkasan Laporan Pengembangan</h3>
<p class="p-narrative">
<strong>Ringkasan Eksekutif:</strong> Pengembangan pada 27 November 2026 menandai pencapaian penting dalam menyelaraskan arsitektur perangkat lunak dengan kebutuhan strategis pemasaran dan operasional PT Andara Rejo Makmur. Restrukturisasi modul kemitraan membuka gerbang akuisisi mitra baru (Referral, Sales, dan Kreator) secara tertib dan transparan. Sementara itu, modernisasi visual peta dan 17 fasilitas terdekat memberikan keyakinan kuat kepada calon pembeli mengenai keunggulan konektivitas kawasan The Park Townhouse Sukoharjo.
</p>

<table>
  <thead>
    <tr>
      <th style="width: 25%;">Parameter</th>
      <th style="width: 35%;">Sebelum Pembaruan (26 Nov 2026)</th>
      <th style="width: 40%;">Setelah Pembaruan (27 Nov 2026)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Tampilan Peta Kawasan</strong></td>
      <td>Tinggi terbatas (480px), filter dropdown menutupi marker atas peta, visual terpotong.</td>
      <td>Viewport luas (640px), filter bar di-docking di bawah peta, marker terlihat jelas tanpa halangan.</td>
    </tr>
    <tr>
      <td><strong>Akurasi Lokasi Sekitar</strong></td>
      <td>Data fasilitas generik, jarak tunggal tidak membedakan posisi gerbang kedua klaster.</td>
      <td>17 titik terverifikasi dengan dual-distance presisi (Nagoya vs Tokyo/Osaka) + fitur flyTo interaktif.</td>
    </tr>
    <tr>
      <td><strong>Arsitektur Kemitraan</strong></td>
      <td>Halaman mitra langsung menyajikan form pendaftaran tanpa penjelasan benefit & skema reward.</td>
      <td>Alur 2 tahap: Mitra Hub edukatif (transparansi komisi) diikuti Subpage Registrasi Khusus 3 peran.</td>
    </tr>
    <tr>
      <td><strong>Konektivitas Kreator/KOL</strong></td>
      <td>Belum ada saluran khusus bagi content creator, affiliate, dan clipper media sosial.</td>
      <td>Tersedia jalur onboarding terdedikasi untuk Konten Kreator sesuai Adendum Blueprint v1.0.</td>
    </tr>
    <tr>
      <td><strong>Integritas Landing Page</strong></td>
      <td>Terganggu eksperimen injeksi hook persona URL yang mengubah esensi halaman utama.</td>
      <td>Landing page beranda dipulihkan 100% murni, estetis, dan kredibel untuk publik luas.</td>
    </tr>
  </tbody>
</table>

<!-- 6. TUGAS PERIODE BERIKUTNYA -->
<h3 class="section-heading">6. Tugas yang Akan Dilakukan pada Periode Berikutnya</h3>
<table>
  <thead>
    <tr>
      <th style="width: 20%;">Bagian</th>
      <th style="width: 30%;">Target Berikutnya</th>
      <th style="width: 38%;">Output / Kriteria Penerimaan</th>
      <th style="width: 12%;">Status</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Backend & Database</strong></td>
      <td>Integrasi API Persistence Form Registrasi Mitra</td>
      <td>Data pendaftar Referral, Sales, dan Kreator tersimpan ke database PostgreSQL <code>devos</code>.</td>
      <td><span class="badge-rencana">RENCANA</span></td>
    </tr>
    <tr>
      <td><strong>CRM & Notifikasi</strong></td>
      <td>Automasi WhatsApp Notification Pendaftar Mitra</td>
      <td>Notifikasi selamat datang otomatis via WhatsApp API ke nomor mitra yang baru mendaftar.</td>
      <td><span class="badge-rencana">RENCANA</span></td>
    </tr>
    <tr>
      <td><strong>Kreator Sub-System</strong></td>
      <td>Implementasi Dashboard Affiliate & Link Tracking</td>
      <td>Penerbitan link referral unik per kreator dengan tracking klik dan atribusi komisi real-time.</td>
      <td><span class="badge-rencana">RENCANA</span></td>
    </tr>
    <tr>
      <td><strong>QA & Load Test</strong></td>
      <td>Uji Stabilitas Leaflet Map pada Koneksi Rendah</td>
      <td>Tile layer peta tetap responsif dan caching bekerja optimal pada jaringan 3G/4G terbatas.</td>
      <td><span class="badge-rencana">RENCANA</span></td>
    </tr>
  </tbody>
</table>

<div class="page-break"></div>

<!-- LAMPIRAN A & B -->
<h3 class="section-heading">Lampiran A — Pemetaan ke Master Blueprint Kemitraan v1.0 & Adendum Kreator</h3>
<table>
  <thead>
    <tr>
      <th style="width: 12%;">Kode Lokal</th>
      <th style="width: 25%;">Klausul Blueprint / Adendum</th>
      <th style="width: 35%;">Ketentuan Dokumen Resmi</th>
      <th style="width: 28%;">Implementasi Sistem (27 Nov)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>DEV-30</strong></td>
      <td>Master Blueprint v1.0 Bab 04: "Portal Kemitraan & Skema Komisi"</td>
      <td>Kemitraan wajib diawali dengan transparansi skema komisi (1%-2,5% per unit terjual) dan benefit jenjang karir.</td>
      <td>Diterapkan pada <code>#mitraHubView</code> dengan breakdown reward, jenjang insentif, dan syarat kemitraan.</td>
    </tr>
    <tr>
      <td><strong>DEV-31</strong></td>
      <td>Adendum v1.0 Bab 02: "Ekosistem Konten Kreator & Live Streamer"</td>
      <td>Penyediaan form onboarding terpisah untuk KOL/Clipper dengan pendataan akun sosial media dan estimasi jangkauan.</td>
      <td>Diterapkan pada tab ke-3 form <code>#mitraRegisterView</code> dengan input platform & akun media sosial.</td>
    </tr>
    <tr>
      <td><strong>DEV-29</strong></td>
      <td>Master Blueprint v1.0 Bab 03: "Radius Konektivitas Kawasan"</td>
      <td>Pengukuran jarak fasilitas utama wajib merinci diferensiasi akses Klaster Nagoya dan Klaster Tokyo/Osaka.</td>
      <td>Diterapkan pada 17 fasilitas di beranda dengan format badge jarak dual cluster yang akurat.</td>
    </tr>
  </tbody>
</table>

<h3 class="section-heading">Lampiran B — Matriks Radius & 17 Fasilitas Terdekat Terverifikasi</h3>
<table>
  <thead>
    <tr>
      <th style="width: 6%;">No</th>
      <th style="width: 36%;">Nama Titik Fasilitas Terdekat</th>
      <th style="width: 18%;">Kategori</th>
      <th style="width: 20%;">Jarak Klaster Nagoya</th>
      <th style="width: 20%;">Jarak Klaster Tokyo/Osaka</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>Stadion Gelora Merdeka Sukoharjo</td><td>Olahraga & Ruang Terbuka</td><td>± 100 m</td><td>± 300 m</td></tr>
    <tr><td>2</td><td>Lapangan Basket Gelora Merdeka</td><td>Olahraga & Ruang Terbuka</td><td>± 100 m</td><td>± 300 m</td></tr>
    <tr><td>3</td><td>Lapangan Tenis Gelora Merdeka</td><td>Olahraga & Ruang Terbuka</td><td>± 100 m</td><td>± 300 m</td></tr>
    <tr><td>4</td><td>Lapangan Skateboard Sukoharjo</td><td>Olahraga & Ruang Terbuka</td><td>± 100 m</td><td>± 300 m</td></tr>
    <tr><td>5</td><td>Lapangan Panahan Gelora Merdeka</td><td>Olahraga & Ruang Terbuka</td><td>± 100 m</td><td>± 300 m</td></tr>
    <tr><td>6</td><td>Masjid Al-Hidayah</td><td>Ibadah</td><td>± 700 m</td><td>± 50 m</td></tr>
    <tr><td>7</td><td>SMKN 1 Sukoharjo</td><td>Pendidikan</td><td>± 750 m</td><td>± 300 m</td></tr>
    <tr><td>8</td><td>RSUD Ir. Soekarno Kab. Sukoharjo</td><td>Kesehatan</td><td>± 2.3 km</td><td>± 2.2 km</td></tr>
    <tr><td>9</td><td>Kejaksaan Negeri Sukoharjo</td><td>Pemerintahan</td><td>± 700 m</td><td>± 250 m</td></tr>
    <tr><td>10</td><td>Kantor Kemenag Kab. Sukoharjo</td><td>Pemerintahan</td><td>± 700 m</td><td>± 250 m</td></tr>
    <tr><td>11</td><td>Pusat Layanan Haji dan Umrah Terpadu</td><td>Pemerintahan</td><td>± 700 m</td><td>± 250 m</td></tr>
    <tr><td>12</td><td>Alun-Alun Kota Sukoharjo</td><td>Ruang Publik & Kota</td><td>± 1.7 km</td><td>± 1.9 km</td></tr>
    <tr><td>13</td><td>Taman Pramuka Sukoharjo</td><td>Taman & Rekreasi</td><td>± 1.7 km</td><td>± 1.9 km</td></tr>
    <tr><td>14</td><td>Universitas Veteran Bangun Nusantara</td><td>Pendidikan Tinggi</td><td>± 1.3 km</td><td>± 500 m</td></tr>
    <tr><td>15</td><td>SMAN 3 Sukoharjo</td><td>Pendidikan</td><td>± 1.2 km</td><td>± 400 m</td></tr>
    <tr><td>16</td><td>SD Negeri Jombor 3 Sukoharjo</td><td>Pendidikan Dasar</td><td>± 1.1 km</td><td>± 400 m</td></tr>
    <tr><td>17</td><td>Pusat Perbelanjaan & Koridor Niaga</td><td>Perbelanjaan & Komersial</td><td>± 700 m</td><td>± 500 m</td></tr>
  </tbody>
</table>

<div class="page-break"></div>

<!-- LAMPIRAN C, D & E -->
<h3 class="section-heading">Lampiran C — Referensi Dokumen & Dasar Penyusunan</h3>
<table>
  <thead>
    <tr>
      <th style="width: 10%;">Kode</th>
      <th style="width: 45%;">Nama Dokumen Acuan</th>
      <th style="width: 45%;">Fungsi dalam Penyusunan Laporan</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>[R1]</strong></td>
      <td>Laporan Harian Divisi IT — 23 November 2026 (IT-LH-23-NOV-2026)</td>
      <td>Acuan standar struktur, tata letak, dan konvensi penomoran DEV-01 s.d. DEV-26.</td>
    </tr>
    <tr>
      <td><strong>[R2]</strong></td>
      <td>Master Blueprint Referral & Sales Partner Developer Sales OS v1.0 (24 Nov 2026)</td>
      <td>Acuan fungsional perancangan portal kemitraan, formulir pendaftaran, dan skema bagi hasil.</td>
    </tr>
    <tr>
      <td><strong>[R3]</strong></td>
      <td>Adendum Rekomendasi Clipper/Live/KOL Website The Park Townhouse v1.0 (26 Nov 2026)</td>
      <td>Landasan perancangan peran Konten Kreator & integrasi pelacakan media sosial.</td>
    </tr>
    <tr>
      <td><strong>[R4]</strong></td>
      <td>Blueprint Developer Sales OS v1.5 (20 November 2026, Katalog 100 Fitur)</td>
      <td>Katalog arsitektur global, modul GIS regional (F63), dan sistem permission RBAC (F91).</td>
    </tr>
  </tbody>
</table>

<h3 class="section-heading">Lampiran D — Daftar Bukti untuk Pemeriksaan</h3>
<table>
  <thead>
    <tr>
      <th style="width: 25%;">Area Pemeriksaan</th>
      <th style="width: 40%;">Bukti yang Dilampirkan</th>
      <th style="width: 35%;">Kriteria Penerimaan Terpenuhi</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Viewport Peta Leaflet</strong></td>
      <td>Screenshot resolusi desktop & mobile <code>#berandaMapContainer</code>.</td>
      <td>Tinggi 640px, kanvas utuh, tidak ada distorsi visual layer peta.</td>
    </tr>
    <tr>
      <td><strong>Docking Filter Bar</strong></td>
      <td>Screenshot posisi bar filter di bawah kontainer peta.</td>
      <td>Marker peta bagian utara terlihat sempurna tanpa tertutup dropdown.</td>
    </tr>
    <tr>
      <td><strong>17 Fasilitas Terdekat</strong></td>
      <td>Tabel data dan kartu fasilitas dengan dual distance pill.</td>
      <td>Semua kartu dapat diklik dan menggeser fokus kamera peta ke lokasi tujuan.</td>
    </tr>
    <tr>
      <td><strong>Mitra Hub & Registrasi</strong></td>
      <td>Screenshot view <code>#mitraHubView</code> dan <code>#mitraRegisterView</code>.</td>
      <td>Alur transisi edukasi ke form pendaftaran berjalan instan dan mulus.</td>
    </tr>
  </tbody>
</table>

<h3 class="section-heading">Lampiran E — Bukti Tampilan Antarmuka & Verifikasi Visual</h3>
<div class="evidence-grid">
  <div class="evidence-card">
    <img src="{img_map}" class="evidence-img" alt="Peta Beranda Diperbesar & Filter Docking">
    <div class="evidence-caption"><strong>Gambar E.1 — Viewport Peta Diperbesar & Filter Docking:</strong> Tinggi peta 640px, filter bar berada di bawah frame peta, marker utara terlihat bebas hambatan.</div>
  </div>
  <div class="evidence-card">
    <img src="{img_nearby}" class="evidence-img" alt="17 Titik Fasilitas Terdekat Dual Distance">
    <div class="evidence-caption"><strong>Gambar E.2 — 17 Titik Fasilitas Dual-Distance:</strong> Jarak terukur Klaster Nagoya vs Tokyo/Osaka dengan tata letak kartu rapi dan interaktif.</div>
  </div>
  <div class="evidence-card">
    <img src="{img_mitra_hub}" class="evidence-img" alt="Mitra Hub Edukatif & Action Cards">
    <div class="evidence-caption"><strong>Gambar E.3 — Mitra Hub Edukatif:</strong> Informasi peluang kemitraan, transparansi komisi, dan tombol pendaftaran terdedikasi per peran.</div>
  </div>
  <div class="evidence-card">
    <img src="{img_mitra_reg}" class="evidence-img" alt="Subpage Registrasi Mandiri 3 Peran">
    <div class="evidence-caption"><strong>Gambar E.4 — Subpage Registrasi Mandiri 3 Peran:</strong> Tab seleksi Referral, Sales, dan Konten Kreator dengan formulir data tervalidasi.</div>
  </div>
</div>

<p class="p-narrative" style="margin-top: 18px;">
Demikian laporan harian ini kami susun dengan penuh tanggung jawab sebagai pertanggungjawaban profesional teknis kepada jajaran Direksi PT Andara Rejo Makmur, guna menjamin keandalan, keanggunan estetika, serta kesiapan komersial ekosistem digital The Park Townhouse.
</p>

<!-- TANDA TANGAN (ATAS NAMA: IT PRODUCT) -->
<div class="sign-off-block">
  <div class="sign-box">
    <div class="sign-title">Diajukan dan Dilaporkan Oleh:</div>
    <div class="sign-name">IT Product</div>
    <div class="sign-dept">Divisi IT — PT Andara Rejo Makmur</div>
    <div style="font-size: 7.5pt; color: #64748b; margin-top: 4px;">Sukoharjo, 27 November 2026</div>
  </div>
</div>

</body>
</html>
"""

with open(output_html, "w", encoding="utf-8") as f:
    f.write(html_content)

print(f"HTML generated at: {output_html}")

chrome_exe = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
cmd = [
    chrome_exe,
    "--headless",
    "--disable-gpu",
    "--no-pdf-header-footer",
    "--run-all-compositor-stages-before-draw",
    f"--print-to-pdf={output_pdf}",
    output_html
]

print("Executing Chrome headless print-to-pdf...")
res = subprocess.run(cmd, capture_output=True, text=True)
print("Chrome stdout:", res.stdout)
print("Chrome stderr:", res.stderr)

if os.path.exists(output_pdf):
    size_kb = os.path.getsize(output_pdf) / 1024
    print(f"SUCCESS: PDF generated successfully at {output_pdf} ({size_kb:.2f} KB)")
else:
    print("FAILED: PDF not generated")
