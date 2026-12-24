import Image from "next/image"
import Link from "next/link"

import { site } from "@/lib/site"

const columns = [
  { title: "Product", links: [["/features/", "Features"], ["/how-it-works/", "How it works"], ["/questions/", "Questions"]] },
  { title: "Your team", links: [["/sales-reps/", "Sales reps"], ["/managers/", "Managers"]] },
]

export function SiteFooter() {
  return (
    <footer className="foot">
      <div className="w c">
        <div>
          <Image src="/ifortigo.svg" alt="iFortigo" width={283} height={108} />
          <p>Field sales software for van sales and delivery teams.</p>
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <b>{column.title}</b>
            <ul>
              {column.links.map(([href, label]) => (
                <li key={href}><Link href={href}>{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <b>Talk to us</b>
          <ul>
            <li><Link href="/contact/">Book a demo</Link></li>
            <li><a href={site.whatsapp} target="_blank" rel="noopener">WhatsApp</a></li>
          </ul>
        </div>
      </div>
      <div className="w legal">
        <span>© {new Date().getFullYear()} iFortigo. All rights reserved.</span>
        <Link href="/privacy-policy/">Privacy policy</Link>
      </div>
      <div className="ghost" aria-hidden="true">ifortigo</div>
    </footer>
  )
}
