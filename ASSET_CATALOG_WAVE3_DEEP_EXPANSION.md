# CORTEXIA — Katalog Aset Ekspansi Mendalam Wave 3 & Petunjuk Pemasangan Lengkap

> **Status Dokumen:** **SELESAI DIPRODUKSI & TERVERIFIKASI QA (0 Error)** — Seluruh **764 file aset Wave 3 (`9.77 MB`)** telah selesai dibuat di `public/assets/` pada `2026-12-29` tanpa memodifikasi satu pun file kode sumber aplikasi.  
> **Cakupan Pekerjaan:** **Hanya pembuatan aset mandiri** (`public/assets/`) — belum dipasang ke kode sumber (`src/`, `index.html`, `registries/`, `public/data/`, `scripts/`, `docs/`, `reports/` tetap 100% utuh).  
> **Relasi terhadap Wave 1 & Wave 2:** Dokumen ini melengkapi [ASSET_CATALOG_AND_PLACEMENT_GUIDE.md](ASSET_CATALOG_AND_PLACEMENT_GUIDE.md) (**838 file**, `33.90 MB`, selesai) dan [ASSET_CATALOG_WAVE2_EXPANSION.md](ASSET_CATALOG_WAVE2_EXPANSION.md) (**1.103 file**, `9.71 MB`, selesai). Seluruh **764 file Wave 3** berikut telah diaudit memiliki **0 duplikasi konsep** dan **0 tabrakan path** dengan seluruh **1.941 file** yang sudah ada di `public/assets/`.  
> **Target Deploy & Base Path:** GitHub Pages (`https://orls967.github.io/Cortexia/`, base path `/Cortexia/`).  
> **Versi Platform:** CORTEXIA `v1.0.0`

---

## 1. Ringkasan Eksekutif — Celah Aset Baru Wave 3 (`764` File) vs Wave 1+2 (`1.941` File)

Setelah Wave 1 (`838` file) menuntaskan fondasi visual, paket 3D grup, dan ilustrasi umum, serta Wave 2 (`1.103` file) menuntaskan kartu `EQ-*`, `PARAM-*`, `106` preset, `VAL-*`, `169` GLB individual/multi-state, `28` GLSL shader, mini-atlas `127 ANAT-*`, `51 MOL-*`, `82 REF-*`, `42` config eksperimen, BIDS, worksheet, dan audio sonifikasi — analisis tahap ketiga menembus lapisan yang masih benar-benar kosong:

- **Lapisan Kontrak & Infrastruktur 3D:** `34` poster pratinjau `<Suspense>` 3D (`ASSET-*`), `36` model 3D baru (12 motif mikrosirkuit, 12 detail saraf kranial, 12 organel subseluler), `12` MatCap mikroskopi/klinis, `24` peta PBR mikro-biologi seamless, serta `45` stack irisan MNI152 resolusi tinggi untuk *interactive slice scrubber*.
- **Lapisan Kedalaman Mekanistik & Biomedis:** `44` diagram blok state-variable ODE (`28 MODEL-*`) & `16` keluarga model (`FAM-01`–`FAM-16`), `52` sekuens kausal 4-tahap ber-skala waktu (`MECH-*`), `34` wiring bertanda `+`/`−`/`~` (`CIRC-*`), `17` connectogram chord (`SYS-*`), `8` diagram kerangka konseptual (SC/FC/EC, anti-frenologi, 5 teori kesadaran), `60` kartu elektrofisiologi patch-clamp & plot polar Sholl (`30 CELL-*`), `33` profil farmakologi agonis/antagonis + `8` jalur metabolisme neurotransmiter, `12` kartu klinis saraf kranial + `16` banner divisi + `12` kartu ultrastruktur, serta `12` plat atlas neuroanatomi klasik (Brodmann, Homunculus, lapisan neokorteks Nissl/Golgi/Myelin, Rexed laminae, Circle of Willis, montase EEG 10–20/10–10).
- **Lapisan Data Golden-Master, Schema & Kepatuhan:** `28` golden output simulasi referensi (`MODEL-001`–`028`), `26` fixture sinyal/graf ground-truth analitik + `26` kartu peringatan inferensi kausal (`ANALYTIC-*`), `22` cuplikan data siap muat (`DSET-001`–`022`), `10` kartu tipe eksperimen, `24` diagram kontrak JSON Schema, `28` kartu traceability persyaratan (`REQ-*`), `12` `.swc` variasi plastisitas/glia, dan `8` matriks topologi graf kanonis.
- **Lapisan Interaksi Modern, PWA, Motion & Edukasi Dwibahasa:** `16` animasi mikro Lottie v5 JSON, `12` video loop mekanisme/model 720p VP9 WebM, `33` flashcard glosarium + `12` lembar saku dwibahasa EN/ID, `12` kartu onboarding modul + `4` cheatsheet shortcut/gestur, `6` screenshot PWA Richer Install UI (Desktop + Mobile), `12` kartu OpenGraph sub-rute, dan `14` aset UI chrome/empty-state/rilis.

| # | Kode | Kategori Aset Ekspansi Wave 3 | Jumlah File | Format Utama | Folder Penyimpanan Target (`public/assets/...`) |
|---:|---|---|---:|---|---|
| 1 | **W3-01** | Poster Pratinjau 2D Isometrik & Disclosure `34` Aset 3D (`ASSET-*`) | **34** | `.svg` | `previews/assets-3d/` |
| 2 | **W3-02** | Diagram Blok State-Variable `28` Model (`MODEL-*`) & `16` Keluarga Model (`FAM-*`) | **44** | `.svg` | `diagrams/model-architectures/` |
| 3 | **W3-03** | Strip Sekuens Kausal 4-Tahap Ber-Skala Waktu (`52 MECH-*`) | **52** | `.svg` | `sequences/mechanisms/` |
| 4 | **W3-04** | Diagram Wiring Terarah Bertanda `+`/`−`/`~` (`34 CIRC-*`) | **34** | `.svg` | `wiring/circuits/` |
| 5 | **W3-05** | Connectogram Chord `17` Sistem (`SYS-*`), `3` SC/FC/EC & `5` Teori Kesadaran | **25** | `.svg` | `connectograms/systems/`, `diagrams/conceptual-frameworks/` |
| 6 | **W3-06** | Kartu Elektrofisiologi Patch-Clamp (`30`) & Plot Polar Sholl (`30`) Per Sel (`CELL-*`) | **60** | `.svg` | `cards/cell-electrophysiology/`, `cards/cell-sholl/` |
| 7 | **W3-07** | Kartu Farmakologi Kanal/Reseptor (`33`) & Jalur Metabolisme Neurotransmiter (`8`) | **41** | `.svg` | `cards/pharmacology/`, `diagrams/neurochemistry-pathways/` |
| 8 | **W3-08** | Kartu Peringatan Inferensi Kausal (`26 ANALYTIC-*`) & `10` Tipe Eksperimen | **36** | `.svg` | `cards/analytics-warnings/`, `cards/experiment-types/` |
| 9 | **W3-09** | Kartu Saraf Kranial (`12 CN I–XII`), Banner `16` Divisi & `12` Ultrastruktur Subseluler | **40** | `.svg` | `atlas-2d/cranial-nerves/`, `banners/anatomy-divisions/`, `atlas-2d/ultrastructure/` |
| 10 | **W3-10** | Plat Atlas Neuroanatomi & Elektrofisiologi Klasik (Brodmann, Homunculus, 10–20 EEG, dsb.) | **12** | `.svg` | `atlas-2d/classic-plates/` |
| 11 | **W3-11** | Stack Irisan MNI152 Tri-Planar Resolusi Tinggi untuk Interactive Slice Scrubber (15×3) | **45** | `.png` | `atlas-2d/mni-stack/{axial,coronal,sagittal}/` |
| 12 | **W3-12** | Model 3D Ekstra: `12` Motif Mikrosirkuit, `12` Detail Saraf Kranial & `12` Organel Subseluler | **36** | `.glb` | `models/studio-d/motifs/`, `studio-a/cranial-nerves-detail/`, `studio-b/ultrastructure/` |
| 13 | **W3-13** | Perpustakaan `12` MatCap Ilmiah 3D & `24` Tekstur PBR Mikro-Biologi/Histologi Seamless | **36** | `.png` | `textures/matcaps/`, `textures/pbr-bio/` |
| 14 | **W3-14** | Animasi Mikro Vektor Lottie v5 JSON untuk Status Worker, Simulasi & UX | **16** | `.json` | `lottie/` |
| 15 | **W3-15** | Snapshot Golden Output Simulasi Referensi (`28 MODEL-*`, seed=42) | **28** | `.json` | `samples/golden-outputs/` |
| 16 | **W3-16** | Fixture Ground-Truth Analitik (`26 ANALYTIC-*`) & Cuplikan Data Preview (`22 DSET-*`) | **48** | `.json` | `samples/analytics-groundtruth/`, `samples/datasets-preview/` |
| 17 | **W3-17** | Diagram Kontrak `24` JSON Schema & Kartu Traceability `28` Persyaratan (`REQ-*`) | **52** | `.svg` | `docs-media/schemas/`, `docs-media/requirements/` |
| 18 | **W3-18** | Flashcard Visual `33` Istilah Glosarium & `12` Lembar Saku Dwibahasa EN/ID (`MOD-01`–`12`) | **45** | `.svg` | `cards/glossary/`, `cheatsheets/bilingual/` |
| 19 | **W3-19** | Onboarding `12` Modul, `4` Shortcut/Gestur, `6` Screenshot PWA Rich Install & `12` OG Sub-Rute | **34** | `.svg`, `.png` | `onboarding/`, `pwa/screenshots/`, `social/subroutes/` |
| 20 | **W3-20** | Video Loop Animasi Mekanisme & Model Komputasional 720p VP9 | **12** | `.webm` | `docs-media/videos-ext/` |
| 21 | **W3-21** | UI Chrome: Pola Tile Seamless, Divider, Extra Empty States & Banner Rilis/Sitasi | **14** | `.svg` | `ui-chrome/` |
| 22 | **W3-22** | Morfologi `.swc` Komparatif/Plastisitas (`12`) & Matriks Topologi Graf Kanonis (`8`) | **20** | `.swc`, `.csv` | `models/swc-ext/`, `samples/matrices-ext/` |
| — | **TOTAL WAVE 3** | **22 Kategori Aset Baru (0 duplikasi dengan Wave 1+2)** | **764** | **Multi-format** | **`public/assets/` (subfolder Wave 3)** |
| — | **TOTAL W1+W2+W3** | **Wave 1 (`838`) + Wave 2 (`1.103`) + Wave 3 (`764`)** | **2705** | **Ekosistem Lengkap** | **`public/assets/`** |

---

## 2. Struktur Direktori Ekspansi Wave 3 (`public/assets/`)

Seluruh subfolder Wave 3 berikut berdiri terpisah dan bebas tabrakan terhadap 1.941 file Wave 1 & Wave 2:

```text
public/assets/
├── atlas-2d/
│   ├── classic-plates/            # [W3-10] 12 plat atlas klasik (Brodmann, Homunculus, 10-20 EEG, dsb.)
│   ├── cranial-nerves/            # [W3-09] 12 kartu jalur & klinis CN I–CN XII
│   ├── mni-stack/
│   │   ├── axial/                 # [W3-11] 15 irisan MNI152 Z = -40..+72 mm (512x512 PNG)
│   │   ├── coronal/               # [W3-11] 15 irisan MNI152 Y = -80..+60 mm (512x512 PNG)
│   │   └── sagittal/              # [W3-11] 15 irisan MNI152 X = -63..+63 mm (512x512 PNG)
│   └── ultrastructure/            # [W3-09] 12 kartu penampang organel subseluler & BBB
├── banners/
│   └── anatomy-divisions/         # [W3-09] 16 banner header divisi anatomi
├── cards/
│   ├── analytics-warnings/        # [W3-08] 26 kartu asumsi, limitasi & causalInferenceWarning
│   ├── cell-electrophysiology/    # [W3-06] 30 kartu patch-clamp signature per CELL-*
│   ├── cell-sholl/                # [W3-06] 30 plot polar morfometri Sholl dari .swc
│   ├── experiment-types/          # [W3-08] 10 kartu pola eksekusi Experiment Framework
│   ├── glossary/                  # [W3-18] 33 flashcard visual istilah GLOSSARY.md
│   └── pharmacology/              # [W3-07] 33 profil agonis/antagonis/blocker MOL-CH & MOL-REC
├── cheatsheets/
│   └── bilingual/                 # [W3-18] 12 lembar saku 1-halaman EN/ID (MOD-01..MOD-12)
├── connectograms/
│   └── systems/                   # [W3-05] 17 diagram chord lintas-skala SYS-001..SYS-017
├── diagrams/
│   ├── conceptual-frameworks/     # [W3-05] 3 SC/FC/EC & anti-frenologi + 5 teori kesadaran
│   ├── model-architectures/       # [W3-02] 28 blok state-variable MODEL-* + 16 keluarga FAM-*
│   └── neurochemistry-pathways/   # [W3-07] 8 siklus biosintesis–degradasi neurotransmiter
├── docs-media/
│   ├── requirements/              # [W3-17] 28 kartu bukti traceability REQ-*
│   ├── schemas/                   # [W3-17] 24 diagram kontrak JSON Schema (.schema.json)
│   └── videos-ext/                # [W3-20] 12 video loop 720p VP9 WebM mekanisme & model
├── lottie/                        # [W3-14] 16 animasi mikro vektor Lottie v5 JSON
├── models/
│   ├── studio-a/cranial-nerves-detail/ # [W3-12] 12 GLB detail saraf kranial CN I–XII
│   ├── studio-b/ultrastructure/   # [W3-12] 12 GLB organel subseluler & BBB
│   ├── studio-d/motifs/           # [W3-12] 12 GLB motif mikrosirkuit kanonis 3D
│   └── swc-ext/                   # [W3-22] 12 file .swc morfologi plastisitas/glia/komparatif
├── onboarding/                    # [W3-19] 12 kartu spotlight MOD-01..12 + 4 shortcut/gestur
├── previews/
│   └── assets-3d/                 # [W3-01] 34 poster pratinjau 2D isometrik ASSET-*
├── pwa/
│   └── screenshots/               # [W3-19] 6 screenshot PWA Richer Install (3 Desktop + 3 Mobile)
├── samples/
│   ├── analytics-groundtruth/     # [W3-16] 26 fixture sinyal/graf ground-truth ANALYTIC-*
│   ├── datasets-preview/          # [W3-16] 22 cuplikan data siap muat DSET-001..DSET-022
│   ├── golden-outputs/            # [W3-15] 28 snapshot golden output simulasi MODEL-001..028
│   └── matrices-ext/              # [W3-22] 8 matriks CSV topologi graf kanonis (ER/WS/BA/SBM/EC)
├── sequences/
│   └── mechanisms/                # [W3-03] 52 strip sekuens kausal 4-tahap MECH-001..MECH-052
├── social/
│   └── subroutes/                 # [W3-19] 12 kartu OG 1200x630 untuk sub-rute Knowledge/Research/Analytics
├── textures/
│   ├── matcaps/                   # [W3-13] 12 MatCap ilmiah 3D (SEM, GFP, Clay, X-Ray, Golgi, Nissl)
│   └── pbr-bio/                   # [W3-13] 24 peta PBR mikro-biologi seamless (8 set × albedo/normal/rough)
├── ui-chrome/                     # [W3-21] 14 tile latar, divider, extra empty states & banner rilis
└── wiring/
    └── circuits/                  # [W3-04] 34 diagram pengkabelan terarah bertanda (+/−/~) CIRC-*
```

---

## 3. Standar Ilmiah, Visual & Teknis Ekspansi Wave 3

1. **Notasi Pengkabelan Sirkuit Baku (`W3-04`, `W3-05`, `W3-12`):** Proyeksi **eksitatori (`+`)** menggunakan ujung segitiga padat `#38BDF8` (Glutamat/ACh); **inhibitori (`−`)** menggunakan ujung batang tumpul/lingkaran `#F43F5E` (GABA/Glisin); **neuromodulatori (`~`)** menggunakan garis putus-putus `#F59E0B` (DA/5-HT/NE/HA). Hal ini menjamin kejelasan buta warna (simbol + garis + warna).
2. **Kejujuran Epistemik & Guardrail Anti-Frenologi (`W3-05`, `W3-08`, `W3-10`):** Diagram kognitif & teori kesadaran (`GNW`, `IIT`, `Predictive Processing`, `Recurrent Processing`) wajib menandai secara eksplisit status *Established Correlate* vs *Active Theoretical Framework* sesuai [CognitivePage.tsx](src/modules/m10-cognitive/CognitivePage.tsx). Kartu analitik (`W3-08`) menonjolkan `causalInferenceWarning` dari [analysis-methods.json](registries/analysis-methods/analysis-methods.json).
3. **Akurasi Morfometri & Simulasi Ground-Truth (`W3-06`, `W3-15`, `W3-16`, `W3-22`):** Plot Sholl (`W3-06`) dihitung dari koordinat 3D sebenarnya pada `public/assets/models/swc/*.swc`; golden output (`W3-15`) & fixture analitik (`W3-16`) menggunakan generator deterministik (`seed = 42`) dengan satuan SI/biofisika eksplisit (`mV`, `ms`, `Hz`, `µm`, `nS`).
4. **Kompatibilitas WebGL2, PWA & Lottie (`W3-11`–`W3-14`, `W3-19`, `W3-20`):** GLB baru wajib `mesh.name = "<ENTITY_ID>"` & `<= 250 KB`, MatCap melingkar simetris `512×512 PNG`, PBR mikro-biologi *seamless tileable* `512×512 PNG`, Lottie mematuhi skema Lottie v5 (`"v":"5.7.4"`, `< 20 KB`), video VP9 720p tanpa audio (`< 500 KB`), dan screenshot PWA memenuhi standar `form_factor: "wide"` (`1280×720`) & `"narrow"` (`390×844`).

---

## 4. Katalog Rinci 22 Kategori Aset Wave 3 & Petunjuk Pemasangan

### W3-01. Poster Pratinjau 2D Isometrik & Disclosure `34` Aset 3D (`ASSET-*`) (`34` file)

Melengkapi seluruh `34` entitas di [assets-3d.json](registries/assets-3d/assets-3d.json) dengan poster pratinjau instan sebelum `.glb` selesai diunduh via `<Suspense>` serta mode 2D hemat daya.

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W3-01.01` | `asset-*.svg` (`34` file 1-to-1 `ASSET-*`) | `34` | SVG `420×260 px`, pratinjau proyeksi isometrik aset 3D, badge studio (`A`–`D`), satuan skala (`mm`/`µm`/`nm`), tabel budget segitiga `LOD0/LOD1/LOD2`, `accuracyClassification`, dan pita `simplificationDisclosure`. | `public/assets/previews/assets-3d/` | [StudioViewport.tsx](src/studios/common/StudioViewport.tsx) (`<Suspense>` fallback), Studio A–D, `MOD-12` (`/knowledge/ASSET-*`) |

### W3-02. Diagram Blok State-Variable `28` Model (`MODEL-*`) & `16` Keluarga Model (`FAM-*`) (`44` file)

Menvisualisasikan struktur matematis internal tiap model (variabel state, aliran umpan balik, event reset spike, `computeEnvelope`, `validityDomain`) serta `16` `modelFamilyId` di [scientific-models.json](registries/scientific-models/scientific-models.json).

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W3-02.01` | `model-001-block.svg` – `model-028-block.svg` | `28` | SVG `680×260 px`, blok integrator variabel state (`stateVariables`), panah kopling input $I_{\text{ext}}$/sinapsis, komparator ambang spike/reset, badge solver & `computeEnvelope`. | `public/assets/diagrams/model-architectures/` | [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx) Panel 1 (*Model Architecture*), `MOD-12` (`/knowledge/MODEL-*`), [MODEL_CATALOG.md](docs/06-computational-models/MODEL_CATALOG.md) |
| `W3-02.02` | `family-fam-01.svg` – `family-fam-16.svg` | `16` | SVG `460×170 px`, kartu keluarga model (`FAM-01` Biophysical Conductance s/d `FAM-16` Coupled Oscillators & Graphs) menampakkan hierarki abstraksi & perbandingan anggota model. | `public/assets/diagrams/model-architectures/` | [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx) selector keluarga model, [ObservatoryPage.tsx](src/modules/m01-observatory/ObservatoryPage.tsx), [MODEL_CATALOG.md](docs/06-computational-models/MODEL_CATALOG.md) |

### W3-03. Strip Sekuens Kausal 4-Tahap Ber-Skala Waktu (`52` `MECH-*`) (`52` file)

Memecah setiap dari `52` mekanisme fisiologis di [physiological-mechanisms.json](registries/mechanisms/physiological-mechanisms.json) menjadi storyboard kausal 4 panel berurutan dengan mistar `timescaleRange`.

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W3-03.01` | `mech-001-seq.svg` – `mech-052-seq.svg` | `52` | SVG `760×210 px`, 4 panel sekuens (Pemicu $\to$ Transduksi $\to$ Amplifikasi/Respon $\to$ Terminasi/Adaptasi), bar skala waktu logaritmik (`µs`–`hari`), serta tautan `EQ-*` & `MODEL-*`. | `public/assets/sequences/mechanisms/` | [UCESInspectorDrawer.tsx](src/components/uces/UCESInspectorDrawer.tsx) (§4 Detailed Mechanism), [NeurophysiologyPage.tsx](src/modules/m07-neurophysiology/NeurophysiologyPage.tsx), [SynapticPage.tsx](src/modules/m05-synaptic/SynapticPage.tsx), `/knowledge/MECH-*` |

### W3-04. Diagram Wiring Terarah Bertanda `+`/`−`/`~` (`34` `CIRC-*`) (`34` file)

Mengubah `orderedNodeIds` dan `dominantNeurotransmitters` di [circuits-and-pathways.json](registries/circuits-pathways/circuits-and-pathways.json) menjadi skematik pengkabelan neurofisiologi terstandar.

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W3-04.01` | `circ-001-wiring.svg` – `circ-034-wiring.svg` | `34` | SVG `720×230 px`, node anatomi terurut dengan konektor bertanda eksitatori (`+` segitiga cyan/biru), inhibitori (`−` batang rose), dan neuromodulatori (`~` putus-putus amber) + badge `connectivityProvenance`. | `public/assets/wiring/circuits/` | [ConnectomicsPage.tsx](src/modules/m06-connectomics/ConnectomicsPage.tsx) (daftar 34 sirkuit), [SystemsPage.tsx](src/modules/m09-systems/SystemsPage.tsx), [UCESInspectorDrawer.tsx](src/components/uces/UCESInspectorDrawer.tsx), `/knowledge/CIRC-*` |

### W3-05. Connectogram Chord `17` Sistem (`SYS-*`), `3` SC/FC/EC & `5` Teori Kesadaran (`25` file)

Memenuhi guardrail ilmiah [ConnectomicsPage.tsx](src/modules/m06-connectomics/ConnectomicsPage.tsx) (`REQ-MOD-007`) dan [CognitivePage.tsx](src/modules/m10-cognitive/CognitivePage.tsx) (`REQ-MOD-011`) serta visualisasi chord 17 sistem fungsional.

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W3-05.01` | `sys-001-chord.svg` – `sys-017-chord.svg` | `17` | SVG `480×480 px`, diagram chord melingkar memetakan `coreStructureIds` $\leftrightarrow$ `circuitIds` $\leftrightarrow$ `mechanismIds` $\leftrightarrow$ `associatedModelIds` untuk 17 sistem di [functional-systems.json](registries/functional-systems/functional-systems.json). | `public/assets/connectograms/systems/` | [SystemsPage.tsx](src/modules/m09-systems/SystemsPage.tsx) (`/explore/systems/:systemId`), `/knowledge/SYS-*` |
| `W3-05.02` | `connectivity-sc-vs-fc-vs-ec.svg`, `connectivity-anti-phrenology-distributed.svg`, `connectivity-null-model-rewiring.svg` | `3` | SVG `860×300 px`, pembedaan eksplisit Structural vs Functional vs Effective Connectivity, prinsip jaringan terdistribusi anti-frenologi, serta mekanisme null-graph Maslov–Sneppen. | `public/assets/diagrams/conceptual-frameworks/` | [ConnectomicsPage.tsx](src/modules/m06-connectomics/ConnectomicsPage.tsx), [CognitivePage.tsx](src/modules/m10-cognitive/CognitivePage.tsx), [NEURAL_CIRCUITS_AND_CONNECTOMICS.md](docs/07-systems-and-cognition/NEURAL_CIRCUITS_AND_CONNECTOMICS.md) |
| `W3-05.03` | `consciousness-gnw-framework.svg`, `consciousness-iit-phi-framework.svg`, `consciousness-predictive-processing.svg`, `consciousness-recurrent-processing.svg`, `consciousness-theories-comparison-matrix.svg` | `5` | SVG `680×360 px` (`920×420` untuk matriks perbandingan), arsitektur Global Neuronal Workspace (ignisi frontoparietal), Integrated Information Theory ($\Phi$), Predictive Processing (pesan prediksi/error), Recurrent Processing, dan tabel komparasi epistemik. | `public/assets/diagrams/conceptual-frameworks/` | [CognitivePage.tsx](src/modules/m10-cognitive/CognitivePage.tsx) (`COG-CONSCIOUSNESS`), [COGNITIVE_NEUROSCIENCE.md](docs/07-systems-and-cognition/COGNITIVE_NEUROSCIENCE.md) |

### W3-06. Kartu Elektrofisiologi Patch-Clamp (`30`) & Plot Polar Morfometri Sholl (`30`) Per Sel (`CELL-*`) (`60` file)

Melengkapi 2D morfologi (W1) dan 3D `.glb` (W2) dengan karakterisasi fungsional elektrofisiologi serta analisis morfometri Sholl standar `NeuroMorpho.Org` untuk seluruh `30` `CELL-*`.

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W3-06.01` | `cell-*-ephys.svg` (`30` file 1-to-1 `CELL-*`) | `30` | SVG `440×210 px`, jejak *whole-cell patch-clamp* khas (step depolarisasi/hiperpolarisasi atau kurva IV pasif untuk glia), nilai $V_{\text{rest}}$, $R_{\text{in}}$, firing phenotype, `primaryNeurotransmitter`, dan `characteristicMarkers`. | `public/assets/cards/cell-electrophysiology/` | [CellularPage.tsx](src/modules/m03-cellular/CellularPage.tsx), [StudioBCellular.tsx](src/studios/StudioBCellular.tsx) panel ephys, `/knowledge/CELL-*` |
| `W3-06.02` | `cell-*-sholl.svg` (`30` file 1-to-1 `CELL-*`) | `30` | SVG `380×260 px`, kurva & lingkaran konsentris Sholl (*jumlah interseksi cabang vs jarak radial dari soma dalam µm*) yang diturunkan dari data `.swc` Wave 1 + statistik panjang total & jumlah percabangan. | `public/assets/cards/cell-sholl/` | [CellularPage.tsx](src/modules/m03-cellular/CellularPage.tsx) tab morphometry, [StudioBCellular.tsx](src/studios/StudioBCellular.tsx), [CELLULAR_NEUROSCIENCE.md](docs/04-cellular-and-molecular/CELLULAR_NEUROSCIENCE.md) |

### W3-07. Kartu Farmakologi Kanal/Reseptor (`33`) & Jalur Metabolisme Neurotransmiter (`8`) (`41` file)

Menjelaskan modulasi farmakologis (agonis, antagonis, penghambat pori/alosterik) pada seluruh `15 MOL-CH-*` + `18 MOL-REC-*`, serta siklus biokimia lengkap 8 sistem neurotransmiter utama.

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W3-07.01` | `pharm-mol-ch-*.svg` (`15`) & `pharm-mol-rec-*.svg` (`18`) | `33` | SVG `460×210 px`, kurva dosis-respons / pergeseran I–V (kontrol vs blokade/modulator: mis. TTX, TEA, ω-Agatoxin, CNQX, APV, Mg²⁺, Bicuculline, Diazepam, Ketamine, Haloperidol, Atropine) + situs kerja & implikasi fisiologis. | `public/assets/cards/pharmacology/` | [MolecularPage.tsx](src/modules/m04-molecular/MolecularPage.tsx), [SynapticPage.tsx](src/modules/m05-synaptic/SynapticPage.tsx), [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx) (konteks TTX/TEA/NMDA), `/knowledge/MOL-*` |
| `W3-07.02` | `pathway-glutamate-glutamine.svg` .. `pathway-glycine-endocannabinoid.svg` | `8` | SVG `760×300 px`, diagram metabolik 4-tahap (Prekursor & Enzim Sintesis $\to$ Transporter Vesikuler `VGLUT`/`VGAT`/`VMAT2`/`VAChT` $\to$ Pelepasan & Reseptor $\to$ Reuptake/Degradasi `EAAT2`/`MAO`/`COMT`/`AChE`). | `public/assets/diagrams/neurochemistry-pathways/` | [MolecularPage.tsx](src/modules/m04-molecular/MolecularPage.tsx) tab `transmitters`, [MOLECULAR_AND_NEUROCHEMICAL_SYSTEMS.md](docs/04-cellular-and-molecular/MOLECULAR_AND_NEUROCHEMICAL_SYSTEMS.md) |

### W3-08. Kartu Peringatan Inferensi Kausal (`26 ANALYTIC-*`) & `10` Tipe Eksperimen (`36` file)

Memvisualisasikan batasan statistik & peringatan kausalitas dari [analysis-methods.json](registries/analysis-methods/analysis-methods.json) serta 10 pola eksperimen baku di [EXPERIMENT_FRAMEWORK_AND_REPRODUCIBILITY.md](docs/11-data-and-research/EXPERIMENT_FRAMEWORK_AND_REPRODUCIBILITY.md).

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W3-08.01` | `analytic-001-limits.svg` – `analytic-026-limits.svg` | `26` | SVG `540×200 px`, ringkasan `inputSpecification` $\to$ `outputSpecification`, asumsi kunci, kotak peringatan amber `causalInferenceWarning`, dan referensi `EQ-*`/`REF-*`. | `public/assets/cards/analytics-warnings/` | [AnalyticsPage.tsx](src/modules/m11-analytics/AnalyticsPage.tsx) (info drawer tiap metode), [UCESInspectorDrawer.tsx](src/components/uces/UCESInspectorDrawer.tsx), `/knowledge/ANALYTIC-*` |
| `W3-08.02` | `exp-single-param.svg` .. `exp-digital-twin.svg` (`10` tipe eksperimen) | `10` | SVG `420×170 px`, skematik visual pola eksekusi tiap tipe (`EXP_SINGLE_PARAM`, `EXP_MULTI_PARAM`, `EXP_PARAM_SWEEP`, `EXP_SENSITIVITY`, `EXP_BASELINE_INTERVENTION`, `EXP_MODEL_COMPARISON`, `EXP_STOCHASTIC_REPEAT`, `EXP_NETWORK_TOPOLOGY`, `EXP_TIME_SERIES`, `EXP_DIGITAL_TWIN`). | `public/assets/cards/experiment-types/` | [ResearchPage.tsx](src/modules/m12-knowledge-library/ResearchPage.tsx), [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx), [EXPERIMENT_FRAMEWORK_AND_REPRODUCIBILITY.md](docs/11-data-and-research/EXPERIMENT_FRAMEWORK_AND_REPRODUCIBILITY.md) |

### W3-09. Kartu Saraf Kranial (`12`), Banner `16` Divisi Anatomi & `12` Ultrastruktur Subseluler (`40` file)

Memberikan identitas visual khusus untuk 12 saraf kranial (modalitas sensorik/motorik/parasimpatik & foramen), 16 divisi makro anatomi, serta 12 organel/kompartemen ultrastruktural.

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W3-09.01` | `anat-cn-i-clinical.svg` – `anat-cn-xii-clinical.svg` | `12` | SVG `460×220 px`, asal nukleus batang otak/forebrain, jenis serat (Sensory/Motor/Mixed/Parasympathetic), jalur target utama, dan lokasi MNI. | `public/assets/atlas-2d/cranial-nerves/` | [NeuroanatomyPage.tsx](src/modules/m02-neuroanatomy/NeuroanatomyPage.tsx) (`/explore/anatomy/ANAT-CN-*`), `/knowledge/ANAT-CN-*` |
| `W3-09.02` | `div-amygdala-limbic.svg` .. `div-white-matter-tracts.svg` (`16` divisi) | `16` | SVG `820×120 px`, banner header berwarna `DIVISION_COLOR` dengan siluet anatomis dan ringkasan jumlah struktur anggota. | `public/assets/banners/anatomy-divisions/` | [NeuroanatomyPage.tsx](src/modules/m02-neuroanatomy/NeuroanatomyPage.tsx) (group headers), [NEUROANATOMY_SPECIFICATION.md](docs/03-neuroanatomy/NEUROANATOMY_SPECIFICATION.md) |
| `W3-09.03` | `ultra-soma-nucleus.svg` .. `ultra-astrocyte-bbb-endfoot.svg` (`12` organel) | `12` | SVG `480×260 px`, diagram penampang mikroskopi elektron skematis untuk 12 kompartemen subseluler & unit neurovaskular BBB. | `public/assets/atlas-2d/ultrastructure/` | [CellularPage.tsx](src/modules/m03-cellular/CellularPage.tsx), [StudioBCellular.tsx](src/studios/StudioBCellular.tsx), [CELLULAR_NEUROSCIENCE.md](docs/04-cellular-and-molecular/CELLULAR_NEUROSCIENCE.md) |

### W3-10. 12 Plat Atlas Neuroanatomi & Elektrofisiologi Klasik Resolusi Tinggi (`12` file)

Dua belas plat referensi standar emas pengajaran neurosains & teknik biomedis beresolusi vektor tinggi (`1200×760 px`).

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W3-10.01` | `plate-brodmann-52-areas.svg`, `plate-cortical-homunculus.svg`, `plate-neocortex-layers-stains.svg`, `plate-hippocampal-lamella.svg`, `plate-cerebellar-folium-circuit.svg`, `plate-basal-ganglia-loops.svg`, `plate-visual-streams-retinotopy.svg`, `plate-auditory-tonotopy-pathway.svg`, `plate-spinal-rexed-laminae-tracts.svg`, `plate-autonomic-symp-parasymp.svg`, `plate-circle-of-willis-bbb.svg`, `plate-eeg-10-20-10-10-montage.svg` | `12` | SVG `1200×760 px` mode gelap workstation, label anatomi Latin + Inggris, aksen warna Okabe–Ito, siap zoom tanpa pecah. | `public/assets/atlas-2d/classic-plates/` | [NeuroanatomyPage.tsx](src/modules/m02-neuroanatomy/NeuroanatomyPage.tsx), [SystemsPage.tsx](src/modules/m09-systems/SystemsPage.tsx), [NeurophysiologyPage.tsx](src/modules/m07-neurophysiology/NeurophysiologyPage.tsx), [AnalyticsPage.tsx](src/modules/m11-analytics/AnalyticsPage.tsx) (montase 10–20/10–10 EEG) |

### W3-11. Stack Irisan MNI152 Tri-Planar Resolusi Tinggi untuk Interactive Slice Scrubber (`45` PNG) (`45` file)

Mendukung slider pemotong bidang ortogonal di [StudioABrain.tsx](src/studios/StudioABrain.tsx) dengan 45 irisan berkalibrasi milimeter MNI (`15` aksial + `15` koronal + `15` sagital) untuk pratinjau 2D sinkron real-time.

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W3-11.01` | `axial/z-m40.png` .. `z-p72.png` (`15`, tiap 8 mm), `coronal/y-m80.png` .. `y-p60.png` (`15`, tiap 10 mm), `sagittal/x-m63.png` .. `x-p63.png` (`15`, tiap 9 mm) | `45` | PNG `512×512 px` sintetis terkalibrasi MNI (`SYNTHETIC_ATLAS_REFERENCE`), kontras gray/white matter/ventrikel + overlay garis batas korteks & nukleus dalam + mistar RAS mm. | `public/assets/atlas-2d/mni-stack/{axial,coronal,sagittal}/` | [NeuroanatomyPage.tsx](src/modules/m02-neuroanatomy/NeuroanatomyPage.tsx) & [StudioABrain.tsx](src/studios/StudioABrain.tsx) (panel 2D Orthogonal Slice Scrubber tersinkron dengan `clipSagittal`/`clipCoronal`/`clipAxial`) |

### W3-12. Model 3D Ekstra: `12` Motif Mikrosirkuit, `12` Detail Saraf Kranial & `12` Organel Subseluler (`36` GLB) (`36` file)

Memperkaya Studio D, Studio A, dan Studio B dengan model 3D khusus motif konektivitas, anatomi detail CN I–XII, serta organel subseluler skala nanometer–mikrometer.

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W3-12.01` | `motif-ff-excitation.glb` .. `motif-ping-gamma-oscillator.glb` (`12` GLB) | `12` | glTF 2.0 `.glb` (`40–140 KB`), geometri 3D piramida eksitatori (`#38BDF8`), bola interneuron inhibitori (`#F43F5E`), dan tabung sinapsis terarah untuk 12 motif sirkuit kanonis. | `public/assets/models/studio-d/motifs/` | [StudioDNetwork.tsx](src/studios/StudioDNetwork.tsx) (mode galeri motif mikrosirkuit), [ConnectomicsPage.tsx](src/modules/m06-connectomics/ConnectomicsPage.tsx) |
| `W3-12.02` | `anat-cn-i-detail.glb` .. `anat-cn-xii-detail.glb` (`12` GLB) | `12` | glTF 2.0 `.glb` (`35–100 KB`), segmen batang otak/forebrain referensi transparan + akar keluar (*root exit zone*) dan percabangan utama tiap saraf kranial. | `public/assets/models/studio-a/cranial-nerves-detail/` | [StudioABrain.tsx](src/studios/StudioABrain.tsx) (mode fokus saraf kranial), `/explore/anatomy/ANAT-CN-*` |
| `W3-12.03` | `org-nucleus-chromatin.glb` .. `org-bbb-endfoot-capillary.glb` (`12` GLB) | `12` | glTF 2.0 `.glb` (`45–150 KB`), potongan melintang 3D organel neuronal & unit neurovaskular (krista mitokondria, tumpukan Golgi, spiral mielin, endfoot astrosit membungkus kapiler). | `public/assets/models/studio-b/ultrastructure/` | [StudioBCellular.tsx](src/studios/StudioBCellular.tsx) (zoom subseluler L1–L3), [CellularPage.tsx](src/modules/m03-cellular/CellularPage.tsx) |

### W3-13. Perpustakaan `12` MatCap Ilmiah 3D & `24` Tekstur PBR Mikro-Biologi/Histologi Seamless (`36` PNG) (`36` file)

Memungkinkan pengguna mengganti mode rendering Studio A–D antara *Clinical Clay*, *SEM Electron Microscopy*, *GFP/RFP Fluorescence*, *Golgi Silver*, *Nissl Stain*, dan *X-Ray Glass* dengan performa tinggi (`MeshMatcapMaterial`).

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W3-13.01` | `matcap-cortex-clay.png` .. `matcap-heatmap-ceramic.png` (`12` MatCap) | `12` | PNG `512×512 px` bola pencahayaan MatCap presisi untuk `THREE.MeshMatcapMaterial` (0 overhead shadow map, 60 fps di perangkat mobile/integrated GPU). | `public/assets/textures/matcaps/` | [StudioViewport.tsx](src/studios/common/StudioViewport.tsx) (dropdown *Shading Mode* di Studio A–D) |
| `W3-13.02` | `bio-*-{albedo,normal,roughness}.png` (`8` set × `3` = `24` PNG) | `24` | PNG `512×512 px` *seamless tileable* (lipid bilayer, sulkus korteks, anisotropi traktus white-matter, lamela mielin, sitoplasma Nissl, PSD padat-elektron, filamen GFAP, endotelium kapiler). | `public/assets/textures/pbr-bio/` | Material `MeshStandardMaterial` / `MeshPhysicalMaterial` di Studio A, B, dan C |

### W3-14. Animasi Mikro Vektor Lottie v5 JSON (`16` JSON) (`16` file)

Menghidupkan feedback UI asinkron (Web Worker, sweep, upload BIDS, zoom skala, validasi) dengan vektor 60 fps ultra-ringan (`< 20 KB`/file).

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W3-14.01` | `anim-ap-propagation.json` .. `anim-repro-bundle-export.json` (`16` Lottie v5) | `16` | JSON Lottie v5 (`"v":"5.7.4"`, 60 fps, loop mulus `90–150` frame, warna token CORTEXIA `#38BDF8`/`#06B6D4`/`#A855F7`/`#10B981`). | `public/assets/lottie/` | [AppShell.tsx](src/components/shell/AppShell.tsx), [LandingPage.tsx](src/modules/m00-landing/LandingPage.tsx), [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx), [DigitalTwinPage.tsx](src/modules/m08-comp-lab/DigitalTwinPage.tsx), [AnalyticsPage.tsx](src/modules/m11-analytics/AnalyticsPage.tsx), [ResearchPage.tsx](src/modules/m12-knowledge-library/ResearchPage.tsx) |

### W3-15. Snapshot Golden Output Simulasi Referensi (`28` `MODEL-*`) (`28` JSON) (`28` file)

Snapshot keluaran simulasi referensi terkompresi (`seed = 42`, preset default) untuk 100% dari 28 model, memungkinkan *zero-wait instant preview* dan regression testing otomatis.

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W3-15.01` | `golden-model-001.json` – `golden-model-028.json` | `28` | JSON `< 35 KB`/file memuat `modelId`, `presetId`, `solverId`, `dtMs`, `seed`, vektor waktu/seri terdesimasi (`<= 250` titik), `summaryMetrics`, dan checksum deterministik. | `public/assets/samples/golden-outputs/` | [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx) (pratinjau cepat), [ObservatoryPage.tsx](src/modules/m01-observatory/ObservatoryPage.tsx), QA regresi numerik |

### W3-16. Fixture Ground-Truth Analitik (`26`) & Cuplikan Data Preview Dataset (`22`) (`48` JSON) (`48` file)

Memberikan contoh input siap uji dengan jawaban matematis pasti untuk setiap dari `26` metode `ANALYTIC-*`, plus cuplikan data langsung bagi seluruh `22` entri `DSET-*`.

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W3-16.01` | `gt-analytic-001.json` – `gt-analytic-026.json` (`26` fixture) | `26` | JSON `SYNTHETIC_BENCHMARK` memuat data input (sinyal EEG/LFP, spike train, matriks graf, sampel statistik) beserta `expectedGroundTruth` (mis. puncak `10.0 Hz`, `PLV=0.85`, `Q=0.62`, `p<0.01`). | `public/assets/samples/analytics-groundtruth/` | [AnalyticsPage.tsx](src/modules/m11-analytics/AnalyticsPage.tsx) (tombol *Load Ground-Truth Example* per metode `ANALYTIC-*`) |
| `W3-16.02` | `preview-dset-001.json` – `preview-dset-022.json` (`22` preview) | `22` | JSON `< 40 KB` berisi metadata lisensi/atribusi + 20–50 baris sampel struktural/sinyal sintetis terkalibrasi persis mengikuti `format`, `samplingRateHz`, `channelCount`, dan `units` di [datasets.json](registries/datasets/datasets.json). | `public/assets/samples/datasets-preview/` | [KnowledgePage.tsx](src/modules/m12-knowledge-library/KnowledgePage.tsx) (`/knowledge/datasets/:datasetId`), [DataTableModal.tsx](src/components/ui/DataTableModal.tsx) |

### W3-17. Diagram Kontrak `24` JSON Schema & Kartu Traceability `28` Persyaratan (`REQ-*`) (`52` SVG) (`52` file)

Visualisasi dokumentasi rekayasa & audit kepatuhan terhadap seluruh 24 skema di `schemas/` dan 28 persyaratan di [requirements-traceability.json](registries/traceability/requirements-traceability.json).

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W3-17.01` | `schema-*.svg` (`24` file 1-to-1 `.schema.json`) | `24` | SVG `560×300 px`, kotak entitas UML/JSON-Schema menampilkan `required` fields, tipe data, enum, pattern regex ID, dan relasi referensi silang. | `public/assets/docs-media/schemas/` | [DATA_ARCHITECTURE.md](docs/11-data-and-research/DATA_ARCHITECTURE.md), [DOCUMENTATION_STANDARD.md](docs/00-governance/DOCUMENTATION_STANDARD.md) |
| `W3-17.02` | `req-*.svg` (`28` file 1-to-1 `REQ-*`) | `28` | SVG `560×185 px`, badge prioritas `P0`/`P1`, kategori, modul terkait, skema/dokumen, metode validasi, dan status `acceptanceCriteria`. | `public/assets/docs-media/requirements/` | [TRACEABILITY_MATRIX.md](docs/14-quality-and-validation/TRACEABILITY_MATRIX.md), [ACCEPTANCE_CRITERIA.md](docs/14-quality-and-validation/ACCEPTANCE_CRITERIA.md), `/knowledge/validation` |

### W3-18. Flashcard Visual `33` Istilah Glosarium & `12` Lembar Saku Dwibahasa EN/ID (`MOD-01`–`12`) (`45` SVG) (`45` file)

Menjembatani pemahaman terminologi neurosains komputasional melalui flashcard visual 1-to-1 dengan [GLOSSARY.md](docs/00-governance/GLOSSARY.md) serta lembar referensi 1-halaman dwibahasa Inggris–Indonesia.

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W3-18.01` | `gloss-01-*.svg` – `gloss-33-*.svg` (`33` istilah glosarium) | `33` | SVG `420×210 px`, istilah kunci, definisi ringkas terverifikasi, ikon/mini-skematik konsep, dan rujukan entitas terkait. | `public/assets/cards/glossary/` | [KnowledgePage.tsx](src/modules/m12-knowledge-library/KnowledgePage.tsx), [GLOSSARY.md](docs/00-governance/GLOSSARY.md) |
| `W3-18.02` | `sheet-mod-01-en-id.svg` – `sheet-mod-12-en-id.svg` (`12` lembar modul) | `12` | SVG A4 (`794×1123 px`), ringkasan konsep utama, rumus/entitas kunci, dan kosakata dwibahasa **English ↔ Bahasa Indonesia** per modul `MOD-01`–`MOD-12`. | `public/assets/cheatsheets/bilingual/` | [ObservatoryPage.tsx](src/modules/m01-observatory/ObservatoryPage.tsx), unduhan belajar mandiri per modul |

### W3-19. Onboarding `12` Modul, `4` Shortcut/Gestur, `6` Screenshot PWA Rich Install & `12` OG Sub-Rute (`34` File) (`34` file)

Meningkatkan retensi pengguna baru, mendukung instalasi aplikasi PWA modern (*Chromium Richer Install UI*), serta memperbaiki pratinjau tautan media sosial untuk sub-rute `/knowledge/*`, `/research/*`, dan `/analytics/*`.

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W3-19.01` | `tour-mod-01.svg` – `tour-mod-12.svg` (`12` spotlight) & `shortcuts-*.svg` / `gestures-*.svg` (`4`) | `16` | SVG `520×260 px` (spotlight onboarding 3 poin utama tiap modul) & `760×420 px` (peta tombol `Cmd/Ctrl+K`, `Esc`, orbit/pan/slice, Lab run/reset, dan gestur sentuh mobile UCES). | `public/assets/onboarding/` | [AppShell.tsx](src/components/shell/AppShell.tsx) (modal bantuan `?` & first-visit tour), [CommandSearchModal.tsx](src/components/shell/CommandSearchModal.tsx) |
| `W3-19.02` | `pwa-desktop-*-1280x720.png` (`3`) & `pwa-mobile-*-390x844.png` (`3`) | `6` | PNG resolusi standar PWA `screenshots` (`1280×720` wide & `390×844` narrow) menampilkan Observatory, Studio A 3D, dan Comp Lab. | `public/assets/pwa/screenshots/` | `public/assets/config/site.webmanifest` (field `screenshots` untuk dialog install PWA Chrome/Edge/Android) |
| `W3-19.03` | `og-knowledge-graph.png` .. `og-digital-twin-suite.png` (`12` OG sub-rute) | `12` | PNG `1200×630 px` OpenGraph/Twitter card untuk 12 sub-rute strategis di luar 15 kartu OG Wave 1. | `public/assets/social/subroutes/` | Tag `<meta property="og:image">` pada halaman pre-emitted GitHub Pages (`ADR-011`) |

### W3-20. Video Loop Animasi Mekanisme & Model Komputasional 720p VP9 (`12` WebM) (`12` file)

Melengkapi 6 video overview modul Wave 1 dengan 12 loop animasi mekanisme biofisika & simulasi hidup (tanpa audio, siap `autoplay muted loop playsinline`).

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W3-20.01` | `loop-hh-gates-mhn.webm` .. `loop-connectome-68-orbit.webm` (`12` video) | `12` | WebM VP9 `1280×720 px`, `24 fps`, durasi `4–5 s`, seamless loop, `< 400 KB`/file — animasi gerbang `m,h,n` HH, orbit FHN, atenuasi kabel EPSP, koinsidensi NMDA, evolusi STDP, transisi Brunel AI→SR, sinkronisasi lingkaran Kuramoto, spektrogram Morlet, flythrough MNI, turntable neuron 3D, siklus sinapsis 6 tahap, orbit konektom 68-region. | `public/assets/docs-media/videos-ext/` | [LandingPage.tsx](src/modules/m00-landing/LandingPage.tsx), [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx), [SynapticPage.tsx](src/modules/m05-synaptic/SynapticPage.tsx), [AnalyticsPage.tsx](src/modules/m11-analytics/AnalyticsPage.tsx), [README.md](README.md) |

### W3-21. UI Chrome: Pola Tile Seamless, Divider, Extra Empty States & Banner Rilis/Sitasi (`14` SVG) (`14` file)

Detail estetika mikro dan status kosong spesifik yang belum tercakup 10 empty state Wave 1.

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W3-21.01` | `tile-*.svg` (`4`), `divider-*.svg` (`2`), `empty-*.svg` (`4`), `release-banner-v1-0-0.svg`, `email-academic-digest-header.svg`, `bookmark-print-strip.svg`, `citation-bibtex-card.svg` | `14` | SVG ringan (`< 12 KB`): 4 tile latar seamless (`128×128`), 2 divider horizontal, 4 ilustrasi empty-state spesifik (`notebook-starter`, `compare-runs`, `search-no-match`, `validation-pending`), banner rilis, header newsletter, pembatas buku cetak, & kartu sitasi BibTeX. | `public/assets/ui-chrome/` | [global.css](src/styles/global.css), [ResearchPage.tsx](src/modules/m12-knowledge-library/ResearchPage.tsx), [CommandSearchModal.tsx](src/components/shell/CommandSearchModal.tsx), [KnowledgePage.tsx](src/modules/m12-knowledge-library/KnowledgePage.tsx), GitHub Releases |

### W3-22. Morfologi `.swc` Komparatif/Plastisitas (`12`) & Matriks Topologi Graf Kanonis (`8`) (`20` File) (`20` file)

Memperluas `30` `.swc` Wave 1 dan `4` matriks Wave 1 dengan perbandingan morfologi sehat vs reaktif/plastik serta benchmark lengkap 8 kelas topologi graf jaringan saraf.

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W3-22.01` | `swc-pyramidal-l5-young-sparse.swc` .. `swc-retinal-ganglion-midget-parasol.swc` (`12` SWC) | `12` | ASCII SWC 7-kolom valid (`parent_n < n`, root `-1`, satuan `µm`) untuk studi perbandingan pertumbuhan dendrit, plastisitas spine, dan transisi mikroglia ramified→bushy→ameboid. | `public/assets/models/swc-ext/` | [StudioBCellular.tsx](src/studios/StudioBCellular.tsx) (perbandingan morfologi), [CellularPage.tsx](src/modules/m03-cellular/CellularPage.tsx) |
| `W3-22.02` | `mat-er-random-48.csv`, `mat-ws-smallworld-48.csv`, `mat-ba-scalefree-48.csv`, `mat-sbm-4community-48.csv`, `mat-richclub-core-periphery-48.csv`, `mat-synfire-5layer-50.csv`, `mat-ring-lattice-48.csv`, `mat-directed-effective-ec-24.csv` | `8` | CSV matriks ketetanggaan berlabel (`SYNTHETIC_TOPOLOGY`, deterministik `seed = 42`) mencakup 7 graf tak-berarah (`N=48–50`) + 1 matriks konektivitas efektif berarah asimetris (`N=24`). | `public/assets/samples/matrices-ext/` | [ConnectomicsPage.tsx](src/modules/m06-connectomics/ConnectomicsPage.tsx) & [AnalyticsPage.tsx](src/modules/m11-analytics/AnalyticsPage.tsx) (`networks` workspace) |

---

## 5. Matriks Pemasangan Cepat Wave 3 Berdasarkan Modul & Route

| Modul / Area | Route Utama | File Sumber Target | Kategori Wave 3 yang Dipasang |
|---|---|---|---|
| `MOD-00` Landing & PWA | `/`, `site.webmanifest` | [LandingPage.tsx](src/modules/m00-landing/LandingPage.tsx) | `W3-14` (Lottie), `W3-19.02/03` (6 PWA screenshots, 12 OG sub-rute), `W3-20` (video loops), `W3-21` (tile & release banner) |
| `MOD-01` Observatory | `/explore/observatory` | [ObservatoryPage.tsx](src/modules/m01-observatory/ObservatoryPage.tsx) | `W3-02.02` (16 FAM-*), `W3-14` (Lottie scale zoom), `W3-15` (golden outputs), `W3-18.02` (12 lembar EN/ID), `W3-19.01` (onboarding) |
| `MOD-02` Neuroanatomy & Studio A | `/explore/anatomy/*` | [NeuroanatomyPage.tsx](src/modules/m02-neuroanatomy/NeuroanatomyPage.tsx), [StudioABrain.tsx](src/studios/StudioABrain.tsx) | `W3-01` (preview 3D), `W3-09.01/02` (12 CN + 16 divisi), `W3-10` (plat klasik), `W3-11` (45 MNI slice PNG), `W3-12.02` (12 GLB CN), `W3-13` (MatCap/PBR-Bio) |
| `MOD-03` Cellular & Studio B | `/explore/cellular/*` | [CellularPage.tsx](src/modules/m03-cellular/CellularPage.tsx), [StudioBCellular.tsx](src/studios/StudioBCellular.tsx) | `W3-01`, `W3-06` (30 ephys + 30 Sholl), `W3-09.03` (12 ultrastruktur 2D), `W3-12.03` (12 organel GLB), `W3-13` (MatCap SEM/GFP/Golgi), `W3-22.01` (12 SWC ekstensi) |
| `MOD-04` & `MOD-05` Molecular & Synaptic | `/explore/molecular/*`, `/explore/synapses/*` | [MolecularPage.tsx](src/modules/m04-molecular/MolecularPage.tsx), [SynapticPage.tsx](src/modules/m05-synaptic/SynapticPage.tsx), [StudioCSynaptic.tsx](src/studios/StudioCSynaptic.tsx) | `W3-01`, `W3-03` (sekuens mekanisme), `W3-07` (33 farmakologi + 8 jalur NT), `W3-13` (PBR lipid/PSD), `W3-14` (Lottie eksositosis/STDP), `W3-20` (video sinapsis/NMDA) |
| `MOD-06` Connectomics & Studio D | `/explore/circuits/*` | [ConnectomicsPage.tsx](src/modules/m06-connectomics/ConnectomicsPage.tsx), [StudioDNetwork.tsx](src/studios/StudioDNetwork.tsx) | `W3-04` (34 wiring bertanda), `W3-05.02` (SC/FC/EC & null-graph), `W3-12.01` (12 motif GLB), `W3-20` (video connectome), `W3-22.02` (8 matriks graf) |
| `MOD-07` & `MOD-08` Physiology, Lab & Twin | `/explore/physiology/*`, `/lab/*` | [NeurophysiologyPage.tsx](src/modules/m07-neurophysiology/NeurophysiologyPage.tsx), [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx), [DigitalTwinPage.tsx](src/modules/m08-comp-lab/DigitalTwinPage.tsx) | `W3-02` (28 blok model + 16 FAM), `W3-03` (52 MECH), `W3-07.01` (farmakologi TTX/TEA), `W3-08.02` (10 tipe EXP), `W3-14` (Lottie worker/sweep/twin), `W3-15` (28 golden JSON), `W3-20` (video model) |
| `MOD-09` & `MOD-10` Systems & Cognition | `/explore/systems/*`, `/explore/cognition/*` | [SystemsPage.tsx](src/modules/m09-systems/SystemsPage.tsx), [CognitivePage.tsx](src/modules/m10-cognitive/CognitivePage.tsx) | `W3-04`, `W3-05` (17 chord SYS-* + anti-frenologi + 5 teori kesadaran), `W3-10` (plat visual/auditori/basal ganglia/otonom) |
| `MOD-11` Analytics | `/analytics/*` | [AnalyticsPage.tsx](src/modules/m11-analytics/AnalyticsPage.tsx) | `W3-08.01` (26 warning kausal), `W3-10` (montase 10–20 EEG), `W3-14` (Lottie BIDS/EEG), `W3-16.01` (26 fixture ground-truth), `W3-20` (video Morlet), `W3-22.02` (8 matriks graf) |
| `MOD-12` Knowledge, Research & Docs | `/knowledge/*`, `/research/*`, `docs/` | [KnowledgePage.tsx](src/modules/m12-knowledge-library/KnowledgePage.tsx), [ResearchPage.tsx](src/modules/m12-knowledge-library/ResearchPage.tsx), [AppShell.tsx](src/components/shell/AppShell.tsx) | `W3-01`–`W3-08`, `W3-16.02` (22 preview DSET-*), `W3-17` (24 schema + 28 REQ-*), `W3-18` (33 glosarium + 12 EN/ID), `W3-19` (onboarding/shortcuts/OG), `W3-21` (empty states & BibTeX) |

---

## 6. Prioritas Produksi Wave 3 (`W3-P0`–`W3-P4`) & Checklist QA

| Tahap | Fokus Kategori | Jumlah File | Nilai Utama |
|---|---|---:|---|
| **W3-P0 (Inti Ilmiah & UCES Mendalam)** | `W3-01` (34 ASSET), `W3-02` (44 MODEL/FAM), `W3-03` (52 MECH), `W3-04` (34 CIRC), `W3-05` (25 SYS/SC-FC-EC/Consciousness) | `189` | Menutup seluruh representasi struktural, mekanistik, dan epistemik pada 12 modul. |
| **W3-P1 (Biomedis Seluler, Farmakologi & Analitik)** | `W3-06` (60 Ephys/Sholl), `W3-07` (41 Farmakologi/NT), `W3-08` (36 Warning/ExpType), `W3-09` (40 CN/Div/Ultra), `W3-10` (12 Plat Klasik) | `189` | Kedalaman setara buku teks & atlas laboratorium untuk kedokteran, biologi, dan biomedis. |
| **W3-P2 (3D Ekstra, MNI Stack, MatCap & PBR-Bio)** | `W3-11` (45 MNI Stack PNG), `W3-12` (36 GLB Motif/CN/Organel), `W3-13` (36 MatCap/PBR-Bio), `W3-22` (20 SWC/Matriks) | `137` | Meningkatkan interaktivitas visualisasi 3D & 2D slice scrubbing tanpa beban GPU berat. |
| **W3-P3 (Golden Outputs, Ground-Truth & Governance)** | `W3-15` (28 Golden JSON), `W3-16` (48 GT Analitik & DSET Preview), `W3-17` (52 Schema & REQ-*), `W3-18` (45 Glosarium & EN/ID) | `173` | Menjamin demo 1-klik berfungsi 100%, dukungan dwibahasa, serta audit skema & traceability. |
| **W3-P4 (Motion, Video, Onboarding, PWA & Chrome)** | `W3-14` (16 Lottie), `W3-19` (34 Onboarding/Shortcuts/PWA/OG), `W3-20` (12 WebM), `W3-21` (14 UI Chrome) | `76` | Polish tingkat produksi: animasi 60 fps, Richer PWA Install, pratinjau OG sub-rute, dan video demo. |
| **TOTAL** | **`W3-P0` s/d `W3-P4`** | **`764`** | **0 tabrakan terhadap 1.941 file Wave 1+2 (gabungan 2.705 aset).** |

### Checklist QA Wajib Saat Produksi Wave 3 Nanti

- [x] **Zero Collision Check:** Terverifikasi — seluruh `764` file Wave 3 tidak menimpa 1 pun dari `1.941` file Wave 1+2 (gabungan tepat **`2.705` file**, **`53.38 MB`**).
- [x] **SVG & XML Hygiene:** Terverifikasi — seluruh `505` SVG Wave 3 valid XML, memiliki `viewBox`, bebas `<script>` & URL eksternal.
- [x] **glTF 2.0 & Three.js Validation:** Terverifikasi — seluruh `36/36` GLB baru (`W3-12`, `max 93.6 KB`) lolos `THREE.GLTFLoader` (`0` error).
- [x] **PNG, Lottie, JSON, SWC, CSV & WebM Validation:** Terverifikasi — seluruh `99` PNG lolos `Pillow.verify()`, `16` Lottie valid skema v5, `76` JSON fixture valid, `12` SWC lolos invarian `parent_n < n`, `8` matriks CSV valid dimensi, dan `12` WebM VP9 1280×720 lulus `ffprobe`.
- [x] **Zero Source Code Drift:** Terverifikasi via `git status --short` — `0` file ter-track (`src/`, `index.html`, `registries/`, `public/data/`, `scripts/`, `docs/`, `reports/`) yang berubah.

---

## 7. Lampiran Indeks Lengkap 1-to-1 Wave 3 (Zero-Omission Reference Indices)

### Lampiran A — Daftar Lengkap `34` Poster Pratinjau Aset 3D (`W3-01` -> `public/assets/previews/assets-3d/`)

| ID | Nama Aset 3D | Studio | Klasifikasi Akurasi | File Target (`W3-01`) |
|---|---|---|---|---|
| `ASSET-BRAIN-WHOLE` | Whole Human Brain Pial & White-Matter Reference Assembly | `STUDIO_A_WHOLE_BRAIN` | `PROCEDURAL_EDUCATIONAL_APPROXIMATION` | `previews/assets-3d/asset-brain-whole.svg` |
| `ASSET-HEMISPHERES-3D` | Left & Right Cerebral Hemispheres with Split Sagittal Seam | `STUDIO_A_WHOLE_BRAIN` | `PROCEDURAL_EDUCATIONAL_APPROXIMATION` | `previews/assets-3d/asset-hemispheres-3d.svg` |
| `ASSET-LOBES-CORTEX-3D` | Six Cerebral Lobes (Frontal, Parietal, Temporal, Occipital, Insular, Limbic) | `STUDIO_A_WHOLE_BRAIN` | `PROCEDURAL_EDUCATIONAL_APPROXIMATION` | `previews/assets-3d/asset-lobes-cortex-3d.svg` |
| `ASSET-CORTICAL-GYRI-3D` | Major Cortical Gyri, Sulci & Functional Landmarks (M1, S1, V1, A1, Broca, dlPFC) | `STUDIO_A_WHOLE_BRAIN` | `PROCEDURAL_EDUCATIONAL_APPROXIMATION` | `previews/assets-3d/asset-cortical-gyri-3d.svg` |
| `ASSET-HIPPOCAMPUS-3D` | Hippocampal Formation & Subfield Complex (DG, CA3, CA2, CA1, Subiculum, EC) | `STUDIO_A_WHOLE_BRAIN` | `PROCEDURAL_EDUCATIONAL_APPROXIMATION` | `previews/assets-3d/asset-hippocampus-3d.svg` |
| `ASSET-AMYGDALA-3D` | Amygdaloid Nuclear Complex (BLA, CeA & Corticomedial Divisions) | `STUDIO_A_WHOLE_BRAIN` | `PROCEDURAL_EDUCATIONAL_APPROXIMATION` | `previews/assets-3d/asset-amygdala-3d.svg` |
| `ASSET-LIMBIC-SYSTEM-3D` | Extended Limbic Ring (Cingulate, Parahippocampal, Fornix, Septum, Basal Forebrain) | `STUDIO_A_WHOLE_BRAIN` | `PROCEDURAL_EDUCATIONAL_APPROXIMATION` | `previews/assets-3d/asset-limbic-system-3d.svg` |
| `ASSET-BASAL-GANGLIA-3D` | Basal Ganglia Nuclei (Caudate, Putamen, NAc, GPe, GPi, STN, Substantia Nigra) | `STUDIO_A_WHOLE_BRAIN` | `PROCEDURAL_EDUCATIONAL_APPROXIMATION` | `previews/assets-3d/asset-basal-ganglia-3d.svg` |
| `ASSET-THALAMUS-HYPO-3D` | Diencephalon: Thalamic Nuclei (VPL, VPM, VL, LGN, MGN, MD, Pulvinar, TRN) & Hypothalamus | `STUDIO_A_WHOLE_BRAIN` | `PROCEDURAL_EDUCATIONAL_APPROXIMATION` | `previews/assets-3d/asset-thalamus-hypo-3d.svg` |
| `ASSET-CEREBELLUM-3D` | Cerebellum (Cortex, Vermis, Flocculonodular Lobe, Deep Nuclei & Peduncles) | `STUDIO_A_WHOLE_BRAIN` | `PROCEDURAL_EDUCATIONAL_APPROXIMATION` | `previews/assets-3d/asset-cerebellum-3d.svg` |
| `ASSET-BRAINSTEM-3D` | Brainstem (Midbrain, Pons, Medulla) & Deep Neuromodulatory/Relay Nuclei | `STUDIO_A_WHOLE_BRAIN` | `PROCEDURAL_EDUCATIONAL_APPROXIMATION` | `previews/assets-3d/asset-brainstem-3d.svg` |
| `ASSET-VENTRICLES-3D` | Ventricular System (Lateral, Third, Fourth Ventricles, Choroid Plexus & Meninges) | `STUDIO_A_WHOLE_BRAIN` | `PROCEDURAL_EDUCATIONAL_APPROXIMATION` | `previews/assets-3d/asset-ventricles-3d.svg` |
| `ASSET-SPINAL-CORD-3D` | Spinal Cord Cross-Section & Longitudinal Tract Assembly | `STUDIO_A_WHOLE_BRAIN` | `PROCEDURAL_EDUCATIONAL_APPROXIMATION` | `previews/assets-3d/asset-spinal-cord-3d.svg` |
| `ASSET-CRANIAL-NERVES-3D` | Twelve Cranial Nerves (CN I–XII), Retina & Cochlea Sensory Organs | `STUDIO_A_WHOLE_BRAIN` | `PROCEDURAL_EDUCATIONAL_APPROXIMATION` | `previews/assets-3d/asset-cranial-nerves-3d.svg` |
| `ASSET-PNS-OVERVIEW` | Peripheral Nervous System (DRG, Sympathetic Chain & Parasympathetic/Enteric Plexuses) | `STUDIO_A_WHOLE_BRAIN` | `PROCEDURAL_EDUCATIONAL_APPROXIMATION` | `previews/assets-3d/asset-pns-overview.svg` |
| `ASSET-WHITE-MATTER-TRACTS` | Major Association, Commissural & Projection White-Matter Tracts | `STUDIO_A_WHOLE_BRAIN` | `PROCEDURAL_EDUCATIONAL_APPROXIMATION` | `previews/assets-3d/asset-white-matter-tracts.svg` |
| `ASSET-CORTICAL-COLUMN-3D` | Six-Layered Neocortical Column Mesoscopic Cutaway (L1–L6) | `STUDIO_A_WHOLE_BRAIN` | `PROCEDURAL_EDUCATIONAL_APPROXIMATION` | `previews/assets-3d/asset-cortical-column-3d.svg` |
| `ASSET-NEURON-PYRAMIDAL-3D` | Reconstructed Cortical L5 & Hippocampal CA1 Pyramidal Neurons (SWC Tube Mesh) | `STUDIO_B_CELLULAR` | `PROCEDURAL_EDUCATIONAL_APPROXIMATION` | `previews/assets-3d/asset-neuron-pyramidal-3d.svg` |
| `ASSET-NEURON-INTERNEURON-3D` | Cortical GABAergic Interneuron Trio (PV+ Basket, PV+ Chandelier, SST+ Martinotti, VIP+) | `STUDIO_B_CELLULAR` | `PROCEDURAL_EDUCATIONAL_APPROXIMATION` | `previews/assets-3d/asset-neuron-interneuron-3d.svg` |
| `ASSET-NEURON-CEREBELLAR-3D` | Cerebellar Purkinje, Granule & Golgi Cellular Assembly | `STUDIO_B_CELLULAR` | `PROCEDURAL_EDUCATIONAL_APPROXIMATION` | `previews/assets-3d/asset-neuron-cerebellar-3d.svg` |
| `ASSET-NEURON-SUBCORTICAL-3D` | Subcortical & Peripheral Neuron Classes (MSN D1/D2, Thalamocortical, Dopamine, Motor, DRG, RGC) | `STUDIO_B_CELLULAR` | `PROCEDURAL_EDUCATIONAL_APPROXIMATION` | `previews/assets-3d/asset-neuron-subcortical-3d.svg` |
| `ASSET-GLIA-MICROENV-3D` | Glial Architecture & Neurovascular Unit (Astrocyte, Oligodendrocyte, Schwann, Microglia, Ependymal) | `STUDIO_B_CELLULAR` | `PROCEDURAL_EDUCATIONAL_APPROXIMATION` | `previews/assets-3d/asset-glia-microenv-3d.svg` |
| `ASSET-AIS-NODE-RANVIER-3D` | Axon Initial Segment (AIS), Myelin Internode & Node of Ranvier Cutaway | `STUDIO_B_CELLULAR` | `PROCEDURAL_EDUCATIONAL_APPROXIMATION` | `previews/assets-3d/asset-ais-node-ranvier-3d.svg` |
| `ASSET-DENDRITIC-SPINE-3D` | Dendritic Spine & Postsynaptic Density (PSD-95 / Actin / Spine Apparatus) Cutaway | `STUDIO_B_CELLULAR` | `PROCEDURAL_EDUCATIONAL_APPROXIMATION` | `previews/assets-3d/asset-dendritic-spine-3d.svg` |
| `ASSET-AXONAL-TRANSPORT-3D` | Microtubule Track with Kinesin (Anterograde) & Dynein (Retrograde) Cargo Transport | `STUDIO_B_CELLULAR` | `PROCEDURAL_EDUCATIONAL_APPROXIMATION` | `previews/assets-3d/asset-axonal-transport-3d.svg` |
| `ASSET-CHEMICAL-SYNAPSE-3D` | Tripartite Chemical Synapse (Presynaptic Active Zone, 20nm Cleft, Postsynaptic PSD & Astrocyte Leaflet) | `STUDIO_C_SYNAPTIC_MOLECULAR` | `PROCEDURAL_EDUCATIONAL_APPROXIMATION` | `previews/assets-3d/asset-chemical-synapse-3d.svg` |
| `ASSET-ELECTRICAL-GAP-3D` | Electrical Synapse Connexon (Cx36) Gap-Junction Plaque | `STUDIO_C_SYNAPTIC_MOLECULAR` | `PROCEDURAL_EDUCATIONAL_APPROXIMATION` | `previews/assets-3d/asset-electrical-gap-3d.svg` |
| `ASSET-ION-CHANNELS-GATING-3D` | Voltage-Gated Ion Channel Family Cutaway (NaV m3h, KV n4, CaV, HCN, K2P) | `STUDIO_C_SYNAPTIC_MOLECULAR` | `PROCEDURAL_EDUCATIONAL_APPROXIMATION` | `previews/assets-3d/asset-ion-channels-gating-3d.svg` |
| `ASSET-RECEPTORS-NMDAR-AMPAR-3D` | Ionotropic & Metabotropic Receptor Complex (AMPAR, NMDAR with Mg2+ Block, GABA_A, GPCR) | `STUDIO_C_SYNAPTIC_MOLECULAR` | `PROCEDURAL_EDUCATIONAL_APPROXIMATION` | `previews/assets-3d/asset-receptors-nmdar-ampar-3d.svg` |
| `ASSET-INTRACELLULAR-CASCADE-3D` | Postsynaptic Ca2+ / Calmodulin / CaMKII vs Calcineurin & cAMP/PKA/CREB Signaling Scene | `STUDIO_C_SYNAPTIC_MOLECULAR` | `PROCEDURAL_EDUCATIONAL_APPROXIMATION` | `previews/assets-3d/asset-intracellular-cascade-3d.svg` |
| `ASSET-NET-MICROCIRCUIT-EI` | 3D Recurrent Excitatory-Inhibitory Spiking Microcircuit Graph (N<=4,000) | `STUDIO_D_NETWORK` | `PROCEDURAL_EDUCATIONAL_APPROXIMATION` | `previews/assets-3d/asset-net-microcircuit-ei.svg` |
| `ASSET-NET-HIPP-TRISYNAPTIC` | 3D Hippocampal Trisynaptic & CA3 Attractor Circuit Graph | `STUDIO_D_NETWORK` | `PROCEDURAL_EDUCATIONAL_APPROXIMATION` | `previews/assets-3d/asset-net-hipp-trisynaptic.svg` |
| `ASSET-NET-CONNECTOME-68` | Whole-Brain 68-Region Structural & Functional Connectome 3D Graph | `STUDIO_D_NETWORK` | `PROCEDURAL_EDUCATIONAL_APPROXIMATION` | `previews/assets-3d/asset-net-connectome-68.svg` |
| `ASSET-NET-SYNTHETIC-BENCHMARK` | Synthetic Watts-Strogatz Small-World & Modular Graph Inspector | `STUDIO_D_NETWORK` | `PROCEDURAL_EDUCATIONAL_APPROXIMATION` | `previews/assets-3d/asset-net-synthetic-benchmark.svg` |

### Lampiran B — Daftar Lengkap `28` Blok Model & Golden Snapshot (`W3-02`, `W3-15`) + `16` Keluarga (`FAM-*`)

| Model ID | Nama Model | Keluarga | Blok Arsitektur (`W3-02`) | Golden Output (`W3-15`) |
|---|---|---|---|---|
| `MODEL-001` | Hodgkin-Huxley Conductance-Based Membrane Model | `FAM-01` | `diagrams/model-architectures/model-001-block.svg` | `samples/golden-outputs/golden-model-001.json` |
| `MODEL-002` | Morris-Lecar Ca2+/K+ Conductance Model | `FAM-02` | `diagrams/model-architectures/model-002-block.svg` | `samples/golden-outputs/golden-model-002.json` |
| `MODEL-003` | Connor-Stevens Transient A-Current Conductance Model | `FAM-01` | `diagrams/model-architectures/model-003-block.svg` | `samples/golden-outputs/golden-model-003.json` |
| `MODEL-004` | FitzHugh-Nagumo Phase-Plane Excitable Model | `FAM-03` | `diagrams/model-architectures/model-004-block.svg` | `samples/golden-outputs/golden-model-004.json` |
| `MODEL-005` | Current-Based Leaky Integrate-and-Fire (CUBA-LIF) | `FAM-04` | `diagrams/model-architectures/model-005-block.svg` | `samples/golden-outputs/golden-model-005.json` |
| `MODEL-006` | Conductance-Based Leaky Integrate-and-Fire (COBA-LIF) | `FAM-04` | `diagrams/model-architectures/model-006-block.svg` | `samples/golden-outputs/golden-model-006.json` |
| `MODEL-007` | Quadratic Integrate-and-Fire (QIF / Theta-Neuron) | `FAM-04` | `diagrams/model-architectures/model-007-block.svg` | `samples/golden-outputs/golden-model-007.json` |
| `MODEL-008` | Adaptive Exponential Integrate-and-Fire (AdEx) | `FAM-05` | `diagrams/model-architectures/model-008-block.svg` | `samples/golden-outputs/golden-model-008.json` |
| `MODEL-009` | Izhikevich 2D Phenomenological Spiking Model | `FAM-05` | `diagrams/model-architectures/model-009-block.svg` | `samples/golden-outputs/golden-model-009.json` |
| `MODEL-010` | Passive Cable & Multi-Compartment Rall Dendritic Model | `FAM-06` | `diagrams/model-architectures/model-010-block.svg` | `samples/golden-outputs/golden-model-010.json` |
| `MODEL-011` | Single-Exponential Current-Based Synapse | `FAM-07` | `diagrams/model-architectures/model-011-block.svg` | `samples/golden-outputs/golden-model-011.json` |
| `MODEL-012` | Alpha-Function Postsynaptic Conductance Model | `FAM-08` | `diagrams/model-architectures/model-012-block.svg` | `samples/golden-outputs/golden-model-012.json` |
| `MODEL-013` | Bi-Exponential AMPA & GABA_A Conductance Synapse | `FAM-08` | `diagrams/model-architectures/model-013-block.svg` | `samples/golden-outputs/golden-model-013.json` |
| `MODEL-014` | Voltage-Dependent NMDA Mg2+-Block Coincidence Synapse | `FAM-08` | `diagrams/model-architectures/model-014-block.svg` | `samples/golden-outputs/golden-model-014.json` |
| `MODEL-015` | Electrical Gap-Junction Ohmic Coupling Model | `FAM-08` | `diagrams/model-architectures/model-015-block.svg` | `samples/golden-outputs/golden-model-015.json` |
| `MODEL-016` | Tsodyks-Markram Short-Term Synaptic Plasticity (STP) | `FAM-09` | `diagrams/model-architectures/model-016-block.svg` | `samples/golden-outputs/golden-model-016.json` |
| `MODEL-017` | Wilson-Cowan Excitatory-Inhibitory Population Model | `FAM-10` | `diagrams/model-architectures/model-017-block.svg` | `samples/golden-outputs/golden-model-017.json` |
| `MODEL-018` | Jansen-Rit Cortical Column Neural Mass Model | `FAM-11` | `diagrams/model-architectures/model-018-block.svg` | `samples/golden-outputs/golden-model-018.json` |
| `MODEL-019` | Wong-Wang Two-Population Decision Attractor Model | `FAM-10` | `diagrams/model-architectures/model-019-block.svg` | `samples/golden-outputs/golden-model-019.json` |
| `MODEL-020` | Feedforward Spiking Cascade / Synfire Network | `FAM-12` | `diagrams/model-architectures/model-020-block.svg` | `samples/golden-outputs/golden-model-020.json` |
| `MODEL-021` | Brunel Sparse Balanced Recurrent E/I Spiking Network | `FAM-12` | `diagrams/model-architectures/model-021-block.svg` | `samples/golden-outputs/golden-model-021.json` |
| `MODEL-022` | Vogels Inhibitory-Plasticity Balanced E/I Network | `FAM-12` | `diagrams/model-architectures/model-022-block.svg` | `samples/golden-outputs/golden-model-022.json` |
| `MODEL-023` | Rate-Based Hebbian, Oja PCA & BCM Plasticity Model | `FAM-13` | `diagrams/model-architectures/model-023-block.svg` | `samples/golden-outputs/golden-model-023.json` |
| `MODEL-024` | Pair-Based & Triplet Spike-Timing-Dependent Plasticity (STDP) | `FAM-14` | `diagrams/model-architectures/model-024-block.svg` | `samples/golden-outputs/golden-model-024.json` |
| `MODEL-025` | Multiplicative Homeostatic Synaptic Scaling Model | `FAM-13` | `diagrams/model-architectures/model-025-block.svg` | `samples/golden-outputs/golden-model-025.json` |
| `MODEL-026` | Dopamine Reward-Prediction-Error (TD-RL) Three-Factor Model | `FAM-15` | `diagrams/model-architectures/model-026-block.svg` | `samples/golden-outputs/golden-model-026.json` |
| `MODEL-027` | Kuramoto Coupled Phase Oscillator Network | `FAM-16` | `diagrams/model-architectures/model-027-block.svg` | `samples/golden-outputs/golden-model-027.json` |
| `MODEL-028` | Connectome Graph Diffusion & Structural-to-Functional Model | `FAM-16` | `diagrams/model-architectures/model-028-block.svg` | `samples/golden-outputs/golden-model-028.json` |

#### B.2 — `16` Keluarga Model (`FAM-01`–`FAM-16`)

| Family ID | Nama Keluarga Model | File Target (`W3-02`) |
|---|---|---|
| `FAM-01` | Biophysical Conductance Membrane | `diagrams/model-architectures/family-fam-01.svg` |
| `FAM-02` | Reduced Conductance-Based | `diagrams/model-architectures/family-fam-02.svg` |
| `FAM-03` | Phase-Plane Reduced Excitable | `diagrams/model-architectures/family-fam-03.svg` |
| `FAM-04` | Integrate-and-Fire (LIF) | `diagrams/model-architectures/family-fam-04.svg` |
| `FAM-05` | Adaptive Spiking Neuron | `diagrams/model-architectures/family-fam-05.svg` |
| `FAM-06` | Dendritic & Cable Compartmental | `diagrams/model-architectures/family-fam-06.svg` |
| `FAM-07` | Current-Based Synaptic Kernels | `diagrams/model-architectures/family-fam-07.svg` |
| `FAM-08` | Conductance-Based Synapses | `diagrams/model-architectures/family-fam-08.svg` |
| `FAM-09` | Short-Term Synaptic Dynamics | `diagrams/model-architectures/family-fam-09.svg` |
| `FAM-10` | Neural Population Rate Models | `diagrams/model-architectures/family-fam-10.svg` |
| `FAM-11` | Neural Mass & Macroscopic Rhythm | `diagrams/model-architectures/family-fam-11.svg` |
| `FAM-12` | Spiking Neural Networks (SNN) | `diagrams/model-architectures/family-fam-12.svg` |
| `FAM-13` | Rate & Homeostatic Plasticity | `diagrams/model-architectures/family-fam-13.svg` |
| `FAM-14` | Spike-Timing Plasticity | `diagrams/model-architectures/family-fam-14.svg` |
| `FAM-15` | Reinforcement & Predictive Learning | `diagrams/model-architectures/family-fam-15.svg` |
| `FAM-16` | Coupled Neural Oscillators & Graphs | `diagrams/model-architectures/family-fam-16.svg` |

### Lampiran C — Daftar Lengkap `52` Sekuens Kausal 4-Tahap Mekanisme (`W3-03` -> `public/assets/sequences/mechanisms/`)

| ID | Nama Mekanisme | Domain | Rentang Waktu | File Target (`W3-03`) |
|---|---|---|---|---|
| `MECH-001` | Resting Membrane Potential Generation | `MEMBRANE_BIOPHYSICS` | `Continuous steady state` | `sequences/mechanisms/mech-001-seq.svg` |
| `MECH-002` | Nernst Electrochemical Equilibrium Balance | `MEMBRANE_BIOPHYSICS` | `Microseconds to steady state` | `sequences/mechanisms/mech-002-seq.svg` |
| `MECH-003` | Electrogenic Na+/K+-ATPase Active Ion Pumping | `MEMBRANE_BIOPHYSICS` | `Milliseconds to minutes` | `sequences/mechanisms/mech-003-seq.svg` |
| `MECH-004` | Chloride Homeostasis & Developmental GABA Polarity Shift (NKCC1 to KCC2) | `MEMBRANE_BIOPHYSICS` | `Days to developmental stages` | `sequences/mechanisms/mech-004-seq.svg` |
| `MECH-005` | Membrane Capacitive Charging & RC Low-Pass Filtering | `MEMBRANE_BIOPHYSICS` | `1 to 50 ms` | `sequences/mechanisms/mech-005-seq.svg` |
| `MECH-006` | Voltage-Sensor S4 Helix Translocation | `MEMBRANE_BIOPHYSICS` | `0.05 to 1 ms` | `sequences/mechanisms/mech-006-seq.svg` |
| `MECH-007` | Action Potential Threshold & Regenerative Na+ Upstroke | `ACTION_POTENTIAL_CONDUCTION` | `0.1 to 0.5 ms` | `sequences/mechanisms/mech-007-seq.svg` |
| `MECH-008` | Fast Sodium Channel Inactivation (Ball-and-Chain h-Gate) | `ACTION_POTENTIAL_CONDUCTION` | `0.5 to 2 ms` | `sequences/mechanisms/mech-008-seq.svg` |
| `MECH-009` | Delayed-Rectifier Potassium Repolarization & Afterhyperpolarization | `ACTION_POTENTIAL_CONDUCTION` | `1 to 10 ms` | `sequences/mechanisms/mech-009-seq.svg` |
| `MECH-010` | Absolute and Relative Refractory Periods | `ACTION_POTENTIAL_CONDUCTION` | `1 to 15 ms` | `sequences/mechanisms/mech-010-seq.svg` |
| `MECH-011` | Anodal Break (Post-Inhibitory Rebound) Excitation | `ACTION_POTENTIAL_CONDUCTION` | `5 to 50 ms` | `sequences/mechanisms/mech-011-seq.svg` |
| `MECH-012` | Axon Initial Segment (AIS) Spike Initiation | `ACTION_POTENTIAL_CONDUCTION` | `0.1 to 1 ms` | `sequences/mechanisms/mech-012-seq.svg` |
| `MECH-013` | Unmyelinated Continuous Cable Conduction | `ACTION_POTENTIAL_CONDUCTION` | `Velocity 0.5 to 2 m/s` | `sequences/mechanisms/mech-013-seq.svg` |
| `MECH-014` | Myelinated Saltatory Conduction Across Nodes of Ranvier | `ACTION_POTENTIAL_CONDUCTION` | `Velocity 10 to 120 m/s` | `sequences/mechanisms/mech-014-seq.svg` |
| `MECH-015` | Action Potential Backpropagation into Dendrites (bAP) | `ACTION_POTENTIAL_CONDUCTION` | `1 to 5 ms` | `sequences/mechanisms/mech-015-seq.svg` |
| `MECH-016` | Type I (SNIC) vs Type II (Hopf) Neuronal Excitability | `ACTION_POTENTIAL_CONDUCTION` | `10 to 1000 ms` | `sequences/mechanisms/mech-016-seq.svg` |
| `MECH-017` | Spike-Frequency Adaptation (M-Current & AHP Channels) | `ACTION_POTENTIAL_CONDUCTION` | `50 to 500 ms` | `sequences/mechanisms/mech-017-seq.svg` |
| `MECH-018` | Thalamocortical Low-Threshold CaV3.1 T-Current Bursting | `ACTION_POTENTIAL_CONDUCTION` | `20 to 200 ms` | `sequences/mechanisms/mech-018-seq.svg` |
| `MECH-019` | Presynaptic CaV2.1/2.2 Microdomain Calcium Influx | `SYNAPTIC_TRANSMISSION` | `0.2 to 1 ms` | `sequences/mechanisms/mech-019-seq.svg` |
| `MECH-020` | SNARE Complex Zippering & Synaptotagmin-1 Vesicle Exocytosis | `SYNAPTIC_TRANSMISSION` | `0.1 to 0.5 ms` | `sequences/mechanisms/mech-020-seq.svg` |
| `MECH-021` | Vesicular Endocytosis, Re-acidification & Neurotransmitter Refilling | `SYNAPTIC_TRANSMISSION` | `100 ms to 20 s` | `sequences/mechanisms/mech-021-seq.svg` |
| `MECH-022` | Fast AMPA-Mediated Excitatory Postsynaptic Transmission (EPSP) | `SYNAPTIC_TRANSMISSION` | `0.4 to 10 ms` | `sequences/mechanisms/mech-022-seq.svg` |
| `MECH-023` | NMDA Receptor Coincidence Detection & Mg2+ Unblock | `SYNAPTIC_TRANSMISSION` | `2 to 150 ms` | `sequences/mechanisms/mech-023-seq.svg` |
| `MECH-024` | Fast GABA_A Hyperpolarizing and Shunting Inhibition (IPSP) | `SYNAPTIC_TRANSMISSION` | `0.5 to 20 ms` | `sequences/mechanisms/mech-024-seq.svg` |
| `MECH-025` | Slow Metabotropic GABA_B & GIRK Potassium Inhibition | `SYNAPTIC_TRANSMISSION` | `100 to 500 ms` | `sequences/mechanisms/mech-025-seq.svg` |
| `MECH-026` | Electrical Gap-Junction Electrotonic Synchronization | `SYNAPTIC_TRANSMISSION` | `< 0.1 ms` | `sequences/mechanisms/mech-026-seq.svg` |
| `MECH-027` | Dendritic Spatial and Temporal Synaptic Integration | `SYNAPTIC_TRANSMISSION` | `2 to 50 ms` | `sequences/mechanisms/mech-027-seq.svg` |
| `MECH-028` | Dendritic NMDA and Calcium Plateau Potentials | `SYNAPTIC_TRANSMISSION` | `20 to 100 ms` | `sequences/mechanisms/mech-028-seq.svg` |
| `MECH-029` | Short-Term Synaptic Facilitation (Residual Ca2+ Accumulation) | `SHORT_TERM_PLASTICITY` | `10 to 1000 ms` | `sequences/mechanisms/mech-029-seq.svg` |
| `MECH-030` | Short-Term Synaptic Depression (Readily Releasable Pool Depletion) | `SHORT_TERM_PLASTICITY` | `100 to 2000 ms` | `sequences/mechanisms/mech-030-seq.svg` |
| `MECH-031` | Retrograde Endocannabinoid Suppression of Synaptic Transmission (DSI/DSE) | `SHORT_TERM_PLASTICITY` | `1 to 60 s` | `sequences/mechanisms/mech-031-seq.svg` |
| `MECH-032` | Early Long-Term Potentiation (E-LTP via CaMKII & AMPAR Insertion) | `LONG_TERM_PLASTICITY` | `Minutes to 2 hours` | `sequences/mechanisms/mech-032-seq.svg` |
| `MECH-033` | Late Long-Term Potentiation (L-LTP via PKA/MAPK/CREB Transcription) | `LONG_TERM_PLASTICITY` | `Hours to lifetime` | `sequences/mechanisms/mech-033-seq.svg` |
| `MECH-034` | NMDA- and mGluR-Dependent Long-Term Depression (LTD) | `LONG_TERM_PLASTICITY` | `Minutes to days` | `sequences/mechanisms/mech-034-seq.svg` |
| `MECH-035` | Pair-Based & Triplet Spike-Timing-Dependent Plasticity (STDP) | `LONG_TERM_PLASTICITY` | `5 to 50 ms window` | `sequences/mechanisms/mech-035-seq.svg` |
| `MECH-036` | Inhibitory Spike-Timing-Dependent Plasticity (iSTDP) | `LONG_TERM_PLASTICITY` | `10 to 100 ms` | `sequences/mechanisms/mech-036-seq.svg` |
| `MECH-037` | Dopamine-Modulated Three-Factor Corticostriatal Plasticity | `LONG_TERM_PLASTICITY` | `0.5 to 5 s eligibility` | `sequences/mechanisms/mech-037-seq.svg` |
| `MECH-038` | Multiplicative Homeostatic Synaptic Scaling | `HOMEOSTATIC_STRUCTURAL_PLASTICITY` | `Hours to days` | `sequences/mechanisms/mech-038-seq.svg` |
| `MECH-039` | Intrinsic Homeostatic Plasticity & AIS Relocation | `HOMEOSTATIC_STRUCTURAL_PLASTICITY` | `Hours to days` | `sequences/mechanisms/mech-039-seq.svg` |
| `MECH-040` | Structural Dendritic Spine Morphogenesis & Turnover | `HOMEOSTATIC_STRUCTURAL_PLASTICITY` | `Minutes to weeks` | `sequences/mechanisms/mech-040-seq.svg` |
| `MECH-041` | Microglial Complement-Mediated Synaptic Pruning | `HOMEOSTATIC_STRUCTURAL_PLASTICITY` | `Developmental days to weeks` | `sequences/mechanisms/mech-041-seq.svg` |
| `MECH-042` | Excitatory-Inhibitory (E/I) Fluctuation-Driven Balanced State | `OSCILLATIONS_AND_SYNCHRONY` | `Milliseconds` | `sequences/mechanisms/mech-042-seq.svg` |
| `MECH-043` | Pyramidal-Interneuron Network Gamma (PING) Rhythm Generation | `OSCILLATIONS_AND_SYNCHRONY` | `12 to 33 ms period (30–80 Hz)` | `sequences/mechanisms/mech-043-seq.svg` |
| `MECH-044` | Thalamocortical Alpha (8–12 Hz) & Sleep Spindle (11–16 Hz) Generation | `OSCILLATIONS_AND_SYNCHRONY` | `60 to 125 ms period` | `sequences/mechanisms/mech-044-seq.svg` |
| `MECH-045` | Hippocampal Theta-Gamma Phase-Amplitude Coupling & Sharp-Wave Ripples | `OSCILLATIONS_AND_SYNCHRONY` | `Theta 4–8 Hz / Ripple 150–250 Hz` | `sequences/mechanisms/mech-045-seq.svg` |
| `MECH-046` | Collective Phase Synchronization of Coupled Neural Oscillators | `OSCILLATIONS_AND_SYNCHRONY` | `10 ms to seconds` | `sequences/mechanisms/mech-046-seq.svg` |
| `MECH-047` | Astrocytic Tripartite Glutamate Clearance & K+ Spatial Buffering | `GLIAL_METABOLIC_VASCULAR` | `1 to 100 ms` | `sequences/mechanisms/mech-047-seq.svg` |
| `MECH-048` | Astrocyte-Neuron Lactate Shuttle (ANLS) Metabolic Coupling | `GLIAL_METABOLIC_VASCULAR` | `Seconds to minutes` | `sequences/mechanisms/mech-048-seq.svg` |
| `MECH-049` | Neurovascular Coupling & Hemodynamic BOLD Response | `GLIAL_METABOLIC_VASCULAR` | `2 to 15 s` | `sequences/mechanisms/mech-049-seq.svg` |
| `MECH-050` | Ascending Monoaminergic & Cholinergic Gain Modulation | `NEUROMODULATION_SIGNALING` | `100 ms to minutes` | `sequences/mechanisms/mech-050-seq.svg` |
| `MECH-051` | SCN Molecular Circadian TTFL & Sleep-Wake Flip-Flop Switching | `NEUROMODULATION_SIGNALING` | `Minutes to 24 hours` | `sequences/mechanisms/mech-051-seq.svg` |
| `MECH-052` | Persistent NMDA Reverberation & Attractor Decision Competition | `OSCILLATIONS_AND_SYNCHRONY` | `100 ms to 5 s` | `sequences/mechanisms/mech-052-seq.svg` |

### Lampiran D — Daftar Lengkap `34` Wiring Sirkuit (`W3-04`) & `17` Connectogram Sistem (`W3-05`)

#### D.1 — `34` Sirkuit & Jalur Saraf (`CIRC-*`)

| ID | Nama Sirkuit / Jalur | Kategori | Provenance | File Target (`W3-04`) |
|---|---|---|---|---|
| `CIRC-001` | Canonical Neocortical Laminar Microcircuit (L4 -> L2/3 -> L5 -> L6) | `LOCAL_MICROCIRCUIT_MOTIF` | `EMPIRICAL_STRUCTURAL` | `wiring/circuits/circ-001-wiring.svg` |
| `CIRC-002` | Feedforward Perisomatic Inhibition Motif (Thalamus/Cortex -> PV+ Basket -> Pyramidal) | `LOCAL_MICROCIRCUIT_MOTIF` | `EMPIRICAL_STRUCTURAL` | `wiring/circuits/circ-002-wiring.svg` |
| `CIRC-003` | Feedback (Recurrent) PING Gamma Microcircuit (Pyramidal <-> PV+ Basket) | `LOCAL_MICROCIRCUIT_MOTIF` | `EMPIRICAL_STRUCTURAL` | `wiring/circuits/circ-003-wiring.svg` |
| `CIRC-004` | Apical Dendritic Feedback Inhibition Motif (Pyramidal -> SST+ Martinotti -> L1 Tuft) | `LOCAL_MICROCIRCUIT_MOTIF` | `EMPIRICAL_STRUCTURAL` | `wiring/circuits/circ-004-wiring.svg` |
| `CIRC-005` | Cortical Disinhibitory Motif (VIP+ -> SST+ -> Pyramidal Dendrite) | `LOCAL_MICROCIRCUIT_MOTIF` | `EMPIRICAL_STRUCTURAL` | `wiring/circuits/circ-005-wiring.svg` |
| `CIRC-006` | Lateral Surround Inhibition Motif | `LOCAL_MICROCIRCUIT_MOTIF` | `EMPIRICAL_STRUCTURAL` | `wiring/circuits/circ-006-wiring.svg` |
| `CIRC-007` | Hippocampal Trisynaptic Circuit (EC -> DG -> CA3 -> CA1 -> Subiculum) | `REGIONAL_CANONICAL_CIRCUIT` | `EMPIRICAL_STRUCTURAL` | `wiring/circuits/circ-007-wiring.svg` |
| `CIRC-008` | Temporoammonic Direct Entorhinal-CA1 Pathway (EC L3 -> CA1 Distal Tuft) | `REGIONAL_CANONICAL_CIRCUIT` | `EMPIRICAL_STRUCTURAL` | `wiring/circuits/circ-008-wiring.svg` |
| `CIRC-009` | Papez Extended Episodic Memory Circuit (Hippocampus -> Fornix -> Mammillary -> Anterior Thalamus -> Cingulate -> EC) | `REGIONAL_CANONICAL_CIRCUIT` | `EMPIRICAL_STRUCTURAL` | `wiring/circuits/circ-009-wiring.svg` |
| `CIRC-010` | Thalamocortical-Reticular (TC – TRN – Cortex) Loop | `REGIONAL_CANONICAL_CIRCUIT` | `EMPIRICAL_STRUCTURAL` | `wiring/circuits/circ-010-wiring.svg` |
| `CIRC-011` | Basal Ganglia Direct ('Go') Motor Loop | `REGIONAL_CANONICAL_CIRCUIT` | `EMPIRICAL_STRUCTURAL` | `wiring/circuits/circ-011-wiring.svg` |
| `CIRC-012` | Basal Ganglia Indirect ('No-Go') Suppressor Loop | `REGIONAL_CANONICAL_CIRCUIT` | `EMPIRICAL_STRUCTURAL` | `wiring/circuits/circ-012-wiring.svg` |
| `CIRC-013` | Basal Ganglia Hyperdirect ('Global Stop') Cortico-Subthalamic Pathway | `REGIONAL_CANONICAL_CIRCUIT` | `EMPIRICAL_STRUCTURAL` | `wiring/circuits/circ-013-wiring.svg` |
| `CIRC-014` | Cerebellar Cortico-Nuclear-Olivary Microzone Loop | `REGIONAL_CANONICAL_CIRCUIT` | `EMPIRICAL_STRUCTURAL` | `wiring/circuits/circ-014-wiring.svg` |
| `CIRC-015` | Amygdala Fear Conditioning & Prefrontal Extinction Circuit (BLA -> CeA / vmPFC) | `REGIONAL_CANONICAL_CIRCUIT` | `EMPIRICAL_STRUCTURAL` | `wiring/circuits/circ-015-wiring.svg` |
| `CIRC-016` | Mesocorticolimbic Dopamine Reward Pathway (VTA -> NAc & PFC) | `REGIONAL_CANONICAL_CIRCUIT` | `EMPIRICAL_STRUCTURAL` | `wiring/circuits/circ-016-wiring.svg` |
| `CIRC-017` | Nigrostriatal Dopaminergic Motor Pathway (SNc -> Dorsal Striatum) | `REGIONAL_CANONICAL_CIRCUIT` | `EMPIRICAL_STRUCTURAL` | `wiring/circuits/circ-017-wiring.svg` |
| `CIRC-018` | Hypothalamic Sleep-Wake Flip-Flop Switch (VLPO <-> Monoaminergic Nuclei + Orexin) | `REGIONAL_CANONICAL_CIRCUIT` | `EMPIRICAL_STRUCTURAL` | `wiring/circuits/circ-018-wiring.svg` |
| `CIRC-019` | Retinogeniculate-Striate Visual Pathway (Retina -> CN II -> LGN -> V1) | `LONG_RANGE_WHITE_MATTER_TRACT` | `EMPIRICAL_STRUCTURAL` | `wiring/circuits/circ-019-wiring.svg` |
| `CIRC-020` | Dorsal ('Where/How') Visuomotor Stream (V1 -> V2 -> MT/V5 -> Parietal IPS/FEF) | `LONG_RANGE_WHITE_MATTER_TRACT` | `EMPIRICAL_STRUCTURAL` | `wiring/circuits/circ-020-wiring.svg` |
| `CIRC-021` | Ventral ('What') Object Recognition Stream (V1 -> V2 -> V4 -> Fusiform/IT) | `LONG_RANGE_WHITE_MATTER_TRACT` | `EMPIRICAL_STRUCTURAL` | `wiring/circuits/circ-021-wiring.svg` |
| `CIRC-022` | Ascending Binaural Auditory Pathway (Cochlea -> CN VIII -> SOC -> IC -> MGN -> A1) | `LONG_RANGE_WHITE_MATTER_TRACT` | `EMPIRICAL_STRUCTURAL` | `wiring/circuits/circ-022-wiring.svg` |
| `CIRC-023` | Dorsal Column-Medial Lemniscus (DCML) Fine Touch & Proprioceptive Pathway | `LONG_RANGE_WHITE_MATTER_TRACT` | `EMPIRICAL_STRUCTURAL` | `wiring/circuits/circ-023-wiring.svg` |
| `CIRC-024` | Anterolateral Spinothalamic Pain & Temperature Pathway | `LONG_RANGE_WHITE_MATTER_TRACT` | `EMPIRICAL_STRUCTURAL` | `wiring/circuits/circ-024-wiring.svg` |
| `CIRC-025` | Descending PAG-RVM-Dorsal Horn Endogenous Analgesia Pathway | `LONG_RANGE_WHITE_MATTER_TRACT` | `EMPIRICAL_STRUCTURAL` | `wiring/circuits/circ-025-wiring.svg` |
| `CIRC-026` | Lateral Corticospinal (Pyramidal) Voluntary Motor Tract | `LONG_RANGE_WHITE_MATTER_TRACT` | `EMPIRICAL_STRUCTURAL` | `wiring/circuits/circ-026-wiring.svg` |
| `CIRC-027` | Vestibulo-Ocular Reflex (VOR) Three-Neuron Arc & Floccular Loop | `REGIONAL_CANONICAL_CIRCUIT` | `EMPIRICAL_STRUCTURAL` | `wiring/circuits/circ-027-wiring.svg` |
| `CIRC-028` | Dorsal & Ventral Dual-Stream Language Network (STG <-> Arcuate/Uncinate <-> IFG) | `LARGE_SCALE_BRAIN_NETWORK` | `EMPIRICAL_STRUCTURAL` | `wiring/circuits/circ-028-wiring.svg` |
| `CIRC-029` | Default Mode Network (DMN: PCC/Precuneus, vmPFC, Angular Gyrus, Hippocampus) | `LARGE_SCALE_BRAIN_NETWORK` | `ESTIMATED_FUNCTIONAL` | `wiring/circuits/circ-029-wiring.svg` |
| `CIRC-030` | Frontoparietal Executive Control Network (dlPFC, IPS, Mediodorsal Thalamus, Caudate) | `LARGE_SCALE_BRAIN_NETWORK` | `ESTIMATED_FUNCTIONAL` | `wiring/circuits/circ-030-wiring.svg` |
| `CIRC-031` | Dorsal and Ventral Attention Networks (FEF-IPS vs TPJ-VFC-Insula) | `LARGE_SCALE_BRAIN_NETWORK` | `ESTIMATED_FUNCTIONAL` | `wiring/circuits/circ-031-wiring.svg` |
| `CIRC-032` | Cingulo-Opercular / Salience Network (dACC, Anterior Insula, Amygdala, PAG) | `LARGE_SCALE_BRAIN_NETWORK` | `ESTIMATED_FUNCTIONAL` | `wiring/circuits/circ-032-wiring.svg` |
| `CIRC-033` | Whole-Brain Parcellated Structural Connectome Graph (68-Region Desikan-Killiany Benchmark) | `LARGE_SCALE_BRAIN_NETWORK` | `EMPIRICAL_STRUCTURAL` | `wiring/circuits/circ-033-wiring.svg` |
| `CIRC-034` | Synthetic Watts-Strogatz & Brunel In-Silico Benchmark Topology | `LARGE_SCALE_BRAIN_NETWORK` | `SYNTHETIC_SIMULATION` | `wiring/circuits/circ-034-wiring.svg` |

#### D.2 — `17` Sistem Fungsional (`SYS-*`)

| ID | Nama Sistem Fungsional | Struktur Inti | File Target (`W3-05`) |
|---|---|---:|---|
| `SYS-NEUROENDOCRINE` | Hypothalamic-Pituitary Neuroendocrine & Stress Axis System | 5 | `connectograms/systems/sys-neuroendocrine-chord.svg` |
| `SYS-VISUAL` | Visual System | 6 | `connectograms/systems/sys-visual-chord.svg` |
| `SYS-AUDITORY` | Auditory System | 5 | `connectograms/systems/sys-auditory-chord.svg` |
| `SYS-SOMATOSENSORY` | Somatosensory System | 5 | `connectograms/systems/sys-somatosensory-chord.svg` |
| `SYS-VESTIBULAR` | Vestibular Balance & Gaze Stabilization System | 5 | `connectograms/systems/sys-vestibular-chord.svg` |
| `SYS-OLFACTORY` | Olfactory Chemosensory System | 4 | `connectograms/systems/sys-olfactory-chord.svg` |
| `SYS-GUSTATORY` | Gustatory & Viscerosensory Taste System | 7 | `connectograms/systems/sys-gustatory-chord.svg` |
| `SYS-MOTOR` | Somatic Voluntary & Subcortical Motor Control System | 6 | `connectograms/systems/sys-motor-chord.svg` |
| `SYS-AUTONOMIC` | Autonomic Nervous System (Sympathetic, Parasympathetic & Enteric) | 6 | `connectograms/systems/sys-autonomic-chord.svg` |
| `SYS-PAIN` | Nociceptive & Descending Pain Modulation System | 7 | `connectograms/systems/sys-pain-chord.svg` |
| `SYS-SLEEP` | Sleep, Wakefulness & Circadian Arousal System | 7 | `connectograms/systems/sys-sleep-chord.svg` |
| `SYS-EMOTION` | Emotion, Threat Valuation & Affective Regulation System | 6 | `connectograms/systems/sys-emotion-chord.svg` |
| `SYS-REWARD` | Mesocorticolimbic Reward, Valuation & Reinforcement System | 6 | `connectograms/systems/sys-reward-chord.svg` |
| `SYS-MEMORY-CONSOLIDATION` | Declarative & Spatial Memory Consolidation System | 7 | `connectograms/systems/sys-memory-consolidation-chord.svg` |
| `SYS-LANGUAGE` | Dual-Stream Speech & Language System | 6 | `connectograms/systems/sys-language-chord.svg` |
| `SYS-EXECUTIVE-CONTROL` | Frontoparietal Executive Control & Attention System | 6 | `connectograms/systems/sys-executive-control-chord.svg` |
| `SYS-DEFAULT-MODE` | Default Mode & Internal Mentation Network System | 5 | `connectograms/systems/sys-default-mode-chord.svg` |

### Lampiran E — Daftar Lengkap `30` Kartu Patch-Clamp & Sholl Morphometry (`W3-06`)

| ID | Nama Kelas Sel | Kategori | Kartu Ephys (`W3-06a`) | Plot Sholl (`W3-06b`) |
|---|---|---|---|---|
| `CELL-PYRAMIDAL-L23` | Neocortical Layer 2/3 Pyramidal Neuron | `EXCITATORY_NEURON` | `cards/cell-electrophysiology/cell-pyramidal-l23-ephys.svg` | `cards/cell-sholl/cell-pyramidal-l23-sholl.svg` |
| `CELL-PYRAMIDAL-L5` | Neocortical Layer 5 Thick-Tufted Pyramidal Neuron | `EXCITATORY_NEURON` | `cards/cell-electrophysiology/cell-pyramidal-l5-ephys.svg` | `cards/cell-sholl/cell-pyramidal-l5-sholl.svg` |
| `CELL-STELLATE-L4` | Neocortical Layer 4 Spiny Stellate Neuron | `EXCITATORY_NEURON` | `cards/cell-electrophysiology/cell-stellate-l4-ephys.svg` | `cards/cell-sholl/cell-stellate-l4-sholl.svg` |
| `CELL-PYRAMIDAL-L6` | Neocortical Layer 6 Corticothalamic Pyramidal Neuron | `EXCITATORY_NEURON` | `cards/cell-electrophysiology/cell-pyramidal-l6-ephys.svg` | `cards/cell-sholl/cell-pyramidal-l6-sholl.svg` |
| `CELL-PYRAMIDAL-CA1` | Hippocampal CA1 Pyramidal Neuron | `EXCITATORY_NEURON` | `cards/cell-electrophysiology/cell-pyramidal-ca1-ephys.svg` | `cards/cell-sholl/cell-pyramidal-ca1-sholl.svg` |
| `CELL-PYRAMIDAL-CA3` | Hippocampal CA3 Pyramidal Neuron | `EXCITATORY_NEURON` | `cards/cell-electrophysiology/cell-pyramidal-ca3-ephys.svg` | `cards/cell-sholl/cell-pyramidal-ca3-sholl.svg` |
| `CELL-GRANULE-DG` | Dentate Gyrus Granule Neuron | `EXCITATORY_NEURON` | `cards/cell-electrophysiology/cell-granule-dg-ephys.svg` | `cards/cell-sholl/cell-granule-dg-sholl.svg` |
| `CELL-INTERNEURON-PV-BASKET` | Parvalbumin (PV+) Fast-Spiking Basket Interneuron | `INHIBITORY_INTERNEURON` | `cards/cell-electrophysiology/cell-interneuron-pv-basket-ephys.svg` | `cards/cell-sholl/cell-interneuron-pv-basket-sholl.svg` |
| `CELL-INTERNEURON-PV-CHANDELIER` | Parvalbumin (PV+) Chandelier (Axo-Axonic) Interneuron | `INHIBITORY_INTERNEURON` | `cards/cell-electrophysiology/cell-interneuron-pv-chandelier-ephys.svg` | `cards/cell-sholl/cell-interneuron-pv-chandelier-sholl.svg` |
| `CELL-INTERNEURON-SST` | Somatostatin (SST+) Martinotti Interneuron | `INHIBITORY_INTERNEURON` | `cards/cell-electrophysiology/cell-interneuron-sst-ephys.svg` | `cards/cell-sholl/cell-interneuron-sst-sholl.svg` |
| `CELL-INTERNEURON-VIP` | VIP+ Disinhibitory Interneuron | `INHIBITORY_INTERNEURON` | `cards/cell-electrophysiology/cell-interneuron-vip-ephys.svg` | `cards/cell-sholl/cell-interneuron-vip-sholl.svg` |
| `CELL-PURKINJE` | Cerebellar Purkinje Neuron | `INHIBITORY_INTERNEURON` | `cards/cell-electrophysiology/cell-purkinje-ephys.svg` | `cards/cell-sholl/cell-purkinje-sholl.svg` |
| `CELL-GRANULE-CEREB` | Cerebellar Granule Neuron | `EXCITATORY_NEURON` | `cards/cell-electrophysiology/cell-granule-cereb-ephys.svg` | `cards/cell-sholl/cell-granule-cereb-sholl.svg` |
| `CELL-GOLGI-CEREB` | Cerebellar Golgi Interneuron | `INHIBITORY_INTERNEURON` | `cards/cell-electrophysiology/cell-golgi-cereb-ephys.svg` | `cards/cell-sholl/cell-golgi-cereb-sholl.svg` |
| `CELL-MSN-D1` | Striatal Direct-Pathway D1 Medium Spiny Neuron (dMSN) | `INHIBITORY_INTERNEURON` | `cards/cell-electrophysiology/cell-msn-d1-ephys.svg` | `cards/cell-sholl/cell-msn-d1-sholl.svg` |
| `CELL-MSN-D2` | Striatal Indirect-Pathway D2 Medium Spiny Neuron (iMSN) | `INHIBITORY_INTERNEURON` | `cards/cell-electrophysiology/cell-msn-d2-ephys.svg` | `cards/cell-sholl/cell-msn-d2-sholl.svg` |
| `CELL-MOTOR-ALPHA` | Spinal Alpha Motor Neuron | `SENSORY_MOTOR_NEURON` | `cards/cell-electrophysiology/cell-motor-alpha-ephys.svg` | `cards/cell-sholl/cell-motor-alpha-sholl.svg` |
| `CELL-SENSORY-DRG` | Dorsal Root Ganglion Pseudounipolar Sensory Neuron | `SENSORY_MOTOR_NEURON` | `cards/cell-electrophysiology/cell-sensory-drg-ephys.svg` | `cards/cell-sholl/cell-sensory-drg-sholl.svg` |
| `CELL-RETINAL-GANGLION` | Retinal Ganglion Cell (M, P & Melanopsin ipRGC) | `SENSORY_MOTOR_NEURON` | `cards/cell-electrophysiology/cell-retinal-ganglion-ephys.svg` | `cards/cell-sholl/cell-retinal-ganglion-sholl.svg` |
| `CELL-THALAMOCORTICAL-RELAY` | Thalamocortical Relay Neuron | `EXCITATORY_NEURON` | `cards/cell-electrophysiology/cell-thalamocortical-relay-ephys.svg` | `cards/cell-sholl/cell-thalamocortical-relay-sholl.svg` |
| `CELL-TRN-GABA` | Thalamic Reticular Nucleus (TRN) GABAergic Neuron | `INHIBITORY_INTERNEURON` | `cards/cell-electrophysiology/cell-trn-gaba-ephys.svg` | `cards/cell-sholl/cell-trn-gaba-sholl.svg` |
| `CELL-DOPAMINE-VTA-SNC` | Midbrain Dopaminergic Neuron (VTA & SNc) | `MODULATORY_NEURON` | `cards/cell-electrophysiology/cell-dopamine-vta-snc-ephys.svg` | `cards/cell-sholl/cell-dopamine-vta-snc-sholl.svg` |
| `CELL-ASTROCYTE-PROTOPLASMIC` | Protoplasmic Astrocyte (Gray Matter) | `CNS_GLIA` | `cards/cell-electrophysiology/cell-astrocyte-protoplasmic-ephys.svg` | `cards/cell-sholl/cell-astrocyte-protoplasmic-sholl.svg` |
| `CELL-ASTROCYTE-FIBROUS` | Fibrous Astrocyte (White Matter) | `CNS_GLIA` | `cards/cell-electrophysiology/cell-astrocyte-fibrous-ephys.svg` | `cards/cell-sholl/cell-astrocyte-fibrous-sholl.svg` |
| `CELL-OLIGODENDROCYTE` | Myelinating Oligodendrocyte | `CNS_GLIA` | `cards/cell-electrophysiology/cell-oligodendrocyte-ephys.svg` | `cards/cell-sholl/cell-oligodendrocyte-sholl.svg` |
| `CELL-SCHWANN` | Peripheral Myelinating Schwann Cell | `PNS_GLIA` | `cards/cell-electrophysiology/cell-schwann-ephys.svg` | `cards/cell-sholl/cell-schwann-sholl.svg` |
| `CELL-MICROGLIA` | CNS Parenchymal Microglia | `CNS_GLIA` | `cards/cell-electrophysiology/cell-microglia-ephys.svg` | `cards/cell-sholl/cell-microglia-sholl.svg` |
| `CELL-EPENDYMAL` | Ventricular Ciliated Ependymal Cell | `CNS_GLIA` | `cards/cell-electrophysiology/cell-ependymal-ephys.svg` | `cards/cell-sholl/cell-ependymal-sholl.svg` |
| `CELL-COMP-DENDRITIC-SPINE` | Dendritic Spine & Postsynaptic Density (PSD) Compartment | `SUBCELLULAR_COMPARTMENT` | `cards/cell-electrophysiology/cell-comp-dendritic-spine-ephys.svg` | `cards/cell-sholl/cell-comp-dendritic-spine-sholl.svg` |
| `CELL-COMP-AIS` | Axon Initial Segment (AIS) & Node of Ranvier Compartment | `SUBCELLULAR_COMPARTMENT` | `cards/cell-electrophysiology/cell-comp-ais-ephys.svg` | `cards/cell-sholl/cell-comp-ais-sholl.svg` |

### Lampiran F — Daftar Lengkap `33` Profil Farmakologi Kanal Ion & Reseptor (`W3-07`)

| ID | Nama Kanal / Reseptor | Kategori | Spesifisitas Ion/Ligan | File Target (`W3-07`) |
|---|---|---|---|---|
| `MOL-CH-NAV1-1` | Voltage-Gated Sodium Channel NaV1.1 | `VOLTAGE_GATED_CHANNEL` | Na+ (Inward) | `cards/pharmacology/pharm-mol-ch-nav1-1.svg` |
| `MOL-CH-NAV1-2` | Voltage-Gated Sodium Channel NaV1.2 | `VOLTAGE_GATED_CHANNEL` | Na+ (Inward) | `cards/pharmacology/pharm-mol-ch-nav1-2.svg` |
| `MOL-CH-NAV1-6` | Voltage-Gated Sodium Channel NaV1.6 | `VOLTAGE_GATED_CHANNEL` | Na+ (Inward) | `cards/pharmacology/pharm-mol-ch-nav1-6.svg` |
| `MOL-CH-NAV1-7` | Peripheral Nociceptive Sodium Channel NaV1.7 | `VOLTAGE_GATED_CHANNEL` | Na+ (Inward) | `cards/pharmacology/pharm-mol-ch-nav1-7.svg` |
| `MOL-CH-KV1-1` | Low-Threshold Delayed-Rectifier Potassium Channel Kv1.1 | `VOLTAGE_GATED_CHANNEL` | K+ (Outward) | `cards/pharmacology/pharm-mol-ch-kv1-1.svg` |
| `MOL-CH-KV2-1` | Somatic Delayed-Rectifier Potassium Channel Kv2.1 | `VOLTAGE_GATED_CHANNEL` | K+ (Outward) | `cards/pharmacology/pharm-mol-ch-kv2-1.svg` |
| `MOL-CH-KV3-1` | Ultra-Fast Repolarizing Potassium Channel Kv3.1 | `VOLTAGE_GATED_CHANNEL` | K+ (Outward) | `cards/pharmacology/pharm-mol-ch-kv3-1.svg` |
| `MOL-CH-KV4-2` | Transient A-Type Potassium Channel Kv4.2 (I_A) | `VOLTAGE_GATED_CHANNEL` | K+ (Outward) | `cards/pharmacology/pharm-mol-ch-kv4-2.svg` |
| `MOL-CH-KV7-2` | Muscarinic-Sensitive M-Current Channel Kv7.2/7.3 (I_M) | `VOLTAGE_GATED_CHANNEL` | K+ (Outward) | `cards/pharmacology/pharm-mol-ch-kv7-2.svg` |
| `MOL-CH-CAV1-2` | L-Type Voltage-Gated Calcium Channel CaV1.2 | `VOLTAGE_GATED_CHANNEL` | Ca2+ (Inward) | `cards/pharmacology/pharm-mol-ch-cav1-2.svg` |
| `MOL-CH-CAV2-1` | P/Q-Type Presynaptic Calcium Channel CaV2.1 | `VOLTAGE_GATED_CHANNEL` | Ca2+ (Inward) | `cards/pharmacology/pharm-mol-ch-cav2-1.svg` |
| `MOL-CH-CAV2-2` | N-Type Presynaptic Calcium Channel CaV2.2 | `VOLTAGE_GATED_CHANNEL` | Ca2+ (Inward) | `cards/pharmacology/pharm-mol-ch-cav2-2.svg` |
| `MOL-CH-CAV3-1` | Low-Threshold T-Type Calcium Channel CaV3.1 (I_T) | `VOLTAGE_GATED_CHANNEL` | Ca2+ (Inward) | `cards/pharmacology/pharm-mol-ch-cav3-1.svg` |
| `MOL-CH-HCN1` | Hyperpolarization-Activated Cyclic-Nucleotide Channel HCN1/2 (I_h) | `VOLTAGE_GATED_CHANNEL` | Mixed Na+/K+ (Inward at rest) | `cards/pharmacology/pharm-mol-ch-hcn1.svg` |
| `MOL-CH-K2P-LEAK` | Two-Pore-Domain Background Leak Potassium Channel (K2P / TREK / TASK) | `VOLTAGE_GATED_CHANNEL` | K+ (Outward Leak) | `cards/pharmacology/pharm-mol-ch-k2p-leak.svg` |
| `MOL-REC-AMPAR` | AMPA Ionotropic Glutamate Receptor (GluA1–GluA4) | `LIGAND_GATED_RECEPTOR` | Glutamate -> Na+/K+ (Ca2+ if GluA2-lacking) | `cards/pharmacology/pharm-mol-rec-ampar.svg` |
| `MOL-REC-NMDAR` | NMDA Coincidence-Detector Glutamate Receptor (GluN1/GluN2A-B) | `LIGAND_GATED_RECEPTOR` | Glutamate + Glycine/D-Serine -> Ca2+/Na+/K+ | `cards/pharmacology/pharm-mol-rec-nmdar.svg` |
| `MOL-REC-KAINATE` | Kainate Ionotropic Glutamate Receptor (GluK1–GluK5) | `LIGAND_GATED_RECEPTOR` | Glutamate -> Na+/K+ | `cards/pharmacology/pharm-mol-rec-kainate.svg` |
| `MOL-REC-GABAA` | GABA_A Ionotropic Chloride Receptor Channel | `LIGAND_GATED_RECEPTOR` | GABA -> Cl- / HCO3- | `cards/pharmacology/pharm-mol-rec-gabaa.svg` |
| `MOL-REC-NACHR-A7` | Nicotinic Acetylcholine Receptor (Alpha-7 & Alpha4-Beta2) | `LIGAND_GATED_RECEPTOR` | Acetylcholine -> Na+/K+/Ca2+ | `cards/pharmacology/pharm-mol-rec-nachr-a7.svg` |
| `MOL-REC-5HT3` | Ionotropic Serotonin 5-HT3 Receptor | `LIGAND_GATED_RECEPTOR` | Serotonin (5-HT) -> Na+/K+ | `cards/pharmacology/pharm-mol-rec-5ht3.svg` |
| `MOL-REC-GLYCINE` | Inhibitory Glycine Receptor Channel (GlyR) | `LIGAND_GATED_RECEPTOR` | Glycine -> Cl- | `cards/pharmacology/pharm-mol-rec-glycine.svg` |
| `MOL-REC-P2X7` | Purinergic ATP-Gated Ionotropic Receptor (P2X4 / P2X7) | `LIGAND_GATED_RECEPTOR` | Extracellular ATP -> Na+/Ca2+/K+ | `cards/pharmacology/pharm-mol-rec-p2x7.svg` |
| `MOL-REC-MGLUR1-5` | Group I Metabotropic Glutamate Receptors (mGluR1 / mGluR5) | `METABOTROPIC_GPCR` | Glutamate -> Gq/11 -> PLCbeta -> IP3/DAG | `cards/pharmacology/pharm-mol-rec-mglur1-5.svg` |
| `MOL-REC-MGLUR2-3` | Group II/III Presynaptic Metabotropic Glutamate Receptors (mGluR2/3) | `METABOTROPIC_GPCR` | Glutamate -> Gi/o -> Inhibit CaV / cAMP | `cards/pharmacology/pharm-mol-rec-mglur2-3.svg` |
| `MOL-REC-GABAB` | Metabotropic GABA_B Receptor (GABBR1 / GABBR2) | `METABOTROPIC_GPCR` | GABA -> Gi/o -> Open GIRK K+ / Inhibit CaV | `cards/pharmacology/pharm-mol-rec-gabab.svg` |
| `MOL-REC-DRD1` | Dopamine D1-Class Receptor (D1 / D5) | `METABOTROPIC_GPCR` | Dopamine -> Gs/olf -> Adenylyl Cyclase -> cAM | `cards/pharmacology/pharm-mol-rec-drd1.svg` |
| `MOL-REC-DRD2` | Dopamine D2-Class Receptor (D2 / D3 / D4) | `METABOTROPIC_GPCR` | Dopamine -> Gi/o -> Decrease cAMP / Open GIRK | `cards/pharmacology/pharm-mol-rec-drd2.svg` |
| `MOL-REC-ADRENERGIC-B1` | Noradrenergic Beta-1 & Alpha-2 Receptors | `METABOTROPIC_GPCR` | Norepinephrine -> Gs (Beta1) / Gi (Alpha2A) | `cards/pharmacology/pharm-mol-rec-adrenergic-b1.svg` |
| `MOL-REC-MUSCARINIC-M1` | Muscarinic Acetylcholine Receptors (M1 Gq / M2 Gi) | `METABOTROPIC_GPCR` | Acetylcholine -> Gq (M1 closes Kv7 M-current) | `cards/pharmacology/pharm-mol-rec-muscarinic-m1.svg` |
| `MOL-REC-5HT1A-2A` | Serotonergic 5-HT1A (Gi) & 5-HT2A (Gq) Receptors | `METABOTROPIC_GPCR` | Serotonin -> Gi/o (5-HT1A) / Gq (5-HT2A) | `cards/pharmacology/pharm-mol-rec-5ht1a-2a.svg` |
| `MOL-REC-CB1` | Endocannabinoid CB1 Presynaptic Receptor | `METABOTROPIC_GPCR` | 2-AG / Anandamide -> Gi/o -> Inhibit Presynap | `cards/pharmacology/pharm-mol-rec-cb1.svg` |
| `MOL-REC-MOR-OREXIN` | Mu-Opioid (MOR Gi) & Orexin (OX1/OX2 Gq) Peptide GPCRs | `METABOTROPIC_GPCR` | Endorphins (Gi) / Orexin-A,B (Gq) | `cards/pharmacology/pharm-mol-rec-mor-orexin.svg` |

### Lampiran G — Daftar Lengkap `26` Metode Analitik (`W3-08`, `W3-16a`) & `22` Dataset Preview (`W3-16b`)

#### G.1 — `26` Metode Analitik (`ANALYTIC-*`)

| ID | Nama Metode Analitik | Kategori | Kartu Warning (`W3-08`) | Fixture Ground-Truth (`W3-16a`) |
|---|---|---|---|---|
| `ANALYTIC-001` | Zero-Phase Butterworth IIR Bandpass/Lowpass/Highpass/Notch Filter | `SIGNAL_PROCESSING` | `cards/analytics-warnings/analytic-001-limits.svg` | `samples/analytics-groundtruth/gt-analytic-001.json` |
| `ANALYTIC-002` | Linear-Phase Windowed-Sinc FIR Digital Filter | `SIGNAL_PROCESSING` | `cards/analytics-warnings/analytic-002-limits.svg` | `samples/analytics-groundtruth/gt-analytic-002.json` |
| `ANALYTIC-003` | Discrete Fourier Transform (DFT / Radix-2 FFT) | `SIGNAL_PROCESSING` | `cards/analytics-warnings/analytic-003-limits.svg` | `samples/analytics-groundtruth/gt-analytic-003.json` |
| `ANALYTIC-004` | Welch Averaged Modified Periodogram Power Spectral Density (PSD) | `SIGNAL_PROCESSING` | `cards/analytics-warnings/analytic-004-limits.svg` | `samples/analytics-groundtruth/gt-analytic-004.json` |
| `ANALYTIC-005` | Short-Time Fourier Transform (STFT) Time-Frequency Spectrogram | `SIGNAL_PROCESSING` | `cards/analytics-warnings/analytic-005-limits.svg` | `samples/analytics-groundtruth/gt-analytic-005.json` |
| `ANALYTIC-006` | Complex Morlet Wavelet Time-Frequency Decomposition | `SIGNAL_PROCESSING` | `cards/analytics-warnings/analytic-006-limits.svg` | `samples/analytics-groundtruth/gt-analytic-006.json` |
| `ANALYTIC-007` | Event-Related Potential (ERP) Time-Locked Trial Averaging | `SIGNAL_PROCESSING` | `cards/analytics-warnings/analytic-007-limits.svg` | `samples/analytics-groundtruth/gt-analytic-007.json` |
| `ANALYTIC-008` | Signal Preprocessing, Common Average Reference & Artifact Rejection Pipeline | `SIGNAL_PROCESSING` | `cards/analytics-warnings/analytic-008-limits.svg` | `samples/analytics-groundtruth/gt-analytic-008.json` |
| `ANALYTIC-009` | Spike Train Raster & Gaussian-Kernel Population Firing Rate | `SPIKE_TRAIN_ANALYTICS` | `cards/analytics-warnings/analytic-009-limits.svg` | `samples/analytics-groundtruth/gt-analytic-009.json` |
| `ANALYTIC-010` | Inter-Spike Interval (ISI) Histogram, CV_ISI & Local CV2 | `SPIKE_TRAIN_ANALYTICS` | `cards/analytics-warnings/analytic-010-limits.svg` | `samples/analytics-groundtruth/gt-analytic-010.json` |
| `ANALYTIC-011` | Fano Factor Spike-Count Variability Analysis | `SPIKE_TRAIN_ANALYTICS` | `cards/analytics-warnings/analytic-011-limits.svg` | `samples/analytics-groundtruth/gt-analytic-011.json` |
| `ANALYTIC-012` | Peri-Stimulus Time Histogram (PSTH) | `SPIKE_TRAIN_ANALYTICS` | `cards/analytics-warnings/analytic-012-limits.svg` | `samples/analytics-groundtruth/gt-analytic-012.json` |
| `ANALYTIC-013` | Spike-Triggered Average (STA) Linear Filter Estimation | `SPIKE_TRAIN_ANALYTICS` | `cards/analytics-warnings/analytic-013-limits.svg` | `samples/analytics-groundtruth/gt-analytic-013.json` |
| `ANALYTIC-014` | Spike-Train Cross-Correlogram (CCG) & Auto-Correlogram (ACG) | `SPIKE_TRAIN_ANALYTICS` | `cards/analytics-warnings/analytic-014-limits.svg` | `samples/analytics-groundtruth/gt-analytic-014.json` |
| `ANALYTIC-015` | Population Synchrony (chi), Phase-Locking Value (PLV) & Coherence | `SPIKE_TRAIN_ANALYTICS` | `cards/analytics-warnings/analytic-015-limits.svg` | `samples/analytics-groundtruth/gt-analytic-015.json` |
| `ANALYTIC-016` | Node Degree, In/Out Strength & Density Distribution | `NETWORK_SCIENCE` | `cards/analytics-warnings/analytic-016-limits.svg` | `samples/analytics-groundtruth/gt-analytic-016.json` |
| `ANALYTIC-017` | Clustering Coefficient, Triangles & Node Betweenness Centrality | `NETWORK_SCIENCE` | `cards/analytics-warnings/analytic-017-limits.svg` | `samples/analytics-groundtruth/gt-analytic-017.json` |
| `ANALYTIC-018` | Characteristic Path Length, Global Efficiency & Small-Worldness (sigma_SW) | `NETWORK_SCIENCE` | `cards/analytics-warnings/analytic-018-limits.svg` | `samples/analytics-groundtruth/gt-analytic-018.json` |
| `ANALYTIC-019` | Newman-Girvan Modularity Q, Community Detection & Lesion Robustness | `NETWORK_SCIENCE` | `cards/analytics-warnings/analytic-019-limits.svg` | `samples/analytics-groundtruth/gt-analytic-019.json` |
| `ANALYTIC-020` | Descriptive Statistics, Quantiles & Parametric Distribution Fitting | `STATISTICAL_INFERENCE` | `cards/analytics-warnings/analytic-020-limits.svg` | `samples/analytics-groundtruth/gt-analytic-020.json` |
| `ANALYTIC-021` | Pearson Linear & Spearman Rank Correlation Matrix | `STATISTICAL_INFERENCE` | `cards/analytics-warnings/analytic-021-limits.svg` | `samples/analytics-groundtruth/gt-analytic-021.json` |
| `ANALYTIC-022` | Ordinary Least Squares (OLS) Regression & Residual Diagnostics | `STATISTICAL_INFERENCE` | `cards/analytics-warnings/analytic-022-limits.svg` | `samples/analytics-groundtruth/gt-analytic-022.json` |
| `ANALYTIC-023` | Nonparametric Bootstrap Confidence Interval Estimation | `STATISTICAL_INFERENCE` | `cards/analytics-warnings/analytic-023-limits.svg` | `samples/analytics-groundtruth/gt-analytic-023.json` |
| `ANALYTIC-024` | Two-Sample Permutation Test & Benjamini-Hochberg FDR Correction | `STATISTICAL_INFERENCE` | `cards/analytics-warnings/analytic-024-limits.svg` | `samples/analytics-groundtruth/gt-analytic-024.json` |
| `ANALYTIC-025` | Nonlinear Least-Squares Parameter Estimation & Local Sensitivity Index | `STATISTICAL_INFERENCE` | `cards/analytics-warnings/analytic-025-limits.svg` | `samples/analytics-groundtruth/gt-analytic-025.json` |
| `ANALYTIC-026` | Akaike & Bayesian Information Criterion (AIC / BIC) Model Selection | `STATISTICAL_INFERENCE` | `cards/analytics-warnings/analytic-026-limits.svg` | `samples/analytics-groundtruth/gt-analytic-026.json` |

#### G.2 — `22` Cuplikan Data Preview Dataset (`DSET-*`)

| ID | Judul Dataset | Sumber | Lisensi | File Preview (`W3-16b`) |
|---|---|---|---|---|
| `DSET-001` | Desikan-Killiany 68-Region Cortical Parcellation Reference | `OPENNEURO` | `CC0-1.0` | `samples/datasets-preview/preview-dset-001.json` |
| `DSET-002` | Destrieux 148-Region Sulcal-Gyral Cortical Atlas Metadata | `OPENNEURO` | `CC0-1.0` | `samples/datasets-preview/preview-dset-002.json` |
| `DSET-003` | HCP-MMP1.0 360-Area Multimodal Cortical Parcellation Index | `EBRAINS` | `CC-BY-4.0` | `samples/datasets-preview/preview-dset-003.json` |
| `DSET-004` | Julich-Brain Probabilistic Cytoarchitectonic Region Summar | `EBRAINS` | `CC-BY-4.0` | `samples/datasets-preview/preview-dset-004.json` |
| `DSET-005` | Allen Human Brain Atlas Anatomical Ontology & Ion-Channel | `ALLEN_BRAIN_ATLAS` | `ALLEN_NONCOMMERCIAL` | `samples/datasets-preview/preview-dset-005.json` |
| `DSET-006` | NeuroMorpho Reconstructed Hippocampal CA1 Pyramidal Neuron | `NEUROMORPHO_ORG` | `CC-BY-4.0` | `samples/datasets-preview/preview-dset-006.json` |
| `DSET-007` | NeuroMorpho Reconstructed Neocortical Layer 5 Thick-Tufted | `NEUROMORPHO_ORG` | `CC-BY-4.0` | `samples/datasets-preview/preview-dset-007.json` |
| `DSET-008` | NeuroMorpho Reconstructed Parvalbumin Fast-Spiking Basket | `NEUROMORPHO_ORG` | `CC-BY-4.0` | `samples/datasets-preview/preview-dset-008.json` |
| `DSET-009` | NeuroMorpho Reconstructed Cerebellar Purkinje Neuron (SWC) | `NEUROMORPHO_ORG` | `CC-BY-4.0` | `samples/datasets-preview/preview-dset-009.json` |
| `DSET-010` | NeuroMorpho Protoplasmic Astrocyte & Microglia Glial Recon | `NEUROMORPHO_ORG` | `CC-BY-4.0` | `samples/datasets-preview/preview-dset-010.json` |
| `DSET-011` | Hodgkin-Huxley (1952) Squid Giant Axon Reference Action Po | `MODELDB` | `CC-BY-4.0` | `samples/datasets-preview/preview-dset-011.json` |
| `DSET-012` | Allen Cell Types Human Cortical L2/3 & L5 Patch-Clamp Step | `ALLEN_BRAIN_ATLAS` | `ALLEN_NONCOMMERCIAL` | `samples/datasets-preview/preview-dset-012.json` |
| `DSET-013` | DANDI Extracellular Multi-Unit Hippocampal CA1 Theta & Pla | `DANDI_ARCHIVE` | `CC-BY-4.0` | `samples/datasets-preview/preview-dset-013.json` |
| `DSET-014` | ModelDB Bi & Poo (1998) Hippocampal STDP Timing-Window Ref | `MODELDB` | `CC-BY-4.0` | `samples/datasets-preview/preview-dset-014.json` |
| `DSET-015` | OpenNeuro BIDS Eyes-Closed vs Eyes-Open Occipital Alpha EE | `OPENNEURO` | `CC0-1.0` | `samples/datasets-preview/preview-dset-015.json` |
| `DSET-016` | OpenNeuro BIDS Visual Evoked Potential (P100 / N170) Trial | `OPENNEURO` | `CC0-1.0` | `samples/datasets-preview/preview-dset-016.json` |
| `DSET-017` | Human 68-Region Structural Connectome & Tract-Length Matri | `OPENNEURO` | `CC0-1.0` | `samples/datasets-preview/preview-dset-017.json` |
| `DSET-018` | Human 68-Region Empirical Resting-State Functional Connect | `OPENNEURO` | `CC0-1.0` | `samples/datasets-preview/preview-dset-018.json` |
| `DSET-019` | CORTEXIA Synthetic Ground-Truth Multi-Sine, Chirp & 50/60 | `CORTEXIA_SYNTHETIC_BENCHMARK` | `SYNTHETIC_INTERNAL` | `samples/datasets-preview/preview-dset-019.json` |
| `DSET-020` | CORTEXIA Synthetic Ground-Truth Poisson, Refractory & Gamm | `CORTEXIA_SYNTHETIC_BENCHMARK` | `SYNTHETIC_INTERNAL` | `samples/datasets-preview/preview-dset-020.json` |
| `DSET-021` | CORTEXIA Synthetic White-Noise Stimulus & LIF Spike-Trigge | `CORTEXIA_SYNTHETIC_BENCHMARK` | `SYNTHETIC_INTERNAL` | `samples/datasets-preview/preview-dset-021.json` |
| `DSET-022` | CORTEXIA Synthetic Canonical Graph Topologies (Ring Lattic | `CORTEXIA_SYNTHETIC_BENCHMARK` | `SYNTHETIC_INTERNAL` | `samples/datasets-preview/preview-dset-022.json` |

### Lampiran H — Daftar Lengkap `24` Kontrak JSON Schema & `28` Persyaratan (`W3-17`)

#### H.1 — `24` JSON Schema (`schemas/*/*.schema.json`)

| # | Path Skema Sumber | File Diagram Kontrak (`W3-17a`) |
|---:|---|---|
| 1 | [schemas/analysis/analysis-method.schema.json](schemas/analysis/analysis-method.schema.json) | `docs-media/schemas/schema-analysis-method.svg` |
| 2 | [schemas/anatomy/anatomical-entity.schema.json](schemas/anatomy/anatomical-entity.schema.json) | `docs-media/schemas/schema-anatomical-entity.svg` |
| 3 | [schemas/anatomy/functional-system.schema.json](schemas/anatomy/functional-system.schema.json) | `docs-media/schemas/schema-functional-system.svg` |
| 4 | [schemas/assets/asset-3d.schema.json](schemas/assets/asset-3d.schema.json) | `docs-media/schemas/schema-asset-3d.svg` |
| 5 | [schemas/cells/cellular-entity.schema.json](schemas/cells/cellular-entity.schema.json) | `docs-media/schemas/schema-cellular-entity.svg` |
| 6 | [schemas/datasets/dataset-metadata.schema.json](schemas/datasets/dataset-metadata.schema.json) | `docs-media/schemas/schema-dataset-metadata.svg` |
| 7 | [schemas/datasets/dataset.schema.json](schemas/datasets/dataset.schema.json) | `docs-media/schemas/schema-dataset.svg` |
| 8 | [schemas/experiments/experiment-config.schema.json](schemas/experiments/experiment-config.schema.json) | `docs-media/schemas/schema-experiment-config.svg` |
| 9 | [schemas/experiments/experiment-result.schema.json](schemas/experiments/experiment-result.schema.json) | `docs-media/schemas/schema-experiment-result.svg` |
| 10 | [schemas/experiments/simulation-input.schema.json](schemas/experiments/simulation-input.schema.json) | `docs-media/schemas/schema-simulation-input.svg` |
| 11 | [schemas/experiments/simulation-output.schema.json](schemas/experiments/simulation-output.schema.json) | `docs-media/schemas/schema-simulation-output.svg` |
| 12 | [schemas/explanations/scientific-explanation.schema.json](schemas/explanations/scientific-explanation.schema.json) | `docs-media/schemas/schema-scientific-explanation.svg` |
| 13 | [schemas/knowledge-graph/kg-edge.schema.json](schemas/knowledge-graph/kg-edge.schema.json) | `docs-media/schemas/schema-kg-edge.svg` |
| 14 | [schemas/knowledge-graph/kg-node.schema.json](schemas/knowledge-graph/kg-node.schema.json) | `docs-media/schemas/schema-kg-node.svg` |
| 15 | [schemas/mechanisms/physiological-mechanism.schema.json](schemas/mechanisms/physiological-mechanism.schema.json) | `docs-media/schemas/schema-physiological-mechanism.svg` |
| 16 | [schemas/models/mathematical-equation.schema.json](schemas/models/mathematical-equation.schema.json) | `docs-media/schemas/schema-mathematical-equation.svg` |
| 17 | [schemas/models/model-parameter.schema.json](schemas/models/model-parameter.schema.json) | `docs-media/schemas/schema-model-parameter.svg` |
| 18 | [schemas/models/scientific-model.schema.json](schemas/models/scientific-model.schema.json) | `docs-media/schemas/schema-scientific-model.svg` |
| 19 | [schemas/molecular/molecular-entity.schema.json](schemas/molecular/molecular-entity.schema.json) | `docs-media/schemas/schema-molecular-entity.svg` |
| 20 | [schemas/pathways/neural-pathway.schema.json](schemas/pathways/neural-pathway.schema.json) | `docs-media/schemas/schema-neural-pathway.svg` |
| 21 | [schemas/references/scientific-reference.schema.json](schemas/references/scientific-reference.schema.json) | `docs-media/schemas/schema-scientific-reference.svg` |
| 22 | [schemas/ui/ui-entity-mapping.schema.json](schemas/ui/ui-entity-mapping.schema.json) | `docs-media/schemas/schema-ui-entity-mapping.svg` |
| 23 | [schemas/validation/traceability.schema.json](schemas/validation/traceability.schema.json) | `docs-media/schemas/schema-traceability.svg` |
| 24 | [schemas/validation/validation-case.schema.json](schemas/validation/validation-case.schema.json) | `docs-media/schemas/schema-validation-case.svg` |

#### H.2 — `28` Persyaratan Traceability (`REQ-*`)

| ID | Kategori | Prioritas | Modul | File Kartu Bukti (`W3-17b`) |
|---|---|---|---|---|
| `REQ-UCES-001` | `UCES` | `P0` | `MOD-01..MOD-12` | `docs-media/requirements/req-uces-001.svg` |
| `REQ-UCES-002` | `UCES` | `P0` | `MOD-01..MOD-12` | `docs-media/requirements/req-uces-002.svg` |
| `REQ-UCES-003` | `UCES` | `P0` | `MOD-01..MOD-12` | `docs-media/requirements/req-uces-003.svg` |
| `REQ-UCES-004` | `UCES` | `P0` | `MOD-12` | `docs-media/requirements/req-uces-004.svg` |
| `REQ-UCES-005` | `UCES` | `P0` | `MOD-01..MOD-12` | `docs-media/requirements/req-uces-005.svg` |
| `REQ-UCES-006` | `UCES_QA` | `P0` | `MOD-12` | `docs-media/requirements/req-uces-006.svg` |
| `REQ-MOD-001` | `SCIENTIFIC` | `P0` | `MOD-01..MOD-12` | `docs-media/requirements/req-mod-001.svg` |
| `REQ-MOD-002` | `PRODUCT` | `P0` | `MOD-01` | `docs-media/requirements/req-mod-002.svg` |
| `REQ-MOD-003` | `ANATOMY` | `P0` | `MOD-02` | `docs-media/requirements/req-mod-003.svg` |
| `REQ-MOD-004` | `CELLULAR` | `P0` | `MOD-03` | `docs-media/requirements/req-mod-004.svg` |
| `REQ-MOD-005` | `MOLECULAR` | `P0` | `MOD-04` | `docs-media/requirements/req-mod-005.svg` |
| `REQ-MOD-006` | `SYNAPTIC` | `P0` | `MOD-05` | `docs-media/requirements/req-mod-006.svg` |
| `REQ-MOD-007` | `CONNECTOMICS` | `P0` | `MOD-06` | `docs-media/requirements/req-mod-007.svg` |
| `REQ-MOD-008` | `PHYSIOLOGY` | `P0` | `MOD-07` | `docs-media/requirements/req-mod-008.svg` |
| `REQ-MOD-009` | `COMPUTATION` | `P0` | `MOD-08` | `docs-media/requirements/req-mod-009.svg` |
| `REQ-MOD-010` | `SYSTEMS` | `P1` | `MOD-09` | `docs-media/requirements/req-mod-010.svg` |
| `REQ-MOD-011` | `COGNITION` | `P1` | `MOD-10` | `docs-media/requirements/req-mod-011.svg` |
| `REQ-MOD-012` | `ANALYTICS` | `P0` | `MOD-11` | `docs-media/requirements/req-mod-012.svg` |
| `REQ-MOD-013` | `KNOWLEDGE` | `P0` | `MOD-12` | `docs-media/requirements/req-mod-013.svg` |
| `REQ-MOD-014` | `SCIENTIFIC` | `P1` | `MOD-12` | `docs-media/requirements/req-mod-014.svg` |
| `REQ-COMP-001` | `MATH_QA` | `P0` | `MOD-08` | `docs-media/requirements/req-comp-001.svg` |
| `REQ-COMP-002` | `RUNTIME` | `P0` | `MOD-08, MOD-11` | `docs-media/requirements/req-comp-002.svg` |
| `REQ-COMP-003` | `RUNTIME` | `P0` | `MOD-08` | `docs-media/requirements/req-comp-003.svg` |
| `REQ-TWIN-001` | `DIGITAL_TWIN` | `P1` | `MOD-08` | `docs-media/requirements/req-twin-001.svg` |
| `REQ-VIS-001` | `VISUALIZATION` | `P0` | `MOD-02..MOD-06` | `docs-media/requirements/req-vis-001.svg` |
| `REQ-EXP-001` | `RESEARCH` | `P0` | `MOD-08, MOD-12` | `docs-media/requirements/req-exp-001.svg` |
| `REQ-DATA-001` | `DATA_SEC` | `P0` | `MOD-11, MOD-12` | `docs-media/requirements/req-data-001.svg` |
| `REQ-QA-001` | `UX_DEPLOY` | `P0` | `MOD-01..MOD-12` | `docs-media/requirements/req-qa-001.svg` |

### Lampiran I — Daftar Lengkap `33` Flashcard Glosarium (`W3-18`), `12` Saraf Kranial & `16` Divisi (`W3-09`)

#### I.1 — `33` Istilah Glosarium ([GLOSSARY.md](docs/00-governance/GLOSSARY.md))

| # | Istilah | Ringkasan Definisi | File Target (`W3-18a`) |
|---:|---|---|---|
| 1 | **Cerebral Cortex** | Outermost layered gray-matter sheet of the cerebral hemispher… | `cards/glossary/gloss-01-cerebral-cortex.svg` |
| 2 | **Gyrus / Sulcus** | Respectively, an outward cortical fold (ridge) and inward cor… | `cards/glossary/gloss-02-gyrus-sulcus.svg` |
| 3 | **Hippocampal Formation** | Medial temporal allocortical complex comprising dentate gyrus… | `cards/glossary/gloss-03-hippocampal-formation.svg` |
| 4 | **Basal Ganglia** | Deep subcortical nuclei (striatum—caudate, putamen, nucleus a… | `cards/glossary/gloss-04-basal-ganglia.svg` |
| 5 | **Thalamus** | Paired diencephalic nuclear complex serving as a primary rela… | `cards/glossary/gloss-05-thalamus.svg` |
| 6 | **Terminologia Neuroanatomica (TNA)** | Official international standard for human neuroanatomical nom… | `cards/glossary/gloss-06-terminologia-neuroanatomica-.svg` |
| 7 | **Cortical Parcellation** | Subdivision of cortical surface or volume into discrete regio… | `cards/glossary/gloss-07-cortical-parcellation.svg` |
| 8 | **Pyramidal Neuron** | Principal glutamatergic projection neuron of cerebral cortex … | `cards/glossary/gloss-08-pyramidal-neuron.svg` |
| 9 | **GABAergic Interneuron** | Locally projecting inhibitory neuron releasing GABA (e.g., pa… | `cards/glossary/gloss-09-gabaergic-interneuron.svg` |
| 10 | **Astrocyte** | Major CNS glial cell regulating extracellular $K^+$ and neuro… | `cards/glossary/gloss-10-astrocyte.svg` |
| 11 | **Oligodendrocyte** | CNS glial cell wrapping multiple axonal segments in lipid-ric… | `cards/glossary/gloss-11-oligodendrocyte.svg` |
| 12 | **Microglia** | CNS-resident myeloid immune cells performing homeostatic surv… | `cards/glossary/gloss-12-microglia.svg` |
| 13 | **Tripartite Synapse** | Functional synaptic unit consisting of presynaptic terminal, … | `cards/glossary/gloss-13-tripartite-synapse.svg` |
| 14 | **Reversal Potential ($E_{\text{ion}}$)** | Membrane potential at which net electrochemical flux of a spe… | `cards/glossary/gloss-14-reversal-potential-e-text-io.svg` |
| 15 | **Long-Term Potentiation (LTP)** | Persistent activity-dependent increase in synaptic efficacy, … | `cards/glossary/gloss-15-long-term-potentiation-ltp.svg` |
| 16 | **Spike-Timing-Dependent Plasticity (STDP)** | Asymmetric synaptic plasticity rule where weight change depen… | `cards/glossary/gloss-16-spike-timing-dependent-plast.svg` |
| 17 | **Homeostatic Synaptic Scaling** | Slow negative-feedback mechanism globally adjusting postsynap… | `cards/glossary/gloss-17-homeostatic-synaptic-scaling.svg` |
| 18 | **Conductance-Based Model** | Biophysical membrane model representing ionic currents via vo… | `cards/glossary/gloss-18-conductance-based-model.svg` |
| 19 | **Integrate-and-Fire (LIF / AdEx)** | Reduced phenomenological spiking neuron model integrating sub… | `cards/glossary/gloss-19-integrate-and-fire-lif-adex.svg` |
| 20 | **Nullcline** | Curve in phase space where the time derivative of one state v… | `cards/glossary/gloss-20-nullcline.svg` |
| 21 | **Mean-Field / Neural Mass Model** | Coarse-grained differential equation system describing macros… | `cards/glossary/gloss-21-mean-field-neural-mass-model.svg` |
| 22 | **Balanced E/I Network** | Sparse recurrent network where strong excitatory and inhibito… | `cards/glossary/gloss-22-balanced-e-i-network.svg` |
| 23 | **Numerical Stiffness** | Property of ODE systems where widely separated timescales (e.… | `cards/glossary/gloss-23-numerical-stiffness.svg` |
| 24 | **Convergence Order ($O(h^p)$)** | Rate at which numerical discretization error decreases as ste… | `cards/glossary/gloss-24-convergence-order-o-h-p.svg` |
| 25 | **Structural Connectivity (SC)** | Physical anatomical axonal projections inferred from tract-tr… | `cards/glossary/gloss-25-structural-connectivity-sc.svg` |
| 26 | **Functional Connectivity (FC)** | Statistical dependency (correlation, coherence, phase-locking… | `cards/glossary/gloss-26-functional-connectivity-fc.svg` |
| 27 | **Power Spectral Density (PSD)** | Distribution of signal power across frequencies (units e.g. $… | `cards/glossary/gloss-27-power-spectral-density-psd.svg` |
| 28 | **Phase-Locking Value (PLV)** | Dimensionless synchrony metric $\in [0, 1]$ quantifying consi… | `cards/glossary/gloss-28-phase-locking-value-plv.svg` |
| 29 | **Small-World Index ($\sigma$)** | Ratio $(C/C_{\text{rand}}) / (L/L_{\text{rand}})$ indicating … | `cards/glossary/gloss-29-small-world-index-sigma.svg` |
| 30 | **Universal Contextual Explanation System (UCES)** | Cross-platform architecture binding every inspectable UI elem… | `cards/glossary/gloss-30-universal-contextual-explana.svg` |
| 31 | **Work Environment** | One of CORTEXIA's five primary workflow views (`Explore`, `La… | `cards/glossary/gloss-31-work-environment.svg` |
| 32 | **3D Visualization Studio** | One of four specialized WebGL/Three.js inspection contexts (`… | `cards/glossary/gloss-32-3d-visualization-studio.svg` |
| 33 | **Reproducibility Manifest** | Immutable JSON record attached to every simulation run captur… | `cards/glossary/gloss-33-reproducibility-manifest.svg` |

#### I.2 — `12` Saraf Kranial (`W3-09a` & `W3-12b`)

| ID | Nama Saraf Kranial | Kartu Klinis 2D (`W3-09a`) | Model 3D Detail (`W3-12b`) |
|---|---|---|---|
| `ANAT-CN-I` | Cranial Nerve I — Olfactory Nerve & Bulb | `atlas-2d/cranial-nerves/anat-cn-i-clinical.svg` | `models/studio-a/cranial-nerves-detail/anat-cn-i-detail.glb` |
| `ANAT-CN-II` | Cranial Nerve II — Optic Nerve, Chiasm & Tract | `atlas-2d/cranial-nerves/anat-cn-ii-clinical.svg` | `models/studio-a/cranial-nerves-detail/anat-cn-ii-detail.glb` |
| `ANAT-CN-III` | Cranial Nerve III — Oculomotor Nerve | `atlas-2d/cranial-nerves/anat-cn-iii-clinical.svg` | `models/studio-a/cranial-nerves-detail/anat-cn-iii-detail.glb` |
| `ANAT-CN-IV` | Cranial Nerve IV — Trochlear Nerve | `atlas-2d/cranial-nerves/anat-cn-iv-clinical.svg` | `models/studio-a/cranial-nerves-detail/anat-cn-iv-detail.glb` |
| `ANAT-CN-V` | Cranial Nerve V — Trigeminal Nerve & Ganglion | `atlas-2d/cranial-nerves/anat-cn-v-clinical.svg` | `models/studio-a/cranial-nerves-detail/anat-cn-v-detail.glb` |
| `ANAT-CN-VI` | Cranial Nerve VI — Abducens Nerve | `atlas-2d/cranial-nerves/anat-cn-vi-clinical.svg` | `models/studio-a/cranial-nerves-detail/anat-cn-vi-detail.glb` |
| `ANAT-CN-VII` | Cranial Nerve VII — Facial Nerve | `atlas-2d/cranial-nerves/anat-cn-vii-clinical.svg` | `models/studio-a/cranial-nerves-detail/anat-cn-vii-detail.glb` |
| `ANAT-CN-VIII` | Cranial Nerve VIII — Vestibulocochlear Nerve | `atlas-2d/cranial-nerves/anat-cn-viii-clinical.svg` | `models/studio-a/cranial-nerves-detail/anat-cn-viii-detail.glb` |
| `ANAT-CN-IX` | Cranial Nerve IX — Glossopharyngeal Nerve | `atlas-2d/cranial-nerves/anat-cn-ix-clinical.svg` | `models/studio-a/cranial-nerves-detail/anat-cn-ix-detail.glb` |
| `ANAT-CN-X` | Cranial Nerve X — Vagus Nerve | `atlas-2d/cranial-nerves/anat-cn-x-clinical.svg` | `models/studio-a/cranial-nerves-detail/anat-cn-x-detail.glb` |
| `ANAT-CN-XI` | Cranial Nerve XI — Accessory Nerve | `atlas-2d/cranial-nerves/anat-cn-xi-clinical.svg` | `models/studio-a/cranial-nerves-detail/anat-cn-xi-detail.glb` |
| `ANAT-CN-XII` | Cranial Nerve XII — Hypoglossal Nerve | `atlas-2d/cranial-nerves/anat-cn-xii-clinical.svg` | `models/studio-a/cranial-nerves-detail/anat-cn-xii-detail.glb` |

---

*Dokumen ini disusun secara deterministik dari 17 registry, 24 JSON Schema, 4 Studio 3D, dan 69 dokumen arsitektur CORTEXIA v1.0.0. Total aset ekspansi Wave 3: **764 file baru** (gabungan W1 `838` + W2 `1.103` + W3 `764` = **2.705 aset**).*
