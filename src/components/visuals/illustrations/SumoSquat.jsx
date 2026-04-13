export default function SumoSquat({ size = 110, accentColor = '#3B82F6' }) {
  return (
    <svg viewBox="0 0 130 100" width={size} aria-label="Sumo squat illustration" fill="none">
      {/* Ground */}
      <line x1="10" y1="88" x2="120" y2="88" stroke="#374151" strokeWidth="1.5" strokeLinecap="round" />
      {/* Head */}
      <circle cx="65" cy="14" r="8" fill="none" stroke={accentColor} strokeWidth="2.5" />
      {/* Torso (slight forward lean) */}
      <line x1="65" y1="22" x2="62" y2="52" stroke={accentColor} strokeWidth="3" strokeLinecap="round" />
      {/* Arms hanging down (holding dumbbell) */}
      <line x1="62" y1="36" x2="62" y2="64" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      {/* Dumbbell between legs */}
      <rect x="55" y="62" width="18" height="6" rx="3" fill={accentColor} opacity="0.5" />
      <rect x="53" y="61" width="5" height="8" rx="2" fill={accentColor} opacity="0.8" />
      <rect x="70" y="61" width="5" height="8" rx="2" fill={accentColor} opacity="0.8" />
      {/* Left thigh (wide stance) */}
      <line x1="58" y1="52" x2="34" y2="68" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      {/* Right thigh (wide stance) */}
      <line x1="66" y1="52" x2="90" y2="68" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      {/* Left shin */}
      <line x1="34" y1="68" x2="30" y2="88" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      {/* Right shin */}
      <line x1="90" y1="68" x2="94" y2="88" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      {/* Left foot (angled out) */}
      <line x1="18" y1="88" x2="36" y2="88" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      {/* Right foot (angled out) */}
      <line x1="88" y1="88" x2="106" y2="88" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      {/* Toe angle indicators */}
      <path d="M22 88 L18 82" stroke="white" strokeWidth="1" opacity="0.3" strokeLinecap="round" />
      <path d="M102 88 L106 82" stroke="white" strokeWidth="1" opacity="0.3" strokeLinecap="round" />
      <text x="65" y="98" fontSize="6.5" fill="white" opacity="0.35" textAnchor="middle">wide stance, toes out</text>
    </svg>
  )
}
