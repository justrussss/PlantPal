import { useEffect } from 'react'
import { usePlants } from '../state/PlantContext.jsx'
import { notificationsEnabled, readSent, writeSent } from '../utils/notifications.js'

// Sends one browser notification per task when it becomes due (while the app is open).
export default function NotificationManager() {
  const { tasks, now } = usePlants()

  useEffect(() => {
    if (!notificationsEnabled()) return
    const sent = readSent()
    let changed = false
    for (const t of tasks) {
      if (t.dueDate > now) continue
      const id = `${t.plantId}:${t.key}:${t.dueDate.toISOString()}`
      if (sent[id]) continue
      sent[id] = Date.now()
      changed = true
      try {
        new Notification(`${t.plantName} needs attention`, {
          body: `${t.label} is due.`,
          icon: '/favicon.svg',
          tag: id,
        })
      } catch { /* notifications blocked at runtime */ }
    }
    if (changed) writeSent(sent)
  }, [tasks, now])

  return null
}
