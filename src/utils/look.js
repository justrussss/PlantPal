// Picks a plant illustration (species shape + pot colour) from a plant's type and name.
const SPIKY = /snake|sansevieria|zz|zamioculcas|aloe|cact|succul|jade|agave|haworthia|echeveria/i
const BUSH = /basil|mint|herb|parsley|cilantro|rosemary|thyme|fern|boxwood|bush/i
const POTS = ['terra', 'cream', 'night', 'sage']

export function plantLook(plant) {
  const text = `${plant.type || ''} ${plant.name || ''}`
  const variant = SPIKY.test(text) ? 'spiky' : BUSH.test(text) ? 'bush' : 'leafy'
  const sum = [...(plant.name || 'x')].reduce((n, c) => n + c.charCodeAt(0), 0)
  return { variant, pot: POTS[sum % POTS.length] }
}
