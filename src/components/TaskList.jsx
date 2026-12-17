import { useState } from 'react'
import { Link } from 'react-router-dom'
import { format, formatDistanceToNow } from 'date-fns'
import { usePlants } from '../state/PlantContext.jsx'
import { TaskIcon } from './Icons.jsx'

const TABS = [
  { id: 'overdue', label: 'Overdue' },
  { id: 'today', label: 'Due today' },
  { id: 'upcoming', label: 'Upcoming' },
]

const EMPTY_TEXT = {
  overdue: 'Nothing overdue. Nice work!',
  today: 'Nothing due today.',
  upcoming: 'Nothing coming up in the next 7 days.',
}

export default function TaskList({ tasks }) {
  const { dispatch } = usePlants()
  const [chosen, setChosen] = useState(null)
  const counts = Object.fromEntries(TABS.map((t) => [t.id, tasks.filter((x) => x.status === t.id).length]))
  const active = chosen ?? (counts.overdue ? 'overdue' : counts.today ? 'today' : 'upcoming')
  const visible = tasks.filter((t) => t.status === active)

  return (
    <div>
      <div className="tabs" role="tablist">
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={active === t.id}
            className={`tab ${active === t.id ? 'tab--active' : ''} ${t.id === 'overdue' && counts.overdue ? 'tab--danger' : ''}`}
            onClick={() => setChosen(t.id)}
          >
            {t.label} <span className="tab-count">{counts[t.id]}</span>
          </button>
        ))}
      </div>
      {visible.length === 0 ? (
        <div className="empty">{EMPTY_TEXT[active]}</div>
      ) : (
        <ul className="task-list">
          {visible.map((t) => (
            <li key={`${t.plantId}-${t.key}`} className={`task-row task-row--${t.status}`}>
              <span className={`task-icon task-icon--${t.key === 'water' || t.key === 'fertilize' ? t.key : 'custom'}`}><TaskIcon task={t.key} /></span>
              <div>
                <Link to={`/plants/${t.plantId}`} className="semibold">{t.plantName}</Link>
                <div className="small text-muted">
                  {t.label} · {t.status === 'overdue' ? 'was due ' : 'due '}
                  {t.status === 'upcoming' ? format(t.dueDate, 'EEE, MMM d') : formatDistanceToNow(t.dueDate, { addSuffix: true })}
                </div>
              </div>
              <button className="btn btn-primary" onClick={() => dispatch({ type: 'LOG_TASK', payload: { id: t.plantId, task: t.key } })}>
                Done
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
