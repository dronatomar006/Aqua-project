# Aqua-Compute

"Don't Stop AI. Make AI Water-Aware." — a water-aware AI computing platform, built as a React + TypeScript + Tailwind app.

## Running it

This build environment has no internet access, so dependencies are **not** installed in this zip — you'll need to install them yourself:

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Build phases

The full brief (21 sections) is being built in phases, each delivered as its own zip so you can review and run the app incrementally. The sidebar/mobile nav already lists every planned page; pages not yet built show a "coming in phase N" placeholder.

- **Phase 1: Foundation** — project scaffold, design system (color/type tokens, glass cards, buttons), fixed sidebar + mobile nav with Demo Mode toggle, and the full landing page (hero with animated compute/water visual, stats row, "Why Aqua-Compute" section).
- **Phase 2 (this zip): WaterWise AI, Water Receipt, Smart AI Suggestions** — the interactive impact calculator (workload type, requests, size, GPU intensity → estimated compute/water/energy, impact level and confidence gauge), the Smart AI Suggestions engine that detects unnecessary compute and proposes a lighter workload without blocking the user, and the Water Receipt generated from the result (with its own `/receipt` page). Demo Mode now seeds WaterWise with a full worked example the instant it's switched on.
- **Phase 3 (this zip): AI Trend Impact, Smart Compute Routing, Smart Scheduling, Workload Priority** — a trend explorer showing simulated viral AI trends with a 14-day growth chart and a "trend → requests → compute → cooling → water" pipeline; a Smart Compute Routing page that scores four fictional data centers against water stress, energy availability, latency, capacity and cooling efficiency (weighted by workload urgency) and explains its recommendation; and a combined Scheduling page with the four Workload Priority tiers plus a 24-hour simulated conditions chart that recommends a lower-impact time window for flexible work while never delaying Critical workloads.
- **Phase 4 (this zip): Water Budget, Aqua Score, Digital Twin, Cooling Simulator, Water Source Dashboard** — an organization overview added to the Dashboard (monthly water budget with a circular gauge, daily usage bar chart against budget pace, risk level and recommendations, plus the Aqua Score sustainability scorecard with its factor breakdown); a live Data Center Digital Twin where a single workload-intensity slider drives GPU racks, a heat-glow visual, an animated cooling loop, and seven live metrics at once; and a combined Cooling page with a radar-chart comparison of four cooling methods plus a Water Source donut chart and freshwater-dependency recommendations.

  Note on navigation: the brief's section numbering has more sections (21) than the fixed 11-item sidebar in section 18. Sections without their own nav slot were folded into the page they relate to most: Smart AI Suggestions → WaterWise AI, Workload Priority → Scheduling, Water Budget & Aqua Score → Dashboard, Water Source Dashboard → Cooling. Every section from the brief is built; some just share a page with a sibling section.
- **Phase 5 (this zip): Water-Stress Map, Weather-Aware Computing, What-If Simulator** — an interactive map with green/yellow/red water-stress pins per data center and a detail panel (water stress, temperature, energy conditions, cooling efficiency, capacity, latency); a weather scenario selector (Normal / Heatwave / High Cooling Demand) that recalculates every data center's conditions and names the best alternative location for flexible workloads; and a What-If Simulator with five live controls (GPU load, workload type, data center, cooling method, execution time) comparing a fixed "before" baseline against the user's "after" configuration across water, energy, cooling load and a simulated carbon-impact figure.
- **Phase 6 (this zip, final): Analytics Dashboard + Demo Mode wiring + cleanup** — a full analytics page with Day/Week/Month/Year filters driving a combined water/energy chart, a compute-utilization area chart, a workload-distribution donut, and summary tiles for Water Saved, Optimization Percentage, WUE and average compute utilization. Demo Mode now also seeds the Digital Twin (high workload intensity), Smart Routing (a flexible training workload routed toward the most sustainable data center) and Scheduling (flexible priority with "schedule later" pre-selected) in addition to WaterWise from Phase 2. The unused `ComingSoon` placeholder and the `phase` field on nav items have been removed now that every section of the brief has a home.

All 21 content sections from the original brief are implemented. The sidebar has 11 slots (per the brief's own navigation spec); a few sections without a dedicated slot were folded into the page they relate to most — see the note below.

## Project structure

```
src/
  components/
    common/      shared UI primitives (GlassCard, Button, AnimatedCounter, Gauge, ProgressBar,
                  SegmentedControl, Slider, SectionHeading, EstimateBadge, ComingSoon)
    layout/      Sidebar, MobileNav, DemoModeToggle, Layout shell
    landing/     Hero, HeroVisual, StatsRow, WhySection, OrgOverviewSection, WaterBudgetPanel, AquaScoreCard
    calculator/  WorkloadTypeSelector, CalculatorForm, ImpactResults, SmartSuggestionPanel
    receipt/     WaterReceiptCard
    trends/      TrendCard, TrendGrowthChart, TrendPipeline
    routing/     AbstractMap, DataCenterCard
    scheduling/  PriorityCards, ConditionsChart, ScheduleRecommendation
    twin/        TwinVisual, TwinMetricsGrid
    cooling/     CoolingComparisonChart, CoolingMethodCard, WaterSourceDonut
    watermap/    WaterStressMap, DataCenterDetailPanel
    whatif/      WhatIfControls, ComparisonPanel, BeforeSummaryCard
    analytics/   UsageChart, ComputeUtilizationChart, WorkloadDistributionDonut, SummaryStats
  context/       DemoModeContext (global demo-data switch), WorkloadContext (last calculation/receipt)
  lib/           navigation.ts (nav items/routes), calculations.ts (estimation engine), trends.ts
                 (fictional trends + pipeline), dataCenters.ts (routing scoring), scheduling.ts
                 (24h conditions), priority.ts (shared priority taxonomy), waterBudget.ts,
                 aquaScore.ts, digitalTwin.ts, cooling.ts, waterSources.ts, weather.ts
                 (scenario-adjusted data centers), whatIf.ts (before/after impact calculation),
                 analytics.ts (day/week/month/year series + summary)
  pages/         one file per route (Landing, WaterWise, Receipt, ...)
  types/         shared TypeScript types
```

## Estimation logic

All simulated math lives in `src/lib/calculations.ts`:
- `calculateImpact(input)` — turns a workload type/requests/size/GPU intensity into estimated compute, a water range, energy, an impact level, and a confidence percentage.
- `getOptimizationSuggestion(input)` — the Smart AI Suggestions engine; detects patterns like many image/video generations or large training runs and proposes a lighter-weight alternative with an estimated compute reduction.
- `applyReduction(value, percent)` — applies that reduction to any figure, used to compute the "optimized" numbers shown in the suggestion panel and the final Water Receipt.

Nothing here is a real measurement — every figure is clearly labeled with the shared `EstimateBadge` component, per the brief's requirement to avoid presenting simulated values as real ones.

## Design system

- **Color**: deep navy/abyss backgrounds (`#050B14` → `#123049`) with an aqua/cyan accent (`#22D3EE`, `#5EEAD4`) — see `tailwind.config.js`.
- **Type**: Space Grotesk for display/headings, Inter for body and UI text.
- **Surfaces**: `.glass` / `.glass-strong` utility classes (in `src/index.css`) give the glassmorphism panels used everywhere.
- All simulated environmental figures are marked with the shared `EstimateBadge` component — see section 20/21 of the brief on labeling estimates honestly.
