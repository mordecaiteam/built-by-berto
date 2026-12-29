import React from 'react'
import { issues, vehicles } from '../data/business'
import { layouts } from '../data/carParts'

const issueById = Object.fromEntries(issues.map((issue) => [issue.id, issue]))

function Part({ part, issue, onToggle }) {
  const [x, y, width, height] = part.shapes[0]
  // Parts made of two strips are too narrow for a word, so they show a check on each strip instead.
  const narrow = width < 40
  return <g className="car-part" role="checkbox" tabIndex={0} aria-checked={Boolean(issue)}
    aria-label={issue ? `${part.label}, ${issue.label}` : part.label}
    onClick={onToggle}
    onKeyDown={(event) => {
      if (event.key !== ' ' && event.key !== 'Enter') return
      event.preventDefault()
      onToggle()
    }}>
    <title>{part.label}</title>
    {part.shapes.map(([sx, sy, w, h, r]) => <rect key={sx} x={sx} y={sy} width={w} height={h} rx={r} />)}
    {part.seat && <rect className="car-headrest" x={x + width / 2 - 13} y={y + height - 13} width="26" height="7" rx="3.5" />}
    {issue && !narrow && <text x={x + width / 2} y={y + height / 2 + 4}>{issue.short}</text>}
    {issue && narrow && part.shapes.map(([sx, sy, w, h]) => <path key={sx} className="car-check" d={`M${sx + w / 2 - 6} ${sy + h / 2} l4 5 l8 -10`} />)}
  </g>
}

export function CarDiagram({ vehicle, spots, onToggle }) {
  const layout = layouts[vehicles.find((entry) => entry.id === vehicle).layout]
  return <svg className="car" viewBox="22 14 296 664" role="group" aria-label="Car interior from above, front at the top">
    <g className="car-shell" aria-hidden="true">
      <path className="car-body" d="M170 20 C116 20 74 30 60 62 C50 86 48 130 48 176 V560 C48 612 54 642 74 656 C100 670 240 670 266 656 C286 642 292 612 292 560 V176 C292 130 290 86 280 62 C266 30 224 20 170 20 Z" />
      <path d="M112 34 L96 138 M228 34 L244 138" />
      <path d="M62 66 Q74 44 98 38 M278 66 Q266 44 242 38" />
      <path className="car-glass" d="M72 184 L88 144 Q170 128 252 144 L268 184 Q170 172 72 184 Z" />
      <path className="car-glass" d={layout.rearWindow} />
      <path d="M48 196 L28 204 Q24 218 34 222 L48 218 M292 196 L312 204 Q316 218 306 222 L292 218" />
      <rect className="car-cabin" x="50" y="188" width="240" height={vehicle === 'sedan' ? 294 : 428} rx="16" />
    </g>
    {layout.parts.map((part) => <Part key={part.id} part={part} issue={issueById[spots[part.id]]} onToggle={() => onToggle(part.id)} />)}
    <g className="car-wheel" aria-hidden="true"><circle cx="116" cy="211" r="15" /><path d="M101 211 H131 M116 211 V226" /></g>
  </svg>
}
