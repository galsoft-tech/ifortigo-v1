"use client"

import * as React from "react"

import { useCount } from "@/hooks/use-count"
import { fleet, money, pointAt, salesOf, stopsDone } from "@/lib/fleet"

/** Large dark map with all routes. The list picks a van; the map can be clicked too. */
export function FleetMap() {
  const [selected, setSelected] = React.useState(1)
  const van = fleet[selected]
  const done = stopsDone(van)
  const shown = useCount(salesOf(van))
  const sales = fleet.reduce((sum, v) => sum + salesOf(v), 0)
  const stops = fleet.reduce((sum, v) => sum + stopsDone(v), 0)
  const planned = fleet.reduce((sum, v) => sum + v.stops.length, 0)

  return (
    <div className="fm">
      <div className="fmap" style={{ "--cx": pointAt(van, van.big)[0] / 1240 } as React.CSSProperties}>
        <svg viewBox="0 0 1240 560" aria-hidden="true">
          <g stroke="#262a30" strokeWidth="11" fill="none"><path d="M-10 250 1250 60M-10 420 1250 230M-10 560 1250 400M110-10 150 570M390-10 410 570M640-10 650 570M880-10 875 570M1110-10 1080 570" /></g>
          <g stroke="#212429" strokeWidth="5" fill="none"><path d="M-10 160 1250-30M-10 335 1250 145M-10 495 1250 315M200 570 1250 490M30-10 60 570M200-10 235 570M300-10 325 570M480-10 495 570M560-10 572 570M730-10 735 570M800-10 803 570M960-10 950 570M1030-10 1015 570M1190-10 1160 570" /></g>
          {fleet.map((v, i) => {
            const on = i === selected
            const [x, y] = pointAt(v, v.big)
            return (
              <g key={v.id} className="fr" onClick={() => setSelected(i)}>
                <polyline points={v.big.join(" ")} fill="none" stroke="transparent" strokeWidth="40" />
                <polyline key={String(on)} className={on ? "draw" : undefined} pathLength={1} points={v.big.join(" ")} fill="none" stroke={on ? "#5b8cff" : "#4a4f58"} strokeWidth={on ? 4 : 3} strokeLinejoin="round" />
                {v.big.slice(1, -1).map(([cx, cy]) => <circle key={cx} cx={cx} cy={cy} r="6" fill="#17191d" stroke={on ? "#8db2ff" : "#646a74"} strokeWidth="2.5" />)}
                {on ? <circle cx={x} cy={y} r="20" fill="#5b8cff" opacity=".28" className="pulse" /> : null}
                <circle cx={x} cy={y} r="9" fill={on ? "#fff" : "#a7abb3"} />
                <text x={x} y={y - 24} textAnchor="middle" fill={on ? "#fff" : "#a7abb3"}>{v.id}</text>
              </g>
            )
          })}
        </svg>
      </div>
      <div className="fcard">
        <div className="row"><span className="live">{van.area}</span><span>Sample</span></div>
        <div className="big num">{money(shown)}<small>AED</small></div>
        <ul className="ls num">
          {van.stops.map((s, i) => <li key={s.name} className={i < done ? "d" : i === done ? "n" : undefined}><i />{s.name}<span>{s.sale ? money(s.sale) : s.time}</span></li>)}
        </ul>
      </div>
      <div className="fpick">
        {fleet.map((v, i) => (
          <button type="button" key={v.id} aria-pressed={i === selected} onClick={() => setSelected(i)}>
            <b>{v.id}</b><span>{stopsDone(v)} of {v.stops.length} stops</span>
          </button>
        ))}
        <p className="num"><b>AED {money(sales)}</b><span>{stops} of {planned} stops, all vans</span></p>
      </div>
    </div>
  )
}
