import { Flame, Info } from 'lucide-react'
import Badge from '../ui/Badge'
import ExerciseCard from './ExerciseCard'

const TAG_BADGE_COLORS = {
  Strength: 'blue',
  Recovery: 'green',
  Hypertrophy: 'orange',
  Cardio: 'amber',
}

export default function WorkoutCard({ workout, phaseColor, onShowTips }) {
  if (!workout || !workout.exercises) return null

  const tagColor = TAG_BADGE_COLORS[workout.tag] || 'blue'

  return (
    <div>
      {/* Workout header */}
      <div className="flex items-start gap-3 mb-5">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <Badge color={tagColor} size="sm">{workout.tag}</Badge>
            <span className="text-xs text-gray-600">{workout.exercises.length} exercises</span>
          </div>
          <h3 className="text-xl font-bold text-white">{workout.name}</h3>
        </div>
        <div
          className="p-2.5 rounded-xl flex-shrink-0"
          style={{ backgroundColor: phaseColor + '20' }}
        >
          <Flame size={18} style={{ color: phaseColor }} />
        </div>
      </div>

      {/* Warmup */}
      {workout.warmup && (
        <div className="mb-5 p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
          <p className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-1">Warm-up</p>
          <p className="text-xs text-gray-400 leading-relaxed">{workout.warmup}</p>
        </div>
      )}

      {/* Description for Core/Mobility */}
      {workout.description && (
        <div
          className="mb-5 p-3.5 rounded-xl border"
          style={{ backgroundColor: phaseColor + '10', borderColor: phaseColor + '30' }}
        >
          <p className="text-xs text-gray-300 leading-relaxed">{workout.description}</p>
        </div>
      )}

      {/* Mobility circuit */}
      {workout.mobilityCircuit && (
        <div className="mb-5">
          <p className="text-xs font-semibold text-gray-400 mb-2">{workout.mobilityCircuit.label}</p>
          <div className="grid grid-cols-2 gap-2">
            {workout.mobilityCircuit.exercises.map((ex, i) => (
              <div key={i} className="flex justify-between items-center px-3 py-2 bg-white/[0.03] rounded-lg border border-white/[0.05]">
                <span className="text-xs text-gray-400 capitalize">
                  {ex.exerciseId.replace(/([A-Z])/g, ' $1').toLowerCase()}
                </span>
                <span className="text-[11px] text-gray-500">{ex.reps}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Exercise cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {workout.exercises.map((ex, i) => (
          <ExerciseCard
            key={ex.exerciseId}
            workoutExercise={ex}
            phaseColor={phaseColor}
            onShowTips={onShowTips}
            animDelay={i * 50}
          />
        ))}
      </div>
    </div>
  )
}
