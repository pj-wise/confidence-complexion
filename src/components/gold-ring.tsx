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
      aria-hidden
    >
      {/* outer slow-spinning ring */}
      <div className="absolute inset-0 animate-ring-spin-slow">
        <div
          className="absolute inset-0 rounded-full border border-gold/35"
          style={{
            background:
              "conic-gradient(from 0deg, rgba(201,168,76,0.0) 0deg, rgba(240,217,138,0.45) 90deg, rgba(201,168,76,0.0) 180deg, rgba(240,217,138,0.35) 270deg, rgba(201,168,76,0.0) 360deg)",
            mask: "radial-gradient(closest-side, transparent 70%, black 71%, black 100%)",
            WebkitMask:
              "radial-gradient(closest-side, transparent 70%, black 71%, black 100%)",
          }}
        />
      </div>

      {/* middle pulsing ring */}
      <div className="absolute inset-[6%] rounded-full border border-gold/50 animate-ring-pulse" />

      {/* hairline inner ring */}
      <div className="absolute inset-[14%] rounded-full border border-gold/20" />

      {/* center lockup */}
      <div className="absolute inset-[20%] rounded-full border border-gold/40 flex items-center justify-center bg-ink/40 backdrop-blur-sm">
        <div className="text-center px-6">
          <div className="font-display italic text-cream-muted text-[10px] md:text-xs tracking-wider2">
            The
          </div>
          <div className="font-display uppercase tracking-luxe text-gold-shine text-xl md:text-3xl mt-1">
            Confidence
          </div>
          <div className="mx-auto my-2 h-px w-12 bg-gold/60" />
          <div className="font-display italic text-cream text-sm md:text-lg">
            Complexion
          </div>
          <div className="mt-3 text-[8px] md:text-[9px] uppercase tracking-luxe text-cream-muted">
            Est. Studio
          </div>
        </div>
      </div>

      {/* tiny gold dots at cardinal points */}
      {[0, 90, 180, 270].map((deg) => (
        <span
          key={deg}
          className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-shimmer shadow-[0_0_12px_rgba(240,217,138,0.7)]"
          style={{
            transform: `translate(-50%, -50%) rotate(${deg}deg) translateY(-50%)`,
          }}
        />
      ))}
    </div>
  );
}
