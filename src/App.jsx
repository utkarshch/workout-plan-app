import { useState } from 'react'
import Navbar from './components/layout/Navbar'
import SectionContainer from './components/layout/SectionContainer'
import TransformationTimeline from './components/overview/TransformationTimeline'
import PhaseCard from './components/overview/PhaseCard'
import MetricsSummary from './components/overview/MetricsSummary'
import WeeklyScheduleGrid from './components/schedule/WeeklyScheduleGrid'
import WorkoutView from './components/workout/WorkoutView'
import ProgressSection from './components/progress/ProgressSection'
import ExerciseTipsModal from './components/tips/ExerciseTipsModal'
import { useActivePhase } from './hooks/useActivePhase'
import { PHASES } from './data/phases'
import { getPhaseColor } from './utils/colorMap'

export default function App() {
  const activePhaseId = useActivePhase()
  const [selectedPhase, setSelectedPhase] = useState(activePhaseId)
  const [modalExercise, setModalExercise] = useState(null)

  const phaseColor = getPhaseColor(selectedPhase)

  const handleWorkoutSelect = (dayData) => {
    // Scroll to workouts section when a day is clicked
    document.getElementById('workouts')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-[#0A0E1A]">
      <Navbar
        selectedPhase={selectedPhase}
        onPhaseSelect={setSelectedPhase}
        activePhaseId={activePhaseId}
      />

      {/* Hero */}
      <div className="pt-28 pb-4 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="mb-3">
          <div
            className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-4"
            style={{ backgroundColor: phaseColor.hex + '20', color: phaseColor.hex }}
          >
            <span className="w-1.5 h-1.5 rounded-full today-indicator" style={{ backgroundColor: phaseColor.hex }} />
            Phase {activePhaseId} Active
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight mb-2">
            Transformation Plan
          </h1>
          <p className="text-gray-400 text-sm sm:text-base max-w-xl">
            April 2026 → January 2027 · 9 months · 5 phases · Home + Gym
          </p>
        </div>
      </div>

      {/* Overview */}
      <SectionContainer id="overview">
        <TransformationTimeline
          selectedPhase={selectedPhase}
          onPhaseSelect={setSelectedPhase}
          activePhaseId={activePhaseId}
        />

        <div className="mb-4">
          <h2 className="section-title">The 5 Phases</h2>
          <p className="section-subtitle">Click a phase to explore its workouts and schedule</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3 mb-10">
          {PHASES.map((phase) => (
            <PhaseCard
              key={phase.id}
              phase={phase}
              isSelected={phase.id === selectedPhase}
              isActive={phase.id === activePhaseId}
              onClick={() => setSelectedPhase(phase.id)}
            />
          ))}
        </div>

        <MetricsSummary />
      </SectionContainer>

      {/* Schedule */}
      <SectionContainer id="schedule" className="border-t border-white/[0.04]">
        <WeeklyScheduleGrid
          phaseId={selectedPhase}
          onWorkoutSelect={handleWorkoutSelect}
          activePhaseId={activePhaseId}
        />
      </SectionContainer>

      {/* Workouts */}
      <SectionContainer id="workouts" className="border-t border-white/[0.04]">
        <WorkoutView
          phaseId={selectedPhase}
          onShowTips={setModalExercise}
        />
      </SectionContainer>

      {/* Progress */}
      <SectionContainer id="progress" className="border-t border-white/[0.04]">
        <ProgressSection activePhaseId={activePhaseId} />
      </SectionContainer>

      {/* Footer */}
      <footer className="border-t border-white/[0.04] py-8 px-4 text-center">
        <p className="text-xs text-gray-700">
          Transformation Plan 2026 · Phase {activePhaseId} of 5 in progress
        </p>
      </footer>

      {/* Exercise tips modal */}
      <ExerciseTipsModal
        exercise={modalExercise}
        accentColor={phaseColor.hex}
        onClose={() => setModalExercise(null)}
      />
    </div>
  )
}
