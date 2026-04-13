export default function InclinePushUp({ size = 110, accentColor = '#3B82F6' }) {
  return (
    <svg viewBox="0 0 130 90" width={size} aria-label="Incline push-up illustration" fill="none">
      {/* Floor */}
      <line x1="8" y1="80" x2="122" y2="80" stroke="#374151" strokeWidth="1.5" strokeLinecap="round" />
      {/* Table/chair */}
      <rect x="8" y="46" width="38" height="5" rx="2" fill="#374151" />
      <line x1="14" y1="51" x2="14" y2="80" stroke="#374151" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="38" y1="51" x2="38" y2="80" stroke="#374151" strokeWidth="2.5" strokeLinecap="round" />
      {/* Body diagonal (hands elevated) */}
      <line x1="30" y1="46" x2="90" y2="65" stroke={accentColor} strokeWidth="3" strokeLinecap="round" />
      {/* Head */}
      <circle cx="98" cy="62" r="7" fill="none" stroke={accentColor} strokeWidth="2.5" />
      {/* Hands on table */}
      <circle cx="22" cy="46" r="3" fill={accentColor} opacity="0.7" />
      <circle cx="32" cy="46" r="3" fill={accentColor} opacity="0.7" />
      {/* Feet */}
      <circle cx="88" cy="80" r="3" fill={accentColor} opacity="0.6" />
      <circle cx="96" cy="80" r="3" fill={accentColor} opacity="0.6" />
      {/* Straight body line indicator */}
      <line x1="30" y1="46" x2="88" y2="78" stroke="white" strokeWidth="0.8" strokeDasharray="3 3" opacity="0.2" />
      {/* Arrow down (lowering) */}
      <path d="M55 52 L55 64" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.45" />
      <path d="M52 61 L55 64 L58 61" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.45" />
      <text x="65" y="88" fontSize="6.5" fill="white" opacity="0.3" textAnchor="middle">hands on sturdy surface</text>
    </svg>
  )
}
