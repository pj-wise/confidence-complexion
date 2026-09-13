import Link from "next/link";
import { PACKAGES_URL } from "@/lib/contact";
import { ArrowUpRight, Sparkles, Gem, Crown } from "lucide-react";
import PageHeader from "@/components/page-header";

type Pkg = {
  name: string;
  price: string;
  badge?: string;
  description: string;
  includes: string[];
  featured?: boolean;
};

const PACKAGES: Pkg[] = [
  {
    name: "The Glow & Go",
    price: "$145",
    description:
      "An express ritual for the woman with somewhere to be — finished face, finished hands, twenty minutes to spare.",
    includes: [
      "Express customized facial (30 min)",
      "Luxury gel manicure or gel pedicure",
    ],
  },
  {
    name: "Confidence Renewal",
    price: "$200",
    description:
      "A reset for tired skin and tired weeks. Hydration first, then luxury manicure to seal the calm.",
    includes: [
      "Customized facial with hydration",
      "Relaxation treatments",
      "Luxury manicure",
    ],
  },
  {
    name: "The Full Body Confidence Renewal",
    price: "$225+",
    description:
      "A discreet brightening treatment delivered to multiple intimate areas — for skin that feels as cared for as it looks.",
    includes: [
      "Organic intimate brightening treatment",
      "Multiple body areas included",
      "Performed with full discretion",
    ],
  },
  {
    name: "The Executive Reset",
    price: "$275",
    description:
      "Designed for the high-output woman: face, back and feet — three touchpoints, one restorative afternoon.",
    includes: [
      "Customized facial",
      "Back facial or infrared LED session",
      "Luxury pedicure",
    ],
    featured: true,
    badge: "Most Loved",
  },
  {
    name: "The Golden Glow",
    price: "$325",
    description:
      "Full-body luminosity — facial, polish, and a closing relaxation ritual that lingers long after you leave.",
    includes: [
      "Customized facial",
      "Full body polish",
      "Relaxation treatment",
    ],
  },
  {
    name: "Ultimate Confidence Ritual",
    price: "$450",
    description:
      "Our signature ceremony. Four hours, four treatments — for a milestone, a celebration, or a quiet promise to yourself.",
    includes: [
      "Customized facial",
      "Body exfoliation",
      "Hand treatment",
      "Foot treatment",
    ],
    badge: "The Ceremony",
  },
];

export default function PackagesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Signature Packages"
        title={
          <>
            Curated <span className="italic text-gold-shine">rituals</span>,
            considered for you.
          </>
        }
        description="Six packages assembled from our most-loved services. Each is paced as a single uninterrupted visit — from express finish to four-hour ceremony."
      />

      <section className="py-16 md:py-20">
        <div className="container-luxe">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {PACKAGES.map((pkg, i) => (
              <article
                key={pkg.name}
                className={`luxe-card group p-10 md:p-12 flex flex-col relative ${
                  pkg.featured
                    ? "border-gold/50 bg-ink-700/80 lg:row-span-2 lg:scale-[1.02]"
                    : ""
                }`}
              >
                {pkg.featured && (
                  <div
                    className="absolute -top-px left-0 right-0 h-px"
                    style={{
                      background:
                        "linear-gradient(90deg, transparent, #f0d98a, transparent)",
                    }}
                  />
                )}
                {pkg.badge && (
                  <div className="absolute top-6 right-6">
                    <span className="inline-flex items-center gap-2 px-3 py-1.5 border border-gold/40 bg-ink-900/60 text-[9px] uppercase tracking-luxe text-gold">
                      <Sparkles className="h-3 w-3" strokeWidth={1.5} />
                      {pkg.badge}
                    </span>
                  </div>
                )}

                <div className="flex items-center justify-between mb-10">
                  <span className="number-badge">
                    {String(i + 1).padStart(2, "0")} / 06
                  </span>
                  {pkg.featured ? (
                    <Crown
                      className="h-5 w-5 text-gold-shimmer"
                      strokeWidth={1.25}
                    />
                  ) : (
                    <Gem className="h-5 w-5 text-gold" strokeWidth={1.25} />
                  )}
                </div>

                <h3 className="font-display text-3xl md:text-4xl leading-[1.05]">
                  {pkg.name}
                </h3>

                <div className="flex items-baseline gap-2 mt-6">
                  <span className="font-display text-5xl text-gold-shine">
                    {pkg.price}
                  </span>
                </div>

                <p className="mt-6 text-cream-muted leading-relaxed font-light">
                  {pkg.description}
                </p>

                <div className="my-8 hairline" />

                <div>
                  <h4 className="eyebrow mb-5">Includes</h4>
                  <ul className="space-y-3">
                    {pkg.includes.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-cream font-light"
                      >
                        <span className="mt-2 h-px w-3 bg-gold flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={PACKAGES_URL}
                  className={`mt-10 ${
                    pkg.featured ? "gold-btn" : "ghost-btn"
                  } w-full justify-center`}
                >
                  Reserve
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-ink-800">
        <div className="container-luxe">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="eyebrow mb-6">A Quieter Way</div>
              <h2 className="font-display text-3xl md:text-5xl leading-[1.05]">
                Prefer your ritual{" "}
                <span className="italic text-gold-shine">on retainer</span>?
              </h2>
              <p className="mt-6 text-cream-muted text-lg max-w-xl font-light leading-relaxed">
                Memberships make the monthly facial automatic — and the rest of
                our menu more affordable, every visit.
              </p>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <Link href="/memberships" className="gold-btn">
                <Crown className="h-3.5 w-3.5" strokeWidth={1.5} />
                Explore Memberships
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
