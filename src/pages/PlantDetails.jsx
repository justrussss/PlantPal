import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { format, formatDistanceToNow, subDays } from 'date-fns'
import { usePlants } from '../state/PlantContext.jsx'
import PlantForm from '../components/PlantForm.jsx'
import Mascot from '../components/Mascot.jsx'
import { TaskIcon } from '../components/Icons.jsx'
import { plantLook } from '../utils/look.js'
import { getPlantTasks, taskLabel } from '../utils/tasks.js'
import { getCareGuide } from '../utils/careTips.js'
import { plantToForm } from '../utils/plants.js'

export default function PlantDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { state, dispatch, now } = usePlants()
  const plant = state.plants.find((p) => p.id === id)
  const [editing, setEditing] = useState(false)
  const [logTask, setLogTask] = useState('water')
  const [logDate, setLogDate] = useState(() => format(new Date(), 'yyyy-MM-dd'))

  if (!plant) {
    return (
      <div className="stack">
        <p>Plant not found.</p>
        <Link to="/dashboard" className="link">← Back to dashboard</Link>
      </div>
    )
  }

  const tasks = getPlantTasks(plant, now)
  const guide = getCareGuide(plant)
  const recent = plant.logs.filter((l) => new Date(l.date) >= subDays(now, 30)).length
  const today = format(now, 'yyyy-MM-dd')

  function submitLog(e) {
    e.preventDefault()
    // Logging for today uses the current time; past days use midday.
    const date = logDate === today ? new Date().toISOString() : new Date(`${logDate}T12:00:00`).toISOString()
    dispatch({ type: 'LOG_TASK', payload: { id: plant.id, task: logTask, date } })
  }

  if (editing) {
    return (
      <div className="stack">
        <h2 className="title-xl">Edit {plant.name}</h2>
        <PlantForm
          initial={plantToForm(plant)}
          submitLabel="Save changes"
          onCancel={() => setEditing(false)}
          onSubmit={(changes) => {
            dispatch({ type: 'UPDATE_PLANT', payload: { id: plant.id, changes } })
            setEditing(false)
          }}
        />
      </div>
    )
  }

  return (
    <div className="stack">
      <Link to="/dashboard" className="link">← Back to dashboard</Link>
      <div className="row-between">
        <h2 className="title-xl">{plant.name}</h2>
        <div className="row-actions">
          <button className="btn" onClick={() => setEditing(true)}>Edit</button>
          <button
            className="btn btn-warn"
            onClick={() => {
              if (window.confirm(`Delete ${plant.name}? This cannot be undone.`)) {
                dispatch({ type: 'DELETE_PLANT', payload: { id: plant.id } })
                navigate('/dashboard', { replace: true })
              }
            }}
          >
            Delete Plant
          </button>
        </div>
      </div>

      <div className="grid grid--2col">
        <div className="card">
          {plant.photo ? (
            <img className="details-photo" src={plant.photo} alt={plant.name} />
          ) : (
            <div className="details-mascot"><Mascot mood={tasks.some((t) => t.status === 'overdue') ? 'thirsty' : 'happy'} {...plantLook(plant)} size={130} title={plant.name} /></div>
          )}
          <div className="small text-muted">Type</div>
          <div className="semibold">{plant.type || '—'}</div>
          <div className="small text-muted" style={{ marginTop: '.75rem' }}>Added</div>
          <div>{format(new Date(plant.createdAt), 'PP')}</div>
        </div>
        <div className="card">
          <div className="small text-muted">Notes</div>
          <div className="pre-wrap">{plant.notes || '—'}</div>
          <div className="small text-muted" style={{ marginTop: '.75rem' }}>Care activity</div>
          <div>{recent} task{recent === 1 ? '' : 's'} logged in the last 30 days · {plant.logs.length} total</div>
        </div>
      </div>

      <section>
        <h3 className="section-title">Schedule</h3>
        <ul className="task-list">
          {tasks.map((t) => (
            <li key={t.key} className={`task-row task-row--${t.status}`}>
              <span className={`task-icon task-icon--${t.key === 'water' || t.key === 'fertilize' ? t.key : 'custom'}`}><TaskIcon task={t.key} /></span>
              <div>
                <span className="semibold">{t.label}</span>
                <div className="small text-muted">
                  Every {t.interval} day{t.interval === 1 ? '' : 's'}
                  {t.key === 'water' && plant.seasonal ? ' (seasonal)' : ''} · next {format(t.dueDate, 'PP')} ({formatDistanceToNow(t.dueDate, { addSuffix: true })})
                </div>
              </div>
              <button className="btn btn-primary" onClick={() => dispatch({ type: 'LOG_TASK', payload: { id: plant.id, task: t.key } })}>
                Done
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h3 className="section-title">Log a task</h3>
        <form className="card log-form" onSubmit={submitLog}>
          <div>
            <label htmlFor="log-task">Task</label>
            <select id="log-task" className="input" value={logTask} onChange={(e) => setLogTask(e.target.value)}>
              {tasks.map((t) => <option key={t.key} value={t.key}>{t.label}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="log-date">Date</label>
            <input id="log-date" type="date" className="input" max={today} value={logDate} onChange={(e) => setLogDate(e.target.value || today)} />
          </div>
          <button className="btn btn-primary">Log it</button>
        </form>
      </section>

      <section>
        <h3 className="section-title">Care tips: {guide.group}</h3>
        <div className="card tips">
          <ul>
            {guide.tips.map((tip) => <li key={tip}>{tip}</li>)}
          </ul>
          <div className="small text-muted">
            Suggested: water every {guide.water} days, fertilize every {guide.fert} days.
          </div>
          {(plant.wateringIntervalDays !== guide.water || plant.fertilizingIntervalDays !== guide.fert) && (
            <button
              className="btn"
              onClick={() =>
                dispatch({
                  type: 'UPDATE_PLANT',
                  payload: {
                    id: plant.id,
                    changes: { ...plantToForm(plant), wateringIntervalDays: guide.water, fertilizingIntervalDays: guide.fert },
                  },
                })
              }
            >
              Use suggested intervals
            </button>
          )}
        </div>
      </section>

      <section>
        <div className="row-between">
          <h3 className="section-title">History Logs</h3>
          {plant.logs.length > 0 && (
            <button className="btn" onClick={() => dispatch({ type: 'DELETE_LOG', payload: { id: plant.id, logId: plant.logs[0].id } })}>
              Undo last
            </button>
          )}
        </div>
        {plant.logs.length === 0 ? (
          <p className="text-muted">No logs yet.</p>
        ) : (
          <ul className="stack small">
            {plant.logs.map((l) => (
              <li key={l.id} className="card row-between">
                <span>
                  <span className="semibold">{taskLabel(plant, l.task)}</span>{' '}
                  on {format(new Date(l.date), 'PPpp')}
                </span>
                <button
                  className="btn btn-sm"
                  aria-label="Delete this log entry"
                  onClick={() => dispatch({ type: 'DELETE_LOG', payload: { id: plant.id, logId: l.id } })}
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
