import { cn } from "@/lib/utils";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
};

export default function PageHeader({
  eyebrow,
  title,
  description,
  className,
}: Props) {
  return (
    <section
      className={cn(
        "relative pt-20 md:pt-28 pb-16 md:pb-24 overflow-hidden",
        className
      )}
    >
      <div className="absolute inset-0 grid-lines opacity-30 pointer-events-none" />
      <div className="container-luxe relative">
        <div className="eyebrow mb-8">{eyebrow}</div>
        <h1 className="font-display text-5xl md:text-7xl lg:text-[88px] leading-[0.95] tracking-tight max-w-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-8 md:mt-10 text-cream-muted text-lg max-w-2xl leading-relaxed font-light">
            {description}
          </p>
        )}
      </div>
      <div className="hairline mt-16 md:mt-24" />
    </section>
  );
}
