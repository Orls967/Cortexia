import { lazy, Suspense, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AssetImage } from '../../components/media/AssetImage';
import { DownloadLinks } from '../../components/media/AssetViewer';
import { VisualLibrary } from '../../components/media/VisualLibrary';
import { ViewTabs } from '../../components/ui/ViewTabs';
import { assetUrl } from '../../data/assets';
import { ABOUT_COUNTS } from '../../data/aboutFigures';
import { ChecksPanel } from './ChecksPanel';
import { FigureChooser } from './FigureChooser';

const LottiePlayer = lazy(() => import('../../components/media/LottiePlayer'));
const VIEWS = [['overview', 'Overview'], ['design', 'How it works'], ['checks', 'Checks'], ['files', 'Files']] as const;
const SITE = 'https://orls967.github.io/Cortexia/';
const CITE = `CORTEXIA Contributors. (2026). CORTEXIA: Computational Neuroscience & Brain Systems Platform (Version 1.0.0) [Computer software]. ${SITE}`;
const DEMOS = [['studio-a-slicing', 'Cutting through the brain'], ['studio-b-saltatory', 'A signal along an axon'], ['studio-c-synapse', 'Steps at a synapse'], ['studio-d-connectome', 'The network of brain regions'], ['lab-hodgkin-huxley', 'A run in the Lab'], ['digital-twin', 'The Digital Twin']] as const;
const SHARE = [['cortexia-home', 'Start page', ''], ['studio-a-anatomy', 'Brain in 3D', 'explore/anatomy'], ['studio-b-cellular', 'Cells in 3D', 'explore/cellular'], ['studio-c-synaptic', 'Synapse in 3D', 'explore/synapses'], ['lab-hodgkin-huxley', 'Hodgkin–Huxley model', 'lab/MODEL-001'], ['digital-twin-exp040', 'Digital Twin', 'lab/digital-twin/EXP-040'], ['analytics-signals', 'Signal analysis', 'analytics/signals']] as const;

function CopyButton({ text, label }: { text: string; label: string }) {
  const [state, setState] = useState('');
  return <button type="button" className="cx-btn cx-btn-sm" onClick={() => { navigator.clipboard.writeText(text).then(() => setState('Copied'), () => setState('Copying is blocked by the browser')); }}>{state || label}</button>;
}

function Overview() {
  const [demo, setDemo] = useState<string>(DEMOS[0][0]), [code, setCode] = useState<string>(SHARE[0][0]), share = SHARE.find(([f]) => f === code)!;
  return (
    <>
      <section className="cx-card" aria-label="In short">
        <h2>In short</h2>
        <p>CORTEXIA is free and runs in the browser. You need no account, and your files stay on your computer.</p>
        <dl className="cx-about-numbers">
          {([[ABOUT_COUNTS.models, 'models', '/lab'], [ABOUT_COUNTS.methods, 'analysis methods', '/analytics/signals'], [ABOUT_COUNTS.articles, 'explained entries', '/knowledge'], [ABOUT_COUNTS.sources, 'publications', '/knowledge/references']] as const).map(([n, l, to]) => <div key={l}><dt><Link to={to}>{l}</Link></dt><dd className="tabular">{n}</dd></div>)}
        </dl>
        <h2>What it is not</h2>
        <ul>
          <li>It is not for diagnosis, treatment or medical decisions.</li>
          <li>The 3D shapes are simplified for teaching. They are not scans of a person.</li>
          <li>Example recordings are synthetic unless their entry names a data source.</li>
        </ul>
      </section>
      <section className="cx-card" aria-label="Short videos">
        <h2>Short videos</h2>
        <div className="cx-library-groups" role="group" aria-label="Choose a video">{DEMOS.map(([f, l]) => <button key={f} type="button" aria-pressed={f === demo} className={`cx-btn cx-btn-sm${f === demo ? ' cx-btn-primary' : ''}`} onClick={() => setDemo(f)}>{l}</button>)}</div>
        <video key={demo} className="cx-about-video" controls muted loop playsInline preload="metadata" aria-label={DEMOS.find(([f]) => f === demo)![1]} src={`${import.meta.env.BASE_URL}assets/docs-media/demo-${demo}.webm`} />
      </section>
      <div className="cx-about-pair">
        <section className="cx-card" aria-label="Cite">
          <h2>Cite CORTEXIA</h2>
          <p>{CITE}</p>
          <div className="cx-downloads"><CopyButton text={CITE} label="Copy" /><a className="cx-btn cx-btn-sm" href={assetUrl('i18n-and-ux/CITATION.cff')} download>Download CFF</a></div>
          <p className="cx-note">Cite the original publication of a model as well. The <Link to="/knowledge/references">list of sources</Link> has every DOI.</p>
          <p className="cx-note">All {ABOUT_COUNTS.sources} sources as a text file:</p>
          <div className="cx-downloads">{([['apa7', 'APA'], ['ieee', 'IEEE'], ['nature', 'Nature']] as const).map(([f, l]) => <a key={f} className="cx-btn cx-btn-sm" href={assetUrl(`i18n-and-ux/cortexia-${f}-citations.txt`)} download>{l}</a>)}</div>
        </section>
        <section className="cx-card" aria-label="Share">
          <h2>Share a page</h2>
          <label className="cx-chooser">Page <select className="cx-select" value={code} onChange={(e) => setCode(e.target.value)}>{SHARE.map(([f, l]) => <option key={f} value={f}>{l}</option>)}</select></label>
          <AssetImage path={`qr/qr-${code}.svg`} alt={`QR code for ${SITE}${share[2]}`} className="cx-about-qr" />
          <div className="cx-downloads"><CopyButton text={`${SITE}${share[2]}`} label="Copy the link" /><a className="cx-btn cx-btn-sm" href={assetUrl(`qr/qr-${code}.svg`)} download>Download the code</a></div>
        </section>
      </div>
      <section className="cx-card" aria-label="Cheat sheets">
        <h2>Cheat sheets</h2>
        <div className="cx-about-list">
          <div><span>The 28 models of the Lab</span><DownloadLinks files={['docs-media/cheatsheet-28-models-matrix.pdf', 'docs-media/cheatsheet-28-models-matrix.svg']} /></div>
          <div><span>Channels, receptors and transmitters</span><DownloadLinks files={['docs-media/cheatsheet-ion-channels-neurotransmitters.pdf', 'docs-media/cheatsheet-ion-channels-neurotransmitters.svg']} /></div>
          <div><span>Keyboard shortcuts</span><DownloadLinks files={['docs-media/cheatsheet-keyboard-shortcuts-uces.svg']} /></div>
        </div>
      </section>
    </>
  );
}

const Design = () => (
  <>
    <FigureChooser title="Structure of the app" list="design" />
    <FigureChooser title="Decisions" list="decisions" intro="Why the app is built this way." />
    <FigureChooser title="How things are explained" list="blueprints" intro="What you see when you point at, select or open each kind of entry." />
    <FigureChooser title="Data formats" list="schemas" intro="Fields of every record. The build stops if a record does not fit." />
  </>
);

export function AboutPage() {
  const { section } = useParams(), navigate = useNavigate(), view = VIEWS.find(([v]) => v === section)?.[0] ?? 'overview';
  return (
    <div className="cx-learn cx-about">
      <header className="cx-about-head">
        <Suspense fallback={null}><LottiePlayer path="brand/cortexia-logo-pulse.json" label="CORTEXIA logo" size={72} /></Suspense>
        <div><h1>About CORTEXIA</h1><p>Explore the brain and model its dynamics.</p></div>
      </header>
      <ViewTabs label="About sections" tabs={VIEWS} value={view} onChange={(v) => void navigate(v === 'overview' ? '/about' : `/about/${v}`)} />
      {view === 'overview' && <Overview />}
      {view === 'design' && <Design />}
      {view === 'checks' && <ChecksPanel />}
      {view === 'files' && <p>Logos, icons, templates and diagrams. Use them in teaching and talks about CORTEXIA.</p>}
      {view === 'files' && <VisualLibrary page="about" title="Files" defaultOpen />}
    </div>
  );
}
