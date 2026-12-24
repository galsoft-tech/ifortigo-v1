import * as React from "react"

/** Counts from the last value to the new one. Jumps straight there with reduced motion. */
export function useCount(target: number, ms = 600) {
  const [value, setValue] = React.useState(target)
  const last = React.useRef(target)

  React.useEffect(() => {
    const from = last.current
    if (from === target) return
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches
    const start = performance.now()
    let frame = requestAnimationFrame(function step(now) {
      const x = still ? 1 : Math.min(1, Math.max(0, (now - start) / ms))
      last.current = x === 1 ? target : from + (target - from) * (1 - (1 - x) ** 3)
      setValue(last.current)
      if (x < 1) frame = requestAnimationFrame(step)
    })
    return () => cancelAnimationFrame(frame)
  }, [target, ms])

  return value
}
