import { describe, it, expect } from 'vitest'
import { getPlantTasks, taskStatus } from '../utils/tasks.js'
import { longestStreak } from '../utils/achievements.js'

const now = new Date(2026, 3, 15, 12, 0, 0)
const day = (n) => new Date(2026, 3, 15 + n, 9, 0, 0)

describe('taskStatus', () => {
  it('classifies by due date', () => {
    expect(taskStatus(day(-1), now)).toBe('overdue')
    expect(taskStatus(day(0), now)).toBe('today')
    expect(taskStatus(day(3), now)).toBe('upcoming')
    expect(taskStatus(day(20), now)).toBe('later')
  })
})

describe('getPlantTasks', () => {
  it('includes water, fertilize and custom tasks', () => {
    const plant = {
      id: 'p1', name: 'Fern', createdAt: day(-10).toISOString(),
      wateringIntervalDays: 3, fertilizingIntervalDays: 60,
      customTasks: [{ id: 'c1', label: 'Mist', intervalDays: 5 }],
      logs: [],
    }
    const tasks = getPlantTasks(plant, now)
    expect(tasks.map((t) => t.label)).toEqual(['Water', 'Fertilize', 'Mist'])
    expect(tasks[0].status).toBe('overdue')
    expect(tasks[1].status).toBe('later')
  })
})

describe('longestStreak', () => {
  it('counts consecutive days', () => {
    const logs = [day(0), day(-1), day(-2), day(-5)].map((d) => ({ date: d.toISOString() }))
    expect(longestStreak([{ logs }])).toBe(3)
  })
})
