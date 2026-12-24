"use client"

import * as React from "react"
import Image from "next/image"
import { ChartNoAxesColumnIcon, ClipboardListIcon, PrinterIcon, RouteIcon, Undo2Icon, UsersIcon } from "lucide-react"

import { useCount } from "@/hooks/use-count"
import { fleet, money, pointAt, salesOf, stopsDone } from "@/lib/fleet"

export function Dashboard() {
  const [selected, setSelected] = React.useState(0)
  const [answer, setAnswer] = React.useState("")
  const van = fleet[selected]
  const done = stopsDone(van)
  const [x, y] = pointAt(van, van.route)
  const sales = useCount(salesOf(van))
  const left = useCount(van.loaded - van.sold)

  return (
    <div className="dash">
      <div className="top2"><span>Today’s routes</span><span className="live">Live, sample data</span></div>
      <div className="body">
        <div className="side i" aria-hidden="true">
          {[RouteIcon, ClipboardListIcon, PrinterIcon, Undo2Icon, UsersIcon, ChartNoAxesColumnIcon].map((Icon, i) => <span key={i}><Icon /></span>)}
        </div>
        <div className="vans">
          <div className="cap">Vans <span>{fleet.length} today</span></div>
          {fleet.map((v, i) => (
            <button type="button" className="van" key={v.id} aria-pressed={i === selected} onClick={() => setSelected(i)}>
              <Image src="/img/van-s.webp" alt="" width={520} height={248} />
              <span><b>{v.id}</b><small className="sm">{v.area}</small></span>
              <span className="pg"><i style={{ width: `${(stopsDone(v) / v.stops.length) * 100}%` }} /></span>
            </button>
          ))}
        </div>
        <div className="main">
          <div className="mh"><div><b>{van.id}</b><small className="sm">{van.area} route</small></div><span className="tag">{done === van.stops.length ? "Route finished" : `On the way to stop ${done + 1}`}</span></div>
          <Image key={van.id} className="arrive" src="/img/van-m.webp" alt="" width={1100} height={524} />
          <div className="k3 num">
            <div><b>{money(sales)}</b>Sales, AED</div>
            <div><b>{done} of {van.stops.length}</b>Stops done</div>
            <div><b>{Math.round(left)}</b>Cases left</div>
          </div>
          <table className="tb num">
            <thead><tr><th>Invoices today</th><th>Time</th><th>AED</th></tr></thead>
            <tbody>{van.stops.filter((s) => s.sale).map((s) => <tr key={s.name}><td>{s.name}</td><td>{s.time}</td><td>{money(s.sale!)}</td></tr>)}</tbody>
          </table>
        </div>
        <div className="rt">
          <div className="mp">
            <svg viewBox="0 0 270 210" aria-hidden="true">
              <g stroke="#2a2d33" strokeWidth="7" fill="none"><path d="M-5 60 280 30M-5 125 280 100M-5 190 280 165M50-5 70 215M125-5 130 215M205-5 200 215" /></g>
              <g stroke="#23262b" strokeWidth="3"><path d="M-5 92 280 66M-5 158 280 133M90-5 100 215M165-5 165 215M242-5 236 215" /></g>
              <polyline key={van.id} className="draw" pathLength={1} points={van.route.join(" ")} fill="none" stroke="#5b8cff" strokeWidth="3" strokeLinejoin="round" />
              {van.route.slice(1, -1).map(([cx, cy]) => <circle key={cx} cx={cx} cy={cy} r="4.5" fill="#17191d" stroke="#8db2ff" strokeWidth="2" />)}
              <circle cx={x} cy={y} r="13" fill="#5b8cff" opacity=".25" className="pulse" /><circle cx={x} cy={y} r="6" fill="#fff" />
            </svg>
            <span>{van.area}</span>
          </div>
          <ul className="ls num">
            {van.stops.map((s, i) => <li key={s.name} className={i < done ? "d" : i === done ? "n" : undefined}><i />{s.name}<span>{s.time}</span></li>)}
          </ul>
          <div className="ask">
            <b>Van 07 asks for 8% off</b>Harbour Foods. The rep’s limit is 5%.
            {answer ? <p className="ok" role="status">{answer}</p> : (
              <div>
                <button type="button" className="pill ink" onClick={() => setAnswer("Discount approved")}>Approve</button>
                <button type="button" className="pill out" onClick={() => setAnswer("Discount declined")}>Decline</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
