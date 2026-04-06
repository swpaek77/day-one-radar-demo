import type { GeneratedPlan } from '../types'

export interface HeroPanelProps {
  plan: GeneratedPlan
  completionRatio: number
}

function formatPercent(value: number) {
  return `${Math.round(Math.max(0, Math.min(1, value)) * 100)}%`
}

export function HeroPanel({ plan, completionRatio }: HeroPanelProps) {
  const primaryHighlights = plan.highlights.slice(0, 3)
  const primarySignals = plan.signals.slice(0, 3)

  return (
    <section className="hero-panel">
      <div className="hero-panel__orb hero-panel__orb--one" aria-hidden="true" />
      <div className="hero-panel__orb hero-panel__orb--two" aria-hidden="true" />

      <div className="hero-panel__topline">
        <span className="chip chip--warm">런치 시퀀스</span>
        <span className="hero-panel__meta">오늘의 온보딩 실행판</span>
      </div>

      <div className="hero-panel__grid">
        <div className="hero-panel__main">
          <p className="hero-panel__eyebrow">{plan.subtitle}</p>
          <h1 className="hero-panel__title">{plan.title}</h1>
          <p className="hero-panel__summary">{plan.summary}</p>

          <div className="hero-panel__meter">
            <div className="hero-panel__meter-row">
              <span className="hero-panel__meter-label">실행 완성도</span>
              <strong className="hero-panel__meter-value">
                {formatPercent(completionRatio)}
              </strong>
            </div>
            <div className="hero-panel__meter-track" aria-hidden="true">
              <span
                className="hero-panel__meter-fill"
                style={{ width: formatPercent(completionRatio) }}
              />
            </div>
            <p className="hero-panel__meter-caption">
              플랜, 체크리스트, 신호 지표가 한 화면에서 동기화됩니다.
            </p>
          </div>
        </div>

        <aside className="hero-panel__side">
          <div className="hero-panel__card">
            <p className="hero-panel__card-label">핵심 초점</p>
            <ul className="pill-list">
              {primaryHighlights.map((item) => (
                <li key={item} className="pill-list__item">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="hero-panel__card">
            <p className="hero-panel__card-label">런치 신호</p>
            <div className="signal-stack">
              {primarySignals.map((signal) => (
                <div key={signal.id} className="signal-stack__item">
                  <div>
                    <p className="signal-stack__label">{signal.label}</p>
                    <p className="signal-stack__caption">{signal.caption}</p>
                  </div>
                  <strong className="signal-stack__value">{signal.value}</strong>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}

