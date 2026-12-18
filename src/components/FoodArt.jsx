// Hand-drawn SVG food illustrations so every card has a crisp image with no external files.
export default function FoodArt({ kind = 'burger', patties = 1, cheese = false, chicken = false, spicy = false, sauce = '#c8301f' }) {
  if (kind === 'fries') {
    const h = [70, 88, 60, 96, 76, 90, 64, 82, 72]
    return (
      <svg viewBox="0 0 200 180" role="img" aria-label="Loaded fries">
        {h.map((v, i) => (
          <rect key={i} x={46 + i * 12} y={120 - v} width="10" height={v} rx="2" fill={i % 2 ? '#f5b82e' : '#e9a526'} transform={`rotate(${(i - 4) * 4} ${51 + i * 12} 120)`} />
        ))}
        <path d="M50 78 q20 18 40 4 t50 6 t12 -2 v14 q-30 16 -60 4 t-42 -4z" fill="#f5b82e" opacity=".9" />
        <circle cx="84" cy="84" r="5" fill="#6aa84f" /><circle cx="122" cy="88" r="5" fill="#6aa84f" />
        <path d="M40 112 h120 l-12 56 h-96z" fill="#c8301f" />
        <path d="M44 132 h112 l-3 14 h-106z" fill="#f4e8cf" />
      </svg>
    )
  }
  const parts = []
  let y = 140
  parts.push(<path key="bb" d="M38 140 h124 v6 a14 14 0 0 1 -14 14 h-96 a14 14 0 0 1 -14 -14z" fill="#d98a3d" />)
  for (let i = 0; i < patties; i++) {
    y -= 15
    parts.push(chicken
      ? <rect key={'p' + i} x="34" y={y} width="132" height="17" rx="8" fill="#d9962f" stroke="#b97616" strokeWidth="2" strokeDasharray="3 4" />
      : <rect key={'p' + i} x="34" y={y} width="132" height="16" rx="8" fill="#4a2a1a" />)
    if (cheese) {
      y -= 4
      parts.push(<path key={'c' + i} d={`M36 ${y + 4} h128 l-6 12 l-12 -5 l-12 11 l-14 -9 l-14 8 l-12 -9 l-14 7 l-12 -8 l-10 6z`} fill="#f5b82e" />)
    }
  }
  y -= 4
  parts.push(<path key="sauce" d={`M40 ${y + 4} q10 -8 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 v6 h-120z`} fill={sauce} />)
  y -= 8
  parts.push(<path key="lt" d={`M32 ${y + 8} q8 -12 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 v6 h-128z`} fill="#6aa84f" />)
  y -= 6
  parts.push(<rect key="tm" x="40" y={y} width="120" height="8" rx="4" fill="#c8301f" />)
  const top = y
  parts.push(<path key="tb" d={`M36 ${top} a64 50 0 0 1 128 0 z`} fill="#e0983f" />)
  ;[[70, 14], [90, 24], [112, 18], [132, 28], [100, 36], [60, 30], [148, 38]].forEach(([x, dy], i) =>
    parts.push(<ellipse key={'s' + i} cx={x} cy={top - 50 + dy} rx="4" ry="2" fill="#f6ecd2" transform={`rotate(${i * 25} ${x} ${top - 50 + dy})`} />))
  if (spicy) parts.push(<path key="chili" d={`M150 ${top - 18} q22 -4 26 12 q-14 -6 -26 -2z`} fill="#d12d1a" />)
  return (
    <svg viewBox="0 0 200 180" role="img" aria-label="Burger illustration">
      <g transform={`translate(0 ${Math.max(0, 40 - (top - 50)) })`}>{parts}</g>
    </svg>
  )
}