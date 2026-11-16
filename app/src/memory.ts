// Pairs game rules, kept free of React so they can be tested on their own.
export type Game = { deck: string[]; open: number[]; matched: number[]; moves: number }

export function deal(names: readonly string[], rand: () => number = Math.random): Game {
  const deck = [...names, ...names]
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[deck[i], deck[j]] = [deck[j], deck[i]]
  }
  return { deck, open: [], matched: [], moves: 0 }
}

export function pick(g: Game, i: number): Game {
  if (g.open.includes(i) || g.matched.includes(i)) return g
  // a missed pair stays face up until the next card is picked
  const open = g.open.length === 2 ? [i] : [...g.open, i]
  if (open.length < 2) return { ...g, open }
  const hit = g.deck[open[0]] === g.deck[open[1]]
  return { ...g, open: hit ? [] : open, matched: hit ? [...g.matched, ...open] : g.matched, moves: g.moves + 1 }
}

export const won = (g: Game) => g.matched.length === g.deck.length
