import Link from "next/link";
import { BOOKING_URL } from "@/lib/contact";
import { ArrowUpRight, Flower2, Leaf, Sparkles } from "lucide-react";
import PageHeader from "@/components/page-header";

type Service = {
  name: string;
  price: string;
  description: string;
};

type Category = {
  id: string;
  label: string;
  number: string;
  description: string;
  icon: typeof Flower2;
  services: Service[];
};

const CATEGORIES: Category[] = [
  {
    id: "facial",
    label: "Facial Services",
    number: "01",
    icon: Flower2,
    description:
      "Skin-first rituals built around your complexion. Each session is customized — from acid choice to massage cadence.",
    services: [
      {
        name: "Customized Signature Facial",
        price: "$135+",
        description:
          "Our anchor service — bespoke cleanse, exfoliation, mask and massage tailored to your skin in the moment.",
      },
      {
        name: "Confidence Peel",
        price: "$150",
        description:
          "A studio peel paced to your tolerance, targeting tone, texture, and tone unevenness with measured intensity.",
      },
      {
        name: "Advanced Treatment Facial",
        price: "$185",
        description:
          "Our most clinical facial — layered actives, modality stacks and intensive masking for visible transformation.",
      },
      {
        name: "Dermaplaning Facial",
        price: "$150",
        description:
          "A signature facial completed with manual exfoliation — leaving skin softer, smoother, and luminous.",
      },
      {
        name: "Diamond Glow Microdermabrasion Facial",
        price: "$175",
        description:
          "Three-step exfoliation, extraction and infusion using diamond-tip technology for instant glow.",
      },
    ],
  },
  {
    id: "body",
    label: "Body Treatments",
    number: "02",
    icon: Leaf,
    description:
      "Treatments that extend studio-grade skincare from face to body — restorative, brightening, deeply considered.",
    services: [
      {
        name: "Intimate Brightening Skincare Treatment",
        price: "$95+",
        description:
          "Specialized brightening protocol for delicate areas, performed with the utmost discretion and gentleness.",
      },
      {
        name: "Infrared LED Body Treatment",
        price: "$95",
        description:
          "A full session under therapeutic infrared light — for circulation, recovery and a quiet kind of glow.",
      },
      {
        name: "Full Body Exfoliation",
        price: "$175",
        description:
          "Head-to-toe smoothing ritual with custom polish, scalp release and a hydrating finish.",
      },
      {
        name: "Back Facials",
        price: "$155",
        description:
          "A full facial protocol — cleanse, steam, exfoliation, extractions and mask — applied to the back.",
      },
      {
        name: "Hydrating Body Polish Treatment",
        price: "$200",
        description:
          "Layered polish, oil infusion and butter sealing — every inch of skin left silken and saturated.",
      },
    ],
  },
  {
    id: "nail",
    label: "Nail Services",
    number: "03",
    icon: Sparkles,
    description:
      "Hand and foot finishing performed with the same precision as your skincare. Quiet, clean, exquisite.",
    services: [
      {
        name: "Luxury Gel Manicure",
        price: "$75",
        description:
          "Soak-off gel manicure with cuticle care, hand massage and a finish that lasts.",
      },
      {
        name: "Dazzle Dry Manicure",
        price: "$85",
        description:
          "Polish system that wears like gel without the lamp — flawless, breathable, brilliant.",
      },
      {
        name: "Luxury Spa Pedicure",
        price: "$85",
        description:
          "Restorative soak, callus refinement, exfoliation, hot stone massage and your choice of finish.",
      },
      {
        name: "Dazzle Dry Pedicure",
        price: "$95",
        description:
          "Our spa pedicure paired with Dazzle Dry — long-wear color in less than ten minutes of cure.",
      },
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services & Pricing"
        title={
          <>
            The complete{" "}
            <span className="italic text-gold-shine">studio menu</span>.
          </>
        }
        description="Fourteen signature services across facial, body and nail. Every treatment is delivered in our private studio — no distractions, no upsell, only your skin and the time it deserves."
      />

      {/* Quick anchor nav */}
      <section className="py-8 border-b border-gold/15">
        <div className="container-luxe">
          <div className="flex flex-wrap items-center gap-3 md:gap-6">
            <span className="text-[10px] uppercase tracking-luxe text-cream-muted">
              Jump to
            </span>
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                href={`#${cat.id}`}
                className="group inline-flex items-center gap-3 px-4 py-2 border border-gold/20 text-[11px] uppercase tracking-luxe text-cream-muted hover:text-gold hover:border-gold/60 transition-all"
              >
                <span className="number-badge">{cat.number}</span>
                {cat.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {CATEGORIES.map((cat, ci) => (
        <section
          key={cat.id}
          id={cat.id}
          className={`relative py-24 md:py-32 scroll-mt-24 ${
            ci % 2 === 1 ? "bg-ink-800" : "bg-ink-900"
          }`}
        >
          <div className="container-luxe">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-16 md:mb-20">
              <div className="lg:col-span-5">
                <div className="flex items-center gap-4 mb-8">
                  <span className="font-display text-7xl text-gold-shimmer/40">
                    {cat.number}
                  </span>
                  <cat.icon
                    className="h-6 w-6 text-gold"
                    strokeWidth={1.25}
                  />
                </div>
                <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05]">
                  {cat.label.split(" ")[0]}{" "}
                  <span className="italic text-gold-shine">
                    {cat.label.split(" ").slice(1).join(" ")}
                  </span>
                </h2>
              </div>
              <div className="lg:col-span-7 lg:pt-4">
                <p className="text-cream-muted text-lg leading-relaxed font-light">
                  {cat.description}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-gold/15">
              {cat.services.map((service, i) => (
                <div
                  key={service.name}
                  className={`group relative bg-ink-900 p-8 md:p-10 transition-all duration-500 hover:bg-ink-800 ${
                    ci % 2 === 1
                      ? "bg-ink-800 hover:bg-ink-700"
                      : "bg-ink-900 hover:bg-ink-800"
                  }`}
                >
                  <div className="flex items-start justify-between gap-8">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-4">
                        <span className="number-badge">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="h-px w-6 bg-gold/40" />
                      </div>
                      <h3 className="font-display text-2xl md:text-3xl leading-tight">
                        {service.name}
                      </h3>
                      <p className="mt-4 text-cream-muted leading-relaxed font-light max-w-md">
                        {service.description}
                      </p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="font-display text-3xl md:text-4xl text-gold-shine whitespace-nowrap">
                        {service.price}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-16 flex flex-wrap items-center gap-4">
              <Link href={BOOKING_URL} className="gold-btn">
                <Sparkles className="h-3.5 w-3.5" strokeWidth={1.5} />
                Book {cat.label.split(" ")[0]}
              </Link>
              <Link href="/packages" className="ghost-btn">
                Bundle &amp; Save
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
