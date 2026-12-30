// The 17 brain systems and the regions behind 11 mental functions. Written by hand; pictures, 3D models and ring diagrams are built from this.
// Node:  key | entity (ANAT- is implied, "-" = no record) | label | position (MNI mm; empty = registry centre)
// Edge:  from OP to | transmitter | what the path does.  OP as in content-circuits.mjs.
const S = (id, o) => ({ id, view: 'side', ...o,
  nodes: o.nodes.trim().split('\n').map((l) => { const [key, e, label, pos] = l.split('|').map((s) => s.trim()); return { key, entity: e === '-' ? null : `ANAT-${e}`, label, pos: pos ? pos.split(',').map(Number) : null }; }),
  edges: o.edges.trim().split('\n').map((l) => { const m = l.trim().match(/^(\w+) (\+>|-\||m>|==|~~) (\w+) \|([^|]*)\|(.*)$/); if (!m) throw new Error(`cannot read edge: ${l}`); return { from: m[1], op: m[2], to: m[3], nt: m[4].trim() || null, name: m[5].trim() }; }) });

export const SYSTEMS = [
  S('SYS-VISUAL', { title: 'Seeing', say: 'Light becomes signals in the retina. They pass the thalamus and reach the visual cortex at the back of the head. From there one stream follows movement and another recognizes things.', nodes: `
    RET | RETINA | Retina
    N2 | CN-II | Optic nerve
    LGN | LGN | Lateral geniculate nucleus (thalamus)
    V1 | CALCARINE-SULCUS | Primary visual cortex (V1)
    MT | VISUAL-MT-V5 | Area MT: movement
    FUS | FUSIFORM-GYRUS | Fusiform gyrus: faces and words`, edges: `
    RET == N2 | | Axons of the ganglion cells
    N2 +> LGN | Glutamate | Half of the fibres cross to the other side
    LGN +> V1 | Glutamate | Through the optic radiation
    V1 +> MT | Glutamate | Where things are and how they move
    V1 +> FUS | Glutamate | What things are; passes several other areas` }),
  S('SYS-AUDITORY', { zoom: true, title: 'Hearing', say: 'Hair cells in the cochlea turn sound into signals. Several stations in the brainstem compare both ears before the signals reach the cortex.', nodes: `
    COC | COCHLEA-ORGAN-CORTI | Cochlea
    N8 | CN-VIII | Auditory nerve
    IC | INFERIOR-COLLICULUS | Inferior colliculus
    MGN | MGN | Medial geniculate nucleus (thalamus)
    A1 | SUPERIOR-TEMPORAL-GYRUS | Auditory cortex | 54,-22,6`, edges: `
    COC +> N8 | Glutamate | Hair cells excite the nerve
    N8 +> IC | Glutamate | Through the cochlear nuclei and the superior olive
    IC +> MGN | Glutamate | Combines both ears
    MGN +> A1 | Glutamate | Ordered by pitch
    A1 +> IC | Glutamate | Feedback adjusts the tuning` }),
  S('SYS-SOMATOSENSORY', { title: 'Touch and body sense', say: 'Touch, position, pain and temperature travel from the skin to the thalamus and on to the postcentral gyrus. The body and the face use different thalamic nuclei.', nodes: `
    DRG | DRG | Sensory cells beside the spinal cord | 9,-54,-88
    CORD | SPINAL-CORD | Spinal cord
    N5 | CN-V | Trigeminal nerve (face)
    VPL | THALAMUS-VPL | Thalamus, VPL (body)
    VPM | THALAMUS-VPM | Thalamus, VPM (face) | 13,-14,2
    S1 | POSTCENTRAL-GYRUS | Primary somatosensory cortex (S1) | 42,-28,54`, edges: `
    DRG +> CORD | Glutamate | One cell reaches from the skin to the cord
    CORD +> VPL | Glutamate | Pain and temperature cross in the cord, fine touch in the medulla
    N5 +> VPM | Glutamate | Through the trigeminal nuclei
    VPL +> S1 | Glutamate | Map of the body
    VPM +> S1 | Glutamate | Map of the face` }),
  S('SYS-VESTIBULAR', { title: 'Balance and steady eyes', zoom: true, say: 'The inner ear reports every turn of the head. The brainstem moves the eyes the opposite way, so the picture stays still. The cerebellum corrects this reflex.', nodes: `
    N8 | CN-VIII | Vestibular nerve
    VN | VESTIBULAR-NUCLEI | Vestibular nuclei
    N6 | CN-VI | Abducens nucleus: eye outwards
    N3 | CN-III | Oculomotor nucleus: eye inwards
    FLO | FLOCCULONODULAR-LOBE | Flocculus (cerebellum)`, edges: `
    N8 +> VN | Glutamate | Speed of the head turn
    N8 +> FLO | Glutamate | Direct branch to the cerebellum
    VN +> N6 | Glutamate | To the opposite side
    N6 +> N3 | Glutamate | Moves both eyes together
    FLO -| VN | GABA | Purkinje cells correct the size of the reflex` }),
  S('SYS-OLFACTORY', { zoom: true, title: 'Smelling', say: 'Smell is the only sense that reaches the cortex without passing the thalamus first. It has short paths to areas for emotion and memory.', nodes: `
    OB | CN-I | Olfactory nerve and bulb
    PIR | - | Piriform cortex | 24,6,-20
    AMY | AMYGDALA | Amygdala
    EC | ENTORHINAL-CORTEX | Entorhinal cortex | 22,-16,-28
    OFC | OFC-VMPFC | Orbitofrontal cortex`, edges: `
    OB +> PIR | Glutamate | Main path
    OB +> AMY | Glutamate | Quick link to emotion
    OB +> EC | Glutamate | Entrance to the memory system
    PIR +> OFC | Glutamate | Conscious smell and flavour` }),
  S('SYS-GUSTATORY', { title: 'Tasting', say: 'Three nerves carry taste from the tongue and throat to one nucleus in the medulla. The signals go through the thalamus to the insula.', nodes: `
    N7 | CN-VII | Facial nerve: front of the tongue
    N9 | CN-IX | Glossopharyngeal nerve: back of the tongue
    N10 | CN-X | Vagus nerve: throat
    NTS | NTS | Nucleus of the solitary tract
    VPM | THALAMUS-VPM | Thalamus, VPM
    INS | INSULAR-LOBE | Insula: taste cortex
    OFC | OFC-VMPFC | Orbitofrontal cortex: flavour`, edges: `
    N7 +> NTS | Glutamate | Taste
    N9 +> NTS | Glutamate | Taste
    N10 +> NTS | Glutamate | Taste, and signals from the organs
    NTS +> VPM | Glutamate | Stays on the same side
    VPM +> INS | Glutamate | What does it taste of?
    INS +> OFC | Glutamate | Joined with smell: do I like it?` }),
  S('SYS-MOTOR', { title: 'Moving', say: 'The motor cortex sends commands down to the spinal cord. The basal ganglia help to choose a movement and the cerebellum corrects it. Both answer through the thalamus.', nodes: `
    M1 | PRECENTRAL-GYRUS | Primary motor cortex (M1) | 36,-18,56
    BG | BASAL-GANGLIA | Basal ganglia
    CB | CEREBELLUM | Cerebellum
    VL | THALAMUS-VL | Thalamus, VL and VA
    CST | CORTICOSPINAL-TRACT | Corticospinal tract | 8,-22,-34
    VH | SPINAL-VENTRAL-HORN | Motor neurons of the spinal cord | 4,-44,-92`, edges: `
    M1 == CST | | Axons of layer 5; most cross in the medulla
    CST +> VH | Glutamate | Directly, or through other cells of the cord
    M1 +> BG | Glutamate | Which movement?
    BG -| VL | GABA | The brake is released for the chosen movement
    M1 +> CB | Glutamate | Copy of the command, through the pons
    CB +> VL | Glutamate | Correction
    VL +> M1 | Glutamate | Closes both loops` }),
  S('SYS-AUTONOMIC', { title: 'Automatic control of the organs', say: 'The hypothalamus and the brainstem control the heart, the gut and the blood vessels. The sympathetic path prepares for action, the parasympathetic path for rest.', nodes: `
    HYP | HYPOTHALAMUS | Hypothalamus | 5,-8,-12
    PVN | PVN-HYPO | Paraventricular nucleus | 3,2,-4
    NTS | NTS | Nucleus of the solitary tract
    N10 | CN-X | Vagus nerve | 10,-36,-54
    SYM | SYMPATHETIC-CHAIN | Sympathetic ganglia | 16,-34,-94
    ENT | PARASYMPATHETIC-ENTERIC | Nerve cells in the organs | 14,14,-94`, edges: `
    HYP +> PVN | Glutamate | Hunger, heat and stress come together
    PVN +> NTS | Glutamate | Adjusts the reflexes
    PVN +> SYM | Glutamate | Through the spinal cord: action
    N10 +> NTS | Glutamate | News from the organs
    NTS +> N10 | Glutamate | Reflex answer, through the vagal motor nuclei
    N10 +> ENT | Acetylcholine | Rest and digestion` }),
  S('SYS-PAIN', { title: 'Pain', say: 'Pain signals cross in the spinal cord and climb to the brain. The insula and the cingulate cortex take part in how much it hurts and how unpleasant it is. The brain can also turn pain down.', nodes: `
    DRG | DRG | Pain cells beside the spinal cord | 9,-56,-94
    DH | SPINAL-DORSAL-HORN | Dorsal horn of the spinal cord | 3,-48,-82
    STT | SPINOTHALAMIC-TRACT | Spinothalamic tract | 9,-34,-40
    TH | THALAMUS-VPL | Thalamus
    INS | INSULAR-LOBE | Insula
    ACC | ACC | Anterior cingulate cortex
    PAG | PAG | Periaqueductal gray`, edges: `
    DRG +> DH | Glutamate | Also substance P
    DH == STT | | Crosses to the other side and climbs
    STT +> TH | Glutamate | Side branches reach the brainstem
    TH +> INS | Glutamate | Where and how strong
    TH +> ACC | Glutamate | How unpleasant
    ACC +> PAG | Glutamate | Expectation and attention
    PAG m> DH | Serotonin, noradrenaline, opioids | Through the medulla: turns pain down` }),
  S('SYS-SLEEP', { zoom: true, title: 'Sleeping and waking', say: 'A clock in the hypothalamus sets the time. Cells with noradrenaline, serotonin and acetylcholine keep the cortex awake. In sleep they fall silent and the thalamus makes slow rhythms.', nodes: `
    SCN | SCN | Suprachiasmatic nucleus: the clock | 2,6,-12
    HYP | HYPOTHALAMUS | Hypothalamus: sleep and wake cells
    LC | LOCUS-COERULEUS | Locus coeruleus
    RN | RAPHE-NUCLEI | Raphe nuclei
    NB | NUCLEUS-BASALIS | Basal forebrain
    TH | THALAMUS | Thalamus
    TRN | TRN | Thalamic reticular nucleus | 22,-8,12`, edges: `
    SCN m> HYP | | Day or night
    HYP -| LC | GABA | Sleep cells switch waking off
    HYP m> RN | Orexin | Wake cells keep waking stable
    LC m> TH | Noradrenaline | Alert
    RN m> TH | Serotonin | Awake
    NB m> TRN | Acetylcholine | Stops the slow rhythms
    TH +> TRN | Glutamate | Side branch
    TRN -| TH | GABA | Makes sleep spindles` }),
  S('SYS-EMOTION', { zoom: true, title: 'Emotion', say: 'The amygdala links a situation to its meaning and starts reactions of the body. Frontal areas can calm this reaction or strengthen it. No single region makes an emotion.', nodes: `
    BLA | AMYGDALA-BLA | Amygdala, basolateral part: learns | 26,-6,-22
    CEA | AMYGDALA-CEA | Amygdala, central nucleus: output | 20,-2,-13
    OFC | OFC-VMPFC | Ventromedial prefrontal cortex
    ACC | ACC | Anterior cingulate cortex
    INS | INSULAR-LOBE | Insula: state of the body
    PAG | PAG | Periaqueductal gray: freezing or flight`, edges: `
    BLA +> CEA | Glutamate | Partly through inhibitory cells between them
    CEA -| PAG | GABA | Releases a reaction by inhibiting inhibitors
    OFC +> BLA | Glutamate | Safety: reaches inhibitory cells
    ACC +> BLA | Glutamate | Attention and conflict
    INS +> BLA | Glutamate | What the body feels` }),
  S('SYS-REWARD', { zoom: true, title: 'Reward', say: 'Dopamine cells fire when something is better than expected and pause when it is worse. The striatum uses this signal to learn which actions pay off.', nodes: `
    VTA | VTA | Ventral tegmental area
    SN | SUBSTANTIA-NIGRA | Substantia nigra | 11,-22,-14
    NAC | NUCLEUS-ACCUMBENS | Nucleus accumbens
    STR | STRIATUM | Dorsal striatum | 20,8,12
    OFC | OFC-VMPFC | Orbitofrontal cortex: value
    HAB | EPITHALAMUS-HABENULA | Habenula: disappointment`, edges: `
    VTA m> NAC | Dopamine | Better or worse than expected?
    VTA m> OFC | Dopamine | Value of a choice
    SN m> STR | Dopamine | Habits and movement
    OFC +> NAC | Glutamate | What is it worth now?
    STR -| SN | GABA | Feedback
    NAC -| VTA | GABA | Feedback
    HAB -| VTA | GABA | Through a small inhibitory nucleus` }),
  S('SYS-MEMORY-CONSOLIDATION', { title: 'Forming memories', say: 'The hippocampus joins the parts of an event in a loop of synapses. During rest and sleep it replays them, and the cortex slowly takes the memory over.', nodes: `
    EC | ENTORHINAL-CORTEX | Entorhinal cortex: entrance and exit
    DG | DENTATE-GYRUS | Dentate gyrus: keeps events apart
    CA3 | HIPPOCAMPUS-CA3 | CA3: completes a pattern
    CA1 | HIPPOCAMPUS-CA1 | CA1: compares
    SUB | HIPPOCAMPAL-FORMATION | Subiculum: output | 23,-27,-17
    MB | MAMMILLARY-BODIES | Mammillary bodies
    PCC | PCC | Posterior cingulate cortex`, edges: `
    EC +> DG | Glutamate | Perforant path
    DG +> CA3 | Glutamate | Mossy fibres
    CA3 +> CA1 | Glutamate | Schaffer collaterals
    CA1 +> SUB | Glutamate | Output
    SUB +> EC | Glutamate | Back to the cortex
    SUB +> MB | Glutamate | Through the fornix
    SUB +> PCC | Glutamate | Long-term storage in the cortex` }),
  S('SYS-LANGUAGE', { title: 'Language', view: 'left', say: 'In most people the left half leads. An upper stream links sounds to speaking, a lower stream links sounds to meaning. Many more areas help.', nodes: `
    STG | SUPERIOR-TEMPORAL-GYRUS | Superior temporal gyrus: speech sounds
    IFG | IFG-BROCA | Inferior frontal gyrus (Broca)
    ANG | ANGULAR-SUPRAMARGINAL | Inferior parietal lobule
    FUS | FUSIFORM-GYRUS | Fusiform gyrus: written words | -38,-52,-18
    ARC | ARCUATE-FASCICULUS | Arcuate fasciculus
    UNC | UNCINATE-FASCICULUS | Uncinate fasciculus | -30,12,-14`, edges: `
    STG ~~ ARC | | Upper stream: from sound to speech
    ARC ~~ IFG | | Fibre bundle to the frontal lobe
    STG ~~ UNC | | Lower stream: from sound to meaning
    UNC ~~ IFG | | Fibre bundle at the front of the temporal lobe
    STG ~~ ANG | | Keeps sounds in mind, links them to meaning
    FUS ~~ STG | | Reading: from letters to sounds` }),
  S('SYS-EXECUTIVE-CONTROL', { title: 'Control and attention', say: 'Frontal and parietal areas hold the goal and direct attention. Loops through the basal ganglia and thalamus update it or stop an action.', nodes: `
    PFC | DLPFC | Dorsolateral prefrontal cortex | 42,34,28
    FEF | FEF-IPS | Frontal eye fields and parietal cortex | 30,-6,50
    ACC | ACC | Anterior cingulate cortex
    MD | THALAMUS-MD | Thalamus, mediodorsal nucleus
    CAU | CAUDATE-NUCLEUS | Caudate nucleus
    STN | STN | Subthalamic nucleus`, edges: `
    PFC +> FEF | Glutamate | Where to look
    PFC +> CAU | Glutamate | Goal
    CAU m> MD | GABA | Two inhibitions in a row release the thalamus
    MD +> PFC | Glutamate | Keeps the goal active
    ACC +> PFC | Glutamate | Reports conflict and errors
    ACC +> STN | Glutamate | Wait: stops a hasty action` }),
  S('SYS-DEFAULT-MODE', { title: 'The mind at rest', say: 'These areas are active together when we remember, plan or think about others. They become quieter when a task needs full attention to the outside.', nodes: `
    PCC | PCC | Posterior cingulate cortex and precuneus
    MPF | OFC-VMPFC | Medial prefrontal cortex | 6,52,4
    ANG | ANGULAR-SUPRAMARGINAL | Angular gyrus | 46,-62,34
    HIP | HIPPOCAMPAL-FORMATION | Hippocampal formation
    CIN | CINGULUM-BUNDLE | Cingulum bundle`, edges: `
    PCC ~~ CIN | | Fibre bundle
    CIN ~~ MPF | | Fibre bundle to the front
    PCC ~~ ANG | | Active together
    PCC ~~ HIP | | Memories
    MPF ~~ HIP | | Active together` }),
  S('SYS-NEUROENDOCRINE', { title: 'Hormones and stress', zoom: true, say: 'The hypothalamus controls the pituitary gland, which sends hormones into the blood. Under stress this leads to cortisol, and cortisol slows its own production.', nodes: `
    HYP | HYPOTHALAMUS | Hypothalamus | 5,-9,-11
    PVN | PVN-HYPO | Paraventricular nucleus
    SCN | SCN | Suprachiasmatic nucleus: the clock | 2,5,-12
    PIT | PITUITARY-GLAND | Pituitary gland
    V3 | THIRD-VENTRICLE | Third ventricle`, edges: `
    SCN m> PVN | | Daily rhythm of cortisol
    PVN m> PIT | CRH, vasopressin, oxytocin | Stress and water balance
    HYP m> PIT | Releasing hormones, dopamine | Growth, thyroid and sex hormones
    PIT -| PVN | Cortisol | From the adrenal glands, through the blood
    HYP ~~ V3 | | Forms the wall of the ventricle` }),
];

export const COGNITION = [
  S('COG-ATTENTION', { title: 'Attention', say: 'Frontal and parietal areas aim attention at a goal. A second network reacts to surprises. The visual cortex then answers more strongly at the chosen place.', nodes: `
    FEF | FEF-IPS | Frontal eye fields: aim | 30,-4,50
    IPS | PARIETAL-LOBE | Parietal cortex: map of what matters | 28,-58,50
    TPJ | ANGULAR-SUPRAMARGINAL | Temporoparietal junction: surprise | 54,-46,22
    PUL | PULVINAR | Pulvinar: links visual areas
    V1 | CALCARINE-SULCUS | Visual cortex: stronger answer
    LC | LOCUS-COERULEUS | Locus coeruleus: alertness`, edges: `
    FEF ~~ IPS | | Aim together
    IPS ~~ V1 | | Strengthens one place
    TPJ ~~ FEF | | Interrupts
    PUL ~~ V1 | | Keeps areas in step
    LC ~~ TPJ | | Wakes the system` }),
  S('COG-WORKING-MEMORY', { title: 'Working memory', say: 'A few things stay in mind through activity in loops and through short-lived changes of synapses. Which part each region plays is still studied.', nodes: `
    PFC | DLPFC | Prefrontal cortex: goal and order | 42,34,28
    IPS | PARIETAL-LOBE | Parietal cortex: how many items | 30,-56,48
    FEF | FEF-IPS | Frontal eye fields: places | 30,-4,50
    MD | THALAMUS-MD | Thalamus, mediodorsal nucleus: keeps the loop going
    CAU | CAUDATE-NUCLEUS | Caudate nucleus: lets new things in
    VIS | FUSIFORM-GYRUS | Visual cortex: details`, edges: `
    PFC ~~ IPS | | Hold together
    PFC ~~ MD | | Loop
    PFC ~~ CAU | | Gate
    FEF ~~ IPS | | Places
    PFC ~~ VIS | | Refreshes the details` }),
  S('COG-MEMORY-ENC-RET', { title: 'Storing and recalling events', say: 'The hippocampus ties together what happened, where and when. Later, a small part of the event can bring back the rest from the cortex.', nodes: `
    HIP | HIPPOCAMPUS | Hippocampus: ties the parts together
    EC | ENTORHINAL-CORTEX | Entorhinal cortex: entrance | 22,-8,-30
    PHG | PARAHIPPOCAMPAL-GYRUS | Parahippocampal gyrus: places | 26,-38,-14
    PFC | IFG-BROCA | Prefrontal cortex: selects and checks | 46,26,18
    PCC | PCC | Posterior cingulate cortex: the scene
    ANG | ANGULAR-SUPRAMARGINAL | Angular gyrus: details | 46,-58,36`, edges: `
    EC ~~ HIP | | In and out
    PHG ~~ HIP | | Where
    PFC ~~ HIP | | Search
    HIP ~~ PCC | | Recall
    PCC ~~ ANG | | The scene comes back` }),
  S('COG-MEMORY-LT', { title: 'Kinds of long-term memory', say: 'Facts and events need the hippocampus and the cortex. Skills and habits need the striatum and the cerebellum. That is why one kind can be lost while the other stays.', nodes: `
    HIP | HIPPOCAMPUS | Hippocampus: events
    TMP | TEMPORAL-LOBE | Temporal cortex: facts and words | 54,-8,-22
    STR | STRIATUM | Striatum: habits
    CB | CEREBELLUM | Cerebellum: skills and reflexes
    AMY | AMYGDALA | Amygdala: fear and strong feelings
    M1 | PRECENTRAL-GYRUS | Motor cortex: practised movements | 36,-18,56`, edges: `
    HIP ~~ TMP | | From events to facts
    STR ~~ M1 | | Habits
    CB ~~ M1 | | Skills
    AMY ~~ HIP | | Feelings make events stick` }),
  S('COG-LEARNING', { title: 'Learning', say: 'The brain learns in several ways at once: from joint activity, from errors and from rewards. Different regions lean on different rules.', nodes: `
    HIP | HIPPOCAMPUS | Hippocampus: joint activity, one event is enough
    CB | CEREBELLAR-CORTEX | Cerebellum: errors
    STR | STRIATUM | Striatum: rewards
    VTA | VTA | Ventral tegmental area: better than expected?
    ACT | PRECENTRAL-GYRUS | Cortex: slow statistics | 36,-18,56`, edges: `
    VTA ~~ STR | | Dopamine teaches
    STR ~~ ACT | | Which action pays off
    CB ~~ ACT | | Corrects movements
    HIP ~~ ACT | | Replay in sleep` }),
  S('COG-DECISION', { title: 'Deciding', say: 'Evidence and value are added up over time until one choice wins. Several areas show this slow rise at once.', nodes: `
    IPS | PARIETAL-LOBE | Parietal cortex: evidence rises | 28,-58,50
    FEF | FEF-IPS | Frontal eye fields: evidence rises | 30,-4,50
    PFC | DLPFC | Prefrontal cortex: rules | 42,34,28
    OFC | OFC-VMPFC | Orbitofrontal cortex: value
    STR | STRIATUM | Striatum: go
    STN | STN | Subthalamic nucleus: wait`, edges: `
    IPS ~~ FEF | | Same evidence
    PFC ~~ FEF | | Rule
    OFC ~~ STR | | What is it worth?
    PFC ~~ STR | | Choice
    STN ~~ STR | | More time for hard choices` }),
  S('COG-CONTROL', { title: 'Self-control', say: 'When two reactions compete, frontal areas notice the conflict, hold the rule and stop the wrong one.', nodes: `
    ACC | ACC | Anterior cingulate cortex: notices conflict
    PFC | DLPFC | Prefrontal cortex: holds the rule | 42,34,28
    IFG | IFG-BROCA | Right inferior frontal gyrus: stop | 48,20,14
    SMA | SUPERIOR-FRONTAL-GYRUS | Upper medial frontal cortex: prepares | 8,12,60
    STN | STN | Subthalamic nucleus: brake
    IPS | PARIETAL-LOBE | Parietal cortex: attention | 30,-56,48`, edges: `
    ACC ~~ PFC | | More control, please
    IFG ~~ STN | | Quick stop
    SMA ~~ STN | | Quick stop
    PFC ~~ IPS | | Rule and attention` }),
  S('COG-LANGUAGE', { title: 'Understanding and speaking', view: 'left', say: 'Language is spread over a large part of the left half, and the right half helps, for example with melody.', nodes: `
    STG | SUPERIOR-TEMPORAL-GYRUS | Superior temporal gyrus: sounds
    MTG | TEMPORAL-LOBE | Middle temporal cortex: words and meaning | -58,-34,-6
    ANG | ANGULAR-SUPRAMARGINAL | Inferior parietal lobule: from sound to speech
    IFG | IFG-BROCA | Inferior frontal gyrus: grammar and planning
    FUS | FUSIFORM-GYRUS | Fusiform gyrus: written words | -40,-54,-18
    M1 | PRECENTRAL-GYRUS | Motor cortex: lips and tongue | -52,-6,34`, edges: `
    STG ~~ MTG | | What does it mean?
    STG ~~ ANG | | Repeat it
    ANG ~~ IFG | | Upper stream
    MTG ~~ IFG | | Lower stream
    IFG ~~ M1 | | Speak
    FUS ~~ MTG | | Read` }),
  S('COG-EMOTION-REG', { title: 'Handling emotions', say: 'We can look at a situation in a new way. Prefrontal areas then change how strongly the amygdala and the insula answer.', nodes: `
    PFC | DLPFC | Lateral prefrontal cortex: finds another view | 42,34,28
    VMP | OFC-VMPFC | Ventromedial prefrontal cortex: value and safety
    ACC | ACC | Anterior cingulate cortex: checks the feeling
    AMY | AMYGDALA | Amygdala: how much it matters
    INS | INSULAR-LOBE | Insula: what the body feels`, edges: `
    PFC ~~ VMP | | New meaning
    VMP ~~ AMY | | Safe or not
    ACC ~~ PFC | | Need for control
    INS ~~ AMY | | Heartbeat and breath` }),
  S('COG-PERCEPTION', { title: 'Perceiving', say: 'Signals from the senses climb from simple to complex areas. Expectations flow back down and fill the gaps.', nodes: `
    TH | LGN | Thalamus: input
    V1 | CALCARINE-SULCUS | Primary visual cortex: edges
    MT | VISUAL-MT-V5 | Area MT: movement
    FUS | FUSIFORM-GYRUS | Fusiform gyrus: things and faces
    IPS | PARIETAL-LOBE | Parietal cortex: place | 28,-58,50
    PFC | DLPFC | Prefrontal cortex: expectation | 42,34,28`, edges: `
    TH ~~ V1 | | Input and feedback
    V1 ~~ MT | | Movement
    V1 ~~ FUS | | Shape
    MT ~~ IPS | | Where
    PFC ~~ FUS | | What do I expect?` }),
  S('COG-CONSCIOUSNESS', { title: 'Theories of consciousness', say: 'Theories disagree. Some stress the front, others a zone at the back or the feedback inside the visual cortex. The picture shows places they talk about, not a proven seat of consciousness.', nodes: `
    PFC | DLPFC | Prefrontal cortex: shares information (workspace theory) | 42,34,28
    IPS | PARIETAL-LOBE | Parietal cortex: shares information (workspace theory) | 30,-56,48
    HOT | PCC | Back of the cortex: most integrated (integrated information theory) | 10,-62,30
    V1 | CALCARINE-SULCUS | Visual cortex: feedback loops (recurrent theory)
    TH | THALAMUS | Thalamus: keeps the cortex awake and linked`, edges: `
    PFC ~~ IPS | | Workspace
    TH ~~ PFC | | Loop
    TH ~~ HOT | | Loop
    V1 ~~ HOT | | Feedback` }),
];
