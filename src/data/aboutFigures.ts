// Written by scripts/assets/gen-docs.mjs. Do not edit by hand.
export type FigureList = 'design' | 'decisions' | 'requirements' | 'risks' | 'schemas' | 'blueprints';
export const ABOUT_FIGURES: Record<FigureList, readonly (readonly [path: string, title: string])[]> = {
 "design": [
  [
   "docs-media/arch-5-environments-12-modules.svg",
   "6 environments and 12 modules"
  ],
  [
   "docs-media/arch-5-tier-digital-twin.svg",
   "Digital Twin: from one cell to the whole brain"
  ],
  [
   "docs-media/arch-9-biological-scales-poster.svg",
   "Nine scales in space and time"
  ],
  [
   "docs-media/arch-exploratory-spine.svg",
   "From structure to behaviour"
  ],
  [
   "docs-media/arch-uces-3-tier-pipeline.svg",
   "Explanations in three steps"
  ],
  [
   "docs-media/arch-webworker-simulation-engine.svg",
   "Where the calculation happens"
  ],
  [
   "docs-media/architecture-ext/arch-analytics-5workspace-pipeline.svg",
   "Signal analysis: five work areas"
  ],
  [
   "docs-media/architecture-ext/arch-cicd-6job-pipeline.svg",
   "From a change to the live site"
  ],
  [
   "docs-media/architecture-ext/arch-ghpages-dual-defense-spa.svg",
   "Every address opens the right page"
  ],
  [
   "docs-media/architecture-ext/arch-multiscale-navigation-fsm.svg",
   "Moving between the scales"
  ],
  [
   "docs-media/architecture-ext/arch-registry-build-pipeline.svg",
   "From a source to a page"
  ],
  [
   "docs-media/architecture-ext/arch-webgl-lod-bvh-pipeline.svg",
   "How the 3D studios draw"
  ],
  [
   "docs-media/architecture-ext/arch-worker-zerocopy-protocol.svg",
   "How a result travels"
  ]
 ],
 "decisions": [
  [
   "docs-media/adrs/adr-001.svg",
   "ADR-001: Dual-Pillar Identity"
  ],
  [
   "docs-media/adrs/adr-002.svg",
   "ADR-002: Universal Contextual Explanation System"
  ],
  [
   "docs-media/adrs/adr-003.svg",
   "ADR-003: Nine-Scale Taxonomy (L1–L9)"
  ],
  [
   "docs-media/adrs/adr-004.svg",
   "ADR-004: Five Work Environments Over 12 Modules"
  ],
  [
   "docs-media/adrs/adr-005.svg",
   "ADR-005: JSON Schema Draft 2020-12 + Zod Runtime Contracts"
  ],
  [
   "docs-media/adrs/adr-006.svg",
   "ADR-006: Web Worker Offloading & Optional Rust/WASM Gate"
  ],
  [
   "docs-media/adrs/adr-007.svg",
   "ADR-007: Multi-Solver Policy"
  ],
  [
   "docs-media/adrs/adr-008.svg",
   "ADR-008: Three.js / R3F 4-Studio 3D Architecture"
  ],
  [
   "docs-media/adrs/adr-009.svg",
   "ADR-009: Typed Knowledge Graph Backbone"
  ],
  [
   "docs-media/adrs/adr-010.svg",
   "ADR-010: Educational Digital Twin Boundaries"
  ],
  [
   "docs-media/adrs/adr-011.svg",
   "ADR-011: GitHub Pages Hash/SPA Fallback Strategy"
  ],
  [
   "docs-media/adrs/adr-012.svg",
   "ADR-012: Scientific Provenance & Licensing Enforcement"
  ],
  [
   "docs-media/adrs/adr-013.svg",
   "ADR-013: Browser-Safe Numerical Envelopes"
  ],
  [
   "docs-media/adrs/adr-014.svg",
   "ADR-014: Zero-Fabrication Content Target Policy"
  ]
 ],
 "requirements": [
  [
   "docs-media/requirements/req-uces-001.svg",
   "REQ-UCES-001: Three-tier explanation system"
  ],
  [
   "docs-media/requirements/req-uces-002.svg",
   "REQ-UCES-002: Concise Hover Tooltip"
  ],
  [
   "docs-media/requirements/req-uces-003.svg",
   "REQ-UCES-003: 12-Section Click/Selection Inspector synchronized"
  ],
  [
   "docs-media/requirements/req-uces-004.svg",
   "REQ-UCES-004: Dedicated Scientific Detail Pages"
  ],
  [
   "docs-media/requirements/req-uces-005.svg",
   "REQ-UCES-005: Zero generic filler fallback; explicit incomplete-explanation diagnostic state"
  ],
  [
   "docs-media/requirements/req-uces-006.svg",
   "REQ-UCES-006: Automated UCES completeness and cross-reference coverage audit tooling"
  ],
  [
   "docs-media/requirements/req-mod-001.svg",
   "REQ-MOD-001: Nine biological scales"
  ],
  [
   "docs-media/requirements/req-mod-002.svg",
   "REQ-MOD-002: Module 01 CORTEXIA Observatory global overview, scale wheel & discovery index"
  ],
  [
   "docs-media/requirements/req-mod-003.svg",
   "REQ-MOD-003: Module 02 Neuroanatomy Atlas"
  ],
  [
   "docs-media/requirements/req-mod-004.svg",
   "REQ-MOD-004: Module 03 Cellular Neuroscience"
  ],
  [
   "docs-media/requirements/req-mod-005.svg",
   "REQ-MOD-005: Module 04 Molecular & Neurochemical Systems"
  ],
  [
   "docs-media/requirements/req-mod-006.svg",
   "REQ-MOD-006: Module 05 Synaptic Architecture & Plasticity"
  ],
  [
   "docs-media/requirements/req-mod-007.svg",
   "REQ-MOD-007: Module 06 Neural Circuits & Connectomics"
  ],
  [
   "docs-media/requirements/req-mod-008.svg",
   "REQ-MOD-008: Module 07 Neurophysiology & Neural Dynamics"
  ],
  [
   "docs-media/requirements/req-mod-009.svg",
   "REQ-MOD-009: Module 08 Computational Neuroscience Lab"
  ],
  [
   "docs-media/requirements/req-mod-010.svg",
   "REQ-MOD-010: Module 09 Systems Neuroscience"
  ],
  [
   "docs-media/requirements/req-mod-011.svg",
   "REQ-MOD-011: Module 10 Cognitive Neuroscience & consciousness theories"
  ],
  [
   "docs-media/requirements/req-mod-012.svg",
   "REQ-MOD-012: Module 11 Neural Data & Signal Analytics"
  ],
  [
   "docs-media/requirements/req-mod-013.svg",
   "REQ-MOD-013: Module 12 Scientific Knowledge Library & typed Knowledge Graph"
  ],
  [
   "docs-media/requirements/req-mod-014.svg",
   "REQ-MOD-014: Twelve specialized neuroscience research domains"
  ],
  [
   "docs-media/requirements/req-comp-001.svg",
   "REQ-COMP-001: Complete mathematical & numerical rigor"
  ],
  [
   "docs-media/requirements/req-comp-002.svg",
   "REQ-COMP-002: Off-main-thread Web Worker execution"
  ],
  [
   "docs-media/requirements/req-comp-003.svg",
   "REQ-COMP-003: Browser compute envelopes and numerical divergence protection"
  ],
  [
   "docs-media/requirements/req-twin-001.svg",
   "REQ-TWIN-001: 5-Tier Educational Digital Twin"
  ],
  [
   "docs-media/requirements/req-vis-001.svg",
   "REQ-VIS-001: Four 3D Visualization Studios"
  ],
  [
   "docs-media/requirements/req-exp-001.svg",
   "REQ-EXP-001: Experiment Framework"
  ],
  [
   "docs-media/requirements/req-data-001.svg",
   "REQ-DATA-001: Dataset provenance, license attribution, local-only privacy & 22 JSON Schemas"
  ],
  [
   "docs-media/requirements/req-qa-001.svg",
   "REQ-QA-001: Omniverse-inspired dark scientific design system, 5 environments, WCAG 2.1 AA & GitHub Pages SPA"
  ]
 ],
 "risks": [
  [
   "docs-media/risks/risk-likelihood-impact-matrix.svg",
   "Likelihood and impact of the known risks"
  ],
  [
   "docs-media/risks/risk-008.svg",
   "Cross-Document / Schema Drift"
  ],
  [
   "docs-media/risks/risk-007.svg",
   "GitHub Pages Deep-Link HTTP 404"
  ],
  [
   "docs-media/risks/risk-006.svg",
   "Scientific Overclaim / Clinical Misuse"
  ],
  [
   "docs-media/risks/risk-005.svg",
   "Dataset Size & Licensing Violations"
  ],
  [
   "docs-media/risks/risk-004.svg",
   "Opaque Visuals Without Explanation"
  ],
  [
   "docs-media/risks/risk-003.svg",
   "3D GPU Memory Exhaustion"
  ],
  [
   "docs-media/risks/risk-002.svg",
   "Browser Freeze on Large SNNs"
  ],
  [
   "docs-media/risks/risk-001.svg",
   "Numerical Stability"
  ]
 ],
 "schemas": [
  [
   "docs-media/schemas/schema-analysis-method.svg",
   "Scientific Analysis Method"
  ],
  [
   "docs-media/schemas/schema-anatomical-entity.svg",
   "Anatomical Entity"
  ],
  [
   "docs-media/schemas/schema-functional-system.svg",
   "Functional Brain System"
  ],
  [
   "docs-media/schemas/schema-asset-3d.svg",
   "Asset3DSpecification"
  ],
  [
   "docs-media/schemas/schema-cellular-entity.svg",
   "Cellular Entity"
  ],
  [
   "docs-media/schemas/schema-dataset-metadata.svg",
   "Dataset Signal Sidecar Metadata"
  ],
  [
   "docs-media/schemas/schema-dataset.svg",
   "Dataset Catalog Entry"
  ],
  [
   "docs-media/schemas/schema-experiment-config.svg",
   "Experiment Configuration"
  ],
  [
   "docs-media/schemas/schema-experiment-result.svg",
   "Experiment Result Manifest"
  ],
  [
   "docs-media/schemas/schema-simulation-input.svg",
   "Simulation Input Payload"
  ],
  [
   "docs-media/schemas/schema-simulation-output.svg",
   "Simulation Output Payload"
  ],
  [
   "docs-media/schemas/schema-scientific-explanation.svg",
   "Scientific Entity Documentation"
  ],
  [
   "docs-media/schemas/schema-kg-edge.svg",
   "Knowledge Graph Edge"
  ],
  [
   "docs-media/schemas/schema-kg-node.svg",
   "Knowledge Graph Node"
  ],
  [
   "docs-media/schemas/schema-physiological-mechanism.svg",
   "Physiological Mechanism"
  ],
  [
   "docs-media/schemas/schema-mathematical-equation.svg",
   "Mathematical Equation"
  ],
  [
   "docs-media/schemas/schema-model-parameter.svg",
   "Model Parameter Definition"
  ],
  [
   "docs-media/schemas/schema-scientific-model.svg",
   "Scientific Model Definition"
  ],
  [
   "docs-media/schemas/schema-molecular-entity.svg",
   "Molecular Entity"
  ],
  [
   "docs-media/schemas/schema-neural-pathway.svg",
   "Neural Pathway Or Circuit"
  ],
  [
   "docs-media/schemas/schema-scientific-reference.svg",
   "Scientific Reference"
  ],
  [
   "docs-media/schemas/schema-ui-entity-mapping.svg",
   "UIEntity Explanation Mapping"
  ],
  [
   "docs-media/schemas/schema-traceability.svg",
   "Requirements Traceability Entry"
  ],
  [
   "docs-media/schemas/schema-validation-case.svg",
   "Model Validation Case"
  ]
 ],
 "blueprints": [
  [
   "diagrams/uces-blueprints/uces-3d-brain-structures.svg",
   "3D brain structures"
  ],
  [
   "diagrams/uces-blueprints/uces-anatomical-subregions.svg",
   "Anatomical subregions"
  ],
  [
   "diagrams/uces-blueprints/uces-neuron-components.svg",
   "Neuron components"
  ],
  [
   "diagrams/uces-blueprints/uces-glial-cells.svg",
   "Glial cells"
  ],
  [
   "diagrams/uces-blueprints/uces-synaptic-components.svg",
   "Synaptic components"
  ],
  [
   "diagrams/uces-blueprints/uces-molecular-entities.svg",
   "Molecular entities"
  ],
  [
   "diagrams/uces-blueprints/uces-neurotransmitters.svg",
   "Neurotransmitters"
  ],
  [
   "diagrams/uces-blueprints/uces-neural-pathways.svg",
   "Neural pathways"
  ],
  [
   "diagrams/uces-blueprints/uces-network-nodes.svg",
   "Network nodes"
  ],
  [
   "diagrams/uces-blueprints/uces-network-edges.svg",
   "Network edges"
  ],
  [
   "diagrams/uces-blueprints/uces-simulator-variables.svg",
   "Simulator variables"
  ],
  [
   "diagrams/uces-blueprints/uces-simulator-parameters.svg",
   "Simulator parameters"
  ],
  [
   "diagrams/uces-blueprints/uces-scientific-equations.svg",
   "Scientific equations"
  ],
  [
   "diagrams/uces-blueprints/uces-chart-series.svg",
   "Chart series"
  ],
  [
   "diagrams/uces-blueprints/uces-analysis-metrics.svg",
   "Analysis metrics"
  ],
  [
   "diagrams/uces-blueprints/uces-dataset-fields.svg",
   "Dataset fields"
  ],
  [
   "diagrams/uces-blueprints/uces-scientific-concepts.svg",
   "Scientific concepts"
  ]
 ]
};
export const ABOUT_COUNTS = {"entries":793,"articles":616,"models":28,"methods":26,"sources":82};
