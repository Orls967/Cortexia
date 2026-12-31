# Phase 1 Implementation Checkpoint Log — CORTEXIA

**Document ID:** `DOC-PM-006`  
**Status:** Living document (Phase 1 QA & Deployment)  
**Last Updated:** 2026-12-30

---

## 1. Purpose and Scope

This file is the resume point and execution audit log for Phase 1 implementation.

---

## 2. Checkpoint Status

| # | Checkpoint | Status | Evidence |
|---|---|---|---|
| CP-01 | Repository preflight (remote `Orls967/Cortexia`, branch `main`, clean, in sync) | DONE | `git remote -v`, Phase 0 audit passes with 0 errors |
| CP-02 | Phase 0 ingestion (docs, 24 schemas, 17 registries) | DONE | Decisions captured in Section 3 |
| CP-03 | Toolchain scaffold (React 19, Vite 8, TypeScript 6 strict, Vitest, Playwright, Three.js) | DONE | `package.json`, `vite.config.ts`, `tsconfig.json`, `index.html`, `public/404.html` |
| CP-04 | Registry → runtime data pipeline | DONE | `scripts/build-data.mjs` → `public/data/` (793 index entities, 616 explanations) |
| CP-05 | Typed data layer with Zod validation | DONE | `src/data/types.ts`, `src/data/registry.ts`, `src/data/routeResolver.ts` |
| CP-06 | Solver core (RK4, RK45, Euler, RK2, Thomas, LU, PRNG, stimulus, recorder) | DONE | `src/kernels/core/*`, `src/kernels/solvers/ode.ts` |
| CP-07 | Model kernels MODEL-001 … MODEL-016 | DONE | `src/kernels/models/{conductance,integrateFire,cable,synapses}.ts` |
| CP-08 | Model kernels MODEL-017 … MODEL-028 | DONE | `src/kernels/models/{populations,networks,graphs,plasticity,connectome}.ts` |
| CP-09 | Analytics kernels (26 methods) | DONE | `src/kernels/analytics/{fft,filters,spectral,spikes,graph,stats,index}.ts` |
| CP-10 | Validation cases `VAL-*` + Vitest suites | DONE | 19/19 VAL cases executable and passing |
| CP-11 | Workers, stores, app shell, design system | DONE | `src/workers/*`, `src/stores/*`, `src/styles/*`, `src/components/shell/*` |
| CP-12 | UCES (tooltip, inspector, knowledge pages, coverage audit) | DONE | `src/components/uces/*`, `KnowledgePage.tsx`, `tests/unit/platform_uces.test.ts` |
| CP-13 | Laboratory (5-panel workspace, sweeps, sensitivity) | DONE | `src/modules/m08-comp-lab/ComputationalLabPage.tsx` |
| CP-14 | Analytics environment + CSV import | DONE | `src/modules/m11-analytics/AnalyticsPage.tsx` |
| CP-15 | 3D engine + Studios A–D + procedural disclosure | DONE | `src/studios/*`, updated `asset-3d.schema.json` & `assets-3d.json` |
| CP-16 | Modules 01–12 pages | DONE | `src/modules/m01-*` … `m12-*` |
| CP-17 | Digital Twin (3 flagship experiments EXP-040..042) | DONE | `src/kernels/twin/*`, `DigitalTwinPage.tsx` |
| CP-18 | Research environment (runs, notebook, export/import) | DONE | `src/modules/m12-knowledge-library/ResearchPage.tsx` |
| CP-19 | E2E (Playwright + axe), performance benchmarks | DONE | `tests/e2e/cortexia.spec.ts` (6/6 passed), `scripts/run-benchmarks.mjs` (43.9 KB gz, 0.78 ms search) |
| CP-20 | CI workflow + GitHub Pages deployment + live verification | DONE | `.github/workflows/ci-deploy.yml`, `https://orls967.github.io/Cortexia/` (`npm run e2e:live` 6/6 passed) |
| CP-21 | Final completion report | DONE | `docs/16-project-management/COMPLETION_REPORT.md` |

### Asset integration (branch `feat/asset-integration`, plan in `ASSET_INTEGRATION_PLAN.md`)

| # | Step | Status | Evidence |
|---|---|---|---|
| CP-22 | Phase 0: placement table, asset index, shared viewers, audit | DONE | `scripts/asset-placements.mjs`, `npm run audit:assets` |
| CP-23 | Phase 1a: figures, analysis tests, simulator exports, dataset previews rebuilt from kernels and registries | DONE | `scripts/assets/gen-*.mjs` |
| CP-24 | Phase 1b: 290 3D models rebuilt (anatomy, sections, vessels, cells, organelles, molecules) with matching light versions | DONE | `scripts/assets/gen-3d-{anatomy,cells,molecules}.mjs`; view with `scripts/assets/sheet3d.mjs` |
| CP-25 | Phase 1c: EXP-041/042 swap, quiz links, synonyms and twin decks aligned with the registries | DONE | `registries/`, `scripts/assets/gen-worksheet-pdf.mjs` |
| CP-26 | Phase 1d: Digital Twin stage figures, engineering diagrams, mask icons | DONE | `gen-twins.mjs`, `gen-engineering.mjs` |
| CP-27 | Phases 2: mount assets page by page, final QA | DONE | Phase 2: six themes, fonts, preferences menu, help, tours, glossary, icons, viewport HUD, 404 page, per-page share tags and sitemap. 178 unit tests and 10 e2e tests pass (`E2E_CHANNEL=chrome npx playwright test`). |
| CP-28 | Phase 3: Landing and Observatory, 26 recorded videos | DONE | `scripts/assets/gen-videos.mjs` (model videos), `gen-screens.mjs videos` (studio recordings, needs a build). 178 unit, 10 e2e. |
| CP-29 | Phase 4: Neuroanatomy atlas, Studio A maps, vessels and fibres | DONE | Plates, surface maps and slices are generated from the Studio A geometry: `gen-cortex-maps.mjs`, `gen-atlas-plates.mjs` (run after `gen-3d-anatomy.mjs`). |
| CP-30 | Phase 5: cell shapes, cell cards, Studio B, guided tours, appearance picker | DONE | Order of generators: `gen-morphologies.mjs`, `gen-3d-cells.mjs`, `gen-cell-cards.mjs`, `gen-datasets.mjs`. Tours, lights and cuts: `gen-studio-config.mjs`. |
| CP-31 | Phase 6: molecule and mechanism figures, transmitter panels, state viewer, shader viewer, screen effects, Studio C cut | DONE | `gen-molecule-cards.mjs` (after `gen-3d-molecules.mjs`). Fixed: STDP plot on the synapse page used old curve and parameter names. |
| CP-32 | Phase 7: 34 circuits, 68 areas, 12 resting-state networks and 16 connectome matrices rebuilt; circuit atlas, matrix picker and Studio D areas, networks, signals and lesion markers | DONE | `gen-circuits.mjs`, then `gen-networks.mjs` (both after `gen-3d-anatomy.mjs`). Fixed: Studio D showed left and right mirrored; the old connectome matrices were random numbers. |
| CP-33 | Phase 8: mechanisms, experiments, solver, model and parameter pictures from the kernels; 12 calculators; physiology page with rhythms, sounds and EEG layouts; Lab guide, experiment shelf, setup import, replay and comparison; Digital Twin figures | DONE | `gen-mechanisms`, `gen-experiments`, `gen-numerics`, `gen-lab-cards`, `gen-eeg`, `gen-widgets`, `gen-twin-pipelines`. New stimuli in the kernel: chirp, burst-train, poisson. Fixed: a direct link to `/lab/MODEL-xxx` ran the wrong model; action potential stages pointed to the wrong mechanisms. |
| CP-34 | Phase 9: 17 system pathways in 2D, 3D and as ring diagrams; regions behind 11 mental functions; 11 classic tasks with trial lists and a player on the Cognition page | DONE | `gen-circuits.mjs systems`, `gen-circuits.mjs cognition`, `gen-systems.mjs`. Typical task results are synthetic and labelled so. |
| CP-35 | Phase 10: Analytics | DONE | 26 method pictures, steps and limit cards from the kernels; importer for signals, spikes, matrices, tables, BIDS, SWC and setups; 16 devices in 3D; channel comparison |
| CP-36 | Phase 11: Knowledge and Research | DONE | typeset equations, graph views, dataset previews, validation evidence, glossary; examples and publishing (reports, slides, posters, figures) from a run |
| CP-37 | Phase 12: Learn | DONE | 12 topics and 3 Digital Twin topics: lesson, quiz (90 questions), flashcards with repetition, 54 problems with answers calculated by the kernels, worksheets, English–Indonesian sheets, 12 wall charts |
| CP-38 | Phases 13–14: About, final QA | DONE | `/about` with design, checks and files; screenshots and share images taken from the app; every file in `public/assets` has a consumer (`npm run audit:assets`, in CI); stored runs of the 28 models checked in `tests/unit/assets.test.ts`; text contrast checked in all six themes in `tests/e2e/themes.spec.ts` |

---

## 3. Decisions Already Taken (do not re-derive)

1. **Registry IDs are authoritative.** Docs use mnemonic IDs (`EQ-HH-MEMBRANE`, `CIRC-HIPP-TRISYNAPTIC`, `ANAT-PREFRONTAL-CORTEX`); the registries use `EQ-011`, `CIRC-007`, `ANAT-DLPFC`. The app uses registry IDs only.
2. **3D geometry is procedural.** `assets-3d.json` and `schemas/assets/asset-3d.schema.json` are updated to `PROCEDURAL_PARAMETRIC_MESH` / `PROCEDURAL_EDUCATIONAL_APPROXIMATION` / `MIT_PROCEDURAL` anchored on registry MNI centroids, keeping `run_audit.py` green with 0 errors.
3. **Datasets `DSET-001`–`DSET-018` are catalog metadata only.** Synthetic benchmarks `DSET-019`–`DSET-021` are generated deterministically in-browser (`analyticsStore.ts`) and labeled synthetic; users can import CSV time-series data.
4. **Kernel-local parameters** without a `PARAM-*` registry ID resolve in UCES to their parent `MODEL-*` entity.
5. **Cancellation = terminate and respawn the worker.**
6. **No Rust/WASM** unless a measured benchmark misses budget.
7. **No `@react-three/drei`:** `OrbitControls` comes from `three/examples/jsm/controls/OrbitControls.js`.
8. **Charts are in-house Canvas2D/SVG** with Okabe–Ito palettes, Viridis/diverging colormaps, and accessible summary tables.
9. **Routing:** `BrowserRouter` with `basename` = Vite `base` (`/Cortexia/`), `public/404.html` sessionStorage redirect shim, `.nojekyll`.
10. **MODEL-028 covariance:** both OU Lyapunov and SAR covariances implemented and reported cleanly.
11. **Commits carry no AI attribution.**

---

## 4. Related Documents

- [IMPLEMENTATION_ROADMAP.md](IMPLEMENTATION_ROADMAP.md)
- [PROGRESS_TRACKER.md](PROGRESS_TRACKER.md)
- [COMPLETION_REPORT.md](COMPLETION_REPORT.md)

---

## State after CP-38 (asset integration finished)

All phases are committed on `feat/asset-integration`. A push to `main` publishes the site, so it needs the owner's approval.

**Known limits:**
- `SOLVER-HYBRID-SPIKE` and `SOLVER-FE` round the refractory period of MODEL-005 to whole time steps (rate error 3.2 % at dt = 1 ms; the default exact solver is not affected). Shown in the solver figure.
- The exports for NEURON, Brian2, MATLAB/Octave, Julia, NeuroML and SBML were not run in those programs, because they are not installed on the build machine. The Python files that need only numpy, scipy and matplotlib can be run.
- The 3D files are not compressed with Draco; no encoder was available.
- WCAG 2.5.8 (target size) was not measured for every small control.
- The repository has no LICENSE file, so `CITATION.cff` names no licence. The owner has to choose one.

**After a change:** run the matching script in `scripts/assets/`, then `gen-docs.mjs`, `gen-engineering.mjs`, `gen-screens.mjs shots` and, if a page was added, `gen-routes.mjs`.
