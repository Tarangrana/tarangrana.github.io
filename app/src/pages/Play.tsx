import * as React from "react"

import { Button } from "@/components/ui/button"
import { confetti } from "@/components/ui/confetti"
import { FlipCard, FlipCardBack, FlipCardFront, FlipCardTrigger } from "@/components/ui/flip-card"
import { Sticker } from "@/components/ui/sticker"
import { Tally } from "@/components/ui/tally"
import { H1, Lead, Muted } from "@/components/ui/typography"
import { deal, pick, won } from "@/memory"

const FACES = ["rocket", "ufo", "ghost-boo", "cat-loaf", "fox", "owl", "frog", "pizza-slice"]

export default function Play() {
  const [game, setGame] = React.useState(() => deal(FACES))
  const done = won(game)
  React.useEffect(() => {
    if (done) confetti()
  }, [done])

  return (
    <>
      <section className="flex flex-col gap-3">
        <H1>Pairs</H1>
        <Lead>Sixteen cards, eight pairs. Turn two over at a time and find them all in as few turns as you can.</Lead>
      </section>
      <section className="flex flex-col items-center gap-6">
        <div className="grid grid-cols-4 gap-3">
          {game.deck.map((face, i) => (
            <FlipCard
              key={i}
              className="size-20 sm:size-28"
              label={`Card ${i + 1}`}
              trigger={false}
              flipped={game.open.includes(i) || game.matched.includes(i)}
              onFlippedChange={() => setGame((g) => pick(g, i))}
            >
              <FlipCardFront className="p-0">?</FlipCardFront>
              <FlipCardBack className="p-0">
                <Sticker name={face} size={64} rotate={0} shadow={false} label={face.replace("-", " ")} />
              </FlipCardBack>
              <FlipCardTrigger hint={false} />
            </FlipCard>
          ))}
        </div>
        <div className="flex items-center gap-4" aria-live="polite">
          <Muted>{done ? `Done in ${game.moves} turns.` : `Turns: ${game.moves}`}</Muted>
          <Tally count={game.moves} />
          <Button variant="outline" onClick={() => setGame(deal(FACES))}>
            {done ? "Play again" : "Shuffle"}
          </Button>
        </div>
      </section>
    </>
  )
}
