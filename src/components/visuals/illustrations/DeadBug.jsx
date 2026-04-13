export default function DeadBug({ size = 110, accentColor = '#3B82F6' }) {
  return (
    <svg viewBox="0 0 120 90" width={size} aria-label="Dead bug illustration" fill="none">
      {/* Floor */}
      <line x1="8" y1="78" x2="112" y2="78" stroke="#374151" strokeWidth="1.5" strokeLinecap="round" />
      {/* Body lying on back */}
      <line x1="30" y1="58" x2="80" y2="58" stroke={accentColor} strokeWidth="3" strokeLinecap="round" />
      {/* Head */}
      <circle cx="22" cy="58" r="8" fill="none" stroke={accentColor} strokeWidth="2.5" />
      {/* Right arm extended up */}
      <line x1="50" y1="56" x2="58" y2="38" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="58" cy="35" r="3" fill={accentColor} opacity="0.5" />
      {/* Left arm extended back */}
      <line x1="40" y1="56" x2="24" y2="40" stroke={accentColor} strokeWidth="2" strokeLinecap="round" opacity="0.4" />
      <circle cx="22" cy="38" r="3" fill={accentColor} opacity="0.3" />
      {/* Right leg (bent at 90°, up) */}
      <line x1="72" y1="58" x2="80" y2="44" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="80" y1="44" x2="94" y2="44" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      {/* Left leg (extending out, lowering) */}
      <line x1="68" y1="58" x2="88" y2="72" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
      <circle cx="91" cy="74" r="3" fill={accentColor} opacity="0.4" />
      {/* Spine pressed to floor indicator */}
      <line x1="30" y1="60" x2="80" y2="60" stroke="white" strokeWidth="1" strokeDasharray="2 2" opacity="0.25" />
      <text x="55" y="72" fontSize="6.5" fill="white" opacity="0.35" textAnchor="middle">back flat</text>
    </svg>
  )
}
