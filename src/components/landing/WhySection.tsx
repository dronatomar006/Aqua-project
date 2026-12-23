import { Flame, Server, Droplets } from 'lucide-react'
import SectionHeading from '../common/SectionHeading'
import GlassCard from '../common/GlassCard'

const points = [
  {
    icon: Flame,
    title: 'Every request generates heat',
    body: 'Text, image and video generation all run on physical GPUs that convert electricity into heat as they compute — heat that has to go somewhere.',
  },
  {
    icon: Server,
    title: 'Heat needs infrastructure',
    body: 'Data centers remove that heat with cooling systems — many of which rely on evaporating water to keep racks within a safe operating range.',
  },
  {
    icon: Droplets,
    title: "That demand is invisible today",
    body: 'A user typing a prompt never sees the compute, energy or water behind it. Aqua-Compute puts simulated, labeled estimates back in view.',
  },
]

export default function WhySection() {
  return (
    <section className="px-6 sm:px-10 lg:px-16 py-20 border-t border-white/5">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          title="Why Aqua-Compute?"
          description="AI workloads generate heat and require computing infrastructure and cooling, creating resource demands that users normally cannot see."
        />

        <div className="mt-12 grid md:grid-cols-3 gap-5">
          {points.map(({ icon: Icon, title, body }) => (
            <GlassCard key={title} className="p-6">
              <div className="grid place-items-center w-10 h-10 rounded-lg bg-aqua-500/10 text-aqua-400 mb-4">
                <Icon size={20} strokeWidth={1.8} />
              </div>
              <h3 className="font-display text-lg font-medium">{title}</h3>
              <p className="mt-2 text-sm text-abyss-100/65 leading-relaxed">{body}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  )
}
