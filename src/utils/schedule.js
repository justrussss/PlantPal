import { addDays } from 'date-fns'

export const MIN_INTERVAL = 1
export const MAX_INTERVAL = 365

export function validateInterval(value) {
  const n = Number(value)
  if (value === '' || value === null || !Number.isInteger(n) || n < MIN_INTERVAL || n > MAX_INTERVAL) {
    return `Enter a whole number from ${MIN_INTERVAL} to ${MAX_INTERVAL}`
  }
  return ''
}

// Seasonal watering: water less in winter, a bit more in summer (northern hemisphere).
export function seasonalFactor(date) {
  const m = date.getMonth()
  if (m === 11 || m <= 1) return 1.5
  if (m >= 5 && m <= 7) return 0.8
  return 1
}

export function effectiveInterval(base, seasonal, from) {
  const factor = seasonal ? seasonalFactor(from) : 1
  return Math.max(1, Math.round(base * factor))
}

// Next due date for one task: counted from its latest log, or from when the
// plant was added if that task has never been logged.
export function nextDueFor(plant, task, baseInterval, seasonal = false) {
  const logs = (plant.logs || []).filter((l) => l.task === task)
  const latest = logs.reduce((a, b) => (a && new Date(a.date) > new Date(b.date) ? a : b), null)
  const from = latest ? new Date(latest.date) : plant.createdAt ? new Date(plant.createdAt) : new Date()
  return addDays(from, effectiveInterval(baseInterval, seasonal, from)).toISOString()
}

export function computeNextSchedule(plant) {
  return {
    nextWatering: nextDueFor(plant, 'water', plant.wateringIntervalDays || 7, plant.seasonal),
    nextFertilizing: nextDueFor(plant, 'fertilize', plant.fertilizingIntervalDays || 30),
  }
}
