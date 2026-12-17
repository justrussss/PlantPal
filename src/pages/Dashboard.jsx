import { useState } from 'react'
import { format } from 'date-fns'
import { usePlants } from '../state/PlantContext.jsx'
import PlantForm from '../components/PlantForm.jsx'
import PlantCard from '../components/PlantCard.jsx'
import TaskList from '../components/TaskList.jsx'
import ReminderNotification from '../components/ReminderNotification.jsx'
import Mascot from '../components/Mascot.jsx'
import { buildSamplePlants } from '../utils/sample.js'
import { getDisplayName } from '../utils/profile.js'

function headline(total, overdue, today) {
  if (total === 0) return 'Your garden is empty'
  if (overdue > 0) return `${overdue} ${overdue === 1 ? 'task is' : 'tasks are'} overdue`
  if (today > 0) return `${today} ${today === 1 ? 'task' : 'tasks'} to do today`
  return 'Everything is watered'
}

export default function Dashboard() {
  const { state, dispatch, tasks, now } = usePlants()
  const [showForm, setShowForm] = useState(false)
  const [query, setQuery] = useState('')

  const count = (s) => tasks.filter((t) => t.status === s).length
  const total = state.plants.length
  const q = query.trim().toLowerCase()
  const plants = q ? state.plants.filter((p) => `${p.name} ${p.type}`.toLowerCase().includes(q)) : state.plants
  const loadSamples = () => dispatch({ type: 'ADD_SAMPLES', payload: buildSamplePlants() })

  return (
    <div className="dash">
      <ReminderNotification />

      <header className="dash-head">
        <div>
          <p className="eyebrow">{format(now, 'EEEE, d MMMM')}{getDisplayName() ? ` · ${getDisplayName()}` : ''}</p>
          <h1 className="title-xl">{headline(total, count('overdue'), count('today'))}</h1>
        </div>
        <dl className="stats-strip">
          <div className={count('overdue') > 0 ? 'is-alert' : ''}><dt>Overdue</dt><dd>{count('overdue')}</dd></div>
          <div><dt>Today</dt><dd>{count('today')}</dd></div>
          <div><dt>Next 7 days</dt><dd>{count('upcoming')}</dd></div>
          <div><dt>Plants</dt><dd>{total}</dd></div>
        </dl>
      </header>

      <div className="dash-body">
        <section className="dash-main" aria-labelledby="plants-h">
          <div className="row-between dash-toolbar">
            <h2 id="plants-h" className="section-title">Your plants</h2>
            <div className="row-actions">
              {total > 0 && (
                <input
                  className="input search"
                  type="search"
                  placeholder="Search plants"
                  aria-label="Search plants"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              )}
              <button className="btn btn-primary" onClick={() => setShowForm((v) => !v)} aria-expanded={showForm}>
                {showForm ? 'Close' : '+ New plant'}
              </button>
            </div>
          </div>

          {showForm && (
            <PlantForm
              onSubmit={(form) => {
                dispatch({ type: 'ADD_PLANT', payload: form })
                setShowForm(false)
              }}
              onCancel={() => setShowForm(false)}
            />
          )}

          {total === 0 ? (
            <div className="empty-state">
              <Mascot mood="sleepy" face size={150} title="A sleepy plant" />
              <h3>Nothing growing yet</h3>
              <p className="text-muted">Add your first plant and PlantPal will tell you when it needs water or food.</p>
              <div className="row-actions" style={{ justifyContent: 'center' }}>
                <button className="btn btn-primary" onClick={() => setShowForm(true)}>Add a plant</button>
                <button className="btn" onClick={loadSamples}>Try with sample plants</button>
              </div>
            </div>
          ) : plants.length === 0 ? (
            <div className="empty">No plants match “{query}”.</div>
          ) : (
            <div className="grid grid--cards">
              {plants.map((p) => (
                <PlantCard key={p.id} plant={p} />
              ))}
            </div>
          )}
        </section>

        <aside className="dash-side" aria-labelledby="tasks-h">
          <h2 id="tasks-h" className="section-title">Care tasks</h2>
          {total === 0 ? <p className="text-muted small">Tasks show up here once you add a plant.</p> : <TaskList tasks={tasks} />}
        </aside>
      </div>
    </div>
  )
}
