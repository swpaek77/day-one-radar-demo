export type CompanyStage = 'seed' | 'series-a' | 'scale-up'

export type RoleTrack = 'product-engineer' | 'designer' | 'marketer' | 'operator'

export type WorkflowMode = 'guided' | 'fast-track' | 'concierge'

export type ChecklistStatus = 'todo' | 'doing' | 'done'

export type MilestoneTone = 'calm' | 'focus' | 'stretch'

export interface ChecklistItem {
  id: string
  title: string
  detail: string
  owner: string
  status: ChecklistStatus
}

export interface DayPlan {
  day: number
  label: string
  objective: string
  focus: string
  tone: MilestoneTone
  checklist: ChecklistItem[]
}

export interface PlanInputs {
  companyName: string
  hireName: string
  teamName: string
  roleTrack: RoleTrack
  companyStage: CompanyStage
  workflowMode: WorkflowMode
  managerIntensity: number
  toolingMaturity: number
  asyncReadiness: number
  startDate: string
  highlights: string[]
}

export interface SignalMetric {
  id: string
  label: string
  value: number
  caption: string
}

export interface GeneratedPlan {
  title: string
  subtitle: string
  summary: string
  outcomes: string[]
  rituals: string[]
  signals: SignalMetric[]
  highlights: string[]
  days: DayPlan[]
}
