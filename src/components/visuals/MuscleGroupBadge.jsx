import Badge from '../ui/Badge'
import { getMuscleColor } from '../../utils/colorMap'

const muscleColorMap = {
  chest:     'red',
  back:      'blue',
  legs:      'emerald',
  glutes:    'pink',
  core:      'amber',
  shoulders: 'violet',
  triceps:   'cyan',
  biceps:    'orange',
}

export default function MuscleGroupBadge({ muscle, size = 'xs' }) {
  const color = muscleColorMap[muscle] || 'gray'
  const label = muscle.charAt(0).toUpperCase() + muscle.slice(1)
  return <Badge color={color} size={size}>{label}</Badge>
}
