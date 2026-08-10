import { MapPin, Phone, Mail, Clock } from "lucide-react"
import { Reveal } from "@/components/reveal"

const details = [
  {
    icon: MapPin,
    label: "Location",
    value: "NH 544, Near Kinathukadavu Bus Stand, Kinathukadavu, Coimbatore – 641105",
  },
  { icon: Phone, label: "Phone", value: "+91 98765 43210" },
  { icon: Mail, label: "Email", value: "hello@embiran.in" },
  {
    icon: Clock,
    label: "Hours",
    value: "Daily · 6:30 AM – 10:30 PM (Tiffin from 6:30 AM, Meals from 11:30 AM)",
  },
]

export function Contact() {
  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-4 flex items-center justify-center gap-3 text-xs uppercase tracking-[0.4em] text-gold">
            <span className="h-px w-8 bg-gold" />
            Contact
            <span className="h-px w-8 bg-gold" />
          </p>
          <h2 className="text-balance font-serif text-4xl font-semibold leading-tight text-foreground md:text-5xl">
            Find RESTAURENT NAME on the Highway
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            We are right on the Coimbatore–Palakkad route at Kinathukadavu. Walk in anytime — no
            booking needed. For bulk orders, catering, or general enquiries, call or WhatsApp us.
          </p>
        </Reveal>

        <div className="mt-16 mx-auto max-w-4xl">
          <Reveal className="flex flex-col gap-6">
            <div className="grid gap-4 sm:grid-cols-2">
              {details.map((d) => (
                <div key={d.label} className="glass flex items-start gap-3 rounded-2xl p-5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
                    <d.icon className="size-5" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">
                      {d.label}
                    </p>
                    <p className="mt-1 text-sm font-medium leading-snug text-foreground">{d.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-border">
              <iframe
                title="RESTAURENT NAME location map"
                src="https://www.google.com/maps?q=Kinathukadavu,Coimbatore,Tamil+Nadu&output=embed"
                className="h-full min-h-80 w-full grayscale-[40%] invert-[92%] hue-rotate-180"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
