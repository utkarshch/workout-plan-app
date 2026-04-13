export const PHASE_COLORS = {
  1: { hex: '#3B82F6', bg: 'bg-blue-500',   text: 'text-blue-400',   border: 'border-blue-500',   ring: 'ring-blue-500',   light: 'bg-blue-500/10',   name: 'blue' },
  2: { hex: '#8B5CF6', bg: 'bg-violet-500', text: 'text-violet-400', border: 'border-violet-500', ring: 'ring-violet-500', light: 'bg-violet-500/10', name: 'violet' },
  3: { hex: '#F97316', bg: 'bg-orange-500', text: 'text-orange-400', border: 'border-orange-500', ring: 'ring-orange-500', light: 'bg-orange-500/10', name: 'orange' },
  4: { hex: '#10B981', bg: 'bg-emerald-500',text: 'text-emerald-400',border: 'border-emerald-500',ring: 'ring-emerald-500',light: 'bg-emerald-500/10',name: 'emerald' },
  5: { hex: '#F43F5E', bg: 'bg-rose-500',   text: 'text-rose-400',   border: 'border-rose-500',   ring: 'ring-rose-500',   light: 'bg-rose-500/10',   name: 'rose' },
}

export const MUSCLE_COLORS = {
  chest:     { hex: '#EF4444', bg: 'bg-red-500/20',     text: 'text-red-400',     border: 'border-red-500/30' },
  back:      { hex: '#3B82F6', bg: 'bg-blue-500/20',    text: 'text-blue-400',    border: 'border-blue-500/30' },
  legs:      { hex: '#10B981', bg: 'bg-emerald-500/20', text: 'text-emerald-400', border: 'border-emerald-500/30' },
  glutes:    { hex: '#EC4899', bg: 'bg-pink-500/20',    text: 'text-pink-400',    border: 'border-pink-500/30' },
  core:      { hex: '#F59E0B', bg: 'bg-amber-500/20',   text: 'text-amber-400',   border: 'border-amber-500/30' },
  shoulders: { hex: '#8B5CF6', bg: 'bg-violet-500/20',  text: 'text-violet-400',  border: 'border-violet-500/30' },
  triceps:   { hex: '#06B6D4', bg: 'bg-cyan-500/20',    text: 'text-cyan-400',    border: 'border-cyan-500/30' },
  biceps:    { hex: '#F97316', bg: 'bg-orange-500/20',  text: 'text-orange-400',  border: 'border-orange-500/30' },
}

export const TAG_COLORS = {
  strength: { bg: 'bg-blue-500/15', text: 'text-blue-300', border: 'border-blue-500/30' },
  recovery: { bg: 'bg-green-500/15', text: 'text-green-300', border: 'border-green-500/30' },
  active:   { bg: 'bg-amber-500/15', text: 'text-amber-300', border: 'border-amber-500/30' },
  rest:     { bg: 'bg-gray-500/15',  text: 'text-gray-400',  border: 'border-gray-500/30' },
}

export const getPhaseColor = (phaseId) => PHASE_COLORS[phaseId] || PHASE_COLORS[1]
export const getMuscleColor = (muscle) => MUSCLE_COLORS[muscle] || MUSCLE_COLORS.core
export const getTagColor = (tag) => TAG_COLORS[tag] || TAG_COLORS.strength
