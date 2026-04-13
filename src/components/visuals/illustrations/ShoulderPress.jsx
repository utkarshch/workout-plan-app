export default function ShoulderPress({ size = 110, accentColor = '#3B82F6' }) {
  return (
    <svg viewBox="0 0 120 100" width={size} aria-label="Shoulder press illustration" fill="none">
      {/* Seat */}
      <rect x="42" y="80" width="36" height="5" rx="2" fill="#374151" />
      <line x1="52" y1="85" x2="52" y2="95" stroke="#374151" strokeWidth="3" strokeLinecap="round" />
      <line x1="68" y1="85" x2="68" y2="95" stroke="#374151" strokeWidth="3" strokeLinecap="round" />
      <line x1="44" y1="95" x2="76" y2="95" stroke="#374151" strokeWidth="2" strokeLinecap="round" />
      {/* Head */}
      <circle cx="60" cy="18" r="8" fill="none" stroke={accentColor} strokeWidth="2.5" />
      {/* Torso seated */}
      <line x1="60" y1="26" x2="60" y2="62" stroke={accentColor} strokeWidth="3" strokeLinecap="round" />
      {/* Hips */}
      <line x1="48" y1="62" x2="72" y2="62" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      {/* Thighs seated */}
      <line x1="50" y1="62" x2="46" y2="80" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="70" y1="62" x2="74" y2="80" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      {/* Left arm pressing up (neutral grip) */}
      <line x1="58" y1="36" x2="42" y2="48" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="42" y1="48" x2="34" y2="28" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      {/* Right arm pressing up */}
      <line x1="62" y1="36" x2="78" y2="48" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="78" y1="48" x2="86" y2="28" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      {/* Dumbbells */}
      <rect x="28" y="22" width="12" height="5" rx="2" fill={accentColor} opacity="0.6" />
      <rect x="80" y="22" width="12" height="5" rx="2" fill={accentColor} opacity="0.6" />
      {/* Press arrows */}
      <path d="M34 28 L34 18" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.45" />
      <path d="M31 21 L34 18 L37 21" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.45" />
      <path d="M86 28 L86 18" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.45" />
      <path d="M83 21 L86 18 L89 21" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.45" />
      {/* "ear level" marker */}
      <line x1="30" y1="22" x2="90" y2="22" stroke="white" strokeWidth="0.8" strokeDasharray="3 3" opacity="0.2" />
      <text x="60" y="12" fontSize="6" fill="white" opacity="0.3" textAnchor="middle">ear level limit</text>
    </svg>
  )
}
