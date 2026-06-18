import { Reveal } from "@/components/reveal"

type MenuItem = { name: string; desc: string; price: string }

const menu: { title: string; items: MenuItem[] }[] = [
  {
    title: "Tiffin & Breakfast",
    items: [
      { name: "Ghee Podi Idli (2 pcs)", desc: "Steamed idlis tossed in homemade gunpowder & ghee", price: "₹70" },
      { name: "Paper Roast Dosa", desc: "Extra-crisp dosa, potato masala, sambar & chutneys", price: "₹90" },
      { name: "Ven Pongal", desc: "Pepper-cumin pongal with ghee, coconut chutney & vadai", price: "₹80" },
      { name: "Poori Masala (3 pcs)", desc: "Fluffy pooris with potato kurma", price: "₹85" },
      { name: "Filter Coffee", desc: "Strong Nilgiri chicory blend, davara tumbler", price: "₹35" },
    ],
  },
  {
    title: "Meals & Rice",
    items: [
      { name: "South Indian Meals", desc: "Rice, sambar, rasam, kootu, poriyal, curd & papad", price: "₹150" },
      { name: "Chicken Biryani", desc: "Seeraga samba, dum-cooked, raita & brinjal gravy", price: "₹220" },
      { name: "Mutton Biryani", desc: "Slow-cooked mutton, whole spices, onion raita", price: "₹280" },
      { name: "Veg Biryani", desc: "Seasonal vegetables, mint, fried onions", price: "₹180" },
      { name: "Curd Rice", desc: "Tempered with mustard, curry leaf & ginger", price: "₹90" },
    ],
  },
  {
    title: "Specials & Snacks",
    items: [
      { name: "Chettinad Chicken Curry", desc: "Roasted-spice masala, best with parotta or rice", price: "₹220" },
      { name: "Kerala Parotta (2 pcs)", desc: "Flaky layered parotta, served with salna", price: "₹60" },
      { name: "Fish Fry (Seer / Vanjaram)", desc: "Marinated, shallow-fried, lime wedge", price: "₹260" },
      { name: "Chicken 65", desc: "Crisp, spicy starter — popular with students", price: "₹180" },
      { name: "Payasam (Daily Special)", desc: "Semiya or paal payasam, cup serving", price: "₹60" },
    ],
  },
]

export function MenuCards() {
  return (
    <section id="menu" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-4 flex items-center justify-center gap-3 text-xs uppercase tracking-[0.4em] text-gold">
            <span className="h-px w-8 bg-gold" />
            The Menu
            <span className="h-px w-8 bg-gold" />
          </p>
          <h2 className="text-balance font-serif text-4xl font-semibold leading-tight text-foreground md:text-5xl">
            South Indian Favourites for Every Appetite
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Hearty portions and honest pricing — perfect for families, student groups, and travellers.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {menu.map((section, i) => (
            <Reveal key={section.title} delay={i * 120}>
              <div className="glass h-full rounded-2xl p-7 transition-transform duration-500 hover:-translate-y-1.5">
                <h3 className="font-serif text-2xl font-semibold text-gold">{section.title}</h3>
                <div className="gold-line my-5 h-px w-full opacity-40" />
                <ul className="flex flex-col gap-5">
                  {section.items.map((item) => (
                    <li key={item.name} className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-medium text-foreground">{item.name}</p>
                        <p className="mt-1 text-sm text-muted-foreground">{item.desc}</p>
                      </div>
                      <span className="shrink-0 font-serif text-lg font-semibold text-gold">
                        {item.price}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 text-center">
          <a
            href="#contact"
            className="inline-block rounded-full border border-gold/40 px-8 py-3.5 text-sm font-semibold uppercase tracking-widest text-gold transition-colors duration-300 hover:bg-gold hover:text-primary-foreground"
          >
            Visit Us Today
          </a>
        </Reveal>
      </div>
    </section>
  )
}
