import type {
  ChecklistItem,
  CompanyStage,
  MilestoneTone,
  RoleTrack,
  WorkflowMode,
} from '../types'

export interface RoleBlueprint {
  name: string
  titleSuffix: string
  focus: string
  outcomeNoun: string
  ritualNoun: string
  signalNoun: string
  defaultHighlights: string[]
  objectives: string[]
  checklist: ChecklistItem[]
}

export interface StageBlueprint {
  name: string
  pace: string
  guardrail: string
  planningStyle: string
  objectiveSuffix: string
}

export interface WorkflowBlueprint {
  name: string
  cadence: string
  docStyle: string
  syncStyle: string
  tone: MilestoneTone
}

export const highlightSuggestions: string[] = [
  '첫날에 역할 기대치와 성공 기준을 정리한다',
  '실행 흐름을 문서와 협업 도구로 단순화한다',
  '의사결정이 늦어지지 않도록 체크인을 고정한다',
  '작은 성공을 빠르게 보여줄 핵심 플로우를 고른다',
  '팀 리듬을 맞추기 위해 회의보다 비동기 업데이트를 우선한다',
  '운영 품질을 위해 피드백 수집과 정리를 습관화한다',
]

export const roleBlueprints: Record<RoleTrack, RoleBlueprint> = {
  'product-engineer': {
    name: '제품 엔지니어',
    titleSuffix: '실행 플랜',
    focus: '제품을 직접 만들고 빠르게 검증하는 흐름',
    outcomeNoun: '핵심 플로우',
    ritualNoun: '제품 점검',
    signalNoun: '완료 속도',
    defaultHighlights: [
      '핵심 사용자 흐름을 하루 안에 손댈 수 있게 만든다',
      '개발과 검증을 같은 주기에 묶는다',
      '작은 배포 단위를 자주 만든다',
    ],
    objectives: [
      '문제 정의와 성공 기준을 한 페이지로 정리한다',
      '핵심 플로우를 구현하고 바로 검증한다',
      '운영 기준과 다음 우선순위를 고정한다',
    ],
    checklist: [
      {
        id: 'align',
        title: '문제와 성공 기준 정렬',
        detail: '사용자 문제, 성과 기준, 기대 응답 시간을 한 문장으로 맞춘다',
        owner: '팀 리드',
        status: 'todo',
      },
      {
        id: 'ship',
        title: '핵심 플로우 1개 실행',
        detail: '가장 중요한 사용 흐름을 실제 입력으로 끝까지 시도한다',
        owner: '제품 엔지니어',
        status: 'todo',
      },
      {
        id: 'review',
        title: '검증 결과 공유',
        detail: '막힌 지점과 빠른 개선점을 같은 날 정리한다',
        owner: '팀',
        status: 'todo',
      },
    ],
  },
  designer: {
    name: '디자이너',
    titleSuffix: '온보딩 플랜',
    focus: '메시지와 화면 구조를 한 번에 정리하는 흐름',
    outcomeNoun: '사용자 경험',
    ritualNoun: '디자인 점검',
    signalNoun: '이해도',
    defaultHighlights: [
      '첫 화면에서 무엇을 해야 하는지 즉시 보이게 만든다',
      '카피와 시각 구조를 같은 톤으로 맞춘다',
      '반복되는 인터랙션을 패턴으로 묶는다',
    ],
    objectives: [
      '브랜드 톤과 화면 구조를 먼저 고정한다',
      '핵심 정보 계층을 재배치한다',
      '실사용 피드백을 반영해 표현을 다듬는다',
    ],
    checklist: [
      {
        id: 'tone',
        title: '톤 앤 매너 정리',
        detail: '온보딩 화면과 안내 문구의 기준을 맞춘다',
        owner: '디자이너',
        status: 'todo',
      },
      {
        id: 'flow',
        title: '주요 화면 흐름 점검',
        detail: '사용자가 다음 행동을 쉽게 찾는지 확인한다',
        owner: '디자이너',
        status: 'todo',
      },
      {
        id: 'feedback',
        title: '피드백 반영',
        detail: '문구와 시각 우선순위를 정리한다',
        owner: '팀',
        status: 'todo',
      },
    ],
  },
  marketer: {
    name: '마케터',
    titleSuffix: '실행 플랜',
    focus: '메시지, 채널, 검증 루프를 빠르게 맞추는 흐름',
    outcomeNoun: '메시지',
    ritualNoun: '채널 점검',
    signalNoun: '반응률',
    defaultHighlights: [
      '타깃 메시지를 짧고 명확하게 만든다',
      '채널별 반응을 빠르게 비교한다',
      '반복 가능한 배포·공유 리듬을 만든다',
    ],
    objectives: [
      '핵심 타깃과 문구를 한 번에 정리한다',
      '채널별 반응을 수집해 우선순위를 정한다',
      '다음 실험을 설계한다',
    ],
    checklist: [
      {
        id: 'message',
        title: '핵심 메시지 정리',
        detail: '한 문장 가치 제안을 만든다',
        owner: '마케터',
        status: 'todo',
      },
      {
        id: 'channel',
        title: '채널 테스트',
        detail: '반응이 빠른 채널 1~2개를 비교한다',
        owner: '마케터',
        status: 'todo',
      },
      {
        id: 'loop',
        title: '실험 루프 정리',
        detail: '다음 주 실험 기준을 적어둔다',
        owner: '팀',
        status: 'todo',
      },
    ],
  },
  operator: {
    name: '오퍼레이터',
    titleSuffix: '운영 플랜',
    focus: '프로세스와 기준을 정리해 실행 품질을 올리는 흐름',
    outcomeNoun: '운영 기준',
    ritualNoun: '운영 점검',
    signalNoun: '정합성',
    defaultHighlights: [
      '반복 업무를 한 번에 정리한다',
      '팀이 같은 기준으로 움직이게 만든다',
      '문서와 실제 실행의 차이를 줄인다',
    ],
    objectives: [
      '업무 흐름과 책임 범위를 정리한다',
      '운영 기준과 승인선을 고정한다',
      '다음 주에 필요한 자동화를 정리한다',
    ],
    checklist: [
      {
        id: 'process',
        title: '업무 흐름 정리',
        detail: '반복 업무와 담당자를 맞춘다',
        owner: '오퍼레이터',
        status: 'todo',
      },
      {
        id: 'standard',
        title: '운영 기준 고정',
        detail: '승인 기준과 보고 주기를 명시한다',
        owner: '팀 리드',
        status: 'todo',
      },
      {
        id: 'automation',
        title: '자동화 후보 정리',
        detail: '다음에 줄일 수 있는 수작업을 적는다',
        owner: '팀',
        status: 'todo',
      },
    ],
  },
}

export const stageBlueprints: Record<CompanyStage, StageBlueprint> = {
  seed: {
    name: '시드 단계',
    pace: '빠르게 만들고 바로 배우는',
    guardrail: '범위를 작게 유지하고 방향을 자주 확인한다',
    planningStyle: '짧은 주기로 실험하고 교정한다',
    objectiveSuffix: '초기 가설 검증',
  },
  'series-a': {
    name: '시리즈 A 단계',
    pace: '속도와 반복 가능성을 같이 챙기는',
    guardrail: '핵심 기준을 문서화해 흔들리지 않게 한다',
    planningStyle: '실행과 재현성을 동시에 맞춘다',
    objectiveSuffix: '재현 가능한 실행',
  },
  'scale-up': {
    name: '스케일업 단계',
    pace: '조율과 실행을 동시에 맞추는',
    guardrail: '의사결정선을 명확히 두고 혼선을 줄인다',
    planningStyle: '조직 간 정합성을 우선한다',
    objectiveSuffix: '조직 정합성 강화',
  },
}

export const workflowBlueprints: Record<WorkflowMode, WorkflowBlueprint> = {
  guided: {
    name: '가이드형',
    cadence: '주 2회 점검과 데일리 정리를 기본으로 둔다',
    docStyle: '짧은 문서와 체크리스트로 진행 상태를 남긴다',
    syncStyle: '짧은 동기화로 방향을 맞춘다',
    tone: 'focus',
  },
  'fast-track': {
    name: '고속 실행형',
    cadence: '핵심 결정만 남기고 실행 속도를 우선한다',
    docStyle: '필수 기준만 기록하고 나머지는 바로 실험한다',
    syncStyle: '필요한 사람만 짧게 붙는다',
    tone: 'stretch',
  },
  concierge: {
    name: '컨시어지형',
    cadence: '요청과 응답을 촘촘히 맞추며 정리한다',
    docStyle: '상세한 기록과 상태 공유를 유지한다',
    syncStyle: '상황 공유를 자주 하고 맥락을 넓게 맞춘다',
    tone: 'calm',
  },
}

export const dayLabels = [
  '1일차',
  '2일차',
  '3일차',
  '4일차',
  '5일차',
]
