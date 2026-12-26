import * as React from "react"

// Rayquaza flies down the left margin as you scroll, weaving side to side.
// It shows assets/stickers/flyer.gif; swap that file to change it.
// Only on wide screens, where the margin has room, and never for people who
// turn off motion.
function Flyer() {
  const ref = React.useRef<HTMLImageElement>(null)
  const [missing, setMissing] = React.useState(false)

  React.useEffect(() => {
    const el = ref.current
    if (!el) return
    let frame = 0
    let lastY = scrollY
    let tilt = 0
    const place = () => {
      frame = 0
      const max = Math.max(1, document.documentElement.scrollHeight - innerHeight)
      const p = Math.min(1, scrollY / max)
      // lean into the direction of travel, then settle back
      tilt += ((scrollY - lastY) * 0.4 - tilt) * 0.25
      tilt = Math.max(-18, Math.min(18, tilt))
      lastY = scrollY
      const y = 12 + p * 58 // vh from the top
      const x = Math.sin(p * Math.PI * 3) * 36 // px of weave
      el.style.transform = `translate(${x}px, ${y}vh) rotate(${tilt}deg) scaleX(-1)`
      if (Math.abs(tilt) > 0.2) frame = requestAnimationFrame(place)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(place)
    }
    place()
    addEventListener("scroll", onScroll, { passive: true })
    addEventListener("resize", onScroll)
    return () => {
      removeEventListener("scroll", onScroll)
      removeEventListener("resize", onScroll)
      cancelAnimationFrame(frame)
    }
  }, [missing])

  if (missing) return null
  return (
    <div className="flyer pointer-events-none fixed top-0 z-0 hidden xl:block" aria-hidden>
      <img
        ref={ref}
        src="./assets/stickers/flyer.gif"
        alt=""
        draggable={false}
        onError={() => setMissing(true)}
        className="flyer-img w-40 select-none"
      />
    </div>
  )
}

export { Flyer }
