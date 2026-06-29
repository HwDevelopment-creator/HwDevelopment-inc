import {
  Activity,
  BarChart3,
  CheckCircle2,
  Cpu,
  Gauge,
  HardDrive,
  Lock,
  MonitorCog,
  Play,
  Radar,
  ShieldCheck,
  Sparkles,
  TerminalSquare,
  Wrench,
  Zap,
} from 'lucide-react';

const features = [
  {
    icon: Gauge,
    title: 'Dashboard PC',
    text: 'Una panoramica chiara di sistema, memoria, disco, prestazioni e stato generale del computer.',
  },
  {
    icon: Activity,
    title: 'Sensori hardware',
    text: 'CPU, GPU, RAM, storage, temperature, carichi e dati disponibili in una vista ordinata.',
  },
  {
    icon: TerminalSquare,
    title: 'Processi',
    text: 'Analisi dei processi attivi con un approccio sicuro, senza azioni aggressive alla cieca.',
  },
  {
    icon: MonitorCog,
    title: 'Servizi Windows',
    text: 'Controllo dei servizi con attenzione a stabilità, descrizioni e conseguenze delle modifiche.',
  },
  {
    icon: HardDrive,
    title: 'Pulizia sicura',
    text: 'File temporanei, cache e spazio inutilizzato con logica trasparente e conferme prima dell’azione.',
  },
  {
    icon: BarChart3,
    title: 'Report sistema',
    text: 'Report leggibili sullo stato del PC, utili sia a utenti normali sia a tecnici.',
  },
];

const roadmap = [
  ['Beta 0.1', 'Dashboard, sensori hardware, processi e panoramica sistema.'],
  ['Beta 0.2', 'Pulizia sicura, controllo avvio Windows e report migliorati.'],
  ['Beta 0.3', 'Modalità tecnico, log azioni, backup/ripristino e controlli avanzati.'],
  ['Futuro', 'Aggiornamenti, community, report condivisibili e strumenti professionali.'],
];

function App() {
  return (
    <main>
      <header className="nav">
        <a className="brand" href="#top" aria-label="HWPower home">
          <img src="/hwpower-logo.png" alt="HWPower logo" />
          <span>HWPower</span>
        </a>
        <nav>
          <a href="#funzioni">Funzioni</a>
          <a href="#sicurezza">Sicurezza</a>
          <a href="#roadmap">Roadmap</a>
          <a className="navCta" href="#beta">Beta</a>
        </nav>
      </header>

      <section id="top" className="hero section">
        <div className="heroGlow" />
        <div className="heroText">
          <div className="badge"><Sparkles size={16} /> Software Windows in sviluppo</div>
          <h1>Il centro di controllo moderno per il tuo PC Windows.</h1>
          <p>
            HWPower riunisce analisi hardware, sensori, processi, report e ottimizzazione sicura in una dashboard chiara, pensata per utenti normali, gamer e tecnici.
          </p>
          <div className="actions">
            <a className="primary" href="#beta"><Play size={18} /> Beta in arrivo</a>
            <a className="secondary" href="#funzioni">Scopri le funzioni</a>
          </div>
          <div className="trustRow">
            <span><CheckCircle2 size={16} /> Safe-first</span>
            <span><CheckCircle2 size={16} /> Nessun boost falso</span>
            <span><CheckCircle2 size={16} /> Controllo reale</span>
          </div>
        </div>
        <div className="appMockup" aria-label="Mockup dashboard HWPower">
          <div className="mockTop">
            <span className="dot" />
            <span>HWPower Diagnostica</span>
            <strong>DEMO-PC</strong>
          </div>
          <div className="mockBody">
            <aside>
              <span className="active">Dashboard</span>
              <span>Sensori</span>
              <span>Processi</span>
              <span>Servizi</span>
              <span>Report</span>
            </aside>
            <div className="mockMain">
              <div className="scoreCard">
                <div className="score">92</div>
                <div><b>Stato PC stabile</b><p>Analisi completata. Nessuna modifica applicata.</p></div>
              </div>
              <div className="gridCards">
                <div><Cpu size={20}/><b>CPU</b><span>18% carico</span></div>
                <div><Zap size={20}/><b>GPU</b><span>42 °C</span></div>
                <div><Radar size={20}/><b>RAM</b><span>11 / 32 GB</span></div>
                <div><HardDrive size={20}/><b>SSD</b><span>720 GB liberi</span></div>
              </div>
              <div className="tableMock">
                <p><span>Processi monitorati</span><strong>24</strong></p>
                <p><span>Avvio Windows</span><strong>6 voci</strong></p>
                <p><span>Report sistema</span><strong>Pronto</strong></p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section problems">
        <div className="sectionHead">
          <span className="eyebrow">Perché esiste</span>
          <h2>Windows mostra poco. HWPower ti fa vedere di più.</h2>
          <p>Processi nascosti, servizi inutili, avvio lento, spazio occupato e sensori sparsi: HWPower nasce per dare ordine e controllo, senza modifiche pericolose.</p>
        </div>
        <div className="problemGrid">
          {['PC lento e difficile da capire', 'Troppi processi e servizi', 'Sensori hardware poco chiari', 'Pulizia spesso aggressiva'].map((item) => (
            <article key={item}><Wrench size={20}/><h3>{item}</h3></article>
          ))}
        </div>
      </section>

      <section id="funzioni" className="section">
        <div className="sectionHead">
          <span className="eyebrow">Funzioni</span>
          <h2>Tutto il controllo in un’unica app.</h2>
          <p>Una base solida per monitorare, analizzare e intervenire sul PC con un approccio trasparente.</p>
        </div>
        <div className="featureGrid">
          {features.map(({ icon: Icon, title, text }) => (
            <article className="feature" key={title}>
              <Icon size={24} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="sicurezza" className="section safety">
        <div>
          <span className="eyebrow">Filosofia</span>
          <h2>Ottimizzare non significa distruggere Windows.</h2>
          <p>
            HWPower è progettato per spiegare cosa fa, perché lo fa e quando conviene usarlo. Nessuna modifica cieca, nessun tweak casuale, nessun kill aggressivo dei processi di sistema.
          </p>
        </div>
        <div className="safetyList">
          {['Niente pulizia registro aggressiva', 'Niente driver updater casuali', 'Niente promesse false', 'Azioni importanti spiegate e confermate'].map((item) => (
            <span key={item}><ShieldCheck size={18} /> {item}</span>
          ))}
        </div>
      </section>

      <section className="section audiences">
        <article><h3>Per utenti normali</h3><p>Capisci perché il PC è lento, libera spazio e controlla lo stato del computer senza dover essere un tecnico.</p></article>
        <article><h3>Per tecnici</h3><p>Analizza processi, servizi, sensori, hardware e report in modo ordinato, con dati utili e leggibili.</p></article>
        <article><h3>Per gamer</h3><p>Controlla carico CPU/GPU, memoria, processi in background e stato del sistema prima di giocare.</p></article>
      </section>

      <section id="roadmap" className="section roadmap">
        <div className="sectionHead">
          <span className="eyebrow">Roadmap</span>
          <h2>Costruito per Windows. Pensato per evolvere.</h2>
        </div>
        <div className="timeline">
          {roadmap.map(([phase, text], index) => (
            <article key={phase}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{phase}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="beta" className="section beta">
        <div>
          <span className="eyebrow">Beta</span>
          <h2>HWPower è in sviluppo.</h2>
          <p>La beta sarà disponibile quando le funzioni principali saranno stabili, sicure e testate. Per ora il sito serve come base ufficiale del progetto.</p>
        </div>
        <form onSubmit={(event) => event.preventDefault()}>
          <input placeholder="Nome" />
          <input placeholder="Email" type="email" />
          <select defaultValue="">
            <option value="" disabled>Tipo utente</option>
            <option>Utente normale</option>
            <option>Tecnico</option>
            <option>Gamer</option>
          </select>
          <button type="submit"><Lock size={16}/> Lista beta coming soon</button>
        </form>
      </section>

      <footer>
        <img src="/hwpower-logo.png" alt="HWPower" />
        <p>© HWPower. Software Windows in sviluppo.</p>
      </footer>
    </main>
  );
}

export default App;
