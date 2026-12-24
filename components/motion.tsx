"use client"

import * as React from "react"
import { usePathname } from "next/navigation"

/** Blocks that rise into place when scrolled to. Items in one group follow each other. */
const groups = [
  ".mid", ".vid", ".f3 > *", ".grid4 > *", ".xr > *", ".dash", ".rep > *", ".tl > *", ".feat > *", ".day > *",
  ".off2 > *", ".duo > *", ".mt > *", ".step > *", ".flow > *", ".askus > *", ".askus dl > *", ".say h2", ".cta .w > *", ".try2 > *",
]

/**
 * Only blocks still below the screen are hidden, and only once this has run, so the
 * page is complete without JavaScript. Nothing moves with reduced motion switched on.
 */
export function Motion() {
  const path = usePathname()

  React.useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // Also show anything already scrolled past, for example after a jump link.
          if (!entry.isIntersecting && entry.boundingClientRect.top > 0) continue
          ;(entry.target as HTMLElement).dataset.reveal = "shown"
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: "0px 0px -10% 0px" }
    )
    const seen: HTMLElement[] = []
    for (const el of document.querySelectorAll<HTMLElement>(groups.join(","))) {
      if (el.getBoundingClientRect().top < innerHeight) continue
      const order = el.parentElement ? [...el.parentElement.children].indexOf(el) : 0
      el.style.setProperty("--delay", `${(order % 4) * 90}ms`)
      el.dataset.reveal = "hidden"
      observer.observe(el)
      seen.push(el)
    }
    return () => {
      observer.disconnect()
      for (const el of seen) delete el.dataset.reveal
    }
  }, [path])

  return null
}
