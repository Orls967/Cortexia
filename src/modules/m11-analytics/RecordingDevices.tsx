import { lazy, Suspense, useState } from 'react';
import { ProvenanceBadge } from '../../components/ui/ProvenanceBadge';

const ModelViewer = lazy(() => import('../../components/media/three/ModelViewer').then((m) => ({ default: m.ModelViewer })));
const DEVICES: { group: string; items: [id: string, name: string, what: string, size: string][] }[] = [
  { group: 'From outside the head', items: [
    ['eeg-10-20-cap-frame', 'EEG cap', 'Measures weak voltages on the scalp. It is fast, but it cannot tell exactly where they come from.', '19 electrodes at the standard 10–20 places.'],
    ['meg-opm-helmet', 'MEG helmet', 'Measures the tiny magnetic fields of many neurons that are active together. Bone does not blur them.', 'Small sensors sit directly on the head.'],
    ['fnirs-optode-array', 'fNIRS', 'Light passes through the outer cortex. Its color shows how much oxygen the blood carries.', 'Light source and detector are about 3 cm apart.'],
    ['mri-birdcage-headcoil', 'MRI head coil', 'Sends and receives the radio waves for the images. fMRI follows blood oxygen, not spikes.', '16 bars, inner diameter 28 cm.'] ] },
  { group: 'On or inside the brain', items: [
    ['ecog-subdural-grid', 'ECoG grid', 'Lies directly on the cortex, usually before epilepsy surgery.', '64 contacts, 1 cm apart.'],
    ['utah-electrode-array', 'Utah array', 'Records spikes from many places in one small patch of cortex.', '100 needles of 1.5 mm on 4 × 4 mm.'],
    ['neuropixels-probe', 'Neuropixels', 'Records hundreds of neurons along one thin line through several layers and areas.', '960 recording sites on a shank 10 mm long and 70 µm wide.'],
    ['tetrode-twisted-bundle', 'Tetrode', 'Four wires hear the same cell with different strength. That helps to tell neighbours apart.', 'Four wires of 25 µm each.'],
    ['dbs-quadripolar-lead', 'Deep brain stimulation lead', 'Stimulates deep nuclei, for example in Parkinson’s disease.', '1.27 mm thick, four contacts.'] ] },
  { group: 'Single cells and tissue', items: [
    ['patch-clamp-pipette', 'Patch-clamp pipette', 'Seals onto one cell and measures its voltage or the current through its membrane.', 'The opening is about 2 µm wide.'],
    ['mea-64-planar-dish', 'Electrode dish', 'Cells grow on electrodes. The dish records them for days or weeks.', '64 electrodes; in the model they are 8 times larger.'],
    ['two-photon-objective', 'Two-photon microscope', 'Shows single active cells that carry a fluorescent dye, down to about half a millimetre.', 'Only the tiny focus glows.'] ] },
  { group: 'Stimulate and position', items: [
    ['optogenetics-fiber-cannula', 'Optical fibre', 'Light switches cells on or off that were made sensitive to it.', 'Fibre of 0.2 mm.'],
    ['tms-figure8-coil', 'TMS coil', 'A short magnetic pulse makes a current in the cortex below the middle of the coil.', 'Two windings of about 9 cm.'],
    ['tdcs-sponge-electrodes', 'tDCS', 'A weak steady current slightly shifts how easily neurons fire.', 'Sponges of about 5 × 7 cm, 1 to 2 mA.'],
    ['stereotaxic-frame-atlas', 'Stereotaxic frame', 'Holds the head still, so that an electrode reaches a place given by coordinates.', 'For small animals.'] ] },
];
const ALL = DEVICES.flatMap((g) => g.items);

export function RecordingDevices() {
  const [id, setId] = useState(ALL[0]![0]), [open, setOpen] = useState(false);
  const [, name, what, size] = ALL.find((d) => d[0] === id)!;
  return (
    <section className="cx-card cx-atlas" aria-labelledby="devices-title">
      <div className="cx-card-title"><h2 id="devices-title">Where do such data come from?</h2><ProvenanceBadge status="PROCEDURAL_3D" /></div>
      <label className="cx-chooser">Device
        <select className="cx-select" value={id} onChange={(e) => setId(e.target.value)}>{DEVICES.map((g) => <optgroup key={g.group} label={g.group}>{g.items.map(([k, n]) => <option key={k} value={k}>{n}</option>)}</optgroup>)}</select>
      </label>
      <p>{what} {size}</p>
      {open
        ? <Suspense fallback={<div className="cx-banner" role="status">Loading 3D viewer…</div>}><ModelViewer path={`models/neurotech/tech-${id}.glb`} title={name} height={380} note="Drawn for teaching with typical sizes. Not a construction plan and not for medical use." /></Suspense>
        : <button type="button" className="cx-btn" onClick={() => setOpen(true)}>Show in 3D</button>}
    </section>
  );
}
