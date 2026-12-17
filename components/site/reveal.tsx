import { ReactNode } from "react"

// Scroll-driven CSS reveal (see .reveal in globals.css): no JS, so content is never hidden before hydration.
export function Reveal({ children }: { children: ReactNode }) {
  return <div className="reveal">{children}</div>
}
