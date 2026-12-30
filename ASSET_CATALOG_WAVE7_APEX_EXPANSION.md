# CORTEXIA — Katalog Aset Ekspansi Apex Wave 7 & Petunjuk Pemasangan Lengkap

> **Status Dokumen:** ✅ **SELESAI DIPRODUKSI & TERVERIFIKASI QA (`624 / 624` File Wave 7 — `8,58 MB`, `0` Error QA)** — Ekspansi Tahap Ketujuh (`106` Golden Trace CSV Preset, `82` CSL-JSON & Garis Waktu Sitasi 1943–2022, Ekspor 3D OBJ/MTL/PLY, WebAudio DSP Wavetables & PCM WAV, `16` Matriks Konektom & Null Models, `24` Proyeksi Permukaan Korteks 4-View, Vaskularisasi Serebral 3D/2D, Morfogenesis Perkembangan E18→Dewasa 3D/2D, `18` Perturbasi Biofisika, Subgraf Relasi KG, Blueprint `17` Kelas UCES, Environment Maps & Sprite Ion, `12` Kalkulator Mikro HTML5, Indeks Pencarian & Sitemap, Spesies Model Komparatif 3D, Konformasi Kanal 3-State, Baseline Telemetri Benchmark, `28` Figur Jurnal Light PNG, Skrip Tur Interaktif & `28` Derivasi Matematis)  
> **Cakupan Pekerjaan:** **Hanya pembuatan file aset statis di `public/assets/` & panduan pemasangan** — `0` modifikasi pada kode sumber aplikasi (`src/`, `index.html`, `registries/`, `public/data/`, `scripts/`, `docs/`, `reports/` tetap **100% utuh**, `0` perubahan tracked Git).  
> **Relasi terhadap Wave 1–6:** Melengkapi [ASSET_CATALOG_AND_PLACEMENT_GUIDE.md](ASSET_CATALOG_AND_PLACEMENT_GUIDE.md) (**838 file**), [ASSET_CATALOG_WAVE2_EXPANSION.md](ASSET_CATALOG_WAVE2_EXPANSION.md) (**1.103 file**), [ASSET_CATALOG_WAVE3_DEEP_EXPANSION.md](ASSET_CATALOG_WAVE3_DEEP_EXPANSION.md) (**764 file**), [ASSET_CATALOG_WAVE4_ULTRA_EXPANSION.md](ASSET_CATALOG_WAVE4_ULTRA_EXPANSION.md) (**610 file**), [ASSET_CATALOG_WAVE5_HYPER_EXPANSION.md](ASSET_CATALOG_WAVE5_HYPER_EXPANSION.md) (**770 file**), dan [ASSET_CATALOG_WAVE6_OMEGA_EXPANSION.md](ASSET_CATALOG_WAVE6_OMEGA_EXPANSION.md) (**833 file**). Seluruh **624 file Wave 7** telah terproduksi & terverifikasi memiliki **0 duplikasi konsep** dan **0 tabrakan path** terhadap **4.918 file** Wave 1–6 (total gabungan ekosistem: **5.542 file**, **87,69 MB** di `public/assets/`).  
> **Target Deploy & Base Path:** GitHub Pages (`https://orls967.github.io/Cortexia/`, base path `/Cortexia/`).  
> **Versi Platform:** CORTEXIA `v1.0.0`

---

## 1. Ringkasan Eksekutif — Dimensi Aset Baru Wave 7 (`624` File) vs Wave 1–6 (`4.918` File)

| # | Kode | Kategori Aset Ekspansi Wave 7 | Jumlah File | Format Utama | Folder Penyimpanan Target (`public/assets/...`) |
|---:|---|---|---:|---|---|
| 1 | **W7-01** | Output Jejak Simulasi Referensi (*Golden Trace CSV*) untuk Seluruh `106` Preset Kernel | **106** | `.trace.csv` | `samples/preset-traces/` |
| 2 | **W7-02** | Sitasi Individual CSL-JSON (`82` `REF-*`) + Jaringan Garis Waktu Sitasi 1943–2022 (`2` file) | **84** | `.csl.json`, `.json`, `.svg` | `exports/csl-json/`, `graphs/citations/` |
| 3 | **W7-03** | Ekspor Interop 3D Multi-Format (`16` Rakitan × Wavefront `.obj` + `.mtl` + Point Cloud `.ply`) | **48** | `.obj`, `.mtl`, `.ply` | `exports/3d-interop/{obj,ply}/` |
| 4 | **W7-04** | Aset DSP WebAudio Real-Time (`12` Fourier PeriodicWave `.wavetable.json` + `12` PCM `.wav`) | **24** | `.wavetable.json`, `.wav` | `audio/webaudio-dsp/` |
| 5 | **W7-05** | Matriks Konektom Komparatif & Null Models (`16` `.csv` + `16` Heatmap Preview `256×256` `.png`) | **32** | `.csv`, `.png` | `samples/connectome-benchmarks/`, `previews/connectome-benchmarks/` |
| 6 | **W7-06** | Peta Proyeksi Permukaan Korteks 4-View (LH/RH Lateral & Medial — standar *Nature Neurosci*) | **24** | `.svg` | `atlas-2d/cortical-projections/` |
| 7 | **W7-07** | Vaskularisasi Serebral & Teritori Arteri ACA/MCA/PCA (`6` 3D `.glb` + `12` Plat 2D `.svg`) | **18** | `.glb`, `.svg` | `models/studio-a/vasculature/`, `atlas-2d/vascular-territories/` |
| 8 | **W7-08** | Atlas Morfogenesis Perkembangan Otak E18→Dewasa (`8` 3D `.glb` + `12` Plat Tahapan 2D `.svg`) | **20** | `.glb`, `.svg` | `models/studio-a/development/`, `atlas-2d/development/` |
| 9 | **W7-09** | Suite Perturbasi Biofisika Klasik (TTX, TEA, CNQX, APV, Zero-Mg²⁺, Q10: `18` `.svg` + `18` `.json`) | **36** | `.svg`, `.json` | `diagrams/biophysical-perturbations/`, `samples/biophysical-perturbations/` |
| 10 | **W7-10** | Irisan Subgraf Knowledge Graph per Predikat Relasi (`11` `.json` + `11` Diagram Alir `.svg`) | **22** | `.json`, `.svg` | `graphs/relations/` |
| 11 | **W7-11** | Blueprint Wireframe 3-Tier `17` Kelas Entitas UCES (`17` `.svg` + `17` Kontrak Binding `.json`) | **34** | `.svg`, `.contract.json` | `diagrams/uces-blueprints/`, `config/uces-contracts/` |
| 12 | **W7-12** | Peta Lingkungan Equirectangular Studio (`12` `1024×512` `.png`) + Sprite Partikel Ion/Vesikel (`12` `256×256` `.png`) | **24** | `.png` | `textures/env-maps/`, `textures/particle-sprites/` |
| 13 | **W7-13** | Mikro-Widget Kalkulator Neurosains HTML5 Mandiri (*Zero-Dependency* untuk LMS/`<iframe>`) | **12** | `.html` | `embeds/widgets/` |
| 14 | **W7-14** | Indeks Sinonim EN/ID, Reverse Lookup TNA/Gen/Simbol, `sitemap-cortexia.xml` & Master Manifest | **10** | `.json`, `.xml` | `search-indexes/` |
| 15 | **W7-15** | Spesies Organisme Model Komparatif (`C. elegans`→`Homo sapiens`: `10` 3D `.glb` + `10` Kartu `.svg`) | **20** | `.glb`, `.svg` | `models/comparative-species/`, `cards/comparative-species/` |
| 16 | **W7-16** | Triplet Konformasi 3D Gerbang Kanal/Reseptor (`6` protein × `3` keadaan Closed/Open/Inactivated) | **18** | `.glb` | `models/studio-c/conformations/` |
| 17 | **W7-17** | Baseline CI Benchmark (`10` `.baseline.json`) + Histogram Telemetri P50/P95/P99 (`10` `.svg`) `BM-001`–`010` | **20** | `.baseline.json`, `.svg` | `samples/benchmark-baselines/`, `diagrams/benchmark-telemetry/` |
| 18 | **W7-18** | Figur Jurnal Siap Publikasi Latar Terang Multi-Panel (`28` PNG `800×420` untuk `MODEL-001`–`028`) | **28** | `.png` | `figures/pub-light-models/` |
| 19 | **W7-19** | Skrip Koreografi Tur Panduan Interaktif (`12` Modul + `4` Studio 3D, bilingual EN/ID) | **16** | `.json` | `onboarding/tours/` |
| 20 | **W7-20** | Kartu Pembuktian & Derivasi Matematis Langkah-demi-Langkah (`28` Derivasi Kunci Biofisika/Analitik) | **28** | `.svg` | `diagrams/derivations/` |
| — | **TOTAL WAVE 7** | **20 Kategori Aset Baru (0 duplikasi dengan Wave 1–6)** | **624** | **Multi-format** | **`public/assets/` (subfolder baru Wave 7)** |
| — | **TOTAL W1–W7** | **W1 (`838`) + W2 (`1.103`) + W3 (`764`) + W4 (`610`) + W5 (`770`) + W6 (`833`) + W7 (`624`)** | **5,542** | **Ekosistem Apex** | **`public/assets/`** |

---

## 2. Struktur Direktori Ekspansi Wave 7 (`public/assets/`)

```text
public/assets/
├── atlas-2d/
│   ├── cortical-projections/           # W7-06:  24 SVG proyeksi permukaan korteks 4-view (LH/RH Lat+Med)
│   ├── development/                    # W7-08b: 12 SVG plat perkembangan neurobiologi E18->Dewasa
│   └── vascular-territories/           # W7-07b: 12 SVG teritori arteri ACA/MCA/PCA, Willis & HRF
├── audio/
│   └── webaudio-dsp/                   # W7-04:  12 .wavetable.json Fourier + 12 short PCM .wav micro-samples
├── cards/
│   └── comparative-species/            # W7-15b: 10 SVG kartu alometri & relevansi model organisme
├── config/
│   └── uces-contracts/                 # W7-11b: 17 .contract.json spesifikasi binding 17 kelas UCES
├── diagrams/
│   ├── benchmark-telemetry/            # W7-17b: 10 SVG histogram latensi P50/P95/P99 BM-001..010
│   ├── biophysical-perturbations/      # W7-09a: 18 SVG trace kontrol vs perturbasi (TTX, TEA, APV, dll.)
│   ├── derivations/                    # W7-20:  28 SVG kartu derivasi & pembuktian matematis langkah-demi-langkah
│   └── uces-blueprints/                # W7-11a: 17 SVG wireframe 3-tier Hover/Inspector/Detail 17 kelas UCES
├── embeds/
│   └── widgets/                        # W7-13:  12 HTML5 kalkulator mikro interaktif mandiri (zero-dependency)
├── exports/
│   ├── 3d-interop/
│   │   ├── obj/                        # W7-03a: 16 Wavefront .obj + 16 .mtl (Blender/MeshLab/ParaView)
│   │   └── ply/                        # W7-03b: 16 Stanford .ply colored vertex point clouds
│   └── csl-json/                       # W7-02a: 82 .csl.json sitasi individual standar CSL 1.0.2
├── figures/
│   └── pub-light-models/               # W7-18:  28 PNG 800x420 figur jurnal latar putih MODEL-001..028
├── graphs/
│   ├── citations/                      # W7-02b: 1 JSON + 1 SVG jaringan garis waktu sitasi 1943-2022
│   └── relations/                      # W7-10:  11 JSON + 11 SVG subgraf KG per predikat relasi
├── models/
│   ├── comparative-species/            # W7-15a: 10 GLB spesimen otak organisme model komparatif
│   ├── studio-a/
│   │   ├── development/                # W7-08a: 8 GLB tahapan morfogenesis otak E18 -> dewasa
│   │   └── vasculature/                # W7-07a: 6 GLB pohon arteri/vena serebral (Circle of Willis, ACA/MCA/PCA)
│   └── studio-c/
│       └── conformations/              # W7-16:  18 GLB triplet konformasi kanal/reseptor (Closed/Open/Inact)
├── onboarding/
│   └── tours/                          # W7-19:  16 JSON skrip koreografi tur panduan (12 modul + 4 studio)
├── previews/
│   └── connectome-benchmarks/          # W7-05b: 16 PNG 256x256 heatmap preview matriks konektom & null model
├── samples/
│   ├── benchmark-baselines/            # W7-17a: 10 .baseline.json target regresi CI BM-001..010
│   ├── biophysical-perturbations/      # W7-09b: 18 JSON patch parameter perturbasi siap terap
│   ├── connectome-benchmarks/          # W7-05a: 16 CSV matriks 68x68 konektom (delay, Granger, wPLI, null models)
│   └── preset-traces/                  # W7-01:  106 .trace.csv keluaran jejak referensi seluruh preset kernel
├── search-indexes/                     # W7-14:  9 JSON indeks sinonim/reverse-lookup/manifest + sitemap-cortexia.xml
└── textures/
    ├── env-maps/                       # W7-12a: 12 PNG 1024x512 peta lingkungan equirectangular studio 3D
    └── particle-sprites/               # W7-12b: 12 PNG 256x256 RGBA sprite ion (Na+/K+/Ca2+/Mg2+) & vesikel
```

---

## 3. Rincian Lengkap 20 Kategori Aset Wave 7 & Petunjuk Pemasangan di Kode Sumber

> **Konvensi Path GitHub Pages:** Seluruh URL aset saat dipasang di kode React/Three.js wajib memakai `${import.meta.env.BASE_URL}assets/...` agar resolusi path otomatis mendukung lokal (`/assets/...`) maupun produksi GitHub Pages (`/Cortexia/assets/...`).

### W7-01 · Jejak Keluaran Referensi (*Golden Trace CSV*) Seluruh `106` Preset Kernel (`106` File)
- **Mengapa Dibutuhkan:** Melengkapi `106` thumbnail SVG (Wave 2) dan `106` konfigurasi `.cortexia.json` (Wave 5) dengan **keluaran time-series referensi `.trace.csv`** sehingga pengguna bisa meninjau pratinjau instan (*zero-compute preview*), melakukan overlay perbandingan *Before vs After*, atau menjalankan uji regresi numerik otomatis terhadap ke-106 preset.
- **Lokasi Target:** `public/assets/samples/preset-traces/preset-*.trace.csv` (`106` CSV).
- **Dimana Dipasang Nanti:** [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx), [TraceCanvasPlot.tsx](src/components/charts/TraceCanvasPlot.tsx), [ModelOutputViews.tsx](src/components/charts/ModelOutputViews.tsx).

### W7-02 · Sitasi Individual CSL-JSON (`82`) & Garis Waktu Sitasi 1943–2022 (`2`) (`84` File)
- **Mengapa Dibutuhkan:** Menyediakan format standar modern **CSL-JSON 1.0.2** per referensi (siap pakai `citeproc-js` / Pandoc / Zotero API) untuk seluruh `82` `REF-*`, ditambah peta garis waktu historis 8 dekade (1943–2022) yang memperlihatkan silsilah makalah fondasi ke `28` model CORTEXIA.
- **Lokasi Target:** `public/assets/exports/csl-json/ref-*.csl.json` (`82`) + `public/assets/graphs/citations/citation-timeline-1943-2022.{json,svg}` (`2`).
- **Dimana Dipasang Nanti:** [ResearchPage.tsx](src/modules/m12-knowledge-library/ResearchPage.tsx), [KnowledgePage.tsx](src/modules/m12-knowledge-library/KnowledgePage.tsx) (`/knowledge/references?ref=REF-*`).

### W7-03 · Ekspor Interop 3D Multi-Format: Wavefront `.obj`/`.mtl` & Point Cloud `.ply` (`48` File)
- **Mengapa Dibutuhkan:** Memungkinkan peneliti mengekspor 16 rakitan 3D unggulan CORTEXIA langsung ke **Blender, MeshLab, CloudCompare, PyVista, ParaView, dan MATLAB** tanpa konversi manual dari `.glb`.
- **Lokasi Target:** `public/assets/exports/3d-interop/obj/*.{obj,mtl}` (`32`) + `public/assets/exports/3d-interop/ply/*.ply` (`16`).
- **Dimana Dipasang Nanti:** [StudioViewport.tsx](src/studios/common/StudioViewport.tsx) (*Export 3D Model -> GLB / OBJ / PLY / STL*), [ResearchPage.tsx](src/modules/m12-knowledge-library/ResearchPage.tsx).

### W7-04 · Aset DSP WebAudio Real-Time: Fourier Wavetable JSON (`12`) & Micro-Sample PCM `.wav` (`12`) (`24` File)
- **Mengapa Dibutuhkan:** Memungkinkan sonifikasi langsung bebas latensi berbasis WebAudio API (`createPeriodicWave` + `AudioBufferSourceNode` / `ConvolverNode`) yang terpicu langsung oleh spike dan tegangan simulasi di browser.
- **Lokasi Target:** `public/assets/audio/webaudio-dsp/dsp-*.{wavetable.json,wav}` (`24` file).
- **Dimana Dipasang Nanti:** [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx), [RasterCanvasPlot.tsx](src/components/charts/RasterCanvasPlot.tsx), [StudioCSynaptic.tsx](src/studios/StudioCSynaptic.tsx).

### W7-05 · `16` Matriks Konektom Komparatif & Null Models (`16` CSV + `16` Preview PNG `256×256` = `32` File)
- **Mengapa Dibutuhkan:** Melengkapi matriks resting FC/PLV Wave 4 dengan panjang traktus (mm), matriks delay konduksi (ms), konektivitas efektif berarah (*Granger*, *Transfer Entropy*), wPLI anti-volume-conduction, AEC, komunikabilitas Estrada $e^A$, serta `5` **Null Models** klasik (*Erdős–Rényi*, *Watts–Strogatz*, *Barabási–Albert*, *SBM*, *Maslov–Sneppen*) untuk pengajaran teori graf konektom.
- **Lokasi Target:** `public/assets/samples/connectome-benchmarks/mat-*.csv` (`16`) + `public/assets/previews/connectome-benchmarks/mat-*.png` (`16`).
- **Dimana Dipasang Nanti:** [ConnectomicsPage.tsx](src/modules/m06-connectomics/ConnectomicsPage.tsx), [AnalyticsPage.tsx](src/modules/m11-analytics/AnalyticsPage.tsx), [graph.ts](src/kernels/analytics/graph.ts), [HeatmapCanvas.tsx](src/components/charts/HeatmapCanvas.tsx).

### W7-06 · `24` Peta Proyeksi Permukaan Korteks 4-View (`LH/RH Lateral & Medial`, SVG)
- **Mengapa Dibutuhkan:** Format figur standar publikasi neuroimaging (*Nature Neuroscience*, *Human Brain Mapping*) yang menampilkan empat sudut permukaan korteks sekaligus pada satu bidang 2D jernih untuk seluruh gradien, RSN, homunkulus, teritori vaskular, dan aliran visual/bahasa.
- **Lokasi Target:** `public/assets/atlas-2d/cortical-projections/proj-*.svg` (`24` SVG `960×440`).
- **Dimana Dipasang Nanti:** [NeuroanatomyPage.tsx](src/modules/m02-neuroanatomy/NeuroanatomyPage.tsx), [ConnectomicsPage.tsx](src/modules/m06-connectomics/ConnectomicsPage.tsx), [SystemsPage.tsx](src/modules/m09-systems/SystemsPage.tsx), [CognitivePage.tsx](src/modules/m10-cognitive/CognitivePage.tsx).

### W7-07 · Vaskularisasi Serebral 3D (`6` `.glb`) & Plat Teritori Arteri/Vena 2D (`12` `.svg`) (`18` File)
- **Mengapa Dibutuhkan:** Memperluas `DOM-VASC` dengan geometri 3D *Circle of Willis*, percabangan arteri ACA/MCA/PCA, sistem vertebrobasiler, dan sinus vena dural plus 12 plat edukatif teritori vaskular, borderzone watershed, dan respon hemodinamik BOLD HRF.
- **Lokasi Target:** `public/assets/models/studio-a/vasculature/vasc-*.glb` (`6`) + `public/assets/atlas-2d/vascular-territories/vasc-plate-*.svg` (`12`).
- **Dimana Dipasang Nanti:** [StudioABrain.tsx](src/studios/StudioABrain.tsx) (*Vasculature Layer*), [NeuroanatomyPage.tsx](src/modules/m02-neuroanatomy/NeuroanatomyPage.tsx), `/knowledge/DOM-VASC`.

### W7-08 · Atlas Morfogenesis Perkembangan Otak E18→Dewasa (`8` 3D `.glb` + `12` Plat 2D `.svg` = `20` File)
- **Mengapa Dibutuhkan:** Memvisualisasikan transformasi anatomi manusia dari lempeng saraf E18 → tabung saraf → 3 & 5 vesikel → korteks lisensefalik GW14 → girifikasi GW24/GW34 → neokorteks dewasa plus 12 plat mekanisme neurogenesis, migrasi radial glia, penuntun akson, pemangkasan sinapsis, dan mielinisasi.
- **Lokasi Target:** `public/assets/models/studio-a/development/dev-*.glb` (`8`) + `public/assets/atlas-2d/development/dev-plate-*.svg` (`12`).
- **Dimana Dipasang Nanti:** [NeuroanatomyPage.tsx](src/modules/m02-neuroanatomy/NeuroanatomyPage.tsx) (*Developmental Timeline Slider*), `/knowledge/DOM-DEV`, `/knowledge/DOM-NEUROGEN`.

### W7-09 · Suite Perturbasi Biofisika Klasik (`18` SVG + `18` JSON Patch = `36` File)
- **Mengapa Dibutuhkan:** Memungkinkan satu klik untuk menerapkan `18` eksperimen blokade/perturbasi buku teks neurofisiologi (TTX, TEA, 4-AP, Cd²⁺, ZD7288, CNQX, D-APV, Zero-Mg²⁺, Bicuculline, High `[K⁺]_o`, Q10 37°C, Rall mismatch, shunting inhibition, STDP flip, Kuramoto critical $K$) lengkap dengan kartu trace Kontrol vs Terperturbasi.
- **Lokasi Target:** `public/assets/diagrams/biophysical-perturbations/pert-*.svg` (`18`) + `public/assets/samples/biophysical-perturbations/pert-*.json` (`18`).
- **Dimana Dipasang Nanti:** [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx), [MolecularPage.tsx](src/modules/m04-molecular/MolecularPage.tsx), [NeurophysiologyPage.tsx](src/modules/m07-neurophysiology/NeurophysiologyPage.tsx).

### W7-10 · Irisan Subgraf Knowledge Graph per Predikat Relasi (`11` JSON + `11` SVG = `22` File)
- **Mengapa Dibutuhkan:** Memecah seluruh `3.451` edge `knowledge-graph.json` berdasarkan setiap tipe relasi semantik (`ANATOMICAL_CONNECTION, CONTAINS, DOCUMENTED_BY, EVALUATED_BY_EXPERIMENT, FUNCTIONALLY_ASSOCIATED_WITH`, dll.) agar [KnowledgePage.tsx](src/modules/m12-knowledge-library/KnowledgePage.tsx) dapat memfilter lapisan relasi graf seketika dan menampilkan peta alir antar-domain.
- **Lokasi Target:** `public/assets/graphs/relations/rel-*.{json,svg}` (`22` file).
- **Dimana Dipasang Nanti:** [KnowledgePage.tsx](src/modules/m12-knowledge-library/KnowledgePage.tsx), [KNOWLEDGE_GRAPH_SPECIFICATION.md](docs/10-knowledge-architecture/KNOWLEDGE_GRAPH_SPECIFICATION.md).

### W7-11 · Blueprint Wireframe 3-Tier `17` Kelas Entitas UCES (`17` SVG + `17` Kontrak JSON = `34` File)
- **Mengapa Dibutuhkan:** Menjabarkan tata letak visual & aturan adaptasi sentuh 3-tier (*Hover → Click Inspector → Detail Page*) dari seluruh `17` baris `uiEntityCoverageMatrix` di `explanation-coverage.json` menjadi blueprint SVG & kontrak binding JSON.
- **Lokasi Target:** `public/assets/diagrams/uces-blueprints/uces-*.svg` (`17`) + `public/assets/config/uces-contracts/uces-*.contract.json` (`17`).
- **Dimana Dipasang Nanti:** [UCESInspectorDrawer.tsx](src/components/uces/UCESInspectorDrawer.tsx), [UCESTooltipPortal.tsx](src/components/uces/UCESTooltipPortal.tsx), [explain.ts](src/components/uces/explain.ts).

### W7-12 · Peta Lingkungan Equirectangular Studio 3D (`12` `1024×512` PNG) & Sprite Partikel Ion/Vesikel (`12` `256×256` RGBA PNG) (`24` File)
- **Mengapa Dibutuhkan:** Mengganti pencahayaan studio dasar dengan 12 peta refleksi equirectangular bertema ilmiah (observatorium, mikroskop konfokal, cryo-EM, SEM, softbox putih publikasi, rim WCAG) serta 12 sprite partikel RGBA jernih (`Na+`, `K+`, `Ca2+`, `Cl-`, `Mg2+`, vesikel neurotransmiter, foton 473 nm, ATP) untuk `THREE.PointsMaterial` / `InstancedMesh`.
- **Lokasi Target:** `public/assets/textures/env-maps/env-*.png` (`12`) + `public/assets/textures/particle-sprites/sprite-*.png` (`12`).
- **Dimana Dipasang Nanti:** [StudioViewport.tsx](src/studios/common/StudioViewport.tsx), [StudioCSynaptic.tsx](src/studios/StudioCSynaptic.tsx), [StudioDNetwork.tsx](src/studios/StudioDNetwork.tsx).

### W7-13 · `12` Mikro-Widget Kalkulator Neurosains HTML5 Mandiri (`12` `.html`)
- **Mengapa Dibutuhkan:** Kalkulator interaktif mandiri tanpa dependensi eksternal (Nernst/GHK, gerbang HH, panjang kabel $\lambda$, blok Mg²⁺ NMDA, jendela STDP, PPR Tsodyks–Markram, lingkaran fase Kuramoto, aliasing Nyquist, wavelet Morlet, pencocok cabang Rall $d^1.5$, konverter RAS+/LPS+/Three.js, penggaris 9 skala L1–L9) yang dapat disematkan langsung di LMS, dokumentasi, atau dibuka offline di browser.
- **Lokasi Target:** `public/assets/embeds/widgets/widget-*.html` (`12` file).
- **Dimana Dipasang Nanti:** [ResearchPage.tsx](src/modules/m12-knowledge-library/ResearchPage.tsx) (*Embeddable Classroom Calculators*), LMS `<iframe>`, paket praktikum offline.

### W7-14 · Indeks Sinonim Pencarian, Reverse Lookup, Sitemap XML & Master Manifest (`10` File)
- **Mengapa Dibutuhkan:** Meningkatkan kecerdasan [CommandSearchModal.tsx](src/components/shell/CommandSearchModal.tsx) dan [routeResolver.ts](src/data/routeResolver.ts) dengan kamus sinonim dwibahasa EN/ID, reverse lookup nama Latin TNA (`127`), simbol gen (`SCN1A`, `GRIN1`, `PVALB`), simbol persamaan (`EQ-*`), indeks penulis/tahun (`82 REF-*`), pemetaan DK68↔RSN, `sitemap-cortexia.xml`, serta manifest induk seluruh 7 gelombang aset!
- **Lokasi Target:** `public/assets/search-indexes/` (`9` JSON + `1` XML).
- **Dimana Dipasang Nanti:** [CommandSearchModal.tsx](src/components/shell/CommandSearchModal.tsx), [routeResolver.ts](src/data/routeResolver.ts), [postbuild.mjs](scripts/postbuild.mjs).

### W7-15 · Spesies Organisme Model Komparatif (`10` 3D `.glb` + `10` Kartu Alometri `.svg` = `20` File)
- **Mengapa Dibutuhkan:** Menjelaskan secara visual dan 3D sepuluh organisme model fondasi neurosains di balik persamaan CORTEXIA — dari *C. elegans* (`302` neuron) dan akson raksasa cumi-cumi *Loligo* (`MODEL-001`) hingga *Aplysia*, *Drosophila*, zebrafish, tikus, kucing, makaka, dan otak manusia (`86` miliar neuron).
- **Lokasi Target:** `public/assets/models/comparative-species/species-*.glb` (`10`) + `public/assets/cards/comparative-species/species-*.svg` (`10`).
- **Dimana Dipasang Nanti:** [ObservatoryPage.tsx](src/modules/m01-observatory/ObservatoryPage.tsx), [NeuroanatomyPage.tsx](src/modules/m02-neuroanatomy/NeuroanatomyPage.tsx), [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx).

### W7-16 · Triplet Konformasi 3D Gerbang Kanal & Reseptor (`6 × 3 = 18` `.glb`)
- **Mengapa Dibutuhkan:** Menyediakan tiga geometri konformasi terpisah (`Closed / Resting`, `Open / Conducting`, `Inactivated / Desensitized`) untuk `6` protein kunci (`NaV1.6`, `KV1.1`, `CaV2.1`, `AMPAR`, `NMDAR`, `GABA_A`) agar Studio C bisa menganimasikan atau mengalihkan keadaan pori kanal secara akurat.
- **Lokasi Target:** `public/assets/models/studio-c/conformations/conf-*.glb` (`18` GLB).
- **Dimana Dipasang Nanti:** [StudioCSynaptic.tsx](src/studios/StudioCSynaptic.tsx), [MolecularPage.tsx](src/modules/m04-molecular/MolecularPage.tsx).

### W7-17 · Baseline Regresi CI Benchmark (`10` JSON) & Histogram Telemetri P50/P95/P99 (`10` SVG) (`20` File)
- **Mengapa Dibutuhkan:** Melengkapi [run-benchmarks.mjs](scripts/run-benchmarks.mjs) dan `BM-001`..`BM-010` dengan file baseline JSON ambang regresi otomatis serta grafik distribusi latensi P50/P95/P99 (Desktop vs Mobile).
- **Lokasi Target:** `public/assets/samples/benchmark-baselines/bm-*.baseline.json` (`10`) + `public/assets/diagrams/benchmark-telemetry/tel-bm-*.svg` (`10`).
- **Dimana Dipasang Nanti:** [run-benchmarks.mjs](scripts/run-benchmarks.mjs), [PERFORMANCE_BENCHMARKS.md](docs/14-quality-and-validation/PERFORMANCE_BENCHMARKS.md), [ResearchPage.tsx](src/modules/m12-knowledge-library/ResearchPage.tsx).

### W7-18 · `28` Figur Jurnal Siap Publikasi Latar Putih Multi-Panel (`28` PNG `800×420`)
- **Mengapa Dibutuhkan:** Menyediakan figur raster latar putih bergaya publikasi akademik (Panel A jejak waktu + Panel B kurva respons/fase, tipografi bersih ramah cetak tinta) untuk seluruh `28` `MODEL-001`–`028` agar langsung siap tempel ke Word, Google Docs, LaTeX, dan template poster `W6-18`.
- **Lokasi Target:** `public/assets/figures/pub-light-models/fig-light-model-001.png` .. `028.png` (`28` PNG `800×420`).
- **Dimana Dipasang Nanti:** [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx) (*Download Publication Light Figure*), [ResearchPage.tsx](src/modules/m12-knowledge-library/ResearchPage.tsx).

### W7-19 · `16` Skrip Koreografi Tur Panduan Interaktif (`12` Modul + `4` Studio 3D, JSON)
- **Mengapa Dibutuhkan:** Melengkapi ilustrasi onboarding Wave 1–3 dengan definisi langkah tur interaktif deklaratif (`targetSelector`, `route`, `titleEn`, `titleId`, `bodyEn`, `bodyId`, `ucesEntityId`) untuk seluruh 12 modul dan 4 studio 3D.
- **Lokasi Target:** `public/assets/onboarding/tours/tour-script-{mod-01..12,studio-a..d}.json` (`16` JSON).
- **Dimana Dipasang Nanti:** [AppShell.tsx](src/components/shell/AppShell.tsx), [ObservatoryPage.tsx](src/modules/m01-observatory/ObservatoryPage.tsx), [learningPath.ts](src/data/learningPath.ts).

### W7-20 · `28` Kartu Pembuktian & Derivasi Matematis Langkah-demi-Langkah (`28` SVG)
- **Mengapa Dibutuhkan:** Menjembatani gap antara rumus jadi (`EQ-001`..`108`) dan pemahaman matematis mahasiswa melalui 28 kartu derivasi visual langkah-demi-langkah (Nernst dari Boltzmann, GHK, Rall $d^1.5$, LIF analitik, Wilson–Cowan Jacobian, Kuramoto mean-field, Oja PCA, Bellman TD-RPE, Nyquist, Morlet, Rush–Larsen, dll.).
- **Lokasi Target:** `public/assets/diagrams/derivations/deriv-01-*.svg` .. `deriv-28-*.svg` (`28` SVG).
- **Dimana Dipasang Nanti:** [KnowledgePage.tsx](src/modules/m12-knowledge-library/KnowledgePage.tsx), [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx), [MATHEMATICAL_CONVENTIONS.md](docs/06-computational-models/MATHEMATICAL_CONVENTIONS.md).

---

## 4. Matriks Cepat Pemasangan per Modul & Komponen CORTEXIA

| Target Modul / Komponen Kode Sumber | Kategori Wave 7 Terkait | Fungsi Pemasangan |
|---|---|---|
| [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx) + [TraceCanvasPlot.tsx](src/components/charts/TraceCanvasPlot.tsx) | `W7-01`, `W7-04`, `W7-09`, `W7-18`, `W7-20` | Golden CSV `106` preset, WebAudio live DSP, `18` perturbasi biofisika, `28` figur jurnal putih, `28` derivasi |
| [StudioABrain.tsx](src/studios/StudioABrain.tsx) + [NeuroanatomyPage.tsx](src/modules/m02-neuroanatomy/NeuroanatomyPage.tsx) | `W7-06`, `W7-07`, `W7-08`, `W7-15` | Proyeksi korteks 4-view (`24`), vaskularisasi 3D/2D (`18`), morfogenesis E18→dewasa (`20`), spesies model (`20`) |
| [StudioCSynaptic.tsx](src/studios/StudioCSynaptic.tsx) + [MolecularPage.tsx](src/modules/m04-molecular/MolecularPage.tsx) | `W7-04`, `W7-09`, `W7-12`, `W7-16` | Triplet konformasi 3-state (`18` GLB), sprite partikel ion RGBA (`12`), blokade kanal (`18`) |
| [StudioDNetwork.tsx](src/studios/StudioDNetwork.tsx) + [ConnectomicsPage.tsx](src/modules/m06-connectomics/ConnectomicsPage.tsx) | `W7-05`, `W7-06`, `W7-12` | `16` matriks konektom/null models + preview PNG, proyeksi RSN 4-view |
| [StudioViewport.tsx](src/studios/common/StudioViewport.tsx) | `W7-03`, `W7-12`, `W7-19` | Ekspor OBJ/MTL/PLY (`48`), 12 peta lingkungan equirectangular `1024×512`, skrip tur 4 studio |
| [AnalyticsPage.tsx](src/modules/m11-analytics/AnalyticsPage.tsx) + [graph.ts](src/kernels/analytics/graph.ts) | `W7-05`, `W7-13` | Null models konektom, kalkulator Nyquist & Morlet HTML5 |
| [KnowledgePage.tsx](src/modules/m12-knowledge-library/KnowledgePage.tsx) + [UCESInspectorDrawer.tsx](src/components/uces/UCESInspectorDrawer.tsx) | `W7-02`, `W7-10`, `W7-11`, `W7-20` | Subgraf relasi KG (`22`), blueprint `17` kelas UCES (`34`), garis waktu sitasi, `28` derivasi |
| [CommandSearchModal.tsx](src/components/shell/CommandSearchModal.tsx) + [routeResolver.ts](src/data/routeResolver.ts) | `W7-14` | Sinonim EN/ID, reverse lookup TNA/gen/simbol/penulis, sitemap & master manifest |
| [ResearchPage.tsx](src/modules/m12-knowledge-library/ResearchPage.tsx) + [run-benchmarks.mjs](scripts/run-benchmarks.mjs) | `W7-02`, `W7-03`, `W7-13`, `W7-17`, `W7-18` | `82` CSL-JSON, ekspor OBJ/PLY, `12` widget HTML5, baseline CI benchmark & figur jurnal |
| [AppShell.tsx](src/components/shell/AppShell.tsx) + [ObservatoryPage.tsx](src/modules/m01-observatory/ObservatoryPage.tsx) | `W7-15`, `W7-19` | Spesies organisme model & 16 skrip tur panduan interaktif EN/ID |

---

## 5. Daftar Checklist QA Wajib Saat Produksi Wave 7

- [x] **Zero Collision Check:** Seluruh `624` file Wave 7 tidak menimpa 1 pun dari `4.918` file Wave 1–6 (gabungan tepat **`5.542` file**, `87,69 MB` di `public/assets/`).
- [x] **3D Geometry & Multi-Format Interop Check:** Seluruh `42` `.glb` baru (`6` vaskular + `8` perkembangan + `10` spesies + `18` konformasi) lolos parse nyata `THREE.GLTFLoader` (`49` mesh, `26.972` tris); seluruh `16` `.obj` + `16` `.mtl` + `16` `.ply` lulus uji header & indeks wajah/vertex.
- [x] **Vector, Raster, Audio & HTML Widget Check:** Seluruh `143` SVG baru & `sitemap-cortexia.xml` valid XML (`viewBox`, bebas `<script>` pada SVG); seluruh `68` PNG lulus `Pillow.verify()` pada dimensi presisi (`256×256`, `800×420`, `1024×512`); seluruh `12` PCM `.wav` lulus verifikasi `44.1 kHz`; seluruh `12` widget `.html` valid HTML5 tanpa tautan CDN eksternal.
- [x] **Structured Data & CSV Check:** Seluruh `176` JSON (`.csl.json`, `.wavetable.json`, `.contract.json`, `.baseline.json`, dll.) valid JSON; seluruh `122` CSV (`106` trace preset + `16` matriks konektom) seragam kolom & bebas NaN.
- [x] **Zero Source Code Drift:** Terverifikasi `git status --short`: `0` perubahan pada seluruh file tracked (`src/`, `index.html`, `registries/`, `public/data/`, `scripts/`, `docs/`, `reports/` tetap 100% utuh).

---

## 6. Lampiran Referensi Lengkap Path & Entitas Wave 7 (`624` File)

### Lampiran A — `16` Rakitan Interop 3D (`W7-03`), `16` Matriks Konektom (`W7-05`) & `12` Widget HTML5 (`W7-13`)

- **`W7-03` (`48` file — `exports/3d-interop/{obj,ply}/`):** `whole-brain-pial`, `whole-brain-glass`, `corpus-callosum-dti`, `subcortical-basal-ganglia`, `hippocampal-formation`, `cerebellum-arbor`, `brainstem-cranial`, `ventricular-system`, `l5-pyramidal-neuron`, `pv-basket-interneuron`, `purkinje-neuron`, `astrocyte-tripartite`, `chemical-synapse-cleft`, `nmda-receptor-pore`, `dk68-connectome-sphere`, `dmn-resting-network`
- **`W7-05` (`32` file — CSV + PNG `256×256`):** `mat-dk68-sc-tract-length-mm`, `mat-dk68-sc-delay-ms`, `mat-dk68-effective-granger`, `mat-dk68-transfer-entropy`, `mat-dk68-plv-delta-2hz`, `mat-dk68-plv-theta-6hz`, `mat-dk68-plv-beta-20hz`, `mat-dk68-wpli-alpha-10hz`, `mat-dk68-aec-envelope-beta`, `mat-dk68-communicability`, `mat-dk68-shortest-path-dist`, `mat-null-erdos-renyi-68`, `mat-null-watts-strogatz-68`, `mat-null-barabasi-albert-68`, `mat-null-modular-sbm-68`, `mat-null-maslov-sneppen-68`
- **`W7-13` (`12` file — `embeds/widgets/`):** `widget-nernst-ghk-calculator.html`, `widget-hh-gating-curves.html`, `widget-cable-lambda-tau.html`, `widget-nmda-mg-unblock.html`, `widget-stdp-window-explorer.html`, `widget-tsodyks-markram-ppr.html`, `widget-kuramoto-phase-circle.html`, `widget-nyquist-aliasing-demo.html`, `widget-morlet-wavelet-tuner.html`, `widget-rall-32-branch-check.html`, `widget-mni-ras-lps-converter.html`, `widget-scale-ruler-l1-l9.html`

### Lampiran B — `18` Perturbasi Biofisika (`W7-09`), `10` Spesies Komparatif (`W7-15`) & `18` Konformasi 3-State (`W7-16`)

| # | Perturbasi Biofisika (`W7-09`: SVG + JSON) | Model | Deskripsi |
|---:|---|---|---|
| 1 | `pert-01-ttx-nav-block` | `MODEL-001` | TTX Block of Voltage-Gated Na+ Channels (g_Na × 0.05) |
| 2 | `pert-02-tea-kv-block` | `MODEL-001` | TEA Block of Delayed-Rectifier K+ Channels (g_K × 0.15) |
| 3 | `pert-03-4ap-ka-block` | `MODEL-003` | 4-AP Block of Transient A-Type K+ Current (g_A × 0.10) |
| 4 | `pert-04-cd-cav-block` | `MODEL-002` | Cd2+ Block of Voltage-Gated Ca2+ Channels (g_Ca × 0.15) |
| 5 | `pert-05-zd7288-hcn-block` | `MODEL-008` | ZD7288 Block of Hyperpolarization-Activated I_h Sag |
| 6 | `pert-06-cnqx-ampar-block` | `MODEL-013` | CNQX Antagonism of Fast AMPA Synaptic Conductance |
| 7 | `pert-07-apv-nmdar-block` | `MODEL-014` | D-APV Block of Slow Voltage-Dependent NMDA Current |
| 8 | `pert-08-zero-mg-nmdar` | `MODEL-014` | Zero Extracellular [Mg2+]_o Relieving NMDA Pore Block |
| 9 | `pert-09-bicuculline-gabaa` | `MODEL-021` | Bicuculline GABA_A Disinhibition Shifting E/I Ratio g |
| 10 | `pert-10-baclofen-gabab` | `MODEL-017` | GABA_B Slow Hyperpolarizing Modulatory Dampening |
| 11 | `pert-11-high-ext-k-nernst` | `MODEL-001` | Elevated Extracellular [K+]_o Depolarizing E_K (+18 mV) |
| 12 | `pert-12-low-ext-na-nernst` | `MODEL-001` | Reduced Extracellular [Na+]_o Lowering AP Overshoot |
| 13 | `pert-13-q10-temp-37c` | `MODEL-001` | Q10 Temperature Elevation (6.3°C → 37°C Narrowing AP) |
| 14 | `pert-14-rall-impedance-mismatch` | `MODEL-010` | Dendritic Branch Diameter Mismatch (Attenuation vs Rall 3/2) |
| 15 | `pert-15-shunting-inhibition` | `MODEL-006` | High-Conductance Divisive Shunting Inhibition (g_I × 4) |
| 16 | `pert-16-high-ca-stp-depression` | `MODEL-016` | High [Ca2+]_o Release Prob U Shifting Facilitation → Depression |
| 17 | `pert-17-stdp-timing-reversal` | `MODEL-024` | STDP Pairing Flip (Δt = +10 ms LTP vs −10 ms LTD) |
| 18 | `pert-18-kuramoto-critical-k` | `MODEL-027` | Kuramoto Coupling Transition (Sub-critical K → Super-critical K) |

#### B.2 — `10` Spesies Model Komparatif (`W7-15`: `.glb` + `.svg`) & `6` Triplet Konformasi (`W7-16`)

| # | Spesies Model | Skala Neuron | Relevansi di CORTEXIA |
|---:|---|---|---|
| 1 | **Caenorhabditis elegans** (`species-caenorhabditis-elegans`) | `302 neurons` | Complete synaptic connectome & genetic circuit motifs |
| 2 | **Drosophila melanogaster** (`species-drosophila-melanogaster`) | `~140,000 neurons` | Whole-brain connectome, ring attractor navigation & olfaction |
| 3 | **Loligo pealeii (Squid Giant Axon)** (`species-loligo-squid-giant-axon`) | `500 µm axon` | Canonical MODEL-001 Hodgkin–Huxley (1952) voltage-clamp foundation |
| 4 | **Aplysia californica** (`species-aplysia-californica`) | `~20,000 neurons` | Identifiable giant neurons for cAMP/PKA synaptic plasticity (Kandel) |
| 5 | **Danio rerio (Larval Zebrafish)** (`species-danio-rerio-zebrafish`) | `~100,000 neurons` | Transparent whole-brain two-photon Ca2+ population imaging |
| 6 | **Mus musculus (Mouse)** (`species-mus-musculus-mouse`) | `~70 million neurons` | Lissencephalic cortex, Allen Brain Atlas, cell-type transcriptomics |
| 7 | **Rattus norvegicus (Rat)** (`species-rattus-norvegicus-rat`) | `~200 million neurons` | Hippocampal CA1 place cells, theta precession & sharp-wave ripples |
| 8 | **Felis catus (Cat)** (`species-felis-catus-cat`) | `~760 million neurons` | Hubel–Wiesel V1 simple/complex cells & ocular dominance columns |
| 9 | **Macaca mulatta (Rhesus Macaque)** (`species-macaca-mulatta-macaque`) | `~6.4 billion neurons` | Primate visual streams, DLPFC working memory & 2AFC decision |
| 10 | **Homo sapiens (Human)** (`species-homo-sapiens-human`) | `~86 billion neurons` | Gyrencephalic neocortex, language dual-stream & 68-DK connectome |

- **`W7-16` Triplet Konformasi (`models/studio-c/conformations/`, `18` GLB):** `conf-nav16-{closed,open,inactivated}.glb`, `conf-kv11-{closed,open,inactivated}.glb`, `conf-cav21-{closed,open,inactivated}.glb`, `conf-ampar-{closed,open,desensitized}.glb`, `conf-nmdar-{mg-blocked,unblocked-open,desensitized}.glb`, `conf-gaba-a-{closed,cl-open,desensitized}.glb`

### Lampiran C — `24` Proyeksi Korteks 4-View (`W7-06`), Vaskular (`W7-07`), Perkembangan (`W7-08`), `28` Derivasi (`W7-20`) & Lainnya

- **`W7-06` Proyeksi Korteks (`atlas-2d/cortical-projections/`, `24` SVG):** `proj-thickness-mm.svg`, `proj-myelin-t1t2.svg`, `proj-gradient-g1.svg`, `proj-rsn-dmn.svg`, `proj-rsn-dan.svg`, `proj-rsn-fpn.svg`, `proj-rsn-salience.svg`, `proj-rsn-visual.svg`, `proj-rsn-somatomotor.svg`, `proj-rsn-limbic.svg`, `proj-rich-club-hubs.svg`, `proj-alpha-power-10hz.svg`, `proj-gamma-binding-40hz.svg`, `proj-hub-lesion-delta.svg`, `proj-brodmann-cyto.svg`, `proj-dk68-lobes.svg`, `proj-vascular-aca-mca-pca.svg`, `proj-somatosensory-s1.svg`, `proj-motor-m1.svg`, `proj-language-dualstream.svg`, `proj-visual-two-streams.svg`, `proj-papez-limbic-medial.svg`, `proj-dmn-dan-anticorr.svg`, `proj-blank-4view-template.svg`
- **`W7-07` Vaskular (`6` GLB + `12` SVG):** `vasc-circle-of-willis.glb`, `vasc-aca-territory.glb`, `vasc-mca-territory.glb`, `vasc-pca-territory.glb`, `vasc-vertebrobasilar-system.glb`, `vasc-dural-venous-sinuses.glb` | `vasc-plate-circle-of-willis.svg`, `vasc-plate-axial-territories-low.svg`, `vasc-plate-axial-territories-high.svg`, `vasc-plate-coronal-territories.svg`, `vasc-plate-lateral-mca.svg`, `vasc-plate-medial-aca-pca.svg`, `vasc-plate-watershed-zones.svg`, `vasc-plate-venous-sinuses.svg`, `vasc-plate-spinal-arteries.svg`, `vasc-plate-nvu-hyperemia.svg`, `vasc-plate-balloon-windkessel-hrf.svg`, `vasc-plate-brain-atp-budget.svg`
- **`W7-08` Perkembangan (`8` GLB + `12` SVG):** `dev-01-neural-plate-e18.glb`, `dev-02-neural-tube-e24.glb`, `dev-03-three-vesicles-e28.glb`, `dev-04-five-vesicles-e36.glb`, `dev-05-lissencephalic-gw14.glb`, `dev-06-primary-sulci-gw24.glb`, `dev-07-gyrification-gw34.glb`, `dev-08-mature-neocortex-adult.glb` | `dev-plate-01-neurulation.svg`, `dev-plate-02-neural-crest.svg`, `dev-plate-03-vesicle-fate.svg`, `dev-plate-04-corticogenesis.svg`, `dev-plate-05-axon-guidance.svg`, `dev-plate-06-synaptogenesis.svg`, `dev-plate-07-pruning-curve.svg`, `dev-plate-08-myelination-wave.svg`, `dev-plate-09-adult-neurogenesis.svg`, `dev-plate-10-eeg-maturation.svg`, `dev-plate-11-connectome-maturation.svg`, `dev-plate-12-lifespan-timeline.svg`
- **`W7-10` Predikat Relasi KG (`{n_rel}` JSON + `{n_rel}` SVG):** `ANATOMICAL_CONNECTION` (337 edges), `CONTAINS` (421 edges), `DOCUMENTED_BY` (1068 edges), `EVALUATED_BY_EXPERIMENT` (42 edges), `FUNCTIONALLY_ASSOCIATED_WITH` (295 edges), `GOVERNED_BY_EQUATION` (340 edges), `MODELED_BY` (519 edges), `PARAMETERIZED_BY` (84 edges), `PARTICIPATES_IN` (62 edges), `PART_OF` (126 edges), `VISUALIZED_BY` (157 edges)
- **`W7-12` Env Maps (`12` PNG `1024×512`) & Particle Sprites (`12` PNG `256×256`):** `env-dark-observatory-rim.png`, `env-bright-microscopy-lab.png`, `env-confocal-fluorescence-dark.png`, `env-cryo-em-monochrome.png`, `env-warm-anatomical-atlas.png`, `env-clinical-mri-neutral.png`, `env-synaptic-bioluminescence.png`, `env-connectome-cosmos.png`, `env-surgical-overhead-softbox.png`, `env-print-studio-white.png`, `env-high-contrast-rim-a11y.png`, `env-electron-microscope-sem.png`, `sprite-ion-na-plus.png`, `sprite-ion-k-plus.png`, `sprite-ion-ca-2plus.png`, `sprite-ion-cl-minus.png`, `sprite-ion-mg-2plus.png`, `sprite-vesicle-glutamate.png`, `sprite-vesicle-gaba.png`, `sprite-vesicle-dopamine.png`, `sprite-spike-spark-amber.png`, `sprite-photon-473nm.png`, `sprite-atp-energy-orb.png`, `sprite-node-halo-ring.png`
- **`W7-14` Search Indexes (`10`):** `synonyms-neuroscience-en-id.json`, `tna-latin-to-entity-index.json`, `gene-symbol-to-entity-index.json`, `equation-symbol-to-eq-index.json`, `author-year-to-ref-index.json`, `model-track-and-solver-index.json`, `dk68-rsn-mapping-index.json`, `route-sitemap-all-entities.json`, `sitemap-cortexia.xml`, `asset-ecosystem-master-manifest.json`
- **`W7-20` `28` Kartu Derivasi (`diagrams/derivations/`):** `deriv-01-nernst-boltzmann.svg` (EQ-001), `deriv-02-ghk-voltage.svg` (EQ-002), `deriv-03-hh-membrane-ode.svg` (EQ-011), `deriv-04-hh-gating-kinetics.svg` (EQ-013), `deriv-05-morris-lecar-reduction.svg` (EQ-020), `deriv-06-fhn-slow-fast.svg` (EQ-022), `deriv-07-lif-analytical-fi.svg` (EQ-023), `deriv-08-eif-rheobase-blowup.svg` (EQ-024), `deriv-09-cable-pde-lambda.svg` (EQ-025), `deriv-10-rall-32-power-law.svg` (EQ-026), `deriv-11-biexp-synapse-peak.svg` (EQ-031), `deriv-12-nmda-mg-boltzmann.svg` (EQ-034), `deriv-13-gap-coupling-coeff.svg` (EQ-036), `deriv-14-tm-stp-steady-state.svg` (EQ-038), `deriv-15-wilson-cowan-jacobian.svg` (EQ-041), `deriv-16-jansen-rit-alpha-tf.svg` (EQ-045), `deriv-17-brunel-fokker-planck.svg` (EQ-055), `deriv-18-oja-pca-normalization.svg` (EQ-061), `deriv-19-bcm-sliding-threshold.svg` (EQ-062), `deriv-20-stdp-integral-drift.svg` (EQ-065), `deriv-21-td-rpe-bellman.svg` (EQ-071), `deriv-22-kuramoto-order-param.svg` (EQ-077), `deriv-23-graph-global-efficiency.svg` (EQ-080), `deriv-24-nyquist-aliasing.svg` (EQ-082), `deriv-25-welch-variance-reduction.svg` (EQ-083), `deriv-26-morlet-uncertainty.svg` (EQ-085), `deriv-27-plv-circular-mean.svg` (EQ-086), `deriv-28-rush-larsen-exponential.svg` (EQ-098)
- **Registry 1-to-1 Lainnya:** `W7-01` (`106` `.trace.csv` preset), `W7-02` (`82` `.csl.json` + timeline 1943–2022), `W7-04` (`24` WebAudio DSP), `W7-11` (`34` blueprint/kontrak `17` kelas UCES), `W7-17` (`20` baseline/telemetri `BM-001`–`010`), `W7-18` (`28` figur jurnal light `MODEL-001`–`028`), `W7-19` (`16` tur interaktif `mod-01..12` + `studio-a..d`).

---

*Dokumen ini disusun secara deterministik dari audit kode sumber, 17 registry, Knowledge Graph (`774` node / `3.451` edge across `11` predikat relasi), dan dokumentasi arsitektur CORTEXIA v1.0.0. Total aset ekspansi Wave 7: **624 file baru** (`0` tabrakan terhadap `4.918` file Wave 1–6; gabungan lengkap ekosistem: **5,542 aset**).*
