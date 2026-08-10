import { MessageCircle } from "lucide-react"

export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/919876543210?text=Vanakkam%20RESTAURENT%2C%20I%20have%20a%20question%20about%20your%20restaurant."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-6 right-6 z-50 flex items-center gap-3"
    >
      <span className="glass pointer-events-none hidden rounded-full px-4 py-2 text-sm font-medium text-foreground opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:block">
        Chat with us
      </span>
      <span className="relative grid size-14 place-items-center rounded-full bg-gold text-primary-foreground shadow-lg transition-transform duration-300 group-hover:scale-110">
        <span className="absolute inset-0 animate-ping rounded-full bg-gold/40" />
        <MessageCircle className="relative size-7" />
      </span>
    </a>
  )
}
