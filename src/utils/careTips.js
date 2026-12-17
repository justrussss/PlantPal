// Built-in care guide (no network or AI service needed). Matches on the
// plant's type and name and suggests intervals the user can apply.
const GUIDE = [
  {
    match: /cact|succul|aloe|jade|echeveria|haworthia/i,
    group: 'Cactus & succulents',
    water: 14, fert: 60,
    tips: ['Let the soil dry out completely between waterings.', 'Give it as much bright light as you can, ideally a south-facing window.', 'Use a gritty, fast-draining mix and a pot with drainage holes.', 'Water even less in winter when growth slows.'],
  },
  {
    match: /snake|sansevieria|zz|zamioculcas/i,
    group: 'Snake plant / ZZ',
    water: 14, fert: 60,
    tips: ['Very drought tolerant. Overwatering is the most common way to lose one.', 'Handles low light but grows faster in bright, indirect light.', 'Water only when the top few centimetres of soil are dry.'],
  },
  {
    match: /monstera|philodendron|pothos|epipremnum|swiss cheese/i,
    group: 'Climbing foliage (Monstera, Pothos, Philodendron)',
    water: 7, fert: 30,
    tips: ['Water when the top 2–3 cm of soil feels dry.', 'Bright, indirect light gives the biggest leaves.', 'Wipe the leaves now and then so they can take in light.', 'Give it a support pole if you want it to climb.'],
  },
  {
    match: /fern/i,
    group: 'Ferns',
    water: 3, fert: 30,
    tips: ['Keep the soil evenly moist, never soggy or bone dry.', 'Likes humidity. Mist it or stand it on a pebble tray.', 'Keep it out of direct sun and away from heaters.'],
  },
  {
    match: /orchid|phalaenopsis/i,
    group: 'Orchids',
    water: 7, fert: 14,
    tips: ['Water when the roots turn silvery-grey, and let the pot drain fully.', 'Bright, indirect light; no direct midday sun.', 'Use a weak orchid fertilizer every second watering.'],
  },
  {
    match: /basil|mint|herb|parsley|cilantro|coriander|rosemary|thyme/i,
    group: 'Herbs',
    water: 2, fert: 14,
    tips: ['Keep the soil lightly moist and give it 6+ hours of sun.', 'Pinch off flower buds and harvest often to keep it bushy.', 'Feed lightly every two weeks while it is growing.'],
  },
  {
    match: /fiddle|ficus|rubber|lyrata/i,
    group: 'Ficus',
    water: 7, fert: 30,
    tips: ['Prefers a steady spot. Moving it often causes leaf drop.', 'Bright, indirect light and no cold drafts.', 'Water when the top 3–5 cm of soil are dry.'],
  },
  {
    match: /peace lily|spathiphyllum/i,
    group: 'Peace lily',
    water: 5, fert: 30,
    tips: ['It droops when thirsty and recovers quickly after watering.', 'Tolerates low light but blooms better in medium light.', 'Use room-temperature water.'],
  },
]

const DEFAULT = {
  group: 'General houseplant',
  water: 7, fert: 30,
  tips: ['Check the soil with your finger before watering.', 'Most houseplants like bright, indirect light.', 'Use a pot with drainage holes and empty any saucer after watering.', 'Fertilize only in spring and summer, at half strength.'],
}

export function getCareGuide(plant) {
  const text = `${plant.type || ''} ${plant.name || ''}`
  return GUIDE.find((g) => g.match.test(text)) || DEFAULT
}
