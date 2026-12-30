// The 34 circuits: who connects to whom, with which sign and transmitter. Written by hand; every picture, graph file and 3D model is built from this.
// Node:  key | entity (ANAT- is implied, "-" = no record) | label | column,row in the wiring diagram | position (MNI mm; for local circuits x,depth in µm; empty = registry centre)
// Edge:  from OP to | transmitter | name of the path.  OP: "+>" excites, "-|" inhibits, "m>" modulates, "==" the same axon or cell goes on (no synapse), "~~" activity or fibres link both, no direction.
const C = (n, o) => ({ id: `CIRC-${String(n).padStart(3, '0')}`, view: 'side', ...o,
  nodes: o.nodes.trim().split('\n').map((l) => { const [key, e, label, at, pos] = l.split('|').map((s) => s.trim()); return { key, entity: e === '-' ? null : e.startsWith('CELL-') ? e : `ANAT-${e}`, label, at: at.split(',').map(Number), pos: pos ? pos.split(',').map(Number) : null }; }),
  edges: o.edges.trim().split('\n').map((l) => { const m = l.trim().match(/^(\w+) (\+>|-\||m>|==|~~) (\w+) \|([^|]*)\|(.*)$/); if (!m) throw new Error(`cannot read edge: ${l}`); return { from: m[1], op: m[2], to: m[3], nt: m[4].trim() || null, name: m[5].trim() }; }) });

export const CIRCUITS = [
  C(1, { local: true, title: 'Cortical column', say: 'Signals from the thalamus arrive in layer 4, go up to layers 2 and 3, then down to layers 5 and 6. Layer 6 answers the thalamus.', nodes: `
    TH | THALAMUS | Thalamus | 0,2 | -260,2300
    L23 | NEOCORTEX-L23 | Pyramidal cells, layers 2/3 | 3,0 | 60,430
    L4 | NEOCORTEX-L456 | Excitatory cells, layer 4 | 2,1 | -90,850
    L5 | NEOCORTEX-L456 | Pyramidal cells, layer 5 | 4,1 | 130,1250
    L6 | NEOCORTEX-L456 | Pyramidal cells, layer 6 | 2,2.6 | -20,1700
    PV | CELL-INTERNEURON-PV-BASKET | Basket cell, layer 4 | 1,0 | -290,800`, edges: `
    TH +> L4 | Glutamate | Main thalamic input
    TH +> PV | Glutamate | Feedforward inhibition starts here
    PV -| L4 | GABA | Ends the response quickly
    L4 +> L23 | Glutamate | Upward path
    L23 +> L5 | Glutamate | Downward path
    L5 +> L6 | Glutamate | To the deepest layer
    L6 +> L4 | Glutamate | Adjusts the input layer
    L6 +> TH | Glutamate | Feedback to the thalamus` }),
  C(2, { local: true, title: 'Feedforward inhibition', say: 'The same input excites a pyramidal cell and a basket cell. The basket cell inhibits the pyramidal cell a few milliseconds later, so only well-timed input makes it fire.', nodes: `
    IN | THALAMUS | Input from the thalamus | 0,1 | -250,2200
    PV | CELL-INTERNEURON-PV-BASKET | Basket cell (PV) | 2,0 | -170,620
    PYR | CELL-PYRAMIDAL-L23 | Pyramidal cell | 4,1 | 120,700`, edges: `
    IN +> PYR | Glutamate | Direct excitation
    IN +> PV | Glutamate | Fast and strong
    PV -| PYR | GABA | Inhibits the cell body after 1 to 3 ms` }),
  C(3, { local: true, title: 'Gamma rhythm loop', say: 'Pyramidal cells excite basket cells, and these silence the pyramidal cells. When the inhibition fades the cycle starts again, 30 to 80 times per second.', nodes: `
    PYR | CELL-PYRAMIDAL-L23 | Pyramidal cells | 0.6,1 | -150,650
    PV | CELL-INTERNEURON-PV-BASKET | Basket cells (PV) | 3.4,1 | 170,650`, edges: `
    PYR +> PV | Glutamate | Excitation starts each cycle
    PV -| PYR | GABA | Inhibition fades with a time constant of about 5 to 10 ms` }),
  C(4, { local: true, title: 'Inhibition of the far dendrites', say: 'When a layer 5 pyramidal cell fires repeatedly, Martinotti cells become more and more active. They inhibit its dendrites in layer 1.', nodes: `
    PYR | CELL-PYRAMIDAL-L5 | Pyramidal cell, layer 5 | 0,2 | -120,1250
    SST | CELL-INTERNEURON-SST | Martinotti cell (SST) | 3.6,1 | 190,1000
    TUFT | NEOCORTEX-L23 | Its dendrites in layer 1 | 0,0 | -120,90`, edges: `
    PYR +> SST | Glutamate | Grows stronger with repeated spikes
    SST -| TUFT | GABA | Weakens calcium and NMDA spikes
    TUFT == PYR | | Same cell: current runs down the main dendrite` }),
  C(5, { local: true, title: 'Disinhibition', say: 'VIP cells inhibit the cells that inhibit. While they are active, pyramidal cells listen more to input on their dendrites.', nodes: `
    IN | - | Input from other areas | 0,1 | -300,120
    VIP | CELL-INTERNEURON-VIP | VIP cell | 1.6,1 | -190,380
    SST | CELL-INTERNEURON-SST | Martinotti cell (SST) | 3.1,1 | 20,900
    PYR | CELL-PYRAMIDAL-L23 | Pyramidal cell | 4.6,1 | 210,560`, edges: `
    IN +> VIP | Glutamate | For example from frontal areas
    VIP -| SST | GABA | Silences the inhibitor
    SST -| PYR | GABA | This brake becomes weaker` }),
  C(6, { local: true, title: 'Lateral inhibition', say: 'An active column excites inhibitory cells that reach into the neighbouring columns. The difference between the centre and its surroundings becomes sharper.', nodes: `
    A | CELL-PYRAMIDAL-L23 | Active column | 2,2 | 0,620
    PV1 | CELL-INTERNEURON-PV-BASKET | Basket cell, left | 0.9,0.7 | -160,760
    PV2 | CELL-INTERNEURON-PV-BASKET | Basket cell, right | 3.1,0.7 | 160,760
    B1 | POSTCENTRAL-GYRUS | Neighbouring column, left | 0,2 | -320,620
    B2 | POSTCENTRAL-GYRUS | Neighbouring column, right | 4,2 | 320,620`, edges: `
    A +> PV1 | Glutamate | Side branches of the axon
    A +> PV2 | Glutamate | Side branches of the axon
    PV1 -| B1 | GABA | Suppresses the neighbour
    PV2 -| B2 | GABA | Suppresses the neighbour` }),
  C(7, { zoom: true, title: 'Hippocampal loop', say: 'Information enters from the entorhinal cortex and passes three synapses: dentate gyrus, CA3 and CA1. It then returns to the cortex. The loop is needed to store new episodes.', nodes: `
    EC | ENTORHINAL-CORTEX | Entorhinal cortex | 0,1.4 |
    DG | DENTATE-GYRUS | Dentate gyrus | 1.4,0 |
    CA3 | HIPPOCAMPUS-CA3 | CA3 | 3,0 |
    CA1 | HIPPOCAMPUS-CA1 | CA1 | 4.4,1.2 |
    SUB | SUBICULUM | Subiculum | 2.6,2.6 |`, edges: `
    EC +> DG | Glutamate | Perforant path
    DG +> CA3 | Glutamate | Mossy fibres
    CA3 +> CA1 | Glutamate | Schaffer collaterals
    CA1 +> SUB | Glutamate | Main output
    SUB +> EC | Glutamate | Back to the cortex` }),
  C(8, { zoom: true, title: 'Direct path to CA1', say: 'Layer 3 of the entorhinal cortex reaches CA1 without the detour through the dentate gyrus and CA3. CA1 can compare what is happening now with what CA3 recalls.', nodes: `
    EC | ENTORHINAL-CORTEX | Entorhinal cortex, layer 3 | 0,1 |
    CA3 | HIPPOCAMPUS-CA3 | CA3 | 2.2,0 |
    CA1 | HIPPOCAMPUS-CA1 | CA1 | 4.4,1 |`, edges: `
    EC +> CA1 | Glutamate | Temporoammonic path, to the outermost dendrites
    CA3 +> CA1 | Glutamate | Schaffer collaterals, for comparison` }),
  C(9, { title: 'Papez circuit', say: 'A loop on the inner side of the brain links the hippocampus with the mammillary bodies, the front of the thalamus and the cingulate cortex. Damage along it disturbs memory for events.', nodes: `
    SUB | SUBICULUM | Subiculum | 0,2.4 |
    FX | FORNIX | Fornix (fibre bundle) | 0,0.7 |
    MB | MAMMILLARY-BODIES | Mammillary bodies | 1.8,0 |
    AT | THALAMUS | Thalamus, front nuclei | 3.6,0 | 6,-6,10
    CG | CINGULATE-GYRUS | Cingulate cortex | 4.6,1.4 | 5,-10,36
    EC | ENTORHINAL-CORTEX | Entorhinal cortex | 2.7,2.6 |`, edges: `
    SUB == FX | | Axons leave the hippocampus
    FX +> MB | Glutamate | Fornix fibres end here
    MB +> AT | Glutamate | Mammillothalamic tract
    AT +> CG | Glutamate | Through the internal capsule
    CG +> EC | Glutamate | Cingulum bundle
    EC +> SUB | Glutamate | Back into the hippocampus` }),
  C(10, { title: 'Thalamus and cortex loop', say: 'Thalamus and cortex excite each other. Both also excite the reticular nucleus, a thin shell that inhibits the thalamus. The loop makes sleep spindles.', nodes: `
    CX | NEOCORTEX-L456 | Cortex, layers 4 to 6 | 2.2,0 | 38,-28,54
    TRN | TRN | Reticular nucleus (TRN) | 4.4,1.3 |
    TC | THALAMUS | Relay cells of the thalamus | 2.2,2.6 |`, edges: `
    TC +> CX | Glutamate | Relays the senses
    CX +> TC | Glutamate | Feedback from layer 6
    TC +> TRN | Glutamate | Side branches
    CX +> TRN | Glutamate | Side branches
    TRN -| TC | GABA | Rhythmic inhibition` }),
  C(11, { zoom: true, view: 'front', title: 'Direct path: go', say: 'The striatum inhibits the inner globus pallidus, which normally holds the thalamus back. Two inhibitions in a row release the movement.', nodes: `
    M1 | PRECENTRAL-GYRUS | Motor cortex | 0,0 | 36,-18,56
    PUT | PUTAMEN | Putamen, D1 cells | 1.8,0.9 |
    SNC | SUBSTANTIA-NIGRA | Substantia nigra (SNc) | 0,2.2 |
    GPI | GPI | Globus pallidus, inner part | 3,2.2 |
    VL | THALAMUS-VL | Motor thalamus (VL) | 4.6,0.9 |`, edges: `
    M1 +> PUT | Glutamate | Plan for a movement
    SNC m> PUT | Dopamine | Strengthens the direct path through D1 receptors
    PUT -| GPI | GABA | First inhibition
    GPI -| VL | GABA | Second inhibition, now weaker
    VL +> M1 | Glutamate | Supports the movement` }),
  C(12, { zoom: true, view: 'front', title: 'Indirect path: hold back', say: 'A longer route through the outer globus pallidus and the subthalamic nucleus strengthens the brake on the thalamus. Unwanted movements stay suppressed.', nodes: `
    M1 | PRECENTRAL-GYRUS | Motor cortex | 0,0 | 36,-18,56
    PUT | PUTAMEN | Putamen, D2 cells | 1.5,0.9 |
    SNC | SUBSTANTIA-NIGRA | Substantia nigra (SNc) | 0,2.2 |
    GPE | GPE | Globus pallidus, outer part | 1.7,2.7 |
    STN | STN | Subthalamic nucleus | 3.3,2.7 |
    GPI | GPI | Globus pallidus, inner part | 4.6,1.8 |
    VL | THALAMUS-VL | Motor thalamus (VL) | 3.4,0 |`, edges: `
    M1 +> PUT | Glutamate | Plan for a movement
    SNC m> PUT | Dopamine | Weakens the indirect path through D2 receptors
    PUT -| GPE | GABA | Silences the outer part
    GPE -| STN | GABA | Less inhibition here
    STN +> GPI | Glutamate | Drives the brake
    GPI -| VL | GABA | Holds the thalamus back
    VL +> M1 | Glutamate | Less support for the movement` }),
  C(13, { zoom: true, view: 'front', title: 'Hyperdirect path: stop', say: 'The cortex reaches the subthalamic nucleus with one synapse. This is the fastest way to cancel an action that has already been prepared.', nodes: `
    IFG | IFG-BROCA | Inferior frontal gyrus, right | 0,0.4 | 48,20,14
    SMA | SUPERIOR-FRONTAL-GYRUS | Presupplementary motor area | 0,2.2 | 6,10,58
    STN | STN | Subthalamic nucleus | 1.8,1.3 |
    GPI | GPI | Globus pallidus, inner part | 3.4,1.3 |
    VL | THALAMUS-VL | Motor thalamus (VL) | 4.8,0.2 |`, edges: `
    IFG +> STN | Glutamate | Stop signal
    SMA +> STN | Glutamate | Conflict between actions
    STN +> GPI | Glutamate | Drives the brake at once
    GPI -| VL | GABA | Broad suppression` }),
  C(14, { zoom: true, title: 'Cerebellar loop', say: 'Mossy fibres carry the context and climbing fibres report errors. Both meet at the Purkinje cells, which inhibit the deep nuclei and so correct movements.', nodes: `
    PN | PONS | Pons, nuclei | 0,0.6 | 8,-28,-32
    CX | CEREBELLAR-CORTEX | Cerebellar cortex, Purkinje cells | 1.8,0 |
    DN | DENTATE-NUCLEUS | Dentate nucleus | 3.4,0.9 |
    RN | RED-NUCLEUS | Red nucleus | 4.6,2.3 |
    IO | INFERIOR-OLIVE | Inferior olive | 1.6,2.6 |`, edges: `
    PN +> CX | Glutamate | Mossy fibres, then granule cells
    IO +> CX | Glutamate | Climbing fibres
    CX -| DN | GABA | Purkinje cell axons
    DN +> RN | Glutamate | Superior cerebellar peduncle
    RN +> IO | Glutamate | Central tegmental tract
    DN -| IO | GABA | Damps the error signal` }),
  C(15, { zoom: true, title: 'Fear and extinction', say: 'The lateral amygdala learns which signals predict danger and starts defence through the central nucleus. The prefrontal cortex can quiet this path through small inhibitory cell groups.', nodes: `
    TH | THALAMUS | Thalamus | 0,0.3 |
    BLA | AMYGDALA-BLA | Amygdala, basolateral | 1.7,0.3 |
    PFC | OFC-VMPFC | Ventromedial prefrontal cortex | 0,2.3 |
    ITC | AMYGDALA | Intercalated cells | 1.9,2.3 | 22,-2,-16
    CEA | AMYGDALA-CEA | Amygdala, central nucleus | 3.4,1.3 |
    PAG | PAG | Periaqueductal grey | 4.9,1.3 |`, edges: `
    TH +> BLA | Glutamate | Sounds and sights
    BLA +> CEA | Glutamate | Learned danger
    PFC +> ITC | Glutamate | Safety learned later
    ITC -| CEA | GABA | Stops the fear output
    CEA -| PAG | GABA | Releases freezing by inhibiting inhibitory cells` }),
  C(16, { title: 'Dopamine and reward', say: 'Dopamine cells in the midbrain fire more when a reward is better than expected. Their signal reaches the nucleus accumbens and the prefrontal cortex and drives learning.', nodes: `
    VTA | VTA | Ventral tegmental area | 0,1.3 |
    NAC | NUCLEUS-ACCUMBENS | Nucleus accumbens | 2.2,2.5 |
    VM | OFC-VMPFC | Ventromedial prefrontal cortex | 4.5,1.8 |
    DL | DLPFC | Dorsolateral prefrontal cortex | 3.4,0 | 42,34,28`, edges: `
    VTA m> NAC | Dopamine | Mesolimbic path
    VTA m> VM | Dopamine | Mesocortical path
    VTA m> DL | Dopamine | Mesocortical path
    VM +> NAC | Glutamate | Expected value
    NAC -| VTA | GABA | Feedback to the dopamine cells` }),
  C(17, { zoom: true, view: 'front', title: 'Dopamine and movement', say: 'Dopamine cells of the substantia nigra keep the striatum ready to start movements. These cells are lost in Parkinson disease.', nodes: `
    SNC | SUBSTANTIA-NIGRA | Substantia nigra, compact part | 0,1.2 |
    PUT | PUTAMEN | Putamen | 2.4,0 |
    CAU | CAUDATE-NUCLEUS | Caudate nucleus | 2.4,2.5 |
    SNR | SUBSTANTIA-NIGRA | Substantia nigra, reticular part | 4.6,1.2 | 12,-16,-14`, edges: `
    SNC m> PUT | Dopamine | Movement
    SNC m> CAU | Dopamine | Habits and choices
    PUT -| SNR | GABA | Output of the striatum
    CAU -| SNR | GABA | Output of the striatum` }),
  C(18, { zoom: true, title: 'Switch between sleep and waking', say: 'Sleep cells and wake cells inhibit each other, so the brain is either asleep or awake and rarely in between. Orexin holds the switch in the waking position.', nodes: `
    VLPO | HYPOTHALAMUS | Preoptic area, sleep cells | 0,1.3 | 5,4,-12
    LC | LOCUS-COERULEUS | Locus coeruleus | 2.4,0 |
    RN | RAPHE-NUCLEI | Raphe nuclei | 2.4,2.6 |
    ORX | HYPOTHALAMUS | Orexin cells | 4.6,1.3 | 6,-8,-9`, edges: `
    VLPO -| LC | GABA | Active during sleep
    VLPO -| RN | GABA | Active during sleep
    LC -| VLPO | Noradrenaline | Active while awake
    RN -| VLPO | Serotonin | Active while awake
    ORX +> LC | Orexin | Stabilizes waking
    ORX +> RN | Orexin | Stabilizes waking` }),
  C(19, { title: 'From the eye to the visual cortex', say: 'Nerve fibres from the retina reach the thalamus. The thalamus relays the picture to the first visual area, point by point.', nodes: `
    RET | RETINA | Retina | 0,1 |
    CN2 | CN-II | Optic nerve and tract | 1.5,1 |
    LGN | LGN | Thalamus (LGN) | 3,1 |
    V1 | CALCARINE-SULCUS | First visual area (V1) | 4.6,1 |`, edges: `
    RET == CN2 | | Axons of the ganglion cells
    CN2 +> LGN | Glutamate | Half of the fibres cross
    LGN +> V1 | Glutamate | Optic radiation
    V1 +> LGN | Glutamate | Feedback from layer 6` }),
  C(20, { title: 'Where and how: dorsal stream', say: 'Areas along the top of the brain follow position and motion. They guide the eyes and the hands.', nodes: `
    V1 | CALCARINE-SULCUS | First visual area (V1) | 0,2.4 |
    V2 | OCCIPITAL-LOBE | Second visual area (V2) | 0,0.4 | 16,-90,14
    MT | VISUAL-MT-V5 | Motion area (MT) | 1.9,1.4 |
    PAR | PARIETAL-LOBE | Parietal cortex (IPS) | 3.3,0.2 | 28,-58,52
    FEF | FEF-IPS | Frontal eye field | 4.7,1.6 | 30,-6,50`, edges: `
    V1 +> V2 | Glutamate | First step
    V1 +> MT | Glutamate | Fast shortcut
    V2 +> MT | Glutamate | Motion and depth
    MT +> PAR | Glutamate | Motion for action
    PAR +> FEF | Glutamate | Target of the next eye movement
    FEF +> PAR | Glutamate | Attention feedback` }),
  C(21, { title: 'What: ventral stream', say: 'Areas along the lower side of the brain recognize form and colour, then faces and objects, wherever they appear.', nodes: `
    V1 | CALCARINE-SULCUS | First visual area (V1) | 0,1 |
    V2 | OCCIPITAL-LOBE | Second visual area (V2) | 1.2,0 | 16,-90,-4
    V4 | OCCIPITAL-LOBE | Colour and form (V4) | 2.4,1 | 28,-74,-10
    FUS | FUSIFORM-GYRUS | Fusiform gyrus | 3.6,0 |
    IT | TEMPORAL-LOBE | Lower temporal cortex | 4.8,1 | 50,-22,-24`, edges: `
    V1 +> V2 | Glutamate | Edges
    V2 +> V4 | Glutamate | Contours and colour
    V4 +> FUS | Glutamate | Parts of objects
    FUS +> IT | Glutamate | Faces and objects
    IT +> V4 | Glutamate | Feedback: what is expected` }),
  C(22, { title: 'Hearing', say: 'Both ears are compared after only two synapses. The difference in time and loudness tells where a sound comes from.', nodes: `
    COC | COCHLEA-ORGAN-CORTI | Cochlea, hair cells | 0,0.2 |
    AN | CN-VIII | Hearing nerve | 1.3,0.2 |
    CN | MEDULLA-OBLONGATA | Cochlear nucleus | 2.6,0.2 | 12,-40,-38
    SOC | PONS | Superior olive | 4.4,0.8 | 7,-34,-32
    IC | INFERIOR-COLLICULUS | Inferior colliculus | 3.6,2.4 |
    MGN | MGN | Thalamus (MGN) | 2,2.4 |
    A1 | SUPERIOR-TEMPORAL-GYRUS | Auditory cortex (A1) | 0.4,2.4 | 54,-22,8`, edges: `
    COC +> AN | Glutamate | Inner hair cells
    AN +> CN | Glutamate | One tone, one place
    CN +> SOC | Glutamate | From both ears
    CN +> IC | Glutamate | Direct route to the other side
    SOC +> IC | Glutamate | Lateral lemniscus
    IC +> MGN | Glutamate | Midbrain to thalamus
    MGN +> A1 | Glutamate | Acoustic radiation` }),
  C(23, { title: 'Fine touch and body position', say: 'Three nerve cells carry touch from the skin to the cortex. The path crosses in the medulla, so the right brain feels the left hand.', nodes: `
    DRG | DRG | Dorsal root ganglion, left | 0,1 | -14,-48,-84
    DC | SPINAL-CORD | Dorsal columns, left | 1.2,0 | -2,-49,-72
    MED | MEDULLA-OBLONGATA | Medulla: gracile and cuneate nuclei | 2.4,1 | -4,-45,-48
    VPL | THALAMUS-VPL | Thalamus (VPL), right | 3.6,0 |
    S1 | POSTCENTRAL-GYRUS | Touch cortex (S1), right | 4.8,1 | 42,-28,54`, edges: `
    DRG == DC | | The first axon climbs without a synapse
    DC +> MED | Glutamate | First synapse
    MED +> VPL | Glutamate | Crosses here, then medial lemniscus
    VPL +> S1 | Glutamate | Body map` }),
  C(24, { title: 'Pain and temperature', say: 'This path crosses in the spinal cord at the level where it enters. One part tells where it hurts, another part how unpleasant it is.', nodes: `
    DRG | DRG | Dorsal root ganglion, left | 0,0.4 | -14,-48,-84
    DH | SPINAL-DORSAL-HORN | Dorsal horn, left | 1.4,0.4 | -4,-49,-82
    STT | SPINOTHALAMIC-TRACT | Spinothalamic tract, right | 1.4,2.3 | 5,-44,-62
    TH | THALAMUS-VPL | Thalamus, right | 3.1,1.4 |
    S1 | POSTCENTRAL-GYRUS | Touch cortex (S1) | 4.8,0 | 42,-28,54
    INS | INSULAR-LOBE | Insula | 4.9,1.4 |
    ACC | ACC | Anterior cingulate cortex | 4.8,2.7 | 4,26,24`, edges: `
    DRG +> DH | Glutamate, substance P | Thin fibres, slow
    DH == STT | | The second axon crosses and climbs
    STT +> TH | Glutamate | Several nuclei of the thalamus
    TH +> S1 | Glutamate | Where and how strong
    TH +> INS | Glutamate | State of the body
    TH +> ACC | Glutamate | How unpleasant` }),
  C(25, { title: 'The brain turns pain down', say: 'The brainstem can weaken pain signals in the spinal cord. Opioid medicines act on the same path.', nodes: `
    ACC | ACC | Anterior cingulate cortex | 0,1 | 4,26,24
    PAG | PAG | Periaqueductal grey | 1.6,1 |
    RVM | RAPHE-NUCLEI | Raphe nuclei of the medulla | 3.1,0 | 0,-38,-42
    LC | LOCUS-COERULEUS | Locus coeruleus | 3.1,2.2 |
    DH | SPINAL-DORSAL-HORN | Dorsal horn of the spinal cord | 4.8,1 | 4,-49,-82`, edges: `
    ACC +> PAG | Glutamate | Expectation, stress, attention
    PAG +> RVM | Glutamate | Opioids release this path from inhibition
    PAG +> LC | Glutamate | Second route
    RVM m> DH | Serotonin | Weakens or strengthens pain, depending on the receptor
    LC -| DH | Noradrenaline | Weakens pain through α2 receptors` }),
  C(26, { title: 'Voluntary movement', say: 'One axon runs from the motor cortex to the spinal cord, up to one metre. Most fibres cross in the lower medulla.', nodes: `
    M1 | PRECENTRAL-GYRUS | Motor cortex (M1), left | 0,0 |
    IC | INTERNAL-CAPSULE | Internal capsule | 1.7,0 | -20,-8,8
    MID | MIDBRAIN | Midbrain, cerebral peduncle | 3.4,0 | -10,-16,-12
    PYR | MEDULLA-OBLONGATA | Medulla, pyramid | 4.9,1 | -3,-34,-48
    CST | CORTICOSPINAL-TRACT | Lateral corticospinal tract, right | 3.6,2.4 | 5,-47,-66
    VH | SPINAL-VENTRAL-HORN | Interneurons of the ventral horn | 1.9,1.6 | 4,-45,-80
    MN | CELL-MOTOR-ALPHA | Motor neuron | 0.3,2.6 | 7,-43,-84`, edges: `
    M1 == IC | | Axons of layer 5 cells
    IC == MID | | Between thalamus and putamen
    MID == PYR | | Through the pons
    PYR == CST | | About 85 to 90 % cross here
    CST +> VH | Glutamate | Most fibres end here
    CST +> MN | Glutamate | Direct contact, mainly for the fingers
    VH +> MN | Glutamate | Some of these cells inhibit instead` }),
  C(27, { zoom: true, title: 'Steady gaze while the head turns', say: 'When the head turns, three nerve cells move the eyes the other way in about 10 milliseconds. The cerebellum keeps the reflex accurate.', nodes: `
    CN8 | CN-VIII | Balance nerve | 0,1.2 |
    VN | VESTIBULAR-NUCLEI | Vestibular nuclei | 1.7,1.2 |
    FL | FLOCCULONODULAR-LOBE | Flocculus of the cerebellum | 1,2.9 |
    VI | CN-VI | Abducens nucleus, other side | 3.3,0.3 | -4,-32,-34
    III | CN-III | Oculomotor nucleus | 4.8,1.4 |`, edges: `
    CN8 +> VN | Glutamate | Head movement
    CN8 +> FL | Glutamate | Mossy fibres
    VN +> VI | Glutamate | Crosses to the other side
    VI +> III | Glutamate | Medial longitudinal fasciculus
    FL -| VN | GABA | Purkinje cells adjust the strength` }),
  C(28, { title: 'Language network', say: 'Two routes join the temporal and frontal language areas, mostly on the left. The upper route turns sounds into speech movements, the lower route handles meaning.', nodes: `
    STG | SUPERIOR-TEMPORAL-GYRUS | Superior temporal gyrus | 0,1.3 |
    AF | ARCUATE-FASCICULUS | Arcuate fasciculus | 1.8,0 |
    SMG | ANGULAR-SUPRAMARGINAL | Inferior parietal cortex | 3.1,1.2 |
    UF | UNCINATE-FASCICULUS | Uncinate fasciculus | 2,2.6 | -30,12,-14
    IFG | IFG-BROCA | Broca area | 4.8,1.3 |`, edges: `
    STG == AF | | Upper route
    AF +> SMG | Glutamate | Indirect part
    AF +> IFG | Glutamate | Direct part
    SMG +> IFG | Glutamate | Speech sounds in short-term memory
    STG == UF | | Lower route, by way of the front temporal lobe
    UF +> IFG | Glutamate | Meaning` }),
  C(29, { title: 'Default mode network', say: 'These areas are active together when we rest, remember or imagine. The lines show activity that rises and falls together, not single nerve fibres.', nodes: `
    PCC | PCC | Posterior cingulate cortex | 0.4,1.3 | 4,-52,28
    VM | OFC-VMPFC | Medial prefrontal cortex | 4.4,0.3 | 6,48,-6
    AG | ANGULAR-SUPRAMARGINAL | Angular gyrus | 2.2,0 | 46,-62,34
    HIP | HIPPOCAMPAL-FORMATION | Hippocampus | 3,2.6 |`, edges: `
    PCC ~~ VM | | Strongest pair of the network
    PCC ~~ AG | | Memory and meaning
    PCC ~~ HIP | | Remembering
    AG ~~ VM | | Stories and other people
    VM ~~ HIP | | Imagining the future` }),
  C(30, { title: 'Executive control network', say: 'Frontal and parietal areas hold the current goal in mind. The mediodorsal thalamus and the caudate nucleus help to keep or replace it.', nodes: `
    DL | DLPFC | Dorsolateral prefrontal cortex | 0.4,1.3 | 42,34,28
    IPS | FEF-IPS | Intraparietal cortex | 2.4,0 | 36,-54,46
    CAU | CAUDATE-NUCLEUS | Caudate nucleus | 2.4,2.6 |
    MD | THALAMUS-MD | Thalamus (MD) | 4.6,1.3 |`, edges: `
    DL ~~ IPS | | Active together during hard tasks
    DL +> CAU | Glutamate | Which rule applies
    MD +> DL | Glutamate | Keeps activity going
    DL +> MD | Glutamate | Feedback` }),
  C(31, { title: 'Two attention networks', say: 'The upper network directs attention on purpose. The lower network, stronger on the right side, interrupts when something unexpected happens.', nodes: `
    FEF | FEF-IPS | Frontal eye field | 0.4,0 | 30,-6,50
    SPL | PARIETAL-LOBE | Superior parietal cortex | 4.4,0 | 26,-60,54
    TPJ | ANGULAR-SUPRAMARGINAL | Temporoparietal junction, right | 4.4,2.5 | 54,-46,26
    INS | INSULAR-LOBE | Insula and lower frontal cortex | 0.4,2.5 | 40,16,2`, edges: `
    FEF ~~ SPL | | Upper network: attention on purpose
    TPJ ~~ INS | | Lower network: unexpected events
    TPJ ~~ SPL | | An event redirects attention` }),
  C(32, { title: 'Salience network', say: 'The front insula and the cingulate cortex notice what matters now, inside or outside the body. They help to switch between rest and focused work.', nodes: `
    INS | INSULAR-LOBE | Front of the insula | 0.4,0.4 | 36,18,2
    ACC | ACC | Anterior cingulate cortex | 4.4,0.4 | 4,26,24
    AMY | AMYGDALA | Amygdala | 0.8,2.5 |
    PAG | PAG | Periaqueductal grey | 4.2,2.5 |`, edges: `
    INS ~~ ACC | | Core pair of the network
    INS ~~ AMY | | Emotional weight
    ACC +> PAG | Glutamate | Body reactions
    AMY -| PAG | GABA | Central nucleus, releases defence reactions` }),
  C(33, { title: 'Connectome of 68 areas', say: 'A map of the fibre links between 68 cortical areas. Neighbours form groups, and a few hubs join the groups. The drawing shows only the main bridge and two hubs; Studio D shows all areas.', nodes: `
    LH | LEFT-HEMISPHERE | Left hemisphere, 34 areas | 0,1.3 |
    CC | CORPUS-CALLOSUM | Corpus callosum | 2.4,0.2 |
    RH | RIGHT-HEMISPHERE | Right hemisphere, 34 areas | 4.8,1.3 |
    PCC | PCC | Hub: posterior cingulate cortex | 1.5,2.6 | -4,-52,28
    DL | DLPFC | Hub: dorsolateral prefrontal cortex | 3.4,2.6 |`, edges: `
    LH == CC | | About 200 million fibres
    CC == RH | | To the matching area
    LH ~~ PCC | | Short fibres to a hub
    PCC ~~ DL | | Long fibres between hubs` }),
  C(34, { local: true, title: 'Random network for simulations', say: 'An invented network for experiments on the computer: 80 % excitatory and 20 % inhibitory cells, connected at random. It shows how rhythm and irregular firing arise.', nodes: `
    IN | - | Random input | 0,1.3 | -330,900
    E | NEOCORTEX-L23 | Excitatory cells, 80 % | 2.6,0 | -80,600
    I | NEOCORTEX-L456 | Inhibitory cells, 20 % | 2.6,2.6 | 160,1150`, edges: `
    IN +> E | Poisson spikes | Background
    IN +> I | Poisson spikes | Background
    E +> I | Excitatory weight J | Each cell gets input from 10 % of the others
    I -| E | Inhibitory weight −gJ | Stronger than excitation when g > 4` }),
];
export const LAYERS = [['1', 0, 160], ['2/3', 160, 700], ['4', 700, 950], ['5', 950, 1450], ['6', 1450, 2000]];

/** Twelve networks: Desikan-Killiany areas, deep structures [registry id, or name and MNI centre], side. */
export const RSN = {
  'rsn-dmn-default-mode': ['Default mode network', '#f43f5e', 'Active when we rest, remember or think about other people.', 'medialorbitofrontal rostralanteriorcingulate posteriorcingulate isthmuscingulate precuneus inferiorparietal middletemporal', ['HIPPOCAMPUS'], 'both'],
  'rsn-sn-salience': ['Salience network', '#e879f9', 'Notices what matters and switches between networks.', 'insula caudalanteriorcingulate', ['AMYGDALA', 'NUCLEUS-ACCUMBENS'], 'both'],
  'rsn-fpn-central-executive': ['Executive control network', '#fb923c', 'Holds goals and rules in mind.', 'rostralmiddlefrontal inferiorparietal parstriangularis', ['CAUDATE-NUCLEUS'], 'both'],
  'rsn-dan-dorsal-attention': ['Dorsal attention network', '#f59e0b', 'Directs attention on purpose.', 'caudalmiddlefrontal superiorparietal', ['SUPERIOR-COLLICULUS'], 'both'],
  'rsn-van-ventral-attention': ['Ventral attention network', '#fde047', 'Interrupts when something unexpected happens. Stronger on the right side.', 'supramarginal parsopercularis', [], 'R'],
  'rsn-smn-sensorimotor': ['Sensorimotor network', '#10b981', 'Movement and touch.', 'precentral postcentral paracentral', ['PUTAMEN', 'CEREBELLUM'], 'both'],
  'rsn-vis-visual': ['Visual network', '#38bdf8', 'Seeing: edges, motion, colour and form.', 'pericalcarine cuneus lingual lateraloccipital fusiform', ['LGN'], 'both'],
  'rsn-aud-auditory': ['Auditory network', '#22d3ee', 'Hearing: tones, voices and music.', 'transversetemporal superiortemporal', ['MGN'], 'both'],
  'rsn-lim-limbic-affective': ['Limbic network', '#a3e635', 'Emotion, value and smell.', 'lateralorbitofrontal medialorbitofrontal temporalpole entorhinal', ['AMYGDALA'], 'both'],
  'rsn-lang-perisylvian': ['Language network', '#fbbf24', 'Speaking and understanding. In most people on the left side.', 'parsopercularis parstriangularis superiortemporal bankssts supramarginal', [], 'L'],
  'rsn-ctc-cerebello-thalamo': ['Cerebellum and cortex loop', '#a78bfa', 'Corrects and times movements and thoughts.', 'precentral rostralmiddlefrontal', ['CEREBELLAR-CORTEX', 'DENTATE-NUCLEUS', 'THALAMUS-VL', 'RED-NUCLEUS'], 'both'],
  'rsn-rew-mesolimbic-reward': ['Reward network', '#34d399', 'Learns from rewards that are better or worse than expected.', 'medialorbitofrontal rostralanteriorcingulate', ['VTA', 'NUCLEUS-ACCUMBENS', 'NUCLEUS-BASALIS'], 'both'],
};

/** 34 areas: plain name, main role, Brodmann areas (approximate). */
export const AREAS = Object.fromEntries(`
bankssts|Banks of the superior temporal sulcus|Voices, faces in motion and the actions of others|21, 22, 39
caudalanteriorcingulate|Anterior cingulate cortex, back part|Detects conflicts and errors, drives effort|24, 32
caudalmiddlefrontal|Middle frontal gyrus, back part|Eye movements and planning of actions|6, 8
cuneus|Cuneus|Early vision of the lower half of the visual field|17, 18, 19
entorhinal|Entorhinal cortex|Gate to the hippocampus, holds grid cells|28, 34
fusiform|Fusiform gyrus|Faces, words and bodies|37, 20
inferiorparietal|Inferior parietal cortex|Meaning, numbers and attention|39
inferiortemporal|Inferior temporal gyrus|Recognition of objects|20, 37
isthmuscingulate|Isthmus of the cingulate gyrus|Scenes and orientation in space|26, 29, 30
lateraloccipital|Lateral occipital cortex|Shape of objects|18, 19
lateralorbitofrontal|Lateral orbitofrontal cortex|Compares values, changes choices|11, 47
lingual|Lingual gyrus|Early vision of the upper half of the visual field, colour|17, 18, 19
medialorbitofrontal|Medial orbitofrontal cortex|Value of rewards|10, 11, 25
middletemporal|Middle temporal gyrus|Meaning of words|21
parahippocampal|Parahippocampal gyrus|Places and context of memories|35, 36
paracentral|Paracentral lobule|Movement and touch of the leg and foot|1, 2, 3, 4
parsopercularis|Pars opercularis|Speech production, part of the Broca area|44
parsorbitalis|Pars orbitalis|Meaning of words|47
parstriangularis|Pars triangularis|Choosing words, part of the Broca area|45
pericalcarine|Pericalcarine cortex|First visual area (V1)|17
postcentral|Postcentral gyrus|Touch and body position (S1)|1, 2, 3
posteriorcingulate|Posterior cingulate cortex|Hub of the default mode network, memory|23, 31
precentral|Precentral gyrus|Voluntary movement (M1)|4, 6
precuneus|Precuneus|Images in the mind, sense of self|7, 31
rostralanteriorcingulate|Anterior cingulate cortex, front part|Regulates emotions|24, 32
rostralmiddlefrontal|Middle frontal gyrus, front part|Working memory and planning|9, 46, 10
superiorfrontal|Superior frontal gyrus|Goals, start of actions|6, 8, 9, 10
superiorparietal|Superior parietal cortex|Position in space, reaching|5, 7
superiortemporal|Superior temporal gyrus|Hearing and understanding of speech|22, 38, 42
supramarginal|Supramarginal gyrus|Sounds of speech, use of tools|40
frontalpole|Frontal pole|Plans that wait for later|10
temporalpole|Temporal pole|Knowledge about people, emotions|38
transversetemporal|Transverse temporal gyrus|First auditory area (A1)|41, 42
insula|Insula|State of the body, taste, salience|13, 14, 16`.trim().split('\n').map((l) => { const [k, name, role, ba] = l.split('|'); return [k, { name, role, ba }]; }));
