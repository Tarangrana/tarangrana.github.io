import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Doodle } from "@/components/doodle"
import { Highlight } from "@/components/ui/highlight"
import { Item, ItemContent, ItemDescription, ItemGroup, ItemTitle } from "@/components/ui/item"
import { H1, H2, Lead, Muted, P } from "@/components/ui/typography"

const EXPERIENCE = [
  {
    title: "Research Assistant, RISE Project",
    where: "Social and Technological Systems (SATS) Lab, York University · 2026 – present",
    what: "Building the Quest 3 version of RISE in Unity 6 (OpenXR), with a Python FastAPI backend that uses Roboflow computer vision and OpenAI APIs.",
  },
  {
    title: "Research Assistant, SLIDE Studio",
    where: "Algoma University · 2026 – present",
    what: "Social-interaction-design research in XR.",
  },
]

const PAPERS = [
  {
    title: "Towards Designing Echolocation Interfaces for Inclusive Virtual Gaming Environments",
    where: "Demo paper, Graphics Interface (GI 2026), Waterloo",
    who: "M. Javed, R. Ranabhat, T. Rana, R. Sheikh, M. Minhajuddin, S. Nam",
  },
  {
    title: "Developing a Voice-Driven Mixed Reality Visual Analytics System for Immersive Data Exploration",
    where: "Poster, IEEE ISMAR 2026, Bari, Italy",
    who: "J. S. Varghese, T. Rana, M. Minhajuddin, N. Jose, S. Nam",
  },
]

const SKILLS = {
  Languages: ["C#", "C", "C++", "Python", "Java", "JavaScript / TypeScript", "SQL"],
  "Game & XR": ["Unity 6", "Meta XR SDK", "MRUK", "XR Interaction Toolkit", "OpenXR", "Photon Fusion 2", "Lens Studio"],
  Systems: ["QNX Neutrino RTOS", "POSIX threads", "Raspberry Pi GPIO", "Linux"],
  Tools: ["Git", "Unity Version Control", "FastAPI", "Firebase", "LaTeX"],
}

const ext = { target: "_blank", rel: "me noopener" }

// The sticker beside the headline. To change it, overwrite assets/sticker.gif
// with another GIF (a transparent background looks best), and assets/sticker-still.png
// with a still copy for people who turn off motion. No rebuild needed.
const STICKER = "./assets/sticker.gif"
const STICKER_STILL = "./assets/sticker-still.png"

export default function Home() {
  return (
    <>
      <section className="flex flex-col-reverse items-start gap-6 sm:flex-row sm:items-center sm:gap-8">
        <div className="flex flex-col items-start gap-5">
          <H1 rule={false}>
            I build things you can <Highlight>reach into</Highlight>.
          </H1>
          <Lead>
            Computer science student at Algoma University building for mixed reality and VR in Unity — hand tracking,
            spatial anchoring and perception-driven gameplay — along with AI companions that live inside those spaces.
          </Lead>
          <Muted>Brampton, Ontario</Muted>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <a href="#projects">See my projects</a>
            </Button>
            <Button asChild variant="outline">
              <a href="https://github.com/Tarangrana" {...ext}>
                GitHub
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href="https://www.linkedin.com/in/rana-tarang/" {...ext}>
                LinkedIn
              </a>
            </Button>
          </div>
        </div>
        <picture className="shrink-0">
          <source srcSet={STICKER_STILL} media="(prefers-reduced-motion: reduce)" />
          <img
            src={STICKER}
            alt=""
            width={500}
            height={354}
            draggable={false}
            className="hero-sticker ll-drop-sticker w-36 select-none sm:w-52"
          />
        </picture>
      </section>

      <section className="flex flex-col gap-4">
        <H2>Experience</H2>
        <ItemGroup>
          {EXPERIENCE.map((e) => (
            <Item key={e.title} variant="outline">
              <ItemContent>
                <ItemTitle>{e.title}</ItemTitle>
                <Muted>{e.where}</Muted>
                <ItemDescription>{e.what}</ItemDescription>
              </ItemContent>
            </Item>
          ))}
        </ItemGroup>
      </section>

      <section className="flex flex-col gap-4">
        <H2>Publications</H2>
        <div className="relative">
          {/* stands on the line above the first paper */}
          <Doodle name="publications" className="right-6 bottom-[calc(100%+0.6rem)] w-24" />
          <ItemGroup>
            {PAPERS.map((p) => (
              <Item key={p.title} variant="outline">
                <ItemContent>
                  <ItemTitle>{p.title}</ItemTitle>
                  <Muted>{p.where}</Muted>
                  <ItemDescription>{p.who}</ItemDescription>
                </ItemContent>
              </Item>
            ))}
          </ItemGroup>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <H2>Skills</H2>
        {Object.entries(SKILLS).map(([group, list]) => (
          <div key={group} className="flex flex-wrap items-center gap-2">
            <span className="w-28 font-hand font-bold">{group}</span>
            {list.map((s) => (
              <Badge key={s} variant="outline">
                {s}
              </Badge>
            ))}
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-2">
        <H2>Education</H2>
        <P>Algoma University, Brampton — Bachelor of Computer Science (Honours), Co-op. GPA 4.0 / 4.0.</P>
        <Muted>Expected December 2027</Muted>
      </section>

      <section className="flex flex-col items-start gap-4">
        <div className="relative">
          <H2>Contact</H2>
          {/* waves from beside the heading */}
          <Doodle name="contact" className="bottom-0 left-full ml-3 w-16" />
        </div>
        <P>Open to co-op and internship work in XR, game development and AI. Email is the surest way to reach me.</P>
        <Button asChild>
          <a href="mailto:tarangrana48@gmail.com">tarangrana48@gmail.com</a>
        </Button>
      </section>
    </>
  )
}
