"use client"

import * as React from "react"

import { fleet, money, salesOf, stopsDone } from "@/lib/fleet"

const requests = [
  { shop: "Harbour Foods", van: "Van 07", percent: 8, order: 1120.75 },
  { shop: "Coast Supermarket", van: "Van 15", percent: 7, order: 1284 },
  { shop: "Lagoon Grocery", van: "Van 18", percent: 6, order: 548 },
]

export function Approvals() {
  const [answers, setAnswers] = React.useState<Record<string, string>>({})
  const waiting = requests.length - Object.keys(answers).length
  return (
    <div className="win tall"><div className="pane">
      <div className="hd big2"><span>Discount requests</span><span className="tag" aria-live="polite">{waiting ? `${waiting} waiting` : "All answered"}</span></div>
      {requests.map((r) => (
        <div className="rq" key={r.shop}>
          <div><b>{r.shop}</b><small className="sm num">{r.van}, order of AED {money(r.order)}</small></div>
          <div className="off num">{r.percent}%<small>limit 5%</small></div>
          {answers[r.shop] ? (
            <button type="button" className="undo" onClick={() => setAnswers(Object.fromEntries(Object.entries(answers).filter(([shop]) => shop !== r.shop)))}>{answers[r.shop]}<span>Undo</span></button>
          ) : (
            <div className="btns">
              <button type="button" className="pill ink" aria-label={`Approve ${r.shop}`} onClick={() => setAnswers({ ...answers, [r.shop]: "Approved" })}>Approve</button>
              <button type="button" className="pill out" aria-label={`Decline ${r.shop}`} onClick={() => setAnswers({ ...answers, [r.shop]: "Declined" })}>Decline</button>
            </div>
          )}
        </div>
      ))}
    </div></div>
  )
}

const metrics = [
  { name: "Sales", unit: "AED", value: salesOf, show: money },
  { name: "Stops done", unit: "stops", value: stopsDone, show: String },
  { name: "Cases sold", unit: "cases", value: (v: (typeof fleet)[number]) => v.sold, show: String },
]

export function Report() {
  const [picked, setPicked] = React.useState(0)
  const { name, unit, value, show } = metrics[picked]
  const rows = fleet.map((van) => ({ van, n: value(van) })).sort((a, b) => b.n - a.n)
  return (
    <div className="win tall"><div className="pane">
      <div className="hd big2"><span>{name} by van</span><span className="tag">Today, {unit}</span></div>
      <div className="chips">{metrics.map((m, i) => <button type="button" key={m.name} aria-pressed={i === picked} onClick={() => setPicked(i)}>{m.name}</button>)}</div>
      <ul className="hb num">
        {rows.map(({ van, n }) => (
          <li key={van.id}><span>{van.id}<small className="sm">{van.area}</small></span><i><u style={{ width: `${(n / rows[0].n) * 100}%` }} /></i><b>{show(n)}</b></li>
        ))}
      </ul>
      <div className="tot num"><span>All vans</span><b>{show(rows.reduce((sum, r) => sum + r.n, 0))} {unit}</b></div>
    </div></div>
  )
}
