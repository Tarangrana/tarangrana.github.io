import assert from "node:assert/strict"

import { deal, pick, won, type Game } from "./memory.ts"

const g: Game = { deck: ["a", "b", "a", "b"], open: [], matched: [], moves: 0 }

const miss = pick(pick(g, 0), 1)
assert.deepEqual([miss.open, miss.matched, miss.moves], [[0, 1], [], 1])
assert.deepEqual(pick(miss, 2).open, [2], "third pick turns the missed pair back")

const hit = pick(pick(g, 0), 2)
assert.deepEqual([hit.open, hit.matched, hit.moves], [[], [0, 2], 1])
assert.equal(pick(hit, 0), hit, "matched cards ignore clicks")
assert.equal(pick(pick(g, 0), 0).open.length, 1, "same card twice is not a pair")

assert.equal(won(pick(pick(hit, 1), 3)), true)
assert.equal(won(hit), false)

const d = deal(["a", "b", "c"])
assert.equal(d.deck.length, 6)
assert.deepEqual([...d.deck].sort(), ["a", "a", "b", "b", "c", "c"])
console.log("memory: ok")
