// The ABtaker logo: a gradient indigo→navy circular seal with a white "A"
// peak and a mint "B" badge, plus the "ABtaker" wordmark (AB indigo, taker
// navy). Pure SVG/CSS so it stays crisp at any size and themes cleanly.

export function AbtakerSeal({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" role="img" aria-label="ABtaker">
      <defs>
        <linearGradient id="abtaker-seal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5B47F5" />
          <stop offset="55%" stopColor="#2A1E9E" />
          <stop offset="100%" stopColor="#010126" />
        </linearGradient>
      </defs>
      <circle cx="20" cy="20" r="20" fill="url(#abtaker-seal)" />
      {/* white "A" peak */}
      <path d="M20 9 L28 30 H24.2 L20 18.5 L15.8 30 H12 Z" fill="#FFFFFF" />
      {/* mint "B" badge */}
      <circle cx="29" cy="29" r="7.5" fill="#5FE3B8" />
      <text x="29" y="29" fontSize="9" fontWeight="800" fill="#010126" textAnchor="middle" dominantBaseline="central" fontFamily="IBM Plex Sans, sans-serif">
        B
      </text>
    </svg>
  );
}

export function AbtakerWordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-sans text-[19px] font-bold tracking-tight ${className}`}>
      <span className="text-rust">AB</span>
      <span className="text-ink">taker</span>
    </span>
  );
}

export function AbtakerLogo() {
  return (
    <span className="flex items-center gap-2.5">
      <AbtakerSeal />
      <AbtakerWordmark />
    </span>
  );
}
