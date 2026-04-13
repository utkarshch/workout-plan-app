import { Dumbbell, Activity, Footprints, Moon } from 'lucide-react'
import { getPhaseColor, getTagColor } from '../../utils/colorMap'

const ICONS = {
  dumbbell: Dumbbell,
  activity: Activity,
  footprints: Footprints,
  moon: Moon,
}

const TAG_LABELS = {
  strength: 'Train',
  recovery: 'Mobility',
  active: 'Active',
  rest: 'Rest',
}

export default function DayCell({ dayData, phaseId, onWorkoutSelect, isToday = false }) {
  const Icon = ICONS[dayData.icon] || Dumbbell
  const phaseColor = getPhaseColor(phaseId)
  const tagColor = getTagColor(dayData.tag)
  const isClickable = dayData.workoutId || dayData.tag === 'active'
  const isRest = dayData.tag === 'rest'

  const colorHex = {
    blue:    '#3B82F6',
    violet:  '#8B5CF6',
    orange:  '#F97316',
    emerald: '#10B981',
    rose:    '#F43F5E',
    amber:   '#F59E0B',
    green:   '#10B981',
    gray:    '#6B7280',
  }[dayData.color] || phaseColor.hex

  return (
    <div
      className={`relative p-3 rounded-xl border transition-all duration-200 ${
        isToday
          ? 'border-white/20 bg-white/[0.06]'
          : isRest
          ? 'border-white/[0.04] bg-white/[0.02] opacity-50'
          : 'border-white/[0.06] bg-[#111827] hover:bg-[#1a2235] hover:border-white/10'
      } ${isClickable && !isRest ? 'cursor-pointer' : ''}`}
      onClick={() => isClickable && !isRest && onWorkoutSelect && onWorkoutSelect(dayData)}
    >
      {isToday && (
        <div
          className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full today-indicator"
          style={{ backgroundColor: phaseColor.hex }}
        />
      )}

      {/* Day label */}
      <p className={`text-[10px] font-semibold uppercase tracking-wider mb-2 ${isToday ? 'text-white' : 'text-gray-600'}`}>
        {dayData.shortDay}
      </p>

      {/* Icon */}
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center mb-2"
        style={{
          backgroundColor: isRest ? 'rgba(255,255,255,0.04)' : colorHex + '20',
        }}
      >
        <Icon
          size={14}
          style={{ color: isRest ? '#4B5563' : colorHex }}
        />
      </div>

      {/* Workout label */}
      <p className={`text-xs font-medium leading-tight mb-1.5 ${isRest ? 'text-gray-600' : 'text-gray-200'}`}>
        {dayData.label}
      </p>

      {/* Tag */}
      <span
        className={`inline-flex text-[10px] px-1.5 py-0.5 rounded-md font-medium ${tagColor.bg} ${tagColor.text}`}
      >
        {TAG_LABELS[dayData.tag] || dayData.tag}
      </span>
    </div>
  )
}
