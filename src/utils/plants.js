const uid = () => crypto.randomUUID()

export function cleanCustomTasks(list = []) {
  return list
    .filter((t) => t.label?.trim())
    .map((t) => ({ id: t.id || uid(), label: t.label.trim(), intervalDays: Number(t.intervalDays) }))
}

export function buildPlant(form) {
  return {
    id: uid(),
    name: form.name.trim(),
    type: (form.type || '').trim(),
    wateringIntervalDays: Number(form.wateringIntervalDays || 7),
    fertilizingIntervalDays: Number(form.fertilizingIntervalDays || 30),
    notes: form.notes || '',
    photo: form.photo || '',
    seasonal: !!form.seasonal,
    customTasks: cleanCustomTasks(form.customTasks),
    createdAt: new Date().toISOString(),
    logs: [],
  }
}

export function applyForm(plant, form) {
  return {
    ...plant,
    name: form.name.trim(),
    type: (form.type || '').trim(),
    wateringIntervalDays: Number(form.wateringIntervalDays || 7),
    fertilizingIntervalDays: Number(form.fertilizingIntervalDays || 30),
    notes: form.notes || '',
    photo: form.photo || '',
    seasonal: !!form.seasonal,
    customTasks: cleanCustomTasks(form.customTasks),
  }
}

export function sortLogs(logs) {
  return [...logs].sort((a, b) => new Date(b.date) - new Date(a.date))
}

// Fills in fields that older saved plants don't have.
export function normalizePlant(p) {
  return {
    ...p,
    createdAt: p.createdAt || new Date().toISOString(),
    photo: p.photo || '',
    seasonal: !!p.seasonal,
    customTasks: p.customTasks || [],
    logs: sortLogs((p.logs || []).map((l) => (l.id ? l : { ...l, id: uid() }))),
  }
}

export function plantToForm(p) {
  return {
    name: p.name,
    type: p.type,
    wateringIntervalDays: p.wateringIntervalDays,
    fertilizingIntervalDays: p.fertilizingIntervalDays,
    notes: p.notes,
    photo: p.photo || '',
    seasonal: !!p.seasonal,
    customTasks: (p.customTasks || []).map((t) => ({ ...t })),
  }
}
