import {
  AiIdeaIcon,
  CheckListIcon,
  CodeFolderIcon,
  CommandIcon,
  CpuIcon,
  EnergyIcon,
  Layout02Icon,
  Mic01Icon,
  Notebook01Icon,
  PaintBrush02Icon,
  RecordIcon,
  Search01Icon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

import { Section, SectionEyebrow, SectionHeading } from "./section"

const items = [
  { icon: CpuIcon, title: "Enterprise Vaults", desc: "1-click AWS Secrets Manager sync injected natively into PTY without touching disk." },
  { icon: CheckListIcon, title: "AI Pull Requests", desc: "1-click PR generation using gh CLI right from the source control panel." },
  { icon: CommandIcon, title: "Tutor Mode", desc: "Cmd+Shift+L instantly summons AI to debug your failing terminal commands." },
  { icon: CommandIcon, title: "Native Vibrancy", desc: "Gorgeous macOS native glassmorphism, acrylic blurs, and dynamic theming." },
  { icon: Mic01Icon, title: "Voice input", desc: "Talk to your terminal. Whisper or your provider of choice." },
  { icon: CpuIcon, title: "Local LLMs", desc: "Run fully offline through LM Studio. Your code stays on disk." },
  { icon: AiIdeaIcon, title: "AI autocomplete", desc: "Fast AI autocompletion inside code editor." },
  { icon: Notebook01Icon, title: "NOVATERM.md", desc: "Per-project memory and config - versioned with your repo." },
  { icon: CheckListIcon, title: "Plans & tasks", desc: "Break work into tracked steps. Agents pick up where you left off." },
  { icon: PaintBrush02Icon, title: "Prebuilt themes", desc: "Atomone, Tokyo Night, and friends - drop-in." },
  { icon: Layout02Icon, title: "Multi-tab", desc: "Terminals, editors, and previews side by side." },
  { icon: Search01Icon, title: "Fast search", desc: "Ripgrep-class speed across files, with keyboard navigation." },
  { icon: RecordIcon, title: "AI Edit Diffs", desc: "Review every agent change inline before it touches disk." },
  { icon: CommandIcon, title: "Vim mode", desc: "Modal editing first-class. Bring your dotfiles." },
  { icon: CodeFolderIcon, title: "Snippets & skills", desc: "Reusable workflows your agents can call by name." },
  { icon: EnergyIcon, title: "Tiny footprint", desc: "Under 10 MB on disk. Boots in 300 ms. No Electron tax." },
]

export function FeatureGrid() {
  return (
    <Section id="features">
      <div className="max-w-3xl">
        <SectionEyebrow>04 / Toolkit</SectionEyebrow>
        <SectionHeading>More built in. No plugins required.</SectionHeading>
      </div>

      <ul className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border/60 bg-border/60 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((it) => (
          <li key={it.title} className="group bg-background p-7 transition-colors duration-300 hover:bg-muted/60">
            <HugeiconsIcon icon={it.icon} className="size-5 text-muted-foreground transition-colors group-hover:text-primary" strokeWidth={1.6} />
            <div className="mt-8 text-[15px] font-medium tracking-tight text-foreground transition-transform duration-300 group-hover:translate-x-1">{it.title}</div>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{it.desc}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
