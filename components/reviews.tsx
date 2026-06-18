import { Star, Quote } from "lucide-react"
import { Reveal } from "@/components/reveal"

const reviews = [
  {
    name: "Priya & Ramesh Kumar",
    role: "Family · Regular Guests",
    text: "We drive from Pollachi every Sunday for the South Indian meals here. Sambar and rasam taste exactly like my mother makes. Kids love the paper roast dosa — always crisp and never oily.",
  },
  {
    name: "Arun V.",
    role: "Engineering Student · Coimbatore",
    text: "Our college gang stops here after exams for biryani and chicken 65. Portions are big, prices are fair for students, and they never rush us even when we sit for hours. Best spot near Kinathukadavu.",
  },
  {
    name: "Sarah Mitchell",
    role: "Tourist · Kerala Road Trip",
    text: "We were driving Coimbatore to Palakkad and saw the crowd outside — good sign! The Chettinad chicken with parotta was incredible. Staff helped us pick mild dishes for the kids. A must-stop on the highway.",
  },
]

export function Reviews() {
  return (
    <section id="reviews" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-4 flex items-center justify-center gap-3 text-xs uppercase tracking-[0.4em] text-gold">
            <span className="h-px w-8 bg-gold" />
            Guest Reviews
            <span className="h-px w-8 bg-gold" />
          </p>
          <h2 className="text-balance font-serif text-4xl font-semibold leading-tight text-foreground md:text-5xl">
            Loved by Families, Students & Travellers
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-7 md:grid-cols-3">
          {reviews.map((review, i) => (
            <Reveal as="article" key={review.name} delay={i * 120}>
              <figure className="glass relative flex h-full flex-col rounded-2xl p-8">
                <Quote className="absolute right-6 top-6 size-9 text-gold/20" />
                <div className="mb-5 flex gap-1">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="size-4 fill-gold text-gold" />
                  ))}
                </div>
                <blockquote className="flex-1 text-pretty leading-relaxed text-muted-foreground">
                  &ldquo;{review.text}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                  <span className="grid size-11 place-items-center rounded-full bg-gold/15 font-serif text-lg font-semibold text-gold">
                    {review.name.charAt(0)}
                  </span>
                  <div>
                    <p className="font-medium text-foreground">{review.name}</p>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">
                      {review.role}
                    </p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
