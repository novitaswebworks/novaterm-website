import { GithubIcon, Mail01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type { Metadata } from "next"
import Link from "next/link"

import { PageHero, PageShell, Prose, proseColumn } from "@/components/site/page-shell"
import { cn } from "@/lib/utils"
import { SITE, VERSION } from "@/lib/site"

export const metadata: Metadata = {
  title: "About",
  description: `What ${SITE.name} is, who builds it, and how it is engineered with Rust, Tauri, and React.`,
  alternates: { canonical: `${SITE.url}/about` },
  openGraph: {
    type: "website",
    title: `About | ${SITE.name}`,
    description: `What ${SITE.name} is, who builds it, and how it is engineered with Rust, Tauri, and React.`,
    url: `${SITE.url}/about`,
    siteName: SITE.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `About | ${SITE.name}`,
    description: `What ${SITE.name} is, who builds it, and how it is engineered with Rust, Tauri, and React.`,
    site: SITE.twitter,
    creator: SITE.twitter,
  },
}

const stack = [
  { label: "Rust + Tauri", note: "PTY, FS, IPC" },
  { label: "React + TypeScript", note: "Frontend" },
  { label: "xterm.js (WebGL)", note: "Terminal" },
  { label: "CodeMirror 6", note: "Editor" },
  { label: "Vercel AI SDK", note: "Provider routing" },
]

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="About"
        title="About NovaTerm"
        lead="A terminal, editor, web preview, and AI in one small binary. Free, open source, mostly built by one person."
        meta={
          <>
            <span>v{VERSION}</span>
            <span className="size-1 rounded-full bg-muted-foreground/40" />
            <span>Apache-2.0</span>
          </>
        }
      />

      <Prose>
        <h2>What it is</h2>
        <p>
          NovaTerm is a desktop app that combines a terminal, a code editor, a file
          explorer, a web preview, and an AI workflow. It runs as a single sub-10 MB
          binary on macOS, Linux, and Windows.
        </p>
        <p>
          You can use it as a plain terminal and ignore the AI side entirely.
          You can also bring your own keys (OpenAI, Anthropic, Google, Groq,
          Cerebras, xAI, anything OpenAI-compatible) or run fully offline
          through LM Studio.
        </p>

        <h2>Who builds it</h2>
        <p>
          Mostly me -{" "}
          <Link href={SITE.githubOrg} target="_blank" rel="noreferrer">
            novitaswebworks
          </Link>
          . NovaTerm started as a side project because I wanted a faster terminal
          with AI built in, not bolted on. It&apos;s grown from there.
        </p>
        <p>
          Contributions, bug reports, and feature requests are welcome on{" "}
          <Link href={SITE.github} target="_blank" rel="noreferrer">
            GitHub
          </Link>
          . For anything else you can reach me at{" "}
          <Link href="mailto:hello@novitasweb.works">hello@novitasweb.works</Link>.
        </p>

        <h2>How it&apos;s built</h2>
        <p>
          Rust on the backend (PTY, filesystem, IPC), React on the frontend,
          Tauri to glue them together. The terminal is xterm.js with the WebGL
          renderer. The editor is CodeMirror 6. AI provider routing is handled
          by the Vercel AI SDK.
        </p>
      </Prose>

      <section className={cn(proseColumn, "mt-12")}>
        <dl className="border-t border-border/60">
          {stack.map((s) => (
            <div key={s.label} className="flex items-baseline justify-between gap-4 border-b border-border/60 py-4">
              <dt className="text-lg font-medium tracking-tight">{s.label}</dt>
              <dd className="font-mono text-[11px] tracking-[0.16em] text-muted-foreground uppercase">{s.note}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Prose className="mt-16">
        <h2>What it isn&apos;t</h2>
        <ul>
          <li>
            It isn&apos;t a hosted service. There&apos;s no account, no backend,
            no telemetry.
          </li>
          <li>It isn&apos;t a paid product. Apache-2.0, no upsell.</li>
          <li>
            It isn&apos;t a full IDE. If you need a debugger UI or refactoring
            tools, use one.
          </li>
        </ul>

        <h2>License</h2>
        <p>
          Apache-2.0. Use it, fork it, ship it. The full license is in the{" "}
          <Link
            href={`${SITE.github}/blob/main/LICENSE`}
            target="_blank"
            rel="noreferrer"
          >
            repo
          </Link>
          .
        </p>
      </Prose>

      <section className={cn(proseColumn, "mt-16 mb-24 sm:mb-32")}>
        <div className="flex flex-wrap gap-3">
          <Link href={SITE.github} target="_blank" rel="noreferrer" className="vesper-btn-solid">
            <HugeiconsIcon icon={GithubIcon} strokeWidth={1.8} className="mr-2 size-[18px]" />
            Star on GitHub
          </Link>
          <Link href="mailto:hello@novitasweb.works" className="vesper-btn-ghost">
            <HugeiconsIcon icon={Mail01Icon} strokeWidth={1.8} className="mr-2 size-[18px]" />
            hello@novitasweb.works
          </Link>
        </div>
      </section>
    </PageShell>
  )
}
