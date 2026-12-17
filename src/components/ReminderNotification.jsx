import { useEffect, useState } from 'react'
import { usePlants } from '../state/PlantContext.jsx'

export default function ReminderNotification() {
  const { overdueCount } = usePlants()
  // The overdue count the user has already seen the toast for
  const [dismissedFor, setDismissedFor] = useState(null)
  const visible = overdueCount > 0 && dismissedFor !== overdueCount

  useEffect(() => {
    if (!visible) return
    const t = setTimeout(() => setDismissedFor(overdueCount), 5000)
    return () => clearTimeout(t)
  }, [visible, overdueCount])

  if (!visible) return null
  return (
    <div className="toast" role="status" aria-live="polite">
      {overdueCount} plant task{overdueCount === 1 ? '' : 's'} overdue. Check your task list!
    </div>
  )
}
