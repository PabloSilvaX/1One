// Frasco ilustrado usado no lugar da foto até o cliente enviar as imagens.

export default function Vial({ color, label, className = "" }: { color: string; label: string; className?: string }) {
  const id = label.replace(/\W/g, "");
  return (
    <svg viewBox="0 0 120 220" className={className} role="img" aria-label={`Frasco ${label}`}>
      <defs>
        <linearGradient id={`glass-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.28" />
          <stop offset="0.25" stopColor="#ffffff" stopOpacity="0.06" />
          <stop offset="0.8" stopColor="#ffffff" stopOpacity="0.02" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.22" />
        </linearGradient>
        <linearGradient id={`liquid-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity="0.95" />
          <stop offset="1" stopColor="#0b1d55" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id={`cap-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#7c8bb3" />
          <stop offset="0.35" stopColor="#f2f5ff" />
          <stop offset="0.6" stopColor="#aab6d8" />
          <stop offset="1" stopColor="#56638a" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="212" rx="40" ry="6" fill={color} opacity="0.35" />
      <rect x="34" y="8" width="52" height="30" rx="5" fill={`url(#cap-${id})`} />
      <rect x="40" y="36" width="40" height="12" fill="#9aa7cc" opacity="0.6" />
      <path d="M26 56 Q26 46 38 46 H82 Q94 46 94 56 V198 Q94 210 82 210 H38 Q26 210 26 198 Z" fill={`url(#liquid-${id})`} opacity="0.25" />
      <path d="M28 112 H92 V198 Q92 208 82 208 H38 Q28 208 28 198 Z" fill={`url(#liquid-${id})`} />
      <rect x="28" y="120" width="64" height="58" fill="#05070D" opacity="0.82" />
      <text x="60" y="142" textAnchor="middle" fontFamily="var(--font-space)" fontWeight="700" fontSize="13" fill="#fff">
        1ONE
      </text>
      <text x="60" y="156" textAnchor="middle" fontFamily="var(--font-space)" fontSize="6.5" letterSpacing="1.5" fill={color}>
        PREMIUM
      </text>
      <rect x="40" y="163" width="40" height="1" fill={color} opacity="0.7" />
      <text x="60" y="173" textAnchor="middle" fontFamily="var(--font-inter)" fontSize="5.5" fill="#cfd8ff">
        {label}
      </text>
      <path d="M26 56 Q26 46 38 46 H82 Q94 46 94 56 V198 Q94 210 82 210 H38 Q26 210 26 198 Z" fill={`url(#glass-${id})`} stroke="#ffffff" strokeOpacity="0.25" />
      <rect x="33" y="58" width="5" height="140" rx="2.5" fill="#fff" opacity="0.25" />
    </svg>
  );
}
