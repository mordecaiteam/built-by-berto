import React from 'react'
import { services, outsideNote } from '../data/business'
import { PackageTable } from '../components/PackageTable'
import { BeforeAfter } from './Home'

export function Services() {
  return <>
    <section className="section light page-top"><div className="wrap"><h1>Packages and prices</h1><PackageTable /></div></section>
    <section className="section"><div className="wrap services-grid" data-reveal="group">
      <div><h2>What Berto does</h2><ul className="service-list">{services.map((item) => <li key={item}>{item}</li>)}</ul></div>
      <div><h2>Before you book</h2>
        <p>Send your year, make, model and ZIP code. A few interior photos help Berto match you to the right package.</p>
        <p>{outsideNote}</p>
      </div>
    </div></section>
    <section className="section flush-top"><div className="wrap"><h2 data-reveal>Before and after</h2><BeforeAfter /></div></section>
  </>
}
