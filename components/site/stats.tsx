import { getReleaseStats } from "@/lib/github"
import { Section } from "./section"

export async function Stats() {
  const live = await getReleaseStats()
  const stats = [
    ...(live
      ? [
          { value: live.downloads.toLocaleString("en-US"), label: "Downloads" },
          { value: String(live.releases), label: "Releases shipped" },
        ]
      : [
          { value: "0", label: "Telemetry calls" },
          { value: "Apache-2.0", label: "Open source" },
        ]),
    { value: "< 10 MB", label: "App size" },
    { value: "~300 ms", label: "Cold start" },
  ]

  return (
    <Section className="!py-12 sm:!py-16">
      <dl className="grid grid-cols-2 border-y border-border/60 md:grid-cols-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="flex flex-col gap-3 border-border/60 px-5 py-8 odd:border-r md:border-r md:last:border-r-0 [&:nth-child(-n+2)]:border-b md:[&:nth-child(-n+2)]:border-b-0"
          >
            <dt className="font-mono text-[11px] tracking-[0.18em] text-muted-foreground uppercase">{s.label}</dt>
            <dd className="text-3xl font-medium tracking-[-0.03em] text-foreground tabular-nums sm:text-4xl">{s.value}</dd>
          </div>
        ))}
      </dl>
      {live ? (
        <p className="mt-4 font-mono text-[11px] tracking-[0.12em] text-muted-foreground uppercase">
          Live from GitHub releases
        </p>
      ) : null}
    </Section>
  )
}
