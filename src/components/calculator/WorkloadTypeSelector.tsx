import { MessageSquare, Image, Video, Dumbbell, Database } from 'lucide-react'
import type { WorkloadType } from '../../types'
import { WORKLOAD_LABELS } from '../../lib/calculations'

const ICONS: Record<WorkloadType, typeof MessageSquare> = {
  text: MessageSquare,
  image: Image,
  video: Video,
  training: Dumbbell,
  data: Database,
}

const ORDER: WorkloadType[] = ['text', 'image', 'video', 'training', 'data']

export default function WorkloadTypeSelector({
  value,
  onChange,
}: {
  value: WorkloadType
  onChange: (v: WorkloadType) => void
}) {
  return (
    <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5">
      {ORDER.map((type) => {
        const Icon = ICONS[type]
        const active = value === type
        return (
          <button
            key={type}
            type="button"
            onClick={() => onChange(type)}
            className={`flex flex-col items-center gap-2 rounded-xl px-2 py-4 text-center transition-all border ${
              active
                ? 'bg-aqua-500/10 border-aqua-500/40 text-aqua-400'
                : 'border-white/10 text-abyss-100/60 hover:text-white hover:border-white/20'
            }`}
          >
            <Icon size={20} strokeWidth={1.8} />
            <span className="text-xs leading-tight">{WORKLOAD_LABELS[type]}</span>
          </button>
        )
      })}
    </div>
  )
}
