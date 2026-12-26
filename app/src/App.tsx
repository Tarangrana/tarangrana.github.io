import * as React from "react"

import { Flyer } from "@/components/flyer"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Muted } from "@/components/ui/typography"
import About from "@/pages/About"
import Home from "@/pages/Home"
import Play from "@/pages/Play"
import Projects from "@/pages/Projects"

const PAGES = {
  home: { label: "Home", banner: "forest", page: Home },
  projects: { label: "Projects", banner: "forest", page: Projects },
  about: { label: "About", banner: "totoro", page: About },
  play: { label: "Play", banner: "pikachu", page: Play },
} as const
type PageId = keyof typeof PAGES

const fromHash = (): PageId => {
  const id = location.hash.slice(1)
  return id in PAGES ? (id as PageId) : "home"
}

export default function App() {
  // the tab lives in the URL hash, so every page has a link and Back works
  const [tab, setTab] = React.useState(fromHash)
  React.useEffect(() => {
    const sync = () => setTab(fromHash())
    addEventListener("hashchange", sync)
    return () => removeEventListener("hashchange", sync)
  }, [])

  return (
    <>
      <Flyer />
      <div className="banner" style={{ backgroundImage: `url(./assets/banners/banner-${PAGES[tab].banner}.jpg)` }} />
      <Tabs value={tab} onValueChange={(v) => (location.hash = v)} className="mx-auto max-w-4xl gap-10 px-5 pb-16">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <a href="#home" className="font-hand text-2xl font-bold">
            Tarang Rana
          </a>
          <TabsList aria-label="Pages">
            {Object.entries(PAGES).map(([id, p]) => (
              <TabsTrigger key={id} value={id}>
                {p.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </header>
        {Object.entries(PAGES).map(([id, p]) => (
          <TabsContent key={id} value={id} className="flex flex-col gap-12">
            <p.page />
          </TabsContent>
        ))}
        <Separator />
        <Muted>© {new Date().getFullYear()} Tarang Rana. Drawn with Looseleaf.</Muted>
      </Tabs>
    </>
  )
}
