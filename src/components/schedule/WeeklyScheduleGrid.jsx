import DayCell from './DayCell'
import { getScheduleForPhase } from '../../data/schedule'
import { getPhaseById } from '../../data/phases'

function getTodayDayName() {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  return days[new Date().getDay()]
}

export default function WeeklyScheduleGrid({ phaseId, onWorkoutSelect, activePhaseId }) {
  const schedule = getScheduleForPhase(phaseId)
  const phase = getPhaseById(phaseId)
  const todayDay = activePhaseId === phaseId ? getTodayDayName() : null

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="section-title">Weekly Schedule</h2>
          <p className="section-subtitle">
            {phase.shortName} · {phase.name} · {phase.weeklyFrequency} training days/week
          </p>
        </div>
        {activePhaseId === phaseId && (
          <span className="text-xs text-gray-500 bg-white/[0.04] border border-white/[0.06] px-3 py-1 rounded-full">
            This week
          </span>
        )}
      </div>

      <div className="grid grid-cols-7 gap-2">
        {schedule.map((dayData) => (
          <DayCell
            key={dayData.day}
            dayData={dayData}
            phaseId={phaseId}
            onWorkoutSelect={onWorkoutSelect}
            isToday={dayData.day === todayDay}
          />
        ))}
      </div>

      {phaseId === 1 && (
        <p className="text-xs text-gray-600 mt-3 text-center">
          Weeks alternate: Full Body A on Mon/Fri + B on Wed in Week 1, then swap in Week 2
        </p>
      )}
    </div>
  )
}
