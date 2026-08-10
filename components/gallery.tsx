import Image from "next/image"
import { Reveal } from "@/components/reveal"

const images = [
  { src: "/images/gallery-1.png", alt: "Fresh dosa being served at RESTAURENT", span: "md:row-span-2" },
  { src: "/images/gallery-2.png", alt: "Filter coffee in davara tumbler", span: "" },
  { src: "/images/gallery-3.png", alt: "Family dining table setup", span: "" },
  { src: "/images/gallery-4.png", alt: "Chicken biryani platter", span: "md:row-span-2" },
  { src: "/images/gallery-5.png", alt: "South Indian thali spread", span: "" },
  { src: "/images/gallery-6.png", alt: "Chettinad curry with parotta", span: "" },
]

export function Gallery() {
  return (
    <section id="gallery" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-4 flex items-center justify-center gap-3 text-xs uppercase tracking-[0.4em] text-gold">
            <span className="h-px w-8 bg-gold" />
            Gallery
            <span className="h-px w-8 bg-gold" />
          </p>
          <h2 className="text-balance font-serif text-4xl font-semibold leading-tight text-foreground md:text-5xl">
            Moments at RESTAURENT NAME
          </h2>
        </Reveal>

        <div className="mt-16 grid auto-rows-[220px] grid-cols-2 gap-4 md:grid-cols-4">
          {images.map((img, i) => (
            <Reveal
              key={img.src}
              delay={i * 80}
              className={`group relative overflow-hidden rounded-2xl ${img.span}`}
            >
              <Image
                src={img.src || "/placeholder.svg"}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-background/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="absolute inset-0 ring-1 ring-inset ring-border" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
