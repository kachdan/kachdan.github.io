import React, { useEffect, useRef, useState } from "react";
import use from "virtual:token-use";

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
  return (
    <article aria-labelledby="demo-token" className="flex flex-col gap-6">
      <DemoIntro id="demo-token" title="Change one token"
        problem="The brand color changes, and someone has to hunt down every button by hand."
        todo="Pick a color or a corner and watch Outpost change." />
      {/* On a phone Outpost sits right under the choices, so the change happens in view. */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-10 lg:gap-y-5">
        <div className="flex flex-col gap-5">
          <fieldset>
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
              <button type="button" onClick={() => { setBrand("violet"); setCorner(6); }}
                className="inline-flex min-h-[44px] items-center text-[15px] font-medium text-accent underline underline-offset-4 hover:text-accent-pressed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">Put it back</button>
            )}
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
    </section>
  );
}
