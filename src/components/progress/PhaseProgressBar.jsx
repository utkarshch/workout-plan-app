import { CheckCircle2, Circle, Clock } from 'lucide-react'
import { getPhaseColor } from '../../utils/colorMap'
import { getPhaseProgress, formatDateRange } from '../../utils/dateUtils'

export default function PhaseProgressBar({ phase, activePhaseId }) {
  const color = getPhaseColor(phase.id)
  const progress = getPhaseProgress(phase)
  const isComplete = progress >= 100
  const isActive = phase.id === activePhaseId
  const isUpcoming = phase.id > activePhaseId

  return (
    <div className="flex items-center gap-4 py-3">
      {/* Status icon */}
      <div className="flex-shrink-0">
        {isComplete ? (
          <CheckCircle2 size={20} style={{ color: color.hex }} />
        ) : isActive ? (
          <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center" style={{ borderColor: color.hex }}>
            <div className="w-2 h-2 rounded-full today-indicator" style={{ backgroundColor: color.hex }} />
          </div>
        ) : (
          <Circle size={20} className="text-gray-700" />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold" style={{ color: isUpcoming ? '#4B5563' : 'white' }}>
              {phase.shortName}
            </span>
            <span className={`text-xs ${isUpcoming ? 'text-gray-600' : 'text-gray-400'}`}>
              {phase.name}
            </span>
          </div>
          <span className="text-xs font-medium" style={{ color: isActive ? color.hex : '#6B7280' }}>
            {isComplete ? 'Done' : isActive ? `${progress}%` : isUpcoming ? formatDateRange(phase.startDate, phase.endDate) : '0%'}
          </span>
        </div>

        {/* Bar */}
        <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{
              width: `${progress}%`,
              backgroundColor: color.hex,
              opacity: isUpcoming ? 0.3 : 1,
            }}
          />
        </div>
      </div>
    </div>
  )
}
