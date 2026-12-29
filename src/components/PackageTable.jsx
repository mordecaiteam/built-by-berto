import React from 'react'
import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import { packages, priceNote, vehicles } from '../data/business'
import { Choice } from './Choice'
import { useRequest } from './RequestContext'

export function PackageTable() {
  const { request, update } = useRequest()
  return <>
    <Choice legend="Vehicle size" name="package-vehicle" options={vehicles} value={request.vehicle} onChange={(vehicle) => update({ vehicle })} />
    <div className="packages" data-reveal="group">
      {packages.map((entry) => <article key={entry.id} className="package">
        <div className="package-head">
          <h3>{entry.name}</h3>
          <p className="price">{entry.from && <span>from</span>}${entry.prices[request.vehicle]}</p>
        </div>
        <p>{entry.best}</p>
        <ul>{entry.includes.map((item) => <li key={item}><Check aria-hidden="true" />{item}</li>)}</ul>
        <div className="actions">
          <Link className="button primary" to="/quote" state={{ ready: true }} onClick={() => update({ package: entry.id })}>Quote {entry.name}</Link>
          <Link className="button secondary" to="/book" onClick={() => update({ package: entry.id })}>Book</Link>
        </div>
      </article>)}
    </div>
    <p className="fine-print">{priceNote}</p>
  </>
}
