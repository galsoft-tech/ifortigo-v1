import Image from "next/image"
import Link from "next/link"
import { CheckIcon, ClockIcon, PrinterIcon, ReceiptTextIcon, StoreIcon, WifiOffIcon } from "lucide-react"

import { Cta } from "@/components/cta"
import { Dashboard } from "@/components/dashboard"
import { DemoVideo } from "@/components/demo-video"
import { ModuleIcon } from "@/components/module-icon"
import { BasketProvider, InvoicePane, OrderPane, RoutePane } from "@/components/screens"
import { modules, teams } from "@/lib/content"
import { pageMeta } from "@/lib/seo"
import { site } from "@/lib/site"

export const metadata = pageMeta("/", site.title, site.description)

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", name: site.name, url: site.url, logo: `${site.url}/ifortigo.svg` },
    {
      "@type": "SoftwareApplication",
      name: site.name,
      url: site.url,
      description: site.description,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Mobile, Web",
    },
  ],
}

const facts = [
  [WifiOffIcon, "Works offline"],
  [PrinterIcon, "Bluetooth printing"],
  [ReceiptTextIcon, "VAT for each item"],
  [StoreIcon, "Built to connect to your ERP"],
  [ClockIcon, "Support day and night"],
] as const

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="hero">
        <div className="w">
          <div className="head">
            <div><span className="dot">For teams that sell from the van</span><h1>One app to run your <em>van sales and deliveries</em></h1></div>
            <div>
              <p>Reps follow their route, take orders, print VAT invoices and record returns. Managers see every sale as it happens.</p>
              <div className="btns"><Link className="pill ink" href="/contact/">Book a demo</Link><a className="pill out" href="#demo">Watch the demo</a></div>
            </div>
          </div>
          <div className="stage">
            <Image src="/img/van.webp" width={2100} height={1000} loading="eager" fetchPriority="high" alt="Blue delivery van with a see-through side, showing boxes and crates of fruit inside" />
            <div className="load">
              <div className="top"><span>Stock on Van 04</span><span>Sample</span></div>
              <div className="big num">86<small>cases left</small></div>
              <div className="inner">
                <div className="seg" aria-hidden="true">{Array.from({ length: 24 }, (_, i) => <i key={i} className={i < 17 ? "on" : undefined} style={{ "--i": i } as React.CSSProperties} />)}</div>
                <div className="row"><span>Loaded this morning</span><b className="num">120</b></div>
                <div className="row"><span>Sold so far</span><b className="num">34</b></div>
              </div>
            </div>
          </div>
          <ul className="facts">{facts.map(([Icon, text]) => <li key={text}><span className="i"><Icon aria-hidden="true" /></span>{text}</li>)}</ul>
        </div>
      </section>

      <section className="sec say">
        <div className="w">
          <h2>iFortigo is for companies whose reps sell and deliver straight to shops. <span className="g">It keeps the route, the order, the invoice and the stock count in one place.</span></h2>
          <ul className="grid4">
            <li><b>1</b>app for the whole working day</li><li><b>8</b>tools, from route to report</li>
            <li><b>24/7</b>support when you need help</li><li><b>0</b>signal needed to take an order</li>
          </ul>
        </div>
        <Image className="cut" src="/img/van.webp" width={2100} height={1000} alt="" />
      </section>

      <section className="sec flush" id="demo">
        <div className="w">
          <div className="mid"><h2>Watch one sale reach the office</h2><p>The rep sells on the phone. The manager’s dashboard changes with it. This example uses sample data.</p></div>
          <DemoVideo />
        </div>
      </section>

      <section className="sec flush">
        <div className="w">
          <div className="mid"><h2>The rep’s whole visit, done in the app</h2><p>Find the shop, take the order and hand over the invoice. No paper forms to type in later.</p></div>
          <BasketProvider>
            <div className="f3">
              <article><RoutePane /><h3>Follow the route</h3><p className="t">Every stop for the day, in order. Managers can move a stop when plans change.</p></article>
              <article><OrderPane /><h3>Take the order</h3><p className="t">See what is left on the van while you sell. Try the plus and minus buttons.</p></article>
              <article><InvoicePane /><h3>Print the invoice</h3><p className="t">VAT is worked out for each item. Print by Bluetooth or send it without paper.</p></article>
            </div>
          </BasketProvider>
          <p className="hint">App screens on this site use sample data.</p>
        </div>
      </section>

      <section className="dk sec">
        <div className="w xr">
          <div>
            <h2>Know what is on every van</h2>
            <p>Each sale and return changes the count, so the rep and the office see the same number.</p>
            <ul className="sq"><li>Check stock while talking to the customer</li><li>Record the reason for every return</li><li>Send the records to your ERP</li></ul>
          </div>
          <div className="pic">
            <Image src="/img/xray.webp" width={1500} height={714} alt="Outline of a loaded van, showing the boxes inside" />
            <div className="fl f1"><span className="sm">Water 500 ml</span><div className="n num">22 cases</div><div className="row"><span>Loaded</span><b>40</b></div><div className="row"><span>Sold</span><b>18</b></div></div>
            <div className="fl f2"><b>Return recorded</b><div className="row"><span>Orange juice 1 L</span><b>2</b></div><div className="row"><span>Reason</span><b>Damaged</b></div></div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="w">
          <div className="mid"><h2>See every van from the office</h2><p>Pick a van to see its route, its sales and what is left to deliver.</p></div>
          <Dashboard />
          <div className="after"><Link className="pill out" href="/managers/">More for managers</Link></div>
        </div>
      </section>

      <section className="sec flush">
        <div className="w rep">
          <div className="ph"><Image src="/img/phone.webp" width={640} height={1379} alt="iFortigo app home screen with total outstanding and shortcuts for sales orders, invoices and returns" /></div>
          <div>
            <h2>Less typing. <span className="g">More time with the customer.</span></h2>
            <ul>{teams[0].points.map((point) => <li key={point}><span className="i"><CheckIcon aria-hidden="true" /></span>{point}</li>)}</ul>
            <Link className="pill out" href="/sales-reps/">Follow a rep’s day</Link>
          </div>
        </div>
      </section>

      <section className="sec flush">
        <div className="w">
          <h2>Eight tools, <span className="g">one app.</span></h2>
          <ul className="tl">
            {modules.map((m) => (
              <li key={m.slug}><Link href={`/features/${m.slug}/`}><span className="i"><ModuleIcon slug={m.slug} /></span><h3>{m.name}</h3><p>{m.items}</p></Link></li>
            ))}
          </ul>
        </div>
      </section>

      <Cta />
    </>
  )
}
