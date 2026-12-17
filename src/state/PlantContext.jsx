import { createContext, useContext, useReducer, useEffect, useMemo, useState } from 'react'
import { applyForm, buildPlant, normalizePlant, sortLogs } from '../utils/plants.js'
import { getAllTasks } from '../utils/tasks.js'

const PlantContext = createContext()

const initialState = { plants: [] }

const STORAGE_KEY = 'plantpal.state'
// Plants saved by earlier versions that had a guest session or accounts
const LEGACY_GUEST_KEY = 'plantpal.state.guest@plantpal.local'

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) ?? localStorage.getItem(LEGACY_GUEST_KEY)
    if (!raw) return initialState
    return { plants: (JSON.parse(raw).plants || []).map(normalizePlant) }
  } catch {
    return initialState
  }
}

function mapPlant(state, id, fn) {
  return { ...state, plants: state.plants.map((p) => (p.id === id ? fn(p) : p)) }
}

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_PLANT':
      return { ...state, plants: [...state.plants, buildPlant(action.payload)] }
    case 'ADD_SAMPLES':
      // Ignore if samples were already loaded (same names)
      if (state.plants.some((p) => action.payload.some((s) => s.name === p.name))) return state
      return { ...state, plants: [...state.plants, ...action.payload.map(normalizePlant)] }
    case 'UPDATE_PLANT':
      return mapPlant(state, action.payload.id, (p) => applyForm(p, action.payload.changes))
    case 'LOG_TASK': {
      const { id, task, date = new Date().toISOString() } = action.payload
      return mapPlant(state, id, (p) => ({
        ...p,
        logs: sortLogs([{ id: crypto.randomUUID(), task, date }, ...p.logs]),
      }))
    }
    case 'DELETE_LOG':
      return mapPlant(state, action.payload.id, (p) => ({
        ...p,
        logs: p.logs.filter((l) => l.id !== action.payload.logId),
      }))
    case 'DELETE_PLANT':
      return { ...state, plants: state.plants.filter((p) => p.id !== action.payload.id) }
    default:
      return state
  }
}

export function PlantProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadState)
  // Ticks every minute so overdue status updates while the page is open
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch { /* storage full or unavailable */ }
  }, [state])

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 60_000)
    return () => clearInterval(t)
  }, [])

  const tasks = useMemo(() => getAllTasks(state.plants, now), [state.plants, now])
  const overdueCount = tasks.filter((t) => t.status === 'overdue').length

  return (
    <PlantContext.Provider value={{ state, dispatch, tasks, overdueCount, now }}>
      {children}
    </PlantContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function usePlants() {
  const ctx = useContext(PlantContext)
  if (!ctx) throw new Error('usePlants must be used within PlantProvider')
  return ctx
}
