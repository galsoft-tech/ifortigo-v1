"use client"

/** Small things to try on the tool pages. Each pairs the rep's phone with what the office sees. Sample data. */
import * as React from "react"

import { FleetMap } from "@/components/fleet-map"
import { BasketProvider, InvoicePane, OrderPane, Win } from "@/components/screens"
import { fleet, money, salesOf } from "@/lib/fleet"

function Chips({ options, value, onPick }: { options: string[]; value: string; onPick: (option: string) => void }) {
  return <div className="chips">{options.map((o) => <button type="button" key={o} aria-pressed={o === value} onClick={() => onPick(o)}>{o}</button>)}</div>
}

function Bars({ rows, max, show = String }: { rows: [string, number][]; max: number; show?: (n: number) => string }) {
  return (
    <ul className="tbar num">
      {rows.map(([name, n]) => <li key={name}><span>{name}</span><b>{show(n)}</b><i><u style={{ width: `${Math.min(100, (n / max) * 100)}%` }} /></i></li>)}
    </ul>
  )
}

function OrderTry() {
  return <BasketProvider><div className="try2"><OrderPane /><InvoicePane /></div></BasketProvider>
}

function InvoiceTry() {
  const [how, setHow] = React.useState("Print by Bluetooth")
  const [signal, setSignal] = React.useState(true)
  const [made, setMade] = React.useState(false)
  const paper = how === "Print by Bluetooth"
  return (
    <div className="try2">
      <Win>
        <div className="hd"><span>Marina Mini Mart</span><button type="button" className="sw" role="switch" aria-checked={signal} onClick={() => setSignal(!signal)}><span>Signal</span><i /></button></div>
        <div className="it"><div><b>21 cases</b><small className="sm">Water, orange juice and rice</small></div><b className="num">AED 472.50</b></div>
        <div className="why"><span className="sm">How does the customer want it?</span><Chips options={["Print by Bluetooth", "Without paper"]} value={how} onPick={setHow} /></div>
        <button type="button" className={`pill act ${made ? "out" : "ink"}`} onClick={() => setMade(!made)}>{made ? "Start again" : "Create invoice"}</button>
      </Win>
      <Win className="pr">
        <div className={made ? "rc num feed in" : "rc num feed"} aria-hidden={!made}>
          <b className="t14">Tax invoice</b><span className="sm">{paper ? "Printed by Bluetooth" : "Sent without paper"}</span><hr />
          <div className="row"><span>10 × Water 500 ml</span><b>114.00</b></div><div className="row"><span>2 × Orange juice 1 L</span><b>57.00</b></div><div className="row"><span>9 × Rice 5 kg</span><b>279.00</b></div><hr />
          <div className="row"><span>VAT 5%</span><b>22.50</b></div><div className="row t14"><b>Total AED</b><b>472.50</b></div>
        </div>
        <div className="tot" role="status"><span>{made ? "Invoice" : "No invoice yet"}</span><b>{made ? (signal ? "At the office" : "Safe on the phone") : ""}</b></div>
      </Win>
    </div>
  )
}

const taxed: [string, number][] = [["Water 500 ml", 72], ["Orange juice 1 L", 85.5], ["Rice 5 kg", 62]]

function VatTry() {
  const [exempt, setExempt] = React.useState([false, false, true])
  const vat = taxed.map(([, net], i) => (exempt[i] ? 0 : Math.round(net * 5) / 100))
  const sum = (list: number[]) => list.reduce((a, b) => a + b, 0)
  const free = sum(taxed.map(([, net], i) => (exempt[i] ? net : 0)))
  const net = sum(taxed.map(([, n]) => n))
  return (
    <div className="try2">
      <Win>
        <div className="hd"><span>Rate for each item</span><span className="tag">Sample rates</span></div>
        {taxed.map(([name, amount], i) => (
          <div className="it" key={name}>
            <div><b>{name}</b><small className="sm num">Net AED {money(amount)}</small></div>
            <button type="button" className="sw" role="switch" aria-checked={!exempt[i]} aria-label={`Charge VAT on ${name}`} onClick={() => setExempt(exempt.map((e, j) => (j === i ? !e : e)))}><span>{exempt[i] ? "Exempt" : "VAT 5%"}</span><i /></button>
          </div>
        ))}
      </Win>
      <Win>
        <div className="hd"><span>VAT on this order</span><span className="tag">AED</span></div>
        <div className="sum t14 num">
          <div className="row"><span>Taxed at 5%</span><b>{money(net - free)}</b></div><div className="row"><span>Exempt</span><b>{money(free)}</b></div>
          <div className="row"><span>Before VAT</span><b>{money(net)}</b></div>
        </div>
        <div className="pct num">{money(sum(vat))}<small>VAT to add</small></div>
        <div className="tot num" aria-live="polite"><span>Total with VAT</span><b>AED {money(net + sum(vat))}</b></div>
      </Win>
    </div>
  )
}

function DiscountTry() {
  const [percent, setPercent] = React.useState(4)
  const [state, setState] = React.useState<"" | "waiting" | "Approved" | "Declined">("")
  const over = percent > 5
  const given = over && state !== "Approved" ? 0 : percent
  const note = !over ? "Within your limit. Applied at once." : state === "" ? "Above your limit of 5%." : state === "waiting" ? "Waiting for the manager." : `${state} by the manager.`
  return (
    <div className="try2">
      <Win>
        <div className="hd"><span>Gold Street Grocery</span><span className="tag">Limit 5%</span></div>
        <div className="pct num">{percent}%<small>off AED 640.00</small></div>
        <input className="range" type="range" min={0} max={12} value={percent} aria-label="Discount in percent" onChange={(e) => { setPercent(+e.target.value); setState("") }} />
        <p className={over && state !== "Approved" ? "note warn" : "note"} role="status">{note}</p>
        <div className="row t14 num pay"><span>To pay before VAT</span><b>AED {money(640 * (1 - given / 100))}</b></div>
        <button type="button" className="pill ink act" disabled={!over || state !== ""} onClick={() => setState("waiting")}>{over ? (state ? "Request sent" : "Ask for approval") : "No approval needed"}</button>
      </Win>
      <Win>
        <div className="hd"><span>Manager</span><span className="tag" aria-live="polite">{state === "waiting" ? "1 waiting" : "All answered"}</span></div>
        {over && state ? (
          <div className="it"><div><b>Gold Street Grocery</b><small className="sm num">Van 07, {percent}% off AED 640.00</small></div>{state === "waiting" ? null : <span className="tag">{state}</span>}</div>
        ) : null}
        {over && state === "waiting" ? <div className="btns two"><button type="button" className="pill ink" onClick={() => setState("Approved")}>Approve</button><button type="button" className="pill out" onClick={() => setState("Declined")}>Decline</button></div> : null}
        <div className="it"><div><b>Lagoon Grocery</b><small className="sm">6% off</small></div><span className="tag q">Approved</span></div>
        <div className="it"><div><b>Coast Supermarket</b><small className="sm">7% off</small></div><span className="tag q">Declined</span></div>
      </Win>
    </div>
  )
}

const reasons = ["Damaged", "Expired", "Wrong item", "Not sold"]

function ReturnTry() {
  const [cases, setCases] = React.useState(2)
  const [reason, setReason] = React.useState(reasons[0])
  return (
    <div className="try2">
      <Win>
        <div className="hd"><span>Palm Supermarket</span><span className="tag">Return</span></div>
        <div className="it">
          <div><b>Orange juice 1 L</b><small className="sm">From today’s delivery</small></div>
          <div className="st num"><button type="button" aria-label="One case less" onClick={() => setCases(Math.max(0, cases - 1))}>−</button><span aria-live="polite">{cases}</span><button type="button" aria-label="One case more" onClick={() => setCases(Math.min(12, cases + 1))}>+</button></div>
        </div>
        <div className="why"><span className="sm">Why did it come back?</span><Chips options={reasons} value={reason} onPick={setReason} /></div>
        <div className="tot"><span>Reason recorded</span><b aria-live="polite">{reason}</b></div>
      </Win>
      <Win>
        <div className="hd"><span>Returns by reason</span><span className="tag">This week, cases</span></div>
        <Bars max={16} rows={reasons.map((r, i) => [r, [4, 3, 2, 1][i] + (r === reason ? cases : 0)])} />
      </Win>
    </div>
  )
}

const field = fleet.reduce((sum, van) => sum + salesOf(van), 0)
const adds = [
  { name: "Van sale", text: "Marina Mini Mart", amount: 472.5 },
  { name: "Company order", text: "Taken by the office", amount: 1250 },
  { name: "Counter sale", text: "Point of sale", amount: 86 },
]

function ChannelsTry() {
  const [count, setCount] = React.useState([0, 0, 0])
  const [view, setView] = React.useState("By channel")
  const van = field + count[0] * adds[0].amount
  const company = 12400 + count[1] * adds[1].amount
  const counter = 3815.5 + count[2] * adds[2].amount
  const rows: [string, number][] = view === "By channel"
    ? [["Corporate sales", company], ["Field sales", van], ["Point of sale", counter]]
    : [["Companies", company], ["Groceries and mini marts", van - 2449], ["Counter customers", counter], ["Supermarkets", 2152], ["Cafeterias", 297]]
  return (
    <div className="try2">
      <Win>
        <div className="hd"><span>Add a sale</span><span className="tag">AED</span></div>
        {adds.map((a, i) => (
          <div className="it" key={a.name}><div><b>{a.name}</b><small className="sm num">{a.text}, {money(a.amount)}</small></div><button type="button" className="pill out slim" aria-label={`Add ${a.name.toLowerCase()}`} onClick={() => setCount(count.map((c, j) => (j === i ? c + 1 : c)))}>Add</button></div>
        ))}
        <div className="tot num" aria-live="polite"><span>All sales</span><b>AED {money(van + company + counter)}</b></div>
      </Win>
      <Win>
        <Chips options={["By channel", "By customer type"]} value={view} onPick={setView} />
        <Bars max={Math.max(company, van) * 1.05} show={money} rows={rows} />
      </Win>
    </div>
  )
}

function TeamTry() {
  const [status, setStatus] = React.useState("")
  const others = [["Van 07 rep", "Deira", "07:30"], ["Van 11 rep", "Al Quoz", "08:05"], ["Van 15 rep", "Jumeirah", "07:21"]]
  return (
    <div className="try2">
      <Win>
        <div className="hd"><span>Good morning</span><span className="tag">Van 04</span></div>
        <div className="it"><div><b>Today’s route</b><small className="sm">Dubai Marina</small></div><b>4 stops</b></div>
        <p className={status ? "note" : "note warn"} role="status">{status === "in" ? "Checked in at 07:42. Have a good day." : status === "leave" ? "Leave requested. The office can see it." : "You have not checked in yet."}</p>
        {status ? <button type="button" className="pill out act" onClick={() => setStatus("")}>Start again</button> : (
          <div className="act btns two"><button type="button" className="pill ink" onClick={() => setStatus("in")}>Check in</button><button type="button" className="pill out" onClick={() => setStatus("leave")}>Request leave</button></div>
        )}
      </Win>
      <Win>
        <div className="hd"><span>Attendance</span><span className="tag" aria-live="polite">{status === "in" ? 4 : 3} of 4 checked in</span></div>
        <div className="it"><div><b>Van 04 rep</b><small className="sm">Dubai Marina</small></div><span className={status ? "tag" : "tag q"}>{status === "in" ? "07:42" : status === "leave" ? "Leave requested" : "Not yet"}</span></div>
        {others.map(([name, area, time]) => <div className="it" key={name}><div><b>{name}</b><small className="sm">{area}</small></div><span className="num">{time}</span></div>)}
      </Win>
    </div>
  )
}

export const tries: Record<string, React.ComponentType> = {
  "route-planning": FleetMap,
  "order-taking": OrderTry,
  "invoicing-and-delivery": InvoiceTry,
  "vat-and-tax": VatTry,
  "discount-control": DiscountTry,
  returns: ReturnTry,
  "sales-channels": ChannelsTry,
  "team-and-reports": TeamTry,
}

/** Client side lookup, so the page can stay a server component. */
export function Try({ slug }: { slug: string }) {
  const Demo = tries[slug]
  return <Demo />
}
