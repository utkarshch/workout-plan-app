import { CheckCircle2, XCircle, AlertTriangle, Zap } from 'lucide-react'
import Modal from '../ui/Modal'
import MuscleGroupBadge from '../visuals/MuscleGroupBadge'
import ExerciseIllustration from '../visuals/ExerciseIllustration'

export default function ExerciseTipsModal({ exercise, accentColor = '#3B82F6', onClose }) {
  if (!exercise) return null

  return (
    <Modal isOpen={!!exercise} onClose={onClose} title={exercise.name}>
      <div className="space-y-5">
        {/* Illustration + muscles */}
        <div className="flex items-center gap-4 p-4 bg-white/[0.03] rounded-xl border border-white/[0.06]">
          <ExerciseIllustration
            exerciseId={exercise.id}
            illustrationKey={exercise.illustrationKey}
            size={90}
            accentColor={accentColor}
          />
          <div>
            <div className="flex flex-wrap gap-1 mb-2">
              {exercise.primaryMuscles?.map((m) => (
                <MuscleGroupBadge key={m} muscle={m} size="sm" />
              ))}
              {exercise.secondaryMuscles?.map((m) => (
                <MuscleGroupBadge key={m} muscle={m} size="xs" />
              ))}
            </div>
            <p className="text-xs text-gray-500 capitalize">
              {exercise.category} · {exercise.equipment} · {exercise.difficulty}
            </p>
          </div>
        </div>

        {/* Form cue */}
        {exercise.formCue && (
          <div
            className="flex gap-3 p-3 rounded-xl"
            style={{ backgroundColor: accentColor + '12', border: `1px solid ${accentColor}30` }}
          >
            <Zap size={16} className="flex-shrink-0 mt-0.5" style={{ color: accentColor }} />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider mb-1" style={{ color: accentColor }}>
                Cue
              </p>
              <p className="text-sm text-gray-200 italic leading-relaxed">"{exercise.formCue}"</p>
            </div>
          </div>
        )}

        {/* Dos */}
        {exercise.dos?.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-2.5">
              <CheckCircle2 size={14} className="text-emerald-400" />
              <h3 className="text-sm font-semibold text-emerald-400">Do</h3>
            </div>
            <ul className="space-y-2">
              {exercise.dos.map((tip, i) => (
                <li key={i} className="flex gap-2.5 text-sm text-gray-300 leading-relaxed">
                  <span className="text-emerald-500 mt-0.5 flex-shrink-0">✓</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Don'ts */}
        {exercise.donts?.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-2.5">
              <XCircle size={14} className="text-red-400" />
              <h3 className="text-sm font-semibold text-red-400">Don't</h3>
            </div>
            <ul className="space-y-2">
              {exercise.donts.map((tip, i) => (
                <li key={i} className="flex gap-2.5 text-sm text-gray-300 leading-relaxed">
                  <span className="text-red-500 mt-0.5 flex-shrink-0">✗</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Shoulder note */}
        {exercise.shoulderNote && (
          <div className="flex gap-2.5 p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl">
            <AlertTriangle size={14} className="text-amber-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-[11px] font-semibold text-amber-400 mb-0.5 uppercase tracking-wider">Left Shoulder Protocol</p>
              <p className="text-xs text-amber-200/70 leading-relaxed">{exercise.shoulderNote}</p>
            </div>
          </div>
        )}
      </div>
    </Modal>
  )
}
