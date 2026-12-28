import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ExternalLink, Menu, Moon, Sun, X } from "lucide-react";
import danPhoto from "@/assets/Dan_Kach.png";
import screenCountLight from "@/assets/screen-count-light.png";
import screenCountDark from "@/assets/screen-count-dark.png";
import screenCatcherLight from "@/assets/screen-catcher-light.png";
import screenCatcherDark from "@/assets/screen-catcher-dark.png";
import screenAvailabilityLight from "@/assets/screen-availability-light.png";
import screenAvailabilityDark from "@/assets/screen-availability-dark.png";
import screenBattingLight from "@/assets/screen-batting-light.png";
import screenBattingDark from "@/assets/screen-batting-dark.png";
import Reveal from "./components/Reveal";
import { foremanPhone, officeDesktop, screenShadow } from "./components/fieldReportScreens";

/** Instantly show every pending scroll reveal before an anchor jump. */
function revealAll() {
  window.dispatchEvent(new Event("reveal:all"));
}
import { AppShell, FragmentedWorkflow, TheLoop } from "./components/diagrams";
import {
  DiagramFrame,
  Eyebrow,
  MetaStrip,
  MetricBand,
  ProseSection,
  PullQuote,
  Summary,
} from "./components/primitives";

/* ─── Dark mode hook ──────────────────────────────────────────────────── */

export function useDarkMode() {
  // Always default to light mode for every visitor. No stored preference or
  // system preference is read on load, and the choice is never persisted.
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    if (isDark) {
      html.classList.add("dark");
    } else {
      html.classList.remove("dark");
    }
  }, [isDark]);

  const toggle = () => {
    setIsDark((prev) => {
      const next = !prev;

      // Activate colour transition class for 250ms
      const html = document.documentElement;
      html.classList.add("dark-transition");
      setTimeout(() => html.classList.remove("dark-transition"), 250);

      return next;
    });
  };

  return { isDark, toggle };
}

/* ─── Dark mode toggle ────────────────────────────────────────────────── */

export function DarkModeToggle({ isDark, toggle }: { isDark: boolean; toggle: () => void }) {
  /*
   * Pill is 52 × 30px, knob is 24 × 24px, padding 3px all sides.
   * Dark mode has no border, so content width = 46px; knob travel = 46 − 24 = 22px.
   * Light mode has a 1.5px border; gap from border to knob = padding = 3px,
   * matching the 3px gap from the outer edge to the knob in dark mode.
   * We animate margin-left (0 ↔ 22px) for horizontal movement only —
   * vertical centering comes entirely from the pill's align-items: center.
   */
  const KNOB = 24;
  const PAD = 3;
  const PILL_W = 52;
  const travel = PILL_W - PAD * 2 - KNOB; // 22px in dark mode (no border)

  return (
    <button
      type="button"
      aria-pressed={isDark}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={toggle}
      className="fixed top-[13px] right-6 z-50 flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent focus-visible:rounded-full"
    >
      {/* Pill — flex container; knob centred via align-items */}
      <span
        aria-hidden="true"
        style={{
          display: "flex",
          alignItems: "center",
          padding: `${PAD}px`,
          width: `${PILL_W}px`,
          height: "30px",
          borderRadius: "9999px",
          flexShrink: 0,
          backgroundColor: isDark ? "var(--color-accent)" : "transparent",
          border: isDark ? "none" : "1.5px solid var(--color-hairline)",
          boxSizing: "border-box",
          transition: "background-color 200ms ease, border-color 200ms ease",
        }}
      >
        {/* Knob — flex item; margin-left drives horizontal position */}
        <span
          style={{
            width: `${KNOB}px`,
            height: `${KNOB}px`,
            flexShrink: 0,
            borderRadius: "9999px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: isDark ? "#ffffff" : "#8e98a5",
            marginLeft: isDark ? `${travel}px` : "0px",
            transition: "margin-left 200ms ease, background-color 200ms ease",
          }}
        >
          {isDark ? (
            <Sun
              width={14}
              height={14}
              strokeWidth={2}
              style={{ color: "var(--color-accent)", display: "block", flexShrink: 0 }}
            />
          ) : (
            <Moon
              width={14}
              height={14}
              strokeWidth={2}
              style={{ color: "#ffffff", display: "block", flexShrink: 0 }}
            />
          )}
        </span>
      </span>

      {/* Label — vertically centred by the parent button's align-items: center */}
      <span className="hidden sm:inline font-sans font-semibold text-[11px] uppercase leading-none tracking-[0.1em] text-caption select-none">
        {isDark ? "Dark Mode" : "Light Mode"}
      </span>
    </button>
  );
}

/* ─── Layout shell ────────────────────────────────────────────────────── */

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-20">
      {children}
    </div>
  );
}

/* ─── Hero ────────────────────────────────────────────────────── */

/* ─── New tab marker ───────────────────────────────────────────────────── */

/** Lucide external-link icon plus screen reader text, for every link that opens a new tab. */
function NewTabIcon({ size = 14 }: { size?: number }) {
  return (
    <>
      <ExternalLink width={size} height={size} strokeWidth={2} aria-hidden="true" className="shrink-0" />
      <span className="sr-only">(opens in a new tab)</span>
    </>
  );
}

export function Hero() {
  const contact = [
    { label: "EMAIL", value: "kachdan@gmail.com", href: "mailto:kachdan@gmail.com" },
    {
      label: "LINKEDIN",
      value: "linkedin.com/in/kachdan",
      href: "https://linkedin.com/in/kachdan",
      external: true,
    },
    { label: "BASED", value: "Charlotte, North Carolina" },
    { label: "OPEN TO", value: "Remote, or hybrid in Charlotte" },
    // Opens the PDF in a new tab. No download attribute, so it shows inline.
    { label: "RESUME", value: "View PDF", href: "/Dan_Kachula_Resume.pdf", external: true, rel: "noopener" },
  ] as { label: string; value: string; href?: string; external?: boolean; rel?: string }[];
  return (
    <header className="pt-12 pb-14 md:pt-[72px] md:pb-[72px]">
      <Shell>
        {/* Mobile-only: photo centred above the eyebrow */}
        <div className="mb-8 flex justify-center md:hidden">
          <div className="photo-ring h-[180px] w-[180px] shrink-0 overflow-hidden rounded-full">
            <img
              src={danPhoto}
              alt="Dan Kachula"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Two-column grid on desktop: text (2fr) | photo (1fr) */}
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-[2fr_1fr] md:gap-14 lg:gap-20">
          {/* Left column: eyebrow → name → paras, unbroken */}
          <div>
            <Eyebrow>
              SENIOR PRODUCT DESIGNER&nbsp;&nbsp;·&nbsp;&nbsp;DESIGN SYSTEMS&nbsp;&nbsp;·&nbsp;&nbsp;AI-ASSISTED
              DESIGN
            </Eyebrow>
            <h1 className="mt-5 font-serif font-semibold text-heading text-[52px] leading-[1.06] sm:text-[64px] md:text-[80px]">
              Dan Kachula
            </h1>
            <div className="mt-6 max-w-[800px] space-y-4">
              <p className="text-[18px] leading-[1.65] text-body">
                I have spent about 20 years making things by hand, the last 6 at Moody's
                Ratings, designing internal platforms for people doing
                regulated work and owning the design system 26 designers built
                on. I use AI every day, and the faster the execution gets the
                more the judgment and the craft matter.
              </p>
              <p className="text-[18px] leading-[1.65] text-heading">
                The work below is mostly about how I think and how I work with people, the
                screens are there to back it up.
              </p>
            </div>
          </div>

          {/* Right column: photo, desktop only, top-aligned */}
          <div className="hidden md:block">
            <div className="photo-ring h-[220px] w-[220px] shrink-0 overflow-hidden rounded-full">
              <img
                src={danPhoto}
                alt="Dan Kachula"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Contact row: full width beneath both columns */}
        <div id="contact" className="section-anchor mt-12 border-t border-rule-strong pt-8">
          <dl className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-10">
            {contact.map((c) => (
              <div key={c.label} className="flex flex-col gap-1.5">
                <dt className="text-[12px] leading-[1.5] uppercase tracking-[0.06em] text-caption">
                  {c.label}
                </dt>
                <dd className="text-[14px] leading-[1.55] text-body">
                  {c.href ? (
                    <a
                      href={c.href}
                      {...(c.external ? { target: "_blank", rel: c.rel ?? "noopener noreferrer" } : {})}
                      className="inline-flex min-h-[44px] items-center gap-1.5 underline decoration-rule underline-offset-4 transition-colors hover:text-accent hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:min-h-0"
                    >
                      {c.value}
                      {c.external && <NewTabIcon />}
                    </a>
                  ) : (
                    c.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Shell>
    </header>
  );
}

/* ─── Testimonials ────────────────────────────────────────────────────── */

// Full text of every LinkedIn recommendation from Feb 2014 on, word for word,
// including the authors' own spelling and punctuation. Do not edit.
export const testimonials = [
  {
    name: "Mandy Linton",
    role: "Product Experience Executive. Managed Dan for 6 years at Moody's Ratings",
    quote: [
      "I had the privilege of managing Dan for six years on the UX and Insights organization at Moody's Ratings. Dan is a rare talent. His visual instincts are exceptional, and he pairs them with a depth of technical fluency that makes him unusually effective as a partner to engineering. He led the full modernization of our design system, rebuilding dozens of components and hundreds of patterns, and was instrumental in our broader Moody's re-brand, partnering with the enterprise brand team to shape everything from iconography to how type and color show up across the platform.",
      "What I value most about Dan, though, is how he leads. He has a gift for making everyone in a room feel heard. He draws out perspectives that might otherwise go unspoken, weighs them fairly, and guides a conversation toward a decision with quiet authority rather than force. He runs workshops and design critiques that people actually want to attend, and he consistently finds ways to reduce friction between teams. He is also genuinely forward-looking, actively bringing AI into how designers and engineers work together rather than waiting to see what happens.",
      "Dan is the kind of designer and leader who raises the standard for everyone around him. He would be an asset to any team he joins, and I recommend him without reservation.",
    ],
  },
  {
    name: "Tracy Nunnaley",
    role: "Experience Design AVP, Design Systems at Moody's Ratings",
    quote: [
      "I worked alongside Dan for several years on our enterprise design system, where he was instrumental in its evolution and modernization. As my closest design partner, I saw firsthand the thought, care, and creativity he brought to every aspect of our work. His combination of design systems expertise, visual design talent, and technical understanding made him an invaluable collaborator.",
      "Together, we modernized our design system and evolved it to support AI-enabled design workflows. Dan was always willing to explore new ideas, embrace emerging tools, and think through challenges from both the designer's and engineer's perspective. His contributions helped us build a stronger foundation that better served teams across the organization.",
      "What I appreciated most about working with Dan was our partnership. I could always count on him to bring thoughtful feedback, challenge ideas constructively, and stay focused on finding the best solution. He's collaborative, dependable, and the kind of teammate who elevates the work of everyone around him.",
    ],
  },
  {
    name: "Adisa Collis",
    role: "AVP at Moody's Ratings",
    quote: [
      "I can't recommend Dan highly enough! He has a brilliant eye for design, deep UX expertise and a forward thinking approach to tools and workflows. He dived headfirst into working with developers to build AI-assisted development tools and easily applied those workflows to build new design system components with incredible speed and efficiency.",
      "He frequently and patiently mentored engineering team members on user experience principles, which significantly elevated the quality of what we shipped.",
      "Even amid the turmoil of daily demands, he never lost sight of the bigger picture, or the end user. He has a unique gift for keeping the core mission front and center for the entire team.",
      "Any team building complex, scalable systems would be lucky to have him on board!",
    ],
  },
  {
    name: "Hilda Ziyi Wang",
    role: "Product Designer. Worked with Dan at Moody's Ratings",
    quote: [
      "Dan is a great designer who combines strong attention to detail with a systems-thinking approach. He is innovative, collaborative, and thoughtful in how he solves design problems. I really enjoyed working with him and would highly recommend him to any team looking for a detail-oriented and innovative designer!",
    ],
  },
  {
    name: "Cameron Womack",
    role: "Strategist, Product Designer at Next Street. Worked with Dan at Moody's",
    quote: [
      "I worked with Dan at Moody's for four years, and in that time he established himself as a great resource for design feedback, a thoughtful and creative art director, and a highly impactful leader on the design team. As a designer/art director, Dan is extremely attentive to detail, and at Moody's he constantly worked with the designers on our team to deliver the highest quality output. I know that with Dan's commitment to his craft and his capability to lead and work with others, he will be an asset wherever he goes.",
    ],
  },
  {
    name: "Oren Dayan",
    role: "Executive Director, Experience Design at JP Morgan Chase. Worked with Dan at Moody's Ratings",
    quote: [
      "Dan is truly the secret weapon behind our teams success. I have been lucky enough to work with Dan as visual design lead for over a year. In that time, Dan has taken the time to help shape and polish my skillset to a whole new level. The work we have done together has wowed our business partners time after time. I can truly say I am a more successful designer because of the time Dan has taken to mentor and guide me. It is without hesitation that I say Dan is truly a gift to our team and our company.",
    ],
  },
  {
    name: "Andrew Chipley",
    role: "Senior Lead Product Designer, Executive Director at Wells Fargo",
    quote: [
      "Dan is the definition of cool under pressure. He is impeccably polite and an active listener. I've seen him interact with difficult partners with grace and understanding. He's an incredibly talented designer ... who constantly works to continue to grow and learn. He's quickly rising to the top of his industry. You're going to want him on your team. He's an absolute machine when it comes to cranking out deliverables, mock-ups, redlines, and specs.",
      "In addition, he's always the best dressed cat in the office. Almost makes me embarrassed to wear my baseball cap.",
    ],
  },
  {
    name: "Harold Weaver",
    role: "UX Lead at Beroe Inc. Worked with Dan at Wells Fargo",
    quote: [
      "Dan is a rockstar designer! I've had the privilege of partnering with him in several high profile projects and can say he is a professional who knows his craft well. He is an effective communicator and his work is always thoughtful, top-notch and on time. If you haven't met him, you should.",
    ],
  },
  {
    name: "Cortney Brown",
    role: "Experience Design Manager at Wells Fargo",
    quote: [
      "There are certain colleagues whom everyone wants on their team. Dan Kachula is one of those colleagues. I was lucky enough to work with Dan when he was a visual designer on the Digital Experience Design (DxD) team at Wells Fargo. As team lead, it was refreshing for me to know that any time I had a question or needed a project completed, Dan was there to assist.",
      "Not only is Dan approachable, collaborative, and friendly, he's also detail-oriented, knowledgeable, and quick to complete deliverables. He's multi-talented and switches gears easily: one minute he could be creating a flawless visual design and the next minute discussing code with development. I hope to work with Dan again in the future and would recommend him to anyone who wants a top notch visual designer who's well versed in their use of style guides, design components, color treatments, iconography, and much more.",
    ],
  },
  {
    name: "Devin Smith",
    role: "Founder, Podium Studios. Worked with Dan at Wells Fargo",
    quote: [
      "Dan is a great guy and a sharp designer who represents excellence and thoughtfulness all the way through to his personal appearance. I thoroughly enjoyed working with him, and appreciated his warm spirit, attention to detail, and calm under fire. He is both a cultural and skillful asset to any team.",
    ],
  },
  {
    name: "Tevis Vandergriff, IV",
    role: "Strategic Client Success Leader. Worked with Dan at Mergent",
    quote: [
      "I had the privilege of working alongside Dan and he's a pro's pro. He can take an idea and turn it into an absolute piece of art. Dan is a very gifted and talented designer that transformed one of our products into a masterpiece. I hope to work with him again in the future.",
    ],
  },
  {
    name: "Justin White",
    role: "Product Design Lead. Senior to Dan at CounterTack",
    quote: [
      "Working closely with Dan to develop a new interface was a delight. Dan is detail oriented and organized. His deliverables exceeded the requirements, and expanded upon our overall vision. Dan is well versed in usability and interaction design, as well as user feedback collection. His ability to iterate rapidly is a key component of his skill set. Dan brought a solid methodology to the team, with his ability to execute being a fundamental component to his success as a UX/IxD Designer.",
    ],
  },
  {
    name: "Will Bowers",
    role: "Staff Software Engineer at Activision. Worked with Dan at CounterTack",
    quote: [
      "Dan is a gifted designer. He has a real knack for gathering requirements and turning them into stunning designs complete with interaction diagrams that take a lot of the pain out of implementation. Any design team would be fortunate to have Dan on board.",
    ],
  },
];

export function Testimonials() {
  return (
    <section className="min-h-screen bg-dark-surface py-16 md:py-24 dark:border-b dark:border-rule-strong">
      <Shell>
        <Reveal className="max-w-[62ch]">
          <Eyebrow onDark>WHAT IT IS LIKE TO WORK WITH ME</Eyebrow>
          <h1 className="mt-5 font-serif font-semibold text-on-dark text-[32px] leading-[1.2] sm:text-[38px]">
            In other people's words
          </h1>
          <p className="mt-5 text-[17px] leading-[1.65] text-[#9ba2aa] dark:text-body">
            These are unedited recommendations from people who managed me, partnered with
            me and shipped work alongside me, across 12 years and 4 companies.
          </p>
        </Reveal>
        <div className="mt-14 gap-5 md:columns-2 lg:columns-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="mb-5 flex break-inside-avoid flex-col rounded-[4px] border border-white/10 bg-white/[0.06] p-7 shadow-[0_2px_8px_rgba(0,0,0,0.25)] md:p-8 dark:border-hairline dark:bg-muted-fill"
            >
              <blockquote className="space-y-4 text-[16px] leading-[1.65] text-[#c9cdd3] dark:text-body">
                {t.quote.map((para, j) => (
                  <p key={j}>{para}</p>
                ))}
              </blockquote>
              <figcaption className="pt-6">
                <p className="font-medium text-[13px] leading-[1.4] text-on-dark">
                  {t.name}
                </p>
                <p className="mt-0.5 text-[12px] leading-[1.5] text-[#8b929a] dark:text-caption">
                  {t.role}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-12 text-[12px] leading-[1.5] text-[#8b929a] dark:text-caption">
          All recommendations are public on LinkedIn at{" "}
          <a
            href="https://linkedin.com/in/kachdan"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 underline decoration-white/30 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent dark:decoration-rule"
          >
            linkedin.com/in/kachdan
            <NewTabIcon size={12} />
          </a>
        </p>
      </Shell>
    </section>
  );
}

/* ─── Analyst Platform ─────────────────────────────────────────────────── */

export function AnalystPlatform() {
  return (
    <section className="py-14 md:py-20">
      <Shell>
        <div className="flex flex-col gap-16">
          <Reveal>
            <Eyebrow>CASE STUDY 01&nbsp;&nbsp;·&nbsp;&nbsp;INTERNAL BUSINESS TOOLING</Eyebrow>
            <TagChips tags={cardFor("analyst-platform").tags} className="mt-4" />
            <h1 className="mt-5 max-w-[18ch] font-serif font-semibold text-heading text-[42px] leading-[1.1] sm:text-[50px] md:text-[62px]">
              Digitizing the process would have saved nothing
            </h1>
            <p className="mt-5 max-w-[800px] text-[18px] leading-[1.65] text-body">
              An internal platform at Moody's Ratings that pulled credit review, deal intake
              and rating committee work into one place. I was the only
              designer on it, from discovery through launch and the releases
              after. The people using it were employees doing regulated work
              on deadlines.
            </p>
            <Summary
              problem="Credit review, deal intake and rating committee prep were spread across documents, spreadsheets and email."
              did="I mapped how analysts really worked, and designed one place around the decisions they were making."
              changed="A daily task went from 30 to 60 minutes to under 10, with full adoption across the analyst group."
            />
          </Reveal>

          <MetaStrip
            items={[
              {
                label: "TIMEFRAME",
                value: "Discovery through launch, 2021 to 2022",
              },
              {
                label: "MY ROLE",
                value:
                  "Sole Product Designer. Discovery, IA, interaction design, usability sessions, handoff",
              },
              {
                label: "WORKED WITH",
                value: "Product Owner, engineering team, credit analysts",
              },
              {
                label: "TOOLS",
                value: "Axure, then Figma, FigJam, Miro, Jira, Confluence",
              },
            ]}
          />

          <MetricBand
            metrics={[
              {
                figure: "Under 10 min",
                caption: "A daily task that used to take 30 to 60",
              },
              {
                figure: "Measured, not guessed",
                caption: "Journey maps quantified where the time went",
              },
              {
                figure: "Full adoption",
                caption: "Across the analyst group, with onboarding docs",
              },
            ]}
          />

          <ProseSection heading="What was actually happening">
            Analysts were running credit review, deal intake and rating
            committee prep across documents, spreadsheets and email. No single step was broken, so nobody had ever filed it as a problem. The time was getting lost in between the steps, moving memos and approvals by email and analysis sitting in local files.
          </ProseSection>

          <DiagramFrame
            caption="Where the work actually lived before"
            topLabel="4 PLACES, NO SHARED STATE"
            bottomNote="Nothing connects these. Memo versions and approvals moved by email, and analysis lived in local files, so the process had no shared state."
          >
            <FragmentedWorkflow />
          </DiagramFrame>

          <PullQuote
            quote="They were living in a fragmented world so to speak. The software was slowing them down."
            attribution="A design colleague who worked alongside me on this platform, close to the end users. Shared with permission, name withheld by request."
          />

          <ProseSection heading="How I framed it">
            I didn't speak the analysts' language at first, so I sat with them and learned how they
            actually worked before I trusted my own screens. I ran multi week discovery workshops with analysts and Product Owners
            and mapped the process people actually followed day to day, which was different from the one on paper. Then I built journey maps that showed where the hour went, across correspondence, form completion, data logging and analysis. Once we could see which part was eating most of the time, it was pretty clear what had to go in the MVP, and the conversation stopped being about opinions.
          </ProseSection>

          <PullQuote
            quote="He has a real knack for gathering requirements and turning them into stunning designs complete with interaction diagrams that take a lot of the pain out of implementation."
            attribution="Will Bowers, Staff Software Engineer. Worked with Dan on the same team."
          />

          <ProseSection heading="The decision I would defend">
            The safe option was to copy the existing process into software, it would have
            shipped fast and saved almost nothing. I argued for designing
            around the decisions analysts were actually making, and for
            supporting both the straight path and the one that jumps around,
            since analyst work rarely goes in a straight line. The journey
            maps are what won that argument, without the numbers it would have
            been my opinion against theirs.
          </ProseSection>

          <ProseSection heading="Working with engineering">
            I was with the team from sprint 1 and delivered MVP screens while the backend
            was being built, instead of handing over a finished spec at the
            end. We ran moderated usability sessions at MVP and a few more
            after launch, so wrong assumptions got fixed early while it was
            still cheap to fix them.
          </ProseSection>

          <ProseSection heading="Where it landed">
            A daily task that took 30 to 60 minutes of manual work came down to
            under 10 minutes in the delivered application, with full adoption
            across the analyst group, supported by onboarding documentation I
            wrote and maintained.
          </ProseSection>

          <div className="mt-8 border-t border-rule-strong pt-8">
            <p className="text-[12px] leading-[1.5] text-caption">
              AI: none. This work ran 2021 to 2022, before any of my AI workflow.
            </p>
            <p className="mt-3 text-[12px] leading-[1.5] text-caption">
              Work shown is redrawn and abstracted. No confidential assets, screens
              or client data are reproduced.
            </p>
          </div>
        </div>
      </Shell>
    </section>
  );
}

/* ─── Design System Platform ───────────────────────────────────────────── */

export function DesignSystemPlatform() {
  return (
    <section className="py-14 md:py-20">
      <Shell>
        <div className="flex flex-col gap-16">
          <Reveal>
            <Eyebrow>CASE STUDY 02&nbsp;&nbsp;·&nbsp;&nbsp;ENTERPRISE DESIGN SYSTEMS</Eyebrow>
            <TagChips tags={cardFor("enterprise-design-system").tags} className="mt-4" />
            <h1 className="mt-5 max-w-[18ch] font-serif font-semibold text-heading text-[42px] leading-[1.1] sm:text-[50px] md:text-[62px]">
              One source of truth for 3 audiences
            </h1>
            <p className="mt-5 max-w-[800px] text-[18px] leading-[1.65] text-body">
              At Moody's Ratings I owned the design side of an internal design system, and
              pushed it from a component library into one shared place that
              designers, developers and Product Owners all worked from. What I
              measured it by was whether a developer starting a new
              application could start from something real instead of a blank
              file, the number of components never mattered much.
            </p>
            <Summary
              problem="Designers, developers and Product Owners had 3 versions of the truth, and they kept drifting apart."
              did="I owned the design side, set up the tokens in 3 tiers, and kept pushing for one shared place."
              changed="It grew from 15 to 57 components, and a new application starts from a real app shell instead of a blank file."
            />
          </Reveal>

          <MetaStrip
            items={[
              { label: "TIMEFRAME", value: "2020 to 2026, ongoing ownership" },
              {
                label: "MY ROLE",
                value:
                  "Design System Lead and Art Director. Token architecture, component ownership, usage guidance, critique facilitation",
              },
              {
                label: "WORKED WITH",
                value:
                  "Lead design system engineer, design partner, designers, developers, Product Owners",
              },
              {
                label: "TOOLS",
                value: "Figma, FigJam, Axure, Angular, Tailwind, VS Code, GitHub",
              },
            ]}
          />

          <MetricBand
            metrics={[
              { figure: "15 to 57", caption: "Components, over 6 years", large: true },
              { figure: "400+", caption: "Published token variables", large: true },
              {
                figure: "4 to 26",
                caption: "Designers the system supported",
                large: true,
              },
            ]}
          />

          <ProseSection heading="The problem was never components">
            We had a library, but there was no one place to go. Designers worked in Figma,
            developers worked in code, and Product Owners had nowhere to look
            at all, so 3 groups had 3 versions of the truth and they kept
            drifting apart. Adding more components wouldn't have fixed that,
            the problem was where people went to find things.
          </ProseSection>

          <ProseSection heading="What I argued for, repeatedly">
            I pushed for one place where a designer could read the usage guidance, a
            developer could pull the source, and a Product Owner could see the
            pattern actually running. I wasn't the only one who wanted this
            and I didn't build it alone, but I kept bringing it up in meetings
            until it happened, and the live preview was the part I kept
            pushing for, because a screenshot only shows that a pattern exists
            and a running preview shows what it does.
          </ProseSection>

          <PullQuote
            quote="His combination of design systems expertise, visual design talent, and technical understanding made him an invaluable collaborator. Together, we modernized our design system and evolved it to support AI-enabled design."
            attribution="Tracy Nunnaley, Experience Design AVP, Design Systems at Moody's Ratings. My closest design partner on the system."
          />

          <ProseSection heading="The architecture decision">
            I set up the tokens in 3 tiers, primitive, semantic and typography, across
            more than 400 published variables. When the brand or theme
            changed, the change happened once at the primitive layer and
            carried through everywhere, instead of hunting through hard coded
            styles. That's why the system made it through a company wide
            rebrand without being rebuilt.
          </ProseSection>

          <ProseSection heading="Building inside a system I did not define">
            During the 2023 to 2024 rebrand I represented the technology design team in an
            effort that spanned roughly 15,000 people and several design
            teams. The brand guidance came down finished, and my job was to
            translate it into the system so product designers never had to
            think about it. It's different work from building a system
            yourself, you're working inside rules somebody else set, at a big
            scale, without breaking the teams that depend on you.
          </ProseSection>

          <ProseSection heading="Tables versus cards">
            Our users were analysts who live in spreadsheets, so tables felt familiar to
            them and we carried a table heavy pattern into most applications.
            When the task was scanning and comparing, cards worked better, so
            I pushed for cards there and wrote the guidance on when to use
            which. Which one to use came down to what the analyst was actually
            trying to do.
          </ProseSection>

          <ProseSection heading="Accessibility as a default, not a review step">
            I helped set WCAG 2.1 AA as the target and then built it into the components
            themselves, hand curating color contrast pair by pair, so
            contrast, focus states, ARIA labels and field validation came out
            right by default. I also set up an error pattern that uses more
            than one signal, field level messages that pair color with an
            icon, backed up by page level alerts. If accessibility depends on
            every designer remembering it, it gets missed, so it has to live
            in the component.
          </ProseSection>

          <DiagramFrame
            caption="The reusable app shell a new application starts from"
            topLabel="ONE SHELL, REUSED ACROSS APPLICATIONS"
            bottomNote="Every application started from this same shell."
          >
            <AppShell />
          </DiagramFrame>

          <ProseSection heading="Where it landed">
            A developer starting a new application no longer started from nothing.
            They set up their environment, went to the documentation site, chose
            an app shell that fit the use case, and pulled source alongside the
            designer working on the same pattern. Structure and setup were
            already decided, so the team started well into the build instead of from zero.
          </ProseSection>

          <p className="max-w-[800px] text-[16px] leading-[1.65] text-body">
            After 6 years I started over from a blank page.{" "}
            <a
              href="/design-system/"
              className="font-medium text-accent underline underline-offset-4 hover:text-accent-pressed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              FlumeKit is that design system, live and clickable.
            </a>
          </p>

          <div className="mt-8 border-t border-rule-strong pt-8">
            <p className="text-[13px] leading-[1.65] text-caption">
              The system and the documentation platform were team work, built with a lead
              design system engineer, a design partner I co-led the Figma
              migration with, and the designers who used it and pushed on it.
              My part was owning the design side, the token architecture, and
              pushing for one shared place.
            </p>
            <p className="mt-3 text-[12px] leading-[1.5] text-caption">
              AI: none in the system itself. Components, tokens and usage
              guidance were built by hand, first in Axure and then rebuilt in
              Figma, with the token architecture worked out over several
              iterations. Claude Code, run in a VS Code terminal, came in at the
              end, generating HTML prototypes against the finished system.
            </p>
            <p className="mt-3 text-[12px] leading-[1.5] text-caption">
              Work shown is redrawn and abstracted. No confidential assets,
              screens or client data are reproduced.
            </p>
          </div>
        </div>
      </Shell>
    </section>
  );
}

/* ─── Pitch Count App ──────────────────────────────────────────────────── */

const appScreens = [
  {
    key: "count",
    light: screenCountLight,
    dark: screenCountDark,
    caption: "Mid outing. The count, and what it costs in rest.",
    alt: "Count screen showing 34 pitches mid outing, with a rest day scale above the number.",
  },
  {
    key: "catcher",
    light: screenCatcherLight,
    dark: screenCatcherDark,
    caption: "Setting the catcher, one tap from the count.",
    alt: "Bottom sheet asking who is catching, listing the roster with innings caught.",
  },
  {
    key: "availability",
    light: screenAvailabilityLight,
    dark: screenAvailabilityDark,
    caption: "Who can pitch today, with rest days and the catcher rule applied.",
    alt: "Team availability list showing players available, resting until Tuesday, or ineligible after catching four innings.",
  },
  {
    key: "batting",
    light: screenBattingLight,
    dark: screenBattingDark,
    caption:
      "When we're batting. Balls, strikes and outs for the batter at the plate.",
    alt: "Batting screen showing three balls, two strikes and one out in the first inning.",
  },
];

function ScreenStrip() {
  // Hairline + drop shadow differ per mode; both layered into one box-shadow.
  const shadow =
    "shadow-[0_0_0_1px_rgba(27,32,39,0.10),0_12px_32px_rgba(0,0,0,0.12)] dark:shadow-[0_0_0_1px_rgba(255,255,255,0.10),0_12px_32px_rgba(0,0,0,0.35)]";

  return (
    <Reveal className="w-full">
      {/* Below 1024px: single centered column. 1024px+: four in a row, cells
          21.25% wide with a 5% gap, so 4×272 + 3×64 = 1280 at full width and
          everything scales proportionally when the content area is narrower. */}
      <div className="flex flex-col items-center gap-12 lg:grid lg:grid-cols-4 lg:items-start lg:gap-x-[5%] lg:gap-y-0">
        {appScreens.map((screen) => (
          <figure key={screen.key} className="w-[272px] lg:w-full">
            <img
              src={screen.light}
              alt={screen.alt}
              className={`block w-full rounded-[28px] dark:hidden ${shadow}`}
            />
            <img
              src={screen.dark}
              alt={screen.alt}
              className={`hidden w-full rounded-[28px] dark:block ${shadow}`}
            />
            <figcaption className="mt-4 text-[12px] leading-[1.5] text-caption">
              {screen.caption}
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="mt-6 text-[12px] leading-[1.5] text-caption">
        Real screens from the live app, with a demo roster. The visual direction
        was mine. Claude built it in Figma, and I corrected it.
      </p>
    </Reveal>
  );
}

export function PitchCountApp() {
  return (
    <section className="py-14 md:py-20">
      <Shell>
        <div className="flex flex-col gap-16">
          <Reveal>
            <Eyebrow>CASE STUDY 03&nbsp;&nbsp;·&nbsp;&nbsp;DESIGNING WITH AI</Eyebrow>
            <TagChips tags={cardFor("designing-with-ai").tags} className="mt-4" />
            <h1 className="mt-5 max-w-[18ch] font-serif font-semibold text-heading text-[42px] leading-[1.1] sm:text-[50px] md:text-[62px]">
              The roles collapsed. Mine did not.
            </h1>
            <p className="mt-5 max-w-[800px] text-[18px] leading-[1.65] text-body">
              A pitch count app for a youth baseball team, built in September 2026 and used
              at real games. The league caps how many pitches a kid can throw
              in a day and requires rest before he can pitch again, so a wrong
              count can forfeit the game and put a kid's arm at risk. It runs
              on a phone in the dugout, one handed, in the sun. It's one
              coach's tool for one team, I'm showing it for how it was built.
            </p>
            <Summary
              problem="Pitch counts and rest days were tracked on paper and from memory, and a wrong count can put a kid's arm at risk."
              did="I made every scope and rules call and tested it at games, Claude did the building."
              changed="34 tickets shipped in 11 days, and it's live and in use at real games."
            />
          </Reveal>

          <MetaStrip
            items={[
              { label: "TIMEFRAME", value: "11 days, September 2026" },
              {
                label: "MY ROLE",
                value:
                  "Product owner and designer. Every scope and rules call, design direction, and field testing",
              },
              {
                label: "WORKED WITH",
                value: "Claude in chat, and Claude Code",
              },
              {
                label: "TOOLS",
                value:
                  "Figma, Notion, GitHub, VS Code, Google Sheets, Claude, Claude Code",
              },
            ]}
          />

          <MetricBand
            metrics={[
              {
                figure: "47",
                caption: "Tickets written, each with its own intent file",
                large: true,
              },
              { figure: "34", caption: "Shipped in 11 days", large: true },
              {
                figure: "3",
                caption: "Top priority bugs caught before a game",
                large: true,
              },
            ]}
          />

          <ScreenStrip />

          <ProseSection heading="What it replaced">
            Before the app it was a paper scorebook, a handheld umpire clicker, and the
            rest day math done from memory. The cap and the rest days both
            depend on the count, so the math runs on every pitch, while
            someone is talking to you and the next batter is walking up.
          </ProseSection>

          <ProseSection heading="9 roles, 3 participants">
            On a normal team this would be 9 people, product owner, UX designer, design
            systems, business analyst, front end engineer, QA, independent
            verification, accessibility and field testing. Here it was 3, me,
            Claude in chat and Claude Code. They did the building and I made
            the decisions, neither of them made a scope call or signed
            anything off.
          </ProseSection>

          <Reveal className="w-full">
            <h2 className="max-w-[800px] font-sans font-semibold text-[20px] leading-[1.4] text-heading">
              Where I overruled it, and where it overruled me
            </h2>
            <p className="mt-3.5 max-w-[800px] text-[16px] leading-[1.65] text-body">
              Claude built the design system in Figma, 12 component sets and 74
              states in light and dark, with every color an alias and no raw hex
              anywhere. I set the direction and corrected it when it drifted, I restructured the token system to match a standard I'd used at work, and moved a control to where I actually looked for it instead of where the categories said it belonged. I also said no to a backup it suggested before a bulk write, it wasn't worth the time there.
            </p>
            <p className="mt-4 max-w-[800px] text-[16px] leading-[1.65] text-body">
              It overruled me once, and it had the numbers. I picked a dark mode blue that
              measured 1.88:1 against its own background, the label would have
              been readable but the button would have had no visible edge. A
              different step in the scale passed both.
            </p>
          </Reveal>

          <Reveal className="w-full">
            <h2 className="max-w-[800px] font-sans font-semibold text-[20px] leading-[1.4] text-heading">
              One correction, from the commit history
            </h2>
            <div className="mt-5 grid max-w-[1040px] grid-cols-1 gap-5 md:grid-cols-2">
              <figure className="rounded-[4px] border border-hairline bg-panel p-6">
                <figcaption className="text-[12px] uppercase leading-[1.5] tracking-[0.06em] text-caption">
                  Claude's first version · CHALK-151
                </figcaption>
                <blockquote className="mt-3 text-[15px] leading-[1.65] text-body">
                  "So the card is present in both states rather than only during a
                  game, and Share stays reachable on a day with no game, where the
                  card reads No game scheduled today."
                </blockquote>
              </figure>
              <figure className="rounded-[4px] border border-accent/60 bg-panel p-6">
                <figcaption className="text-[12px] uppercase leading-[1.5] tracking-[0.06em] text-accent">
                  After my correction · CHALK-151 revised
                </figcaption>
                <blockquote className="mt-3 text-[15px] leading-[1.65] text-body">
                  "Share availability is about the roster today against whatever
                  comes next. Dan sends it after a game AND on a Friday when someone
                  asks who is good for Saturday."
                </blockquote>
              </figure>
            </div>
            <p className="mt-5 max-w-[800px] text-[16px] leading-[1.65] text-body">
              Claude tied Share to the game, which made sense on paper, but I send
              availability on Fridays too when someone asks who's good for
              Saturday, so it belongs with the roster, and a day with no game
              shouldn't need a card just to hold a button.
            </p>
          </Reveal>

          <ProseSection heading="Intent before code">
            Every ticket went through the same loop, about 40 times in 11 days. I'd see a
            problem, on the field or while using it, and describe it in my own
            words. Claude wrote an intent file with the problem, the decisions
            and who made them, and how it would be checked, and I corrected
            anything that read like Claude's understanding instead of mine.
            Claude Code built it and proved each test could fail, Claude
            checked the live app and not just the build report, and then I
            tested it on my phone at a game. Notion was the board, with
            backlog, ready, in progress, blocked and done, and the intent
            files live in git, so every decision has a date and a history.
          </ProseSection>

          <DiagramFrame
            caption="One pass per ticket. It ran about 40 times in 11 days."
            topLabel="THE LOOP"
            bottomNote="Dan decides, corrects, and is the only one who can test it where it is used. Claude in chat and Claude Code execute. Neither decides scope, and neither signs anything off."
          >
            <TheLoop />
          </DiagramFrame>

          <ProseSection heading="A green check is not evidence">
            6 times a test passed while looking at the wrong thing. A stale
            local server serving an old build. A check reading the previous frame.
            A syntax checker parsing a 743 byte file instead of the 89 KB one,
            which let 2 edits through with unbalanced braces.
          </ProseSection>

          <PullQuote
            quote="A check you have not seen fail is not a check."
            attribution="The rule Claude Code wrote for itself, after the sixth time."
          />

          <ProseSection heading="Only one of us could go outside">
            The data model was wrong, and only using it at a game showed it. The app
            tracked players and pitch counts, but a game is a string of
            moments, who is pitching right now, who is catching, which inning.
            The rule that matters most, that a catcher who has caught more
            than 3 innings can't pitch after, is about a moment, and the app
            had nowhere to put it. None of the tools caught that, I caught it
            standing in the dugout.
          </ProseSection>

          <ProseSection heading="Where it landed">
            Live and used at real games, for one team. Some of the sharpest bugs I found
            myself just using it, the tooling missed them. It cost 2 Claude
            subscriptions, a domain and 11 evenings. I wouldn't read speed
            into it, it was one project in a domain I already knew, with scope
            I fully controlled. What it showed me is where the line is, Claude
            can build almost everything, but deciding and testing it out in
            the real world are still on me.
          </ProseSection>

          <div className="mt-8 border-t border-rule-strong pt-8">
            <p className="text-[12px] leading-[1.5] text-caption">
              AI: Claude in chat wrote the intent files and checked the live app,
              Claude Code wrote the code and the tests. Every scope and rules
              call, the design direction and the field testing were mine.
            </p>
            <p className="mt-3 text-[12px] leading-[1.5] text-caption">
              Screenshots use a demo roster, and no real team or player names
              appear anywhere in this case study.
            </p>
          </div>
        </div>
      </Shell>
    </section>
  );
}


/* ─── Case Study 04: Field reporting app ──────────────────────────────── */

function FieldScreenStrip() {
  const picks = [foremanPhone[0], foremanPhone[2], foremanPhone[3], foremanPhone[7]];
  return (
    <Reveal className="w-full">
      <div className="flex flex-col items-center gap-12 lg:grid lg:grid-cols-4 lg:items-start lg:gap-x-[5%] lg:gap-y-0">
        {picks.map((s) => (
          <figure key={s.label} className="w-[272px] lg:w-full">
            <img
              src={s.src}
              alt={s.alt}
              width={s.w}
              height={s.h}
              loading="lazy"
              className={`block h-auto w-full ${screenShadow}`}
            />
            <figcaption className="mt-4 text-[12px] leading-[1.5] text-caption">
              {s.label}
            </figcaption>
          </figure>
        ))}
      </div>
    </Reveal>
  );
}

function OfficeScreen() {
  const s = officeDesktop[0];
  return (
    <Reveal className="w-full">
      <figure>
        <img
          src={s.src}
          alt={s.alt}
          width={s.w}
          height={s.h}
          loading="lazy"
          className={`block h-auto w-full ${screenShadow}`}
        />
        <figcaption className="mt-4 text-[12px] leading-[1.5] text-caption">
          Office dashboard · {s.label}
        </figcaption>
      </figure>
    </Reveal>
  );
}

export function FieldReportApp() {
  return (
    <section className="py-14 md:py-20">
      <Shell>
        <div className="flex flex-col gap-16">
          <Reveal>
            <Eyebrow>CASE STUDY 04&nbsp;&nbsp;·&nbsp;&nbsp;CLIENT WORK</Eyebrow>
            <TagChips tags={cardFor("field-reporting-app").tags} className="mt-4" />
            <h1 className="mt-5 max-w-[18ch] font-serif font-semibold text-heading text-[42px] leading-[1.1] sm:text-[50px] md:text-[62px]">
              The report was never the problem. Sharing it was.
            </h1>
            <p className="mt-5 max-w-[800px] text-[18px] leading-[1.65] text-body">
              A commercial construction subcontractor in Charlotte, with about 10
              staff, 3 foremen running daily crews and 7 active job sites. The
              owner wanted a written end-of-day report from every foreman, every
              workday, with photos filed into each job's folder. I designed and
              built it end to end, from the first plan to a real report sent from
              a company iPhone in 6 days.
            </p>
            <Summary
              problem="Every end-of-day report came in as a text, and the general contractor expects a PDF."
              did="I designed and built the app end to end, and tested it as a foreman on a real iPhone."
              changed="A report is now a one-tap PDF, 6 days after the first plan. A pilot with one foreman is next."
            />
          </Reveal>

          <MetaStrip
            items={[
              { label: "TIMEFRAME", value: "6 days, October 2026" },
              {
                label: "MY ROLE",
                value:
                  "Sole designer and builder. Discovery, design, the working app, Microsoft 365 setup, device rollout, testing",
              },
              {
                label: "WORKED WITH",
                value:
                  "The Owner, the Operations Manager as product owner, and Claude in the desktop app",
              },
              {
                label: "TOOLS",
                value: "Figma, Claude, GitHub, Microsoft 365, SharePoint, Apple Business",
              },
            ]}
          />

          <MetricBand
            metrics={[
              {
                figure: "6",
                caption: "Days from the first plan to a real report on a company iPhone",
                large: true,
              },
              { figure: "171", caption: "Automated checks passing before rollout", large: true },
              {
                figure: "0",
                caption: "New paid software. It runs on the Microsoft 365 they already had",
                large: true,
              },
            ]}
          />

          <FieldScreenStrip />

          <ProseSection heading="Before: paper, then a text thread">
            It started on paper, with forms the foremen filled out. Then everyone
            moved to text messages, so every report arrived as a text and sat on
            the Owner's phone among everything else. Nobody could see at a glance
            who had reported, or what a site needed tomorrow.
          </ProseSection>

          <ProseSection heading="The real problem was the general contractor">
            Every general contractor expects a simple PDF report for their
            project, and there was no way to turn a thread of texts from 3
            foremen into one. Now the Owner opens a report on his phone, iPad or
            computer, taps Download PDF, and sends it to the GC by text or email.
          </ProseSection>

          <ProseSection heading="Listening between the lines">
            The Operations Manager owned the ask. Most of the requirements came
            through texts and conversations, so I listened for the pain points
            underneath and asked leading questions until the brief was clear. A
            foreman had to finish in under 3 minutes on a phone, talking instead
            of typing, with tap targets big enough for gloves. It had to use the
            Microsoft accounts they already had, with no new logins, and file
            everything into the job folders the office already used. A paid field
            reporting app was considered and turned down.
          </ProseSection>

          <ProseSection heading="Pick a job, don't type it">
            The Operations Manager first wanted foremen to type the job name. Two
            foremen typing the same job two slightly different ways would create
            two jobs and split one project's reports across two folders. I
            suggested a pre-filled job list instead, since picking is faster than
            typing and can't produce a typo. After seeing it, she said it was
            better than she had imagined. New jobs take a few seconds to add from
            the office dashboard, and a foreman can request one that's missing,
            which the office approves or merges.
          </ProseSection>

          <ProseSection heading="A rapid assessment, on my phone">
            I designed in Figma first, set up a small design system Claude could
            reuse, and turned the screens into a clickable prototype on my phone
            and an iPad. When the Owner came by, I handed him my phone and asked
            him to be a foreman and fill out a report. He found the voice-to-text
            hint under the fields on his own and used it. When he got to photos,
            he said he sometimes shoots video, because it shows the work better.
            Video was in the app the same day: up to 5 videos per report, 3
            minutes each, alongside up to 30 photos.
          </ProseSection>

          <ProseSection heading="What got cut">
            Hours and crew count were added early, then cut by the Operations
            Manager to keep the report under 3 minutes. Yes and no answers became
            buttons, after a test showed that tapping No opened the keyboard.
            Each answer now redraws only its own card, because before the fix the
            page could jump 170 pixels under the user's thumb.
          </ProseSection>

          <ProseSection heading="One app, two jobs">
            Foremen get a short report: date, job, work done as a numbered list,
            3 yes or no checks for materials, delays and safety, tomorrow's plan,
            and photos and videos. A forgotten day can be sent up to 30 days late,
            and the office sees it marked as late. The office gets a dashboard:
            who reported today and who hasn't, what each site needs, every report
            with search and filters, the job list, and a weekly view of who
            reported each day.
          </ProseSection>

          <OfficeScreen />

          <ProseSection heading="Inside their Microsoft 365">
            Everyone signs in with the Microsoft account they already use for
            email. Reports, photos and videos live in their own SharePoint, filed
            into the existing job folders, so their data never leaves their
            tenant. What each person sees comes from their Microsoft job title, so
            a new foreman lands on the right screen without any setup. Dynamic
            groups would have needed a paid tier, and reading the job title gave
            the same result for free. Apple Business puts the app on company
            iPhones and iPads as a home screen icon, with no App Store.
          </ProseSection>

          <ProseSection heading="Testing it as a foreman">
            The automated checks only prove the code does what it's supposed to, they
            can't tell you what it's like to fill out a report at the end of a long day on a job
            site. So I enrolled a real company iPhone through Apple Business, set
            it up the way a foreman's phone would be, and signed in with a
            dedicated test account through Microsoft Authenticator. Then I used it
            the way a foreman would, looking for anything slow, confusing or easy
            to get wrong, including going back to send a report for a day I had
            missed. I sent a real report with photos and a video, and it appeared
            on the office dashboard right away, filed in the right job folder.
            That pass found a couple of bugs the automated checks hadn't. Once
            they were fixed and the test data was cleared out, it went to the
            company's phones.
          </ProseSection>

          <ProseSection heading="Where it landed">
            A working first version, tested end to end and deployed to the
            company's phones. 126 automated checks across phone, iPad and
            desktop, and 45 more against a simulated Microsoft and SharePoint. An
            independent QA pass found more than 10 issues, all fixed, including
            reports lost when a phone's storage was full and drafts wiped at
            midnight. A pilot with one foreman is next, so there are no usage
            numbers yet, and I won't claim any until there are.
          </ProseSection>

          <Reveal>
            <a
              href="/field-report/"
              className="group inline-flex min-h-[44px] items-center gap-2 text-[16px] font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              See every screen
              <ArrowRight
                width={18}
                height={18}
                strokeWidth={2}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5"
              />
            </a>
          </Reveal>

          <div className="mt-8 border-t border-rule-strong pt-8">
            <p className="text-[13px] leading-[1.65] text-caption">
              Designed in Figma and built with Claude in the desktop app. Client
              work shared without the client's name. The screens use an invented
              company, Ridgeline Interiors, with invented people and jobs.
            </p>
            <p className="mt-3 text-[12px] leading-[1.5] text-caption">
              AI: Claude in the desktop app wrote the code and the automated
              checks. The brief, the job list decision, the design in Figma, and
              testing it as a foreman on a real iPhone were mine.
            </p>
          </div>
        </div>
      </Shell>
    </section>
  );
}

/* ─── Work cards, chips, menu ──────────────────────────────────────── */

// FlumeKit first, then the case studies in order. This order also drives the "Next" link on each page.
export const workCards = [
  {
    id: "flumekit",
    href: "/design-system/",
    heading: "Design System · FlumeKit",
    tags: ["Design systems", "Figma and React", "Accessibility", "Live and clickable"],
    line: "21 components and a working concept product, built from a blank page in Figma and React",
  },
  {
    id: "analyst-platform",
    href: "/work/analyst-platform/",
    heading: "Case Study 01 · Analyst platform",
    tags: ["Financial services", "Internal tooling", "Regulated workflows", "Sole designer"],
    line: "A daily task cut from 30 to 60 minutes to under 10, with full analyst adoption",
  },
  {
    id: "enterprise-design-system",
    href: "/work/enterprise-design-system/",
    heading: "Case Study 02 · Enterprise design system",
    tags: ["Design systems", "Tokens", "Accessibility", "Angular and Tailwind"],
    line: "15 to 57 components, 400+ tokens, supporting 4 to 26 designers",
  },
  {
    id: "designing-with-ai",
    href: "/work/designing-with-ai/",
    heading: "Case Study 03 · Designing with AI",
    tags: ["AI-assisted build", "Claude and Claude Code", "0 to 1", "Field tested"],
    line: "34 tickets shipped in 11 days, live and in use at real games",
  },
  {
    id: "field-reporting-app",
    href: "/work/field-reporting-app/",
    heading: "Case Study 04 · Field reporting app",
    tags: ["Client project", "Field operations", "Microsoft 365", "0 to 1"],
    line: "From a text thread to a one-tap PDF for the general contractor, designed and shipped in 6 days",
  },
];

/** Always look a card up by its id, never by its place in the list. */
export function cardFor(id: string) {
  const card = workCards.find((c) => c.id === id);
  if (!card) throw new Error(`No work card called ${id}`);
  return card;
}

export function TagChips({ tags, className = "" }: { tags: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {tags.map((t) => (
        <li
          key={t}
          className="rounded-[4px] bg-muted-fill px-2.5 py-1 text-[12px] leading-[1.4] text-body"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

const menuLinks: { label: string; href: string; external?: boolean }[] = [
  { label: "Work", href: "/#work" },
  { label: "Recommendations", href: "/recommendations/" },
  { label: "Contact", href: "/#contact" },
  // Opens the PDF in a new tab. No download attribute, so it shows inline.
  { label: "Resume", href: "/Dan_Kachula_Resume.pdf", external: true },
];

/** The bar on top of every page. The light and dark switch sits on its right side. */
export function TopBar({ back = false }: { back?: boolean }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const bar = useRef<HTMLElement>(null);
  const here = typeof window === "undefined" ? "" : window.location.pathname;
  const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); button.current?.focus(); } };
    const away = (e: Event) => { if (!bar.current?.contains(e.target as Node)) setOpen(false); };
    window.addEventListener("keydown", key);
    window.addEventListener("pointerdown", away);
    window.addEventListener("focusin", away);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("pointerdown", away);
      window.removeEventListener("focusin", away);
    };
  }, [open]);
  const link = (l: (typeof menuLinks)[number], className: string) => (
    <a
      href={l.href}
      onClick={() => { setOpen(false); revealAll(); }}
      aria-current={l.href === here ? "page" : undefined}
      {...(l.external ? { target: "_blank", rel: "noopener" } : {})}
      className={`${className} ${focus} inline-flex items-center gap-1.5 text-[14px] transition-colors hover:text-accent ${l.href === here ? "text-accent" : "text-body"}`}
    >
      {l.label}
      {l.external && <NewTabIcon size={12} />}
    </a>
  );
  return (
    <nav ref={bar} aria-label="Main" className="sticky top-0 z-40 border-b border-hairline bg-panel">
      <div className="mx-auto flex h-14 w-full max-w-[1440px] items-center justify-between gap-4 pl-6 pr-[88px] sm:pl-10 sm:pr-[180px] lg:pl-20">
        {back ? (
          <a href="/#work" className={`${focus} inline-flex min-h-[44px] items-center gap-2 text-[14px] text-body transition-colors hover:text-accent`}>
            <ArrowLeft width={16} height={16} strokeWidth={2} aria-hidden="true" />
            All work
          </a>
        ) : (
          <a href="/" className={`${focus} inline-flex min-h-[44px] items-center font-serif text-[18px] font-semibold text-heading`}>Dan Kachula</a>
        )}
        <ul className="hidden items-center gap-7 md:flex">
          {menuLinks.map((l) => <li key={l.label}>{link(l, "min-h-[44px]")}</li>)}
        </ul>
        <button
          ref={button}
          type="button"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen(!open)}
          className={`${focus} inline-flex min-h-[44px] items-center gap-2 text-[14px] text-body md:hidden`}
        >
          Menu
          {open ? <X width={16} height={16} strokeWidth={2} aria-hidden="true" /> : <Menu width={16} height={16} strokeWidth={2} aria-hidden="true" />}
        </button>
      </div>
      <ul id="site-menu" hidden={!open} className="absolute inset-x-0 top-full border-b border-hairline bg-panel px-6 py-2 shadow-[0_12px_24px_rgba(0,0,0,0.12)] sm:px-10 md:hidden">
        {menuLinks.map((l) => <li key={l.label} className="border-t border-hairline first:border-t-0">{link(l, "min-h-[52px] w-full")}</li>)}
      </ul>
    </nav>
  );
}

/** Page frame: texture, light and dark switch, top bar. */
export function Page({ back, children }: { back?: boolean; children: React.ReactNode }) {
  const { isDark, toggle } = useDarkMode();
  useInitialHashScroll();
  return (
    <div className="relative min-h-screen w-full">
      {/* Fixed grid-paper texture, behind all content, hidden from screen readers */}
      <div aria-hidden="true" className="page-texture" />
      <DarkModeToggle isDark={isDark} toggle={toggle} />
      <TopBar back={back} />
      <main>{children}</main>
    </div>
  );
}

/** The end of a case study: the next one, or FlumeKit after the last. */
export function NextUp({ id }: { id: string }) {
  const at = workCards.findIndex((c) => c.id === id);
  const next = workCards[(at + 1) % workCards.length];
  return (
    <section className="border-t border-rule-strong">
      <Shell>
        <a href={next.href} className="group block py-14 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
          <span className="block text-[13px] text-caption">Next</span>
          <span className="mt-2 flex items-center justify-between gap-6">
            <span className="font-serif text-[26px] font-semibold leading-[1.2] text-heading transition-colors group-hover:text-accent md:text-[30px]">{next.heading}</span>
            <ArrowRight width={26} height={26} aria-hidden="true" className="card-nudge shrink-0 text-accent" />
          </span>
        </a>
      </Shell>
    </section>
  );
}

/* ─── Deep links ───────────────────────────────────────────────────────── */

/**
 * The page is built by React after the browser has already tried to jump to
 * the #section in the URL, so on a fresh load the jump finds nothing and the
 * visitor lands at the top. Re-run the jump once the page exists, and again
 * once images have loaded, since the screenshots push sections down.
 */
function useInitialHashScroll() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const jump = () => {
      const el = document.getElementById(id);
      if (!el) return;
      revealAll();
      el.scrollIntoView({ block: "start", behavior: "instant" as ScrollBehavior });
    };
    const frame = requestAnimationFrame(jump);
    if (document.readyState !== "complete") {
      window.addEventListener("load", jump, { once: true });
    }
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("load", jump);
    };
  }, []);
}
