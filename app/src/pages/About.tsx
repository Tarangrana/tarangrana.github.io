import {
  Carousel,
  CarouselContent,
  CarouselDots,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Polaroid, PolaroidCaption, PolaroidImage } from "@/components/ui/polaroid"
import { Doodle } from "@/components/doodle"
import { H1, H2, Lead, Muted, P } from "@/components/ui/typography"

const ART = [
  ["spirited-away", "Chihiro & Haku", "Chihiro and Haku from Spirited Away, painted on a clear acrylic sheet"],
  ["demon-slayer", "Tanjiro & Nezuko", "Tanjiro and Nezuko from Demon Slayer, painted on a clear acrylic sheet"],
  ["luffy", "Luffy, every gear", "Luffy from One Piece surrounded by his gear transformations"],
  ["anya", "Anya", "Anya from Spy x Family in acrylic on canvas"],
  ["giorno", "Giorno", "Giorno Giovanna from JoJo's Bizarre Adventure in a geometric pop-art style"],
  ["zoro", "Zoro", "Roronoa Zoro from One Piece in acrylic on canvas"],
  ["naruto", "Naruto", "Naruto eating ramen, black and white on an orange background"],
  ["peacock", "Peacock", "A peacock with its tail fanned out, in bright acrylics"],
  ["radha-krishna", "Radha Krishna", "Radha and Krishna in a traditional style in acrylic"],
]

export default function About() {
  return (
    <>
      <section className="flex flex-col gap-4">
        <H1>About me</H1>
        <Lead>I'm a computer science student in Brampton, Ontario, working mostly in mixed reality and VR.</Lead>
        <P>
          Away from the keyboard I paint and draw — it's the hobby that has stuck the longest, mostly anime and
          character work in acrylic. I play guitar on and off when I need to stop thinking about a problem for twenty
          minutes, and I'm currently learning piano, still at the stage where both hands doing different things feels
          like a bug I haven't fixed yet. It's all the same instinct as building for headsets, really: making something
          you experience rather than just look at.
        </P>
      </section>

      <section className="flex flex-col gap-4">
        <div className="relative mt-12">
          <H2>Some things I've painted</H2>
          {/* stands on the line beside the heading */}
          <Doodle name="about" className="right-4 bottom-1 w-24" />
        </div>
        <Carousel opts={{ loop: true }} className="mx-10">
          <CarouselContent>
            {ART.map(([file, caption, alt]) => (
              <CarouselItem key={file} className="flex justify-center py-4 sm:basis-1/2 md:basis-1/3">
                <a
                  href={`./assets/art/${file}.jpg`}
                  target="_blank"
                  rel="noopener"
                  draggable={false}
                  className="select-none"
                >
                  <Polaroid>
                    <PolaroidImage>
                      <img src={`./assets/art/${file}-thumb.jpg`} alt={alt} loading="lazy" draggable={false} />
                    </PolaroidImage>
                    <PolaroidCaption>{caption}</PolaroidCaption>
                  </Polaroid>
                </a>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
          <CarouselDots />
        </Carousel>
        <Muted>Click a painting to see it full size.</Muted>
      </section>
    </>
  )
}
