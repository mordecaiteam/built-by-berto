import React, { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Check } from 'lucide-react'
import { packages, priceNote } from '../data/business'
import { chosenPackage, errorsFor, estimate, money, startingPrice, suggestedPackage } from '../data/quote'

// Pieces shared by the quote page and the booking page.

export function Field({ id, label, error, help, ...input }) {
  return <div className="field">
    <label className="field-label" htmlFor={id}>{label}</label>
    <input id={id} aria-invalid={Boolean(error)} aria-describedby={error ? id + '-error' : help ? id + '-help' : undefined} {...input} />
    {error ? <p className="field-error" id={id + '-error'}>{error}</p> : help && <p className="field-help" id={id + '-help'}>{help}</p>}
  </div>
}

export function PackageChoice({ request, update, error }) {
  const suggested = suggestedPackage(request)
  const chosen = chosenPackage(request)
  return <fieldset className="package-choice" aria-describedby={error ? 'package-error' : undefined}>
    <legend className="sr-only">Package</legend>
    {packages.map((entry) => <label key={entry.id}>
      <input type="radio" name="package" value={entry.id} checked={chosen === entry.id} onChange={() => update({ package: entry.id })} />
      <span className="package-row">
        <span className="package-row-head"><strong>{entry.name}</strong>{suggested === entry.id && <span className="tag">Fits your spots</span>}<span className="package-row-price">{entry.from && 'from '}${entry.prices[request.vehicle]}</span></span>
        <span>{entry.best}</span>
        <span className="muted">{entry.includes.join(', ')}</span>
      </span>
    </label>)}
    {error && <p className="field-error" id="package-error">{error}</p>}
    <p className="fine-print">{priceNote}</p>
  </fieldset>
}

// Keeps the current step, its errors and the focus. check() focuses the first missing field and returns false.
export function useSteps(steps, request, firstStep = 0) {
  const [step, setStep] = useState(firstStep)
  const [back, setBack] = useState(false)
  const [showErrors, setShowErrors] = useState(false)
  const heading = useRef(null)
  const moved = useRef(false)

  useEffect(() => {
    if (!moved.current) return
    window.scrollTo(0, 0)
    heading.current.focus({ preventScroll: true })
  }, [step])

  function go(next) {
    moved.current = true
    setBack(next < step)
    setShowErrors(false)
    setStep(next)
  }
  function check() {
    const found = errorsFor(request)
    const first = steps[step].fields.find((field) => found[field])
    if (!first) return true
    setShowErrors(true)
    const target = document.getElementById(first) ?? document.querySelector(`input[name="${first}"]`)
    target.focus()
    return false
  }
  return { step, back, go, check, heading, errors: showErrors ? errorsFor(request) : {} }
}

// Tabs, progress, heading and the price bar around whichever step is showing.
export function RequestFrame({ steps, flow, request, title, locked, onSubmit, submitLabel, children }) {
  const { step, back, go, heading } = flow
  const price = estimate(request)
  return <form className="book" noValidate onSubmit={(event) => { event.preventDefault(); onSubmit() }}>
    <div className="wrap book-body">
      {!locked && <nav className="request-tabs" aria-label="Quote or booking">
        <NavLink to="/quote"><strong>Get a quote</strong><span>See your price, no commitment</span></NavLink>
        <NavLink to="/book"><strong>Book a time</strong><span>Pick a day on the calendar</span></NavLink>
      </nav>}
      <ol className="steps" aria-label="Progress" style={{ '--steps': steps.length }}>
        {steps.map(({ short }, index) => <li key={short} aria-current={index === step ? 'step' : undefined} data-done={index < step || undefined}>
          {index < step && !locked ? <button type="button" onClick={() => go(index)}><Check aria-hidden="true" />{short}</button> : <span>{short}</span>}
        </li>)}
      </ol>
      <div key={step} className="step-panel" data-back={back || undefined}>
        <h1 ref={heading} tabIndex={-1}>{title ?? steps[step].title}</h1>
        {children}
      </div>
    </div>
    <div className="book-bar"><div className="wrap">
      <p aria-live="polite">{price
        ? <><strong>{money(price)}</strong><span>{price.name} package</span></>
        : <><strong>from ${startingPrice(request.vehicle)}</strong><span>Packages for your size</span></>}</p>
      <div className="actions">
        {step > 0 && !locked && <button type="button" className="button secondary" onClick={() => go(step - 1)}>Back</button>}
        {submitLabel && <button type="submit" className="button primary">{submitLabel}</button>}
      </div>
    </div></div>
  </form>
}

export const spotsLabel = (request) => (Object.keys(request.spots).length ? 'Continue' : 'Skip')
