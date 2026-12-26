import * as React from "react"

import { cn } from "@/lib/utils"

// Small animated stickers dotted around the pages. Each spot shows
// assets/stickers/<name>.gif. A spot whose file isn't there stays empty, so
// dropping a GIF in with the right name is all it takes. No rebuild needed.
function Doodle({ name, className }: { name: string; className?: string }) {
  const [missing, setMissing] = React.useState(false)
  if (missing) return null
  return (
    <img
      src={`./assets/stickers/${name}.gif`}
      alt=""
      aria-hidden
      draggable={false}
      onError={() => setMissing(true)}
      className={cn("doodle pointer-events-none absolute z-10 hidden select-none sm:block", className)}
    />
  )
}

export { Doodle }
