import Link from "next/link";
import { MEMBERSHIPS_URL } from "@/lib/contact";
import {
  ArrowUpRight,
  Check,
  Crown,
  Gem,
  Sparkles,
  Star,
} from "lucide-react";
import PageHeader from "@/components/page-header";

type Tier = {
  name: string;
  price: string;
  cadence: string;
  tag?: string;
  icon: typeof Crown;
  description: string;
  perks: string[];
  featured?: boolean;
};

const TIERS: Tier[] = [
  {
    name: "Glow",
    price: "$129",
    cadence: "/month",
    icon: Sparkles,
    description:
      "Your monthly facial, locked in — at the friendliest tier rate. The doorway into the studio's inner circle.",
    perks: [
      "1 customized facial per month",
      "(or credit toward a higher service)",
      "10% off additional services",
      "Priority booking",
      "Birthday perks",
      "Exclusive member pricing",
    ],
  },
  {
    name: "Renew",
    price: "$179",
    cadence: "/month",
    tag: "Most Popular",
    icon: Star,
    featured: true,
    description:
      "For the woman who treats restoration as routine. A facial plus a monthly upgrade — LED or back treatment.",
    perks: [
      "1 customized facial per month",
      "One LED treatment OR back treatment upgrade",
      "Priority booking",
      "Member-only promos",
      "10% off add-ons",
    ],
  },
  {
    name: "Elite Confidence",
    price: "$249",
    cadence: "/month",
    icon: Gem,
    description:
      "Face and hands or feet every month, finished with LED. The complete pampering rhythm, deeply discounted.",
    perks: [
      "1 customized facial per month",
      "1 signature manicure or pedicure",
      "Complimentary LED add-on",
      "15% off services",
      "Birthday service upgrade",
      "Early access to openings",
      "VIP priority booking",
    ],
  },
  {
    name: "Black Card",
    price: "$350",
    cadence: "/month",
    tag: "By Invitation",
    icon: Crown,
    description:
      "The whole studio, on retainer. Face, body and nails every month — plus a guest pass to share the ritual.",
    perks: [
      "1 customized facial per month",
      "1 body treatment per month",
      "1 manicure or pedicure per month",
      "15% off all additional bookings",
      "Guest pass quarterly",
      "Priority scheduling",
    ],
  },
];

export default function MembershipsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Membership Program"
        title={
          <>
            A monthly ritual, on{" "}
            <span className="italic text-gold-shine">standing reservation</span>.
          </>
        }
        description="Four tiers, designed around how you like to glow. Memberships unlock priority booking, member pricing on every additional service, and the unhurried rhythm of skin that knows you're coming back."
      />

      <section className="py-16 md:py-20">
        <div className="container-luxe">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-px lg:bg-gold/15">
            {TIERS.map((tier, i) => (
              <article
                key={tier.name}
                className={`relative group transition-all duration-500 flex flex-col p-8 md:p-10 ${
                  tier.featured
                    ? "bg-ink-700 border-2 border-gold/60 lg:scale-[1.03] lg:z-10 shadow-[0_30px_90px_-30px_rgba(201,168,76,0.4)]"
                    : "bg-ink-900 border border-gold/15 lg:border-0 hover:bg-ink-800"
                }`}
              >
                {tier.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-gold-gradient text-ink text-[9px] uppercase tracking-luxe font-medium">
                      <Sparkles className="h-3 w-3" strokeWidth={2} />
                      {tier.tag}
                    </span>
                  </div>
                )}
                {!tier.featured && tier.tag && (
                  <div className="absolute top-6 right-6">
                    <span className="inline-flex items-center gap-2 px-3 py-1.5 border border-gold/30 text-[9px] uppercase tracking-luxe text-gold">
                      {tier.tag}
                    </span>
                  </div>
                )}

                <div className="flex items-center justify-between mb-10">
                  <span className="number-badge">
                    Tier {String(i + 1).padStart(2, "0")}
                  </span>
                  <tier.icon
                    className={`h-6 w-6 ${
                      tier.featured ? "text-gold-shimmer" : "text-gold"
                    }`}
                    strokeWidth={1.25}
                  />
                </div>

                <h3 className="font-display text-3xl md:text-4xl leading-tight">
                  {tier.name}
                </h3>

                <div className="flex items-baseline gap-2 mt-6">
                  <span className="font-display text-5xl md:text-6xl text-gold-shine">
                    {tier.price}
                  </span>
                  <span className="text-cream-muted text-sm">
                    {tier.cadence}
                  </span>
                </div>

                <p className="mt-6 text-cream-muted leading-relaxed font-light text-sm">
                  {tier.description}
                </p>

                <div className="my-8 hairline" />

                <ul className="space-y-3 flex-1">
                  {tier.perks.map((perk) => (
                    <li
                      key={perk}
                      className="flex items-start gap-3 text-cream font-light text-sm leading-relaxed"
                    >
                      <Check
                        className="h-3.5 w-3.5 text-gold mt-1 flex-shrink-0"
                        strokeWidth={2}
                      />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={MEMBERSHIPS_URL}
                  className={`mt-10 ${
                    tier.featured ? "gold-btn" : "ghost-btn"
                  } w-full justify-center`}
                >
                  Become a Member
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TERMS */}
      <section className="py-20 md:py-28 bg-ink-800">
        <div className="container-luxe">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <div className="eyebrow mb-6">Membership Terms</div>
              <h2 className="font-display text-4xl md:text-5xl leading-[1.05]">
                A six-month{" "}
                <span className="italic text-gold-shine">commitment</span>,
                because skin is a slow art.
              </h2>
              <p className="mt-6 text-cream-muted text-lg font-light leading-relaxed">
                Real change in skin requires consistency. Our terms are written
                with that — and our studio's standards — in mind.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="border border-gold/20 bg-ink-900 p-10 md:p-12">
                <ul className="space-y-8">
                  <li className="flex items-start gap-5">
                    <span className="number-badge mt-1.5">01</span>
                    <div>
                      <h4 className="font-display text-xl mb-2">
                        Six-month minimum commitment
                      </h4>
                      <p className="text-cream-muted leading-relaxed font-light">
                        All memberships require a minimum commitment of six
                        consecutive months. After six months, your membership
                        continues month-to-month and may be paused or canceled
                        at any time.
                      </p>
                    </div>
                  </li>

                  <li className="hairline" />

                  <li className="flex items-start gap-5">
                    <span className="number-badge mt-1.5">02</span>
                    <div>
                      <h4 className="font-display text-xl mb-2">
                        Early cancellation
                      </h4>
                      <p className="text-cream-muted leading-relaxed font-light">
                        Early cancellation incurs a fee of <span className="text-gold">50% of the remaining balance</span> on
                        your six-month term, or forfeiture of all member
                        discounts received during the membership period.
                      </p>
                    </div>
                  </li>

                  <li className="hairline" />

                  <li className="flex items-start gap-5">
                    <span className="number-badge mt-1.5">03</span>
                    <div>
                      <h4 className="font-display text-xl mb-2">
                        Service credits roll
                      </h4>
                      <p className="text-cream-muted leading-relaxed font-light">
                        Unused monthly services roll forward for up to two
                        months — so a missed appointment never feels like a
                        missed benefit.
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-luxe text-center">
          <h2 className="font-display text-4xl md:text-6xl leading-[1.05] max-w-3xl mx-auto">
            Ready to start your{" "}
            <span className="italic text-gold-shine">standing ritual</span>?
          </h2>
          <p className="mt-6 text-cream-muted text-lg font-light max-w-xl mx-auto">
            We'll walk you through the tiers and recommend the right rhythm for
            your skin.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href={MEMBERSHIPS_URL} className="gold-btn">
              <Crown className="h-3.5 w-3.5" strokeWidth={1.5} />
              Begin Membership
            </Link>
            <Link href="/services" className="ghost-btn">
              View Services
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
