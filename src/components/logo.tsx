import Image from "next/image";
import Link from "next/link";
import logoLockup from "@/assets/logo-lockup.png";
import logoMark from "@/assets/logo-mark.png";
import { cn } from "@/lib/utils";

type LogoProps = {
  /** `mark` is the roundel on its own; `lockup` adds the tagline beneath it. */
  variant?: "mark" | "lockup";
  size?: "sm" | "md" | "lg";
  className?: string;
};

const MARK_SIZES = {
  sm: "h-12 md:h-14",
  md: "h-16 md:h-20",
  lg: "h-24 md:h-32",
} as const;

const LOCKUP_SIZES = {
  sm: "w-36",
  md: "w-48 md:w-56",
  lg: "w-64 md:w-72",
} as const;

export default function Logo({
  variant = "mark",
  size = "sm",
  className,
}: LogoProps) {
  const lockup = variant === "lockup";
  const src = lockup ? logoLockup : logoMark;

  return (
    <Link
      href="/"
      className={cn(
        "inline-flex select-none transition-opacity duration-300 hover:opacity-85",
        className
      )}
      aria-label="The Confidence Complexion"
    >
      <Image
        src={src}
        alt="The Confidence Complexion"
        priority
        sizes="(max-width: 768px) 60vw, 320px"
        className={cn(
          "w-auto object-contain",
          lockup ? LOCKUP_SIZES[size] : MARK_SIZES[size],
          lockup && "h-auto"
        )}
      />
    </Link>
  );
}
