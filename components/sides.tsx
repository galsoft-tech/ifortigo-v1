"use client"

import * as React from "react"

export type Side = {
  name: string
  points: string[]
  /** The card. `on` marks the row the story is about. */
  title: string
  tag?: string
  live?: boolean
  rows: { a: string; sub?: string; v?: string; tag?: string; on?: boolean }[]
  end?: { a: string; v: string; big?: boolean }[]
}

/** The same event from two points of view, with a switch between them. */
export function Sides({ title, views }: { title: [string, string]; views: [Side, Side] }) {
  const [picked, setPicked] = React.useState(0)
  const tabs = React.useRef<(HTMLButtonElement | null)[]>([])
  const view = views[picked]

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return
    event.preventDefault()
    const next = picked ? 0 : 1
    setPicked(next)
    tabs.current[next]?.focus()
  }

  return (
    <div className="w off2 sides">
      <div>
        <h2>{title[0]} <span className="g">{title[1]}</span></h2>
        <div className="sg" role="tablist" aria-label="Point of view" onKeyDown={onKeyDown}>
          {views.map((v, i) => (
            <button
              key={v.name} type="button" role="tab" id={`tab-${i}`} aria-controls="side-panel" aria-selected={i === picked} tabIndex={i === picked ? 0 : -1}
              ref={(el) => { tabs.current[i] = el }} onClick={() => setPicked(i)}
            >
              {v.name}
            </button>
          ))}
        </div>
        <ul className="sq">{view.points.map((point) => <li key={point}>{point}</li>)}</ul>
      </div>
      <div role="tabpanel" id="side-panel" aria-labelledby={`tab-${picked}`}>
        <div className="ofc">
          <div className="hd"><span>{view.title}</span>{view.live ? <span className="live">Live</span> : view.tag ? <span className="tag">{view.tag}</span> : null}</div>
          {view.rows.map((r) => (
            <div className="it num" key={r.a + r.sub}>
              <div><b>{r.a}</b>{r.sub ? <small className="sm">{r.sub}</small> : null}</div>
              <div className="amt">{r.v ? <b>{r.v}</b> : null}{r.tag ? <span className={r.on ? "tag" : "tag q"}>{r.tag}</span> : null}</div>
            </div>
          ))}
          {view.end ? <div className="end num">{view.end.map((e) => <div className={e.big ? "row big" : "row"} key={e.a}>{e.big ? <b>{e.a}</b> : <span>{e.a}</span>}<b>{e.v}</b></div>)}</div> : null}
        </div>
      </div>
    </div>
  )
}
