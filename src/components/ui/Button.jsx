export default function Button({ children, onClick, variant = 'primary', size = 'md', className = '', disabled = false }) {
  const base = 'inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#111827]'

  const variants = {
    primary: 'bg-blue-600 hover:bg-blue-500 text-white focus:ring-blue-500',
    secondary: 'bg-white/8 hover:bg-white/12 text-gray-200 border border-white/10 focus:ring-gray-500',
    ghost: 'hover:bg-white/6 text-gray-300 hover:text-white focus:ring-gray-500',
    danger: 'bg-rose-600 hover:bg-rose-500 text-white focus:ring-rose-500',
  }

  const sizes = {
    sm: 'text-xs px-3 py-1.5 gap-1.5',
    md: 'text-sm px-4 py-2 gap-2',
    lg: 'text-base px-5 py-2.5 gap-2',
  }

  const disabledClass = disabled ? 'opacity-40 cursor-not-allowed pointer-events-none' : ''

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${sizes[size]} ${disabledClass} ${className}`}
    >
      {children}
    </button>
  )
}
