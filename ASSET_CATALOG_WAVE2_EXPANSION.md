# CORTEXIA — Katalog Aset Ekspansi Wave 2 & Petunjuk Pemasangan Lengkap

> **Status Dokumen:** **SELESAI DIPRODUKSI & TERVERIFIKASI QA (0 Error)** — Seluruh **1.103 file aset Wave 2 (`9.71 MB`)** telah selesai dibuat di `public/assets/` pada `2026-12-29` tanpa memodifikasi satu pun file kode sumber aplikasi.  
> **Cakupan Pekerjaan:** **Hanya pembuatan aset mandiri** (`public/assets/`) — belum dipasang ke kode sumber (`src/`, `index.html`, `registries/`, `public/data/`, `scripts/` tetap 100% utuh).  
> **Basis Analisis:** Inspeksi mendalam menyeluruh terhadap 17 file `registries/`, 8 kernel model (`106` preset eksekutabel), 8 solver numerik, 19 uji validasi (`VAL-*`), 3 pipeline Digital Twin (`13` tahap), 4 Studio 3D (`src/studios/`), 13 modul (`MOD-00`–`MOD-12`), 5 workspace analitik, serta 69 dokumen arsitektur di `docs/`.  
> **Relasi terhadap Wave 1:** Dokumen ini melengkapi [ASSET_CATALOG_AND_PLACEMENT_GUIDE.md](ASSET_CATALOG_AND_PLACEMENT_GUIDE.md) yang telah memproduksi **838 file** (`33.90 MB`) di `public/assets/`. Seluruh **1.103 file Wave 2** di bawah ini telah diaudit memiliki **0 duplikasi konsep** dan **0 tabrakan nama path** dengan 838 file Wave 1.  
> **Target Deploy & Base Path:** GitHub Pages (`https://orls967.github.io/Cortexia/`, base path `/Cortexia/`).  
> **Versi Platform:** CORTEXIA `v1.0.0`

---

## 1. Ringkasan Eksekutif — Celah Aset Baru (Wave 2) vs Wave 1

Wave 1 (`838` file) telah menuntaskan fondasi identitas visual, paket 3D grup untuk 4 studio, 30 file `.swc`, 65 model 3D `MOL-*`, tekstur PBR/HDRI/LUT dasar, plat atlas 2D utama, ilustrasi modul/domain/sirkuit/mekanisme/model/eksperimen/analitik/dataset, 99 ikon inti, 20 data sampel dasar, font, 10 audio event, dan 17 media dokumentasi.

Analisis lanjutan Wave 2 membongkar **20 kategori celah aset bernilai ilmiah dan UX tinggi** yang belum tergarap di Wave 1 — mulai dari **108 kartu rumus persamaan (`EQ-*`)**, **84 strip sensitivitas parameter (`PARAM-*`)**, **106 thumbnail pratinjau preset simulator**, **19 plot referensi validasi numerik (`VAL-*`)**, **145 mesh 3D individual lazy-load (`ANAT-*` & `CELL-*`)**, **24 model 3D multi-state/konformasi**, **14 shader GLSL WebGL2**, **127 kartu mini-atlas stereotaksis MNI**, **51 kartu topologi transmembran molekul (`MOL-*`)**, **82 kartu referensi ilmiah (`REF-*`)**, hingga **paket publikasi tema terang/siap cetak, fixture BIDS/eksperimen, lembar kerja praktikum cetak, sonifikasi EEG/firing lanjutan, serta kit presentasi & QR deep-link**.

| # | Kode | Kategori Aset Ekspansi Wave 2 | Jumlah File | Format Utama | Folder Penyimpanan Target (`public/assets/...`) |
|---:|---|---|---:|---|---|
| 1 | **W2-01** | Kartu Rumus & Analisis Dimensional Persamaan (`EQ-001`–`EQ-108`) | **108** | `.svg` | `cards/equations/` |
| 2 | **W2-02** | Strip Rentang Fisiologis & Sensitivitas Parameter (`PARAM-001`–`PARAM-084`) | **84** | `.svg` | `cards/parameters/` |
| 3 | **W2-03** | Thumbnail Pratinjau 106 Preset Model Komputasional (`MODEL-001`–`MODEL-028`) | **106** | `.svg` | `presets/thumbnails/` |
| 4 | **W2-04** | Plot Referensi Validasi Numerik (`19 VAL-*`) & Segel Verifikasi (`6`) | **25** | `.svg` | `validation/plots/`, `validation/seals/` |
| 5 | **W2-05** | Diagram Stencil Solver Numerik (`8`) & Atlas Sistem Dinamik/Biofisika (`14`) | **22** | `.svg` | `diagrams/numerical-and-dynamics/` |
| 6 | **W2-06** | Mesh 3D Individual Per Entitas — Studio A (`115 ANAT-*`) & Studio B (`30 CELL-*`) | **145** | `.glb` | `models/studio-a/entities/`, `models/studio-b/entities/` |
| 7 | **W2-07** | Paket 3D Multi-State, Keyframe & Konformasi Dinamis (Sinapsis, Kanal, Spine, Glia, Mielin) | **24** | `.glb` | `models/states/` |
| 8 | **W2-08** | Custom WebGL2 / GLSL Scientific Shaders (`14` pasangan vertex + fragment) | **28** | `.vert`, `.frag` | `shaders/` |
| 9 | **W2-09** | Kartu Mini-Atlas Stereotaksis MNI Individual (`127 ANAT-*`) | **127** | `.svg` | `atlas-2d/anatomy-cards/` |
| 10 | **W2-10** | Kartu Skematik 2D Topologi Transmembran, Stoikiometri & Sinyal (`51 MOL-*` non-NT/PEP) | **51** | `.svg` | `cards/molecules/` |
| 11 | **W2-11** | Kartu Referensi Ilmiah (`82 REF-*`), Linimasa 1952–2022 (`1`) & Badge Sumber/Lisensi/Coupling (`14`) | **97** | `.svg` | `cards/references/`, `illustrations/timeline/`, `badges/provenance-sources/` |
| 12 | **W2-12** | Legenda & Ikon Knowledge Graph (`11` relasi + `20` kategori node) & Kelas UCES (`17` + `1`) | **49** | `.svg` | `icons/kg-relations/`, `icons/kg-nodes/`, `icons/uces-classes/` |
| 13 | **W2-13** | Ikon Preset Kamera 3D (`19`), Layer Studio A (`5`), Kursor Web Ilmiah (`8`) & HUD/Reticle (`8`) | **40** | `.svg` | `icons/camera-presets/`, `icons/studio-layers/`, `cursors/`, `hud/` |
| 14 | **W2-14** | Kartu Tahap Digital Twin (`13`), Perbandingan Baseline-vs-Intervensi (`3`), Tier (`5`) & User Journey/Persona (`10`) | **31** | `.svg` | `illustrations/digital-twin/stages/`, `comparisons/`, `badges/twin-tiers/`, `illustrations/journeys/` |
| 15 | **W2-15** | Diagram Alur 5 Workspace Analitik (`5`) + HDRI Terang (`1`) & LUT Siklik/Perseptual (`3`) | **9** | `.svg`, `.hdr`, `.png` | `illustrations/analytics-workspaces/`, `textures/hdri/`, `textures/luts/` |
| 16 | **W2-16** | Paket Publikasi Tema Terang / Siap Cetak (`16`) & Pelat Verifikasi Aksesibilitas/Design System (`8`) | **24** | `.svg`, `.png` | `print-light/` |
| 17 | **W2-17** | Fixture Data Reprodusibilitas: `42` Config Eksperimen JSON, `10` BIDS, `4` Benchmark CSV & `6` Notebook | **62** | `.json`, `.tsv`, `.csv` | `samples/experiments/`, `samples/bids/`, `samples/benchmarks/`, `samples/notebooks/` |
| 18 | **W2-18** | Lembar Kerja Praktikum Cetak (`8` Guided Path + `3` Digital Twin Capstone, SVG + PDF) | **22** | `.svg`, `.pdf` | `worksheets/` |
| 19 | **W2-19** | Audio Sonifikasi Elektrofisiologi Lanjutan (`5` pita EEG, `4` pola firing) & Micro-SFX UI (`3`) (`.ogg`+`.mp3`) | **24** | `.ogg`, `.mp3` | `audio/sonification/` |
| 20 | **W2-20** | Diagram Arsitektur DevOps/Engine (`7`), Kit Presentasi/Poster (`5`), Shield (`6`) & QR Deep-Link (`7`) | **25** | `.svg`, `.png` | `docs-media/architecture-ext/`, `presentation/`, `badges/shields/`, `qr/` |
| — | **TOTAL WAVE 2** | **20 Kategori Aset Baru (0 duplikasi dengan Wave 1)** | **1103** | **Multi-format** | **`public/assets/` (subfolder ekspansi)** |
| — | **GABUNGAN W1+W2** | **Wave 1 (`838` tersedia) + Wave 2 (`1103` rencana)** | **1941** | **Ekosistem Penuh** | **`public/assets/`** |

---

## 2. Struktur Direktori Ekspansi Wave 2 (`public/assets/`)

Seluruh aset Wave 2 ditempatkan pada subfolder ekspansi khusus di bawah `public/assets/` sehingga **tidak menimpa satu pun dari 838 file Wave 1** dan siap dimuat langsung dengan helper `${import.meta.env.BASE_URL}assets/...` di GitHub Pages (`/Cortexia/`):

```text
public/assets/
├── atlas-2d/
│   └── anatomy-cards/             # [W2-09] 127 kartu mini-atlas stereotaksis MNI (ANAT-*)
├── audio/
│   └── sonification/              # [W2-19] 24 file audio (12 .ogg + 12 .mp3) EEG/firing/UI
├── badges/
│   ├── provenance-sources/        # [W2-11] 14 badge repositori, lisensi & coupling
│   ├── shields/                   # [W2-20] 6 status shield README/release
│   └── twin-tiers/                # [W2-14] 5 badge Tier 1–5 Digital Twin
├── cards/
│   ├── equations/                 # [W2-01] 108 kartu rumus & unit (EQ-001..EQ-108)
│   ├── molecules/                 # [W2-10] 51 kartu topologi/stoikiometri MOL-* non-NT/PEP
│   ├── parameters/                # [W2-02] 84 strip sensitivitas parameter (PARAM-001..PARAM-084)
│   └── references/                # [W2-11] 82 kartu sitasi literatur (REF-*)
├── cursors/                       # [W2-13] 8 kursor web ilmiah SVG 32x32 + hotspot
├── diagrams/
│   └── numerical-and-dynamics/    # [W2-05] 8 diagram solver + 14 referensi sistem dinamik
├── docs-media/
│   └── architecture-ext/          # [W2-20] 7 diagram arsitektur CI/CD, Worker, WebGL, FSM
├── hud/                           # [W2-13] 8 reticle, scalebar mm/µm/nm, orientasi RAS, banner WebGL
├── icons/
│   ├── camera-presets/            # [W2-13] 19 ikon sudut kamera 4 Studio 3D
│   ├── kg-nodes/                  # [W2-12] 20 ikon kategori node Knowledge Graph
│   ├── kg-relations/              # [W2-12] 11 legenda panah relationType Knowledge Graph
│   ├── studio-layers/             # [W2-13] 5 ikon toggle layer Studio A
│   └── uces-classes/              # [W2-12] 17 badge kelas entitas UCES + 1 diagram 3-tier
├── illustrations/
│   ├── analytics-workspaces/      # [W2-15] 5 header pipeline workspace MOD-11
│   ├── digital-twin/
│   │   ├── stages/                # [W2-14] 13 kartu tahap EXP-040/041/042
│   │   └── comparisons/           # [W2-14] 3 infografik Baseline vs Intervention
│   ├── journeys/                  # [W2-14] 5 avatar persona + 5 storyboard User Journey
│   └── timeline/                  # [W2-11] 1 poster linimasa neurosains 1952–2022
├── models/
│   ├── states/                    # [W2-07] 24 GLB multi-state/konformasi (sinapsis, kanal, spine, glia, mielin)
│   ├── studio-a/entities/         # [W2-06] 115 GLB individual per struktur ANAT-* (berkoordinat MNI)
│   └── studio-b/entities/         # [W2-06] 30 GLB individual per sel CELL-*
├── presentation/                  # [W2-20] 5 aset slide 16:9, poster A0, banner ultrawide & press kit
├── presets/
│   └── thumbnails/                # [W2-03] 106 thumbnail SVG pratinjau semua preset 28 model
├── print-light/                   # [W2-16] 24 aset tema terang siap cetak + verifikasi CVD/WCAG
├── qr/                            # [W2-20] 7 kartu QR deep-link ke URL live GitHub Pages
├── samples/
│   ├── benchmarks/                # [W2-17] 4 CSV benchmark klasik (HH-1952, Bi-Poo-1998, DK68)
│   ├── bids/                      # [W2-17] 10 file fixture BIDS EEG (JSON + TSV)
│   ├── experiments/               # [W2-17] 42 file konfigurasi siap impor EXP-001..EXP-042
│   └── notebooks/                 # [W2-17] 6 template Research Notebook JSON siap pakai
├── shaders/                       # [W2-08] 28 file GLSL WebGL2 (14 pasangan .vert + .frag)
├── textures/
│   ├── hdri/                      # [W2-15] +1 HDRI terang (cortexia-clinical-bright.hdr)
│   └── luts/                      # [W2-15] +3 LUT (twilight-cyclic-phase, inferno, magma)
├── validation/
│   ├── plots/                     # [W2-04] 19 plot kurva & pita toleransi VAL-*
│   └── seals/                     # [W2-04] 6 segel level validasi & status pass/fail
└── worksheets/                    # [W2-18] 22 lembar kerja praktikum cetak (11 SVG + 11 PDF)
```

---

## 3. Standar Desain, Ilmiah & Teknis Ekspansi Wave 2

Setiap aset Wave 2 yang diproduksi wajib mematuhi standar resmi CORTEXIA:

1. **Konsistensi Token Desain ([tokens.css](src/styles/tokens.css) & [DESIGN_SYSTEM.md](docs/13-ui-ux/DESIGN_SYSTEM.md)):**
   - Mode gelap workstation: kanvas `#0A0E17`, panel `#111827`, sub-surface `#0D1422`, dock `#151E30`, border `#1E293B`/`#334155`, teks `#F1F5F9`/`#CBD5E1`/`#94A3B8`.
   - Aksen fungsional: Ice Blue `#38BDF8`, Neural Cyan `#06B6D4`, Activity Violet `#A855F7`, Amber `#F59E0B`, Emerald `#10B981`, Rose `#F43F5E`.
   - Khusus kategori **`W2-16` (`print-light/`)**: latar putih murni `#FFFFFF`, tinta primer `#0F172A`, tinta sekunder `#334155`, garis `#CBD5E1`, palet Okabe–Ito kontras tinggi untuk cetak A4/jurnal/tesis.
2. **Aksesibilitas & Colormap Ilmiah ([ACCESSIBILITY.md](docs/13-ui-ux/ACCESSIBILITY.md) & [palette.ts](src/components/charts/palette.ts)):**
   - Wajib lulus rasio kontras WCAG 2.1 AA (`>= 4.5:1` teks normal, `>= 3:1` komponen grafis).
   - **Dilarang keras menggunakan colormap rainbow/jet.** Gunakan Okabe–Ito untuk seri diskrit, Viridis/Cividis/Inferno/Magma untuk besaran skalar, Diverging Cyan–Amber untuk besaran bertanda, dan **`twilight` siklik (`W2-15`)** khusus untuk fase osilator $\theta_i(t) \in [-\pi, \pi]$ agar transisi $-\pi \leftrightarrow +\pi$ mulus.
   - Kurva multi-seri harus menyertakan variasi pola garis (`solid`, `dash`, `dot`, `dash-dot`) selain perbedaan warna.
3. **Kejujuran Geometris & Provenance ([ANATOMICAL_ASSET_SPECIFICATION.md](docs/09-visualization/ANATOMICAL_ASSET_SPECIFICATION.md) & [DATA_PROVENANCE_AND_LICENSES.md](docs/11-data-and-research/DATA_PROVENANCE_AND_LICENSES.md)):**
   - Semua mesh 3D single-entity (`W2-06`) dan multi-state (`W2-07`) wajib menyimpan `mesh.name = "<ENTITY_ID>"`, berorientasi RAS (`+X` Kanan, `+Y` Anterior, `+Z` Superior untuk Studio A), `<= 150 KB` per single-entity `.glb` (`<= 2.5 MB` untuk multi-state pack), dan menyertakan metadata `extras.provenance` (`MIT_PROCEDURAL` / `ATLAS_DERIVED`).
   - Seluruh fixture BIDS/CSV/JSON (`W2-17`) wajib menandai secara eksplisit status `SYNTHETIC_BENCHMARK` atau `LITERATURE_REFERENCE` serta lisensinya (`CC0-1.0`, `CC-BY-4.0`, `ALLEN_NONCOMMERCIAL`, `SYNTHETIC_INTERNAL`).
4. **Standar GLSL WebGL2 (`W2-08`) ([3D_ENGINE_SPECIFICATION.md](docs/09-visualization/3D_ENGINE_SPECIFICATION.md)):**
   - Kompatibel penuh dengan `THREE.ShaderMaterial` (GLSL ES 1.00 / 3.00 via Three.js `#include` chunks), mendukung clipping planes Three.js (`#include <clipping_planes_pars_fragment>`), bebas alokasi runtime, dan mendokumentasikan seluruh uniform di header komentar file.
5. **Kompatibilitas GitHub Pages & Zero External CDN:**
   - Semua file `< 25 MB`, 100% self-contained (SVG tidak memakai `<image href="https://...">` eksternal), dan referensi path saat pemasangan memakai `${import.meta.env.BASE_URL}assets/...`.

---

## 4. Katalog Rinci 20 Kategori Aset Wave 2 & Petunjuk Pemasangan

### W2-01. Kartu Rumus & Analisis Dimensional Persamaan (`108` file SVG)

Wave 1 belum membuat aset visual individual bagi `108` persamaan pada [equations.json](registries/equations/equations.json). Kartu SVG statis ini berfungsi sebagai tampilan pratinjau cepat, fallback aksesibel bebas-layout-shift, dan elemen kartu siap-ekspor bagi setiap persamaan `EQ-001`–`EQ-108`.

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti | Catatan Integrasi |
|---|---|---:|---|---|---|---|
| `W2-01.01` | `eq-001.svg` – `eq-108.svg` (1-to-1 dengan `EQ-001`..`EQ-108`) | `108` | SVG `640×220 px`, background `#111827`, aksen domain, ekspresi matematis rapi, pill dimensi satuan `LHS = RHS`, legenda variabel (simbol + satuan), dan chip `relatedModelIds`. | `public/assets/cards/equations/` | `MOD-12` ([KnowledgePage.tsx](src/modules/m12-knowledge-library/KnowledgePage.tsx) rute `/knowledge/equations` & `/knowledge/equations/:equationId`), `MOD-08` ([ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx) Panel 1), [UCESInspectorDrawer.tsx](src/components/uces/UCESInspectorDrawer.tsx) §7, dan fallback [MathFormula.tsx](src/components/ui/MathFormula.tsx) | Peta 1-to-1 lengkap seluruh 108 ID tersedia pada **Lampiran A**. |

### W2-02. Strip Rentang Fisiologis & Sensitivitas Parameter (`84` file SVG)

Setiap dari `84` parameter model di [parameters.json](registries/parameters/parameters.json) memiliki batas `[minValue, defaultValue, maxValue]`, satuan fisik, serta provenance (`LITERATURE_MEASURED`, `CANONICAL_THEORETICAL`, dsb.). Aset ini memvisualisasikan posisi nilai default terhadap rentang fisiologis dan arah dampak dinamikanya.

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti | Catatan Integrasi |
|---|---|---:|---|---|---|---|
| `W2-02.01` | `param-001.svg` – `param-084.svg` (1-to-1 dengan `PARAM-001`..`PARAM-084`) | `84` | SVG `440×120 px`, skala linier/logaritmik dengan marker `min`–`default`–`max`, pita rentang fisiologis, badge `valueProvenance`, simbol & satuan, serta panah efek kualitatif. | `public/assets/cards/parameters/` | [ScientificParameterControl.tsx](src/components/ui/ScientificParameterControl.tsx) (tooltip/detail parameter), [UCESInspectorDrawer.tsx](src/components/uces/UCESInspectorDrawer.tsx) (inspeksi `PARAM-*`), `MOD-08` ([ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx) Panel 2), `MOD-12` (`/knowledge/PARAM-*`) | Peta 1-to-1 lengkap seluruh 84 parameter tersedia pada **Lampiran B**. |

### W2-03. Thumbnail Pratinjau 106 Preset Model Komputasional (`106` file SVG)

Seluruh 8 file kernel di `src/kernels/models/` (`cable.ts`, `conductance.ts`, `connectome.ts`, `integrateFire.ts`, `networks.ts`, `plasticity.ts`, `populations.ts`, `synapses.ts`) mendefinisikan **106 preset eksekutabel** di 28 model (`MODEL-001`–`MODEL-028`). Saat ini tombol preset hanya berupa teks; thumbnail SVG ini membuat pengguna langsung melihat pola respons kanonis sebelum menjalankan simulasi.

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti | Catatan Integrasi |
|---|---|---:|---|---|---|---|
| `W2-03.01` | `model-001--rest.svg` .. `model-004--kick.svg` (Conductance & Reduced, 15 preset) | `15` | SVG `320×160 px`, kurva $V(t)$ / phase portrait Okabe–Ito, ikon jenis stimulus, label regime (`step10`, `ttx`, `hopf`, `snic`, dsb.). | `public/assets/presets/thumbnails/` | [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx) Panel 1 (*Documented Presets*), [NEURON_MODELS.md](docs/06-computational-models/NEURON_MODELS.md) | 1-to-1 dengan `src/kernels/models/conductance.ts`. |
| `W2-03.02` | `model-005--supra.svg` .. `model-009--lts.svg` (Integrate-and-Fire & Izhikevich, 17 preset) | `17` | SVG `320×160 px`, pola spike train (`RS`, `IB`, `CH`, `FS`, `LTS`, subthreshold, noisy LIF, AdEx bursting). | `public/assets/presets/thumbnails/` | [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx) Panel 1, `MOD-07` ([NeurophysiologyPage.tsx](src/modules/m07-neurophysiology/NeurophysiologyPage.tsx)) | 1-to-1 dengan `src/kernels/models/integrateFire.ts`. |
| `W2-03.03` | `model-010--steady.svg` .. `model-010--rallmismatch.svg` (Cable Equation, 4 preset) | `4` | SVG `320×160 px`, profil atenuasi spasial $V(x)$, transmisi EPSP, dan pencocokan impedansi Rall $3/2$. | `public/assets/presets/thumbnails/` | [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx) Panel 1, `MOD-03` ([CellularPage.tsx](src/modules/m03-cellular/CellularPage.tsx)) | 1-to-1 dengan `src/kernels/models/cable.ts`. |
| `W2-03.04` | `model-011--single.svg` .. `model-016--highfreq.svg` (Synapses & STP, 21 preset) | `21` | SVG `320×160 px`, kinetika EPSC/IPSC, blokade $Mg^{2+}$ NMDA vs depolarisasi, gap junction, Tsodyks–Markram STD/STF. | `public/assets/presets/thumbnails/` | [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx) Panel 1, `MOD-05` ([SynapticPage.tsx](src/modules/m05-synaptic/SynapticPage.tsx)) | 1-to-1 dengan `src/kernels/models/synapses.ts`. |
| `W2-03.05` | `model-017--cycle.svg` .. `model-019--zero.svg`, `model-027--sync.svg` .. `delay.svg` (Populations & Kuramoto, 15 preset) | `15` | SVG `320×160 px`, siklus batas Wilson–Cowan, alfa Jansen–Rit, dinamika keputusan Wong–Wang, sinkronisasi Kuramoto $R(t)$. | `public/assets/presets/thumbnails/` | [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx) Panel 1, `MOD-09`/`MOD-10` | 1-to-1 dengan `src/kernels/models/populations.ts`. |
| `W2-03.06` | `model-020--stable.svg` .. `model-022--target10.svg` (Spiking Networks, 11 preset) | `11` | SVG `320×160 px`, raster pulsa Synfire Chain, 4 regime Brunel (`AI`, `SR`, `SIfast`, `SIslow`), homeostatis jaringan E/I. | `public/assets/presets/thumbnails/` | [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx) Panel 1, `MOD-06` ([ConnectomicsPage.tsx](src/modules/m06-connectomics/ConnectomicsPage.tsx)) | 1-to-1 dengan `src/kernels/models/networks.ts`. |
| `W2-03.07` | `model-023--oja.svg` .. `model-026--partial.svg` (Plasticity & RL, 16 preset) | `16` | SVG `320×160 px`, evolusi bobot Oja/BCM, kurva STDP pair/triplet, homeostatic scaling, TD-RL reward prediction error $\delta_t$. | `public/assets/presets/thumbnails/` | [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx) Panel 1, `MOD-05`/`MOD-10` | 1-to-1 dengan `src/kernels/models/plasticity.ts`. |
| `W2-03.08` | `model-028--intact.svg` .. `model-028--scalefree.svg` (Whole-Brain Connectome, 7 preset) | `7` | SVG `320×160 px`, matriks FC/SC 68-region utuh, lesi hub, lesi acak, coupling kuat, penundaan aksonal, small-world, scale-free. | `public/assets/presets/thumbnails/` | [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx) Panel 1, `MOD-06` ([ConnectomicsPage.tsx](src/modules/m06-connectomics/ConnectomicsPage.tsx)) | 1-to-1 dengan `src/kernels/models/connectome.ts`. Daftar lengkap 106 preset ada pada **Lampiran C**. |

### W2-04. Plot Referensi Validasi Numerik (`19`) & Segel Verifikasi (`6`) (`25` file SVG)

Menyediakan grafik visual ekspektasi kurva + pita toleransi kuantitatif untuk seluruh `19` kasus uji di [cases.ts](src/kernels/validation/cases.ts) & [requirements-traceability.json](registries/traceability/requirements-traceability.json), plus 6 segel status verifikasi ilmiah.

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti | Catatan Integrasi |
|---|---|---:|---|---|---|---|
| `W2-04.01` | `val-hh-001.svg` – `val-graph-001.svg` (19 kasus `VAL-*`) | `19` | SVG `560×260 px`, kurva target referensi, pita toleransi semi-transparan emerald (`±tol`), anotasi kondisi batas, `validationLevel`, serta sitasi `REF-*`. | `public/assets/validation/plots/` | `MOD-08` ([ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx) Panel 5 Verification), `MOD-12` ([KnowledgePage.tsx](src/modules/m12-knowledge-library/KnowledgePage.tsx) rute `/knowledge/validation`), [MODEL_VALIDATION.md](docs/06-computational-models/MODEL_VALIDATION.md) | 1-to-1 lengkap seluruh 19 `VAL-*` ada pada **Lampiran D**. |
| `W2-04.02` | `level-1-analytical.svg`, `level-2-numerical.svg`, `level-3-qualitative.svg`, `level-4-published-benchmark.svg` | `4` | SVG `160×40 px` badge segel 4 tingkat validasi ilmiah CORTEXIA dengan ikon presisi dan kode warna konsisten. | `public/assets/validation/seals/` | `MOD-12` (`/knowledge/validation`), `MOD-08` Panel 5, [SCIENTIFIC_AND_NUMERICAL_QA.md](docs/14-quality-and-validation/SCIENTIFIC_AND_NUMERICAL_QA.md) | Membedakan verifikasi analitik vs numerik vs benchmark literatur. |
| `W2-04.03` | `status-pass-verified.svg`, `status-fail-diverged.svg` | `2` | SVG `120×32 px` status pill berikon (centang emerald `#10B981` & tanda silang rose `#F43F5E`, patuh colorblind + ikon). | `public/assets/validation/seals/` | `MOD-08` Panel 5 & `MOD-12` (`/knowledge/validation`) | Jangan mengandalkan warna saja; simbol geometris wajib terpisah. |

### W2-05. Diagram Stencil Solver Numerik (`8`) & Atlas Sistem Dinamik/Biofisika (`14`) (`22` file SVG)

Melengkapi [NUMERICAL_METHODS.md](docs/06-computational-models/NUMERICAL_METHODS.md), dropdown pemilihan solver di `MOD-08`, serta pemahaman analisis phase-plane/bifurkasi/signal-processing di `MOD-04`, `MOD-07`, `MOD-08`, dan `MOD-11`.

| Kode | Nama File | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti | Catatan Integrasi |
|---|---|---:|---|---|---|---|
| `W2-05.01` | `solver-fe.svg`, `solver-rk4.svg`, `solver-rk45.svg`, `solver-rush-larsen.svg`, `solver-exact-lif.svg`, `solver-hybrid-spike.svg`, `solver-euler-maruyama.svg`, `solver-crank-nicolson.svg` | `8` | SVG `520×240 px`, diagram stencil langkah waktu ($t_n \to t_{n+1}$), wilayah kestabilan kompleks $h\lambda$-plane, orde akurasi, dan catatan stabilitas/stiffness. | `public/assets/diagrams/numerical-and-dynamics/` | `MOD-08` ([ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx) Panel 2 Solver info), [NUMERICAL_METHODS.md](docs/06-computational-models/NUMERICAL_METHODS.md) | 1-to-1 dengan `SOLVER_INFO` di [types.ts](src/kernels/core/types.ts) (**Lampiran D**). |
| `W2-05.02` | `bifurcation-type1-snic.svg`, `bifurcation-type2-hopf.svg`, `bifurcation-saddle-node-bistable.svg` | `3` | SVG `600×340 px`, diagram bifurkasi kurva $f$–$I$ dan cabang kesetimbangan stabil/tak-stabil (Type I SNIC vs Type II Subcritical Hopf vs Bistabilitas). | `public/assets/diagrams/numerical-and-dynamics/` | `MOD-08` (`MODEL-001`, `MODEL-002`, `MODEL-003`, `MODEL-017`), `MOD-07`, [NEURON_MODELS.md](docs/06-computational-models/NEURON_MODELS.md) | Membantu mahasiswa membaca transisi eksitabilitas. |
| `W2-05.03` | `phase-plane-fhn-nullclines.svg`, `phase-plane-morris-lecar-limit-cycle.svg`, `phase-diagram-brunel-g-eta.svg`, `phase-transition-kuramoto-order-r.svg` | `4` | SVG `600×340 px`, medan vektor + nullclines $dV/dt=0, dw/dt=0$, peta 4 regime Brunel $(g, \nu_{\text{ext}}/\nu_{\text{thr}})$, dan transisi koherensi Kuramoto $R(K)$ pada $K_c$. | `public/assets/diagrams/numerical-and-dynamics/` | [PhasePlanePlot.tsx](src/components/charts/PhasePlanePlot.tsx) bantuan interpretasi, `MOD-08` (`MODEL-002`, `004`, `021`, `027`), [POPULATION_AND_OSCILLATOR_MODELS.md](docs/06-computational-models/POPULATION_AND_OSCILLATOR_MODELS.md), [SPIKING_NETWORKS.md](docs/06-computational-models/SPIKING_NETWORKS.md) | Memperjelas pembacaan grafik fase secara intuitif. |
| `W2-05.04` | `plasticity-stdp-pair-vs-triplet.svg`, `plasticity-bcm-sliding-threshold.svg`, `cable-rall-3-2-impedance-match.svg`, `biophysics-nernst-ghk-ion-gradients.svg` | `4` | SVG `600×340 px`, jendela STDP $\Delta w(\Delta t)$ pair vs triplet, kurva ambang geser BCM $\theta_M$, kaidah cabang Rall $d_0^{3/2} = d_1^{3/2} + d_2^{3/2}$, serta gradien konsentrasi $Na^+/K^+/Ca^{2+}/Cl^-$ Nernst & GHK. | `public/assets/diagrams/numerical-and-dynamics/` | `MOD-04` ([MolecularPage.tsx](src/modules/m04-molecular/MolecularPage.tsx) tab `nernst`), `MOD-05` ([SynapticPage.tsx](src/modules/m05-synaptic/SynapticPage.tsx)), `MOD-08` (`MODEL-010`, `023`, `024`), [PLASTICITY_AND_LEARNING_MODELS.md](docs/06-computational-models/PLASTICITY_AND_LEARNING_MODELS.md) | Sangat penting untuk tab kalkulator Nernst/GHK & lab plastisitas. |
| `W2-05.05` | `signal-morlet-vs-stft-uncertainty.svg`, `signal-nyquist-aliasing-fir-iir.svg`, `network-smallworld-watts-strogatz.svg` | `3` | SVG `600×340 px`, perbandingan ubin waktu–frekuensi STFT vs Morlet wavelet (Gabor uncertainty), kriteria Nyquist & respons fasa-nol `filtfilt`, serta transisi regular $\to$ small-world $\to$ random ($p$) Watts–Strogatz. | `public/assets/diagrams/numerical-and-dynamics/` | `MOD-11` ([AnalyticsPage.tsx](src/modules/m11-analytics/AnalyticsPage.tsx) workspace `signals` & `networks`), `MOD-06`, [SIGNAL_ANALYTICS.md](docs/08-neural-data-and-analytics/SIGNAL_ANALYTICS.md) | Menghubungkan teori sinyal/graf dengan hasil komputasi worker. |

### W2-06. Mesh 3D Individual Per Entitas — Studio A (`115`) & Studio B (`30`) (`145` file GLB)

Pada Wave 1, struktur anatomi Studio A dikemas ke dalam 17 bundel grup (`54` GLB) dan sel Studio B ke dalam 8 bundel grup (`28` GLB). Untuk fitur **`Isolate Selected`** di Studio A, pemuatan cepat 1 sel tunggal di Studio B (`30` kelas sel penuh, memperluas 10 sel prosedural saat ini), serta **pratinjau 3D ringan di UCES Inspector & halaman `/knowledge/:entityId`**, diperlukan mesh 3D mandiri berukuran `20–90 KB` per entitas.

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti | Catatan Integrasi |
|---|---|---:|---|---|---|---|
| `W2-06.01` | `anat-*.glb` (seluruh `115` struktur `ANAT-*` yang memiliki `mniCentroidMm`) | `115` | glTF 2.0 Binary (`.glb`), `20–85 KB`/file, titik asal di centroid lokal + metadata `extras.mniCentroidMm`, `mesh.name = "<ANAT-ID>"`, vertex normals halus, material PBR kode warna divisi (`DIVISION_COLOR`). | `public/assets/models/studio-a/entities/` | [StudioABrain.tsx](src/studios/StudioABrain.tsx) (mode `isolateSelected` & lazy-load per klik), [UCESInspectorDrawer.tsx](src/components/uces/UCESInspectorDrawer.tsx) (mini 3D preview), `MOD-02` (`/explore/anatomy/:entityId`), `MOD-12` (`/knowledge/ANAT-*`) | 12 entitas agregat/PNS tanpa MNI centroid tidak dibuat mesh tunggal (tetap tampil via bagian anaknya sesuai aturan [StudioABrain.tsx](src/studios/StudioABrain.tsx)). Daftar 115 ID ada di **Lampiran E**. |
| `W2-06.02` | `cell-*.glb` (seluruh `30` entitas `CELL-*` di `cellular-entities.json`) | `30` | glTF 2.0 Binary (`.glb`), `35–120 KB`/file, sub-mesh bernama semantik (`<CELL-ID>__soma`, `__apical`, `__basal`, `__ais`, `__axon`, `__myelin`, `__cilia`), skala mikrometer terkalibrasi, kompatibel raycast BVH. | `public/assets/models/studio-b/entities/` | [StudioBCellular.tsx](src/studios/StudioBCellular.tsx) (memperluas dukungan dari 10 sel prosedural menjadi seluruh 30 kelas neuron & glia!), `MOD-03` (`/explore/cellular/:entityId`), [UCESInspectorDrawer.tsx](src/components/uces/UCESInspectorDrawer.tsx), `MOD-12` (`/knowledge/CELL-*`) | Daftar lengkap 30 ID sel tersedia pada **Lampiran F**. |

### W2-07. Paket 3D Multi-State, Keyframe & Konformasi Dinamis (`24` file GLB)

Model 3D Wave 1 merepresentasikan kondisi statis tunggal. Kategori Wave 2 ini menyediakan **snapshot keadaan fisiologis diskrit** agar perubahan tahap transmisi sinaptik, gating kanal ion, pembukaan blokade $Mg^{2+}$ NMDAR, remodeling spine pasca-LTP, aktivasi mikroglia, serta demielinasi dapat ditampilkan dengan fidelitas bentuk tinggi.

| Kode | Nama File | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti | Catatan Integrasi |
|---|---|---:|---|---|---|---|
| `W2-07.01` | `synapse-stage-1-ap-arrival.glb` .. `synapse-stage-6-reuptake-ltp.glb` | `6` | glTF 2.0 `.glb` (`120–300 KB`/file), 6 tahap diskrit persis 1-to-1 dengan array `STAGES` di [StudioCSynaptic.tsx](src/studios/StudioCSynaptic.tsx) (1. AP Arrival, 2. Ca²⁺ Influx, 3. SNARE Fusion, 4. Cleft Diffusion, 5. AMPA/NMDA Open, 6. EAAT2 Reuptake & CaMKII/LTP). | `public/assets/models/states/` | [StudioCSynaptic.tsx](src/studios/StudioCSynaptic.tsx) (stepper 6 tahap), `MOD-05` ([SynapticPage.tsx](src/modules/m05-synaptic/SynapticPage.tsx)) | Memungkinkan morphing/switching instan per tahap sinapsis kimia. |
| `W2-07.02` | `nav-state-closed.glb`, `nav-state-open.glb`, `nav-state-inactivated.glb`, `kv-state-closed.glb`, `kv-state-open.glb` | `5` | glTF 2.0 `.glb` (`80–160 KB`/file), potongan melintang pori 4-domain menunjukkan gerbang aktivasi `m`, bola inaktivasi `h` (`ball-and-chain`), dan gerbang aktivasi `n` untuk kanal $Na_V$ & $K_V$. | `public/assets/models/states/` | [StudioCSynaptic.tsx](src/studios/StudioCSynaptic.tsx) mode `channels`, `MOD-04` ([MolecularPage.tsx](src/modules/m04-molecular/MolecularPage.tsx)), `MOD-08` (`MODEL-001` HH link) | Menjelaskan secara visual makna gating $m^3 h$ dan $n^4$. |
| `W2-07.03` | `nmdar-state-mg-blocked.glb`, `nmdar-state-unblocked-open.glb`, `ampar-state-desensitized.glb`, `gpcr-state-inactive.glb`, `gpcr-state-gprotein-active.glb` | `5` | glTF 2.0 `.glb` (`90–180 KB`/file), ion $Mg^{2+}$ menyumbat pori NMDAR vs terlepas saat depolarisasi, konformasi AMPAR terdesensitisasi, dan disosiasi subunit $G_\alpha/G_{\beta\gamma}$ pada GPCR. | `public/assets/models/states/` | [StudioCSynaptic.tsx](src/studios/StudioCSynaptic.tsx) (toggle `depolarized`), `MOD-04`, `MOD-05`, `MOD-08` (`MODEL-014`) | Selaras langsung dengan `MODEL-014` (NMDA Voltage-Dependent $Mg^{2+}$ Block). |
| `W2-07.04` | `spine-state-filopodia.glb`, `spine-state-thin.glb`, `spine-state-stubby.glb`, `spine-state-mushroom-ltp.glb` | `4` | glTF 2.0 `.glb` (`70–140 KB`/file), 4 morfologi klasik dendritic spine termasuk ekspansi kepala & kepadatan AMPAR pada mushroom spine pasca-LTP. | `public/assets/models/states/` | [StudioBCellular.tsx](src/studios/StudioBCellular.tsx) (inspeksi spine), `MOD-03`, `MOD-05` (LTP/LTD structural plasticity) | Menghubungkan plastisitas sinaptik (`MECH-026`, `MODEL-024`) dengan perubahan struktur 3D. |
| `W2-07.05` | `microglia-state-ramified.glb`, `microglia-state-ameboid-reactive.glb`, `myelin-state-intact.glb`, `myelin-state-demyelinated-lesion.glb` | `4` | glTF 2.0 `.glb` (`90–180 KB`/file), transisi mikroglia surveilans bercabang $\to$ ameboid reaktif, serta perbandingan segmen internode mielin utuh vs demielinasi (perlambatan konduksi saltatori). | `public/assets/models/states/` | [StudioBCellular.tsx](src/studios/StudioBCellular.tsx) (toggle `myelinatedOverride` & glia), `MOD-03`, `MOD-07` | Memperkuat demo konduksi saltatori vs kontinu di Studio B. |

### W2-08. Custom WebGL2 / GLSL Scientific Shaders (`14` pasangan = `28` file `.vert`/`.frag`)

Spesifikasi [3D_ENGINE_SPECIFICATION.md](docs/09-visualization/3D_ENGINE_SPECIFICATION.md) menuntut shading ilmiah bergaya Omniverse: Fresnel cortex transparan, pewarnaan tegangan membran `-80 mV..+40 mV`, stencil cross-section cap, difusi partikel, dan denyut propagasi spike jaringan. Paket shader standalone ini siap diimpor Vite sebagai `?raw` string untuk `THREE.ShaderMaterial`.

| Kode | Pasangan File (`.vert` + `.frag`) | Jumlah | Fungsi Visual & Uniform Utama | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W2-08.01` | `cortex-fresnel-glass.{vert,frag}` | `2` | Fresnel rim shader untuk korteks luar semi-transparan (`uOpacity` 0.12–0.25, `uRimColor`, `uRimPower`, `depthWrite: false`) agar struktur limbik/subkortikal di dalam tetap tajam. | `public/assets/shaders/` | [StudioABrain.tsx](src/studios/StudioABrain.tsx) (mesh korteks) |
| `W2-08.02` | `membrane-voltage-heatmap.{vert,frag}` | `2` | Pemetaan atribut vertex `aVoltage` (`-80 mV` s/d `+40 mV`) melalui sampler LUT Viridis/Ice-Amber untuk propagasi tegangan kompartemen kabel. | `public/assets/shaders/` | [StudioBCellular.tsx](src/studios/StudioBCellular.tsx) (bridge `MODEL-010`) |
| `W2-08.03` | `saltatory-ap-wave.{vert,frag}` | `2` | Animasi pulsa depolarisasi melompat antar Node of Ranvier (`uPhase`, `uMyelinated`, `uNodeSpacing`, `uPulseColor`) tanpa overhead geometri tambahan. | `public/assets/shaders/` | [StudioBCellular.tsx](src/studios/StudioBCellular.tsx) (`ApPulse` upgrade) |
| `W2-08.04` | `clipping-stencil-cap.{vert,frag}` | `2` | Render penampang padat (*stencil-buffered solid cap*) dengan garis arsir anatomis halus pada bidang potong Sagittal X, Coronal Y, Axial Z. | `public/assets/shaders/` | [StudioABrain.tsx](src/studios/StudioABrain.tsx) (3 clipping planes) |
| `W2-08.05` | `sulcal-ambient-occlusion.{vert,frag}` | `2` | Pencahayaan kontras sulkus–girus berbasis kurvatur vertex (`aCurvature`) sehingga lipatan korteks terbaca jelas tanpa tekstur berat. | `public/assets/shaders/` | [StudioABrain.tsx](src/studios/StudioABrain.tsx) (gyri/sulci surface) |
| `W2-08.06` | `tract-fiber-flow.{vert,frag}` | `2` | Aliran cahaya terarah sepanjang tabung white-matter tracts (`uTime`, `uDirection`, `uSpeed`) untuk menyorot arah proyeksi jalur saraf. | `public/assets/shaders/` | [StudioABrain.tsx](src/studios/StudioABrain.tsx) (tracts & relationship arcs) |
| `W2-08.07` | `synapse-calcium-microdomain.{vert,frag}` | `2` | Difusi radial cahaya mikrodomain $Ca^{2+}$ di sekitar mulut kanal `CaV2.1` pada active zone (`uCalciumConc`, `uDecayRadius`). | `public/assets/shaders/` | [StudioCSynaptic.tsx](src/studios/StudioCSynaptic.tsx) (Stage 2–3) |
| `W2-08.08` | `transmitter-diffusion-instanced.{vert,frag}` | `2` | Billboard instanced soft-particle shader untuk hingga `5.000` partikel neurotransmiter di celah sinaptik (`uTransmitterColor`, `uSpread`). | `public/assets/shaders/` | [StudioCSynaptic.tsx](src/studios/StudioCSynaptic.tsx) (`DiffusingTransmitters`) |
| `W2-08.09` | `receptor-gating-pulse.{vert,frag}` | `2` | Kilau konformasi subunit reseptor ionotropik (`uOpenFraction`, `uIonColor`) saat AMPAR/NMDAR/GABA_A terbuka. | `public/assets/shaders/` | [StudioCSynaptic.tsx](src/studios/StudioCSynaptic.tsx) (`ReceptorBundle`) |
| `W2-08.10` | `connectome-node-oscillator.{vert,frag}` | `2` | Pewarnaan instanced node jaringan menggunakan LUT siklik fase $\theta_i(t)$ (`uPhaseLut`) atau tegangan $V_i(t)$ hingga `4.000` node. | `public/assets/shaders/` | [StudioDNetwork.tsx](src/studios/StudioDNetwork.tsx) (`MODEL-021`/`027`/`028`) |
| `W2-08.11` | `connectome-edge-spike-pulse.{vert,frag}` | `2` | Paket impuls berjalan sepanjang segmen edge jaringan saat spike atau sinkronisasi fase terjadi (`uPulsePos`, `uWeight`). | `public/assets/shaders/` | [StudioDNetwork.tsx](src/studios/StudioDNetwork.tsx) (`lineSegments` upgrade) |
| `W2-08.12` | `lesion-ablation-dissolve.{vert,frag}` | `2` | Efek visual *wireframe/dissolve* rose `#F43F5E` pada node/wilayah yang mengalami lesi virtual di simulasi ablasi. | `public/assets/shaders/` | [StudioDNetwork.tsx](src/studios/StudioDNetwork.tsx) (`lesionedNodes`, `MODEL-028`) |
| `W2-08.13` | `uces-selection-outline.{vert,frag}` | `2` | Outline halo kontras tinggi (WCAG-compliant `#38BDF8` / `#F59E0B`) untuk objek terpilih atau di-hover pada seluruh 4 Studio 3D. | `public/assets/shaders/` | [StudioViewport.tsx](src/studios/common/StudioViewport.tsx) (lintas Studio A–D) |
| `W2-08.14` | `scale-grid-infinite.{vert,frag}` | `2` | Grid lantai metrik anti-aliased tak-terhingga yang menyesuaikan satuan skala (`mm`, `µm`, `nm`) dan memudar lembut di cakrawala. | `public/assets/shaders/` | [StudioViewport.tsx](src/studios/common/StudioViewport.tsx) (semua studio) |

### W2-09. Kartu Mini-Atlas Stereotaksis MNI Individual (`127` file SVG)

Menyediakan kartu lokator 2D instan untuk **100% dari 127 entitas anatomi** di [anatomical-entities.json](registries/anatomical-entities/anatomical-entities.json). Saat pengguna mengklik entitas `ANAT-*` di mana saja (teks, tabel, KG, atau mode 2D fallback), UCES Inspector langsung menampilkan letak stereotaksisnya pada potongan Sagittal/Coronal/Axial tanpa harus me-render kanvas WebGL penuh.

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti | Catatan Integrasi |
|---|---|---:|---|---|---|---|
| `W2-09.01` | `anat-*.svg` (`115` entitas dengan koordinat MNI) | `115` | SVG `360×200 px`, siluet otak tri-planar (Sagittal, Coronal, Axial) + crosshair merah/cyan tepat pada koordinat `mniCentroidMm` `[X, Y, Z]`, badge divisi warna, skala `primaryScale`, dan indikator bilateral/midline. | `public/assets/atlas-2d/anatomy-cards/` | [UCESInspectorDrawer.tsx](src/components/uces/UCESInspectorDrawer.tsx), `MOD-02` ([NeuroanatomyPage.tsx](src/modules/m02-neuroanatomy/NeuroanatomyPage.tsx)), [StudioABrain.tsx](src/studios/StudioABrain.tsx) `fallback2D`, `MOD-12` (`/knowledge/ANAT-*`) | 1-to-1 dengan `115` struktur berkoordinat MNI (**Lampiran E**). |
| `W2-09.02` | `anat-*.svg` (`12` entitas agregat makro & PNS tanpa MNI) | `12` | SVG `360×200 px`, diagram hierarki anatomis ringkas (Root/Divisi/PNS/Autonomik) menampilkan komponen anak dan konektivitas utama. | `public/assets/atlas-2d/anatomy-cards/` | [UCESInspectorDrawer.tsx](src/components/uces/UCESInspectorDrawer.tsx), `MOD-02`, `MOD-12` (`/knowledge/ANAT-*`) | Melengkapi cakupan `115 + 12 = 127` struktur (`100%`). |

### W2-10. Kartu Skematik 2D Topologi Transmembran, Stoikiometri & Sinyal (`51` file SVG)

Pada Wave 1, seluruh `65` entitas `MOL-*` telah memiliki model 3D `.glb`, namun hanya `14` neurotransmiter & neuropeptida (`8 MOL-NT-*` + `6 MOL-PEP-*`) yang memiliki kartu skematik 2D (`illustrations/transmitters/chem-*.svg`). Kategori `W2-10` melengkapi **51 entitas `MOL-*` sisanya** agar 100% katalog molekuler memiliki pasangan visual 2D + 3D yang lengkap!

| Kode | Kelompok `MOL-*` & Pola File | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti | Catatan Integrasi |
|---|---|---:|---|---|---|---|
| `W2-10.01` | `mol-ch-*.svg` (`15` Kanal Ion) | `15` | SVG `420×220 px`, diagram topologi bilayer membran (segmen transmembran `S1–S6`, sensor voltase `+`, loop pori selektivitas ion, arah arus & $E_{\text{rev}}$). | `public/assets/cards/molecules/` | `MOD-04` ([MolecularPage.tsx](src/modules/m04-molecular/MolecularPage.tsx) tab `catalog`), [UCESInspectorDrawer.tsx](src/components/uces/UCESInspectorDrawer.tsx), `MOD-12` (`/knowledge/MOL-CH-*`) | Daftar lengkap 15 kanal ada pada **Lampiran F**. |
| `W2-10.02` | `mol-rec-*.svg` (`18` Reseptor Ionotropik & Metabotropik) | `18` | SVG `420×220 px`, komposisi subunit (tetramer/pentamer vs 7-TM GPCR), situs ikat agonis/modulator, permeabilitas ion / jalur G-protein ($G_s/G_i/G_q$). | `public/assets/cards/molecules/` | `MOD-04`, `MOD-05` ([SynapticPage.tsx](src/modules/m05-synaptic/SynapticPage.tsx)), [UCESInspectorDrawer.tsx](src/components/uces/UCESInspectorDrawer.tsx), `MOD-12` (`/knowledge/MOL-REC-*`) | Daftar lengkap 18 reseptor ada pada **Lampiran F**. |
| `W2-10.03` | `mol-pump-*.svg` (`2` Pompa Ion) & `mol-trans-*.svg` (`5` Transporter) | `7` | SVG `420×220 px`, diagram stoikiometri transpor (mis. $3\text{Na}^+$ keluar : $2\text{K}^+$ masuk + ATP; ko-transpor `EAAT2`, `VMAT2`, `DAT`, `SERT`, `NKCC1/KCC2`). | `public/assets/cards/molecules/` | `MOD-04` (tab `catalog` & `nernst`), `MOD-05`, [UCESInspectorDrawer.tsx](src/components/uces/UCESInspectorDrawer.tsx) | Daftar lengkap 7 pompa/transporter ada pada **Lampiran F**. |
| `W2-10.04` | `mol-ves-*.svg` (`3` Mesin Vesikuler) & `mol-sig-*.svg` (`8` Sinyal Intraseluler) | `11` | SVG `420×220 px`, skematik perakitan SNARE/Synaptotagmin/V-ATPase dan diagram kaskade fosforilasi (`CaMKII`, `Calcineurin`, `PKA`, `CREB`, `PKC`, `MAPK/ERK`, `IP3R`, `cAMP`). | `public/assets/cards/molecules/` | `MOD-04`, `MOD-05` (plastisitas LTP/LTD), [UCESInspectorDrawer.tsx](src/components/uces/UCESInspectorDrawer.tsx), `MOD-12` (`/knowledge/MOL-*`) | Daftar lengkap 11 entitas ada pada **Lampiran F**. |

### W2-11. Kartu Referensi Ilmiah (`82`), Linimasa 1952–2022 (`1`) & Badge Repositori/Lisensi/Coupling (`14`) (`97` file SVG)

Mengubah daftar pustaka teks murni di `/knowledge/references` dan atribusi dataset di `/knowledge/datasets` menjadi pengalaman perpustakaan ilmiah visual yang patuh pada [DATA_PROVENANCE_AND_LICENSES.md](docs/11-data-and-research/DATA_PROVENANCE_AND_LICENSES.md).

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti | Catatan Integrasi |
|---|---|---:|---|---|---|---|
| `W2-11.01` | `ref-*.svg` (1-to-1 dengan `82` referensi di `scientific-references.json`) | `82` | SVG `480×150 px`, badge tahun publikasi (`1952`–`2022`), penulis, judul ringkas, jurnal/venue, pill `sourceType` & DOI/identifier, serta jumlah klaim yang ditopang. | `public/assets/cards/references/` | `MOD-12` ([KnowledgePage.tsx](src/modules/m12-knowledge-library/KnowledgePage.tsx) rute `/knowledge/references`), [UCESInspectorDrawer.tsx](src/components/uces/UCESInspectorDrawer.tsx) §8 | Daftar 1-to-1 lengkap 82 referensi ada pada **Lampiran G**. |
| `W2-11.02` | `neuroscience-landmarks-1952-2022.svg` | `1` | SVG panoramik `1600×520 px`, linimasa kronologis 7 dekade tonggak neurosains dari Hodgkin–Huxley (1952) hingga standar BIDS/connectomics modern, dikelompokkan per skala L1–L9. | `public/assets/illustrations/timeline/` | `MOD-12` (`/knowledge/references` header), `MOD-01` ([ObservatoryPage.tsx](src/modules/m01-observatory/ObservatoryPage.tsx)), [SCIENTIFIC_KNOWLEDGE_LIBRARY.md](docs/10-knowledge-architecture/SCIENTIFIC_KNOWLEDGE_LIBRARY.md) | Peta besar sejarah ilmiah landasan CORTEXIA. |
| `W2-11.03` | `repo-allen-brain-atlas.svg`, `repo-openneuro.svg`, `repo-dandi.svg`, `repo-ebrains.svg`, `repo-neuromorpho.svg`, `repo-modeldb.svg`, `repo-tna-fipat.svg`, `repo-desikan-killiany.svg` | `8` | SVG `180×36 px`, badge tipografi bersih bergaya monogram ilmiah (bukan logo komersial melanggar merek dagang) untuk 8 sumber data/atlas resmi di `datasets.json` & `anatomy`. | `public/assets/badges/provenance-sources/` | `MOD-12` (`/knowledge/datasets`), `MOD-02`, `MOD-03`, `MOD-11`, [DATASET_CATALOG_AND_SOURCES.md](docs/11-data-and-research/DATASET_CATALOG_AND_SOURCES.md) | Patuh kewajiban atribusi sumber pada layar yang sama. |
| `W2-11.04` | `license-cc0-1-0.svg`, `license-cc-by-4-0.svg`, `license-allen-noncommercial.svg`, `license-synthetic-internal.svg` | `4` | SVG `170×32 px`, pill kepatuhan lisensi persis 4 kode pada matriks [DATA_PROVENANCE_AND_LICENSES.md](docs/11-data-and-research/DATA_PROVENANCE_AND_LICENSES.md) §2. | `public/assets/badges/provenance-sources/` | [ProvenanceBadge.tsx](src/components/ui/ProvenanceBadge.tsx) (pendamping badge lisensi), `MOD-12` (`/knowledge/datasets`), `MOD-11` | `ALLEN_NONCOMMERCIAL` bertanda amber eksplisit; `SYNTHETIC_INTERNAL` bertanda cyan. |
| `W2-11.05` | `coupling-mechanistic.svg`, `coupling-conceptual.svg` | `2` | SVG `150×28 px`, pill berikon rantai-terhubung (`MECHANISTIC`, `#10B981`) vs jembatan-putus (`CONCEPTUAL`, `#F59E0B`) untuk transparansi batas Digital Twin. | `public/assets/badges/provenance-sources/` | `MOD-08` ([DigitalTwinPage.tsx](src/modules/m08-comp-lab/DigitalTwinPage.tsx)), [DIGITAL_TWIN_ARCHITECTURE.md](docs/02-scientific-foundation/DIGITAL_TWIN_ARCHITECTURE.md) | Membedakan kopling ODE/SNN langsung dari tautan konseptual. |

### W2-12. Legenda & Ikon Knowledge Graph (`31`) & Kelas Entitas UCES (`18`) (`49` file SVG)

Graf pengetahuan [knowledge-graph.json](registries/knowledge-graph/knowledge-graph.json) terdiri atas **774 node** dalam **20 `nodeCategory`** dan **3.451 edge** dalam **11 `relationType`**, sementara [explanation-coverage.json](registries/explanation-coverage/explanation-coverage.json) mendefinisikan **17 kelas UI UCES** (`uiEntityCoverageMatrix`). Paket ini memvisualisasikan seluruh taksonomi tersebut secara eksak.

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti | Catatan Integrasi |
|---|---|---:|---|---|---|---|
| `W2-12.01` | `rel-*.svg` (`11` jenis relasi KG: `rel-documented-by.svg` .. `rel-evaluated-by-experiment.svg`) | `11` | SVG `140×28 px`, swatch gaya garis (solid/dashed/dotted), ujung panah semantik, dan kode warna per `relationType`. | `public/assets/icons/kg-relations/` | `MOD-12` ([KnowledgePage.tsx](src/modules/m12-knowledge-library/KnowledgePage.tsx) rute `/knowledge/graph` & `/knowledge/graph/:entityId`), [KNOWLEDGE_GRAPH_SPECIFICATION.md](docs/10-knowledge-architecture/KNOWLEDGE_GRAPH_SPECIFICATION.md) | Daftar lengkap 11 relasi + jumlah edge ada pada **Lampiran H**. |
| `W2-12.02` | `node-*.svg` (`20` kategori node KG: `node-equation.svg` .. `node-cellular-component.svg`) | `20` | SVG `24×24 px` `stroke-width: 1.75`, bentuk geometri berbeda per domain (lingkaran, heksagon, wajik, persegi-bulat) untuk aksesibilitas buta warna pada kanvas graf & modal pencarian. | `public/assets/icons/kg-nodes/` | `MOD-12` (`/knowledge/graph`), [CommandSearchModal.tsx](src/components/shell/CommandSearchModal.tsx) (ikon hasil prefix `anat:`, `cell:`, `mol:`, `model:`, `eq:`, `ref:`, dsb.) | Daftar lengkap 20 kategori node ada pada **Lampiran H**. |
| `W2-12.03` | `uces-*.svg` (`17` kelas entitas UI UCES) | `17` | SVG `24×24 px`, mikro-ikon identifikasi kelas entitas pada tooltip hover (`Tier 1`), header Inspector (`Tier 2`), dan breadcrumb halaman penuh (`Tier 3`). | `public/assets/icons/uces-classes/` | [UCESTooltipPortal.tsx](src/components/uces/UCESTooltipPortal.tsx), [UCESInspectorDrawer.tsx](src/components/uces/UCESInspectorDrawer.tsx), [UNIVERSAL_EXPLANATION_SYSTEM.md](docs/09-visualization/UNIVERSAL_EXPLANATION_SYSTEM.md) | Daftar lengkap 17 kelas UCES ada pada **Lampiran H**. |
| `W2-12.04` | `uces-3tier-interaction.svg` | `1` | SVG `760×240 px`, diagram alur interaksi UCES: Tier 1 Hover Tooltip (`<= 120 ms`) $\to$ Tier 2 Click Inspector Drawer (8 bagian) $\to$ Tier 3 Dedicated Knowledge Page + adaptasi sentuh mobile. | `public/assets/icons/uces-classes/` | [UCESInspectorDrawer.tsx](src/components/uces/UCESInspectorDrawer.tsx) (empty state onboarding), [UNIVERSAL_EXPLANATION_SYSTEM.md](docs/09-visualization/UNIVERSAL_EXPLANATION_SYSTEM.md) | Membantu pengguna baru memahami sistem penjelasan kontekstual universal. |

### W2-13. Ikon Preset Kamera 3D (`19`), Layer Studio A (`5`), Kursor Web Ilmiah (`8`) & HUD/Reticle (`8`) (`40` file SVG)

Seluruh tombol preset kamera di `StudioABrain.tsx` (`8`), `StudioBCellular.tsx` (`4`), `StudioCSynaptic.tsx` (`4`), dan `StudioDNetwork.tsx` (`3`) saat ini hanya teks polos. Kategori ini menghadirkan ikon orientasi grafis, ikon 5 layer Studio A, 8 kursor khusus alat sains, serta elemen HUD metrik viewport.

| Kode | Nama File | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti | Catatan Integrasi |
|---|---|---:|---|---|---|---|
| `W2-13.01` | `cam-a-right.svg`, `cam-a-left.svg`, `cam-a-anterior.svg`, `cam-a-posterior.svg`, `cam-a-superior.svg`, `cam-a-inferior.svg`, `cam-a-medial.svg`, `cam-a-limbic.svg` | `8` | SVG `24×24 px`, siluet proyeksi ortografik otak sesuai arah kamera `BRAIN_CAMERA_PRESETS` (panah pandang + potongan medial/limbik). | `public/assets/icons/camera-presets/` | [StudioABrain.tsx](src/studios/StudioABrain.tsx) & [StudioViewport.tsx](src/studios/common/StudioViewport.tsx) | 1-to-1 dengan `BRAIN_CAMERA_PRESETS`. |
| `W2-13.02` | `cam-b-overview.svg`, `cam-b-soma.svg`, `cam-b-dendrite.svg`, `cam-b-axon.svg` | `4` | SVG `24×24 px`, glif sorotan fokus seluruh sel, soma+AIS, apical tuft, dan akson bermielin. | `public/assets/icons/camera-presets/` | [StudioBCellular.tsx](src/studios/StudioBCellular.tsx) | 1-to-1 dengan `CELLULAR_PRESETS`. |
| `W2-13.03` | `cam-c-cleft.svg`, `cam-c-presyn.svg`, `cam-c-postsyn.svg`, `cam-c-channel.svg` | `4` | SVG `24×24 px`, glif celah sinaptik, active zone prasinaptik, PSD/reseptor pascasinaptik, dan potongan kanal. | `public/assets/icons/camera-presets/` | [StudioCSynaptic.tsx](src/studios/StudioCSynaptic.tsx) | 1-to-1 dengan `SYNAPSE_PRESETS`. |
| `W2-13.04` | `cam-d-iso.svg`, `cam-d-top.svg`, `cam-d-front.svg` | `3` | SVG `24×24 px`, glif sudut 3D Orbit isometrik, proyeksi Dorsal (atas), dan proyeksi Coronal (depan). | `public/assets/icons/camera-presets/` | [StudioDNetwork.tsx](src/studios/StudioDNetwork.tsx) | 1-to-1 dengan `NETWORK_PRESETS`. |
| `W2-13.05` | `layer-cortex.svg`, `layer-limbic.svg`, `layer-subcortical.svg`, `layer-hindbrain.svg`, `layer-tracts.svg` | `5` | SVG `20×20 px`, ikon toggle untuk 5 lapisan anatomis `LAYERS` pada kontrol kiri Studio A. | `public/assets/icons/studio-layers/` | [StudioABrain.tsx](src/studios/StudioABrain.tsx) (panel Layer Toggles) | 1-to-1 dengan `LAYERS` (`cortex`, `limbic`, `subcortical`, `hindbrain`, `tracts`). |
| `W2-13.06` | `cursor-orbit.svg`, `cursor-pan.svg`, `cursor-slice-plane.svg`, `cursor-caliper-measure.svg`, `cursor-inspect-reticle.svg`, `cursor-lesion-crosshair.svg`, `cursor-pipette-clamp.svg`, `cursor-zoom-scale.svg` | `8` | SVG `32×32 px` dengan outline kontras ganda (putih + gelap) dan titik hotspot terstandar (`16 16` / `4 4`) agar jelas di atas kanvas 3D gelap maupun terang. | `public/assets/cursors/` | [global.css](src/styles/global.css), [StudioViewport.tsx](src/studios/common/StudioViewport.tsx), Studio A–D (`lesion` di Studio D, `slice` di Studio A, `caliper` di [MULTI_SCALE_NAVIGATION.md](docs/09-visualization/MULTI_SCALE_NAVIGATION.md)) | Dipakai via CSS `cursor: url(...) x y, crosshair;`. |
| `W2-13.07` | `scalebar-mm.svg`, `scalebar-um.svg`, `scalebar-nm.svg`, `orientation-cube-ras.svg`, `caliper-pin-marker.svg`, `pin-multi-select-badge.svg`, `webgl-context-lost-banner.svg`, `chart-view-switcher-strip.svg` | `8` | SVG overlay HUD: mistar skala metrik (`10 mm`, `50 µm`, `20 nm`), kubus orientasi RAS (`R/L/A/P/S/I`), penanda kaliper & multi-pin (hingga 5 entitas), banner pemulihan `webglcontextlost`, dan strip 5 ikon view grafik (`traces`/`phase`/`curve`/`raster`/`matrix`). | `public/assets/hud/` | [StudioViewport.tsx](src/studios/common/StudioViewport.tsx), [ModelOutputViews.tsx](src/components/charts/ModelOutputViews.tsx), [3D_ENGINE_SPECIFICATION.md](docs/09-visualization/3D_ENGINE_SPECIFICATION.md), [MULTI_SCALE_NAVIGATION.md](docs/09-visualization/MULTI_SCALE_NAVIGATION.md) | Memperkaya ergonomi workstation ilmiah & pemulihan error WebGL. |

### W2-14. Kartu Tahap Digital Twin (`13`), Perbandingan (`3`), Tier (`5`) & User Journey/Persona (`10`) (`31` file SVG)

Wave 1 hanya memiliki 3 diagram ringkas tingkat tinggi untuk Digital Twin. Wave 2 memecah seluruh **13 tahap lintas skala** pada [excitability.ts](src/kernels/twin/excitability.ts) (`5` tahap), [oscillations.ts](src/kernels/twin/oscillations.ts) (`4` tahap), dan [plasticity.ts](src/kernels/twin/plasticity.ts) (`4` tahap), plus visual perbandingan `Baseline vs Intervention` dan 5 persona/perjalanan pengguna dari [USER_JOURNEYS.md](docs/01-product/USER_JOURNEYS.md).

| Kode | Nama File | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti | Catatan Integrasi |
|---|---|---:|---|---|---|---|
| `W2-14.01` | `exp040-s1-cellular-excitability.svg` .. `exp040-s5-functional-context.svg` (5 tahap), `exp041-s1-connectome-68-scaffold.svg` .. `exp041-s4-systems-oscillation-context.svg` (4 tahap), `exp042-s1-stdp-rule.svg` .. `exp042-s4-functional-context.svg` (4 tahap) | `13` | SVG `360×180 px`, diagram kartu per stage berisi badge Tier, tipe coupling (`MECHANISTIC`/`CONCEPTUAL`), tensor input $\to$ output, dan mini-plot keluaran (f–I curve, spike raster, LFP PSD, matriks W 68×68, Kuramoto $R(t)$, PLV, bobot STDP 4×4, sequence recall). | `public/assets/illustrations/digital-twin/stages/` | `MOD-08` ([DigitalTwinPage.tsx](src/modules/m08-comp-lab/DigitalTwinPage.tsx) grid kartu stage) | 1-to-1 dengan `twin.stages` di `src/kernels/twin/*.ts`. |
| `W2-14.02` | `exp-040-baseline-vs-intervention.svg`, `exp-041-baseline-vs-intervention.svg`, `exp-042-baseline-vs-intervention.svg` | `3` | SVG `820×300 px`, perbandingan berdampingan kondisi *Baseline* vs *Intervention* (eksitabilitas $\to$ sinkroni gamma; penundaan aksonal $\to$ pergeseran PLV; gangguan STDP $\to$ penurunan recall pola). | `public/assets/illustrations/digital-twin/comparisons/` | `MOD-08` ([DigitalTwinPage.tsx](src/modules/m08-comp-lab/DigitalTwinPage.tsx) toggle `viewCondition`), [DIGITAL_TWIN_ARCHITECTURE.md](docs/02-scientific-foundation/DIGITAL_TWIN_ARCHITECTURE.md) | Memudahkan pengguna memahami efek intervensi sebelum & sesudah eksekusi. |
| `W2-14.03` | `tier-1-anatomical-scaffold.svg`, `tier-2-cellular-synaptic.svg`, `tier-3-microcircuit-snn.svg`, `tier-4-whole-brain-oscillator.svg`, `tier-5-signal-analytics.svg` | `5` | SVG `180×36 px`, badge penanda 5 tingkat abstraksi Digital Twin CORTEXIA. | `public/assets/badges/twin-tiers/` | `MOD-08` ([DigitalTwinPage.tsx](src/modules/m08-comp-lab/DigitalTwinPage.tsx)), `MOD-01` | Warna konsisten dengan aksen skala L1–L9. |
| `W2-14.04` | `persona-student-undergrad.svg`, `persona-self-learner.svg`, `persona-comp-neuroscientist.svg`, `persona-eeg-biomedical.svg`, `persona-course-instructor.svg` | `5` | SVG `120×120 px`, avatar simbolik geometris bergaya sains (bukan foto stok) untuk 5 persona pengguna resmi CORTEXIA. | `public/assets/illustrations/journeys/` | [LandingPage.tsx](src/modules/m00-landing/LandingPage.tsx) (bagian *Who It's For*), [USER_JOURNEYS.md](docs/01-product/USER_JOURNEYS.md) | Selaras 1-to-1 dengan 5 persona di `USER_JOURNEYS.md`. |
| `W2-14.05` | `journey-01-anatomy-to-hh.svg`, `journey-02-guided-self-study.svg`, `journey-03-sweep-and-twin-repro.svg`, `journey-04-eeg-import-to-wavelet.svg`, `journey-05-classroom-lab-pack.svg` | `5` | SVG `920×260 px`, diagram storyboard 4–5 langkah end-to-end menelusuri modul & fitur CORTEXIA bagi tiap persona. | `public/assets/illustrations/journeys/` | [ObservatoryPage.tsx](src/modules/m01-observatory/ObservatoryPage.tsx) (rekomendasi jalur belajar), [USER_JOURNEYS.md](docs/01-product/USER_JOURNEYS.md) | Memandu onboarding pengguna baru sesuai peran akademiknya. |

### W2-15. Diagram 5 Workspace Analitik (`5`) + HDRI Terang (`1`) & LUT Siklik/Perseptual (`3`) (`9` file)

Melengkapi 5 sub-workspace di [AnalyticsPage.tsx](src/modules/m11-analytics/AnalyticsPage.tsx) (`signals`, `spikes`, `networks`, `stats`, `import`) serta menambah peta warna siklik **`twilight`** yang mutlak dibutuhkan untuk visualisasi fase osilator Kuramoto ($\theta \in [-\pi, \pi]$) tanpa artefak diskontinuitas warna.

| Kode | Nama File | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti | Catatan Integrasi |
|---|---|---:|---|---|---|---|
| `W2-15.01` | `ws-signals-pipeline.svg`, `ws-spikes-pipeline.svg`, `ws-networks-pipeline.svg`, `ws-stats-pipeline.svg`, `ws-import-schema-map.svg` | `5` | SVG `960×180 px`, diagram alur kerja per workspace: (1) Detrend $\to$ Bandpass `filtfilt` $\to$ Welch PSD / Morlet / Hilbert; (2) Spike Raster $\to$ ISI/CV $\to$ CCG/STA/PSTH; (3) Adjacency $\to$ Louvain/Betweenness/Rich-Club/Null-Graph; (4) Bootstrap CI / Permutation / FDR-BH; (5) Validasi CSV/BIDS (`<= 50 MB`, sanitasi formula, pemetaan kolom). | `public/assets/illustrations/analytics-workspaces/` | `MOD-11` ([AnalyticsPage.tsx](src/modules/m11-analytics/AnalyticsPage.tsx) header tiap rute `/analytics/signals`, `/analytics/spikes`, `/analytics/networks`, `/analytics/stats`, `/analytics/import`) | Menjelaskan langkah pemrosesan worker sebelum pengguna menekan tombol komputasi. |
| `W2-15.02` | `cortexia-clinical-bright.hdr` | `1` | Radiance RGBE `.hdr` (`512×256` equirectangular, `< 200 KB`), pencahayaan studio difus netral terang untuk mode ekspor tangkapan layar 3D berlatar putih / publikasi jurnal. | `public/assets/textures/hdri/` | [StudioViewport.tsx](src/studios/common/StudioViewport.tsx) (opsi *Export Figure — Light Background*) | Melengkapi 2 HDRI gelap Wave 1 tanpa menggantikannya. |
| `W2-15.03` | `lut-twilight-cyclic-phase-256x16.png`, `lut-inferno-256x16.png`, `lut-magma-256x16.png` | `3` | PNG 24-bit `256×16 px` linear, perceptually uniform; `twilight` bersifat **siklik sempurna** ($\text{RGB}(0) = \text{RGB}(255)$) khusus fase Kuramoto $\theta_i(t) \in [-\pi, \pi]$. | `public/assets/textures/luts/` | [HeatmapCanvas.tsx](src/components/charts/HeatmapCanvas.tsx), [StudioDNetwork.tsx](src/studios/StudioDNetwork.tsx) (`MODEL-027` & `EXP-041`), [palette.ts](src/components/charts/palette.ts) | Menghilangkan lompatan warna artifisial di batas $\pm\pi$. |

### W2-16. Paket Publikasi Tema Terang / Siap Cetak (`16`) & Pelat Verifikasi Aksesibilitas/Design System (`8`) (`24` file)

Seluruh aset Wave 1 dirancang untuk layar workstation gelap (`#0A0E17`). Peneliti dan dosen membutuhkan versi **latar putih kontras tinggi** untuk disertakan ke dalam manuskrip jurnal, tesis, atau cetakan handout kelas, ditambah pelat audit buta warna dan specimen Design System.

| Kode | Nama File | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti | Catatan Integrasi |
|---|---|---:|---|---|---|---|
| `W2-16.01` | `wordmark-print-light.svg`, `logomark-print-light.svg`, `watermark-figure-export.svg`, `lab-report-header-a4.svg`, `lab-report-footer-citation.svg`, `certificate-experiment-repro.svg` | `6` | SVG tinta gelap `#0F172A` pada latar transparan/putih `#FFFFFF`; kop laporan A4, footer sitasi otomatis DOI/seed/solver, dan sertifikat ringkasan reprodusibilitas eksperimen. | `public/assets/print-light/` | `MOD-12` ([ResearchPage.tsx](src/modules/m12-knowledge-library/ResearchPage.tsx) ekspor laporan cetak), `MOD-08` & `MOD-11` (watermark ekspor gambar PNG/SVG) | Ideal untuk fitur *Print / Save as PDF* (`@media print`). |
| `W2-16.02` | `plate-mni-triplanar-print.svg`, `plate-cortical-lobes-print.svg`, `plate-neuron-compartments-print.svg`, `plate-chemical-synapse-print.svg`, `plate-hh-rc-circuit-print.svg`, `plate-multi-scale-l1-l9-print.svg`, `plate-digital-twin-5tier-print.svg`, `plate-signal-pipeline-print.svg` | `8` | SVG vektor bersih siap cetak 300 DPI (`1200×800 px`, garis hitam/abu gelap, aksen Okabe–Ito ramah cetak hitam-putih maupun warna). | `public/assets/print-light/` | Ekspor figur akademik, lampiran handout `MOD-01`–`MOD-11`, dan materi kuliah | Memenuhi standar publikasi jurnal (SfN/Nature/eLife-style clean linework). |
| `W2-16.03` | `lut-viridis-whitebg-256x16.png`, `lut-diverging-blue-orange-whitebg-256x16.png` | `2` | PNG `256×16 px`, versi peta warna dengan pusat netral terang `#F8FAFC` agar heatmap bertanda (korelasi $-1..+1$) terbaca sempurna di kertas putih. | `public/assets/print-light/` | [HeatmapCanvas.tsx](src/components/charts/HeatmapCanvas.tsx) (mode ekspor publikasi) | Berbeda dengan `DIVERGING_LUT` layar gelap yang berpusat `#141C2E`. |
| `W2-16.04` | `a11y-okabe-ito-deuteranopia-check.svg`, `a11y-okabe-ito-protanopia-check.svg`, `a11y-okabe-ito-tritanopia-check.svg`, `a11y-okabe-ito-achromatopsia-check.svg`, `a11y-viridis-cvd-simulation.png`, `a11y-wcag-contrast-matrix.png` | `6` | Pelat simulasi matriks Viénot/Brettel untuk 4 tipe defisiensi penglihatan warna (CVD) + matriks rasio kontras WCAG 2.1 AA seluruh pasangan foreground/background token CORTEXIA. | `public/assets/print-light/` | [ACCESSIBILITY.md](docs/13-ui-ux/ACCESSIBILITY.md), audit QA aksesibilitas | Bukti visual objektif kepatuhan aksesibilitas warna. |
| `W2-16.05` | `design-system-color-tokens-specimen.svg`, `design-system-typography-scale-specimen.svg` | `2` | SVG `1200×720 px`, lembar spesimen seluruh variabel CSS di [tokens.css](src/styles/tokens.css) serta hierarki tipografi `Inter` & `JetBrains Mono` (`tabular-nums`). | `public/assets/print-light/` | [DESIGN_SYSTEM.md](docs/13-ui-ux/DESIGN_SYSTEM.md) | Panduan visual satu halaman bagi desainer & kontributor frontend. |

### W2-17. Fixture Data Reprodusibilitas: `42` Config Eksperimen JSON, `10` BIDS, `4` Benchmark CSV & `6` Notebook (`62` file)

Memperkaya `public/assets/samples/` (Wave 1 berisi 20 file sampel umum) dengan konfigurasi eksekusi 1-klik untuk **seluruh 42 eksperimen resmi**, paket **BIDS EEG standar ([DATA_PROVENANCE_AND_LICENSES.md](docs/11-data-and-research/DATA_PROVENANCE_AND_LICENSES.md) §3.2)**, data titik kurva literatur klasik untuk overlay validasi, serta 6 template Research Notebook siap impor.

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti | Catatan Integrasi |
|---|---|---:|---|---|---|---|
| `W2-17.01` | `exp-001.cortexia-exp.json` – `exp-042.cortexia-exp.json` | `42` | JSON tervalidasi skema (`schemaVersion: 1.0.0`), berisi `experimentId`, `modelId`, `solverId`, `dtMs`, `durationMs`, `randomSeed`, vektor parameter, stimulus, dan `validationCaseId` persis sesuai [experiments.json](registries/experiments/experiments.json). | `public/assets/samples/experiments/` | `MOD-08` ([ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx) & [DigitalTwinPage.tsx](src/modules/m08-comp-lab/DigitalTwinPage.tsx)), `MOD-12` ([ResearchPage.tsx](src/modules/m12-knowledge-library/ResearchPage.tsx) tombol *Import Bundle*) | Daftar lengkap 42 eksperimen ada pada **Lampiran G**. |
| `W2-17.02` | `sub-01_task-rest_eeg.json`, `sub-01_task-rest_channels.tsv`, `sub-01_task-rest_events.tsv`, `sub-01_electrodes.tsv`, `sub-01_coordsystem.json`, `sub-02_task-oddball_eeg.json`, `sub-02_task-oddball_channels.tsv`, `sub-02_task-oddball_events.tsv`, `dataset_description.json`, `participants.tsv` | `10` | Paket sidecar BIDS-EEG v1.9 sintetis (`SYNTHETIC_BENCHMARK`, `CC0-1.0`), `SamplingFrequency: 256 Hz`, sistem 10–20 (`19` kanal EEG + `1` EOG), tabel event resting eyes-closed/open & oddball P300. | `public/assets/samples/bids/` | `MOD-11` ([AnalyticsPage.tsx](src/modules/m11-analytics/AnalyticsPage.tsx) workspace `import` & `signals`), `MOD-12` (`/knowledge/datasets`), [DATA_PROVENANCE_AND_LICENSES.md](docs/11-data-and-research/DATA_PROVENANCE_AND_LICENSES.md) | Memungkinkan pengujian langsung parser BIDS & demo kelas tanpa data klinis sensitif. |
| `W2-17.03` | `hh-1952-ap-reference-trace.csv`, `bi-poo-1998-stdp-curve.csv`, `dk68-tract-length-mm.csv`, `dk68-empirical-prior-sc.csv` | `4` | CSV numerik murni dengan header ber-unit: bentuk potensial aksi HH 6.3 °C referensi, titik kurva STDP eksponensial Bi & Poo (1998), matriks panjang traktus mm 68×68, serta prior konektivitas struktural DK68 sintetis terkalibrasi jarak. | `public/assets/samples/benchmarks/` | `MOD-08` (overlay perbandingan kurva simulasi vs referensi), `MOD-11` (`networks` & `signals`), `MOD-06` (`MODEL-028`) | Setiap file diawali komentar provenance & unit fisik yang jelas. |
| `W2-17.04` | `nb-01-hodgkin-huxley-pharmacology.json`, `nb-02-izhikevich-firing-zoo.json`, `nb-03-stdp-learning-window.json`, `nb-04-brunel-ei-phase-diagram.json`, `nb-05-eeg-spectral-wavelet-lab.json`, `nb-06-digital-twin-ablation-study.json` | `6` | JSON bundel notebook siap impor ke `useResearchStore` berisi hipotesis terstruktur, daftar langkah eksperimen, parameter target, tabel pengamatan kosong, dan pertanyaan diskusi. | `public/assets/samples/notebooks/` | `MOD-12` ([ResearchPage.tsx](src/modules/m12-knowledge-library/ResearchPage.tsx) tab `notebook` & tombol *Import Bundle*) | Sangat membantu dosen & mahasiswa memulai praktikum terstruktur. |

### W2-18. Lembar Kerja Praktikum Cetak (`11` topik × `2` format = `22` file SVG + PDF)

Dirancang khusus untuk **Persona 1 (Mahasiswa S1/S2)** dan **Persona 5 (Dosen Pengampu)** pada [USER_JOURNEYS.md](docs/01-product/USER_JOURNEYS.md), memetakan 1-to-1 seluruh **8 langkah `GUIDED_PATH`** di [learningPath.ts](src/data/learningPath.ts) ditambah **3 proyek praktikum Digital Twin (`EXP-040`–`EXP-042`)**.

| Kode | Nama File (`.svg` + `.pdf`) | Jumlah | Topik Praktikum & Isi Lembar Kerja (A4 Print-Ready) | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W2-18.01` | `ws-01-observatory-scales.{svg,pdf}` | `2` | Guided Path #1 — Orientasi 9 Skala Spasial–Temporal (L1–L9) & Navigasi Modul. | `public/assets/worksheets/` | `MOD-01` (`/explore/observatory`) |
| `W2-18.02` | `ws-02-neuroanatomy-mni-orientation.{svg,pdf}` | `2` | Guided Path #2 — Eksplorasi Lobus, Struktur Limbik & Pembacaan Koordinat MNI di Studio A. | `public/assets/worksheets/` | `MOD-02` (`/explore/anatomy`) |
| `W2-18.03` | `ws-03-cellular-morphology-swc.{svg,pdf}` | `2` | Guided Path #3 — Kompartemen Neuron, Glia, Konduksi Saltatori & Inspeksi File `.swc` di Studio B. | `public/assets/worksheets/` | `MOD-03` (`/explore/cellular`) |
| `W2-18.04` | `ws-04-hodgkin-huxley-threshold-ttx.{svg,pdf}` | `2` | Guided Path #4 — Lab Utama `MODEL-001` Hodgkin–Huxley: Rheobase, Periode Refrakter, Blokade TTX/TEA & Efek Suhu $Q_{10}$. | `public/assets/worksheets/` | `MOD-08` (`/lab/MODEL-001`) |
| `W2-18.05` | `ws-05-synaptic-transmission-stdp.{svg,pdf}` | `2` | Guided Path #5 — 6 Tahap Sinapsis Kimia Studio C, Blokade $Mg^{2+}$ NMDAR (`MODEL-014`) & Jendela STDP (`MODEL-024`). | `public/assets/worksheets/` | `MOD-05` (`/explore/synapses`) |
| `W2-18.06` | `ws-06-digital-twin-microcircuit.{svg,pdf}` | `2` | Guided Path #6 — Merangkai Sel $\to$ Sinapsis $\to$ Jaringan E/I pada Digital Twin `EXP-040`. | `public/assets/worksheets/` | `MOD-08` (`/lab/digital-twin/EXP-040`) |
| `W2-18.07` | `ws-07-signal-spectral-spike-analytics.{svg,pdf}` | `2` | Guided Path #7 — Analisis Sinyal: Filter Bandpass, Welch PSD, Spektrogram Morlet, ISI/CV & Metrik Graf. | `public/assets/worksheets/` | `MOD-11` (`/analytics/signals`) |
| `W2-18.08` | `ws-08-knowledge-graph-reproducibility.{svg,pdf}` | `2` | Guided Path #8 — Penelusuran Knowledge Graph, Verifikasi `VAL-*` & Reproduksi Bundel `.cortexia.json`. | `public/assets/worksheets/` | `MOD-12` (`/knowledge`, `/research`) |
| `W2-18.09` | `ws-dt-01-exp040-excitability-synchrony.{svg,pdf}` | `2` | Capstone Digital Twin #1 (`EXP-040`) — Eksitabilitas AdEx $\to$ Sinkroni Osilasi Mikrosirkuit E/I. | `public/assets/worksheets/` | `MOD-08` (`/lab/digital-twin/EXP-040`) |
| `W2-18.10` | `ws-dt-02-exp041-connectome-plv-delays.{svg,pdf}` | `2` | Capstone Digital Twin #2 (`EXP-041`) — Konektom 68-Region, Penundaan Aksonal & Phase-Locking Value (PLV). | `public/assets/worksheets/` | `MOD-08` (`/lab/digital-twin/EXP-041`) |
| `W2-18.11` | `ws-dt-03-exp042-stdp-sequence-recall.{svg,pdf}` | `2` | Capstone Digital Twin #3 (`EXP-042`) — Pelatihan STDP Terarah & Pengujian Pattern Completion. | `public/assets/worksheets/` | `MOD-08` (`/lab/digital-twin/EXP-042`) |

### W2-19. Audio Sonifikasi Elektrofisiologi Lanjutan (`9`) & Micro-SFX UI (`3`) (`12` × `2` = `24` file `.ogg` + `.mp3`)

Dalam praktikum elektrofisiologi nyata, peneliti mendengarkan monitor audio *patch-clamp* / ekstraseluler untuk mengenali perbedaan pola *regular spiking*, *bursting*, *fast-spiking*, dan sinkroni populasi, serta ritme 5 pita osilasi EEG. Semua aset audio bersifat **opsional & mute secara default** (`ACCESSIBILITY.md`) dan disediakan dalam pasangan `OGG (Opus)` + `MP3 (LAME)` berdurasi pendek (`0.2–4.0 s`, `< 45 KB`/file).

| Kode | Nama File (`.ogg` + `.mp3`) | Jumlah | Spesifikasi Akustik & Ilmiah | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W2-19.01` | `eeg-band-delta-2hz.{ogg,mp3}`, `eeg-band-theta-6hz.{ogg,mp3}`, `eeg-band-alpha-10hz.{ogg,mp3}`, `eeg-band-beta-20hz.{ogg,mp3}`, `eeg-band-gamma-40hz.{ogg,mp3}` | `10` | Durasi `3.0 s` seamless loop, nada pembawa sinus murni lembut dimodulasi amplitudo (AM) persis pada frekuensi tengah pita (`2 Hz`, `6 Hz`, `10 Hz`, `20 Hz`, `40 Hz`), normalisasi `-18 LUFS`. | `public/assets/audio/sonification/` | `MOD-07` ([NeurophysiologyPage.tsx](src/modules/m07-neurophysiology/NeurophysiologyPage.tsx) kartu 5 pita osilasi), `MOD-11` (`signals`) |
| `W2-19.02` | `firing-tonic-regular-rs.{ogg,mp3}`, `firing-intrinsic-bursting-ib.{ogg,mp3}`, `firing-fast-spiking-pv.{ogg,mp3}`, `firing-brunel-ai-vs-sr.{ogg,mp3}` | `8` | Durasi `3.0–4.0 s`, sintesis pulsa klik ekstraseluler autentik (`0.8 ms` biphasic transient) merepresentasikan RS (~12 Hz teratur), IB (paket 4-spike periodik), PV+ FS (~85 Hz cepat), serta transisi Brunel AI (desis Poisson acak) $\to$ SR (denyut sinkron ritmis). | `public/assets/audio/sonification/` | `MOD-08` ([ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx) `MODEL-008`/`009`/`021`), `MOD-11` (`spikes`) |
| `W2-19.03` | `ui-entity-select-tick.{ogg,mp3}`, `ui-clip-plane-detent.{ogg,mp3}`, `ui-validation-pass-chime.{ogg,mp3}` | `6` | Durasi `0.08–0.45 s`, mikro-umpan balik akustik halus untuk pemilihan objek 3D, pergeseran bidang potong anatomis, dan keberhasilan verifikasi `VAL-*` (`-20 LUFS`, mute default). | `public/assets/audio/sonification/` | [StudioViewport.tsx](src/studios/common/StudioViewport.tsx), `MOD-08` Panel 5 |

### W2-20. Diagram Arsitektur DevOps/Engine (`7`), Kit Presentasi/Poster (`5`), Shield (`6`) & QR Deep-Link (`7`) (`25` file)

Melengkapi 6 diagram arsitektur inti Wave 1 dengan 7 diagram teknis mendalam dari `docs/09`, `docs/12`, `docs/15`, ditambah aset presentasi konferensi/kuliah, status shield README, dan kartu QR yang langsung mengarah ke modul live `https://orls967.github.io/Cortexia/`.

| Kode | Nama File | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W2-20.01` | `arch-cicd-6job-pipeline.svg`, `arch-ghpages-dual-defense-spa.svg`, `arch-registry-build-pipeline.svg`, `arch-multiscale-navigation-fsm.svg`, `arch-worker-zerocopy-protocol.svg`, `arch-webgl-lod-bvh-pipeline.svg`, `arch-analytics-5workspace-pipeline.svg` | `7` | SVG `1200×640 px`, diagram teknis terperinci untuk 6-job GitHub Actions (`CI_CD_AND_RELEASE_PROCESS.md`), routing dual-defense `404.html` (`GITHUB_PAGES_DEPLOYMENT.md`), kompilasi 22 skema/17 registry (`build-data.mjs`), FSM navigasi 7-node lintas skala (`MULTI_SCALE_NAVIGATION.md`), protokol zero-copy `Transferable` Web Worker (`SIMULATION_AND_WORKER_ARCHITECTURE.md`), pipeline LOD+BVH+Stencil (`3D_ENGINE_SPECIFICATION.md`), dan arsitektur 5 workspace `MOD-11`. | `public/assets/docs-media/architecture-ext/` | [CI_CD_AND_RELEASE_PROCESS.md](docs/15-deployment/CI_CD_AND_RELEASE_PROCESS.md), [GITHUB_PAGES_DEPLOYMENT.md](docs/15-deployment/GITHUB_PAGES_DEPLOYMENT.md), [DATA_ARCHITECTURE.md](docs/11-data-and-research/DATA_ARCHITECTURE.md), [MULTI_SCALE_NAVIGATION.md](docs/09-visualization/MULTI_SCALE_NAVIGATION.md), [SIMULATION_AND_WORKER_ARCHITECTURE.md](docs/12-software-architecture/SIMULATION_AND_WORKER_ARCHITECTURE.md), [3D_ENGINE_SPECIFICATION.md](docs/09-visualization/3D_ENGINE_SPECIFICATION.md) |
| `W2-20.02` | `slide-template-16x9-dark.svg`, `slide-template-16x9-light.svg`, `poster-template-a0-neuroscience.svg`, `readme-hero-banner-v2-ultrawide.png`, `press-kit-preview-collage.png` | `5` | Master slide presentasi kuliah/seminar `1920×1080` (dark & light), templat poster konferensi SfN/CNS `A0` (`1189×841` rasio SVG), banner README ultrawide `2400×800 px`, serta kolase 4 Studio + Lab + Analitik `1920×1080 px`. | `public/assets/presentation/` | [README.md](README.md), kit dokumentasi & materi pengajaran dosen |
| `W2-20.03` | `shield-version-1-0-0.svg`, `shield-models-28-verified.svg`, `shield-validation-19-19-pass.svg`, `shield-uces-100pct-coverage.svg`, `shield-wcag-2-1-aa.svg`, `shield-gh-pages-live.svg` | `6` | SVG flat-badge `height: 22 px` self-hosted (tidak bergantung layanan pihak ketiga `shields.io`) bergaya palet CORTEXIA. | `public/assets/badges/shields/` | [README.md](README.md), [COMPLETION_REPORT.md](docs/16-project-management/COMPLETION_REPORT.md), [LandingPage.tsx](src/modules/m00-landing/LandingPage.tsx) |
| `W2-20.04` | `qr-cortexia-home.svg`, `qr-studio-a-anatomy.svg`, `qr-studio-b-cellular.svg`, `qr-studio-c-synaptic.svg`, `qr-lab-hodgkin-huxley.svg`, `qr-digital-twin-exp040.svg`, `qr-analytics-signals.svg` | `7` | SVG `320×380 px` kartu QR valid (Error Correction Level M) berbingkai label rute yang memindai langsung ke URL produksi `https://orls967.github.io/Cortexia/...`. | `public/assets/qr/` | Lembar kerja cetak (`W2-18`), slide kuliah & poster konferensi (`W2-20.02`), [README.md](README.md) |

---

## 5. Matriks Pemasangan Cepat Berdasarkan Modul, Studio & Route

Gunakan tabel ini sebagai panduan cepat saat tim pengembang melakukan integrasi aset Wave 2 di masa mendatang:

| Modul / Area | Route Utama | File Sumber Target | Kategori Aset Wave 2 yang Dipasang |
|---|---|---|---|
| `MOD-00` Landing | `/` | [LandingPage.tsx](src/modules/m00-landing/LandingPage.tsx) | `W2-14.04` (5 persona), `W2-20.03` (status shields), `W2-20.04` (QR) |
| `MOD-01` Observatory | `/explore/observatory` | [ObservatoryPage.tsx](src/modules/m01-observatory/ObservatoryPage.tsx) | `W2-11.02` (linimasa 1952–2022), `W2-14.03` (tier), `W2-14.05` (5 user journey), `W2-18.01` (worksheet #1) |
| `MOD-02` Neuroanatomy & Studio A | `/explore/anatomy`, `/explore/anatomy/:entityId` | [NeuroanatomyPage.tsx](src/modules/m02-neuroanatomy/NeuroanatomyPage.tsx), [StudioABrain.tsx](src/studios/StudioABrain.tsx) | `W2-06.01` (115 GLB `ANAT-*`), `W2-08.01/04/05/06/13/14` (GLSL Studio A), `W2-09` (127 mini-atlas), `W2-13.01/05/06/07` (8 kamera, 5 layer, kursor slice/caliper, scalebar `mm`), `W2-18.02` (worksheet #2) |
| `MOD-03` Cellular & Studio B | `/explore/cellular`, `/explore/cellular/:entityId` | [CellularPage.tsx](src/modules/m03-cellular/CellularPage.tsx), [StudioBCellular.tsx](src/studios/StudioBCellular.tsx) | `W2-06.02` (30 GLB `CELL-*`), `W2-07.04/05` (spine LTP, mikroglia, mielin), `W2-08.02/03/13/14` (GLSL voltage & saltatory), `W2-13.02/06/07` (4 kamera, scalebar `µm`), `W2-18.03` (worksheet #3) |
| `MOD-04` Molecular | `/explore/molecular`, `/explore/molecular/:entityId` | [MolecularPage.tsx](src/modules/m04-molecular/MolecularPage.tsx) | `W2-05.04` (Nernst/GHK ion gradients), `W2-07.02/03` (kanal & reseptor multi-state), `W2-10` (51 kartu topologi 2D `MOL-*`) |
| `MOD-05` Synaptic & Studio C | `/explore/synapses`, `/explore/synapses/:entityId` | [SynapticPage.tsx](src/modules/m05-synaptic/SynapticPage.tsx), [StudioCSynaptic.tsx](src/studios/StudioCSynaptic.tsx) | `W2-07.01/02/03/04` (6 tahap sinapsis, NMDAR $Mg^{2+}$, spine), `W2-08.07/08/09` (GLSL Ca²⁺/difusi/gating), `W2-10.02/04`, `W2-13.03/07` (4 kamera, scalebar `nm`), `W2-18.05` (worksheet #5) |
| `MOD-06` Connectomics & Studio D | `/explore/circuits`, `/explore/circuits/:entityId` | [ConnectomicsPage.tsx](src/modules/m06-connectomics/ConnectomicsPage.tsx), [StudioDNetwork.tsx](src/studios/StudioDNetwork.tsx) | `W2-03.06/08` (preset SNN/connectome), `W2-05.05` (small-world), `W2-08.10/11/12` (GLSL node/edge/lesion), `W2-13.04/06` (3 kamera, kursor lesion), `W2-15.03` (`twilight` cyclic LUT), `W2-17.03` (DK68 matrices) |
| `MOD-07` Neurophysiology | `/explore/physiology`, `/explore/physiology/:entityId` | [NeurophysiologyPage.tsx](src/modules/m07-neurophysiology/NeurophysiologyPage.tsx) | `W2-03.01/02`, `W2-05.02/04`, `W2-19.01/02` (sonifikasi 5 pita EEG & pola firing) |
| `MOD-08` Comp Lab & Digital Twin | `/lab/:modelId`, `/lab/digital-twin/:experimentId` | [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx), [DigitalTwinPage.tsx](src/modules/m08-comp-lab/DigitalTwinPage.tsx) | `W2-01` (108 rumus), `W2-02` (84 parameter), `W2-03` (106 preset), `W2-04` (19 plot `VAL-*` + 6 segel), `W2-05` (8 solver + 14 dinamika), `W2-11.05` (coupling badges), `W2-13.07` (chart switcher), `W2-14.01/02/03` (13 stage + 3 before/after + 5 tier), `W2-16` (ekspor terang), `W2-17.01/03` (42 EXP JSON + CSV), `W2-18.04/06/09–11`, `W2-19.02/03` |
| `MOD-09` & `MOD-10` Systems & Cognition | `/explore/systems/:systemId`, `/explore/cognition/:conceptId` | [SystemsPage.tsx](src/modules/m09-systems/SystemsPage.tsx), [CognitivePage.tsx](src/modules/m10-cognitive/CognitivePage.tsx) | `W2-03.05/07` (populasi, Wong–Wang, TD-RL), `W2-09` (mini-atlas struktur target), `W2-14.01/02` (konteks fungsional Digital Twin) |
| `MOD-11` Analytics | `/analytics/:workspace` (`signals`, `spikes`, `networks`, `stats`, `import`) | [AnalyticsPage.tsx](src/modules/m11-analytics/AnalyticsPage.tsx), [HeatmapCanvas.tsx](src/components/charts/HeatmapCanvas.tsx) | `W2-05.05` (Morlet/Nyquist/small-world), `W2-15.01` (5 header workspace), `W2-15.03` (LUT `twilight`/`inferno`/`magma`), `W2-16.02/03` (ekspor cetak), `W2-17.02/03` (10 BIDS + 4 benchmark CSV), `W2-18.07` (worksheet #7), `W2-19.01/02` |
| `MOD-12` Knowledge Library & Research | `/knowledge/*`, `/research/*` | [KnowledgePage.tsx](src/modules/m12-knowledge-library/KnowledgePage.tsx), [ResearchPage.tsx](src/modules/m12-knowledge-library/ResearchPage.tsx) | `W2-01` (108 EQ), `W2-02` (84 PARAM), `W2-04` (19 VAL + 6 seals), `W2-06` (145 GLB), `W2-09` (127 ANAT cards), `W2-10` (51 MOL cards), `W2-11` (82 REF + timeline + 14 badges), `W2-12` (11 rel + 20 node + 17 UCES), `W2-16.01` (print report), `W2-17.01/04` (42 EXP + 6 Notebooks), `W2-18.08` |
| Global Shell, Search & UCES | Semua Route | [AppShell.tsx](src/components/shell/AppShell.tsx), [CommandSearchModal.tsx](src/components/shell/CommandSearchModal.tsx), [UCESInspectorDrawer.tsx](src/components/uces/UCESInspectorDrawer.tsx), [UCESTooltipPortal.tsx](src/components/uces/UCESTooltipPortal.tsx), [ScientificParameterControl.tsx](src/components/ui/ScientificParameterControl.tsx) | `W2-01`, `W2-02`, `W2-06`, `W2-09`, `W2-10`, `W2-11.01/03/04`, `W2-12.02/03/04` (ikon kategori pencarian & 17 kelas UCES), `W2-13.06/07` |
| Dokumentasi, Pengajaran & Rilis | Repo / Docs / Classroom | [README.md](README.md), `docs/` | `W2-16.04/05` (pelat CVD/WCAG/Design System), `W2-18` (22 worksheet), `W2-20` (7 diagram arsitektur, 5 presentasi/poster, 6 shield, 7 QR) |

---

## 6. Prioritas Produksi Wave 2 & Checklist QA Sebelum Pemasangan

| Tahap | Fokus Kategori | Jumlah File | Nilai Utama |
|---|---|---:|---|
| **W2-P0 (Inti Simulator & UCES)** | `W2-01` (108 EQ), `W2-02` (84 PARAM), `W2-03` (106 Preset), `W2-04` (25 Validation), `W2-05` (22 Solver/Dinamika) | `345` | Mengubah `MOD-08` & `/knowledge/equations` + `/knowledge/validation` menjadi workstation visual lengkap. |
| **W2-P1 (Atlas, Molekul, KG & HUD)** | `W2-09` (127 ANAT cards), `W2-10` (51 MOL cards), `W2-12` (49 KG/UCES), `W2-13` (40 Kamera/Layer/Kursor/HUD), `W2-15` (9 Analitik/HDRI/LUT) | `276` | Menutup seluruh celah UCES 2D, pencarian semantik, kontrol 4 studio, dan LUT siklik fase Kuramoto. |
| **W2-P2 (3D Individual, Multi-State & GLSL)** | `W2-06` (145 GLB individual), `W2-07` (24 GLB multi-state), `W2-08` (28 file GLSL) | `197` | Peningkatan drastis kecepatan lazy-load 3D per entitas, animasi konformasi sinapsis/kanal, dan shader WebGL2 ilmiah. |
| **W2-P3 (Referensi, Digital Twin & Data Repro)** | `W2-11` (97 REF/Timeline/Badges), `W2-14` (31 Digital Twin & Journeys), `W2-17` (62 EXP/BIDS/Benchmark/Notebook) | `190` | Reprodusibilitas 1-klik untuk seluruh 42 eksperimen, standar BIDS EEG, serta narasi lintas skala Digital Twin. |
| **W2-P4 (Publikasi Cetak, Kelas, Audio & DevOps)** | `W2-16` (24 Print-Light/A11y), `W2-18` (22 Worksheets), `W2-19` (24 Sonifikasi/SFX), `W2-20` (25 Arch/Slide/Shield/QR) | `95` | Siap pakai untuk publikasi jurnal, pengajaran universitas, audit WCAG/CVD, dan presentasi rilis. |
| **TOTAL** | **W2-P0 s/d W2-P4** | **`1103`** | **100% terpetakan & bebas tabrakan dengan Wave 1 (`838` file).** |

### Checklist QA Wajib Saat Produksi Wave 2 Nanti

- [x] **Zero Collision Check:** Terverifikasi — seluruh `1.103` file Wave 2 tidak menimpa 1 pun dari `838` file Wave 1 (gabungan tepat `1.941` file, `43.61 MB`).
- [x] **XML & SVG Hygiene:** Terverifikasi — seluruh `799` SVG Wave 2 valid XML, memiliki `viewBox`, bebas `<script>` & tautan eksternal.
- [x] **glTF 2.0 & Mesh Naming:** Terverifikasi — seluruh `169` GLB Wave 2 valid glTF 2.0 (`max single-entity 60.4 KB`, `max multi-state 127.7 KB`) dan lolos `THREE.GLTFLoader`.
- [x] **GLSL Syntax Check:** Terverifikasi — seluruh `14` pasangan `.vert`/`.frag` (`28` file) lolos pemeriksaan struktur shader WebGL2.
- [x] **JSON / TSV / CSV Schema Integrity:** Terverifikasi — seluruh `52` JSON, `6` BIDS TSV, dan `4` benchmark CSV valid skema (termasuk puncak AP `> +25 mV` pada simulasi RK4 HH 1952).
- [x] **Audio & PDF Verification:** Terverifikasi — seluruh `24` audio (`.ogg` Opus & `.mp3` LAME) lolos `ffprobe`; seluruh `11` PDF A4 lolos validasi struktur PDF 1.4+.
- [x] **Zero Source Code Drift:** Terverifikasi via `git status --short` — `0` file ter-track (`src/`, `registries/`, `index.html`, `public/data/`, `scripts/`, `docs/`, `reports/`) yang berubah.

---

## 7. Lampiran Indeks Lengkap 1-to-1 (Zero-Omission Reference Indices)

Lampiran berikut mendaftarkan **setiap entitas, persamaan, parameter, preset, validasi, solver, referensi, eksperimen, dan relasi KG secara utuh tanpa disingkat** agar pembuatan dan pemasangan aset Wave 2 berjalan 100% deterministik.

### Lampiran A — Daftar Lengkap `108` Persamaan (`W2-01` -> `public/assets/cards/equations/`)

| ID | Nama Persamaan | Domain | Satuan (`LHS = RHS`) | Model Terkait | File Target (`W2-01`) |
|---|---|---|---|---|---|
| `EQ-001` | Nernst Equilibrium Potential | Thermodynamics | `mV` = `mV` | MODEL-001, MODEL-002 | `cards/equations/eq-001.svg` |
| `EQ-002` | Goldman-Hodgkin-Katz (GHK) Voltage Equation | Thermodynamics | `mV` = `mV` | MODEL-001 | `cards/equations/eq-002.svg` |
| `EQ-003` | GHK Constant-Field Ionic Current Equation | Thermodynamics | `uA/cm^2` = `uA/cm^2` | MODEL-001 | `cards/equations/eq-003.svg` |
| `EQ-004` | Capacitive Transmembrane Current | Membrane Biophysics | `uA/cm^2` = `uA/cm^2` | MODEL-001, MODEL-005 | `cards/equations/eq-004.svg` |
| `EQ-005` | Ohmic Chord-Conductance Ionic Current | Membrane Biophysics | `uA/cm^2` = `uA/cm^2` | MODEL-001, MODEL-002 | `cards/equations/eq-005.svg` |
| `EQ-006` | Passive Membrane Time Constant | Membrane Biophysics | `ms` = `ms` | MODEL-005, MODEL-010 | `cards/equations/eq-006.svg` |
| `EQ-007` | Passive Dendritic Electrotonic Space Constant | Dendritic Cable | `um` = `um` | MODEL-010 | `cards/equations/eq-007.svg` |
| `EQ-008` | One-Dimensional Passive Cable PDE | Dendritic Cable | `mV` = `mV` | MODEL-010 | `cards/equations/eq-008.svg` |
| `EQ-009` | Rall 3/2 Power Law for Equivalent Dendritic Cylinder | Dendritic Cable | `um^(3/2)` = `um^(3/2)` | MODEL-010 | `cards/equations/eq-009.svg` |
| `EQ-010` | Multi-Compartment Coupled Membrane ODE | Dendritic Cable | `pA` = `pA` | MODEL-010 | `cards/equations/eq-010.svg` |
| `EQ-011` | Hodgkin-Huxley Master Membrane Balance Equation | Hodgkin-Huxley | `uA/cm^2` = `uA/cm^2` | MODEL-001 | `cards/equations/eq-011.svg` |
| `EQ-012` | Hodgkin-Huxley Sodium Current | Hodgkin-Huxley | `uA/cm^2` = `uA/cm^2` | MODEL-001 | `cards/equations/eq-012.svg` |
| `EQ-013` | Hodgkin-Huxley Delayed-Rectifier Potassium Current | Hodgkin-Huxley | `uA/cm^2` = `uA/cm^2` | MODEL-001 | `cards/equations/eq-013.svg` |
| `EQ-014` | Hodgkin-Huxley Ohmic Leak Current | Hodgkin-Huxley | `uA/cm^2` = `uA/cm^2` | MODEL-001 | `cards/equations/eq-014.svg` |
| `EQ-015` | First-Order Hodgkin-Huxley Gating Kinetic ODE | Hodgkin-Huxley | `1/ms` = `1/ms` | MODEL-001, MODEL-003 | `cards/equations/eq-015.svg` |
| `EQ-016` | Steady-State Gating Activation and Time Constant | Hodgkin-Huxley | `dimensionless` = `dimensionless` | MODEL-001 | `cards/equations/eq-016.svg` |
| `EQ-017` | Hodgkin-Huxley Sodium Activation Rates (alpha_m, beta_m) | Hodgkin-Huxley | `1/ms` = `1/ms` | MODEL-001 | `cards/equations/eq-017.svg` |
| `EQ-018` | Hodgkin-Huxley Sodium Inactivation Rates (alpha_h, beta_h) | Hodgkin-Huxley | `1/ms` = `1/ms` | MODEL-001 | `cards/equations/eq-018.svg` |
| `EQ-019` | Hodgkin-Huxley Potassium Activation Rates (alpha_n, beta_n) | Hodgkin-Huxley | `1/ms` = `1/ms` | MODEL-001 | `cards/equations/eq-019.svg` |
| `EQ-020` | Q10 Temperature Scaling Factor for Channel Kinetics | Hodgkin-Huxley | `dimensionless` = `dimensionless` | MODEL-001 | `cards/equations/eq-020.svg` |
| `EQ-021` | Morris-Lecar Membrane Voltage ODE | Conductance Models | `uA/cm^2` = `uA/cm^2` | MODEL-002 | `cards/equations/eq-021.svg` |
| `EQ-022` | Morris-Lecar Slow Potassium Recovery ODE | Conductance Models | `1/ms` = `1/ms` | MODEL-002 | `cards/equations/eq-022.svg` |
| `EQ-023` | Morris-Lecar Hyperbolic Tangent Steady-State Curves | Conductance Models | `dimensionless` = `dimensionless` | MODEL-002 | `cards/equations/eq-023.svg` |
| `EQ-024` | Connor-Stevens Transient A-Type Potassium Current (I_A) | Conductance Models | `uA/cm^2` = `uA/cm^2` | MODEL-003 | `cards/equations/eq-024.svg` |
| `EQ-025` | FitzHugh-Nagumo Fast Activator-Slow Recovery System | Reduced Excitable | `1/ms` = `1/ms` | MODEL-004 | `cards/equations/eq-025.svg` |
| `EQ-026` | FitzHugh-Nagumo Cubic and Linear Nullclines | Reduced Excitable | `dimensionless` = `dimensionless` | MODEL-004 | `cards/equations/eq-026.svg` |
| `EQ-027` | Current-Based Leaky Integrate-and-Fire (CUBA-LIF) ODE | Spiking Neurons | `mV` = `mV` | MODEL-005 | `cards/equations/eq-027.svg` |
| `EQ-028` | Integrate-and-Fire Threshold Reset and Refractory Rule | Spiking Neurons | `mV` = `mV` | MODEL-005, MODEL-006 | `cards/equations/eq-028.svg` |
| `EQ-029` | Analytical CUBA-LIF Steady-State f-I Curve | Spiking Neurons | `Hz` = `Hz` | MODEL-005 | `cards/equations/eq-029.svg` |
| `EQ-030` | Conductance-Based Leaky Integrate-and-Fire (COBA-LIF) ODE | Spiking Neurons | `pA` = `pA` | MODEL-006 | `cards/equations/eq-030.svg` |
| `EQ-031` | Effective Time Constant of Conductance-Driven Membrane | Spiking Neurons | `ms` = `ms` | MODEL-006 | `cards/equations/eq-031.svg` |
| `EQ-032` | Quadratic Integrate-and-Fire (QIF) Normal Form ODE | Spiking Neurons | `mV` = `mV` | MODEL-007 | `cards/equations/eq-032.svg` |
| `EQ-033` | Ermentrout-Kopell Theta-Neuron Phase Transformation | Spiking Neurons | `rad/ms` = `rad/ms` | MODEL-007 | `cards/equations/eq-033.svg` |
| `EQ-034` | Adaptive Exponential Integrate-and-Fire (AdEx) Voltage ODE | Spiking Neurons | `pA` = `pA` | MODEL-008 | `cards/equations/eq-034.svg` |
| `EQ-035` | AdEx Adaptation Current ODE and Spike Jump | Spiking Neurons | `pA/ms` = `pA/ms` | MODEL-008 | `cards/equations/eq-035.svg` |
| `EQ-036` | Izhikevich 2D Phenomenological Spiking Voltage ODE | Spiking Neurons | `mV/ms` = `mV/ms` | MODEL-009 | `cards/equations/eq-036.svg` |
| `EQ-037` | Izhikevich Recovery Variable ODE and After-Spike Reset | Spiking Neurons | `1/ms` = `1/ms` | MODEL-009 | `cards/equations/eq-037.svg` |
| `EQ-038` | Sub-Step Linear Threshold Crossing Time Interpolation | Numerical Solvers | `ms` = `ms` | MODEL-005, MODEL-008 | `cards/equations/eq-038.svg` |
| `EQ-039` | Single-Exponential Current-Based Synaptic Filter | Synaptic Models | `1/ms` = `1/ms` | MODEL-011 | `cards/equations/eq-039.svg` |
| `EQ-040` | Alpha-Function Postsynaptic Conductance Kernel | Synaptic Models | `nS` = `nS` | MODEL-012 | `cards/equations/eq-040.svg` |
| `EQ-041` | Second-Order ODE Cascade for Alpha-Function Synapse | Synaptic Models | `nS/ms` = `nS/ms` | MODEL-012 | `cards/equations/eq-041.svg` |
| `EQ-042` | Bi-Exponential Difference-of-Exponentials Synaptic Conductance | Synaptic Models | `nS` = `nS` | MODEL-013 | `cards/equations/eq-042.svg` |
| `EQ-043` | Bi-Exponential Peak Normalization Factor | Synaptic Models | `dimensionless` = `dimensionless` | MODEL-013, MODEL-014 | `cards/equations/eq-043.svg` |
| `EQ-044` | Jahr-Stevens Extracellular Mg2+ Block of NMDA Receptors | Synaptic Models | `dimensionless` = `dimensionless` | MODEL-014 | `cards/equations/eq-044.svg` |
| `EQ-045` | NMDA Voltage- and Ligand-Gated Synaptic Current | Synaptic Models | `pA` = `pA` | MODEL-014 | `cards/equations/eq-045.svg` |
| `EQ-046` | Electrical Gap-Junction Ohmic Coupling Current | Synaptic Models | `pA` = `pA` | MODEL-015 | `cards/equations/eq-046.svg` |
| `EQ-047` | Tsodyks-Markram Inter-Spike Recovery ODEs | Short-Term Plasticity | `1/ms` = `1/ms` | MODEL-016 | `cards/equations/eq-047.svg` |
| `EQ-048` | Tsodyks-Markram Spike-Arrival Jump Update | Short-Term Plasticity | `dimensionless` = `dimensionless` | MODEL-016 | `cards/equations/eq-048.svg` |
| `EQ-049` | Steady-State Periodic Tsodyks-Markram Release Fraction | Short-Term Plasticity | `dimensionless` = `dimensionless` | MODEL-016 | `cards/equations/eq-049.svg` |
| `EQ-050` | Ornstein-Uhlenbeck Colored Synaptic Background Noise SDE | Synaptic Models | `pA` = `pA` | MODEL-005, MODEL-008 | `cards/equations/eq-050.svg` |
| `EQ-051` | Wilson-Cowan Excitatory Population Rate ODE | Population Models | `1/ms` = `1/ms` | MODEL-017 | `cards/equations/eq-051.svg` |
| `EQ-052` | Wilson-Cowan Inhibitory Population Rate ODE | Population Models | `1/ms` = `1/ms` | MODEL-017 | `cards/equations/eq-052.svg` |
| `EQ-053` | Wilson-Cowan Zero-Baseline Logistic Transfer Function | Population Models | `dimensionless` = `dimensionless` | MODEL-017 | `cards/equations/eq-053.svg` |
| `EQ-054` | 2D Dynamical System Jacobian Trace-Determinant Stability | Population Models | `1/ms` = `1/ms` | MODEL-002, MODEL-004, MODEL-017 | `cards/equations/eq-054.svg` |
| `EQ-055` | Jansen-Rit Postsynaptic Potential Second-Order ODE Operator | Neural Mass | `mV/s^2` = `mV/s^2` | MODEL-018 | `cards/equations/eq-055.svg` |
| `EQ-056` | Jansen-Rit Population Firing-Rate Sigmoid | Neural Mass | `Hz` = `Hz` | MODEL-018 | `cards/equations/eq-056.svg` |
| `EQ-057` | Jansen-Rit Pyramidal EEG Dipole Proxy Signal | Neural Mass | `mV` = `mV` | MODEL-018 | `cards/equations/eq-057.svg` |
| `EQ-058` | Wong-Wang Competing NMDA Decision Attractor SDE | Population Models | `1/ms` = `1/ms` | MODEL-019 | `cards/equations/eq-058.svg` |
| `EQ-059` | Abbott-Chance Gain-Modulated Population Input-Output Function | Population Models | `Hz` = `Hz` | MODEL-019 | `cards/equations/eq-059.svg` |
| `EQ-060` | Kuramoto Coupled Phase Oscillator Network Equation | Oscillators | `rad/s` = `rad/s` | MODEL-027 | `cards/equations/eq-060.svg` |
| `EQ-061` | Kuramoto Complex Macroscopic Order Parameter | Oscillators | `dimensionless` = `dimensionless` | MODEL-027 | `cards/equations/eq-061.svg` |
| `EQ-062` | Kuramoto Critical Coupling and Order Parameter Bifurcation | Oscillators | `dimensionless` = `dimensionless` | MODEL-027 | `cards/equations/eq-062.svg` |
| `EQ-063` | Brunel Balanced Recurrent E/I Network Synaptic Drive | Spiking Networks | `mV*ms` = `mV*ms` | MODEL-021 | `cards/equations/eq-063.svg` |
| `EQ-064` | Balanced Network Mean and Variance of Synaptic Input | Spiking Networks | `mV` = `mV` | MODEL-021 | `cards/equations/eq-064.svg` |
| `EQ-065` | Vogels Symmetric Inhibitory STDP (iSTDP) Weight Update | Plasticity | `dimensionless` = `dimensionless` | MODEL-022 | `cards/equations/eq-065.svg` |
| `EQ-066` | Basic Rate-Based Correlation Hebbian Learning Rule | Plasticity | `1/ms` = `1/ms` | MODEL-023 | `cards/equations/eq-066.svg` |
| `EQ-067` | Oja Multiplicatively Normalized Hebbian PCA Rule | Plasticity | `1/ms` = `1/ms` | MODEL-023 | `cards/equations/eq-067.svg` |
| `EQ-068` | Bienenstock-Cooper-Munro (BCM) Sliding-Threshold Plasticity Rule | Plasticity | `1/ms` = `1/ms` | MODEL-023 | `cards/equations/eq-068.svg` |
| `EQ-069` | Bi & Poo Pair-Based STDP Exponential Timing Window | Plasticity | `dimensionless` = `dimensionless` | MODEL-024 | `cards/equations/eq-069.svg` |
| `EQ-070` | Online Local Eligibility Trace ODEs for Pair STDP | Plasticity | `1/ms` = `1/ms` | MODEL-024 | `cards/equations/eq-070.svg` |
| `EQ-071` | Multiplicative Soft-Bound STDP Weight Dependence | Plasticity | `dimensionless` = `dimensionless` | MODEL-024 | `cards/equations/eq-071.svg` |
| `EQ-072` | Pfister-Gerstner Triplet STDP Postsynaptic Slow Trace Rule | Plasticity | `dimensionless` = `dimensionless` | MODEL-024 | `cards/equations/eq-072.svg` |
| `EQ-073` | Turrigiano Multiplicative Homeostatic Synaptic Scaling | Plasticity | `1/ms` = `1/ms` | MODEL-025 | `cards/equations/eq-073.svg` |
| `EQ-074` | Temporal-Difference (TD) Reward Prediction Error (Dopamine RPE) | Reinforcement Learning | `reward_unit` = `reward_unit` | MODEL-026 | `cards/equations/eq-074.svg` |
| `EQ-075` | Three-Factor Dopamine-Modulated Eligibility Trace Plasticity | Reinforcement Learning | `1/ms` = `1/ms` | MODEL-026 | `cards/equations/eq-075.svg` |
| `EQ-076` | Classical Fourth-Order Runge-Kutta (RK4) Step Update | Numerical Solvers | `state_unit` = `state_unit` | MODEL-001, MODEL-002, MODEL-017 | `cards/equations/eq-076.svg` |
| `EQ-077` | Rush-Larsen Exponential Euler Gating Update | Numerical Solvers | `dimensionless` = `dimensionless` | MODEL-001 | `cards/equations/eq-077.svg` |
| `EQ-078` | Euler-Maruyama Stochastic Differential Equation Update | Numerical Solvers | `state_unit` = `state_unit` | MODEL-019, MODEL-027 | `cards/equations/eq-078.svg` |
| `EQ-079` | Normalized Symmetric Graph Laplacian Matrix | Network Science | `dimensionless` = `dimensionless` | MODEL-028 | `cards/equations/eq-079.svg` |
| `EQ-080` | Linearized Connectome Ornstein-Uhlenbeck Spatial Autoregressive Covariance | Network Science | `activity^2` = `activity^2` | MODEL-028 | `cards/equations/eq-080.svg` |
| `EQ-081` | Node Degree and Weighted Node Strength | Network Science | `dimensionless` = `dimensionless` | MODEL-028 | `cards/equations/eq-081.svg` |
| `EQ-082` | Watts-Strogatz Local and Global Clustering Coefficient | Network Science | `dimensionless` = `dimensionless` | MODEL-028 | `cards/equations/eq-082.svg` |
| `EQ-083` | Characteristic Path Length and Global Efficiency | Network Science | `steps` = `steps` | MODEL-028 | `cards/equations/eq-083.svg` |
| `EQ-084` | Node Betweenness Centrality | Network Science | `dimensionless` = `dimensionless` | MODEL-028 | `cards/equations/eq-084.svg` |
| `EQ-085` | Newman-Girvan Network Modularity Q | Network Science | `dimensionless` = `dimensionless` | MODEL-028 | `cards/equations/eq-085.svg` |
| `EQ-086` | Humphries-Gurney Small-Worldness Index (sigma_SW) | Network Science | `dimensionless` = `dimensionless` | MODEL-028 | `cards/equations/eq-086.svg` |
| `EQ-087` | Squared Magnitude Response of Nth-Order Butterworth Filter | Signal Processing | `dimensionless` = `dimensionless` | MODEL-018 | `cards/equations/eq-087.svg` |
| `EQ-088` | Linear-Phase Windowed-Sinc FIR Filter Convolution | Signal Processing | `uV` = `uV` | MODEL-018 | `cards/equations/eq-088.svg` |
| `EQ-089` | Discrete Fourier Transform (DFT) | Signal Processing | `uV` = `uV` | MODEL-018 | `cards/equations/eq-089.svg` |
| `EQ-090` | Welch Averaged Modified Periodogram Power Spectral Density (PSD) | Signal Processing | `uV^2/Hz` = `uV^2/Hz` | MODEL-018 | `cards/equations/eq-090.svg` |
| `EQ-091` | Short-Time Fourier Transform (STFT) Spectrogram | Signal Processing | `uV^2` = `uV^2` | MODEL-018 | `cards/equations/eq-091.svg` |
| `EQ-092` | Complex Morlet Wavelet Kernel and Time-Frequency Transform | Signal Processing | `1/sqrt(s)` = `1/sqrt(s)` | MODEL-018 | `cards/equations/eq-092.svg` |
| `EQ-093` | Event-Related Potential (ERP) Trial Average and SEM | Signal Processing | `uV` = `uV` | MODEL-018 | `cards/equations/eq-093.svg` |
| `EQ-094` | Mean Firing Rate and Gaussian-Smoothed Population Rate | Spike Analytics | `Hz` = `Hz` | MODEL-005, MODEL-021 | `cards/equations/eq-094.svg` |
| `EQ-095` | Inter-Spike Interval Coefficient of Variation (CV_ISI and Local CV2) | Spike Analytics | `dimensionless` = `dimensionless` | MODEL-021 | `cards/equations/eq-095.svg` |
| `EQ-096` | Fano Factor of Spike-Count Variability | Spike Analytics | `dimensionless` = `dimensionless` | MODEL-021 | `cards/equations/eq-096.svg` |
| `EQ-097` | Peri-Stimulus Time Histogram (PSTH) | Spike Analytics | `Hz` = `Hz` | MODEL-005, MODEL-021 | `cards/equations/eq-097.svg` |
| `EQ-098` | Spike-Triggered Average (STA) Reverse Correlation | Spike Analytics | `stimulus_unit` = `stimulus_unit` | MODEL-005 | `cards/equations/eq-098.svg` |
| `EQ-099` | Normalized Spike-Train Cross-Correlogram (CCG) | Spike Analytics | `dimensionless` = `dimensionless` | MODEL-021 | `cards/equations/eq-099.svg` |
| `EQ-100` | Golomb-Rinzel Population Voltage Synchrony Index (chi) | Spike Analytics | `dimensionless` = `dimensionless` | MODEL-021 | `cards/equations/eq-100.svg` |
| `EQ-101` | Phase-Locking Value (PLV) | Signal Processing | `dimensionless` = `dimensionless` | MODEL-027, MODEL-028 | `cards/equations/eq-101.svg` |
| `EQ-102` | Magnitude-Squared Spectral Coherence | Signal Processing | `dimensionless` = `dimensionless` | MODEL-018, MODEL-028 | `cards/equations/eq-102.svg` |
| `EQ-103` | Pearson Sample Linear Correlation Coefficient | Statistics | `dimensionless` = `dimensionless` | MODEL-028 | `cards/equations/eq-103.svg` |
| `EQ-104` | Ordinary Least Squares (OLS) Linear Regression Estimator | Statistics | `parameter_unit` = `parameter_unit` | MODEL-028 | `cards/equations/eq-104.svg` |
| `EQ-105` | Efron Nonparametric Bootstrap Standard Error and Percentile CI | Statistics | `metric_unit` = `metric_unit` | MODEL-028 | `cards/equations/eq-105.svg` |
| `EQ-106` | Benjamini-Hochberg False Discovery Rate (FDR) Step-Up Threshold | Statistics | `dimensionless` = `dimensionless` | MODEL-028 | `cards/equations/eq-106.svg` |
| `EQ-107` | Normalized Local Parameter Sensitivity Index | Statistics | `dimensionless` = `dimensionless` | MODEL-001, MODEL-017 | `cards/equations/eq-107.svg` |
| `EQ-108` | Akaike and Bayesian Information Criteria (AIC & BIC) | Statistics | `nats` = `nats` | MODEL-028 | `cards/equations/eq-108.svg` |

### Lampiran B — Daftar Lengkap `84` Parameter (`W2-02` -> `public/assets/cards/parameters/`)

| ID | Simbol | Nama Parameter | Model | Default (`[Min, Max]`) | Satuan | Provenance | File Target (`W2-02`) |
|---|---|---|---|---|---|---|---|
| `PARAM-001` | `C_m` | Specific Membrane Capacitance | `MODEL-001` | `1.0` (`[0.5, 5.0]`) | `uF/cm^2` | `LITERATURE_MEASURED` | `cards/parameters/param-001.svg` |
| `PARAM-002` | `g_Na_max` | Maximum Sodium Conductance | `MODEL-001` | `120.0` (`[0.0, 250.0]`) | `mS/cm^2` | `LITERATURE_MEASURED` | `cards/parameters/param-002.svg` |
| `PARAM-003` | `g_K_max` | Maximum Delayed-Rectifier Potassium Conductance | `MODEL-001` | `36.0` (`[0.0, 120.0]`) | `mS/cm^2` | `LITERATURE_MEASURED` | `cards/parameters/param-003.svg` |
| `PARAM-004` | `g_L` | Membrane Leak Conductance | `MODEL-001` | `0.3` (`[0.05, 5.0]`) | `mS/cm^2` | `LITERATURE_MEASURED` | `cards/parameters/param-004.svg` |
| `PARAM-005` | `E_Na` | Sodium Reversal Potential | `MODEL-001` | `50.0` (`[30.0, 70.0]`) | `mV` | `LITERATURE_MEASURED` | `cards/parameters/param-005.svg` |
| `PARAM-006` | `E_K` | Potassium Reversal Potential | `MODEL-001` | `-77.0` (`[-95.0, -60.0]`) | `mV` | `LITERATURE_MEASURED` | `cards/parameters/param-006.svg` |
| `PARAM-007` | `E_L` | Leak Reversal Potential | `MODEL-001` | `-54.387` (`[-75.0, -45.0]`) | `mV` | `LITERATURE_MEASURED` | `cards/parameters/param-007.svg` |
| `PARAM-008` | `T_celsius` | Operating Temperature | `MODEL-001` | `6.3` (`[2.0, 37.0]`) | `degC` | `LITERATURE_MEASURED` | `cards/parameters/param-008.svg` |
| `PARAM-009` | `C_m_ML` | Morris-Lecar Membrane Capacitance | `MODEL-002` | `20.0` (`[5.0, 50.0]`) | `uF/cm^2` | `LITERATURE_MEASURED` | `cards/parameters/param-009.svg` |
| `PARAM-010` | `g_Ca_ML` | Morris-Lecar Calcium Conductance | `MODEL-002` | `4.4` (`[1.0, 12.0]`) | `mS/cm^2` | `LITERATURE_MEASURED` | `cards/parameters/param-010.svg` |
| `PARAM-011` | `g_K_ML` | Morris-Lecar Potassium Conductance | `MODEL-002` | `8.0` (`[1.0, 20.0]`) | `mS/cm^2` | `LITERATURE_MEASURED` | `cards/parameters/param-011.svg` |
| `PARAM-012` | `phi_ML` | Morris-Lecar Recovery Rate Scale | `MODEL-002` | `0.04` (`[0.01, 0.2]`) | `1/ms` | `LITERATURE_MEASURED` | `cards/parameters/param-012.svg` |
| `PARAM-013` | `g_A_max` | Connor-Stevens A-Current Conductance | `MODEL-003` | `47.7` (`[0.0, 100.0]`) | `mS/cm^2` | `LITERATURE_MEASURED` | `cards/parameters/param-013.svg` |
| `PARAM-014` | `E_A` | A-Current Reversal Potential | `MODEL-003` | `-75.0` (`[-90.0, -60.0]`) | `mV` | `LITERATURE_MEASURED` | `cards/parameters/param-014.svg` |
| `PARAM-015` | `a_FHN` | FitzHugh-Nagumo Offset Parameter a | `MODEL-004` | `0.7` (`[0.1, 1.5]`) | `dimensionless` | `CANONICAL_BENCHMARK_DEFAULT` | `cards/parameters/param-015.svg` |
| `PARAM-016` | `b_FHN` | FitzHugh-Nagumo Slope Parameter b | `MODEL-004` | `0.8` (`[0.1, 2.0]`) | `dimensionless` | `CANONICAL_BENCHMARK_DEFAULT` | `cards/parameters/param-016.svg` |
| `PARAM-017` | `eps_FHN` | FitzHugh-Nagumo Timescale Ratio epsilon | `MODEL-004` | `0.08` (`[0.01, 0.5]`) | `dimensionless` | `CANONICAL_BENCHMARK_DEFAULT` | `cards/parameters/param-017.svg` |
| `PARAM-018` | `tau_m_LIF` | LIF Membrane Time Constant | `MODEL-005` | `20.0` (`[2.0, 100.0]`) | `ms` | `CANONICAL_BENCHMARK_DEFAULT` | `cards/parameters/param-018.svg` |
| `PARAM-019` | `R_m_LIF` | LIF Membrane Input Resistance | `MODEL-005` | `100.0` (`[10.0, 500.0]`) | `MOhm` | `CANONICAL_BENCHMARK_DEFAULT` | `cards/parameters/param-019.svg` |
| `PARAM-020` | `V_th_LIF` | LIF Spike Threshold Potential | `MODEL-005` | `-50.0` (`[-60.0, -35.0]`) | `mV` | `CANONICAL_BENCHMARK_DEFAULT` | `cards/parameters/param-020.svg` |
| `PARAM-021` | `V_reset_LIF` | LIF Post-Spike Reset Potential | `MODEL-005` | `-65.0` (`[-80.0, -52.0]`) | `mV` | `CANONICAL_BENCHMARK_DEFAULT` | `cards/parameters/param-021.svg` |
| `PARAM-022` | `tau_ref_LIF` | LIF Absolute Refractory Period | `MODEL-005` | `2.0` (`[0.5, 10.0]`) | `ms` | `CANONICAL_BENCHMARK_DEFAULT` | `cards/parameters/param-022.svg` |
| `PARAM-023` | `C_m_COBA` | COBA-LIF Total Membrane Capacitance | `MODEL-006` | `200.0` (`[50.0, 600.0]`) | `pF` | `CANONICAL_BENCHMARK_DEFAULT` | `cards/parameters/param-023.svg` |
| `PARAM-024` | `g_L_COBA` | COBA-LIF Leak Conductance | `MODEL-006` | `10.0` (`[1.0, 50.0]`) | `nS` | `CANONICAL_BENCHMARK_DEFAULT` | `cards/parameters/param-024.svg` |
| `PARAM-025` | `a0_QIF` | QIF Quadratic Curvature Coefficient | `MODEL-007` | `0.08` (`[0.01, 0.5]`) | `1/mV` | `CANONICAL_BENCHMARK_DEFAULT` | `cards/parameters/param-025.svg` |
| `PARAM-026` | `V_c_QIF` | QIF Critical Unstable Threshold | `MODEL-007` | `-55.0` (`[-62.0, -45.0]`) | `mV` | `CANONICAL_BENCHMARK_DEFAULT` | `cards/parameters/param-026.svg` |
| `PARAM-027` | `Delta_T_AdEx` | AdEx Exponential Slope Factor | `MODEL-008` | `2.0` (`[0.5, 6.0]`) | `mV` | `LITERATURE_MEASURED` | `cards/parameters/param-027.svg` |
| `PARAM-028` | `V_T_AdEx` | AdEx Effective Rheobase Threshold | `MODEL-008` | `-50.4` (`[-60.0, -40.0]`) | `mV` | `LITERATURE_MEASURED` | `cards/parameters/param-028.svg` |
| `PARAM-029` | `a_AdEx` | AdEx Subthreshold Adaptation Conductance | `MODEL-008` | `4.0` (`[-2.0, 20.0]`) | `nS` | `LITERATURE_MEASURED` | `cards/parameters/param-029.svg` |
| `PARAM-030` | `b_AdEx` | AdEx Spike-Triggered Adaptation Increment | `MODEL-008` | `80.5` (`[0.0, 300.0]`) | `pA` | `LITERATURE_MEASURED` | `cards/parameters/param-030.svg` |
| `PARAM-031` | `tau_w_AdEx` | AdEx Adaptation Time Constant | `MODEL-008` | `144.0` (`[10.0, 500.0]`) | `ms` | `LITERATURE_MEASURED` | `cards/parameters/param-031.svg` |
| `PARAM-032` | `a_Izh` | Izhikevich Recovery Rate Parameter a | `MODEL-009` | `0.02` (`[0.01, 0.2]`) | `1/ms` | `CANONICAL_BENCHMARK_DEFAULT` | `cards/parameters/param-032.svg` |
| `PARAM-033` | `b_Izh` | Izhikevich Subthreshold Sensitivity b | `MODEL-009` | `0.2` (`[0.05, 0.3]`) | `dimensionless` | `CANONICAL_BENCHMARK_DEFAULT` | `cards/parameters/param-033.svg` |
| `PARAM-034` | `c_Izh` | Izhikevich Post-Spike Voltage Reset c | `MODEL-009` | `-65.0` (`[-70.0, -45.0]`) | `mV` | `CANONICAL_BENCHMARK_DEFAULT` | `cards/parameters/param-034.svg` |
| `PARAM-035` | `d_Izh` | Izhikevich Post-Spike Recovery Jump d | `MODEL-009` | `8.0` (`[0.5, 16.0]`) | `dimensionless` | `CANONICAL_BENCHMARK_DEFAULT` | `cards/parameters/param-035.svg` |
| `PARAM-036` | `lambda_cable` | Dendritic Electrotonic Length Constant | `MODEL-010` | `250.0` (`[50.0, 1000.0]`) | `um` | `LITERATURE_MEASURED` | `cards/parameters/param-036.svg` |
| `PARAM-037` | `N_comp_cable` | Number of Dendritic Cable Compartments | `MODEL-010` | `20.0` (`[3.0, 50.0]`) | `dimensionless` | `CANONICAL_BENCHMARK_DEFAULT` | `cards/parameters/param-037.svg` |
| `PARAM-038` | `tau_syn_cuba` | Current-Synapse Exponential Decay Constant | `MODEL-011` | `5.0` (`[0.5, 50.0]`) | `ms` | `CANONICAL_BENCHMARK_DEFAULT` | `cards/parameters/param-038.svg` |
| `PARAM-039` | `w_syn_cuba` | Current-Synapse Postsynaptic Amplitude | `MODEL-011` | `50.0` (`[-200.0, 200.0]`) | `pA` | `CANONICAL_BENCHMARK_DEFAULT` | `cards/parameters/param-039.svg` |
| `PARAM-040` | `g_max_alpha` | Alpha-Synapse Peak Conductance | `MODEL-012` | `2.0` (`[0.1, 20.0]`) | `nS` | `CANONICAL_BENCHMARK_DEFAULT` | `cards/parameters/param-040.svg` |
| `PARAM-041` | `tau_alpha` | Alpha-Synapse Time-to-Peak Constant | `MODEL-012` | `2.0` (`[0.2, 20.0]`) | `ms` | `CANONICAL_BENCHMARK_DEFAULT` | `cards/parameters/param-041.svg` |
| `PARAM-042` | `tau_r_AMPA` | AMPA Receptor Conductance Rise Time | `MODEL-013` | `0.4` (`[0.1, 2.0]`) | `ms` | `LITERATURE_MEASURED` | `cards/parameters/param-042.svg` |
| `PARAM-043` | `tau_d_AMPA` | AMPA Receptor Conductance Decay Time | `MODEL-013` | `2.0` (`[0.5, 10.0]`) | `ms` | `LITERATURE_MEASURED` | `cards/parameters/param-043.svg` |
| `PARAM-044` | `tau_d_GABAA` | GABA_A Receptor Conductance Decay Time | `MODEL-013` | `8.0` (`[2.0, 30.0]`) | `ms` | `LITERATURE_MEASURED` | `cards/parameters/param-044.svg` |
| `PARAM-045` | `E_GABAA` | GABA_A Chloride Reversal Potential | `MODEL-013` | `-75.0` (`[-90.0, -55.0]`) | `mV` | `LITERATURE_MEASURED` | `cards/parameters/param-045.svg` |
| `PARAM-046` | `tau_d_NMDA` | NMDA Receptor Slow Decay Time Constant | `MODEL-014` | `100.0` (`[20.0, 300.0]`) | `ms` | `LITERATURE_MEASURED` | `cards/parameters/param-046.svg` |
| `PARAM-047` | `Mg_out_NMDA` | Extracellular Magnesium Concentration [Mg2+]_o | `MODEL-014` | `1.0` (`[0.0, 4.0]`) | `mM` | `LITERATURE_MEASURED` | `cards/parameters/param-047.svg` |
| `PARAM-048` | `g_gap` | Electrical Gap-Junction Conductance | `MODEL-015` | `1.5` (`[0.0, 10.0]`) | `nS` | `LITERATURE_MEASURED` | `cards/parameters/param-048.svg` |
| `PARAM-049` | `U0_STP` | Tsodyks-Markram Baseline Release Probability U0 | `MODEL-016` | `0.5` (`[0.02, 0.95]`) | `dimensionless` | `LITERATURE_MEASURED` | `cards/parameters/param-049.svg` |
| `PARAM-050` | `tau_rec_STP` | Tsodyks-Markram Vesicle Recovery Time Constant | `MODEL-016` | `800.0` (`[20.0, 2000.0]`) | `ms` | `LITERATURE_MEASURED` | `cards/parameters/param-050.svg` |
| `PARAM-051` | `tau_facil_STP` | Tsodyks-Markram Facilitation Time Constant | `MODEL-016` | `20.0` (`[1.0, 1500.0]`) | `ms` | `LITERATURE_MEASURED` | `cards/parameters/param-051.svg` |
| `PARAM-052` | `w_EE_WC` | Wilson-Cowan Recurrent Excitatory Weight w_EE | `MODEL-017` | `16.0` (`[0.0, 30.0]`) | `dimensionless` | `LITERATURE_MEASURED` | `cards/parameters/param-052.svg` |
| `PARAM-053` | `w_EI_WC` | Wilson-Cowan Inhibitory-to-Excitatory Weight w_EI | `MODEL-017` | `12.0` (`[0.0, 30.0]`) | `dimensionless` | `LITERATURE_MEASURED` | `cards/parameters/param-053.svg` |
| `PARAM-054` | `w_IE_WC` | Wilson-Cowan Excitatory-to-Inhibitory Weight w_IE | `MODEL-017` | `15.0` (`[0.0, 30.0]`) | `dimensionless` | `LITERATURE_MEASURED` | `cards/parameters/param-054.svg` |
| `PARAM-055` | `P_ext_WC` | Wilson-Cowan External Excitatory Drive P_ext | `MODEL-017` | `1.25` (`[-2.0, 5.0]`) | `dimensionless` | `LITERATURE_MEASURED` | `cards/parameters/param-055.svg` |
| `PARAM-056` | `A_JR` | Jansen-Rit Excitatory Synaptic Gain A | `MODEL-018` | `3.25` (`[1.0, 10.0]`) | `mV` | `LITERATURE_MEASURED` | `cards/parameters/param-056.svg` |
| `PARAM-057` | `B_JR` | Jansen-Rit Inhibitory Synaptic Gain B | `MODEL-018` | `22.0` (`[5.0, 50.0]`) | `mV` | `LITERATURE_MEASURED` | `cards/parameters/param-057.svg` |
| `PARAM-058` | `C_JR` | Jansen-Rit Global Connectivity Constant C | `MODEL-018` | `135.0` (`[50.0, 300.0]`) | `dimensionless` | `LITERATURE_MEASURED` | `cards/parameters/param-058.svg` |
| `PARAM-059` | `J_self_WW` | Wong-Wang Recurrent NMDA Self-Excitation J_11 | `MODEL-019` | `0.2609` (`[0.1, 0.5]`) | `nA` | `LITERATURE_MEASURED` | `cards/parameters/param-059.svg` |
| `PARAM-060` | `J_cross_WW` | Wong-Wang Mutual Cross-Inhibition J_12 | `MODEL-019` | `0.0497` (`[0.0, 0.2]`) | `nA` | `LITERATURE_MEASURED` | `cards/parameters/param-060.svg` |
| `PARAM-061` | `p_ff_SNN` | Feedforward SNN Inter-Layer Connection Probability | `MODEL-020` | `0.25` (`[0.05, 1.0]`) | `dimensionless` | `CANONICAL_BENCHMARK_DEFAULT` | `cards/parameters/param-061.svg` |
| `PARAM-062` | `J_ff_SNN` | Feedforward Synaptic Weight J_ff | `MODEL-020` | `0.4` (`[0.05, 2.0]`) | `mV` | `CANONICAL_BENCHMARK_DEFAULT` | `cards/parameters/param-062.svg` |
| `PARAM-063` | `g_Brunel` | Brunel Relative Inhibitory Synaptic Strength g = J_I/J_E | `MODEL-021` | `5.0` (`[1.0, 10.0]`) | `dimensionless` | `LITERATURE_MEASURED` | `cards/parameters/param-063.svg` |
| `PARAM-064` | `eta_Brunel` | Brunel External Poisson Drive Ratio nu_ext/nu_thr | `MODEL-021` | `2.0` (`[0.5, 6.0]`) | `dimensionless` | `LITERATURE_MEASURED` | `cards/parameters/param-064.svg` |
| `PARAM-065` | `D_Brunel` | Brunel Recurrent Axonal Transmission Delay D | `MODEL-021` | `1.5` (`[0.2, 5.0]`) | `ms` | `LITERATURE_MEASURED` | `cards/parameters/param-065.svg` |
| `PARAM-066` | `rho0_Vogels` | Vogels Target Postsynaptic Firing Rate rho_0 | `MODEL-022` | `5.0` (`[1.0, 20.0]`) | `Hz` | `LITERATURE_MEASURED` | `cards/parameters/param-066.svg` |
| `PARAM-067` | `eta_Vogels` | Vogels Inhibitory Plasticity Learning Rate | `MODEL-022` | `0.001` (`[0.0001, 0.05]`) | `dimensionless` | `LITERATURE_MEASURED` | `cards/parameters/param-067.svg` |
| `PARAM-068` | `alpha_Oja` | Oja Weight Normalization Decay Factor | `MODEL-023` | `1.0` (`[0.1, 5.0]`) | `dimensionless` | `LITERATURE_MEASURED` | `cards/parameters/param-068.svg` |
| `PARAM-069` | `tau_theta_BCM` | BCM Modification Threshold Sliding Time Constant | `MODEL-023` | `1000.0` (`[100.0, 10000.0]`) | `ms` | `LITERATURE_MEASURED` | `cards/parameters/param-069.svg` |
| `PARAM-070` | `tau_plus_STDP` | STDP Potentiation Time Constant tau_+ | `MODEL-024` | `16.8` (`[5.0, 50.0]`) | `ms` | `LITERATURE_MEASURED` | `cards/parameters/param-070.svg` |
| `PARAM-071` | `tau_minus_STDP` | STDP Depression Time Constant tau_- | `MODEL-024` | `33.7` (`[5.0, 100.0]`) | `ms` | `LITERATURE_MEASURED` | `cards/parameters/param-071.svg` |
| `PARAM-072` | `A_plus_STDP` | STDP Maximum LTP Amplitude A_+ | `MODEL-024` | `0.01` (`[0.001, 0.1]`) | `dimensionless` | `LITERATURE_MEASURED` | `cards/parameters/param-072.svg` |
| `PARAM-073` | `A_minus_STDP` | STDP Maximum LTD Amplitude A_- | `MODEL-024` | `0.0105` (`[0.001, 0.1]`) | `dimensionless` | `LITERATURE_MEASURED` | `cards/parameters/param-073.svg` |
| `PARAM-074` | `r_target_Homeo` | Homeostatic Scaling Target Firing Rate | `MODEL-025` | `5.0` (`[0.5, 30.0]`) | `Hz` | `LITERATURE_MEASURED` | `cards/parameters/param-074.svg` |
| `PARAM-075` | `tau_H_Homeo` | Homeostatic Scaling Time Constant (Accelerated) | `MODEL-025` | `5000.0` (`[500.0, 50000.0]`) | `ms` | `ILLUSTRATIVE_TUNED` | `cards/parameters/param-075.svg` |
| `PARAM-076` | `alpha_TDRL` | Temporal-Difference Learning Rate alpha | `MODEL-026` | `0.15` (`[0.01, 0.8]`) | `dimensionless` | `CANONICAL_BENCHMARK_DEFAULT` | `cards/parameters/param-076.svg` |
| `PARAM-077` | `gamma_TDRL` | Temporal Discount Factor gamma | `MODEL-026` | `0.95` (`[0.5, 0.999]`) | `dimensionless` | `CANONICAL_BENCHMARK_DEFAULT` | `cards/parameters/param-077.svg` |
| `PARAM-078` | `tau_e_TDRL` | Synaptic Eligibility Trace Decay Constant | `MODEL-026` | `1000.0` (`[100.0, 5000.0]`) | `ms` | `LITERATURE_MEASURED` | `cards/parameters/param-078.svg` |
| `PARAM-079` | `K_Kuramoto` | Kuramoto Global Coupling Strength K | `MODEL-027` | `4.0` (`[0.0, 20.0]`) | `rad/s` | `CANONICAL_BENCHMARK_DEFAULT` | `cards/parameters/param-079.svg` |
| `PARAM-080` | `f0_Kuramoto` | Mean Intrinsic Oscillator Frequency f_0 | `MODEL-027` | `10.0` (`[1.0, 80.0]`) | `Hz` | `CANONICAL_BENCHMARK_DEFAULT` | `cards/parameters/param-080.svg` |
| `PARAM-081` | `gamma_Kuramoto` | Lorentzian Frequency Dispersion Half-Width gamma | `MODEL-027` | `1.0` (`[0.1, 10.0]`) | `rad/s` | `CANONICAL_BENCHMARK_DEFAULT` | `cards/parameters/param-081.svg` |
| `PARAM-082` | `G_Connectome` | Connectome Global Structural Coupling Gain G | `MODEL-028` | `0.65` (`[0.0, 0.98]`) | `dimensionless` | `CANONICAL_BENCHMARK_DEFAULT` | `cards/parameters/param-082.svg` |
| `PARAM-083` | `v_cond_Connectome` | Axonal Tract Conduction Velocity v | `MODEL-028` | `6.0` (`[1.0, 20.0]`) | `m/s` | `LITERATURE_MEASURED` | `cards/parameters/param-083.svg` |
| `PARAM-084` | `sigma_Connectome` | Regional Background Noise Amplitude sigma | `MODEL-028` | `0.1` (`[0.01, 1.0]`) | `dimensionless` | `CANONICAL_BENCHMARK_DEFAULT` | `cards/parameters/param-084.svg` |

### Lampiran C — Daftar Lengkap `106` Preset Model (`W2-03` -> `public/assets/presets/thumbnails/`)

| # | Model ID | Preset ID | Label Preset | Stimulus / Eksperimen | File Target (`W2-03`) |
|---:|---|---|---|---|---|
| 1 | `MODEL-010` | `steady` | Steady current at the proximal end | stim:`step`, `EXP-018` | `presets/thumbnails/model-010--steady.svg` |
| 2 | `MODEL-010` | `epsp` | Distal EPSC: temporal filtering | stim:`step`, `EXP-018` | `presets/thumbnails/model-010--epsp.svg` |
| 3 | `MODEL-010` | `rallMatched` | Rall 3/2 matched branch | stim:`step`, `EXP-019` | `presets/thumbnails/model-010--rallmatched.svg` |
| 4 | `MODEL-010` | `rallMismatch` | Mismatched branch (thick daughters) | stim:`step`, `EXP-019` | `presets/thumbnails/model-010--rallmismatch.svg` |
| 5 | `MODEL-001` | `rest` | Resting equilibrium | stim:`none` | `presets/thumbnails/model-001--rest.svg` |
| 6 | `MODEL-001` | `step10` | Repetitive firing (10 µA/cm²) | stim:`step`, `EXP-001` | `presets/thumbnails/model-001--step10.svg` |
| 7 | `MODEL-001` | `refractory` | Paired-pulse refractory probe | stim:`pulse-train`, `EXP-003` | `presets/thumbnails/model-001--refractory.svg` |
| 8 | `MODEL-001` | `anodal` | Anodal break excitation | stim:`step`, `EXP-004` | `presets/thumbnails/model-001--anodal.svg` |
| 9 | `MODEL-001` | `ttx` | Simulated Na⁺ channel block | stim:`step`, `EXP-005` | `presets/thumbnails/model-001--ttx.svg` |
| 10 | `MODEL-001` | `tea` | Simulated K⁺ channel block | stim:`pulse-train`, `EXP-005` | `presets/thumbnails/model-001--tea.svg` |
| 11 | `MODEL-001` | `warm` | Q₁₀ thermal acceleration (18.5 °C) | stim:`step`, `EXP-006` | `presets/thumbnails/model-001--warm.svg` |
| 12 | `MODEL-002` | `hopf` | Type II (Hopf) oscillation | stim:`step`, `EXP-009` | `presets/thumbnails/model-002--hopf.svg` |
| 13 | `MODEL-002` | `snic` | Type I (SNIC) oscillation | stim:`step`, `EXP-009` | `presets/thumbnails/model-002--snic.svg` |
| 14 | `MODEL-002` | `excitable` | Excitable rest (Type II) | stim:`step` | `presets/thumbnails/model-002--excitable.svg` |
| 15 | `MODEL-003` | `typeI` | With A-current (low-frequency firing) | stim:`step`, `EXP-010` | `presets/thumbnails/model-003--typei.svg` |
| 16 | `MODEL-003` | `noA` | A-current removed | stim:`step`, `EXP-010` | `presets/thumbnails/model-003--noa.svg` |
| 17 | `MODEL-004` | `rest` | Excitable rest (I = 0) | stim:`none`, `EXP-011` | `presets/thumbnails/model-004--rest.svg` |
| 18 | `MODEL-004` | `cycle` | Limit cycle (I = 0.5) | stim:`step`, `EXP-011` | `presets/thumbnails/model-004--cycle.svg` |
| 19 | `MODEL-004` | `kick` | Single excursion from a kick | stim:`pulse-train` | `presets/thumbnails/model-004--kick.svg` |
| 20 | `MODEL-028` | `intact` | Intact synthetic connectome | `EXP-038` | `presets/thumbnails/model-028--intact.svg` |
| 21 | `MODEL-028` | `hub` | Targeted hub lesion (15%) | `EXP-038` | `presets/thumbnails/model-028--hub.svg` |
| 22 | `MODEL-028` | `random` | Random lesion (15%) | `EXP-038` | `presets/thumbnails/model-028--random.svg` |
| 23 | `MODEL-028` | `strong` | Strong coupling (G = 0.9) | — | `presets/thumbnails/model-028--strong.svg` |
| 24 | `MODEL-028` | `delays` | Conduction delays (v = 6 m/s) | — | `presets/thumbnails/model-028--delays.svg` |
| 25 | `MODEL-028` | `smallworld` | Small-world topology | — | `presets/thumbnails/model-028--smallworld.svg` |
| 26 | `MODEL-028` | `scalefree` | Scale-free graph: hub vulnerability | — | `presets/thumbnails/model-028--scalefree.svg` |
| 27 | `MODEL-005` | `supra` | Suprathreshold step (300 pA) | stim:`step`, `EXP-012` | `presets/thumbnails/model-005--supra.svg` |
| 28 | `MODEL-005` | `sub` | Subthreshold step (150 pA) | stim:`step` | `presets/thumbnails/model-005--sub.svg` |
| 29 | `MODEL-005` | `noise` | Ornstein–Uhlenbeck noisy drive | stim:`ou-noise`, `EXP-017` | `presets/thumbnails/model-005--noise.svg` |
| 30 | `MODEL-006` | `balanced` | Balanced bombardment | `EXP-013` | `presets/thumbnails/model-006--balanced.svg` |
| 31 | `MODEL-006` | `shunt` | Strong shunting inhibition | `EXP-013` | `presets/thumbnails/model-006--shunt.svg` |
| 32 | `MODEL-006` | `quiet` | Quiescent network (low conductance) | stim:`step` | `presets/thumbnails/model-006--quiet.svg` |
| 33 | `MODEL-007` | `near` | Just above rheobase | stim:`step`, `EXP-014` | `presets/thumbnails/model-007--near.svg` |
| 34 | `MODEL-007` | `strong` | Strong drive | stim:`step`, `EXP-014` | `presets/thumbnails/model-007--strong.svg` |
| 35 | `MODEL-008` | `rs` | Regular spiking with adaptation | stim:`step`, `EXP-015` | `presets/thumbnails/model-008--rs.svg` |
| 36 | `MODEL-008` | `tonic` | Tonic spiking (no adaptation) | stim:`step`, `EXP-015` | `presets/thumbnails/model-008--tonic.svg` |
| 37 | `MODEL-008` | `burst` | Bursting | stim:`step`, `EXP-015` | `presets/thumbnails/model-008--burst.svg` |
| 38 | `MODEL-008` | `subrheo` | Below rheobase (500 pA) | stim:`step`, `EXP-015` | `presets/thumbnails/model-008--subrheo.svg` |
| 39 | `MODEL-009` | `RS` | Regular spiking (RS) | `EXP-016` | `presets/thumbnails/model-009--rs.svg` |
| 40 | `MODEL-009` | `IB` | Intrinsically bursting (IB) | `EXP-016` | `presets/thumbnails/model-009--ib.svg` |
| 41 | `MODEL-009` | `CH` | Chattering (CH) | `EXP-016` | `presets/thumbnails/model-009--ch.svg` |
| 42 | `MODEL-009` | `FS` | Fast spiking (FS) | `EXP-016` | `presets/thumbnails/model-009--fs.svg` |
| 43 | `MODEL-009` | `LTS` | Low-threshold spiking (LTS) | `EXP-016` | `presets/thumbnails/model-009--lts.svg` |
| 44 | `MODEL-021` | `AI` | Asynchronous irregular (g = 5, η = 2) | `EXP-030` | `presets/thumbnails/model-021--ai.svg` |
| 45 | `MODEL-021` | `SR` | Synchronous regular (g = 3, η = 2) | `EXP-030` | `presets/thumbnails/model-021--sr.svg` |
| 46 | `MODEL-021` | `SIfast` | Synchronous irregular, fast (g = 6, η = 4) | `EXP-030` | `presets/thumbnails/model-021--sifast.svg` |
| 47 | `MODEL-021` | `SIslow` | Synchronous irregular, slow (g = 4.5, η = 0.9) | `EXP-030` | `presets/thumbnails/model-021--sislow.svg` |
| 48 | `MODEL-020` | `stable` | Strong synchronous packet | `EXP-029` | `presets/thumbnails/model-020--stable.svg` |
| 49 | `MODEL-020` | `weak` | Small packet | `EXP-029` | `presets/thumbnails/model-020--weak.svg` |
| 50 | `MODEL-020` | `dispersed` | Dispersed packet | `EXP-029` | `presets/thumbnails/model-020--dispersed.svg` |
| 51 | `MODEL-020` | `noFfi` | Without feedforward inhibition | `EXP-029` | `presets/thumbnails/model-020--noffi.svg` |
| 52 | `MODEL-022` | `balance` | Self-organized E/I balance | `EXP-031` | `presets/thumbnails/model-022--balance.svg` |
| 53 | `MODEL-022` | `frozen` | Plasticity off (control) | `EXP-031` | `presets/thumbnails/model-022--frozen.svg` |
| 54 | `MODEL-022` | `target10` | Higher target rate (10 Hz) | `EXP-031` | `presets/thumbnails/model-022--target10.svg` |
| 55 | `MODEL-023` | `oja` | Oja: principal component extraction | `EXP-032` | `presets/thumbnails/model-023--oja.svg` |
| 56 | `MODEL-023` | `hebb` | Basic Hebb: runaway growth | `EXP-032` | `presets/thumbnails/model-023--hebb.svg` |
| 57 | `MODEL-023` | `bcm` | BCM: emergent input selectivity | `EXP-033` | `presets/thumbnails/model-023--bcm.svg` |
| 58 | `MODEL-023` | `bcm_slow` | BCM with a slow threshold (unstable) | `EXP-033` | `presets/thumbnails/model-023--bcm-slow.svg` |
| 59 | `MODEL-024` | `ltp` | Pre before post (Δt = +10 ms) | `EXP-034` | `presets/thumbnails/model-024--ltp.svg` |
| 60 | `MODEL-024` | `ltd` | Post before pre (Δt = −10 ms) | `EXP-034` | `presets/thumbnails/model-024--ltd.svg` |
| 61 | `MODEL-024` | `soft` | Multiplicative soft bounds | `EXP-034` | `presets/thumbnails/model-024--soft.svg` |
| 62 | `MODEL-024` | `triplet` | Triplet rule (visual-cortex minimal model) | — | `presets/thumbnails/model-024--triplet.svg` |
| 63 | `MODEL-024` | `poisson` | Uncorrelated Poisson firing | — | `presets/thumbnails/model-024--poisson.svg` |
| 64 | `MODEL-025` | `deprive` | Input deprivation (×0.5) | `EXP-035` | `presets/thumbnails/model-025--deprive.svg` |
| 65 | `MODEL-025` | `hyper` | Hyperdrive (×2) | `EXP-035` | `presets/thumbnails/model-025--hyper.svg` |
| 66 | `MODEL-025` | `additive` | Additive adjustment (contrast) | `EXP-035` | `presets/thumbnails/model-025--additive.svg` |
| 67 | `MODEL-025` | `ringing` | High gain: ringing | — | `presets/thumbnails/model-025--ringing.svg` |
| 68 | `MODEL-026` | `conditioning` | Pavlovian conditioning with omission probe | `EXP-036` | `presets/thumbnails/model-026--conditioning.svg` |
| 69 | `MODEL-026` | `td0` | TD(0): error creeps backward | `EXP-036` | `presets/thumbnails/model-026--td0.svg` |
| 70 | `MODEL-026` | `partial` | Partial reinforcement (p = 0.5) | `EXP-036` | `presets/thumbnails/model-026--partial.svg` |
| 71 | `MODEL-017` | `cycle` | Limit-cycle oscillation | `EXP-026` | `presets/thumbnails/model-017--cycle.svg` |
| 72 | `MODEL-017` | `bistable` | Bistable working-memory regime | stim:`step`, `EXP-026` | `presets/thumbnails/model-017--bistable.svg` |
| 73 | `MODEL-017` | `bistable_nocue` | Bistable regime without a cue | `EXP-026` | `presets/thumbnails/model-017--bistable-nocue.svg` |
| 74 | `MODEL-017` | `quiet` | Stable low-activity state | — | `presets/thumbnails/model-017--quiet.svg` |
| 75 | `MODEL-018` | `alpha` | Alpha rhythm (C = 135) | `EXP-027` | `presets/thumbnails/model-018--alpha.svg` |
| 76 | `MODEL-018` | `low` | Weak connectivity (C = 68) | `EXP-027` | `presets/thumbnails/model-018--low.svg` |
| 77 | `MODEL-018` | `vep` | Evoked potential | stim:`pulse-train`, `EXP-027` | `presets/thumbnails/model-018--vep.svg` |
| 78 | `MODEL-019` | `easy` | High coherence (51.2%) | `EXP-028` | `presets/thumbnails/model-019--easy.svg` |
| 79 | `MODEL-019` | `hard` | Low coherence (3.2%) | `EXP-028` | `presets/thumbnails/model-019--hard.svg` |
| 80 | `MODEL-019` | `zero` | Zero coherence | `EXP-028` | `presets/thumbnails/model-019--zero.svg` |
| 81 | `MODEL-027` | `sync` | Above critical coupling (K = 2 K_c) | `EXP-037` | `presets/thumbnails/model-027--sync.svg` |
| 82 | `MODEL-027` | `incoh` | Below critical coupling (K = 0.5 K_c) | `EXP-037` | `presets/thumbnails/model-027--incoh.svg` |
| 83 | `MODEL-027` | `random` | Sparse random coupling graph | — | `presets/thumbnails/model-027--random.svg` |
| 84 | `MODEL-027` | `ring` | Ring lattice: local coupling | — | `presets/thumbnails/model-027--ring.svg` |
| 85 | `MODEL-027` | `delay` | Conduction delay | — | `presets/thumbnails/model-027--delay.svg` |
| 86 | `MODEL-011` | `single` | Single EPSC | — | `presets/thumbnails/model-011--single.svg` |
| 87 | `MODEL-011` | `ipsc` | Single IPSC (10 ms decay) | — | `presets/thumbnails/model-011--ipsc.svg` |
| 88 | `MODEL-011` | `summation` | Temporal summation (100 Hz × 10) | `EXP-021` | `presets/thumbnails/model-011--summation.svg` |
| 89 | `MODEL-011` | `poisson` | Poisson bombardment (400 Hz) | `EXP-021` | `presets/thumbnails/model-011--poisson.svg` |
| 90 | `MODEL-012` | `epsc` | Excitatory conductance (voltage clamp) | — | `presets/thumbnails/model-012--epsc.svg` |
| 91 | `MODEL-012` | `epsp` | EPSP in current clamp | — | `presets/thumbnails/model-012--epsp.svg` |
| 92 | `MODEL-012` | `ipsp` | Inhibitory synapse near reversal | — | `presets/thumbnails/model-012--ipsp.svg` |
| 93 | `MODEL-012` | `train` | Summation at 200 Hz | — | `presets/thumbnails/model-012--train.svg` |
| 94 | `MODEL-013` | `kinetics` | AMPA vs GABA_A kinetics (voltage clamp at −60 mV) | `EXP-022` | `presets/thumbnails/model-013--kinetics.svg` |
| 95 | `MODEL-013` | `epspIpsp` | EPSP followed by IPSP (current clamp) | `EXP-022` | `presets/thumbnails/model-013--epspipsp.svg` |
| 96 | `MODEL-013` | `saturation` | Conductance saturation under bombardment | `EXP-021` | `presets/thumbnails/model-013--saturation.svg` |
| 97 | `MODEL-014` | `rest` | Presynaptic release at rest (−70 mV) | `EXP-023` | `presets/thumbnails/model-014--rest.svg` |
| 98 | `MODEL-014` | `depol` | Release while depolarized (−20 mV) | `EXP-023` | `presets/thumbnails/model-014--depol.svg` |
| 99 | `MODEL-014` | `coincidence` | Coincidence detection (current clamp) | stim:`step`, `EXP-023` | `presets/thumbnails/model-014--coincidence.svg` |
| 100 | `MODEL-014` | `noMg` | Magnesium-free solution | `EXP-023` | `presets/thumbnails/model-014--nomg.svg` |
| 101 | `MODEL-015` | `cc` | Subthreshold coupling coefficient | stim:`step`, `EXP-024` | `presets/thumbnails/model-015--cc.svg` |
| 102 | `MODEL-015` | `sync` | Synchronization of two firing cells | stim:`step`, `EXP-024` | `presets/thumbnails/model-015--sync.svg` |
| 103 | `MODEL-015` | `uncoupled` | Uncoupled control | stim:`step`, `EXP-024` | `presets/thumbnails/model-015--uncoupled.svg` |
| 104 | `MODEL-016` | `std` | Depression-dominated (L5 pyramidal → pyramidal) | `EXP-025` | `presets/thumbnails/model-016--std.svg` |
| 105 | `MODEL-016` | `stf` | Facilitation-dominated (pyramidal → SST Martinotti) | `EXP-025` | `presets/thumbnails/model-016--stf.svg` |
| 106 | `MODEL-016` | `highfreq` | Depressing synapse at 50 Hz | `EXP-025` | `presets/thumbnails/model-016--highfreq.svg` |

### Lampiran D — Daftar Lengkap `19` Kasus Validasi (`W2-04`) & `8` Solver Numerik (`W2-05`)

#### D.1 — `19` Kasus Validasi Numerik (`VAL-*`)

| ID | Model Target | Level Validasi | Referensi | Toleransi Kuantitatif | File Target (`W2-04`) |
|---|---|---|---|---|---|
| `VAL-HH-001` | `MODEL-001` | `LEVEL_2_NUMERICAL` | `REF-HH-1952` | max \|V(t) - (-65.0)\| < 0.01 mV | `validation/plots/val-hh-001.svg` |
| `VAL-HH-002` | `MODEL-001` | `LEVEL_3_BEHAVIOR` | `REF-HH-1952` | V_max in [30, 42] mV; f in [65, 78] Hz | `validation/plots/val-hh-002.svg` |
| `VAL-HH-003` | `MODEL-001` | `LEVEL_3_BEHAVIOR` | `REF-HH-1952` | Second pulse peak dV/dt suppressed > 80% | `validation/plots/val-hh-003.svg` |
| `VAL-ML-001` | `MODEL-002` | `LEVEL_3_BEHAVIOR` | `REF-MORRIS-LECAR-1981` | Onset frequency < 2 Hz (Type I) vs > 15 Hz (Type II) | `validation/plots/val-ml-001.svg` |
| `VAL-FHN-001` | `MODEL-004` | `LEVEL_3_BEHAVIOR` | `REF-FITZHUGH-1961` | Fixed point at I=0; periodic limit cycle at I=0.5 | `validation/plots/val-fhn-001.svg` |
| `VAL-LIF-001` | `MODEL-005` | `LEVEL_2_NUMERICAL` | `REF-DAYAN-2001` | Relative firing-rate error < 0.2% | `validation/plots/val-lif-001.svg` |
| `VAL-ADEX-001` | `MODEL-008` | `LEVEL_3_BEHAVIOR` | `REF-BRETTE-GERSTNER-2005` | Adaptation ratio ISI_last / ISI_first > 1.8 | `validation/plots/val-adex-001.svg` |
| `VAL-IZH-001` | `MODEL-009` | `LEVEL_3_BEHAVIOR` | `REF-IZHIKEVICH-2003` | 100% qualitative and spike-count class match | `validation/plots/val-izh-001.svg` |
| `VAL-CABLE-001` | `MODEL-010` | `LEVEL_2_NUMERICAL` | `REF-RALL-1962` | Max relative spatial error < 0.5% | `validation/plots/val-cable-001.svg` |
| `VAL-SYN-001` | `MODEL-014` | `LEVEL_3_BEHAVIOR` | `REF-TRAYNELIS-2010` | t_peak error < 0.1 ms; dI/dV < 0 at -50 mV | `validation/plots/val-syn-001.svg` |
| `VAL-STP-001` | `MODEL-016` | `LEVEL_3_BEHAVIOR` | `REF-TSODYKS-1997` | Matches analytical recurrence within < 1e-6 | `validation/plots/val-stp-001.svg` |
| `VAL-WC-001` | `MODEL-017` | `LEVEL_3_BEHAVIOR` | `REF-WILSON-COWAN-1972` | 100% agreement between Jacobian sign and trajectory | `validation/plots/val-wc-001.svg` |
| `VAL-JR-001` | `MODEL-018` | `LEVEL_3_BEHAVIOR` | `REF-JANSEN-RIT-1995` | PSD peak frequency in [8.0, 12.0] Hz | `validation/plots/val-jr-001.svg` |
| `VAL-BRUNEL-001` | `MODEL-021` | `LEVEL_3_BEHAVIOR` | `REF-BRUNEL-2000` | AI mean CV_ISI in [0.75, 1.15]; SR CV_ISI < 0.25 | `validation/plots/val-brunel-001.svg` |
| `VAL-STDP-001` | `MODEL-024` | `LEVEL_2_NUMERICAL` | `REF-BI-POO-1998` | Max absolute discrepancy < 1e-6 | `validation/plots/val-stdp-001.svg` |
| `VAL-OJA-001` | `MODEL-023` | `LEVEL_2_NUMERICAL` | `REF-OJA-1982` | \|\|w\|\|_2 in [0.98, 1.02]; angle error < 3 deg | `validation/plots/val-oja-001.svg` |
| `VAL-TDRL-001` | `MODEL-026` | `LEVEL_3_BEHAVIOR` | `REF-SCHULTZ-1997` | delta_CS > 0, delta_US -> 0, delta_omission < 0 | `validation/plots/val-tdrl-001.svg` |
| `VAL-KURAMOTO-001` | `MODEL-027` | `LEVEL_2_NUMERICAL` | `REF-KURAMOTO-1984` | Mean \|R_sim - R_analytic\| < 0.06 for K > 1.3*K_c | `validation/plots/val-kuramoto-001.svg` |
| `VAL-GRAPH-001` | `MODEL-028` | `LEVEL_2_NUMERICAL` | `REF-RUBINOV-2010` | Absolute metric error < 1e-9 | `validation/plots/val-graph-001.svg` |

#### D.2 — `8` Solver Numerik (`SOLVER-*`)

| Solver ID | Nama Metode | Orde Akurasi | Catatan Kestabilan | File Target (`W2-05`) |
|---|---|---|---|---|
| `SOLVER-FE` | Explicit Forward Euler | `O(h)` | Educational baseline; conditionally stable | `diagrams/numerical-and-dynamics/solver-fe.svg` |
| `SOLVER-RK4` | Classical 4th-order Runge–Kutta | `O(h⁴)` | Default for smooth ODE systems | `diagrams/numerical-and-dynamics/solver-rk4.svg` |
| `SOLVER-RK45` | Dormand–Prince Adaptive RK4(5) | `O(h⁵) local` | Adaptive step, atol 1e-6 / rtol 1e-5 | `diagrams/numerical-and-dynamics/solver-rk45.svg` |
| `SOLVER-RUSH-LARSEN` | Rush–Larsen Exponential Integrator | `O(h)–O(h²)` | Keeps gating variables in [0, 1] for stiff kinetics | `diagrams/numerical-and-dynamics/solver-rush-larsen.svg` |
| `SOLVER-EXACT-LIF` | Exact Linear Subthreshold Integration | `Exact (linear)` | Closed-form propagator with exact threshold crossing | `diagrams/numerical-and-dynamics/solver-exact-lif.svg` |
| `SOLVER-HYBRID-SPIKE` | Hybrid Sub-Stepped Integration with Spike Events | `O(h²)–O(h⁴)` | Threshold interpolation, reset & refractory clamp | `diagrams/numerical-and-dynamics/solver-hybrid-spike.svg` |
| `SOLVER-EULER-MARUYAMA` | Euler–Maruyama Stochastic Integrator | `Strong O(h^½)` | Seeded Gaussian increments for SDEs | `diagrams/numerical-and-dynamics/solver-euler-maruyama.svg` |
| `SOLVER-CRANK-NICOLSON` | Implicit Crank–Nicolson | `O(Δt², Δx²)` | Unconditionally stable for the cable equation | `diagrams/numerical-and-dynamics/solver-crank-nicolson.svg` |

### Lampiran E — Daftar Lengkap `127` Entitas Anatomi (`W2-06a` `115` GLB + `W2-09` `127` Mini-Atlas SVG)

| ID | Nama Struktur | Divisi | Centroid MNI (`mm`) | Mesh 3D Individual (`W2-06a`) | Kartu Mini-Atlas 2D (`W2-09`) |
|---|---|---|---|---|---|
| `ANAT-NERVOUS-SYSTEM` | Human Nervous System | `ROOT` | *(Agregat/PNS — non-MNI)* | *(Dirender via sub-bagian)* | `atlas-2d/anatomy-cards/anat-nervous-system.svg` |
| `ANAT-CNS` | Central Nervous System | `ROOT` | `[0.0, -15.0, 10.0]` | `models/studio-a/entities/anat-cns.glb` | `atlas-2d/anatomy-cards/anat-cns.svg` |
| `ANAT-PNS` | Peripheral Nervous System | `PERIPHERAL_NERVOUS_SYSTEM` | *(Agregat/PNS — non-MNI)* | *(Dirender via sub-bagian)* | `atlas-2d/anatomy-cards/anat-pns.svg` |
| `ANAT-ENCEPHALON` | Brain (Encephalon) | `ROOT` | `[0.0, -18.0, 15.0]` | `models/studio-a/entities/anat-encephalon.glb` | `atlas-2d/anatomy-cards/anat-encephalon.svg` |
| `ANAT-FOREBRAIN` | Forebrain (Prosencephalon) | `HEMISPHERES_COMMISSURES` | `[0.0, -10.0, 22.0]` | `models/studio-a/entities/anat-forebrain.glb` | `atlas-2d/anatomy-cards/anat-forebrain.svg` |
| `ANAT-TELENCEPHALON` | Telencephalon (Cerebrum) | `HEMISPHERES_COMMISSURES` | `[0.0, -8.0, 28.0]` | `models/studio-a/entities/anat-telencephalon.glb` | `atlas-2d/anatomy-cards/anat-telencephalon.svg` |
| `ANAT-DIENCEPHALON` | Diencephalon | `THALAMUS_HYPOTHALAMUS` | `[0.0, -16.0, 6.0]` | `models/studio-a/entities/anat-diencephalon.glb` | `atlas-2d/anatomy-cards/anat-diencephalon.svg` |
| `ANAT-LEFT-HEMISPHERE` | Left Cerebral Hemisphere | `HEMISPHERES_COMMISSURES` | `[-32.0, -18.0, 28.0]` | `models/studio-a/entities/anat-left-hemisphere.glb` | `atlas-2d/anatomy-cards/anat-left-hemisphere.svg` |
| `ANAT-RIGHT-HEMISPHERE` | Right Cerebral Hemisphere | `HEMISPHERES_COMMISSURES` | `[32.0, -18.0, 28.0]` | `models/studio-a/entities/anat-right-hemisphere.glb` | `atlas-2d/anatomy-cards/anat-right-hemisphere.svg` |
| `ANAT-CORPUS-CALLOSUM` | Corpus Callosum | `HEMISPHERES_COMMISSURES` | `[0.0, -12.0, 22.0]` | `models/studio-a/entities/anat-corpus-callosum.glb` | `atlas-2d/anatomy-cards/anat-corpus-callosum.svg` |
| `ANAT-ANTERIOR-COMMISSURE` | Anterior Commissure | `HEMISPHERES_COMMISSURES` | `[0.0, 2.0, -4.0]` | `models/studio-a/entities/anat-anterior-commissure.glb` | `atlas-2d/anatomy-cards/anat-anterior-commissure.svg` |
| `ANAT-POSTERIOR-COMMISSURE` | Posterior Commissure | `HEMISPHERES_COMMISSURES` | `[0.0, -28.0, -1.0]` | `models/studio-a/entities/anat-posterior-commissure.glb` | `atlas-2d/anatomy-cards/anat-posterior-commissure.svg` |
| `ANAT-FRONTAL-LOBE` | Frontal Lobe | `CEREBRAL_LOBES` | `[28.0, 28.0, 26.0]` | `models/studio-a/entities/anat-frontal-lobe.glb` | `atlas-2d/anatomy-cards/anat-frontal-lobe.svg` |
| `ANAT-PARIETAL-LOBE` | Parietal Lobe | `CEREBRAL_LOBES` | `[30.0, -45.0, 48.0]` | `models/studio-a/entities/anat-parietal-lobe.glb` | `atlas-2d/anatomy-cards/anat-parietal-lobe.svg` |
| `ANAT-TEMPORAL-LOBE` | Temporal Lobe | `CEREBRAL_LOBES` | `[48.0, -18.0, -12.0]` | `models/studio-a/entities/anat-temporal-lobe.glb` | `atlas-2d/anatomy-cards/anat-temporal-lobe.svg` |
| `ANAT-OCCIPITAL-LOBE` | Occipital Lobe | `CEREBRAL_LOBES` | `[18.0, -82.0, 8.0]` | `models/studio-a/entities/anat-occipital-lobe.glb` | `atlas-2d/anatomy-cards/anat-occipital-lobe.svg` |
| `ANAT-INSULAR-LOBE` | Insular Cortex (Insula) | `CEREBRAL_LOBES` | `[38.0, 6.0, 2.0]` | `models/studio-a/entities/anat-insular-lobe.glb` | `atlas-2d/anatomy-cards/anat-insular-lobe.svg` |
| `ANAT-LIMBIC-LOBE` | Limbic Lobe | `CEREBRAL_LOBES` | `[8.0, -15.0, 24.0]` | `models/studio-a/entities/anat-limbic-lobe.glb` | `atlas-2d/anatomy-cards/anat-limbic-lobe.svg` |
| `ANAT-PRECENTRAL-GYRUS` | Precentral Gyrus (Primary Motor Cortex, M1) | `GYRI_AND_SULCI` | `[-36.0, -18.0, 56.0]` | `models/studio-a/entities/anat-precentral-gyrus.glb` | `atlas-2d/anatomy-cards/anat-precentral-gyrus.svg` |
| `ANAT-POSTCENTRAL-GYRUS` | Postcentral Gyrus (Primary Somatosensory Cortex, S1) | `GYRI_AND_SULCI` | `[-42.0, -28.0, 54.0]` | `models/studio-a/entities/anat-postcentral-gyrus.glb` | `atlas-2d/anatomy-cards/anat-postcentral-gyrus.svg` |
| `ANAT-SUPERIOR-FRONTAL-GYRUS` | Superior Frontal Gyrus | `GYRI_AND_SULCI` | `[-18.0, 32.0, 46.0]` | `models/studio-a/entities/anat-superior-frontal-gyrus.glb` | `atlas-2d/anatomy-cards/anat-superior-frontal-gyrus.svg` |
| `ANAT-DLPFC` | Dorsolateral Prefrontal Cortex (dlPFC) | `CEREBRAL_CORTEX` | `[-42.0, 34.0, 28.0]` | `models/studio-a/entities/anat-dlpfc.glb` | `atlas-2d/anatomy-cards/anat-dlpfc.svg` |
| `ANAT-IFG-BROCA` | Inferior Frontal Gyrus (Pars Opercularis & Triangularis) | `GYRI_AND_SULCI` | `[-48.0, 20.0, 14.0]` | `models/studio-a/entities/anat-ifg-broca.glb` | `atlas-2d/anatomy-cards/anat-ifg-broca.svg` |
| `ANAT-OFC-VMPFC` | Orbitofrontal & Ventromedial Prefrontal Cortex (OFC / vmPFC) | `CEREBRAL_CORTEX` | `[12.0, 42.0, -14.0]` | `models/studio-a/entities/anat-ofc-vmpfc.glb` | `atlas-2d/anatomy-cards/anat-ofc-vmpfc.svg` |
| `ANAT-SUPERIOR-TEMPORAL-GYRUS` | Superior Temporal Gyrus & Primary Auditory Cortex (A1) | `GYRI_AND_SULCI` | `[-54.0, -22.0, 6.0]` | `models/studio-a/entities/anat-superior-temporal-gyrus.glb` | `atlas-2d/anatomy-cards/anat-superior-temporal-gyrus.svg` |
| `ANAT-FUSIFORM-GYRUS` | Fusiform (Occipitotemporal) Gyrus | `GYRI_AND_SULCI` | `[38.0, -52.0, -18.0]` | `models/studio-a/entities/anat-fusiform-gyrus.glb` | `atlas-2d/anatomy-cards/anat-fusiform-gyrus.svg` |
| `ANAT-ANGULAR-SUPRAMARGINAL` | Inferior Parietal Lobule (Angular & Supramarginal Gyri) | `GYRI_AND_SULCI` | `[-46.0, -54.0, 38.0]` | `models/studio-a/entities/anat-angular-supramarginal.glb` | `atlas-2d/anatomy-cards/anat-angular-supramarginal.svg` |
| `ANAT-CINGULATE-GYRUS` | Cingulate Gyrus (Anterior & Posterior Cingulate) | `GYRI_AND_SULCI` | `[0.0, 10.0, 32.0]` | `models/studio-a/entities/anat-cingulate-gyrus.glb` | `atlas-2d/anatomy-cards/anat-cingulate-gyrus.svg` |
| `ANAT-ACC` | Anterior Cingulate Cortex (ACC) | `CEREBRAL_CORTEX` | `[0.0, 26.0, 24.0]` | `models/studio-a/entities/anat-acc.glb` | `atlas-2d/anatomy-cards/anat-acc.svg` |
| `ANAT-PCC` | Posterior Cingulate Cortex & Precuneus (PCC) | `CEREBRAL_CORTEX` | `[0.0, -52.0, 28.0]` | `models/studio-a/entities/anat-pcc.glb` | `atlas-2d/anatomy-cards/anat-pcc.svg` |
| `ANAT-PARAHIPPOCAMPAL-GYRUS` | Parahippocampal Gyrus | `GYRI_AND_SULCI` | `[24.0, -28.0, -16.0]` | `models/studio-a/entities/anat-parahippocampal-gyrus.glb` | `atlas-2d/anatomy-cards/anat-parahippocampal-gyrus.svg` |
| `ANAT-CENTRAL-SULCUS` | Central Sulcus (of Rolando) | `GYRI_AND_SULCI` | `[-38.0, -22.0, 52.0]` | `models/studio-a/entities/anat-central-sulcus.glb` | `atlas-2d/anatomy-cards/anat-central-sulcus.svg` |
| `ANAT-LATERAL-SULCUS` | Lateral Sulcus (Sylvian Fissure) | `GYRI_AND_SULCI` | `[-46.0, 4.0, 4.0]` | `models/studio-a/entities/anat-lateral-sulcus.glb` | `atlas-2d/anatomy-cards/anat-lateral-sulcus.svg` |
| `ANAT-CALCARINE-SULCUS` | Calcarine Sulcus & Primary Visual Cortex (V1) | `GYRI_AND_SULCI` | `[12.0, -84.0, 4.0]` | `models/studio-a/entities/anat-calcarine-sulcus.glb` | `atlas-2d/anatomy-cards/anat-calcarine-sulcus.svg` |
| `ANAT-NEOCORTEX-L23` | Neocortical Supragranular Layers (Layers I–III) | `CEREBRAL_CORTEX` | *(Agregat/PNS — non-MNI)* | *(Dirender via sub-bagian)* | `atlas-2d/anatomy-cards/anat-neocortex-l23.svg` |
| `ANAT-NEOCORTEX-L456` | Neocortical Granular & Infragranular Layers (Layers IV–VI) | `CEREBRAL_CORTEX` | *(Agregat/PNS — non-MNI)* | *(Dirender via sub-bagian)* | `atlas-2d/anatomy-cards/anat-neocortex-l456.svg` |
| `ANAT-HIPPOCAMPAL-FORMATION` | Hippocampal Formation | `HIPPOCAMPAL_FORMATION` | `[26.0, -20.0, -14.0]` | `models/studio-a/entities/anat-hippocampal-formation.glb` | `atlas-2d/anatomy-cards/anat-hippocampal-formation.svg` |
| `ANAT-HIPPOCAMPUS` | Hippocampus Proper (Cornu Ammonis) | `HIPPOCAMPAL_FORMATION` | `[26.0, -21.0, -14.0]` | `models/studio-a/entities/anat-hippocampus.glb` | `atlas-2d/anatomy-cards/anat-hippocampus.svg` |
| `ANAT-DENTATE-GYRUS` | Dentate Gyrus (DG) | `HIPPOCAMPAL_FORMATION` | `[25.0, -19.0, -15.0]` | `models/studio-a/entities/anat-dentate-gyrus.glb` | `atlas-2d/anatomy-cards/anat-dentate-gyrus.svg` |
| `ANAT-HIPPOCAMPUS-CA3` | Hippocampal Subfield CA3 | `HIPPOCAMPAL_FORMATION` | `[24.0, -18.0, -13.0]` | `models/studio-a/entities/anat-hippocampus-ca3.glb` | `atlas-2d/anatomy-cards/anat-hippocampus-ca3.svg` |
| `ANAT-HIPPOCAMPUS-CA2` | Hippocampal Subfield CA2 | `HIPPOCAMPAL_FORMATION` | `[26.0, -19.0, -12.0]` | `models/studio-a/entities/anat-hippocampus-ca2.glb` | `atlas-2d/anatomy-cards/anat-hippocampus-ca2.svg` |
| `ANAT-HIPPOCAMPUS-CA1` | Hippocampal Subfield CA1 | `HIPPOCAMPAL_FORMATION` | `[27.0, -23.0, -14.0]` | `models/studio-a/entities/anat-hippocampus-ca1.glb` | `atlas-2d/anatomy-cards/anat-hippocampus-ca1.svg` |
| `ANAT-SUBICULUM` | Subiculum | `HIPPOCAMPAL_FORMATION` | `[23.0, -25.0, -16.0]` | `models/studio-a/entities/anat-subiculum.glb` | `atlas-2d/anatomy-cards/anat-subiculum.svg` |
| `ANAT-ENTORHINAL-CORTEX` | Entorhinal Cortex (EC) | `HIPPOCAMPAL_FORMATION` | `[22.0, -10.0, -26.0]` | `models/studio-a/entities/anat-entorhinal-cortex.glb` | `atlas-2d/anatomy-cards/anat-entorhinal-cortex.svg` |
| `ANAT-AMYGDALA` | Amygdaloid Complex (Amygdala) | `AMYGDALA_LIMBIC` | `[22.0, -4.0, -18.0]` | `models/studio-a/entities/anat-amygdala.glb` | `atlas-2d/anatomy-cards/anat-amygdala.svg` |
| `ANAT-AMYGDALA-BLA` | Basolateral Amygdala Complex (BLA) | `AMYGDALA_LIMBIC` | `[25.0, -4.0, -20.0]` | `models/studio-a/entities/anat-amygdala-bla.glb` | `atlas-2d/anatomy-cards/anat-amygdala-bla.svg` |
| `ANAT-AMYGDALA-CEA` | Central Nucleus of the Amygdala (CeA) | `AMYGDALA_LIMBIC` | `[20.0, -3.0, -15.0]` | `models/studio-a/entities/anat-amygdala-cea.glb` | `atlas-2d/anatomy-cards/anat-amygdala-cea.svg` |
| `ANAT-SEPTAL-NUCLEI` | Septal Nuclei (Medial Septum & Diagonal Band) | `AMYGDALA_LIMBIC` | `[0.0, 4.0, 2.0]` | `models/studio-a/entities/anat-septal-nuclei.glb` | `atlas-2d/anatomy-cards/anat-septal-nuclei.svg` |
| `ANAT-BASAL-GANGLIA` | Basal Ganglia Complex | `BASAL_GANGLIA` | `[18.0, 2.0, 4.0]` | `models/studio-a/entities/anat-basal-ganglia.glb` | `atlas-2d/anatomy-cards/anat-basal-ganglia.svg` |
| `ANAT-STRIATUM` | Striatum (Dorsal & Ventral) | `BASAL_GANGLIA` | `[18.0, 10.0, 6.0]` | `models/studio-a/entities/anat-striatum.glb` | `atlas-2d/anatomy-cards/anat-striatum.svg` |
| `ANAT-CAUDATE-NUCLEUS` | Caudate Nucleus | `BASAL_GANGLIA` | `[14.0, 12.0, 12.0]` | `models/studio-a/entities/anat-caudate-nucleus.glb` | `atlas-2d/anatomy-cards/anat-caudate-nucleus.svg` |
| `ANAT-PUTAMEN` | Putamen | `BASAL_GANGLIA` | `[26.0, 2.0, 2.0]` | `models/studio-a/entities/anat-putamen.glb` | `atlas-2d/anatomy-cards/anat-putamen.svg` |
| `ANAT-NUCLEUS-ACCUMBENS` | Nucleus Accumbens (Ventral Striatum, NAc) | `BASAL_GANGLIA` | `[10.0, 12.0, -8.0]` | `models/studio-a/entities/anat-nucleus-accumbens.glb` | `atlas-2d/anatomy-cards/anat-nucleus-accumbens.svg` |
| `ANAT-GPE` | Globus Pallidus Externus (GPe) | `BASAL_GANGLIA` | `[20.0, -2.0, 0.0]` | `models/studio-a/entities/anat-gpe.glb` | `atlas-2d/anatomy-cards/anat-gpe.svg` |
| `ANAT-GPI` | Globus Pallidus Internus (GPi) | `BASAL_GANGLIA` | `[16.0, -4.0, -2.0]` | `models/studio-a/entities/anat-gpi.glb` | `atlas-2d/anatomy-cards/anat-gpi.svg` |
| `ANAT-STN` | Subthalamic Nucleus (STN) | `BASAL_GANGLIA` | `[12.0, -13.0, -6.0]` | `models/studio-a/entities/anat-stn.glb` | `atlas-2d/anatomy-cards/anat-stn.svg` |
| `ANAT-SUBSTANTIA-NIGRA` | Substantia Nigra (SNc & SNr) | `BASAL_GANGLIA` | `[10.0, -18.0, -11.0]` | `models/studio-a/entities/anat-substantia-nigra.glb` | `atlas-2d/anatomy-cards/anat-substantia-nigra.svg` |
| `ANAT-THALAMUS` | Thalamus | `THALAMUS_HYPOTHALAMUS` | `[12.0, -18.0, 8.0]` | `models/studio-a/entities/anat-thalamus.glb` | `atlas-2d/anatomy-cards/anat-thalamus.svg` |
| `ANAT-THALAMUS-VPL` | Ventral Posterolateral Nucleus of Thalamus (VPL) | `THALAMUS_HYPOTHALAMUS` | `[18.0, -20.0, 6.0]` | `models/studio-a/entities/anat-thalamus-vpl.glb` | `atlas-2d/anatomy-cards/anat-thalamus-vpl.svg` |
| `ANAT-THALAMUS-VPM` | Ventral Posteromedial Nucleus of Thalamus (VPM) | `THALAMUS_HYPOTHALAMUS` | `[14.0, -19.0, 5.0]` | `models/studio-a/entities/anat-thalamus-vpm.glb` | `atlas-2d/anatomy-cards/anat-thalamus-vpm.svg` |
| `ANAT-THALAMUS-VL` | Ventral Lateral & Ventral Anterior Thalamic Nuclei (VL / VA) | `THALAMUS_HYPOTHALAMUS` | `[14.0, -12.0, 10.0]` | `models/studio-a/entities/anat-thalamus-vl.glb` | `atlas-2d/anatomy-cards/anat-thalamus-vl.svg` |
| `ANAT-LGN` | Lateral Geniculate Nucleus (LGN) | `THALAMUS_HYPOTHALAMUS` | `[22.0, -24.0, -2.0]` | `models/studio-a/entities/anat-lgn.glb` | `atlas-2d/anatomy-cards/anat-lgn.svg` |
| `ANAT-MGN` | Medial Geniculate Nucleus (MGN) | `THALAMUS_HYPOTHALAMUS` | `[16.0, -26.0, -4.0]` | `models/studio-a/entities/anat-mgn.glb` | `atlas-2d/anatomy-cards/anat-mgn.svg` |
| `ANAT-THALAMUS-MD` | Mediodorsal Nucleus of Thalamus (MD) | `THALAMUS_HYPOTHALAMUS` | `[6.0, -16.0, 10.0]` | `models/studio-a/entities/anat-thalamus-md.glb` | `atlas-2d/anatomy-cards/anat-thalamus-md.svg` |
| `ANAT-PULVINAR` | Pulvinar Nucleus | `THALAMUS_HYPOTHALAMUS` | `[16.0, -28.0, 8.0]` | `models/studio-a/entities/anat-pulvinar.glb` | `atlas-2d/anatomy-cards/anat-pulvinar.svg` |
| `ANAT-TRN` | Thalamic Reticular Nucleus (TRN) | `THALAMUS_HYPOTHALAMUS` | `[20.0, -16.0, 8.0]` | `models/studio-a/entities/anat-trn.glb` | `atlas-2d/anatomy-cards/anat-trn.svg` |
| `ANAT-HYPOTHALAMUS` | Hypothalamus | `THALAMUS_HYPOTHALAMUS` | `[4.0, -4.0, -10.0]` | `models/studio-a/entities/anat-hypothalamus.glb` | `atlas-2d/anatomy-cards/anat-hypothalamus.svg` |
| `ANAT-SCN` | Suprachiasmatic Nucleus (SCN) | `THALAMUS_HYPOTHALAMUS` | `[2.0, 2.0, -10.0]` | `models/studio-a/entities/anat-scn.glb` | `atlas-2d/anatomy-cards/anat-scn.svg` |
| `ANAT-PVN-HYPO` | Paraventricular Nucleus of Hypothalamus (PVN) | `THALAMUS_HYPOTHALAMUS` | `[3.0, -2.0, -6.0]` | `models/studio-a/entities/anat-pvn-hypo.glb` | `atlas-2d/anatomy-cards/anat-pvn-hypo.svg` |
| `ANAT-PITUITARY-GLAND` | Pituitary Gland (Hypophysis & Infundibulum) | `THALAMUS_HYPOTHALAMUS` | `[0.0, 2.0, -24.0]` | `models/studio-a/entities/anat-pituitary-gland.glb` | `atlas-2d/anatomy-cards/anat-pituitary-gland.svg` |
| `ANAT-CEREBELLUM` | Cerebellum | `CEREBELLUM` | `[22.0, -60.0, -32.0]` | `models/studio-a/entities/anat-cerebellum.glb` | `atlas-2d/anatomy-cards/anat-cerebellum.svg` |
| `ANAT-CEREBELLAR-CORTEX` | Cerebellar Cortex (Molecular, Purkinje & Granule Layers) | `CEREBELLUM` | `[24.0, -62.0, -30.0]` | `models/studio-a/entities/anat-cerebellar-cortex.glb` | `atlas-2d/anatomy-cards/anat-cerebellar-cortex.svg` |
| `ANAT-CEREBELLAR-VERMIS` | Cerebellar Vermis & Fastigial Zone | `CEREBELLUM` | `[0.0, -62.0, -28.0]` | `models/studio-a/entities/anat-cerebellar-vermis.glb` | `atlas-2d/anatomy-cards/anat-cerebellar-vermis.svg` |
| `ANAT-FLOCCULONODULAR-LOBE` | Flocculonodular Lobe (Vestibulocerebellum) | `CEREBELLUM` | `[20.0, -48.0, -42.0]` | `models/studio-a/entities/anat-flocculonodular-lobe.glb` | `atlas-2d/anatomy-cards/anat-flocculonodular-lobe.svg` |
| `ANAT-DENTATE-NUCLEUS` | Deep Cerebellar Nuclei (Dentate, Interposed & Fastigial) | `CEREBELLUM` | `[16.0, -56.0, -34.0]` | `models/studio-a/entities/anat-dentate-nucleus.glb` | `atlas-2d/anatomy-cards/anat-dentate-nucleus.svg` |
| `ANAT-SUPERIOR-CEREBELLAR-PEDUNCLE` | Cerebellar Peduncles (Superior, Middle & Inferior) | `CEREBELLUM` | `[14.0, -44.0, -28.0]` | `models/studio-a/entities/anat-superior-cerebellar-peduncle.glb` | `atlas-2d/anatomy-cards/anat-superior-cerebellar-peduncle.svg` |
| `ANAT-HINDBRAIN` | Hindbrain (Rhombencephalon) | `BRAINSTEM` | `[0.0, -38.0, -32.0]` | `models/studio-a/entities/anat-hindbrain.glb` | `atlas-2d/anatomy-cards/anat-hindbrain.svg` |
| `ANAT-MIDBRAIN` | Midbrain (Mesencephalon) | `BRAINSTEM` | `[0.0, -22.0, -10.0]` | `models/studio-a/entities/anat-midbrain.glb` | `atlas-2d/anatomy-cards/anat-midbrain.svg` |
| `ANAT-SUPERIOR-COLLICULUS` | Superior Colliculus | `BRAINSTEM` | `[6.0, -28.0, -4.0]` | `models/studio-a/entities/anat-superior-colliculus.glb` | `atlas-2d/anatomy-cards/anat-superior-colliculus.svg` |
| `ANAT-INFERIOR-COLLICULUS` | Inferior Colliculus | `BRAINSTEM` | `[6.0, -34.0, -10.0]` | `models/studio-a/entities/anat-inferior-colliculus.glb` | `atlas-2d/anatomy-cards/anat-inferior-colliculus.svg` |
| `ANAT-VTA` | Ventral Tegmental Area (VTA) | `BRAINSTEM` | `[4.0, -16.0, -12.0]` | `models/studio-a/entities/anat-vta.glb` | `atlas-2d/anatomy-cards/anat-vta.svg` |
| `ANAT-PAG` | Periaqueductal Gray (PAG) | `BRAINSTEM` | `[0.0, -28.0, -8.0]` | `models/studio-a/entities/anat-pag.glb` | `atlas-2d/anatomy-cards/anat-pag.svg` |
| `ANAT-PONS` | Pons | `BRAINSTEM` | `[0.0, -28.0, -28.0]` | `models/studio-a/entities/anat-pons.glb` | `atlas-2d/anatomy-cards/anat-pons.svg` |
| `ANAT-LOCUS-COERULEUS` | Locus Coeruleus (LC) | `BRAINSTEM` | `[4.0, -36.0, -24.0]` | `models/studio-a/entities/anat-locus-coeruleus.glb` | `atlas-2d/anatomy-cards/anat-locus-coeruleus.svg` |
| `ANAT-RAPHE-NUCLEI` | Raphe Nuclei (Dorsal & Median Raphe) | `BRAINSTEM` | `[0.0, -28.0, -18.0]` | `models/studio-a/entities/anat-raphe-nuclei.glb` | `atlas-2d/anatomy-cards/anat-raphe-nuclei.svg` |
| `ANAT-MEDULLA-OBLONGATA` | Medulla Oblongata | `BRAINSTEM` | `[0.0, -42.0, -46.0]` | `models/studio-a/entities/anat-medulla-oblongata.glb` | `atlas-2d/anatomy-cards/anat-medulla-oblongata.svg` |
| `ANAT-NTS` | Nucleus of the Solitary Tract (NTS) | `BRAINSTEM` | `[4.0, -42.0, -44.0]` | `models/studio-a/entities/anat-nts.glb` | `atlas-2d/anatomy-cards/anat-nts.svg` |
| `ANAT-VESTIBULAR-NUCLEI` | Vestibular Nuclear Complex (Superior, Lateral, Medial, Inferior) | `BRAINSTEM` | `[10.0, -40.0, -36.0]` | `models/studio-a/entities/anat-vestibular-nuclei.glb` | `atlas-2d/anatomy-cards/anat-vestibular-nuclei.svg` |
| `ANAT-VENTRICULAR-SYSTEM` | Ventricular System & Choroid Plexus | `VENTRICULAR_MENINGEAL` | `[0.0, -18.0, 12.0]` | `models/studio-a/entities/anat-ventricular-system.glb` | `atlas-2d/anatomy-cards/anat-ventricular-system.svg` |
| `ANAT-LATERAL-VENTRICLES` | Lateral Ventricles (Left & Right) | `VENTRICULAR_MENINGEAL` | `[14.0, -16.0, 18.0]` | `models/studio-a/entities/anat-lateral-ventricles.glb` | `atlas-2d/anatomy-cards/anat-lateral-ventricles.svg` |
| `ANAT-THIRD-VENTRICLE` | Third Ventricle & Cerebral Aqueduct | `VENTRICULAR_MENINGEAL` | `[0.0, -14.0, 2.0]` | `models/studio-a/entities/anat-third-ventricle.glb` | `atlas-2d/anatomy-cards/anat-third-ventricle.svg` |
| `ANAT-FOURTH-VENTRICLE` | Fourth Ventricle | `VENTRICULAR_MENINGEAL` | `[0.0, -42.0, -32.0]` | `models/studio-a/entities/anat-fourth-ventricle.glb` | `atlas-2d/anatomy-cards/anat-fourth-ventricle.svg` |
| `ANAT-MENINGES-BBB` | Cranial Meninges (Dura, Arachnoid, Pia) & Blood-Brain Barrier | `VENTRICULAR_MENINGEAL` | *(Agregat/PNS — non-MNI)* | *(Dirender via sub-bagian)* | `atlas-2d/anatomy-cards/anat-meninges-bbb.svg` |
| `ANAT-SPINAL-CORD` | Spinal Cord (Cervical, Thoracic, Lumbar, Sacral) | `SPINAL_CORD` | `[0.0, -46.0, -75.0]` | `models/studio-a/entities/anat-spinal-cord.glb` | `atlas-2d/anatomy-cards/anat-spinal-cord.svg` |
| `ANAT-SPINAL-DORSAL-HORN` | Spinal Cord Dorsal Horn (Rexed Laminae I–VI) | `SPINAL_CORD` | *(Agregat/PNS — non-MNI)* | *(Dirender via sub-bagian)* | `atlas-2d/anatomy-cards/anat-spinal-dorsal-horn.svg` |
| `ANAT-SPINAL-VENTRAL-HORN` | Spinal Cord Ventral & Lateral Horns (Rexed Laminae VII–IX) | `SPINAL_CORD` | *(Agregat/PNS — non-MNI)* | *(Dirender via sub-bagian)* | `atlas-2d/anatomy-cards/anat-spinal-ventral-horn.svg` |
| `ANAT-CORTICOSPINAL-TRACT` | Lateral & Anterior Corticospinal (Pyramidal) Tracts | `WHITE_MATTER_TRACTS` | *(Agregat/PNS — non-MNI)* | *(Dirender via sub-bagian)* | `atlas-2d/anatomy-cards/anat-corticospinal-tract.svg` |
| `ANAT-SPINOTHALAMIC-TRACT` | Spinothalamic (Anterolateral) & Dorsal Column-Medial Lemniscus Tracts | `WHITE_MATTER_TRACTS` | *(Agregat/PNS — non-MNI)* | *(Dirender via sub-bagian)* | `atlas-2d/anatomy-cards/anat-spinothalamic-tract.svg` |
| `ANAT-DRG` | Dorsal Root Ganglia (DRG) & Spinal Nerves | `PERIPHERAL_NERVOUS_SYSTEM` | *(Agregat/PNS — non-MNI)* | *(Dirender via sub-bagian)* | `atlas-2d/anatomy-cards/anat-drg.svg` |
| `ANAT-SYMPATHETIC-CHAIN` | Sympathetic Paravertebral & Prevertebral Ganglia | `PERIPHERAL_NERVOUS_SYSTEM` | *(Agregat/PNS — non-MNI)* | *(Dirender via sub-bagian)* | `atlas-2d/anatomy-cards/anat-sympathetic-chain.svg` |
| `ANAT-PARASYMPATHETIC-ENTERIC` | Parasympathetic Terminal Ganglia & Enteric Nervous System | `PERIPHERAL_NERVOUS_SYSTEM` | *(Agregat/PNS — non-MNI)* | *(Dirender via sub-bagian)* | `atlas-2d/anatomy-cards/anat-parasympathetic-enteric.svg` |
| `ANAT-CN-I` | Cranial Nerve I — Olfactory Nerve & Bulb | `CRANIAL_NERVES` | `[8.0, 36.0, -22.0]` | `models/studio-a/entities/anat-cn-i.glb` | `atlas-2d/anatomy-cards/anat-cn-i.svg` |
| `ANAT-CN-II` | Cranial Nerve II — Optic Nerve, Chiasm & Tract | `CRANIAL_NERVES` | `[8.0, 8.0, -16.0]` | `models/studio-a/entities/anat-cn-ii.glb` | `atlas-2d/anatomy-cards/anat-cn-ii.svg` |
| `ANAT-CN-III` | Cranial Nerve III — Oculomotor Nerve | `CRANIAL_NERVES` | `[4.0, -18.0, -16.0]` | `models/studio-a/entities/anat-cn-iii.glb` | `atlas-2d/anatomy-cards/anat-cn-iii.svg` |
| `ANAT-CN-IV` | Cranial Nerve IV — Trochlear Nerve | `CRANIAL_NERVES` | `[4.0, -28.0, -14.0]` | `models/studio-a/entities/anat-cn-iv.glb` | `atlas-2d/anatomy-cards/anat-cn-iv.svg` |
| `ANAT-CN-V` | Cranial Nerve V — Trigeminal Nerve & Ganglion | `CRANIAL_NERVES` | `[20.0, -14.0, -24.0]` | `models/studio-a/entities/anat-cn-v.glb` | `atlas-2d/anatomy-cards/anat-cn-v.svg` |
| `ANAT-CN-VI` | Cranial Nerve VI — Abducens Nerve | `CRANIAL_NERVES` | `[4.0, -32.0, -34.0]` | `models/studio-a/entities/anat-cn-vi.glb` | `atlas-2d/anatomy-cards/anat-cn-vi.svg` |
| `ANAT-CN-VII` | Cranial Nerve VII — Facial Nerve | `CRANIAL_NERVES` | `[14.0, -34.0, -36.0]` | `models/studio-a/entities/anat-cn-vii.glb` | `atlas-2d/anatomy-cards/anat-cn-vii.svg` |
| `ANAT-CN-VIII` | Cranial Nerve VIII — Vestibulocochlear Nerve | `CRANIAL_NERVES` | `[18.0, -36.0, -36.0]` | `models/studio-a/entities/anat-cn-viii.glb` | `atlas-2d/anatomy-cards/anat-cn-viii.svg` |
| `ANAT-CN-IX` | Cranial Nerve IX — Glossopharyngeal Nerve | `CRANIAL_NERVES` | `[12.0, -40.0, -44.0]` | `models/studio-a/entities/anat-cn-ix.glb` | `atlas-2d/anatomy-cards/anat-cn-ix.svg` |
| `ANAT-CN-X` | Cranial Nerve X — Vagus Nerve | `CRANIAL_NERVES` | `[10.0, -42.0, -46.0]` | `models/studio-a/entities/anat-cn-x.glb` | `atlas-2d/anatomy-cards/anat-cn-x.svg` |
| `ANAT-CN-XI` | Cranial Nerve XI — Accessory Nerve | `CRANIAL_NERVES` | `[8.0, -44.0, -54.0]` | `models/studio-a/entities/anat-cn-xi.glb` | `atlas-2d/anatomy-cards/anat-cn-xi.svg` |
| `ANAT-CN-XII` | Cranial Nerve XII — Hypoglossal Nerve | `CRANIAL_NERVES` | `[4.0, -42.0, -48.0]` | `models/studio-a/entities/anat-cn-xii.glb` | `atlas-2d/anatomy-cards/anat-cn-xii.svg` |
| `ANAT-INTERNAL-CAPSULE` | Internal Capsule (Anterior Limb, Genu & Posterior Limb) | `WHITE_MATTER_TRACTS` | `[20.0, -8.0, 8.0]` | `models/studio-a/entities/anat-internal-capsule.glb` | `atlas-2d/anatomy-cards/anat-internal-capsule.svg` |
| `ANAT-ARCUATE-FASCICULUS` | Arcuate Fasciculus & Superior Longitudinal Fasciculus (SLF) | `WHITE_MATTER_TRACTS` | `[-38.0, -24.0, 26.0]` | `models/studio-a/entities/anat-arcuate-fasciculus.glb` | `atlas-2d/anatomy-cards/anat-arcuate-fasciculus.svg` |
| `ANAT-UNCINATE-FASCICULUS` | Uncinate Fasciculus | `WHITE_MATTER_TRACTS` | `[30.0, 12.0, -14.0]` | `models/studio-a/entities/anat-uncinate-fasciculus.glb` | `atlas-2d/anatomy-cards/anat-uncinate-fasciculus.svg` |
| `ANAT-CINGULUM-BUNDLE` | Cingulum Bundle | `WHITE_MATTER_TRACTS` | `[8.0, -18.0, 28.0]` | `models/studio-a/entities/anat-cingulum-bundle.glb` | `atlas-2d/anatomy-cards/anat-cingulum-bundle.svg` |
| `ANAT-FORNIX` | Fornix (Crus, Body & Columns) | `WHITE_MATTER_TRACTS` | `[4.0, -8.0, 10.0]` | `models/studio-a/entities/anat-fornix.glb` | `atlas-2d/anatomy-cards/anat-fornix.svg` |
| `ANAT-MAMMILLARY-BODIES` | Mammillary Bodies & Mammillothalamic Tract | `THALAMUS_HYPOTHALAMUS` | `[4.0, -10.0, -14.0]` | `models/studio-a/entities/anat-mammillary-bodies.glb` | `atlas-2d/anatomy-cards/anat-mammillary-bodies.svg` |
| `ANAT-EPITHALAMUS-HABENULA` | Epithalamus (Pineal Gland & Lateral/Medial Habenula) | `THALAMUS_HYPOTHALAMUS` | `[4.0, -24.0, 2.0]` | `models/studio-a/entities/anat-epithalamus-habenula.glb` | `atlas-2d/anatomy-cards/anat-epithalamus-habenula.svg` |
| `ANAT-NUCLEUS-BASALIS` | Basal Forebrain Cholinergic Complex (Nucleus Basalis of Meynert) | `AMYGDALA_LIMBIC` | `[16.0, 0.0, -8.0]` | `models/studio-a/entities/anat-nucleus-basalis.glb` | `atlas-2d/anatomy-cards/anat-nucleus-basalis.svg` |
| `ANAT-RED-NUCLEUS` | Red Nucleus (Nucleus Ruber) | `BRAINSTEM` | `[6.0, -20.0, -8.0]` | `models/studio-a/entities/anat-red-nucleus.glb` | `atlas-2d/anatomy-cards/anat-red-nucleus.svg` |
| `ANAT-INFERIOR-OLIVE` | Inferior Olivary Complex | `BRAINSTEM` | `[6.0, -38.0, -46.0]` | `models/studio-a/entities/anat-inferior-olive.glb` | `atlas-2d/anatomy-cards/anat-inferior-olive.svg` |
| `ANAT-RETINA` | Neural Retina (Photoreceptor, Bipolar, Amacrine & Ganglion Layers) | `PERIPHERAL_NERVOUS_SYSTEM` | `[24.0, 56.0, -14.0]` | `models/studio-a/entities/anat-retina.glb` | `atlas-2d/anatomy-cards/anat-retina.svg` |
| `ANAT-COCHLEA-ORGAN-CORTI` | Cochlea & Organ of Corti | `PERIPHERAL_NERVOUS_SYSTEM` | `[28.0, -32.0, -36.0]` | `models/studio-a/entities/anat-cochlea-organ-corti.glb` | `atlas-2d/anatomy-cards/anat-cochlea-organ-corti.svg` |
| `ANAT-VISUAL-MT-V5` | Middle Temporal Visual Area (V5 / MT) | `CEREBRAL_CORTEX` | `[44.0, -68.0, 4.0]` | `models/studio-a/entities/anat-visual-mt-v5.glb` | `atlas-2d/anatomy-cards/anat-visual-mt-v5.svg` |
| `ANAT-FEF-IPS` | Frontal Eye Fields (FEF) & Intraparietal Sulcus (IPS) | `CEREBRAL_CORTEX` | `[-30.0, -6.0, 50.0]` | `models/studio-a/entities/anat-fef-ips.glb` | `atlas-2d/anatomy-cards/anat-fef-ips.svg` |

### Lampiran F — Daftar Lengkap `30` Entitas Seluler (`W2-06b`) & `51` Molekul Non-NT/PEP (`W2-10`)

#### F.1 — `30` Entitas Seluler (`CELL-*` -> `public/assets/models/studio-b/entities/`)

| ID | Nama Sel | Kelas / Kategori | Skala | File Target 3D Individual (`W2-06b`) |
|---|---|---|---|---|
| `CELL-PYRAMIDAL-L23` | Neocortical Layer 2/3 Pyramidal Neuron | `EXCITATORY_NEURON` | `L3` | `models/studio-b/entities/cell-pyramidal-l23.glb` |
| `CELL-PYRAMIDAL-L5` | Neocortical Layer 5 Thick-Tufted Pyramidal Neuron | `EXCITATORY_NEURON` | `L3` | `models/studio-b/entities/cell-pyramidal-l5.glb` |
| `CELL-STELLATE-L4` | Neocortical Layer 4 Spiny Stellate Neuron | `EXCITATORY_NEURON` | `L3` | `models/studio-b/entities/cell-stellate-l4.glb` |
| `CELL-PYRAMIDAL-L6` | Neocortical Layer 6 Corticothalamic Pyramidal Neuron | `EXCITATORY_NEURON` | `L3` | `models/studio-b/entities/cell-pyramidal-l6.glb` |
| `CELL-PYRAMIDAL-CA1` | Hippocampal CA1 Pyramidal Neuron | `EXCITATORY_NEURON` | `L3` | `models/studio-b/entities/cell-pyramidal-ca1.glb` |
| `CELL-PYRAMIDAL-CA3` | Hippocampal CA3 Pyramidal Neuron | `EXCITATORY_NEURON` | `L3` | `models/studio-b/entities/cell-pyramidal-ca3.glb` |
| `CELL-GRANULE-DG` | Dentate Gyrus Granule Neuron | `EXCITATORY_NEURON` | `L3` | `models/studio-b/entities/cell-granule-dg.glb` |
| `CELL-INTERNEURON-PV-BASKET` | Parvalbumin (PV+) Fast-Spiking Basket Interneuron | `INHIBITORY_INTERNEURON` | `L3` | `models/studio-b/entities/cell-interneuron-pv-basket.glb` |
| `CELL-INTERNEURON-PV-CHANDELIER` | Parvalbumin (PV+) Chandelier (Axo-Axonic) Interneuron | `INHIBITORY_INTERNEURON` | `L3` | `models/studio-b/entities/cell-interneuron-pv-chandelier.glb` |
| `CELL-INTERNEURON-SST` | Somatostatin (SST+) Martinotti Interneuron | `INHIBITORY_INTERNEURON` | `L3` | `models/studio-b/entities/cell-interneuron-sst.glb` |
| `CELL-INTERNEURON-VIP` | VIP+ Disinhibitory Interneuron | `INHIBITORY_INTERNEURON` | `L3` | `models/studio-b/entities/cell-interneuron-vip.glb` |
| `CELL-PURKINJE` | Cerebellar Purkinje Neuron | `INHIBITORY_INTERNEURON` | `L3` | `models/studio-b/entities/cell-purkinje.glb` |
| `CELL-GRANULE-CEREB` | Cerebellar Granule Neuron | `EXCITATORY_NEURON` | `L3` | `models/studio-b/entities/cell-granule-cereb.glb` |
| `CELL-GOLGI-CEREB` | Cerebellar Golgi Interneuron | `INHIBITORY_INTERNEURON` | `L3` | `models/studio-b/entities/cell-golgi-cereb.glb` |
| `CELL-MSN-D1` | Striatal Direct-Pathway D1 Medium Spiny Neuron (dMSN) | `INHIBITORY_INTERNEURON` | `L3` | `models/studio-b/entities/cell-msn-d1.glb` |
| `CELL-MSN-D2` | Striatal Indirect-Pathway D2 Medium Spiny Neuron (iMSN) | `INHIBITORY_INTERNEURON` | `L3` | `models/studio-b/entities/cell-msn-d2.glb` |
| `CELL-MOTOR-ALPHA` | Spinal Alpha Motor Neuron | `SENSORY_MOTOR_NEURON` | `L3` | `models/studio-b/entities/cell-motor-alpha.glb` |
| `CELL-SENSORY-DRG` | Dorsal Root Ganglion Pseudounipolar Sensory Neuron | `SENSORY_MOTOR_NEURON` | `L3` | `models/studio-b/entities/cell-sensory-drg.glb` |
| `CELL-RETINAL-GANGLION` | Retinal Ganglion Cell (M, P & Melanopsin ipRGC) | `SENSORY_MOTOR_NEURON` | `L3` | `models/studio-b/entities/cell-retinal-ganglion.glb` |
| `CELL-THALAMOCORTICAL-RELAY` | Thalamocortical Relay Neuron | `EXCITATORY_NEURON` | `L3` | `models/studio-b/entities/cell-thalamocortical-relay.glb` |
| `CELL-TRN-GABA` | Thalamic Reticular Nucleus (TRN) GABAergic Neuron | `INHIBITORY_INTERNEURON` | `L3` | `models/studio-b/entities/cell-trn-gaba.glb` |
| `CELL-DOPAMINE-VTA-SNC` | Midbrain Dopaminergic Neuron (VTA & SNc) | `MODULATORY_NEURON` | `L3` | `models/studio-b/entities/cell-dopamine-vta-snc.glb` |
| `CELL-ASTROCYTE-PROTOPLASMIC` | Protoplasmic Astrocyte (Gray Matter) | `CNS_GLIA` | `L3` | `models/studio-b/entities/cell-astrocyte-protoplasmic.glb` |
| `CELL-ASTROCYTE-FIBROUS` | Fibrous Astrocyte (White Matter) | `CNS_GLIA` | `L3` | `models/studio-b/entities/cell-astrocyte-fibrous.glb` |
| `CELL-OLIGODENDROCYTE` | Myelinating Oligodendrocyte | `CNS_GLIA` | `L3` | `models/studio-b/entities/cell-oligodendrocyte.glb` |
| `CELL-SCHWANN` | Peripheral Myelinating Schwann Cell | `PNS_GLIA` | `L3` | `models/studio-b/entities/cell-schwann.glb` |
| `CELL-MICROGLIA` | CNS Parenchymal Microglia | `CNS_GLIA` | `L3` | `models/studio-b/entities/cell-microglia.glb` |
| `CELL-EPENDYMAL` | Ventricular Ciliated Ependymal Cell | `CNS_GLIA` | `L3` | `models/studio-b/entities/cell-ependymal.glb` |
| `CELL-COMP-DENDRITIC-SPINE` | Dendritic Spine & Postsynaptic Density (PSD) Compartment | `SUBCELLULAR_COMPARTMENT` | `L2` | `models/studio-b/entities/cell-comp-dendritic-spine.glb` |
| `CELL-COMP-AIS` | Axon Initial Segment (AIS) & Node of Ranvier Compartment | `SUBCELLULAR_COMPARTMENT` | `L2` | `models/studio-b/entities/cell-comp-ais.glb` |

#### F.2 — `51` Entitas Molekuler Non-NT/PEP (`MOL-*` -> `public/assets/cards/molecules/`)

*(Catatan: 8 `MOL-NT-*` dan 6 `MOL-PEP-*` sudah memiliki kartu struktur 2D di Wave 1 `public/assets/illustrations/transmitters/chem-*.svg`, sehingga 51 file berikut menggenapkan cakupan 2D menjadi `65/65` = 100%.)*

| ID | Nama Entitas Molekuler | Kelas Molekuler | File Target Kartu Topologi 2D (`W2-10`) |
|---|---|---|---|
| `MOL-CH-NAV1-1` | Voltage-Gated Sodium Channel NaV1.1 | `VOLTAGE_GATED_CHANNEL` | `cards/molecules/mol-ch-nav1-1.svg` |
| `MOL-CH-NAV1-2` | Voltage-Gated Sodium Channel NaV1.2 | `VOLTAGE_GATED_CHANNEL` | `cards/molecules/mol-ch-nav1-2.svg` |
| `MOL-CH-NAV1-6` | Voltage-Gated Sodium Channel NaV1.6 | `VOLTAGE_GATED_CHANNEL` | `cards/molecules/mol-ch-nav1-6.svg` |
| `MOL-CH-NAV1-7` | Peripheral Nociceptive Sodium Channel NaV1.7 | `VOLTAGE_GATED_CHANNEL` | `cards/molecules/mol-ch-nav1-7.svg` |
| `MOL-CH-KV1-1` | Low-Threshold Delayed-Rectifier Potassium Channel Kv1.1 | `VOLTAGE_GATED_CHANNEL` | `cards/molecules/mol-ch-kv1-1.svg` |
| `MOL-CH-KV2-1` | Somatic Delayed-Rectifier Potassium Channel Kv2.1 | `VOLTAGE_GATED_CHANNEL` | `cards/molecules/mol-ch-kv2-1.svg` |
| `MOL-CH-KV3-1` | Ultra-Fast Repolarizing Potassium Channel Kv3.1 | `VOLTAGE_GATED_CHANNEL` | `cards/molecules/mol-ch-kv3-1.svg` |
| `MOL-CH-KV4-2` | Transient A-Type Potassium Channel Kv4.2 (I_A) | `VOLTAGE_GATED_CHANNEL` | `cards/molecules/mol-ch-kv4-2.svg` |
| `MOL-CH-KV7-2` | Muscarinic-Sensitive M-Current Channel Kv7.2/7.3 (I_M) | `VOLTAGE_GATED_CHANNEL` | `cards/molecules/mol-ch-kv7-2.svg` |
| `MOL-CH-CAV1-2` | L-Type Voltage-Gated Calcium Channel CaV1.2 | `VOLTAGE_GATED_CHANNEL` | `cards/molecules/mol-ch-cav1-2.svg` |
| `MOL-CH-CAV2-1` | P/Q-Type Presynaptic Calcium Channel CaV2.1 | `VOLTAGE_GATED_CHANNEL` | `cards/molecules/mol-ch-cav2-1.svg` |
| `MOL-CH-CAV2-2` | N-Type Presynaptic Calcium Channel CaV2.2 | `VOLTAGE_GATED_CHANNEL` | `cards/molecules/mol-ch-cav2-2.svg` |
| `MOL-CH-CAV3-1` | Low-Threshold T-Type Calcium Channel CaV3.1 (I_T) | `VOLTAGE_GATED_CHANNEL` | `cards/molecules/mol-ch-cav3-1.svg` |
| `MOL-CH-HCN1` | Hyperpolarization-Activated Cyclic-Nucleotide Channel HCN1/2 (I_h) | `VOLTAGE_GATED_CHANNEL` | `cards/molecules/mol-ch-hcn1.svg` |
| `MOL-CH-K2P-LEAK` | Two-Pore-Domain Background Leak Potassium Channel (K2P / TREK / TASK) | `VOLTAGE_GATED_CHANNEL` | `cards/molecules/mol-ch-k2p-leak.svg` |
| `MOL-REC-AMPAR` | AMPA Ionotropic Glutamate Receptor (GluA1–GluA4) | `LIGAND_GATED_RECEPTOR` | `cards/molecules/mol-rec-ampar.svg` |
| `MOL-REC-NMDAR` | NMDA Coincidence-Detector Glutamate Receptor (GluN1/GluN2A-B) | `LIGAND_GATED_RECEPTOR` | `cards/molecules/mol-rec-nmdar.svg` |
| `MOL-REC-KAINATE` | Kainate Ionotropic Glutamate Receptor (GluK1–GluK5) | `LIGAND_GATED_RECEPTOR` | `cards/molecules/mol-rec-kainate.svg` |
| `MOL-REC-GABAA` | GABA_A Ionotropic Chloride Receptor Channel | `LIGAND_GATED_RECEPTOR` | `cards/molecules/mol-rec-gabaa.svg` |
| `MOL-REC-NACHR-A7` | Nicotinic Acetylcholine Receptor (Alpha-7 & Alpha4-Beta2) | `LIGAND_GATED_RECEPTOR` | `cards/molecules/mol-rec-nachr-a7.svg` |
| `MOL-REC-5HT3` | Ionotropic Serotonin 5-HT3 Receptor | `LIGAND_GATED_RECEPTOR` | `cards/molecules/mol-rec-5ht3.svg` |
| `MOL-REC-GLYCINE` | Inhibitory Glycine Receptor Channel (GlyR) | `LIGAND_GATED_RECEPTOR` | `cards/molecules/mol-rec-glycine.svg` |
| `MOL-REC-P2X7` | Purinergic ATP-Gated Ionotropic Receptor (P2X4 / P2X7) | `LIGAND_GATED_RECEPTOR` | `cards/molecules/mol-rec-p2x7.svg` |
| `MOL-REC-MGLUR1-5` | Group I Metabotropic Glutamate Receptors (mGluR1 / mGluR5) | `METABOTROPIC_GPCR` | `cards/molecules/mol-rec-mglur1-5.svg` |
| `MOL-REC-MGLUR2-3` | Group II/III Presynaptic Metabotropic Glutamate Receptors (mGluR2/3) | `METABOTROPIC_GPCR` | `cards/molecules/mol-rec-mglur2-3.svg` |
| `MOL-REC-GABAB` | Metabotropic GABA_B Receptor (GABBR1 / GABBR2) | `METABOTROPIC_GPCR` | `cards/molecules/mol-rec-gabab.svg` |
| `MOL-REC-DRD1` | Dopamine D1-Class Receptor (D1 / D5) | `METABOTROPIC_GPCR` | `cards/molecules/mol-rec-drd1.svg` |
| `MOL-REC-DRD2` | Dopamine D2-Class Receptor (D2 / D3 / D4) | `METABOTROPIC_GPCR` | `cards/molecules/mol-rec-drd2.svg` |
| `MOL-REC-ADRENERGIC-B1` | Noradrenergic Beta-1 & Alpha-2 Receptors | `METABOTROPIC_GPCR` | `cards/molecules/mol-rec-adrenergic-b1.svg` |
| `MOL-REC-MUSCARINIC-M1` | Muscarinic Acetylcholine Receptors (M1 Gq / M2 Gi) | `METABOTROPIC_GPCR` | `cards/molecules/mol-rec-muscarinic-m1.svg` |
| `MOL-REC-5HT1A-2A` | Serotonergic 5-HT1A (Gi) & 5-HT2A (Gq) Receptors | `METABOTROPIC_GPCR` | `cards/molecules/mol-rec-5ht1a-2a.svg` |
| `MOL-REC-CB1` | Endocannabinoid CB1 Presynaptic Receptor | `METABOTROPIC_GPCR` | `cards/molecules/mol-rec-cb1.svg` |
| `MOL-REC-MOR-OREXIN` | Mu-Opioid (MOR Gi) & Orexin (OX1/OX2 Gq) Peptide GPCRs | `METABOTROPIC_GPCR` | `cards/molecules/mol-rec-mor-orexin.svg` |
| `MOL-PUMP-NAK-ATPASE` | Electrogenic Na+/K+-ATPase Pump (Alpha-3 Neuronal / Alpha-2 Glial) | `TRANSPORTER_OR_PUMP` | `cards/molecules/mol-pump-nak-atpase.svg` |
| `MOL-PUMP-PMCA-NCX` | Plasma Membrane Ca2+-ATPase (PMCA) & Na+/Ca2+ Exchanger (NCX) | `TRANSPORTER_OR_PUMP` | `cards/molecules/mol-pump-pmca-ncx.svg` |
| `MOL-TRANS-KCC2-NKCC1` | Cation-Chloride Cotransporters KCC2 & NKCC1 | `TRANSPORTER_OR_PUMP` | `cards/molecules/mol-trans-kcc2-nkcc1.svg` |
| `MOL-TRANS-EAAT2` | Excitatory Amino Acid Transporters EAAT1 (GLAST) & EAAT2 (GLT-1) | `TRANSPORTER_OR_PUMP` | `cards/molecules/mol-trans-eaat2.svg` |
| `MOL-TRANS-GAT1` | GABA Plasma-Membrane Transporters GAT-1 & GAT-3 | `TRANSPORTER_OR_PUMP` | `cards/molecules/mol-trans-gat1.svg` |
| `MOL-TRANS-MONOAMINE` | Monoamine Plasma-Membrane Transporters (DAT, SERT, NET) | `TRANSPORTER_OR_PUMP` | `cards/molecules/mol-trans-monoamine.svg` |
| `MOL-TRANS-VESICULAR` | Vesicular Neurotransmitter Transporters (VGLUT1/2, VGAT, VMAT2, VAChT) | `TRANSPORTER_OR_PUMP` | `cards/molecules/mol-trans-vesicular.svg` |
| `MOL-VES-SNARE` | Core SNARE Fusion Complex (Synaptobrevin/VAMP2, Syntaxin-1, SNAP-25) | `VESICLE_TRAFFICKING_PROTEIN` | `cards/molecules/mol-ves-snare.svg` |
| `MOL-VES-SYT1` | Synaptotagmin-1 (Fast Synchronous Ca2+ Sensor) | `VESICLE_TRAFFICKING_PROTEIN` | `cards/molecules/mol-ves-syt1.svg` |
| `MOL-VES-ACHE` | Synaptic Cleft Acetylcholinesterase (AChE) | `VESICLE_TRAFFICKING_PROTEIN` | `cards/molecules/mol-ves-ache.svg` |
| `MOL-SIG-CALMODULIN` | Calmodulin (CaM) Intracellular Ca2+ Sensor | `INTRACELLULAR_SIGNALING` | `cards/molecules/mol-sig-calmodulin.svg` |
| `MOL-SIG-CAMKII` | Ca2+/Calmodulin-Dependent Protein Kinase II (CaMKII-Alpha) | `INTRACELLULAR_SIGNALING` | `cards/molecules/mol-sig-camkii.svg` |
| `MOL-SIG-CALCINEURIN` | Calcineurin (Protein Phosphatase 2B, PP2B) & PP1 Cascade | `INTRACELLULAR_SIGNALING` | `cards/molecules/mol-sig-calcineurin.svg` |
| `MOL-SIG-CAMP-PKA` | Adenylyl Cyclase – cAMP – Protein Kinase A (PKA) Cascade | `INTRACELLULAR_SIGNALING` | `cards/molecules/mol-sig-camp-pka.svg` |
| `MOL-SIG-PLC-IP3-PKC` | Phospholipase C-Beta (PLCbeta) – IP3 / DAG – PKC Cascade | `INTRACELLULAR_SIGNALING` | `cards/molecules/mol-sig-plc-ip3-pkc.svg` |
| `MOL-SIG-CREB` | cAMP Response Element-Binding Protein (CREB1) & IEGs (c-Fos, Arc) | `INTRACELLULAR_SIGNALING` | `cards/molecules/mol-sig-creb.svg` |
| `MOL-SIG-PSD95` | Postsynaptic Density Protein 95 (PSD-95 / DLG4) MAGUK Scaffold | `INTRACELLULAR_SIGNALING` | `cards/molecules/mol-sig-psd95.svg` |
| `MOL-SIG-CLOCK-BMAL1` | Circadian Transcriptional Oscillator Complex (CLOCK:BMAL1 & PER:CRY) | `INTRACELLULAR_SIGNALING` | `cards/molecules/mol-sig-clock-bmal1.svg` |

### Lampiran G — Daftar Lengkap `82` Referensi Ilmiah (`W2-11`) & `42` Config Eksperimen (`W2-17`)

#### G.1 — `82` Referensi Ilmiah (`REF-*` -> `public/assets/cards/references/`)

| ID | Tahun | Penulis | Judul Ringkas | Tipe Sumber | File Target (`W2-11`) |
|---|---:|---|---|---|---|
| `REF-HH-1952` | 1952 | Hodgkin, A. L., & Huxley, A. F. | A quantitative description of membrane current and its application to… | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-hh-1952.svg` |
| `REF-FITZHUGH-1961` | 1961 | FitzHugh, R. | Impulses and physiological states in theoretical models of nerve memb… | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-fitzhugh-1961.svg` |
| `REF-NAGUMO-1962` | 1962 | Nagumo, J., Arimoto, S., & Yoshizawa, S. | An active pulse transmission line simulating nerve axon | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-nagumo-1962.svg` |
| `REF-MORRIS-LECAR-1981` | 1981 | Morris, C., & Lecar, H. | Voltage oscillations in the barnacle giant muscle fiber | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-morris-lecar-1981.svg` |
| `REF-ABBOTT-1999` | 1999 | Abbott, L. F. | Lapicque's introduction of the integrate-and-fire model neuron (1907) | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-abbott-1999.svg` |
| `REF-BRETTE-GERSTNER-2005` | 2005 | Brette, R., & Gerstner, W. | Adaptive exponential integrate-and-fire model as an effective descrip… | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-brette-gerstner-2005.svg` |
| `REF-IZHIKEVICH-2003` | 2003 | Izhikevich, E. M. | Simple model of spiking neurons | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-izhikevich-2003.svg` |
| `REF-RALL-1962` | 1962 | Rall, W. | Theory of physiological properties of dendrites | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-rall-1962.svg` |
| `REF-DESTEXHE-1994` | 1994 | Destexhe, A., Mainen, Z. F., & Sejnowski, T. J. | Synthesis of models for excitable membranes, synaptic transmission an… | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-destexhe-1994.svg` |
| `REF-TSODYKS-1997` | 1997 | Tsodyks, M. V., & Markram, H. | The neural code between neocortical pyramidal neurons depends on neur… | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-tsodyks-1997.svg` |
| `REF-WILSON-COWAN-1972` | 1972 | Wilson, H. R., & Cowan, J. D. | Excitatory and inhibitory interactions in localized populations of mo… | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-wilson-cowan-1972.svg` |
| `REF-JANSEN-RIT-1995` | 1995 | Jansen, B. H., & Rit, V. G. | Electroencephalogram and visual evoked potential generation in a math… | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-jansen-rit-1995.svg` |
| `REF-BRUNEL-2000` | 2000 | Brunel, N. | Dynamics of sparsely connected networks of excitatory and inhibitory … | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-brunel-2000.svg` |
| `REF-VANVREESWIJK-1996` | 1996 | van Vreeswijk, C., & Sompolinsky, H. | Chaos in neuronal networks with balanced excitatory and inhibitory ac… | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-vanvreeswijk-1996.svg` |
| `REF-VOGELS-2011` | 2011 | Vogels, T. P., Sprekeler, H., Zenke, F., Clopath, C., & Gerstner, W. | Inhibitory plasticity balances excitation and inhibition in sensory p… | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-vogels-2011.svg` |
| `REF-BI-POO-1998` | 1998 | Bi, G. Q., & Poo, M. M. | Synaptic modifications in cultured hippocampal neurons: dependence on… | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-bi-poo-1998.svg` |
| `REF-BLISS-LOMO-1973` | 1973 | Bliss, T. V. P., & Lømo, T. | Long-lasting potentiation of synaptic transmission in the dentate are… | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-bliss-lomo-1973.svg` |
| `REF-OJA-1982` | 1982 | Oja, E. | Simplified neuron model as a principal component analyzer | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-oja-1982.svg` |
| `REF-BCM-1982` | 1982 | Bienenstock, E. L., Cooper, L. N., & Munro, P. W. | Theory for the development of neuron selectivity: orientation specifi… | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-bcm-1982.svg` |
| `REF-TURRIGIANO-2008` | 2008 | Turrigiano, G. G. | The self-tuning neuron: synaptic scaling of excitatory synapses | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-turrigiano-2008.svg` |
| `REF-SCHULTZ-1997` | 1997 | Schultz, W., Dayan, P., & Montague, P. R. | A neural substrate of prediction and reward | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-schultz-1997.svg` |
| `REF-KURAMOTO-1984` | 2005 | Kuramoto, Y., & Acebrón, J. A. et al. | Cooperative phenomena in coupled oscillator systems under external fi… | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-kuramoto-1984.svg` |
| `REF-WATTS-STROGATZ-1998` | 1998 | Watts, D. J., & Strogatz, S. H. | Collective dynamics of 'small-world' networks | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-watts-strogatz-1998.svg` |
| `REF-NEWMAN-2006` | 2006 | Newman, M. E. J. | Modularity and community structure in networks | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-newman-2006.svg` |
| `REF-BULLMORE-2009` | 2009 | Bullmore, E., & Sporns, O. | Complex brain networks: graph theoretical analysis of structural and … | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-bullmore-2009.svg` |
| `REF-RUBINOV-2010` | 2010 | Rubinov, M., & Sporns, O. | Complex network measures of brain connectivity: uses and interpretations | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-rubinov-2010.svg` |
| `REF-SPORNS-2005` | 2005 | Sporns, O., Tononi, G., & Kötter, R. | The Human Connectome: a structural description of the human brain | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-sporns-2005.svg` |
| `REF-SANZ-LEON-2013` | 2013 | Sanz-Leon, P., Knock, S. A., Woodman, M. M., et al. | The Virtual Brain: a simulator of primate brain network dynamics | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-sanz-leon-2013.svg` |
| `REF-BREAKSPEAR-2017` | 2017 | Breakspear, M. | Dynamic models of large-scale brain activity | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-breakspear-2017.svg` |
| `REF-GOLDMAN-1943` | 1943 | Goldman, D. E. | Potential, impedance, and rectification in membranes | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-goldman-1943.svg` |
| `REF-HODGKIN-KATZ-1949` | 1949 | Hodgkin, A. L., & Katz, B. | The effect of sodium ions on the electrical activity of the giant axo… | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-hodgkin-katz-1949.svg` |
| `REF-CATTERALL-2012` | 2012 | Catterall, W. A. | Voltage-gated sodium channels at 60: structure, function and pathophy… | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-catterall-2012.svg` |
| `REF-SUDHOF-2013` | 2013 | Südhof, T. C. | Neurotransmitter release: the last millisecond in the life of a synap… | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-sudhof-2013.svg` |
| `REF-TRAYNELIS-2010` | 2010 | Traynelis, S. F., Wollmuth, L. P., McBain, C. J., et al. | Glutamate receptor ion channels: structure, regulation, and function | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-traynelis-2010.svg` |
| `REF-SIGEL-2012` | 2012 | Sigel, E., & Steinmann, M. E. | Structure, function, and modulation of GABAA receptors | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-sigel-2012.svg` |
| `REF-ARAQUE-1999` | 1999 | Araque, A., Parpura, V., Sanzgiri, R. P., & Haydon, P. G. | Tripartite synapses: glia, the unacknowledged partner | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-araque-1999.svg` |
| `REF-RANSOHOFF-2016` | 2016 | Ransohoff, R. M. | How neuroinflammation contributes to neurodegeneration | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-ransohoff-2016.svg` |
| `REF-IADECOLA-2017` | 2017 | Iadecola, C. | The Neurovascular Unit Coming of Age: A Journey through Neurovascular… | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-iadecola-2017.svg` |
| `REF-KIPNIS-2016` | 2016 | Kipnis, J. | Multifaceted interactions between adaptive immunity and the central n… | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-kipnis-2016.svg` |
| `REF-SILBEREIS-2016` | 2016 | Silbereis, J. C., Pochareddy, S., Zhu, Y., Li, M., & Sestan, N. | The cellular and molecular landscapes of the developing human central… | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-silbereis-2016.svg` |
| `REF-GAGE-2019` | 2019 | Gage, F. H. | Adult neurogenesis in mammals | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-gage-2019.svg` |
| `REF-TAKAHASHI-2017` | 2017 | Takahashi, J. S. | Transcriptional architecture of the mammalian circadian clock | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-takahashi-2017.svg` |
| `REF-SCAMMELL-2017` | 2017 | Scammell, T. E., Arrigoni, E., & Lipton, J. O. | Neural circuitry of wakefulness and sleep | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-scammell-2017.svg` |
| `REF-BASBAUM-2009` | 2009 | Basbaum, A. I., Bautista, D. M., Scherrer, G., & Julius, D. | Cellular and molecular mechanisms of pain | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-basbaum-2009.svg` |
| `REF-DOUGLAS-MARTIN-2004` | 2004 | Douglas, R. J., & Martin, K. A. C. | Neuronal circuits of the neocortex | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-douglas-martin-2004.svg` |
| `REF-ALEXANDER-1986` | 1986 | Alexander, G. E., DeLong, M. R., & Strick, P. L. | Parallel organization of functionally segregated circuits linking bas… | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-alexander-1986.svg` |
| `REF-FELLEMAN-VANESSEN-1991` | 1991 | Felleman, D. J., & Van Essen, D. C. | Distributed hierarchical processing in the primate cerebral cortex | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-felleman-vanessen-1991.svg` |
| `REF-SQUIRE-2004` | 2004 | Squire, L. R. | Memory systems of the brain: a brief history and current perspective | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-squire-2004.svg` |
| `REF-BADDELEY-2003` | 2003 | Baddeley, A. | Working memory: looking back and looking forward | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-baddeley-2003.svg` |
| `REF-MILLER-COHEN-2001` | 2001 | Miller, E. K., & Cohen, J. D. | An integrative theory of prefrontal cortex function | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-miller-cohen-2001.svg` |
| `REF-CORBETTA-SHULMAN-2002` | 2002 | Corbetta, M., & Shulman, G. L. | Control of goal-directed and stimulus-driven attention in the brain | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-corbetta-shulman-2002.svg` |
| `REF-PETERSEN-POSNER-2012` | 2012 | Petersen, S. E., & Posner, M. I. | The attention system of the human brain: 20 years after | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-petersen-posner-2012.svg` |
| `REF-HICKOK-POEPPEL-2007` | 2007 | Hickok, G., & Poeppel, D. | The cortical organization of speech processing | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-hickok-poeppel-2007.svg` |
| `REF-RAICHLE-2015` | 2015 | Raichle, M. E. | The brain's default mode network | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-raichle-2015.svg` |
| `REF-DEHAENE-CHANGEUX-2011` | 2011 | Dehaene, S., & Changeux, J. P. | Experimental and theoretical approaches to conscious processing | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-dehaene-changeux-2011.svg` |
| `REF-TONONI-2016` | 2016 | Tononi, G., Boly, M., Massimini, M., & Koch, C. | Integrated information theory: from consciousness to its physical sub… | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-tononi-2016.svg` |
| `REF-FRISTON-2010` | 2010 | Friston, K. | The free-energy principle: a unified brain theory? | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-friston-2010.svg` |
| `REF-HUYS-2016` | 2016 | Huys, Q. J. M., Maia, T. V., & Frank, M. J. | Computational psychiatry as a bridge from neuroscience to clinical ap… | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-huys-2016.svg` |
| `REF-BUZSAKI-2012` | 2012 | Buzsáki, G., Anastassiou, C. A., & Koch, C. | The origin of extracellular fields and currents — EEG, ECoG, LFP and … | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-buzsaki-2012.svg` |
| `REF-WELCH-1967` | 1967 | Welch, P. D. | The use of fast Fourier transform for the estimation of power spectra… | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-welch-1967.svg` |
| `REF-TALLON-BAUDRY-1996` | 1996 | Tallon-Baudry, C., Bertrand, O., Delpuech, C., & Pernier, J. | Stimulus specificity of phase-locked and non-phase-locked 40 Hz visua… | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-tallon-baudry-1996.svg` |
| `REF-LACHAUX-1999` | 1999 | Lachaux, J. P., Rodriguez, E., Martinerie, J., & Varela, F. J. | Measuring phase synchrony in brain signals | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-lachaux-1999.svg` |
| `REF-WOLPAW-2002` | 2002 | Wolpaw, J. R., Birbaumer, N., McFarland, D. J., Pfurtscheller, G., & Vaughan, T. M. | Brain-computer interfaces for communication and control | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-wolpaw-2002.svg` |
| `REF-EFRON-1979` | 1979 | Efron, B. | Bootstrap methods: another look at the jackknife | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-efron-1979.svg` |
| `REF-BENJAMINI-HOCHBERG-1995` | 1995 | Benjamini, Y., & Hochberg, Y. | Controlling the false discovery rate: a practical and powerful approa… | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-benjamini-hochberg-1995.svg` |
| `REF-DESIKAN-2006` | 2006 | Desikan, R. S., Ségonne, F., Fischl, B., et al. | An automated labeling system for subdividing the human cerebral corte… | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-desikan-2006.svg` |
| `REF-DESTRIEUX-2010` | 2010 | Destrieux, C., Fischl, B., Dale, A., & Halgren, E. | Automatic parcellation of human cortical gyri and sulci using standar… | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-destrieux-2010.svg` |
| `REF-GLASSER-2016` | 2016 | Glasser, M. F., Coalson, T. S., Robinson, E. C., et al. | A multi-modal parcellation of human cerebral cortex | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-glasser-2016.svg` |
| `REF-AMUNTS-2020` | 2020 | Amunts, K., Mohlberg, H., Bludau, S., & Zilles, K. | Julich-Brain: A 3D probabilistic atlas of the human brain's cytoarchi… | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-amunts-2020.svg` |
| `REF-HAWRYLYCZ-2012` | 2012 | Hawrylycz, M. J., Lein, E. S., Guillozet-Bongaarts, A. L., et al. | An anatomically comprehensive atlas of the adult human brain transcri… | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-hawrylycz-2012.svg` |
| `REF-NEUROMORPHO-2007` | 2007 | Ascoli, G. A., Donohue, D. E., & Halavi, M. | NeuroMorpho.Org: a central resource for neuronal morphologies | `OFFICIAL_DATASET_PORTAL` | `cards/references/ref-neuromorpho-2007.svg` |
| `REF-MARKIEWICZ-2021` | 2021 | Markiewicz, C. J., Gorgolewski, K. J., Feingold, F., et al. | The OpenNeuro resource for sharing of neuroscience data | `OFFICIAL_DATASET_PORTAL` | `cards/references/ref-markiewicz-2021.svg` |
| `REF-GORGOLEWSKI-2016` | 2016 | Gorgolewski, K. J., Auer, T., Calhoun, V. D., et al. | The brain imaging data structure, a format for organizing and describ… | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-gorgolewski-2016.svg` |
| `REF-TEETERS-2015` | 2015 | Teeters, J. L., Godfrey, K., Young, R., et al. | Neurodata Without Borders: creating a common data format for neurophy… | `PEER_REVIEWED_ARTICLE` | `cards/references/ref-teeters-2015.svg` |
| `REF-RUBEL-2022` | 2022 | Rübel, O., Tritt, A., Ly, R., et al. | The Neurodata Without Borders ecosystem for neurophysiological data s… | `OFFICIAL_DATASET_PORTAL` | `cards/references/ref-rubel-2022.svg` |
| `REF-MCDOUGAL-2017` | 2017 | McDougal, R. A., Morse, T. M., Carnevale, T., et al. | Twenty years of ModelDB and beyond: building essential modeling tools… | `OFFICIAL_DATASET_PORTAL` | `cards/references/ref-mcdougal-2017.svg` |
| `REF-KANDEL-2021` | 2021 | Kandel, E. R., Koester, J. D., Mack, S. H., & Siegelbaum, S. A. | Principles of Neural Science (6th Edition) | `AUTHORITATIVE_TEXTBOOK` | `cards/references/ref-kandel-2021.svg` |
| `REF-DAYAN-2001` | 2001 | Dayan, P., & Abbott, L. F. | Theoretical Neuroscience: Computational and Mathematical Modeling of … | `AUTHORITATIVE_TEXTBOOK` | `cards/references/ref-dayan-2001.svg` |
| `REF-GERSTNER-2014` | 2014 | Gerstner, W., Kistler, W. M., Naud, R., & Paninski, L. | Neuronal Dynamics: From Single Neurons to Networks and Models of Cogn… | `AUTHORITATIVE_TEXTBOOK` | `cards/references/ref-gerstner-2014.svg` |
| `REF-HILLE-2001` | 2001 | Hille, B. | Ion Channels of Excitable Membranes (3rd Edition) | `AUTHORITATIVE_TEXTBOOK` | `cards/references/ref-hille-2001.svg` |
| `REF-SUTTON-BARTO-2018` | 2018 | Sutton, R. S., & Barto, A. G. | Reinforcement Learning: An Introduction (2nd Edition) | `AUTHORITATIVE_TEXTBOOK` | `cards/references/ref-sutton-barto-2018.svg` |
| `REF-TNA-FIPAT` | 2017 | Federative International Programme for Anatomical Terminology (FIPAT) | Terminologia Neuroanatomica (TNA) | `ANATOMICAL_NOMENCLATURE_STANDARD` | `cards/references/ref-tna-fipat.svg` |

#### G.2 — `42` Konfigurasi Eksperimen Siap Impor (`EXP-001`–`EXP-042` -> `public/assets/samples/experiments/`)

| ID | Judul Eksperimen | Model | Tipe | Solver | Validasi | File Target (`W2-17`) |
|---|---|---|---|---|---|---|
| `EXP-001` | Hodgkin-Huxley Action Potential Threshold & Rheobase Step | `MODEL-001` | `EXP_SINGLE_PARAM` | `SOLVER-RK4` | `VAL-HH-002` | `samples/experiments/exp-001.cortexia-exp.json` |
| `EXP-002` | Hodgkin-Huxley Repetitive Firing f-I Curve Sweep | `MODEL-001` | `EXP_PARAM_SWEEP` | `SOLVER-RK4` | `VAL-HH-002` | `samples/experiments/exp-002.cortexia-exp.json` |
| `EXP-003` | Absolute vs Relative Refractory Period Paired-Pulse Probe | `MODEL-001` | `EXP_MULTI_PARAM` | `SOLVER-RK4` | `VAL-HH-003` | `samples/experiments/exp-003.cortexia-exp.json` |
| `EXP-004` | Anodal Break (Post-Hyperpolarization Rebound) Excitation | `MODEL-001` | `EXP_BASELINE_INTERVENTION` | `SOLVER-RK4` | `VAL-HH-001` | `samples/experiments/exp-004.cortexia-exp.json` |
| `EXP-005` | Simulated TTX (g_Na Block) vs TEA (g_K Block) Channel Pharmacology | `MODEL-001` | `EXP_BASELINE_INTERVENTION` | `SOLVER-RK4` | `VAL-HH-002` | `samples/experiments/exp-005.cortexia-exp.json` |
| `EXP-006` | Q10 Thermal Acceleration of Action Potential Kinetics | `MODEL-001` | `EXP_PARAM_SWEEP` | `SOLVER-RUSH-LARSEN` | `VAL-HH-002` | `samples/experiments/exp-006.cortexia-exp.json` |
| `EXP-007` | Hodgkin-Huxley Local Parameter Sensitivity Matrix | `MODEL-001` | `EXP_SENSITIVITY` | `SOLVER-RK4` | `VAL-HH-002` | `samples/experiments/exp-007.cortexia-exp.json` |
| `EXP-008` | Numerical Solver Stability & Convergence Comparison (FE vs RK4 vs Rush-Larsen) | `MODEL-001` | `EXP_MODEL_COMPARISON` | `SOLVER-RK4` | `VAL-HH-001` | `samples/experiments/exp-008.cortexia-exp.json` |
| `EXP-009` | Morris-Lecar Type I (SNIC) vs Type II (Hopf) Excitability Bifurcation | `MODEL-002` | `EXP_MULTI_PARAM` | `SOLVER-RK4` | `VAL-ML-001` | `samples/experiments/exp-009.cortexia-exp.json` |
| `EXP-010` | Connor-Stevens A-Current Linearization of Low-Frequency Firing | `MODEL-003` | `EXP_BASELINE_INTERVENTION` | `SOLVER-RK4` | `VAL-ML-001` | `samples/experiments/exp-010.cortexia-exp.json` |
| `EXP-011` | FitzHugh-Nagumo Phase-Plane Nullcline & Separatrix Exploration | `MODEL-004` | `EXP_SINGLE_PARAM` | `SOLVER-RK4` | `VAL-FHN-001` | `samples/experiments/exp-011.cortexia-exp.json` |
| `EXP-012` | CUBA-LIF Analytical vs Numerical f-I Curve Verification | `MODEL-005` | `EXP_PARAM_SWEEP` | `SOLVER-EXACT-LIF` | `VAL-LIF-001` | `samples/experiments/exp-012.cortexia-exp.json` |
| `EXP-013` | COBA-LIF High-Conductance State & Shunting Inhibition | `MODEL-006` | `EXP_MULTI_PARAM` | `SOLVER-HYBRID-SPIKE` | `VAL-LIF-001` | `samples/experiments/exp-013.cortexia-exp.json` |
| `EXP-014` | Quadratic Integrate-and-Fire (QIF) SNIC Latency Scaling | `MODEL-007` | `EXP_PARAM_SWEEP` | `SOLVER-HYBRID-SPIKE` | `VAL-LIF-001` | `samples/experiments/exp-014.cortexia-exp.json` |
| `EXP-015` | AdEx Cortical Firing Regimes (Regular Spiking, Adapting, Bursting) | `MODEL-008` | `EXP_MULTI_PARAM` | `SOLVER-HYBRID-SPIKE` | `VAL-ADEX-001` | `samples/experiments/exp-015.cortexia-exp.json` |
| `EXP-016` | Izhikevich 5-Class Firing Pattern Taxonomy (RS, IB, CH, FS, LTS) | `MODEL-009` | `EXP_MULTI_PARAM` | `SOLVER-HYBRID-SPIKE` | `VAL-IZH-001` | `samples/experiments/exp-016.cortexia-exp.json` |
| `EXP-017` | Ornstein-Uhlenbeck Colored Synaptic Noise Spike-Timing Reliability | `MODEL-005` | `EXP_STOCHASTIC_REPEAT` | `SOLVER-EULER-MARUYAMA` | `VAL-LIF-001` | `samples/experiments/exp-017.cortexia-exp.json` |
| `EXP-018` | Passive Dendritic Cable Spatial Attenuation & Temporal Filtering | `MODEL-010` | `EXP_SINGLE_PARAM` | `SOLVER-CRANK-NICOLSON` | `VAL-CABLE-001` | `samples/experiments/exp-018.cortexia-exp.json` |
| `EXP-019` | Rall 3/2 Dendritic Branch Impedance Matching Test | `MODEL-010` | `EXP_BASELINE_INTERVENTION` | `SOLVER-CRANK-NICOLSON` | `VAL-CABLE-001` | `samples/experiments/exp-019.cortexia-exp.json` |
| `EXP-020` | Single-Neuron Model Family Benchmark (HH vs AdEx vs LIF) | `MODEL-008` | `EXP_MODEL_COMPARISON` | `SOLVER-RK4` | `VAL-ADEX-001` | `samples/experiments/exp-020.cortexia-exp.json` |
| `EXP-021` | Current-Based vs Conductance-Based Synaptic Saturation | `MODEL-011` | `EXP_MODEL_COMPARISON` | `SOLVER-RK4` | `VAL-SYN-001` | `samples/experiments/exp-021.cortexia-exp.json` |
| `EXP-022` | AMPA vs GABA_A Bi-Exponential Postsynaptic Kinetic Comparison | `MODEL-013` | `EXP_MULTI_PARAM` | `SOLVER-RK4` | `VAL-SYN-001` | `samples/experiments/exp-022.cortexia-exp.json` |
| `EXP-023` | NMDA Receptor Mg2+ Unblock & Coincidence Detection Curve | `MODEL-014` | `EXP_PARAM_SWEEP` | `SOLVER-RK4` | `VAL-SYN-001` | `samples/experiments/exp-023.cortexia-exp.json` |
| `EXP-024` | Electrical Gap-Junction Sub-Millisecond Pair Synchronization | `MODEL-015` | `EXP_PARAM_SWEEP` | `SOLVER-RK4` | `VAL-SYN-001` | `samples/experiments/exp-024.cortexia-exp.json` |
| `EXP-025` | Tsodyks-Markram Short-Term Depression vs Facilitation Filter | `MODEL-016` | `EXP_BASELINE_INTERVENTION` | `SOLVER-HYBRID-SPIKE` | `VAL-STP-001` | `samples/experiments/exp-025.cortexia-exp.json` |
| `EXP-026` | Wilson-Cowan E/I Phase-Plane Limit Cycle & Working-Memory Bistability | `MODEL-017` | `EXP_MULTI_PARAM` | `SOLVER-RK4` | `VAL-WC-001` | `samples/experiments/exp-026.cortexia-exp.json` |
| `EXP-027` | Jansen-Rit Cortical Column Alpha Rhythm & Visual Evoked Potential | `MODEL-018` | `EXP_SINGLE_PARAM` | `SOLVER-RK4` | `VAL-JR-001` | `samples/experiments/exp-027.cortexia-exp.json` |
| `EXP-028` | Wong-Wang Perceptual Decision Psychometric & Chronometric Curves | `MODEL-019` | `EXP_STOCHASTIC_REPEAT` | `SOLVER-EULER-MARUYAMA` | `VAL-WC-001` | `samples/experiments/exp-028.cortexia-exp.json` |
| `EXP-029` | Feedforward Synfire Pulse-Packet Survival vs Dispersion Map | `MODEL-020` | `EXP_MULTI_PARAM` | `SOLVER-HYBRID-SPIKE` | `VAL-BRUNEL-001` | `samples/experiments/exp-029.cortexia-exp.json` |
| `EXP-030` | Brunel (g, eta) Phase Diagram: AI, SR, SI-Fast & SI-Slow Regimes | `MODEL-021` | `EXP_MULTI_PARAM` | `SOLVER-HYBRID-SPIKE` | `VAL-BRUNEL-001` | `samples/experiments/exp-030.cortexia-exp.json` |
| `EXP-031` | Vogels Inhibitory STDP Self-Organization of Detailed E/I Balance | `MODEL-022` | `EXP_BASELINE_INTERVENTION` | `SOLVER-HYBRID-SPIKE` | `VAL-BRUNEL-001` | `samples/experiments/exp-031.cortexia-exp.json` |
| `EXP-032` | Oja Normalized Hebbian Rule vs Unbounded Hebbian PCA Convergence | `MODEL-023` | `EXP_MODEL_COMPARISON` | `SOLVER-RK4` | `VAL-OJA-001` | `samples/experiments/exp-032.cortexia-exp.json` |
| `EXP-033` | BCM Sliding-Threshold Orientation Selectivity & Bidirectional Plasticity | `MODEL-023` | `EXP_SINGLE_PARAM` | `SOLVER-RK4` | `VAL-OJA-001` | `samples/experiments/exp-033.cortexia-exp.json` |
| `EXP-034` | Bi & Poo Pair-Based STDP Asymmetric Timing Curve Sweep | `MODEL-024` | `EXP_PARAM_SWEEP` | `SOLVER-HYBRID-SPIKE` | `VAL-STDP-001` | `samples/experiments/exp-034.cortexia-exp.json` |
| `EXP-035` | Multiplicative Homeostatic Scaling Under Chronic Deprivation / Hyperdrive | `MODEL-025` | `EXP_BASELINE_INTERVENTION` | `SOLVER-RK4` | `VAL-STDP-001` | `samples/experiments/exp-035.cortexia-exp.json` |
| `EXP-036` | Dopamine TD-RL Conditioning: US-to-CS Shift & Omission Dip | `MODEL-026` | `EXP_TIME_SERIES` | `SOLVER-RK4` | `VAL-TDRL-001` | `samples/experiments/exp-036.cortexia-exp.json` |
| `EXP-037` | Kuramoto Synchronization Transition Across Critical Coupling K_c | `MODEL-027` | `EXP_PARAM_SWEEP` | `SOLVER-RK4` | `VAL-KURAMOTO-001` | `samples/experiments/exp-037.cortexia-exp.json` |
| `EXP-038` | Connectome Structural-to-Functional Correlation & Rich-Club Hub Lesion | `MODEL-028` | `EXP_NETWORK_TOPOLOGY` | `SOLVER-RK4` | `VAL-GRAPH-001` | `samples/experiments/exp-038.cortexia-exp.json` |
| `EXP-039` | Synthetic Ground-Truth EEG Spectral & Wavelet Resolution Benchmark | `MODEL-018` | `EXP_TIME_SERIES` | `SOLVER-RK4` | `VAL-JR-001` | `samples/experiments/exp-039.cortexia-exp.json` |
| `EXP-040` | Digital Twin Exp A: Neuronal Excitability -> Synaptic Response -> Microcircuit Synchrony | `MODEL-021` | `EXP_DIGITAL_TWIN` | `SOLVER-HYBRID-SPIKE` | `VAL-BRUNEL-001` | `samples/experiments/exp-040.cortexia-exp.json` |
| `EXP-041` | Digital Twin Exp B: Pair STDP Plasticity -> Directed Connectivity -> Population Recall | `MODEL-024` | `EXP_DIGITAL_TWIN` | `SOLVER-HYBRID-SPIKE` | `VAL-STDP-001` | `samples/experiments/exp-041.cortexia-exp.json` |
| `EXP-042` | Digital Twin Exp C: Connectome Coupling & Delays -> Oscillatory Phase Locking -> Signal Analytics | `MODEL-027` | `EXP_DIGITAL_TWIN` | `SOLVER-RK4` | `VAL-KURAMOTO-001` | `samples/experiments/exp-042.cortexia-exp.json` |

### Lampiran H — Daftar Lengkap `11` Relasi KG, `20` Kategori Node KG & `17` Kelas UCES (`W2-12`)

#### H.1 — `11` Tipe Relasi Knowledge Graph (`3.451` total edge)

| `relationType` | Jumlah Edge | File Target Swatch (`W2-12`) |
|---|---:|---|
| `DOCUMENTED_BY` | 1068 | `icons/kg-relations/rel-documented-by.svg` |
| `MODELED_BY` | 519 | `icons/kg-relations/rel-modeled-by.svg` |
| `CONTAINS` | 421 | `icons/kg-relations/rel-contains.svg` |
| `GOVERNED_BY_EQUATION` | 340 | `icons/kg-relations/rel-governed-by-equation.svg` |
| `ANATOMICAL_CONNECTION` | 337 | `icons/kg-relations/rel-anatomical-connection.svg` |
| `FUNCTIONALLY_ASSOCIATED_WITH` | 295 | `icons/kg-relations/rel-functionally-associated-with.svg` |
| `VISUALIZED_BY` | 157 | `icons/kg-relations/rel-visualized-by.svg` |
| `PART_OF` | 126 | `icons/kg-relations/rel-part-of.svg` |
| `PARAMETERIZED_BY` | 84 | `icons/kg-relations/rel-parameterized-by.svg` |
| `PARTICIPATES_IN` | 62 | `icons/kg-relations/rel-participates-in.svg` |
| `EVALUATED_BY_EXPERIMENT` | 42 | `icons/kg-relations/rel-evaluated-by-experiment.svg` |

#### H.2 — `20` Kategori Node Knowledge Graph (`774` total node)

| `nodeCategory` | Jumlah Node | File Target Ikon (`W2-12`) |
|---|---:|---|
| `EQUATION` | 134 | `icons/kg-nodes/node-equation.svg` |
| `ANATOMICAL_STRUCTURE` | 127 | `icons/kg-nodes/node-anatomical-structure.svg` |
| `PARAMETER` | 84 | `icons/kg-nodes/node-parameter.svg` |
| `SCIENTIFIC_REFERENCE` | 82 | `icons/kg-nodes/node-scientific-reference.svg` |
| `PHYSIOLOGICAL_MECHANISM` | 52 | `icons/kg-nodes/node-physiological-mechanism.svg` |
| `EXPERIMENT` | 42 | `icons/kg-nodes/node-experiment.svg` |
| `ASSET_3D` | 34 | `icons/kg-nodes/node-asset-3d.svg` |
| `CELL_TYPE` | 28 | `icons/kg-nodes/node-cell-type.svg` |
| `MATHEMATICAL_MODEL` | 28 | `icons/kg-nodes/node-mathematical-model.svg` |
| `COGNITIVE_CONCEPT` | 23 | `icons/kg-nodes/node-cognitive-concept.svg` |
| `DATASET` | 22 | `icons/kg-nodes/node-dataset.svg` |
| `NEURAL_CIRCUIT` | 19 | `icons/kg-nodes/node-neural-circuit.svg` |
| `MOLECULE` | 18 | `icons/kg-nodes/node-molecule.svg` |
| `RECEPTOR` | 18 | `icons/kg-nodes/node-receptor.svg` |
| `FUNCTIONAL_SYSTEM` | 17 | `icons/kg-nodes/node-functional-system.svg` |
| `ION_CHANNEL` | 15 | `icons/kg-nodes/node-ion-channel.svg` |
| `NEUROTRANSMITTER` | 14 | `icons/kg-nodes/node-neurotransmitter.svg` |
| `NEURAL_PATHWAY` | 8 | `icons/kg-nodes/node-neural-pathway.svg` |
| `BRAIN_NETWORK` | 7 | `icons/kg-nodes/node-brain-network.svg` |
| `CELLULAR_COMPONENT` | 2 | `icons/kg-nodes/node-cellular-component.svg` |

#### H.3 — `17` Kelas Entitas UI UCES (`uiEntityCoverageMatrix`)

| # | Kelas Entitas UI | Prefix Registry | Hover / Inspector / Page | File Target Badge (`W2-12`) |
|---:|---|---|---|---|
| 1 | 3D brain structures | `ANAT-` | `YES / YES / YES` | `icons/uces-classes/uces-3d-brain-structures.svg` |
| 2 | Anatomical subregions | `ANAT-` | `YES / YES / YES` | `icons/uces-classes/uces-anatomical-subregions.svg` |
| 3 | Neuron components | `CELL-` | `YES / YES / YES` | `icons/uces-classes/uces-neuron-components.svg` |
| 4 | Glial cells | `CELL-` | `YES / YES / YES` | `icons/uces-classes/uces-glial-cells.svg` |
| 5 | Synaptic components | `MECH-` | `YES / YES / YES` | `icons/uces-classes/uces-synaptic-components.svg` |
| 6 | Molecular entities | `MOL-` | `YES / YES / YES` | `icons/uces-classes/uces-molecular-entities.svg` |
| 7 | Neurotransmitters | `MOL-NT-` | `YES / YES / YES` | `icons/uces-classes/uces-neurotransmitters.svg` |
| 8 | Neural pathways | `CIRC-` | `YES / YES / YES` | `icons/uces-classes/uces-neural-pathways.svg` |
| 9 | Network nodes | `ANAT-` | `YES / YES / YES` | `icons/uces-classes/uces-network-nodes.svg` |
| 10 | Network edges | `CIRC-` | `YES / YES / YES` | `icons/uces-classes/uces-network-edges.svg` |
| 11 | Simulator variables | `MODEL-` | `YES / YES / YES` | `icons/uces-classes/uces-simulator-variables.svg` |
| 12 | Simulator parameters | `PARAM-` | `YES / YES / YES` | `icons/uces-classes/uces-simulator-parameters.svg` |
| 13 | Scientific equations | `EQ-` | `CONTEXTUAL / YES / YES` | `icons/uces-classes/uces-scientific-equations.svg` |
| 14 | Chart series | `MODEL-` | `YES / YES / CONTEXTUAL` | `icons/uces-classes/uces-chart-series.svg` |
| 15 | Analysis metrics | `ANALYTIC-` | `YES / YES / YES` | `icons/uces-classes/uces-analysis-metrics.svg` |
| 16 | Dataset fields | `DSET-` | `YES / YES / CONTEXTUAL` | `icons/uces-classes/uces-dataset-fields.svg` |
| 17 | Scientific concepts | `COG-` | `YES / YES / YES` | `icons/uces-classes/uces-scientific-concepts.svg` |

---

*Dokumen ini disusun secara deterministik dari 17 registry, 8 kernel komputasi, 4 Studio 3D, dan 69 dokumen arsitektur CORTEXIA v1.0.0. Total aset ekspansi Wave 2: **1.103 file baru** (gabungan dengan Wave 1 `838` file = **1.941 aset**).*
