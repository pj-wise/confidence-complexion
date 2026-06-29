import Link from "next/link";
import { cn } from "@/lib/utils";

type LogoProps = {
  size?: "sm" | "md" | "lg";
  className?: string;
};

export default function Logo({ size = "sm", className }: LogoProps) {
  const sizes = {
    sm: {
      the: "text-[9px]",
      brand: "text-[15px]",
      complex: "text-[10px]",
      gap: "gap-[2px]",
    },
    md: {
      the: "text-[11px]",
      brand: "text-[20px]",
      complex: "text-[12px]",
      gap: "gap-[3px]",
    },
    lg: {
      the: "text-[13px]",
      brand: "text-[26px]",
      complex: "text-[14px]",
      gap: "gap-[4px]",
    },
  } as const;
  const s = sizes[size];

  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex flex-col items-center leading-none select-none",
        s.gap,
        className
      )}
      aria-label="The Confidence Complexion"
    >
      <span
        className={cn(
          "font-display italic text-cream-muted tracking-wider2",
          s.the
        )}
      >
        The
      </span>
      <span
        className={cn(
          "font-display uppercase tracking-luxe text-gold-shine",
          s.brand
        )}
      >
        Confidence
      </span>
      <span
        className={cn(
          "font-display italic text-cream tracking-wider2",
          s.complex
        )}
      >
        Complexion
      </span>
    </Link>
  );
}
