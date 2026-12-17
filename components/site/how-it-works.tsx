"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { SectionEyebrow, SectionHeading } from "./section"

const P = "oklch(0.87 0.19 150)" // phosphor; panels are dark in both themes

const steps = [
  {
    key: "open",
    title: "Open a project.",
    body: "One command opens the folder as a workspace: terminal, file tree and editor in the same native window, restored exactly where you left it.",
  },
  {
    key: "ask",
    title: "Ask for the change.",
    body: "Describe it in the composer. The agent reads the repo, writes a plan you can edit, and works through it step by step, on a local model if you like.",
  },
  {
    key: "review",
    title: "Review every edit.",
    body: "Changes arrive as inline diffs. Accept or reject them hunk by hunk before anything touches disk.",
  },
  {
    key: "ship",
    title: "Ship it.",
    body: "Stage, commit with a drafted message, and open the pull request through the gh CLI without leaving the window.",
  },
] as const

export function HowItWorks() {
  const [active, setActive] = React.useState(0)
  const refs = React.useRef<(HTMLLIElement | null)[]>([])

  React.useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i))
        }
      },
      { rootMargin: "-45% 0px -45% 0px" } // a step is "active" while it crosses the viewport's middle band
    )
    refs.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section id="how" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <SectionEyebrow>01 / How it works</SectionEyebrow>
          <SectionHeading>From idea to pull request, in one window.</SectionHeading>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:gap-16">
          <ol className="lg:col-span-5">
            {steps.map((s, i) => (
              <li
                key={s.key}
                ref={(el) => {
                  refs.current[i] = el
                }}
                data-i={i}
                className="flex flex-col justify-center border-t border-border/60 py-10 lg:min-h-[70vh] lg:py-0"
              >
                <div
                  className={cn(
                    "font-mono text-[11px] tracking-[0.2em] uppercase transition-colors duration-500",
                    active === i ? "text-primary" : "text-muted-foreground"
                  )}
                >
                  Step {String(i + 1).padStart(2, "0")}
                </div>
                <h3
                  className={cn(
                    "mt-4 text-3xl font-medium tracking-[-0.035em] transition-opacity duration-500 sm:text-4xl",
                    active === i ? "opacity-100" : "lg:opacity-35"
                  )}
                >
                  {s.title}
                </h3>
                <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">{s.body}</p>
                <div className="mt-8 lg:hidden">
                  <Panel step={s.key} />
                </div>
              </li>
            ))}
          </ol>

          <div className="hidden lg:col-span-7 lg:block">
            <div className="sticky top-28 aspect-[4/3]">
              {steps.map((s, i) => (
                <div
                  key={s.key}
                  aria-hidden={active !== i}
                  className={cn(
                    "absolute inset-0 transition-[opacity,transform] duration-500",
                    active === i ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
                  )}
                >
                  <Panel step={s.key} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Window({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex h-full min-h-[320px] flex-col overflow-hidden rounded-lg border border-white/10 bg-[#0a0a0a] font-mono text-[13px] leading-[1.9] text-white/80">
      <div className="flex items-center gap-3 border-b border-white/[0.08] px-5 py-3 text-[10px] tracking-[0.16em] text-white/40 uppercase">
        <div className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
        </div>
        {title}
      </div>
      <div className="flex-1 p-6">{children}</div>
    </div>
  )
}

const Prompt = () => <span style={{ color: P }}>❯ </span>

function Panel({ step }: { step: (typeof steps)[number]["key"] }) {
  if (step === "open")
    return (
      <Window title="~/code · zsh">
        <div><Prompt />cd ~/code/api &amp;&amp; novaterm .</div>
        <div className="text-white/45">  restored workspace · 3 tabs · branch main</div>
        <div className="mt-5 grid grid-cols-[auto_1fr] gap-x-8 border-t border-white/[0.08] pt-5">
          <div className="text-white/55">
            <div>▾ src</div>
            <div className="pl-4">▾ routes</div>
            <div className="pl-8" style={{ color: P }}>auth.ts</div>
            <div className="pl-8">users.ts</div>
            <div className="pl-4">server.ts</div>
            <div>package.json</div>
          </div>
          <div className="text-white/50">
            <div><span className="text-white/25">12 </span>router.post(&quot;/login&quot;, async (req) =&gt; {"{"}</div>
            <div><span className="text-white/25">13 </span>  const user = await find(req.body)</div>
            <div><span className="text-white/25">14 </span>  return issueToken(user)</div>
            <div><span className="text-white/25">15 </span>{"})"}</div>
          </div>
        </div>
      </Window>
    )
  if (step === "ask")
    return (
      <Window title="Composer · llama3.1 local">
        <div className="rounded-md border border-white/12 bg-white/[0.03] px-4 py-3 text-white/90">
          Add rate limiting to /login. Five attempts per minute.
        </div>
        <div className="mt-5 text-[10px] tracking-[0.16em] text-white/40 uppercase">Plan</div>
        <ul className="mt-2 space-y-1">
          <li><span style={{ color: P }}>✓</span> Read src/routes/auth.ts</li>
          <li><span style={{ color: P }}>✓</span> Add a sliding-window limiter middleware</li>
          <li><span className="text-white/40">◌</span> Apply it to POST /login</li>
          <li><span className="text-white/40">◌</span> Write a test for the 6th attempt</li>
        </ul>
      </Window>
    )
  if (step === "review")
    return (
      <Window title="src/routes/auth.ts · 2 hunks">
        <div className="text-white/40">@@ -10,6 +10,9 @@</div>
        <div className="text-white/55"> import {"{ router }"} from &quot;../server&quot;</div>
        <div className="bg-emerald-400/10 text-emerald-300">+import {"{ limit }"} from &quot;../limit&quot;</div>
        <div className="bg-emerald-400/10 text-emerald-300">+const loginLimit = limit({"{ max: 5, per: \"1m\" }"})</div>
        <div className="bg-red-400/10 text-red-300">-router.post(&quot;/login&quot;, async (req) =&gt; {"{"}</div>
        <div className="bg-emerald-400/10 text-emerald-300">+router.post(&quot;/login&quot;, loginLimit, async (req) =&gt; {"{"}</div>
        <div className="mt-6 flex gap-2 text-[11px] tracking-[0.1em] uppercase">
          <span className="rounded border px-3 py-1" style={{ borderColor: P, color: P }}>Accept hunk</span>
          <span className="rounded border border-white/15 px-3 py-1 text-white/55">Reject</span>
          <span className="ml-auto text-white/35">1 / 2</span>
        </div>
      </Window>
    )
  return (
    <Window title="Source control · main">
      <div className="text-[10px] tracking-[0.16em] text-white/40 uppercase">Staged · 3 files</div>
      <div className="mt-2 rounded-md border border-white/12 bg-white/[0.03] px-4 py-3 text-white/90">
        feat(auth): rate-limit login to 5 attempts/min
      </div>
      <div className="mt-5"><Prompt />gh pr create --fill</div>
      <div style={{ color: P }}>  ✓ Opened #42 · feat(auth): rate-limit login</div>
      <div className="text-white/45">  checks queued · 1 reviewer requested</div>
    </Window>
  )
}
