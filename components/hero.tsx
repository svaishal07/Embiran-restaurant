import Image from "next/image"
import { ChevronDown } from "lucide-react"

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden">
      <Image
        src="/images/hero-dish.png"
        alt="Signature South Indian platter at RESTAURENT"
        fill
        priority
        className="object-cover"
      />
      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-[#08030f]/85 to-black/95" />

      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-[#12081f]/15" />
      <div className="absolute inset-0 pointer-events-none">
      <div className="absolute top-0 left-0 w-[700px] h-[700px] rounded-full bg-violet-900/8 blur-[280px]" />

      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full bg-purple-950/6 blur-[260px]" />
    </div>
      
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 md:px-8">
        <div className="max-w-2xl">
          <p className="animate-fade-in mb-5 flex items-center gap-3 text-xs uppercase tracking-[0.45em] text-gold opacity-0">
            <span className="h-px w-10 bg-gold" />
            Est. 2014 · Kinathukadavu
          </p>
          <h1
            className="animate-fade-in text-balance font-serif text-5xl font-semibold leading-[1.05] text-foreground opacity-0 sm:text-6xl md:text-7xl lg:text-8xl"
            style={{ animationDelay: "150ms" }}
          >
            Authentic <span className="text-gold italic">South Indian</span> Flavours
          </h1>
          <p
            className="animate-fade-in mt-6 max-w-lg text-pretty text-base leading-relaxed text-muted-foreground opacity-0 md:text-lg"
            style={{ animationDelay: "300ms" }}
          >
            From crisp ghee dosas to slow-cooked Chettinad biryanis, RESTAURENT NAME brings the soul of
            traditional Tamil cuisine to Kinathukadavu — a welcoming stop for families, students,
            and travellers on the Coimbatore–Palakkad route.
          </p>
          <div
            className="animate-fade-in mt-9 flex flex-wrap items-center gap-4 opacity-0"
            style={{ animationDelay: "450ms" }}
          >
            <a
              href="#menu"
              className="rounded-full bg-gold px-8 py-3.5 text-sm font-semibold uppercase tracking-widest text-primary-foreground transition-transform duration-300 hover:scale-105"
            >
              Explore Menu
            </a>
            <a
              href="#contact"
              className="rounded-full border border-border px-8 py-3.5 text-sm font-semibold uppercase tracking-widest text-foreground transition-colors duration-300 hover:bg-secondary"
            >
              Find Us
            </a>
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-muted-foreground transition-colors hover:text-gold"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <ChevronDown className="size-5 animate-bounce" />
      </a>
    </section>
  )
}
