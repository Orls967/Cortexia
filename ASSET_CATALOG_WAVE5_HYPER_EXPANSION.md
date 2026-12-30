# CORTEXIA — Katalog Aset Ekspansi Hiper Wave 5 & Petunjuk Pemasangan Lengkap

> **Status Dokumen:** ✅ **SELESAI DIPRODUKSI & TERVERIFIKASI QA (`770 / 770` File Wave 5 — `7,04 MB`, `0` Error QA)** — Ekspansi Tahap Kelima (Cross-Simulator NeuroML2/SBML/Brian2/Octave, `106` Preset `.cortexia.json`, 3D Tractography DTI, Subcortical HD, Dendritic Spines, Topologi & Kinetika Molekuler, Phase-Plane Nullcline, EEG Montages, Datasheets, Ego-Hub KG, Wall Charts A3, Flashcard Anki, Multi-Theme WCAG AAA & Showcase WebM)  
> **Cakupan Pekerjaan:** **Hanya pembuatan file aset statis di `public/assets/` & panduan pemasangan** — `0` modifikasi pada kode sumber aplikasi (`src/`, `index.html`, `registries/`, `public/data/`, `scripts/`, `docs/`, `reports/` tetap **100% utuh**, `0` perubahan tracked Git).  
> **Relasi terhadap Wave 1–4:** Melengkapi [ASSET_CATALOG_AND_PLACEMENT_GUIDE.md](ASSET_CATALOG_AND_PLACEMENT_GUIDE.md) (**838 file**, selesai), [ASSET_CATALOG_WAVE2_EXPANSION.md](ASSET_CATALOG_WAVE2_EXPANSION.md) (**1.103 file**, selesai), [ASSET_CATALOG_WAVE3_DEEP_EXPANSION.md](ASSET_CATALOG_WAVE3_DEEP_EXPANSION.md) (**764 file**, selesai), dan [ASSET_CATALOG_WAVE4_ULTRA_EXPANSION.md](ASSET_CATALOG_WAVE4_ULTRA_EXPANSION.md) (**610 file**, selesai). Seluruh **770 file Wave 5** telah terproduksi & terverifikasi memiliki **0 duplikasi konsep** dan **0 tabrakan path** terhadap **3.315 file** Wave 1–4 (total gabungan ekosistem: **4.085 file**, **71,79 MB** di `public/assets/`).  
> **Target Deploy & Base Path:** GitHub Pages (`https://orls967.github.io/Cortexia/`, base path `/Cortexia/`).  
> **Versi Platform:** CORTEXIA `v1.0.0`

---

## 1. Ringkasan Eksekutif — Dimensi Aset Baru Wave 5 (`770` File) vs Wave 1–4 (`3.315` File)

Setelah **3.315 aset** Wave 1–4 menuntaskan fondasi UI/branding, kartu entitas, model 3D 4-studio + DK68 + RSN + `LOD2` + STL cetak 3D, shader GLSL + lookup maps, stack MNI152, MatCap/PBR-Bio, rekaman multikanal, Jupyter `.ipynb`, ekspor KG/BibTeX/RIS/LaTeX, kuis, dan tata kelola `ADR/ERR/BM/RISK` — analisis mendalam tahap kelima mengungkap **22 dimensi baru bernilai riset, klinis-edukatif, interoperabilitas simulator eksternal, 3D traktografi DTI, neuroanatomi subkortikal HD, dinamika ruang-fase, montase EEG, aksesibilitas tema WCAG AAA, kurikulum LMS/Anki, dan transparansi rekayasa sistem**:

| # | Kode | Kategori Aset Ekspansi Wave 5 | Jumlah File | Format Utama | Folder Penyimpanan Target (`public/assets/...`) |
|---:|---|---|---:|---|---|
| 1 | **W5-01** | Ekspor Model Lintas Simulator Riset (`28` Model × NeuroML 2, SBML L3, Brian2, MATLAB/Octave) | **112** | `.nml`, `.sbml.xml`, `.py`, `.m` | `exports/simulators/{neuroml2,sbml,brian2,octave}/` |
| 2 | **W5-02** | Konfigurasi Sesi Preset Portabel `.cortexia.json` untuk Seluruh `106` Preset Kernel | **106** | `.cortexia.json` | `presets/configs/` |
| 3 | **W5-03** | Plat Kinetika Biofisika (`I–V`, Boltzmann `m∞/h∞`, Hill/GPCR) `33` Kanal & Reseptor Aktif | **33** | `.svg` | `diagrams/channel-kinetics/` |
| 4 | **W5-04** | Diagram Topologi Transmembran, Struktur Kimia & Domain untuk Seluruh `65` `MOL-*` | **65** | `.svg` | `diagrams/molecular-topology/` |
| 5 | **W5-05** | Bundel Traktografi Serabut Putih 3D DTI (`16` Mesh `.glb` + `16` Streamline MNI `.json`) | **32** | `.glb`, `.json` | `models/studio-a/tractography/`, `samples/tractography/` |
| 6 | **W5-06** | Mesh 3D Nukleus Subkortikal HD & Loop Basal Ganglia–Thalamus (`16` struktur dalam) | **16** | `.glb` | `models/studio-a/subcortical-hd/` |
| 7 | **W5-07** | Model 3D Spina Dendritik & Kompartemen Subseluler (`12` `.glb`) + Morfologi Kabel (`12` `.swc`) | **24** | `.glb`, `.swc` | `models/studio-b/spines-and-compartments/`, `models/swc-compartments/` |
| 8 | **W5-08** | Dek Flashcard *Spaced-Repetition* (`375` Kartu: `15` Dek JSON + `15` TSV Impor Anki/Quizlet) | **30** | `.json`, `.tsv` | `flashcards/json/`, `flashcards/anki-tsv/` |
| 9 | **W5-09** | Poster Dinding Referensi Ilmiah A3 Resolusi Tinggi (`1400×990`, `12` Wall Chart Lintas Domain) | **12** | `.svg` | `posters/wall-charts/` |
| 10 | **W5-10** | Spesifikasi Toleransi Validasi (`19` `.spec.json`) + Kurva Konvergensi Solver `log(dt)` (`19` `.svg`) | **38** | `.json`, `.svg` | `validation/specs/`, `validation/convergence/` |
| 11 | **W5-11** | Protokol Gelombang Stimulus Lab (`10` Kartu `.svg` + `10` Template `.json` siap impor) | **20** | `.svg`, `.json` | `cards/stimuli/`, `samples/stimuli/` |
| 12 | **W5-12** | Banner Hero `6` Jalur Model (`MODEL_TRACKS`) + `12` Silabus & Rubrik Praktikum LMS (`.json`) | **18** | `.svg`, `.json` | `banners/model-tracks/`, `curriculum/syllabi/` |
| 13 | **W5-13** | Konfigurasi Deklaratif 3D Studio: `4` Rig Pencahayaan, `16` Tur Kamera & `8` Clipping Plane | **28** | `.json` | `config/studios/` |
| 14 | **W5-14** | Paket Design Tokens W3C, `6` Tema CSS (Light/WCAG AAA/Colorblind/OLED), LUT & Spec Sheet | **12** | `.css`, `.json`, `.svg` | `themes/` |
| 15 | **W5-15** | *Datasheets for Datasets* (`22` Kartu `.svg` + `22` Metadata `.datacard.json` untuk `DSET-001`–`022`) | **44** | `.svg`, `.json` | `cards/datasheets/`, `exports/datacards/` |
| 16 | **W5-16** | Montase Elektroda EEG 10–20/10–10 (`8` Koordinat `.json` + `8` Peta Topomap Kepala `.svg`) | **16** | `.json`, `.svg` | `montages/eeg/` |
| 17 | **W5-17** | Potret Ruang Fase 2D (*Phase-Plane Nullcline & Vector Field*) untuk Seluruh `28` Model | **28** | `.svg` | `diagrams/phase-planes/` |
| 18 | **W5-18** | Flowchart Protokol Eksperimen & Timeline Perturbasi untuk Seluruh `42` `EXP-001`–`042` | **42** | `.svg` | `diagrams/experiment-protocols/` |
| 19 | **W5-19** | Subgraf Ego-Network Top `24` Hub Knowledge Graph (`24` `.svg` + `24` Precomputed Layout `.json`) | **48** | `.svg`, `.json` | `graphs/ego-hubs/` |
| 20 | **W5-20** | Diagram Arsitektur Rekayasa, Worker Protocol, CI/CD, Testing, Security & Roadmap (`16` Dokumen) | **16** | `.svg` | `docs-media/engineering/` |
| 21 | **W5-21** | Klip Video Showcase 4-Studio & Simulasi (`8` VP9 `.webm` + `8` Poster HD `1280×720` `.png`) | **16** | `.webm`, `.png` | `media/showcases/` |
| 22 | **W5-22** | Paket i18n Glosarium (`4` Bahasa), Peta Shortcut (`4`), Sitasi APA7/IEEE/Nature/CFF (`4`), PWA/OpenSearch (`2`) | **14** | `.json`, `.svg`, `.cff`, `.txt`, `.webmanifest`, `.xml` | `i18n-and-ux/` |
| — | **TOTAL WAVE 5** | **22 Kategori Aset Baru (0 duplikasi dengan Wave 1–4)** | **770** | **Multi-format** | **`public/assets/` (subfolder baru Wave 5)** |
| — | **TOTAL W1–W5** | **W1 (`838`) + W2 (`1.103`) + W3 (`764`) + W4 (`610`) + W5 (`770`)** | **4.085** | **Ekosistem Hiper** | **`public/assets/`** |

---

## 2. Struktur Direktori Ekspansi Wave 5 (`public/assets/`)

Seluruh subfolder Wave 5 berikut **100% baru** sehingga tidak menimpa satu pun dari `3.315` file Wave 1–4:

```text
public/assets/
├── banners/
│   └── model-tracks/                   # W5-12a: 6 SVG banner jalur 6 MODEL_TRACKS
├── cards/
│   ├── datasheets/                     # W5-15a: 22 SVG Datasheets for Datasets (DSET-001..022)
│   └── stimuli/                        # W5-11a: 10 SVG kartu gelombang stimulus lab
├── config/
│   └── studios/                        # W5-13:  28 JSON rig lighting (4), tur kamera (16), clipping (8)
├── curriculum/
│   └── syllabi/                        # W5-12b: 12 JSON silabus & rubrik praktikum LMS (MOD-01..12)
├── diagrams/
│   ├── channel-kinetics/               # W5-03:  33 SVG kurva I-V, Boltzmann & kinetika reseptor
│   ├── experiment-protocols/           # W5-18:  42 SVG flowchart protokol & timeline EXP-001..042
│   ├── molecular-topology/             # W5-04:  65 SVG topologi transmembran / struktur kimia MOL-*
│   └── phase-planes/                   # W5-17:  28 SVG nullcline & medan vektor MODEL-001..028
├── docs-media/
│   └── engineering/                    # W5-20:  16 SVG diagram rekayasa, CI/CD, testing & roadmap
├── exports/
│   ├── datacards/                      # W5-15b: 22 JSON-LD DataCards & lisensi DSET-001..022
│   └── simulators/
│       ├── brian2/                     # W5-01c: 28 skrip simulator Brian2 Python (.py)
│       ├── neuroml2/                   # W5-01a: 28 model standar INCF NeuroML 2 / LEMS (.nml)
│       ├── octave/                     # W5-01d: 28 skrip MATLAB / GNU Octave (.m)
│       └── sbml/                       # W5-01b: 28 model SBML Level 3 XML (.sbml.xml)
├── flashcards/
│   ├── anki-tsv/                       # W5-08b: 15 file .tsv siap impor Anki / Quizlet (375 kartu)
│   └── json/                           # W5-08a: 15 dek flashcard JSON terstruktur (MOD-01..12 + 3 Twin)
├── graphs/
│   └── ego-hubs/                       # W5-19:  24 SVG + 24 JSON precomputed ego-network top 24 hub KG
├── i18n-and-ux/                        # W5-22:  4 i18n JSON, 4 shortcut SVG, 4 citation, manifest & opensearch
├── media/
│   └── showcases/                      # W5-21:  8 video showcase VP9 .webm + 8 poster HD 1280x720 .png
├── models/
│   ├── studio-a/
│   │   ├── subcortical-hd/             # W5-06:  16 GLB nukleus subkortikal HD & loop basal ganglia
│   │   └── tractography/               # W5-05a: 16 GLB bundel serabut putih 3D DTI color-coded
│   ├── studio-b/
│   │   └── spines-and-compartments/    # W5-07a: 12 GLB spina dendritik & organel/kompartemen subseluler
│   └── swc-compartments/               # W5-07b: 12 SWC morfologi kabel multi-kompartemen Rall 3/2
├── montages/
│   └── eeg/                            # W5-16:  8 JSON koordinat elektroda 10-20/10-10 + 8 SVG topomap
├── posters/
│   └── wall-charts/                    # W5-09:  12 SVG poster dinding referensi A3 (1400x990)
├── presets/
│   └── configs/                        # W5-02:  106 file .cortexia.json siap impor (100% preset kernel)
├── samples/
│   ├── stimuli/                        # W5-11b: 10 JSON template konfigurasi stimulus lab
│   └── tractography/                   # W5-05b: 16 JSON koordinat streamline MNI152 + FA/MD
├── themes/                             # W5-14:  W3C tokens, 6 CSS tema aksesibel, LUT JSON & 4 spec SVG
└── validation/
    ├── convergence/                    # W5-10b: 19 SVG kurva konvergensi error solver log(dt)
    └── specs/                          # W5-10a: 19 JSON spesifikasi toleransi & asersi golden VAL-*
```

---

## 3. Rincian Lengkap 22 Kategori Aset Wave 5 & Petunjuk Pemasangan di Kode Sumber

> **Konvensi Path GitHub Pages:** Saat pemasangan nanti, seluruh URL aset wajib dirangkai melalui `${import.meta.env.BASE_URL}assets/...` agar resolusi aset bekerja identik baik pada `vite dev` (`/assets/...`) maupun produksi GitHub Pages (`/Cortexia/assets/...`).

### W5-01 · Ekspor Model Lintas Simulator Riset (`112` File: `28` NeuroML 2 + `28` SBML L3 + `28` Brian2 + `28` MATLAB/Octave)
- **Mengapa Dibutuhkan:** Peneliti dan mahasiswa komputasional neurosains sering ingin memvalidasi ulang atau memperluas `MODEL-001` s/d `MODEL-028` di simulator eksternal standar komunitas (**NeuroML 2 / Open Source Brain**, **SBML / Tellurium / COPASI**, **Brian2**, dan **MATLAB / GNU Octave**). Wave 4 baru menyediakan `.ipynb` edukatif; Wave 5 membuka interoperabilitas penuh ke 4 ekosistem simulator utama.
- **Lokasi File Target:**
  - `public/assets/exports/simulators/neuroml2/model-001.nml` .. `model-028.nml` (`28` XML NeuroML 2 / LEMS)
  - `public/assets/exports/simulators/sbml/model-001.sbml.xml` .. `model-028.sbml.xml` (`28` XML SBML L3V2)
  - `public/assets/exports/simulators/brian2/model-001-brian2.py` .. `model-028-brian2.py` (`28` skrip Python Brian2)
  - `public/assets/exports/simulators/octave/model_001.m` .. `model_028.m` (`28` skrip MATLAB/Octave)
- **Dimana Dipasang Nanti:**
  - [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx): Menu dropdown *"Export Model To..."* di toolbar atas panel simulasi (`NeuroML 2`, `SBML L3`, `Brian2`, `MATLAB/Octave`).
  - [ResearchPage.tsx](src/modules/m12-knowledge-library/ResearchPage.tsx): Matriks interoperabilitas simulator pada kartu riset.
  - [MODEL_CATALOG.md](docs/06-computational-models/MODEL_CATALOG.md): Tautan unduhan lintas simulator per model.

### W5-02 · Konfigurasi Sesi Preset Portabel `.cortexia.json` (`106` File)
- **Mengapa Dibutuhkan:** Kernel simulasi CORTEXIA memiliki `106` preset terkurasi (tersebar di [cable.ts](src/kernels/models/cable.ts), [conductance.ts](src/kernels/models/conductance.ts), [integrateFire.ts](src/kernels/models/integrateFire.ts), [synapses.ts](src/kernels/models/synapses.ts), [populations.ts](src/kernels/models/populations.ts), [networks.ts](src/kernels/models/networks.ts), [plasticity.ts](src/kernels/models/plasticity.ts), [connectome.ts](src/kernels/models/connectome.ts), [graphs.ts](src/kernels/models/graphs.ts)). Wave 2 hanya membuat thumbnail visualnya; file `.cortexia.json` portabel ini memungkinkan pengajar membagikan, mengimpor, dan menguji validasi Zod (`ERR_SCHEMA_VALIDATION`) setiap preset secara mandiri.
- **Lokasi File Target:** `public/assets/presets/configs/preset-<model>-<preset>.cortexia.json` (`106` file).
- **Dimana Dipasang Nanti:**
  - [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx): Tombol *"Load `.cortexia.json`"* & *"Download Preset Config"*.
  - [config.ts](src/kernels/core/config.ts): Sumber fixture uji hidrasi konfigurasi simulasi & seed deterministik.
  - [DataTableModal.tsx](src/components/ui/DataTableModal.tsx): Inspeksi parameter JSON mentah per preset.

### W5-03 · Plat Kinetika Biofisika Kanal Ion & Reseptor Aktif (`33` SVG)
- **Mengapa Dibutuhkan:** Seluruh `15` kanal bergerbang tegangan (`VOLTAGE_GATED_CHANNEL`), `8` reseptor ionotropik (`LIGAND_GATED_RECEPTOR`), dan `10` GPCR metabotropik (`METABOTROPIC_GPCR`) di `molecular-entities.json` membutuhkan visualisasi kurva kuantitatif khas masing-masing: kurva `I–V` + Boltzmann steady-state `m∞(V)/h∞(V)` + `τ(V)` untuk kanal, kurva Hill dose-response & desensitisasi untuk LGIC, serta kinetika jalur `Gs/Gi/Gq` (`cAMP/IP3/DAG`) untuk GPCR.
- **Lokasi File Target:** `public/assets/diagrams/channel-kinetics/kinetics-mol-*.svg` (`33` SVG, `720×340`).
- **Dimana Dipasang Nanti:**
  - [MolecularPage.tsx](src/modules/m04-molecular/MolecularPage.tsx): Tab *"Biophysical Kinetics"* di panel detail molekul.
  - [NeurophysiologyPage.tsx](src/modules/m07-neurophysiology/NeurophysiologyPage.tsx): Referensi karakteristik arus kanal (`NaV`, `KV`, `CaV`, `HCN`, `NMDAR`).
  - [UCESInspectorDrawer.tsx](src/components/uces/UCESInspectorDrawer.tsx): Preview grafis saat klik kanal/reseptor di Studio C.

### W5-04 · Diagram Topologi Transmembran, Struktur Kimia & Domain Molekuler (`65` SVG)
- **Mengapa Dibutuhkan:** Memberikan skematik struktural biologis 1-to-1 untuk **seluruh `65` `MOL-*`** di registry: topologi heliks transmembran `4×6TM` (S1–S6 + P-loop) untuk kanal ion, subunit pentamerik/tetramerik untuk reseptor, 7-TM serpentin untuk GPCR, rumus rangka kimia 2D untuk `8` neurotransmiter, sekuens motif residu untuk `6` neuropeptida, mekanisme pompa stoikiometrik untuk `7` transporter, arsitektur domain kinase untuk `8` protein sinyal, dan kompleks 4-heliks untuk `3` protein SNARE/vesikel.
- **Lokasi File Target:** `public/assets/diagrams/molecular-topology/topo-mol-*.svg` (`65` SVG, `680×360`).
- **Dimana Dipasang Nanti:**
  - [MolecularPage.tsx](src/modules/m04-molecular/MolecularPage.tsx): Tab *"Structural Topology & Subunits"*.
  - [SynapticPage.tsx](src/modules/m05-synaptic/SynapticPage.tsx): Kartu visual protein pra/pascasinaptik & neurotransmiter.
  - [KnowledgePage.tsx](src/modules/m12-knowledge-library/KnowledgePage.tsx): Halaman detail `/knowledge/MOL-*`.

### W5-05 · Bundel Traktografi Serabut Putih 3D DTI (`16` `.glb` + `16` `.streamlines.json` = `32` File)
- **Mengapa Dibutuhkan:** Studio A belum memiliki layer traktografi serabut putih (*white-matter fiber bundles*) berpewarnaan arah DTI standar RGB (`Merah = Kiri–Kanan`, `Hijau = Anterior–Posterior`, `Biru = Superior–Inferior`) lengkap dengan data koordinat streamline MNI152 + nilai *Fractional Anisotropy (FA)* & *Mean Diffusivity (MD)* untuk traktometri.
- **Lokasi File Target:**
  - `public/assets/models/studio-a/tractography/tract-*.glb` (`16` mesh bundel multi-serabut 3D)
  - `public/assets/samples/tractography/tract-*.streamlines.json` (`16` JSON koordinat polyline MNI152 + skalar FA/MD)
- **Dimana Dipasang Nanti:**
  - [StudioABrain.tsx](src/studios/StudioABrain.tsx): Toggle layer *"White-Matter Tractography (DTI)"*.
  - [ConnectomicsPage.tsx](src/modules/m06-connectomics/ConnectomicsPage.tsx): Overlay traktus struktural di atas matriks SC/FC.
  - [NeuroanatomyPage.tsx](src/modules/m02-neuroanatomy/NeuroanatomyPage.tsx): Inspeksi traktus asosiasi, komisura & proyeksi.

### W5-06 · Mesh 3D Nukleus Subkortikal HD & Loop Basal Ganglia–Thalamus (`16` `.glb`)
- **Mengapa Dibutuhkan:** Saat pengguna mengaktifkan *Glass-Brain Mode* (korteks transparan) di Studio A atau mempelajari loop motorik Basal Ganglia–Thalamus–Korteks & sistem limbik, diperlukan mesh 3D subkortikal beresolusi tinggi dan terpisah bilateral (`Caudate`, `Putamen`, `GPe/GPi`, `STN`, `Substantia Nigra`, `Thalamus`, `Hippocampus CA1–CA3–DG`, `Amygdala`, `Nucleus Accumbens`, `Hypothalamus–Pituitary`).
- **Lokasi File Target:** `public/assets/models/studio-a/subcortical-hd/subcort-*.glb` (`16` GLB).
- **Dimana Dipasang Nanti:**
  - [StudioABrain.tsx](src/studios/StudioABrain.tsx): Mode *"Deep Brain / Subcortical Glass View"*.
  - [SystemsPage.tsx](src/modules/m09-systems/SystemsPage.tsx): Visualisasi loop motorik (direct/indirect pathway) & limbik.
  - [NeuroanatomyPage.tsx](src/modules/m02-neuroanatomy/NeuroanatomyPage.tsx): Pemilihan struktur dalam dengan BVH raycast ([bvh.ts](src/studios/common/bvh.ts)).

### W5-07 · Model 3D Spina Dendritik & Kompartemen Subseluler (`12` `.glb`) + Morfologi Kabel Rall 3/2 (`12` `.swc`) (`24` File)
- **Mengapa Dibutuhkan:** Memperkaya Studio B (Seluler) dan Studio C (Sinaptik) dengan anatomi mikro spina dendritik (`mushroom`, `thin`, `stubby`, `filopodium`, `branched`), `AIS`, `Node of Ranvier`, `mitochondrion cristae`, `spine apparatus ER`, dan `astrocytic cradle`, plus `12` file morfologi `.swc` berkalibrasi hukum diameter Rall $d^{3/2}$ khusus untuk eksperimen persamaan kabel (`MODEL-010`).
- **Lokasi File Target:**
  - `public/assets/models/studio-b/spines-and-compartments/*.glb` (`12` GLB)
  - `public/assets/models/swc-compartments/cable-*.swc` (`12` SWC standar NeuroMorpho)
- **Dimana Dipasang Nanti:**
  - [StudioBCellular.tsx](src/studios/StudioBCellular.tsx) & [CellularPage.tsx](src/modules/m03-cellular/CellularPage.tsx): Pemilih morfologi kompartemen & overlay organel.
  - [StudioCSynaptic.tsx](src/studios/StudioCSynaptic.tsx) & [SynapticPage.tsx](src/modules/m05-synaptic/SynapticPage.tsx): Inspeksi morfologi spina pascasinaptik (LTP structural remodeling).
  - [cable.ts](src/kernels/models/cable.ts): Dataset geometri kabel untuk `MODEL-010` & `VAL-CABLE-001`.

### W5-08 · Dek Flashcard *Spaced-Repetition* JSON & Anki/Quizlet TSV (`30` File = `375` Kartu Belajar)
- **Mengapa Dibutuhkan:** Wave 4 menyediakan `15` kuis pilihan ganda; pelajar dan dosen juga membutuhkan kartu *active recall* berjadwal (*spaced repetition* SM-2) yang bisa dijalankan di dalam web maupun langsung diimpor ke **Anki** atau **Quizlet**. Total `15` dek (`MOD-01`..`12` + `3` Digital Twin) × `25` kartu = **`375` flashcard ilmiah terverifikasi**.
- **Lokasi File Target:**
  - `public/assets/flashcards/json/deck-*.json` (`15` dek JSON terstruktur)
  - `public/assets/flashcards/anki-tsv/deck-*.tsv` (`15` dek tab-separated siap impor Anki)
- **Dimana Dipasang Nanti:**
  - [KnowledgePage.tsx](src/modules/m12-knowledge-library/KnowledgePage.tsx): Mode *"Flashcard Active Recall"*.
  - [ObservatoryPage.tsx](src/modules/m01-observatory/ObservatoryPage.tsx): Tombol *"Download Anki Deck (.tsv)"* per modul.
  - [USER_JOURNEYS.md](docs/01-product/USER_JOURNEYS.md): Alur belajar mandiri mahasiswa.

### W5-09 · Poster Dinding Referensi Ilmiah A3 Resolusi Tinggi (`12` SVG `1400×990`)
- **Mengapa Dibutuhkan:** Berbeda dari kartu entitas individual atau poster domain tunggal, poster dinding A3 lintas-domain (*wall charts*) merangkum keseluruhan taksonomi pada satu lembar cetak laboratorium atau proyektor ruang kuliah — misalnya *Periodic Table of 28 Models*, *Nine-Scale Brain Ruler L1–L9*, *65-Molecule Classification Tree*, *Cranial Nerves Clinical Matrix*, *EEG Frequency Bands*, dan *Solver Stability Guide*.
- **Lokasi File Target:** `public/assets/posters/wall-charts/chart-*.svg` (`12` SVG `1400×990`).
- **Dimana Dipasang Nanti:**
  - [ResearchPage.tsx](src/modules/m12-knowledge-library/ResearchPage.tsx): Galeri *"Printable A3 Lab Wall Charts"*.
  - [ObservatoryPage.tsx](src/modules/m01-observatory/ObservatoryPage.tsx) & [LandingPage.tsx](src/modules/m00-landing/LandingPage.tsx): Peta besar referensi cepat.
  - [SCIENTIFIC_KNOWLEDGE_LIBRARY.md](docs/10-knowledge-architecture/SCIENTIFIC_KNOWLEDGE_LIBRARY.md).

### W5-10 · Spesifikasi Toleransi Validasi (`19` JSON) & Kurva Konvergensi Solver `log(dt)` (`19` SVG) (`38` File)
- **Mengapa Dibutuhkan:** `src/kernels/validation/cases.ts` menguji `19` kasus validasi (`VAL-HH-001` .. `VAL-GRAPH-001`). Menyediakan spesifikasi toleransi *machine-readable* (`.spec.json`) bersama grafik diagnostik orde konvergensi numerik ($\log \Delta t$ vs $\log \|	ext{err}\|$ untuk FE $O(\Delta t)$, RK2 $O(\Delta t^2)$, RK4 $O(\Delta t^4)$, Rush–Larsen) memperkuat audit ilmiah `ADR-007` dan `SCIENTIFIC_AND_NUMERICAL_QA.md`.
- **Lokasi File Target:**
  - `public/assets/validation/specs/val-*.spec.json` (`19` JSON toleransi & referensi analitik)
  - `public/assets/validation/convergence/conv-val-*.svg` (`19` SVG kurva log-log konvergensi solver)
- **Dimana Dipasang Nanti:**
  - [cases.ts](src/kernels/validation/cases.ts) & [run-benchmarks.mjs](scripts/run-benchmarks.mjs): Referensi batas lulus validasi otomatis.
  - [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx): Panel *"Numerical Validation & Convergence Proof"*.
  - [SCIENTIFIC_AND_NUMERICAL_QA.md](docs/14-quality-and-validation/SCIENTIFIC_AND_NUMERICAL_QA.md).

### W5-11 · Protokol Gelombang Stimulus Lab (`10` SVG + `10` JSON = `20` File)
- **Mengapa Dibutuhkan:** [stimulus.ts](src/kernels/core/stimulus.ts) mendukung berbagai protokol injeksi arus/tegangan (step, pulse-train, paired-pulse, ramp, sine, ZAP chirp, OU noise, theta-burst, Poisson barrage, voltage-clamp staircase). Paket ini menyediakan kartu pratinjau gelombang visual + template JSON siap pakai di pemilih stimulus.
- **Lokasi File Target:**
  - `public/assets/cards/stimuli/stim-*.svg` (`10` SVG kartu gelombang berlabel parameter)
  - `public/assets/samples/stimuli/stim-*.json` (`10` JSON konfigurasi protokol stimulus)
- **Dimana Dipasang Nanti:**
  - [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx): Kartu visual pemilih stimulus.
  - [ScientificParameterControl.tsx](src/components/ui/ScientificParameterControl.tsx): Tooltip bentuk gelombang stimulus.
  - [stimulus.ts](src/kernels/core/stimulus.ts): Preset protokol uji standar.

### W5-12 · Banner `6` Jalur Model (`MODEL_TRACKS`) & `12` Silabus Praktikum LMS (`18` File)
- **Mengapa Dibutuhkan:** [learningPath.ts](src/data/learningPath.ts) mengelompokkan `28` model ke dalam `6` *Model Tracks* (`Single neuron`, `Synapses`, `Populations & rhythms`, `Spiking networks`, `Learning & plasticity`, `Whole-brain networks`) — belum ada banner visual track-nya! Sementara `12` file silabus JSON (tujuan pembelajaran Taksonomi Bloom, prasyarat, daftar model/eksperimen/kuis/flashcard/notebook, estimasi waktu, dan rubrik penilaian) memungkinkan dosen langsung mengadopsi CORTEXIA di LMS (Canvas/Moodle/Google Classroom).
- **Lokasi File Target:**
  - `public/assets/banners/model-tracks/track-01-neuron.svg` .. `track-06-connectome.svg` (`6` SVG)
  - `public/assets/curriculum/syllabi/syllabus-mod-01.json` .. `syllabus-mod-12.json` (`12` JSON)
- **Dimana Dipasang Nanti:**
  - [learningPath.ts](src/data/learningPath.ts) & [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx): Kartu header 6 jalur model.
  - [ObservatoryPage.tsx](src/modules/m01-observatory/ObservatoryPage.tsx) & [ResearchPage.tsx](src/modules/m12-knowledge-library/ResearchPage.tsx): Unduh *"Educator Syllabus & Rubric Pack"*.

### W5-13 · Konfigurasi Deklaratif 3D Studio: Lighting, Tur Kamera & Clipping Plane (`28` JSON)
- **Mengapa Dibutuhkan:** Memisahkan parameter kamera, jalur animasi tur 3D (*Catmull-Rom keyframes*), rig pencahayaan studio PBR, dan posisi *clipping plane* anatomi dari kode TypeScript agar 4 studio 3D mudah dikalibrasi, diuji ulang, dan dibagikan sebagai preset deklaratif.
- **Lokasi File Target:** `public/assets/config/studios/` (`4` `lighting-studio-*.json` + `16` `cam-tour-*.json` + `8` `clip-*.json`).
- **Dimana Dipasang Nanti:**
  - [StudioViewport.tsx](src/studios/common/StudioViewport.tsx): Loader rig lighting & interpolator tur kamera.
  - [StudioABrain.tsx](src/studios/StudioABrain.tsx), [StudioBCellular.tsx](src/studios/StudioBCellular.tsx), [StudioCSynaptic.tsx](src/studios/StudioCSynaptic.tsx), [StudioDNetwork.tsx](src/studios/StudioDNetwork.tsx).

### W5-14 · Paket Design System Tokens W3C, `6` Tema CSS Aksesibel, Colormap LUT & Spec Sheets (`12` File)
- **Mengapa Dibutuhkan:** [tokens.css](src/styles/tokens.css) saat ini baru menyediakan satu tema gelap. Wave 5 melengkapinya dengan token standar **W3C Design Tokens JSON**, `6` tema CSS siap pasang (**Dark Observatory**, **Light Clinical/Print**, **WCAG 2.2 AAA High-Contrast**, **Deuteranopia-Safe**, **Tritanopia-Safe**, **OLED Midnight**), tabel 256-stop colormap perseptual JSON untuk [palette.ts](src/components/charts/palette.ts), serta `4` lembar spesifikasi visual design system.
- **Lokasi File Target:** `public/assets/themes/` (`12` file).
- **Dimana Dipasang Nanti:**
  - [tokens.css](src/styles/tokens.css) & [AppShell.tsx](src/components/shell/AppShell.tsx): Pengalih tema & mode aksesibilitas (`Theme / Contrast Switcher`).
  - [palette.ts](src/components/charts/palette.ts): Sumber palet warna ilmiah bebas *rainbow/jet*.
  - [DESIGN_SYSTEM.md](docs/13-ui-ux/DESIGN_SYSTEM.md) & [ACCESSIBILITY.md](docs/13-ui-ux/ACCESSIBILITY.md).

### W5-15 · *Datasheets for Datasets* (`22` SVG) & Metadata DataCards JSON-LD (`22` JSON) (`44` File)
- **Mengapa Dibutuhkan:** Memenuhi standar transparansi `ADR-012` (*Scientific Provenance & Licensing Enforcement*) dan kerangka Gebru et al. (*Datasheets for Datasets*) untuk seluruh `22` dataset (`DSET-001`..`DSET-022`): asal data, lisensi, modalitas, ukuran, keterbatasan non-klinis, dan format atribusi otomatis.
- **Lokasi File Target:**
  - `public/assets/cards/datasheets/datasheet-dset-001.svg` .. `022.svg` (`22` SVG)
  - `public/assets/exports/datacards/dset-001.datacard.json` .. `022.datacard.json` (`22` JSON-LD DataCards)
- **Dimana Dipasang Nanti:**
  - [ResearchPage.tsx](src/modules/m12-knowledge-library/ResearchPage.tsx) & [AnalyticsPage.tsx](src/modules/m11-analytics/AnalyticsPage.tsx): Modal *"Dataset Provenance & License Datasheet"*.
  - [ProvenanceBadge.tsx](src/components/ui/ProvenanceBadge.tsx): Tautan langsung ke kartu lisensi dataset.
  - [DATA_PROVENANCE_AND_LICENSES.md](docs/11-data-and-research/DATA_PROVENANCE_AND_LICENSES.md).

### W5-16 · Montase Elektroda EEG 10–20/10–10 & Template Topomap Kepala (`16` File = `8` JSON + `8` SVG)
- **Mengapa Dibutuhkan:** Melengkapi rekaman 19-ch EEG Wave 4 dengan koordinat elektroda standar 2D polar & 3D MNI scalp (`19ch`, `21ch`, `32ch`, `64ch`, `BioSemi-64`, `PSG EOG/EMG`, `Double-Banana Bipolar`, `Average Reference Weights`) plus `8` peta topografis kepala (*scalp topomap*) referensi untuk Alpha Eyes-Closed, Sleep N2 Spindles, N3 Delta, P300 ERP, dan Motor Imagery ERD.
- **Lokasi File Target:** `public/assets/montages/eeg/` (`8` `.json` + `8` `.svg`).
- **Dimana Dipasang Nanti:**
  - [AnalyticsPage.tsx](src/modules/m11-analytics/AnalyticsPage.tsx) & [HeatmapCanvas.tsx](src/components/charts/HeatmapCanvas.tsx): Renderer *EEG Topographic Head Map*.
  - [NeurophysiologyPage.tsx](src/modules/m07-neurophysiology/NeurophysiologyPage.tsx): Referensi penempatan elektroda 10–20 & rantai bipolar.

### W5-17 · Potret Ruang Fase 2D (*Phase-Plane Nullcline & Vector Field*) (`28` SVG)
- **Mengapa Dibutuhkan:** Berbeda dari peta heatmap sapuan parameter `W4-08`, potret ruang fase menampilkan medan vektor gradien $(\dot{V}, \dot{w})$ atau $(\dot{E}, \dot{I})$, garis nullcline, titik tetap (stabil/tidak stabil/pelana), separatrix, dan orbit siklus batas (*limit cycle*) untuk setiap model `MODEL-001` s/d `MODEL-028`.
- **Lokasi File Target:** `public/assets/diagrams/phase-planes/phase-model-001.svg` .. `phase-model-028.svg` (`28` SVG).
- **Dimana Dipasang Nanti:**
  - [PhasePlanePlot.tsx](src/components/charts/PhasePlanePlot.tsx): Overlay referensi analitik & state pratinjau sebelum simulasi berjalan.
  - [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx): Panduan dinamika bifurkasi per model.

### W5-18 · Flowchart Protokol Eksperimen & Timeline Perturbasi (`42` SVG)
- **Mengapa Dibutuhkan:** Memberikan diagram protokol eksperimen standar (*Baseline → Perturbation/Stimulus → Recording/Readout → Validation Gate `VAL-*`*) secara 1-to-1 untuk seluruh `42` eksperimen (`EXP-001`..`EXP-042`) agar mahasiswa segera memahami desain variabel bebas, kontrol, dan metrik luaran sebelum menekan tombol *Run*.
- **Lokasi File Target:** `public/assets/diagrams/experiment-protocols/proto-exp-001.svg` .. `proto-exp-042.svg` (`42` SVG).
- **Dimana Dipasang Nanti:**
  - [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx) & [DigitalTwinPage.tsx](src/modules/m08-comp-lab/DigitalTwinPage.tsx): Header protokol eksperimen aktif.
  - [run.ts](src/kernels/experiments/run.ts) & [EXPERIMENT_FRAMEWORK_AND_REPRODUCIBILITY.md](docs/11-data-and-research/EXPERIMENT_FRAMEWORK_AND_REPRODUCIBILITY.md).

### W5-19 · Subgraf Ego-Network Top `24` Hub Knowledge Graph (`24` SVG + `24` JSON = `48` File)
- **Mengapa Dibutuhkan:** Knowledge Graph CORTEXIA memiliki `774` node dan `3.451` edge. Node hub berderajat tertinggi (seperti `ANAT-CEREBRAL-CORTEX`, `REF-KANDEL-2021`, `MODEL-001`, `SYS-MOTOR`, dll.) membutuhkan *precomputed radial ego-network layouts* agar terbuka seketika (`< 5 ms`, nol kalkulasi force-layout) di Knowledge Library dan UCES Inspector.
- **Lokasi File Target:**
  - `public/assets/graphs/ego-hubs/ego-<hub-slug>.svg` (`24` diagram subgraf ego radial berlabel relasi)
  - `public/assets/graphs/ego-hubs/ego-<hub-slug>.json` (`24` data koordinat `(x, y)` + adjacency terhitung dari `knowledge-graph.json`)
- **Dimana Dipasang Nanti:**
  - [KnowledgePage.tsx](src/modules/m12-knowledge-library/KnowledgePage.tsx): Preview cepat jejaring relasi entitas hub.
  - [UCESInspectorDrawer.tsx](src/components/uces/UCESInspectorDrawer.tsx): Tab *"Connected Knowledge Graph"*.
  - [KNOWLEDGE_GRAPH_SPECIFICATION.md](docs/10-knowledge-architecture/KNOWLEDGE_GRAPH_SPECIFICATION.md).

### W5-20 · Diagram Arsitektur Rekayasa, Worker Protocol, CI/CD, Testing, Security & Roadmap (`16` SVG)
- **Mengapa Dibutuhkan:** Melengkapi `16` dokumen teknis inti di `docs/09` s/d `docs/16` yang saat ini seluruhnya berupa teks/tabel Markdown tanpa diagram arsitektur visual (termasuk sekuens protokol Web Worker [protocol.ts](src/workers/protocol.ts), budget frame 16,6 ms, piramida uji 5-tier, pemecahan chunk Vite, alur restorasi 404 GitHub Pages, dan roadmap 6 fase).
- **Lokasi File Target:** `public/assets/docs-media/engineering/eng-*.svg` (`16` SVG).
- **Dimana Dipasang Nanti:**
  - Disematkan langsung di `docs/09..16/*.md` (daftar pemetaan 1-to-1 pada Lampiran D).
  - [ResearchPage.tsx](src/modules/m12-knowledge-library/ResearchPage.tsx): Tab *"Open Architecture & Reproducibility"*.

### W5-21 · Klip Video Showcase 4-Studio & Simulasi (`8` VP9 `.webm` + `8` Poster `1280×720` `.png` = `16` File)
- **Mengapa Dibutuhkan:** Menyediakan klip demo visual sinematik berdurasi `4–6 detik` (ringan, tanpa audio, *seamless loop*, VP9 WebM + poster HD `1280×720` PNG) untuk halaman depan, pratinjau studio saat GPU/WebGL masih memuat atau tidak didukung (`prefers-reduced-motion` fallback ke poster PNG), serta materi presentasi/README.
- **Lokasi File Target:** `public/assets/media/showcases/showcase-*.webm` (`8` VP9 WebM) + `showcase-*-poster.png` (`8` PNG `1280×720`).
- **Dimana Dipasang Nanti:**
  - [LandingPage.tsx](src/modules/m00-landing/LandingPage.tsx): Carousel demo interaktif 4-Studio & Analitik.
  - [ObservatoryPage.tsx](src/modules/m01-observatory/ObservatoryPage.tsx) & [ErrorBoundary.tsx](src/components/ui/ErrorBoundary.tsx): Fallback visual jika WebGL tidak tersedia.

### W5-22 · Paket i18n Glosarium (`4` Bahasa), Peta Shortcut (`4`), Sitasi Akademik (`4`) & PWA/OpenSearch (`2`) (`14` File)
- **Mengapa Dibutuhkan:** Membuka aksesibilitas global (lokalisasi istilah ilmiah `EN / ID / ES / DE`), produktivitas *power-user* & tablet (4 kartu peta pintasan keyboard & gestur sentuh), kemudahan sitasi riset (`CITATION.cff` standar GitHub/Zenodo + daftar sitasi jadi format APA 7, IEEE & Nature untuk `82 REF-*`), serta deskriptor siap pasang `manifest.webmanifest` (PWA) & `opensearch-cortexia.xml` (pencarian omnibox browser).
- **Lokasi File Target:** `public/assets/i18n-and-ux/` (`14` file).
- **Dimana Dipasang Nanti:**
  - [AppShell.tsx](src/components/shell/AppShell.tsx) & [CommandSearchModal.tsx](src/components/shell/CommandSearchModal.tsx): Modal pintasan `?` & pengalih bahasa istilah.
  - [ResearchPage.tsx](src/modules/m12-knowledge-library/ResearchPage.tsx): Panel *"Cite This Platform & References (CFF / APA7 / IEEE / Nature)"*.
  - [index.html](index.html) (opsional saat fase pemasangan): `<link rel="manifest">` & `<link rel="search" type="application/opensearchdescription+xml">`.

---

## 4. Matriks Cepat Pemasangan per Modul & Komponen CORTEXIA

| Target Modul / Komponen Kode Sumber | Kategori Wave 5 Terkait | Fungsi Pemasangan |
|---|---|---|
| [LandingPage.tsx](src/modules/m00-landing/LandingPage.tsx) | `W5-21`, `W5-09` | Carousel video showcase 4-studio VP9 + poster HD fallback |
| [ObservatoryPage.tsx](src/modules/m01-observatory/ObservatoryPage.tsx) | `W5-08`, `W5-09`, `W5-12`, `W5-21` | Wall chart 9-skala, dek Anki, silabus LMS, demo zoom L1→L9 |
| [NeuroanatomyPage.tsx](src/modules/m02-neuroanatomy/NeuroanatomyPage.tsx) + [StudioABrain.tsx](src/studios/StudioABrain.tsx) | `W5-05`, `W5-06`, `W5-13` | Layer traktografi 3D DTI (`16`), nukleus subkortikal HD (`16`), tur kamera & clipping plane |
| [CellularPage.tsx](src/modules/m03-cellular/CellularPage.tsx) + [StudioBCellular.tsx](src/studios/StudioBCellular.tsx) | `W5-07`, `W5-13` | Spina dendritik/kompartemen 3D (`12`), SWC kabel Rall 3/2 (`12`), tur kamera seluler |
| [MolecularPage.tsx](src/modules/m04-molecular/MolecularPage.tsx) | `W5-03`, `W5-04`, `W5-09` | Kurva kinetika kanal/reseptor (`33`), topologi transmembran/kimia (`65`), pohon molekul A3 |
| [SynapticPage.tsx](src/modules/m05-synaptic/SynapticPage.tsx) + [StudioCSynaptic.tsx](src/studios/StudioCSynaptic.tsx) | `W5-03`, `W5-04`, `W5-07`, `W5-13` | Spina 3D, topologi SNARE/reseptor, kinetika NMDAR/AMPAR, kamera flythrough pori |
| [ConnectomicsPage.tsx](src/modules/m06-connectomics/ConnectomicsPage.tsx) + [StudioDNetwork.tsx](src/studios/StudioDNetwork.tsx) | `W5-05`, `W5-09`, `W5-13`, `W5-21` | Streamlines DTI MNI152 (`16`), poster teori graf A3, tur DK68/RSN, klip PLV |
| [NeurophysiologyPage.tsx](src/modules/m07-neurophysiology/NeurophysiologyPage.tsx) | `W5-03`, `W5-11`, `W5-16` | Kinetika kanal ion, protokol stimulus elektrofisiologi, montase & topomap EEG |
| [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx) + [PhasePlanePlot.tsx](src/components/charts/PhasePlanePlot.tsx) | `W5-01`, `W5-02`, `W5-10`, `W5-11`, `W5-12`, `W5-17`, `W5-18` | Ekspor 4 simulator (`112`), `106` preset `.cortexia.json`, `28` phase-plane, `42` protokol, `19` konvergensi, `6` track banner |
| [DigitalTwinPage.tsx](src/modules/m08-comp-lab/DigitalTwinPage.tsx) | `W5-08`, `W5-18`, `W5-21` | Protokol eksperimen EXP-040–042, flashcard Twin, klip showcase multi-skala |
| [SystemsPage.tsx](src/modules/m09-systems/SystemsPage.tsx) + [CognitivePage.tsx](src/modules/m10-cognitive/CognitivePage.tsx) | `W5-05`, `W5-06`, `W5-09` | Loop subkortikal HD 3D, traktus limbik/bahasa, poster dinding referensi |
| [AnalyticsPage.tsx](src/modules/m11-analytics/AnalyticsPage.tsx) + [HeatmapCanvas.tsx](src/components/charts/HeatmapCanvas.tsx) | `W5-15`, `W5-16`, `W5-21` | Montase & topomap EEG (`16`), Datasheets dataset (`44`), animasi topomap siklus tidur |
| [KnowledgePage.tsx](src/modules/m12-knowledge-library/KnowledgePage.tsx) + [UCESInspectorDrawer.tsx](src/components/uces/UCESInspectorDrawer.tsx) | `W5-04`, `W5-08`, `W5-19`, `W5-22` | Subgraf ego-network 24 hub KG (`48`), flashcard active recall (`30`), glosarium 4 bahasa |
| [ResearchPage.tsx](src/modules/m12-knowledge-library/ResearchPage.tsx) | `W5-01`, `W5-09`, `W5-10`, `W5-12`, `W5-15`, `W5-20`, `W5-22` | Hub ekspor simulator, wall charts A3, datasheets, silabus LMS, diagram arsitektur, CFF/APA7/IEEE/Nature |
| [AppShell.tsx](src/components/shell/AppShell.tsx) + [tokens.css](src/styles/tokens.css) + [palette.ts](src/components/charts/palette.ts) | `W5-14`, `W5-22` | Pengalih tema Dark/Light/WCAG AAA/Colorblind/OLED, peta shortcut keyboard/touch, manifest PWA |

---

## 5. Daftar Checklist QA Wajib Saat Produksi Wave 5

- [x] **Zero Collision Check:** Seluruh `770` file Wave 5 tidak menimpa 1 pun dari `3.315` file Wave 1–4 (gabungan tepat **`4.085` file**, `71,79 MB` di `public/assets/`).
- [x] **3D Geometry & Morphology Check:** Seluruh `44` `.glb` baru (`16` traktografi DTI + `16` subkortikal HD + `12` spina/kompartemen) lolos parse nyata `THREE.GLTFLoader` (`78` mesh, `71.076` tris); seluruh `12` `.swc` lulus validasi struktur pohon asiklik 7-kolom Rall 3/2.
- [x] **Cross-Simulator Code & XML Check:** Seluruh `28` NeuroML 2 `.nml` dan `28` SBML `.sbml.xml` valid XML; seluruh `28` Brian2 `.py` lulus Python `ast.parse()`; seluruh `28` `.m` valid sintaks MATLAB/Octave.
- [x] **SVG, PNG, Video & Structured Data Check:** Seluruh `293` SVG baru valid XML + `viewBox` + bebas `<script>` & tautan eksternal; seluruh `8` poster PNG lolos `Pillow.verify()` (`1280×720`); seluruh `8` video `.webm` lolos `ffprobe` (`vp9`, `640×360`); seluruh `267` JSON/JSON-LD/`.cortexia.json`/`.webmanifest` valid JSON; seluruh `15` Anki `.tsv` (`375` kartu), `6` `.css`, `1` `.cff`, `1` `.xml` OpenSearch, dan `3` `.txt` sitasi valid & non-kosong.
- [x] **Zero Source Code Drift:** Terverifikasi `git status --short`: `0` perubahan pada seluruh file tracked (`src/`, `index.html`, `registries/`, `public/data/`, `scripts/`, `docs/`, `reports/` tetap 100% utuh).

---

## 6. Lampiran Referensi Lengkap Path & Entitas Wave 5 (`770` File)

### Lampiran A — `16` Bundel Traktografi DTI (`W5-05`) & `16` Nukleus Subkortikal HD (`W5-06`)

| # | Traktus DTI (`W5-05`) | Kategori | Arah Warna DTI | Mesh 3D + Streamlines JSON |
|---:|---|---|---|---|
| 1 | **Corpus Callosum — Genu** | Commissural | `Red (L–R)` | `models/studio-a/tractography/tract-corpus-callosum-genu.glb` + `samples/tractography/tract-corpus-callosum-genu.streamlines.json` |
| 2 | **Corpus Callosum — Body** | Commissural | `Red (L–R)` | `models/studio-a/tractography/tract-corpus-callosum-body.glb` + `samples/tractography/tract-corpus-callosum-body.streamlines.json` |
| 3 | **Corpus Callosum — Splenium** | Commissural | `Red (L–R)` | `models/studio-a/tractography/tract-corpus-callosum-splenium.glb` + `samples/tractography/tract-corpus-callosum-splenium.streamlines.json` |
| 4 | **Corticospinal Tract (LH)** | Projection | `Blue (S–I)` | `models/studio-a/tractography/tract-corticospinal-lh.glb` + `samples/tractography/tract-corticospinal-lh.streamlines.json` |
| 5 | **Corticospinal Tract (RH)** | Projection | `Blue (S–I)` | `models/studio-a/tractography/tract-corticospinal-rh.glb` + `samples/tractography/tract-corticospinal-rh.streamlines.json` |
| 6 | **Arcuate Fasciculus (LH)** | Association | `Green/Arc` | `models/studio-a/tractography/tract-arcuate-fasciculus-lh.glb` + `samples/tractography/tract-arcuate-fasciculus-lh.streamlines.json` |
| 7 | **Arcuate Fasciculus (RH)** | Association | `Green/Arc` | `models/studio-a/tractography/tract-arcuate-fasciculus-rh.glb` + `samples/tractography/tract-arcuate-fasciculus-rh.streamlines.json` |
| 8 | **Superior Longitudinal Fasciculus (SLF)** | Association | `Green (A–P)` | `models/studio-a/tractography/tract-slf-superior-longitudinal.glb` + `samples/tractography/tract-slf-superior-longitudinal.streamlines.json` |
| 9 | **Inferior Longitudinal Fasciculus (ILF)** | Association | `Green (A–P)` | `models/studio-a/tractography/tract-ilf-inferior-longitudinal.glb` + `samples/tractography/tract-ilf-inferior-longitudinal.streamlines.json` |
| 10 | **Inferior Fronto-Occipital Fasciculus (IFOF)** | Association | `Green (A–P)` | `models/studio-a/tractography/tract-ifof-inferior-fronto-occipital.glb` + `samples/tractography/tract-ifof-inferior-fronto-occipital.streamlines.json` |
| 11 | **Uncinate Fasciculus** | Association | `Hooked A–P` | `models/studio-a/tractography/tract-uncinate-fasciculus.glb` + `samples/tractography/tract-uncinate-fasciculus.streamlines.json` |
| 12 | **Cingulum Bundle** | Limbic Association | `Green (C-Arc)` | `models/studio-a/tractography/tract-cingulum-bundle.glb` + `samples/tractography/tract-cingulum-bundle.streamlines.json` |
| 13 | **Fornix (Crura, Body & Columns)** | Limbic Projection | `Arch (A–P/S–I)` | `models/studio-a/tractography/tract-fornix-bilateral.glb` + `samples/tractography/tract-fornix-bilateral.streamlines.json` |
| 14 | **Optic Radiation (Geniculocalcarine)** | Projection | `Green/Lateral` | `models/studio-a/tractography/tract-optic-radiation.glb` + `samples/tractography/tract-optic-radiation.streamlines.json` |
| 15 | **Anterior Thalamic Radiation (ATR)** | Projection | `Green/Blue` | `models/studio-a/tractography/tract-anterior-thalamic-radiation.glb` + `samples/tractography/tract-anterior-thalamic-radiation.streamlines.json` |
| 16 | **Cerebellar Peduncles (SCP / MCP / ICP)** | Projection | `Blue/Red` | `models/studio-a/tractography/tract-cerebellar-peduncles.glb` + `samples/tractography/tract-cerebellar-peduncles.streamlines.json` |

#### A.2 — `16` Mesh 3D Nukleus Subkortikal HD (`models/studio-a/subcortical-hd/`)

| # | Struktur Subkortikal HD | Kelompok Fungsional | File Target |
|---:|---|---|---|
| 1 | **Caudate Nucleus (LH)** | Striatum / Basal Ganglia | `models/studio-a/subcortical-hd/subcort-caudate-lh.glb` |
| 2 | **Caudate Nucleus (RH)** | Striatum / Basal Ganglia | `models/studio-a/subcortical-hd/subcort-caudate-rh.glb` |
| 3 | **Putamen (LH)** | Striatum / Basal Ganglia | `models/studio-a/subcortical-hd/subcort-putamen-lh.glb` |
| 4 | **Putamen (RH)** | Striatum / Basal Ganglia | `models/studio-a/subcortical-hd/subcort-putamen-rh.glb` |
| 5 | **Globus Pallidus GPe/GPi (LH)** | Basal Ganglia Output | `models/studio-a/subcortical-hd/subcort-globus-pallidus-lh.glb` |
| 6 | **Globus Pallidus GPe/GPi (RH)** | Basal Ganglia Output | `models/studio-a/subcortical-hd/subcort-globus-pallidus-rh.glb` |
| 7 | **Subthalamic Nucleus (STN, Bilateral)** | Indirect Motor Pathway Hub | `models/studio-a/subcortical-hd/subcort-stn-bilateral.glb` |
| 8 | **Substantia Nigra (SNc / SNr)** | Midbrain Dopaminergic / Output Hub | `models/studio-a/subcortical-hd/subcort-substantia-nigra.glb` |
| 9 | **Thalamic Nuclear Complex (LH)** | Sensory-Motor Relay | `models/studio-a/subcortical-hd/subcort-thalamus-nuclei-lh.glb` |
| 10 | **Thalamic Nuclear Complex (RH)** | Sensory-Motor Relay | `models/studio-a/subcortical-hd/subcort-thalamus-nuclei-rh.glb` |
| 11 | **Hippocampal Subfields CA1–CA3–DG (LH)** | Episodic Memory Archicortex | `models/studio-a/subcortical-hd/subcort-hippocampus-subfields-lh.glb` |
| 12 | **Hippocampal Subfields CA1–CA3–DG (RH)** | Episodic Memory Archicortex | `models/studio-a/subcortical-hd/subcort-hippocampus-subfields-rh.glb` |
| 13 | **Amygdala Basolateral/Central Complex (LH)** | Affective Salience Hub | `models/studio-a/subcortical-hd/subcort-amygdala-nuclei-lh.glb` |
| 14 | **Amygdala Basolateral/Central Complex (RH)** | Affective Salience Hub | `models/studio-a/subcortical-hd/subcort-amygdala-nuclei-rh.glb` |
| 15 | **Nucleus Accumbens (Ventral Striatum)** | Reward & Motivation Hub | `models/studio-a/subcortical-hd/subcort-nucleus-accumbens.glb` |
| 16 | **Hypothalamus–Pituitary Neuroendocrine Axis** | Autonomic & Endocrine Control | `models/studio-a/subcortical-hd/subcort-hypothalamus-pituitary.glb` |

### Lampiran B — `12` Spina/Kompartemen 3D & `12` Kabel SWC (`W5-07`), `12` Wall Chart A3 (`W5-09`) & `10` Stimulus (`W5-11`)

| # | Spina / Kompartemen 3D (`W5-07a`) | Morfologi Kabel Rall 3/2 (`W5-07b`) |
|---:|---|---|
| 1 | `spine-mushroom-mature.glb` — Mature Mushroom Dendritic Spine (Large PSD-95 Head) | `cable-l5-pyramidal-rall-matched.swc` — L5 Pyramidal Multi-Compartment (Rall 3/2 Matched Branches) |
| 2 | `spine-thin-learning.glb` — Thin Plastic Dendritic Spine (High NMDAR/AMPAR Ratio) | `cable-l23-pyramidal-canonical.swc` — L2/3 Superficial Pyramidal Multi-Compartment |
| 3 | `spine-stubby-immature.glb` — Stubby Neckless Dendritic Spine (Low Electrical Resistance) | `cable-ca1-pyramidal-schaffer.swc` — Hippocampal CA1 Pyramidal (Stratum Radiatum + Oriens) |
| 4 | `spine-filopodium-motile.glb` — Motile Dendritic Filopodium (Synaptogenesis Explorer) | `cable-ca3-pyramidal-thorny.swc` — Hippocampal CA3 Pyramidal (Thorny Excrescences) |
| 5 | `spine-branched-doublehead.glb` — Branched Double-Headed Spine (Shared Neck Compartmentalization) | `cable-dg-granule-bipolar.swc` — Dentate Gyrus Granule Cell (Conical Molecular Arbor) |
| 6 | `comp-axon-initial-segment.glb` — Axon Initial Segment (AIS — Dense Nav1.6 / Ankyrin-G) | `cable-purkinje-planar-arbor.swc` — Cerebellar Purkinje Cell (Planar High-Order Dendritic Fan) |
| 7 | `comp-node-of-ranvier.glb` — Node of Ranvier & Paranodal Septate Junctions | `cable-pv-basket-multipolar.swc` — Parvalbumin+ Fast-Spiking Basket Interneuron |
| 8 | `comp-presynaptic-active-zone.glb` — Presynaptic Active Zone with Docked Vesicle Grid | `cable-sst-martinotti-ascending.swc` — Somatostatin+ Martinotti Cell (L1 Ascending Axon) |
| 9 | `comp-mitochondrion-cristae.glb` — Neuronal Mitochondrion Cutaway (Cristae & ATP Synthase) | `cable-striatal-msn-radiate.swc` — Striatal Medium Spiny Neuron (Radial Spiny Dendrites) |
| 10 | `comp-spine-apparatus-er.glb` — Smooth Endoplasmic Reticulum Spine Apparatus (Ca2+ Store) | `cable-thalamic-tc-bushy.swc` — Thalamocortical Relay Neuron (Bushy Tufted Dendrites) |
| 11 | `comp-astrocytic-cradle.glb` — Perisynaptic Astrocytic Process Cradle (EAAT2 / Tripartite) | `cable-spinal-alpha-motoneuron.swc` — Spinal Alpha Motoneuron (Extensive Multipole Tree) |
| 12 | `comp-microglial-process.glb` — Surveying Ramified Microglial Process & C1q/CR3 Contact | `cable-unbranched-cylinder-val.swc` — Canonical Uniform Passive Cylinder (VAL-CABLE-001 Benchmark) |

#### B.2 — `12` Poster Dinding Referensi A3 (`posters/wall-charts/`)

| # | Judul Wall Chart A3 (`1400×990`) | File Target |
|---:|---|---|
| 1 | **Nine-Scale Spatial & Temporal Hierarchy of the Nervous System (L1–L9)** | `posters/wall-charts/chart-nine-scale-brain-hierarchy.svg` |
| 2 | **Periodic Table of All 28 CORTEXIA Computational Models (Tracks 1–6)** | `posters/wall-charts/chart-28-models-periodic-table.svg` |
| 3 | **Taxonomic Wall Chart of All 65 Channels, Receptors, Transmitters & Pathways** | `posters/wall-charts/chart-65-molecules-classification-tree.svg` |
| 4 | **Cranial Nerves CN I–XII Origin Nuclei, Foramina & Functional Modalities** | `posters/wall-charts/chart-12-cranial-nerves-clinical-matrix.svg` |
| 5 | **Canonical Six-Layer Neocortical Laminar Microcircuit & Cell-Type Map** | `posters/wall-charts/chart-cortical-layers-l1-l6-laminar-map.svg` |
| 6 | **Human EEG Frequency Bands (Delta → High-Gamma), Generators & Sleep States** | `posters/wall-charts/chart-eeg-frequency-bands-and-states.svg` |
| 7 | **Numerical ODE/SDE Solver Decision Tree & Absolute Stability Regions** | `posters/wall-charts/chart-numerical-solvers-stability-guide.svg` |
| 8 | **Synaptic Plasticity Across Eight Orders of Magnitude (ms → Years)** | `posters/wall-charts/chart-synaptic-plasticity-timescales.svg` |
| 9 | **Neurovascular Unit, Astrocyte-Neuron Lactate Shuttle & BOLD Energetics** | `posters/wall-charts/chart-neurovascular-metabolic-coupling.svg` |
| 10 | **Connectome Graph-Theory Metrics (Efficiency, Rich-Club, Modularity, Small-World)** | `posters/wall-charts/chart-graph-theory-connectomics-atlas.svg` |
| 11 | **Morphological & Electrophysiological Taxonomy of All 30 CNS/PNS Cell Types** | `posters/wall-charts/chart-30-cell-types-morphology-roster.svg` |
| 12 | **CORTEXIA v1.0.0 End-to-End Scientific & Software System Architecture** | `posters/wall-charts/chart-cortexia-master-architecture-poster.svg` |

#### B.3 — `10` Protokol Stimulus Lab (`cards/stimuli/` + `samples/stimuli/`)

| # | Protokol Stimulus | Kernel Kind | File Target (SVG + JSON) |
|---:|---|---|---|
| 1 | **Constant Depolarizing Step Pulse (Rheobase & Threshold Test)** | `step` | `cards/stimuli/stim-step-rheobase.svg` + `samples/stimuli/stim-step-rheobase.json` |
| 2 | **20 Hz Periodic Square Pulse Train (Synaptic Entrainment)** | `pulse-train` | `cards/stimuli/stim-pulse-train-20hz.svg` + `samples/stimuli/stim-pulse-train-20hz.json` |
| 3 | **Paired-Pulse 50 ms ISI Protocol (STP Facilitation / Depression)** | `pulse-train` | `cards/stimuli/stim-paired-pulse-50ms.svg` + `samples/stimuli/stim-paired-pulse-50ms.json` |
| 4 | **Linear Current Ramp 0→400 pA (Continuous f–I Curve Sweep)** | `ramp` | `cards/stimuli/stim-linear-fi-ramp.svg` + `samples/stimuli/stim-linear-fi-ramp.json` |
| 5 | **10 Hz Alpha Sinusoidal Drive (Subthreshold Resonance)** | `sine` | `cards/stimuli/stim-sinusoidal-10hz.svg` + `samples/stimuli/stim-sinusoidal-10hz.json` |
| 6 | **1→50 Hz ZAP Linear Chirp (Membrane Impedance Profile |Z(f)|)** | `chirp` | `cards/stimuli/stim-zap-chirp-1-50hz.svg` + `samples/stimuli/stim-zap-chirp-1-50hz.json` |
| 7 | **Ornstein–Uhlenbeck Colored Synaptic Noise (In-Vivo High-Conductance)** | `ou-noise` | `cards/stimuli/stim-ou-in-vivo-noise.svg` + `samples/stimuli/stim-ou-in-vivo-noise.json` |
| 8 | **Theta-Burst Stimulation (5 Hz Bursts of 100 Hz — LTP Induction)** | `pulse-train` | `cards/stimuli/stim-theta-burst-tbs.svg` + `samples/stimuli/stim-theta-burst-tbs.json` |
| 9 | **Stochastic Poisson Excitatory/Inhibitory Spike Barrage** | `ou-noise` | `cards/stimuli/stim-poisson-barrage.svg` + `samples/stimuli/stim-poisson-barrage.json` |
| 10 | **Multi-Step Voltage-Clamp Staircase (−80 → +40 mV, I–V Curve)** | `step` | `cards/stimuli/stim-voltage-clamp-steps.svg` + `samples/stimuli/stim-voltage-clamp-steps.json` |

### Lampiran C — Top `24` Hub Knowledge Graph Ego-Networks (`W5-19`, Audited dari `knowledge-graph.json`)

| # | Entity ID | Label Kanonis | Kategori | Skala | Derajat KG | File Target (`graphs/ego-hubs/`) |
|---:|---|---|---|---|---:|---|
| 1 | `REF-TNA-FIPAT` | Federative International Programme for Anatomical Terminology (FIPAT) (2017) | `SCIENTIFIC_REFERENCE` | `L9` | **139** | `ego-ref-tna-fipat.svg` + `.json` |
| 2 | `REF-DESIKAN-2006` | Desikan, R. S., Ségonne, F., Fischl, B., et al. (2006) | `SCIENTIFIC_REFERENCE` | `L9` | **123** | `ego-ref-desikan-2006.svg` + `.json` |
| 3 | `REF-KANDEL-2021` | Kandel, E. R., Koester, J. D., Mack, S. H., & Siegelbaum, S. A. (2021) | `SCIENTIFIC_REFERENCE` | `L9` | **113** | `ego-ref-kandel-2021.svg` + `.json` |
| 4 | `MODEL-001` | Hodgkin-Huxley Conductance-Based Membrane Model | `MATHEMATICAL_MODEL` | `L3` | **88** | `ego-model-001.svg` + `.json` |
| 5 | `MODEL-017` | Wilson-Cowan Excitatory-Inhibitory Population Model | `MATHEMATICAL_MODEL` | `L6` | **72** | `ego-model-017.svg` + `.json` |
| 6 | `MODEL-021` | Brunel Sparse Balanced Recurrent E/I Spiking Network | `MATHEMATICAL_MODEL` | `L5` | **69** | `ego-model-021.svg` + `.json` |
| 7 | `MODEL-028` | Connectome Graph Diffusion & Structural-to-Functional Model | `MATHEMATICAL_MODEL` | `L8` | **66** | `ego-model-028.svg` + `.json` |
| 8 | `SYS-MOTOR` | Somatic Voluntary & Subcortical Motor Control System | `FUNCTIONAL_SYSTEM` | `L9` | **60** | `ego-sys-motor.svg` + `.json` |
| 9 | `REF-DAYAN-2001` | Dayan, P., & Abbott, L. F. (2001) | `SCIENTIFIC_REFERENCE` | `L9` | **58** | `ego-ref-dayan-2001.svg` + `.json` |
| 10 | `ANAT-TELENCEPHALON` | Telencephalon (Cerebrum) | `ANATOMICAL_STRUCTURE` | `L7` | **53** | `ego-anat-telencephalon.svg` + `.json` |
| 11 | `MODEL-024` | Pair-Based & Triplet Spike-Timing-Dependent Plasticity (STDP) | `MATHEMATICAL_MODEL` | `L4` | **50** | `ego-model-024.svg` + `.json` |
| 12 | `REF-SUDHOF-2013` | Südhof, T. C. (2013) | `SCIENTIFIC_REFERENCE` | `L9` | **46** | `ego-ref-sudhof-2013.svg` + `.json` |
| 13 | `ANAT-THALAMUS` | Thalamus | `ANATOMICAL_STRUCTURE` | `L7` | **46** | `ego-anat-thalamus.svg` + `.json` |
| 14 | `MODEL-018` | Jansen-Rit Cortical Column Neural Mass Model | `MATHEMATICAL_MODEL` | `L6` | **46** | `ego-model-018.svg` + `.json` |
| 15 | `MODEL-010` | Passive Cable & Multi-Compartment Rall Dendritic Model | `MATHEMATICAL_MODEL` | `L2` | **43** | `ego-model-010.svg` + `.json` |
| 16 | `MODEL-026` | Dopamine Reward-Prediction-Error (TD-RL) Three-Factor Model | `MATHEMATICAL_MODEL` | `L9` | **41** | `ego-model-026.svg` + `.json` |
| 17 | `SYS-VISUAL` | Visual System | `FUNCTIONAL_SYSTEM` | `L9` | **39** | `ego-sys-visual.svg` + `.json` |
| 18 | `MODEL-027` | Kuramoto Coupled Phase Oscillator Network | `MATHEMATICAL_MODEL` | `L8` | **39** | `ego-model-027.svg` + `.json` |
| 19 | `MODEL-023` | Rate-Based Hebbian, Oja PCA & BCM Plasticity Model | `MATHEMATICAL_MODEL` | `L4` | **39** | `ego-model-023.svg` + `.json` |
| 20 | `ANAT-MIDBRAIN` | Midbrain (Mesencephalon) | `ANATOMICAL_STRUCTURE` | `L7` | **38** | `ego-anat-midbrain.svg` + `.json` |
| 21 | `ANAT-PONS` | Pons | `ANATOMICAL_STRUCTURE` | `L7` | **37** | `ego-anat-pons.svg` + `.json` |
| 22 | `MODEL-005` | Current-Based Leaky Integrate-and-Fire (CUBA-LIF) | `MATHEMATICAL_MODEL` | `L3` | **37** | `ego-model-005.svg` + `.json` |
| 23 | `REF-GERSTNER-2014` | Gerstner, W., Kistler, W. M., Naud, R., & Paninski, L. (2014) | `SCIENTIFIC_REFERENCE` | `L9` | **37** | `ego-ref-gerstner-2014.svg` + `.json` |
| 24 | `REF-HH-1952` | Hodgkin, A. L., & Huxley, A. F. (1952) | `SCIENTIFIC_REFERENCE` | `L9` | **36** | `ego-ref-hh-1952.svg` + `.json` |

### Lampiran D — `16` Diagram Rekayasa Sistem (`W5-20`), `8` Klip Showcase (`W5-21`), `12` Tema (`W5-14`) & `14` Paket i18n/UX (`W5-22`)

| # | Diagram Rekayasa (`docs-media/engineering/`) | Dokumen Sumber Target | Deskripsi |
|---:|---|---|---|
| 1 | `eng-system-architecture-layers.svg` | [SYSTEM_ARCHITECTURE.md](docs/12-software-architecture/SYSTEM_ARCHITECTURE.md) | Four-Layer Platform Architecture (Registries, Workers, 4 Studios, UI Shell) |
| 2 | `eng-frontend-module-dependency-graph.svg` | [FRONTEND_ARCHITECTURE.md](docs/12-software-architecture/FRONTEND_ARCHITECTURE.md) | Lazy-Loaded Route & Module Dependency Graph (m00–m12) |
| 3 | `eng-worker-pool-protocol-sequence.svg` | [SIMULATION_AND_WORKER_ARCHITECTURE.md](docs/12-software-architecture/SIMULATION_AND_WORKER_ARCHITECTURE.md) | Web Worker Typed Message Protocol & Heartbeat Recovery Sequence |
| 4 | `eng-performance-frame-budget-16ms.svg` | [PERFORMANCE_ARCHITECTURE.md](docs/12-software-architecture/PERFORMANCE_ARCHITECTURE.md) | 16.6 ms (60 fps) Main-Thread & GPU Rendering Frame Budget Breakdown |
| 5 | `eng-security-privacy-local-sandbox.svg` | [SECURITY_AND_PRIVACY.md](docs/12-software-architecture/SECURITY_AND_PRIVACY.md) | Zero-Telemetry Client-Only Sandbox, CSP & Local CSV Privacy Boundary |
| 6 | `eng-test-strategy-pyramid.svg` | [TEST_STRATEGY.md](docs/14-quality-and-validation/TEST_STRATEGY.md) | 5-Tier Verification Pyramid (Gate 0 Schema → Unit → Validation → E2E → Soak) |
| 7 | `eng-acceptance-criteria-gates.svg` | [ACCEPTANCE_CRITERIA.md](docs/14-quality-and-validation/ACCEPTANCE_CRITERIA.md) | Release Readiness Gate Matrix Across 12 Scientific Modules |
| 8 | `eng-traceability-req-to-val-sankey.svg` | [TRACEABILITY_MATRIX.md](docs/14-quality-and-validation/TRACEABILITY_MATRIX.md) | 28 Requirements → 28 Models → 19 Validation Cases Traceability Flow |
| 9 | `eng-vite-build-chunk-splitting.svg` | [BUILD_CONFIGURATION.md](docs/15-deployment/BUILD_CONFIGURATION.md) | Vite Manual Chunk Splitting (three, katex, workers, per-module chunks) |
| 10 | `eng-cicd-release-pipeline.svg` | [CI_CD_AND_RELEASE_PROCESS.md](docs/15-deployment/CI_CD_AND_RELEASE_PROCESS.md) | GitHub Actions CI/CD Workflow (Audit → Typecheck → Build → Pages Deploy) |
| 11 | `eng-github-pages-spa-404-flow.svg` | [GITHUB_PAGES_DEPLOYMENT.md](docs/15-deployment/GITHUB_PAGES_DEPLOYMENT.md) | GitHub Pages Dual-Defense SPA Deep-Link Restoration Flow (/Cortexia/) |
| 12 | `eng-implementation-roadmap-phases.svg` | [IMPLEMENTATION_ROADMAP.md](docs/16-project-management/IMPLEMENTATION_ROADMAP.md) | Phase 0 → Phase 5 Delivery Milestones & Checkpoints Timeline |
| 13 | `eng-a11y-keyboard-focus-map.svg` | [ACCESSIBILITY.md](docs/13-ui-ux/ACCESSIBILITY.md) | WCAG 2.2 Keyboard Focus Order, Skip Links & Screen-Reader ARIA Landmarks |
| 14 | `eng-five-environments-layout-map.svg` | [APPLICATION_LAYOUT_AND_ENVIRONMENTS.md](docs/13-ui-ux/APPLICATION_LAYOUT_AND_ENVIRONMENTS.md) | Unified Five-Environment Shell Over 12 Scientific Modules |
| 15 | `eng-uces-3tier-interaction-flow.svg` | [UNIVERSAL_EXPLANATION_SYSTEM.md](docs/09-visualization/UNIVERSAL_EXPLANATION_SYSTEM.md) | UCES 3-Tier Explanation Flow (Hover Tooltip → Inspector Drawer → Detail Page) |
| 16 | `eng-multiscale-zoom-camera-ladder.svg` | [MULTI_SCALE_NAVIGATION.md](docs/09-visualization/MULTI_SCALE_NAVIGATION.md) | Continuous L1–L9 Multi-Scale Camera & LOD Transition Ladder |

#### D.2 — `8` Klip Showcase VP9 WebM + Poster HD (`media/showcases/`)

| # | Klip Showcase | File Target (`.webm` + `-poster.png`) |
|---:|---|---|
| 1 | **Studio A Glass-Brain 360° Orbit with Subcortical Nuclei Reveal** | `media/showcases/showcase-studio-a-glass-brain-orbit.webm` + `showcase-studio-a-glass-brain-orbit-poster.png` |
| 2 | **Studio A DTI White-Matter Tractography Signal Propagation** | `media/showcases/showcase-studio-a-tractography-flow.webm` + `showcase-studio-a-tractography-flow-poster.png` |
| 3 | **Studio B Saltatory Action Potential Along Myelinated Axon** | `media/showcases/showcase-studio-b-saltatory-ap.webm` + `showcase-studio-b-saltatory-ap-poster.png` |
| 4 | **Studio C Ca2+ Nanodomain, Vesicle Exocytosis & NMDAR Opening** | `media/showcases/showcase-studio-c-synaptic-vesicle-release.webm` + `showcase-studio-c-synaptic-vesicle-release-poster.png` |
| 5 | **Studio D 68-Region Connectome PLV Synchronization & Hub Lesion** | `media/showcases/showcase-studio-d-dk68-connectome-plv.webm` + `showcase-studio-d-dk68-connectome-plv-poster.png` |
| 6 | **Analytics 19-ch EEG Topomap Transition Across Sleep Stages** | `media/showcases/showcase-eeg-19ch-topomap-sleep-cycle.webm` + `showcase-eeg-19ch-topomap-sleep-cycle-poster.png` |
| 7 | **Computational Lab Phase-Plane Hopf Bifurcation Limit-Cycle Onset** | `media/showcases/showcase-phase-plane-hopf-bifurcation.webm` + `showcase-phase-plane-hopf-bifurcation-poster.png` |
| 8 | **Observatory Logarithmic Multi-Scale Zoom (L1 Channel → L7 Whole Brain)** | `media/showcases/showcase-multiscale-l1-to-l9-zoom.webm` + `showcase-multiscale-l1-to-l9-zoom-poster.png` |

#### D.3 — `12` Aset Tema & Design System (`themes/`) dan `14` Paket i18n/Shortcut/Sitasi/PWA (`i18n-and-ux/`)

- **`themes/` (`12`):** `cortexia-tokens-w3c.tokens.json`, `theme-dark-observatory.css`, `theme-light-clinical-print.css`, `theme-high-contrast-wcag-aaa.css`, `theme-deuteranopia-safe.css`, `theme-tritanopia-safe.css`, `theme-oled-midnight.css`, `palettes-scientific-colormaps.json`, `typography-scale-specimen.svg`, `color-contrast-wcag-matrix.svg`, `spacing-layout-grid-blueprint.svg`, `component-states-spec-sheet.svg`
- **`i18n-and-ux/` (`14`):** `glossary-en.json`, `glossary-id.json`, `glossary-es.json`, `glossary-de.json`, `shortcuts-global-navigation.svg`, `shortcuts-3d-studio-controls.svg`, `shortcuts-computational-lab.svg`, `shortcuts-touch-tablet-gestures.svg`, `CITATION.cff`, `cortexia-apa7-citations.txt`, `cortexia-ieee-citations.txt`, `cortexia-nature-citations.txt`, `manifest.webmanifest`, `opensearch-cortexia.xml`
- **`montages/eeg/` (`16`):** `montage-10-20-19ch.json`, `montage-10-20-21ch.json`, `montage-10-10-32ch.json`, `montage-10-10-64ch.json`, `montage-biosemi-64ch.json`, `montage-eog-emg-polysomnography.json`, `montage-bipolar-double-banana.json`, `montage-avg-reference-weights.json`, `topo-montage-10-20-19ch.svg`, `topo-montage-10-10-64ch.svg`, `topo-alpha-eyes-closed-10hz.svg`, `topo-sleep-n2-spindle-13hz.svg`, `topo-sleep-n3-delta-1hz.svg`, `topo-p300-parietal-erp.svg`, `topo-motor-imagery-erd-c4.svg`, `topo-double-banana-bipolar-chains.svg`
- **`config/studios/` (`28`):** `lighting-studio-a-brain.json`, `lighting-studio-b-cellular.json`, `lighting-studio-c-synaptic.json`, `lighting-studio-d-network.json`, `cam-tour-whole-brain-lobes.json`, `cam-tour-medial-callosum-sagittal.json`, `cam-tour-subcortical-basal-ganglia.json`, `cam-tour-limbic-hippocampus-amygdala.json`, `cam-tour-brainstem-cranial-nerves.json`, `cam-tour-tractography-dti-bundles.json`, `cam-tour-dk68-connectome-orbit.json`, `cam-tour-rsn-dmn-dan-switch.json`, `cam-tour-pyramidal-soma-to-ais.json`, `cam-tour-dendritic-spine-closeup.json`, `cam-tour-myelin-node-of-ranvier.json`, `cam-tour-tripartite-synapse-cleft.json`, `cam-tour-snare-vesicle-fusion.json`, `cam-tour-nmda-mg-pore-flythrough.json`, `cam-tour-nav16-voltage-sensor.json`, `cam-tour-multiscale-l7-to-l1.json`, `clip-mid-sagittal.json`, `clip-coronal-hippocampus.json`, `clip-axial-basal-ganglia.json`, `clip-quadrant-cutaway.json`, `clip-brainstem-reveal.json`, `clip-ventricle-window.json`, `clip-synaptic-bisect.json`, `clip-cortex-hemisphere-split.json`

### Lampiran E — Ringkasan Cakupan 1-to-1 Berbasis Registry (`W5-01..04`, `W5-08`, `W5-10`, `W5-12`, `W5-15`, `W5-17..18`)

- **`W5-01` (`112` file):** Seluruh `28` model (`MODEL-001`..`MODEL-028`) × `4` format (`neuroml2/model-XXX.nml`, `sbml/model-XXX.sbml.xml`, `brian2/model-XXX-brian2.py`, `octave/model_XXX.m`).
- **`W5-02` (`106` file):** Seluruh `106` preset kernel pada `presets/configs/preset-<model>-<preset>.cortexia.json` (1-to-1 dengan `presets/thumbnails/` Wave 2).
- **`W5-03` (`33` file):** Seluruh `15` `VOLTAGE_GATED_CHANNEL` + `8` `LIGAND_GATED_RECEPTOR` + `10` `METABOTROPIC_GPCR` pada `diagrams/channel-kinetics/kinetics-mol-*.svg`.
- **`W5-04` (`65` file):** Seluruh `65` `MOL-*` pada `diagrams/molecular-topology/topo-mol-*.svg`.
- **`W5-08` (`30` file):** `15` dek (`mod-01`..`mod-12` + `twin-exp-040`..`042`) × `2` format (`flashcards/json/deck-*.json` + `flashcards/anki-tsv/deck-*.tsv`, total `375` kartu belajar).
- **`W5-10` (`38` file):** Seluruh `19` kasus validasi (`VAL-HH-001`..`VAL-GRAPH-001`) × `2` format (`validation/specs/val-*.spec.json` + `validation/convergence/conv-val-*.svg`).
- **`W5-12` (`18` file):** `6` banner `banners/model-tracks/track-01-neuron.svg`..`track-06-connectome.svg` + `12` silabus `curriculum/syllabi/syllabus-mod-01.json`..`12.json`.
- **`W5-15` (`44` file):** Seluruh `22` dataset (`DSET-001`..`DSET-022`) × `2` format (`cards/datasheets/datasheet-dset-XXX.svg` + `exports/datacards/dset-XXX.datacard.json`).
- **`W5-17` (`28` file):** Seluruh `28` model pada `diagrams/phase-planes/phase-model-001.svg`..`028.svg`.
- **`W5-18` (`42` file):** Seluruh `42` eksperimen pada `diagrams/experiment-protocols/proto-exp-001.svg`..`042.svg`.

---

*Dokumen ini disusun secara deterministik dari audit kode sumber, 17 registry, Knowledge Graph (`774` node / `3.451` edge), dan dokumentasi arsitektur CORTEXIA v1.0.0. Total aset ekspansi Wave 5: **770 file baru** (`0` tabrakan terhadap `3.315` file Wave 1–4; gabungan lengkap ekosistem: **4.085 aset**).*
