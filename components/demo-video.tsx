"use client"

import * as React from "react"
import { PauseIcon, PlayIcon } from "lucide-react"

export type Clip = {
  /** File name in public/video. Phones get the "-tall" cut. */
  name: string
  /** What happens, for people who cannot see it. */
  label: string
  parts: { at: number; title: string; text: string }[]
  /** After this time no step is marked, for example during a closing shot. */
  end?: number
}

/** Start times match CAPS in designs/demo-video/scene.html. */
const sale: Clip = {
  name: "demo",
  label:
    "Demo with sample data: a rep takes an order and prints an invoice, and the sale appears on the manager’s dashboard. The video has no sound.",
  end: 29.6,
  parts: [
    {
      at: 2.8,
      title: "Open the stop",
      text: "The rep sees who is next on the route.",
    },
    {
      at: 6.4,
      title: "Take the order",
      text: "Stock on the van goes down with each tap.",
    },
    {
      at: 13.6,
      title: "Print the invoice",
      text: "VAT is worked out before it prints.",
    },
    {
      at: 18.6,
      title: "See it at the office",
      text: "Sales, stops and stock change on the dashboard.",
    },
    {
      at: 24.2,
      title: "Approve a discount",
      text: "The manager answers without a phone call.",
    },
  ],
}

/** `side` puts the steps next to the video instead of under it. */
export function DemoVideo({
  clip = sale,
  side = false,
}: {
  clip?: Clip
  side?: boolean
}) {
  const { name, label, parts, end = Infinity } = clip
  const video = React.useRef<HTMLVideoElement>(null)
  const [now, setNow] = React.useState(-1)
  const [playing, setPlaying] = React.useState(false)

  React.useEffect(() => {
    const el = video.current
    if (!el) return
    // Phones get the upright cut. Set here so only one file is ever downloaded.
    const tall = matchMedia("(max-width: 700px)").matches
    el.poster = `/video/${name}${tall ? "-tall" : ""}.webp`
    el.src = `/video/${name}${tall ? "-tall" : ""}.mp4`
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    // Play while in view. If the visitor pauses it, leave it paused.
    let ours = false
    let stopped = false
    const onPause = () => {
      if (!ours) stopped = true
      ours = false
    }
    const onPlay = () => {
      stopped = false
    }
    el.addEventListener("pause", onPause)
    el.addEventListener("play", onPlay)
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !stopped) el.play().catch(() => {})
        else if (!entry.isIntersecting && !el.paused) {
          ours = true
          el.pause()
        }
      },
      { threshold: 0.4 }
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      el.removeEventListener("pause", onPause)
      el.removeEventListener("play", onPlay)
    }
  }, [name])

  function jump(at: number) {
    const el = video.current
    if (!el) return
    el.currentTime = at + 0.1
    el.play().catch(() => {})
  }

  function toggle() {
    const el = video.current
    if (!el) return
    if (el.paused) el.play().catch(() => {})
    else el.pause()
  }

  return (
    <div className={side ? "vid beside" : "vid"}>
      <div className="scr">
        <video
          ref={video}
          muted
          loop
          playsInline
          preload="none"
          aria-label={label}
          onClick={toggle}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onTimeUpdate={(e) => {
            const t = e.currentTarget.currentTime
            setNow(t > end ? -1 : parts.findLastIndex((p) => t >= p.at))
          }}
        />
        <button
          type="button"
          className="pp"
          aria-label={playing ? "Pause the demo" : "Play the demo"}
          onClick={toggle}
        >
          {playing ? (
            <PauseIcon aria-hidden="true" />
          ) : (
            <PlayIcon aria-hidden="true" />
          )}
        </button>
      </div>
      <ol>
        {parts.map((p, i) => (
          <li key={p.title}>
            <button
              type="button"
              aria-current={i === now ? "step" : undefined}
              onClick={() => jump(p.at)}
            >
              <b>{p.title}</b>
              <span>{p.text}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  )
}
