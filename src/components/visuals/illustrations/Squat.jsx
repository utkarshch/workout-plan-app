export default function Squat({ size = 110, accentColor = '#3B82F6' }) {
  return (
    <svg viewBox="0 0 120 90" width={size} aria-label="Squat illustration" fill="none">
      {/* Ground */}
      <line x1="20" y1="82" x2="100" y2="82" stroke="#374151" strokeWidth="1.5" strokeLinecap="round" />
      {/* Head */}
      <circle cx="60" cy="14" r="8" fill="none" stroke={accentColor} strokeWidth="2.5" />
      {/* Torso (leaning slightly forward in squat) */}
      <line x1="60" y1="22" x2="56" y2="50" stroke={accentColor} strokeWidth="3" strokeLinecap="round" />
      {/* Upper arms out */}
      <line x1="60" y1="28" x2="42" y2="36" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="60" y1="28" x2="78" y2="36" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      {/* Left thigh */}
      <line x1="54" y1="50" x2="38" y2="66" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      {/* Right thigh */}
      <line x1="58" y1="50" x2="72" y2="66" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      {/* Left shin */}
      <line x1="38" y1="66" x2="34" y2="82" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      {/* Right shin */}
      <line x1="72" y1="66" x2="76" y2="82" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      {/* Feet */}
      <line x1="28" y1="82" x2="40" y2="82" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="66" y1="82" x2="82" y2="82" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      {/* Depth arrow */}
      <path d="M90 40 L90 60" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" strokeDasharray="3 2" />
      <path d="M87 57 L90 60 L93 57" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.4" />
    </svg>
  )
}
