import { addDays, endOfDay, isSameDay, startOfDay } from 'date-fns'
import { nextDueFor } from './schedule.js'

export function taskStatus(due, now = new Date()) {
  if (due < startOfDay(now)) return 'overdue'
  if (isSameDay(due, now)) return 'today'
  if (due <= addDays(endOfDay(now), 6)) return 'upcoming'
  return 'later'
}

export function taskLabel(plant, key) {
  if (key === 'water') return 'Water'
  if (key === 'fertilize') return 'Fertilize'
  return plant.customTasks?.find((t) => t.id === key)?.label || 'Removed task'
}

export function getPlantTasks(plant, now = new Date()) {
  const defs = [
    { key: 'water', label: 'Water', interval: plant.wateringIntervalDays || 7, seasonal: !!plant.seasonal },
    { key: 'fertilize', label: 'Fertilize', interval: plant.fertilizingIntervalDays || 30, seasonal: false },
    ...(plant.customTasks || []).map((t) => ({ key: t.id, label: t.label, interval: t.intervalDays, seasonal: false })),
  ]
  return defs.map((d) => {
    const dueDate = new Date(nextDueFor(plant, d.key, d.interval, d.seasonal))
    return {
      plantId: plant.id,
      plantName: plant.name,
      key: d.key,
      label: d.label,
      interval: d.interval,
      dueDate,
      status: taskStatus(dueDate, now),
    }
  })
}

export function getAllTasks(plants, now = new Date()) {
  return plants.flatMap((p) => getPlantTasks(p, now)).sort((a, b) => a.dueDate - b.dueDate)
}
