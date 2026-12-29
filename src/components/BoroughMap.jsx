import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { boroughShapes, home } from '../data/boroughs'

const useClientLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect
const lineHeight = 46

// Longitude and latitude to map units. A degree of longitude is about 0.758 as wide as one of latitude here.
const place = ([lon, lat]) => [Math.round((lon + 74.27) * 0.758 * 2300), Math.round((40.93 - lat) * 2300)]
const outlinePath = (points) => 'M' + points.map((point) => place(point).join(' ')).join('L') + 'Z'
const [homeX, homeY] = place(home.pin)

function route(pin) {
  const [x, y] = place(pin)
  const bend = Math.hypot(x - homeX, y - homeY) * 0.22
  return `M${homeX} ${homeY} Q${(homeX + x) / 2} ${(homeY + y) / 2 - bend} ${x} ${y}`
}

// The boroughs start apart and slide together the first time the map is on screen, then routes run out from
// Brooklyn. Without JavaScript or with reduced motion the finished map simply shows.
export function BoroughMap() {
  const map = useRef(null)
  const [apart, setApart] = useState(false)
  useClientLayoutEffect(() => {
    if (!window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (map.current.getBoundingClientRect().top < innerHeight * 0.6) return
    setApart(true)
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return
      observer.disconnect()
      setApart(false)
    }, { threshold: 0.4 })
    observer.observe(map.current)
    return () => observer.disconnect()
  }, [])

  return <svg ref={map} className="boroughs" data-apart={apart || undefined} viewBox="0 0 1000 1010" role="img"
    aria-label={'Map of New York City showing ' + boroughShapes.map(({ name }) => name).join(', ')}>
    {boroughShapes.map(({ name, outline, from: [x, y, turn] }, index) => <path key={name} d={outlinePath(outline)}
      className="borough" data-home={name === home.name || undefined}
      style={{ '--from': `translate(${x}px, ${y}px) rotate(${turn}deg)`, '--order': index }} />)}
    {boroughShapes.filter(({ pin }) => pin).map(({ name, pin }, index) => {
      const [x, y] = place(pin)
      return <g key={name} style={{ '--order': index }}>
        <path className="borough-route" d={route(pin)} pathLength="1" />
        <circle className="borough-pin" cx={x} cy={y} r="11" />
      </g>
    })}
    <circle className="borough-pin" data-home cx={homeX} cy={homeY} r="15" />
    {boroughShapes.map(({ name, lines, label, outside }) => {
      const [x, y] = place(label)
      return <text key={name} className="borough-label" data-outside={outside || undefined} x={x} y={y}>
        {lines.map((line, index) => <tspan key={line} x={x} dy={index ? lineHeight : 0}>{line}</tspan>)}
      </text>
    })}
  </svg>
}
