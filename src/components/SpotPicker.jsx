import React from 'react'
import { X } from 'lucide-react'
import { issues, vehicles } from '../data/business'
import { groupedSpots, spotsOn, toggleSpot } from '../data/quote'
import { CarDiagram } from './CarDiagram'
import { Choice } from './Choice'
import { useRequest } from './RequestContext'

// Pick a problem, then tap where it is. Used on the home page and in the booking form.
export function SpotPicker({ id, showVehicle, children }) {
  const { request, update } = useRequest()
  const groups = groupedSpots(request)
  const count = groups.reduce((sum, group) => sum + group.parts.length, 0)
  const toggle = (part) => update((current) => ({ spots: toggleSpot(current.spots, part, current.issue), package: null }))

  return <div className="picker">
    <div className="picker-car"><CarDiagram vehicle={request.vehicle} spots={spotsOn(request.vehicle, request.spots)} onToggle={toggle} /></div>
    <div className="picker-controls">
      {showVehicle && <Choice legend="Your vehicle" name={id + '-vehicle'} options={vehicles} value={request.vehicle} onChange={(vehicle) => update({ vehicle })} />}
      <Choice legend="What are you marking?" name={id + '-issue'} className="choice-grid" options={issues} value={request.issue} onChange={(issue) => update({ issue })} />
      <div className="marks">
        <p className="sr-only" aria-live="polite">{count === 1 ? '1 spot marked' : `${count} spots marked`}</p>
        {count === 0 ? <p className="muted">Tap a seat, mat or panel on the car to mark it.</p> : <>
          {groups.map(({ issue, parts }) => <div key={issue.id} className="mark-group">
            <h3>{issue.label}</h3>
            <ul>{parts.map((part) => <li key={part.id}>
              <button type="button" onClick={() => update({ spots: toggleSpot(request.spots, part.id, issue.id), package: null })} aria-label={`Remove ${part.label}`}>{part.label}<X aria-hidden="true" /></button>
            </li>)}</ul>
          </div>)}
          <button type="button" className="text-button" onClick={() => update({ spots: {}, package: null })}>Clear all</button>
        </>}
      </div>
      {children}
    </div>
  </div>
}
