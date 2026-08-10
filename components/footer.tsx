import { Camera, Send, Music2 } from "lucide-react"

const nav = [
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
]

const socials = [
  { icon: Camera, label: "Instagram", href: "#" },
  { icon: Send, label: "Telegram", href: "#" },
  { icon: Music2, label: "TikTok", href: "#" },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/40">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <div className="flex flex-col items-center gap-8 text-center">
          <a href="#home" className="flex flex-col items-center leading-none">
            <span className="font-serif text-2xl font-semibold tracking-[0.25em] text-foreground">
              RESTAURENT NAME
            </span>
            <span className="mt-1.5 text-[10px] uppercase tracking-[0.4em] text-gold">
              South Indian · Kinathukadavu
            </span>
          </a>

          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm uppercase tracking-widest text-muted-foreground transition-colors hover:text-gold"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="grid size-10 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-gold hover:text-gold"
              >
                <s.icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-8 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} RESTAURENT NAME Restaurant, Kinathukadavu. All rights reserved.</p>
          <p>Family Dining · NH 544, Coimbatore District</p>
        </div>
      </div>
    </footer>
  )
}
