import type { GeneratedPlan } from '../types'

export interface SignalStripProps {
  plan: GeneratedPlan
}

export function SignalStrip({ plan }: SignalStripProps) {
  return (
    <section className="signal-strip">
      <div className="signal-strip__header">
        <div>
          <p className="section-kicker">신호판</p>
          <h2 className="section-title">플랜이 실제로 살아 움직이는 지점</h2>
        </div>
        <p className="signal-strip__note">
          결과보다 먼저, 실행의 밀도와 리듬을 읽습니다.
        </p>
      </div>

      <div className="signal-grid">
        {plan.signals.map((signal) => (
          <article key={signal.id} className="signal-card">
            <p className="signal-card__label">{signal.label}</p>
            <strong className="signal-card__value">{signal.value}</strong>
            <p className="signal-card__caption">{signal.caption}</p>
          </article>
        ))}
      </div>

      <div className="signal-row">
        <article className="signal-row__card">
          <p className="signal-row__label">예상 결과</p>
          <ul className="stack-list">
            {plan.outcomes.map((item) => (
              <li key={item} className="stack-list__item">
                {item}
              </li>
            ))}
          </ul>
        </article>

        <article className="signal-row__card signal-row__card--warm">
          <p className="signal-row__label">운영 리듬</p>
          <ul className="stack-list">
            {plan.rituals.map((item) => (
              <li key={item} className="stack-list__item">
                {item}
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  )
}

