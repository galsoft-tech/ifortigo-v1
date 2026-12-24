import Image from "next/image"
import Link from "next/link"

import { Cta } from "@/components/cta"
import { ModuleIcon } from "@/components/module-icon"
import { BasketProvider, ChannelsPane, DiscountPane, InvoicePane, OrderPane, ReturnPane, RoutePane, TeamPane, VatPane } from "@/components/screens"
import { modules } from "@/lib/content"
import { pageMeta } from "@/lib/seo"

export const metadata = pageMeta(
  "/features/",
  "Features: routes, orders, VAT invoices and returns",
  "The eight tools in iFortigo: route planning, order taking, invoicing, VAT, discount control, returns, sales channels, and team and reports."
)

const panes: Record<string, React.ComponentType> = {
  "route-planning": RoutePane,
  "order-taking": OrderPane,
  "invoicing-and-delivery": InvoicePane,
  "vat-and-tax": VatPane,
  "discount-control": DiscountPane,
  returns: ReturnPane,
  "sales-channels": ChannelsPane,
  "team-and-reports": TeamPane,
}

export default function Features() {
  return (
    <>
      <section className="ph1 fh">
        <Image className="ln" src="/img/line.webp" alt="" width={1300} height={619} loading="eager" />
        <div className="w">
          <h1>Eight tools for the van, <em>in one app</em></h1>
          <p>They keep the route, the order, the invoice and the stock count in one place.</p>
          <nav className="jump" aria-label="Features">
            {modules.map((m) => <a key={m.slug} href={`#${m.slug}`}><span className="i"><ModuleIcon slug={m.slug} /></span>{m.name}</a>)}
          </nav>
        </div>
      </section>
      <BasketProvider>
        <div className="w feats">
          {modules.map((m) => {
            const Pane = panes[m.slug]
            return (
              <section key={m.slug} id={m.slug} className="feat">
                <div>
                  <h2>{m.name}</h2>
                  <p>{m.lead}</p>
                  <ul className="sq">{m.points.map((point) => <li key={point}>{point}</li>)}</ul>
                  <Link className="pill out" href={`/features/${m.slug}/`} aria-label={`See how ${m.name} works`}>See how it works</Link>
                </div>
                <Pane />
              </section>
            )
          })}
          <p className="hint">App screens on this site use sample data.</p>
        </div>
      </BasketProvider>
      <Cta />
    </>
  )
}
