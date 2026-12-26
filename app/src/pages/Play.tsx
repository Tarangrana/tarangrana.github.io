import { Doodle } from "@/components/doodle"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Lead, Muted } from "@/components/ui/typography"

// `image` names assets/<image>.jpg (16:9). An `href` starting with http opens in a new tab.
const GAMES = [
  {
    name: "Danphe: Wings Over Nepal",
    kind: "Browser flying game · OpenGame Game Jam #1, Dec 2026",
    stack: ["three.js", "WebGL", "Vite"],
    story:
      "A storm blew little Danphe, a Himalayan monal, far from home. Fly her back across Nepal, from Chitwan through the Kathmandu Valley and Pokhara to the Annapurnas, lighting lamps on the way.",
    how: "Mouse or WASD to steer, Space to flap, Shift to dive. Works on phones too.",
    href: "./danphe/",
    image: "danphe",
    alt: "Danphe flying over the hills of Nepal",
  },
  {
    name: "Shellbreaker",
    kind: "3D action adventure · Google Playground, Dec 2026",
    stack: ["Unity Spark", "Google Playground"],
    story:
      "A tiny hermit crab knight cleans up a rot-choked ocean, one shell at a time. Slash, block and swap between shells that each carry their own power to free the Sunken Reef.",
    how: "Plays in the browser on a computer or phone. Google asks you to sign in first.",
    href: "https://playground.google/game/607348269968786887",
    image: "shellbreaker",
    alt: "Shellbreaker's title screen: an orange hermit crab with a sword in a dark sunken ruin",
  },
]

export default function Play() {
  return (
    <>
      {GAMES.map((g) => {
        const ext = g.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {}
        return (
          <div key={g.name} className="relative">
            {/* Rayquaza coils in the gap above Shellbreaker */}
            {g.name === "Shellbreaker" && <Doodle name="play" className="right-8 bottom-[calc(100%-3rem)] w-36" />}
            <Card>
              <CardHeader>
                <CardTitle>{g.name}</CardTitle>
                <CardDescription>{g.kind}</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6 md:grid-cols-2">
                <div className="flex flex-col items-start gap-4">
                  <div className="flex flex-wrap gap-2">
                    {g.stack.map((s) => (
                      <Badge key={s} variant="secondary">
                        {s}
                      </Badge>
                    ))}
                  </div>
                  <Lead>{g.story}</Lead>
                  <Muted>{g.how}</Muted>
                  <Button asChild>
                    <a href={g.href} {...ext}>
                      Play {g.name.split(":")[0]}
                    </a>
                  </Button>
                </div>
                <a href={g.href} {...ext}>
                  <img className="video object-cover" src={`./assets/${g.image}.jpg`} alt={g.alt} loading="lazy" />
                </a>
              </CardContent>
            </Card>
          </div>
        )
      })}
    </>
  )
}
