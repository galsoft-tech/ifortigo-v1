"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { MenuIcon, XIcon } from "lucide-react"

import { navLinks } from "@/lib/site"

export function SiteHeader() {
  const path = usePathname()
  const [open, setOpen] = React.useState(false)
  const button = React.useRef<HTMLButtonElement>(null)

  React.useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      setOpen(false)
      button.current?.focus()
    }
    addEventListener("keydown", onKey)
    return () => removeEventListener("keydown", onKey)
  }, [open])

  return (
    <>
      <div className="bar">Field sales software for van sales and direct store delivery</div>
      <header className="top">
        <div className="w">
          <Link href="/" aria-label="iFortigo home" onClick={() => setOpen(false)}>
            <Image src="/ifortigo.svg" alt="iFortigo" width={283} height={108} loading="eager" />
          </Link>
          <nav id="nav" aria-label="Main" className={open ? "o" : undefined}>
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} aria-current={path === link.href ? "page" : path.startsWith(link.href) ? "true" : undefined} onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="r">
            <Link className="pill ink" href="/contact/" onClick={() => setOpen(false)}>Book a demo</Link>
            <button ref={button} type="button" className="mb" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
              {open ? <XIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </header>
    </>
  )
}
