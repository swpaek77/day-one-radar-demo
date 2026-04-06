import type { ChecklistStatus, DayPlan } from '../types'

export interface PlanTimelineProps {
  days: DayPlan[]
  onChecklistStatusChange: (
    day: number,
    checklistId: string,
    status: ChecklistStatus,
  ) => void
}

const statusLabels: Record<ChecklistStatus, string> = {
  todo: '할 일',
  doing: '진행',
  done: '완료',
}

const statusOrder: ChecklistStatus[] = ['todo', 'doing', 'done']

function nextStatus(current: ChecklistStatus, target: ChecklistStatus) {
  if (current === target) {
    return current
  }

  return target
}

export function PlanTimeline({
  days,
  onChecklistStatusChange,
}: PlanTimelineProps) {
  return (
    <section className="timeline">
      <div className="timeline__header">
        <div>
          <p className="section-kicker">타임라인</p>
          <h2 className="section-title">5일 동안 무엇이 어떻게 쌓이는가</h2>
        </div>
        <p className="timeline__note">
          각 체크리스트는 팀이 실제로 움직이기 쉬운 단위로 쪼갰습니다.
        </p>
      </div>

      <div className="timeline-grid">
        {days.map((day) => (
          <article key={day.day} className="timeline-card" data-tone={day.tone}>
            <div className="timeline-card__top">
              <span className="timeline-card__day">DAY {day.day}</span>
              <span className="timeline-card__tone">{day.label}</span>
            </div>

            <h3 className="timeline-card__objective">{day.objective}</h3>
            <p className="timeline-card__focus">{day.focus}</p>

            <div className="timeline-card__checklist">
              {day.checklist.map((item) => (
                <div key={item.id} className="timeline-item">
                  <div className="timeline-item__copy">
                    <div className="timeline-item__headline">
                      <strong>{item.title}</strong>
                      <span className={`status-badge status-badge--${item.status}`}>
                        {statusLabels[item.status]}
                      </span>
                    </div>
                    <p>{item.detail}</p>
                    <span className="timeline-item__owner">{item.owner}</span>
                  </div>

                  <div className="status-switch" role="group" aria-label={item.title}>
                    {statusOrder.map((status) => (
                      <button
                        key={status}
                        type="button"
                        className={`status-switch__button ${
                          item.status === status ? 'is-active' : ''
                        }`}
                        aria-pressed={item.status === status}
                        onClick={() =>
                          onChecklistStatusChange(
                            day.day,
                            item.id,
                            nextStatus(item.status, status),
                          )
                        }
                      >
                        {statusLabels[status]}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

