export default function Card({ children, className = '', phaseColor = null, hover = false }) {
  const hoverClass = hover ? 'hover:bg-[#1a2235] hover:border-white/10 transition-all duration-200 cursor-pointer' : ''
  const topBorder = phaseColor ? `border-t-2` : ''

  return (
    <div
      className={`bg-[#111827] border border-white/[0.06] rounded-2xl shadow-lg shadow-black/40 ${topBorder} ${hoverClass} ${className}`}
      style={phaseColor ? { borderTopColor: phaseColor } : undefined}
    >
      {children}
    </div>
  )
}
