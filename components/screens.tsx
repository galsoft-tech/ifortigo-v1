"use client"

/** Small app screens. All of them use sample data. */
import * as React from "react"

import { fleet, money, salesOf } from "@/lib/fleet"

export function Win({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className="win"><div className={`pane ${className}`}>{children}</div></div>
}

export function RoutePane() {
  return (
    <Win className="map">
      <svg viewBox="0 0 520 318" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="520" height="318" fill="#f7f8f9" />
        <g stroke="#e3e6ea" strokeWidth="9" fill="none"><path d="M-10 68 530 13M-10 156 530 115M-10 257 530 209M25-10 60 330M140-10 170 330M250-10 265 330M365-10 360 330M470-10 455 330" /></g>
        <g stroke="#eceef1" strokeWidth="4"><path d="M-10 112 530 64M-10 207 530 163M85-10 115 330M200-10 218 330M310-10 312 330M418-10 408 330" /></g>
        <g transform="translate(80 -14)">
        <path className="draw" pathLength={1} d="M50 210 81 243 184 233 180 136 282 128 284 32" fill="none" stroke="#2259c7" strokeWidth="3.5" strokeLinejoin="round" />
        <g fill="#fff" stroke="#2259c7" strokeWidth="3"><circle cx="50" cy="210" r="7" /><circle cx="184" cy="233" r="7" /><circle cx="284" cy="32" r="7" /></g>
        <circle cx="180" cy="136" r="17" fill="#2259c7" opacity=".16" className="pulse" /><circle cx="180" cy="136" r="8" fill="#2259c7" />
        </g>
      </svg>
      <div className="next"><div><b>Marina Mini Mart</b><small>Stop 3 of 4, next up</small></div><span className="tag">8 min</span></div>
    </Win>
  )
}

const goods = [
  { name: "Water 500 ml", price: 12, stock: 22 },
  { name: "Orange juice 1 L", price: 28.5, stock: 14 },
  { name: "Rice 5 kg", price: 31, stock: 9 },
]

const Basket = React.createContext<[number[], (index: number, change: number) => void]>([[], () => {}])

/** The order and the invoice inside it share one basket. */
export function BasketProvider({ children }: { children: React.ReactNode }) {
  const [amounts, setAmounts] = React.useState([6, 3, 2])
  const change = (index: number, by: number) =>
    setAmounts((now) => now.map((n, i) => (i === index ? Math.max(0, Math.min(goods[i].stock, n + by)) : n)))
  return <Basket value={[amounts, change]}>{children}</Basket>
}

function useTotals() {
  const [amounts, change] = React.useContext(Basket)
  const net = goods.reduce((sum, item, i) => sum + item.price * amounts[i], 0)
  const vat = Math.round(net * 5) / 100
  return { amounts, change, net, vat }
}

export function OrderPane() {
  const { amounts, change, net, vat } = useTotals()
  return (
    <Win>
      <div className="hd"><span>Marina Mini Mart</span><span className="tag">New order</span></div>
      {goods.map((item, i) => (
        <div className="it" key={item.name}>
          <div><b>{item.name}</b><small className="sm num">AED {money(item.price)}, {item.stock - amounts[i]} cases left</small></div>
          <div className="st num">
            <button type="button" aria-label={`One less ${item.name}`} onClick={() => change(i, -1)}>−</button>
            <span>{amounts[i]}</span>
            <button type="button" aria-label={`One more ${item.name}`} onClick={() => change(i, 1)}>+</button>
          </div>
        </div>
      ))}
      <div className="tot num" aria-live="polite"><span>Total with VAT</span><b>AED {money(net + vat)}</b></div>
    </Win>
  )
}

export function InvoicePane() {
  const { amounts, net, vat } = useTotals()
  return (
    <Win className="pr">
      <div className="rc num">
        <b className="t14">Tax invoice</b><span className="sm">Marina Mini Mart, sample</span><hr />
        {goods.map((item, i) => amounts[i] ? <div className="row" key={item.name}><span>{amounts[i]} × {item.name}</span><b>{money(item.price * amounts[i])}</b></div> : null)}
        <hr />
        <div className="row"><span>Subtotal</span><b>{money(net)}</b></div>
        <div className="row"><span>VAT 5%</span><b>{money(vat)}</b></div>
        <div className="row t14"><b>Total AED</b><b>{money(net + vat)}</b></div>
        <div className="bars" />
      </div>
    </Win>
  )
}

const taxed = [
  { name: "Water 500 ml", net: 72, rate: 5 },
  { name: "Orange juice 1 L", net: 85.5, rate: 5 },
  { name: "Exempt item", net: 40, rate: 0 },
]

export function VatPane() {
  const vat = taxed.map((t) => Math.round(t.net * t.rate) / 100)
  const net = taxed.reduce((sum, t) => sum + t.net, 0)
  const tax = vat.reduce((sum, v) => sum + v, 0)
  return (
    <Win>
      <div className="hd"><span>VAT on this invoice</span><span className="tag">AED</span></div>
      <table className="plain num">
        <thead><tr><th>Item</th><th>Net</th><th>Rate</th><th>VAT</th></tr></thead>
        <tbody>{taxed.map((t, i) => <tr key={t.name}><td><b>{t.name}</b></td><td>{money(t.net)}</td><td>{t.rate ? `${t.rate}%` : "Exempt"}</td><td>{money(vat[i])}</td></tr>)}</tbody>
      </table>
      <div className="sum num"><div className="row"><span>Before VAT</span><b>{money(net)}</b></div><div className="row"><span>VAT</span><b>{money(tax)}</b></div></div>
      <div className="tot num"><span>Total</span><b>AED {money(net + tax)}</b></div>
    </Win>
  )
}

export function DiscountPane() {
  const [percent, setPercent] = React.useState(4)
  const order = 640
  const over = percent > 5
  return (
    <Win>
      <div className="hd"><span>Gold Street Grocery</span><span className="tag">Limit 5%</span></div>
      <div className="pct num">{percent}%<small>off AED {money(order)}</small></div>
      <input className="range" type="range" min={0} max={12} value={percent} aria-label="Discount in percent" onChange={(e) => setPercent(+e.target.value)} />
      <div className="row scale num" aria-hidden="true"><span>0%</span><span>12%</span></div>
      <p className={over ? "note warn" : "note"} role="status">{over ? "Above the limit. Sent to a manager for approval." : "Within the limit. Applied straight away."}</p>
      <div className="tot num"><span>Order after discount</span><b>AED {money(order * (1 - percent / 100))}</b></div>
    </Win>
  )
}

export function ReturnPane() {
  const reasons = ["Damaged", "Expired", "Wrong item", "Not sold"]
  const [reason, setReason] = React.useState(reasons[0])
  return (
    <Win>
      <div className="hd"><span>Palm Supermarket</span><span className="tag">Return</span></div>
      <div className="it"><div><b>Orange juice 1 L</b><small className="sm">From today’s delivery</small></div><b className="num">2 cases</b></div>
      <div className="why"><span className="sm">Why did it come back?</span>
        <div className="chips">{reasons.map((r) => <button type="button" key={r} aria-pressed={r === reason} onClick={() => setReason(r)}>{r}</button>)}</div>
      </div>
      <div className="tot"><span>Reason recorded</span><b aria-live="polite">{reason}</b></div>
    </Win>
  )
}

export function ChannelsPane() {
  const rows = [
    { name: "Field sales", text: "Five vans today", total: fleet.reduce((sum, van) => sum + salesOf(van), 0) },
    { name: "Corporate sales", text: "Orders taken by the office", total: 12400 },
    { name: "Point of sale", text: "Sales at the counter", total: 3815.5 },
  ]
  return (
    <Win>
      <div className="hd"><span>Sales today</span><span className="tag">AED</span></div>
      {rows.map((r) => <div className="it" key={r.name}><div><b>{r.name}</b><small className="sm">{r.text}</small></div><b className="num">{money(r.total)}</b></div>)}
      <div className="tot num"><span>All channels</span><b>{money(rows.reduce((sum, r) => sum + r.total, 0))}</b></div>
    </Win>
  )
}

export function TeamPane() {
  const checkIns = ["07:42", "07:30", "08:05", "07:21", null]
  return (
    <Win>
      <div className="hd"><span>Attendance</span><span className="tag">4 of 5 checked in</span></div>
      {fleet.map((van, i) => (
        <div className="it slim" key={van.id}><div><b>{van.id} rep</b><small className="sm">{van.area}</small></div><span className={checkIns[i] ? "num" : "sm"}>{checkIns[i] ?? "Covered, on leave"}</span></div>
      ))}
    </Win>
  )
}
