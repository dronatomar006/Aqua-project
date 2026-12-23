import { ArrowRight, Cpu } from 'lucide-react'
import { Link } from 'react-router-dom'
import { buttonClasses } from '../common/Button'
import HeroVisual from './HeroVisual'

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-6 sm:px-10 lg:px-16 pt-14 pb-20 lg:pt-24 lg:pb-28">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-16 items-center">
        <div className="animate-rise">
          <p className="text-aqua-400 text-sm font-medium tracking-wide">Aqua-Compute</p>
          <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold leading-[1.08] text-balance">
            Don't stop AI.
            <br />
            Make AI <span className="text-gradient-aqua">water-aware</span>.
          </h1>
          <p className="mt-6 text-lg text-abyss-100/70 max-w-xl leading-relaxed">
            Making the hidden water footprint of AI visible, measurable, and actionable — for every prompt,
            training run, and data center behind it.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link to="/waterwise" className={buttonClasses('primary')}>
              Explore your AI impact <ArrowRight size={18} />
            </Link>
            <Link to="/twin" className={buttonClasses('secondary')}>
              <Cpu size={18} /> View digital twin
            </Link>
          </div>
        </div>

        <HeroVisual />
      </div>
    </section>
  )
}
