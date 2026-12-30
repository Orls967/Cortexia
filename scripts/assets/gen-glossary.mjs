// Glossary in English, Indonesian, Spanish and German, and the search synonyms built from it. One line per term: registry id | en | id | es | de | extra search words
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ASSETS, ROOT } from './kernels.mjs';

const TERMS = `
ANAT-ENCEPHALON|Brain|Otak|Encéfalo|Gehirn|
ANAT-SPINAL-CORD|Spinal cord|Sumsum tulang belakang|Médula espinal|Rückenmark|medula spinalis
ANAT-TELENCEPHALON|Cerebrum|Otak besar|Telencéfalo|Großhirn|serebrum
ANAT-CEREBELLUM|Cerebellum|Otak kecil|Cerebelo|Kleinhirn|serebelum
ANAT-MIDBRAIN|Midbrain|Otak tengah|Mesencéfalo|Mittelhirn|mesensefalon
ANAT-HIPPOCAMPUS|Hippocampus|Hipokampus|Hipocampo|Hippocampus|
ANAT-AMYGDALA|Amygdala|Amigdala|Amígdala|Amygdala|
ANAT-THALAMUS|Thalamus|Talamus|Tálamo|Thalamus|
ANAT-HYPOTHALAMUS|Hypothalamus|Hipotalamus|Hipotálamo|Hypothalamus|
ANAT-BASAL-GANGLIA|Basal ganglia|Ganglia basalis|Ganglios basales|Basalganglien|
ANAT-CORPUS-CALLOSUM|Corpus callosum|Korpus kalosum|Cuerpo calloso|Balken|
ANAT-FRONTAL-LOBE|Frontal lobe|Lobus frontal|Lóbulo frontal|Frontallappen|lobus frontalis
ANAT-PARIETAL-LOBE|Parietal lobe|Lobus parietal|Lóbulo parietal|Parietallappen|lobus parietalis
ANAT-TEMPORAL-LOBE|Temporal lobe|Lobus temporal|Lóbulo temporal|Temporallappen|lobus temporalis
ANAT-OCCIPITAL-LOBE|Occipital lobe|Lobus oksipital|Lóbulo occipital|Okzipitallappen|lobus oksipitalis
ANAT-DLPFC|Dorsolateral prefrontal cortex|Korteks prefrontal dorsolateral|Corteza prefrontal dorsolateral|Dorsolateraler präfrontaler Kortex|
ANAT-PRECENTRAL-GYRUS|Primary motor cortex|Korteks motorik primer|Corteza motora primaria|Primärer Motorkortex|M1
ANAT-VENTRICULAR-SYSTEM|Ventricles|Ventrikel otak|Ventrículos|Hirnventrikel|
ANAT-MENINGES-BBB|Meninges and blood-brain barrier|Selaput otak dan sawar darah otak|Meninges y barrera hematoencefálica|Hirnhäute und Blut-Hirn-Schranke|meningen, sawar darah-otak
CELL-PYRAMIDAL-L5|Pyramidal neuron|Neuron piramidal|Neurona piramidal|Pyramidenzelle|sel piramidal
CELL-INTERNEURON-PV-BASKET|Basket interneuron|Interneuron keranjang|Interneurona en cesta|Korbzelle|sel keranjang
CELL-PURKINJE|Purkinje cell|Sel Purkinje|Célula de Purkinje|Purkinje-Zelle|
CELL-MOTOR-ALPHA|Motor neuron|Neuron motorik|Motoneurona|Motoneuron|saraf motorik
CELL-SENSORY-DRG|Sensory neuron|Neuron sensorik|Neurona sensorial|Sensorisches Neuron|saraf sensorik
CELL-ASTROCYTE-PROTOPLASMIC|Astrocyte|Astrosit|Astrocito|Astrozyt|
CELL-OLIGODENDROCYTE|Oligodendrocyte, myelin|Oligodendrosit, mielin|Oligodendrocito, mielina|Oligodendrozyt, Myelin|mielin
CELL-SCHWANN|Schwann cell|Sel Schwann|Célula de Schwann|Schwann-Zelle|mielin tepi
CELL-MICROGLIA|Microglia|Mikroglia|Microglía|Mikroglia|
CELL-COMP-DENDRITIC-SPINE|Dendritic spine|Duri dendrit|Espina dendrítica|Dendritischer Dorn|spina dendritik
MECH-001|Resting membrane potential|Potensial membran istirahat|Potencial de membrana en reposo|Ruhemembranpotenzial|potensial istirahat
MECH-007|Action potential|Potensial aksi|Potencial de acción|Aktionspotenzial|spike, impuls saraf
MECH-010|Refractory period|Periode refrakter|Período refractario|Refraktärzeit|
MECH-014|Saltatory conduction|Konduksi saltatori|Conducción saltatoria|Saltatorische Erregungsleitung|hantaran saltatorik
MECH-020|Vesicle release|Pelepasan vesikel|Liberación de vesículas|Vesikelfreisetzung|eksositosis
MECH-022|Excitatory postsynaptic potential|Potensial pascasinaptik eksitatori|Potencial postsináptico excitador|Exzitatorisches postsynaptisches Potenzial|EPSP
MECH-024|Inhibitory postsynaptic potential|Potensial pascasinaptik inhibitori|Potencial postsináptico inhibidor|Inhibitorisches postsynaptisches Potenzial|IPSP, inhibisi
MECH-032|Long-term potentiation|Potensiasi jangka panjang|Potenciación a largo plazo|Langzeitpotenzierung|LTP
MECH-034|Long-term depression|Depresi jangka panjang|Depresión a largo plazo|Langzeitdepression|LTD
MECH-035|Spike-timing-dependent plasticity|Plastisitas bergantung waktu spike|Plasticidad dependiente del tiempo de espiga|Spike-Timing-abhängige Plastizität|STDP, plastisitas sinaptik
MECH-042|Excitation-inhibition balance|Keseimbangan eksitasi-inhibisi|Equilibrio excitación-inhibición|Erregungs-Hemmungs-Balance|E/I
MECH-046|Phase synchronization|Sinkronisasi fase|Sincronización de fase|Phasensynchronisation|
MECH-049|Neurovascular coupling, BOLD|Kopling neurovaskular, BOLD|Acoplamiento neurovascular, BOLD|Neurovaskuläre Kopplung, BOLD|fMRI
MOL-NT-GLUTAMATE|Glutamate|Glutamat|Glutamato|Glutamat|
MOL-NT-GABA|GABA|GABA|GABA|GABA|
MOL-NT-DOPAMINE|Dopamine|Dopamin|Dopamina|Dopamin|
MOL-NT-SEROTONIN|Serotonin|Serotonin|Serotonina|Serotonin|
MOL-NT-ACETYLCHOLINE|Acetylcholine|Asetilkolin|Acetilcolina|Acetylcholin|
MOL-REC-NMDAR|NMDA receptor|Reseptor NMDA|Receptor NMDA|NMDA-Rezeptor|
MOL-REC-AMPAR|AMPA receptor|Reseptor AMPA|Receptor AMPA|AMPA-Rezeptor|
COG-WORKING-MEMORY|Working memory|Memori kerja|Memoria de trabajo|Arbeitsgedächtnis|
COG-MEMORY-ENC-RET|Episodic memory|Memori episodik|Memoria episódica|Episodisches Gedächtnis|ingatan
COG-ATTENTION|Attention|Atensi|Atención|Aufmerksamkeit|perhatian
COG-DECISION|Decision making|Pengambilan keputusan|Toma de decisiones|Entscheidungsfindung|
COG-LANGUAGE|Language|Bahasa|Lenguaje|Sprache|
COG-CONSCIOUSNESS|Consciousness|Kesadaran|Conciencia|Bewusstsein|
SYS-VISUAL|Visual system|Sistem penglihatan|Sistema visual|Visuelles System|sistem visual
SYS-AUDITORY|Auditory system|Sistem pendengaran|Sistema auditivo|Auditives System|
SYS-MOTOR|Motor system|Sistem motorik|Sistema motor|Motorisches System|gerak
SYS-PAIN|Pain system|Sistem nyeri|Sistema del dolor|Schmerzsystem|nyeri
SYS-SLEEP|Sleep and wakefulness|Tidur dan terjaga|Sueño y vigilia|Schlaf und Wachheit|tidur
SYS-REWARD|Reward system|Sistem penghargaan|Sistema de recompensa|Belohnungssystem|imbalan
CIRC-029|Default mode network|Jaringan mode default|Red neuronal por defecto|Ruhezustandsnetzwerk|DMN
CIRC-033|Structural connectome|Konektom struktural|Conectoma estructural|Strukturelles Konnektom|konektom
MODEL-001|Hodgkin–Huxley model|Model Hodgkin–Huxley|Modelo de Hodgkin–Huxley|Hodgkin-Huxley-Modell|HH
MODEL-021|Balanced spiking network|Jaringan spike seimbang|Red de espigas equilibrada|Balanciertes Spiking-Netzwerk|Brunel
MODEL-024|STDP model|Model STDP|Modelo STDP|STDP-Modell|
MODEL-027|Kuramoto model|Model Kuramoto|Modelo de Kuramoto|Kuramoto-Modell|osilator
ANALYTIC-004|Power spectrum|Spektrum daya|Espectro de potencia|Leistungsspektrum|Welch, PSD
ANALYTIC-007|Event-related potential|Potensial terkait peristiwa|Potencial relacionado con eventos|Ereigniskorreliertes Potenzial|ERP
ANALYTIC-010|Inter-spike interval|Interval antar-spike|Intervalo entre espigas|Interspike-Intervall|ISI
ANALYTIC-015|Phase-locking value|Nilai penguncian fase|Valor de sincronía de fase|Phasensynchronisationswert|PLV
`.trim().split('\n').map((l) => l.split('|'));

const ids = new Set(JSON.parse(readFileSync(join(ROOT, 'public/data/index.json'), 'utf8')).entities.map((e) => e[0])), seen = new Set();
for (const t of TERMS) { if (t.length !== 6 || !ids.has(t[0]) || seen.has(t[0])) throw new Error(`Bad glossary row: ${t.join('|')}`); seen.add(t[0]); }
const UI = {
  en: ['English', 'Computational neuroscience and brain systems platform', 'For learning and research; not a clinical tool.'],
  id: ['Bahasa Indonesia', 'Platform neurosains komputasional dan sistem otak', 'Untuk belajar dan riset; bukan alat klinis.'],
  es: ['Español', 'Plataforma de neurociencia computacional y sistemas cerebrales', 'Para aprendizaje e investigación; no es una herramienta clínica.'],
  de: ['Deutsch', 'Plattform für computergestützte Neurowissenschaft und Hirnsysteme', 'Für Lehre und Forschung; kein klinisches Werkzeug.'],
};
['en', 'id', 'es', 'de'].forEach((loc, k) => writeFileSync(join(ASSETS, `i18n-and-ux/glossary-${loc}.json`), `${JSON.stringify({ locale: loc, language: UI[loc][0], schemaVersion: '1.1.0', tagline: UI[loc][1], disclaimer: UI[loc][2], terms: Object.fromEntries(TERMS.map((t) => [t[0], t[k + 1]])) }, null, 1)}\n`));
const syn = {}; const add = (w, id) => { const k = w.trim().toLowerCase(); if (k && !(syn[k] ??= []).includes(id)) syn[k].push(id); };
for (const [id, en, ind, es, de, extra] of TERMS) for (const s of [en, ind, es, de, ...extra.split(',')]) add(s, id);
for (const [w, list] of Object.entries({ hh: ['MODEL-001', 'EQ-011'], 'potensial aksi': ['MODEL-001'], stdp: ['MODEL-024', 'EXP-041'], plv: ['MODEL-027', 'EXP-042'], kuramoto: ['MODEL-027', 'EXP-042'], brunel: ['MODEL-021'], nmda: ['MODEL-014', 'MOL-REC-NMDAR'], hipokampus: ['CIRC-007'], mielin: ['MECH-014'] })) for (const id of list) { if (!ids.has(id) && !id.startsWith('EXP')) throw new Error(id); add(w, id); }
writeFileSync(join(ASSETS, 'search-indexes/synonyms-neuroscience-en-id.json'), `${JSON.stringify({ schemaVersion: '1.1.0', languages: ['en', 'id', 'es', 'de'], synonyms: syn }, null, 1)}\n`);
console.log(TERMS.length, 'terms,', Object.keys(syn).length, 'search words');
