import { describe, it, expect } from 'vitest'
import { computeNextSchedule, validateInterval } from '../utils/schedule.js'

const DAY = 86_400_000
const plant = (over = {}) => ({
  createdAt: '2026-01-01T00:00:00.000Z',
  wateringIntervalDays: 7,
  fertilizingIntervalDays: 30,
  logs: [],
  ...over,
})

describe('computeNextSchedule', () => {
  it('bases a new plant on its creation date', () => {
    const s = computeNextSchedule(plant())
    expect(new Date(s.nextWatering) - new Date('2026-01-01')).toBe(7 * DAY)
    expect(new Date(s.nextFertilizing) - new Date('2026-01-01')).toBe(30 * DAY)
  })

  it('moves watering forward after a water log', () => {
    const s = computeNextSchedule(plant({ logs: [{ task: 'water', date: '2026-01-10T00:00:00.000Z' }] }))
    expect(new Date(s.nextWatering) - new Date('2026-01-10')).toBe(7 * DAY)
  })

  it('does not push fertilizing back when only watering is logged', () => {
    const s = computeNextSchedule(plant({ logs: [{ task: 'water', date: '2026-01-20T00:00:00.000Z' }] }))
    expect(new Date(s.nextFertilizing) - new Date('2026-01-01')).toBe(30 * DAY)
  })
})

describe('validateInterval', () => {
  it('accepts whole numbers 1-365', () => {
    expect(validateInterval(1)).toBe('')
    expect(validateInterval('365')).toBe('')
  })
  it('rejects 0, negatives, decimals, empty and too large', () => {
    for (const v of [0, -3, 2.5, '', 'abc', 366]) expect(validateInterval(v)).not.toBe('')
  })
})

import { seasonalFactor, effectiveInterval, nextDueFor } from '../utils/schedule.js'

describe('seasonal watering', () => {
  it('waters less in winter and more in summer', () => {
    expect(seasonalFactor(new Date(2026, 0, 15))).toBe(1.5)
    expect(seasonalFactor(new Date(2026, 6, 15))).toBe(0.8)
    expect(seasonalFactor(new Date(2026, 3, 15))).toBe(1)
  })
  it('only applies when enabled', () => {
    expect(effectiveInterval(10, true, new Date(2026, 0, 15))).toBe(15)
    expect(effectiveInterval(10, false, new Date(2026, 0, 15))).toBe(10)
  })
  it('uses the latest log even if logs are unsorted', () => {
    const plant = {
      createdAt: '2026-04-01T00:00:00.000Z',
      logs: [
        { task: 'prune', date: '2026-04-05T00:00:00.000Z' },
        { task: 'prune', date: '2026-04-20T00:00:00.000Z' },
      ],
    }
    expect(nextDueFor(plant, 'prune', 10)).toBe('2026-04-30T00:00:00.000Z')
  })
})
