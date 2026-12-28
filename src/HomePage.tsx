import React, { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Hero, Page, Shell, TagChips, testimonials, workCards } from "./App";
import { Eyebrow } from "./components/primitives";
import countLight from "@/assets/screen-count-light.png";
import countDark from "@/assets/screen-count-dark.png";
import availabilityLight from "@/assets/screen-availability-light.png";
import availabilityDark from "@/assets/screen-availability-dark.png";
import battingLight from "@/assets/screen-batting-light.png";
import battingDark from "@/assets/screen-batting-dark.png";
import { foremanPhone } from "./components/fieldReportScreens";

/**
 * The real Outpost overview, filmed while its water level chart fills in (scripts/film_outpost.cjs).
 * It plays once when it comes into view, under 5 seconds and with no sound, then holds still.
 * Pointing at the card plays it again. With reduced motion, or if a phone blocks video, the still picture stays.
 */
function LiveOverview({ className }: { className: string }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const videos = [...el.querySelectorAll("video")];
    const play = () => {
      // Only the one for the current mode is on screen. The other one waits, already finished.
      for (const v of videos) {
        if (!v.offsetParent) continue;
        if (!v.paused && !v.ended) return;
        v.currentTime = 0;
        v.play().then(() => { v.style.opacity = "1"; }, () => { v.style.opacity = "0"; });
      }
    };
    const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) { seen.disconnect(); play(); } }, { threshold: 0.5 });
    // The picture is cropped by the frame around it, so the frame decides what "in view" means.
    seen.observe(el.parentElement!);
    const card = el.closest("a");
    const again = (e: PointerEvent) => { if (e.pointerType === "mouse") play(); };
    card?.addEventListener("pointerenter", again);
    return () => { seen.disconnect(); card?.removeEventListener("pointerenter", again); };
  }, []);
  const layer = "absolute inset-0 h-full w-full opacity-0 transition-opacity duration-500";
  return (
    <div ref={box} className={`${className} relative overflow-hidden`}>
      <img src="/design-system/overview-live-light.webp" alt="" width={1600} height={1000} className="block w-full dark:hidden" />
      <img src="/design-system/overview-live.webp" alt="" width={1600} height={1000} className="hidden w-full dark:block" />
      <video src="/design-system/overview-live-light.mp4" muted playsInline preload="metadata" tabIndex={-1} className={`${layer} dark:hidden`} />
      <video src="/design-system/overview-live.mp4" muted playsInline preload="none" tabIndex={-1} className={`${layer} hidden dark:block`} />
    </div>
  );
}

/* The pictures on the cards repeat what the card says, so screen readers skip them. */

function BeforeAfter({ before, after, note }: { before: string; after: string; note: string }) {
  return (
    <div className="flex h-full flex-col justify-center px-7">
      <div className="flex flex-wrap items-center gap-x-5">
        <span className="font-serif text-[26px] font-semibold text-caption sm:text-[32px]">{before}</span>
        <ArrowRight width={26} height={26} className="card-nudge text-accent" />
        <span className="font-serif text-[44px] font-semibold leading-[1.1] text-heading sm:text-[56px]">{after}</span>
      </div>
      <p className="mt-2 text-[15px] text-body">{note}</p>
    </div>
  );
}

function Phones({ screens }: { screens: { light: string; dark?: string }[] }) {
  return (
    <div className="card-rise flex h-full items-start justify-center gap-4 pt-9">
      {screens.map((s, i) => {
        const cls = `w-[132px] shrink-0 rounded-[16px] border border-hairline sm:w-[150px] ${i === 1 ? "" : "mt-7"}`;
        return (
          <React.Fragment key={i}>
            <img src={s.light} alt="" loading="lazy" className={`${cls} ${s.dark ? "dark:hidden" : ""}`} />
            {s.dark && <img src={s.dark} alt="" loading="lazy" className={`${cls} hidden dark:block`} />}
          </React.Fragment>
        );
      })}
    </div>
  );
}

const pictures: Record<string, { tint: string; art: React.ReactNode }> = {
  "analyst-platform": { tint: "bg-accent-tint", art: <BeforeAfter before="30 to 60 min" after="Under 10" note="A daily task, with full analyst adoption" /> },
  "enterprise-design-system": { tint: "bg-muted-fill", art: <BeforeAfter before="15" after="57" note="Components, over 6 years" /> },
  "designing-with-ai": {
    tint: "bg-muted-fill",
    art: <Phones screens={[{ light: availabilityLight, dark: availabilityDark }, { light: countLight, dark: countDark }, { light: battingLight, dark: battingDark }]} />,
  },
  "field-reporting-app": { tint: "bg-accent-tint", art: <Phones screens={[foremanPhone[3], foremanPhone[2], foremanPhone[7]].map((s) => ({ light: s.src }))} /> },
};

const card = "group overflow-hidden rounded-[4px] border border-hairline bg-panel shadow-[0_2px_8px_rgba(0,0,0,0.06)] card-lift hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

function Work() {
  const [flumekit, ...cases] = workCards;
  // On a phone the crop holds the whole chart, first hour to last.
  const shot = "w-[max(640px,calc(100%+120px))] max-w-none -translate-x-[120px] rounded-[8px] border border-hairline md:w-[960px] md:translate-x-0";
  return (
    <section id="work" aria-label="Work" className="section-anchor pb-20 md:pb-24">
      <Shell>
        <a href={flumekit.href} className={`${card} grid md:grid-cols-[5fr_7fr]`}>
          <div className="flex flex-col justify-center gap-5 p-7 md:p-10">
            <img src="/design-system/flumekit-logo.svg" alt="FlumeKit" width={440} height={92} className="h-[38px] w-auto self-start dark:hidden" />
            <img src="/design-system/flumekit-logo-dark.svg" alt="FlumeKit" width={440} height={92} className="hidden h-[38px] w-auto self-start dark:block" />
            <h2 className="font-serif text-[26px] font-semibold leading-[1.2] text-heading transition-colors group-hover:text-accent md:text-[30px]">
              A design system I built from scratch, in Figma and React.
            </h2>
            <p className="text-[16px] leading-[1.6] text-body">{flumekit.line}</p>
            <TagChips tags={flumekit.tags} />
          </div>
          <div aria-hidden="true" className="h-[260px] min-w-0 overflow-clip bg-muted-fill pt-6 md:h-auto md:min-h-[430px] md:pl-10 md:pt-10">
            <LiveOverview className={shot} />
          </div>
        </a>
        <ul className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {cases.map((c) => (
            <li key={c.id}>
              <a href={c.href} className={`${card} flex h-full flex-col`}>
                <div aria-hidden="true" className={`h-[240px] overflow-hidden sm:h-[260px] ${pictures[c.id].tint}`}>{pictures[c.id].art}</div>
                <div className="flex flex-1 flex-col gap-3 p-7">
                  <h2 className="text-[18px] font-semibold leading-[1.4] text-heading transition-colors group-hover:text-accent">{c.heading}</h2>
                  <p className="text-[15px] leading-[1.6] text-body">{c.line}</p>
                  <TagChips tags={c.tags} className="mt-1" />
                </div>
              </a>
            </li>
          ))}
        </ul>
      </Shell>
    </section>
  );
}

/** 3 whole paragraphs, word for word. Everything else is on its own page. */
const picks = [
  { name: "Mandy Linton", paragraph: 2 },
  { name: "Tracy Nunnaley", paragraph: 2 },
  { name: "Adisa Collis", paragraph: 2 },
];

function Recommendations() {
  return (
    <section id="recommendations" className="section-anchor bg-dark-surface py-20 md:py-24 dark:border-t dark:border-rule-strong">
      <Shell>
        <Eyebrow onDark>WHAT IT IS LIKE TO WORK WITH ME</Eyebrow>
        <h2 className="mt-5 font-serif text-[32px] font-semibold leading-[1.2] text-on-dark sm:text-[38px]">In other people's words</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {picks.map((p) => {
            const t = testimonials.find((x) => x.name === p.name)!;
            return (
              <figure key={t.name} className="flex flex-col justify-between rounded-[4px] border border-white/10 bg-white/[0.06] p-7 dark:border-hairline dark:bg-muted-fill">
                <blockquote className="text-[16px] leading-[1.65] text-[#c9cdd3] dark:text-body"><p>{t.quote[p.paragraph]}</p></blockquote>
                <figcaption className="pt-6">
                  <p className="text-[13px] font-medium leading-[1.4] text-on-dark">{t.name}</p>
                  <p className="mt-0.5 text-[12px] leading-[1.5] text-[#9ba2aa] dark:text-caption">{t.role}</p>
                </figcaption>
              </figure>
            );
          })}
        </div>
        <a href="/recommendations/" className="mt-8 inline-flex min-h-[44px] items-center gap-2 text-[16px] font-medium text-on-dark underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
          Read all {testimonials.length} recommendations
          <ArrowRight width={17} height={17} aria-hidden="true" />
        </a>
      </Shell>
    </section>
  );
}

export default function HomePage() {
  return (
    <Page>
      <Hero />
      <Work />
      <Recommendations />
    </Page>
  );
}
