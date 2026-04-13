import { Target, Camera, Scale, Ruler } from 'lucide-react'
import Card from '../ui/Card'

const METRICS = [
  {
    icon: Scale,
    label: 'Weigh-ins',
    value: 'Daily',
    detail: 'Morning, after bathroom, before eating. Track weekly average — ignore daily swings.',
    color: '#3B82F6',
  },
  {
    icon: Camera,
    label: 'Progress Photos',
    value: 'Every 4 weeks',
    detail: 'Front + side shot. Same lighting, same time of day. Don\'t rely on mirror perception.',
    color: '#8B5CF6',
  },
  {
    icon: Ruler,
    label: 'Measurements',
    value: 'Take today',
    detail: 'Waist at navel · Chest at widest · Left upper arm flexed. These are your baseline numbers.',
    color: '#F97316',
    highlight: true,
  },
  {
    icon: Target,
    label: 'Protein Target',
    value: '130–140 g/day',
    detail: 'Non-negotiable for recomp. Everything else is secondary. Diet protocol starts Phase 2.',
    color: '#10B981',
  },
]

export default function MetricsSummary() {
  return (
    <div>
      <h2 className="section-title">Tracking Protocol</h2>
      <p className="section-subtitle">What to measure, and how to measure it correctly</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {METRICS.map((m) => {
          const Icon = m.icon
          return (
            <Card
              key={m.label}
              className={`p-4 ${m.highlight ? 'ring-1 ring-orange-500/30' : ''}`}
              phaseColor={m.highlight ? m.color : null}
            >
              <div className="flex items-start gap-3">
                <div
                  className="p-2 rounded-lg flex-shrink-0 mt-0.5"
                  style={{ backgroundColor: m.color + '20' }}
                >
                  <Icon size={16} style={{ color: m.color }} />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] text-gray-500 uppercase tracking-wider font-medium mb-0.5">{m.label}</p>
                  <p className="text-sm font-bold text-white mb-1.5">{m.value}</p>
                  <p className="text-[11px] text-gray-500 leading-relaxed">{m.detail}</p>
                </div>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
