export default function ReverseLunge({ size = 110, accentColor = '#3B82F6' }) {
  return (
    <svg viewBox="0 0 120 100" width={size} aria-label="Reverse lunge illustration" fill="none">
      {/* Ground */}
      <line x1="10" y1="88" x2="110" y2="88" stroke="#374151" strokeWidth="1.5" strokeLinecap="round" />
      {/* Head */}
      <circle cx="60" cy="14" r="8" fill="none" stroke={accentColor} strokeWidth="2.5" />
      {/* Torso upright */}
      <line x1="60" y1="22" x2="60" y2="52" stroke={accentColor} strokeWidth="3" strokeLinecap="round" />
      {/* Arms (relaxed at sides) */}
      <line x1="60" y1="30" x2="48" y2="48" stroke={accentColor} strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      <line x1="60" y1="30" x2="72" y2="48" stroke={accentColor} strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      {/* Front leg (bent ~90°) */}
      <line x1="58" y1="52" x2="52" y2="68" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="52" y1="68" x2="48" y2="88" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      {/* Front foot */}
      <line x1="38" y1="88" x2="58" y2="88" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      {/* Back leg (stepping back, knee near ground) */}
      <line x1="62" y1="52" x2="76" y2="60" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="76" y1="60" x2="82" y2="84" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
      {/* Back knee (near ground) */}
      <circle cx="82" cy="84" r="3" fill={accentColor} opacity="0.5" />
      {/* Back toe on ground */}
      <line x1="78" y1="88" x2="88" y2="88" stroke={accentColor} strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      {/* Vertical shin indicator for front leg */}
      <line x1="48" y1="68" x2="48" y2="88" stroke="white" strokeWidth="1" strokeDasharray="2 2" opacity="0.3" />
      <text x="38" y="75" fontSize="6" fill="white" opacity="0.35" textAnchor="middle">shin</text>
      <text x="38" y="82" fontSize="6" fill="white" opacity="0.35" textAnchor="middle">vertical</text>
    </svg>
  )
}
