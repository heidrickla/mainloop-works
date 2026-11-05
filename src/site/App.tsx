import type { ReactNode } from "react";

import { NumberTicker } from "@/components/number-ticker/number-ticker";
import { RetroGrid } from "@/components/retro-grid/retro-grid";
import { FeaturedCard, HomeAssistantCard, MoreCard } from "@/site/cards";
import { Glyph, Wordmark } from "@/site/Glyph";
import { portfolio, stats } from "@/site/portfolio";
import { useReducedMotion } from "@/site/useReducedMotion";

const GITHUB = "https://github.com/heidrickla";
const EMAIL = "lewis@mainloop.works";
const AMBER = "#F2A33C";

const LANGUAGES = "Python, Rust, C#, Kotlin, Shell";
const AREAS =
  "Home Assistant, reverse engineering of firmware and IoT protocols, Cisco IOS XE, TLS, ACME and mTLS, Linux and Windows systems, CI";

function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 ${className}`}>{children}</div>;
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-ink">
      <Container className="flex h-14 items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2.5" aria-label="mainloop.works, back to top">
          <Glyph className="size-7" />
          <Wordmark className="text-lg" />
        </a>
        <nav aria-label="Site" className="flex items-center gap-4 font-mono text-sm sm:gap-6">
          <a href="#work" className="text-bone hover:text-amber">
            Work
          </a>
          <a href="#about" className="text-bone hover:text-amber">
            About
          </a>
          <a href="#contact" className="text-bone hover:text-amber">
            Contact
          </a>
        </nav>
      </Container>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-hairline">
      {/* The mask fades the grid out downwards and hides the component's own black fade on ink. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 mask-[linear-gradient(to_bottom,black_35%,transparent)]">
        <RetroGrid angle={65} cellSize={60} opacity={0.3} lightLineColor={AMBER} darkLineColor={AMBER} />
      </div>
      <Container className="flex flex-col gap-6 py-20 sm:py-28">
        <p className="font-mono text-sm text-amber">// still running_</p>
        <h1 className="text-5xl font-semibold tracking-tight text-bone sm:text-7xl">Lewis Heidrick</h1>
        <p className="max-w-3xl text-xl text-bone sm:text-2xl">{portfolio.headline}</p>
        <p className="max-w-2xl text-lg leading-relaxed text-mute-text">{portfolio.summary}</p>
        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href="#work"
            className="rounded-md bg-amber px-5 py-2.5 font-mono text-sm font-semibold text-ink hover:bg-amber/90"
          >
            See the work
          </a>
          <a
            href={GITHUB}
            className="rounded-md border border-hairline bg-panel px-5 py-2.5 font-mono text-sm text-bone hover:border-amber/60"
          >
            GitHub
          </a>
        </div>
      </Container>
    </section>
  );
}

function Stats() {
  const reduced = useReducedMotion();
  return (
    <Container>
      <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-hairline bg-hairline sm:grid-cols-3">
        {stats.map(({ label, value }) => {
          // Room for the final digit count, so counting up never moves the layout.
          const style = { minWidth: `${String(value).length}ch` };
          const className = "text-4xl font-semibold tracking-normal text-amber dark:text-amber";
          return (
            <div key={label} className="flex flex-col gap-1 bg-ink px-5 py-5">
              <dt className="order-2 font-mono text-xs text-mute-text">{label}</dt>
              <dd className="order-1 font-mono">
                {reduced ? (
                  <span className={`inline-block tabular-nums ${className}`} style={style}>
                    {value}
                  </span>
                ) : (
                  <NumberTicker value={value} className={className} style={style} />
                )}
              </dd>
            </div>
          );
        })}
      </dl>
    </Container>
  );
}

function SectionLabel({ children, note }: { children: ReactNode; note?: string }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
      <h3 className="font-mono text-sm text-amber">{children}</h3>
      {note ? <p className="text-sm text-mute-text">{note}</p> : null}
    </div>
  );
}

function Work() {
  return (
    <section id="work" className="scroll-mt-16">
      <Container className="flex flex-col gap-14 py-20">
        <h2 className="text-3xl font-semibold tracking-tight text-bone">Work</h2>
        <div className="flex flex-col gap-5">
          <SectionLabel>Featured</SectionLabel>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {portfolio.featured.map((card, index) => (
              <FeaturedCard key={card.url} card={card} index={index} />
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-5">
          <SectionLabel note="Integrations install through HACS; add-ons through the add-on store">
            Home Assistant
          </SectionLabel>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {portfolio.home_assistant.map((card) => (
              <HomeAssistantCard key={card.url} card={card} />
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-5">
          <SectionLabel>More</SectionLabel>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {portfolio.more.map((card) => (
              <MoreCard key={card.url} card={card} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="scroll-mt-16 border-t border-hairline">
      <Container className="flex flex-col gap-8 py-20">
        <h2 className="text-3xl font-semibold tracking-tight text-bone">About</h2>
        <div className="flex max-w-3xl flex-col gap-5 text-lg leading-relaxed text-bone">
          <p>
            I'm Lewis Heidrick, in Houston, Texas. I build software for the hardware I own and the networks I run: Home
            Assistant integrations and add-ons, network tools, and firmware and protocol work for devices that never
            shipped an API.
          </p>
          <p>
            Most of it starts with a device that keeps its data to itself. I work out how it talks from packet captures,
            firmware images and the vendor's own apps, then write a local integration that leaves the cloud out. The
            network work follows the same habit: a virtual Cisco switch that answers like the real one, a reverse proxy
            control plane, and browser RDP where the proxy never decodes the session.
          </p>
          <p>Everything here runs at home first and passes CI before it is published.</p>
        </div>
        <dl className="grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <dt className="font-mono text-sm text-amber">Languages</dt>
            <dd className="text-mute-text">{LANGUAGES}</dd>
          </div>
          <div className="flex flex-col gap-1.5">
            <dt className="font-mono text-sm text-amber">Areas</dt>
            <dd className="text-mute-text">{AREAS}</dd>
          </div>
        </dl>
      </Container>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="scroll-mt-16 border-t border-hairline">
      <Container className="flex flex-col gap-6 py-20">
        <h2 className="text-3xl font-semibold tracking-tight text-bone">Contact</h2>
        <div className="flex flex-col gap-3 font-mono text-lg">
          <a href={`mailto:${EMAIL}`} className="w-fit text-amber underline-offset-4 hover:underline">
            {EMAIL}
          </a>
          <a href={GITHUB} className="w-fit text-amber underline-offset-4 hover:underline">
            github.com/heidrickla
          </a>
        </div>
      </Container>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-hairline">
      <Container className="flex flex-col gap-3 py-8 text-sm text-mute-text sm:flex-row sm:items-center sm:justify-between">
        <span className="flex items-center gap-2 font-mono text-bone">
          <Glyph className="size-4" />
          mainloop.works
        </span>
        <span>Built {portfolio.built} from public GitHub repositories</span>
        <span>Components from Magic UI (MIT)</span>
      </Container>
    </footer>
  );
}

export function App() {
  return (
    <div id="top" className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <div className="pt-10">
          <Stats />
        </div>
        <Work />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
