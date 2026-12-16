import { POWDER_COLORS, type Powder } from "@/lib/products";

// Frasco 1ONE ilustrado: vidro transparente, tampa preta, rótulo branco da marca
// e o pó liofilizado no fundo, na cor do produto (pedido do cliente).

export default function Vial({
  name,
  dose,
  powder,
  className = "",
}: {
  name: string;
  dose: string;
  powder: Powder;
  className?: string;
}) {
  const id = `${name}-${dose}`.replace(/\W/g, "");
  const cake = POWDER_COLORS[powder];
  const liquid = powder === "liquido";
  const long = name.length > 14;

  return (
    <svg viewBox="0 0 120 220" className={className} role="img" aria-label={`Frasco ${name} ${dose}`}>
      <defs>
        <linearGradient id={`glass-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.32" />
          <stop offset="0.18" stopColor="#ffffff" stopOpacity="0.08" />
          <stop offset="0.75" stopColor="#ffffff" stopOpacity="0.03" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.22" />
        </linearGradient>
        <linearGradient id={`cap-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#050505" />
          <stop offset="0.3" stopColor="#3a3a3c" />
          <stop offset="0.55" stopColor="#111112" />
          <stop offset="1" stopColor="#000000" />
        </linearGradient>
        <linearGradient id={`crimp-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#1a1a1b" />
          <stop offset="0.35" stopColor="#4a4a4d" />
          <stop offset="1" stopColor="#0d0d0e" />
        </linearGradient>
        <linearGradient id={`cake-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={cake} stopOpacity="1" />
          <stop offset="1" stopColor={cake} stopOpacity="0.82" />
        </linearGradient>
        <linearGradient id={`label-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#d9dadc" />
          <stop offset="0.25" stopColor="#ffffff" />
          <stop offset="0.8" stopColor="#f3f3f4" />
          <stop offset="1" stopColor="#c9cacd" />
        </linearGradient>
      </defs>

      {/* sombra */}
      <ellipse cx="60" cy="213" rx="36" ry="4.5" fill="#000" opacity="0.55" />

      {/* tampa preta (flip-off) + lacre */}
      <rect x="35" y="10" width="50" height="22" rx="4" fill={`url(#cap-${id})`} />
      <rect x="35" y="10" width="50" height="3" rx="1.5" fill="#ffffff" opacity="0.08" />
      <rect x="33" y="30" width="54" height="14" rx="2" fill={`url(#crimp-${id})`} />
      <rect x="44" y="44" width="32" height="6" fill="#d8dbe0" opacity="0.18" />

      {/* corpo de vidro */}
      <path d="M28 60 Q28 50 40 50 H80 Q92 50 92 60 V198 Q92 208 82 208 H38 Q28 208 28 198 Z" fill="#e9edf2" opacity="0.06" />

      {/* conteúdo: pó liofilizado (bolo) ou líquido */}
      {liquid ? (
        <path d="M30 150 H90 V198 Q90 206 82 206 H38 Q30 206 30 198 Z" fill="#dfe8f2" opacity="0.18" />
      ) : (
        <>
          <path d="M30 176 Q60 170 90 176 V198 Q90 206 82 206 H38 Q30 206 30 198 Z" fill={`url(#cake-${id})`} />
          <path d="M30 176 Q60 170 90 176" fill="none" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="1" />
        </>
      )}

      {/* rótulo branco 1ONE */}
      <rect x="28" y="92" width="64" height="70" fill={`url(#label-${id})`} />
      <rect x="28" y="92" width="64" height="2.5" fill="#0b0b0c" />
      <rect x="28" y="159.5" width="64" height="2.5" fill="#0b0b0c" />
      <text x="60" y="113" textAnchor="middle" fontFamily="var(--font-space)" fontWeight="700" fontSize="14" fill="#0b0b0c" letterSpacing="-0.4">
        1ONE
      </text>
      <text x="60" y="122" textAnchor="middle" fontFamily="var(--font-space)" fontSize="5" letterSpacing="2.2" fill="#6b6e75">
        PREMIUM
      </text>
      <rect x="44" y="127" width="32" height="0.6" fill="#0b0b0c" opacity="0.35" />
      <text x="60" y="139" textAnchor="middle" fontFamily="var(--font-inter)" fontWeight="700" fontSize={long ? 4.6 : 6.4} fill="#0b0b0c">
        {name.length > 22 ? `${name.slice(0, 21)}…` : name}
      </text>
      <text x="60" y="150" textAnchor="middle" fontFamily="var(--font-inter)" fontSize="5.4" fill="#4b4e55">
        {dose}
      </text>

      {/* reflexos do vidro */}
      <path
        d="M28 60 Q28 50 40 50 H80 Q92 50 92 60 V198 Q92 208 82 208 H38 Q28 208 28 198 Z"
        fill={`url(#glass-${id})`}
        stroke="#ffffff"
        strokeOpacity="0.28"
      />
      <rect x="33" y="60" width="3.5" height="140" rx="1.75" fill="#fff" opacity="0.28" />
      <rect x="84" y="64" width="1.6" height="130" rx="0.8" fill="#fff" opacity="0.14" />
    </svg>
  );
}
