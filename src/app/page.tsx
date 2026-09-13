import Link from "next/link";
import { BOOKING_URL } from "@/lib/contact";
import {
  ArrowUpRight,
  Sparkles,
  Gem,
  Flower2,
  HandHeart,
  Leaf,
  Crown,
} from "lucide-react";
import GoldRing from "@/components/gold-ring";
import SectionHeader from "@/components/section-header";

const WHY_US = [
  {
    icon: Gem,
    title: "Bespoke Rituals",
    body: "Every service is customized to your complexion, your concerns, and the mood of the day. No template treatments — only your skin, your way.",
  },
  {
    icon: HandHeart,
    title: "Slow, Considered Care",
    body: "Our studio is intentionally intimate. Generous timing, no rush, no upsell — only the unhurried attention luxury was meant to feel like.",
  },
  {
    icon: Crown,
    title: "Confidence By Design",
    body: "We don't sell perfection — we cultivate radiance. The result is skin that doesn't ask for filters and a poise that walks in ahead of you.",
  },
];

const SERVICE_TEASERS = [
  {
    title: "Facial Services",
    description:
      "Signature, peel, advanced, dermaplaning & diamond glow rituals.",
    href: "/services#facial",
    icon: Flower2,
    count: "05 Treatments",
  },
  {
    title: "Body Treatments",
    description:
      "Intimate brightening, infrared LED, full body polish, and back facials.",
    href: "/services#body",
    icon: Leaf,
    count: "05 Treatments",
  },
  {
    title: "Nail Services",
    description:
      "Luxury gel and Dazzle Dry manicures & pedicures finished with care.",
    href: "/services#nail",
    icon: Sparkles,
    count: "04 Treatments",
  },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-lines opacity-40 pointer-events-none" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

        <div className="container-luxe relative pt-16 md:pt-24 pb-28 md:pb-40">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <div className="eyebrow mb-8">A Skincare Studio</div>
              <h1 className="font-display text-5xl md:text-7xl lg:text-[88px] leading-[0.95] tracking-tight">
                Where <span className="italic text-gold-shine">skin glows</span>
                <br />
                & <span className="italic">confidence</span>
                <br />
                shows.
              </h1>

              <p className="mt-10 max-w-lg text-cream-muted text-lg leading-relaxed font-light">
                A refined sanctuary for the woman who treats skincare as ritual,
                not routine. Custom facials, restorative body treatments, and
                manicures finished with quiet precision.
              </p>

              <div className="mt-12 flex flex-wrap items-center gap-4">
                <Link href={BOOKING_URL} className="gold-btn">
                  <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} />
                  Book Now
                </Link>
                <Link href="/services" className="ghost-btn">
                  View Services
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </Link>
              </div>

              <div className="mt-16 flex items-center gap-8 md:gap-12">
                {[
                  { k: "14+", v: "Signature Services" },
                  { k: "6", v: "Curated Packages" },
                  { k: "4", v: "Membership Tiers" },
                ].map((stat) => (
                  <div key={stat.v}>
                    <div className="font-display text-3xl md:text-4xl text-gold-shimmer">
                      {stat.k}
                    </div>
                    <div className="text-[10px] uppercase tracking-luxe text-cream-muted mt-1">
                      {stat.v}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2">
              <GoldRing />
            </div>
          </div>
        </div>

        <div className="hairline" />
      </section>

      {/* WHY US */}
      <section className="relative py-24 md:py-32">
        <div className="container-luxe">
          <SectionHeader
            eyebrow="The Studio Promise"
            title={
              <>
                The luxury of being
                <br />
                <span className="italic text-gold-shine">
                  unhurried, unseen, undone.
                </span>
              </>
            }
            description="Three convictions that shape every treatment — and every minute you spend with us."
          />

          <div className="mt-16 md:mt-20 grid grid-cols-1 md:grid-cols-3 gap-px bg-gold/15">
            {WHY_US.map((item, i) => (
              <div
                key={item.title}
                className="group relative bg-ink-900 p-10 md:p-12 transition-all duration-500 hover:bg-ink-800"
              >
                <div className="flex items-center justify-between mb-10">
                  <span className="number-badge">
                    {String(i + 1).padStart(2, "0")} / 03
                  </span>
                  <item.icon
                    className="h-5 w-5 text-gold group-hover:text-gold-shimmer transition-colors"
                    strokeWidth={1.25}
                  />
                </div>
                <h3 className="font-display text-3xl md:text-4xl leading-tight">
                  {item.title}
                </h3>
                <p className="mt-6 text-cream-muted leading-relaxed font-light">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES TEASER */}
      <section className="relative py-24 md:py-32 bg-ink-800">
        <div className="hairline absolute top-0" />
        <div className="container-luxe">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
            <SectionHeader
              eyebrow="Curated Services"
              title={
                <>
                  Rituals for every
                  <br />
                  layer of <span className="italic text-gold-shine">you</span>.
                </>
              }
            />
            <Link
              href="/services"
              className="text-[11px] uppercase tracking-luxe text-gold hover:text-gold-shimmer transition-colors inline-flex items-center gap-2 self-start md:self-auto"
            >
              All Services
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {SERVICE_TEASERS.map((s) => (
              <Link
                key={s.title}
                href={s.href}
                className="luxe-card group p-10 md:p-12 flex flex-col h-[420px]"
              >
                <div className="flex items-center justify-between">
                  <span className="number-badge">{s.count}</span>
                  <s.icon
                    className="h-5 w-5 text-gold"
                    strokeWidth={1.25}
                  />
                </div>

                <div className="mt-auto">
                  <h3 className="font-display text-4xl md:text-5xl leading-[1.05]">
                    {s.title}
                  </h3>
                  <p className="mt-4 text-cream-muted font-light leading-relaxed">
                    {s.description}
                  </p>
                  <div className="mt-8 inline-flex items-center gap-3 text-[11px] uppercase tracking-luxe text-gold group-hover:text-gold-shimmer transition-colors">
                    Explore
                    <span className="block h-px w-10 bg-gold group-hover:w-14 transition-all duration-500" />
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* MEMBERSHIP CTA BANNER */}
      <section className="relative py-24 md:py-36">
        <div className="container-luxe">
          <div className="relative overflow-hidden border border-gold/30 bg-ink-800/80">
            <div className="absolute inset-0 grid-lines opacity-30 pointer-events-none" />
            <div
              className="absolute -top-1/2 -right-1/3 w-[700px] h-[700px] rounded-full opacity-30 pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, rgba(240,217,138,0.18) 0%, rgba(201,168,76,0.05) 40%, transparent 70%)",
              }}
            />

            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-12 p-10 md:p-16 lg:p-20 items-center">
              <div className="lg:col-span-7">
                <div className="eyebrow mb-6">The Members' Studio</div>
                <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05]">
                  Step into your{" "}
                  <span className="italic text-gold-shine">
                    standing reservation
                  </span>{" "}
                  with us.
                </h2>
                <p className="mt-8 max-w-xl text-cream-muted leading-relaxed font-light text-lg">
                  Monthly rituals at member rates. Four tiers, each designed
                  around how you like to glow — from a once-a-month facial to a
                  Black Card lifestyle.
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-6">
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-6xl md:text-7xl text-gold-shine">
                    $129
                  </span>
                  <span className="text-cream-muted text-sm">/month</span>
                </div>
                <p className="text-[11px] uppercase tracking-luxe text-cream-muted">
                  Starting tier — Glow
                </p>
                <Link href="/memberships" className="gold-btn">
                  <Crown className="h-3.5 w-3.5" strokeWidth={1.5} />
                  Explore Memberships
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
