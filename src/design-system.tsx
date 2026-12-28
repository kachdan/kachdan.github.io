import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import { ArrowLeft, ExternalLink, LayoutDashboard } from "lucide-react";
import { DarkModeToggle, Shell, useDarkMode } from "./App";
import { Eyebrow } from "./components/primitives";
import { TryIt } from "./components/TryIt";
import "./index.css";
// The live examples on this page are the real FlumeKit components, not pictures of them.
import "./flumekit/tokens.css";
import "./flumekit/fonts.css";
import "./flumekit/fk-scope.css";
import { Button, Checkbox, Meter, NavItem, SegmentedControl, Switch, TextField } from "./flumekit";

const img = (n: string) => `/design-system/${n}.webp`;

function NewTab() {
  return (
    <>
      <ExternalLink width={14} height={14} strokeWidth={2} aria-hidden="true" className="shrink-0" />
      <span className="sr-only">(opens in a new tab)</span>
    </>
  );
}

function Shot({ src, alt, w, h, lazy = true }: { src: string; alt: string; w: number; h: number; lazy?: boolean }) {
  return (
    <img
      src={src}
      alt={alt}
      width={w}
      height={h}
      loading={lazy ? "lazy" : "eager"}
      className="block h-auto w-full rounded-[8px] border border-hairline shadow-[0_2px_8px_rgba(0,0,0,0.06),0_12px_32px_rgba(0,0,0,0.08)]"
    />
  );
}

/** The FlumeKit wordmark, light or dark to match the page. */
function Wordmark({ className = "" }: { className?: string }) {
  return (
    <>
      <img src={img("flumekit-logo").replace(".webp", ".svg")} alt="FlumeKit" width={440} height={92} className={`${className} block dark:hidden`} />
      <img src={img("flumekit-logo-dark").replace(".webp", ".svg")} alt="FlumeKit" width={440} height={92} className={`${className} hidden dark:block`} />
    </>
  );
}

/** Logo panel: the wordmark and app icon on paper and on ink, whatever mode the page is in. */
function BrandPanel() {
  const icon = img("flumekit-icon").replace(".webp", ".svg");
  return (
    <div className="grid grid-cols-1 overflow-hidden rounded-[8px] border border-hairline sm:grid-cols-2" role="group" aria-label="The FlumeKit logo and app icon, on light and on dark">
      <div className="flex items-center justify-center gap-6 bg-[#f4f1ea] px-6 py-12">
        <img src={img("flumekit-logo").replace(".webp", ".svg")} alt="FlumeKit logo on light" width={440} height={92} className="h-auto w-[min(70%,260px)]" />
        <img src={icon} alt="FlumeKit app icon" width={56} height={56} className="h-[56px] w-[56px]" />
      </div>
      <div className="flex items-center justify-center gap-6 bg-[#0b1226] px-6 py-12">
        <img src={img("flumekit-logo-dark").replace(".webp", ".svg")} alt="FlumeKit logo on dark" width={440} height={92} className="h-auto w-[min(70%,260px)]" />
        <img src={icon} alt="" width={56} height={56} className="h-[56px] w-[56px]" />
      </div>
    </div>
  );
}

/** A live FlumeKit panel, shown in light and dark side by side, whatever mode the page is in. */
function LivePanels({ label, children }: { label: string; children: (mode: "light" | "dark") => React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 overflow-hidden rounded-[8px] border border-hairline md:grid-cols-2" role="group" aria-label={label}>
      {(["light", "dark"] as const).map((m) => (
        <div key={m} data-theme={m} className="fk-scope">
          <p className="fk-scope__mode">{m === "light" ? "Light" : "Dark"}</p>
          {children(m)}
        </div>
      ))}
    </div>
  );
}

function ControlsExample({ mode }: { mode: string }) {
  const [range, setRange] = useState("1d");
  return (
    <div className="fk-demo">
      <TextField label="Company name" defaultValue="Halden Freight" id={`company-${mode}`} />
      <TextField label="Security contact" type="email" defaultValue="soc@haldenfreight.example" hint="Gets every Critical alert, day or night." id={`contact-${mode}`} />
      <Checkbox label="Critical" defaultChecked id={`critical-${mode}`} />
      <Switch label="Close traffic from known scanners" description="Saves about 40 alerts a day." defaultChecked id={`quiet-${mode}`} />
      <SegmentedControl label="Time range" value={range} onChange={setRange} options={[
        { value: "1h", label: "1h", ariaLabel: "Last hour" }, { value: "1d", label: "1D", ariaLabel: "Last 24 hours" },
        { value: "1w", label: "1W", ariaLabel: "Last 7 days" }, { value: "1m", label: "1M", ariaLabel: "Last 30 days" }]} />
      <div className="fk-demo__buttons">
        <Button variant="danger" size="sm">Isolate device</Button>
        <Button variant="secondary" size="sm">Cancel</Button>
        <Button size="sm">Save changes</Button>
      </div>
    </div>
  );
}

function LightExample() {
  return (
    <div className="fk-lights">
      <div className="fk-lights__tile"><Button size="sm">Save changes</Button></div>
      <div className="fk-lights__tile"><Meter value={98} label="Risk" /></div>
      <div className="fk-lights__tile"><span className="fk-urgent" aria-hidden="true" /></div>
      <div className="fk-lights__tile"><div className="fk-ai"><span>Suggestion</span>Outpost’s read</div></div>
      <div className="fk-lights__tile fk-lights__tile--nav"><NavItem href="#light" current icon={<LayoutDashboard />} onClick={(e) => e.preventDefault()}>Overview</NavItem></div>
    </div>
  );
}

const lightRows: { name: string; means: string; chip: string }[] = [
  { name: "Lit from above", means: "Press this", chip: "linear-gradient(#6346e0,#4b2bc8)" },
  { name: "Flow gradient", means: "Something is moving or changing", chip: "linear-gradient(90deg,#167a3e,#b45309,#c62828)" },
  { name: "Soft red glow, one per screen", means: "This needs you now", chip: "#c62828" },
  { name: "Violet to blue edge", means: "AI suggested this", chip: "linear-gradient(90deg,#6346e0,#1c5fce)" },
  { name: "Soft violet wash", means: "You are looking at this", chip: "linear-gradient(90deg,rgba(75,43,200,.35),rgba(75,43,200,0))" },
];

function Section({ title, children, id }: { title: string; children: React.ReactNode; id?: string }) {
  return (
    <section id={id} className="grid grid-cols-1 gap-6 border-t border-rule-strong pt-12 lg:grid-cols-[280px_1fr] lg:gap-16">
      <h2 className="font-serif font-semibold text-[28px] leading-[1.2] text-heading lg:sticky lg:top-24 lg:self-start">{title}</h2>
      <div className="ds-prose flex max-w-[760px] flex-col gap-5 text-[16px] leading-[1.7] text-body">{children}</div>
    </section>
  );
}

const screens = [
  { n: "alerts", label: "Alerts", alt: "Outpost Alerts screen with a filter rail, bulk actions and a table of alerts" },
  { n: "incidents", label: "Incidents", alt: "Outpost Incidents board with cards in New, Investigating, Contained and Resolved" },
  { n: "devices", label: "Devices", alt: "Outpost Devices table with risk meters and status" },
  { n: "identities", label: "Identities", alt: "Outpost Identities screen with a person's sign in history" },
  { n: "reports", label: "Reports", alt: "Outpost Reports screen with a weekly summary and where alerts get stuck" },
  { n: "settings", label: "Settings", alt: "Outpost Settings with workspace fields and quiet rules" },
];

function DesignSystemPage() {
  const { isDark, toggle } = useDarkMode();
  const link = "inline-flex min-h-[44px] items-center gap-2 rounded-[4px] px-5 text-[15px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
  return (
    <div className="relative min-h-screen w-full">
      <div aria-hidden="true" className="page-texture" />
      <DarkModeToggle isDark={isDark} toggle={toggle} />
      <Shell>
        <header className="pt-24 pb-12 md:pt-32 md:pb-16">
          <a href="/" className="inline-flex min-h-[44px] items-center gap-2 text-[14px] text-caption transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
            <ArrowLeft width={16} height={16} strokeWidth={2} aria-hidden="true" />
            Back to the portfolio
          </a>
          <div className="mt-10 max-w-[900px]">
            <Wordmark className="mb-8 h-[36px] w-auto md:h-[44px]" />
            <Eyebrow>DESIGN SYSTEM</Eyebrow>
            <h1 className="mt-5 font-serif font-semibold text-heading text-[38px] leading-[1.12] sm:text-[46px] md:text-[56px]">
              A design system I built from scratch, in Figma and React.
            </h1>
            <p className="mt-6 max-w-[760px] text-[20px] leading-[1.55] text-heading">
              21 components with design tokens shared by design and code, each one tested for accessibility in light and dark mode.
            </p>
            <p className="mt-4 max-w-[760px] text-[16px] leading-[1.7] text-body">
              I led a design system for 6 years. This is the one I built after, from a blank page, in Figma and React at the same time, with every rule written down before the first component. Each component was added only once a real screen needed it.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              <a href="/flumekit/" target="_blank" rel="noopener" className={`${link} bg-accent text-white hover:bg-accent-pressed dark:text-dark-surface`}>Open the Storybook <NewTab /></a>
              <a href="/outpost/" target="_blank" rel="noopener" className={`${link} border border-rule bg-panel text-heading hover:border-accent`}>Click through Outpost <NewTab /></a>
            </div>
          </div>
        </header>

        <main className="flex flex-col gap-16 pb-24 md:gap-20 md:pb-32">
          <figure>
            <Shot src={img("overview")} w={1600} h={1000} lazy={false}
              alt="Outpost overview in dark mode: a chart of 1,912 events over 24 hours with this hour far above the usual level, an alerts table, and a detail panel with an AI suggestion" />
            <figcaption className="mt-4 text-[13px] leading-[1.5] text-caption">Outpost, a concept product built with FlumeKit. The company, people and data are made up.</figcaption>
          </figure>

          <Section title="How I think about design systems">
            <p>If you don’t know where you’re going, any road gets you somewhere, just not where you meant to go. So the rules come first, each with a reason, and the components follow them.</p>
            <ul className="flex list-disc flex-col gap-3 pl-5">
              <li><strong>Build what a real screen asks for.</strong> A component earns its place when a screen needs it, not because a variant is possible. A component library shouldn’t turn into that restaurant menu the size of a phone book, everything is on it and you still can’t decide what to order. After 6 years I know how fast a library fills up with things nobody uses.</li>
              <li><strong>Figma and code move together.</strong> Every component is designed and built in the same pass, from the same tokens, so neither side drifts.</li>
              <li><strong>Every component says why.</strong> Why it exists, when to use it, when not to. A teammate or an AI agent should be able to pick the right one without asking. Each component also has a spec written as data, so an agent builds from the spec instead of guessing from a picture.</li>
              <li><strong>Dark mode is not the light theme flipped.</strong> People do this work at night, in dark rooms. Each color is picked and checked on its own.</li>
              <li><strong>Accessibility is a rule, not a review.</strong> Contrast is checked on every pair, focus is never hidden, and color is never the only signal.</li>
              <li><strong>Anyone can ask for a component.</strong> The request goes in the same list as my notes from the screens, and it gets built when a real screen needs it, same rule as everything else.</li>
              <li><strong>A design system is a product, and it’s never done.</strong> It has people who use it, so every release gets a version number and a short note on what changed, nobody should get surprised by an update. FlumeKit is at 0.1.0.</li>
            </ul>
          </Section>

          <Section title="FlumeKit, the system">
            <BrandPanel />
            <p><strong className="text-heading">Why I built it.</strong> For 6 years my design system work lived behind a login, I could talk about it but never show it. FlumeKit is the one I can show, every token, component and rule out in the open. I built it the way I would want to start one on day one, rules first, Figma and code together, and with the pieces I never had time for before: specs that design and code both follow, a plugin that keeps them in sync, and guidance written for people and AI tools alike.</p>
            <p className="font-serif text-[24px] leading-[1.3] text-heading">Built to flow, quiet until it matters.</p>
            <p>A flume is a channel that carries water where it needs to go. FlumeKit’s rules are that channel, so every component ends up in the same place. I studied how the big public systems solve the small details, then set rules of my own.</p>
            <h3 className="mt-2 font-sans text-[18px] font-semibold text-heading">The 7 rules</h3>
            <ol className="flex list-decimal flex-col gap-2 pl-5">
              <li>Corners follow the role, not the size: 2 for marks, 6 for anything you press or type in, 12 for cards, 16 for dialogs.</li>
              <li>One line weight. 2px only means something changed: focus, selected or error.</li>
              <li>A 4px grid. Inside components only 4, 8, 12, 16 and 24.</li>
              <li>Three heights, 32, 40 and 48, shared by buttons and fields so they always line up.</li>
              <li>Focus is never hidden. Same ring, same gap, on every component.</li>
              <li>Flat until it floats, and light carries meaning.</li>
              <li>Voice: sentence case, buttons start with a verb, errors say what happened and how to fix it.</li>
            </ol>
            <p><strong className="text-heading">Light carries meaning.</strong> Most enterprise tools are fully flat, and that gets tiring to look at. FlumeKit allows light, but each kind has one job:</p>
            <LivePanels label="The 5 kinds of light, shown on live FlumeKit components">{() => <LightExample />}</LivePanels>
            <table className="w-full max-w-[560px] border-collapse overflow-hidden rounded-[4px] border border-hairline bg-panel text-[15px]">
              <thead><tr className="bg-muted-fill text-left text-[13px] text-caption"><th scope="col" className="px-4 py-3 font-medium">Light</th><th scope="col" className="px-4 py-3 font-medium">Means</th></tr></thead>
              <tbody>
                {lightRows.map((r) => (
                  <tr key={r.name} className="border-t border-hairline">
                    <td className="px-4 py-3"><span aria-hidden="true" className="mr-3 inline-block h-[10px] w-7 rounded-[5px] align-middle" style={{ background: r.chip }} />{r.name}</td>
                    <td className="px-4 py-3">{r.means}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>The delete button stays flat on purpose, so a destructive action never looks more inviting than the safe one.</p>
            <p><strong className="text-heading">Built in Figma and React together.</strong> Tokens live in one place and feed Figma variables and CSS. Every component has a Figma set, a React component, a Storybook page and an automatic accessibility check in light and dark.</p>
            <LivePanels label="Live FlumeKit controls in light and dark">{(m) => <ControlsExample mode={m} />}</LivePanels>
            <p><strong className="text-heading">Change it once, in Figma or in code.</strong> I built a small Figma plugin for FlumeKit called Token Sync. I change a color in Figma, press one button, and it opens a pull request with only the values that changed. It works the other way too, when a token changes in code it shows me what’s different and brings it back into Figma. It also checks every component against a spec file, so if the button has an icon in code and not in Figma, it tells me and can add it. Checks rebuild Storybook and Outpost before anything can merge, and once I merge, this page, the Storybook and Outpost update on their own. The code is public on GitHub, plugin included.</p>
            <div className="max-w-[420px]"><Shot src={img("token-sync")} alt="Token Sync open in Figma, showing 1 difference: color paper is #faf9f7 in Figma and #f4f1ea in code" w={840} h={492} /></div>
            <p><a href="https://github.com/kachdan/flumekit/tree/main/figma-plugin" target="_blank" rel="noopener" className="inline-flex min-h-[44px] items-center gap-2 font-medium text-accent underline underline-offset-4 hover:text-accent-pressed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">See the code on GitHub <NewTab /></a></p>
          </Section>

          <TryIt isDark={isDark} />

          <Section title="Outpost, a concept product">
            <p>Outpost is a concept security operations console I designed to put FlumeKit under real pressure. I picked the problem, the users and the constraints myself. Security made sense, it’s going to matter more every year.</p>
            <p><strong className="text-heading">Who it’s for.</strong> An analyst on the night shift at a mid size company. The company, the people and the data are made up.</p>
            <p><strong className="text-heading">The problem.</strong> Security tools shout all the time. Everything is red, every alert looks urgent, so people stop listening. The real job is finding the few things that need a person, fast.</p>
            <h3 className="mt-2 font-sans text-[18px] font-semibold text-heading">What I designed</h3>
            <ul className="flex list-disc flex-col gap-3 pl-5">
              <li><strong>The water level.</strong> The overview leads with one sentence, “5 times busier than usual this hour”. A line shows the usual level, and when something is wrong, that hour breaks the surface.</li>
              <li><strong>Quiet rows.</strong> Medium and low alerts go quiet in muted text. Only critical and high show at full strength.</li>
              <li><strong>Outpost’s read.</strong> The AI suggestion has its own look, says why it thinks what it thinks and how sure it is, and the person still makes the call.</li>
              <li><strong>Replay the attack.</strong> A scrubber to watch how an incident spread, step by step.</li>
              <li><strong>Quiet rules.</strong> In Settings, the team decides what Outpost handles on its own.</li>
            </ul>
            <p><strong className="text-heading">7 screens, all clickable:</strong> Overview, Alerts, Incidents, Devices, Identities, Reports and Settings, in dark mode first.</p>
            <p><strong className="text-heading">What I borrowed and what I made my own.</strong> I studied how the big security tools lay out their screens. They agree on a table with a detail panel beside it, actions pinned at the bottom, and severity that never relies on color alone. I kept those because they work. The water level, the quiet rows and the light that carries meaning are my own.</p>
          </Section>

          <div>
            <ul className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {screens.map((s) => (
                <li key={s.n}><figure><Shot src={img(s.n)} alt={s.alt} w={1080} h={675} /><figcaption className="mt-3 text-[13px] text-caption">{s.label}</figcaption></figure></li>
              ))}
            </ul>
            <figure className="mt-10">
              <Shot src={img("overview-light")} alt="Outpost overview in light mode" w={1080} h={675} />
              <figcaption className="mt-3 text-[13px] text-caption">Overview in light mode</figcaption>
            </figure>
          </div>

          <Section title="What the screens taught the system">
            <p>Real screens show which components hold up and which ones are missing, much better than designing them alone. Outpost started with 2 components, a button and a text field. Every screen after that asked for something new, a severity badge, a stat card, navigation, a table, a switch, and each one went back into FlumeKit only once a screen needed it.</p>
            <p>The notes from each pass go into 2 buckets: changes to components that exist, and new components a screen asked for. Existing ones get fixed first, new ones get built in order of how often they show up.</p>
            <p>What’s next: a second concept product, built by an AI tool using only the FlumeKit skill, to see how well the rules hold up without me in the room.</p>
          </Section>
        </main>
      </Shell>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <DesignSystemPage />
  </React.StrictMode>,
);
