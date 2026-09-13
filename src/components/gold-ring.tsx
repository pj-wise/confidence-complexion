import Image from "next/image";
import logoMark from "@/assets/logo-mark.png";
import { cn } from "@/lib/utils";

type Props = {
  className?: string;
};

export default function GoldRing({ className }: Props) {
  return (
    <div
      className={cn(
        "relative aspect-square w-full max-w-[560px] mx-auto",
        className
      )}
    >
      {/* outer slow-spinning ring */}
      <div className="absolute inset-0 animate-ring-spin-slow" aria-hidden>
        <div
          className="absolute inset-0 rounded-full border border-gold/35"
          style={{
            background:
              "conic-gradient(from 0deg, rgba(201,168,76,0.0) 0deg, rgba(240,217,138,0.75) 90deg, rgba(201,168,76,0.0) 180deg, rgba(240,217,138,0.6) 270deg, rgba(201,168,76,0.0) 360deg)",
            mask: "radial-gradient(closest-side, transparent 93%, black 94%, black 100%)",
            WebkitMask:
              "radial-gradient(closest-side, transparent 93%, black 94%, black 100%)",
          }}
        />
      </div>

      {/* inner pulsing ring, hugging the edge of the conic band */}
      <div
        className="absolute inset-[3%] rounded-full border border-gold/50 animate-ring-pulse"
        aria-hidden
      />

      {/* soft glow pooled behind the mark */}
      <div
        className="absolute inset-[5%] rounded-full bg-[radial-gradient(closest-side,rgba(201,168,76,0.14),transparent)]"
        aria-hidden
      />

      {/* the logo itself */}
      <div className="absolute inset-[5%] flex items-center justify-center">
        <Image
          src={logoMark}
          alt="The Confidence Complexion"
          priority
          sizes="(max-width: 1024px) 90vw, 540px"
          className="h-full w-full object-contain drop-shadow-[0_0_40px_rgba(201,168,76,0.25)]"
          // the drawn roundel is ~10% wider than tall and sits ~2% low in the
          // artwork; stretch and lift it so it's concentric with the rings
          style={{ transform: "translateY(-2.4%) scaleY(1.1)" }}
        />
      </div>

      {/* tiny gold dots at cardinal points */}
      {[0, 90, 180, 270].map((deg) => (
        <span
          key={deg}
          aria-hidden
          className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-shimmer shadow-[0_0_12px_rgba(240,217,138,0.7)]"
          style={{
            transform: `translate(-50%, -50%) rotate(${deg}deg) translateY(-50%)`,
          }}
        />
      ))}
    </div>
  );
}
