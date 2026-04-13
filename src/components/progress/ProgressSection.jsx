import { TrendingDown } from 'lucide-react'
import Card from '../ui/Card'
import PhaseProgressBar from './PhaseProgressBar'
import TransformationChart from './TransformationChart'
import { PHASES } from '../../data/phases'

export default function ProgressSection({ activePhaseId }) {
  return (
    <div>
      <h2 className="section-title">Progress</h2>
      <p className="section-subtitle">Phase completion and transformation projection</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Phase progress */}
        <Card className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-blue-500/15 flex items-center justify-center">
              <TrendingDown size={16} className="text-blue-400" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">Phase Progress</h3>
              <p className="text-[11px] text-gray-500">9-month program overview</p>
            </div>
          </div>

          <div className="divide-y divide-white/[0.04]">
            {PHASES.map((phase) => (
              <PhaseProgressBar
                key={phase.id}
                phase={phase}
                activePhaseId={activePhaseId}
              />
            ))}
          </div>
        </Card>

        {/* Transformation chart */}
        <Card className="p-5">
          <TransformationChart />
        </Card>
      </div>

      {/* Key targets grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
        {[
          { label: 'Goal Body Fat', value: '13–15%', sub: 'By end of Phase 4', color: '#10B981' },
          { label: 'Protein Daily', value: '130–140g', sub: 'Non-negotiable', color: '#3B82F6' },
          { label: 'Calorie Deficit', value: '300–500', sub: 'kcal below TDEE', color: '#F97316' },
          { label: 'Program End', value: 'Jan 2027', sub: 'Phase 5 complete', color: '#F43F5E' },
        ].map((t) => (
          <Card key={t.label} className="p-4">
            <p className="text-[10px] text-gray-600 uppercase tracking-wider font-medium mb-0.5">{t.label}</p>
            <p className="text-lg font-bold" style={{ color: t.color }}>{t.value}</p>
            <p className="text-[10px] text-gray-600 mt-0.5">{t.sub}</p>
          </Card>
        ))}
      </div>
    </div>
  )
}
