import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import logo from '../assets/logo.webp'
import foam from '../assets/splash-foam.webp'

// The squeegee's route over the glass, one drawing for wide screens and one for tall ones.
// drops are suds that slide down the clean glass after the blade: [x, y, radius, seconds].
const scenes = [
  {
    id: 'wide', width: 1600, height: 900, blade: 420,
    path: 'M-240 70 L1620 200 C1990 226 1980 560 1620 532 L0 392 C-360 362 -350 700 0 718 L1860 812',
    drops: [[210, 250, 13, .4], [520, 330, 9, .46], [1130, 300, 15, .55], [1420, 360, 10, .62], [1240, 640, 12, .74], [380, 560, 14, .86], [700, 800, 10, 1.02]],
  },
  {
    id: 'tall', width: 500, height: 1000, blade: 330,
    path: 'M-190 70 L510 170 C790 210 780 480 510 440 L0 350 C-290 300 -290 590 0 640 L510 720 C780 760 780 970 500 940 L-420 820',
    drops: [[110, 250, 8, .36], [390, 330, 10, .42], [150, 520, 9, .62], [350, 700, 10, .78], [90, 760, 7, .82]],
  },
]
// Suds the blade pushes ahead of it: [distance ahead, position along the blade from -1 to 1, radius].
const pile = [[4, -.95, 24], [14, -.78, 34], [8, -.55, 30], [22, -.36, 42], [12, -.12, 34], [24, .1, 46], [10, .33, 32], [22, .52, 40], [8, .74, 32], [12, .93, 26]]

function Scene({ id, width, height, blade, path, drops }) {
  const half = blade / 2
  const picture = { href: foam, preserveAspectRatio: 'xMidYMid slice' }
  return <svg className={'splash-scene splash-' + id} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid slice">
    <defs>
      <mask id={id + '-wiped'} maskUnits="userSpaceOnUse" x="0" y="0" width={width} height={height}>
        <rect width={width} height={height} fill="#fff" />
        <path className="splash-stroke" d={path} pathLength="1" fill="none" stroke="#000" strokeWidth={blade} />
      </mask>
      <clipPath id={id + '-pile'}>{pile.map(([x, y, r]) => <circle key={y} cx={x} cy={y * half} r={r} />)}</clipPath>
    </defs>
    <g mask={`url(#${id}-wiped)`}>
      <rect width={width} height={height} fill="#dce8ff" />
      <image {...picture} width={width} height={height} />
    </g>
    {drops.map(([x, y, r, at]) => <path key={x} className="splash-drop" style={{ animationDelay: at + 's' }}
      d={`M${x} ${y - r * 7} Q${x + r * .3} ${y - r * 2} ${x + r} ${y} A${r} ${r} 0 1 1 ${x - r} ${y} Q${x - r * .3} ${y - r * 2} ${x} ${y - r * 7} Z`} />)}
    <g className="splash-squeegee" style={{ offsetPath: `path("${path}")` }}>
      <image {...picture} x="-40" y={-half - 30} width="110" height={blade + 60} clipPath={`url(#${id}-pile)`} />
      <rect x="-150" y="-17" width="130" height="34" rx="10" fill="#1a5cff" />
      <rect x="-250" y="-24" width="125" height="48" rx="20" fill="#0b3fc4" />
      <path d="M-228 -10 H-150 M-228 0 H-150 M-228 10 H-150" stroke="#7ba6ff" strokeWidth="4" strokeLinecap="round" />
      <path d={`M-52 -44 H-24 V44 H-52 Z`} fill="#1a5cff" />
      <rect x="-28" y={-half} width="22" height={blade} rx="5" fill="#c9cfda" />
      <rect x="-22" y={-half + 4} width="5" height={blade - 8} fill="#fff" />
      <rect x="-7" y={-half - 4} width="9" height={blade + 8} rx="3" fill="#050608" />
    </g>
  </svg>
}

// Soap foam covers the screen, a squeegee swipes it off the logo, then the screen lifts off the home page.
// CSS runs it, so it starts before the script loads. It is only in the page when a visit begins on the home page.
export function Splash() {
  const { pathname } = useLocation()
  const [show, setShow] = useState(pathname === '/')
  useEffect(() => {
    if (!show) return
    const timer = setTimeout(() => setShow(false), 3000)
    return () => clearTimeout(timer)
  }, [])
  if (!show) return null
  return <div className="splash" aria-hidden="true">
    <img className="splash-logo" src={logo} alt="" width="480" height="410" fetchPriority="high" />
    {scenes.map((scene) => <Scene key={scene.id} {...scene} />)}
  </div>
}
