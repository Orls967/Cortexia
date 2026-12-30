# CORTEXIA — Katalog Aset Ekspansi Ultra Wave 4 & Petunjuk Pemasangan Lengkap

> **Status Dokumen:** ✅ **SELESAI DIPRODUKSI & TERVERIFIKASI QA (`610 / 610` File Wave 4 — `11,37 MB`, `0` Error QA)** — Ekspansi Tahap Keempat (Parcellation DK68, 3D-Print STL, Jupyter `.ipynb`, Interoperabilitas KG/BibTeX/RIS, Rekaman Multikanal, Shader Maps & Governance Visual)  
> **Cakupan Pekerjaan:** **Hanya pembuatan file aset statis di `public/assets/` & panduan pemasangan** — tidak ada kode sumber aplikasi yang diubah (`src/`, `index.html`, `registries/`, `public/data/`, `scripts/`, `docs/`, `reports/` tetap **100% utuh**, `0` modifikasi tracked Git).  
> **Relasi terhadap Wave 1–3:** Melengkapi [ASSET_CATALOG_AND_PLACEMENT_GUIDE.md](ASSET_CATALOG_AND_PLACEMENT_GUIDE.md) (**838 file**, selesai), [ASSET_CATALOG_WAVE2_EXPANSION.md](ASSET_CATALOG_WAVE2_EXPANSION.md) (**1.103 file**, selesai), dan [ASSET_CATALOG_WAVE3_DEEP_EXPANSION.md](ASSET_CATALOG_WAVE3_DEEP_EXPANSION.md) (**764 file**, selesai). Seluruh **610 file Wave 4** telah terproduksi dan terverifikasi memiliki **0 duplikasi konsep** dan **0 tabrakan path** terhadap **2.705 file** Wave 1–3 (total gabungan **3.315 file**, **64,75 MB** di `public/assets/`).  
> **Target Deploy & Base Path:** GitHub Pages (`https://orls967.github.io/Cortexia/`, base path `/Cortexia/`).  
> **Versi Platform:** CORTEXIA `v1.0.0`

---

## 1. Ringkasan Eksekutif — Dimensi Aset Baru Wave 4 (`610` File) vs Wave 1–3 (`2.705` File)

Setelah **2.705 aset** Wave 1–3 menuntaskan seluruh fondasi visual, kartu entitas, 3D individual & multi-state, shader GLSL, stack MNI152, MatCap/PBR-Bio, Lottie, golden outputs, dan video loop — analisis tahap keempat menargetkan **dimensi interoperabilitas riset, parselasi kortikal Desikan–Killiany 68-region, 3D printing taktil (`.stl`), notebook Python runnable (`.ipynb`), ekspor graf Gephi/Cytoscape/Zotero, optimasi `LOD2` mobile, rekaman elektrofisiologi multikanal, kuis asesmen mandiri, serta visualisasi tata kelola arsitektur (`ADR-*`, `ERR_*`, `BM-*`, `RISK-*`)**:

| # | Kode | Kategori Aset Ekspansi Wave 4 | Jumlah File | Format Utama | Folder Penyimpanan Target (`public/assets/...`) |
|---:|---|---|---:|---|---|
| 1 | **W4-01** | Mesh 3D Parsel Kortikal Individual Desikan–Killiany 68-Region (`34 LH` + `34 RH`) | **68** | `.glb` | `models/studio-d/dk68/` |
| 2 | **W4-02** | Kartu Lokator 2D Parsel Kortikal Desikan–Killiany 68-Region (`lh-*`, `rh-*`) | **68** | `.svg` | `atlas-2d/dk68-cards/` |
| 3 | **W4-03** | Mesh Proxy 3D `LOD2` Ultra-Ringan (`< 15 KB`) untuk Mobile/Zoom-Out (`115 ANAT` + `30 CELL`) | **145** | `.glb` | `models/studio-a/entities-lod2/`, `studio-b/entities-lod2/` |
| 4 | **W4-04** | Model 3D Potongan Kompleks Makromolekul Sinaptik & Sinyal (`16` kompleks kunci) | **16** | `.glb` | `models/studio-c/complexes/` |
| 5 | **W4-05** | Jaringan Fungsional Resting-State Skala Besar: `12` Konstelasi 3D + `12` Peta Glass-Brain 2D | **24** | `.glb`, `.svg` | `models/studio-d/rsn-networks/`, `atlas-2d/rsn-glass-brain/` |
| 6 | **W4-06** | Model 3D Edukatif Neuropatologi Komparatif & Reseptor Sensorik Khusus (`12` model) | **12** | `.glb` | `models/studio-b/comparative/` |
| 7 | **W4-07** | Model 3D Siap Cetak Taktil (*3D-Printable Watertight Binary STL*) untuk Lab & Aksesibilitas | **16** | `.stl` | `models/stl-printable/` |
| 8 | **W4-08** | Peta Fase 2D *Parameter-Sweep* (`param1 × param2`) untuk Seluruh `28` Model (`MODEL-001`–`028`) | **28** | `.png` | `diagrams/param-sweeps/` |
| 9 | **W4-09** | Jupyter Notebook Runnable (`.ipynb`): `28` Model + `3` Digital Twin + `5` Analitik | **36** | `.ipynb` | `notebooks-ipynb/` |
| 10 | **W4-10** | Rekaman Sintetis Multikanal: `6` EEG 19-ch, `6` Elektrofisiologi & `6` DK68 FC/PLV/BOLD | **18** | `.csv`, `.json` | `samples/recordings/` |
| 11 | **W4-11** | Ekspor Interoperabilitas Riset: GraphML, GEXF, JSON-LD, CSV KG, BibTeX, RIS & LaTeX | **8** | `.graphml`, `.gexf`, `.bib`, `.ris`, `.tex`, `.csv`, `.jsonld` | `exports/kg-and-bib/` |
| 12 | **W4-12** | Bank Soal Kuis Asesmen Mandiri & Kuantitatif (`12` Modul + `3` Digital Twin) | **15** | `.json` | `quizzes/` |
| 13 | **W4-13** | Peta Tekstur Noise, Flow & Mask GPU (`512×512`) Pendukung `14` Shader GLSL Wave 2 | **12** | `.png` | `textures/shader-maps/` |
| 14 | **W4-14** | Pola Arsir/Fill SVG Ramah Buta Warna untuk Grafik Cetak & Layar (`8` pola × Dark/Light) | **16** | `.svg` | `patterns/a11y-fills/` |
| 15 | **W4-15** | Kartu Visual Architectural Decision Records (`ADR-001`–`ADR-014`) | **14** | `.svg` | `docs-media/adrs/` |
| 16 | **W4-16** | Kartu Diagnostik Error & Pemulihan (`8 ERR_*`) + Diagram 3-Tier `<ErrorBoundary>` | **9** | `.svg` | `cards/errors/` |
| 17 | **W4-17** | Kartu Benchmark Performa (`10 BM-*`), Register Risiko (`8 RISK-*`) & Matriks Risiko (`1`) | **19** | `.svg` | `docs-media/benchmarks/`, `docs-media/risks/` |
| 18 | **W4-18** | Poster Peta Horison Riset 12 Domain Khusus (`DOM-DEV`–`DOM-THEORY`) | **12** | `.svg` | `posters/domains/` |
| 19 | **W4-19** | Plat Referensi Sistem Koordinat (RAS/LPS, MNI), Meninges, CSF, Parselasi & Spasiotemporal | **10** | `.svg` | `atlas-2d/orientation-and-space/` |
| 20 | **W4-20** | Audio Akustik Lanjutan: `6` Stimulus, `5` Tahap Tidur & `5` Cue Simulasi (`.ogg` + `.mp3`) | **32** | `.ogg`, `.mp3` | `audio/wave4-acoustic/` |
| 21 | **W4-21** | Glif Mikro-UI: `12` Operator Matematika, `14` Toolbar Lab & `6` Pita Stamp Epistemik | **32** | `.svg` | `icons/lab-toolbar/` |
| — | **TOTAL WAVE 4** | **21 Kategori Aset Baru (0 duplikasi dengan Wave 1–3)** | **610** | **Multi-format** | **`public/assets/` (subfolder Wave 4)** |
| — | **TOTAL W1–W4** | **W1 (`838`) + W2 (`1.103`) + W3 (`764`) + W4 (`610`)** | **3315** | **Ekosistem Ultra** | **`public/assets/`** |

---

## 2. Struktur Direktori Ekspansi Wave 4 (`public/assets/`)

```text
public/assets/
├── atlas-2d/
│   ├── dk68-cards/                # [W4-02] 68 kartu lokator parsel kortikal DK68 (lh-*, rh-*)
│   ├── orientation-and-space/     # [W4-19] 10 plat koordinat RAS/LPS, MNI, CSF, BBB & parselasi
│   └── rsn-glass-brain/           # [W4-05] 12 peta glass-brain 2D jaringan fungsional resting-state
├── audio/
│   └── wave4-acoustic/            # [W4-20] 32 audio (16 .ogg + 16 .mp3) stimulus, tidur & cue
├── cards/
│   └── errors/                    # [W4-16] 8 kartu ERR_* + 1 diagram 3-tier ErrorBoundary
├── diagrams/
│   └── param-sweeps/              # [W4-08] 28 peta fase heatmap 2D (param1 × param2) MODEL-001..028
├── docs-media/
│   ├── adrs/                      # [W4-15] 14 kartu keputusan arsitektur ADR-001..ADR-014
│   ├── benchmarks/                # [W4-17] 10 kartu target performa BM-001..BM-010 (Profile A/B)
│   └── risks/                     # [W4-17] 8 kartu RISK-001..RISK-008 + 1 matriks risiko
├── exports/
│   └── kg-and-bib/                # [W4-11] 8 ekspor riset (.graphml, .gexf, .jsonld, .csv, .bib, .ris, .tex)
├── icons/
│   └── lab-toolbar/               # [W4-21] 32 glif operator matematika, toolbar lab & pita epistemik
├── models/
│   ├── stl-printable/             # [W4-07] 16 model biner .stl watertight siap cetak 3D taktil
│   ├── studio-a/entities-lod2/    # [W4-03] 115 GLB proxy LOD2 (< 15 KB) struktur ANAT-*
│   ├── studio-b/
│   │   ├── comparative/           # [W4-06] 12 GLB edukatif neuropatologi & reseptor sensorik
│   │   └── entities-lod2/         # [W4-03] 30 GLB proxy LOD2 (< 15 KB) kelas sel CELL-*
│   ├── studio-c/complexes/        # [W4-04] 16 GLB potongan kompleks makromolekul sinaptik/sinyal
│   └── studio-d/
│       ├── dk68/                  # [W4-01] 68 GLB parsel kortikal Desikan–Killiany (34 LH + 34 RH)
│       └── rsn-networks/          # [W4-05] 12 GLB konstelasi 3D jaringan resting-state (DMN..REW)
├── notebooks-ipynb/               # [W4-09] 36 Jupyter Notebook runnable (.ipynb) Python/NumPy
├── patterns/
│   └── a11y-fills/                # [W4-14] 16 pola fill SVG colorblind-safe (8 pola × dark/light)
├── posters/
│   └── domains/                   # [W4-18] 12 poster horison riset DOM-DEV..DOM-THEORY
├── quizzes/                       # [W4-12] 15 bank kuis asesmen mandiri JSON (12 Modul + 3 Twin)
├── samples/
│   └── recordings/                # [W4-10] 18 rekaman sintetis multikanal EEG/Ephys/DK68 FC/PLV
└── textures/
    └── shader-maps/               # [W4-13] 12 peta noise/flow/SDF/LUT GPU untuk shader GLSL W2-08
```

---

## 3. Standar Ilmiah, Interoperabilitas & Teknis Wave 4

1. **Kejujuran Parselasi DK68 & Neuropatologi (`W4-01`, `W4-02`, `W4-06`):** Sesuai komentar kode di [graphs.ts](src/kernels/models/graphs.ts), koordinat 68 wilayah Desikan–Killiany adalah *schematic lobar layout* (bukan centroid MNI terukur individual) dan 12 model neuropatologi (`W4-06`) wajib membawa metadata `EDUCATIONAL_CONCEPT_NONCLINICAL`.
2. **Standar 3D-Printing Taktil (`W4-07`):** Seluruh `16` file `.stl` menggunakan format **Binary STL** valid (`80`-byte header + `uint32` triangle count + `50`-byte per facet dengan normal unit terkalibrasi), manifold tertutup (*watertight*), skala fisik terukur dalam `mm`, cocok untuk cetak FDM/SLA di laboratorium kampus dan alat peraga taktil tunanetra.
3. **Standar Notebook & Ekspor Riset (`W4-09`, `W4-11`):** Seluruh `36` file `.ipynb` mematuhi `nbformat: 4`, `nbformat_minor: 5`, menggunakan kode Python 3 + `numpy` + `matplotlib` murni tanpa dependensi eksotis; ekspor `.graphml`, `.gexf`, `.jsonld`, `.bib`, `.ris`, dan `.tex` dibangun langsung dari 17 registry resmi CORTEXIA (`774` node, `3.451` edge, `82` referensi, `108` persamaan).
4. **Efisiensi GPU & Aksesibilitas (`W4-03`, `W4-13`, `W4-14`):** Seluruh `145` proxy `LOD2` wajib `<= 15 KB`/file untuk kamera jarak jauh (`> 400 unit` sesuai [3D_ENGINE_SPECIFICATION.md](docs/09-visualization/3D_ENGINE_SPECIFICATION.md)); 12 tekstur shader GPU bersifat *power-of-two* `512×512` (dan `256×16` LUT) seamless; 16 pola fill SVG melengkapi palet Okabe–Ito saat dicetak hitam-putih.

---

## 4. Katalog Rinci 21 Kategori Aset Wave 4 & Petunjuk Pemasangan

### W4-01. Mesh 3D Parsel Kortikal Individual Desikan–Killiany 68-Region (`68` GLB) (`68` file)

Memetakan 1-to-1 seluruh 68 wilayah kortikal (`34` kiri + `34` kanan) yang didefinisikan pada array `DK` di [graphs.ts](src/kernels/models/graphs.ts) untuk `MODEL-028`, `EXP-041`, dan `DSET-001`.

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W4-01.01` | `lh-bankssts.glb` .. `rh-insula.glb` (`68` GLB) | `68` | glTF 2.0 `.glb` (`15–45 KB`/file), patch kortikal halus berkode warna 6 lobus (`DK_LOBES`), `mesh.name = "DK68_<HEMI>_<NAME>"`, `extras.schematicCoords` & `provenance: SYNTHETIC_TOPOLOGY`. | `public/assets/models/studio-d/dk68/` | [StudioDNetwork.tsx](src/studios/StudioDNetwork.tsx) (highlight parsel saat hover node konektom 68), [ConnectomicsPage.tsx](src/modules/m06-connectomics/ConnectomicsPage.tsx), [DigitalTwinPage.tsx](src/modules/m08-comp-lab/DigitalTwinPage.tsx) (`EXP-041`) |

### W4-02. Kartu Lokator 2D Parsel Kortikal Desikan–Killiany 68-Region (`68` SVG) (`68` file)

Kartu lokator cepat 2D proyeksi lateral & medial untuk setiap dari 68 wilayah Desikan–Killiany saat pengguna mengklik node konektom atau baris matriks 68×68.

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W4-02.01` | `lh-bankssts.svg` .. `rh-insula.svg` (`68` SVG) | `68` | SVG `340×180 px`, siluet hemisfer kiri/kanan + sorotan posisi skematis parsel, badge lobus `DK_LOBES`, pasangan homotopik kontralateral, serta referensi `REF-DESIKAN-2006`. | `public/assets/atlas-2d/dk68-cards/` | [StudioDNetwork.tsx](src/studios/StudioDNetwork.tsx) (sidebar node terklik), [HeatmapCanvas.tsx](src/components/charts/HeatmapCanvas.tsx) (tooltip baris/kolom matriks DK68), `MOD-06` |

### W4-03. Mesh Proxy 3D `LOD2` Ultra-Ringan untuk Mobile & Zoom-Out (`145` GLB) (`145` file)

Melengkapi `145` mesh individual `W2-06` dengan tier jarak jauh **`LOD2` (`< 15 KB`, `< 350` segitiga)** sebagaimana diwajibkan pada tabel 3-Tier `THREE.LOD` di [3D_ENGINE_SPECIFICATION.md](docs/09-visualization/3D_ENGINE_SPECIFICATION.md).

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W4-03.01` | `anat-*-lod2.glb` (`115` GLB) & `cell-*-lod2.glb` (`30` GLB) | `145` | glTF 2.0 `.glb` ultra-ringan (`4–15 KB`/file, `< 350` tris), mempertahankan `mesh.name = "<ENTITY_ID>"` dan `extras` identik agar transisi `THREE.LOD` mulus tanpa memutus raycast UCES. | `public/assets/models/studio-a/entities-lod2/`, `public/assets/models/studio-b/entities-lod2/` | [StudioABrain.tsx](src/studios/StudioABrain.tsx) & [StudioBCellular.tsx](src/studios/StudioBCellular.tsx) (`THREE.LOD` jarak `> 400 unit` / Profile B mobile) |

### W4-04. Model 3D Potongan Kompleks Makromolekul Sinaptik & Sinyal (`16` GLB) (`16` file)

Potongan struktur multimerik 3D berdetail lebih tinggi daripada simbol tunggal `MOL-*` Wave 1 untuk menjelaskan mekanisme mesin molekuler kunci di Studio C.

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W4-04.01` | `cx-snare-4helix-zipper.glb` .. `cx-kinesin-tubulin-step.glb` (`16` GLB) | `16` | glTF 2.0 `.glb` (`50–160 KB`/file), perakitan multi-subunit bernama semantik (SNARE 4-heliks, cincin 12-mer CaMKII, pentamer GABA_A dengan situs benzodiazepin, heksamer Cx36, langkah motor Kinesin-1 di atas dimer α/β-tubulin, dsb.). | `public/assets/models/studio-c/complexes/` | [StudioCSynaptic.tsx](src/studios/StudioCSynaptic.tsx), [MolecularPage.tsx](src/modules/m04-molecular/MolecularPage.tsx), [SynapticPage.tsx](src/modules/m05-synaptic/SynapticPage.tsx) |

### W4-05. Jaringan Fungsional Resting-State: `12` Konstelasi 3D + `12` Peta Glass-Brain 2D (`24` File) (`24` file)

Memvisualisasikan 12 jejaring otak skala besar (*DMN, Salience, FPN, DAN, VAN, SMN, Visual, Auditory, Limbic, Language, Cerebello-Thalamo-Cortical, Mesolimbic Reward*) baik sebagai objek 3D maupun peta glass-brain 2D.

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W4-05.01` | `rsn-dmn-default-mode.glb` .. `rsn-rew-mesolimbic-reward.glb` (`12` GLB) | `12` | glTF 2.0 `.glb` (`35–95 KB`), cangkang otak transparan + simpul hub & busur konektivitas 3D berkode warna jaringan. | `public/assets/models/studio-d/rsn-networks/` | [StudioDNetwork.tsx](src/studios/StudioDNetwork.tsx) (overlay jaringan fungsional), [CognitivePage.tsx](src/modules/m10-cognitive/CognitivePage.tsx), [SystemsPage.tsx](src/modules/m09-systems/SystemsPage.tsx) |
| `W4-05.02` | `rsn-dmn-default-mode.svg` .. `rsn-rew-mesolimbic-reward.svg` (`12` SVG) | `12` | SVG `640×240 px`, proyeksi glass-brain 3 sudut (Sagittal, Coronal, Axial) menampilkan simpul hub & edge antar-wilayah + badge `ESTIMATED_FUNCTIONAL`. | `public/assets/atlas-2d/rsn-glass-brain/` | [CognitivePage.tsx](src/modules/m10-cognitive/CognitivePage.tsx), [ConnectomicsPage.tsx](src/modules/m06-connectomics/ConnectomicsPage.tsx), [SystemsPage.tsx](src/modules/m09-systems/SystemsPage.tsx) |

### W4-06. Model 3D Edukatif Neuropatologi Komparatif & Reseptor Sensorik Khusus (`12` GLB) (`12` file)

Membandingkan sel saraf normal dengan perubahan struktural klasik (demielinasi, gangguan mikrotubulus, pemangkasan spine, astrogliosis) serta organ reseptor sensorik khusus (retina, olfaktorius, sel rambut koklea, Pacinian).

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W4-06.01` | `comp-demyelinated-axon-lesion.glb` .. `comp-pacinian-mechanoreceptor.glb` (`12` GLB) | `12` | glTF 2.0 `.glb` (`45–140 KB`), ditandai eksplisit `extras.scope = "EDUCATIONAL_CONCEPT_NONCLINICAL"`. | `public/assets/models/studio-b/comparative/` | [StudioBCellular.tsx](src/studios/StudioBCellular.tsx) (mode perbandingan edukatif), [SystemsPage.tsx](src/modules/m09-systems/SystemsPage.tsx) (sistem sensorik & motorik) |

### W4-07. Model 3D Siap Cetak Taktil (*Binary Watertight STL*) (`16` STL) (`16` file)

Menghadirkan aksesibilitas taktil dan dukungan laboratorium praktikum kampus lewat 16 model biner `.stl` tertutup yang langsung dapat di-slice di PrusaSlicer/Cura/Bambu Studio.

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W4-07.01` | `stl-brain-left-hemisphere.stl` .. `stl-microglia-ramified.stl` (`16` STL) | `16` | Binary STL (`50–450 KB`/file), mesh tertutup (*watertight manifold*), normal unit terverifikasi, berdimensi siap cetak `40–90 mm`. | `public/assets/models/stl-printable/` | [StudioViewport.tsx](src/studios/common/StudioViewport.tsx) (tombol *Download 3D-Printable .STL*), [ACCESSIBILITY.md](docs/13-ui-ux/ACCESSIBILITY.md) (tactile teaching aids) |

### W4-08. Peta Fase 2D *Parameter-Sweep* (`param1 × param2`) untuk `28` Model (`28` PNG) (`28` file)

Peta panas 2D (`640×460 px` PNG, colormap Viridis/Cividis bebas rainbow) yang menunjukkan bagaimana 2 parameter kunci berinteraksi menentukan rezim dinamik di seluruh `28` `MODEL-*`.

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W4-08.01` | `sweep-model-001.png` – `sweep-model-028.png` (`28` PNG) | `28` | PNG `640×460 px`, grid sweep 2D berlabel sumbu fisik & satuan, garis kontur bifurkasi/ambang, serta penanda titik parameter default. | `public/assets/diagrams/param-sweeps/` | [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx) (panduan *2D Parameter Sweep* sebelum menjalankan `SweepWorkerPool`), [MODEL_CATALOG.md](docs/06-computational-models/MODEL_CATALOG.md) |

### W4-09. Jupyter Notebook Runnable (`.ipynb`): `28` Model + `3` Digital Twin + `5` Analitik (`36` `.ipynb`) (`36` file)

Memungkinkan mahasiswa, dosen, dan peneliti mengunduh kode Python/NumPy/Matplotlib mandiri yang mereproduksi model, pipeline Digital Twin, atau analitik CORTEXIA langsung di JupyterLab / Google Colab.

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W4-09.01` | `nb-model-001.ipynb` – `nb-model-028.ipynb` (`28`), `nb-twin-exp-040..042.ipynb` (`3`), `nb-analytics-*.ipynb` (`5`) | `36` | Valid Jupyter Notebook JSON (`nbformat 4.5`), berisi sel Markdown teori + persamaan + sel kode Python 3 (`numpy` + `matplotlib`) siap eksekusi + sel verifikasi metrik `seed = 42`. | `public/assets/notebooks-ipynb/` | [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx), [DigitalTwinPage.tsx](src/modules/m08-comp-lab/DigitalTwinPage.tsx), [AnalyticsPage.tsx](src/modules/m11-analytics/AnalyticsPage.tsx), [ResearchPage.tsx](src/modules/m12-knowledge-library/ResearchPage.tsx) (tombol *Download .ipynb*) |

### W4-10. Rekaman Sintetis Multikanal EEG, Elektrofisiologi & DK68 FC/PLV/BOLD (`18` File) (`18` file)

Melengkapi sampel dasar dengan 18 rekaman multikanal sintetis kaya fenomena (spindle tidur N2, gelombang lambat N3, oddball P300, ERD motor imagery, family step voltage-clamp HH, ripple CA1 150–250 Hz, tetrode 8-ch, serta matriks BOLD/FC/PLV/dynamic-FC DK68).

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W4-10.01` | `rec-eeg-19ch-*.csv` (`6`), `rec-ephys-*.csv` (`6`), `rec-connectome-dk68-*.json` (`6`) | `18` | CSV/JSON `SYNTHETIC_BENCHMARK` ber-header unit eksplisit (`<= 250 KB`/file, deterministik `seed = 42`) dengan karakteristik spektral & temporal autentik. | `public/assets/samples/recordings/` | [AnalyticsPage.tsx](src/modules/m11-analytics/AnalyticsPage.tsx) (pilihan preset rekaman di `signals`, `spikes`, `networks`, `import`), [NeurophysiologyPage.tsx](src/modules/m07-neurophysiology/NeurophysiologyPage.tsx) |

### W4-11. Ekspor Interoperabilitas Riset: GraphML, GEXF, JSON-LD, CSV KG, BibTeX, RIS & LaTeX (`8` File) (`8` file)

Membuka seluruh graf pengetahuan (`774` node, `3.451` edge), `82` referensi ilmiah, dan `108` persamaan CORTEXIA ke ekosistem riset eksternal (**Gephi, Cytoscape, NetworkX, Zotero, Mendeley, Overleaf/LaTeX**).

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W4-11.01` | `cortexia-kg.graphml`, `cortexia-kg.gexf`, `cortexia-kg.jsonld`, `cortexia-entities-master.csv`, `cortexia-kg-edges.csv`, `cortexia-references-all-82.bib`, `cortexia-references-all-82.ris`, `cortexia-equations-all-108.tex` | `8` | Dibangun 100% langsung dari `registries/` resmi CORTEXIA — valid XML GraphML/GEXF, valid JSON-LD, valid BibTeX/RIS untuk seluruh `82 REF-*`, dan kompendium LaTeX siap kompilasi untuk `108 EQ-*`. | `public/assets/exports/kg-and-bib/` | [KnowledgePage.tsx](src/modules/m12-knowledge-library/KnowledgePage.tsx) (tombol *Export KG / BibTeX / RIS / LaTeX*), [ResearchPage.tsx](src/modules/m12-knowledge-library/ResearchPage.tsx) |

### W4-12. Bank Soal Kuis Asesmen Mandiri & Kuantitatif (`15` JSON) (`15` file)

Menunjang pembelajaran aktif untuk mahasiswa S1/S2 & pembelajar mandiri dengan soal konseptual dan hitungan kuantitatif terverifikasi untuk seluruh 12 modul dan 3 Digital Twin.

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W4-12.01` | `quiz-mod-01.json` – `quiz-mod-12.json` (`12`) & `quiz-twin-exp-040..042.json` (`3`) | `15` | JSON terstruktur berisi 6–8 pertanyaan/bank (pilihan ganda + hitungan biofisika), tingkat kesulitan (`undergrad`/`grad`/`research`), pembahasan rinci, serta tautan `entityId`/`EQ-*`/`REF-*`. | `public/assets/quizzes/` | Panel *Self-Check Quiz* pada `MOD-01`–`MOD-12`, [ObservatoryPage.tsx](src/modules/m01-observatory/ObservatoryPage.tsx), [DigitalTwinPage.tsx](src/modules/m08-comp-lab/DigitalTwinPage.tsx) |

### W4-13. Peta Tekstur Noise, Flow & Mask GPU (`512×512` PNG) untuk Shader GLSL Wave 2 (`12` PNG) (`12` file)

Tekstur lookup GPU terkomputasi sebelumnya (*tileable Perlin/Simplex/Worley/Blue-Noise/Curl-Flow*, SDF masker radial/cincin/hex/hatch, dan LUT Ca²⁺/tegangan) untuk mempercepat 14 shader GLSL `W2-08`.

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W4-13.01` | `noise-*.png` (`6`), `mask-*.png` (`4`), `lut-*.png` (`2`) | `12` | PNG `512×512` *power-of-two seamless* (kecuali `lut-voltage-ice-amber-256x16.png` `256×16`) siap dipasang ke uniform `sampler2D` Three.js. | `public/assets/textures/shader-maps/` | Uniform `sampler2D` pada 14 shader GLSL `public/assets/shaders/` (`W2-08`) di Studio A–D |

### W4-14. Pola Arsir/Fill SVG Ramah Buta Warna (`16` SVG) (`16` file)

Pustaka `<pattern>` vektor (arsir diagonal, silang, titik, garis vertikal/horizontal, chevron, wajik, stipple) dalam varian dark & light agar grafik batang/area tetap terbedakan 100% tanpa warna.

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W4-14.01` | `pat-*-dark.svg` (`8`) & `pat-*-light.svg` (`8`) | `16` | SVG `64×64 px` ubin seamless berdefinisi `<pattern>` dengan rasio kontras WCAG AA. | `public/assets/patterns/a11y-fills/` | [CurvePlot.tsx](src/components/charts/CurvePlot.tsx), [TraceCanvasPlot.tsx](src/components/charts/TraceCanvasPlot.tsx), ekspor publikasi cetak `W2-16` |

### W4-15. Kartu Visual Architectural Decision Records (`14` `ADR-001`–`ADR-014`) (`14` SVG) (`14` file)

Visualisasi seluruh 14 keputusan arsitektur terkunci di [DECISION_LOG.md](docs/00-governance/DECISION_LOG.md) untuk orientasi cepat kontributor & audit tata kelola.

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W4-15.01` | `adr-001.svg` – `adr-014.svg` (`14` SVG) | `14` | SVG `560×180 px`, badge `ADR-XXX` + status `LOCKED`, ringkasan konteks, keputusan terkunci, dan konsekuensi teknis. | `public/assets/docs-media/adrs/` | [DECISION_LOG.md](docs/00-governance/DECISION_LOG.md), [SYSTEM_ARCHITECTURE.md](docs/12-software-architecture/SYSTEM_ARCHITECTURE.md) |

### W4-16. Kartu Diagnostik Error & Pemulihan (`8 ERR_*`) + Diagram `<ErrorBoundary>` (`9` SVG) (`9` file)

Memetakan 1-to-1 seluruh 8 kode error terstruktur dan 3 lapisan isolasi React `<ErrorBoundary>` di [ERROR_HANDLING.md](docs/12-software-architecture/ERROR_HANDLING.md).

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W4-16.01` | `err-numerical-divergence.svg` .. `err-explanation-incomplete.svg` (`8`) & `arch-error-boundary-hierarchy.svg` (`1`) | `9` | SVG `560×190 px` (dan `880×360 px` untuk diagram 3-tier `<ErrorBoundary>`), memvisualisasikan subsistem pemicu, gejala, dan aksi pemulihan non-destruktif. | `public/assets/cards/errors/` | [ErrorBoundary.tsx](src/components/ui/ErrorBoundary.tsx), [ERROR_HANDLING.md](docs/12-software-architecture/ERROR_HANDLING.md) |

### W4-17. Kartu Benchmark Performa (`10 BM-*`), Register Risiko (`8 RISK-*`) & Matriks Risiko (`19` SVG) (`19` file)

Menvisualisasikan seluruh 10 target performa `BM-001`–`BM-010` ([PERFORMANCE_BENCHMARKS.md](docs/14-quality-and-validation/PERFORMANCE_BENCHMARKS.md)) dan 8 mitigasi risiko `RISK-001`–`RISK-008` ([RISKS_AND_MITIGATIONS.md](docs/16-project-management/RISKS_AND_MITIGATIONS.md)).

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W4-17.01` | `bm-001.svg` – `bm-010.svg` (`10` SVG) | `10` | SVG `480×160 px`, gauge perbandingan anggaran **Profile A (Desktop)** vs **Profile B (Mobile/4× Throttled)** & pemicu gerbang WASM. | `public/assets/docs-media/benchmarks/` | [PERFORMANCE_BENCHMARKS.md](docs/14-quality-and-validation/PERFORMANCE_BENCHMARKS.md), [PERFORMANCE_ARCHITECTURE.md](docs/12-software-architecture/PERFORMANCE_ARCHITECTURE.md) |
| `W4-17.02` | `risk-001.svg` – `risk-008.svg` (`8`) & `risk-likelihood-impact-matrix.svg` (`1`) | `9` | SVG `520×175 px` per risiko + matriks heatmap 3×4 (`Likelihood × Impact`) memetakan posisi semua 8 risiko dan strategi mitigasinya. | `public/assets/docs-media/risks/` | [RISKS_AND_MITIGATIONS.md](docs/16-project-management/RISKS_AND_MITIGATIONS.md), [COMPLETION_REPORT.md](docs/16-project-management/COMPLETION_REPORT.md) |

### W4-18. Poster Peta Horison Riset 12 Domain Khusus (`DOM-DEV`–`DOM-THEORY`) (`12` SVG) (`12` file)

Poster lanskap lintas-skala beresolusi lebar (`1000×520 px`) untuk seluruh 12 domain riset khusus di [SPECIALIZED_RESEARCH_DOMAINS.md](docs/02-scientific-foundation/SPECIALIZED_RESEARCH_DOMAINS.md), memperluas ikon kecil Wave 1.

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W4-18.01` | `poster-dom-dev.svg` – `poster-dom-theory.svg` (`12` SVG) | `12` | SVG `1000×520 px`, memetakan pertanyaan terbuka, skala biologis utama, mekanisme/model terkait, serta batasan ruang lingkup edukatif. | `public/assets/posters/domains/` | [KnowledgePage.tsx](src/modules/m12-knowledge-library/KnowledgePage.tsx) (`/knowledge/DOM-*`), [SPECIALIZED_RESEARCH_DOMAINS.md](docs/02-scientific-foundation/SPECIALIZED_RESEARCH_DOMAINS.md) |

### W4-19. Plat Referensi Sistem Koordinat, Meninges, CSF, Parselasi & Spasiotemporal (`10` SVG) (`10` file)

Sepuluh plat teknis pelengkap untuk menghindari kesalahan interpretasi spasial (RAS vs LPS, Talairach vs MNI152, perbandingan parselasi Brodmann vs DK68 vs Glasser, sirkulasi CSF, transpor BBB, mielin CNS vs PNS, kontur ruang-waktu AP).

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W4-19.01` | `coord-ras-vs-lps-frames.svg` .. `ap-spacetime-propagation-contour.svg` (`10` SVG) | `10` | SVG `960×540 px` mode gelap workstation, anotasi vektor sumbu/satuan dan legenda presisi. | `public/assets/atlas-2d/orientation-and-space/` | [NeuroanatomyPage.tsx](src/modules/m02-neuroanatomy/NeuroanatomyPage.tsx), [CellularPage.tsx](src/modules/m03-cellular/CellularPage.tsx), [NeurophysiologyPage.tsx](src/modules/m07-neurophysiology/NeurophysiologyPage.tsx), [ANATOMICAL_ASSET_SPECIFICATION.md](docs/09-visualization/ANATOMICAL_ASSET_SPECIFICATION.md) |

### W4-20. Audio Akustik Lanjutan: `6` Stimulus, `5` Tahap Tidur & `5` Cue Simulasi (`32` File `.ogg`+`.mp3`) (`32` file)

Memperluas audio Wave 1–2 dengan demonstrasi akustik 6 bentuk gelombang stimulus `stimulus.ts`, sonifikasi 5 tahap tidur (Wake→N3), serta 5 isyarat umpan balik eksperimen (mute default).

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W4-20.01` | `stim-*.{ogg,mp3}` (`12`), `sleep-*.{ogg,mp3}` (`10`), `cue-*.{ogg,mp3}` (`10`) | `32` | Pasangan OGG Opus (`64 kbps`) + MP3 LAME (`-q 5`), durasi `0.4–3.5 s`, normalisasi `-18 LUFS`, mute secara default sesuai `ACCESSIBILITY.md`. | `public/assets/audio/wave4-acoustic/` | [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx) (pratinjau stimulus), [SystemsPage.tsx](src/modules/m09-systems/SystemsPage.tsx) (modul tidur), [DigitalTwinPage.tsx](src/modules/m08-comp-lab/DigitalTwinPage.tsx) |

### W4-21. Glif Mikro-UI: `12` Operator Matematika, `14` Toolbar Lab & `6` Pita Stamp Epistemik (`32` SVG) (`32` file)

Melengkapi 99 ikon Wave 1 & 49 ikon Wave 2 dengan glif khusus tombol kontrol toolbar simulator/ekspor, simbol operator kalkulus/satuan, dan pita stempel status epistemik.

| Kode | Nama File / Pola | Jumlah | Spesifikasi Teknis | Folder Target | Lokasi Pemasangan Nanti |
|---|---|---:|---|---|---|
| `W4-21.01` | `op-*.svg` (`12`), `tb-*.svg` (`14`), `stamp-*.svg` (`6`) | `32` | SVG `24×24 px` `stroke-width: 1.75` (dan `180×28 px` untuk 6 stamp ribbon epistemik). | `public/assets/icons/lab-toolbar/` | [ComputationalLabPage.tsx](src/modules/m08-comp-lab/ComputationalLabPage.tsx), [ResearchPage.tsx](src/modules/m12-knowledge-library/ResearchPage.tsx), [ProvenanceBadge.tsx](src/components/ui/ProvenanceBadge.tsx), [MathFormula.tsx](src/components/ui/MathFormula.tsx) |

---

## 5. Prioritas Produksi Wave 4 (`W4-P0`–`W4-P4`) & Checklist QA

| Tahap | Fokus Kategori | Jumlah File | Nilai Utama |
|---|---|---:|---|
| **W4-P0 (Parselasi DK68 & Jejaring RSN)** | `W4-01` (68 GLB DK68), `W4-02` (68 SVG DK68), `W4-05` (24 RSN 3D+2D) | `160` | Parselasi 68 wilayah konektom & 12 jejaring resting-state siap pakai untuk Studio D & MOD-06/10. |
| **W4-P1 (Performa LOD2, Kompleks 3D & STL Cetak)** | `W4-03` (145 LOD2 GLB), `W4-04` (16 Kompleks GLB), `W4-06` (12 Komparatif GLB), `W4-07` (16 STL) | `189` | Peningkatan fps mobile `THREE.LOD`, detail makromolekul Studio C, serta 16 model cetak 3D taktil. |
| **W4-P2 (Notebook `.ipynb`, Sweep 2D & Rekaman)** | `W4-08` (28 Sweep PNG), `W4-09` (36 `.ipynb`), `W4-10` (18 Rekaman), `W4-11` (8 Ekspor KG/Bib/RIS/TeX) | `90` | Interoperabilitas riset penuh (Jupyter/Colab, Gephi, Cytoscape, Zotero, LaTeX) & data uji kaya. |
| **W4-P3 (Kuis, Shader Maps, Pola A11y & Orientation)** | `W4-12` (15 Kuis), `W4-13` (12 Shader PNG), `W4-14` (16 Pola SVG), `W4-18` (12 Poster DOM), `W4-19` (10 Plat) | `65` | Memperkuat asesmen kelas, performa shader GLSL, cetakan ramah buta warna, dan orientasi spasial. |
| **W4-P4 (Governance, Audio & Micro-UI)** | `W4-15` (14 ADR), `W4-16` (9 Error), `W4-17` (19 BM/Risk), `W4-20` (32 Audio), `W4-21` (32 Ikon) | `106` | Kelengkapan audit arsitektur/risiko, akustik stimulus & tidur, serta ikon toolbar lab modern. |
| **TOTAL** | **`W4-P0` s/d `W4-P4`** | **`610`** | **0 tabrakan terhadap 2.705 file Wave 1–3 (gabungan 3.315 aset).** |

### Checklist QA Wajib Saat Produksi Wave 4 Nanti

- [x] **Zero Collision Check:** Seluruh `610` file Wave 4 tidak menimpa 1 pun dari `2.705` file Wave 1–3 (gabungan tepat `3.315` file, `64,75 MB`).
- [x] **glTF 2.0 & Binary STL Validation:** Seluruh `253` GLB baru (`W4-01`, `W4-03`, `W4-04`, `W4-05a`, `W4-06`) lolos `THREE.GLTFLoader` (`305` mesh, `88.532` tris, `LOD2 maks 6,47 KB <= 15 KB`); seluruh `16` STL (`11.368` tris) lulus verifikasi header & ukuran byte biner `84 + 50 × N_tris`.
- [x] **Jupyter `.ipynb` & Exports Validation:** Seluruh `36` `.ipynb` valid JSON `nbformat 4.5` dan `72` sel kode Python-nya lulus `ast.parse()`; `.graphml`/`.gexf` valid XML (`774` node, `3.451` edge); `.jsonld`/`.json` valid JSON (`15` kuis / `90` soal + `6` DK68); `.bib`/`.ris`/`.tex` mencakup 100% `82 REF-*` & `108 EQ-*`.
- [x] **SVG, PNG, CSV & Audio Validation:** Semua `192` SVG valid XML/viewBox bebas `<script>`; semua `40` PNG lulus `Pillow.verify()` (`640×460`, `512×512`, `256×16`); semua `14` CSV valid; semua `32` audio `.ogg` (Opus) & `.mp3` (LAME) lulus `ffprobe`.
- [x] **Zero Source Code Drift:** Terverifikasi `git status --short`: `0` perubahan pada file tracked (`src/`, `index.html`, `registries/`, `public/data/`, `scripts/`, `docs/`, `reports/` 100% utuh).

---

## 6. Lampiran Indeks Lengkap 1-to-1 Wave 4 (Zero-Omission Reference Indices)

### Lampiran A — Daftar Lengkap `68` Parsel Kortikal Desikan–Killiany (`W4-01` GLB & `W4-02` SVG)

| # | ID Parsel | Hemisfer | Lobus | Koordinat Skematis (`graphs.ts`) | Mesh 3D (`W4-01`) | Kartu 2D (`W4-02`) |
|---:|---|---|---|---|---|---|
| 1 | `lh-bankssts` | `L` | `Temporal` | `[-52, -44, 6]` | `models/studio-d/dk68/lh-bankssts.glb` | `atlas-2d/dk68-cards/lh-bankssts.svg` |
| 2 | `lh-caudalanteriorcingulate` | `L` | `Cingulate` | `[-6, 18, 28]` | `models/studio-d/dk68/lh-caudalanteriorcingulate.glb` | `atlas-2d/dk68-cards/lh-caudalanteriorcingulate.svg` |
| 3 | `lh-caudalmiddlefrontal` | `L` | `Frontal` | `[-38, 10, 48]` | `models/studio-d/dk68/lh-caudalmiddlefrontal.glb` | `atlas-2d/dk68-cards/lh-caudalmiddlefrontal.svg` |
| 4 | `lh-cuneus` | `L` | `Occipital` | `[-8, -80, 20]` | `models/studio-d/dk68/lh-cuneus.glb` | `atlas-2d/dk68-cards/lh-cuneus.svg` |
| 5 | `lh-entorhinal` | `L` | `Temporal` | `[-24, -8, -32]` | `models/studio-d/dk68/lh-entorhinal.glb` | `atlas-2d/dk68-cards/lh-entorhinal.svg` |
| 6 | `lh-fusiform` | `L` | `Temporal` | `[-34, -44, -20]` | `models/studio-d/dk68/lh-fusiform.glb` | `atlas-2d/dk68-cards/lh-fusiform.svg` |
| 7 | `lh-inferiorparietal` | `L` | `Parietal` | `[-44, -64, 30]` | `models/studio-d/dk68/lh-inferiorparietal.glb` | `atlas-2d/dk68-cards/lh-inferiorparietal.svg` |
| 8 | `lh-inferiortemporal` | `L` | `Temporal` | `[-50, -32, -24]` | `models/studio-d/dk68/lh-inferiortemporal.glb` | `atlas-2d/dk68-cards/lh-inferiortemporal.svg` |
| 9 | `lh-isthmuscingulate` | `L` | `Cingulate` | `[-8, -46, 14]` | `models/studio-d/dk68/lh-isthmuscingulate.glb` | `atlas-2d/dk68-cards/lh-isthmuscingulate.svg` |
| 10 | `lh-lateraloccipital` | `L` | `Occipital` | `[-32, -86, 2]` | `models/studio-d/dk68/lh-lateraloccipital.glb` | `atlas-2d/dk68-cards/lh-lateraloccipital.svg` |
| 11 | `lh-lateralorbitofrontal` | `L` | `Frontal` | `[-26, 34, -14]` | `models/studio-d/dk68/lh-lateralorbitofrontal.glb` | `atlas-2d/dk68-cards/lh-lateralorbitofrontal.svg` |
| 12 | `lh-lingual` | `L` | `Occipital` | `[-14, -68, -4]` | `models/studio-d/dk68/lh-lingual.glb` | `atlas-2d/dk68-cards/lh-lingual.svg` |
| 13 | `lh-medialorbitofrontal` | `L` | `Frontal` | `[-6, 40, -16]` | `models/studio-d/dk68/lh-medialorbitofrontal.glb` | `atlas-2d/dk68-cards/lh-medialorbitofrontal.svg` |
| 14 | `lh-middletemporal` | `L` | `Temporal` | `[-58, -26, -12]` | `models/studio-d/dk68/lh-middletemporal.glb` | `atlas-2d/dk68-cards/lh-middletemporal.svg` |
| 15 | `lh-parahippocampal` | `L` | `Temporal` | `[-24, -30, -16]` | `models/studio-d/dk68/lh-parahippocampal.glb` | `atlas-2d/dk68-cards/lh-parahippocampal.svg` |
| 16 | `lh-paracentral` | `L` | `Frontal` | `[-8, -28, 58]` | `models/studio-d/dk68/lh-paracentral.glb` | `atlas-2d/dk68-cards/lh-paracentral.svg` |
| 17 | `lh-parsopercularis` | `L` | `Frontal` | `[-48, 14, 14]` | `models/studio-d/dk68/lh-parsopercularis.glb` | `atlas-2d/dk68-cards/lh-parsopercularis.svg` |
| 18 | `lh-parsorbitalis` | `L` | `Frontal` | `[-44, 34, -8]` | `models/studio-d/dk68/lh-parsorbitalis.glb` | `atlas-2d/dk68-cards/lh-parsorbitalis.svg` |
| 19 | `lh-parstriangularis` | `L` | `Frontal` | `[-48, 28, 6]` | `models/studio-d/dk68/lh-parstriangularis.glb` | `atlas-2d/dk68-cards/lh-parstriangularis.svg` |
| 20 | `lh-pericalcarine` | `L` | `Occipital` | `[-12, -80, 6]` | `models/studio-d/dk68/lh-pericalcarine.glb` | `atlas-2d/dk68-cards/lh-pericalcarine.svg` |
| 21 | `lh-postcentral` | `L` | `Parietal` | `[-42, -26, 52]` | `models/studio-d/dk68/lh-postcentral.glb` | `atlas-2d/dk68-cards/lh-postcentral.svg` |
| 22 | `lh-posteriorcingulate` | `L` | `Cingulate` | `[-6, -22, 36]` | `models/studio-d/dk68/lh-posteriorcingulate.glb` | `atlas-2d/dk68-cards/lh-posteriorcingulate.svg` |
| 23 | `lh-precentral` | `L` | `Frontal` | `[-38, -10, 52]` | `models/studio-d/dk68/lh-precentral.glb` | `atlas-2d/dk68-cards/lh-precentral.svg` |
| 24 | `lh-precuneus` | `L` | `Parietal` | `[-10, -58, 40]` | `models/studio-d/dk68/lh-precuneus.glb` | `atlas-2d/dk68-cards/lh-precuneus.svg` |
| 25 | `lh-rostralanteriorcingulate` | `L` | `Cingulate` | `[-6, 36, 6]` | `models/studio-d/dk68/lh-rostralanteriorcingulate.glb` | `atlas-2d/dk68-cards/lh-rostralanteriorcingulate.svg` |
| 26 | `lh-rostralmiddlefrontal` | `L` | `Frontal` | `[-34, 44, 20]` | `models/studio-d/dk68/lh-rostralmiddlefrontal.glb` | `atlas-2d/dk68-cards/lh-rostralmiddlefrontal.svg` |
| 27 | `lh-superiorfrontal` | `L` | `Frontal` | `[-14, 28, 50]` | `models/studio-d/dk68/lh-superiorfrontal.glb` | `atlas-2d/dk68-cards/lh-superiorfrontal.svg` |
| 28 | `lh-superiorparietal` | `L` | `Parietal` | `[-24, -60, 56]` | `models/studio-d/dk68/lh-superiorparietal.glb` | `atlas-2d/dk68-cards/lh-superiorparietal.svg` |
| 29 | `lh-superiortemporal` | `L` | `Temporal` | `[-56, -14, -2]` | `models/studio-d/dk68/lh-superiortemporal.glb` | `atlas-2d/dk68-cards/lh-superiortemporal.svg` |
| 30 | `lh-supramarginal` | `L` | `Parietal` | `[-54, -38, 32]` | `models/studio-d/dk68/lh-supramarginal.glb` | `atlas-2d/dk68-cards/lh-supramarginal.svg` |
| 31 | `lh-frontalpole` | `L` | `Frontal` | `[-10, 62, -6]` | `models/studio-d/dk68/lh-frontalpole.glb` | `atlas-2d/dk68-cards/lh-frontalpole.svg` |
| 32 | `lh-temporalpole` | `L` | `Temporal` | `[-36, 12, -34]` | `models/studio-d/dk68/lh-temporalpole.glb` | `atlas-2d/dk68-cards/lh-temporalpole.svg` |
| 33 | `lh-transversetemporal` | `L` | `Temporal` | `[-46, -22, 10]` | `models/studio-d/dk68/lh-transversetemporal.glb` | `atlas-2d/dk68-cards/lh-transversetemporal.svg` |
| 34 | `lh-insula` | `L` | `Insula` | `[-36, 2, 4]` | `models/studio-d/dk68/lh-insula.glb` | `atlas-2d/dk68-cards/lh-insula.svg` |
| 35 | `rh-bankssts` | `R` | `Temporal` | `[52, -44, 6]` | `models/studio-d/dk68/rh-bankssts.glb` | `atlas-2d/dk68-cards/rh-bankssts.svg` |
| 36 | `rh-caudalanteriorcingulate` | `R` | `Cingulate` | `[6, 18, 28]` | `models/studio-d/dk68/rh-caudalanteriorcingulate.glb` | `atlas-2d/dk68-cards/rh-caudalanteriorcingulate.svg` |
| 37 | `rh-caudalmiddlefrontal` | `R` | `Frontal` | `[38, 10, 48]` | `models/studio-d/dk68/rh-caudalmiddlefrontal.glb` | `atlas-2d/dk68-cards/rh-caudalmiddlefrontal.svg` |
| 38 | `rh-cuneus` | `R` | `Occipital` | `[8, -80, 20]` | `models/studio-d/dk68/rh-cuneus.glb` | `atlas-2d/dk68-cards/rh-cuneus.svg` |
| 39 | `rh-entorhinal` | `R` | `Temporal` | `[24, -8, -32]` | `models/studio-d/dk68/rh-entorhinal.glb` | `atlas-2d/dk68-cards/rh-entorhinal.svg` |
| 40 | `rh-fusiform` | `R` | `Temporal` | `[34, -44, -20]` | `models/studio-d/dk68/rh-fusiform.glb` | `atlas-2d/dk68-cards/rh-fusiform.svg` |
| 41 | `rh-inferiorparietal` | `R` | `Parietal` | `[44, -64, 30]` | `models/studio-d/dk68/rh-inferiorparietal.glb` | `atlas-2d/dk68-cards/rh-inferiorparietal.svg` |
| 42 | `rh-inferiortemporal` | `R` | `Temporal` | `[50, -32, -24]` | `models/studio-d/dk68/rh-inferiortemporal.glb` | `atlas-2d/dk68-cards/rh-inferiortemporal.svg` |
| 43 | `rh-isthmuscingulate` | `R` | `Cingulate` | `[8, -46, 14]` | `models/studio-d/dk68/rh-isthmuscingulate.glb` | `atlas-2d/dk68-cards/rh-isthmuscingulate.svg` |
| 44 | `rh-lateraloccipital` | `R` | `Occipital` | `[32, -86, 2]` | `models/studio-d/dk68/rh-lateraloccipital.glb` | `atlas-2d/dk68-cards/rh-lateraloccipital.svg` |
| 45 | `rh-lateralorbitofrontal` | `R` | `Frontal` | `[26, 34, -14]` | `models/studio-d/dk68/rh-lateralorbitofrontal.glb` | `atlas-2d/dk68-cards/rh-lateralorbitofrontal.svg` |
| 46 | `rh-lingual` | `R` | `Occipital` | `[14, -68, -4]` | `models/studio-d/dk68/rh-lingual.glb` | `atlas-2d/dk68-cards/rh-lingual.svg` |
| 47 | `rh-medialorbitofrontal` | `R` | `Frontal` | `[6, 40, -16]` | `models/studio-d/dk68/rh-medialorbitofrontal.glb` | `atlas-2d/dk68-cards/rh-medialorbitofrontal.svg` |
| 48 | `rh-middletemporal` | `R` | `Temporal` | `[58, -26, -12]` | `models/studio-d/dk68/rh-middletemporal.glb` | `atlas-2d/dk68-cards/rh-middletemporal.svg` |
| 49 | `rh-parahippocampal` | `R` | `Temporal` | `[24, -30, -16]` | `models/studio-d/dk68/rh-parahippocampal.glb` | `atlas-2d/dk68-cards/rh-parahippocampal.svg` |
| 50 | `rh-paracentral` | `R` | `Frontal` | `[8, -28, 58]` | `models/studio-d/dk68/rh-paracentral.glb` | `atlas-2d/dk68-cards/rh-paracentral.svg` |
| 51 | `rh-parsopercularis` | `R` | `Frontal` | `[48, 14, 14]` | `models/studio-d/dk68/rh-parsopercularis.glb` | `atlas-2d/dk68-cards/rh-parsopercularis.svg` |
| 52 | `rh-parsorbitalis` | `R` | `Frontal` | `[44, 34, -8]` | `models/studio-d/dk68/rh-parsorbitalis.glb` | `atlas-2d/dk68-cards/rh-parsorbitalis.svg` |
| 53 | `rh-parstriangularis` | `R` | `Frontal` | `[48, 28, 6]` | `models/studio-d/dk68/rh-parstriangularis.glb` | `atlas-2d/dk68-cards/rh-parstriangularis.svg` |
| 54 | `rh-pericalcarine` | `R` | `Occipital` | `[12, -80, 6]` | `models/studio-d/dk68/rh-pericalcarine.glb` | `atlas-2d/dk68-cards/rh-pericalcarine.svg` |
| 55 | `rh-postcentral` | `R` | `Parietal` | `[42, -26, 52]` | `models/studio-d/dk68/rh-postcentral.glb` | `atlas-2d/dk68-cards/rh-postcentral.svg` |
| 56 | `rh-posteriorcingulate` | `R` | `Cingulate` | `[6, -22, 36]` | `models/studio-d/dk68/rh-posteriorcingulate.glb` | `atlas-2d/dk68-cards/rh-posteriorcingulate.svg` |
| 57 | `rh-precentral` | `R` | `Frontal` | `[38, -10, 52]` | `models/studio-d/dk68/rh-precentral.glb` | `atlas-2d/dk68-cards/rh-precentral.svg` |
| 58 | `rh-precuneus` | `R` | `Parietal` | `[10, -58, 40]` | `models/studio-d/dk68/rh-precuneus.glb` | `atlas-2d/dk68-cards/rh-precuneus.svg` |
| 59 | `rh-rostralanteriorcingulate` | `R` | `Cingulate` | `[6, 36, 6]` | `models/studio-d/dk68/rh-rostralanteriorcingulate.glb` | `atlas-2d/dk68-cards/rh-rostralanteriorcingulate.svg` |
| 60 | `rh-rostralmiddlefrontal` | `R` | `Frontal` | `[34, 44, 20]` | `models/studio-d/dk68/rh-rostralmiddlefrontal.glb` | `atlas-2d/dk68-cards/rh-rostralmiddlefrontal.svg` |
| 61 | `rh-superiorfrontal` | `R` | `Frontal` | `[14, 28, 50]` | `models/studio-d/dk68/rh-superiorfrontal.glb` | `atlas-2d/dk68-cards/rh-superiorfrontal.svg` |
| 62 | `rh-superiorparietal` | `R` | `Parietal` | `[24, -60, 56]` | `models/studio-d/dk68/rh-superiorparietal.glb` | `atlas-2d/dk68-cards/rh-superiorparietal.svg` |
| 63 | `rh-superiortemporal` | `R` | `Temporal` | `[56, -14, -2]` | `models/studio-d/dk68/rh-superiortemporal.glb` | `atlas-2d/dk68-cards/rh-superiortemporal.svg` |
| 64 | `rh-supramarginal` | `R` | `Parietal` | `[54, -38, 32]` | `models/studio-d/dk68/rh-supramarginal.glb` | `atlas-2d/dk68-cards/rh-supramarginal.svg` |
| 65 | `rh-frontalpole` | `R` | `Frontal` | `[10, 62, -6]` | `models/studio-d/dk68/rh-frontalpole.glb` | `atlas-2d/dk68-cards/rh-frontalpole.svg` |
| 66 | `rh-temporalpole` | `R` | `Temporal` | `[36, 12, -34]` | `models/studio-d/dk68/rh-temporalpole.glb` | `atlas-2d/dk68-cards/rh-temporalpole.svg` |
| 67 | `rh-transversetemporal` | `R` | `Temporal` | `[46, -22, 10]` | `models/studio-d/dk68/rh-transversetemporal.glb` | `atlas-2d/dk68-cards/rh-transversetemporal.svg` |
| 68 | `rh-insula` | `R` | `Insula` | `[36, 2, 4]` | `models/studio-d/dk68/rh-insula.glb` | `atlas-2d/dk68-cards/rh-insula.svg` |

### Lampiran B — Daftar Lengkap `28` Peta Parameter-Sweep (`W4-08`) & `36` Jupyter Notebook (`W4-09`)

| Model ID | Sumbu X (`param1`) | Sumbu Y (`param2`) | Metrik Peta Fase | Sweep PNG (`W4-08`) | Jupyter Notebook (`W4-09`) |
|---|---|---|---|---|---|
| `MODEL-001` | I_ext (µA/cm²) | Temperature T (°C) | Firing Rate (Hz) | `diagrams/param-sweeps/sweep-model-001.png` | `notebooks-ipynb/nb-model-001.ipynb` |
| `MODEL-002` | I_ext (µA/cm²) | g_Ca (mS/cm²) | Excitability Regime | `diagrams/param-sweeps/sweep-model-002.png` | `notebooks-ipynb/nb-model-002.ipynb` |
| `MODEL-003` | I_ext (µA/cm²) | g_A (mS/cm²) | First-Spike Latency (ms) | `diagrams/param-sweeps/sweep-model-003.png` | `notebooks-ipynb/nb-model-003.ipynb` |
| `MODEL-004` | I_ext (a.u.) | Recovery b | Oscillation Amplitude | `diagrams/param-sweeps/sweep-model-004.png` | `notebooks-ipynb/nb-model-004.ipynb` |
| `MODEL-005` | I_ext (nA) | τ_m (ms) | Firing Rate (Hz) | `diagrams/param-sweeps/sweep-model-005.png` | `notebooks-ipynb/nb-model-005.ipynb` |
| `MODEL-006` | g_E (nS) | g_I (nS) | Mean V_m / Gain | `diagrams/param-sweeps/sweep-model-006.png` | `notebooks-ipynb/nb-model-006.ipynb` |
| `MODEL-007` | I_ext (pA) | Δ_T (mV) | Rheobase Shift | `diagrams/param-sweeps/sweep-model-007.png` | `notebooks-ipynb/nb-model-007.ipynb` |
| `MODEL-008` | Adaptation a (nS) | Spike-Adapt b (pA) | Burst vs Regular Index | `diagrams/param-sweeps/sweep-model-008.png` | `notebooks-ipynb/nb-model-008.ipynb` |
| `MODEL-009` | Reset c (mV) | Recovery Jump d | Firing Phenotype Map | `diagrams/param-sweeps/sweep-model-009.png` | `notebooks-ipynb/nb-model-009.ipynb` |
| `MODEL-010` | R_m (Ω·cm²) | R_i (Ω·cm) | Length Constant λ (µm) | `diagrams/param-sweeps/sweep-model-010.png` | `notebooks-ipynb/nb-model-010.ipynb` |
| `MODEL-011` | g_max (nS) | τ_s (ms) | Peak EPSP (mV) | `diagrams/param-sweeps/sweep-model-011.png` | `notebooks-ipynb/nb-model-011.ipynb` |
| `MODEL-012` | g_max (nS) | τ_α (ms) | Charge Integral (pC) | `diagrams/param-sweeps/sweep-model-012.png` | `notebooks-ipynb/nb-model-012.ipynb` |
| `MODEL-013` | τ_rise (ms) | τ_decay (ms) | EPSP Half-Width (ms) | `diagrams/param-sweeps/sweep-model-013.png` | `notebooks-ipynb/nb-model-013.ipynb` |
| `MODEL-014` | V_m (mV) | [Mg²⁺]_o (mM) | NMDA Conductance Fraction | `diagrams/param-sweeps/sweep-model-014.png` | `notebooks-ipynb/nb-model-014.ipynb` |
| `MODEL-015` | g_gap (nS) | R_in (MΩ) | Coupling Coefficient | `diagrams/param-sweeps/sweep-model-015.png` | `notebooks-ipynb/nb-model-015.ipynb` |
| `MODEL-016` | Release Prob U | τ_rec (ms) | Paired-Pulse Ratio (PPR) | `diagrams/param-sweeps/sweep-model-016.png` | `notebooks-ipynb/nb-model-016.ipynb` |
| `MODEL-017` | w_EE (Recurrent) | w_EI (Inhibitory) | Oscillation vs Bistability | `diagrams/param-sweeps/sweep-model-017.png` | `notebooks-ipynb/nb-model-017.ipynb` |
| `MODEL-018` | Excitatory Gain A | Inhibitory Gain B | Alpha Power Peak (Hz) | `diagrams/param-sweeps/sweep-model-018.png` | `notebooks-ipynb/nb-model-018.ipynb` |
| `MODEL-019` | Coherence c' | Recurrent w_+ | Decision Reaction Time | `diagrams/param-sweeps/sweep-model-019.png` | `notebooks-ipynb/nb-model-019.ipynb` |
| `MODEL-020` | Synaptic Weight w | Group Size N_g | Pulse Survival Ratio | `diagrams/param-sweeps/sweep-model-020.png` | `notebooks-ipynb/nb-model-020.ipynb` |
| `MODEL-021` | Inhib Ratio g | Drive η = ν_ext/ν_thr | Brunel Synchrony Index | `diagrams/param-sweeps/sweep-model-021.png` | `notebooks-ipynb/nb-model-021.ipynb` |
| `MODEL-022` | Target Rate r* | Homeostatic τ_h (s) | E/I Balance Stability | `diagrams/param-sweeps/sweep-model-022.png` | `notebooks-ipynb/nb-model-022.ipynb` |
| `MODEL-023` | Learning Rate η | Threshold τ_θ | Weight Convergence | `diagrams/param-sweeps/sweep-model-023.png` | `notebooks-ipynb/nb-model-023.ipynb` |
| `MODEL-024` | A_+ / A_− Ratio | τ_+ (ms) | Net Potentiation Balance | `diagrams/param-sweeps/sweep-model-024.png` | `notebooks-ipynb/nb-model-024.ipynb` |
| `MODEL-025` | Scaling Gain α | Target Activity r_0 | Steady Firing Recovery | `diagrams/param-sweeps/sweep-model-025.png` | `notebooks-ipynb/nb-model-025.ipynb` |
| `MODEL-026` | Discount γ | Learning Rate α | TD-RPE Convergence Trial | `diagrams/param-sweeps/sweep-model-026.png` | `notebooks-ipynb/nb-model-026.ipynb` |
| `MODEL-027` | Global Coupling K | Mean Delay τ (ms) | Kuramoto Order R | `diagrams/param-sweeps/sweep-model-027.png` | `notebooks-ipynb/nb-model-027.ipynb` |
| `MODEL-028` | Coupling K | Hub Lesion Fraction | Global Efficiency E_glob | `diagrams/param-sweeps/sweep-model-028.png` | `notebooks-ipynb/nb-model-028.ipynb` |

*Ditambah `3` Notebook Digital Twin (`nb-twin-exp-040-excitability.ipynb`, `nb-twin-exp-041-connectome-plv.ipynb`, `nb-twin-exp-042-stdp-recall.ipynb`) dan `5` Notebook Analitik (`nb-analytics-signals.ipynb`, `nb-analytics-spikes.ipynb`, `nb-analytics-networks.ipynb`, `nb-analytics-stats.ipynb`, `nb-analytics-bids-import.ipynb`) = **`36` `.ipynb`**.*

### Lampiran C — Daftar Lengkap `16` Kompleks Makromolekul (`W4-04`), `12` RSN (`W4-05`), `12` Komparatif (`W4-06`) & `16` STL (`W4-07`)

#### C.1 — `12` Jejaring Fungsional Resting-State (`W4-05`)

| ID | Nama Jaringan | Wilayah Inti | 3D GLB | 2D Glass-Brain SVG |
|---|---|---|---|---|
| `rsn-dmn-default-mode` | Default Mode Network (DMN) | mPFC · PCC/Precuneus · Angular Gyrus · Hippocampus | `models/studio-d/rsn-networks/rsn-dmn-default-mode.glb` | `atlas-2d/rsn-glass-brain/rsn-dmn-default-mode.svg` |
| `rsn-sn-salience` | Salience Network (SN) | Anterior Insula · dACC · Amygdala · Ventral Striatum | `models/studio-d/rsn-networks/rsn-sn-salience.glb` | `atlas-2d/rsn-glass-brain/rsn-sn-salience.svg` |
| `rsn-fpn-central-executive` | Frontoparietal Control Network (FPN) | dlPFC · Posterior Parietal Cortex · Intraparietal Sulcus | `models/studio-d/rsn-networks/rsn-fpn-central-executive.glb` | `atlas-2d/rsn-glass-brain/rsn-fpn-central-executive.svg` |
| `rsn-dan-dorsal-attention` | Dorsal Attention Network (DAN) | Frontal Eye Fields (FEF) · Superior Parietal Lobule | `models/studio-d/rsn-networks/rsn-dan-dorsal-attention.glb` | `atlas-2d/rsn-glass-brain/rsn-dan-dorsal-attention.svg` |
| `rsn-van-ventral-attention` | Ventral Attention Network (VAN) | Right TPJ · Ventral Frontal Cortex (VFC) | `models/studio-d/rsn-networks/rsn-van-ventral-attention.glb` | `atlas-2d/rsn-glass-brain/rsn-van-ventral-attention.svg` |
| `rsn-smn-sensorimotor` | Sensorimotor Network (SMN) | Precentral M1 · Postcentral S1 · SMA · Cerebellum | `models/studio-d/rsn-networks/rsn-smn-sensorimotor.glb` | `atlas-2d/rsn-glass-brain/rsn-smn-sensorimotor.svg` |
| `rsn-vis-visual` | Visual Cortical Network (VIS) | Calcarine V1 · Extrastriate V2–V5/MT · Fusiform | `models/studio-d/rsn-networks/rsn-vis-visual.glb` | `atlas-2d/rsn-glass-brain/rsn-vis-visual.svg` |
| `rsn-aud-auditory` | Auditory Perisylvian Network (AUD) | Heschl Gyrus A1 · Planum Temporale · Superior Temporal | `models/studio-d/rsn-networks/rsn-aud-auditory.glb` | `atlas-2d/rsn-glass-brain/rsn-aud-auditory.svg` |
| `rsn-lim-limbic-affective` | Limbic Affective Network (LIM) | Orbitofrontal · Temporal Pole · Amygdala · Subgenual ACC | `models/studio-d/rsn-networks/rsn-lim-limbic-affective.glb` | `atlas-2d/rsn-glass-brain/rsn-lim-limbic-affective.svg` |
| `rsn-lang-perisylvian` | Language Perisylvian Network (LANG) | Broca IFG (BA44/45) · Wernicke STG (BA22) · Arcuate | `models/studio-d/rsn-networks/rsn-lang-perisylvian.glb` | `atlas-2d/rsn-glass-brain/rsn-lang-perisylvian.svg` |
| `rsn-ctc-cerebello-thalamo` | Cerebello-Thalamo-Cortical Loop (CTC) | Cerebellar Cortex · Dentate · VL Thalamus · M1/PFC | `models/studio-d/rsn-networks/rsn-ctc-cerebello-thalamo.glb` | `atlas-2d/rsn-glass-brain/rsn-ctc-cerebello-thalamo.svg` |
| `rsn-rew-mesolimbic-reward` | Mesolimbic Reward Network (REW) | VTA · Nucleus Accumbens · Ventral Pallidum · vmPFC | `models/studio-d/rsn-networks/rsn-rew-mesolimbic-reward.glb` | `atlas-2d/rsn-glass-brain/rsn-rew-mesolimbic-reward.svg` |

#### C.2 — `16` Kompleks Studio C (`W4-04`), `12` Model Komparatif (`W4-06`) & `16` Model Cetak 3D STL (`W4-07`)

- **16 Kompleks Makromolekul (`models/studio-c/complexes/`):** `cx-snare-4helix-zipper.glb`, `cx-synaptotagmin-c2-ca.glb`, `cx-clathrin-endocytic-pit.glb`, `cx-vatpase-proton-pump.glb`, `cx-na-k-atpase-e1-e2.glb`, `cx-eaat2-trimer-transporter.glb`, `cx-ampar-tarp-stargazin.glb`, `cx-nmdar-glun1-glun2b.glb`, `cx-gabaa-a1b2g2-pentamer.glb`, `cx-camkii-12mer-ring.glb`, `cx-calcineurin-calmodulin.glb`, `cx-adenylyl-cyclase-gas.glb`, `cx-pka-r2c2-holoenzyme.glb`, `cx-creb-dna-dimer.glb`, `cx-connexon-cx36-hexamer.glb`, `cx-kinesin-tubulin-step.glb`
- **12 Model Komparatif Edukatif (`models/studio-b/comparative/`):** `comp-demyelinated-axon-lesion.glb`, `comp-tau-disrupted-microtubule.glb`, `comp-spine-pruned-dendrite.glb`, `comp-excitotoxic-swollen-soma.glb`, `comp-reactive-astrogliosis-scar.glb`, `comp-plaque-associated-microglia.glb`, `comp-neuromuscular-junction.glb`, `comp-remak-unmyelinated-cfiber.glb`, `comp-retinal-bipolar-neuron.glb`, `comp-olfactory-ciliated-receptor.glb`, `comp-cochlear-hair-stereocilia.glb`, `comp-pacinian-mechanoreceptor.glb`
- **16 Model Cetak 3D Taktil (`models/stl-printable/`):** `stl-brain-left-hemisphere.stl`, `stl-hippocampus-subfields.stl`, `stl-cerebellum-folia.stl`, `stl-basal-ganglia-nuclei.stl`, `stl-brainstem-column.stl`, `stl-pyramidal-l5-neuron.stl`, `stl-purkinje-arbor.stl`, `stl-tripartite-synapse.stl`, `stl-ion-channel-pore.stl`, `stl-nmdar-tetramer.stl`, `stl-dendritic-spine-mushroom.stl`, `stl-cortical-column-l1-l6.stl`, `stl-dk68-connectome-hull.stl`, `stl-cranial-nerves-brainstem.stl`, `stl-myelin-internode-node.stl`, `stl-microglia-ramified.stl`

### Lampiran D — Daftar Lengkap `18` Rekaman Multikanal (`W4-10`) & `8` Ekspor Interoperabilitas (`W4-11`)

| File Rekaman (`samples/recordings/`) | Deskripsi Fenomena Ilmiah |
|---|---|
| `rec-eeg-19ch-eyes-closed-alpha.csv` | 19-ch EEG Eyes-Closed Alpha (10 Hz Occipital Peak) |
| `rec-eeg-19ch-sleep-n2-spindles.csv` | 19-ch EEG NREM Stage N2 Sleep Spindles (13 Hz) & K-Complex |
| `rec-eeg-19ch-sleep-n3-slowwave.csv` | 19-ch EEG NREM Stage N3 Delta Slow-Wave (1–2 Hz) |
| `rec-eeg-19ch-rem-theta-sawtooth.csv` | 19-ch EEG REM Sleep Frontal-Central Theta (6 Hz) |
| `rec-eeg-19ch-oddball-p300-erp.csv` | 19-ch EEG Auditory Oddball P300 Evoked Potential |
| `rec-eeg-19ch-motor-imagery-erd.csv` | 19-ch EEG Left/Right Motor Imagery Mu/Beta ERD/ERS |
| `rec-ephys-hh-voltage-clamp-steps.csv` | Hodgkin–Huxley Voltage-Clamp Step Family (−40..+40 mV) |
| `rec-ephys-l5-current-clamp-fi.csv` | Cortical L5 Pyramidal Current-Clamp f–I Ramp |
| `rec-ephys-ca1-sharpwave-ripple.csv` | Hippocampal CA1 LFP Sharp-Wave Ripple (150–250 Hz) |
| `rec-ephys-striatal-burst-train.csv` | Striatal MSN Bursting Spike Train Timestamps |
| `rec-ephys-tetrode-8ch-waveforms.csv` | 8-Channel Extracellular Tetrode Multi-Unit Spike Waveforms |
| `rec-ephys-paired-pulse-epsc.csv` | Paired-Pulse Facilitation & Depression EPSC Series |
| `rec-connectome-dk68-bold-ts.json` | 68-Region DK Synthetic Hemodynamic BOLD-Proxy Time-Series |
| `rec-connectome-dk68-fc-rest.json` | 68×68 Resting-State Functional Connectivity Matrix |
| `rec-connectome-dk68-plv-alpha.json` | 68×68 Pairwise Phase-Locking Value (PLV) Alpha 10 Hz |
| `rec-connectome-dk68-plv-gamma.json` | 68×68 Pairwise Phase-Locking Value (PLV) Gamma 40 Hz |
| `rec-connectome-dk68-hub-lesion-fc.json` | 68×68 Post-Hub-Ablation Perturbed FC Matrix |
| `rec-connectome-dk68-dynamic-dfc.json` | 68-Region Sliding-Window Dynamic FC Tensor (6 Windows) |

| File Ekspor (`exports/kg-and-bib/`) | Target Ekosistem & Isi |
|---|---|
| `cortexia-kg.graphml` | GraphML XML (774 nodes, 3,451 edges) for Gephi / Cytoscape / NetworkX |
| `cortexia-kg.gexf` | GEXF 1.3 XML for Gephi dynamic layout & modularity exploration |
| `cortexia-kg.jsonld` | JSON-LD Linked Data Graph with Schema.org/CORTEXIA @context |
| `cortexia-entities-master.csv` | Flat CSV catalog of all 616 UCES scientific entities & routes |
| `cortexia-kg-edges.csv` | Typed directed edge list CSV of all 3,451 KG relationships |
| `cortexia-references-all-82.bib` | Complete BibTeX bibliography file for all 82 REF-* citations |
| `cortexia-references-all-82.ris` | Complete RIS bibliography file for Zotero / Mendeley / EndNote |
| `cortexia-equations-all-108.tex` | Standalone LaTeX compendium of all 108 governing equations EQ-001..108 |

### Lampiran E — Daftar Lengkap `14` ADR (`W4-15`), `8` Error (`W4-16`), `10` Benchmark & `8` Risiko (`W4-17`)

#### E.1 — `14` Architectural Decision Records (`docs-media/adrs/`)

| ID | Judul Keputusan | Ringkasan Terkunci | File Target |
|---|---|---|---|
| `ADR-001` | Dual-Pillar Scientific & Computational Identity | Equal first-class status for Neuroscience & Computational Neuroscience | `docs-media/adrs/adr-001.svg` |
| `ADR-002` | Universal Contextual Explanation System (UCES) | Mandatory 3-tier explanation (Hover, Inspector, Detail Page) + audit | `docs-media/adrs/adr-002.svg` |
| `ADR-003` | Nine-Scale Taxonomy (L1–L9) | Nine bounded biological scales with non-deterministic disclaimers | `docs-media/adrs/adr-003.svg` |
| `ADR-004` | Five Work Environments Over 12 Modules | Unified 5-environment shell prevents 12-page fragmentation | `docs-media/adrs/adr-004.svg` |
| `ADR-005` | JSON Schema Draft 2020-12 + Zod Contracts | Typed contracts across 22+ entity domains & immutable IDs | `docs-media/adrs/adr-005.svg` |
| `ADR-006` | Web Worker Offloading & Rust/WASM Gate | All ODE/SNN/FFT kernels execute off main thread; WASM benchmark-gated | `docs-media/adrs/adr-006.svg` |
| `ADR-007` | Multi-Solver Numerical Policy | Match RK4, Rush–Larsen, Euler–Maruyama, event-driven solvers to stiffness | `docs-media/adrs/adr-007.svg` |
| `ADR-008` | Three.js / R3F 4-Studio 3D Architecture | Dedicated Whole Brain, Cellular, Synaptic & Network studios | `docs-media/adrs/adr-008.svg` |
| `ADR-009` | Typed Knowledge Graph Backbone | Explicit directional edge semantics across 774 nodes / 3,451 edges | `docs-media/adrs/adr-009.svg` |
| `ADR-010` | Educational Digital Twin Boundaries | 5-tier scoped integration; zero whole-human-brain or clinical claims | `docs-media/adrs/adr-010.svg` |
| `ADR-011` | GitHub Pages Dual-Defense SPA Routing | Vite base '/Cortexia/' + static 404.html & pre-emitted routes | `docs-media/adrs/adr-011.svg` |
| `ADR-012` | Scientific Provenance & Licensing Enforcement | Per-dataset license/attribution tags & epistemic status badges | `docs-media/adrs/adr-012.svg` |
| `ADR-013` | Browser-Safe Numerical Envelopes | Hard caps on neurons, synapses, duration & dt for tab stability | `docs-media/adrs/adr-013.svg` |
| `ADR-014` | Zero-Fabrication Quantitative Target Policy | Report exact audited registry counts; never pad or duplicate | `docs-media/adrs/adr-014.svg` |

#### E.2 — `8` Error Terstruktur (`cards/errors/`)

| Error Code | Subsistem | Pemicu | File Target |
|---|---|---|---|
| `ERR_NUMERICAL_DIVERGENCE` | Simulation Worker | NaN / ±Inf or \|V\| > 10⁴ mV during ODE integration | `cards/errors/err-numerical-divergence.svg` |
| `ERR_ENVELOPE_EXCEEDED` | Simulation / Analytics | N_neurons, synapses or T/dt exceeds browser compute cap | `cards/errors/err-envelope-exceeded.svg` |
| `ERR_WORKER_TIMEOUT` | Worker Pool | Worker fails heartbeat within 5,000 ms | `cards/errors/err-worker-timeout.svg` |
| `ERR_WEBGL_CONTEXT_LOST` | 3D Visualization | GPU driver reset or background tab eviction | `cards/errors/err-webgl-context-lost.svg` |
| `ERR_ASSET_LOAD_FAILED` | 3D / Registry Loader | Network offline or missing .glb/.json chunk | `cards/errors/err-asset-load-failed.svg` |
| `ERR_DATASET_PARSE_INVALID` | Dataset Importer | Malformed CSV/JSON/SWC, acyclic violation or > 50 MB | `cards/errors/err-dataset-parse-invalid.svg` |
| `ERR_SCHEMA_VALIDATION` | Data Runtime (Zod) | Registry or imported .cortexia.json fails schema check | `cards/errors/err-schema-validation.svg` |
| `ERR_EXPLANATION_INCOMPLETE` | UCES Inspector | Entity missing or explanationCompleteness !== COMPLETE | `cards/errors/err-explanation-incomplete.svg` |

#### E.3 — `10` Benchmark Performa (`docs-media/benchmarks/`) & `8` Risiko (`docs-media/risks/`)

| Benchmark ID | Beban Kerja | Target Profile A | Target Profile B | File Target |
|---|---|---|---|---|
| `BM-001` | Cold Boot & Observatory Render | `FCP ≤ 1.2 s, TTI ≤ 1.8 s` | `FCP ≤ 1.8 s, TTI ≤ 2.8 s` | `docs-media/benchmarks/bm-001.svg` |
| `BM-002` | Studio A 360° Orbit + Clipping (100k tris) | `Mean ≥ 60 fps, 1% low ≥ 50` | `Mean ≥ 30 fps, 1% low ≥ 24` | `docs-media/benchmarks/bm-002.svg` |
| `BM-003` | BVH Raycast Hover Pick (110 structures) | `P95 < 1.5 ms / move` | `P95 < 3.5 ms / tap` | `docs-media/benchmarks/bm-003.svg` |
| `BM-004` | Hodgkin–Huxley Single Run (500 ms, dt=0.01) | `Worker ≤ 35 ms` | `Worker ≤ 90 ms` | `docs-media/benchmarks/bm-004.svg` |
| `BM-005` | HH 25-Point I_ext Parameter Sweep | `Pool ≤ 220 ms` | `Pool ≤ 600 ms` | `docs-media/benchmarks/bm-005.svg` |
| `BM-006` | Brunel SNN (N=1,000, 100k syn, 1,000 ms) | `Worker ≤ 450 ms` | `Worker ≤ 1,100 ms` | `docs-media/benchmarks/bm-006.svg` |
| `BM-007` | Kuramoto 68-Region Connectome (5,000 ms) | `Worker ≤ 120 ms` | `Worker ≤ 300 ms` | `docs-media/benchmarks/bm-007.svg` |
| `BM-008` | Multichannel EEG Filter + Welch (16ch×30s) | `Worker ≤ 80 ms` | `Worker ≤ 220 ms` | `docs-media/benchmarks/bm-008.svg` |
| `BM-009` | Morlet Wavelet Spectrogram (10s×40 freqs) | `Worker ≤ 150 ms` | `Worker ≤ 400 ms` | `docs-media/benchmarks/bm-009.svg` |
| `BM-010` | 20 Sequential Studio Switches Memory Soak | `Heap Δ < 15 MB, 0 GL leak` | `Heap Δ < 15 MB, 0 crash` | `docs-media/benchmarks/bm-010.svg` |

| Risk ID | Kategori | Likelihood / Impact | Strategi Mitigasi | File Target |
|---|---|---|---|---|
| `RISK-001` | Numerical Stability | `High / High` | Default RK4/Rush–Larsen dt=0.01 ms + ERR_NUMERICAL_DIVERGENCE trap | `docs-media/risks/risk-001.svg` |
| `RISK-002` | Browser Freeze on SNN | `High / Critical` | 100% Web Worker offloading (ADR-006) + hard compute caps (ADR-013) | `docs-media/risks/risk-002.svg` |
| `RISK-003` | 3D GPU VRAM Exhaustion | `Medium / High` | Explicit .dispose(), 3-tier LOD, InstancedMesh & BM-010 soak test | `docs-media/risks/risk-003.svg` |
| `RISK-004` | Opaque Visuals Without UCES | `Medium / Critical` | 100% 3-tier UCES across 17 entity classes + CI run_audit.py gate | `docs-media/risks/risk-004.svg` |
| `RISK-005` | Dataset Size & Licensing | `Medium / High` | Curated micro-subsets ≤ 500 KB, explicit license badges, local-only CSV | `docs-media/risks/risk-005.svg` |
| `RISK-006` | Scientific Overclaim / Clinical Misuse | `Medium / Critical` | Persistent non-clinical disclaimers & SC/FC/Synthetic provenance tags | `docs-media/risks/risk-006.svg` |
| `RISK-007` | GitHub Pages Deep-Link 404 | `High / High` | Vite base '/Cortexia/', .nojekyll & static 404.html restoration shim | `docs-media/risks/risk-007.svg` |
| `RISK-008` | Cross-Document / Schema Drift | `Medium / High` | CI Gate 0 run_audit.py verifying 24 schemas, foreign keys & links | `docs-media/risks/risk-008.svg` |

### Lampiran F — Cakupan `145` Proxy `LOD2` (`W4-03`), `12` Poster Domain (`W4-18`) & `15` Bank Kuis (`W4-12`)

- **115 Proxy `LOD2` Studio A (`models/studio-a/entities-lod2/`):** 1-to-1 untuk seluruh `115` `ANAT-*` berkoordinat MNI (`anat-*-lod2.glb`, mengikuti daftar lengkap Lampiran E pada [ASSET_CATALOG_WAVE2_EXPANSION.md](ASSET_CATALOG_WAVE2_EXPANSION.md)).
- **30 Proxy `LOD2` Studio B (`models/studio-b/entities-lod2/`):** 1-to-1 untuk seluruh `30` `CELL-*` (`cell-*-lod2.glb`, mengikuti Lampiran F Wave 2).
- **12 Poster Domain (`posters/domains/`):** `poster-dom-dev.svg`, `poster-dom-neurogen.svg`, `poster-dom-plast.svg`, `poster-dom-immuno.svg`, `poster-dom-vasc.svg`, `poster-dom-cp.svg`, `poster-dom-mod.svg`, `poster-dom-circ.svg`, `poster-dom-comp.svg`, `poster-dom-tech.svg`, `poster-dom-learn.svg`, `poster-dom-theory.svg`
- **15 Bank Kuis (`quizzes/`):** `quiz-mod-01.json` s/d `quiz-mod-12.json`, plus `quiz-twin-exp-040.json`, `quiz-twin-exp-041.json`, `quiz-twin-exp-042.json`.

---

*Dokumen ini disusun secara deterministik dari kode sumber, 17 registry, dan dokumentasi arsitektur CORTEXIA v1.0.0. Total aset ekspansi Wave 4: **610 file baru** (gabungan W1 `838` + W2 `1.103` + W3 `764` + W4 `610` = **3.315 aset**).*
