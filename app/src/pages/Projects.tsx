import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Doodle } from "@/components/doodle"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { H1, Lead, List } from "@/components/ui/typography"

// `video` names assets/videos/<video>.mp4, with <video>.jpg as its still frame.
// `linkedin` is the number from a LinkedIn post URL (...ugcPost-<number>-...);
// the post is embedded so its video plays on the card.
const PROJECTS = [
  {
    name: "MINT",
    kind: "Voice-generated VR worlds · Honours thesis, 2026 – present",
    stack: ["Unity", "C#", "Photon Fusion 2", "FastAPI"],
    points: [
      "Turns speech into a 360° VR environment: Whisper transcription, GPT-4o-mini place extraction, a FLUX.2-pro panorama, then a Unity skybox.",
      "Shared-mode multiplayer with Photon Fusion 2 and Photon Voice: two Quest 3 headsets join one room, see networked avatars and load the same generated world.",
    ],
  },
  {
    name: "RoomWorks",
    linkedin: "7531876987095785472",
    kind: "Mixed reality classroom camera planner · Canon Creative Pitch Award, Brampton AI Innovator Hackathon 2026",
    stack: ["Unity 6", "Meta XR SDK", "MRUK", "FastAPI", "OpenAI API"],
    points: [
      "Scan a classroom in a Meta Quest 3 and label what matters: the boards, the lectern and the presenter desk.",
      "Say what the class needs: a tool-calling AI agent turns it into small, checked edits using only features in Canon's AMLOS catalog, and asks back when something is unclear.",
      'Virtual Canon cameras appear in the real room with live previews of what remote students would see. Move them, switch layouts, or just say "make the board bigger".',
      "The same design opens on a laptop in 3D, with a review page that checks every item against AMLOS before IT approves it.",
    ],
  },
  {
    name: "ManualXR",
    kind: "Mixed reality assembly guide · built at ThunderHacks 2026",
    stack: ["Unity", "Meta Quest", "Android AR"],
    video: "manualxr",
    points: [
      "Shows you how to build furniture right in your room: a see-through model of the finished piece stands at real size on your floor.",
      "Each step, the next part glows and slides into its exact spot, next to written steps that say which screws to use.",
      "Recognises the product from a photo of the paper manual or of the furniture itself.",
    ],
  },
  {
    name: "Snappy MR",
    kind: "Mixed reality game, Meta Quest 3 · Mar 2026",
    stack: ["Unity", "C#", "Meta XR SDK", "MRUK", "Lens Studio"],
    video: "snappy",
    points: [
      "Hand-gesture shooting built from OVRHand skeleton tracking data, with no controllers.",
      "MRUK scene understanding anchors game objects to the player's real walls and surfaces.",
      "State-driven dialogue with synced audio; the companion character was ported to Snap Spectacles as an AR chatbot. Built and demoed at an XR hackathon.",
    ],
  },
  {
    name: "Eyes of the Soul",
    kind: "VR noir detective game · Apr 2026",
    stack: ["Unity", "C#", "XR Interaction Toolkit"],
    video: "eyes-of-the-soul",
    points: [
      "Replaces sight with perception mechanics: a raycast sonar that reveals the level with timed visual feedback, plus thermal vision.",
      "3D spatial audio with distance attenuation guides the player through levels without visual cues.",
      "Each sense is its own module, so new mechanics slot in without rewriting old ones. Demoed at the Level Up student games showcase.",
    ],
  },
  {
    name: "Smart Fire Evacuation System",
    kind: "Real-time embedded system · Winter 2026",
    stack: ["C", "QNX Neutrino RTOS", "POSIX threads", "Raspberry Pi"],
    link: "https://github.com/Tarangrana/cosc3407-fire-evac-qnx",
    points: [
      "Sensor polling, exit control and alarms run as separate POSIX threads on a real-time OS.",
      "Semaphores protect shared state (fire status, exit path) so reads and writes stay consistent.",
      "Threshold-based fire detection on temperature readings drives LEDs and a buzzer over GPIO.",
    ],
  },
]

export default function Projects() {
  return (
    <>
      <section className="flex flex-col gap-3">
        <H1>Projects</H1>
        <Lead>Mixed reality and VR work built in Unity, plus one that runs much closer to the hardware.</Lead>
      </section>
      {PROJECTS.map((p) => (
        <div key={p.name} className="relative">
          {/* flies over the gap between Snappy MR and Eyes of the Soul */}
          {p.name === "Eyes of the Soul" && (
            <Doodle name="projects" className="right-6 bottom-[calc(100%-2.5rem)] w-36" />
          )}
          <Card>
            <CardHeader>
              <CardTitle>{p.name}</CardTitle>
              <CardDescription>{p.kind}</CardDescription>
            </CardHeader>
            <CardContent className={p.video || p.linkedin ? "grid gap-6 md:grid-cols-2" : "grid gap-6"}>
              <div className="flex flex-col items-start gap-4">
                <div className="flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <Badge key={s} variant="secondary">
                      {s}
                    </Badge>
                  ))}
                </div>
                <List>
                  {p.points.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </List>
                {p.link && (
                  <Button asChild variant="outline">
                    <a href={p.link} target="_blank" rel="noopener">
                      Source on GitHub
                    </a>
                  </Button>
                )}
              </div>
              {p.linkedin && (
                <iframe
                  className="video"
                  src={`https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:${p.linkedin}?compact=1`}
                  title={`${p.name} demo video on LinkedIn`}
                  loading="lazy"
                  allowFullScreen
                />
              )}
              {p.video && (
                <video
                  className="video"
                  src={`./assets/videos/${p.video}.mp4`}
                  poster={`./assets/videos/${p.video}.jpg`}
                  aria-label={`${p.name} demo video`}
                  controls
                  playsInline
                  preload="none"
                />
              )}
            </CardContent>
          </Card>
        </div>
      ))}
    </>
  )
}
