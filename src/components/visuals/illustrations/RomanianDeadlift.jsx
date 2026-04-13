export default function RomanianDeadlift({ size = 110, accentColor = '#3B82F6' }) {
  return (
    <svg viewBox="0 0 120 90" width={size} aria-label="Romanian Deadlift illustration" fill="none">
      {/* Ground */}
      <line x1="15" y1="82" x2="105" y2="82" stroke="#374151" strokeWidth="1.5" strokeLinecap="round" />
      {/* Head */}
      <circle cx="90" cy="20" r="7" fill="none" stroke={accentColor} strokeWidth="2.5" />
      {/* Torso (hinged at hip ~45°) */}
      <line x1="83" y1="26" x2="50" y2="50" stroke={accentColor} strokeWidth="3" strokeLinecap="round" />
      {/* Hip joint */}
      <circle cx="50" cy="50" r="3" fill={accentColor} opacity="0.6" />
      {/* Arms hanging */}
      <line x1="75" y1="38" x2="62" y2="62" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="80" y1="36" x2="68" y2="60" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      {/* Dumbbell */}
      <rect x="56" y="60" width="18" height="5" rx="2.5" fill={accentColor} opacity="0.5" />
      <rect x="54" y="59" width="5" height="7" rx="1.5" fill={accentColor} opacity="0.8" />
      <rect x="67" y="59" width="5" height="7" rx="1.5" fill={accentColor} opacity="0.8" />
      {/* Legs (mostly straight) */}
      <line x1="50" y1="50" x2="46" y2="82" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="50" y1="50" x2="56" y2="82" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      {/* Feet */}
      <line x1="36" y1="82" x2="52" y2="82" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="50" y1="82" x2="66" y2="82" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      {/* Hamstring tension arc */}
      <path d="M50 50 Q44 66 46 82" stroke="white" strokeWidth="1.5" strokeDasharray="3 2" opacity="0.35" fill="none" />
    </svg>
  )
}
