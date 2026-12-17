import { useState } from 'react'
import { usePlants } from '../state/PlantContext.jsx'
import { getAchievements, longestStreak } from '../utils/achievements.js'
import { getDisplayName, setDisplayName } from '../utils/profile.js'
import {
  disableNotifications, enableNotifications, notificationsEnabled, notificationsSupported,
} from '../utils/notifications.js'

export default function Profile() {
  const { state, dispatch, tasks } = usePlants()

  const [name, setName] = useState(getDisplayName)
  const [nameMsg, setNameMsg] = useState('')
  const [notifyOn, setNotifyOn] = useState(notificationsEnabled)
  const [notifyMsg, setNotifyMsg] = useState('')

  const achievements = getAchievements(state.plants, tasks)
  const earned = achievements.filter((a) => a.earned).length
  const totalLogs = state.plants.reduce((n, p) => n + p.logs.length, 0)

  function saveName(e) {
    e.preventDefault()
    setDisplayName(name)
    setNameMsg('Saved')
  }

  async function toggleNotify() {
    if (notifyOn) {
      disableNotifications()
      setNotifyOn(false)
      setNotifyMsg('')
      return
    }
    const r = await enableNotifications()
    setNotifyOn(r === 'granted')
    setNotifyMsg(
      r === 'denied' ? 'Notifications are blocked. Allow them in your browser’s site settings.'
        : r === 'unsupported' ? 'This browser does not support notifications.' : '',
    )
  }

  function eraseAll() {
    if (!window.confirm('Delete all your plants and care history? This cannot be undone.')) return
    state.plants.forEach((p) => dispatch({ type: 'DELETE_PLANT', payload: { id: p.id } }))
  }

  return (
    <div className="stack">
      <h2 className="title-xl">Profile</h2>

      <section className="grid grid--stats4">
        <div className="stat"><div className="stat-label">Plants</div><div className="stat-value">{state.plants.length}</div></div>
        <div className="stat"><div className="stat-label">Tasks logged</div><div className="stat-value">{totalLogs}</div></div>
        <div className="stat"><div className="stat-label">Best streak (days)</div><div className="stat-value">{longestStreak(state.plants)}</div></div>
        <div className="stat"><div className="stat-label">Achievements</div><div className="stat-value">{earned}/{achievements.length}</div></div>
      </section>

      <section>
        <h3 className="section-title">Achievements</h3>
        <div className="achievements">
          {achievements.map((a) => (
            <div key={a.id} className={`achievement ${a.earned ? 'achievement--earned' : ''}`}>
              <div className="achievement-icon" aria-hidden="true">{a.icon}</div>
              <div className="semibold">{a.title}</div>
              <div className="small text-muted">{a.desc}</div>
              <div className="small">{a.earned ? 'Earned' : 'Locked'}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid grid--2col">
        <form className="card form" onSubmit={saveName}>
          <h3 className="section-title">Your name</h3>
          <div>
            <label htmlFor="pf-name">Display name</label>
            <input id="pf-name" className="input" value={name} onChange={(e) => { setName(e.target.value); setNameMsg('') }} />
          </div>
          {nameMsg && <div className="small text-ok" role="status">{nameMsg}</div>}
          <div className="form-actions"><button className="btn btn-primary">Save name</button></div>
        </form>

        <div className="card form">
          <h3 className="section-title">Reminders</h3>
          <p className="small text-muted">Get a browser notification when a plant task becomes due. This works while PlantPal is open in a tab.</p>
          {notificationsSupported() ? (
            <button className={`btn ${notifyOn ? '' : 'btn-primary'}`} onClick={toggleNotify}>
              {notifyOn ? 'Turn off notifications' : 'Turn on notifications'}
            </button>
          ) : (
            <p className="small text-danger">This browser does not support notifications.</p>
          )}
          {notifyMsg && <div className="small text-danger" role="alert">{notifyMsg}</div>}
        </div>
      </section>

      <section className="card form">
        <h3 className="section-title">Your data</h3>
        <p className="small text-muted">Everything is stored in this browser only. Erasing removes all plants and their history.</p>
        <div><button className="btn btn-warn" onClick={eraseAll} disabled={state.plants.length === 0}>Erase all plants</button></div>
      </section>
    </div>
  )
}
