// Title, description and share image of every page. Used by the sitemap generator and by postbuild.mjs.
export const SITE = 'https://orls967.github.io/Cortexia';

const M = 'social/', S = 'social/subroutes/';
/** Topics of the Learn pages: [id, title, share image]. A test compares them with src/data/learnTopics.ts. */
const LEARN = [
  ['mod-01', 'Scales of the brain', 'og-cortexia-home.webp'], ['mod-02', 'Anatomy of the brain', 'og-mod02-neuroanatomy.png'], ['mod-03', 'Cells', 'og-mod03-cellular.png'], ['mod-04', 'Channels, receptors and transmitters', 'og-mod04-molecular.png'],
  ['mod-05', 'Synapses and learning', 'og-mod05-synaptic.png'], ['mod-06', 'Circuits and brain networks', 'og-mod06-connectomics.png'], ['mod-07', 'Electrical signals and rhythms', 'og-mod07-neurophysiology.png'], ['mod-08', 'Models and simulation', 'og-mod08-comp-lab.png'],
  ['mod-09', 'Senses, movement and body', 'og-mod09-systems.png'], ['mod-10', 'Mind and behaviour', 'og-mod10-cognitive.png'], ['mod-11', 'Analysis of signals', 'og-mod11-analytics.png'], ['mod-12', 'Sources and repeatable work', 'og-mod12-knowledge.png'],
  ['twin-exp-040', 'Digital Twin: from a cell to a rhythm', 'og-digital-twin.png'], ['twin-exp-041', 'Digital Twin: learning a sequence', 'og-digital-twin.png'], ['twin-exp-042', 'Digital Twin: rhythms of the whole network', 'og-digital-twin.png'],
];
/** [route, title, description, share image] */
export const PAGES = [
  ['', 'CORTEXIA: explore the brain and model its dynamics', 'A free neuroscience platform in the browser: 3D studios, 28 neuron and network models, signal analysis and a linked library. For learning and research, not for clinical use.', M + 'og-cortexia-home.png'],
  ['explore/observatory', 'Observatory: nine scales of the brain', 'Move between nine scales of the nervous system, from ion channels to cognition, and follow a guided path through the modules.', M + 'og-mod01-observatory.png'],
  ['explore/anatomy', 'Neuroanatomy in 3D', 'Turn, cut and isolate the structures of the human brain, placed at their MNI coordinates, and read what each one does.', M + 'og-mod02-neuroanatomy.png'],
  ['explore/cellular', 'Neurons and glia', 'Compare the shapes of nerve and glial cells in 3D and see how an action potential travels along the axon.', M + 'og-mod03-cellular.png'],
  ['explore/molecular', 'Ion channels, receptors and transmitters', 'Channels, receptors and transmitter systems, with calculators for the Nernst and Goldman equations.', M + 'og-mod04-molecular.png'],
  ['explore/synapses', 'Synapses and plasticity', 'Follow transmission across a chemical synapse step by step and see how spike timing changes its strength.', M + 'og-mod05-synaptic.png'],
  ['explore/circuits', 'Circuits and connectomics', 'Microcircuits, long pathways and a 68-region network with its graph measures.', M + 'og-mod06-connectomics.png'],
  ['explore/physiology', 'Neurophysiology', 'Membrane potential, gating, action potentials and brain rhythms from delta to gamma.', M + 'og-mod07-neurophysiology.png'],
  ['explore/systems', 'Systems neuroscience', 'Sensory, motor, autonomic, sleep, pain, emotion and reward pathways, linked to the 3D atlas.', M + 'og-mod09-systems.png'],
  ['explore/cognition', 'Cognitive neuroscience', 'Memory, attention, decisions and language as the work of distributed networks, with the state of the evidence.', M + 'og-mod10-cognitive.png'],
  ['lab', 'Computational laboratory', 'Run 28 neuron and network models, change the parameters, sweep them and check the result against validation cases.', M + 'og-mod08-comp-lab.png'],
  ['lab/digital-twin', 'Educational brain digital twin', 'Three experiments that carry one parameter through five scales, from a channel to a network measure.', S + 'og-digital-twin-suite.png'],
  ['lab/digital-twin/EXP-040', 'Digital twin: excitability and gamma rhythm', 'Change the sodium conductance of a neuron and follow the effect up to a gamma rhythm in a network.', M + 'og-digital-twin.png'],
  ['lab/digital-twin/EXP-041', 'Digital twin: experiment EXP-041', 'One of three experiments that carry a parameter through five scales of a simulated brain.', M + 'og-digital-twin.png'],
  ['lab/digital-twin/EXP-042', 'Digital twin: experiment EXP-042', 'One of three experiments that carry a parameter through five scales of a simulated brain.', M + 'og-digital-twin.png'],
  ['analytics', 'Signal and data analytics', '26 methods for signals, spike trains, networks and statistics that run in your browser.', M + 'og-mod11-analytics.png'],
  ['analytics/signals', 'Signal analysis: filters, spectra and wavelets', 'Filter a signal, estimate its power spectrum and see how it changes over time.', S + 'og-analytics-signals.png'],
  ['analytics/spikes', 'Spike train analysis', 'Rasters, interval histograms, variability and correlation of spike trains.', S + 'og-analytics-spikes.png'],
  ['analytics/networks', 'Network analysis', 'Clustering, path length, modules and small-world measures of a brain network.', S + 'og-analytics-networks.png'],
  ['analytics/stats', 'Statistics without distribution assumptions', 'Bootstrap intervals, permutation tests and false discovery rate correction.', S + 'og-analytics-stats.png'],
  ['analytics/import', 'Analyse your own data', 'Open a CSV or JSON file. It stays in your browser and is not uploaded.', M + 'og-mod11-analytics.png'],
  ['knowledge', 'Knowledge library', 'Explained and referenced records on structures, cells, molecules, models and equations.', M + 'og-mod12-knowledge.png'],
  ['knowledge/graph', 'Knowledge graph', 'See how structures, cells, molecules, models and references are linked.', S + 'og-knowledge-graph.png'],
  ['knowledge/equations', 'Equations of neuroscience', '108 equations with their variables, units and the models that use them.', S + 'og-knowledge-equations.png'],
  ['knowledge/datasets', 'Datasets', '22 public and synthetic datasets with source, licence and a preview.', S + 'og-knowledge-datasets.png'],
  ['knowledge/validation', 'Validation cases', '19 cases that compare the simulators with known results.', S + 'og-knowledge-validation.png'],
  ['knowledge/references', 'References', '82 publications behind the content, with links to the explanations that cite them.', S + 'og-knowledge-references.png'],
  ['knowledge/glossary', 'Glossary', 'Short definitions of the words that Cortexia uses.', M + 'og-mod12-knowledge.png'],
  ['research', 'Research workspace', 'Keep your runs, compare them and export a file that reproduces them.', S + 'og-research-workspace.png'],
  ['research/notebook', 'Research notebooks', 'Write a hypothesis, attach parameters and results, and export the notebook.', S + 'og-research-notebooks.png'],
  ['research/examples', 'Ready-made experiments', 'Finished runs with notes and worksheets that open in your own workspace.', S + 'og-research-workspace.png'],
  ['research/publish', 'Report, slides or poster', 'Turn a simulation into a report, slides, a poster or a journal figure.', S + 'og-research-workspace.png'],
  ['learn', 'Learn neuroscience', 'Lessons, flashcards, quizzes and worksheets on every module.', M + 'og-research.png'],
  ...LEARN.map(([id, title, image]) => [`learn/${id}`, `Learn: ${title}`, `${title}: a lesson with quiz, flashcards and a worksheet.`, M + image]),
  ['about', 'About CORTEXIA', 'What the platform contains, how it was checked, how to cite it, and files to download.', M + 'og-cortexia-home.webp'],
  ['about/design', 'How CORTEXIA works', 'Structure of the app, the decisions behind it, data formats and how explanations are built.', M + 'og-cortexia-home.webp'],
  ['about/checks', 'How CORTEXIA was checked', 'Speed, accessibility, requirements and known risks, with measured values.', M + 'og-cortexia-home.webp'],
  ['about/files', 'Files from CORTEXIA', 'Logos, icons, slide and poster templates, diagrams and data formats to download.', M + 'og-cortexia-home.webp'],
];

const ENTITY = {
  ANAT: ['explore/anatomy', 'og-mod02-neuroanatomy.png'], CELL: ['explore/cellular', 'og-mod03-cellular.png'], MOL: ['explore/molecular', 'og-mod04-molecular.png'],
  MECH: ['explore/synapses', 'og-mod05-synaptic.png', 'explore/physiology'], CIRC: ['explore/circuits', 'og-mod06-connectomics.png'], SYS: ['explore/systems', 'og-mod09-systems.png'],
  COG: ['explore/cognition', 'og-mod10-cognitive.png'], MODEL: ['lab', 'og-mod08-comp-lab.png'], EQ: ['knowledge/equations', 'og-mod12-knowledge.png'], DSET: ['knowledge/datasets', 'og-mod12-knowledge.png'],
};

/** Every route that opens a record, with its share image. The first route is the record's main page. */
export function entityRoutes(id) {
  const [base, image = 'og-mod12-knowledge.png', extra] = ENTITY[id.split('-')[0]] ?? [];
  return { image: M + image, routes: [`knowledge/${id}`, `knowledge/graph/${id}`, ...[base, extra].filter(Boolean).map((b) => `${b}/${id}`)] };
}
