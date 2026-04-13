export default function FloorPress({ size = 110, accentColor = '#3B82F6' }) {
  return (
    <svg viewBox="0 0 130 85" width={size} aria-label="DB floor press illustration" fill="none">
      {/* Floor */}
      <line x1="8" y1="72" x2="122" y2="72" stroke="#374151" strokeWidth="1.5" strokeLinecap="round" />
      {/* Head (on floor) */}
      <circle cx="20" cy="64" r="7" fill="none" stroke={accentColor} strokeWidth="2.5" />
      {/* Body on floor */}
      <line x1="26" y1="64" x2="88" y2="64" stroke={accentColor} strokeWidth="3" strokeLinecap="round" />
      {/* Knees bent (legs on floor) */}
      <line x1="76" y1="64" x2="84" y2="50" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="84" y1="50" x2="96" y2="62" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="82" y1="64" x2="90" y2="50" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
      {/* Feet flat */}
      <line x1="90" y1="72" x2="106" y2="72" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      {/* Arms pressing up (angled, not flared) */}
      <line x1="48" y1="62" x2="36" y2="46" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="60" y1="62" x2="72" y2="46" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      {/* Dumbbells at top */}
      <rect x="26" y="40" width="14" height="5" rx="2" fill={accentColor} opacity="0.6" />
      <rect x="24" y="39" width="4" height="7" rx="1.5" fill={accentColor} opacity="0.8" />
      <rect x="36" y="39" width="4" height="7" rx="1.5" fill={accentColor} opacity="0.8" />
      <rect x="64" y="40" width="14" height="5" rx="2" fill={accentColor} opacity="0.6" />
      <rect x="62" y="39" width="4" height="7" rx="1.5" fill={accentColor} opacity="0.8" />
      <rect x="74" y="39" width="4" height="7" rx="1.5" fill={accentColor} opacity="0.8" />
      {/* Floor = ROM limiter label */}
      <line x1="32" y1="72" x2="32" y2="64" stroke="white" strokeWidth="1" strokeDasharray="2 2" opacity="0.25" />
      <text x="65" y="82" fontSize="6.5" fill="white" opacity="0.3" textAnchor="middle">floor limits range — protects shoulder</text>
    </svg>
  )
}
