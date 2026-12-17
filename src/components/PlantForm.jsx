import { useState } from 'react'
import { validateInterval } from '../utils/schedule.js'
import { resizeImage } from '../utils/image.js'

const EMPTY = {
  name: '', type: '', wateringIntervalDays: 7, fertilizingIntervalDays: 30,
  notes: '', photo: '', seasonal: false, customTasks: [],
}

export default function PlantForm({ initial, onSubmit, onCancel, submitLabel = 'Add Plant' }) {
  const [form, setForm] = useState(initial || EMPTY)
  const [errors, setErrors] = useState({})

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  async function onPhoto(e) {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      setForm({ ...form, photo: await resizeImage(file) })
      setErrors({ ...errors, photo: '' })
    } catch (err) {
      setErrors({ ...errors, photo: err.message })
    }
  }

  const setCustom = (i, patch) =>
    setForm({ ...form, customTasks: form.customTasks.map((t, idx) => (idx === i ? { ...t, ...patch } : t)) })

  function submit(e) {
    e.preventDefault()
    const next = {}
    if (!form.name.trim()) next.name = 'Give your plant a name'
    const w = validateInterval(form.wateringIntervalDays)
    if (w) next.wateringIntervalDays = w
    const f = validateInterval(form.fertilizingIntervalDays)
    if (f) next.fertilizingIntervalDays = f
    const badCustom = form.customTasks.some((t) => !t.label.trim() || validateInterval(t.intervalDays))
    if (badCustom) next.custom = 'Each custom reminder needs a name and an interval from 1 to 365 days'
    setErrors(next)
    if (Object.keys(next).length) return
    onSubmit(form)
    if (!initial) setForm(EMPTY)
  }

  const err = (field) => errors[field] && <div className="text-danger small" role="alert">{errors[field]}</div>

  return (
    <form onSubmit={submit} className="card card--elevated form form--2col" noValidate>
      <div>
        <label htmlFor="plant-name">Name</label>
        <input id="plant-name" className="input" value={form.name} onChange={set('name')} />
        {err('name')}
      </div>
      <div>
        <label htmlFor="plant-type">Type</label>
        <input id="plant-type" className="input" placeholder="e.g. Monstera, Snake Plant" value={form.type} onChange={set('type')} />
      </div>
      <div>
        <label htmlFor="plant-water">Watering Interval (days)</label>
        <input id="plant-water" type="number" min="1" max="365" className="input" value={form.wateringIntervalDays} onChange={set('wateringIntervalDays')} />
        {err('wateringIntervalDays')}
      </div>
      <div>
        <label htmlFor="plant-fert">Fertilizing Interval (days)</label>
        <input id="plant-fert" type="number" min="1" max="365" className="input" value={form.fertilizingIntervalDays} onChange={set('fertilizingIntervalDays')} />
        {err('fertilizingIntervalDays')}
      </div>

      <div style={{ gridColumn: '1 / -1' }}>
        <label className="check">
          <input type="checkbox" checked={form.seasonal} onChange={(e) => setForm({ ...form, seasonal: e.target.checked })} />
          Adjust watering for the season (about 50% less often in winter, 20% more often in summer)
        </label>
      </div>

      <div style={{ gridColumn: '1 / -1' }}>
        <label>Custom reminders</label>
        {form.customTasks.map((t, i) => (
          <div className="custom-row" key={t.id || i}>
            <input className="input" aria-label="Reminder name" placeholder="e.g. Mist, Prune, Repot" value={t.label} onChange={(e) => setCustom(i, { label: e.target.value })} />
            <input className="input custom-days" type="number" min="1" max="365" aria-label="Every how many days" value={t.intervalDays} onChange={(e) => setCustom(i, { intervalDays: e.target.value })} />
            <span className="small text-muted">days</span>
            <button type="button" className="btn btn-warn" onClick={() => setForm({ ...form, customTasks: form.customTasks.filter((_, idx) => idx !== i) })} aria-label="Remove reminder">✕</button>
          </div>
        ))}
        <button type="button" className="btn" onClick={() => setForm({ ...form, customTasks: [...form.customTasks, { id: crypto.randomUUID(), label: '', intervalDays: 14 }] })}>
          + Add custom reminder
        </button>
        {err('custom')}
      </div>

      <div style={{ gridColumn: '1 / -1' }}>
        <label htmlFor="plant-photo">Photo</label>
        <div className="photo-field">
          {form.photo && <img className="photo-preview" src={form.photo} alt="Plant preview" />}
          <input id="plant-photo" type="file" accept="image/*" onChange={onPhoto} />
          {form.photo && <button type="button" className="btn" onClick={() => setForm({ ...form, photo: '' })}>Remove photo</button>}
        </div>
        {err('photo')}
      </div>

      <div style={{ gridColumn: '1 / -1' }}>
        <label htmlFor="plant-notes">Notes</label>
        <textarea id="plant-notes" className="textarea" rows={3} value={form.notes} onChange={set('notes')} />
      </div>
      <div className="form-actions">
        {onCancel && <button type="button" className="btn" onClick={onCancel}>Cancel</button>}
        <button className="btn btn-primary">{submitLabel}</button>
      </div>
    </form>
  )
}
