# CORTEXIA — Katalog Aset Ekspansi Omega Wave 6 & Petunjuk Pemasangan Lengkap

> **Status Dokumen:** ✅ **SELESAI DIPRODUKSI & TERVERIFIKASI QA (`833 / 833` File Wave 6 — `7,32 MB`, `0` Error QA)** — Ekspansi Tahap Keenam (MathML 3.0 Aksesibel, Sensitivitas Parameter 1D, Diagram Bifurkasi 1D, Simulator Julia & NEURON NMODL, SciPy Analytics, Causal Feedback Loops, 3D Sirkuit & Sistem Fungsional, Potongan Neuraxis & Instrumen Neurotek 3D, Profil Marker Sel, Peta Gradien Korteks, Paradigma Kognitif, Fixture QA Importer, Audio Stereo L/R, Template Publikasi, Shader Post-FX GLSL & Manifest WCAG 2.2)  
> **Cakupan Pekerjaan:** **Hanya pembuatan file aset statis di `public/assets/` & panduan pemasangan** — `0` modifikasi pada kode sumber aplikasi (`src/`, `index.html`, `registries/`, `public/data/`, `scripts/`, `docs/`, `reports/` tetap **100% utuh**, `0` perubahan tracked Git).  
> **Relasi terhadap Wave 1–5:** Melengkapi [ASSET_CATALOG_AND_PLACEMENT_GUIDE.md](ASSET_CATALOG_AND_PLACEMENT_GUIDE.md) (**838 file**, selesai), [ASSET_CATALOG_WAVE2_EXPANSION.md](ASSET_CATALOG_WAVE2_EXPANSION.md) (**1.103 file**, selesai), [ASSET_CATALOG_WAVE3_DEEP_EXPANSION.md](ASSET_CATALOG_WAVE3_DEEP_EXPANSION.md) (**764 file**, selesai), [ASSET_CATALOG_WAVE4_ULTRA_EXPANSION.md](ASSET_CATALOG_WAVE4_ULTRA_EXPANSION.md) (**610 file**, selesai), dan [ASSET_CATALOG_WAVE5_HYPER_EXPANSION.md](ASSET_CATALOG_WAVE5_HYPER_EXPANSION.md) (**770 file**, selesai). Seluruh **833 file Wave 6** telah terproduksi & terverifikasi memiliki **0 duplikasi konsep** dan **0 tabrakan path** terhadap **4.085 file** Wave 1–5 (total gabungan ekosistem: **4.918 file**, **79,11 MB** di `public/assets/`).  
> **Target Deploy & Base Path:** GitHub Pages (`https://orls967.github.io/Cortexia/`, base path `/Cortexia/`).  
> **Versi Platform:** CORTEXIA `v1.0.0`

---

## 1. Ringkasan Eksekutif — Dimensi Aset Baru Wave 6 (`833` File) vs Wave 1–5 (`4.085` File)

Setelah **4.085 aset** Wave 1–5 menuntaskan identitas visual, 4-studio 3D, DK68, RSN, traktografi DTI, nukleus subkortikal HD, spina dendritik, STL cetak 3D, `.ipynb`, NeuroML2/SBML/Brian2/Octave, `106` preset `.cortexia.json`, phase-plane, wall chart A3, flashcard Anki, tema WCAG AAA, dan video VP9 — audit tahap keenam mengidentifikasi **20 dimensi baru yang belum pernah tersentuh sama sekali** di sisi aksesibilitas matematika semantik (MathML 3.0 & ClearSpeak), dinamika bifurkasi 1D & sensitivitas lokal parameter, loop umpan balik kausal (`CLD +/−`), jalur 3D sirkuit & sistem fungsional, potongan aksial neuraxis (batang otak–medula spinalis–retina–koklea), instrumen neuroteknologi 3D, ekspresi marker transkriptomik sel, gradien permukaan korteks (`neuromaps`), paradigma kognitif perilaku, fixture uji negatif importer, sonifikasi stereo hemisfer L/R, template publikasi jurnal/poster A0, dan shader post-processing WebGL2:

| # | Kode | Kategori Aset Ekspansi Wave 6 | Jumlah File | Format Utama | Folder Penyimpanan Target (`public/assets/...`) |
|---:|---|---|---:|---|---|
| 1 | **W6-01** | Persamaan Semantik W3C MathML 3.0 (`108` `.mml`) + AST Analisis Dimensi Simbolik (`108` `.sym.json`) | **216** | `.mml`, `.sym.json` | `exports/mathml/`, `equations/symbolic/` |
| 2 | **W6-02** | Kurva Sensitivitas Lokal 1D (`∂output/∂param`) untuk Seluruh `84` `PARAM-001`–`084` | **84** | `.svg` | `diagrams/param-sensitivity/` |
| 3 | **W6-03** | Diagram Kontinuasi Bifurkasi 1D (`SN / HB / HC`) untuk Seluruh `28` `MODEL-001`–`028` | **28** | `.svg` | `diagrams/bifurcations/` |
| 4 | **W6-04** | Ekspor Simulator Tambahan: `28` Julia `DifferentialEquations.jl` (`.jl`) + `28` NEURON `NMODL` (`.mod`) | **56** | `.jl`, `.mod` | `exports/simulators/{julia,nmodl}/` |
| 5 | **W6-05** | Diagram Pipeline & Respon Filter/Kernel (`26` `.svg`) + Skrip Verifikasi SciPy (`26` `.py`) `ANALYTIC-001`–`026` | **52** | `.svg`, `.py` | `diagrams/analytics-pipelines/`, `exports/analytics-python/` |
| 6 | **W6-06** | Diagram Loop Umpan Balik Kausal (*Causal Loop Diagrams +/−*) untuk Seluruh `52` `MECH-001`–`052` | **52** | `.svg` | `diagrams/causal-loops/` |
| 7 | **W6-07** | Jalur Sirkuit 3D Stereotaksik (`34` `.glb`) + Topologi Graf Bertanda (`34` `.circuit.json`) `CIRC-001`–`034` | **68** | `.glb`, `.circuit.json` | `models/studio-d/circuits-3d/`, `samples/circuits-graph/` |
| 8 | **W6-08** | Perakitan 3D Multi-Regio Sistem Fungsional (`17` `SYS-*` di ruang MNI152) | **17** | `.glb` | `models/studio-a/systems-3d/` |
| 9 | **W6-09** | Potongan Aksial Neuraxis & Organ Sensorik: `16` Slab 3D (`.glb`) + `16` Plat Histologi 2D (`.svg`) | **32** | `.glb`, `.svg` | `models/studio-a/neuraxis-slabs/`, `atlas-2d/neuraxis-sections/` |
| 10 | **W6-10** | Model 3D Instrumen Neuroteknologi & Perekaman (Patch-Clamp, Neuropixels, Utah, ECoG, TMS, OPM-MEG, dll.) | **16** | `.glb` | `models/neurotech/` |
| 11 | **W6-11** | Kartu Profil Marker Transkriptomik/IHC `30` `CELL-*` (`.svg`) + Matriks Ekspresi `30×24` (`.json` + `.csv`) | **32** | `.svg`, `.json`, `.csv` | `cards/cell-markers/`, `samples/cell-markers/` |
| 12 | **W6-12** | Peta Gradien Permukaan Korteks (`12` PNG `512×512`) + Tekstur Micro-Detail Bump & Decal (`12` PNG) | **24** | `.png` | `textures/cortical-maps/`, `textures/micro-detail/` |
| 13 | **W6-13** | Pohon Taksonomi TNA Latin–Inggris `16` Divisi Anatomi (`.svg`) + Tabel Master MNI152 `127` `ANAT-*` (`.csv` + `.json`) | **18** | `.svg`, `.csv`, `.json` | `diagrams/anatomy-trees/`, `exports/anatomy/` |
| 14 | **W6-14** | Paradigma Tugas Eksperimen Kognitif (`11` `.svg`) + Dataset Jadwal Trial & RT (`11` `.json`) `COG-*` | **22** | `.svg`, `.json` | `diagrams/cognitive-paradigms/`, `samples/cognitive-tasks/` |
| 15 | **W6-15** | Suite Fixture QA Importer (`8` CSV Edge-Case + `8` JSON Valid + `8` Fixture Uji Negatif ErrorBoundary) | **24** | `.csv`, `.json`, `.swc`, `.cortexia.json` | `samples/importer-fixtures/` |
| 16 | **W6-16** | Paket Soal Praktikum Kuantitatif & Pembahasan Bertingkat (`6` Track × `3` Level: S1/S2/Riset) | **18** | `.json` | `curriculum/problem-sets/` |
| 17 | **W6-17** | Audio Neuro-Sonifikasi **Stereo L/R Hemisfer** (`12` stereo `.ogg` Opus + `12` stereo `.mp3` LAME) | **24** | `.ogg`, `.mp3` | `audio/spatial-sonification/` |
| 18 | **W6-18** | Template Publikasi Akademik: `6` Poster A0/SfN, `6` Artboard Jurnal, `4` Slide Kuliah & `4` Laporan Lab | **20** | `.svg`, `.tex`, `.md`, `.html`, `.css`, `.qmd`, `.Rmd` | `templates/publication/` |
| 19 | **W6-19** | Shader WebGL2/GLSL Post-Processing, SSAO Sulkus, Daltonisasi GPU & Grid Stereotaksik | **16** | `.frag.glsl`, `.vert.glsl` | `shaders/postfx/` |
| 20 | **W6-20** | Manifest Aksesibilitas WCAG 2.2 AAA Screen-Reader Long-Description & Spoken-Math (`ClearSpeak`) | **14** | `.json` | `accessibility/` |
| — | **TOTAL WAVE 6** | **20 Kategori Aset Baru (0 duplikasi dengan Wave 1–5)** | **833** | **Multi-format** | **`public/assets/` (subfolder baru Wave 6)** |
| — | **TOTAL W1–W6** | **W1 (`838`) + W2 (`1.103`) + W3 (`764`) + W4 (`610`) + W5 (`770`) + W6 (`833`)** | **4.918** | **Ekosistem Omega** | **`public/assets/`** |

---

## 2. Struktur Direktori Ekspansi Wave 6 (`public/assets/`)

Seluruh subfolder Wave 6 berikut **100% baru** sehingga tidak menimpa satu pun dari `4.085` file Wave 1–5:

```text
public/assets/
├── accessibility/                      # W6-20:  14 JSON deskripsi panjang WCAG 2.2 & ClearSpeak 108 EQ
├── atlas-2d/
│   └── neuraxis-sections/              # W6-09b: 16 SVG plat histologi potongan aksial neuraxis & sensorik
├── audio/
│   └── spatial-sonification/           # W6-17:  24 audio STEREO L/R (12 .ogg Opus + 12 .mp3 LAME)
├── cards/
│   └── cell-markers/                   # W6-11a: 30 SVG profil marker transkriptomik/IHC CELL-*
├── curriculum/
│   └── problem-sets/                   # W6-16:  18 JSON paket soal praktikum bertingkat (6 track × 3 tier)
├── diagrams/
│   ├── analytics-pipelines/            # W6-05a: 26 SVG diagram alir sinyal & respon filter ANALYTIC-001..026
│   ├── anatomy-trees/                  # W6-13a: 16 SVG pohon taksonomi TNA Latin-Inggris 16 divisi ANAT
│   ├── bifurcations/                   # W6-03:  28 SVG diagram kontinuasi bifurkasi 1D MODEL-001..028
│   ├── causal-loops/                   # W6-06:  52 SVG Causal Loop Diagrams (+/-) MECH-001..052
│   ├── cognitive-paradigms/            # W6-14a: 11 SVG skema paradigma tugas eksperimen COG-*
│   └── param-sensitivity/              # W6-02:  84 SVG kurva sensitivitas lokal 1D PARAM-001..084
├── equations/
│   └── symbolic/                       # W6-01b: 108 JSON AST simbolik & validasi dimensi EQ-001..108
├── exports/
│   ├── analytics-python/               # W6-05b: 26 skrip Python SciPy cross-validation ANALYTIC-001..026
│   ├── anatomy/                        # W6-13b: 2 tabel master 127 ANAT-* TNA/MNI152 (.csv + .json)
│   ├── mathml/                         # W6-01a: 108 W3C MathML 3.0 XML aksesibel (.mml) EQ-001..108
│   └── simulators/
│       ├── julia/                      # W6-04a: 28 skrip Julia DifferentialEquations.jl (.jl)
│       └── nmodl/                      # W6-04b: 28 mekanisme NEURON NMODL (.mod)
├── models/
│   ├── neurotech/                      # W6-10:  16 GLB instrumen neuroteknologi & perekaman 3D
│   ├── studio-a/
│   │   ├── neuraxis-slabs/             # W6-09a: 16 GLB potongan aksial 3D batang otak/medula/organ sensorik
│   │   └── systems-3d/                 # W6-08:  17 GLB perakitan multi-regio 3D sistem fungsional SYS-*
│   └── studio-d/
│       └── circuits-3d/                # W6-07a: 34 GLB jalur busur 3D sirkuit stereotaksik CIRC-001..034
├── samples/
│   ├── cell-markers/                   # W6-11b: 2 matriks ekspresi gen-marker 30×24 (.json + .csv)
│   ├── circuits-graph/                 # W6-07b: 34 JSON topologi graf bertanda (+/-) CIRC-001..034
│   ├── cognitive-tasks/                # W6-14b: 11 JSON jadwal trial & benchmark RT/akurasi COG-*
│   └── importer-fixtures/              # W6-15:  24 file fixture uji valid & uji negatif ErrorBoundary
├── shaders/
│   └── postfx/                         # W6-19:  16 GLSL post-processing, SSAO, daltonisasi & grid MNI
├── templates/
│   └── publication/                    # W6-18:  20 template poster A0, artboard jurnal, slide & laporan lab
└── textures/
    ├── cortical-maps/                  # W6-12a: 12 PNG 512×512 peta gradien permukaan korteks
    └── micro-detail/                   # W6-12b: 12 PNG 512×512 peta bump & decal mikro-detail 3D
```

---

## 3. Rincian Lengkap 20 Kategori Aset Wave 6 & Petunjuk Pemasangan di Kode Sumber

> **Konvensi Path GitHub Pages:** Saat pemasangan di komponen React/Three.js, seluruh path aset wajib menggunakan `${import.meta.env.BASE_URL}assets/...` agar tetap kompatibel di lokal maupun `/Cortexia/` pada GitHub Pages.

### W6-01 · Persamaan Semantik W3C MathML 3.0 (`108` `.mml`) & AST Dimensi Simbolik (`108` `.sym.json`) (`216` File)
- **Mengapa Dibutuhkan:** Komponen [MathFormula.tsx](src/components/ui/MathFormula.tsx) merender LaTeX secara visual, namun pembaca layar (*screen readers* NVDA/JAWS/VoiceOver) dan standar WCAG 2.2 AAA ([ACCESSIBILITY.md](docs/13-ui-ux/ACCESSIBILITY.md)) membutuhkan **MathML 3.0 semantik** agar pengguna tunanetra dapat menavigasi pecahan, turunan, dan subskrip simbol demi simbol. Companion `.sym.json` menyimpan AST simbolik, verifikasi keseimbangan unit dimensi (`lhsUnit == rhsUnit`), dan metadata variabel.
- **Lokasi Target:** `public/assets/exports/mathml/eq-001.mml`..`108.mml` + `public/assets/equations/symbolic/eq-001.sym.json`..`108.sym.json`.
- **Dimana Dipasang Nanti:** [MathFormula.tsx](src/components/ui/MathFormula.tsx) (injeksi MathML tersembunyi/native untuk screen reader + tombol *"Copy MathML"*), [KnowledgePage.tsx](src/modules/m12-knowledge-library/KnowledgePage.tsx) (tab *"Dimensional Analysis"*).

### W6-02 · Kurva Sensitivitas Lokal 1D Parameter (`84` SVG)
- **Mengapa Dibutuhkan:** Registry `parameters.json` menetapkan rentang fisiologis `[minValue, defaultValue, maxValue]` untuk semua `84` parameter (`PARAM-001`..`084`). Diagram sensitivitas lokal 1D menunjukkan secara instan kurva respons luaran model saat parameter digeser dari `min` → `default` → `max` lengkap dengan tanda gradien lokal (`∂y/∂p`) dan batas aman.
- **Lokasi Target:** `public/assets/diagrams/param-sensitivity/sens-param-001.svg` .. `sens-param-084.svg`.
- **Dimana Dipasang Nanti:** [ScientificParameterControl.tsx](src/components/ui/ScientificParameterControl.tsx) (popover grafik sensitivitas saat hover slider parameter), [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx).

### W6-03 · Diagram Kontinuasi Bifurkasi 1D (`28` SVG)
- **Mengapa Dibutuhkan:** Melengkapi peta sapuan 2D (`W4-08`) dan ruang fase 2D (`W5-17`) dengan **diagram kontinuasi bifurkasi 1D klasik** (cabang titik tetap stabil padat, cabang tidak stabil putus-putus, amplop min/maks *limit cycle*, serta titik bifurkasi *Saddle-Node `SN`*, *Hopf `HB`*, dan *Homoclinic `HC`*) untuk semua `28` model.
- **Lokasi Target:** `public/assets/diagrams/bifurcations/bif-model-001.svg` .. `bif-model-028.svg`.
- **Dimana Dipasang Nanti:** [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx) (tab *"Bifurcation Structure"*), [PhasePlanePlot.tsx](src/components/charts/PhasePlanePlot.tsx), [NEURON_MODELS.md](docs/06-computational-models/NEURON_MODELS.md).

### W6-04 · Ekspor Simulator Tambahan: Julia `DifferentialEquations.jl` (`28` `.jl`) & NEURON `NMODL` (`28` `.mod`) (`56` File)
- **Mengapa Dibutuhkan:** Menyempurnakan matriks interoperabilitas `W5-01` (NeuroML2/SBML/Brian2/Octave) dengan dua ekosistem riset besar yang belum tersedia: **Julia SciML (`DifferentialEquations.jl`)** untuk komputasi numerik performa tinggi dan **Yale NEURON (`NMODL .mod`)** untuk simulasi biofisika multi-kompartemen klasik.
- **Lokasi Target:** `public/assets/exports/simulators/julia/model_001.jl`..`028.jl` + `public/assets/exports/simulators/nmodl/model_001.mod`..`028.mod`.
- **Dimana Dipasang Nanti:** [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx) (*Export Model To -> Julia / NEURON NMODL*), [ResearchPage.tsx](src/modules/m12-knowledge-library/ResearchPage.tsx).

### W6-05 · Diagram Pipeline Analitik (`26` SVG) & Skrip Verifikasi SciPy (`26` `.py`) (`52` File)
- **Mengapa Dibutuhkan:** Memetakan 1-to-1 ke [src/kernels/analytics/index.ts](src/kernels/analytics/index.ts) (`ANALYTIC-001`..`026`): setiap metode analitik dilengkapi diagram visual respon filter/window/wavelet/metrik graf dan skrip Python `numpy`/`scipy` independen untuk cross-check akurasi kernel browser.
- **Lokasi Target:** `public/assets/diagrams/analytics-pipelines/pipe-analytic-001.svg`..`026.svg` + `public/assets/exports/analytics-python/analytic_001.py`..`026.py`.
- **Dimana Dipasang Nanti:** [AnalyticsPage.tsx](src/modules/m11-analytics/AnalyticsPage.tsx) (panel *"Method Pipeline & SciPy Reference"*), [SIGNAL_ANALYTICS.md](docs/08-neural-data-and-analytics/SIGNAL_ANALYTICS.md).

### W6-06 · Causal Loop Diagrams (`+/−`) untuk Seluruh `52` Mekanisme Fisiologis (`52` SVG)
- **Mengapa Dibutuhkan:** Mekanisme fisiologis (`MECH-001`..`052`) digerakkan oleh umpan balik penguatan (*reinforcing* `R / +`) dan penyeimbangan (*balancing* `B / −`), misalnya siklus Hodgkin (`V ↑ → m ↑ → I_Na ↑ → V ↑`) yang direm inaktivasi `h ↓` dan efluks `K+`. Diagram loop kausal bertanda memperjelas regulasi dinamis setiap mekanisme secara intuitif.
- **Lokasi Target:** `public/assets/diagrams/causal-loops/cld-mech-001.svg` .. `cld-mech-052.svg`.
- **Dimana Dipasang Nanti:** [NeurophysiologyPage.tsx](src/modules/m07-neurophysiology/NeurophysiologyPage.tsx), [SynapticPage.tsx](src/modules/m05-synaptic/SynapticPage.tsx), [KnowledgePage.tsx](src/modules/m12-knowledge-library/KnowledgePage.tsx) (`/knowledge/MECH-*`).

### W6-07 · Jalur Sirkuit 3D Stereotaksik (`34` `.glb`) & Graf Bertanda (`34` `.circuit.json`) (`68` File)
- **Mengapa Dibutuhkan:** Mengubah `orderedNodeIds` dan `dominantNeurotransmitters` pada `circuits-and-pathways.json` menjadi **busur 3D stereotaksik nyata di ruang MNI152** berpewarnaan neurotransmiter (Glutamat cyan, GABA rose, Dopamin amber, ACh emerald, Serotonin violet) plus data topologi graf bertanda (`+1/-1/0`, delay konduksi ms) siap muat di Studio D.
- **Lokasi Target:** `public/assets/models/studio-d/circuits-3d/circ-001.glb`..`034.glb` + `public/assets/samples/circuits-graph/circ-001.circuit.json`..`034.circuit.json`.
- **Dimana Dipasang Nanti:** [StudioDNetwork.tsx](src/studios/StudioDNetwork.tsx), [ConnectomicsPage.tsx](src/modules/m06-connectomics/ConnectomicsPage.tsx), [SystemsPage.tsx](src/modules/m09-systems/SystemsPage.tsx).

### W6-08 · Perakitan 3D Multi-Regio Sistem Fungsional (`17` `.glb`)
- **Mengapa Dibutuhkan:** Menampilkan keseluruhan `coreStructureIds` dari setiap sistem fungsional (`SYS-VISUAL`, `SYS-MOTOR`, `SYS-AUDITORY`, `SYS-LIMBIC`, `SYS-NEUROENDOCRINE`, dll.) sebagai satu rakitan mesh 3D stereotaksik terpadu untuk toggle *"Highlight Functional System"* di Studio A.
- **Lokasi Target:** `public/assets/models/studio-a/systems-3d/sys-*.glb` (`17` GLB).
- **Dimana Dipasang Nanti:** [StudioABrain.tsx](src/studios/StudioABrain.tsx), [SystemsPage.tsx](src/modules/m09-systems/SystemsPage.tsx).

### W6-09 · Potongan Aksial Neuraxis & Organ Sensorik: `16` Slab 3D (`.glb`) + `16` Plat Histologi 2D (`.svg`) (`32` File)
- **Mengapa Dibutuhkan:** Menutup celah neuroanatomi klasik dari mesensefalon → pons → medula oblongata → medula spinalis (C6/T6/L4/S2) → serebelum → hipokampus → retina 10-lapis → organ Corti koklea → bulbus olfaktorius → saraf perifer dalam wujud potongan slab 3D dan plat diagram histologi 2D berlabel nukleus & traktus.
- **Lokasi Target:** `public/assets/models/studio-a/neuraxis-slabs/xsec-*.glb` (`16`) + `public/assets/atlas-2d/neuraxis-sections/xsec-*.svg` (`16`).
- **Dimana Dipasang Nanti:** [NeuroanatomyPage.tsx](src/modules/m02-neuroanatomy/NeuroanatomyPage.tsx) (tab *"Brainstem, Spinal & Sensory Sections"*), [StudioABrain.tsx](src/studios/StudioABrain.tsx).

### W6-10 · Model 3D Instrumen Neuroteknologi & Perekaman (`16` `.glb`)
- **Mengapa Dibutuhkan:** Memvisualisasikan modalitas pengukuran neurosains secara 3D (pipet *patch-clamp*, probe *Neuropixels*, *Utah array*, grid *ECoG*, cap *EEG 10–20*, helm *OPM-MEG*, koil *TMS figure-of-8*, *tDCS*, *two-photon*, serat optogenetik, koil *MRI birdcage*, tetrode, *MEA*, *fNIRS*, dan bingkai stereotaksik).
- **Lokasi Target:** `public/assets/models/neurotech/tech-*.glb` (`16` GLB).
- **Dimana Dipasang Nanti:** [StudioABrain.tsx](src/studios/StudioABrain.tsx), [StudioBCellular.tsx](src/studios/StudioBCellular.tsx) (*Recording Modality Overlay*), [NeurophysiologyPage.tsx](src/modules/m07-neurophysiology/NeurophysiologyPage.tsx), [AnalyticsPage.tsx](src/modules/m11-analytics/AnalyticsPage.tsx), `/knowledge/DOM-TECH`.

### W6-11 · Profil Marker Transkriptomik/IHC `30` `CELL-*` (`30` SVG + `2` Matriks `30×24` = `32` File)
- **Mengapa Dibutuhkan:** Menggunakan field `characteristicMarkers`, `primaryNeurotransmitter`, dan `locatedInIds` dari `cellular-entities.json` untuk menyajikan kartu profil ekspresi gen/protein (seperti `CaMKIIα`, `Pvalb`, `Sst`, `Vip`, `GFAP`, `AQP4`, `MBP`, `Iba1`, `TH`, `ChAT`, `Drd1`, `Drd2`) dan matriks ekspresi `30 sel × 24 marker` siap visualisasi heatmap.
- **Lokasi Target:** `public/assets/cards/cell-markers/markers-cell-*.svg` (`30`) + `public/assets/samples/cell-markers/cell-markers-matrix-30x24.{json,csv}` (`2`).
- **Dimana Dipasang Nanti:** [CellularPage.tsx](src/modules/m03-cellular/CellularPage.tsx) (tab *"Molecular Markers & Taxonomy"*), [HeatmapCanvas.tsx](src/components/charts/HeatmapCanvas.tsx).

### W6-12 · Peta Gradien Permukaan Korteks (`12` PNG) & Micro-Detail Bump/Decal (`12` PNG) (`24` File)
- **Mengapa Dibutuhkan:** Memberi Studio A overlay peta permukaan korteks ala *neuromaps / BigBrain* (ketebalan korteks, rasio mielin T1w/T2w, gradien fungsional G1, CMRGlc, CBF, densitas reseptor AMPA/GABA_A/D1/5-HT2A) serta 12 peta relief bump & decal kalibrasi mikro untuk seluruh 4 studio 3D.
- **Lokasi Target:** `public/assets/textures/cortical-maps/map-*.png` (`12` `512×512`) + `public/assets/textures/micro-detail/{bump,decal}-*.png` (`12` `512×512`).
- **Dimana Dipasang Nanti:** [StudioABrain.tsx](src/studios/StudioABrain.tsx) (*Cortical Surface Overlay Selector*), [brainGeometry.ts](src/studios/brain/brainGeometry.ts), [StudioCSynaptic.tsx](src/studios/StudioCSynaptic.tsx).

### W6-13 · Pohon Taksonomi TNA Latin–Inggris `16` Divisi Anatomi (`16` SVG) & Tabel Master MNI152 `127` `ANAT-*` (`2` File) (`18` File)
- **Mengapa Dibutuhkan:** Memvisualisasikan struktur hierarki `parentId` + `tnaLatinName` + `mniCentroidMm` di `anatomical-entities.json` menjadi 16 diagram pohon taksonomi per divisi plus tabel master stereotaksik CSV & JSON untuk pencarian cepat & impor riset.
- **Lokasi Target:** `public/assets/diagrams/anatomy-trees/tree-*.svg` (`16`) + `public/assets/exports/anatomy/cortexia-tna-mni152-master-127.{csv,json}` (`2`).
- **Dimana Dipasang Nanti:** [NeuroanatomyPage.tsx](src/modules/m02-neuroanatomy/NeuroanatomyPage.tsx), [DataTableModal.tsx](src/components/ui/DataTableModal.tsx), [ANATOMICAL_HIERARCHY_AND_ATLAS_PROVENANCE.md](docs/03-neuroanatomy/ANATOMICAL_HIERARCHY_AND_ATLAS_PROVENANCE.md).

### W6-14 · Paradigma Tugas Eksperimen Kognitif (`11` SVG) & Dataset Jadwal Trial (`11` JSON) (`22` File)
- **Mengapa Dibutuhkan:** Melengkapi seluruh `11` entitas `COG-*` pada [CognitivePage.tsx](src/modules/m10-cognitive/CognitivePage.tsx) dengan skema protokol eksperimen kognitif klasik (N-Back, Posner Cueing, Random-Dot Motion 2AFC, Stroop/Flanker/Stop-Signal, Two-Step Bandit, Visual Masking) plus dataset sintetis jadwal trial, RT (ms), dan akurasi untuk analisis langsung di [AnalyticsPage.tsx](src/modules/m11-analytics/AnalyticsPage.tsx).
- **Lokasi Target:** `public/assets/diagrams/cognitive-paradigms/paradigm-cog-*.svg` (`11`) + `public/assets/samples/cognitive-tasks/task-cog-*.json` (`11`).
- **Dimana Dipasang Nanti:** [CognitivePage.tsx](src/modules/m10-cognitive/CognitivePage.tsx), [AnalyticsPage.tsx](src/modules/m11-analytics/AnalyticsPage.tsx).

### W6-15 · Suite Fixture QA Importer & Uji Negatif ErrorBoundary (`24` File)
- **Mengapa Dibutuhkan:** Menyediakan `16` file valid *edge-case* (CSV dengan komentar `#`, timestamp tak beraturan, 32-ch EEG, tensor ERP, matriks berarah) serta **`8` file sengaja cacat (*negative test fixtures*)** (NaN voltage, kolom ragged, SWC siklik, `dt < 0`, matriks non-persegi, SNN melebihi amplop komputasi) untuk memverifikasi ketangguhan `ERR_DATASET_PARSE_INVALID`, `ERR_SCHEMA_VALIDATION`, dan `ERR_ENVELOPE_EXCEEDED` tanpa membuat aplikasi crash.
- **Lokasi Target:** `public/assets/samples/importer-fixtures/` (`24` file).
- **Dimana Dipasang Nanti:** [AnalyticsPage.tsx](src/modules/m11-analytics/AnalyticsPage.tsx) (Data Importer), [ErrorBoundary.tsx](src/components/ui/ErrorBoundary.tsx), [TEST_STRATEGY.md](docs/14-quality-and-validation/TEST_STRATEGY.md).

### W6-16 · Paket Soal Praktikum Kuantitatif & Pembahasan Bertingkat (`18` JSON)
- **Mengapa Dibutuhkan:** Berbeda dari kuis MCQ (`W4-12`) dan flashcard (`W5-08`), paket soal praktikum (*problem sets*) menyajikan tugas hitungan terbuka berjenjang untuk `6` `MODEL_TRACKS` × `3` level (`Undergraduate`, `Graduate`, `Research`), lengkap dengan langkah derivasi matematis, perintah eksperimen di Lab CORTEXIA, kunci numerik, dan jebakan umum.
- **Lokasi Target:** `public/assets/curriculum/problem-sets/pset-track-0X-{undergrad,graduate,research}.json` (`18` JSON).
- **Dimana Dipasang Nanti:** [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx) (*Lab Assignments*), [ResearchPage.tsx](src/modules/m12-knowledge-library/ResearchPage.tsx).

### W6-17 · Audio Neuro-Sonifikasi **Stereo Hemisfer L/R** (`12` `.ogg` + `12` `.mp3` = `24` File)
- **Mengapa Dibutuhkan:** Seluruh audio Wave 1–4 berkanal mono; fenomena lateralisasi otak (koherensi interhemisferik, ERD motorik C3 kiri vs C4 kanan, lokalisasi binaural ITD/ILD MSO/LSO, gelombang berjalan L→R, serta kontras AI kiri vs SI kanan) hanya dapat terdengar jelas dalam **audio stereo 2-kanal sejati** (*headphone-ready*).
- **Lokasi Target:** `public/assets/audio/spatial-sonification/stereo-*.{ogg,mp3}` (`24` file stereo Opus + LAME MP3).
- **Dimana Dipasang Nanti:** [ConnectomicsPage.tsx](src/modules/m06-connectomics/ConnectomicsPage.tsx), [AnalyticsPage.tsx](src/modules/m11-analytics/AnalyticsPage.tsx), [NeurophysiologyPage.tsx](src/modules/m07-neurophysiology/NeurophysiologyPage.tsx).

### W6-18 · Template Publikasi Akademik, Poster A0, Slide Kuliah & Laporan Lab (`20` File)
- **Mengapa Dibutuhkan:** Mempercepat mahasiswa & peneliti mengubah tangkapan layar/ekspor SVG/PNG CORTEXIA menjadi poster konferensi (A0 & 48×36 in SfN/CNS), gambar multi-panel standar jurnal (*Nature*, *eLife/PLOS*, *IEEE*, *NeuroImage*, *JNeurosci*), slide kuliah (Beamer, Marp/Reveal.js, HTML5), dan laporan praktikum (Quarto `.qmd`, RMarkdown `.Rmd`, LaTeX IEEE, Markdown).
- **Lokasi Target:** `public/assets/templates/publication/` (`20` file).
- **Dimana Dipasang Nanti:** [ResearchPage.tsx](src/modules/m12-knowledge-library/ResearchPage.tsx) (*Publication & Teaching Starter Kits*).

### W6-19 · Shader WebGL2/GLSL Post-Processing, SSAO, Daltonisasi GPU & Grid Stereotaksik (`16` `.glsl`)
- **Mengapa Dibutuhkan:** Melengkapi material shader Wave 2 dengan pass *screen-space post-processing* khusus visualisasi ilmiah di [StudioViewport.tsx](src/studios/common/StudioViewport.tsx): FXAA, bloom selektif aktivitas neuron, SSAO sulkus korteks, outline seleksi UCES, Fresnel glass-brain, **simulasi/koreksi buta warna real-time GPU (daltonisasi)**, grid MNI152 tak terbatas, dan *vertex shader* pita streamline DTI.
- **Lokasi Target:** `public/assets/shaders/postfx/*.{frag,vert}.glsl` (`16` file).
- **Dimana Dipasang Nanti:** [StudioViewport.tsx](src/studios/common/StudioViewport.tsx), [3D_ENGINE_SPECIFICATION.md](docs/09-visualization/3D_ENGINE_SPECIFICATION.md).

### W6-20 · Manifest Aksesibilitas WCAG 2.2 AAA Screen-Reader & Spoken-Math (`14` JSON)
- **Mengapa Dibutuhkan:** Menyediakan deskripsi panjang (*long description* non-visual) dan pelafalan matematis standar *ClearSpeak* untuk seluruh `616+` entitas, `108` persamaan, `12` modul, `4` studio 3D, `68` parsel DK, `12` RSN, serta checklist kepatuhan WCAG 2.2 AA/AAA terstruktur.
- **Lokasi Target:** `public/assets/accessibility/a11y-*.json` (`14` JSON).
- **Dimana Dipasang Nanti:** [UCESInspectorDrawer.tsx](src/components/uces/UCESInspectorDrawer.tsx), [AppShell.tsx](src/components/shell/AppShell.tsx), [ACCESSIBILITY.md](docs/13-ui-ux/ACCESSIBILITY.md).

---

## 4. Matriks Cepat Pemasangan per Modul & Komponen CORTEXIA

| Target Modul / Komponen Kode Sumber | Kategori Wave 6 Terkait | Fungsi Pemasangan |
|---|---|---|
| [MathFormula.tsx](src/components/ui/MathFormula.tsx) | `W6-01`, `W6-20` | Injeksi W3C MathML 3.0 & ClearSpeak + analisis dimensi simbolik |
| [ScientificParameterControl.tsx](src/components/ui/ScientificParameterControl.tsx) | `W6-02` | Popover grafik sensitivitas lokal 1D (`84` parameter) |
| [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx) + [PhasePlanePlot.tsx](src/components/charts/PhasePlanePlot.tsx) | `W6-02`, `W6-03`, `W6-04`, `W6-16` | Bifurkasi 1D (`28`), ekspor Julia/NMODL (`56`), problem sets bertingkat (`18`) |
| [StudioABrain.tsx](src/studios/StudioABrain.tsx) + [brainGeometry.ts](src/studios/brain/brainGeometry.ts) | `W6-08`, `W6-09`, `W6-10`, `W6-12` | 17 sistem 3D, 16 slab neuraxis, instrumen neurotek 3D, 12 peta gradien korteks |
| [StudioBCellular.tsx](src/studios/StudioBCellular.tsx) + [CellularPage.tsx](src/modules/m03-cellular/CellularPage.tsx) | `W6-10`, `W6-11`, `W6-12` | Patch-clamp/two-photon 3D, profil marker sel (`30` + matriks `30×24`), micro-bump |
| [StudioDNetwork.tsx](src/studios/StudioDNetwork.tsx) + [ConnectomicsPage.tsx](src/modules/m06-connectomics/ConnectomicsPage.tsx) | `W6-07`, `W6-17` | 34 busur 3D sirkuit stereotaksik + graf bertanda, sonifikasi stereo interhemisfer |
| [StudioViewport.tsx](src/studios/common/StudioViewport.tsx) | `W6-12`, `W6-19` | 16 shader GLSL post-processing (SSAO, bloom, daltonisasi GPU, grid MNI152) |
| [NeuroanatomyPage.tsx](src/modules/m02-neuroanatomy/NeuroanatomyPage.tsx) | `W6-09`, `W6-13` | 16 plat potongan aksial neuraxis, 16 pohon TNA Latin–Inggris, tabel 127 MNI152 |
| [NeurophysiologyPage.tsx](src/modules/m07-neurophysiology/NeurophysiologyPage.tsx) | `W6-06`, `W6-10`, `W6-17` | 52 Causal Loop Diagrams (`MECH-*`), instrumen perekaman, sonifikasi stereo |
| [SystemsPage.tsx](src/modules/m09-systems/SystemsPage.tsx) | `W6-07`, `W6-08` | Perakitan 3D 17 sistem fungsional & 34 jalur sirkuit |
| [CognitivePage.tsx](src/modules/m10-cognitive/CognitivePage.tsx) | `W6-14` | 11 paradigma tugas eksperimen kognitif + dataset RT/trial |
| [AnalyticsPage.tsx](src/modules/m11-analytics/AnalyticsPage.tsx) + [ErrorBoundary.tsx](src/components/ui/ErrorBoundary.tsx) | `W6-05`, `W6-14`, `W6-15`, `W6-17` | 26 pipeline + skrip SciPy, 24 fixture QA importer & uji negatif ErrorBoundary |
| [KnowledgePage.tsx](src/modules/m12-knowledge-library/KnowledgePage.tsx) + [UCESInspectorDrawer.tsx](src/components/uces/UCESInspectorDrawer.tsx) | `W6-01`, `W6-06`, `W6-13`, `W6-20` | MathML, CLD mekanisme, TNA Latin tree, deskripsi aksesibilitas WCAG 2.2 |
| [ResearchPage.tsx](src/modules/m12-knowledge-library/ResearchPage.tsx) | `W6-04`, `W6-05`, `W6-16`, `W6-18` | Paket Julia/NMODL/SciPy, 18 problem sets, 20 template publikasi/poster/slide |

---

## 5. Daftar Checklist QA Wajib Saat Produksi Wave 6

- [x] **Zero Collision Check:** Seluruh `833` file Wave 6 tidak menimpa 1 pun dari `4.085` file Wave 1–5 (gabungan tepat **`4.918` file**, `79,11 MB` di `public/assets/`).
- [x] **3D GLB Validation:** Seluruh `83` `.glb` baru (`34` sirkuit + `17` sistem + `16` slab neuraxis + `16` instrumen neurotek) lolos parse nyata `THREE.GLTFLoader` (`190` mesh, `140.056` tris).
- [x] **XML, MathML & Code Validation:** Seluruh `108` MathML 3.0 `.mml` & `275` SVG valid XML (`viewBox`, bebas `<script>` & tautan eksternal); seluruh `26` skrip SciPy `.py` lulus Python `ast.parse()`; seluruh `28` Julia `.jl`, `28` NMODL `.mod`, dan `16` shader `.glsl` lolos cek sintaks struktural.
- [x] **Raster, Audio & Structured Data Check:** Seluruh `24` PNG lulus `Pillow.verify()` (`512×512`); seluruh `24` audio stereo (`.ogg` Opus & `.mp3` LAME) lulus `ffprobe` dengan `channels == 2`; seluruh `199` JSON valid (termasuk fixture negatif terdokumentasi di `samples/importer-fixtures/`).
- [x] **Zero Source Code Drift:** Terverifikasi `git status --short`: `0` perubahan pada seluruh file tracked (`src/`, `index.html`, `registries/`, `public/data/`, `scripts/`, `docs/`, `reports/` tetap 100% utuh).

---

## 6. Lampiran Referensi Lengkap Path & Entitas Wave 6 (`833` File)

### Lampiran A — `16` Potongan Neuraxis (`W6-09`) & `16` Instrumen Neuroteknologi 3D (`W6-10`)

| # | Potongan Aksial Neuraxis (`W6-09`: `.glb` + `.svg`) | Instrumen Neuroteknologi 3D (`W6-10`: `models/neurotech/`) |
|---:|---|---|
| 1 | `xsec-midbrain-superior-colliculus` — **Midbrain — Superior Colliculus Level** (Red nucleus, Substantia nigra, PAG, CN III, Cerebral peduncle) | `tech-patch-clamp-pipette.glb` — **Whole-Cell Patch-Clamp Glass Micropipette & Soma Seal** |
| 2 | `xsec-midbrain-inferior-colliculus` — **Midbrain — Inferior Colliculus Level** (Decussation of SCP, Trochlear nucleus (CN IV), Lateral lemniscus) | `tech-neuropixels-probe.glb` — **Neuropixels 384-Site Laminar Silicon Shank Probe** |
| 3 | `xsec-pons-rostral-locus-coeruleus` — **Rostral Pons — Locus Coeruleus Level** (Pontine nuclei, MCP, 4th ventricle, Locus coeruleus (NE)) | `tech-utah-electrode-array.glb` — **Utah 10×10 (100-Channel) Intracortical Microelectrode Array** |
| 4 | `xsec-pons-caudal-facial-colliculus` — **Caudal Pons — Facial Colliculus Level** (Abducens (CN VI) & Facial (CN VII) nuclei, MLF, Corticospinal bundles) | `tech-ecog-subdural-grid.glb` — **Subdural 8×8 Flexible Electrocorticography (ECoG) Grid** |
| 5 | `xsec-medulla-rostral-open-olive` — **Rostral Open Medulla — Inferior Olive Level** (Inferior olivary nucleus, CN XII & Dorsal vagal nuclei, Pyramid) | `tech-eeg-10-20-cap-frame.glb` — **19-Channel 10–20 EEG Scalp Electrode Cap Wireframe** |
| 6 | `xsec-medulla-caudal-pyramidal-decussation` — **Caudal Closed Medulla — Pyramidal Decussation** (Motor decussation, Gracile & Cuneate nuclei, Spinal trigeminal tract) | `tech-meg-opm-helmet.glb` — **Optically Pumped Magnetometer (OPM-MEG) Sensor Helmet** |
| 7 | `xsec-spinal-cervical-c6` — **Spinal Cord — Cervical Enlargement (C6)** (Large ventral motor horn, Fasciculus gracilis & cuneatus) | `tech-tms-figure8-coil.glb` — **Transcranial Magnetic Stimulation (TMS) Figure-of-8 Coil** |
| 8 | `xsec-spinal-thoracic-t6` — **Spinal Cord — Mid-Thoracic (T6)** (Intermediolateral sympathetic horn (IML), Clarke's dorsal nucleus) | `tech-tdcs-sponge-electrodes.glb` — **Transcranial Direct Current (tDCS) Anode/Cathode Pads** |
| 9 | `xsec-spinal-lumbar-l4` — **Spinal Cord — Lumbar Enlargement (L4)** (Massive lower-limb ventral motor pool, reduced white matter ratio) | `tech-dbs-quadripolar-lead.glb` — **Quadripolar Deep-Brain Lead Hardware Schematic (Educational)** |
| 10 | `xsec-spinal-sacral-s2` — **Spinal Cord — Sacral Parasympathetic (S2)** (Compact white funiculi, sacral parasympathetic nuclei (S2–S4)) | `tech-two-photon-objective.glb` — **Two-Photon Calcium Imaging Objective & Excitation Cone** |
| 11 | `xsec-cerebellum-folium-3layers` — **Cerebellar Folium — 3-Layer Micro-Architecture** (Molecular, Purkinje monolayer, Granule cell layer & Arbor vitae) | `tech-optogenetics-fiber-cannula.glb` — **473 nm Optogenetic Fiber-Optic Cannula Implant** |
| 12 | `xsec-hippocampus-coronal-trisynaptic` — **Hippocampus Coronal Cross-Section** (Dentate gyrus, CA3, CA2, CA1, Subiculum, Alveus & Fimbria) | `tech-mri-birdcage-headcoil.glb` — **3T/7T MRI RF Birdcage Transmit-Receive Head Coil** |
| 13 | `xsec-retina-10-layers` — **Vertebrate Retina — 10 Histological Layers** (RPE, Photoreceptors, OPL/INL/IPL, Bipolar/Horizontal/Amacrine, RGC) | `tech-tetrode-twisted-bundle.glb` — **4-Wire Twisted Extracellular Recording Tetrode Tip** |
| 14 | `xsec-cochlea-organ-of-corti` — **Cochlear Duct & Organ of Corti** (Scala vestibuli/media/tympani, Basilar/Tectorial membranes, Hair cells) | `tech-mea-64-planar-dish.glb` — **64-Electrode Planar Multi-Electrode Array (MEA) Culture Dish** |
| 15 | `xsec-olfactory-bulb-glomeruli` — **Olfactory Bulb Laminar Glomerular Circuit** (OSN layer, Glomeruli, Mitral/Tufted cells, Periglomerular & Granule) | `tech-fnirs-optode-array.glb` — **Functional Near-Infrared Spectroscopy (fNIRS) Optode Array** |
| 16 | `xsec-peripheral-nerve-fascicles` — **Peripheral Mixed Nerve Cross-Section** (Epineurium, Perineurium, Endoneurium, Myelinated Aα/Aδ & C-fibers) | `tech-stereotaxic-frame-atlas.glb` — **Stereotaxic RAS+ Calibration Ring & Vernier Micromanipulator** |

### Lampiran B — `12` Peta Gradien Korteks & `12` Micro-Detail Bump/Decal (`W6-12`), `11` Paradigma Kognitif (`W6-14`)

| # | Cortical Surface Gradient (`textures/cortical-maps/`) | Micro-Detail Bump / Decal (`textures/micro-detail/`) |
|---:|---|---|
| 1 | `map-cortical-thickness-mm.png` — Cortical Gray-Matter Thickness Gradient (1.5–4.5 mm) | `bump-gyral-folding.png` — High-Frequency Cortical Gyral/Sulcal Micro-Relief Bump Map |
| 2 | `map-myelin-t1w-t2w-ratio.png` — Intracortical Myelin Content Proxy (T1w/T2w Ratio) | `bump-lipid-bilayer-heads.png` — Phospholipid Bilayer Hydrophilic Headgroup Micro-Bump |
| 3 | `map-sulcal-depth-curv.png` — Sulcal Depth & Mean Cortical Curvature Map | `bump-myelin-lamellae.png` — Concentric Compact Myelin Sheath Lamellar Bump Map |
| 4 | `map-functional-gradient-g1.png` — Principal Functional Connectivity Gradient G1 (Sensory → Transmodal) | `bump-psd-scaffold-lattice.png` — Postsynaptic Density (PSD-95 / Shank) Scaffold Lattice Bump |
| 5 | `map-allometric-scaling.png` — Evolutionary Cortical Expansion / Allometric Scaling Map | `bump-astrocyte-endfeet.png` — Perivascular Astrocytic Endfoot Mosaic Micro-Bump |
| 6 | `map-metabolic-cmrglc.png` — Regional Cerebral Metabolic Rate of Glucose (CMRGlc) | `bump-vascular-endothelium.png` — Capillary Endothelial Tight-Junction Seam Bump Map |
| 7 | `map-cmro2-oxygen.png` — Regional Cerebral Metabolic Rate of Oxygen (CMRO2) | `decal-electrode-grid-ecog.png` — 8×8 ECoG Contact Pad Overlay Decal Texture |
| 8 | `map-cbf-perfusion.png` — Baseline Regional Cerebral Blood Flow (CBF) Perfusion Map | `decal-stereotaxic-mm-ruler.png` — 10 mm Stereotaxic Coordinate Grid Ruler Decal |
| 9 | `map-ampar-receptor-density.png` — Cortical AMPA Receptor Autoradiography Density Proxy | `decal-synaptic-vesicle-coat.png` — Clathrin / Synaptotagmin Vesicle Coat Micro-Texture |
| 10 | `map-gaba-a-receptor-density.png` — Cortical GABA_A Receptor Binding Density Proxy | `decal-ion-pore-rings.png` — Selectivity Filter Concentric Ion-Pore Ring Decal |
| 11 | `map-d1-dopamine-density.png` — Prefrontal/Striatal D1 Dopamine Receptor Density Proxy | `decal-scale-bar-10um.png` — Microscopy 10 µm Calibration Scale-Bar Decal |
| 12 | `map-5ht2a-serotonin-density.png` — Cortical 5-HT2A Serotonin Receptor Density Proxy | `decal-compass-ras-rose.png` — RAS+ Anatomical Orientation Compass Rose Decal |

#### B.2 — `11` Paradigma Tugas Eksperimen Kognitif (`W6-14`: SVG + JSON)

| # | Entity ID | Paradigma Tugas Kognitif | File Target |
|---:|---|---|---|
| 1 | `COG-MEMORY-ENC-RET` | **Subsequent-Memory Study–Test Recognition Paradigm** | `diagrams/cognitive-paradigms/paradigm-cog-memory-enc-ret.svg` + `samples/cognitive-tasks/task-cog-memory-enc-ret.json` |
| 2 | `COG-MEMORY-LT` | **Declarative vs Procedural Consolidation (Mirror-Tracing + Recall)** | `diagrams/cognitive-paradigms/paradigm-cog-memory-lt.svg` + `samples/cognitive-tasks/task-cog-memory-lt.json` |
| 3 | `COG-WORKING-MEMORY` | **Visual Delayed Match-to-Sample & 2-Back Working Memory Task** | `diagrams/cognitive-paradigms/paradigm-cog-working-memory.svg` + `samples/cognitive-tasks/task-cog-working-memory.json` |
| 4 | `COG-ATTENTION` | **Posner Spatial Cueing & Visual Search Paradigm** | `diagrams/cognitive-paradigms/paradigm-cog-attention.svg` + `samples/cognitive-tasks/task-cog-attention.json` |
| 5 | `COG-PERCEPTION` | **Hierarchical Oddball & Predictive-Coding Kanizsa Illusion Task** | `diagrams/cognitive-paradigms/paradigm-cog-perception.svg` + `samples/cognitive-tasks/task-cog-perception.json` |
| 6 | `COG-DECISION` | **Random-Dot Motion 2AFC Drift-Diffusion / Wong-Wang Task** | `diagrams/cognitive-paradigms/paradigm-cog-decision.svg` + `samples/cognitive-tasks/task-cog-decision.json` |
| 7 | `COG-LEARNING` | **Two-Step Probabilistic Bandit & Classical Conditioning (TD-RPE)** | `diagrams/cognitive-paradigms/paradigm-cog-learning.svg` + `samples/cognitive-tasks/task-cog-learning.json` |
| 8 | `COG-LANGUAGE` | **Dual-Stream Phonological Repetition vs Semantic Judgment Task** | `diagrams/cognitive-paradigms/paradigm-cog-language.svg` + `samples/cognitive-tasks/task-cog-language.json` |
| 9 | `COG-EMOTION-REG` | **Cognitive Reappraisal vs Extinction Affective Regulation Task** | `diagrams/cognitive-paradigms/paradigm-cog-emotion-reg.svg` + `samples/cognitive-tasks/task-cog-emotion-reg.json` |
| 10 | `COG-CONTROL` | **Color-Word Stroop, Eriksen Flanker & Stop-Signal Reaction Task** | `diagrams/cognitive-paradigms/paradigm-cog-control.svg` + `samples/cognitive-tasks/task-cog-control.json` |
| 11 | `COG-CONSCIOUSNESS` | **Visual Masking & Attentional Blink Global Ignition Paradigm** | `diagrams/cognitive-paradigms/paradigm-cog-consciousness.svg` + `samples/cognitive-tasks/task-cog-consciousness.json` |

### Lampiran C — `12` Audio Stereo (`W6-17`), `20` Template Publikasi (`W6-18`), `16` Shader Post-FX (`W6-19`) & `14` Manifest WCAG (`W6-20`)

- **`W6-17` Stereo Audio (`audio/spatial-sonification/`, `12` × `.ogg` + `.mp3`):** `stereo-interhemi-alpha-coherence`, `stereo-motor-imagery-c3-c4-erd`, `stereo-auditory-itd-ild-binaural`, `stereo-theta-gamma-pac-coupling`, `stereo-basal-ganglia-beta-burst`, `stereo-cortical-traveling-wave`, `stereo-brunel-ai-vs-si-chorus`, `stereo-epileptiform-warning-shift`, `stereo-burst-vs-tonic-isi`, `stereo-crossfreq-4hz-40hz-nest`, `stereo-thalamic-relay-gating`, `stereo-metastable-r-swell`
- **`W6-18` Publication Templates (`templates/publication/`, `20`):** `poster-a0-portrait-dark.svg`, `poster-a0-portrait-light.svg`, `poster-a0-landscape-dark.svg`, `poster-a0-landscape-light.svg`, `poster-48x36in-dark.svg`, `poster-48x36in-light.svg`, `fig-nature-1col-89mm.svg`, `fig-nature-2col-183mm.svg`, `fig-elife-plos-fullpage.svg`, `fig-ieee-2col-trans.svg`, `fig-neuroimage-multimodal.svg`, `fig-jneurosci-ephys-panel.svg`, `slides-beamer-cortexia.tex`, `slides-marp-reveal-deck.md`, `slides-standalone-lecture.html`, `slides-cortexia-theme.css`, `report-lab-template.qmd`, `report-lab-template.Rmd`, `report-ieee-template.tex`, `report-markdown-template.md`
- **`W6-19` Post-FX Shaders (`shaders/postfx/`, `16`):** `fxaa-edge-aa.frag.glsl`, `bloom-neural-glow.frag.glsl`, `ssao-sulcal-occlusion.frag.glsl`, `depth-fog-stereotaxic.frag.glsl`, `outline-hover-selection.frag.glsl`, `xray-glass-fresnel-pass.frag.glsl`, `clipping-cap-hatch.frag.glsl`, `colorblind-daltonize-sim.frag.glsl`, `false-color-lut-remap.frag.glsl`, `heatmap-kernel-density.frag.glsl`, `vignette-microscope-dof.frag.glsl`, `chromatic-depth-cue.frag.glsl`, `grid-stereotaxic-infinite.frag.glsl`, `slice-plane-trilinear.frag.glsl`, `streamline-ribbon-vert.vert.glsl`, `fullscreen-quad.vert.glsl`
- **`W6-20` WCAG 2.2 Manifests (`accessibility/`, `14`):** `a11y-modules-12.json`, `a11y-studios-4.json`, `a11y-models-28.json`, `a11y-anatomy-127.json`, `a11y-cells-30.json`, `a11y-molecules-65.json`, `a11y-circuits-34.json`, `a11y-systems-17.json`, `a11y-mechanisms-52.json`, `a11y-analytics-26.json`, `a11y-equations-spoken-108.json`, `a11y-rsn-12.json`, `a11y-dk68-parcels.json`, `a11y-wcag22-audit-checklist.json`
- **`W6-15` Importer Fixtures (`samples/importer-fixtures/`, `24`):** `valid-1ch-spike-1khz.csv`, `valid-irregular-timestamps.csv`, `valid-commented-header-eeg.csv`, `valid-microvolt-negative-erp.csv`, `valid-32ch-eeg-mini-epoch.csv`, `valid-sparse-spike-events.csv`, `valid-psychometric-rt-trials.csv`, `valid-fi-curve-summary.csv`, `valid-adjacency-list-16node.json`, `valid-weighted-directed-connectome.json`, `valid-erp-epoch-tensor-10trial.json`, `valid-sorted-multiunit-clusters.json`, `valid-bids-channels-mirror.json`, `valid-sweep-grid-5x5.json`, `valid-user-session.cortexia.json`, `valid-uces-annotation-note.json`, `invalid-nan-voltage.csv`, `invalid-ragged-columns.csv`, `invalid-empty-header.csv`, `invalid-cyclic-tree.swc`, `invalid-missing-modelid.cortexia.json`, `invalid-negative-dt.cortexia.json`, `invalid-non-square-matrix.json`, `invalid-envelope-exceeded-snn.cortexia.json`

### Lampiran D — Cakupan 1-to-1 Berbasis Registry (`W6-01..08`, `W6-11`, `W6-13`, `W6-16`)

- **`W6-01` (`216` file):** Seluruh `108` `EQ-001`..`108` × `2` (`exports/mathml/eq-XXX.mml` + `equations/symbolic/eq-XXX.sym.json`).
- **`W6-02` (`84` file):** Seluruh `84` `PARAM-001`..`084` (`diagrams/param-sensitivity/sens-param-XXX.svg`).
- **`W6-03` (`28` file):** Seluruh `28` `MODEL-001`..`028` (`diagrams/bifurcations/bif-model-XXX.svg`).
- **`W6-04` (`56` file):** Seluruh `28` `MODEL-001`..`028` × `2` (`exports/simulators/julia/model_XXX.jl` + `exports/simulators/nmodl/model_XXX.mod`).
- **`W6-05` (`52` file):** Seluruh `26` `ANALYTIC-001`..`026` × `2` (`diagrams/analytics-pipelines/pipe-analytic-XXX.svg` + `exports/analytics-python/analytic_XXX.py`).
- **`W6-06` (`52` file):** Seluruh `52` `MECH-001`..`052` (`diagrams/causal-loops/cld-mech-XXX.svg`).
- **`W6-07` (`68` file):** Seluruh `34` `CIRC-001`..`034` × `2` (`models/studio-d/circuits-3d/circ-XXX.glb` + `samples/circuits-graph/circ-XXX.circuit.json`).
- **`W6-08` (`17` file):** Seluruh `17` `SYS-*` (`models/studio-a/systems-3d/sys-*.glb`).
- **`W6-11` (`32` file):** Seluruh `30` `CELL-*` (`cards/cell-markers/markers-cell-*.svg`) + `samples/cell-markers/cell-markers-matrix-30x24.{json,csv}`.
- **`W6-13` (`18` file):** Seluruh `16` divisi anatomi (`diagrams/anatomy-trees/tree-*.svg`) + `exports/anatomy/cortexia-tna-mni152-master-127.{csv,json}`.
- **`W6-16` (`18` file):** `6` `MODEL_TRACKS` × `3` tingkat (`undergrad`, `graduate`, `research`) di `curriculum/problem-sets/pset-*.json`.

---

*Dokumen ini disusun secara deterministik dari audit kode sumber, 17 registry, dan dokumentasi arsitektur CORTEXIA v1.0.0. Total aset ekspansi Wave 6: **833 file baru** (`0` tabrakan terhadap `4.085` file Wave 1–5; gabungan lengkap ekosistem: **4.918 aset**).*
