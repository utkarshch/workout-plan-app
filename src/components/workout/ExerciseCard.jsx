import { Info, Clock, RotateCcw, AlertTriangle } from 'lucide-react'
import Card from '../ui/Card'
import ExerciseIllustration from '../visuals/ExerciseIllustration'
import MuscleGroupBadge from '../visuals/MuscleGroupBadge'
import TipsBadge from '../tips/TipsBadge'
import { getExerciseById } from '../../data/exercises'

export default function ExerciseCard({ workoutExercise, phaseColor, onShowTips, animDelay = 0 }) {
  const exercise = getExerciseById(workoutExercise.exerciseId)
  if (!exercise) return null

  const { sets, reps, rest, notes, week2Note } = workoutExercise

  return (
    <div
      className="exercise-card-enter"
      style={{ animationDelay: `${animDelay}ms` }}
    >
      <Card
        phaseColor={phaseColor}
        className="overflow-hidden"
      >
        <div className="p-4">
          <div className="flex gap-3">
            {/* Illustration column */}
            <div
              className="flex-shrink-0 w-24 h-20 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: phaseColor + '12' }}
            >
              <ExerciseIllustration
                exerciseId={exercise.id}
                illustrationKey={exercise.illustrationKey}
                size={80}
                accentColor={phaseColor}
              />
            </div>

            {/* Info column */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <h3 className="text-sm font-semibold text-white leading-tight">{exercise.name}</h3>
                <button
                  onClick={() => onShowTips(exercise)}
                  className="flex-shrink-0 p-1 rounded-lg hover:bg-white/[0.08] text-gray-500 hover:text-gray-300 transition-colors"
                  title="View form tips"
                >
                  <Info size={14} />
                </button>
              </div>

              {/* Muscle badges */}
              <div className="flex flex-wrap gap-1 mb-2">
                {exercise.primaryMuscles?.map((m) => (
                  <MuscleGroupBadge key={m} muscle={m} size="xs" />
                ))}
              </div>

              {/* Sets / reps / rest */}
              <div className="flex items-center gap-3 flex-wrap">
                <div className="flex items-center gap-1">
                  <RotateCcw size={10} className="text-gray-600" />
                  <span className="text-xs font-bold text-white">{sets}×{reps}</span>
                </div>
                {rest && (
                  <div className="flex items-center gap-1">
                    <Clock size={10} className="text-gray-600" />
                    <span className="text-[11px] text-gray-400">{rest} rest</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Notes */}
          {notes && (
            <p className="text-[11px] text-gray-500 mt-2.5 leading-relaxed border-t border-white/[0.04] pt-2.5">
              {notes}
            </p>
          )}

          {/* Shoulder warning */}
          {exercise.shoulderNote && (
            <div className="flex items-center gap-1.5 mt-2 bg-amber-500/8 border border-amber-500/20 rounded-lg px-2 py-1.5">
              <AlertTriangle size={10} className="text-amber-400 flex-shrink-0" />
              <p className="text-[10px] text-amber-300/70">Shoulder protocol applies</p>
            </div>
          )}

          {/* Form cue */}
          <TipsBadge formCue={exercise.formCue} accentColor={phaseColor} />

          {/* Week 2 note */}
          {week2Note && (
            <p className="text-[10px] text-gray-600 mt-1.5">
              <span className="text-gray-500 font-medium">Wk 2+: </span>{week2Note}
            </p>
          )}
        </div>
      </Card>
    </div>
  )
}
