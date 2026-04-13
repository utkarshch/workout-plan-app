export default function ScapularPushUp({ size = 110, accentColor = '#3B82F6' }) {
  return (
    <svg viewBox="0 0 130 85" width={size} aria-label="Scapular push-up illustration" fill="none">
      {/* Ground */}
      <line x1="8" y1="72" x2="122" y2="72" stroke="#374151" strokeWidth="1.5" strokeLinecap="round" />
      {/* Body (plank position) */}
      <line x1="28" y1="54" x2="90" y2="42" stroke={accentColor} strokeWidth="3" strokeLinecap="round" />
      {/* Head */}
      <circle cx="98" cy="40" r="7" fill="none" stroke={accentColor} strokeWidth="2.5" />
      {/* Arms straight */}
      <line x1="38" y1="56" x2="38" y2="72" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="56" y1="52" x2="56" y2="68" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      {/* Feet */}
      <circle cx="22" cy="72" r="3" fill={accentColor} opacity="0.6" />
      {/* Shoulder blades movement indicator */}
      <path d="M68 46 Q72 44 76 42" stroke={accentColor} strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      <path d="M80 44 Q84 42 88 44" stroke={accentColor} strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      {/* Double arrow showing in/out motion */}
      <path d="M72 38 L68 34" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
      <path d="M84 38 L88 34" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
      <path d="M72 50 L68 54" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
      <path d="M84 50 L88 54" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
      <text x="78" y="28" fontSize="6.5" fill="white" opacity="0.35" textAnchor="middle">blades only</text>
      <text x="40" y="82" fontSize="6.5" fill="white" opacity="0.3" textAnchor="middle">arms stay straight</text>
    </svg>
  )
}
