import Image from "next/image"
import { Reveal } from "@/components/reveal"

const stats = [
  { value: "10+", label: "Years in Kinathukadavu" },
  { value: "70+", label: "South Indian Dishes" },
  { value: "3 Lakh+", label: "Meals Served" },
  { value: "4.7★", label: "Google Rating" },
]

export function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative">
          <div className="relative overflow-hidden rounded-2xl">
            <Image
              src="/images/about-interior.png"
              alt="The dining room at RESTAURENT NAME, Kinathukadavu"
              width={720}
              height={840}
              className="h-[420px] w-full object-cover md:h-[560px]"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-border" />
          </div>
          <div className="glass animate-float-slow absolute -bottom-8 -right-2 hidden rounded-2xl p-6 sm:block md:-right-8">
            <p className="font-serif text-4xl font-semibold text-gold">EST. 2014</p>
            <p className="mt-1 text-xs uppercase tracking-[0.3em] text-muted-foreground">
              South Indian · Family Dining
            </p>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <p className="mb-4 flex items-center gap-3 text-xs uppercase tracking-[0.4em] text-gold">
            <span className="h-px w-10 bg-gold" />
            Our Story
          </p>
          <h2 className="text-balance font-serif text-4xl font-semibold leading-tight text-foreground md:text-5xl">
            Where Kinathukadavu Comes to Eat
          </h2>
          <p className="mt-6 text-pretty leading-relaxed text-muted-foreground">
            RESTAURENT NAME started in 2014 as a modest family kitchen along the Coimbatore–Palakkad highway,
            serving honest South Indian food to locals, lorry drivers, and travellers passing through
            Kinathukadavu. Our masalas are ground fresh each morning, biryanis are slow-cooked on dum,
            and filter coffee is brewed the old-fashioned way with Nilgiri chicory.
          </p>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Today we are a favourite for weekend family lunches, college students grabbing a quick
            tiffin, and tourists stopping for a proper Tamil meal before heading to Kerala or the
            hills. Spacious seating, affordable portions, and flavours that taste like home — that is
            the RESTAURENT NAME promise.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="border-l border-border pl-4">
                <p className="font-serif text-3xl font-semibold text-foreground">{stat.value}</p>
                <p className="mt-1 text-xs uppercase leading-snug tracking-wider text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
