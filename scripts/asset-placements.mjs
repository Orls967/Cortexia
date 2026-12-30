// Single source of truth for where every folder of public/assets/ is used.
// One row per folder: dir | pages | group | collection title | entity slot | flags
//   pages: comma-separated page ids whose visual library lists the folder ("-" = used by code only, see CODE_CONSUMERS)
//   slot:  tab name on the entity page/panel when the file name carries a registry ID ("-" = none)
//   flags: s = synthetic or schematic content that must carry an honesty label
// scripts/build-data.mjs turns this table into public/data/assets/*.json; scripts/audit-assets.mjs fails when a file has no consumer.
const TABLE = `
brand|about|Press kit|Logos and marks|-|
icons/pwa|about|Press kit|App icons|-|
pwa/screenshots|about|Press kit|App screenshots|-|
social|about|Press kit|Share images|-|
social/subroutes|about|Press kit|Share images by section|-|
presentation|about|Press kit|Slide and poster templates|-|
print-light|about|Press kit|Print-light marks and colour-vision checks|-|
qr|about|Press kit|QR codes|-|
ui-chrome|about|Design system|Interface ornaments|-|
themes|about|Design system|Themes, tokens and colour maps|-|
badges/shields|about|Design system|Status shields|-|
icons/environments|about|Design system|Environment icons|-|
icons/modules|about|Design system|Module icons|-|
icons/ui|about|Design system|Interface icons|-|
icons/entities|about|Design system|Entity icons|-|
icons/provenance|about|Design system|Provenance icons|-|
icons/uces-classes|about|Design system|Explanation class icons|-|
icons/camera-presets|about|Design system|Camera preset icons|-|
icons/studio-layers|about|Design system|Studio layer icons|-|
icons/lab-toolbar|about|Design system|Lab toolbar icons|-|
icons/kg-nodes|knowledge|Graph|Node legend|-|
icons/kg-relations|knowledge|Graph|Relation legend|-|
cursors|about|Design system|Studio cursors|-|
hud|about|Design system|Studio overlay elements|-|
patterns/a11y-fills|about|Design system|Colour-blind safe fills|-|
textures/patterns|about|Design system|Background textures|-|
illustrations/states|about|Design system|Empty, loading and error states|-|
cards/errors|about|Design system|Error recovery cards|-|
lottie|about|Design system|Motion|-|
audio|physiology|Listen|Event sounds|-|
onboarding|about|Help|Module tours at a glance|-|
onboarding/tours|about|Help|Tour scripts|-|
i18n-and-ux|about|Help|Shortcuts, glossaries and citation formats|-|
search-indexes|about|Data files|Search indexes|-|
accessibility|about|Data files|Text alternatives|-|
config|about|Data files|Web app manifest|-|
fonts|-|-|Self-hosted fonts|-|
draco|-|-|Local mesh decoder|-|

illustrations/modules|observatory|Modules|Module covers|-|
illustrations/scales|observatory|Scales|Nine biological scales|-|
illustrations/guided-path|observatory|Paths|Guided route|-|
illustrations/journeys|observatory|Paths|Learner profiles and journeys|-|
illustrations/domains|observatory|Research domains|Domain covers|Overview|
posters/domains|observatory|Research domains|Domain posters|Poster|
illustrations/timeline|observatory|History|Landmarks 1952-2022|-|
media/showcases|observatory|Videos|Studio showcases|-|s

atlas-2d/anatomy-cards|anatomy|Plates|MNI location cards|Location|
atlas-2d/anatomy-plates|anatomy|Plates|Anatomy plates|-|
atlas-2d/classic-plates|anatomy,systems|Plates|Classic plates|-|
atlas-2d/neuraxis-sections|anatomy|Plates|Cross-sections|-|
atlas-2d/orientation-and-space|anatomy|Orientation|Planes, coordinates and spaces|-|
atlas-2d/mni-slices|anatomy|Orientation|MNI slice maps|-|
atlas-2d/mni-stack/axial|anatomy|Slices|Axial stack|-|s
atlas-2d/mni-stack/coronal|anatomy|Slices|Coronal stack|-|s
atlas-2d/mni-stack/sagittal|anatomy|Slices|Sagittal stack|-|s
atlas-2d/cortical-projections|anatomy|Cortex|Surface projections|-|s
textures/cortical-maps|anatomy|Cortex|Illustrative surface patterns|-|s
atlas-2d/cranial-nerves|anatomy|Cranial nerves|Nerve cards|Nerve|
models/studio-a/cranial-nerves-detail|anatomy|Cranial nerves|Nerves in 3D|3D detail|s
atlas-2d/development|anatomy|Development|Development plates|-|
models/studio-a/development|anatomy|Development|Development in 3D|-|s
atlas-2d/vascular-territories|anatomy|Blood supply|Vascular plates|-|
models/studio-a/vasculature|anatomy|Blood supply|Arteries and sinuses in 3D|-|s
banners/anatomy-divisions|anatomy|Taxonomy|Division banners|-|
diagrams/anatomy-trees|anatomy|Taxonomy|Division trees|-|
models/studio-a|anatomy|3D models|Studio A packs|-|s
models/studio-a/entities|anatomy|3D models|Structures|3D|s
models/studio-a/entities-lod2|anatomy|3D models|Structures, light meshes|3D light|s
models/studio-a/neuraxis-slabs|anatomy|3D models|Cross-section slabs|-|s
models/studio-a/subcortical-hd|anatomy|3D models|Subcortical nuclei|-|s
models/studio-a/tractography|anatomy|3D models|White-matter tracts|-|s
models/comparative-species|anatomy|Species|Species brains in 3D|-|s
cards/comparative-species|anatomy|Species|Species cards|-|
models/stl-printable|anatomy|Downloads|3D-print files|-|s
exports/3d-interop/obj|anatomy|Downloads|OBJ meshes|-|s
exports/3d-interop/ply|anatomy|Downloads|PLY meshes|-|s
samples/tractography|anatomy|Downloads|Tract streamlines|-|s
exports/anatomy|anatomy|Downloads|Structure table|-|

atlas-2d/cells-2d|cellular|Morphology|Cell drawings|Drawing|
cards/cell-sholl|cellular|Morphology|Sholl analysis|Morphometry|
cards/cell-electrophysiology|cellular|Physiology|Electrophysiology cards|Electrophysiology|s
cards/cell-markers|cellular|Markers|Marker profiles|Markers|s
samples/cell-markers|cellular|Markers|Marker matrix|-|s
atlas-2d/ultrastructure|cellular|Ultrastructure|Ultrastructure plates|-|
models/studio-b/ultrastructure|cellular|Ultrastructure|Organelles in 3D|-|s
models/studio-b/spines-and-compartments|cellular|Ultrastructure|Spines and compartments|-|s
models/studio-b|cellular|3D models|Studio B packs|-|s
models/studio-b/entities|cellular|3D models|Cells|3D|s
models/studio-b/entities-lod2|cellular|3D models|Cells, light meshes|3D light|s
models/studio-b/comparative|cellular|3D models|Specialised and altered cells|-|s
models/swc|cellular|Reconstructions|SWC morphologies|SWC|s
models/swc-ext|cellular|Reconstructions|SWC variants|-|s
models/swc-compartments|cellular,lab|Reconstructions|Cable morphologies|-|s
textures/pbr|cellular|Materials|Surface materials|-|
textures/pbr-bio|cellular|Materials|Tissue materials|-|
textures/matcaps|cellular|Materials|Render styles|-|
textures/micro-detail|cellular|Materials|Micro detail|-|
textures/hdri|cellular|Materials|Studio lighting|-|
textures/env-maps|cellular|Materials|Studio environments|-|
textures/luts|analytics|Colour maps|Colour lookup tables|-|
config/studios|cellular|Materials|Lighting, camera tours and clipping|-|

cards/molecules|molecular|Molecules|Molecule cards|Molecule|
diagrams/molecular-topology|molecular|Molecules|Membrane topology|Topology|
diagrams/channel-kinetics|molecular|Channels and receptors|Gating kinetics|Kinetics|s
cards/pharmacology|molecular|Channels and receptors|Pharmacology cards|Pharmacology|
diagrams/neurochemistry-pathways|molecular|Transmitters|Synthesis pathways|-|
illustrations/transmitters|molecular|Transmitters|Projection maps and structures|-|
models/studio-c|molecular,synapses|3D models|Studio C packs|-|s
models/studio-c/channels|molecular|3D models|Ion channels|3D|s
models/studio-c/receptors|molecular|3D models|Receptors|3D|s
models/studio-c/signaling|molecular|3D models|Signalling proteins|3D|s
models/studio-c/transmitters|molecular|3D models|Transmitters and peptides|3D|s
models/studio-c/transporters|molecular|3D models|Transporters and vesicle proteins|3D|s
models/studio-c/complexes|molecular|3D models|Macromolecular complexes|-|s
models/studio-c/conformations|molecular|Gating states|Closed, open, inactivated|-|s
models/states|synapses|Gating states|Channel states and synapse stages|-|s
atlas-2d/synaptic-2d|synapses,physiology|Plates|Synapse and membrane plates|-|
sequences/mechanisms|synapses|Mechanisms|Four-stage sequences|Sequence|
textures/particle-sprites|synapses|Materials|Ion and vesicle sprites|-|
textures/sprites|synapses|Materials|Particle sprites|-|
textures/shader-maps|synapses|Materials|Shader inputs|-|
shaders|synapses|Materials|Studio shaders|-|
shaders/postfx|synapses|Materials|Post-processing shaders|-|

illustrations/circuits|circuits|Circuits|Circuit diagrams|Circuit|
wiring/circuits|circuits|Circuits|Signed wiring|Wiring|
samples/circuits-graph|circuits|Circuits|Circuit graphs|Graph data|
models/studio-d/circuits-3d|circuits|3D models|Circuits in 3D|3D|s
models/studio-d|circuits|3D models|Studio D parts|-|s
models/studio-d/motifs|circuits|3D models|Microcircuit motifs|-|s
models/studio-d/rsn-networks|circuits|Resting-state networks|Networks in 3D|-|s
atlas-2d/rsn-glass-brain|circuits|Resting-state networks|Glass-brain maps|-|s
atlas-2d/dk68-cards|circuits|Parcellation|68 parcel cards|-|s
models/studio-d/dk68|circuits|Parcellation|68 parcels in 3D|-|s
atlas-2d/network-2d|circuits|Matrices|2D network views|-|s
previews/connectome-benchmarks|circuits|Matrices|Matrix previews|-|s
samples/connectome-benchmarks|circuits|Matrices|Matrix data|-|s
samples/matrices|circuits,analytics|Matrices|Reference matrices|-|s
samples/matrices-ext|circuits|Matrices|Graph topologies|-|s
diagrams/conceptual-frameworks|circuits,cognition|Concepts|Connectivity and consciousness frameworks|-|

illustrations/mechanisms|physiology|Mechanisms|Mechanism diagrams|Mechanism|
diagrams/causal-loops|physiology|Mechanisms|Causal loops|Causal loop|
illustrations/oscillations|physiology|Rhythms|Frequency bands|-|
montages/eeg|physiology,analytics|Rhythms|EEG montages and topographies|-|s
audio/sonification|physiology|Listen|Rhythms and firing patterns|-|s
audio/spatial-sonification|physiology|Listen|Stereo sonification|-|s
audio/wave4-acoustic|physiology|Listen|Stimuli, sleep stages and cues|-|s
audio/webaudio-dsp|physiology|Listen|Synthesis tones|-|s
cards/stimuli|lab|Stimuli|Stimulus protocols|-|
samples/stimuli|lab|Stimuli|Protocol data|-|
cards/parameters|lab|Parameters|Parameter ranges|Range|
diagrams/param-sensitivity|lab|Parameters|Sensitivity curves|Sensitivity|
illustrations/models|lab|Models|Model diagrams|Model|
diagrams/model-architectures|lab|Models|Blocks and families|Block diagram|
banners/model-tracks|lab|Models|Track banners|-|
diagrams/phase-planes|lab|Dynamics|Phase portraits|Phase portrait|
diagrams/bifurcations|lab|Dynamics|Parameter response|Response diagram|
diagrams/param-sweeps|lab|Dynamics|Two-parameter maps|Sweep map|
diagrams/numerical-and-dynamics|lab|Dynamics|Solvers and dynamics|-|
diagrams/derivations|lab|Equations|Derivations|-|
figures/pub-light-models|lab|Figures|Publication figures|Figure|
presets/thumbnails|lab|Presets|Preset previews|Presets|
presets/configs|lab|Presets|Preset files|Preset files|
samples/preset-traces|lab|Presets|Reference traces|Reference traces|
samples/golden-outputs|lab|Presets|Regression snapshots|Snapshot|
samples/benchmarks|lab|Reference data|Reference curves|-|s
diagrams/biophysical-perturbations|lab|Perturbations|Classic perturbations|-|
samples/biophysical-perturbations|lab|Perturbations|Perturbation patches|-|
illustrations/experiments|lab|Experiments|Experiment covers|Experiment|
diagrams/experiment-protocols|lab|Experiments|Protocols|Protocol|
cards/experiment-types|lab|Experiments|Experiment types|-|
samples/experiments|lab|Experiments|Experiment files|Configuration|
exports/simulators/brian2|lab|Simulator code|Brian2|Code|
exports/simulators/julia|lab|Simulator code|Julia|Code|
exports/simulators/octave|lab|Simulator code|MATLAB / Octave|Code|
exports/simulators/nmodl|lab|Simulator code|NEURON NMODL|Code|
exports/simulators/neuroml2|lab|Simulator code|NeuroML 2|Code|
exports/simulators/sbml|lab|Simulator code|SBML|Code|
docs-media/videos-ext|lab|Videos|Mechanism loops|-|s
embeds/widgets|lab|Calculators|Mini calculators|-|
illustrations/digital-twin|twin|Pipelines|Pipelines|Pipeline|
illustrations/digital-twin/stages|twin|Stages|Stages|-|
illustrations/digital-twin/comparisons|twin|Comparisons|Baseline and intervention|Comparison|
badges/twin-tiers|twin|Pipelines|Tier badges|-|

illustrations/systems|systems|Systems|Relay diagrams|System|
connectograms/systems|systems|Systems|Connectograms|Connectogram|
models/studio-a/systems-3d|systems|3D models|Systems in 3D|3D|s
illustrations/cognition|cognition|Concepts|Distributed networks|Network|
diagrams/cognitive-paradigms|cognition|Tasks|Task paradigms|Paradigm|
samples/cognitive-tasks|cognition|Tasks|Trial schedules|Trials|s

illustrations/analytics|analytics|Methods|Method covers|Method|
diagrams/analytics-pipelines|analytics|Methods|Method pipelines|Pipeline|
cards/analytics-warnings|analytics|Methods|Interpretation limits|Limits|
exports/analytics-python|analytics|Code|Python reference scripts|Code|
illustrations/analytics-workspaces|analytics|Workspaces|Workspace pipelines|-|
samples/csv|analytics|Sample data|Importer samples|-|s
samples/recordings|analytics|Sample data|Synthetic recordings|-|s
samples/bids|analytics|Sample data|BIDS example|-|s
samples/importer-fixtures|analytics|Sample data|Importer test files|-|s
samples/analytics-groundtruth|analytics|Sample data|Known-answer signals|Known answers|s
models/neurotech|analytics|Recording devices|Devices in 3D|-|s

cards/equations|knowledge|Equations|Equation cards|Card|
exports/mathml|knowledge|Equations|MathML|MathML|
equations/symbolic|knowledge|Equations|Variables and units|Variables|
cards/references|knowledge|References|Reference cards|Card|
exports/csl-json|knowledge|References|CSL-JSON citations|Citation|
graphs/citations|knowledge|References|Citation timeline|-|
cards/datasheets|knowledge|Datasets|Datasheets|Datasheet|
illustrations/datasets|knowledge|Datasets|Dataset covers|Dataset|
samples/datasets-preview|knowledge|Datasets|Format previews|Preview|s
exports/datacards|knowledge|Datasets|Data cards|Data card|
badges/provenance-sources|knowledge|Datasets|Source and licence badges|-|
cards/glossary|knowledge|Glossary|Glossary cards|-|
graphs/ego-hubs|knowledge|Graph|Hub neighbourhoods|Neighbourhood|
graphs/relations|knowledge|Graph|Relation slices|-|
exports/kg-and-bib|knowledge|Downloads|Graph and bibliography exports|-|
validation/plots|knowledge|Validation|Validation traces|Trace|
validation/convergence|knowledge|Validation|Solver convergence|Convergence|
validation/specs|knowledge|Validation|Tolerances|Tolerance|
validation/seals|knowledge|Validation|Seals|-|
previews/assets-3d|knowledge|3D assets|Asset posters|Poster|s

samples/bundles|research|Starters|Starter bundles|-|s
samples/notebooks|research|Starters|Starter notebooks|-|
notebooks-ipynb|research,lab|Notebooks|Jupyter notebooks|Notebook|
templates/publication|research|Publication|Publication templates|-|

quizzes|learn|Quizzes|Quizzes|Quiz|
flashcards/json|learn|Flashcards|Decks|Flashcards|
flashcards/anki-tsv|learn|Flashcards|Anki decks|Anki deck|
curriculum/syllabi|learn|Curriculum|Syllabi|-|
curriculum/problem-sets|learn|Curriculum|Problem sets|-|
worksheets|learn|Worksheets|Lab worksheets|-|
cheatsheets/bilingual|learn|Quick sheets|English and Indonesian quick sheets|-|
posters/wall-charts|learn|Wall charts|Wall charts|-|

docs-media|about|Architecture|Posters, sheets and demo videos|-|
docs-media/architecture-ext|about|Architecture|Architecture diagrams|-|
docs-media/engineering|about|Architecture|Engineering diagrams|-|
docs-media/adrs|about|Decisions|Architecture decisions|-|
docs-media/schemas|about|Schemas|Data schemas|-|
diagrams/uces-blueprints|about|Schemas|Explanation blueprints|-|
config/uces-contracts|about|Schemas|Explanation contracts|-|
docs-media/requirements|about|Requirements|Requirements|-|
docs-media/risks|about|Requirements|Risks|-|
docs-media/benchmarks|about|Performance|Budgets|-|
diagrams/benchmark-telemetry|about|Performance|Measured runs|-|
samples/benchmark-baselines|about|Performance|Baselines|-|
`;

export const PLACEMENTS = TABLE.trim().split('\n').filter((l) => l.trim()).map((line) => {
  const [dir, pages, group, title, slot, flags = ''] = line.split('|');
  return { dir, pages: pages === '-' ? [] : pages.split(','), group, title, slot: slot === '-' ? null : slot, synthetic: flags.includes('s') };
});
export const PLACEMENT_BY_DIR = new Map(PLACEMENTS.map((p) => [p.dir, p]));

/** Folders that no page lists: code loads them directly. The audit checks that the named file really refers to the folder. */
export const CODE_CONSUMERS = {
  fonts: 'src/styles/global.css',
  draco: 'src/components/media/three/loadModel.ts',
};
