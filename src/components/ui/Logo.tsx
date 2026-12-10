import Image from "next/image";

export function LogoMark({ size = 36 }: { size?: number }) {
  return (
    <span
      className="relative inline-block shrink-0 overflow-hidden rounded-full ring-1 ring-white/20"
      style={{ width: size, height: size }}
    >
      <Image src="/logo-1one.png" alt="1ONE Premium" fill sizes={`${size}px`} className="scale-[1.08] object-cover" />
    </span>
  );
}

export function Wordmark() {
  return (
    <span className="font-display text-[17px] font-bold tracking-tight">
      1ONE <span className="text-brand-2">Premium</span>
    </span>
  );
}

// Logo girando como uma moeda, com órbitas e halo.
export function SpinningLogo() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[460px] [perspective:1200px]">
      <div className="absolute inset-[-8%] rounded-full bg-brand/30 blur-[80px]" />
      <div className="orbit absolute inset-[-6%] rounded-full border border-dashed border-brand-2/30" />
      <div className="orbit-reverse absolute inset-[-14%] rounded-full border border-white/5">
        <span className="absolute left-1/2 top-0 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan shadow-[0_0_18px_4px_rgb(34,211,238,.7)]" />
        <span className="absolute bottom-[14%] right-[3%] size-2 rounded-full bg-brand-2 shadow-[0_0_14px_3px_rgb(91,140,255,.8)]" />
      </div>
      <div className="coin relative size-full">
        {[0, 180].map((deg) => (
          <div
            key={deg}
            className="coin-face absolute inset-0 overflow-hidden rounded-full shadow-[0_40px_120px_-30px_rgb(47,107,255,.9)] ring-2 ring-white/40"
            style={{ transform: `rotateY(${deg}deg)` }}
          >
            <Image src="/logo-1one.png" alt={deg ? "" : "1ONE Premium"} fill priority sizes="460px" className="scale-[1.06] object-cover" />
            <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,.35),transparent_45%)]" />
          </div>
        ))}
      </div>
    </div>
  );
}
