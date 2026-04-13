export default function PushUp({ size = 110, accentColor = '#3B82F6' }) {
  return (
    <svg viewBox="0 0 120 80" width={size} aria-label="Push-up illustration" fill="none">
      {/* Ground */}
      <line x1="8" y1="68" x2="112" y2="68" stroke="#374151" strokeWidth="1.5" strokeLinecap="round" />
      {/* Body (plank) */}
      <line x1="22" y1="52" x2="88" y2="38" stroke={accentColor} strokeWidth="3" strokeLinecap="round" />
      {/* Head */}
      <circle cx="96" cy="35" r="7" fill="none" stroke={accentColor} strokeWidth="2.5" />
      {/* Left arm */}
      <line x1="32" y1="55" x2="32" y2="68" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      {/* Right arm */}
      <line x1="50" y1="51" x2="50" y2="64" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      {/* Feet */}
      <circle cx="20" cy="68" r="3" fill={accentColor} opacity="0.6" />
      {/* Arrow up */}
      <path d="M40 58 L40 46" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
      <path d="M37 49 L40 46 L43 49" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.5" />
    </svg>
  )
}
