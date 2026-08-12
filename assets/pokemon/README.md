# Sprites

Front-facing sprites from [PokeAPI/sprites](https://github.com/PokeAPI/sprites),
which mirrors the official artwork. 96x96 transparent PNGs.

Used here:

| File | Role |
| --- | --- |
| `bulbasaur.png` `charmander.png` `squirtle.png` | playable starters |
| `rattata.png` `zubat.png` `geodude.png` `gastly.png` `voltorb.png` `koffing.png` | the wild Pokemon closing in |

To add another, grab its national dex number and drop the PNG in here:

    curl -o assets/pokemon/pidgey.png \
      https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/16.png

then add an entry to `FOES` (or `STARTERS`) in `defender.js`. The `id` must match
the filename.

Note: these are Nintendo / Game Freak assets. Fine for a personal portfolio,
not for anything commercial.
