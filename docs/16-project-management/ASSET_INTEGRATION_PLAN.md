# Rencana Pemasangan Aset — CORTEXIA

**Document ID:** `DOC-PM-007`  
**Status:** Selesai 2027-01-01 di branch `feat/asset-integration`, belum dirilis ke `main`  
**Last Updated:** 2026-12-30

---

## 1. Tujuan (Purpose and Scope)

Memasang seluruh 5542 file di `public/assets/` ke aplikasi, tanpa sisa. Daftar per file, lengkap dengan fase dan tempatnya, ada di [asset-inventory.csv](asset-inventory.csv).

Aturan "terpakai": setiap file harus dimuat oleh halaman, menu unduh, proses build, uji otomatis, atau dokumentasi. Sebuah uji di CI akan gagal kalau ada satu file yang tidak punya pemakai.

## 2. Hasil pemeriksaan aset

Yang sudah baik:

- Semua file SVG, JSON, GLB, dan XML bisa dibaca; tidak ada file kosong.
- Nama file cocok dengan ID registry, jadi pemasangan bisa otomatis per entitas.
- Tidak ada tautan gambar atau skrip ke server luar di SVG dan widget.

Yang harus dibenahi sebelum tampil sebagai data ilmiah:

| Temuan | Bukti | Tindakan |
|---|---|---|
| Preset berisi parameter salah | 61 dari 88 preset yang namanya cocok berbeda dari kernel. Contoh: preset TTX memakai `g_Na_max` 120, seharusnya 0. 18 preset lain belum dibandingkan karena namanya beda huruf besar/kecil | Hasilkan ulang dari kernel |
| Jejak preset bukan hasil simulasi | Banyak file identik; jejak TTX sama persis dengan jejak istirahat | Hasilkan ulang dari kernel |
| "Golden output" memakai templat | MODEL-001 sampai MODEL-009 berisi rentang nilai yang sama, −75,1 sampai 29,4, termasuk MODEL-004 yang tak berdimensi | Hasilkan ulang dari kernel |
| Bifurkasi dan konvergensi | 28 diagram bifurkasi memakai satu kurva; 19 plot konvergensi juga satu kurva | Hitung ulang per model |
| Ekspor NEURON | 28 file `.mod` memakai mekanisme generik yang sama, termasuk untuk sinapsis | Tulis ulang per model; model yang tidak cocok untuk NEURON diberi keterangan |
| Skrip Python analitik | Skrip STA menjalankan filter Butterworth, bukan STA; 26 skrip hampir sama | Tulis ulang per metode |
| Farmakologi salah | Kartu CaV1.2 mencantumkan ω-agatoxin/ω-conotoxin; kartu 5-HT3 mencantumkan LSD, ketanserin, buspirone | Koreksi 33 kartu dengan sumber |
| Teks pengisi | 28 kartu penurunan rumus, 52 loop kausal, dan 16 diagram engineering memakai langkah generik | Isi dari registry dan dokumen sumber |
| Bentuk 3D kembar | 799 GLB hanya punya 481 bentuk berbeda. Contoh: ACA, MCA, PCA identik; 15 kanal ion hanya 3 bentuk | Buat pembeda struktural; LOD jauh boleh tetap sederhana |
| Pratinjau dataset | Atlas parselasi ditampilkan sebagai deret waktu | Sesuaikan dengan jenis datasetnya |
| Peta korteks, matriks, irisan MNI | Hasil prosedural, tetapi namanya seperti data ukur | Pasang dengan label "sintetis/skematik" |
| Angka performa | Latensi p50 "Cold Boot" 12 ms, sedangkan targetnya 1,2 detik | Ganti dengan hasil ukur nyata |
| Screenshot PWA | Gambar tiruan, bukan tangkapan layar | Ambil ulang dari aplikasi |
| Teks terpotong, ikon hitam | Judul panjang terpotong; ikon `currentColor` jadi hitam bila dimuat lewat `<img>` | Perbaiki teks; ikon dipasang inline |

Perlakuan per file: 3539 pasang langsung, 1303 bangun ulang isinya di path yang sama, 493 pasang dengan label, 207 konversi teknis. File yang ternyata bermasalah saat dipasang akan ikut dibangun ulang.

## 3. Aturan pemasangan

1. Yang sudah bagus tidak diganti. Studio prosedural dan plot langsung dari kernel tetap menjadi tampilan utama; aset menambah, bukan menurunkan kualitas.
2. Halaman tidak dijejali. Satu gambar utama tampil langsung, sisanya di tab atau panel yang dimuat saat dibuka.
3. Aset 3D, video, dan audio hanya diunduh saat dibutuhkan. Audio mati secara default.
4. Semua gambar punya teks alternatif; animasi mengikuti pengaturan reduced motion.
5. Semua URL memakai base `/Cortexia/` dan huruf besar/kecil persis, karena server Linux membedakannya.

## 4. Urutan pengerjaan

Setiap fase ditutup dengan typecheck, lint, uji, dan satu commit, sehingga pekerjaan bisa dilanjutkan dari fase terakhir kalau terputus.

### Fase 0 — Fondasi

- Branch kerja `feat/asset-integration`; aset mentah di-commit lebih dulu.
- Indeks aset otomatis di `build-data.mjs` (entitas ke daftar aset).
- Komponen bersama: gambar dengan perbesar, ikon inline, penampil GLB, penampil SWC, video, audio, menu unduh, panel media entitas.
- `scripts/audit-assets.mjs`: menghitung file tanpa pemakai; target akhir 0.

### Fase 1 — Perbaikan isi

- Generator dari kernel asli untuk preset, jejak, golden output, sweep, sensitivitas, ruang fase, bifurkasi, validasi, konvergensi, dan figur publikasi.
- Koreksi farmakologi, penurunan rumus, loop kausal, skrip Python, dan ekspor simulator.
- Bentuk 3D kembar dibangun ulang; mesh diposisikan dengan koordinat registry.
- Perbaikan teks terpotong di seluruh SVG.

### Fase 2 — Shell, identitas, tema, aksesibilitas (365 file)

| Folder (`public/assets/`) | File | Dipasang di | Perlakuan |
|---|---:|---|---|
| `fonts` | 7 | `global.css` (@font-face Inter + JetBrains Mono, lokal) | Pasang |
| `brand` | 13 | Logo di TopBar, landing, favicon, layar loading; sisanya jadi unduhan press kit di `/about` | Pasang |
| `icons/pwa` | 8 | `index.html` + manifest PWA | Pasang |
| `config` | 1 | Manifest PWA utama | Pasang |
| `pwa/screenshots` | 6 | Manifest PWA (`screenshots`) | **Bangun ulang** |
| `social` | 23 | Tag OpenGraph/Twitter tiap modul (disuntik `postbuild.mjs`), README, press kit | Pasang |
| `social/subroutes` | 12 | Tag OpenGraph sub-rute analytics/knowledge/research | Pasang |
| `themes` | 12 | Pemilih tema di AppShell (6 tema), LUT chart, spec design system di `/about` | Pasang |
| `icons/environments` | 5 | Tab 5 lingkungan di AppShell | Konversi |
| `icons/modules` | 12 | Rail navigasi + kartu 12 modul | Konversi |
| `icons/ui` | 47 | Tombol shell, studio, lab, kontrol stimulus | Konversi |
| `icons/entities` | 22 | Hasil pencarian, `EntityRef`, tooltip UCES | Konversi |
| `icons/provenance` | 13 | `ProvenanceBadge` | Konversi |
| `icons/uces-classes` | 18 | Header Inspector UCES | Konversi |
| `cursors` | 8 | Kursor mode orbit/pan/zoom/ukur/lesi di 4 studio | Pasang |
| `hud` | 8 | Skala mm/um/nm, orientasi RAS, pin di `StudioViewport` | Pasang |
| `ui-chrome` | 14 | Pembatas, tile latar, empty state, banner rilis, kartu sitasi | Pasang |
| `patterns/a11y-fills` | 16 | Isian grafik E/I ramah buta warna di `components/charts` | Pasang |
| `textures/patterns` | 4 | Latar landing, panel dan vignette studio | Pasang |
| `illustrations/states` | 11 | Empty/loading/error: Inspector, pencarian, Research, Twin, WebGL, 404 | Pasang |
| `cards/errors` | 9 | `ErrorBoundary` + pesan error worker/importer | Pasang |
| `lottie` | 16 | Loading studio, worker, sweep, export, upload (pemutar Lottie ringan, hormati reduced motion) | Pasang |
| `audio` | 10 | Efek suara opsional: selesai simulasi, validasi (default mati) | Pasang |
| `onboarding` | 16 | Dialog bantuan "Tur & pintasan" per modul | Pasang |
| `onboarding/tours` | 16 | Mesin tur interaktif 12 modul + 4 studio (`data-tour`) | Pasang |
| `i18n-and-ux` | 14 | Glosarium EN/ID/ES/DE, dialog pintasan, OpenSearch, ekspor sitasi, manifest digabung | Pasang |
| `search-indexes` | 10 | Sinonim EN-ID, gen, Latin, simbol di `CommandSearchModal`; sitemap ke root dist | Pasang |
| `accessibility` | 14 | Teks alternatif gambar, chart dan mesh 3D | Pasang |

### Fase 3 — Landing & Observatory (88 file)

| Folder (`public/assets/`) | File | Dipasang di | Perlakuan |
|---|---:|---|---|
| `illustrations/modules` | 14 | Hero landing + kartu 12 modul di Observatory | Pasang |
| `illustrations/scales` | 9 | Navigator skala L1-L9 | Pasang |
| `illustrations/guided-path` | 8 | Langkah jalur belajar (`learningPath.ts`) | Pasang |
| `illustrations/journeys` | 10 | "Mulai sebagai siapa?" di landing (5 persona, 5 perjalanan) | Pasang |
| `illustrations/domains` | 12 | Kartu 12 domain riset Observatory + halaman entitas `DOM-*` | Pasang |
| `illustrations/timeline` | 1 | Linimasa neurosains di Observatory | Pasang |
| `media/showcases` | 16 | Showcase video 4 studio di landing (poster + lazy play) | Pasang |
| `badges/shields` | 6 | Footer landing + README | Pasang |
| `posters/domains` | 12 | Halaman domain `DOM-*`, bisa dibuka penuh dan dicetak | Pasang |

### Fase 4 — Neuroanatomi & Studio A (827 file)

| Folder (`public/assets/`) | File | Dipasang di | Perlakuan |
|---|---:|---|---|
| `atlas-2d/anatomy-cards` | 127 | Panel lokasi MNI struktur terpilih, Inspector, `/knowledge/ANAT-*` | Pasang |
| `atlas-2d/anatomy-plates` | 11 | Tab "Pelat 2D" Neuroanatomy | Pasang |
| `atlas-2d/classic-plates` | 12 | Tab "Pelat klasik"; juga ditautkan dari Systems & Analytics | Pasang |
| `atlas-2d/cortical-projections` | 24 | Pemilih proyeksi 4-view | Pasang + label |
| `atlas-2d/cranial-nerves` | 12 | Halaman saraf kranial `ANAT-CN-*` | Pasang |
| `atlas-2d/development` | 12 | Slider perkembangan otak (12 tahap) | Pasang |
| `atlas-2d/mni-slices` | 18 | Fallback 2D Studio A | Pasang |
| `atlas-2d/mni-stack` | 45 | Scrubber irisan aksial/koronal/sagital (45 irisan) | Pasang + label |
| `atlas-2d/neuraxis-sections` | 16 | Penampang melintang, berpasangan dengan slab 3D | Pasang |
| `atlas-2d/orientation-and-space` | 10 | Tab "Orientasi & ruang" | Pasang |
| `atlas-2d/vascular-territories` | 12 | Tab "Vaskular" | Pasang |
| `banners/anatomy-divisions` | 16 | Header tiap divisi di daftar struktur | Pasang |
| `diagrams/anatomy-trees` | 16 | Pohon taksonomi per divisi | Pasang |
| `icons/camera-presets` | 19 | Tombol preset kamera Studio A-D | Konversi |
| `icons/studio-layers` | 5 | Tombol layer Studio A | Konversi |
| `models/studio-a` | 54 | Layer 3D Studio A dengan LOD otomatis | Pasang + label |
| `models/studio-a/entities` | 115 | Penampil 3D struktur terpilih (115 `ANAT-*`) | **Bangun ulang** |
| `models/studio-a/entities-lod2` | 115 | LOD jauh/mobile dari mesh entitas | Pasang |
| `models/studio-a/cranial-nerves-detail` | 12 | Detail 12 saraf kranial | Pasang + label |
| `models/studio-a/development` | 8 | Slider perkembangan (3D) | Pasang + label |
| `models/studio-a/neuraxis-slabs` | 16 | Slab 3D penampang | **Bangun ulang** |
| `models/studio-a/subcortical-hd` | 16 | Layer subkortikal Studio A | Pasang + label |
| `models/studio-a/tractography` | 16 | Layer traktus Studio A | Pasang + label |
| `models/studio-a/vasculature` | 6 | Layer pembuluh darah Studio A | **Bangun ulang** |
| `models/comparative-species` | 10 | Pembanding 10 spesies | Pasang + label |
| `models/stl-printable` | 16 | Unduhan cetak 3D di menu Export studio | Pasang |
| `cards/comparative-species` | 10 | Kartu pembanding spesies | Pasang |
| `textures/cortical-maps` | 12 | Pola permukaan korteks Studio A | Pasang + label |
| `samples/tractography` | 16 | Garis traktus di Studio A + unduhan | Pasang |
| `exports/anatomy` | 2 | Unduhan tabel 127 struktur | Pasang |
| `exports/3d-interop` | 48 | Menu Export studio (OBJ/PLY) | Pasang |

### Fase 5 — Seluler & Studio B (436 file)

| Folder (`public/assets/`) | File | Dipasang di | Perlakuan |
|---|---:|---|---|
| `atlas-2d/cells-2d` | 30 | Fallback 2D Studio B + `/knowledge/CELL-*` | Pasang |
| `atlas-2d/ultrastructure` | 12 | Tab "Ultrastruktur" | Pasang |
| `cards/cell-electrophysiology` | 30 | Tab "Elektrofisiologi" sel terpilih | Pasang |
| `cards/cell-markers` | 30 | Tab "Marker" sel terpilih | Pasang + label |
| `cards/cell-sholl` | 30 | Tab "Morfometri" sel terpilih | Pasang |
| `samples/cell-markers` | 2 | Tabel marker 30x24 + unduhan | Pasang + label |
| `models/studio-b` | 28 | Scene Studio B dengan LOD otomatis | Pasang + label |
| `models/studio-b/entities` | 30 | Penampil 3D sel terpilih | **Bangun ulang** |
| `models/studio-b/entities-lod2` | 30 | LOD jauh/mobile sel | Pasang |
| `models/studio-b/comparative` | 12 | Galeri sel komparatif/patologi | **Bangun ulang** |
| `models/studio-b/spines-and-compartments` | 12 | Penjelajah spina & kompartemen | Pasang + label |
| `models/studio-b/ultrastructure` | 12 | Organel 3D, berpasangan dengan pelat 2D | **Bangun ulang** |
| `models/swc` | 30 | Pemuat morfologi SWC Studio B (30 sel) | Pasang |
| `models/swc-ext` | 12 | Varian SWC komparatif di Studio B | Pasang |
| `models/swc-compartments` | 12 | Morfologi untuk MODEL-010 (kabel) di Lab | Pasang |
| `textures/pbr` | 22 | Material Studio A-B | Pasang |
| `textures/pbr-bio` | 24 | Material jaringan Studio B-C | Pasang |
| `textures/matcaps` | 12 | Pemilih gaya render ("Golgi", "SEM", "GFP", dst.) | Pasang |
| `textures/micro-detail` | 12 | Bump/decal permukaan di 4 studio | Pasang |
| `textures/hdri` | 3 | Pencahayaan studio | Pasang |
| `textures/env-maps` | 12 | Pemilih latar/pencahayaan studio | Pasang |
| `textures/luts` | 8 | Colormap chart, voltase dan fase | Pasang |
| `config/studios` | 28 | Pencahayaan, tur kamera, clipping plane 4 studio | Pasang |
| `draco` | 3 | Decoder lokal; GLB resolusi penuh dikompres Draco agar unduhan kecil | Konversi |

### Fase 6 — Molekuler, Sinaptik & Studio C (488 file)

| Folder (`public/assets/`) | File | Dipasang di | Perlakuan |
|---|---:|---|---|
| `cards/molecules` | 51 | Panel molekul terpilih + `/knowledge/MOL-*` | Pasang |
| `cards/pharmacology` | 33 | Tab "Farmakologi" | **Bangun ulang** |
| `diagrams/channel-kinetics` | 33 | Tab "Kinetika" | Pasang |
| `diagrams/molecular-topology` | 65 | Tab "Topologi" | Pasang |
| `diagrams/neurochemistry-pathways` | 8 | Jalur sintesis neurotransmiter | Pasang |
| `illustrations/transmitters` | 22 | Peta proyeksi NT + struktur kimia | Pasang |
| `atlas-2d/synaptic-2d` | 7 | Fallback 2D Studio C + halaman Physiology | Pasang |
| `models/studio-c` | 15 | Scene Studio C dengan LOD otomatis | Pasang + label |
| `models/studio-c/channels` | 15 | Penampil 3D molekul | **Bangun ulang** |
| `models/studio-c/receptors` | 18 | Penampil 3D molekul | **Bangun ulang** |
| `models/studio-c/signaling` | 8 | Penampil 3D molekul | **Bangun ulang** |
| `models/studio-c/transmitters` | 14 | Penampil 3D molekul | **Bangun ulang** |
| `models/studio-c/transporters` | 10 | Penampil 3D molekul | **Bangun ulang** |
| `models/studio-c/complexes` | 16 | Galeri kompleks makromolekul | **Bangun ulang** |
| `models/studio-c/conformations` | 18 | Slider buka/tutup/inaktif kanal | **Bangun ulang** |
| `models/states` | 24 | Slider keadaan NMDAR/AMPAR/GPCR + 6 tahap sinapsis | Pasang + label |
| `sequences/mechanisms` | 52 | Urutan 4 tahap `MECH-*` di Synaptic & Physiology | Pasang |
| `textures/particle-sprites` | 12 | Partikel ion/vesikel Studio C | Pasang |
| `textures/sprites` | 11 | Partikel ion/NT dan penanda pilih Studio C-D | Pasang |
| `textures/shader-maps` | 12 | Input shader difusi/gating/pulse | Pasang |
| `shaders` | 28 | Material kustom 4 studio (dikompilasi dan diuji) | Pasang |
| `shaders/postfx` | 16 | Efek opsional studio + simulasi buta warna | Pasang |

### Fase 7 — Sirkuit, Konektom & Studio D (373 file)

| Folder (`public/assets/`) | File | Dipasang di | Perlakuan |
|---|---:|---|---|
| `atlas-2d/dk68-cards` | 68 | Panel 68 parsel di Studio D | Pasang |
| `atlas-2d/network-2d` | 3 | Fallback 2D Studio D | Pasang |
| `atlas-2d/rsn-glass-brain` | 12 | Pemilih 12 jaringan resting-state | Pasang |
| `illustrations/circuits` | 34 | Halaman sirkuit `CIRC-*` | Pasang |
| `wiring/circuits` | 34 | Tab "Wiring" sirkuit | Pasang |
| `samples/circuits-graph` | 34 | Data graf sirkuit interaktif di Studio D | Pasang |
| `models/studio-d` | 10 | Node/edge/lesi/hull Studio D | Pasang |
| `models/studio-d/circuits-3d` | 34 | Penampil 3D sirkuit terpilih | Pasang + label |
| `models/studio-d/dk68` | 68 | Parsel 3D konektom, diposisikan di koordinat DK68 | Pasang + label |
| `models/studio-d/motifs` | 12 | Galeri motif mikrosirkuit | Pasang |
| `models/studio-d/rsn-networks` | 12 | Mode resting-state Studio D | Pasang + label |
| `samples/matrices` | 4 | Matriks konektom Studio D + Analytics | Pasang |
| `samples/matrices-ext` | 8 | Pemilih topologi graf | Pasang |
| `samples/connectome-benchmarks` | 16 | Pemilih 16 matriks konektom | Pasang + label |
| `previews/connectome-benchmarks` | 16 | Thumbnail pemilih matriks | Pasang + label |
| `diagrams/conceptual-frameworks` | 8 | SC/FC/EC di Circuits; teori kesadaran di Cognition | Pasang |

### Fase 8 — Fisiologi, Lab & Digital Twin (1433 file)

| Folder (`public/assets/`) | File | Dipasang di | Perlakuan |
|---|---:|---|---|
| `illustrations/mechanisms` | 52 | Halaman mekanisme Physiology + `/knowledge/MECH-*` | Pasang |
| `diagrams/causal-loops` | 52 | Tab "Loop kausal" | **Bangun ulang** |
| `illustrations/oscillations` | 5 | Penjelajah pita osilasi | Pasang |
| `montages/eeg` | 16 | Montase EEG & topomap (Physiology + Analytics) | Pasang |
| `audio/sonification` | 24 | Tombol "dengarkan" pita EEG dan pola tembakan | Pasang |
| `audio/spatial-sonification` | 24 | Sonifikasi stereo osilasi/konektivitas | Pasang |
| `audio/wave4-acoustic` | 32 | Suara stimulus, tahap tidur, selesai simulasi | Pasang |
| `audio/webaudio-dsp` | 24 | Sonifikasi langsung dari jejak simulasi (WebAudio) | Pasang |
| `icons/lab-toolbar` | 32 | Toolbar Lab, simbol operator, stempel status data | Konversi |
| `cards/stimuli` | 10 | Pemilih protokol stimulus di Lab | Pasang |
| `samples/stimuli` | 10 | Data protokol stimulus Lab | Pasang |
| `cards/parameters` | 84 | `ScientificParameterControl` + `/knowledge/PARAM-*` | Pasang |
| `diagrams/param-sensitivity` | 84 | Popover sensitivitas parameter | **Bangun ulang** |
| `diagrams/param-sweeps` | 28 | Tab "Peta sweep" model | **Bangun ulang** |
| `diagrams/phase-planes` | 28 | Tab "Ruang fase" model | **Bangun ulang** |
| `diagrams/bifurcations` | 28 | Tab "Bifurkasi" model | **Bangun ulang** |
| `diagrams/model-architectures` | 44 | Blok model + 16 keluarga model | Pasang |
| `diagrams/numerical-and-dynamics` | 22 | Panduan solver di Lab | Pasang |
| `diagrams/derivations` | 28 | Langkah penurunan rumus di Lab + `/knowledge/equations` | **Bangun ulang** |
| `diagrams/experiment-protocols` | 42 | Panel protokol `EXP-*` | Pasang |
| `diagrams/biophysical-perturbations` | 18 | Tombol "Perturbasi klasik" di Lab | **Bangun ulang** |
| `samples/biophysical-perturbations` | 18 | Patch parameter tombol perturbasi | **Bangun ulang** |
| `illustrations/models` | 34 | Katalog 28 model + 6 track | Pasang |
| `illustrations/experiments` | 42 | Kartu eksperimen Lab/Research | Pasang |
| `cards/experiment-types` | 10 | Filter tipe eksperimen | Pasang |
| `banners/model-tracks` | 6 | Header 6 track di katalog model | Pasang |
| `presets/configs` | 106 | Preset yang bisa diimpor/diekspor | **Bangun ulang** |
| `presets/thumbnails` | 106 | Pratinjau tiap preset | **Bangun ulang** |
| `samples/preset-traces` | 106 | Jejak acuan yang bisa ditumpuk di plot | **Bangun ulang** |
| `samples/golden-outputs` | 28 | Uji regresi kernel + overlay "acuan" | **Bangun ulang** |
| `samples/benchmarks` | 4 | Kurva acuan STDP/AP di Lab & Analytics | Pasang + label |
| `samples/experiments` | 42 | Impor eksperimen siap jalan (42) | Pasang |
| `figures/pub-light-models` | 28 | Ekspor "figur publikasi" | **Bangun ulang** |
| `exports/simulators` | 168 | Menu "Ekspor ke Brian2/NEURON/Julia/Octave/NeuroML/SBML" | **Bangun ulang** |
| `illustrations/digital-twin` | 19 | Pipeline, tahap dan perbandingan Digital Twin | Pasang |
| `badges/twin-tiers` | 5 | Badge tier Digital Twin | Pasang |
| `embeds/widgets` | 12 | 12 kalkulator mini (iframe sandbox) di Lab, Physiology, Analytics | Pasang |
| `docs-media/videos-ext` | 12 | Video loop mekanisme di Lab, Synaptic, Circuits | Pasang |

### Fase 9 — Sistem & Kognisi (84 file)

| Folder (`public/assets/`) | File | Dipasang di | Perlakuan |
|---|---:|---|---|
| `models/studio-a/systems-3d` | 17 | Penampil 3D di halaman Systems | Pasang + label |
| `illustrations/systems` | 17 | Halaman sistem `SYS-*` | Pasang |
| `connectograms/systems` | 17 | Tab "Connectogram" | Pasang |
| `illustrations/cognition` | 11 | Halaman konsep `COG-*` | Pasang |
| `diagrams/cognitive-paradigms` | 11 | Tab "Paradigma tugas" | Pasang |
| `samples/cognitive-tasks` | 11 | Data jadwal trial + demo tugas singkat | Pasang |

### Fase 10 — Analitik (213 file)

| Folder (`public/assets/`) | File | Dipasang di | Perlakuan |
|---|---:|---|---|
| `illustrations/analytics` | 26 | Kartu 26 metode | Pasang |
| `illustrations/analytics-workspaces` | 5 | Header 5 workspace | Pasang |
| `diagrams/analytics-pipelines` | 26 | Panel "Cara kerja metode" | Pasang |
| `cards/analytics-warnings` | 26 | Panel "Batas interpretasi" (wajib tampil) | Pasang |
| `samples/csv` | 10 | Tombol "Muat contoh" importer | Pasang |
| `samples/bids` | 10 | Contoh paket BIDS importer | Pasang |
| `samples/recordings` | 18 | Rekaman contoh EEG/ephys/fMRI | Pasang + label |
| `samples/importer-fixtures` | 24 | Uji otomatis importer (valid + invalid) | Pasang |
| `samples/analytics-groundtruth` | 26 | Uji otomatis 26 metode + sinyal demo | **Bangun ulang** |
| `exports/analytics-python` | 26 | Unduhan skrip Python tiap metode | **Bangun ulang** |
| `models/neurotech` | 16 | Penampil 3D alat rekam di workspace Import/Signals | Pasang |

### Fase 11 — Knowledge & Research (916 file)

| Folder (`public/assets/`) | File | Dipasang di | Perlakuan |
|---|---:|---|---|
| `exports/csl-json` | 82 | Ekspor sitasi per referensi | Pasang |
| `exports/datacards` | 22 | Unduhan datacard dataset | Pasang |
| `exports/kg-and-bib` | 8 | Unduhan graf pengetahuan, BibTeX, RIS, LaTeX | Pasang |
| `exports/mathml` | 108 | MathML tersembunyi untuk pembaca layar + salin rumus | Pasang |
| `equations/symbolic` | 108 | Tabel variabel & cek dimensi rumus | Pasang |
| `cards/equations` | 108 | Kartu rumus, bisa dibagikan | Pasang |
| `cards/references` | 82 | Kartu 82 referensi | Pasang |
| `cards/datasheets` | 22 | Halaman dataset | Pasang |
| `illustrations/datasets` | 22 | Kartu dataset | Pasang |
| `samples/datasets-preview` | 22 | Tabel pratinjau dataset | **Bangun ulang** |
| `badges/provenance-sources` | 14 | Badge lisensi/repositori/coupling | Pasang |
| `cards/glossary` | 33 | Tab "Glosarium" di Knowledge | Pasang |
| `graphs/citations` | 2 | Linimasa sitasi di References | Pasang |
| `graphs/ego-hubs` | 48 | Subgraf 24 hub di Knowledge Graph | Pasang |
| `graphs/relations` | 22 | Filter 11 jenis relasi | Pasang |
| `icons/kg-nodes` | 20 | Legenda node graf | Konversi |
| `icons/kg-relations` | 11 | Legenda relasi graf | Konversi |
| `config/uces-contracts` | 17 | Uji kontrak UCES 17 kelas | Pasang |
| `validation/plots` | 19 | Kartu 19 kasus validasi | **Bangun ulang** |
| `validation/convergence` | 19 | Tab "Konvergensi" validasi | **Bangun ulang** |
| `validation/specs` | 19 | Toleransi kasus validasi + uji | Pasang |
| `validation/seals` | 6 | Segel hasil validasi | Pasang |
| `previews/assets-3d` | 34 | Poster memuat 3D + `/knowledge/ASSET-*` | Pasang |
| `samples/bundles` | 6 | "Mulai dari contoh" di Research | Pasang |
| `samples/notebooks` | 6 | Buku catatan contoh di Research | Pasang |
| `notebooks-ipynb` | 36 | Unduhan Jupyter per model/Twin/analitik | Pasang |
| `templates/publication` | 20 | Ekspor laporan/poster/slide di Research | Pasang |

### Fase 12 — Halaman baru `/learn` (121 file)

| Folder (`public/assets/`) | File | Dipasang di | Perlakuan |
|---|---:|---|---|
| `quizzes` | 15 | Kuis per topik di `/learn` | Pasang |
| `flashcards` | 30 | Kartu hafalan + unduhan Anki di `/learn` | Pasang |
| `curriculum/syllabi` | 12 | Silabus di `/learn` | Pasang |
| `curriculum/problem-sets` | 18 | Paket soal bertingkat di `/learn` | Pasang |
| `worksheets` | 22 | Lembar praktikum SVG/PDF di `/learn` dan modul terkait | Pasang |
| `cheatsheets/bilingual` | 12 | Lembar ringkas EN/ID di `/learn` dan modul terkait | Pasang |
| `posters/wall-charts` | 12 | Poster dinding, bisa dicetak | Pasang |

### Fase 13 — Halaman baru `/about`, dokumentasi, README (198 file)

| Folder (`public/assets/`) | File | Dipasang di | Perlakuan |
|---|---:|---|---|
| `diagrams/uces-blueprints` | 17 | Dokumentasi UCES di `/about` | Pasang |
| `docs-media` | 17 | Poster arsitektur, cheatsheet dan video demo di `/about` + README | Pasang |
| `docs-media/adrs` | 14 | `/about/architecture` + docs ADR | Pasang |
| `docs-media/architecture-ext` | 7 | `/about/architecture` + docs arsitektur | Pasang |
| `docs-media/engineering` | 16 | `/about/architecture` | **Bangun ulang** |
| `docs-media/schemas` | 24 | `/about/schemas` | Pasang |
| `docs-media/requirements` | 28 | `/about/requirements` | Pasang |
| `docs-media/risks` | 9 | `/about/requirements` (tab risiko) | Pasang |
| `docs-media/benchmarks` | 10 | `/about/performance` | Pasang |
| `diagrams/benchmark-telemetry` | 10 | `/about/performance` | **Bangun ulang** |
| `samples/benchmark-baselines` | 10 | Ambang regresi `run-benchmarks.mjs` | **Bangun ulang** |
| `print-light` | 24 | Stylesheet cetak, ekspor laporan, press kit, pelat uji buta warna | Pasang |
| `presentation` | 5 | Press kit: templat poster & slide, banner README | Pasang |
| `qr` | 7 | Tombol bagikan/QR + press kit | Pasang |

### Fase 14 — Pemeriksaan akhir

- Audit aset: 0 file tanpa pemakai, dari 5542 file.
- Typecheck, lint, uji unit, build, benchmark, e2e, dan axe WCAG AA.
- Cek visual semua halaman di desktop dan ponsel, termasuk 4 studio dan 6 tema.
- Bundle awal tetap di bawah batas 250 KB gzip.
- Perbarui `PHASE1_CHECKPOINT.md`, README, dan status dokumen ini.

## 5. Dampak dan batas

- Ukuran situs naik dari sekitar 14 MB menjadi sekitar 110 MB sebelum kompresi 3D. Pengunjung hanya mengunduh yang dibuka.
- Repo Git bertambah sekitar 100 MB secara permanen; menghapus file nanti tidak mengecilkan riwayatnya.
- Push ke `main` langsung memperbarui situs publik, jadi push menunggu persetujuan terpisah.
- Ekspor Julia, NEURON, Octave, dan Brian2 hanya bisa diuji jalan bila programnya terpasang. Yang tidak bisa diuji akan disebutkan.

## 6. Dokumen terkait

- [PHASE1_CHECKPOINT.md](PHASE1_CHECKPOINT.md)
- [asset-inventory.csv](asset-inventory.csv)
