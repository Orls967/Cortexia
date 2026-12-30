# CORTEXIA — Katalog Lengkap Aset & Petunjuk Lokasi Pemasangan

> **Peran Dokumen:** Panduan induk bagi pembuat aset (*asset creator / designer / 3D artist / scientific illustrator*) dan panduan serah terima (*handoff*) bagi developer pemasang.  
> **Batasan Ruang Lingkup:** Pembuat aset **hanya memproduksi file aset standalone** mengikuti spesifikasi di dokumen ini dan **tidak memodifikasi kode sumber aplikasi**. Setiap entri mencantumkan lokasi simpan (`public/assets/...`) serta lokasi pasti modul, komponen, rute, dan ID entitas tempat aset akan dipasang.  
> **Target Proyek:** CORTEXIA v1.0.0 (`https://orls967.github.io/Cortexia/`, base path `/Cortexia/`).  
> **Status Produksi Aset:** **SELESAI 100% — `838` file aset (`33.90 MB`, file terbesar `1.29 MB`) telah diproduksi di `public/assets/` dan lolos verifikasi QA menyeluruh (`0` error format, `13/13` sampel multi-studio lulus `THREE.GLTFLoader`, `0` modifikasi kode aplikasi).** *(Catatan: `favicon.ico`, upgrade `favicon.svg`, dan `site.webmanifest` ditempatkan aman di `public/assets/brand/` dan `public/assets/config/` agar tidak menimpa file proyek aktif sebelum tahap pemasangan.)*

---

## 1. Ringkasan Hasil Analisis Proyek CORTEXIA

Berdasarkan inspeksi menyeluruh terhadap seluruh struktur proyek (`src/`, `public/`, `registries/`, `schemas/`, `docs/`, `scripts/`, `index.html`, `vite.config.ts`), ditemukan kondisi aset saat ini sebagai berikut:

| Aspek | Kondisi Saat Ini (v1.0.0) | Peluang Pembuatan Aset |
|---|---|---|
| **Aset Statis di `public/`** | Hanya memiliki **1 aset visual** ([public/favicon.svg](public/favicon.svg)), sisanya JSON data (`public/data/`), `404.html`, dan `.nojekyll`. | Belum ada logo vektor/PNG lengkap, PWA app icons, OpenGraph banners, font self-hosted, HDRI, tekstur, model 3D, audio, atau sampel CSV. |
| **Brand & Navigasi Shell** | [AppShell.tsx](src/components/shell/AppShell.tsx) dan [LandingPage.tsx](src/modules/m00-landing/LandingPage.tsx) memakai karakter teks Unicode (`◈`, `☰`, `«`, `»`, `▶`, `✕`, `↺`). | Membutuhkan logo mark/wordmark resmi, animasi emblem, dan set ikonografi UI ilmiah SVG konsisten (`95+` ikon). |
| **4 Studio 3D (`Studios A–D`)** | Seluruh `34` grup di [assets-3d.json](registries/assets-3d/assets-3d.json) berstatus `PROCEDURAL_PARAMETRIC_MESH` — otak masih 2 bola dengan noise sinus ([brainGeometry.ts](src/studios/brain/brainGeometry.ts)), struktur dalam berupa elipsoid/tabung, sel baru `10` dari `30` archetype prosedural ([StudioBCellular.tsx](src/studios/StudioBCellular.tsx)), sinapsis/kanal berupa kapsul/kotak ([StudioCSynaptic.tsx](src/studios/StudioCSynaptic.tsx)), dan hull otak Studio D berupa bola lonjong ([StudioDNetwork.tsx](src/studios/StudioDNetwork.tsx)). | Dapat dibuatkan `34` paket model `.glb` (Draco, 3-tier LOD), `30` file morfologi `.swc`, model individu kanal/reseptor/NT, tekstur PBR/normal/AO, HDRI lighting, LUT warna, dan sprite partikel. |
| **Proyeksi 2D & WebGL Fallback** | `fallback2D` di seluruh studio masih berupa daftar tombol chip teks; proyeksi ortogonal MNI di [StudioABrain.tsx](src/studios/StudioABrain.tsx) hanya `<ellipse>` abu-abu polos; spesifikasi [MODULE_UX_SPECIFICATIONS.md](docs/13-ui-ux/MODULE_UX_SPECIFICATIONS.md) mensyaratkan pelat atlas SVG 2D interaktif. | Dapat dibuatkan pelat irisan MNI Sagittal/Coronal/Axial SVG interaktif, 30 ilustrasi vektor sel 2D, diagram 6-tahap sinapsis, dan peta glass-brain 2D. |
| **12 Modul & 616 Artikel UCES** | Terdapat `793` entitas terindeks (`127` anatomi, `30` sel, `65` molekul, `52` mekanisme, `34` sirkuit, `17` sistem, `11` kognitif, `12` domain riset, `28` model, `42` eksperimen, `26` metode analitik, `22` dataset, `108` persamaan) yang saat ini mayoritas berbasis teks & badge tanpa ilustrasi/diagram khusus. | Peluang besar pembuatan ratusan ilustrasi ilmiah, diagram sirkuit, flowchart sistem, struktur kimia 2D, thumbnail modul/skala/eksperimen, dan diagram pipeline Digital Twin. |
| **Tipografi & Empty/Error States** | [tokens.css](src/styles/tokens.css) merujuk `'Inter'` dan `'JetBrains Mono'`, namun file `.woff2` belum dibundel; kondisi kosong/error/WebGL lost hanya berupa banner teks. | Dapat dibuat paket font `.woff2` self-hosted (termasuk simbol Yunani/matematika) dan `10` ilustrasi empty/loading/error state. |
| **Sampel Data & Reproducibility** | [AnalyticsPage.tsx](src/modules/m11-analytics/AnalyticsPage.tsx) memiliki CSV Importer & [ResearchPage.tsx](src/modules/m12-knowledge-library/ResearchPage.tsx) mendukung impor `.cortexia.json`, namun belum ada paket file sampel terkurasi siap unduh/uji. | Dapat dibuat `10` file sampel CSV elektrofisiologi/EEG/LFP, `6` starter bundle `.cortexia.json`, matriks konektivitas CSV, dan decoder Draco lokal. |

### Ringkasan Total Kuantitas Aset Terproduksi & Terverifikasi (`838` File Aktual)

| No | Kategori Aset | Folder Aktual di `public/assets/` | Jumlah File Aktual | Format Utama |
|---:|---|---|---:|---|
| 1 | Brand Identity, Favicon, PWA & Social/OG Banners | `brand/`, `icons/pwa/`, `social/` | 44 | `.svg`, `.png`, `.ico`, `.webp`, `.json` |
| 2 | Model 3D Studio A — Whole Brain & Neuroanatomy (17 Grup `ASSET-*` × 3 LOD + 3 Utilitas) | `models/studio-a/` | 54 | `.glb` (glTF 2.0) |
| 3 | Model 3D Studio B — Cellular & Subcellular (8 Grup × 3 LOD + 4 Organel + 30 `.swc`) | `models/studio-b/`, `models/swc/` | 58 | `.glb`, `.swc` |
| 4 | Model 3D Studio C — Synaptic & Molecular (5 Adegan × 3 LOD + 65 Model `MOL-*`) | `models/studio-c/` | 80 | `.glb` |
| 5 | Model 3D Studio D — Neural Networks & Connectomes (4 Paket + 6 Instanced Props) | `models/studio-d/` | 10 | `.glb` |
| 6 | Tekstur PBR, Normal/AO Maps, Environment HDRI, Particle Sprites, Matcaps & LUTs | `textures/{hdri,pbr,sprites,luts}/` | 40 | `.png`, `.hdr` |
| 7 | Atlas 2D Interaktif, Pelat Irisan MNI & WebGL Fallback SVG (Studio A–D) | `atlas-2d/` | 69 | `.svg` |
| 8 | Ilustrasi Ilmiah, Diagram Sirkuit, Sistem, Kognitif, Mekanisme, Model, Eksperimen & Analitik | `illustrations/` *(excl. `states/`)* | 311 | `.svg`, `.webp` |
| 9 | Ikonografi UI Kustom, Provenance Badges & Simbol Kontrol (98 Ikon + 1 Sprite) | `icons/{environments,modules,provenance,entities,ui}/` | 99 | `.svg` |
| 10 | Ilustrasi Empty State, Loading, Error & Fallback State (10 SVG + 1 Lottie JSON) | `illustrations/states/` | 11 | `.svg`, `.json` |
| 11 | Aset Data Sampel Ilmiah, Template Bundle, PWA Manifest & Decoder Draco Lokal | `samples/`, `config/`, `draco/` | 24 | `.csv`, `.cortexia.json`, `.webmanifest`, `.wasm`, `.js` |
| 12 | Tipografi Self-Hosted Web Fonts (7 WOFF2) & Audio Sonifikasi (5 OGG + 5 MP3) | `fonts/`, `audio/` | 17 | `.woff2`, `.ogg`, `.mp3` |
| 13 | Diagram Arsitektur Dokumentasi (6 SVG), Poster Cheatsheet (3 SVG + 2 PDF) & 6 Video Demo | `docs-media/` | 17 | `.svg`, `.pdf`, `.webm` |
| 14 | Subtle UI Background Patterns & Surface Micro-Textures | `textures/patterns/` | 4 | `.svg`, `.webp`, `.png` |
| | **TOTAL KESELURUHAN TERVERIFIKASI** | **`public/assets/` (`33.90 MB`, `0` error)** | **838 file** | |

---

## 2. Aturan & Kontrak Teknis Wajib Bagi Pembuat Aset

Setiap aset yang diproduksi **WAJIB** mematuhi standar dokumentasi CORTEXIA ([DESIGN_SYSTEM.md](docs/13-ui-ux/DESIGN_SYSTEM.md), [3D_ENGINE_SPECIFICATION.md](docs/09-visualization/3D_ENGINE_SPECIFICATION.md), [ANATOMICAL_ASSET_SPECIFICATION.md](docs/09-visualization/ANATOMICAL_ASSET_SPECIFICATION.md), [ACCESSIBILITY.md](docs/13-ui-ux/ACCESSIBILITY.md), [GITHUB_PAGES_DEPLOYMENT.md](docs/15-deployment/GITHUB_PAGES_DEPLOYMENT.md)):

1. **Arah Visual (*Omniverse-Inspired Scientific Workstation*):**
   - Permukaan gelap presisi: Canvas `#0A0E17`, Panel `#111827`, Inspector `#151E30`, Sub-surface `#0D1422`, Deep `#090D16`, Border `#1E293B` / `#334155`.
   - Teks & kontras WCAG 2.1 AA: Primary `#F1F5F9`, Secondary `#CBD5E1`, Muted `#94A3B8`.
   - Aksen ilmiah konsisten:
     - **Ice Blue `#38BDF8`**: sorotan utama, struktur terpilih, populasi/sinyal eksitatorik.
     - **Neural Cyan `#06B6D4`**: propagasi aktif, hover, skala `L1`–`L4`.
     - **Activity Violet `#A855F7`**: populasi inhibitorik, plastisitas/STDP, kurva sekunder.
     - **Indicator Amber `#F59E0B`**: ambang potensial aksi, badge provenance/peringatan, koneksi aktif.
     - **Valid Emerald `#10B981`**: validasi lulus (`VAL-*`), glia/astrosit, data empiris struktural.
     - **Error Rose `#F43F5E`**: divergensi numerik, target lesi (`Lesion`), error.
   - **DILARANG KERAS:** gaya EHR rumah sakit putih-teal, *cyberpunk neon glow* berlebihan, dekorasi HUD sci-fi yang menutupi label, serta **colormap Rainbow/Jet** (wajib **Viridis**, **Cividis**, **Plasma**, atau **Okabe–Ito** ramah buta warna).
2. **Aturan Kejujuran Geometris & Ilmiah (*Mandatory Geometric Honesty Rule*):**
   - Model 3D artistik/prosedural/skematik tidak boleh dilabeli sebagai MRI pasien klinis atau koordinat atomistik cryo-EM.
   - Setiap aset 3D yang menggantikan entri di [assets-3d.json](registries/assets-3d/assets-3d.json) wajib menyertakan metadata klasifikasi akurasi (`ATLAS_REFERENCE_MESH`, `RECONSTRUCTED_MORPHOLOGY_SWC`, `BIOPHYSICAL_SCHEMATIC_3D`, `PROCEDURAL_NETWORK_GRAPH`, atau `PROCEDURAL_EDUCATIONAL_APPROXIMATION`), lisensi (`CC0-1.0`, `CC-BY-4.0`, `ALLEN_NONCOMMERCIAL`, `MIT_PROCEDURAL`), dan `simplificationDisclosure`.
   - Pengodean Eksitatorik vs Inhibitorik tidak boleh bergantung pada warna saja (Eksitatorik = cyan + segitiga/plus; Inhibitorik = violet + lingkaran/minus).
3. **Konvensi Teknis Aset 3D (`.glb` / `.swc`):**
   - **Penamaan Node Wajib:** Setiap mesh yang dapat diklik/di-hover di dalam `.glb` wajib memiliki `mesh.name` sama persis dengan ID kanonis registry (contoh: `ANAT-HIPPOCAMPUS-CA1`, `MOL-REC-NMDAR`, `CELL-COMP-AIS`). Mesh dekoratif non-interaktif wajib diberi `extras.inspectable = false`.
   - **Sistem Koordinat Studio A:** Right-handed Three.js yang dipetakan dari MNI152 (`mm`): `X_world = +x_mni * 0.055`, `Y_world = +z_mni * 0.055`, `Z_world = -y_mni * 0.055` (sehingga `+X` = Kanan, `+Y` = Superior, `-Z` = Anterior; pusat otak MNI `[0, -18, 14]`).
   - **Budget Segitiga & Ukuran File:** Mengikuti 3-tier LOD (`LOD0` detail penuh `<150u`, `LOD1` menengah `150–400u`, `LOD2` jauh `>400u`). Target ukuran `<= 2.5 MB` per file `.glb` (Draco/Meshopt compressed), batas keras GitHub Pages `< 25 MB` ([postbuild.mjs](scripts/postbuild.mjs)).
   - **Dukungan Clipping Plane:** Material pada Studio A harus mendukung `DoubleSide` atau topologi manifold tertutup untuk stencil cap orthogonal clipping.
4. **Konvensi Path Statis GitHub Pages:**
   - Karena `vite.config.ts` memakai `base: '/Cortexia/'`, semua aset publik yang disiapkan ditaruh di bawah `public/assets/...` (atau `public/` untuk favicon/manifest) sehingga saat pemasangan developer cukup merujuk via `%BASE_URL%assets/...` atau `${import.meta.env.BASE_URL}assets/...`.

---

## 3. Struktur Direktori Target Penyimpanan Aset (`public/assets/`)

Berikut struktur folder standar agar seluruh aset terorganisir rapi saat diproduksi dan siap langsung disalin/dipasang:

```text
public/
├── favicon.svg                         # (Sudah ada — dapat diperbarui)
├── favicon.ico                         # Baru: Multi-res ICO
├── site.webmanifest                    # Baru: PWA manifest
└── assets/
    ├── brand/                          # Logo, wordmark, animasi logo, watermark
    ├── icons/
    │   ├── pwa/                        # apple-touch-icon, 192, 512, maskable, mstile
    │   ├── ui/                         # Ikon shell, studio controls, stimulus, actions
    │   ├── environments/               # 5 ikon ENV-01..05
    │   ├── modules/                    # 12 ikon MOD-01..12
    │   ├── provenance/                 # 13 ikon ProvenanceBadge
    │   └── entities/                   # 22 ikon tipe entitas UCES
    ├── social/                         # OpenGraph 1200x630, Twitter cards, GitHub preview
    ├── models/
    │   ├── studio-a/                   # 17 paket GLB Whole Brain (lod0/lod1/lod2) + utilitas
    │   ├── studio-b/                   # 8 paket GLB Cellular + 4 organel
    │   ├── studio-c/                   # 5 paket GLB Synaptic/Molecular + pecahan MOL-*
    │   ├── studio-d/                   # 4 paket GLB Network/Connectome + hull/markers
    │   └── swc/                        # 30 file morfologi .swc standar
    ├── draco/                          # draco_decoder.wasm, draco_decoder.js, wrapper
    ├── textures/
    │   ├── hdri/                       # Environment lighting maps (.hdr / .ktx2)
    │   ├── pbr/                        # Normal, roughness, AO, albedo maps
    │   ├── sprites/                    # Particle & ion glow alpha sprites
    │   ├── luts/                       # 1D Viridis/Cividis/Plasma/Voltage LUTs
    │   └── patterns/                   # Subtle grid, vignette, micro-grain
    ├── atlas-2d/
    │   ├── mni-slices/                 # 3 ortogonal utama + 15 multi-slice SVG
    │   ├── anatomy-plates/             # Korteks lateral/medial/ventral + 8 cross-sections
    │   ├── cells-2d/                   # 30 ilustrasi vektor 2D untuk semua CELL-*
    │   ├── synaptic-2d/                # 7 diagram 2D fallback Studio C & MOD-07
    │   └── network-2d/                 # 3 diagram 2D fallback Studio D
    ├── illustrations/
    │   ├── scales/                     # 9 ilustrasi skala biologis L1..L9
    │   ├── modules/                    # 12 banner modul MOD-01..12 + 1 landing hero
    │   ├── guided-path/                # 8 ilustrasi langkah GUIDED_PATH
    │   ├── domains/                    # 12 ilustrasi domain riset DOM-*
    │   ├── circuits/                   # 34 diagram skematik CIRC-001..034
    │   ├── systems/                    # 17 flowchart relay SYS-*
    │   ├── cognition/                  # 11 diagram jaringan terdistribusi COG-*
    │   ├── transmitters/               # 8 peta proyeksi NT + 14 struktur kimia 2D
    │   ├── mechanisms/                 # 52 diagram mekanisme MECH-001..052
    │   ├── models/                     # 28 diagram arsitektur MODEL-001..028 + 6 tracks
    │   ├── digital-twin/               # 3 diagram 5-tier pipeline EXP-040..042
    │   ├── experiments/                # 42 thumbnail kartu EXP-001..042
    │   ├── oscillations/               # 5 waveform pita delta/theta/alpha/beta/gamma
    │   ├── analytics/                  # 26 diagram metode ANALYTIC-001..026
    │   ├── datasets/                   # 22 ikon/preview kartu DSET-001..022
    │   └── states/                     # 10 ilustrasi empty, loading, error, fallback
    ├── samples/
    │   ├── csv/                        # 10 file CSV siap uji untuk MOD-11 Importer
    │   ├── bundles/                    # 6 starter bundle .cortexia.json untuk ENV-05
    │   └── matrices/                   # 4 file matriks & koordinat referensi CSV/JSON
    ├── fonts/                          # Inter & JetBrains Mono .woff2 self-hosted
    ├── audio/                          # 5 SFX sonifikasi elektrofisiologi .ogg/.mp3
    └── docs-media/                     # Diagram arsitektur, poster cheatsheet, video demo
```

---

## 4. Katalog Lengkap Aset & Petunjuk Pemasangan (14 Kategori)

---

### KATEGORI 1 — Brand Identity, App Icons, Favicon, PWA & Social/OG Assets (34 Aset)

| Kode | Nama File Usulan | Deskripsi & Spesifikasi Teknis | Lokasi Simpan | Digunakan Di Mana Saat Pemasangan | Catatan Pemasangan (Handoff) |
|---|---|---|---|---|---|
| `BRD-001` | `cortexia-mark-color.svg` | Logomark utama CORTEXIA (simbol korteks/denyut AP geometris `#38BDF8`, `#A855F7`, `#F59E0B`, viewBox `0 0 64 64`, latar transparan). | `public/assets/brand/` | Topbar [AppShell.tsx](src/components/shell/AppShell.tsx) (`.cx-brand`, menggantikan `◈`) & [LandingPage.tsx](src/modules/m00-landing/LandingPage.tsx) (`.cx-landing-mark`). | Render ukuran `22×22px` di topbar dan `64×64px` di landing page. |
| `BRD-002` | `cortexia-mark-mono-light.svg` | Varian logomark monokrom terang (`#F1F5F9`) untuk overlay gelap/badge. | `public/assets/brand/` | Header export, tooltip/drawer brand accent, `safari-pinned-tab`. | Dapat di-tint lewat CSS `currentColor`. |
| `BRD-003` | `cortexia-mark-mono-dark.svg` | Varian logomark monokrom gelap (`#0A0E17`) untuk print/PDF kertas putih. | `public/assets/brand/` | Print stylesheet & ekspor laporan riset ([ResearchPage.tsx](src/modules/m12-knowledge-library/ResearchPage.tsx)). | Gunakan untuk `@media print`. |
| `BRD-004` | `cortexia-wordmark-horizontal.svg` | Logo horizontal (`mark + CORTEXIA` tracking lebar, `360×64` SVG + PNG `@2x`). | `public/assets/brand/` | [README.md](README.md), header dokumentasi, splash screen, footer export. | Jangan ubah rasio aspek; padding aman `16px`. |
| `BRD-005` | `cortexia-emblem-stacked.svg` | Logo vertikal bertumpuk (`mark + CORTEXIA + tagline`, `320×240` SVG + PNG `@2x`). | `public/assets/brand/` | Hero center [LandingPage.tsx](src/modules/m00-landing/LandingPage.tsx) & halaman about/presentasi. | Alternatif `<h1>` visual dengan `aria-label="CORTEXIA"`. |
| `BRD-006` | `cortexia-logo-pulse.svg` / `.json` | Versi animasi halus (SVG SMIL / Lottie JSON `<20 KB`): sinyal action potential melintasi busur mark, loop `2.4s`. | `public/assets/brand/` | [LandingPage.tsx](src/modules/m00-landing/LandingPage.tsx) & `<Suspense>` loading screen. | Wajib hentikan animasi saat `prefers-reduced-motion: reduce`. |
| `BRD-007` | `cortexia-watermark-stamp.svg` | Stamp semi-transparan (`CORTEXIA · Educational / Non-Clinical`, opacity 35%, `220×28`). | `public/assets/brand/` | Sudut kanan-bawah ekspor gambar grafik (`TraceCanvasPlot`, `CurvePlot`, `HeatmapCanvas`, `RasterCanvasPlot`) & snapshot Studio 3D. | Tempelkan pada fungsi export PNG/SVG chart nanti. |
| `BRD-008` | `favicon.svg` (upgrade) | Pembaruan [public/favicon.svg](public/favicon.svg) dengan kurva mark tajam + support `prefers-color-scheme`. | `public/` | [index.html](index.html) (`<link rel="icon" type="image/svg+xml">`). | Mengganti versi v1.0 jika desain brand baru disetujui. |
| `BRD-009` | `favicon.ico` | Multi-resolution ICO (`16×16`, `32×32`, `48×48`) fallback browser lama. | `public/` | [index.html](index.html) (`<link rel="icon" sizes="any">`). | Akses via `%BASE_URL%favicon.ico`. |
| `BRD-010` | `favicon-16x16.png` & `favicon-32x32.png` | Raster PNG tajam untuk tab browser & bookmark bar (2 file). | `public/assets/icons/pwa/` | [index.html](index.html) `<link rel="icon" type="image/png">`. | Latar `#0A0E17`, sudut membulat lembut. |
| `BRD-011` | `apple-touch-icon.png` | Ikon iOS Home Screen (`180×180` PNG, tanpa transparansi, latar `#0A0E17`). | `public/assets/icons/pwa/` | [index.html](index.html) `<link rel="apple-touch-icon" sizes="180x180">`. | Padding aman 18% agar tidak terpotong sudut iOS. |
| `BRD-012` | `safari-pinned-tab.svg` | SVG 1-warna hitam solid tanpa gradient untuk Safari pinned tab. | `public/assets/icons/pwa/` | [index.html](index.html) `<link rel="mask-icon" color="#38BDF8">`. | Wajib hanya `<path>` hitam `#000000`. |
| `BRD-013` | `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `mstile-150x150.png` | Paket 4 ikon PWA/Windows Tile (`192×192`, `512×512`, maskable safe-zone 80%, `150×150`). | `public/assets/icons/pwa/` | `public/site.webmanifest` & [index.html](index.html) (`msapplication-TileImage`). | Maskable icon menaruh logo di lingkaran tengah 80%. |
| `BRD-014` | `og-cortexia-home.png` | Banner OpenGraph & Twitter Card utama (`1200×630` PNG + WebP `<180 KB`): siluet 3D otak + gelombang AP + judul + tagline + label Non-Clinical. | `public/assets/social/` | [index.html](index.html) (`og:image`, `twitter:image`). | URL absolut `https://orls967.github.io/Cortexia/assets/social/og-cortexia-home.png`. |
| `BRD-015`–`BRD-028` | `og-mod01-observatory.png` s/d `og-mod12-knowledge.png`, `og-digital-twin.png`, `og-research.png` (14 file) | 14 kartu OpenGraph spesifik per modul & lingkungan (`1200×630` PNG/WebP): masing-masing menampilkan visual tema modul (Studio A/B/C/D, grafik HH, STDP, Connectome, Morlet scalogram, KG, Digital Twin, Research). | `public/assets/social/` | Injeksi per-rute statis saat build di [scripts/postbuild.mjs](scripts/postbuild.mjs) (untuk `2.160+` halaman statis GitHub Pages). | Saat link modul dibagikan ke X/LinkedIn/Discord/WhatsApp, preview spesifik modul akan tampil. |
| `BRD-029` | `github-social-preview.png` | Banner social preview repositori GitHub (`1280×640` PNG, safe margin 40pt). | `public/assets/social/` | GitHub Repo Settings -> Social Preview (`Orls967/Cortexia`). | Diunggah manual di pengaturan repo GitHub. |
| `BRD-030` | `readme-hero-banner.png` / `.svg` | Header visual lebar (`1600×480` PNG/WebP + SVG) menampilkan 4 Studio & 9 Skala. | `public/assets/social/` | Bagian atas [README.md](README.md). | Ganti/lengkapi header teks di baris 1–5 `README.md`. |
| `BRD-031`–`BRD-034` | `showcase-desktop-observatory.webp`, `showcase-studio-a-brain.webp`, `showcase-lab-hh.webp`, `showcase-mobile-responsive.webp` (4 file) | 4 mockup frame perangkat ilmiah resolusi tinggi (`1920×1080` WebP/PNG) menampilkan tampilan aplikasi. | `public/assets/social/` | [README.md](README.md), dokumentasi presentasi, dan release notes. | Gunakan framing dark bezel minimalis `#0A0E17`. |

---

### KATEGORI 2 — Model 3D Studio A: Whole Brain & Neuroanatomy (20 Paket / 54 File dgn LOD)

Seluruh 17 aset berikut dipetakan **1-ke-1** terhadap [registries/assets-3d/assets-3d.json](registries/assets-3d/assets-3d.json) (`STUDIO_A_WHOLE_BRAIN`). Setiap paket diproduksi dalam **3 file atau 3 node LOD** (`*-lod0.glb`, `*-lod1.glb`, `*-lod2.glb`) terkompresi Draco (`<= 2.5 MB`), skala MNI `mm` (`1 unit = 0.055 mm`), dan setiap sub-mesh bernama tepat sama dengan ID `ANAT-*`.

**Lokasi pemasangan utama:** [src/studios/StudioABrain.tsx](src/studios/StudioABrain.tsx) (menggantikan geometri parametrik di [src/studios/brain/brainGeometry.ts](src/studios/brain/brainGeometry.ts)), dipanggil oleh [ObservatoryPage.tsx](src/modules/m01-observatory/ObservatoryPage.tsx) (`MOD-01`), [NeuroanatomyPage.tsx](src/modules/m02-neuroanatomy/NeuroanatomyPage.tsx) (`MOD-02`), dan [SystemsPage.tsx](src/modules/m09-systems/SystemsPage.tsx) (`MOD-09`). Metadata dicatat di [registries/assets-3d/assets-3d.json](registries/assets-3d/assets-3d.json).

| Kode Registry | Nama File Usulan (di `public/assets/models/studio-a/`) | Budget Segitiga (LOD0 / LOD1 / LOD2) | Sub-Mesh Wajib (`mesh.name = <ID>`) | Digunakan Di Mana & Peran Pemasangan |
|---|---|---|---|---|
| `ASSET-BRAIN-WHOLE` | `brain-whole-pial-wm-lod{0,1,2}.glb` | 45k / 15k / 4k | `ANAT-NERVOUS-SYSTEM`, `ANAT-CNS`, `ANAT-ENCEPHALON`, `ANAT-FOREBRAIN`, `ANAT-TELENCEPHALON` | Permukaan pial & white-matter referensi penuh (mengganti deformasi bola `buildCortex()`). Sumber ideal: decimated MNI152 / FreeSurfer `fsaverage` (CC0/MIT). |
| `ASSET-HEMISPHERES-3D` | `hemispheres-lr-lod{0,1,2}.glb` | 36k / 12k / 3.2k | `ANAT-LEFT-HEMISPHERE`, `ANAT-RIGHT-HEMISPHERE` | Belahan hemisfer kiri & kanan dengan celah sagital medial bersih untuk preset kamera `Medial` & `Sagittal Clip X`. |
| `ASSET-LOBES-CORTEX-3D` | `cerebral-lobes-6-lod{0,1,2}.glb` | 32k / 10k / 2.8k | `ANAT-FRONTAL-LOBE`, `ANAT-PARIETAL-LOBE`, `ANAT-TEMPORAL-LOBE`, `ANAT-OCCIPITAL-LOBE`, `ANAT-INSULAR-LOBE`, `ANAT-LIMBIC-LOBE` (masing-masing versi `_L` & `_R` dengan `userData.entityId`) | Mengganti `buildCortex()` terpecah lobus + elipsoid insula; mendukung slider `Explode Lobes` dan `Cortex Opacity` (`0.05`–`1.0`). |
| `ASSET-CORTICAL-GYRI-3D` | `cortical-gyri-sulci-14-lod{0,1,2}.glb` | 40k / 14k / 3.5k | `ANAT-PRECENTRAL-GYRUS`, `ANAT-POSTCENTRAL-GYRUS`, `ANAT-SUPERIOR-FRONTAL-GYRUS`, `ANAT-DLPFC`, `ANAT-IFG-BROCA`, `ANAT-OFC-VMPFC`, `ANAT-SUPERIOR-TEMPORAL-GYRUS`, `ANAT-FUSIFORM-GYRUS`, `ANAT-ANGULAR-SUPRAMARGINAL`, `ANAT-CENTRAL-SULCUS`, `ANAT-LATERAL-SULCUS`, `ANAT-CALCARINE-SULCUS`, `ANAT-VISUAL-MT-V5`, `ANAT-FEF-IPS` | Mengganti cakram pipih `kind: 'marker'` di `StudioABrain.tsx:260` menjadi patch ROI girus/sulkus anatomis sejati di permukaan korteks (Desikan–Killiany / Destrieux). |
| `ASSET-HIPPOCAMPUS-3D` | `hippocampus-subfields-lod{0,1,2}.glb` | 18k / 6k / 1.8k | `ANAT-HIPPOCAMPAL-FORMATION`, `ANAT-HIPPOCAMPUS`, `ANAT-DENTATE-GYRUS`, `ANAT-HIPPOCAMPUS-CA3`, `ANAT-HIPPOCAMPUS-CA2`, `ANAT-HIPPOCAMPUS-CA1`, `ANAT-SUBICULUM`, `ANAT-ENTORHINAL-CORTEX` | Mengganti tabung C-shape & bola kecil subfield di layer `limbic`; fokus preset kamera `Deep Limbic` & entitas default `MOD-02`. |
| `ASSET-AMYGDALA-3D` | `amygdala-complex-lod{0,1,2}.glb` | 8k / 3k / 0.9k | `ANAT-AMYGDALA`, `ANAT-AMYGDALA-BLA`, `ANAT-AMYGDALA-CEA` | Cangkang amigdala semi-transparan dengan subnukleus `BLA` & `CeA` terpisah di interior anterior lobus temporal (bilateral). |
| `ASSET-LIMBIC-SYSTEM-3D` | `limbic-ring-lod{0,1,2}.glb` | 22k / 7.5k / 2.2k | `ANAT-CINGULATE-GYRUS`, `ANAT-ACC`, `ANAT-PCC`, `ANAT-PARAHIPPOCAMPAL-GYRUS`, `ANAT-SEPTAL-NUCLEI`, `ANAT-FORNIX`, `ANAT-NUCLEUS-BASALIS` | Cincin limbik terpadu termasuk lengkungan `Fornix` (crus, body, columns) dan korteks singulata medial. |
| `ASSET-BASAL-GANGLIA-3D` | `basal-ganglia-nuclei-lod{0,1,2}.glb` | 20k / 7k / 2k | `ANAT-BASAL-GANGLIA`, `ANAT-STRIATUM`, `ANAT-CAUDATE-NUCLEUS`, `ANAT-PUTAMEN`, `ANAT-NUCLEUS-ACCUMBENS`, `ANAT-GPE`, `ANAT-GPI`, `ANAT-STN`, `ANAT-SUBSTANTIA-NIGRA` | Bentuk C-shape kaudatus lengkap (head/body/tail), putamen lentiform, globus pallidus berlapis, STN & SNc/SNr di layer `subcortical` (`MOD-02`, `MOD-09 SYS-MOTOR/REWARD`). |
| `ASSET-THALAMUS-HYPO-3D` | `diencephalon-thalamus-hypo-lod{0,1,2}.glb` | 24k / 8k / 2.4k | `ANAT-DIENCEPHALON`, `ANAT-THALAMUS`, `ANAT-THALAMUS-VPL`, `ANAT-THALAMUS-VPM`, `ANAT-THALAMUS-VL`, `ANAT-LGN`, `ANAT-MGN`, `ANAT-THALAMUS-MD`, `ANAT-PULVINAR`, `ANAT-TRN`, `ANAT-HYPOTHALAMUS`, `ANAT-SCN`, `ANAT-PVN-HYPO`, `ANAT-PITUITARY-GLAND`, `ANAT-MAMMILLARY-BODIES`, `ANAT-EPITHALAMUS-HABENULA` | Sub-volume nukleus talamus parcellated di dalam cangkang tipis `ANAT-TRN` + hipotalamus, hipofisis & habenula. |
| `ASSET-CEREBELLUM-3D` | `cerebellum-folia-nuclei-lod{0,1,2}.glb` | 25k / 8.5k / 2.5k | `ANAT-CEREBELLUM`, `ANAT-CEREBELLAR-CORTEX`, `ANAT-CEREBELLAR-VERMIS`, `ANAT-FLOCCULONODULAR-LOBE`, `ANAT-DENTATE-NUCLEUS`, `ANAT-SUPERIOR-CEREBELLAR-PEDUNCLE` | Mengganti `getFoliaSphere()` di `brainGeometry.ts:230` dengan mesh serebelum anatomis ber-UV untuk normal map folia + nukleus dentatus interior. |
| `ASSET-BRAINSTEM-3D` | `brainstem-nuclei-lod{0,1,2}.glb` | 20k / 6.8k / 2k | `ANAT-HINDBRAIN`, `ANAT-MIDBRAIN`, `ANAT-SUPERIOR-COLLICULUS`, `ANAT-INFERIOR-COLLICULUS`, `ANAT-VTA`, `ANAT-PAG`, `ANAT-PONS`, `ANAT-LOCUS-COERULEUS`, `ANAT-RAPHE-NUCLEI`, `ANAT-MEDULLA-OBLONGATA`, `ANAT-NTS`, `ANAT-VESTIBULAR-NUCLEI`, `ANAT-RED-NUCLEUS`, `ANAT-INFERIOR-OLIVE`, `ANAT-POSTERIOR-COMMISSURE` | Permukaan luar batang otak semi-transparan (midbrain/pons/medulla) yang menampakkan 11 nukleus neuromodulatori & relay interior. |
| `ASSET-VENTRICLES-3D` | `ventricular-meninges-lod{0,1,2}.glb` | 14k / 4.8k / 1.4k | `ANAT-VENTRICULAR-SYSTEM`, `ANAT-LATERAL-VENTRICLES`, `ANAT-THIRD-VENTRICLE`, `ANAT-FOURTH-VENTRICLE`, `ANAT-MENINGES-BBB` | Cast lumen ventrikel lateral (tanduk frontal/oksipital/temporal), ventrikel III, akuaduktus Sylvius, ventrikel IV, dan cutaway lapisan meninges/BBB. |
| `ASSET-SPINAL-CORD-3D` | `spinal-cord-tracts-lod{0,1,2}.glb` | 15k / 5k / 1.5k | `ANAT-SPINAL-CORD`, `ANAT-SPINAL-DORSAL-HORN`, `ANAT-SPINAL-VENTRAL-HORN`, `ANAT-CORTICOSPINAL-TRACT`, `ANAT-SPINOTHALAMIC-TRACT` | Segmen medula spinalis servikal–lumbal dengan kornu abu-abu berbentuk kupu-kupu (laminae Rexed) dan pita traktus asenden/desenden. |
| `ASSET-CRANIAL-NERVES-3D` | `cranial-nerves-sensory-lod{0,1,2}.glb` | 18k / 6k / 1.8k | `ANAT-CN-I` s/d `ANAT-CN-XII`, `ANAT-RETINA`, `ANAT-COCHLEA-ORGAN-CORTI` | Trajektori 12 saraf kranial akurat keluar dari batang otak + bola mata/retina cutaway (CN II) + koklea spiral (CN VIII). |
| `ASSET-PNS-OVERVIEW` | `pns-autonomic-overview-lod{0,1,2}.glb` | 12k / 4k / 1.2k | `ANAT-PNS`, `ANAT-DRG`, `ANAT-SYMPATHETIC-CHAIN`, `ANAT-PARASYMPATHETIC-ENTERIC` | Skematik 3D akar saraf spinal, ganglia radiks dorsalis (DRG), rantai simpatis paravertebral, dan pleksus parasimpatis/enterik. |
| `ASSET-WHITE-MATTER-TRACTS` | `white-matter-tracts-lod{0,1,2}.glb` | 24k / 8k / 2.4k | `ANAT-CORPUS-CALLOSUM`, `ANAT-ANTERIOR-COMMISSURE`, `ANAT-INTERNAL-CAPSULE`, `ANAT-ARCUATE-FASCICULUS`, `ANAT-UNCINATE-FASCICULUS`, `ANAT-CINGULUM-BUNDLE` | Bundel serat traktografi bergaya streamline (mengganti tabung polos di `brainGeometry.ts:203`) untuk layer `White matter` & relasi `ANATOMICAL_CONNECTION`. |
| `ASSET-CORTICAL-COLUMN-3D` | `cortical-column-L1-L6-lod{0,1,2}.glb` | 16k / 5.5k / 1.6k | `ANAT-NEOCORTEX-L23`, `ANAT-NEOCORTEX-L456`, `CIRC-001` | Prisma cutaway kolom neokorteks 6 lapisan (`L1`–`L6`, skala `µm`) menjembatani Studio A (`L6`) ke Studio B/D (`L5`/`L3`). |
| `A3D-UTIL-01` | `brain-glass-hull-lowpoly.glb` | 4k (single LOD) | `DECORATIVE-BRAIN-HULL` (`inspectable: false`) | Cangkang kaca pial otak low-poly dengan UV Fresnel; dipakai untuk ghosting Studio A & menggantikan bola lonjong di [StudioDNetwork.tsx](src/studios/StudioDNetwork.tsx) baris 159–170! |
| `A3D-UTIL-02` | `mni-ras-orientation-gizmo.glb` | 1.2k | `DECORATIVE-RAS-GIZMO` | Gizmo orientasi 3D sudut viewport (`R/L`, `A/P`, `S/I`) untuk [StudioViewport.tsx](src/studios/common/StudioViewport.tsx) / [StudioABrain.tsx](src/studios/StudioABrain.tsx). |
| `A3D-UTIL-03` | `mni-clipping-plane-frame.glb` | 0.8k | `DECORATIVE-CLIP-FRAME` | Bingkai indikator bidang iris aktif (Sagittal/Coronal/Axial) bertanda skala milimeter untuk Studio A. |

---

### KATEGORI 3 — Model 3D Studio B: Cellular & Subcellular Morphology (42 Aset)

Dipetakan ke `STUDIO_B_CELLULAR` di [assets-3d.json](registries/assets-3d/assets-3d.json), [StudioBCellular.tsx](src/studios/StudioBCellular.tsx), dan [CellularPage.tsx](src/modules/m03-cellular/CellularPage.tsx) (`MOD-03`).  
**Temuan Kritis:** Saat ini [CellularPage.tsx](src/modules/m03-cellular/CellularPage.tsx) hanya merender `10` archetype prosedural dan memetakan paksa `20` tipe sel lainnya ke archetype terdekat (lihat `resolveStudioCell()`). Katalog ini mencakup seluruh **8 paket `.glb` + 30 file morfologi `.swc` + 4 organel modular**.

| Kode | Nama File Usulan (di `public/assets/models/studio-b/` & `swc/`) | Spesifikasi & Budget LOD | Entitas Terpetakan (`mesh.name` / file `.swc`) | Digunakan Di Mana Saat Pemasangan |
|---|---|---|---|---|
| `ASSET-NEURON-PYRAMIDAL-3D` | `neuron-pyramidal-pack-lod{0,1,2}.glb` + 7 file `.swc` | 28k / 9.5k / 2.5k tris; skala `µm`; atribut vertex/group per kompartemen (`soma`, `apical`, `basal`, `ais`, `axon`, `spines`) untuk shader heatmap voltase `MODEL-010`. | `CELL-PYRAMIDAL-L23`, `CELL-PYRAMIDAL-L5`, `CELL-PYRAMIDAL-CA1`, `CELL-PYRAMIDAL-CA3`, `CELL-STELLATE-L4`, `CELL-PYRAMIDAL-L6`, `CELL-GRANULE-DG` (`cell-pyramidal-l23.swc` s/d `cell-granule-dg.swc`) | `StudioBCellular.tsx`, `MOD-03`, `MOD-08` (`MODEL-010` cable heatmap), `DSET-006` & `DSET-007`. |
| `ASSET-NEURON-INTERNEURON-3D` | `neuron-interneuron-pack-lod{0,1,2}.glb` + 4 file `.swc` | 24k / 8k / 2.2k tris; menonjolkan arbor khas: basket perisomatik, cartridge akso-aksonik Chandelier, akson naik ke L1 Martinotti, bipolar VIP. | `CELL-INTERNEURON-PV-BASKET`, `CELL-INTERNEURON-PV-CHANDELIER`, `CELL-INTERNEURON-SST`, `CELL-INTERNEURON-VIP` (4 `.swc`) | `StudioBCellular.tsx`, `MOD-03`, `DSET-008`, `CIRC-002`–`005`. |
| `ASSET-NEURON-CEREBELLAR-3D` | `neuron-cerebellar-pack-lod{0,1,2}.glb` + 3 file `.swc` | 30k / 10k / 2.8k tris; arbor datar (planar candelabra) Purkinje + ilustrasi perpotongan serat paralel & lilitan climbing fiber. | `CELL-PURKINJE`, `CELL-GRANULE-CEREB`, `CELL-GOLGI-CEREB` (3 `.swc`) | `StudioBCellular.tsx`, `MOD-03`, `DSET-009`, `CIRC-014`. |
| `ASSET-NEURON-SUBCORTICAL-3D` | `neuron-subcortical-pack-lod{0,1,2}.glb` + 8 file `.swc` | 22k / 7.5k / 2k tris; mencakup dendrit sangat berduri MSN D1/D2, multipolar motor alfa besar (`45 µm`), pseudounipolar T-stem DRG, RGC retina, bushy thalamocortical, TRN, dan arbor luas dopaminergik VTA/SNc. | `CELL-MSN-D1`, `CELL-MSN-D2`, `CELL-MOTOR-ALPHA`, `CELL-SENSORY-DRG`, `CELL-RETINAL-GANGLION`, `CELL-THALAMOCORTICAL-RELAY`, `CELL-TRN-GABA`, `CELL-DOPAMINE-VTA-SNC` (8 `.swc`) | `StudioBCellular.tsx`, `MOD-03` (menghilangkan fallback generik di `resolveStudioCell()`). |
| `ASSET-GLIA-MICROENV-3D` | `glia-microenv-pack-lod{0,1,2}.glb` + 6 file `.swc`/`.glb` | 26k / 9k / 2.4k tris; mencakup astrosit protoplasma (dengan endfeet kapiler & sinapsis), astrosit fibrosa, oligodendrosit membungkus multi-akson, sel Schwann (PNS), mikroglia (varian ramified + ameboid), lembaran ependimal bersilia, dan segmen kapiler Neurovascular Unit. | `CELL-ASTROCYTE-PROTOPLASMIC`, `CELL-ASTROCYTE-FIBROUS`, `CELL-OLIGODENDROCYTE`, `CELL-SCHWANN`, `CELL-MICROGLIA`, `CELL-EPENDYMAL` (6 `.swc`/`.glb`) | `StudioBCellular.tsx`, `MOD-03`, `DSET-010`, `DOM-IMMUNO`, `DOM-VASC`, `MECH-047`–`049`. |
| `ASSET-AIS-NODE-RANVIER-3D` | `subcellular-ais-node-ranvier-lod{0,1,2}.glb` | 14k / 4.5k / 1.2k tris; cutaway silinder akson memperlihatkan klaster padat `NaV1.6` di AIS, gulungan spiral mielin, paranode/juxtaparanode, dan celah Node of Ranvier (`1 µm`) untuk animasi saltatory vs continuous. | `CELL-COMP-AIS`, `MECH-012`, `MECH-014`, `MOL-CH-NAV1-6` | `StudioBCellular.tsx` (preset `Soma & AIS` & `Myelinated Axon`, toggle `Saltatory vs Continuous`), `MOD-03`, `MOD-07`. |
| `ASSET-DENDRITIC-SPINE-3D` | `subcellular-dendritic-spine-lod{0,1,2}.glb` | 12k / 4k / 1k tris; skala `nm`; 4 morfologi spine (Mushroom, Thin, Stubby, Filopodia) + cutaway PSD-95, filamen aktin, dan spine apparatus + morph target pembesaran kepala spine saat LTP. | `CELL-COMP-DENDRITIC-SPINE`, `MOL-SIG-PSD95`, `MECH-040` | `StudioBCellular.tsx` (instanced di dendrit & mode isolate `spines`), `MOD-03`, `MOD-05`. |
| `ASSET-AXONAL-TRANSPORT-3D` | `subcellular-axonal-transport-lod{0,1,2}.glb` | 10k / 3.5k / 0.9k tris; skala `nm`; rel mikrotubulus berpolaritas (`+` distal / `-` soma), motor protein Kinesin (anterograde) & Dynein (retrograde) dengan rig/animasi langkah membawa vesikel & mitokondria. | `CELL-PYRAMIDAL-L5`, `MOL-TRANS-VESICULAR` | `MOD-03` kontrol *"Axonal Transport kinesin/dynein animation scrubber"* ([MODULE_UX_SPECIFICATIONS.md](docs/13-ui-ux/MODULE_UX_SPECIFICATIONS.md)). |
| `B3D-ORG-01`–`04` | `organelle-nucleus-nissl.glb`, `organelle-mitochondria.glb`, `organelle-golgi.glb`, `organelle-cytoskeleton.glb` (4 file) | 2k–4k tris masing-masing; organel cutaway opsional di dalam soma transparan. | `DECORATIVE-ORGANELLE-*` atau terhubung ke kompartemen soma `MOD-03`. | `StudioBCellular.tsx` saat mode Soma cutaway / `Zoom Soma`. |

---

### KATEGORI 4 — Model 3D Studio C: Nanoscale Synaptic & Molecular (70 Aset)

Dipetakan ke `STUDIO_C_SYNAPTIC_MOLECULAR` di [assets-3d.json](registries/assets-3d/assets-3d.json), [StudioCSynaptic.tsx](src/studios/StudioCSynaptic.tsx), [MolecularPage.tsx](src/modules/m04-molecular/MolecularPage.tsx) (`MOD-04`), dan [SynapticPage.tsx](src/modules/m05-synaptic/SynapticPage.tsx) (`MOD-05`). Seluruh model berskala `nm` dan berlabel `BIOPHYSICAL_SCHEMATIC_3D` (*non-atomistic*).

#### 4A. 5 Adegan Utama Registry `assets-3d.json` (Multi-LOD `.glb`)

| Kode Registry | Nama File Usulan (di `public/assets/models/studio-c/`) | Budget LOD0/1/2 | Sub-Mesh Wajib (`mesh.name`) | Digunakan Di Mana Saat Pemasangan |
|---|---|---|---|---|
| `ASSET-CHEMICAL-SYNAPSE-3D` | `synapse-chemical-tripartite-lod{0,1,2}.glb` | 25k / 8.5k / 2.2k | `MECH-019`, `MECH-020`, `MECH-022`, `MECH-023`, `MECH-024`, `MECH-047`, `MOL-VES-SNARE`, `MOL-VES-SYT1`, `MOL-TRANS-EAAT2`, `MOL-SIG-PSD95` | `StudioCSynaptic.tsx` mode `chemical` (mengganti dome, torus, silinder & kapsul polos di baris 151–231). Wajib menyertakan *morph target* / *animation clip* 6 tahap transmisi sinaptik (`Stage 0..5`). |
| `ASSET-ELECTRICAL-GAP-3D` | `synapse-electrical-connexon-lod{0,1,2}.glb` | 8k / 2.8k / 0.8k | `MECH-026`, `MODEL-015`, `MOL-CH-K2P-LEAK` | `StudioCSynaptic.tsx` mode `electrical` (mengganti 2 kotak & kapsul baris 233–262): dua membran berjarak `3.5 nm` dijembatani plak connexon heksamerik (6 subunit per hemikanal). |
| `ASSET-ION-CHANNELS-GATING-3D` | `molecular-ion-channels-pack-lod{0,1,2}.glb` | 16k / 5.5k / 1.5k | `MOL-CH-NAV1-1`, `MOL-CH-NAV1-2`, `MOL-CH-NAV1-6`, `MOL-CH-NAV1-7`, `MOL-CH-KV1-1`, `MOL-CH-KV2-1`, `MOL-CH-KV3-1`, `MOL-CH-KV4-2`, `MOL-CH-KV7-2`, `MOL-CH-CAV1-2`, `MOL-CH-CAV2-1`, `MOL-CH-CAV2-2`, `MOL-CH-CAV3-1`, `MOL-CH-HCN1`, `MOL-CH-K2P-LEAK` | `StudioCSynaptic.tsx` mode `channels` (baris 264–301) & `MOD-04` tab 1/4. Wajib memiliki blendshape/rig untuk gerbang `m` (aktivasi S4), `h` (ball-and-chain inaktivasi), dan `n` (gerbang K⁺) agar bisa disinkronkan dengan `MODEL-001`. |
| `ASSET-RECEPTORS-NMDAR-AMPAR-3D` | `molecular-receptors-pack-lod{0,1,2}.glb` | 18k / 6k / 1.6k | `MOL-REC-AMPAR`, `MOL-REC-NMDAR`, `MOL-REC-KAINATE`, `MOL-REC-GABAA`, `MOL-REC-NACHR-A7`, `MOL-REC-5HT3`, `MOL-REC-GLYCINE`, `MOL-REC-P2X7`, `MOL-REC-MGLUR1-5`, `MOL-REC-GABAB`, `MOL-REC-DRD1`, `MOL-REC-DRD2` | `StudioCSynaptic.tsx` membran postsinaptik & inspektor reseptor `MOD-04`/`MOD-05`. `NMDAR` wajib memiliki node ion `Mg²⁺` terpisah di tengah pori agar bisa dianimasikan terlepas saat tombol `depolarized` aktif. |
| `ASSET-INTRACELLULAR-CASCADE-3D` | `molecular-signaling-cascade-lod{0,1,2}.glb` | 14k / 4.6k / 1.2k | `MOL-SIG-CALMODULIN`, `MOL-SIG-CAMKII`, `MOL-SIG-CALCINEURIN`, `MOL-SIG-CAMP-PKA`, `MOL-SIG-PLC-IP3-PKC`, `MOL-SIG-CREB`, `MECH-032`, `MECH-033`, `MECH-034` | Interior spine postsinaptik `StudioCSynaptic.tsx` (Stage 5 LTP/LTD) dan halaman UCES `MECH-032`–`034`. `CaMKII` berbentuk holoenzim dodekamer/roda bergigi khas. |

#### 4B. 65 Model 3D Molekul Individual Low-Poly (Inspektor Entitas `MOD-04` & `/knowledge/MOL-*`)

Agar **setiap** entitas di [molecular-entities.json](registries/molecular-entities/molecular-entities.json) dapat ditampilkan sebagai objek 3D individual (atau mini-preview 3D di UCES Inspector / `MOD-04`):

- **15 Kanal Ion Individual (`15` file `.glb`, 2k–4k tris tiap file di `public/assets/models/studio-c/channels/`):** `mol-ch-nav1-1.glb`, `mol-ch-nav1-2.glb`, `mol-ch-nav1-6.glb`, `mol-ch-nav1-7.glb`, `mol-ch-kv1-1.glb`, `mol-ch-kv2-1.glb`, `mol-ch-kv3-1.glb`, `mol-ch-kv4-2.glb`, `mol-ch-kv7-2.glb`, `mol-ch-cav1-2.glb`, `mol-ch-cav2-1.glb`, `mol-ch-cav2-2.glb`, `mol-ch-cav3-1.glb`, `mol-ch-hcn1.glb`, `mol-ch-k2p-leak.glb`.
- **18 Reseptor Individual (`18` file `.glb`, 2k–5k tris di `public/assets/models/studio-c/receptors/`):**
  - *Ionotropik (8):* `mol-rec-ampar.glb` (tetramer), `mol-rec-nmdar.glb` (tetramer + Mg²⁺), `mol-rec-kainate.glb` (tetramer), `mol-rec-gabaa.glb` (pentamer), `mol-rec-nachr-a7.glb` (pentamer), `mol-rec-5ht3.glb` (pentamer), `mol-rec-glycine.glb` (pentamer), `mol-rec-p2x7.glb` (trimer).
  - *Metabotropik 7-TM GPCR + kompleks G-protein (10):* `mol-rec-mglur1-5.glb`, `mol-rec-mglur2-3.glb`, `mol-rec-gabab.glb` (heterodimer), `mol-rec-drd1.glb`, `mol-rec-drd2.glb`, `mol-rec-adrenergic-b1.glb`, `mol-rec-muscarinic-m1.glb`, `mol-rec-5ht1a-2a.glb`, `mol-rec-cb1.glb`, `mol-rec-mor-orexin.glb`.
- **14 Neurotransmitter & Neuropeptida 3D Ball-and-Stick / Ribbon (`14` file `.glb`, 0.5k–2k tris di `public/assets/models/studio-c/transmitters/`):** `mol-nt-glutamate.glb`, `mol-nt-gaba.glb`, `mol-nt-dopamine.glb`, `mol-nt-serotonin.glb`, `mol-nt-acetylcholine.glb`, `mol-nt-norepinephrine.glb`, `mol-nt-histamine.glb`, `mol-nt-glycine-atp.glb`, `mol-pep-orexin.glb`, `mol-pep-endorphin-enk.glb`, `mol-pep-substance-p.glb`, `mol-pep-oxytocin-avp.glb`, `mol-pep-npy-vip.glb`, `mol-pep-bdnf.glb`.
- **10 Pompa, Transporter & Mesin Vesikel (`10` file `.glb`, 2k–4k tris di `public/assets/models/studio-c/transporters/`):** `mol-pump-nak-atpase.glb`, `mol-pump-pmca-ncx.glb`, `mol-trans-kcc2-nkcc1.glb`, `mol-trans-eaat2.glb`, `mol-trans-gat1.glb`, `mol-trans-monoamine.glb`, `mol-trans-vesicular.glb`, `mol-ves-snare.glb`, `mol-ves-syt1.glb`, `mol-ves-ache.glb`.
- **8 Kompleks Signaling & Scaffold (`8` file `.glb`, 2k–4k tris di `public/assets/models/studio-c/signaling/`):** `mol-sig-calmodulin.glb`, `mol-sig-camkii.glb`, `mol-sig-calcineurin.glb`, `mol-sig-camp-pka.glb`, `mol-sig-plc-ip3-pkc.glb`, `mol-sig-creb.glb`, `mol-sig-psd95.glb`, `mol-sig-clock-bmal1.glb` (melengkapi seluruh 65 entitas `MOL-*` sebagai objek 3D individual).

---

### KATEGORI 5 — Model 3D Studio D: Neural Networks & Connectomes (10 Paket `.glb`)

Dipetakan ke `STUDIO_D_NETWORK` di [assets-3d.json](registries/assets-3d/assets-3d.json), [StudioDNetwork.tsx](src/studios/StudioDNetwork.tsx), [ConnectomicsPage.tsx](src/modules/m06-connectomics/ConnectomicsPage.tsx) (`MOD-06`), dan [DigitalTwinPage.tsx](src/modules/m08-comp-lab/DigitalTwinPage.tsx) (`EXP-042`).

| Kode | Nama File Usulan (di `public/assets/models/studio-d/`) | Spesifikasi & Budget | Entitas Terpetakan | Digunakan Di Mana Saat Pemasangan |
|---|---|---|---|---|
| `ASSET-NET-MICROCIRCUIT-EI` | `network-microcircuit-ei-props.glb` | LOD0 40k / LOD1 16k / LOD2 4k; kerangka 6 lapisan kortikal semi-transparan (`L1`–`L6`) + mesh instanced ultra-low-poly neuron Eksitatorik (piramid stylized `<=36 tris`) dan Inhibitorik (soma bulat multipolar `<=36 tris`). | `CIRC-001`–`005`, `MODEL-020`–`022` | `StudioDNetwork.tsx` mode `microcircuit` (mengganti `<coneGeometry>` & `<sphereGeometry>` baris 223–227). |
| `ASSET-NET-HIPP-TRISYNAPTIC` | `network-hippocampus-trisynaptic.glb` | LOD0 24k / LOD1 8k / LOD2 2.4k; struktur penyangga 3D loop `EC -> DG -> CA3 -> CA1 -> Subiculum` dengan panah arah & node klaster untuk visualisasi bobot STDP `EXP-041`. | `CIRC-007`, `CIRC-008`, `MODEL-024`, `EXP-041` | `StudioDNetwork.tsx` & `DigitalTwinPage.tsx` (`EXP-041` STDP -> Recall). |
| `ASSET-NET-CONNECTOME-68` | `network-connectome-brain-hull.glb` | LOD0 30k / LOD1 10k / LOD2 3k; cangkang otak transparan Desikan–Killiany akurat + wireframe halus anatomis (mengganti 2 bola `SphereGeometry` di `StudioDNetwork.tsx:159–170`) + cincin jangkar 68 centroid. | `CIRC-029`–`033`, `MODEL-027`, `MODEL-028`, `EXP-042` | `StudioDNetwork.tsx` mode `connectome68`, `MOD-06`, `MOD-08` (`MODEL-028`), `DigitalTwinPage.tsx` (`EXP-042`). |
| `ASSET-NET-SYNTHETIC-BENCHMARK` | `network-synthetic-shell-props.glb` | LOD0 18k / LOD1 6k / LOD2 1.8k; cincin topologi Watts–Strogatz, selubung komunitas Louvain, dan tanda silang/retikel 3D untuk node yang dilesi (`lesionedNodes`). | `CIRC-034`, `MODEL-027`, `MODEL-028`, `EXP-038` | `StudioDNetwork.tsx` saat mode synthetic/lesion (`ConnectomicsPage.tsx`). |
| `D3D-PROP-01`–`06` | `instanced-node-excitatory.glb`, `instanced-node-inhibitory.glb`, `instanced-node-hub-crown.glb`, `instanced-node-lesion-marker.glb`, `edge-style-empirical-tube.glb`, `edge-style-functional-dash.glb` (6 file) | Aset komponen instancing (`<100 tris` per mesh) untuk mendukung hingga `N=4,000` neuron dan pembedaan gaya tepi wajib (`EMPIRICAL_STRUCTURAL` solid vs `ESTIMATED_FUNCTIONAL` putus-putus vs `SYNTHETIC` titik-titik). | `STUDIO_D_NETWORK` | `StudioDNetwork.tsx` (`THREE.InstancedMesh` sesuai [3D_ENGINE_SPECIFICATION.md](docs/09-visualization/3D_ENGINE_SPECIFICATION.md) §3). |

---

### KATEGORI 6 — Tekstur PBR, Normal/AO Maps, Environment HDRI, Particle Sprites & LUT Colormaps (38 Aset)

Semua tekstur diproduksi dalam resolusi *power-of-two* (`256`, `512`, `1024`, `2048`), seamless/tileable jika berupa permukaan, format `PNG`/`WebP` (dan opsional `KTX2` BasisU untuk VRAM minimal `< 350 MB` sesuai [3D_ENGINE_SPECIFICATION.md](docs/09-visualization/3D_ENGINE_SPECIFICATION.md)).

| Kode | Nama File Usulan | Spesifikasi Teknis | Lokasi Simpan | Digunakan Di Mana Saat Pemasangan |
|---|---|---|---|---|
| `TEX-HDRI-01` | `studio-scientific-dark.hdr` | Equirectangular 512×256 HDRI `<250 KB`, 3-point neutral studio light (`#F8FAFC` key, `#7DD3FC` fill, `#A855F7` soft rim). | `public/assets/textures/hdri/` | `scene.environment` di [StudioViewport.tsx](src/studios/common/StudioViewport.tsx) untuk refleksi realistis `meshPhysicalMaterial` di Studios A–D. |
| `TEX-HDRI-02` | `studio-biophysics-rim.hdr` | Equirectangular 512×256 HDRI rim-lighting lembut untuk bahan kaca/membran translusen. | `public/assets/textures/hdri/` | Mode `channels` & `chemical` di [StudioCSynaptic.tsx](src/studios/StudioCSynaptic.tsx) dan glass-brain [StudioDNetwork.tsx](src/studios/StudioDNetwork.tsx). |
| `TEX-PBR-01`–`04` | `cortex-gyri-normal.png`, `cortex-gyri-ao.png`, `cortex-gyri-roughness.png`, `cortex-microvasculature-albedo.png` (4 file) | `2048×2048` (atau `1024×1024` WebP) PBR map permukaan korteks pial, alur sulkus gelap lembut, dan tekstur mikrovaskular tipis. | `public/assets/textures/pbr/` | Material korteks di [StudioABrain.tsx](src/studios/StudioABrain.tsx) (baris 233). |
| `TEX-PBR-05`–`07` | `cerebellum-folia-normal.png`, `cerebellum-folia-bump.png`, `cerebellum-folia-ao.png` (3 file) | `1024×1024` tekstur alur paralel folia serebelum halus (menggantikan deformasi sinus kasar `getFoliaSphere()` di [brainGeometry.ts](src/studios/brain/brainGeometry.ts)). | `public/assets/textures/pbr/` | Mesh `ANAT-CEREBELLUM` di [StudioABrain.tsx](src/studios/StudioABrain.tsx). |
| `TEX-PBR-08`–`09` | `white-matter-fiber-normal.png`, `white-matter-anisotropy-roughness.png` (2 file) | `1024×1024` tileable tekstur bundel serat aksonal memanjang (efek kilau anisotropik). | `public/assets/textures/pbr/` | Seluruh mesh `ASSET-WHITE-MATTER-TRACTS` (`Corpus Callosum`, `Arcuate`, `Fornix`, `Internal Capsule`) di Studio A. |
| `TEX-PBR-10`–`11` | `subcortical-tissue-normal.png`, `ventricle-csf-normal.png` (2 file) | `1024×1024` tekstur jaringan nukleus subkortikal halus & permukaan cairan CSF berkilau lembut. | `public/assets/textures/pbr/` | Nukleus dalam & `ASSET-VENTRICLES-3D` di [StudioABrain.tsx](src/studios/StudioABrain.tsx). |
| `TEX-PBR-12`–`14` | `membrane-phospholipid-albedo.png`, `membrane-phospholipid-normal.png`, `membrane-phospholipid-roughness.png` (3 file) | `1024×1024` tileable potongan kepala hidrofilik & ekor hidrofobik bilayer fosfolipid. | `public/assets/textures/pbr/` | Bilayer membran di [StudioCSynaptic.tsx](src/studios/StudioCSynaptic.tsx) (mengganti `<boxGeometry>` polos baris 237 & 268). |
| `TEX-PBR-15`–`16` | `myelin-lamellar-normal.png`, `myelin-lamellar-roughness.png` (2 file) | `1024×1024` tekstur gulungan spiral lamelar selubung mielin. | `public/assets/textures/pbr/` | Internode mielin `CELL-OLIGODENDROCYTE` di [StudioBCellular.tsx](src/studios/StudioBCellular.tsx) (baris 349). |
| `TEX-PBR-17`–`19` | `soma-membrane-normal.png`, `dendrite-microtubule-bump.png`, `psd95-electron-dense-albedo.png` (3 file) | `1024×1024` detail mikro permukaan soma, mikrotubulus, dan matriks padat PSD-95. | `public/assets/textures/pbr/` | [StudioBCellular.tsx](src/studios/StudioBCellular.tsx) & plak PSD [StudioCSynaptic.tsx](src/studios/StudioCSynaptic.tsx) (baris 194). |
| `TEX-PBR-20` | `cap-mni-cross-section-grid.png` | `1024×1024` tekstur pola grid koordinat milimeter + arsir halus untuk bidang penutup potongan (*stencil cap*). | `public/assets/textures/pbr/` | Stencil-capped orthogonal clipping planes di [StudioABrain.tsx](src/studios/StudioABrain.tsx) ([3D_ENGINE_SPECIFICATION.md](docs/09-visualization/3D_ENGINE_SPECIFICATION.md) §3). |
| `TEX-SPR-01`–`09` | `sprite-ap-glow.png`, `sprite-ion-na.png`, `sprite-ion-k.png`, `sprite-ion-ca.png`, `sprite-ion-cl.png`, `sprite-ion-mg.png`, `sprite-nt-glutamate.png`, `sprite-nt-gaba.png`, `sprite-nt-dopamine.png` (9 file) | `128×128` / `256×256` PNG transparan radial glow / partikel berlabel simbol kimia (`Na⁺`, `K⁺`, `Ca²⁺`, `Cl⁻`, `Mg²⁺`, `Glu`, `GABA`, `DA`). | `public/assets/textures/sprites/` | `ApPulse` di [StudioBCellular.tsx](src/studios/StudioBCellular.tsx), `DiffusingTransmitters` & ion pori di [StudioCSynaptic.tsx](src/studios/StudioCSynaptic.tsx), dan spike pulse di [StudioDNetwork.tsx](src/studios/StudioDNetwork.tsx). |
| `TEX-SPR-10`–`11` | `sprite-node-selection-ring.png`, `sprite-lesion-reticle.png` (2 file) | `256×256` billboard halo sorotan node terpilih & tanda lesi merah-rose. | `public/assets/textures/sprites/` | Node selection & `lesionedNodes` di [StudioDNetwork.tsx](src/studios/StudioDNetwork.tsx). |
| `TEX-LUT-01`–`05` | `lut-viridis-256.png`, `lut-cividis-256.png`, `lut-plasma-256.png`, `lut-diverging-ice-amber-256.png`, `lut-voltage-mv-256.png` (5 file) | `256×1` & `256×16` 1D Lookup Texture RAMAH BUTA WARNA (`-80 mV` navy `#0B1B3B` -> `+40 mV` cyan/amber `#38BDF8`/`#F59E0B`, NO Rainbow/Jet). | `public/assets/textures/luts/` | Shader `aVoltageColor` di Studio B (`MODEL-010`), aktivitas node Studio D (`EXP-042`), serta legenda colorbar di [HeatmapCanvas.tsx](src/components/charts/HeatmapCanvas.tsx) & [palette.ts](src/components/charts/palette.ts). |
| `TEX-MAT-01`–`02` | `matcap-scientific-glass.png`, `matcap-subsurface-tissue.png` (2 file) | `512×512` matcap tekstur untuk mode performa rendah (*low-end GPU / mobile fallback*) tanpa beban lighting dinamis. | `public/assets/textures/pbr/` | Fallback material hemat GPU di [StudioViewport.tsx](src/studios/common/StudioViewport.tsx) / Studios A–D. |

---

### KATEGORI 7 — Atlas 2D Interaktif, Pelat Irisan MNI & WebGL Fallback SVG (69 Aset)

Semua file SVG dirancang dengan **group ID kanonis** (`<g id="ANAT-HIPPOCAMPUS" data-entity-id="ANAT-HIPPOCAMPUS">`) agar saat dipasang nanti developer dapat langsung mengikat klik/hover ke UCES (`selectEntity` / `scheduleHoverTarget`) sesuai [MODULE_UX_SPECIFICATIONS.md](docs/13-ui-ux/MODULE_UX_SPECIFICATIONS.md) (`MOD-02` Empty/Error States).

| Kode | Nama File Usulan | Jumlah | Deskripsi & Spesifikasi | Lokasi Simpan | Digunakan Di Mana Saat Pemasangan |
|---|---|---:|---|---|---|
| `ATL-MNI-01`–`03` | `mni-plate-sagittal-midline.svg`, `mni-plate-coronal-y0.svg`, `mni-plate-axial-z0.svg` | 3 | Pelat siluet anatomis otak MNI presisi (kontur korteks, ventrikel, korpus kalosum, talamus, batang otak, serebelum; viewBox `0 0 120 110` & `0 0 600 550`) dengan sistem koordinat pas terhadap fungsi `view.coords(mni)`. | `public/assets/atlas-2d/mni-slices/` | Mengganti `<ellipse>` polos di panel *Orthogonal Stereotaxic Projections (MNI)* [StudioABrain.tsx](src/studios/StudioABrain.tsx) baris 332–359, dan `fallback2D` baris 179. |
| `ATL-MNI-04`–`18` | `mni-sagittal-x{0,15,30,45,60}.svg`, `mni-coronal-y{+40,+10,-15,-45,-75}.svg`, `mni-axial-z{-35,-15,+5,+25,+50}.svg` | 15 | Seri irisan multi-slice interaktif (5 potongan tiap sumbu) yang berubah selaras dengan slider `Sagittal Clip X`, `Coronal Clip Y`, `Axial Clip Z` pada mode 2D Schematic / WebGL context lost. | `public/assets/atlas-2d/mni-slices/` | `StudioABrain.tsx` mode `2D Schematic` (`fallback2D`) & [NeuroanatomyPage.tsx](src/modules/m02-neuroanatomy/NeuroanatomyPage.tsx). |
| `ATL-SRF-01`–`03` | `cortex-lateral-lobes-gyri.svg`, `cortex-medial-limbic-view.svg`, `cortex-ventral-cranial-nerves.svg` | 3 | 3 pelat anatomi permukaan otak berlabel (Lateral: 4 lobus + M1/S1/Broca/STG/V1/MT/dlPFC; Medial: Cingulate/ACC/PCC/Corpus Callosum/Fornix/Brainstem; Ventral: Olfactory/Optic chiasm/CN I–XII). | `public/assets/atlas-2d/anatomy-plates/` | `StudioABrain.tsx` `fallback2D`, [NeuroanatomyPage.tsx](src/modules/m02-neuroanatomy/NeuroanatomyPage.tsx), dan artikel `/knowledge/ANAT-*`. |
| `ATL-XSEC-01`–`08` | `hippocampus-coronal-subfields.svg`, `spinal-cord-rexed-laminae.svg`, `brainstem-3levels-crosssection.svg`, `retina-laminar-layers.svg`, `cochlea-organ-of-corti.svg`, `neocortex-6-layers-l1-l6.svg`, `cerebellar-cortex-3-layers.svg`, `meninges-bbb-cutaway.svg` | 8 | 8 pelat potongan histologis/anatomis khusus yang tidak terlihat jelas dari tampilan luar 3D makro (Subfield DG/CA3/CA2/CA1/Sub/EC; Rexed I–IX; Midbrain/Pons/Medulla; Retina; Organ of Corti; Neokorteks L1–L6; Serebelum 3 lapis; Meninges & Sawar Darah-Otak). | `public/assets/atlas-2d/anatomy-plates/` | Kartu detail [NeuroanatomyPage.tsx](src/modules/m02-neuroanatomy/NeuroanatomyPage.tsx), [UCESInspectorDrawer.tsx](src/components/uces/UCESInspectorDrawer.tsx), dan halaman `/knowledge/ANAT-*` terkait. |
| `ATL-CEL-01`–`30` | `cell-2d-<id>.svg` untuk seluruh **30 `CELL-*`** (lihat Lampiran B) | 30 | 30 ilustrasi vektor 2D ilmiah presisi (skala bar `µm`, warna konsisten cyan/violet/emerald, label kompartemen Soma/Dendrit/AIS/Akson/Mielin/Endfeet clickable). | `public/assets/atlas-2d/cells-2d/` | `fallback2D` di [StudioBCellular.tsx](src/studios/StudioBCellular.tsx), kartu *Side-by-Side Cell Comparison* di [CellularPage.tsx](src/modules/m03-cellular/CellularPage.tsx) baris 136, dan `/knowledge/CELL-*`. |
| `ATL-SYN-01`–`07` | `synapse-chemical-6stage.svg`, `synapse-electrical-gap.svg`, `ion-channel-hh-gating.svg`, `nmda-mg-block-coincidence.svg`, `intracellular-ltp-ltd-cascade.svg`, `membrane-rc-circuit-enhanced.svg`, `action-potential-5phases.svg` | 7 | 7 diagram vektor 2D ilmiah klik-able untuk fallback Studio C (`chemical`/`electrical`/`channels`), mekanisme blok Mg²⁺ NMDA, kaskade CaMKII/CREB, upgrade diagram RC [NeurophysiologyPage.tsx](src/modules/m07-neurophysiology/NeurophysiologyPage.tsx) baris 74, dan 5 fase AP. | `public/assets/atlas-2d/synaptic-2d/` | `fallback2D` [StudioCSynaptic.tsx](src/studios/StudioCSynaptic.tsx), [MolecularPage.tsx](src/modules/m04-molecular/MolecularPage.tsx), [SynapticPage.tsx](src/modules/m05-synaptic/SynapticPage.tsx), dan [NeurophysiologyPage.tsx](src/modules/m07-neurophysiology/NeurophysiologyPage.tsx). |
| `ATL-NET-01`–`03` | `connectome-68-glassbrain-2d.svg`, `microcircuit-ei-laminar-2d.svg`, `graph-topologies-4way-2d.svg` | 3 | Peta glass-brain 2D 68-region Desikan–Killiany (dorsal + lateral), diagram mikro-sirkuit 80% E / 20% I, dan perbandingan visual 4 topologi graf (Ring Lattice, Watts–Strogatz, Modular, Barabási–Albert). | `public/assets/atlas-2d/network-2d/` | `fallback2D` [StudioDNetwork.tsx](src/studios/StudioDNetwork.tsx), [ConnectomicsPage.tsx](src/modules/m06-connectomics/ConnectomicsPage.tsx), dan `MOD-11` tab Networks. |

---

### KATEGORI 8 — Ilustrasi Ilmiah, Diagram Sirkuit, Sistem, Mekanisme, Model, Eksperimen & Analitik (350 Aset)

Kategori terbesar untuk mengubah halaman teks/badge menjadi ensiklopedia & laboratorium visual ilmiah yang utuh lintas `MOD-01`–`MOD-12` dan `616` artikel UCES (`/knowledge/:entityId`).

#### 8A. Navigasi Skala, Modul, Guided Path & Domain Riset (42 Aset)

| Kode | Daftar File Usulan | Jumlah | Spesifikasi | Lokasi Simpan | Digunakan Di Mana Saat Pemasangan |
|---|---|---:|---|---|---|
| `ILL-SCL-01`–`09` | `scale-L1-molecular.svg`, `scale-L2-subcellular.svg`, `scale-L3-cellular.svg`, `scale-L4-synaptic.svg`, `scale-L5-microcircuit.svg`, `scale-L6-mesoscopic.svg`, `scale-L7-brain-regions.svg`, `scale-L8-whole-brain-networks.svg`, `scale-L9-systems-cognition.svg` | 9 | Ilustrasi tematik skala logaritmik `240×160` SVG/WebP (dari kanal ion `0.1 nm` hingga jaringan kognitif makro). | `public/assets/illustrations/scales/` | *Nine Biological Scales Navigator* di [ObservatoryPage.tsx](src/modules/m01-observatory/ObservatoryPage.tsx) (baris 106–154) & kartu *Scale Scope* di [AppShell.tsx](src/components/shell/AppShell.tsx) (baris 276). |
| `ILL-MOD-01`–`12` | `card-mod01-observatory.webp`, `card-mod02-neuroanatomy.webp`, `card-mod03-cellular.webp`, `card-mod04-molecular.webp`, `card-mod05-synaptic.webp`, `card-mod06-connectomics.webp`, `card-mod07-neurophysiology.webp`, `card-mod08-comp-lab.webp`, `card-mod09-systems.webp`, `card-mod10-cognitive.webp`, `card-mod11-analytics.webp`, `card-mod12-knowledge.webp` | 12 | Banner kartu `640×240` (`8:3`) WebP + SVG gelap bergaya *scientific workstation* tanpa teks berlebihan, untuk tiap modul `MOD-01`–`MOD-12`. | `public/assets/illustrations/modules/` | Grid *All Twelve CORTEXIA Modules* di [ObservatoryPage.tsx](src/modules/m01-observatory/ObservatoryPage.tsx) (baris 203–217) & header hero masing-masing halaman modul. |
| `ILL-LND-01` | `landing-hero-neural-silhouette.webp` / `.svg` | 1 | Artwork hero resolusi tinggi (`1920×1080` transparan/radial dark) siluet korteks tipis berdenyut halus sebagai backing layer di belakang `<canvas>` jaringan. | `public/assets/illustrations/modules/` | [LandingPage.tsx](src/modules/m00-landing/LandingPage.tsx) & fallback saat `prefers-reduced-motion: reduce`. |
| `ILL-GDE-01`–`08` | `step-01-overview.svg`, `step-02-brain.svg`, `step-03-neuron.svg`, `step-04-hodgkin-huxley.svg`, `step-05-synapse.svg`, `step-06-circuit-twin.svg`, `step-07-signals.svg`, `step-08-knowledge.svg` | 8 | 8 ilustrasi mini `160×90` SVG untuk 8 langkah di [src/data/learningPath.ts](src/data/learningPath.ts) (`GUIDED_PATH`). | `public/assets/illustrations/guided-path/` | Seksi *"Start here: a guided route in 8 steps"* di [ObservatoryPage.tsx](src/modules/m01-observatory/ObservatoryPage.tsx) (baris 67–83). |
| `ILL-DOM-01`–`12` | `dom-dev.svg`, `dom-neurogen.svg`, `dom-plast.svg`, `dom-immuno.svg`, `dom-vasc.svg`, `dom-cp.svg`, `dom-mod.svg`, `dom-circ.svg`, `dom-comp.svg`, `dom-tech.svg`, `dom-learn.svg`, `dom-theory.svg` | 12 | 12 ilustrasi header (`480×240` SVG/WebP) untuk 12 Domain Riset Khusus: `DOM-DEV` (Developmental), `DOM-NEUROGEN` (Neurogenesis), `DOM-PLAST` (Plasticity), `DOM-IMMUNO` (Neuroimmunology), `DOM-VASC` (Neurovascular/BOLD), `DOM-CP` (Computational Psychiatry), `DOM-MOD` (Neuromodulation), `DOM-CIRC` (Circadian/Sleep), `DOM-COMP` (Comparative/Evolutionary), `DOM-TECH` (Neurotech/BCI), `DOM-LEARN` (Learning & Memory), `DOM-THEORY` (Theoretical Neuroscience). | `public/assets/illustrations/domains/` | Halaman artikel `/knowledge/DOM-*` ([KnowledgePage.tsx](src/modules/m12-knowledge-library/KnowledgePage.tsx)) & lensa domain di [ObservatoryPage.tsx](src/modules/m01-observatory/ObservatoryPage.tsx). |

#### 8B. 34 Diagram Skematik Sirkuit & Jalur Saraf (`CIRC-001`–`CIRC-034`, 34 SVG)

**Lokasi simpan:** `public/assets/illustrations/circuits/` (`circ-001.svg` s/d `circ-034.svg`, ukuran standar `640×380`, anak panah eksitatorik cyan ujung segitiga `▷`, inhibitorik violet ujung bulatan `●`, neuromodulatori amber garis putus-putus).  
**Digunakan di:** Kartu sirkuit [ConnectomicsPage.tsx](src/modules/m06-connectomics/ConnectomicsPage.tsx) (`MOD-06`), [SystemsPage.tsx](src/modules/m09-systems/SystemsPage.tsx) (`MOD-09`), [UCESInspectorDrawer.tsx](src/components/uces/UCESInspectorDrawer.tsx), dan `/knowledge/CIRC-*`.

- `CIRC-001`: Canonical Neocortical Laminar Microcircuit (`L4 -> L2/3 -> L5 -> L6`)
- `CIRC-002`: Feedforward Perisomatic Inhibition Motif (`Thalamus/Cortex -> PV+ Basket -> Pyramidal`)
- `CIRC-003`: Feedback (Recurrent) PING Gamma Microcircuit (`Pyramidal <-> PV+ Basket`)
- `CIRC-004`: Apical Dendritic Feedback Inhibition (`Pyramidal -> SST+ Martinotti -> L1 Tuft`)
- `CIRC-005`: Cortical Disinhibitory Motif (`VIP+ -> SST+ -> Pyramidal Dendrite`)
- `CIRC-006`: Lateral Surround Inhibition Motif
- `CIRC-007`: Hippocampal Trisynaptic Circuit (`EC -> DG -> CA3 -> CA1 -> Subiculum`)
- `CIRC-008`: Temporoammonic Direct Entorhinal–CA1 Pathway (`EC L3 -> CA1 Distal Tuft`)
- `CIRC-009`: Papez Extended Episodic Memory Circuit (`Hipp -> Fornix -> Mammillary -> Ant Thal -> Cingulate -> EC`)
- `CIRC-010`: Thalamocortical–Reticular (`TC – TRN – Cortex`) Loop
- `CIRC-011`: Basal Ganglia Direct (*'Go'*) Motor Loop
- `CIRC-012`: Basal Ganglia Indirect (*'No-Go'*) Suppressor Loop
- `CIRC-013`: Basal Ganglia Hyperdirect (*'Global Stop'*) Cortico-Subthalamic Pathway
- `CIRC-014`: Cerebellar Cortico-Nuclear-Olivary Microzone Loop
- `CIRC-015`: Amygdala Fear Conditioning & Prefrontal Extinction Circuit (`BLA -> CeA / vmPFC`)
- `CIRC-016`: Mesocorticolimbic Dopamine Reward Pathway (`VTA -> NAc & PFC`)
- `CIRC-017`: Nigrostriatal Dopaminergic Motor Pathway (`SNc -> Dorsal Striatum`)
- `CIRC-018`: Hypothalamic Sleep-Wake Flip-Flop Switch (`VLPO <-> Monoaminergic + Orexin`)
- `CIRC-019`: Retinogeniculate-Striate Visual Pathway (`Retina -> CN II -> LGN -> V1`)
- `CIRC-020`: Dorsal (*'Where/How'*) Visuomotor Stream (`V1 -> V2 -> MT/V5 -> IPS/FEF`)
- `CIRC-021`: Ventral (*'What'*) Object Recognition Stream (`V1 -> V2 -> V4 -> Fusiform/IT`)
- `CIRC-022`: Ascending Binaural Auditory Pathway (`Cochlea -> CN VIII -> SOC -> IC -> MGN -> A1`)
- `CIRC-023`: Dorsal Column–Medial Lemniscus (DCML) Fine Touch & Proprioception
- `CIRC-024`: Anterolateral Spinothalamic Pain & Temperature Pathway
- `CIRC-025`: Descending `PAG -> RVM -> Dorsal Horn` Endogenous Analgesia Pathway
- `CIRC-026`: Lateral Corticospinal (Pyramidal) Voluntary Motor Tract
- `CIRC-027`: Vestibulo-Ocular Reflex (VOR) Three-Neuron Arc & Floccular Loop
- `CIRC-028`: Dorsal & Ventral Dual-Stream Language Network (`STG <-> Arcuate/Uncinate <-> IFG`)
- `CIRC-029`: Default Mode Network (`DMN`: PCC/Precuneus, vmPFC, Angular Gyrus, Hippocampus)
- `CIRC-030`: Frontoparietal Executive Control Network (`dlPFC`, IPS, MD Thalamus, Caudate)
- `CIRC-031`: Dorsal & Ventral Attention Networks (`FEF-IPS` vs `TPJ-VFC-Insula`)
- `CIRC-032`: Cingulo-Opercular / Salience Network (`dACC`, Anterior Insula, Amygdala, PAG)
- `CIRC-033`: Whole-Brain Parcellated 68-Region Structural Connectome Schematic
- `CIRC-034`: Synthetic Watts–Strogatz & Brunel In-Silico Benchmark Topology Diagram

#### 8C. 17 Peta Alur Relay Sistem Fungsional (`SYS-*`, 17 SVG)

**Lokasi simpan:** `public/assets/illustrations/systems/` (`sys-<slug>.svg`, `720×340` SVG interaktif dengan node `<g id="ANAT-...">`).  
**Digunakan di:** [SystemsPage.tsx](src/modules/m09-systems/SystemsPage.tsx) (`MOD-09` mengganti/memperkaya barisan teks panah di baris 62–74) dan `/knowledge/SYS-*`.

1. `sys-visual.svg` (`SYS-VISUAL`) — Visual System (Retina -> LGN -> V1 -> Dorsal/Ventral)
2. `sys-auditory.svg` (`SYS-AUDITORY`) — Auditory System (Cochlea -> CN VIII -> SOC -> IC -> MGN -> A1)
3. `sys-somatosensory.svg` (`SYS-SOMATOSENSORY`) — Somatosensory System (DRG -> DCML -> VPL -> S1)
4. `sys-vestibular.svg` (`SYS-VESTIBULAR`) — Vestibular Balance & Gaze Stabilization
5. `sys-olfactory.svg` (`SYS-OLFACTORY`) — Olfactory Chemosensory System (bypass talamus -> Piriform/Amygdala/OFC)
6. `sys-gustatory.svg` (`SYS-GUSTATORY`) — Gustatory & Viscerosensory Taste System (NTS -> VPM -> Insula)
7. `sys-motor.svg` (`SYS-MOTOR`) — Somatic Voluntary & Subcortical Motor Control (M1, Basal Ganglia, Cerebellum, Spinal Cord)
8. `sys-autonomic.svg` (`SYS-AUTONOMIC`) — Autonomic Nervous System (Sympathetic, Parasympathetic & Enteric)
9. `sys-pain.svg` (`SYS-PAIN`) — Nociceptive Ascending & Descending PAG-RVM Modulation
10. `sys-sleep.svg` (`SYS-SLEEP`) — Sleep, Wakefulness & Circadian Arousal (SCN + VLPO + LC/Raphe/Orexin)
11. `sys-emotion.svg` (`SYS-EMOTION`) — Emotion, Threat Valuation & Affective Regulation (Amygdala/Insula/vmPFC/ACC)
12. `sys-reward.svg` (`SYS-REWARD`) — Mesocorticolimbic Reward, Valuation & Reinforcement (VTA/NAc/OFC/Habenula)
13. `sys-memory-consolidation.svg` (`SYS-MEMORY-CONSOLIDATION`) — Declarative & Spatial Memory Consolidation (Hippocampal–Neocortical replay)
14. `sys-language.svg` (`SYS-LANGUAGE`) — Dual-Stream Speech & Language (Wernicke/STG <-> Arcuate/Uncinate <-> Broca/IFG)
15. `sys-executive-control.svg` (`SYS-EXECUTIVE-CONTROL`) — Frontoparietal Executive Control & Attention
16. `sys-default-mode.svg` (`SYS-DEFAULT-MODE`) — Default Mode & Internal Mentation Network
17. `sys-neuroendocrine.svg` (`SYS-NEUROENDOCRINE`) — Hypothalamic–Pituitary–Adrenal (HPA) Neuroendocrine & Stress Axis

#### 8D. 11 Diagram Jaringan Terdistribusi Kognitif (`COG-*`, 11 SVG)

**Lokasi simpan:** `public/assets/illustrations/cognition/` (`cog-<slug>.svg`, `640×360` SVG; **WAJIB** menampilkan koneksi multi-regio terdistribusi sesuai prinsip *Anti-Phrenology* di [CognitivePage.tsx](src/modules/m10-cognitive/CognitivePage.tsx) baris 44!).  
**Digunakan di:** Kartu & panel detail [CognitivePage.tsx](src/modules/m10-cognitive/CognitivePage.tsx) (`MOD-10`) dan `/knowledge/COG-*`.

1. `cog-memory-enc-ret.svg` (`COG-MEMORY-ENC-RET`) — Episodic Memory Encoding & Retrieval
2. `cog-memory-lt.svg` (`COG-MEMORY-LT`) — Taxonomy Long-Term Memory (Declarative vs Non-Declarative)
3. `cog-working-memory.svg` (`COG-WORKING-MEMORY`) — Prefrontal–Parietal Attractor Maintenance & Manipulation
4. `cog-attention.svg` (`COG-ATTENTION`) — Dorsal Goal-Directed vs Ventral Stimulus-Driven Attention
5. `cog-perception.svg` (`COG-PERCEPTION`) — Hierarchical Sensory Perception & Predictive Coding Loop
6. `cog-decision.svg` (`COG-DECISION`) — Evidence Accumulation (DDM / Wong–Wang Attractor) & Value Circuit
7. `cog-learning.svg` (`COG-LEARNING`) — Tri-Paradigm Neural Learning (Hebbian, Supervised Error, RL Dopamine)
8. `cog-language.svg` (`COG-LANGUAGE`) — Dual-Stream Language Comprehension & Production
9. `cog-emotion-reg.svg` (`COG-EMOTION-REG`) — Cognitive Reappraisal & Prefrontal–Amygdala Regulation
10. `cog-control.svg` (`COG-CONTROL`) — Conflict Monitoring (dACC), dlPFC Control & Hyperdirect Stop
11. `cog-consciousness.svg` (`COG-CONSCIOUSNESS`) — Komparasi Visual 3 Kerangka Teoritis (*Global Neuronal Workspace*, *Integrated Information Theory*, *Predictive Processing* — berbadge `THEORETICAL_MODEL`)

#### 8E. 8 Peta Proyeksi Neurotransmitter & 14 Struktur Kimia 2D Skeletal (`22` SVG)

**Lokasi simpan:** `public/assets/illustrations/transmitters/`.  
**Digunakan di:** Tab *"3. Eight Neurotransmitter Systems"* dan *"1. Ion Channels & Receptors"* di [MolecularPage.tsx](src/modules/m04-molecular/MolecularPage.tsx) (`MOD-04`) serta halaman `/knowledge/MOL-NT-*` dan `/knowledge/MOL-PEP-*`.

- **8 Peta Proyeksi Otak Sagittal (`nt-map-*.svg`, `420×260`):** `nt-map-glutamate.svg`, `nt-map-gaba.svg`, `nt-map-dopamine.svg` (VTA/SNc -> Striatum/PFC), `nt-map-serotonin.svg` (Raphe -> whole brain), `nt-map-acetylcholine.svg` (Nucleus Basalis/PPT -> Cortex/Hipp), `nt-map-norepinephrine.svg` (Locus Coeruleus -> whole brain), `nt-map-histamine.svg` (TMN -> cortex), `nt-map-neuropeptides.svg` (Orexin/Opioids/BDNF).
- **14 Struktur Kimia 2D Skeletal IUPAC / Skematik Peptida (`chem-*.svg`, `240×160`, garis `#F1F5F9` & heteroatom warna standar N `#38BDF8`, O `#F43F5E`, P `#F59E0B`):** `chem-glutamate.svg`, `chem-gaba.svg`, `chem-dopamine.svg`, `chem-serotonin.svg`, `chem-acetylcholine.svg`, `chem-norepinephrine.svg`, `chem-histamine.svg`, `chem-glycine.svg`, `chem-atp.svg`, `chem-orexin-peptide.svg`, `chem-endorphin-enkephalin.svg`, `chem-substance-p.svg`, `chem-oxytocin-avp.svg`, `chem-bdnf-trkb.svg`.

#### 8F. 52 Diagram Mekanisme Fisiologis (`MECH-001`–`MECH-052`, 52 SVG)

**Lokasi simpan:** `public/assets/illustrations/mechanisms/` (`mech-001.svg` s/d `mech-052.svg`, `480×280` SVG).  
**Digunakan di:** [SynapticPage.tsx](src/modules/m05-synaptic/SynapticPage.tsx) (`MOD-05`), [NeurophysiologyPage.tsx](src/modules/m07-neurophysiology/NeurophysiologyPage.tsx) (`MOD-07`), [UCESInspectorDrawer.tsx](src/components/uces/UCESInspectorDrawer.tsx), dan `/knowledge/MECH-*`.

- *Membran & Eksitabilitas (`MECH-001`–`018`):* `MECH-001` Resting Potential, `MECH-002` Nernst Balance, `MECH-003` Na⁺/K⁺-ATPase, `MECH-004` NKCC1→KCC2 Chloride Shift, `MECH-005` Capacitive RC Filtering, `MECH-006` S4 Helix Voltage Sensor, `MECH-007` AP Threshold & Na⁺ Upstroke, `MECH-008` Ball-and-Chain h-Gate Inactivation, `MECH-009` KV Repolarization & AHP, `MECH-010` Absolute vs Relative Refractory, `MECH-011` Anodal Break Rebound, `MECH-012` AIS Spike Initiation, `MECH-013` Unmyelinated Continuous Conduction, `MECH-014` Myelinated Saltatory Conduction, `MECH-015` Dendritic Backpropagation (bAP), `MECH-016` Type I (SNIC) vs Type II (Hopf) Excitability, `MECH-017` Spike-Frequency Adaptation (`I_M`/AHP), `MECH-018` Thalamocortical CaV3.1 T-Current Bursting.
- *Sinapsis & Integrasi Dendritik (`MECH-019`–`028`):* `MECH-019` Presynaptic CaV2.1/2.2 Ca²⁺ Microdomain, `MECH-020` SNARE Zippering & Synaptotagmin-1 Fusion, `MECH-021` Vesicle Endocytosis & Refilling, `MECH-022` Fast AMPA EPSP, `MECH-023` NMDA Coincidence & Mg²⁺ Unblock, `MECH-024` GABA_A Hyperpolarizing/Shunting IPSP, `MECH-025` Slow GABA_B & GIRK, `MECH-026` Gap-Junction Electrotonic Sync, `MECH-027` Dendritic Spatial/Temporal Summation, `MECH-028` Dendritic NMDA/Ca²⁺ Plateau Potentials.
- *Plastisitas & Homeostasis (`MECH-029`–`041`):* `MECH-029` Short-Term Facilitation (STF), `MECH-030` Short-Term Depression (STD/RRP Depletion), `MECH-031` Retrograde Endocannabinoid DSI/DSE, `MECH-032` Early LTP (CaMKII & AMPAR Insertion), `MECH-033` Late LTP (PKA/MAPK/CREB Transcription), `MECH-034` NMDA/mGluR LTD, `MECH-035` Pair & Triplet STDP, `MECH-036` Inhibitory STDP (iSTDP), `MECH-037` Dopamine 3-Factor Corticostriatal Plasticity, `MECH-038` Multiplicative Homeostatic Scaling, `MECH-039` Intrinsic Plasticity & AIS Relocation, `MECH-040` Structural Dendritic Spine Morphogenesis, `MECH-041` Microglial Complement Synaptic Pruning.
- *Dinamika Jaringan, Glia & Neuromodulasi (`MECH-042`–`052`):* `MECH-042` E/I Fluctuation-Driven Balance, `MECH-043` PING Gamma Generation, `MECH-044` Thalamocortical Alpha & Sleep Spindles, `MECH-045` Hippocampal Theta-Gamma PAC & SWR, `MECH-046` Coupled Oscillator Phase Synchronization, `MECH-047` Astrocytic Glutamate Clearance & K⁺ Buffering, `MECH-048` Astrocyte-Neuron Lactate Shuttle (ANLS), `MECH-049` Neurovascular Coupling & BOLD, `MECH-050` Ascending Monoaminergic/Cholinergic Gain Modulation, `MECH-051` SCN Molecular Circadian TTFL & Sleep Flip-Flop, `MECH-052` Persistent NMDA Reverberation & Attractor Competition.

#### 8G. 28 Diagram Arsitektur Model Komputasional + 6 Track Icons + 3 Digital Twin Pipelines + 42 Thumbnail Eksperimen (79 Aset)

| Kode | Daftar File Usulan | Jumlah | Spesifikasi | Lokasi Simpan | Digunakan Di Mana Saat Pemasangan |
|---|---|---:|---|---|---|
| `ILL-MDL-01`–`28` | `model-001.svg` s/d `model-028.svg` (seluruh 28 model: `MODEL-001` HH, `002` Morris-Lecar, `003` Connor-Stevens, `004` FitzHugh-Nagumo, `005` CUBA-LIF, `006` COBA-LIF, `007` QIF/Theta, `008` AdEx, `009` Izhikevich, `010` Rall Cable, `011` Single-Exp Synapse, `012` Alpha Synapse, `013` Bi-Exp AMPA/GABA, `014` NMDA Mg²⁺, `015` Gap Junction, `016` Tsodyks–Markram STP, `017` Wilson–Cowan, `018` Jansen–Rit, `019` Wong–Wang, `020` Synfire Chain, `021` Brunel E/I SNN, `022` Vogels iSTDP, `023` Hebbian/Oja/BCM, `024` Pair/Triplet STDP, `025` Homeostatic Scaling, `026` TD-RL Dopamine, `027` Kuramoto Oscillators, `028` Connectome Diffusion) | 28 | Diagram skematik model (`420×220` SVG): sirkuit ekuivalen, sketsa nullcline/bifurkasi, atau blok koneksi populasi untuk memahami struktur matematika dalam 3 detik. | `public/assets/illustrations/models/` | Panel 1 (*Model & Governing Equations*) di [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx) & halaman `/knowledge/MODEL-*`. |
| `ILL-TRK-01`–`06` | `track-01-neuron.svg`, `track-02-synapse.svg`, `track-03-population.svg`, `track-04-network.svg`, `track-05-plasticity.svg`, `track-06-connectome.svg` | 6 | 6 ikon/badge kategori (`48×48` SVG) untuk 6 grup `MODEL_TRACKS` di [learningPath.ts](src/data/learningPath.ts). | `public/assets/illustrations/models/` | Katalog kiri *Model Catalog (28)* di [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx) (baris 225). |
| `ILL-TWN-01`–`03` | `twin-exp040-excitability-ping.svg`, `twin-exp041-stdp-recall.svg`, `twin-exp042-connectome-plv.svg` | 3 | 3 diagram alir visual 5-Tier Digital Twin (`960×260` SVG) yang membedakan tegas jembatan `MECHANISTIC` (garis solid emerald `#10B981`) vs `CONCEPTUAL` (garis putus-putus amber `#F59E0B`). | `public/assets/illustrations/digital-twin/` | Header diagram *Cross-Scale Coupling Stages* di [DigitalTwinPage.tsx](src/modules/m08-comp-lab/DigitalTwinPage.tsx) (baris 89–120) & kartu Twin di [ObservatoryPage.tsx](src/modules/m01-observatory/ObservatoryPage.tsx). |
| `ILL-EXP-01`–`42` | `exp-001.svg` s/d `exp-042.svg` (seluruh 42 eksperimen di [experiments.json](registries/experiments/experiments.json)) | 42 | Mini-preview hasil/setup eksperimen (`320×160` SVG/WebP) — mis. f-I curve (`EXP-002`), TTX/TEA blockade (`EXP-005`), SNIC vs Hopf (`EXP-009`), 5-Class Izhikevich (`EXP-016`), Brunel phase diagram (`EXP-030`), Bi & Poo STDP curve (`EXP-034`), TD-RL US→CS shift (`EXP-036`), Hub Lesion (`EXP-038`), Digital Twin `EXP-040`–`042`. | `public/assets/illustrations/experiments/` | Carousel *Featured Experiments* di [ObservatoryPage.tsx](src/modules/m01-observatory/ObservatoryPage.tsx), preset eksperimen `MOD-08`, dan inspektor `EXP-*` di [UCESInspectorDrawer.tsx](src/components/uces/UCESInspectorDrawer.tsx) (baris 167). |

#### 8H. 5 Gelombang Pita Osilasi, 26 Diagram Metode Analitik & 22 Preview Dataset (53 Aset)

| Kode | Daftar File Usulan | Jumlah | Spesifikasi | Lokasi Simpan | Digunakan Di Mana Saat Pemasangan |
|---|---|---:|---|---|---|
| `ILL-OSC-01`–`05` | `band-delta-0.5-4hz.svg`, `band-theta-4-8hz.svg`, `band-alpha-8-12hz.svg`, `band-beta-13-30hz.svg`, `band-gamma-30-80hz.svg` | 5 | 5 strip waveform sinusoidal/realistis (`280×64` SVG) dengan frekuensi proporsional & kode warna Okabe–Ito. | `public/assets/illustrations/oscillations/` | Seksi *Neural Oscillation Bands* di [NeurophysiologyPage.tsx](src/modules/m07-neurophysiology/NeurophysiologyPage.tsx) (baris 166–176) & KPI band powers di [AnalyticsPage.tsx](src/modules/m11-analytics/AnalyticsPage.tsx) (baris 217). |
| `ILL-ANL-01`–`26` | `analytic-001.svg` s/d `analytic-026.svg` (seluruh 26 metode: `001` Butterworth IIR, `002` Windowed-Sinc FIR, `003` Radix-2 FFT, `004` Welch PSD, `005` STFT Spectrogram, `006` Complex Morlet Wavelet, `007` ERP Averaging, `008` CAR & Artifact Rejection, `009` Spike Raster & Rate, `010` ISI/CV/CV2, `011` Fano Factor, `012` PSTH, `013` STA, `014` CCG/ACG, `015` Synchrony/PLV/Coherence, `016` Degree/Strength, `017` Clustering/Betweenness, `018` Path Length/Small-World σ, `019` Modularity Q/Lesion, `020` Descriptive/Quantiles, `021` Pearson/Spearman Matrix, `022` OLS Regression, `023` Bootstrap CI, `024` Permutation & BH-FDR, `025` OAT Sensitivity, `026` AIC/BIC Selection) | 26 | Diagram penjelasan visual konsep algoritma (`360×200` SVG) memakai palet Okabe–Ito & Viridis. | `public/assets/illustrations/analytics/` | Referensi metode di [AnalyticsPage.tsx](src/modules/m11-analytics/AnalyticsPage.tsx) (`MOD-11`), [UCESInspectorDrawer.tsx](src/components/uces/UCESInspectorDrawer.tsx), dan halaman `/knowledge/ANALYTIC-*`. |
| `ILL-DST-01`–`22` | `dset-001.svg` s/d `dset-022.svg` (seluruh 22 dataset di [datasets.json](registries/datasets/datasets.json): 5 Atlas `DSET-001..005`, 5 SWC Morphology `DSET-006..010`, 4 Ephys Traces `DSET-011..014`, 4 EEG/Connectome `DSET-015..018`, 4 Synthetic Benchmarks `DSET-019..022`) | 22 | Thumbnail tipe modalitas & sumber dataset (`320×140` SVG) lengkap dengan pembeda visual antara *External Catalog Reference* vs *In-Browser Synthetic Benchmark*. | `public/assets/illustrations/datasets/` | Katalog Dataset `/knowledge/datasets` di [KnowledgePage.tsx](src/modules/m12-knowledge-library/KnowledgePage.tsx) (baris 366–391) & pemilih dataset `MOD-11`. |

---

### KATEGORI 9 — Ikonografi UI Kustom, Provenance Badges & Simbol Kontrol (98 Ikon SVG)

Seluruh ikon SVG diproduksi dengan grid seragam `24×24` (`viewBox="0 0 24 24"`, `stroke="currentColor"`, `stroke-width="1.75"`, `stroke-linecap="round"`, `stroke-linejoin="round"`), tanpa hardcode warna (kecuali badge aksen), disediakan baik sebagai **file individual** maupun **1 SVG sprite tergabung** (`public/assets/icons/ui/cortexia-icons-sprite.svg`).

| Sub-Kelompok | Daftar Ikon Usulan | Jumlah | Lokasi Simpan | Digunakan Di Mana Saat Pemasangan |
|---|---|---:|---|---|
| **9A. 5 Work Environments** | `env-explore.svg` (kompas otak), `env-lab.svg` (osiloskop/labu), `env-analytics.svg` (spektrum gelombang), `env-knowledge.svg` (graf buku), `env-research.svg` (buku catatan/repro) | 5 | `public/assets/icons/environments/` | Navigasi atas `ENVIRONMENTS` di [AppShell.tsx](src/components/shell/AppShell.tsx) (baris 13–19 & 181–191). |
| **9B. 12 Primary Modules** | `mod-01-observatory.svg`, `mod-02-anatomy.svg`, `mod-03-cellular.svg`, `mod-04-molecular.svg`, `mod-05-synaptic.svg`, `mod-06-connectomics.svg`, `mod-07-physiology.svg`, `mod-08-lab.svg`, `mod-09-systems.svg`, `mod-10-cognitive.svg`, `mod-11-analytics.svg`, `mod-12-knowledge.svg` | 12 | `public/assets/icons/modules/` | Rail kiri `SUB_RAILS` di [AppShell.tsx](src/components/shell/AppShell.tsx) (terutama saat mode collapsed `cx-rail-collapsed` 34px/56px!) & kartu modul [ObservatoryPage.tsx](src/modules/m01-observatory/ObservatoryPage.tsx). |
| **9C. 13 Provenance & Epistemic Badges** | `prov-established.svg`, `prov-active-research.svg`, `prov-theoretical-model.svg`, `prov-synthetic-illustrative.svg`, `prov-empirical-structural.svg`, `prov-estimated-functional.svg`, `prov-synthetic-simulation.svg`, `prov-synthetic-topology.svg`, `prov-synthetic-benchmark.svg`, `prov-atlas-derived.svg`, `prov-procedural-3d.svg`, `prov-user-csv.svg`, `prov-user-json.svg` | 13 | `public/assets/icons/provenance/` | Komponen [ProvenanceBadge.tsx](src/components/ui/ProvenanceBadge.tsx) (`STYLE_MAP` baris 1–15) — muncul di seluruh 12 modul, 4 studio, dan UCES. |
| **9D. 22 Tipe Entitas UCES** | `ent-anat.svg`, `ent-cell.svg`, `ent-cell-comp.svg`, `ent-ion-channel.svg`, `ent-receptor.svg`, `ent-neurotransmitter.svg`, `ent-neuropeptide.svg`, `ent-molecule.svg`, `ent-mech.svg`, `ent-circ.svg`, `ent-pathway.svg`, `ent-brain-network.svg`, `ent-sys.svg`, `ent-cog.svg`, `ent-dom.svg`, `ent-model.svg`, `ent-eq.svg`, `ent-param.svg`, `ent-analytic.svg`, `ent-dset.svg`, `ent-exp.svg`, `ent-ref.svg` | 22 | `public/assets/icons/entities/` | [EntityRef.tsx](src/components/ui/EntityRef.tsx), hasil pencarian [CommandSearchModal.tsx](src/components/shell/CommandSearchModal.tsx), [UCESTooltipPortal.tsx](src/components/uces/UCESTooltipPortal.tsx), [UCESInspectorDrawer.tsx](src/components/uces/UCESInspectorDrawer.tsx), dan kartu [KnowledgePage.tsx](src/modules/m12-knowledge-library/KnowledgePage.tsx). |
| **9E. 14 Kontrol 3D Studio & Kamera** | `ctrl-orbit.svg`, `ctrl-zoom-in.svg`, `ctrl-zoom-out.svg`, `ctrl-reset-camera.svg`, `ctrl-view-2d.svg`, `ctrl-view-3d.svg`, `ctrl-slice-sagittal.svg`, `ctrl-slice-coronal.svg`, `ctrl-slice-axial.svg`, `ctrl-explode-lobes.svg`, `ctrl-isolate.svg`, `ctrl-opacity.svg`, `ctrl-myelin-toggle.svg`, `ctrl-lesion-target.svg` | 14 | `public/assets/icons/ui/` | Header & kontrol [StudioViewport.tsx](src/studios/common/StudioViewport.tsx), [StudioABrain.tsx](src/studios/StudioABrain.tsx), [StudioBCellular.tsx](src/studios/StudioBCellular.tsx), [StudioCSynaptic.tsx](src/studios/StudioCSynaptic.tsx), [StudioDNetwork.tsx](src/studios/StudioDNetwork.tsx). |
| **9F. 8 Stimulus Waveforms** | `stim-step.svg`, `stim-pulse.svg`, `stim-pulse-train.svg`, `stim-ramp.svg`, `stim-sine.svg`, `stim-chirp.svg`, `stim-ou-noise.svg`, `stim-white-noise.svg` | 8 | `public/assets/icons/ui/` | Dropdown/pemilih *Stimulus Builder* di Panel 2 [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx) (baris 334–356). |
| **9G. 18 Aksi & Navigasi Shell** | `ui-menu.svg` (ganti `☰`), `ui-rail-collapse.svg` (ganti `«`), `ui-rail-expand.svg` (ganti `»`), `ui-search.svg`, `ui-inspector.svg`, `ui-close.svg` (ganti `✕`), `ui-play.svg` (ganti `▶`), `ui-pause.svg`, `ui-stop-cancel.svg`, `ui-reset.svg` (ganti `↺`), `ui-export.svg`, `ui-import.svg`, `ui-reproduce.svg`, `ui-notebook.svg`, `ui-table-view.svg`, `ui-external-doi.svg`, `ui-warning-nonclinical.svg`, `ui-guardrail-correlation.svg` | 18 | `public/assets/icons/ui/` | [AppShell.tsx](src/components/shell/AppShell.tsx), [ScientificParameterControl.tsx](src/components/ui/ScientificParameterControl.tsx), [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx), [AnalyticsPage.tsx](src/modules/m11-analytics/AnalyticsPage.tsx), [ResearchPage.tsx](src/modules/m12-knowledge-library/ResearchPage.tsx), [DataTableModal.tsx](src/components/ui/DataTableModal.tsx). |
| **9H. 6 Penanda Aksesibilitas & KG** | `a11y-excitatory-tri.svg` (segitiga/+ cyan), `a11y-inhibitory-circ.svg` (lingkaran/− violet), `a11y-check-pass.svg` (ganti `✓`), `a11y-cross-fail.svg` (ganti `✗`), `kg-edge-out.svg`, `kg-edge-in.svg` | 6 | `public/assets/icons/ui/` | [ACCESSIBILITY.md](docs/13-ui-ux/ACCESSIBILITY.md) §3, [KnowledgePage.tsx](src/modules/m12-knowledge-library/KnowledgePage.tsx) (KG & Validation), [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx) Panel 5. |

---

### KATEGORI 10 — Ilustrasi Empty State, Loading, Error & Fallback State (10 Aset)

Memenuhi `AC-UX-003` ([MODULE_UX_SPECIFICATIONS.md](docs/13-ui-ux/MODULE_UX_SPECIFICATIONS.md)), ukuran standar `220×160` SVG ringan (`<15 KB`) dengan palet dark slate + aksen cyan/amber/rose.

| Kode | Nama File Usulan (di `public/assets/illustrations/states/`) | Deskripsi Visual | Digunakan Di Mana Saat Pemasangan |
|---|---|---|---|
| `STT-001` | `state-webgl-context-lost.svg` | Ilustrasi wireframe otak 3D terputus dengan indikator transisi ke mode 2D Schematic. | Banner `contextLost` di [StudioViewport.tsx](src/studios/common/StudioViewport.tsx) (baris 171–176). |
| `STT-002` | `state-error-boundary.svg` | Sinyal osiloskop terpotong + ikon pemulihan (*Reset View*). | Komponen [ErrorBoundary.tsx](src/components/ui/ErrorBoundary.tsx) (baris 26–33). |
| `STT-003` | `state-empty-inspector.svg` | Kursor mengarah ke node neuron/otak + kartu UCES kosong. | Kondisi `!selectedId` di [UCESInspectorDrawer.tsx](src/components/uces/UCESInspectorDrawer.tsx) (baris 133–149). |
| `STT-004` | `state-empty-research-runs.svg` | Osiloskop siaga & buku catatan kosong menunggu eksekusi simulasi. | Kondisi `runs.length === 0` di [ResearchPage.tsx](src/modules/m12-knowledge-library/ResearchPage.tsx) (baris 111–114). |
| `STT-005` | `state-empty-search.svg` | Kaca pembesar + graf pengetahuan tanpa kecocokan. | Kondisi `results.length === 0` di [CommandSearchModal.tsx](src/components/shell/CommandSearchModal.tsx) (baris 121) & filter kosong `MOD-02`/`04`/`08`/`12`. |
| `STT-006` | `state-empty-twin-ready.svg` | 5 node tier bertingkat siaga menunggu eksekusi pipeline lintas-skala. | Kondisi `!result` di [DigitalTwinPage.tsx](src/modules/m08-comp-lab/DigitalTwinPage.tsx) (baris 145–148). |
| `STT-007` | `state-empty-no-erp-triggers.svg` | Garis sinyal tanpa marker trigger event untuk ERP averaging. | Kondisi `!erpResult` di [AnalyticsPage.tsx](src/modules/m11-analytics/AnalyticsPage.tsx) (baris 273). |
| `STT-008` | `state-loading-3d-studio.svg` / `.json` | Wireframe korteks/neuron berdenyut halus (SVG/Lottie, patuh `prefers-reduced-motion`). | `<Suspense fallback={...}>` pada `StudioABrain`, `StudioBCellular`, `StudioCSynaptic`, `StudioDNetwork`. |
| `STT-009` | `state-explanation-incomplete.svg` | Dokumen ilmiah dengan bagian bertanda transparansi (*intentionally not fabricated*). | Banner `ERR_EXPLANATION_INCOMPLETE` di [UCESInspectorDrawer.tsx](src/components/uces/UCESInspectorDrawer.tsx) (baris 159–165 & 203–207). |
| `STT-010` | `state-404-noscript.svg` | Ilustrasi ringan inline-friendly untuk halaman redirect SPA & peringatan `<noscript>`. | [public/404.html](public/404.html) & `<noscript>` di [index.html](index.html). |

---

### KATEGORI 11 — Aset Data Sampel Ilmiah, Template Bundle, PWA Manifest & Decoder Lokal (24 Aset)

Semua file data sampel sintetis wajib menyertakan komentar/metadata jelas `SYNTHETIC_EDUCATIONAL_SAMPLE` agar jujur secara ilmiah dan lolos validator di [AnalyticsPage.tsx](src/modules/m11-analytics/AnalyticsPage.tsx) / [analyticsStore.ts](src/stores/analyticsStore.ts).

| Kode | Nama File Usulan | Spesifikasi & Format | Lokasi Simpan | Digunakan Di Mana Saat Pemasangan |
|---|---|---|---|---|
| `SMP-CSV-01` | `sample-eeg-alpha-eyes-closed-open.csv` | `256 Hz`, 4 detik, kolom `time_s,O1_closed,O2_open` (puncak 10 Hz kuat vs teredam). | `public/assets/samples/csv/` | Tombol *"Load Example CSV"* / unduh sampel di Tab E [AnalyticsPage.tsx](src/modules/m11-analytics/AnalyticsPage.tsx) (baris 479–517) -> `ANALYTIC-004` Welch PSD. |
| `SMP-CSV-02` | `sample-eeg-theta-gamma-pac.csv` | `512 Hz`, 4 detik, modulasi amplitudo 40 Hz oleh fase theta 6 Hz (`MECH-045`). | `public/assets/samples/csv/` | `MOD-11` Tab E -> Tab A (`ANALYTIC-006` Morlet Wavelet Scalogram). |
| `SMP-CSV-03` | `sample-eeg-sleep-spindles-delta.csv` | `256 Hz`, 6 detik, gelombang delta 1.5 Hz + burst spindle 13 Hz (`MECH-044`). | `public/assets/samples/csv/` | `MOD-11` Tab E -> Tab A (`ANALYTIC-005` STFT & `006` Wavelet). |
| `SMP-CSV-04` | `sample-eeg-50hz-60hz-linenoise.csv` | `256 Hz`, sinyal alpha/beta + gangguan sinus 50 Hz & 60 Hz kuat untuk uji *Notch Filter*. | `public/assets/samples/csv/` | `MOD-11` Tab E -> Tab A (`ANALYTIC-001` Butterworth Notch / `ANALYTIC-002` FIR). |
| `SMP-CSV-05` | `sample-erp-p100-n170-synthetic.csv` | `250 Hz`, trace dengan penanda event visual P100 (+100 ms) & N170 (−170 ms) berulang. | `public/assets/samples/csv/` | `MOD-11` Tab E -> Tab A (`ANALYTIC-007` ERP Trial Averaging). |
| `SMP-CSV-06` | `sample-lfp-chirp-2-to-80hz.csv` | `500 Hz`, 4 detik, linear chirp `2 -> 80 Hz` untuk demonstrasi resolusi waktu-frekuensi. | `public/assets/samples/csv/` | `MOD-11` Tab E -> Tab A (membandingkan `ANALYTIC-005` STFT vs `ANALYTIC-006` Morlet). |
| `SMP-CSV-07` | `sample-patchclamp-hh-ap-train.csv` | `10000 Hz`, 100 ms, deret potensial aksi Hodgkin–Huxley resolusi tinggi (`mV`). | `public/assets/samples/csv/` | `MOD-11` Tab E -> Tab A/B. |
| `SMP-CSV-08` | `sample-patchclamp-ca3-bursting.csv` | `5000 Hz`, 300 ms, ritme bursting kalsium-natrium (`MODEL-004` / `MECH-018`). | `public/assets/samples/csv/` | `MOD-11` Tab E -> Tab A/B. |
| `SMP-CSV-09` | `sample-two-channel-coherence-pair.csv` | `256 Hz`, 2 kanal berkorelasi fase dengan lag 15 ms (untuk edukasi guardrail `Correlation ≠ Causation`). | `public/assets/samples/csv/` | `MOD-11` Tab E -> Tab A & Tab D (Statistical Workbench). |
| `SMP-CSV-10` | `sample-edgecase-malformed-nan.csv` | Sampel uji sengaja berisi `NaN` / non-uniform `dt` untuk demo validasi ketat importer. | `public/assets/samples/csv/` | Uji QA & demo pesan kesalahan validasi di `MOD-11` Tab E. |
| `SMP-BND-01`–`06` | `starter-hh-ttx-tea-pharmacology.cortexia.json`, `starter-izhikevich-5-firing-classes.cortexia.json`, `starter-stdp-bcm-plasticity.cortexia.json`, `starter-brunel-ei-phase-regimes.cortexia.json`, `starter-digital-twin-exp040-042.cortexia.json`, `starter-connectome-hub-lesion.cortexia.json` (6 file) | 6 bundel riset terstruktur berisi pasangan konfigurasi `RUN-*` yang dapat direproduksi + catatan Markdown terformat ilmiah lengkap dengan tautan entitas. | `public/assets/samples/bundles/` | Tombol *"Import Bundle"* / *"Load Starter Notebook"* di [ResearchPage.tsx](src/modules/m12-knowledge-library/ResearchPage.tsx) (`ENV-05`, baris 75–94). |
| `SMP-MAT-01`–`04` | `dk68-mni-centroids-labels.csv`, `sample-matrix-smallworld-48.csv`, `sample-matrix-modular-48.csv`, `sample-spike-train-raster.csv` (4 file) | File matriks konektivitas & tabel koordinat siap unduh/analisis eksternal (MATLAB/Python/R). | `public/assets/samples/matrices/` | Katalog Dataset `/knowledge/datasets` ([KnowledgePage.tsx](src/modules/m12-knowledge-library/KnowledgePage.tsx)) & `MOD-06`/`MOD-11`. |
| `CFG-PWA-01` | `site.webmanifest` | JSON PWA manifest (`name: "CORTEXIA"`, `start_url: "/Cortexia/"`, `scope: "/Cortexia/"`, `theme_color: "#0A0E17"`, `background_color: "#0A0E17"`, `display: "standalone"`, merujuk ikon `192`/`512`/`maskable`). | `public/` | [index.html](index.html) (`<link rel="manifest" href="%BASE_URL%site.webmanifest">`). |
| `CFG-DRC-01`–`03` | `draco_decoder.wasm`, `draco_decoder.js`, `draco_wasm_wrapper.js` (3 file) | Salinan resmi Google Draco decoder (Apache-2.0) dari `three/examples/jsm/libs/draco/gltf/` agar `.glb` terkompresi Draco dapat didekode **100% same-origin tanpa CDN eksternal** di GitHub Pages. | `public/assets/draco/` | `DRACOLoader.setDecoderPath(import.meta.env.BASE_URL + 'assets/draco/')` saat memasang `.glb` di Studios A–D. |

---

### KATEGORI 12 — Tipografi Self-Hosted Web Fonts & Audio/Sonifikasi Elektrofisiologi (12 Aset)

| Kode | Nama File Usulan | Spesifikasi Teknis | Lokasi Simpan | Digunakan Di Mana Saat Pemasangan |
|---|---|---|---|---|
| `FNT-001`–`004` | `Inter-Regular.woff2` (400), `Inter-Medium.woff2` (500), `Inter-SemiBold.woff2` (600), `Inter-Bold.woff2` (700) — *atau* 1 file `Inter-Variable.woff2` | Font UI & prosa ilmiah (SIL OFL 1.1), subset `Latin + Latin-Ext + Greek/Math` (`α β γ δ θ μ σ τ Ω Δ ± ° ² ⁺ ⁻ → ↔ ≤ ≥ ≠`), masing-masing `<45 KB`. | `public/assets/fonts/` | Deklarasi `@font-face` di [src/styles/tokens.css](src/styles/tokens.css) (`--font-sans: 'Inter', ...`) sesuai [DESIGN_SYSTEM.md](docs/13-ui-ux/DESIGN_SYSTEM.md) §4. |
| `FNT-005`–`007` | `JetBrainsMono-Regular.woff2` (400), `JetBrainsMono-Medium.woff2` (500), `JetBrainsMono-SemiBold.woff2` (600) | Font monospace angka tabular (SIL OFL 1.1) wajib untuk `font-variant-numeric: tabular-nums` agar angka slider, koordinat MNI, dan timer 60 Hz tidak bergeser. | `public/assets/fonts/` | Deklarasi `@font-face` di [src/styles/tokens.css](src/styles/tokens.css) (`--font-mono: 'JetBrains Mono', ...`) dan kelas `.tabular` di [global.css](src/styles/global.css). |
| `SFX-001` | `sfx-spike-action-potential.ogg` (+ `.mp3`) | Audio sangat pendek (`15–30 ms`, `<10 KB`) meniru bunyi *spike pop* audio-monitor elektrofisiologi patch-clamp saat neuron menembakkan AP. | `public/assets/audio/` | Opsional (*mute-by-default*) saat playback AP di [StudioBCellular.tsx](src/studios/StudioBCellular.tsx) & [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx) (`MODEL-001`–`009`). |
| `SFX-002` | `sfx-synaptic-release-cue.ogg` | Micro-sound sangat halus (`40 ms`, `<12 KB`) untuk perpindahan 6 tahap transmisi sinaptik. | `public/assets/audio/` | Opsional (*mute-by-default*) pada slider *Transmission Stage* di [StudioCSynaptic.tsx](src/studios/StudioCSynaptic.tsx). |
| `SFX-003` | `sfx-sim-job-complete.ogg` | Nada konfirmasi netral minimalis (`180 ms`, `<15 KB`) ketika sweep/ensemble/Digital Twin panjang selesai di Web Worker. | `public/assets/audio/` | Opsional di [AppShell.tsx](src/components/shell/AppShell.tsx) toast notifikasi & [DigitalTwinPage.tsx](src/modules/m08-comp-lab/DigitalTwinPage.tsx). |
| `SFX-004`–`005` | `sfx-validation-pass.ogg`, `sfx-validation-fail.ogg` (2 file) | Nada sukses lembut & peringatan pelan (`<15 KB`) untuk eksekusi suite validasi `VAL-*`. | `public/assets/audio/` | Opsional di Panel 5 [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx) & `/knowledge/validation` ([KnowledgePage.tsx](src/modules/m12-knowledge-library/KnowledgePage.tsx)). |

---

### KATEGORI 13 — Diagram Arsitektur Dokumentasi, Poster Cheatsheet & Video Demo (15 Aset)

| Kode | Nama File Usulan | Spesifikasi Teknis | Lokasi Simpan | Digunakan Di Mana Saat Pemasangan |
|---|---|---|---|---|
| `DOC-ARC-01` | `arch-exploratory-spine.svg` | Versi publikasi resolusi tinggi dari diagram *Continuous Exploratory Spine* (Structure -> Mechanism -> Model -> Experiment -> Dynamics -> Cognition + UCES). | `public/assets/docs-media/` | [README.md](README.md) & [PRODUCT_ARCHITECTURE.md](docs/01-product/PRODUCT_ARCHITECTURE.md). |
| `DOC-ARC-02` | `arch-9-biological-scales-poster.svg` | Infografis sumbu logaritmik ruang (`0.1 nm`–`1 m`) vs waktu (`0.1 ms`–`years`) memetakan `L1`–`L9`, 4 Studio, dan 12 Modul. | `public/assets/docs-media/` | [NEUROSCIENCE_SCOPE_AND_SCALES.md](docs/02-scientific-foundation/NEUROSCIENCE_SCOPE_AND_SCALES.md) & [ObservatoryPage.tsx](src/modules/m01-observatory/ObservatoryPage.tsx). |
| `DOC-ARC-03` | `arch-5-environments-12-modules.svg` | Peta arsitektur informasi 5 Work Environments (`ENV-01`–`05`) dan 12 Modul (`MOD-01`–`12`). | `public/assets/docs-media/` | [INFORMATION_ARCHITECTURE.md](docs/01-product/INFORMATION_ARCHITECTURE.md) & [APPLICATION_LAYOUT_AND_ENVIRONMENTS.md](docs/13-ui-ux/APPLICATION_LAYOUT_AND_ENVIRONMENTS.md). |
| `DOC-ARC-04` | `arch-uces-3-tier-pipeline.svg` | Diagram interaksi Tier A (Hover Tooltip `>=180ms`) -> Tier B (12-Section Inspector `?inspect=`) -> Tier C (Dedicated Encyclopedia Page `/knowledge/:id`). | `public/assets/docs-media/` | [UNIVERSAL_EXPLANATION_SYSTEM.md](docs/09-visualization/UNIVERSAL_EXPLANATION_SYSTEM.md). |
| `DOC-ARC-05` | `arch-5-tier-digital-twin.svg` | Diagram arsitektur 5-Tier Digital Twin dengan batas validitas dan 3 eksperimen unggulan `EXP-040`–`042`. | `public/assets/docs-media/` | [DIGITAL_TWIN_ARCHITECTURE.md](docs/02-scientific-foundation/DIGITAL_TWIN_ARCHITECTURE.md). |
| `DOC-ARC-06` | `arch-webworker-simulation-engine.svg` | Alur Main Thread <-> `WorkerPool` <-> Transferable `Float64Array` <-> Three.js Buffer Attributes / Canvas2D. | `public/assets/docs-media/` | [SIMULATION_AND_WORKER_ARCHITECTURE.md](docs/12-software-architecture/SIMULATION_AND_WORKER_ARCHITECTURE.md) & [SYSTEM_ARCHITECTURE.md](docs/12-software-architecture/SYSTEM_ARCHITECTURE.md). |
| `DOC-CHT-01` | `cheatsheet-28-models-matrix.svg` (+ `.pdf`) | Poster A3/A4 ringkasan 28 model (`MODEL-001`–`028`) dikelompokkan dalam 6 `MODEL_TRACKS` lengkap dengan persamaan inti & solver. | `public/assets/docs-media/` | Tautan unduh di `MOD-08` & [MODEL_CATALOG.md](docs/06-computational-models/MODEL_CATALOG.md). |
| `DOC-CHT-02` | `cheatsheet-keyboard-shortcuts-uces.svg` | Kartu referensi pintasan keyboard (`⌘K`, `⌘I`, `K`, `Arrow`, `+/-`, `Esc`) untuk aksesibilitas. | `public/assets/docs-media/` | Modal bantuan / [ACCESSIBILITY.md](docs/13-ui-ux/ACCESSIBILITY.md) & footer [CommandSearchModal.tsx](src/components/shell/CommandSearchModal.tsx). |
| `DOC-CHT-03` | `cheatsheet-ion-channels-neurotransmitters.svg` (+ `.pdf`) | Poster referensi cepat 65 entitas molekuler (`MOL-*`), potensial pembalikan (`E_Na`, `E_K`, `E_Cl`, `E_Ca`), dan 8 sistem neurotransmitter. | `public/assets/docs-media/` | Tautan unduh di `MOD-04` ([MolecularPage.tsx](src/modules/m04-molecular/MolecularPage.tsx)) & [MOLECULAR_AND_NEUROCHEMICAL_SYSTEMS.md](docs/04-cellular-and-molecular/MOLECULAR_AND_NEUROCHEMICAL_SYSTEMS.md). |
| `DOC-VID-01`–`06` | `demo-studio-a-slicing.webm`, `demo-studio-b-saltatory.webm`, `demo-studio-c-synapse.webm`, `demo-studio-d-connectome.webm`, `demo-lab-hodgkin-huxley.webm`, `demo-digital-twin.webm` (6 file) | 6 klip animasi/rekaman demo pendek (`6–10 detik`, `1280×720`, `VP9/AV1 WebM <1.5 MB` tanpa audio, *looping* mulus) untuk preview fitur & dokumentasi. | `public/assets/docs-media/` | [README.md](README.md), kartu preview onboarding di [ObservatoryPage.tsx](src/modules/m01-observatory/ObservatoryPage.tsx), dan materi presentasi. |

---

### KATEGORI 14 — Subtle UI Background Patterns & Surface Micro-Textures (4 Aset)

Seluruh aset kategori ini WAJIB sangat halus (opacity `1.5%–6%`) agar tidak pernah mengurangi kontras teks atau mengganggu kejelasan grafik ilmiah ([DESIGN_SYSTEM.md](docs/13-ui-ux/DESIGN_SYSTEM.md) §2).

| Kode | Nama File Usulan (di `public/assets/textures/patterns/`) | Spesifikasi Teknis | Digunakan Di Mana Saat Pemasangan |
|---|---|---|---|
| `PAT-001` | `bg-scientific-dot-grid.svg` | Pola titik mikro tileable (`24×24` SVG, titik 1px `#334155` opacity `0.25`) untuk latar kanvas riset. | `.cx-main` & `.cx-studio-stage` di [src/styles/global.css](src/styles/global.css). |
| `PAT-002` | `bg-landing-atmosphere.webp` | Gradien atmosfer gelap radial super halus (`1920×1080` WebP `<60 KB`, `#0F1A30` -> `#0A0E17` tanpa banding 8-bit). | `.cx-landing` di [src/styles/global.css](src/styles/global.css) (baris 640) di belakang `<canvas>`. |
| `PAT-003` | `bg-studio-vignette.png` | Vignette tepi radial transparan (`512×512` PNG) memberi kedalaman lembut pada viewport WebGL. | Overlay `pointer-events: none` di dalam `.cx-studio-stage` ([StudioViewport.tsx](src/studios/common/StudioViewport.tsx)). |
| `PAT-004` | `bg-panel-micrograin.png` | Noise halus tileable (`128×128` PNG, opacity `0.02`) menghilangkan kesan flat pada panel gelap. | `.cx-card` / `.cx-inspector-dock` di [src/styles/global.css](src/styles/global.css). |

---

## 5. Lampiran Indeks Referensi 1-ke-1 Seluruh Entitas Registry

Lampiran ini memastikan tidak ada satu pun entitas di `registries/` yang terlewat saat memproduksi sub-mesh 3D (`mesh.name`), file `.swc`, atau ilustrasi 2D/SVG.

### Lampiran A — Seluruh 127 Struktur Anatomi (`ANAT-*`) untuk Studio A, Pelat Atlas 2D & UCES

Sumber: [registries/anatomical-entities/anatomical-entities.json](registries/anatomical-entities/anatomical-entities.json).

1. **ROOT (3):** `ANAT-NERVOUS-SYSTEM`, `ANAT-CNS`, `ANAT-ENCEPHALON` *(entitas agregat — tampil via highlight seluruh sub-bagian)*.
2. **HEMISPHERES_COMMISSURES (7):** `ANAT-FOREBRAIN`, `ANAT-TELENCEPHALON`, `ANAT-LEFT-HEMISPHERE`, `ANAT-RIGHT-HEMISPHERE`, `ANAT-CORPUS-CALLOSUM`, `ANAT-ANTERIOR-COMMISSURE`, `ANAT-POSTERIOR-COMMISSURE`.
3. **CEREBRAL_LOBES (6):** `ANAT-FRONTAL-LOBE`, `ANAT-PARIETAL-LOBE`, `ANAT-TEMPORAL-LOBE`, `ANAT-OCCIPITAL-LOBE`, `ANAT-INSULAR-LOBE`, `ANAT-LIMBIC-LOBE`.
4. **CEREBRAL_CORTEX (8):** `ANAT-DLPFC`, `ANAT-OFC-VMPFC`, `ANAT-ACC`, `ANAT-PCC`, `ANAT-NEOCORTEX-L23`, `ANAT-NEOCORTEX-L456`, `ANAT-VISUAL-MT-V5`, `ANAT-FEF-IPS`.
5. **GYRI_AND_SULCI (12):** `ANAT-PRECENTRAL-GYRUS`, `ANAT-POSTCENTRAL-GYRUS`, `ANAT-SUPERIOR-FRONTAL-GYRUS`, `ANAT-IFG-BROCA`, `ANAT-SUPERIOR-TEMPORAL-GYRUS`, `ANAT-FUSIFORM-GYRUS`, `ANAT-ANGULAR-SUPRAMARGINAL`, `ANAT-CINGULATE-GYRUS`, `ANAT-PARAHIPPOCAMPAL-GYRUS`, `ANAT-CENTRAL-SULCUS`, `ANAT-LATERAL-SULCUS`, `ANAT-CALCARINE-SULCUS`.
6. **HIPPOCAMPAL_FORMATION (8):** `ANAT-HIPPOCAMPAL-FORMATION`, `ANAT-HIPPOCAMPUS`, `ANAT-DENTATE-GYRUS`, `ANAT-HIPPOCAMPUS-CA3`, `ANAT-HIPPOCAMPUS-CA2`, `ANAT-HIPPOCAMPUS-CA1`, `ANAT-SUBICULUM`, `ANAT-ENTORHINAL-CORTEX`.
7. **AMYGDALA_LIMBIC (5):** `ANAT-AMYGDALA`, `ANAT-AMYGDALA-BLA`, `ANAT-AMYGDALA-CEA`, `ANAT-SEPTAL-NUCLEI`, `ANAT-NUCLEUS-BASALIS`.
8. **BASAL_GANGLIA (9):** `ANAT-BASAL-GANGLIA`, `ANAT-STRIATUM`, `ANAT-CAUDATE-NUCLEUS`, `ANAT-PUTAMEN`, `ANAT-NUCLEUS-ACCUMBENS`, `ANAT-GPE`, `ANAT-GPI`, `ANAT-STN`, `ANAT-SUBSTANTIA-NIGRA`.
9. **THALAMUS_HYPOTHALAMUS (16):** `ANAT-DIENCEPHALON`, `ANAT-THALAMUS`, `ANAT-THALAMUS-VPL`, `ANAT-THALAMUS-VPM`, `ANAT-THALAMUS-VL`, `ANAT-LGN`, `ANAT-MGN`, `ANAT-THALAMUS-MD`, `ANAT-PULVINAR`, `ANAT-TRN`, `ANAT-HYPOTHALAMUS`, `ANAT-SCN`, `ANAT-PVN-HYPO`, `ANAT-PITUITARY-GLAND`, `ANAT-MAMMILLARY-BODIES`, `ANAT-EPITHALAMUS-HABENULA`.
10. **CEREBELLUM (6):** `ANAT-CEREBELLUM`, `ANAT-CEREBELLAR-CORTEX`, `ANAT-CEREBELLAR-VERMIS`, `ANAT-FLOCCULONODULAR-LOBE`, `ANAT-DENTATE-NUCLEUS`, `ANAT-SUPERIOR-CEREBELLAR-PEDUNCLE`.
11. **BRAINSTEM (14):** `ANAT-HINDBRAIN`, `ANAT-MIDBRAIN`, `ANAT-SUPERIOR-COLLICULUS`, `ANAT-INFERIOR-COLLICULUS`, `ANAT-VTA`, `ANAT-PAG`, `ANAT-PONS`, `ANAT-LOCUS-COERULEUS`, `ANAT-RAPHE-NUCLEI`, `ANAT-MEDULLA-OBLONGATA`, `ANAT-NTS`, `ANAT-VESTIBULAR-NUCLEI`, `ANAT-RED-NUCLEUS`, `ANAT-INFERIOR-OLIVE`.
12. **VENTRICULAR_MENINGEAL (5):** `ANAT-VENTRICULAR-SYSTEM`, `ANAT-LATERAL-VENTRICLES`, `ANAT-THIRD-VENTRICLE`, `ANAT-FOURTH-VENTRICLE`, `ANAT-MENINGES-BBB`.
13. **SPINAL_CORD (3):** `ANAT-SPINAL-CORD`, `ANAT-SPINAL-DORSAL-HORN`, `ANAT-SPINAL-VENTRAL-HORN`.
14. **WHITE_MATTER_TRACTS (7):** `ANAT-CORTICOSPINAL-TRACT`, `ANAT-SPINOTHALAMIC-TRACT`, `ANAT-INTERNAL-CAPSULE`, `ANAT-ARCUATE-FASCICULUS`, `ANAT-UNCINATE-FASCICULUS`, `ANAT-CINGULUM-BUNDLE`, `ANAT-FORNIX`.
15. **CRANIAL_NERVES (12):** `ANAT-CN-I`, `ANAT-CN-II`, `ANAT-CN-III`, `ANAT-CN-IV`, `ANAT-CN-V`, `ANAT-CN-VI`, `ANAT-CN-VII`, `ANAT-CN-VIII`, `ANAT-CN-IX`, `ANAT-CN-X`, `ANAT-CN-XI`, `ANAT-CN-XII`.
16. **PERIPHERAL_NERVOUS_SYSTEM (6):** `ANAT-PNS`, `ANAT-DRG`, `ANAT-SYMPATHETIC-CHAIN`, `ANAT-PARASYMPATHETIC-ENTERIC`, `ANAT-RETINA`, `ANAT-COCHLEA-ORGAN-CORTI`.

### Lampiran B — Seluruh 30 Entitas Seluler (`CELL-*`) & Status Visual Saat Ini

Sumber: [registries/cellular-entities/cellular-entities.json](registries/cellular-entities/cellular-entities.json) & [src/modules/m03-cellular/CellularPage.tsx](src/modules/m03-cellular/CellularPage.tsx).

| ID Entitas | Nama Kanonis | Status di Studio B v1.0 | Aset yang Dibutuhkan |
|---|---|---|---|
| `CELL-PYRAMIDAL-L23` | Neocortical Layer 2/3 Pyramidal Neuron | Fallback ke L5 | `.swc` + `.glb` + `cell-2d-pyramidal-l23.svg` |
| `CELL-PYRAMIDAL-L5` | Neocortical Layer 5 Thick-Tufted Pyramidal Neuron | Prosedural dasar | `.swc` + `.glb` + `cell-2d-pyramidal-l5.svg` |
| `CELL-STELLATE-L4` | Neocortical Layer 4 Spiny Stellate Neuron | Fallback ke L5 | `.swc` + `.glb` + `cell-2d-stellate-l4.svg` |
| `CELL-PYRAMIDAL-L6` | Neocortical Layer 6 Corticothalamic Pyramidal Neuron | Fallback ke L5 | `.swc` + `.glb` + `cell-2d-pyramidal-l6.svg` |
| `CELL-PYRAMIDAL-CA1` | Hippocampal CA1 Pyramidal Neuron | Prosedural dasar | `.swc` + `.glb` + `cell-2d-pyramidal-ca1.svg` |
| `CELL-PYRAMIDAL-CA3` | Hippocampal CA3 Pyramidal Neuron | Fallback ke CA1 | `.swc` + `.glb` + `cell-2d-pyramidal-ca3.svg` |
| `CELL-GRANULE-DG` | Dentate Gyrus Granule Neuron | Fallback ke L5 | `.swc` + `.glb` + `cell-2d-granule-dg.svg` |
| `CELL-INTERNEURON-PV-BASKET` | Parvalbumin (PV+) Fast-Spiking Basket Interneuron | Prosedural dasar | `.swc` + `.glb` + `cell-2d-pv-basket.svg` |
| `CELL-INTERNEURON-PV-CHANDELIER` | Parvalbumin (PV+) Chandelier (Axo-Axonic) Interneuron | Fallback ke Basket | `.swc` + `.glb` + `cell-2d-pv-chandelier.svg` |
| `CELL-INTERNEURON-SST` | Somatostatin (SST+) Martinotti Interneuron | Fallback ke Basket | `.swc` + `.glb` + `cell-2d-sst-martinotti.svg` |
| `CELL-INTERNEURON-VIP` | VIP+ Disinhibitory Interneuron | Fallback ke Basket | `.swc` + `.glb` + `cell-2d-vip.svg` |
| `CELL-PURKINJE` | Cerebellar Purkinje Neuron | Prosedural dasar | `.swc` + `.glb` + `cell-2d-purkinje.svg` |
| `CELL-GRANULE-CEREB` | Cerebellar Granule Neuron | Fallback ke L5 | `.swc` + `.glb` + `cell-2d-granule-cereb.svg` |
| `CELL-GOLGI-CEREB` | Cerebellar Golgi Interneuron | Fallback ke Basket | `.swc` + `.glb` + `cell-2d-golgi-cereb.svg` |
| `CELL-MSN-D1` | Striatal Direct-Pathway D1 Medium Spiny Neuron (dMSN) | Fallback ke L5 | `.swc` + `.glb` + `cell-2d-msn-d1.svg` |
| `CELL-MSN-D2` | Striatal Indirect-Pathway D2 Medium Spiny Neuron (iMSN) | Fallback ke L5 | `.swc` + `.glb` + `cell-2d-msn-d2.svg` |
| `CELL-MOTOR-ALPHA` | Spinal Alpha Motor Neuron | Prosedural dasar | `.swc` + `.glb` + `cell-2d-motor-alpha.svg` |
| `CELL-SENSORY-DRG` | Dorsal Root Ganglion Pseudounipolar Sensory Neuron | Prosedural dasar | `.swc` + `.glb` + `cell-2d-sensory-drg.svg` |
| `CELL-RETINAL-GANGLION` | Retinal Ganglion Cell (M, P & Melanopsin ipRGC) | Fallback ke DRG | `.swc` + `.glb` + `cell-2d-retinal-ganglion.svg` |
| `CELL-THALAMOCORTICAL-RELAY` | Thalamocortical Relay Neuron | Fallback ke L5 | `.swc` + `.glb` + `cell-2d-thalamocortical.svg` |
| `CELL-TRN-GABA` | Thalamic Reticular Nucleus (TRN) GABAergic Neuron | Fallback ke Basket | `.swc` + `.glb` + `cell-2d-trn-gaba.svg` |
| `CELL-DOPAMINE-VTA-SNC` | Midbrain Dopaminergic Neuron (VTA & SNc) | Fallback ke L5 | `.swc` + `.glb` + `cell-2d-dopamine-vta-snc.svg` |
| `CELL-ASTROCYTE-PROTOPLASMIC` | Protoplasmic Astrocyte (Gray Matter) | Prosedural dasar | `.swc`/`.glb` + `cell-2d-astrocyte-protoplasmic.svg` |
| `CELL-ASTROCYTE-FIBROUS` | Fibrous Astrocyte (White Matter) | Fallback ke Protoplasmic | `.swc`/`.glb` + `cell-2d-astrocyte-fibrous.svg` |
| `CELL-OLIGODENDROCYTE` | Myelinating Oligodendrocyte | Prosedural dasar | `.glb` + `cell-2d-oligodendrocyte.svg` |
| `CELL-SCHWANN` | Peripheral Myelinating Schwann Cell | Fallback ke Oligo | `.glb` + `cell-2d-schwann.svg` |
| `CELL-MICROGLIA` | CNS Parenchymal Microglia | Prosedural dasar | `.swc`/`.glb` + `cell-2d-microglia.svg` |
| `CELL-EPENDYMAL` | Ventricular Ciliated Ependymal Cell | Prosedural dasar | `.glb` + `cell-2d-ependymal.svg` |
| `CELL-COMP-DENDRITIC-SPINE` | Dendritic Spine & Postsynaptic Density (PSD) Compartment | Silinder+bola kecil | `subcellular-dendritic-spine-*.glb` + `cell-2d-dendritic-spine.svg` |
| `CELL-COMP-AIS` | Axon Initial Segment (AIS) & Node of Ranvier Compartment | Silinder oranye | `subcellular-ais-node-ranvier-*.glb` + `cell-2d-ais-node-ranvier.svg` |

### Lampiran C — Seluruh 65 Entitas Molekuler (`MOL-*`) untuk Studio C, `MOD-04` & UCES

Sumber: [registries/molecular-entities/molecular-entities.json](registries/molecular-entities/molecular-entities.json).

- **Voltage-Gated & Leak Ion Channels (15):** `MOL-CH-NAV1-1`, `MOL-CH-NAV1-2`, `MOL-CH-NAV1-6`, `MOL-CH-NAV1-7`, `MOL-CH-KV1-1`, `MOL-CH-KV2-1`, `MOL-CH-KV3-1`, `MOL-CH-KV4-2`, `MOL-CH-KV7-2`, `MOL-CH-CAV1-2`, `MOL-CH-CAV2-1`, `MOL-CH-CAV2-2`, `MOL-CH-CAV3-1`, `MOL-CH-HCN1`, `MOL-CH-K2P-LEAK`.
- **Ionotropic Receptors (8):** `MOL-REC-AMPAR`, `MOL-REC-NMDAR`, `MOL-REC-KAINATE`, `MOL-REC-GABAA`, `MOL-REC-NACHR-A7`, `MOL-REC-5HT3`, `MOL-REC-GLYCINE`, `MOL-REC-P2X7`.
- **Metabotropic GPCR Receptors (10):** `MOL-REC-MGLUR1-5`, `MOL-REC-MGLUR2-3`, `MOL-REC-GABAB`, `MOL-REC-DRD1`, `MOL-REC-DRD2`, `MOL-REC-ADRENERGIC-B1`, `MOL-REC-MUSCARINIC-M1`, `MOL-REC-5HT1A-2A`, `MOL-REC-CB1`, `MOL-REC-MOR-OREXIN`.
- **Small-Molecule Neurotransmitters (8):** `MOL-NT-GLUTAMATE`, `MOL-NT-GABA`, `MOL-NT-DOPAMINE`, `MOL-NT-SEROTONIN`, `MOL-NT-ACETYLCHOLINE`, `MOL-NT-NOREPINEPHRINE`, `MOL-NT-HISTAMINE`, `MOL-NT-GLYCINE-ATP`.
- **Neuropeptides & Neurotrophins (6):** `MOL-PEP-OREXIN`, `MOL-PEP-ENDORPHIN-ENK`, `MOL-PEP-SUBSTANCE-P`, `MOL-PEP-OXYTOCIN-AVP`, `MOL-PEP-NPY-VIP`, `MOL-PEP-BDNF`.
- **Pumps, Exchangers & Transporters (7):** `MOL-PUMP-NAK-ATPASE`, `MOL-PUMP-PMCA-NCX`, `MOL-TRANS-KCC2-NKCC1`, `MOL-TRANS-EAAT2`, `MOL-TRANS-GAT1`, `MOL-TRANS-MONOAMINE`, `MOL-TRANS-VESICULAR`.
- **Vesicle Fusion & Cleft Clearance Machinery (3):** `MOL-VES-SNARE`, `MOL-VES-SYT1`, `MOL-VES-ACHE`.
- **Intracellular Signaling & Scaffold Complexes (8):** `MOL-SIG-CALMODULIN`, `MOL-SIG-CAMKII`, `MOL-SIG-CALCINEURIN`, `MOL-SIG-CAMP-PKA`, `MOL-SIG-PLC-IP3-PKC`, `MOL-SIG-CREB`, `MOL-SIG-PSD95`, `MOL-SIG-CLOCK-BMAL1`.

---

## 6. Prioritas Gelombang Produksi Aset (Rekomendasi Eksekusi Bertahap)

Jika aset diproduksi bertahap, urutan berikut memberikan dampak visual, ilmiah, dan UX terbesar terlebih dahulu:

| Gelombang | Fokus Aset | Jumlah | Dampak Utama |
|---|---|---:|---|
| **P0 — Identitas, Tipografi & Pondasi UI** | Brand mark/wordmark, Favicon/PWA pack, `og-cortexia-home.png`, self-hosted `Inter` + `JetBrains Mono` `.woff2`, 98 ikon UI SVG, 10 empty/error states, `site.webmanifest`, decoder Draco lokal. | ~155 | Menghilangkan seluruh simbol teks Unicode, mengaktifkan font resmi `DESIGN_SYSTEM.md`, melengkapi sharing sosial & PWA. |
| **P1 — Upgrade Visual 2D Kritis & Landing/Observatory** | 3 pelat MNI ortogonal + 3 pelat permukaan korteks + 12 banner modul + 9 ilustrasi skala `L1–L9` + 8 guided steps + 3 diagram Digital Twin + 10 sampel CSV + 6 starter bundles. | ~65 | Mengubah drastis kesan pertama `Landing`, `MOD-01`, `MOD-02` (proyeksi MNI & fallback 2D), `MOD-08` Twin, `MOD-11` & `ENV-05`. |
| **P2 — Inti 3D Studios A–D + Tekstur PBR/HDRI** | 17 paket `.glb` Studio A (mulai Whole Brain, Lobes, Hippocampus, Basal Ganglia, Thalamus, Cerebellum, Brainstem, Tracts) + `brain-glass-hull-lowpoly.glb` Studio D + 8 paket Studio B + 5 paket Studio C + HDRI, PBR maps, sprites & LUTs. | ~75 | Mengganti seluruh geometri prosedural kasar dengan model anatomi/sel/sinapsis berkelas *scientific workstation*. |
| **P3 — Ilustrasi Edukasi Modul & Ensiklopedia UCES** | 30 sel 2D + 30 `.swc` + 34 diagram sirkuit `CIRC-*` + 17 sistem `SYS-*` + 11 kognitif `COG-*` + 12 domain `DOM-*` + 22 NT/kimia + 28 model `MODEL-*` + 5 pita osilasi + 26 analitik `ANALYTIC-*`. | ~215 | Menghidupkan seluruh `MOD-03`–`MOD-12` dan ratusan artikel ensiklopedia UCES. |
| **P4 — Kelengkapan Granular & Media Publikasi** | 52 diagram mekanisme `MECH-*`, 42 thumbnail `EXP-*`, 22 preview `DSET-*`, 65 model 3D molekul individu `MOL-*`, 15 multi-slice MNI ekstra, 14 OG per modul, audio sonifikasi, poster cheatsheet & 6 video demo. | ~286 | Cakupan visual 100% menyeluruh hingga tingkat sub-entitas & kesiapan publikasi/presentasi penuh. |

---

## 7. Checklist Kualitas & Handoff (Untuk Pembuat Aset -> Developer Pemasang)

Sebelum menyerahkan satu batch aset kepada pemasang, pastikan setiap item lolos checklist berikut:

- [ ] **Penamaan File:** huruf kecil *kebab-case*, tanpa spasi, cocok dengan tabel pada dokumen ini.
- [ ] **Path Aman GitHub Pages:** disiapkan agar ditaruh di bawah `public/assets/...` (tidak bergantung pada URL CDN pihak ketiga; kompatibel dengan base path `/Cortexia/`).
- [ ] **Ukuran File:** setiap `.glb` `<= 2.5 MB` (batas keras build `< 25 MB`), setiap SVG dioptimasi (SVGO), setiap gambar raster `WebP/PNG` terkompresi optimal.
- [ ] **Kontrak 3D glTF/GLB:** orientasi RAS right-handed (`+X` Right, `+Y` Up/Superior, `-Z` Anterior), `mesh.name` sama persis dengan ID entitas registry (`ANAT-*`/`CELL-*`/`MOL-*`/`MECH-*`), mesh dekoratif memiliki `extras.inspectable = false`, material mendukung clipping plane (`DoubleSide` / manifold).
- [ ] **Kepatuhan Design System & Aksesibilitas:** kontras teks/garis WCAG 2.1 AA di atas `#0A0E17`/`#111827`, tanpa colormap Rainbow/Jet (hanya Viridis/Cividis/Plasma/Okabe–Ito), pembeda Excitatory vs Inhibitory tidak mengandalkan warna saja, animasi siap dinonaktifkan saat `prefers-reduced-motion: reduce`.
- [ ] **Lisensi & Kejujuran Ilmiah:** setiap aset non-orisinil (mis. turunan MNI152/fsaverage/NeuroMorpho) menyertakan catatan sumber, lisensi (`CC0-1.0` / `CC-BY-4.0` / `MIT_PROCEDURAL`), dan teks `simplificationDisclosure` untuk pembaruan [registries/assets-3d/assets-3d.json](registries/assets-3d/assets-3d.json) saat pemasangan.
- [ ] **Batas Tugas Terjaga:** file kode sumber (`src/`, `index.html`, `registries/`) tidak diubah selama fase pembuatan aset; seluruh integrasi mengacu pada kolom **"Digunakan Di Mana Saat Pemasangan"** di dokumen ini.
