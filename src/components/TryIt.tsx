import React, { useEffect, useRef, useState } from "react";
import use from "virtual:token-use";
import { Check, X } from "lucide-react";
import { Button, Checkbox } from "../flumekit";

/* "Try it yourself" on the design system page. Copy approved by Dan, Dec 28, 2026. */

const brands = [
  { id: "violet", label: "Violet", light: "#4b2bc8", dark: "#a99bf0", token: ["500", "300"] },
  { id: "blue", label: "Blue", light: "#1c5fce", dark: "#8db8f5", token: ["600", "300"] },
  { id: "green", label: "Green", light: "#167a3e", dark: "#72cf95", token: ["600", "300"] },
  { id: "orange", label: "Orange", light: "#b45309", dark: "#f5b062", token: ["600", "300"] },
];
const corners = [2, 6, 12];

/** The heading, the problem and what to do, the same for every demo. */
function DemoIntro({ id, title, problem, todo }: { id: string; title: string; problem: string; todo: string }) {
  return (
    <div className="max-w-[760px]">
      <h3 id={id} className="font-serif text-[24px] font-semibold leading-[1.25] text-heading">{title}</h3>
      <p className="mt-3 text-[16px] leading-[1.7] text-body"><strong className="text-heading">The problem.</strong> {problem}</p>
      <p className="mt-1 text-[16px] leading-[1.7] text-body">{todo}</p>
    </div>
  );
}

/** The real Outpost, held still and drawn to fit. A phone gets the phone layout. */
function OutpostView({ brand, corner, isDark }: { brand: string; corner: number; isDark: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [width, setWidth] = useState(0);
  const [near, setNear] = useState(false);
  const [ready, setReady] = useState(false);
  const [src] = useState(() => `${import.meta.env.BASE_URL}outpost/index.html?demo&theme=${isDark ? "dark" : "light"}`);

  useEffect(() => {
    const el = box.current!;
    const size = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
    // Outpost only loads once someone scrolls close to it.
    const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) setNear(true); }, { rootMargin: "600px" });
    size.observe(el); seen.observe(el);
    const hello = (e: MessageEvent) => { if (e.source === frame.current?.contentWindow && e.data?.type === "outpost-ready") setReady(true); };
    window.addEventListener("message", hello);
    return () => { size.disconnect(); seen.disconnect(); window.removeEventListener("message", hello); };
  }, []);

  useEffect(() => {
    if (ready) frame.current?.contentWindow?.postMessage({ type: "outpost-demo", brand, corner, theme: isDark ? "dark" : "light" }, "*");
  }, [ready, brand, corner, isDark]);

  const phone = width < 560;
  const inner = phone ? 390 : 1040;
  const scale = width ? width / inner : 1;
  const tall = phone ? 560 : 700;
  return (
    <div ref={box} inert aria-hidden="true" className="w-full overflow-hidden rounded-[8px] border border-hairline"
      style={{ height: tall * scale, background: isDark ? "#0b1226" : "#faf9f7" }}>
      {near && width > 0 && (
        <iframe ref={frame} src={src} title="Outpost" tabIndex={-1}
          style={{ width: inner, height: tall, border: 0, transform: `scale(${scale})`, transformOrigin: "0 0", pointerEvents: "none" }} />
      )}
    </div>
  );
}

const choice = "relative flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-[6px] border border-rule bg-panel px-3 text-[14px] font-medium text-heading transition-colors hover:border-accent has-[:checked]:border-heading has-[:checked]:shadow-[inset_0_0_0_1px_var(--color-heading)] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent";

function ChangeOneToken({ isDark }: { isDark: boolean }) {
  const [brand, setBrand] = useState("violet");
  const [corner, setCorner] = useState(6);
  const byColor = brand === "violet" ? [] : isDark ? use.dark : use.light;
  const changed = new Set([...byColor, ...(corner === 6 ? [] : use.corner)]).size;
  const now = brands.find((b) => b.id === brand)!;
  // "Put it back" goes away once it is pressed, so the keyboard returns to the first choice.
  const first = useRef<HTMLFieldSetElement>(null);
  return (
    <article aria-labelledby="demo-token" className="flex flex-col gap-6">
      <DemoIntro id="demo-token" title="Change one token"
        problem="The brand color changes, and someone has to hunt down every button by hand."
        todo="Pick a color or a corner and watch Outpost change." />
      {/* On a phone Outpost sits right under the choices, so the change happens in view. */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-10 lg:gap-y-5">
        <div className="flex flex-col gap-5">
          <fieldset ref={first}>
            <legend className="mb-2 text-[14px] font-semibold text-heading">Brand color</legend>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2">
              {brands.map((b) => (
                <label key={b.id} className={`${choice} justify-start`}>
                  <input type="radio" name="demo-brand" value={b.id} checked={brand === b.id} onChange={() => setBrand(b.id)} className="absolute inset-0 cursor-pointer opacity-0" />
                  <span aria-hidden="true" className="h-5 w-5 rounded-full" style={{ background: isDark ? b.dark : b.light }} />{b.label}
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="mb-2 text-[14px] font-semibold text-heading">Corners</legend>
            <div className="grid grid-cols-3 gap-2">
              {corners.map((c) => (
                <label key={c} className={choice} style={{ borderRadius: c }}>
                  <input type="radio" name="demo-corner" value={c} checked={corner === c} onChange={() => setCorner(c)} className="absolute inset-0 cursor-pointer opacity-0" />{c}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <OutpostView brand={brand} corner={corner} isDark={isDark} />
        </div>
        <div className="flex flex-col gap-5">
          <div className="rounded-[8px] bg-[#0b1226] px-4 py-3 font-mono text-[13px] leading-[1.8] text-[#c3c9d4]">
            <div>color/action/primary<br /><span className="text-white">{now.id}/{now.token[isDark ? 1 : 0]}</span></div>
            <div className="mt-1">radius/control<br /><span className="text-white">{corner}</span></div>
          </div>
          <div className="flex min-h-[104px] flex-col items-start gap-1">
            <p role="status" className="text-[17px] font-semibold leading-[1.5] text-heading">
              {changed > 0 && `${changed} of ${use.total} components changed. 0 were edited by hand.`}
            </p>
            {changed > 0 && (
              <button type="button" onClick={() => { setBrand("violet"); setCorner(6); first.current?.querySelector("input")?.focus({ preventScroll: true }); }}
                className="inline-flex min-h-[44px] items-center text-[15px] font-medium text-accent underline underline-offset-4 hover:text-accent-pressed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">Put it back</button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

/* ─── Demo 2 ─── */

const TRIP = 4800;
const steps = [
  { title: "Figma", text: "I pick a new color." },
  { title: "Pull request", text: "Only the value that changed." },
  { title: "Checks", text: "Colors, specs and accessibility." },
  { title: "Product", text: "Storybook and Outpost update." },
];

/** A channel that narrows step by step. Drawn on a 1000 by 100 grid, sideways or top down. */
function channel(down: boolean) {
  const half = [44, 33, 24, 17];
  const pt = (along: number, across: number) => (down ? `${across} ${along}` : `${along} ${across}`);
  let top = `M${pt(0, 50 - half[0])}`, back = "";
  half.forEach((h, i) => {
    const end = (i + 1) * 250;
    if (i === 3) { top += `L${pt(1000, 50 - h)}L${pt(1000, 50 + h)}`; return; }
    const n = half[i + 1];
    top += `L${pt(end - 60, 50 - h)}C${pt(end - 10, 50 - h)} ${pt(end - 10, 50 - n)} ${pt(end + 40, 50 - n)}`;
    back = `L${pt(end + 40, 50 + n)}C${pt(end - 10, 50 + n)} ${pt(end - 10, 50 + h)} ${pt(end - 60, 50 + h)}` + back;
  });
  return `${top}${back}L${pt(0, 50 + half[0])}Z`;
}
/** The front edge of the new color, a small wave instead of a straight cut. */
function front(p: number, down: boolean) {
  const at = p * 1060 - 30, pt = (a: number, b: number) => (down ? `${b} ${a}` : `${a} ${b}`);
  return `M${pt(-40, 0)}L${pt(at, 0)}C${pt(at + 34, 18)} ${pt(at + 34, 32)} ${pt(at, 50)}C${pt(at - 34, 68)} ${pt(at - 34, 82)} ${pt(at, 100)}L${pt(-40, 100)}Z`;
}

function Flume({ from, to, p, down }: { from: string; to: string; p: number; down: boolean }) {
  const id = down ? "flume-down" : "flume-across";
  return (
    <svg aria-hidden="true" viewBox={down ? "0 0 100 1000" : "0 0 1000 100"} preserveAspectRatio="none"
      className={down ? "h-full w-[36px] lg:hidden" : "hidden h-[110px] w-full lg:block"}>
      <clipPath id={id}><path d={front(p, down)} /></clipPath>
      <path d={channel(down)} fill={from} />
      <path d={channel(down)} fill={to} clipPath={`url(#${id})`} />
    </svg>
  );
}

function FollowOneChange({ isDark }: { isDark: boolean }) {
  const [trip, setTrip] = useState({ from: "violet", to: "violet", run: 0 });
  const [p, setP] = useState(1);
  useEffect(() => {
    if (!trip.run) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setP(1); return; }
    let frame = 0; const start = performance.now();
    const tick = (now: number) => { const v = Math.min(1, (now - start) / TRIP); setP(v); if (v < 1) frame = requestAnimationFrame(tick); };
    setP(0); frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [trip]);

  const mode = isDark ? "dark" : "light";
  const from = brands.find((b) => b.id === trip.from)!, to = brands.find((b) => b.id === trip.to)!;
  const value = (b: (typeof brands)[number]) => `${b.id}/${b.token[isDark ? 1 : 0]}`;
  const at = p >= 1 ? 4 : Math.floor(p * 4);
  const inside = (i: number) => Math.max(0, Math.min(1, p * 4 - i));
  const pick = (id: string) => setTrip((t) => ({ from: p < 1 ? t.from : t.to, to: id, run: t.run + 1 }));
  const shown = inside(3) > 0.35 ? to : from;
  // The same 2 tokens the button reads, pointed at the new color.
  const vars = shown.id === "violet" ? {} : {
    "--fk-color-action-primary-top": `var(--fk-color-${shown.id}-${isDark ? 200 : 600})`,
    "--fk-color-action-primary": `var(--fk-color-${shown.id}-${isDark ? 300 : 600})`,
  };

  const inner = [
    <div key="figma" role="radiogroup" aria-label="New color" className="flex gap-1">
      {brands.map((b) => (
        <label key={b.id} title={b.label} className="relative flex h-11 w-11 cursor-pointer items-center justify-center rounded-full has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent">
          <input type="radio" name="demo-follow" value={b.id} aria-label={b.label} checked={trip.to === b.id} onChange={() => pick(b.id)} className="absolute inset-0 cursor-pointer opacity-0" />
          <span aria-hidden="true" className={`h-7 w-7 rounded-full ${trip.to === b.id ? "outline-2 outline-offset-2 outline-heading" : ""}`} style={{ background: b[mode] }} />
        </label>
      ))}
    </div>,
    <div key="pr" className="w-full rounded-[6px] bg-[#0b1226] px-3 py-2 font-mono text-[13px] leading-[1.7]">
      {trip.from === trip.to || inside(1) < 0.2
        ? <><div className="text-[#c3c9d4]">color/action/primary</div><div className="text-white">{value(trip.from === trip.to ? to : from)}</div></>
        : <><div className="text-[#f8c4c4]">- {value(from)}</div><div className="text-[#aee2c0]">+ {value(to)}</div></>}
    </div>,
    <ul key="checks" className="flex flex-col gap-1 text-[14px] text-heading">
      {["Colors", "Specs", "Accessibility"].map((c, i) => {
        const ok = inside(2) >= 0.3 + i * 0.27;
        return (
          <li key={c} className="flex items-center gap-2">
            <span aria-hidden="true" className={`flex h-[18px] w-[18px] items-center justify-center rounded-full transition-colors ${ok ? "bg-[#167a3e] text-white" : "border border-rule-strong"}`}>{ok && <Check width={12} height={12} strokeWidth={3} />}</span>{c}
          </li>
        );
      })}
    </ul>,
    <div key="product" inert data-theme={mode} style={vars as React.CSSProperties}><Button size="sm">New incident</Button></div>,
  ];

  return (
    <article aria-labelledby="demo-follow" className="flex flex-col gap-6">
      <DemoIntro id="demo-follow" title="One change, all the way down"
        problem="A color changes in Figma, and the code finds out weeks later."
        todo="Pick a color and follow it from Figma to the product." />
      <div className="grid grid-cols-[36px_minmax(0,1fr)] gap-x-4 lg:grid-cols-1 lg:gap-y-4">
        <Flume from={from[mode]} to={to[mode]} p={p} down />
        <Flume from={from[mode]} to={to[mode]} p={p} down={false} />
        <ol className="grid grid-cols-1 gap-3 lg:grid-cols-4 lg:gap-4">
          {steps.map((s, i) => (
            <li key={s.title} aria-current={at === i ? "step" : undefined}
              className={`flex min-h-[172px] flex-col items-start gap-1 rounded-[8px] border bg-panel p-4 transition-[border-color,box-shadow] duration-200 ${at === i ? "border-heading shadow-[inset_0_0_0_1px_var(--color-heading)]" : "border-rule"}`}>
              <h4 className="text-[16px] font-semibold leading-[1.4] text-heading">{i + 1}. {s.title}</h4>
              <p className="mb-3 text-[14px] leading-[1.5] text-caption">{s.text}</p>
              <div className="mt-auto w-full">{inner[i]}</div>
            </li>
          ))}
        </ol>
      </div>
      <p className="text-[14px] leading-[1.6] text-caption">This is a sped up replay. The real trip takes a few minutes.</p>
      <p role="status" className="sr-only">{trip.run > 0 && p >= 1 ? `${to.label}. ${steps[3].title}. ${steps[3].text}` : ""}</p>
    </article>
  );
}

/* ─── Demo 3 ─── */

// Each shortcut was tried for real in a copy of FlumeKit on Dec 28, 2026. `fails` is the check that caught it.
const shortcuts = [
  { id: "color", fails: 1, name: "Use a color that isn’t in the system", verdict: "Stopped.", why: "This color isn’t a token.", fix: "Pick one from the system." },
  { id: "label", fails: 3, name: "Remove a label", verdict: "Stopped.", why: "A screen reader can’t tell what this checkbox is for.", fix: "Add a label." },
  { id: "figma", fails: 0, name: "Add an option only in Figma", verdict: "Caught by Token Sync.", why: "This option is in Figma but not in the spec.", fix: "Add it to the spec or take it out." },
];
const checks = ["Token Sync", "Colors", "Specs", "Accessibility"];

function TryToBreakIt({ isDark }: { isDark: boolean }) {
  const [picked, setPicked] = useState<string | null>(null);
  const [run, setRun] = useState(0);
  // How many checks have answered so far. They go one by one and stop at the one that fails.
  const [answered, setAnswered] = useState(checks.length);
  const list = useRef<HTMLDivElement>(null);
  const cut = shortcuts.find((c) => c.id === picked);
  const last = cut ? cut.fails + 1 : checks.length;

  useEffect(() => {
    if (!run) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setAnswered(last); return; }
    setAnswered(0);
    const timers = Array.from({ length: last }, (_, i) => window.setTimeout(() => setAnswered(i + 1), 450 + i * 380));
    return () => timers.forEach(window.clearTimeout);
  }, [run, last]);

  const pick = (id: string | null) => { setPicked(id); setAnswered(0); setRun((n) => n + 1); };
  const done = answered >= last;
  const badColor = picked === "color" ? { "--fk-color-action-primary-top": "#c2185b", "--fk-color-action-primary": "#c2185b", "--fk-color-action-primary-text": "#ffffff" } : {};
  const sizes = ["Small", "Medium", "Large"];
  const chip = "rounded-[4px] border px-2 py-[2px] text-[13px]";

  return (
    <article aria-labelledby="demo-break" className="flex flex-col gap-6">
      <DemoIntro id="demo-break" title="Take a shortcut"
        problem="Someone is in a hurry and takes a shortcut."
        todo="Pick a shortcut and see if it gets through." />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[360px_minmax(0,1fr)] lg:gap-10">
        <div ref={list} className="flex flex-col items-start gap-2">
          {shortcuts.map((c) => (
            <button key={c.id} type="button" aria-pressed={picked === c.id} onClick={() => pick(c.id)}
              className="min-h-[56px] w-full rounded-[6px] border border-rule bg-panel px-4 py-3 text-left text-[15px] font-medium leading-[1.4] text-heading transition-colors hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent aria-pressed:border-heading aria-pressed:shadow-[inset_0_0_0_1px_var(--color-heading)]">
              {c.name}
            </button>
          ))}
          <div className="min-h-[44px]">
            {picked && (
              <button type="button" onClick={() => { list.current?.querySelector<HTMLElement>("[aria-pressed=true]")?.focus({ preventScroll: true }); pick(null); }}
                className="inline-flex min-h-[44px] items-center text-[15px] font-medium text-accent underline underline-offset-4 hover:text-accent-pressed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">Undo</button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 overflow-hidden rounded-[8px] border border-rule bg-panel sm:grid-cols-2">
          <div className="flex min-h-[196px] items-center justify-center border-b border-rule p-6 sm:min-h-[300px] sm:border-r sm:border-b-0"
            style={{ background: isDark ? "#0b1226" : "#faf9f7" }}>
            {picked === "figma" ? (
              <dl className="grid w-full max-w-[260px] gap-4 text-[13px]" style={{ color: isDark ? "#c3c9d4" : "#4b5468" }}>
                {[{ t: "In Figma", o: [...sizes, "Extra large"] }, { t: "In the spec", o: sizes }].map((g) => (
                  <div key={g.t}><dt className="mb-2 font-semibold">{g.t}</dt>
                    <dd className="flex flex-wrap gap-1">{g.o.map((o) => (
                      <span key={o} className={chip} style={o === "Extra large" ? { borderColor: isDark ? "#f49a9a" : "#c62828", color: isDark ? "#f8c4c4" : "#a11f1f", fontWeight: 600 } : { borderColor: isDark ? "#6b7487" : "#98a1b2" }}>{o}</span>
                    ))}</dd></div>
                ))}
              </dl>
            ) : (
              <div inert data-theme={isDark ? "dark" : "light"} className="flex flex-col items-start gap-5" style={{ color: isDark ? "#fff" : "#0b1226", ...badColor } as React.CSSProperties}>
                <Checkbox id="demo-break-box" label={picked === "label" ? undefined : "Critical"} defaultChecked />
                <Button size="md">New incident</Button>
              </div>
            )}
          </div>
          <div className="flex flex-col gap-5 p-5 sm:p-6">
            <ul className="flex flex-col gap-2 text-[15px] text-heading">
              {checks.map((c, i) => {
                const bad = cut?.fails === i && answered > i, ok = !bad && answered > i;
                return (
                  <li key={c} className={`flex items-center gap-3 ${bad ? "font-semibold" : ""}`}>
                    <span aria-hidden="true" className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${bad ? "bg-[#c62828] text-white" : ok ? "bg-[#167a3e] text-white" : "border border-rule-strong"}`}>
                      {bad ? <X width={13} height={13} strokeWidth={3} /> : ok ? <Check width={13} height={13} strokeWidth={3} /> : null}
                    </span>
                    {c}<span className="sr-only">{bad ? ", failed" : ok ? ", passed" : ", not run"}</span>
                  </li>
                );
              })}
            </ul>
            <div role="status" className="mt-auto flex min-h-[132px] flex-col justify-end gap-3">
              {done && cut && (
                <p className="text-[15px] leading-[1.55] text-body"><strong className="block text-[17px] text-heading">{cut.verdict}</strong>{cut.why} {cut.fix}</p>
              )}
              {done && picked !== "figma" && (
                <p className={`rounded-[6px] px-4 py-3 text-center text-[15px] font-semibold ${cut ? "border border-rule-strong text-heading" : "bg-[#167a3e] text-white"}`}>
                  {cut ? "Merge is blocked" : "Ready to merge"}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export function TryIt({ isDark }: { isDark: boolean }) {
  return (
    <section aria-labelledby="try-it" className="flex flex-col gap-12 border-t border-rule-strong pt-12">
      <div>
        <h2 id="try-it" className="font-serif text-[28px] font-semibold leading-[1.2] text-heading">Try it yourself</h2>
        <p className="mt-3 max-w-[760px] text-[16px] leading-[1.7] text-body">Here are 3 problems design teams run into, and what FlumeKit does about each one.</p>
      </div>
      <ChangeOneToken isDark={isDark} />
      <FollowOneChange isDark={isDark} />
      <TryToBreakIt isDark={isDark} />
    </section>
  );
}
