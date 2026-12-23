import { useNavigate } from 'react-router-dom'
import { Receipt as ReceiptIcon } from 'lucide-react'
import { useWorkload } from '../context/WorkloadContext'
import WaterReceiptCard from '../components/receipt/WaterReceiptCard'
import ImpactResults from '../components/calculator/ImpactResults'
import GlassCard from '../components/common/GlassCard'
import SectionHeading from '../components/common/SectionHeading'
import { buttonClasses } from '../components/common/Button'
import { useState } from 'react'

export default function Receipt() {
  const navigate = useNavigate()
  const { lastReceipt } = useWorkload()
  const [showDetails, setShowDetails] = useState(false)

  return (
    <div className="px-6 sm:px-10 lg:px-16 py-12 lg:py-16">
      <div className="mx-auto max-w-3xl mb-10">
        <SectionHeading title="Water Receipt" description="A record of your most recent WaterWise AI calculation." />
      </div>

      <div className="mx-auto max-w-3xl space-y-6">
        {lastReceipt ? (
          <>
            <WaterReceiptCard
              receipt={lastReceipt}
              onOptimizeAgain={() => navigate('/waterwise')}
              onViewDetails={() => setShowDetails((v) => !v)}
            />
            {showDetails && <ImpactResults result={lastReceipt.result} />}
          </>
        ) : (
          <GlassCard className="p-10 text-center">
            <div className="grid place-items-center w-14 h-14 rounded-2xl bg-aqua-500/10 text-aqua-400 mx-auto mb-5">
              <ReceiptIcon size={26} strokeWidth={1.8} />
            </div>
            <h1 className="font-display text-xl font-semibold">No receipt yet</h1>
            <p className="mt-2 text-abyss-100/60">Run a calculation in WaterWise AI to generate your first Water Receipt.</p>
            <button onClick={() => navigate('/waterwise')} className={`${buttonClasses('primary')} mt-6`}>
              Go to WaterWise AI
            </button>
          </GlassCard>
        )}
      </div>
    </div>
  )
}
