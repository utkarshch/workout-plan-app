import { MapPin, Calendar, Zap, CheckCircle2 } from 'lucide-react'
import Card from '../ui/Card'
import Badge from '../ui/Badge'
import { getPhaseColor } from '../../utils/colorMap'
import { formatDateRange, getPhaseProgress } from '../../utils/dateUtils'

export default function PhaseCard({ phase, isSelected, isActive, onClick }) {
  const color = getPhaseColor(phase.id)
  const progress = getPhaseProgress(phase)

  return (
    <Card
      phaseColor={isSelected ? color.hex : null}
      hover
      className={`p-4 cursor-pointer transition-all duration-200 ${
        isSelected ? 'ring-1' : 'opacity-75 hover:opacity-100'
      }`}
      style={isSelected ? { '--tw-ring-color': color.hex + '40' } : {}}
      onClick={onClick}
    >
      <div
        className="rounded-2xl p-4 cursor-pointer transition-all duration-200"
        onClick={onClick}
        style={{
          borderTop: isSelected ? `2px solid ${color.hex}` : '2px solid transparent',
          outline: isSelected ? `1px solid ${color.hex}30` : 'none',
        }}
      >
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div>
            <div className="flex items-center gap-2 mb-0.5">
              <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: color.hex }}>
                {phase.shortName}
              </span>
              {isActive && (
                <Badge color={color.name === 'blue' ? 'blue' : color.name === 'violet' ? 'violet' : color.name === 'orange' ? 'orange' : color.name === 'emerald' ? 'emerald' : 'rose'} size="xs">
                  Active
                </Badge>
              )}
            </div>
            <h3 className="text-sm font-semibold text-white leading-tight">{phase.name}</h3>
          </div>
          <div
            className="p-1.5 rounded-lg"
            style={{ backgroundColor: color.hex + '20' }}
          >
            <Zap size={14} style={{ color: color.hex }} />
          </div>
        </div>

        {/* Meta */}
        <div className="space-y-1.5 mb-3">
          <div className="flex items-center gap-1.5 text-[11px] text-gray-500">
            <Calendar size={10} />
            <span>{formatDateRange(phase.startDate, phase.endDate)}</span>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-gray-500">
            <MapPin size={10} />
            <span>{phase.location} · {phase.weeklyFrequency}×/week · {phase.durationWeeks}w</span>
          </div>
        </div>

        {/* Focus */}
        <p className="text-[11px] text-gray-400 leading-relaxed mb-3 line-clamp-2">{phase.focus}</p>

        {/* Key focus tags */}
        <div className="flex flex-wrap gap-1 mb-3">
          {phase.keyFocus.slice(0, 3).map((f) => (
            <span key={f} className="text-[10px] px-1.5 py-0.5 rounded-md bg-white/[0.05] text-gray-500">
              {f}
            </span>
          ))}
        </div>

        {/* Progress bar */}
        {progress > 0 && (
          <div>
            <div className="flex justify-between text-[10px] text-gray-600 mb-1">
              <span>Progress</span>
              <span>{progress}%</span>
            </div>
            <div className="h-1 bg-white/[0.06] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${progress}%`, backgroundColor: color.hex }}
              />
            </div>
          </div>
        )}
      </div>
    </Card>
  )
}
