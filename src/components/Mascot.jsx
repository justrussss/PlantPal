const INK = '#173324'

const POTS = {
  terra: { body: '#e8855a', shade: '#c96a42', rim: '#f2a07a', face: INK },
  cream: { body: '#efe4cc', shade: '#d9ccae', rim: '#f8f0dd', face: INK },
  night: { body: '#454861', shade: '#33364b', rim: '#5a5d7a', face: '#fff6e6' },
  sage: { body: '#8fbf9f', shade: '#76a688', rim: '#a9d2b7', face: INK },
}

// Pot silhouettes share the same top edge so every plant sits in the same spot.
function Pot({ pot }) {
  const c = POTS[pot] || POTS.terra
  const s = { stroke: INK, strokeWidth: 6, strokeLinejoin: 'round' }
  if (pot === 'cream') {
    return (
      <g>
        <path d="M56 132 C46 178 62 204 86 206 H114 C138 204 154 178 144 132 Z" fill={c.body} {...s} />
        <path d="M128 140 C134 168 128 190 116 200" fill="none" stroke={c.shade} strokeWidth="7" strokeLinecap="round" />
        <rect x="50" y="120" width="100" height="20" rx="10" fill={c.rim} {...s} />
      </g>
    )
  }
  if (pot === 'night') {
    return (
      <g>
        <path d="M62 132 H138 V194 Q138 206 126 206 H74 Q62 206 62 194 Z" fill={c.body} {...s} />
        <path d="M122 138 V198" stroke={c.shade} strokeWidth="8" strokeLinecap="round" />
        <rect x="56" y="120" width="88" height="18" rx="9" fill={c.rim} {...s} />
      </g>
    )
  }
  return (
    <g>
      <path d="M60 132 H140 L129 196 Q128 206 117 206 H83 Q72 206 71 196 Z" fill={c.body} {...s} />
      <path d="M126 138 L119 198" stroke={c.shade} strokeWidth="8" strokeLinecap="round" />
      {pot === 'sage' && <path d="M66 156 H134" stroke={c.shade} strokeWidth="6" strokeLinecap="round" />}
      <rect x="52" y="118" width="96" height="24" rx="11" fill={c.rim} {...s} />
    </g>
  )
}

function Leaves({ variant, mood }) {
  const thirsty = mood === 'thirsty'
  const leaf = thirsty ? '#b4cf55' : '#5fd37a'
  const light = thirsty ? '#d2e57d' : '#9aeaa8'
  const deep = thirsty ? '#8fae3d' : '#34a95a'
  const s = { stroke: INK, strokeWidth: 6, strokeLinejoin: 'round', strokeLinecap: 'round' }
  const d = thirsty ? 24 : 0 // drooping angle

  if (variant === 'spiky') {
    return (
      <g>
        <g transform={`rotate(${-d} 100 124)`}>
          <path d="M100 124 C78 104 52 92 14 88 C40 72 84 82 100 124 Z" fill={deep} {...s} />
          <path d="M100 124 C86 88 66 64 36 40 C70 40 98 78 100 124 Z" fill={leaf} {...s} />
        </g>
        <g transform={`rotate(${d} 100 124)`}>
          <path d="M100 124 C122 104 148 92 186 88 C160 72 116 82 100 124 Z" fill={deep} {...s} />
          <path d="M100 124 C114 88 134 64 164 40 C130 40 102 78 100 124 Z" fill={leaf} {...s} />
        </g>
        <path d="M100 124 C86 84 88 40 100 4 C112 40 114 84 100 124 Z" fill={light} {...s} />
        <path d="M100 112 C97 84 98 48 100 22" fill="none" stroke={INK} strokeWidth="3" opacity=".25" />
        <path d="M70 70 C80 82 90 98 94 114" fill="none" stroke={INK} strokeWidth="3" opacity=".25" />
        <path d="M130 70 C120 82 110 98 106 114" fill="none" stroke={INK} strokeWidth="3" opacity=".25" />
      </g>
    )
  }

  if (variant === 'bush') {
    return (
      <g>
        <path d="M100 122 C100 112 100 104 100 96" stroke={INK} strokeWidth="7" fill="none" strokeLinecap="round" />
        <g transform={`rotate(${-d / 2} 100 110)`}>
          <ellipse cx="62" cy="94" rx="30" ry="26" fill={deep} {...s} />
          <ellipse cx="46" cy="70" rx="18" ry="16" fill={leaf} {...s} />
        </g>
        <g transform={`rotate(${d / 2} 100 110)`}>
          <ellipse cx="138" cy="94" rx="30" ry="26" fill={deep} {...s} />
          <ellipse cx="154" cy="70" rx="18" ry="16" fill={leaf} {...s} />
        </g>
        <ellipse cx="100" cy="72" rx="36" ry="34" fill={leaf} {...s} />
        <ellipse cx="100" cy="34" rx="20" ry="18" fill={light} {...s} />
        <path d="M84 62 C88 54 96 50 104 52" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".55" />
        <path d="M46 62 C50 58 54 58 58 60" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" opacity=".45" />
      </g>
    )
  }

  // leafy (monstera / pothos style): big heart-shaped leaves on stems
  return (
    <g>
      <path d="M100 122 C100 96 100 70 100 44" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" />
      <g transform={`rotate(${-d} 100 110)`}>
        <path d="M100 108 C70 114 30 98 22 62 C58 48 96 70 100 108 Z" fill={leaf} {...s} />
        <path d="M100 108 C80 92 56 78 34 68" fill="none" stroke={INK} strokeWidth="3" opacity=".3" strokeLinecap="round" />
      </g>
      <g transform={`rotate(${d} 100 110)`}>
        <path d="M100 100 C132 106 172 90 180 54 C144 40 104 62 100 100 Z" fill={leaf} {...s} />
        <path d="M100 100 C120 84 144 70 166 60" fill="none" stroke={INK} strokeWidth="3" opacity=".3" strokeLinecap="round" />
      </g>
      <path d="M100 80 C78 62 80 28 100 8 C120 28 122 62 100 80 Z" fill={light} {...s} />
      <path d="M100 74 C98 54 98 34 100 20" fill="none" stroke={INK} strokeWidth="3" opacity=".3" strokeLinecap="round" />
    </g>
  )
}

// Cartoon potted plant on a little pedestal.
// face: show a character face on the pot (used for the empty state and 404 only)
// mood: 'happy' | 'thirsty' | 'sleepy'   variant: 'leafy' | 'spiky' | 'bush'   pot: terra | cream | night | sage
export default function Mascot({
  mood = 'happy', variant = 'leafy', pot = 'terra', pedestal = true, face = false,
  size = 180, className = '', title = 'Potted plant',
}) {
  const c = POTS[pot] || POTS.terra
  const mouth = mood === 'happy' ? 'M88 176 Q100 190 112 176' : mood === 'thirsty' ? 'M90 184 Q100 174 110 184' : 'M92 180 L108 180'

  return (
    <svg
      className={`mascot mascot--${mood} ${className}`}
      width={size}
      height={size * 1.13}
      viewBox="0 0 200 226"
      role="img"
      aria-label={title}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {pedestal ? (
        <g>
          <ellipse cx="100" cy="216" rx="84" ry="9" fill="#06170e" opacity=".5" />
          <rect x="30" y="203" width="140" height="14" rx="7" fill="#3a8259" stroke={INK} strokeWidth="5" />
          <rect x="44" y="204.5" width="112" height="4" rx="2" fill="#86d9a6" opacity=".5" />
        </g>
      ) : (
        <ellipse cx="100" cy="214" rx="52" ry="7" fill="#06170e" opacity=".4" />
      )}

      <g className="mascot-leaves">
        <Leaves variant={variant} mood={mood} />
      </g>
      <Pot pot={pot} />

      {face && (
        <g>
          {mood === 'sleepy' ? (
            <>
              <path d="M79 164 Q86 169 93 164" fill="none" stroke={c.face} strokeWidth="4" />
              <path d="M107 164 Q114 169 121 164" fill="none" stroke={c.face} strokeWidth="4" />
            </>
          ) : (
            <>
              <circle cx="86" cy="164" r="6" fill={c.face} />
              <circle cx="114" cy="164" r="6" fill={c.face} />
              <circle cx="88" cy="162" r="2" fill={pot === 'night' ? INK : '#fff'} />
              <circle cx="116" cy="162" r="2" fill={pot === 'night' ? INK : '#fff'} />
            </>
          )}
          <circle cx="73" cy="176" r="6" fill="#ff8fab" opacity=".7" />
          <circle cx="127" cy="176" r="6" fill="#ff8fab" opacity=".7" />
          <path d={mouth} fill="none" stroke={c.face} strokeWidth="4" />
        </g>
      )}

      {mood === 'thirsty' && (
        <path className="mascot-drop" d="M164 122 C164 122 154 136 154 142 A10 10 0 0 0 174 142 C174 136 164 122 164 122 Z" fill="#8fd8ff" stroke={INK} strokeWidth="4" />
      )}
      {mood === 'sleepy' && (
        <text x="150" y="108" fontFamily="Fredoka, sans-serif" fontWeight="700" fontSize="26" fill="#eaf7ec">z</text>
      )}
    </svg>
  )
}
