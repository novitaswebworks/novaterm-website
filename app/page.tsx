
import { Download } from "@/components/site/download"
import { FAQ } from "@/components/site/faq"
import { FeatureGrid } from "@/components/site/feature-grid"
import { SiteFooter } from "@/components/site/footer"
import { SiteHeader } from "@/components/site/header"
import { Hero } from "@/components/site/hero"
import { Stats } from "@/components/site/stats"
import { HowItWorks } from "@/components/site/how-it-works"
import { Compare } from "@/components/site/compare"
import { Reveal } from "@/components/site/reveal"
import { DOWNLOADS, SITE, VERSION } from "@/lib/site"
import Image from "next/image"
import { cn } from "@/lib/utils"

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: SITE.name,
    description: SITE.description,
    applicationCategory: "DeveloperApplication",
    applicationSubCategory: "Terminal Emulator",
    operatingSystem: "macOS 13+, Linux (glibc 2.31+), Windows 10/11",
    softwareVersion: VERSION,
    downloadUrl: DOWNLOADS.mac.url,
    url: SITE.url,
    screenshot: `${SITE.url}/terminal.webp`,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    author: {
      "@type": "Organization",
      name: "Novitas Web Works",
      url: SITE.url,
    },
    featureList: [
      "GPU-Accelerated WebGL Terminal",
      "Built-in CodeMirror Code Editor",
      "Model Context Protocol (MCP) Client",
      "Local AI inference with Ollama",
      "Predictive Ghost Text Autocomplete",
      "SSH Remote Workspaces",
      "Docker DevContainers",
      "Built-in Port Forwarding Manager",
      "Zero Telemetry Privacy Guarantee",
    ],
  }

  return (
    <>
      <SiteHeader />
      <main className="relative">
        <Hero />
        
        <Marquee />

        <section className="relative mx-auto max-w-6xl px-4 pt-16 pb-8 sm:px-6 sm:pt-24">
          <Reveal>
            <figure>
              <div className="relative">
                {["-top-2 -left-2 border-t border-l", "-top-2 -right-2 border-t border-r", "-bottom-2 -left-2 border-b border-l", "-bottom-2 -right-2 border-b border-r"].map((c) => (
                  <span key={c} aria-hidden className={`absolute size-4 border-primary ${c}`} />
                ))}
                <div className="overflow-hidden rounded-md border border-border bg-zinc-950">
                  <Image src="/terminal.webp" alt="The NovaTerm workspace: file tree, tabs and terminal" width={1920} height={1080} sizes="(min-width: 1152px) 1104px, 100vw" className="w-full" priority />
                </div>
              </div>
              <figcaption className="mt-5 flex justify-between font-mono text-[11px] tracking-[0.16em] text-muted-foreground uppercase">
                <span>Fig. 01 / The workspace</span>
                <span className="hidden sm:inline">Terminal · Editor · Composer</span>
              </figcaption>
            </figure>
          </Reveal>
        </section>

        <Stats />
        
        <HowItWorks />

        <Feature
          index="02"
          label="Source control"
          title="Git, without leaving the prompt."
          body="Stage, commit and push from a native panel with a live commit graph. When the branch is ready, one click drafts the pull request through the gh CLI."
          src="/shots/source-control.jpg"
          width={760}
          height={640}
          alt="NovaTerm source control panel: branch, commit graph, commit box, AI Pull Request button and changed files"
          callouts={[
            { label: "Commit graph", x: 36, y: 19 },
            { label: "One-click AI pull request", x: 72, y: 73 },
            { label: "Changed files", x: 30, y: 94 },
          ]}
        />
        <Feature
          index="03"
          label="Agents"
          title="A specialist for every job."
          body="Switch between built-in agents from the input bar: Coder, Architect, Code Reviewer, Security and Designer. Add your own, with custom instructions that travel with you."
          src="/shots/agents.jpg"
          width={1775}
          height={1385}
          alt="NovaTerm agent settings: custom instructions and five built-in agents, with Security active"
          callouts={[
            { label: "Custom instructions", x: 75, y: 22 },
            { label: "Built-in personas", x: 60.6, y: 52 },
            { label: "Active agent", x: 76, y: 74 },
          ]}
          flip
        />

        <Reveal>
          <FeatureGrid />
        </Reveal>
        <Compare />
        <Download />
        <FAQ />
      </main>
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  )
}

function Feature({
  index,
  label,
  title,
  body,
  src,
  width,
  height,
  alt,
  callouts = [],
  flip = false,
}: {
  index: string
  label: string
  title: string
  body: string
  src: string
  width: number
  height: number
  alt: string
  callouts?: { label: string; x: number; y: number }[]
  flip?: boolean
}) {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-24 sm:py-32 lg:grid-cols-12 lg:gap-16">
      <div className={cn("lg:col-span-5", flip && "lg:order-2")}>
        <Reveal>
          <div className="flex items-baseline gap-4 border-t border-border/60 pt-6">
            <span className="text-6xl leading-none font-medium tracking-[-0.06em] text-primary sm:text-7xl">{index}</span>
            <span className="font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">{label}</span>
          </div>
          <h2 className="mt-5 text-3xl font-medium tracking-[-0.03em] text-balance text-foreground sm:text-[2.75rem] sm:leading-[1.05]">
            {title}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">{body}</p>
        </Reveal>
      </div>
      <div className={cn("lg:col-span-7", flip && "lg:order-1")}>
        <Reveal>
          <figure className="relative overflow-hidden rounded-md border border-border bg-zinc-950">
            <Image src={src} alt={alt} width={width} height={height} sizes="(min-width: 1024px) 680px, 100vw" className="w-full" />
            {callouts.map((c, i) => (
              <span
                key={c.label}
                aria-hidden
                className="absolute flex size-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[oklch(0.87_0.19_150)] font-mono text-[11px] font-semibold text-black ring-4 ring-[oklch(0.87_0.19_150)]/25"
                style={{ left: `${c.x}%`, top: `${c.y}%` }}
              >
                {i + 1}
              </span>
            ))}
          </figure>
          {callouts.length > 0 && (
            <ol className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">
              {callouts.map((c, i) => (
                <li key={c.label}>
                  <span className="text-primary">{i + 1}</span> {c.label}
                </li>
              ))}
            </ol>
          )}
        </Reveal>
      </div>
    </section>
  )
}

const marqueeItems = ["GPU terminal", "Code editor", "Local LLMs", "MCP client", "SSH workspaces", "Dev containers", "Vim mode", "Port forwarding", "Zero telemetry"]

function Marquee() {
  return (
    <div className="overflow-hidden border-y border-border/60 py-5" aria-hidden>
      <div className="marquee-track flex w-max">
        {[0, 1].map((n) => (
          <div key={n} className="flex shrink-0 items-center">
            {marqueeItems.map((t) => (
              <span key={t} className="flex items-center text-2xl font-medium tracking-[-0.03em] text-foreground/85 sm:text-3xl">
                <span className="px-8">{t}</span>
                <span className="text-primary">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
