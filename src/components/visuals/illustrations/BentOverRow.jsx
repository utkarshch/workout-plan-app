export default function BentOverRow({ size = 110, accentColor = '#3B82F6' }) {
  return (
    <svg viewBox="0 0 120 90" width={size} aria-label="Bent-over row illustration" fill="none">
      {/* Ground */}
      <line x1="15" y1="82" x2="105" y2="82" stroke="#374151" strokeWidth="1.5" strokeLinecap="round" />
      {/* Head */}
      <circle cx="88" cy="22" r="7" fill="none" stroke={accentColor} strokeWidth="2.5" />
      {/* Torso hinged */}
      <line x1="82" y1="28" x2="48" y2="48" stroke={accentColor} strokeWidth="3" strokeLinecap="round" />
      {/* Hip */}
      <circle cx="48" cy="48" r="3" fill={accentColor} opacity="0.6" />
      {/* Arm rowing (elbow back, close to torso) */}
      <line x1="70" y1="40" x2="74" y2="55" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="74" y1="55" x2="68" y2="62" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      {/* Dumbbell */}
      <rect x="60" y="60" width="14" height="5" rx="2.5" fill={accentColor} opacity="0.5" />
      <rect x="58" y="59" width="4" height="7" rx="1.5" fill={accentColor} opacity="0.8" />
      <rect x="72" y="59" width="4" height="7" rx="1.5" fill={accentColor} opacity="0.8" />
      {/* Other arm (supporting) */}
      <line x1="60" y1="36" x2="40" y2="56" stroke={accentColor} strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      {/* Legs */}
      <line x1="48" y1="48" x2="44" y2="82" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="48" y1="48" x2="54" y2="82" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      {/* Feet */}
      <line x1="34" y1="82" x2="50" y2="82" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="48" y1="82" x2="64" y2="82" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      {/* Elbow arrow */}
      <path d="M74 55 L80 48" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.45" />
      <path d="M77 48 L80 48 L80 51" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.45" />
    </svg>
  )
}
