import Image from "next/image"
import { Reveal } from "@/components/reveal"

const dishes = [
  {
    name: "RESTAURENT Special Chicken Biryani",
    desc: "Seeraga samba rice slow-cooked on dum with tender chicken, whole spices and fried onions. Served with brinjal gravy and onion raita.",
    price: "₹220",
    img: "/images/dish-biryani.png",
    tag: "Most Loved",
  },
  {
    name: "Ghee Roast Paper Dosa",
    desc: "Extra-crisp golden dosa roasted in pure cow ghee, filled with spiced potato masala. Served with sambar and three chutneys.",
    price: "₹90",
    img: "/images/dish-dosa.png",
    tag: "Family Favourite",
  },
  {
    name: "Chettinad Chicken Curry",
    desc: "Country chicken simmered in a fiery roasted-spice Chettinad masala. Best paired with Kerala parotta or steamed rice.",
    price: "₹220",
    img: "/images/dish-mutton.png",
    tag: "Signature",
  },
]

export function FeaturedDishes() {
  return (
    <section id="featured" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-4 flex items-center justify-center gap-3 text-xs uppercase tracking-[0.4em] text-gold">
            <span className="h-px w-8 bg-gold" />
            Featured Dishes
            <span className="h-px w-8 bg-gold" />
          </p>
          <h2 className="text-balance font-serif text-4xl font-semibold leading-tight text-foreground md:text-5xl">
            The Dishes Kinathukadavu Loves
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-7 md:grid-cols-3">
          {dishes.map((dish, i) => (
            <Reveal as="article" key={dish.name} delay={i * 120}>
              <div className="group relative overflow-hidden rounded-2xl border border-border bg-card transition-all duration-500 hover:-translate-y-2 hover:border-gold/50">
                <div className="relative h-72 overflow-hidden">
                  <Image
                    src={dish.img || "/placeholder.svg"}
                    alt={dish.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/10 to-transparent" />
                  <span className="glass absolute left-4 top-4 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-gold">
                    {dish.tag}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-serif text-xl font-semibold text-foreground">{dish.name}</h3>
                    <span className="font-serif text-xl font-semibold text-gold">{dish.price}</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{dish.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
