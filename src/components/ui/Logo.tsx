import Image from "next/image";
import LogoCoinLazy from "@/components/three/LogoCoinLazy";

// Qual logo o site usa: "v1" (original) ou "v2" (nova, do Bruno). Troque só aqui;
// header, hero girando, rodapé e favicon seguem esta chave.
export const LOGO_VERSAO: "v1" | "v2" = "v2";

const LOGO = {
  // v1 é quadrada com fundo, então é ampliada um pouco para preencher o círculo;
  // v2 já vem recortada em círculo com fundo transparente, então entra inteira.
  v1: { src: "/logo-1one-hd.png", icon: "/logo-1one.png", fit: "scale-[1.04] object-cover", hero: "scale-[1.03] object-cover" },
  v2: { src: "/logo-1one-v2.png", icon: "/logo-1one-v2-icon.png", fit: "object-cover", hero: "object-cover" },
}[LOGO_VERSAO];
export const LOGO_ICON = LOGO.icon;

export function LogoMark({ size = 36 }: { size?: number }) {
  return (
    <span
      className="relative inline-block shrink-0 overflow-hidden rounded-full ring-1 ring-white/20"
      style={{ width: size, height: size }}
    >
      <Image src={LOGO.src} alt="1ONE Premium" fill loading="eager" sizes={`${size * 2}px`} quality={90} className={LOGO.fit} />
    </span>
  );
}

export function Wordmark() {
  return (
    <span className="font-display text-[17px] font-bold tracking-tight">
      1ONE <span className="font-medium text-brand-2">Premium</span>
    </span>
  );
}

// Marca única do header (opção A): selo + nome + linha de apoio num bloco só.
export function LogoLockup() {
  return (
    <span className="flex items-center gap-2.5 rounded-2xl border border-white/[0.08] bg-[#0d0d0d]/80 py-1.5 pr-4 pl-1.5 backdrop-blur sm:gap-3 sm:pr-5">
      <span className="relative size-9 shrink-0 overflow-hidden rounded-full shadow-[0_0_0_1.5px_rgb(255_255_255/.35),0_0_14px_-4px_rgb(255_255_255/.35)] sm:size-10">
        <Image src={LOGO.src} alt="" fill priority sizes="80px" quality={90} className={LOGO.fit} />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[17px] font-bold tracking-[-0.03em] text-white sm:text-[19px]">
          1ONE <span className="font-medium text-brand-2">Premium</span>
        </span>
        <span className="mt-1 font-display text-[7.5px] font-medium tracking-[0.5em] text-mute uppercase sm:text-[8px]">
          pureza comprovada
        </span>
      </span>
    </span>
  );
}

// Logo girando como uma moeda 3D (disco com espessura e borda de cromo), com órbitas e halo.
export function SpinningLogo() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[460px] [perspective:1200px]">
      {/* degradê reforçado atrás da logo (pedido do cliente) */}
      <div className="absolute inset-[-30%] rounded-full bg-[radial-gradient(circle,rgba(7,86,242,.38)_0%,rgba(7,86,242,.10)_40%,transparent_68%)] blur-[30px]" />
      <div className="absolute inset-[-10%] rounded-full bg-[conic-gradient(from_200deg,rgba(7,86,242,.40),rgba(255,255,255,.12),rgba(7,86,242,.25),rgba(7,86,242,.40))] opacity-60 blur-[70px]" />
      <div className="orbit absolute inset-[-6%] rounded-full border border-dashed border-white/12" />
      <div className="orbit-reverse absolute inset-[-14%] rounded-full border border-white/5">
        <span className="absolute left-1/2 top-0 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-2 shadow-[0_0_12px_2px_rgb(7,86,242,.6)]" />
        <span className="absolute bottom-[14%] right-[3%] size-2 rounded-full bg-silver/70" />
      </div>
      {/* sombra suave embaixo da moeda */}
      <div className="absolute inset-x-[22%] bottom-[2%] h-[7%] rounded-[50%] bg-black/60 blur-xl" />
      <LogoCoinLazy src={LOGO.src} alt="1ONE Premium" />
    </div>
  );
}
