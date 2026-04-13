import { useState, useEffect } from 'react'
import { Dumbbell, Menu, X } from 'lucide-react'
import { PHASES } from '../../data/phases'
import { getPhaseColor } from '../../utils/colorMap'

const NAV_LINKS = [
  { label: 'Overview', href: '#overview' },
  { label: 'Schedule', href: '#schedule' },
  { label: 'Workouts', href: '#workouts' },
  { label: 'Progress', href: '#progress' },
]

export default function Navbar({ selectedPhase, onPhaseSelect, activePhaseId }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const phaseColor = getPhaseColor(selectedPhase)

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0A0E1A]/95 backdrop-blur-md border-b border-white/[0.06] shadow-lg shadow-black/30'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top row */}
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div
              className="p-2 rounded-xl"
              style={{ backgroundColor: phaseColor.hex + '20' }}
            >
              <Dumbbell size={18} style={{ color: phaseColor.hex }} />
            </div>
            <div>
              <div className="text-sm font-bold text-white leading-tight">Transformation</div>
              <div className="text-[10px] text-gray-500 leading-tight">Apr 2026 – Jan 2027</div>
            </div>
          </div>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-1.5 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/[0.06] transition-all duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-white/[0.06] text-gray-400 hover:text-white"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Phase selector row */}
        <div className="hidden md:flex items-center gap-1 pb-2">
          <span className="text-[11px] text-gray-600 mr-2 uppercase tracking-wider font-medium">Phase</span>
          {PHASES.map((phase) => {
            const color = getPhaseColor(phase.id)
            const isSelected = phase.id === selectedPhase
            const isActive = phase.id === activePhaseId
            return (
              <button
                key={phase.id}
                onClick={() => onPhaseSelect(phase.id)}
                className={`relative px-3 py-1 text-xs font-medium rounded-lg transition-all duration-200 ${
                  isSelected
                    ? 'text-white'
                    : 'text-gray-500 hover:text-gray-300'
                }`}
                style={isSelected ? { backgroundColor: color.hex + '25', color: color.hex } : {}}
                title={phase.name}
              >
                {phase.shortName}
                {isActive && (
                  <span
                    className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full"
                    style={{ backgroundColor: color.hex }}
                  />
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden border-t border-white/[0.06] bg-[#0A0E1A]/98 backdrop-blur-md">
          <div className="px-4 py-3 space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block px-3 py-2 text-sm text-gray-300 hover:text-white rounded-lg hover:bg-white/[0.06]"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="px-4 pb-3 flex flex-wrap gap-1">
            {PHASES.map((phase) => {
              const color = getPhaseColor(phase.id)
              const isSelected = phase.id === selectedPhase
              return (
                <button
                  key={phase.id}
                  onClick={() => { onPhaseSelect(phase.id); setMenuOpen(false) }}
                  className="px-3 py-1 text-xs font-medium rounded-lg transition-all duration-200"
                  style={isSelected
                    ? { backgroundColor: color.hex + '25', color: color.hex }
                    : { color: '#6B7280' }
                  }
                >
                  {phase.shortName}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </nav>
  )
}
