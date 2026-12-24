import Image from "next/image"
import Link from "next/link"

import { Cta } from "@/components/cta"
import { OfflineDemo } from "@/components/offline-demo"
import { BasketProvider, InvoicePane, OrderPane, ReturnPane, RoutePane } from "@/components/screens"
import { pageMeta } from "@/lib/seo"

export const metadata = pageMeta(
  "/sales-reps/",
  "For sales reps: the whole route in one app",
  "Follow the route, take orders, print invoices and record returns from your phone, with or without internet."
)

const day = [
  { time: "08:00", title: "Check in and see the route", text: "Mark attendance on the phone. The day’s stops are already there, in order.", Pane: RoutePane },
  { time: "10:10", title: "Take the order", text: "Check stock and current offers while the customer decides. The total updates with every tap.", Pane: OrderPane },
  { time: "10:20", title: "Hand over the invoice", text: "The order becomes a VAT invoice. Print it by Bluetooth, or send it without paper.", Pane: InvoicePane },
  { time: "10:25", title: "Take back what did not sell", text: "Pick the item and the reason. The stock count on the van is corrected for you.", Pane: ReturnPane },
]

export default function SalesReps() {
  return (
    <>
      <section className="ph1">
        <div className="w">
          <div className="head">
            <h1>Your whole route, <em>on one phone</em></h1>
            <div>
              <p>See the next stop, take the order, print the invoice and record returns, from the first shop to the last.</p>
              <div className="btns"><Link className="pill ink" href="/contact/">Book a demo</Link><a className="pill out" href="#day">Follow a rep’s day</a></div>
            </div>
          </div>
          <div className="wide">
            <Image src="/img/driver.webp" alt="Sales rep in the driver’s seat checking his phone, with boxes beside him" width={1400} height={935} loading="eager" fetchPriority="high" />
            <Image className="over" src="/img/phone.webp" alt="iFortigo app home screen with shortcuts for sales orders, invoices and returns" width={640} height={1379} loading="eager" />
          </div>
        </div>
      </section>

      <section className="sec" id="day">
        <div className="w">
          <h2 className="narrow">A morning on the route, <span className="g">from <span className="whitespace-nowrap">check-in</span> to returns.</span></h2>
          <BasketProvider>
            <ol className="day">
              {day.map(({ time, title, text, Pane }) => (
                <li key={title}><time className="num">{time}</time><div><h3>{title}</h3><p>{text}</p></div><Pane /></li>
              ))}
            </ol>
          </BasketProvider>
          <p className="hint">App screens on this site use sample data.</p>
        </div>
      </section>

      <section className="dk sec">
        <div className="w off2">
          <div>
            <h2>No signal? <span className="g">Keep selling.</span></h2>
            <p>Reps can take orders and create invoices offline. Try it: take an order without signal, then switch the signal on.</p>
          </div>
          <OfflineDemo />
        </div>
      </section>

      <section className="sec">
        <div className="w duo">
          <Image src="/img/grocer.webp" alt="Shop worker carrying a crate of tomatoes" width={1400} height={788} />
          <div>
            <h2>The rest of the job is in there too</h2>
            <ul className="lines"><li>Request leave in the same app</li><li>See the offers your manager has shared</li><li>Record customer feedback at the shop</li><li>Get support at any hour, any day</li></ul>
          </div>
        </div>
      </section>
      <Cta title="Show iFortigo to your reps" />
    </>
  )
}
