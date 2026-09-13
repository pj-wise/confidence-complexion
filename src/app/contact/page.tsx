import ContactForm from "@/components/contact-form";
import PageHeader from "@/components/page-header";
import { Clock, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/contact";

type InfoLine = { text: string; href?: string };

const INFO: { label: string; icon: typeof Phone; lines: InfoLine[] }[] = [
  {
    label: "Location",
    icon: MapPin,
    lines: [
      { text: "The Studio" },
      { text: "Private appointments only" },
      { text: "Address provided upon booking" },
    ],
  },
  {
    label: "Hours",
    icon: Clock,
    lines: [
      { text: "Tuesday – Friday — 10am to 7pm" },
      { text: "Saturday — 9am to 5pm" },
      { text: "Sunday & Monday — by request" },
    ],
  },
  {
    label: "Reach Us",
    icon: Phone,
    lines: [
      { text: PHONE_DISPLAY, href: PHONE_HREF },
      { text: "hello@confidencecomplexion.com" },
      { text: "@confidencecomplexion" },
    ],
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get In Touch"
        title={
          <>
            Begin your{" "}
            <span className="italic text-gold-shine">confidence ritual</span>.
          </>
        }
        description="Tell us a little about the kind of glow you're after — we'll match you with the right service, time and member rate (if it's the right fit)."
      />

      <section className="py-16 md:py-24">
        <div className="container-luxe">
          <div className="max-w-3xl mx-auto">
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-ink-800 border-t border-gold/15">
        <div className="container-luxe">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-gold/15">
            {INFO.map((block, i) => (
              <div
                key={block.label}
                className="bg-ink-900 p-10 md:p-12 flex flex-col"
              >
                <div className="flex items-center justify-between mb-8">
                  <span className="number-badge">
                    {String(i + 1).padStart(2, "0")} / 03
                  </span>
                  <block.icon
                    className="h-5 w-5 text-gold"
                    strokeWidth={1.25}
                  />
                </div>
                <h3 className="eyebrow mb-6">{block.label}</h3>
                <ul className="space-y-3">
                  {block.lines.map((line) => (
                    <li
                      key={line.text}
                      className="text-cream font-light leading-relaxed"
                    >
                      {line.href ? (
                        <a
                          href={line.href}
                          className="hover:text-gold transition-colors"
                        >
                          {line.text}
                        </a>
                      ) : (
                        line.text
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-16 flex flex-wrap items-center justify-center gap-6 text-cream-muted">
            <a
              href="mailto:hello@confidencecomplexion.com"
              className="inline-flex items-center gap-3 text-[11px] uppercase tracking-luxe hover:text-gold transition-colors"
            >
              <Mail className="h-3.5 w-3.5" strokeWidth={1.5} />
              Email
            </a>
            <span className="h-3 w-px bg-gold/30" />
            <a
              href="#"
              className="inline-flex items-center gap-3 text-[11px] uppercase tracking-luxe hover:text-gold transition-colors"
            >
              <Instagram className="h-3.5 w-3.5" strokeWidth={1.5} />
              Instagram
            </a>
            <span className="h-3 w-px bg-gold/30" />
            <a
              href={PHONE_HREF}
              className="inline-flex items-center gap-3 text-[11px] uppercase tracking-luxe hover:text-gold transition-colors"
            >
              <Phone className="h-3.5 w-3.5" strokeWidth={1.5} />
              Call
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
