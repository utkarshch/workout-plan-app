export default function GluteBridge({ size = 110, accentColor = '#3B82F6' }) {
  return (
    <svg viewBox="0 0 120 90" width={size} aria-label="Glute bridge illustration" fill="none">
      {/* Floor */}
      <line x1="8" y1="75" x2="112" y2="75" stroke="#374151" strokeWidth="1.5" strokeLinecap="round" />
      {/* Head (on floor) */}
      <circle cx="18" cy="68" r="7" fill="none" stroke={accentColor} strokeWidth="2.5" />
      {/* Upper back on floor */}
      <line x1="25" y1="68" x2="50" y2="68" stroke={accentColor} strokeWidth="3" strokeLinecap="round" />
      {/* Torso angled up (bridged) */}
      <line x1="50" y1="68" x2="70" y2="44" stroke={accentColor} strokeWidth="3" strokeLinecap="round" />
      {/* Hip (peak of bridge) */}
      <circle cx="70" cy="44" r="4" fill={accentColor} opacity="0.7" />
      {/* Upper legs down to knees */}
      <line x1="70" y1="44" x2="82" y2="70" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      {/* Lower legs to floor (nearly vertical) */}
      <line x1="82" y1="70" x2="84" y2="75" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      {/* Foot */}
      <line x1="78" y1="75" x2="92" y2="75" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      {/* Arm on floor */}
      <line x1="38" y1="70" x2="38" y2="75" stroke={accentColor} strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      {/* Upward arrow at hip */}
      <path d="M76 40 L84 32" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
      <path d="M81 32 L84 32 L84 35" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.5" />
      {/* Squeeze indicator */}
      <text x="72" y="38" fontSize="7" fill={accentColor} opacity="0.6" textAnchor="middle">squeeze</text>
    </svg>
  )
}
