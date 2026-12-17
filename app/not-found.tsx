"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { PageShell } from "@/components/site/page-shell"

export default function NotFound() {
  const path = usePathname() ?? "/"

  return (
    <PageShell>
      <section className="mx-auto max-w-6xl px-4 pt-36 pb-28 sm:px-6 sm:pt-44">
        <div className="font-mono text-[11px] tracking-[0.2em] text-primary uppercase">Error 404</div>
        <h1 className="mt-6 text-[28vw] leading-[0.8] font-medium tracking-[-0.07em] lg:text-[18rem]">404</h1>

        <div className="mt-12 grid gap-10 border-t border-border/60 pt-10 lg:grid-cols-12">
          <p className="text-2xl font-medium tracking-[-0.03em] text-balance sm:text-3xl lg:col-span-5">
            This page doesn&apos;t exist, or it moved.
          </p>
          <div className="lg:col-span-7">
            <pre className="overflow-x-auto rounded-md border border-white/10 bg-[#0a0a0a] p-5 font-mono text-[13px] leading-relaxed text-white/80">
              <span className="text-[oklch(0.87_0.19_150)]">~ ❯</span> cd {path}
              {"\n"}
              <span className="text-red-300/90">zsh: no such file or directory: {path}</span>
            </pre>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/" className="vesper-btn-solid">Back to home</Link>
              <Link href="/docs" className="vesper-btn-ghost">Read the docs</Link>
              <Link href="/changelog" className="vesper-btn-ghost">Changelog</Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  )
}
