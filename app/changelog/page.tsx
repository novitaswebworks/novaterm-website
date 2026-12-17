import { GithubIcon, RssIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import type { Metadata } from "next"
import Link from "next/link"

import { PageHero, PageShell } from "@/components/site/page-shell"
import { CHANGELOG, type ChangeKind } from "@/lib/changelog"
import { SITE, VERSION } from "@/lib/site"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Changelog",
  description: `Release notes and version history for ${SITE.name}. Discover what is new in v${VERSION}.`,
  alternates: { canonical: `${SITE.url}/changelog` },
  openGraph: {
    type: "website",
    title: `Changelog | ${SITE.name}`,
    description: `Release notes and version history for ${SITE.name}. Discover what is new in v${VERSION}.`,
    url: `${SITE.url}/changelog`,
    siteName: SITE.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `Changelog | ${SITE.name}`,
    description: `Release notes and version history for ${SITE.name}. Discover what is new in v${VERSION}.`,
    site: SITE.twitter,
    creator: SITE.twitter,
  },
}

const kindStyles: Record<ChangeKind, string> = {
  Added: "text-emerald-700 dark:text-emerald-300",
  Changed: "text-sky-700 dark:text-sky-300",
  Fixed: "text-amber-700 dark:text-amber-300",
}

export default function ChangelogPage() {
  const seenVersions = new Set<string>()
  const entries = CHANGELOG.filter((entry) => {
    if (seenVersions.has(entry.version)) return false
    seenVersions.add(entry.version)
    return true
  })

  return (
    <PageShell>
      <PageHero
        eyebrow="Changelog"
        title="Changelog"
        lead="Notable changes across releases. SemVer, loosely - pre-1.0 minors may include breaking changes."
        meta={
          <>
            <span>Latest · v{VERSION}</span>
            <span className="size-1 rounded-full bg-muted-foreground/40" />
            <span>Apache-2.0</span>
          </>
        }
      />

      <div className="mx-auto mb-6 flex max-w-6xl flex-wrap gap-3 px-4 sm:px-6">
        <Link href={SITE.githubReleases} target="_blank" rel="noreferrer" className="vesper-btn-ghost">
          <HugeiconsIcon icon={GithubIcon} strokeWidth={1.8} className="mr-2 size-[18px]" />
          GitHub Releases
        </Link>
        <Link href={`${SITE.github}/blob/main/CHANGELOG.md`} target="_blank" rel="noreferrer" className="vesper-btn-ghost">
          <HugeiconsIcon icon={RssIcon} strokeWidth={1.8} className="mr-2 size-[18px]" />
          CHANGELOG.md
        </Link>
      </div>

      <section className="mx-auto max-w-6xl px-4 pb-28 sm:px-6">
        <ol>
          {entries.map((entry, idx) => {
            const isLatest = idx === 0
            return (
              <li
                key={`${entry.version}-${idx}`}
                className="grid gap-6 border-b border-border/60 py-12 lg:grid-cols-12 lg:gap-10"
              >
                <div className="lg:col-span-4">
                  <div className="lg:sticky lg:top-28">
                    <h2 className="text-4xl font-medium tracking-[-0.045em] sm:text-5xl">
                      v{entry.version}
                    </h2>
                    <div className="mt-3 flex items-center gap-3 font-mono text-[11px] tracking-[0.16em] text-muted-foreground uppercase">
                      {entry.date ? <time dateTime={entry.date}>{entry.date}</time> : null}
                      {isLatest ? (
                        <span className="flex items-center gap-1.5 text-primary">
                          <span className="size-1.5 rounded-full bg-primary" />
                          Latest
                        </span>
                      ) : null}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-8">
                  {entry.highlight ? (
                    <p className="text-lg leading-relaxed text-foreground/90 sm:text-xl">
                      {entry.highlight}
                    </p>
                  ) : null}

                  <div className="mt-8 space-y-8">
                    {entry.groups.map((g) => (
                      <div key={g.kind}>
                        <div className={cn("font-mono text-[11px] tracking-[0.2em] uppercase", kindStyles[g.kind])}>
                          {g.kind}
                        </div>
                        <ul className="mt-3 divide-y divide-border/50 border-t border-border/50">
                          {g.items.map((item, i) => (
                            <li key={i} className="py-3 text-[15px] leading-relaxed text-foreground/75">
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      </section>
    </PageShell>
  )
}
