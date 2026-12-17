import { format, subDays } from 'date-fns'

export function longestStreak(plants) {
  const days = new Set(plants.flatMap((p) => p.logs).map((l) => format(new Date(l.date), 'yyyy-MM-dd')))
  const sorted = [...days].sort()
  let best = 0
  let run = 0
  let prev = null
  for (const d of sorted) {
    run = prev && format(subDays(new Date(d + 'T12:00:00'), 1), 'yyyy-MM-dd') === prev ? run + 1 : 1
    best = Math.max(best, run)
    prev = d
  }
  return best
}

export function getAchievements(plants, tasks) {
  const logCount = plants.reduce((n, p) => n + p.logs.length, 0)
  const streak = longestStreak(plants)
  const overdue = tasks.filter((t) => t.status === 'overdue').length
  return [
    { id: 'first', icon: '🌱', title: 'First Sprout', desc: 'Add your first plant', earned: plants.length >= 1 },
    { id: 'collector', icon: '🪴', title: 'Plant Collector', desc: 'Keep 5 plants', earned: plants.length >= 5 },
    { id: 'jungle', icon: '🌴', title: 'Urban Jungle', desc: 'Keep 10 plants', earned: plants.length >= 10 },
    { id: 'logs10', icon: '💧', title: 'Green Thumb', desc: 'Log 10 care tasks', earned: logCount >= 10 },
    { id: 'logs50', icon: '🏅', title: 'Plant Parent', desc: 'Log 50 care tasks', earned: logCount >= 50 },
    { id: 'streak3', icon: '🔥', title: '3-Day Streak', desc: 'Care for plants 3 days in a row', earned: streak >= 3 },
    { id: 'streak7', icon: '🌟', title: 'Week Streak', desc: 'Care for plants 7 days in a row', earned: streak >= 7 },
    { id: 'caughtup', icon: '✅', title: 'All Caught Up', desc: 'Have plants and nothing overdue', earned: plants.length > 0 && overdue === 0 },
  ]
}
