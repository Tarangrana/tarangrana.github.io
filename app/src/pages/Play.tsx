import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Doodle } from "@/components/doodle"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Lead, Muted } from "@/components/ui/typography"

export default function Play() {
  return (
    <div className="relative">
      {/* sits on the top corner of the Danphe card */}
      <Doodle name="play" className="-top-14 left-6 w-20" />
      <Card>
        <CardHeader>
          <CardTitle>Danphe: Wings Over Nepal</CardTitle>
          <CardDescription>Browser flying game · OpenGame Game Jam #1, Dec 2026</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-2">
          <div className="flex flex-col items-start gap-4">
            <div className="flex flex-wrap gap-2">
              {["three.js", "WebGL", "Vite"].map((s) => (
                <Badge key={s} variant="secondary">
                  {s}
                </Badge>
              ))}
            </div>
            <Lead>
              A storm blew little Danphe, a Himalayan monal, far from home. Fly her back across Nepal, from Chitwan
              through the Kathmandu Valley and Pokhara to the Annapurnas, lighting lamps on the way.
            </Lead>
            <Muted>Mouse or WASD to steer, Space to flap, Shift to dive. Works on phones too.</Muted>
            <Button asChild>
              <a href="./danphe/">Play Danphe</a>
            </Button>
          </div>
          <a href="./danphe/">
            <img className="video object-cover" src="./assets/danphe.jpg" alt="Danphe flying over the hills of Nepal" />
          </a>
        </CardContent>
      </Card>
    </div>
  )
}
