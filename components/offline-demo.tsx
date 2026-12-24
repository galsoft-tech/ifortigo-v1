"use client"

import * as React from "react"

import { money } from "@/lib/fleet"

const orders = [
  { shop: "Corner Grocery", total: 412.5 },
  { shop: "Palm Supermarket", total: 868 },
  { shop: "Marina Mini Mart", total: 230.48 },
  { shop: "Creek Cafeteria", total: 154.35 },
]

export function OfflineDemo() {
  const [online, setOnline] = React.useState(false)
  const [taken, setTaken] = React.useState(2)
  return (
    <div className="ofd">
      <div className="ofc">
        <div className="hd big2"><span>Today’s orders</span>
          <button type="button" className="sw" role="switch" aria-checked={online} onClick={() => setOnline(!online)}><span>Signal</span><i /></button>
        </div>
        <p className="note" role="status">{online ? "Online. Every order has reached the office." : "No signal. Orders are kept on the phone."}</p>
        {orders.slice(0, taken).map((o) => (
          <div className="it" key={o.shop}><div><b>{o.shop}</b><small className="sm">{online ? "Sent to the office" : "Saved on the phone"}</small></div><b className="num">{money(o.total)}</b></div>
        ))}
        {taken < orders.length ? (
          <button type="button" className="pill ink" onClick={() => setTaken(taken + 1)}>Take another order</button>
        ) : (
          <button type="button" className="pill out" onClick={() => { setTaken(1); setOnline(false) }}>Start again</button>
        )}
      </div>
    </div>
  )
}
