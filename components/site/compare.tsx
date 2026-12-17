import { SITE } from "@/lib/site"
import { Section, SectionEyebrow, SectionHeading } from "./section"

// Competitor cells are from public docs as of Dec 2026; re-check before each release.
const tools = ["NovaTerm", "Warp", "iTerm2", "VS Code"] as const

type Cell = true | false | string
const rows: { label: string; cells: [Cell, Cell, Cell, Cell] }[] = [
  { label: "Native app, not Electron", cells: [true, true, true, false] },
  { label: "Code editor built in", cells: [true, "Basic", false, true] },
  { label: "AI agent built in", cells: [true, true, "Plugin", "Extension"] },
  { label: "Runs on local models", cells: [true, false, "Plugin", "Extension"] },
  { label: "macOS, Linux and Windows", cells: [true, true, "macOS only", true] },
  { label: "Open source", cells: [true, false, true, true] },
  { label: "No account required", cells: [true, true, true, true] },
]

function Mark({ v, own }: { v: Cell; own: boolean }) {
  if (v === true) return <span className={own ? "text-primary" : "text-foreground"} aria-label="Yes">✓</span>
  if (v === false) return <span className="text-muted-foreground/50" aria-label="No">-</span>
  return <span className="text-[11px] tracking-[0.12em] text-muted-foreground uppercase">{v}</span>
}

export function Compare() {
  return (
    <Section id="compare">
      <div className="max-w-3xl">
        <SectionEyebrow>05 / Compare</SectionEyebrow>
        <SectionHeading>How it stacks up.</SectionHeading>
      </div>

      <div className="mt-14 overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse font-mono text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="py-4 pr-4 text-left text-[11px] font-normal tracking-[0.18em] text-muted-foreground uppercase">
                <span className="sr-only">Feature</span>
              </th>
              {tools.map((t, i) => (
                <th
                  key={t}
                  scope="col"
                  className={`px-4 py-4 text-center text-[11px] font-normal tracking-[0.18em] uppercase ${i === 0 ? "bg-primary/[0.07] text-primary" : "text-muted-foreground"}`}
                >
                  {t}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} className="border-b border-border/60 transition-colors hover:bg-muted/50">
                <th scope="row" className="py-4 pr-4 text-left font-sans text-[15px] font-normal text-foreground/90">
                  {r.label}
                </th>
                {r.cells.map((c, i) => (
                  <td key={tools[i]} className={`px-4 py-4 text-center text-base ${i === 0 ? "bg-primary/[0.07]" : ""}`}>
                    <Mark v={c} own={i === 0} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-5 font-mono text-[11px] tracking-[0.12em] text-muted-foreground uppercase">
        From public docs, Dec 2026. Spot something wrong?{" "}
        <a href={SITE.issues} target="_blank" rel="noreferrer" className="link-draw text-foreground">
          Open an issue
        </a>
      </p>
    </Section>
  )
}
