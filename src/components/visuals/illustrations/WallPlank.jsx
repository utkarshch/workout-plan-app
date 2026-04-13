export default function WallPlank({ size = 110, accentColor = '#3B82F6' }) {
  return (
    <svg viewBox="0 0 120 100" width={size} aria-label="Wall plank illustration" fill="none">
      {/* Wall */}
      <line x1="12" y1="8" x2="12" y2="96" stroke="#374151" strokeWidth="3" strokeLinecap="round" />
      {/* Floor */}
      <line x1="8" y1="92" x2="112" y2="92" stroke="#374151" strokeWidth="1.5" strokeLinecap="round" />
      {/* Head */}
      <circle cx="22" cy="28" r="8" fill="none" stroke={accentColor} strokeWidth="2.5" />
      {/* Body (diagonal plank, hands on wall) */}
      <line x1="26" y1="34" x2="72" y2="72" stroke={accentColor} strokeWidth="3" strokeLinecap="round" />
      {/* Arms to wall */}
      <line x1="26" y1="40" x2="12" y2="36" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="26" y1="44" x2="12" y2="48" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      {/* Hands on wall */}
      <circle cx="12" cy="36" r="3" fill={accentColor} opacity="0.6" />
      <circle cx="12" cy="48" r="3" fill={accentColor} opacity="0.6" />
      {/* Feet */}
      <line x1="68" y1="74" x2="84" y2="92" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="72" y1="70" x2="88" y2="88" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      {/* Foot shapes */}
      <line x1="80" y1="92" x2="94" y2="92" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="84" y1="88" x2="98" y2="88" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      {/* Press direction arrow */}
      <path d="M14 40 L22 40" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
      <path d="M19 37 L22 40 L19 43" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.4" />
      {/* Straight body line */}
      <line x1="26" y1="34" x2="72" y2="72" stroke="white" strokeWidth="0.8" strokeDasharray="3 3" opacity="0.2" />
    </svg>
  )
}
