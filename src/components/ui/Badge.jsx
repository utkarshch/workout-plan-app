export default function Badge({ children, className = '', color = 'blue', size = 'sm' }) {
  const colorMap = {
    blue:    'bg-blue-500/15 text-blue-300 border-blue-500/30',
    violet:  'bg-violet-500/15 text-violet-300 border-violet-500/30',
    orange:  'bg-orange-500/15 text-orange-300 border-orange-500/30',
    emerald: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    rose:    'bg-rose-500/15 text-rose-300 border-rose-500/30',
    green:   'bg-green-500/15 text-green-300 border-green-500/30',
    amber:   'bg-amber-500/15 text-amber-300 border-amber-500/30',
    gray:    'bg-gray-500/15 text-gray-400 border-gray-500/30',
    red:     'bg-red-500/15 text-red-300 border-red-500/30',
    cyan:    'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
    pink:    'bg-pink-500/15 text-pink-300 border-pink-500/30',
  }

  const sizeMap = {
    xs: 'text-[10px] px-1.5 py-0.5',
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-3 py-1',
  }

  const colorClass = colorMap[color] || colorMap.blue
  const sizeClass = sizeMap[size] || sizeMap.sm

  return (
    <span className={`inline-flex items-center font-medium rounded-full border ${colorClass} ${sizeClass} ${className}`}>
      {children}
    </span>
  )
}
