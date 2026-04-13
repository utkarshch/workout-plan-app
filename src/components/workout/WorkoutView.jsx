import { useState } from 'react'
import { Lock } from 'lucide-react'
import Tabs from '../ui/Tabs'
import WorkoutCard from './WorkoutCard'
import { getWorkoutsForPhase } from '../../data/workouts'
import { getPhaseById } from '../../data/phases'
import { getPhaseColor } from '../../utils/colorMap'
import Card from '../ui/Card'

const PHASE1_TABS = [
  { id: 'fullBodyA', label: 'Full Body A', count: 7 },
  { id: 'fullBodyB', label: 'Full Body B', count: 7 },
  { id: 'coreMobility', label: 'Core + Mobility', count: 4 },
]

export default function WorkoutView({ phaseId, onShowTips }) {
  const [activeTab, setActiveTab] = useState('fullBodyA')
  const workouts = getWorkoutsForPhase(phaseId)
  const phase = getPhaseById(phaseId)
  const color = getPhaseColor(phaseId)

  if (!workouts || workouts.note) {
    return (
      <div>
        <h2 className="section-title">Workouts</h2>
        <p className="section-subtitle">Detailed workouts for the selected phase</p>

        <Card className="p-10 text-center">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
            style={{ backgroundColor: color.hex + '20' }}
          >
            <Lock size={24} style={{ color: color.hex }} />
          </div>
          <h3 className="text-lg font-bold text-white mb-2">{phase.name}</h3>
          <p className="text-sm text-gray-400 max-w-sm mx-auto leading-relaxed">
            {workouts?.note || 'Full workout programming for this phase will be released as you approach it. Focus on mastering Phase 1 first.'}
          </p>
          <p className="text-xs text-gray-600 mt-3">
            Phase {phaseId} starts {phase.startDate}
          </p>
        </Card>
      </div>
    )
  }

  // Phase 1 has A/B/Core structure
  if (phaseId === 1) {
    const currentWorkout = workouts[activeTab]
    return (
      <div>
        <div className="flex items-center justify-between mb-1">
          <h2 className="section-title">Workouts</h2>
        </div>
        <p className="section-subtitle">{phase.shortName} · {phase.name} · Home Training</p>

        <div className="mb-6">
          <Tabs
            tabs={PHASE1_TABS}
            activeTab={activeTab}
            onChange={setActiveTab}
            accentColor={color.hex}
          />
        </div>

        <WorkoutCard
          key={activeTab}
          workout={currentWorkout}
          phaseColor={color.hex}
          onShowTips={onShowTips}
        />
      </div>
    )
  }

  // Future phases — generic view
  return (
    <div>
      <h2 className="section-title">Workouts</h2>
      <p className="section-subtitle">{phase.shortName} · {phase.name}</p>
      <Card className="p-8 text-center">
        <p className="text-gray-400 text-sm">{workouts.note}</p>
      </Card>
    </div>
  )
}
