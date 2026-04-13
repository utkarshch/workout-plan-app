export default function Superman({ size = 110, accentColor = '#3B82F6' }) {
  return (
    <svg viewBox="0 0 130 80" width={size} aria-label="Superman hold illustration" fill="none">
      {/* Floor */}
      <line x1="8" y1="60" x2="122" y2="60" stroke="#374151" strokeWidth="1.5" strokeLinecap="round" />
      {/* Body lying face down, lifted */}
      <line x1="40" y1="50" x2="90" y2="50" stroke={accentColor} strokeWidth="3" strokeLinecap="round" />
      {/* Head lifted */}
      <circle cx="100" cy="46" r="7" fill="none" stroke={accentColor} strokeWidth="2.5" />
      {/* Arms extended forward */}
      <line x1="40" y1="50" x2="18" y2="44" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="40" y1="48" x2="16" y2="46" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      {/* Legs extended back (lifted) */}
      <line x1="88" y1="50" x2="108" y2="48" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="90" y1="52" x2="110" y2="54" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      {/* Feet */}
      <line x1="106" y1="46" x2="114" y2="50" stroke={accentColor} strokeWidth="2" strokeLinecap="round" />
      <line x1="108" y1="54" x2="116" y2="52" stroke={accentColor} strokeWidth="2" strokeLinecap="round" />
      {/* "squeezed" glute indicator */}
      <circle cx="88" cy="51" r="4" fill={accentColor} opacity="0.25" />
      {/* Arrows for lift */}
      <path d="M18 44 L16 36" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.45" />
      <path d="M13 38 L16 36 L19 39" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.45" />
      <path d="M108 48 L110 40" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.45" />
      <path d="M107 42 L110 40 L113 43" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.45" />
      <text x="65" y="72" fontSize="6.5" fill="white" opacity="0.35" textAnchor="middle">squeeze upper back + glutes</text>
    </svg>
  )
}
