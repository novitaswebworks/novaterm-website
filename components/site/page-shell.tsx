import * as React from "react"

import { cn } from "@/lib/utils"
import { SiteFooter } from "./footer"
import { SiteHeader } from "./header"

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className="relative">{children}</main>
      <SiteFooter />
    </>
  )
}

export function PageHero({
  eyebrow,
  title,
  lead,
  meta,
  className,
}: {
  eyebrow?: string
  title: React.ReactNode
  lead?: React.ReactNode
  meta?: React.ReactNode
  className?: string
}) {
  return (
    <section className={cn("relative pt-36 pb-14 sm:pt-44 sm:pb-20", className)}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <div className="border-b border-border/60 pb-12">
        {eyebrow ? (
          <div className="font-mono text-[11px] tracking-[0.2em] text-primary uppercase">
            {eyebrow}
          </div>
        ) : null}
        <h1 className="mt-6 max-w-4xl text-5xl leading-[0.95] font-medium tracking-[-0.05em] text-balance sm:text-7xl md:text-8xl">
          {title}
        </h1>
        <div className="mt-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          {lead ? (
            <p className="max-w-xl text-base text-balance text-foreground/70 sm:text-lg">
              {lead}
            </p>
          ) : <span />}
          {meta ? (
            <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.12em] text-foreground/60 uppercase">
              {meta}
            </div>
          ) : null}
        </div>
      </div>
      </div>
    </section>
  )
}

/** Right two-thirds of the page grid: the reading column every text page shares. */
export const proseColumn = "mx-auto max-w-6xl px-4 sm:px-6 lg:pl-[calc(33.333%+1.5rem)] [&>*]:max-w-3xl"

export function Prose({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "prose-novaterm",
        proseColumn,
        "[counter-reset:section]",
        "[&_h2]:mt-16 [&_h2]:mb-5 [&_h2]:border-t [&_h2]:border-border/60 [&_h2]:pt-8 [&_h2]:text-3xl [&_h2]:font-medium [&_h2]:tracking-[-0.035em] sm:[&_h2]:text-4xl [&_h2]:[counter-increment:section]",
        "[&_h2]:before:mb-4 [&_h2]:before:block [&_h2]:before:font-mono [&_h2]:before:text-[11px] [&_h2]:before:tracking-[0.2em] [&_h2]:before:text-primary [&_h2]:before:content-[counter(section,decimal-leading-zero)]",
        "[&>h2:first-child]:mt-0",
        "[&_h3]:mt-8 [&_h3]:mb-3 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:tracking-[-0.01em]",
        "[&_p]:mt-4 [&_p]:leading-relaxed [&_p]:text-foreground/75",
        "[&_ul]:mt-4 [&_ul]:space-y-2 [&_ul]:pl-5 [&_ul]:list-disc [&_ul]:marker:text-muted-foreground/50",
        "[&_ol]:mt-4 [&_ol]:space-y-2 [&_ol]:pl-5 [&_ol]:list-decimal [&_ol]:marker:text-muted-foreground/50",
        "[&_li]:text-foreground/75 [&_li]:leading-relaxed",
        "[&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-4 [&_a]:decoration-muted-foreground/40 hover:[&_a]:decoration-foreground",
        "[&_code]:rounded-md [&_code]:border [&_code]:border-border/60 [&_code]:bg-muted/40 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.85em]",
        "[&_strong]:text-foreground [&_strong]:font-semibold",
        "[&_hr]:my-12 [&_hr]:border-border/60",
        className
      )}
    >
      {children}
    </div>
  )
}
