import { createFileRoute } from "@tanstack/react-router";
const logoUrl = "/logo.png"; // Assicurati che public/logo.png esista
import {
  Activity, Cpu, HardDrive, Gauge, Play, Wrench, FileText, ShieldCheck,
  Users, Gamepad2, Wrench as WrenchIcon, Zap, Network, Trash2, Settings,
  CheckCircle2, AlertTriangle, Lock, RefreshCw, Globe, FileBarChart2,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "HWPower — Il centro di controllo moderno per il tuo PC Windows" },
      { name: "description", content: "HWPower: software Windows per monitorare hardware, processi, servizi, avvio, pulizia sicura e report. Dark, premium, professionale." },
      { property: "og:title", content: "HWPower — Centro di controllo PC Windows" },
      { property: "og:description", content: "Monitora hardware, processi, servizi, avvio e pulizia sicura. Niente tweak ciechi, solo azioni spiegate." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen">
      <Nav />
      <Hero />
      <Mockup />
      <Features />
      <Security />
      <Audience />
      <Roadmap />
      <BetaCTA />
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/50 backdrop-blur-xl bg-background/70">
      <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2">
          <img src={logoUrl} alt="HWPower" className="h-8 w-auto" />
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          <a href="#funzioni" className="hover:text-foreground transition">Funzioni</a>
          <a href="#sicurezza" className="hover:text-foreground transition">Sicurezza</a>
          <a href="#per-chi" className="hover:text-foreground transition">Per chi è</a>
          <a href="#roadmap" className="hover:text-foreground transition">Roadmap</a>
        </nav>
        <a href="#beta" className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground glow-blue hover:brightness-110 transition">
          Beta in arrivo
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-60 pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-6 pt-20 pb-24 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-surface/60 px-3 py-1 text-xs text-muted-foreground mb-8">
          <span className="size-2 rounded-full bg-primary animate-pulse" />
          Software Windows · Versione beta 0.9 in arrivo
        </div>
        <img src={logoUrl} alt="HWPower" className="mx-auto h-24 md:h-32 w-auto mb-8 drop-shadow-[0_0_40px_oklch(0.65_0.22_255/0.45)]" />
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
          <span className="text-glow">HWPower</span>
        </h1>
        <p className="mt-6 text-lg md:text-2xl text-muted-foreground max-w-3xl mx-auto">
          Il centro di controllo moderno per il tuo PC Windows.
        </p>
        <p className="mt-4 text-sm md:text-base text-muted-foreground/80 max-w-2xl mx-auto">
          Monitora hardware, processi, servizi, avvio e pulizia sicura — in un'unica suite professionale, senza tweak ciechi e con log di ogni azione.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a href="#beta" className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground glow-blue hover:brightness-110 transition">
            <Zap className="size-4" /> Richiedi accesso beta
          </a>
          <a href="#funzioni" className="inline-flex items-center gap-2 rounded-md border border-border bg-surface/50 px-6 py-3 text-sm font-medium hover:bg-surface transition">
            Scopri le funzioni
          </a>
        </div>
      </div>
    </section>
  );
}

function Mockup() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-24">
      <div className="surface-card rounded-2xl overflow-hidden glow-blue">
        {/* Title bar */}
        <div className="flex items-center justify-between bg-surface-elevated/80 border-b border-border px-4 py-2">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <img src={logoUrl} alt="" className="h-4 w-auto" />
            HWPower Diagnostica Pro
          </div>
          <div className="flex gap-2">
            <div className="size-3 rounded-full bg-muted" />
            <div className="size-3 rounded-full bg-muted" />
            <div className="size-3 rounded-full bg-destructive/70" />
          </div>
        </div>

        <div className="grid grid-cols-12 min-h-[600px]">
          {/* Sidebar */}
          <aside className="hidden md:flex col-span-2 flex-col border-r border-border bg-background/40 py-4">
            <div className="px-4 mb-6">
              <img src={logoUrl} alt="HWPower" className="h-8 w-auto" />
              <div className="text-[10px] text-muted-foreground mt-1">Diagnostica Pro</div>
            </div>
            {[
              { i: Activity, l: "Riepilogo" },
              { i: Gauge, l: "Sensori" },
              { i: Cpu, l: "Processi" },
              { i: Play, l: "Avvio" },
              { i: Settings, l: "Servizi" },
              { i: WrenchIcon, l: "Tools" },
              { i: Zap, l: "Energia" },
              { i: Network, l: "Rete" },
              { i: Trash2, l: "Debloat" },
              { i: HardDrive, l: "Driver" },
              { i: Wrench, l: "Manutenzione" },
              { i: FileBarChart2, l: "Diagnostica", active: true },
              { i: FileText, l: "Log" },
            ].map(({ i: Icon, l, active }) => (
              <div key={l} className={`flex items-center gap-2 px-4 py-2 text-xs ${active ? "text-primary border-l-2 border-primary bg-primary/10" : "text-muted-foreground"}`}>
                <Icon className="size-3.5" />
                {l}
              </div>
            ))}
          </aside>

          {/* Main */}
          <div className="col-span-12 md:col-span-10 p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold flex items-center gap-2">
                  HWPower Diagnostica Pro
                  <span className="rounded bg-primary/20 text-primary text-[10px] px-2 py-0.5 font-mono">DEMO</span>
                </h3>
                <p className="text-xs text-muted-foreground mt-1">Lingua: Italiano · Dati di esempio, nessuna informazione personale</p>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <div className="rounded border border-border bg-surface px-3 py-1.5 font-mono">DEMO-PC / utente</div>
                <div className="rounded border border-border bg-surface px-3 py-1.5 font-mono">00:12:43</div>
                <div className="rounded bg-primary px-3 py-1.5 text-primary-foreground font-medium">Aggiorna</div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <SpecCard label="CPU" title="AMD Ryzen 7 7800X3D" sub="8 core · 16 thread · 5050 MHz max" />
              <SpecCard label="GPU" title="NVIDIA GeForce RTX 4070" sub="VRAM 12,0 GB · driver 555.85" />
              <SpecCard label="MOBO / BIOS" title="MSI MAG B650 TOMAHAWK" sub="BIOS 1.A0 · 2025-03-14" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="surface-card rounded-lg p-4">
                <div className="text-xs text-muted-foreground mb-2">Top processi RAM</div>
                <div className="font-mono text-[11px] space-y-1 text-primary/90">
                  {[
                    ["chrome", "812,4 MB", "PID 4221"],
                    ["code", "604,1 MB", "PID 9087"],
                    ["explorer", "402,7 MB", "PID 1120"],
                    ["Discord", "318,9 MB", "PID 6633"],
                    ["steam", "264,3 MB", "PID 7755"],
                    ["spotify", "201,5 MB", "PID 3398"],
                    ["MsMpEng", "188,2 MB", "PID 3104"],
                    ["SearchApp", "152,8 MB", "PID 4480"],
                  ].map(([n, m, p]) => (
                    <div key={p} className="grid grid-cols-3">
                      <span>{n}</span><span className="text-right">{m}</span><span className="text-right">{p}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="surface-card rounded-lg p-4">
                <div className="text-xs text-muted-foreground mb-2">Storage</div>
                <div className="font-mono text-[11px] text-primary/90">
                  Samsung 990 Pro NVMe · 2 TB · NVMe · Fixed
                </div>
                <div className="mt-4 text-xs text-muted-foreground mb-2">Report hardware</div>
                <div className="flex flex-wrap gap-2 text-[11px]">
                  {["Aggiorna", "Esporta report", "Reliability Monitor", "Event Viewer", "Resource Monitor"].map((b) => (
                    <span key={b} className="rounded border border-border bg-surface px-2 py-1">{b}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="surface-card rounded-lg p-4 font-mono text-[11px] text-muted-foreground leading-relaxed">
              <div className="text-primary mb-2"># HWPower Diagnostica Pro · Report (demo)</div>
              Data scansione: 2026-06-28 14:02:11<br />
              Modalità: sola lettura. Nessuna modifica applicata.<br /><br />
              <span className="text-foreground">## Sistema</span><br />
              - Macchina: DEMO-PC<br />
              - Sistema operativo: Windows 11 Pro 24H2 build 26100.1234<br />
              - RAM in uso: 12,4 GB / 32,0 GB<br />
              - Disco sistema: 1240 GB liberi / 2000 GB totali<br />
              - Uptime: 4h 17m<br /><br />
              <span className="text-foreground">## Hardware</span><br />
              - CPU: AMD Ryzen 7 7800X3D · 8 core, 16 thread, 5050 MHz<br />
              - GPU: NVIDIA GeForce RTX 4070 · 12 GB VRAM, driver 555.85<br />
              - Scheda madre: MSI MAG B650 TOMAHAWK · Rev 1.0<br />
              - BIOS: American Megatrends · 1.A0 · 2025-03-14<br /><br />
              <span className="text-foreground">## Pulizia (anteprima, nulla è stato cancellato)</span><br />
              - File stimati: 4.812 · Spazio stimato: 2.140 MB
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-border bg-surface-elevated/80 px-4 py-2 text-[11px] text-muted-foreground">
          <span className="flex items-center gap-2"><span className="size-2 rounded-full bg-emerald-400" /> Sezione: Diagnostica · Sola lettura</span>
          <span>Demo · nessuna informazione reale</span>
        </div>
      </div>
    </section>
  );
}

function SpecCard({ label, title, sub }: { label: string; title: string; sub: string }) {
  return (
    <div className="surface-card rounded-lg p-4">
      <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="mt-1 font-semibold text-foreground">{title}</div>
      <div className="text-xs text-muted-foreground mt-1">{sub}</div>
    </div>
  );
}

function Features() {
  const items = [
    { icon: Activity, title: "Dashboard", desc: "Panoramica istantanea di CPU, GPU, RAM, storage e stato di sistema." },
    { icon: Gauge, title: "Sensori", desc: "Temperature, voltaggi e frequenze in tempo reale con storico." },
    { icon: Cpu, title: "Processi", desc: "Top processi per RAM/CPU con PID, percorso e azioni sicure." },
    { icon: Settings, title: "Servizi", desc: "Elenco completo Windows con stato, descrizione e modifica controllata." },
    { icon: Trash2, title: "Pulizia sicura", desc: "Anteprima dei file, nessuna cancellazione cieca, ripristino possibile." },
    { icon: Play, title: "Avvio", desc: "Gestione elementi all'avvio con impatto stimato e conferma per ciascuno." },
    { icon: FileText, title: "Report", desc: "Esportazione completa in Markdown / TXT per assistenza e archivio." },
    { icon: Network, title: "Rete", desc: "Interfacce, DNS, latenza e diagnostica connettività integrata." },
    { icon: HardDrive, title: "Driver", desc: "Inventario driver, versioni e link alle pagine ufficiali del produttore." },
  ];
  return (
    <section id="funzioni" className="mx-auto max-w-7xl px-6 py-24">
      <SectionHead eyebrow="Funzioni principali" title="Tutto quello che ti serve, in un unico software." />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="surface-card rounded-xl p-6 hover:border-primary/50 transition group">
            <div className="size-10 rounded-lg bg-primary/15 text-primary flex items-center justify-center mb-4 group-hover:bg-primary/25 transition">
              <Icon className="size-5" />
            </div>
            <h3 className="font-semibold text-lg">{title}</h3>
            <p className="text-sm text-muted-foreground mt-2">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Security() {
  const points = [
    { icon: ShieldCheck, t: "Niente modifiche cieche", d: "Ogni azione è descritta prima di essere eseguita. Tu decidi." },
    { icon: AlertTriangle, t: "Niente tweak aggressivi", d: "Zero registry hack misteriosi. Solo modifiche documentate da Microsoft." },
    { icon: FileText, t: "Azioni spiegate e loggate", d: "Ogni operazione produce un log dettagliato esportabile." },
    { icon: Lock, t: "Sola lettura per default", d: "La diagnostica non tocca nulla. Le modifiche richiedono conferma esplicita." },
    { icon: RefreshCw, t: "Ripristinabile", d: "Punti di ripristino automatici prima delle modifiche di sistema." },
    { icon: CheckCircle2, t: "Codice trasparente", d: "Comportamento prevedibile, niente promesse di magia o boost falsi." },
  ];
  return (
    <section id="sicurezza" className="mx-auto max-w-7xl px-6 py-24">
      <SectionHead eyebrow="Sicurezza" title="Un software serio, non un booster scam." />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {points.map(({ icon: Icon, t, d }) => (
          <div key={t} className="surface-card rounded-xl p-6">
            <Icon className="size-5 text-primary mb-3" />
            <h3 className="font-semibold">{t}</h3>
            <p className="text-sm text-muted-foreground mt-1">{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Audience() {
  const groups = [
    { icon: Users, t: "Utenti normali", d: "Capisci finalmente cosa rallenta il PC, con un'interfaccia chiara in italiano." },
    { icon: WrenchIcon, t: "Tecnici", d: "Report esportabili, log dettagliati e dati hardware completi per ogni intervento." },
    { icon: Gamepad2, t: "Gamer", d: "Sensori live, gestione avvio e profili di alimentazione per spremere ogni FPS." },
  ];
  return (
    <section id="per-chi" className="mx-auto max-w-7xl px-6 py-24">
      <SectionHead eyebrow="Per chi è" title="Costruito per chi usa Windows sul serio." />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {groups.map(({ icon: Icon, t, d }) => (
          <div key={t} className="surface-card rounded-xl p-8 text-center">
            <div className="size-14 rounded-xl bg-primary/15 text-primary mx-auto flex items-center justify-center mb-4">
              <Icon className="size-7" />
            </div>
            <h3 className="font-semibold text-lg">{t}</h3>
            <p className="text-sm text-muted-foreground mt-2">{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Roadmap() {
  const steps = [
    { ver: "0.7", title: "Alpha interna", desc: "Diagnostica, sensori e report. Test su 5 configurazioni.", done: true },
    { ver: "0.9", title: "Beta privata", desc: "Pulizia sicura, gestione avvio, servizi. Inviti su richiesta.", done: false, active: true },
    { ver: "1.0", title: "Release pubblica", desc: "Manutenzione, debloat, driver center e installer firmato.", done: false },
    { ver: "1.x", title: "Espansione", desc: "Profili energia, monitor di rete avanzato, modulo gamer.", done: false },
  ];
  return (
    <section id="roadmap" className="mx-auto max-w-7xl px-6 py-24">
      <SectionHead eyebrow="Roadmap" title="Dove stiamo andando." />
      <div className="relative">
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border" />
        <div className="space-y-6">
          {steps.map((s, i) => (
            <div key={s.ver} className={`relative grid md:grid-cols-2 gap-4 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
              <div className={`surface-card rounded-xl p-5 ml-10 md:ml-0 ${s.active ? "border-primary/60 glow-blue" : ""}`}>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-primary">v{s.ver}</span>
                  {s.done && <span className="text-[10px] rounded bg-emerald-500/20 text-emerald-300 px-2 py-0.5">Completato</span>}
                  {s.active && <span className="text-[10px] rounded bg-primary/20 text-primary px-2 py-0.5">In corso</span>}
                </div>
                <h3 className="font-semibold mt-1">{s.title}</h3>
                <p className="text-sm text-muted-foreground mt-1">{s.desc}</p>
              </div>
              <div className="hidden md:block" />
              <div className={`absolute top-5 left-4 md:left-1/2 -translate-x-1/2 size-3 rounded-full ${s.active ? "bg-primary glow-blue" : s.done ? "bg-emerald-400" : "bg-muted"}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BetaCTA() {
  return (
    <section id="beta" className="mx-auto max-w-5xl px-6 py-24">
      <div className="surface-card rounded-2xl p-10 md:p-14 text-center glow-blue relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
        <div className="relative">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/15 text-primary px-3 py-1 text-xs font-medium mb-6">
            <Zap className="size-3.5" /> Beta in arrivo
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
            Entra nella <span className="text-glow">beta privata</span> di HWPower.
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Posti limitati. Solo Windows 10/11. Riceverai installer firmato, accesso al changelog e canale diretto con gli sviluppatori.
          </p>
          <form className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              required
              placeholder="la-tua@email.it"
              className="flex-1 rounded-md border border-border bg-surface px-4 py-3 text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <button type="submit" className="rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:brightness-110 transition">
              Richiedi invito
            </button>
          </form>
          <p className="text-[11px] text-muted-foreground/70 mt-3">Nessuno spam. Solo email relative alla beta.</p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border mt-12">
      <div className="mx-auto max-w-7xl px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-3">
          <img src={logoUrl} alt="HWPower" className="h-7 w-auto" />
          <span>© {new Date().getFullYear()} HWPower. Tutti i diritti riservati.</span>
        </div>
        <div className="flex items-center gap-6">
          <a href="#funzioni" className="hover:text-foreground transition">Funzioni</a>
          <a href="#sicurezza" className="hover:text-foreground transition">Sicurezza</a>
          <a href="#roadmap" className="hover:text-foreground transition">Roadmap</a>
          <span className="inline-flex items-center gap-1"><Globe className="size-3.5" /> Italiano</span>
        </div>
      </div>
    </footer>
  );
}

function SectionHead({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="text-center mb-12">
      <div className="text-xs uppercase tracking-[0.2em] text-primary mb-3">{eyebrow}</div>
      <h2 className="text-3xl md:text-5xl font-bold tracking-tight">{title}</h2>
    </div>
  );
}
