const base = {
  width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: '#2b2a33',
  strokeWidth: 2.4, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true,
}

export const DropIcon = (p) => (
  <svg {...base} {...p}><path d="M12 3 C12 3 5.5 10.5 5.5 14.5 a6.5 6.5 0 0 0 13 0 C18.5 10.5 12 3 12 3 Z" fill="#6ec6ff" /><path d="M9 15 a3 3 0 0 0 2.5 2.5" /></svg>
)

export const SparkleIcon = (p) => (
  <svg {...base} {...p}><path d="M12 3 L14 10 L21 12 L14 14 L12 21 L10 14 L3 12 L10 10 Z" fill="#ffd23f" /></svg>
)

export const LeafIcon = (p) => (
  <svg {...base} {...p}><path d="M20 4 C10 4 4 9 4 16 c0 2 1 4 3 4 7 0 13-6 13-16 Z" fill="#5ccf6e" /><path d="M5 20 C9 14 13 11 17 8" /></svg>
)

export const BellIcon = (p) => (
  <svg {...base} {...p}><path d="M6 17 V11 a6 6 0 0 1 12 0 v6 l2 2 H4 Z" fill="#ffd23f" /><path d="M10 21 a2 2 0 0 0 4 0" /></svg>
)

export function TaskIcon({ task, ...p }) {
  if (task === 'water') return <DropIcon {...p} />
  if (task === 'fertilize') return <SparkleIcon {...p} />
  return <LeafIcon {...p} />
}

export const ArrowIcon = (p) => (
  <svg {...base} {...p}><path d="M5 12 H19" /><path d="M13 6 L19 12 L13 18" /></svg>
)

export const TrashIcon = (p) => (
  <svg {...base} {...p}><path d="M4 7 H20" /><path d="M9 7 V4 H15 V7" /><path d="M6 7 L7 20 H17 L18 7" /><path d="M10 11 V16" /><path d="M14 11 V16" /></svg>
)

export const CalendarIcon = (p) => (
  <svg {...base} {...p}><rect x="3.5" y="5" width="17" height="15" rx="3" fill="#8fd8ff" /><path d="M3.5 10 H20.5" /><path d="M8 3 V7" /><path d="M16 3 V7" /></svg>
)

export const ChartIcon = (p) => (
  <svg {...base} {...p}><rect x="4" y="12" width="4" height="8" rx="1.2" fill="#ffb3d1" /><rect x="10" y="6" width="4" height="14" rx="1.2" fill="#ffd666" /><rect x="16" y="9" width="4" height="11" rx="1.2" fill="#5fd37a" /></svg>
)
