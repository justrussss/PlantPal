const FLAG = 'plantpal.notify'

export const notificationsSupported = () => typeof Notification !== 'undefined'

export function notificationsEnabled() {
  return notificationsSupported() && Notification.permission === 'granted' && localStorage.getItem(FLAG) !== 'off'
}

// Returns 'granted', 'denied', 'default' or 'unsupported'.
export async function enableNotifications() {
  if (!notificationsSupported()) return 'unsupported'
  const result = Notification.permission === 'granted' ? 'granted' : await Notification.requestPermission()
  if (result === 'granted') localStorage.setItem(FLAG, 'on')
  return result
}

export function disableNotifications() {
  localStorage.setItem(FLAG, 'off')
}

const SENT_KEY = 'plantpal.notified'

export function readSent() {
  try {
    return JSON.parse(localStorage.getItem(SENT_KEY) || '{}')
  } catch {
    return {}
  }
}

export function writeSent(sent) {
  try {
    localStorage.setItem(SENT_KEY, JSON.stringify(sent))
  } catch { /* ignore */ }
}
