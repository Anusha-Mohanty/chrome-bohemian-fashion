import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import type { CSSProperties } from "react";

import chromeInterior from "@/assets/chrome-interior.jpg";
import customsDetail from "@/assets/customs-detail.jpg";
import heroLoop from "@/assets/store-walkthrough-loop.mp4.asset.json";
import heroStore from "@/assets/hero-store.jpg";
import look01 from "@/assets/look-01.jpg";
import look02 from "@/assets/look-02.jpg";
import look03 from "@/assets/look-03.jpg";
import look04 from "@/assets/look-04.jpg";
import { HeroTitle3D } from "@/components/site/HeroTitle3D";
import { Reveal } from "@/components/site/Reveal";
import { useScrollProgress } from "@/hooks/use-scroll-progress";

const DESCRIPTION =
  "Grunge, futurist streetwear and custom collections in a chrome-clad store in Indiranagar, Bengaluru. Scroll the looks, then come see them in person.";

const DIRECTIONS_URL =
  "https://www.google.com/maps/search/?api=1&query=Bohemian+Clothings+Indiranagar+Bengaluru";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bohemian Clothings — Grunge Futurist Streetwear, Indiranagar Bengaluru" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "Bohemian Clothings — Grunge Futurist Streetwear, Indiranagar BLR" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const LOOKS = [
  { src: look01, no: "01", name: "SHRED KNIT", note: "Washed black / waxed denim", alt: "Model in a shredded black knit, chunky silver chain and baggy waxed denim" },
  { src: look02, no: "02", name: "MIRROR BOMBER", note: "Big shoulders / silver mesh", alt: "Model in an oversized black bomber, silver mesh top and platform boots by a chrome wall" },
  { src: look03, no: "03", name: "NIGHT TRENCH", note: "Tech trench / hardware", alt: "Model in a floor-length black technical trench with silver buckles" },
  { src: look04, no: "04", name: "STUD VEST", note: "Hand-studded leather / parachute pants", alt: "Model in a studded custom leather vest and parachute trousers on a steel bench" },
] as const;

const MANIFESTO =
  "Not a mall. Not a mood board. A chrome room in Indiranagar where grunge meets the future after dark — shredded, stacked, oversized, and loud on purpose.".split(
    " ",
  );

const TICKER = ["GRUNGE", "FUTURE WEAR", "CHROME EVERYTHING", "CUSTOMS", "INDIRANAGAR BLR", "OG RAP ONLY"];

function Index() {
  return (
    <main className="relative bg-background text-foreground">
      <div className="grain pointer-events-none fixed inset-0 z-40" aria-hidden="true" />
      <Nav />
      <Hero />
      <Ticker />
      <Manifesto />
      <Lookbook />
      <Customs />
      <Store />
      <Footer />
    </main>
  );
}

function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-30 flex items-center justify-between px-4 py-4 mix-blend-difference sm:px-8">
      <a href="#top" className="font-display text-xl tracking-wide text-foreground">
        BOHEMIAN<span className="text-volt">*</span>CLOTHINGS
      </a>
      <nav className="flex items-center gap-4 font-mono text-[11px] tracking-[0.2em] text-foreground uppercase sm:gap-8">
        <a href="#looks" className="chrome-hover hidden sm:block">
          Looks
        </a>
        <a href="#customs" className="chrome-hover hidden sm:block">
          Customs
        </a>
        <a href="#store" className="chrome-hover border border-foreground px-3 py-1.5 transition-colors hover:border-chrome">
          Visit
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  const ref = useScrollProgress<HTMLElement>("exit");
  return (
    <section id="top" ref={ref} className="relative h-[100svh] min-h-[36rem] overflow-hidden">
      <div
        className="absolute inset-0 will-change-transform"
        style={{ transform: "scale(calc(1.05 + var(--p, 0) * 0.25))", opacity: "calc(1 - var(--p, 0) * 0.6)" }}
      >
        <img
          src={heroStore}
          alt="Two models in layered black streetwear inside the chrome-walled Bohemian Clothings store"
          fetchPriority="high"
          width={1792}
          height={1008}
          className="absolute inset-0 size-full object-cover"
        />
        <video
          src={heroLoop.url}
          poster={heroStore}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          className="absolute inset-0 size-full object-cover motion-reduce:hidden"
        />
      </div>
      <div className="absolute inset-0 bg-background/45" />
      <div className="absolute inset-0 bg-linear-to-b from-background/40 via-transparent to-background" />
      <div className="scanlines absolute inset-0" aria-hidden="true" />

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <HeroTitle3D text="Bohemian" label="Bohemian Clothings" />
        <p
          className="chrome-text chrome-glint mt-[1vw] font-display text-[6.2vw] leading-none tracking-[0.62em] uppercase"
          style={{ marginRight: "-0.62em" }}
          aria-hidden="true"
        >
          Clothings
        </p>
      </div>

      <div className="absolute top-24 left-4 font-mono text-[10px] tracking-[0.3em] text-chrome uppercase sm:left-8">
        <p>12.97°N 77.64°E</p>
        <p className="text-volt">Indiranagar / BLR</p>
      </div>
      <div
        className="absolute inset-x-0 bottom-0 px-4 pb-20 sm:px-8 sm:pb-10"
        style={{ transform: "translateY(calc(var(--p, 0) * -120px))" }}
      >
        <p className="font-mono text-[11px] tracking-[0.3em] text-foreground uppercase">
          Grunge <span className="text-volt">×</span> futurism <span className="text-volt">×</span> customs
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <a
            href="#looks"
            className="chrome-surface sheen-sweep inline-flex items-center gap-2 px-5 py-3 font-mono text-xs font-bold tracking-[0.2em] uppercase transition-transform hover:-translate-y-0.5"
          >
            See the looks <ArrowDown className="size-4" />
          </a>
          <a
            href={DIRECTIONS_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 border border-foreground/40 px-5 py-3 font-mono text-xs font-bold tracking-[0.2em] text-foreground uppercase backdrop-blur-sm transition-all hover:border-chrome hover:shadow-(--glow-chrome) sheen-sweep"
          >
            <MapPin className="size-4" /> Find the store
          </a>
        </div>
      </div>
    </section>
  );
}

function Ticker() {
  const items = [...TICKER, ...TICKER];
  return (
    <div className="chrome-surface relative z-10 -rotate-1 overflow-hidden py-3" aria-hidden="true">
      <div className="animate-marquee flex w-max">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0">
            {items.map((t, i) => (
              <span key={i} className="flex items-center font-display text-2xl tracking-wide uppercase sm:text-3xl">
                <span className="px-5">{t}</span>
                <span className="text-base">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Manifesto() {
  const ref = useScrollProgress<HTMLElement>("through");
  return (
    <section ref={ref} className="mx-auto max-w-6xl px-4 py-32 sm:px-8 sm:py-48">
      <p className="mb-8 font-mono text-[11px] tracking-[0.3em] text-volt uppercase">/ 001 — what this is</p>
      <p className="chrome-text font-display text-4xl leading-[1.05] uppercase sm:text-6xl lg:text-7xl">
        {MANIFESTO.map((word, i) => (
          <span
            key={i}
            style={
              {
                opacity: `clamp(0.14, calc((var(--p, 0) - 0.18) * ${MANIFESTO.length * 2.2} - ${i}), 1)`,
              } as CSSProperties
            }
          >
            {word}{" "}
          </span>
        ))}
      </p>
    </section>
  );
}

function Lookbook() {
  const ref = useScrollProgress<HTMLElement>("pin");
  return (
    <section id="looks" ref={ref} className="relative h-[380vh]">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        <div className="flex items-end justify-between px-4 pb-5 sm:px-8">
          <h2 className="chrome-text chrome-glint font-display text-5xl leading-none uppercase sm:text-7xl">
            Lookbook
          </h2>
          <p className="font-mono text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
            / 002 — keep scrolling →
          </p>
        </div>

        <div
          className="flex w-max gap-4 px-4 will-change-transform sm:gap-6 sm:px-8"
          style={{ transform: "translateX(calc(var(--p, 0) * (100vw - 100%)))" }}
        >
          {LOOKS.map((look, i) => (
            <figure
              key={look.no}
              className="chrome-edge sheen-sweep group relative h-[62svh] transition-shadow duration-500 hover:shadow-(--glow-chrome) w-[74vw] shrink-0 overflow-hidden sm:w-[38vw] lg:w-[29vw]"
              style={{ transform: `translateY(${i % 2 === 0 ? "0" : "2.5rem"})` }}
            >
              <img
                src={look.src}
                alt={look.alt}
                loading="lazy"
                className="size-full object-cover grayscale-[35%] transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-transparent" />
              <span className="absolute top-3 left-3 bg-volt px-2 py-0.5 font-mono text-[10px] font-bold tracking-widest text-accent-foreground">
                LOOK {look.no}
              </span>
              <figcaption className="absolute inset-x-0 bottom-0 p-4">
                <p className="chrome-text font-display text-3xl leading-none uppercase sm:text-4xl">{look.name}</p>
                <p className="mt-1 font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
                  {look.note}
                </p>
              </figcaption>
            </figure>
          ))}

          <div className="flex h-[62svh] w-[74vw] shrink-0 flex-col justify-center gap-4 sm:w-[38vw] lg:w-[29vw]">
            <p className="chrome-text font-display text-5xl leading-[0.9] uppercase sm:text-6xl">
              The rest is on the rail.
            </p>
            <a
              href="#store"
              className="inline-flex w-fit items-center gap-2 border-b border-volt pb-1 font-mono text-xs tracking-[0.2em] text-volt uppercase"
            >
              Come try it on <ArrowUpRight className="size-4" />
            </a>
          </div>
        </div>

        <div className="mx-4 mt-16 h-px bg-border sm:mx-8">
          <div className="h-full origin-left bg-volt" style={{ transform: "scaleX(var(--p, 0))" }} />
        </div>
      </div>
    </section>
  );
}

function Customs() {
  const ref = useScrollProgress<HTMLElement>("through");
  return (
    <section id="customs" ref={ref} className="relative overflow-hidden px-4 py-28 sm:px-8 sm:py-40">
      <p
        className="pointer-events-none absolute top-10 left-0 font-display text-[28vw] leading-none whitespace-nowrap text-foreground/5 uppercase"
        style={{ transform: "translateX(calc(var(--p, 0) * -30%))" }}
        aria-hidden="true"
      >
        Customs Customs
      </p>

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2 md:gap-16">
        <div
          className="chrome-edge overflow-hidden"
          style={{ transform: "rotate(calc((0.5 - var(--p, 0.5)) * 6deg))" }}
        >
          <img
            src={customsDetail}
            alt="Hand-studded black leather jacket, silver rings and a chunky sneaker on a chrome surface"
            loading="lazy"
            className="aspect-[3/4] w-full object-cover"
          />
        </div>

        <div>
          <Reveal>
            <p className="mb-5 font-mono text-[11px] tracking-[0.3em] text-volt uppercase">/ 003 — one of one</p>
            <h2 className="chrome-text chrome-glint font-display text-6xl leading-[0.98] uppercase sm:text-7xl md:text-6xl lg:text-8xl">
              Custom collections
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
              Alongside the house rails, Bohemian Clothings carries custom collections built around Chrome
              Hearts, Balenciaga and more — pieces you won&apos;t see twice on 100 Feet Road.
            </p>
          </Reveal>
          <Reveal delay={220}>
            <ul className="mt-8 divide-y divide-border border-y border-border font-display text-3xl uppercase sm:text-4xl">
              {["Chrome Hearts", "Balenciaga", "& more in store"].map((b, i) => (
                <li key={b} className="group flex items-center justify-between py-4">
                  <span className="chrome-hover inline-block group-hover:translate-x-2">{b}</span>
                  <span className="font-mono text-[10px] tracking-[0.3em] text-muted-foreground">
                    C/{String(i + 1).padStart(2, "0")}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Store() {
  const ref = useScrollProgress<HTMLElement>("through");
  return (
    <section id="store" ref={ref} className="relative px-4 pb-28 sm:px-8 sm:pb-40">
      <div
        className="relative mx-auto h-[70svh] max-w-7xl overflow-hidden"
        style={{
          clipPath:
            "inset(calc(max(0, 0.42 - var(--p, 0.42)) * 45%) calc(max(0, 0.42 - var(--p, 0.42)) * 70%))",
        }}
      >
        <img
          src={chromeInterior}
          alt="Chrome wall panels, a steel rail of black leather jackets and a chrome plinth inside the store"
          loading="lazy"
          className="size-full object-cover"
          style={{ transform: "scale(calc(1.25 - var(--p, 0) * 0.25))" }}
        />
        <div className="absolute inset-0 bg-linear-to-t from-background/90 via-background/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-10">
          <p className="mb-3 font-mono text-[11px] tracking-[0.3em] text-volt uppercase">/ 004 — the chrome room</p>
          <h2 className="chrome-text chrome-glint font-display text-6xl leading-[0.85] uppercase sm:text-9xl">
            Pull up.
          </h2>
        </div>
      </div>

      <div className="mx-auto mt-10 grid max-w-7xl gap-8 md:grid-cols-[1fr_auto] md:items-end">
        <Reveal>
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
            Steel rails, mirror walls, pop-rap on the speakers. The screen only gets you halfway —
            the fits hit different in the room.
          </p>
          <p className="mt-4 flex items-center gap-2 font-mono text-sm tracking-[0.15em] uppercase">
            <MapPin className="size-4 text-volt" /> Indiranagar, Bengaluru
          </p>
        </Reveal>
        <Reveal delay={150}>
          <a
            href={DIRECTIONS_URL}
            target="_blank"
            rel="noreferrer"
            className="chrome-surface animate-sheen sheen-sweep inline-flex items-center gap-3 px-8 py-5 font-display text-2xl tracking-wide uppercase transition-transform hover:-translate-y-1 sm:text-3xl"
          >
            Get directions <ArrowUpRight className="size-6" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="overflow-hidden border-t border-border px-4 pt-10 pb-24 sm:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
        <p>Bohemian Clothings — Indiranagar, BLR</p>
        <p>Grunge · Chrome · Customs</p>
      </div>
      <p className="chrome-text chrome-glint mt-6 text-center font-display text-[27vw] leading-[0.8] uppercase" aria-hidden="true">
        Bohemian
      </p>
    </footer>
  );
}
