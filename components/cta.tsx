import Link from "next/link"

import { site } from "@/lib/site"

export function Cta({ title = "See iFortigo on your own routes" }: { title?: string }) {
  return (
    <section className="cta">
      <div className="w">
        <h2>{title}</h2>
        <p>Tell us how your team sells today. We will show you how it works in iFortigo.</p>
        <div className="btns">
          <Link className="pill ink" href="/contact/">Book a demo</Link>
          <a className="pill out" href={site.whatsapp} target="_blank" rel="noopener">Chat on WhatsApp</a>
        </div>
      </div>
    </section>
  )
}
