import SectionHeading from '../common/SectionHeading'
import WaterBudgetPanel from './WaterBudgetPanel'
import AquaScoreCard from './AquaScoreCard'

export default function OrgOverviewSection() {
  return (
    <section className="px-6 sm:px-10 lg:px-16 py-20 border-t border-white/5">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          title="Your organization, at a glance"
          description="A simulated view of how an organization's AI usage tracks against its water budget and overall Aqua Score."
        />

        <div className="mt-10 grid lg:grid-cols-[1.4fr_1fr] gap-6 items-start">
          <WaterBudgetPanel />
          <AquaScoreCard />
        </div>
      </div>
    </section>
  )
}
