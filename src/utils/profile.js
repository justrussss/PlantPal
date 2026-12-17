const KEY = 'plantpal.profile'

export function getDisplayName() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '{}').name || ''
  } catch {
    return ''
  }
}

export function setDisplayName(name) {
  localStorage.setItem(KEY, JSON.stringify({ name: name.trim() }))
}
