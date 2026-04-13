import { Lightbulb } from 'lucide-react'

export default function TipsBadge({ formCue, accentColor = '#3B82F6' }) {
  if (!formCue) return null
  return (
    <div
      className="flex gap-2 p-2.5 rounded-lg mt-2"
      style={{ backgroundColor: accentColor + '10', borderLeft: `2px solid ${accentColor}40` }}
    >
      <Lightbulb size={12} className="flex-shrink-0 mt-0.5" style={{ color: accentColor }} />
      <p className="text-[11px] text-gray-400 italic leading-relaxed">{formCue}</p>
    </div>
  )
}
