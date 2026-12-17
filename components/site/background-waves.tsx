"use client"

import { usePathname } from "next/navigation"

// Static hairline column guides. The old full-screen video froze Chrome on low-end GPUs (e.g. Chromebooks).
export function BackgroundWaves() {
  const pathname = usePathname()
  if (pathname?.startsWith("/docs")) return null
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 bg-background">
      <div className="mx-auto h-full max-w-6xl border-x border-foreground/[0.06] bg-[linear-gradient(to_right,color-mix(in_oklab,var(--foreground)_6%,transparent)_1px,transparent_1px)] bg-[size:25%_100%] px-4 sm:px-6" />
    </div>
  )
}
