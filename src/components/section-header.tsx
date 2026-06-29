import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
};

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: Props) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            "eyebrow mb-6",
            align === "center" && "justify-center [&::before]:hidden"
          )}
        >
          {align === "center" && (
            <span className="block h-px w-8 bg-gold" />
          )}
          {eyebrow}
          {align === "center" && (
            <span className="block h-px w-8 bg-gold" />
          )}
        </div>
      )}
      <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05]">
        {title}
      </h2>
      {description && (
        <p className="mt-6 text-cream-muted leading-relaxed md:text-lg max-w-xl font-light">
          {description}
        </p>
      )}
    </div>
  );
}
