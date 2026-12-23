import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { CalculatorInput, ImpactResult, OptimizationSuggestion } from '../types'
import { calculateImpact, getOptimizationSuggestion, applyReduction } from '../lib/calculations'
import { useWorkload } from '../context/WorkloadContext'
import { useDemoMode } from '../context/DemoModeContext'
import CalculatorForm from '../components/calculator/CalculatorForm'
import ImpactResults from '../components/calculator/ImpactResults'
import SmartSuggestionPanel from '../components/calculator/SmartSuggestionPanel'
import WaterReceiptCard from '../components/receipt/WaterReceiptCard'
import SectionHeading from '../components/common/SectionHeading'

const DEFAULT_INPUT: CalculatorInput = {
  workloadType: 'image',
  requests: 20,
  size: 'medium',
  gpuIntensity: 'medium',
}

type Stage = 'idle' | 'analyzed' | 'completed'

export default function WaterWise() {
  const navigate = useNavigate()
  const { lastReceipt, setLastReceipt } = useWorkload()
  const { demoMode } = useDemoMode()

  const [input, setInput] = useState<CalculatorInput>(DEFAULT_INPUT)
  const [stage, setStage] = useState<Stage>('idle')
  const [result, setResult] = useState<ImpactResult | null>(null)
  const [suggestion, setSuggestion] = useState<OptimizationSuggestion | null>(null)
  const [showDetailsWithReceipt, setShowDetailsWithReceipt] = useState(false)

  const wasDemoMode = useRef(false)
  useEffect(() => {
    if (demoMode && !wasDemoMode.current) {
      const demoInput: CalculatorInput = { workloadType: 'image', requests: 32, size: 'large', gpuIntensity: 'high' }
      const r = calculateImpact(demoInput)
      const s = getOptimizationSuggestion(demoInput)
      setInput(demoInput)
      setResult(r)
      setSuggestion(s)
      setLastReceipt({
        result: r,
        optimizationApplied: true,
        suggestion: s,
        finalComputeUnits: applyReduction(r.computeUnits, s.computeReductionPercent),
        finalEnergyKwh: applyReduction(r.energyKwh, s.computeReductionPercent),
        finalWaterLiters: {
          low: applyReduction(r.waterLiters.low, s.computeReductionPercent),
          mid: applyReduction(r.waterLiters.mid, s.computeReductionPercent),
          high: applyReduction(r.waterLiters.high, s.computeReductionPercent),
        },
        createdAt: Date.now(),
      })
      setStage('completed')
    }
    wasDemoMode.current = demoMode
  }, [demoMode, setLastReceipt])

  function handleAnalyze() {
    const r = calculateImpact(input)
    setResult(r)
    setSuggestion(getOptimizationSuggestion(input))
    setStage('analyzed')
    setShowDetailsWithReceipt(false)
  }

  function finalize(optimizationApplied: boolean) {
    if (!result || !suggestion) return
    const reduction = optimizationApplied ? suggestion.computeReductionPercent : 0
    setLastReceipt({
      result,
      optimizationApplied,
      suggestion,
      finalComputeUnits: applyReduction(result.computeUnits, reduction),
      finalEnergyKwh: applyReduction(result.energyKwh, reduction),
      finalWaterLiters: {
        low: applyReduction(result.waterLiters.low, reduction),
        mid: applyReduction(result.waterLiters.mid, reduction),
        high: applyReduction(result.waterLiters.high, reduction),
      },
      createdAt: Date.now(),
    })
    setStage('completed')
  }

  function handleOptimizeAgain() {
    setStage('idle')
    setResult(null)
    setSuggestion(null)
  }

  return (
    <div className="px-6 sm:px-10 lg:px-16 py-12 lg:py-16">
      <div className="mx-auto max-w-3xl mb-10">
        <SectionHeading
          title="WaterWise AI calculator"
          description="Estimate the compute, water and energy footprint of an AI workload before you run it, and see a lighter-weight alternative when one exists."
        />
      </div>

      <div className="mx-auto max-w-3xl space-y-6">
        <CalculatorForm input={input} onChange={setInput} onAnalyze={handleAnalyze} />

        {stage === 'analyzed' && result && suggestion && (
          <>
            <ImpactResults result={result} />
            <SmartSuggestionPanel
              result={result}
              suggestion={suggestion}
              onApply={() => finalize(true)}
              onContinue={() => finalize(false)}
            />
          </>
        )}

        {stage === 'completed' && lastReceipt && (
          <>
            <WaterReceiptCard
              receipt={lastReceipt}
              onOptimizeAgain={handleOptimizeAgain}
              onViewDetails={() => setShowDetailsWithReceipt((v) => !v)}
            />
            {showDetailsWithReceipt && <ImpactResults result={lastReceipt.result} />}
            <div className="text-center">
              <button onClick={() => navigate('/receipt')} className="text-sm text-aqua-400 hover:text-aqua-300">
                View this receipt on its own page →
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
