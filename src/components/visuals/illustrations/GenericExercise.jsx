export default function GenericExercise({ size = 110, accentColor = '#3B82F6' }) {
  return (
    <svg viewBox="0 0 120 90" width={size} aria-label="Exercise illustration" fill="none">
      {/* Ground */}
      <line x1="20" y1="78" x2="100" y2="78" stroke="#374151" strokeWidth="1.5" strokeLinecap="round" />
      {/* Head */}
      <circle cx="60" cy="16" r="9" fill="none" stroke={accentColor} strokeWidth="2.5" />
      {/* Torso */}
      <line x1="60" y1="25" x2="60" y2="52" stroke={accentColor} strokeWidth="3" strokeLinecap="round" />
      {/* Arms */}
      <line x1="60" y1="32" x2="42" y2="44" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="60" y1="32" x2="78" y2="44" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      {/* Legs */}
      <line x1="58" y1="52" x2="48" y2="70" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="62" y1="52" x2="72" y2="70" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      {/* Feet */}
      <line x1="40" y1="78" x2="54" y2="78" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="66" y1="78" x2="80" y2="78" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}
