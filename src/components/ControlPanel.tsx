import type { ChangeEvent } from 'react'
import type { CompanyStage, PlanInputs, RoleTrack, WorkflowMode } from '../types'

export interface ControlPanelProps {
  inputs: PlanInputs
  highlightSuggestions: string[]
  onInputChange: <K extends keyof PlanInputs>(key: K, value: PlanInputs[K]) => void
  onToggleHighlight: (highlight: string) => void
  onReset?: () => void
}

const roleLabels: Record<RoleTrack, string> = {
  'product-engineer': '제품 엔지니어',
  designer: '디자이너',
  marketer: '마케터',
  operator: '운영 담당',
}

const stageLabels: Record<CompanyStage, string> = {
  seed: '시드',
  'series-a': '시리즈 A',
  'scale-up': '스케일업',
}

const workflowLabels: Record<WorkflowMode, string> = {
  guided: '가이드형',
  'fast-track': '패스트트랙',
  concierge: '컨시어지형',
}

function handleTextChange(
  onInputChange: ControlPanelProps['onInputChange'],
  key: keyof PlanInputs,
) {
  return (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    onInputChange(key, event.currentTarget.value as PlanInputs[typeof key])
  }
}

function handleSelectChange<K extends keyof PlanInputs>(
  onInputChange: ControlPanelProps['onInputChange'],
  key: K,
) {
  return (event: ChangeEvent<HTMLSelectElement>) => {
    onInputChange(key, event.currentTarget.value as PlanInputs[K])
  }
}

function handleRangeChange<K extends 'managerIntensity' | 'toolingMaturity' | 'asyncReadiness'>(
  onInputChange: ControlPanelProps['onInputChange'],
  key: K,
) {
  return (event: ChangeEvent<HTMLInputElement>) => {
    onInputChange(key, Number(event.currentTarget.value) as PlanInputs[K])
  }
}

export function ControlPanel({
  inputs,
  highlightSuggestions,
  onInputChange,
  onToggleHighlight,
  onReset,
}: ControlPanelProps) {
  return (
    <section className="control-panel">
      <div className="control-panel__header">
        <div>
          <p className="section-kicker">설정 패널</p>
          <h2 className="section-title">플랜을 지금 팀 상황에 맞춰 조정</h2>
        </div>
        {onReset ? (
          <button type="button" className="ghost-button" onClick={onReset}>
            기본값으로 재설정
          </button>
        ) : null}
      </div>

      <div className="control-grid">
        <label className="control-field">
          <span>회사 이름</span>
          <input
            value={inputs.companyName}
            onChange={handleTextChange(onInputChange, 'companyName')}
            placeholder="예: 리프런트"
          />
        </label>

        <label className="control-field">
          <span>첫 입사자 이름</span>
          <input
            value={inputs.hireName}
            onChange={handleTextChange(onInputChange, 'hireName')}
            placeholder="예: 민지"
          />
        </label>

        <label className="control-field">
          <span>팀 이름</span>
          <input
            value={inputs.teamName}
            onChange={handleTextChange(onInputChange, 'teamName')}
            placeholder="예: 제품팀"
          />
        </label>

        <label className="control-field">
          <span>시작일</span>
          <input
            type="date"
            value={inputs.startDate}
            onChange={handleTextChange(onInputChange, 'startDate')}
          />
        </label>

        <label className="control-field">
          <span>역할 트랙</span>
          <select
            value={inputs.roleTrack}
            onChange={handleSelectChange(onInputChange, 'roleTrack')}
          >
            {Object.entries(roleLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>

        <label className="control-field">
          <span>회사 단계</span>
          <select
            value={inputs.companyStage}
            onChange={handleSelectChange(onInputChange, 'companyStage')}
          >
            {Object.entries(stageLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>

        <label className="control-field">
          <span>운영 모드</span>
          <select
            value={inputs.workflowMode}
            onChange={handleSelectChange(onInputChange, 'workflowMode')}
          >
            {Object.entries(workflowLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="range-grid">
        <label className="control-field control-field--range">
          <span>관리 강도</span>
          <input
            type="range"
            min="0"
            max="100"
            value={inputs.managerIntensity}
            onChange={handleRangeChange(onInputChange, 'managerIntensity')}
          />
          <strong>{inputs.managerIntensity}</strong>
        </label>

        <label className="control-field control-field--range">
          <span>도구 성숙도</span>
          <input
            type="range"
            min="0"
            max="100"
            value={inputs.toolingMaturity}
            onChange={handleRangeChange(onInputChange, 'toolingMaturity')}
          />
          <strong>{inputs.toolingMaturity}</strong>
        </label>

        <label className="control-field control-field--range">
          <span>비동기 준비도</span>
          <input
            type="range"
            min="0"
            max="100"
            value={inputs.asyncReadiness}
            onChange={handleRangeChange(onInputChange, 'asyncReadiness')}
          />
          <strong>{inputs.asyncReadiness}</strong>
        </label>
      </div>

      <div className="control-panel__highlights">
        <div className="control-panel__highlights-header">
          <p className="section-kicker">하이라이트</p>
          <span>{inputs.highlights.length}개 선택</span>
        </div>
        <div className="chip-grid">
          {highlightSuggestions.map((suggestion) => {
            const active = inputs.highlights.includes(suggestion)
            return (
              <button
                key={suggestion}
                type="button"
                className={`chip chip--toggle ${active ? 'is-active' : ''}`}
                aria-pressed={active}
                onClick={() => onToggleHighlight(suggestion)}
              >
                {suggestion}
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}

