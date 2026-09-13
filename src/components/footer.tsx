import Link from "next/link";
import { Instagram, Mail, MapPin, Phone, Sparkles } from "lucide-react";
import {
  BOOKING_URL,
  CONTACT_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
} from "@/lib/contact";
import Logo from "./logo";

const FOOTER_LINKS = [
  {
    title: "Explore",
    links: [
      { href: "/", label: "Home" },
      { href: "/services", label: "Services" },
      { href: "/packages", label: "Signature Packages" },
      { href: "/memberships", label: "Memberships" },
      { href: CONTACT_URL, label: "Contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { href: "/services#facial", label: "Facial Services" },
      { href: "/services#body", label: "Body Treatments" },
      { href: "/services#nail", label: "Nail Services" },
      { href: "/packages", label: "Signature Packages" },
      { href: "/memberships", label: "Membership Tiers" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative bg-ink-900 border-t border-gold/15 mt-32">
      <div className="hairline" />
      <div className="container-luxe py-20 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">
          <div className="md:col-span-4">
            <Logo variant="lockup" size="md" />
            <p className="mt-8 font-display italic text-cream-muted leading-relaxed max-w-sm">
              Where Skin Glows &amp; Confidence Shows. A studio devoted to
              refined skincare, restorative ritual, and the quiet luxury of
              feeling at home in your own complexion.
            </p>
            <Link
              href={BOOKING_URL}
              className="gold-btn mt-8 !px-5 !py-2.5 !text-[10px]"
            >
              <Sparkles className="h-3 w-3" strokeWidth={1.5} />
              Book Your Visit
            </Link>
          </div>

          {FOOTER_LINKS.map((col) => (
            <div key={col.title} className="md:col-span-3">
              <h4 className="eyebrow mb-6">{col.title}</h4>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-cream-muted hover:text-gold transition-colors text-sm"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="md:col-span-2">
            <h4 className="eyebrow mb-6">Studio</h4>
            <ul className="space-y-4 text-sm text-cream-muted">
              <li className="flex items-start gap-3">
                <MapPin
                  className="h-3.5 w-3.5 mt-1 text-gold flex-shrink-0"
                  strokeWidth={1.5}
                />
                <span>By appointment only</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone
                  className="h-3.5 w-3.5 mt-1 text-gold flex-shrink-0"
                  strokeWidth={1.5}
                />
                <a
                  href={PHONE_HREF}
                  className="hover:text-gold transition-colors"
                >
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail
                  className="h-3.5 w-3.5 mt-1 text-gold flex-shrink-0"
                  strokeWidth={1.5}
                />
                <span>hello@confidencecomplexion.com</span>
              </li>
              <li className="flex items-start gap-3">
                <Instagram
                  className="h-3.5 w-3.5 mt-1 text-gold flex-shrink-0"
                  strokeWidth={1.5}
                />
                <span>@confidencecomplexion</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="hairline mt-16 mb-8" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[10px] uppercase tracking-luxe text-cream-muted">
            © {new Date().getFullYear()} The Confidence Complexion. All rights
            reserved.
          </p>
          <p className="text-[10px] uppercase tracking-luxe text-cream-muted">
            Crafted with quiet luxury
          </p>
        </div>
      </div>
    </footer>
  );
}
