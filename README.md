# Portfolio

Static site built on [Skeleton](http://getskeleton.com/) — no build step, no
package manager. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 4173
```

## Files

| File | What's in it |
| --- | --- |
| `*.html` | The four pages — all content lives here |
| `css/normalize.css` | Skeleton's reset — vendored, don't edit |
| `css/skeleton.css` | Skeleton 2.0.4 — vendored, don't edit |
| `css/custom.css` | Everything site-specific, layered on top of Skeleton |
| `dragapult.js` | The Dragapult Drift game (ES module) |
| `vendor/` | three.js + GLTFLoader, vendored |
| `assets/models/` | The rigged Dragapult GLB |
| `gallery.js` | The painting slideshow on the About page |
| `main.js` | Footer year |

Skeleton is vendored rather than loaded from a CDN, so the site works offline
and can't break when someone else's host goes down. To upgrade it, drop in a
new `skeleton.css` — nothing in it has been modified.

The only external request is the Raleway webfont from Google Fonts, which is
what Skeleton is designed around. It falls back to Helvetica/Arial if that
request fails, so the page is still fine offline.

## Skeleton conventions used

- `.container` (960px max) wraps the page
- `.row` + `.columns` for the grid — e.g. `two columns` for a project year,
  `ten columns` for its description
- `.button` / `.button-primary` for the links and the game's start button
- `<hr>` between sections
- Columns stack automatically below 550px; no custom breakpoints needed except
  for the nav and the game overlay

## What to edit

Content comes from the resume and is split across four pages (see Pages below).
Achievements were intentionally left off the site.

## Dragapult Drift (the game)

A 3D endless flyer. Dragapult hovers down a corridor, obstacles rush toward you,
you move to dodge and fire Dreepy to clear the way.

- **Move** — mouse, WASD or arrow keys
- **Fire** — click or space
- Speed climbs from 16 to 46 as you go; distance is the score, shooting an
  obstacle adds 12
- No score saving — it's just a game you play
- Obstacles start sparse and tighten slowly — roughly 7 in the first 10 seconds,
  levelling off near 13 per 10 seconds at top speed

### Tuning

At the top of `dragapult.js`:

| Constant | Does |
| --- | --- |
| `MODEL_FIT` | Dragapult's size (longest side, world units) |
| `PLAYER_R` | hitbox radius — **change this whenever you change `MODEL_FIT`**, or the hitbox stops matching what you can see |
| `FIRST_SPAWN` | delay before the first obstacle |

The spawn interval is `Math.max(620, 1700 - speed * 20)` in `update()`. Raise the
constant for a sparser field, steepen the multiplier for a faster ramp.

### About the animations

The GLB carries four clips and **no run cycle** — Dragapult hovers rather than
runs, so a run animation does not exist for it. The clips are the standard
battle set, and the game uses them for what they actually are:

| Clip in the file | Used as |
| --- | --- |
| `pm0887_00_00_ba10_waitA01` | idle hover, always playing |
| `pm0887_00_00_ba21_tokusyu01` | special attack, plays when you fire |
| `pm0887_00_00_ba02_roar01` | roar, plays when you crash |
| `pm0887_00_00_ba20_buturi01` | physical attack, loaded but unused |

`build()` matches them by substring, so a differently-named model will fall back
to no animation rather than breaking.

### The 3D stack

three.js r160 and GLTFLoader are vendored in `vendor/`, same as Skeleton — no
CDN, works offline. The layout mirrors the upstream `examples/jsm` tree
(`vendor/loaders/`, `vendor/utils/`) because GLTFLoader imports
`../utils/BufferGeometryUtils.js` and breaks if you flatten it.

`play.html` carries an import map so `GLTFLoader`'s bare `three` import
resolves to the vendored build.

**Everything 3D is lazy-loaded.** three.js (1.3MB) and the model (2.8MB) are
only fetched when the visitor presses Play, behind a progress bar. Nothing
downloads for someone who just reads the page. If either fails, the overlay says
so instead of leaving a dead panel.

The drawing buffer is sized from `stageSize()`, which derives height from width
at a fixed 760:460 ratio. The stage is locked to that ratio in CSS, so if you
change one you must change the other or the view stretches.

## Pages

| File | What's on it |
| --- | --- |
| `index.html` | Intro, skills, education, contact |
| `projects.html` | The three projects in full |
| `about.html` | Short intro paragraph plus the painting slideshow |
| `play.html` | The game, plus a short note on how it's built |

The header markup is duplicated across the four pages. That's the cost of having
no build step; if you edit the nav, edit it in all four.

The import map and `dragapult.js` live only on `play.html`, so the other pages
never touch three.js.

## Artwork

`assets/art/` holds the paintings. Each has two files:

| File | Used for |
| --- | --- |
| `name-thumb.jpg` | what the slideshow loads (700px, on demand) |
| `name.jpg` | the full view when you click one (1400px) |

The originals were 9–28MB phone photos; these are resized so the page stays
light — the slideshow pulls about 350KB on arrival instead of ~110MB of originals.

To add a painting: resize it the same way, drop both files in, and copy a
`<figure class="slide">` block in `about.html`.

```bash
sips -Z 1400 -s format jpeg -s formatOptions 72 photo.jpg --out assets/art/name.jpg
sips -Z 700  -s format jpeg -s formatOptions 65 photo.jpg --out assets/art/name-thumb.jpg
```

The paintings show as a slideshow (`gallery.js`). It advances on its own —
5.2s on each painting, 0.8s to glide — and pauses on hover, on focus, when the
tab is hidden, and when it scrolls out of view. Arrows, clickable dots, swipe,
and arrow keys (only while the slideshow has focus) all work too. Clicking a
painting opens the full-size version.

There is deliberately no frame around the images: most of these paintings have
a strong border of their own, and a box around them fought with it.

A clone of the first slide sits at the end of the track, so going from the last
painting to the first keeps gliding forwards instead of rewinding back through
all nine. When the clone lands, the track silently resets to the real first
slide with the transition switched off.

`prefers-reduced-motion` turns off both the auto-advance and the glide.

Only the current slide and its two neighbours get a real `src` — the rest sit
with a `data-src` until you reach them, so the page loads one image rather than
nine. To add a painting, copy a `<figure class="slide">` block; the dots
build themselves from however many slides exist.

The images have a fixed height so the page doesn't jump as portrait and
landscape paintings follow one another. Change `HOLD` and `GLIDE` at the top of
`gallery.js` to alter the pace.

## Hosting (GitHub Pages)

The site is hosted from the repo root on the `main` branch — no build, no
workflow, no `gh-pages` branch. GitHub Pages serves the files as they are.

Settings → Pages → Source: **Deploy from a branch**, branch `main`, folder `/ (root)`.

To publish a change:

```bash
git add -A
git commit -m "what changed"
git push
```

It goes live in under a minute.

Two things that make it work:

- **All paths are relative.** Nothing starts with `/`, so the site works at a
  domain root, in a `/repo-name/` subpath, and from a local file. Verified by
  serving it from a subdirectory — the pages, assets and the 3D import map all
  still resolve.
- **`.nojekyll`** stops GitHub running the files through Jekyll, which would
  otherwise skip anything starting with an underscore and add build time for
  nothing.

The repo is about 9MB, mostly the Dragapult model (2.8MB), three.js (1.3MB) and
the paintings (4.7MB). Well inside the Pages limits (100MB per file, 1GB repo).

## Favicon

`assets/favicon.gif` is the tab icon, with PNG fallbacks generated from it.
Firefox animates GIF favicons; Chrome and Safari show the first frame only —
so it'll be a still Pikachu in most browsers. That's a browser limitation.

## Archived

`archive/` holds earlier versions of the game, kept because this folder has no
version control:

| File | What it was |
| --- | --- |
| `pika-run.js` | Pika Run — Chrome-dino-style endless runner |
| `guestbook.js` + `sprites.js` + `server/` | Poké-Guestbook — shared field where visitors left a Pokémon, with a working Python + SQLite backend |
| `whosthat.js` + `pokedex.js` | Who's That Pokémon? — silhouette quiz |
| `defender.js` | Elemental Defender — starter-picking tower defence, used the PokeAPI sprites in `assets/pokemon/` |

Delete what you don't want. Note the Echo sonar game was removed outright
rather than archived, so it is gone.
