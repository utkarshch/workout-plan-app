import { PHASES } from '../../data/phases'
import { getPhaseColor } from '../../utils/colorMap'
import { getDurationWeeks, getTotalProgramWeeks, getTodayProgressInTimeline, formatDateRange } from '../../utils/dateUtils'

export default function TransformationTimeline({ selectedPhase, onPhaseSelect, activePhaseId }) {
  const totalWeeks = getTotalProgramWeeks()
  const todayPct = getTodayProgressInTimeline()

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-500">9-Month Timeline</h2>
        <span className="text-xs text-gray-600">Apr 2026 → Jan 2027</span>
      </div>

      {/* Timeline bar */}
      <div className="relative">
        <div className="flex rounded-xl overflow-hidden h-10 border border-white/[0.06]">
          {PHASES.map((phase) => {
            const weeks = getDurationWeeks(phase.startDate, phase.endDate)
            const widthPct = (weeks / totalWeeks) * 100
            const color = getPhaseColor(phase.id)
            const isSelected = phase.id === selectedPhase
            const isActive = phase.id === activePhaseId

            return (
              <button
                key={phase.id}
                onClick={() => onPhaseSelect(phase.id)}
                className="relative flex items-center justify-center transition-all duration-200 hover:brightness-125 focus:outline-none"
                style={{
                  width: `${widthPct}%`,
                  backgroundColor: color.hex + (isSelected ? '40' : '18'),
                  borderRight: phase.id < 5 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                }}
                title={`${phase.name} (${weeks}w)`}
              >
                {isSelected && (
                  <div
                    className="absolute inset-0"
                    style={{ backgroundColor: color.hex + '15', borderBottom: `2px solid ${color.hex}` }}
                  />
                )}
                <span
                  className="relative text-[11px] font-semibold truncate px-1"
                  style={{ color: color.hex }}
                >
                  {phase.shortName}
                </span>
                {isActive && (
                  <span
                    className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full today-indicator"
                    style={{ backgroundColor: color.hex }}
                  />
                )}
              </button>
            )
          })}
        </div>

        {/* Today indicator line */}
        {todayPct >= 0 && todayPct <= 100 && (
          <div
            className="absolute top-0 bottom-0 flex flex-col items-center pointer-events-none"
            style={{ left: `${todayPct}%` }}
          >
            <div className="w-0.5 h-full bg-white/30" />
            <div className="absolute -top-6 -translate-x-1/2 bg-white/10 border border-white/20 rounded-md px-2 py-0.5 text-[10px] text-white/60 whitespace-nowrap">
              Today
            </div>
          </div>
        )}
      </div>

      {/* Phase labels row */}
      <div className="flex mt-2">
        {PHASES.map((phase) => {
          const weeks = getDurationWeeks(phase.startDate, phase.endDate)
          const widthPct = (weeks / totalWeeks) * 100
          const color = getPhaseColor(phase.id)
          return (
            <div key={phase.id} className="text-center" style={{ width: `${widthPct}%` }}>
              <p className="text-[10px] text-gray-600 truncate px-1">{phase.location}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
