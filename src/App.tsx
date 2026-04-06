import { useEffect, useState } from 'react'
import { ControlPanel } from './components/ControlPanel'
import { HeroPanel } from './components/HeroPanel'
import { PlanTimeline } from './components/PlanTimeline'
import { SignalStrip } from './components/SignalStrip'
import {
  defaultPlanInputs,
  generatePlan,
  highlightSuggestions,
} from './lib/generatePlan'
import type {
  ChecklistStatus,
  DayPlan,
  GeneratedPlan,
  PlanInputs,
} from './types'

const STORAGE_KEY = 'day-one-radar-state'

type ProgressMap = Record<string, ChecklistStatus>

interface StoredState {
  inputs: PlanInputs
  progress: ProgressMap
}

function loadState(): StoredState {
  if (typeof window === 'undefined') {
    return { inputs: defaultPlanInputs, progress: {} }
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)

    if (!raw) {
      return { inputs: defaultPlanInputs, progress: {} }
    }

    const parsed = JSON.parse(raw) as Partial<StoredState>

    return {
      inputs: {
        ...defaultPlanInputs,
        ...(parsed.inputs ?? {}),
        highlights: Array.isArray(parsed.inputs?.highlights)
          ? parsed.inputs.highlights
          : defaultPlanInputs.highlights,
      },
      progress:
        parsed.progress && typeof parsed.progress === 'object'
          ? parsed.progress
          : {},
    }
  } catch {
    return { inputs: defaultPlanInputs, progress: {} }
  }
}

function mergeChecklistProgress(days: DayPlan[], progress: ProgressMap): DayPlan[] {
  return days.map((day) => ({
    ...day,
    checklist: day.checklist.map((item) => ({
      ...item,
      status: progress[item.id] ?? item.status,
    })),
  }))
}

function applyProgress(plan: GeneratedPlan, progress: ProgressMap): GeneratedPlan {
  return {
    ...plan,
    days: mergeChecklistProgress(plan.days, progress),
  }
}

function getCompletionRatio(plan: GeneratedPlan) {
  const items = plan.days.flatMap((day) => day.checklist)

  if (!items.length) {
    return 0
  }

  const doneCount = items.filter((item) => item.status === 'done').length
  return doneCount / items.length
}

function App() {
  const [state, setState] = useState<StoredState>(() => loadState())

  const plan = applyProgress(generatePlan(state.inputs), state.progress)
  const completionRatio = getCompletionRatio(plan)

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  const handleInputChange = <K extends keyof PlanInputs>(
    key: K,
    value: PlanInputs[K],
  ) => {
    setState((current) => ({
      ...current,
      inputs: {
        ...current.inputs,
        [key]: value,
      },
    }))
  }

  const handleToggleHighlight = (highlight: string) => {
    setState((current) => {
      const currentHighlights = current.inputs.highlights
      const nextHighlights = currentHighlights.includes(highlight)
        ? currentHighlights.filter((item) => item !== highlight)
        : [...currentHighlights, highlight]

      return {
        ...current,
        inputs: {
          ...current.inputs,
          highlights: nextHighlights,
        },
      }
    })
  }

  const handleChecklistStatusChange = (
    _day: number,
    checklistId: string,
    status: ChecklistStatus,
  ) => {
    setState((current) => ({
      ...current,
      progress: {
        ...current.progress,
        [checklistId]: status,
      },
    }))
  }

  const handleReset = () => {
    setState({
      inputs: defaultPlanInputs,
      progress: {},
    })
  }

  return (
    <main className="app-shell">
      <HeroPanel plan={plan} completionRatio={completionRatio} />

      <div className="dashboard-grid">
        <ControlPanel
          inputs={state.inputs}
          highlightSuggestions={highlightSuggestions}
          onInputChange={handleInputChange}
          onToggleHighlight={handleToggleHighlight}
          onReset={handleReset}
        />
        <SignalStrip plan={plan} />
      </div>

      <PlanTimeline
        days={plan.days}
        onChecklistStatusChange={handleChecklistStatusChange}
      />
    </main>
  )
}

export default App
