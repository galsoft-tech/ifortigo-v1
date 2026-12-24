import Image from "next/image"
import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { Cta } from "@/components/cta"
import { DemoVideo } from "@/components/demo-video"
import { Report } from "@/components/manager-tools"
import { steps } from "@/lib/content"
import { pageMeta } from "@/lib/seo"

export const metadata = pageMeta(
  "/how-it-works/",
  "How it works: from route plan to ERP",
  "The office plans the route, the rep sells and delivers, and the records go to your ERP. See how a day with iFortigo runs."
)

const flow = [
  { name: "Your office", text: "Plans the day", sends: ["Routes and stops", "Offers", "Discount limits"] },
  { name: "The rep’s phone", text: "Sells and delivers", sends: ["Orders and invoices", "Returns and reasons", "Attendance and feedback"] },
  { name: "Your ERP", text: "Runs stock and accounts", sends: ["Keeps the final record"] },
]

const ask = [
  ["How many reps you have", "So the demo matches the size of your team."],
  ["Which countries you sell in", "VAT rules are not the same everywhere."],
  ["Which ERP you use", "We will explain how the connection works."],
]

export default function HowItWorks() {
  return (
    <>
      <section className="ph1 plain1">
        <div className="w head">
          <h1>From the office to the shop <em>and back again</em></h1>
          <p>iFortigo joins the people who plan the day to the people who drive it. Here is one day, in three steps.</p>
        </div>
      </section>

      <section className="w steps">
        <div className="step">
          <div><p className="lab">Step 1</p><h2>{steps[0].title}</h2><p>{steps[0].text}</p></div>
          <div className="shot">
            <Image src="/img/load.webp" alt="Open van loaded with boxes and crates of fruit" width={1400} height={935} loading="eager" />
            <div className="fl"><b>Van 04, Dubai Marina</b><div className="row"><span>Stops planned</span><b>4</b></div><div className="row"><span>Cases loaded</span><b>120</b></div></div>
          </div>
        </div>
        <div className="step flip">
          <div><p className="lab">Step 2</p><h2>{steps[1].title}</h2><p>{steps[1].text}</p><Link className="pill out" href="/sales-reps/">Follow a rep’s day</Link></div>
          <div className="shot">
            <Image src="/img/grocer.webp" alt="Shop worker carrying a crate of tomatoes" width={1400} height={788} />
            <div className="fl"><b>Invoice printed</b><div className="row"><span>Palm Supermarket</span><b className="num">868.00</b></div><div className="row"><span>Time</span><b>09:25</b></div></div>
          </div>
        </div>
        <div className="step">
          <div><p className="lab">Step 3</p><h2>{steps[2].title}</h2><p>{steps[2].text}</p><Link className="pill out" href="/managers/">More for managers</Link></div>
          <Report />
        </div>
        <p className="hint">App screens on this site use sample data.</p>
      </section>

      <section className="sec flush" id="demo">
        <div className="w">
          <div className="mid"><h2>The three steps, in 36 seconds</h2><p>The rep sells on the phone. The manager’s dashboard changes with it. This example uses sample data.</p></div>
          <DemoVideo />
        </div>
      </section>

      <section className="dk sec">
        <div className="w">
          <h2 className="narrow">What moves between them</h2>
          <ol className="flow">
            {flow.map((f, i) => (
              <li key={f.name}>
                <h3>{f.name}</h3><p>{f.text}</p>
                <ul className="sq">{f.sends.map((s) => <li key={s}>{s}</li>)}</ul>
                {i < flow.length - 1 ? <span className="arr"><ArrowRightIcon aria-hidden="true" /></span> : null}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec">
        <div className="w askus">
          <h2>Before your demo, <span className="g">tell us three things.</span></h2>
          <dl>{ask.map(([q, a]) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}</dl>
        </div>
      </section>
      <Cta />
    </>
  )
}
