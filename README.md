# Portfolio

Live at https://tarangrana.github.io — a React site drawn with
[Looseleaf](https://kevintngo.github.io/looseleaf/) (MIT, licence in
`app/LOOSELEAF-LICENSE`).

## Layout

| Path | What it is |
| --- | --- |
| `app/` | The source: Vite + React + Tailwind v4. Edit here. |
| `app/src/pages/` | `Home`, `Projects`, `About`, `Play` — all the content |
| `app/src/components/ui/`, `app/src/lib/ink/` | Looseleaf components, added with the shadcn CLI |
| `index.html`, `build/` | **Build output.** Never edit by hand. |
| `assets/` | Paintings, banners, favicon, Kevin Sans font — served as they are |
| `danphe/` | Build of Danphe (source in its own repo): `npx vite build --outDir <this repo>/danphe --emptyOutDir` |
| `archive/` | Earlier versions of the game, unused |

GitHub Pages serves the repo root as-is, so the built site is committed there.
`app/public/assets` is a symlink to `assets/` so the dev server finds the same
images the live site does.

## Change something

```bash
cd app
npm install        # first time only
npm run dev        # http://localhost:5173
npm test           # rules of the pairs game
npm run build      # rewrites ../index.html and ../build
```

Then commit everything, including `index.html` and `build/`, and push.

Add another Looseleaf component with
`npx shadcn@latest add @looseleaf/<name>`.

## Content

- **Projects** are the `PROJECTS` array in `app/src/pages/Projects.tsx`. A
  `video` is the number from a LinkedIn post URL (`...ugcPost-<number>-...`);
  the post is embedded so its video plays on the page.
- **Paintings** are the `ART` array in `About.tsx`. Each needs
  `assets/art/<name>.jpg` (1400px) and `<name>-thumb.jpg` (700px):

  ```bash
  sips -Z 1400 -s format jpeg -s formatOptions 72 photo.jpg --out assets/art/name.jpg
  sips -Z 700  -s format jpeg -s formatOptions 65 photo.jpg --out assets/art/name-thumb.jpg
  ```
- **The game** is `Play.tsx`; its rules live in `app/src/memory.ts`.
