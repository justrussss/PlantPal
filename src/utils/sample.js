import { subDays } from 'date-fns'

// Demo plants with backdated logs so the dashboard shows overdue, due today and upcoming tasks.
export function buildSamplePlants() {
  const now = new Date()
  const ago = (d) => subDays(now, d).toISOString()
  const log = (task, d) => ({ id: crypto.randomUUID(), task, date: ago(d) })
  const make = (name, type, w, f, notes, logs, extra = {}) => ({
    id: crypto.randomUUID(),
    name, type,
    wateringIntervalDays: w,
    fertilizingIntervalDays: f,
    notes,
    photo: '',
    seasonal: false,
    customTasks: [],
    createdAt: ago(60),
    logs,
    ...extra,
  })
  return [
    make('Monty', 'Monstera', 7, 30, 'Bright, indirect light by the window.', [log('water', 9), log('fertilize', 10)]),
    make('Sunny', 'Snake Plant', 14, 60, 'Low maintenance.', [log('water', 14), log('fertilize', 20)]),
    make('Pip', 'Pothos', 5, 21, 'Trailing on the bookshelf.', [log('water', 2), log('fertilize', 5)]),
    make('Spike', 'Aloe Vera', 21, 45, 'Kitchen windowsill.', [log('water', 3), log('fertilize', 40)]),
    make('Basil Boy', 'Basil', 2, 14, 'Pinch off flowers.', [log('water', 1), log('fertilize', 6)], {
      customTasks: [{ id: crypto.randomUUID(), label: 'Prune', intervalDays: 20 }],
    }),
  ]
}
