"use client"
import { AppleIcon, ComputerIcon, GithubIcon, MicrosoftIcon, ArrowRight01Icon, ArrowDown01Icon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import Link from "next/link"
import type { CSSProperties } from "react"

import { DOWNLOADS, SITE, VERSION } from "@/lib/site"
import { usePlatform } from "./platform-detect"

// Entrance motion is pure CSS (.rise) so the hero paints before hydration; slow devices never see a blank hero.
const rise = (s: number) => ({ "--rise-delay": `${s}s` }) as CSSProperties

export function Hero() {
  const platform = usePlatform()

  const primary =
    platform === "linux"
      ? { label: "Download for Linux", href: DOWNLOADS.linuxAppImage.url, icon: ComputerIcon }
      : platform === "windows"
        ? { label: "Download for Windows", href: DOWNLOADS.windows.url, icon: MicrosoftIcon }
        : { label: "Download for macOS", href: DOWNLOADS.mac.url, icon: AppleIcon }

  return (
    <section className="relative grid min-h-[100svh] lg:grid-cols-[1.15fr_1fr]">
      {/* Left: copy, aligned to the site's max-w-6xl column */}
      <div className="flex flex-col justify-between px-4 pt-32 pb-10 sm:px-6 sm:pt-36 lg:pr-12 lg:pl-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))]">
        <div>
          <div className="rise" style={rise(0)}>
            <Link
              href={`${SITE.githubReleases}/tag/v${VERSION}`}
              target="_blank"
              rel="noreferrer"
              className="vesper-badge group transition-colors hover:border-foreground/40"
            >
              <span className="size-1.5 rounded-full bg-primary" />
              <span>v{VERSION} is out</span>
              <HugeiconsIcon icon={ArrowRight01Icon} className="size-3 transition-transform group-hover:translate-x-0.5" strokeWidth={2} />
            </Link>
          </div>

          <h1 className="mt-8 text-[2.9rem] leading-[0.92] font-medium tracking-[-0.055em] text-foreground sm:text-7xl lg:text-[4rem] xl:text-[4.6rem]">
            <span className="rise block" style={rise(0.05)}>A workspace</span>
            <span className="rise block" style={rise(0.12)}>you actually</span>
            <em className="rise block pb-[0.08em] font-serif font-normal tracking-[-0.03em] text-primary italic" style={rise(0.19)}>
              want to live in.
            </em>
          </h1>

          <div className="rise" style={rise(0.3)}>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-muted-foreground">
              Terminal, code editor and AI composer in one native window. Under 10&nbsp;MB, built on Tauri&nbsp;v2,
              and your code never leaves the machine.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href={primary.href} target="_blank" rel="noreferrer" className="vesper-btn-solid">
                <HugeiconsIcon icon={primary.icon} strokeWidth={1.8} className="mr-2 size-[18px]" />
                {primary.label}
              </Link>
              <Link href={SITE.github} target="_blank" rel="noreferrer" className="vesper-btn-ghost">
                <HugeiconsIcon icon={GithubIcon} strokeWidth={1.8} className="mr-2 size-[18px]" />
                View source
              </Link>
            </div>

            {platform === "mac" ? (
              <p className="mt-5 font-mono text-xs text-muted-foreground">
                <span className="text-primary">$</span> brew tap novitaswebworks/tap &amp;&amp; brew install novaterm
              </p>
            ) : null}
          </div>
        </div>

        <div className="rise mt-16 flex items-center justify-between border-t border-border/60 pt-5 font-mono text-[11px] tracking-[0.16em] text-muted-foreground uppercase" style={rise(0.45)}>
          <a href="#features" className="flex items-center gap-2 transition-colors hover:text-foreground">
            <HugeiconsIcon icon={ArrowDown01Icon} className="size-3.5" strokeWidth={2} />
            Scroll to explore
          </a>
          <span className="hidden sm:inline">macOS · Linux · Windows / Apache-2.0</span>
        </div>
      </div>

      {/* Right: the app, docked to the viewport edge */}
      <div className="rise relative px-4 pb-10 sm:px-6 lg:px-0 lg:pt-24 lg:pb-0" style={rise(0.25)}>
        <TutorSession />
      </div>
    </section>
  )
}

type Row = { kind: "cmd" | "info" | "err" | "ai" | "add" | "ok"; text: string; delay: number }

const P = "oklch(0.87 0.19 150)" // phosphor; the panel is dark in both themes

const rows: Row[] = [
  { kind: "cmd", text: "cargo build --release", delay: 0.8 },
  { kind: "info", text: "   Compiling novaterm v2.3.0", delay: 1.9 },
  { kind: "err", text: "error[E0425]: cannot find value `cfg`", delay: 2.5 },
  { kind: "err", text: "  --> src/main.rs:42:11", delay: 2.6 },
  { kind: "cmd", text: "explain --last", delay: 3.3 },
  { kind: "ai", text: "◆ tutor · local model", delay: 4.2 },
  { kind: "ai", text: "`cfg` is created inside load(), so it is", delay: 4.35 },
  { kind: "ai", text: "out of scope in main(). Pass it through:", delay: 4.5 },
  { kind: "add", text: "+   build(&cfg)?;", delay: 4.8 },
  { kind: "cmd", text: "cargo build --release", delay: 5.5 },
  { kind: "ok", text: "    Finished release in 4.2s", delay: 6.6 },
]

const tone: Record<Exclude<Row["kind"], "cmd">, string> = {
  info: "text-white/45",
  err: "text-red-300/90",
  ai: "text-white/90",
  add: "text-emerald-300",
  ok: "text-emerald-300/90",
}

function TutorSession() {
  return (
    <figure className="relative flex h-full min-h-[460px] flex-col overflow-hidden rounded-lg border border-white/10 bg-[#0a0a0a] text-white lg:rounded-none lg:rounded-tl-xl lg:border-r-0 lg:border-b-0">
      {/* title bar */}
      <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-3 font-mono text-[10px] tracking-[0.16em] text-white/40 uppercase">
        <div className="flex items-center gap-4">
          <div className="flex gap-1.5" aria-hidden>
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
          </div>
          <span className="text-white/70">~/app</span>
          <span className="hidden sm:inline">zsh</span>
        </div>
        <span>120 × 40</span>
      </div>

      {/* session */}
      <div
        className="relative flex-1 py-6 font-mono text-[12.5px] leading-[1.9] sm:text-[14px]"
        role="img"
        aria-label="A cargo build fails; NovaTerm's tutor mode explains the error, suggests a one-line fix, and the rebuild succeeds."
      >
        {rows.map((r, i) => (
          <div key={i} className="flex">
            <span aria-hidden className="w-12 shrink-0 pr-4 text-right text-white/20 select-none">{i + 1}</span>
            {r.kind === "cmd" ? (
              <span className="flex min-w-0">
                <span className="mr-2 shrink-0" style={{ color: P }}>❯</span>
                <span
                  className="term-line"
                  style={{ "--steps": r.text.length, "--delay": `${r.delay}s`, "--dur": `${r.text.length * 0.04}s` } as CSSProperties}
                >
                  {r.text}
                </span>
              </span>
            ) : (
              <span
                className={`term-out min-w-0 truncate ${tone[r.kind]} ${r.kind === "ai" || r.kind === "add" ? "border-l-2 pl-3" : ""}`}
                style={{ "--delay": `${r.delay}s`, borderColor: r.kind === "ai" || r.kind === "add" ? P : undefined } as CSSProperties}
              >
                {r.text}
              </span>
            )}
          </div>
        ))}
        <div className="term-out flex" style={{ "--delay": "6.9s" } as CSSProperties}>
          <span aria-hidden className="w-12 shrink-0 pr-4 text-right text-white/20">{rows.length + 1}</span>
          <span className="mr-2" style={{ color: P }}>❯</span>
          <span className="term-caret" />
        </div>

      </div>

      {/* composer pane */}
      <div className="term-out border-t border-white/[0.08] px-5 py-4" style={{ "--delay": "7.2s" } as CSSProperties}>
        <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-white/40 uppercase">
          <span>Composer</span>
          <span>⌘ K</span>
        </div>
        <div className="mt-3 flex items-center justify-between rounded-md border border-white/12 bg-white/[0.03] px-4 py-3 font-mono text-[13px] text-white/45">
          <span>Ask about this repo, or describe a change…</span>
          <span className="rounded border border-white/15 px-1.5 text-[10px] text-white/50">↵</span>
        </div>
        <div className="mt-3 flex flex-wrap gap-2 font-mono text-[10px] tracking-[0.12em] uppercase">
          {["llama3.1 · local", "mcp · 3 servers", "plan mode"].map((c, i) => (
            <span
              key={c}
              className="rounded-full border px-2.5 py-1"
              style={i === 0 ? { borderColor: P, color: P } : { borderColor: "rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.55)" }}
            >
              {c}
            </span>
          ))}
        </div>
      </div>

      {/* status bar */}
      <div className="flex items-center justify-between border-t border-white/[0.08] px-5 py-2.5 font-mono text-[10px] tracking-[0.14em] text-white/45 uppercase">
        <span className="flex items-center gap-2">
          <span className="size-1.5 rounded-full" style={{ background: P }} />
          main · tutor mode
        </span>
        <span>local · 0 telemetry</span>
      </div>
    </figure>
  )
}
