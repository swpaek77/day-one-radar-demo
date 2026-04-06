import {
  dayLabels,
  highlightSuggestions,
  roleBlueprints,
  stageBlueprints,
  workflowBlueprints,
} from '../data/planBlueprints'
import type {
  ChecklistItem,
  DayPlan,
  GeneratedPlan,
  MilestoneTone,
  PlanInputs,
  SignalMetric,
} from '../types'

export { highlightSuggestions } from '../data/planBlueprints'

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value))

const dedupe = (items: string[]) => {
  const seen = new Set<string>()
  return items.filter((item) => {
    const key = item.trim()
    if (!key || seen.has(key)) return false
    seen.add(key)
    return true
  })
}

const parseIsoDate = (iso: string) => {
  const [year, month, day] = iso.split('-').map(Number)
  return { year, month, day }
}

const addDaysIso = (iso: string, offset: number) => {
  const { year, month, day } = parseIsoDate(iso)
  const date = new Date(Date.UTC(year, month - 1, day))
  date.setUTCDate(date.getUTCDate() + offset)
  const nextYear = date.getUTCFullYear()
  const nextMonth = String(date.getUTCMonth() + 1).padStart(2, '0')
  const nextDay = String(date.getUTCDate()).padStart(2, '0')
  return `${nextYear}-${nextMonth}-${nextDay}`
}

const formatKoreanDate = (iso: string) => {
  const { year, month, day } = parseIsoDate(iso)
  const date = new Date(Date.UTC(year, month - 1, day))
  const weekday = ['일', '월', '화', '수', '목', '금', '토'][date.getUTCDay()]
  return `${month}월 ${day}일(${weekday})`
}

const pickTone = (
  baseTone: MilestoneTone,
  intensity: number,
  tooling: number,
  asyncReadiness: number,
  dayIndex: number,
): MilestoneTone => {
  if (intensity >= 75 && dayIndex <= 2) return 'stretch'
  if (tooling >= 70 && asyncReadiness >= 70 && dayIndex >= 3) return 'calm'
  if (baseTone === 'calm') return dayIndex <= 1 ? 'calm' : 'focus'
  if (baseTone === 'stretch') return dayIndex === 4 ? 'focus' : 'stretch'
  return dayIndex === 0 ? 'focus' : 'calm'
}

const signalValue = (base: number, manager: number, tooling: number, asyncReadiness: number) =>
  clamp(Math.round(base + manager * 0.28 + tooling * 0.24 + asyncReadiness * 0.18), 0, 100)

const signalLabel = (
  roleSignalNoun: string,
  managerIntensity: number,
  toolingMaturity: number,
  asyncReadiness: number,
) => {
  if (managerIntensity >= toolingMaturity && managerIntensity >= asyncReadiness) {
    return `${roleSignalNoun} 실행 리듬`
  }
  if (toolingMaturity >= asyncReadiness) {
    return `${roleSignalNoun} 도구 정착도`
  }
  return `${roleSignalNoun} 비동기 준비도`
}

const buildChecklist = (
  baseItems: ChecklistItem[],
  day: number,
  planTitle: string,
  dayFocus: string,
  intensity: number,
  tooling: number,
  asyncReadiness: number,
): ChecklistItem[] => {
  const prefix = dayLabels[day]
  const check1: ChecklistItem = {
    id: `${day + 1}-align`,
    title: `${prefix} 목표 정렬`,
    detail: `${planTitle}의 ${dayFocus}가 오늘 끝나면 무엇이 달라지는지 확인한다`,
    owner: '팀 리드',
    status: day === 0 ? 'doing' : 'todo',
  }

  const check2: ChecklistItem = {
    id: `${day + 1}-exec`,
    title: `${prefix} 실행`,
    detail: `${baseItems[day % baseItems.length]?.detail ?? '핵심 작업을 수행한다'}`,
    owner: baseItems[day % baseItems.length]?.owner ?? '팀',
    status: day < 2 ? 'doing' : 'todo',
  }

  const check3: ChecklistItem = {
    id: `${day + 1}-review`,
    title: `${prefix} 검토`,
    detail:
      asyncReadiness >= 65
        ? '비동기 메모로 결과와 다음 액션을 남긴다'
        : tooling >= 65
          ? '도구 기록을 확인해 누락을 줄인다'
          : intensity >= 65
            ? '짧은 동기화로 즉시 교정한다'
            : '핵심 발견만 간단히 정리한다',
    owner: '팀',
    status: day === 4 ? 'doing' : 'todo',
  }

  return [check1, check2, check3]
}

const metricCaption = (
  managerIntensity: number,
  toolingMaturity: number,
  asyncReadiness: number,
  workflow: string,
) => {
  if (asyncReadiness >= 70) {
    return `${workflow} 기준으로 비동기 정리 비중을 높인다`
  }
  if (toolingMaturity >= 70) {
    return '도구에 기록이 남아 재현성과 검토 속도를 높인다'
  }
  if (managerIntensity >= 70) {
    return '자주 확인하되 결정 기준을 단순하게 유지한다'
  }
  return '필요한 것만 기록해서 실행 속도를 유지한다'
}

export const defaultPlanInputs: PlanInputs = {
  companyName: '새로운 팀',
  hireName: '신규 합류자',
  teamName: '제품팀',
  roleTrack: 'product-engineer',
  companyStage: 'seed',
  workflowMode: 'guided',
  managerIntensity: 60,
  toolingMaturity: 55,
  asyncReadiness: 58,
  startDate: '2026-04-06',
  highlights: ['핵심 플로우를 빨리 검증한다'],
}

export function generatePlan(inputs: PlanInputs): GeneratedPlan {
  const role =
    roleBlueprints[inputs.roleTrack] ?? roleBlueprints['product-engineer']
  const stage = stageBlueprints[inputs.companyStage] ?? stageBlueprints.seed
  const workflow =
    workflowBlueprints[inputs.workflowMode] ?? workflowBlueprints.guided

  const highlights = dedupe([
    ...inputs.highlights,
    ...highlightSuggestions,
    ...role.defaultHighlights,
  ]).slice(0, 5)

  const summary = [
    `${inputs.companyName} ${inputs.teamName}에서 ${inputs.hireName}가 ${role.focus}을 바로 시작할 수 있도록`,
    `${stage.name} 기준의 ${stage.pace} 리듬과 ${workflow.name} 운영 방식을 맞춘`,
    `${stage.objectiveSuffix} 중심의 5일 온보딩 플랜이다.`,
  ].join(' ')

  const outcomes = dedupe([
    `${role.outcomeNoun} 1개를 끝까지 실행해 기준을 만든다`,
    `${stage.name}에 맞는 협업 리듬을 정착시킨다`,
    `${workflow.cadence}에 맞춰 보고와 의사결정 방식을 고정한다`,
    `${inputs.hireName}가 스스로 다음 행동을 찾을 수 있는 운영 장치를 만든다`,
  ])

  const rituals = dedupe([
    `${role.ritualNoun}은 매일 같은 시간에 10분만 점검한다`,
    `${workflow.syncStyle}를 통해 막힌 지점을 바로 공유한다`,
    `${stage.guardrail}를 매 회의 시작 전에 확인한다`,
    `${workflow.docStyle}을 기준으로 결과를 남긴다`,
  ])

  const manager = clamp(inputs.managerIntensity, 0, 100)
  const tooling = clamp(inputs.toolingMaturity, 0, 100)
  const asyncReadiness = clamp(inputs.asyncReadiness, 0, 100)

  const signals: SignalMetric[] = [
    {
      id: 'manager-intensity',
      label: '관리 밀도',
      value: signalValue(35, manager, tooling, asyncReadiness),
      caption: metricCaption(manager, tooling, asyncReadiness, workflow.name),
    },
    {
      id: 'tooling-maturity',
      label: signalLabel(role.signalNoun, manager, tooling, asyncReadiness),
      value: signalValue(30, tooling, manager, asyncReadiness),
      caption:
        tooling >= 70
          ? '자동화와 기록을 붙여 반복 작업을 줄인다'
          : '필요한 도구만 정리해 실행 장애를 줄인다',
    },
    {
      id: 'async-readiness',
      label: '비동기 정렬도',
      value: signalValue(25, asyncReadiness, tooling, manager),
      caption:
        asyncReadiness >= 70
          ? '문서와 업데이트만으로도 팀이 움직이게 만든다'
          : '짧은 동기화와 문서를 함께 사용해 혼선을 줄인다',
    },
  ]

  const days: DayPlan[] = dayLabels.map((label, dayIndex) => {
    const date = addDaysIso(inputs.startDate, dayIndex)
    const tone = pickTone(workflow.tone, manager, tooling, asyncReadiness, dayIndex)
    const objective = [
      `${label} - ${formatKoreanDate(date)}`,
      dayIndex === 0
        ? `${inputs.hireName}와 ${inputs.companyName}의 기대치를 맞춘다`
        : dayIndex === 1
          ? `${role.outcomeNoun}을 실제 입력으로 다듬는다`
          : dayIndex === 2
            ? `${stage.objectiveSuffix} 관점에서 첫 결과를 만든다`
            : dayIndex === 3
              ? `운영 기준을 문서와 도구에 붙인다`
              : '다음 주 실행 우선순위를 고정한다',
    ].join(' ')

    const focus = [
      role.objectives[dayIndex % role.objectives.length],
      dayIndex < 2
        ? '방향보다 실행 기준을 더 선명하게 잡는다'
        : asyncReadiness >= 65
          ? '동기화보다 기록을 우선한다'
          : tooling >= 65
            ? '도구 상태와 실제 진행을 맞춰본다'
            : '짧은 점검으로 흐름을 유지한다',
    ].join(' ')

    return {
      day: dayIndex + 1,
      label: `${label} · ${formatKoreanDate(date)}`,
      objective,
      focus,
      tone,
      checklist: buildChecklist(
        role.checklist,
        dayIndex,
        `${inputs.teamName} ${role.name}`,
        focus,
        manager,
        tooling,
        asyncReadiness,
      ),
    }
  })

  return {
    title: `${inputs.companyName} ${role.name} ${stage.name} ${role.titleSuffix}`,
    subtitle: `${inputs.hireName}가 ${stage.pace} 방식으로 ${role.focus}을 익히고, ${workflow.name} 운영 리듬에 들어가도록 설계한 플랜`,
    summary,
    outcomes,
    rituals,
    signals,
    highlights,
    days,
  }
}
