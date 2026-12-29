import React, { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { MessageSquare } from 'lucide-react'
import { calendly, name, outsideNote, text, vehicles } from '../data/business'
import { chosenPackage, formatPhone, isBrooklyn, isNewYorkCity, photoCount, photosMessageFor } from '../data/quote'
import { CalendlyBooking } from '../components/CalendlyBooking'
import { Choice } from '../components/Choice'
import { Field, PackageChoice, RequestFrame, spotsLabel, useSteps } from '../components/RequestForm'
import { PhotoField } from '../components/PhotoField'
import { SpotPicker } from '../components/SpotPicker'
import { useRequest } from '../components/RequestContext'

const steps = [
  { title: 'What do you drive?', short: 'Vehicle', fields: ['car'] },
  { title: 'What needs cleaning?', short: 'Spots', fields: [] },
  { title: 'Choose a package', short: 'Package', fields: ['package'] },
  { title: 'Your details', short: 'Details', fields: ['customer', 'zip', 'phone', 'address'] },
  { title: 'Pick a time', short: 'Time', fields: [] },
]

function DetailsStep({ request, update, errors }) {
  const full = request.zip.length === 5
  const area = !full ? 'Where the car will be parked.'
    : isBrooklyn(request.zip) ? "In Brooklyn, Berto's home area."
      : isNewYorkCity(request.zip) ? outsideNote
        : 'This looks outside the 5 boroughs, so ask Berto before you plan on a day.'
  return <div className="stack">
    <div className="field-pair">
      <Field id="customer" label="Your name" autoComplete="name" value={request.customer} error={errors.customer} onChange={(event) => update({ customer: event.target.value })} />
      <Field id="zip" label="ZIP code" inputMode="numeric" autoComplete="postal-code" maxLength={5} value={request.zip} error={errors.zip} help={area} onChange={(event) => update({ zip: event.target.value.replace(/\D/g, '') })} />
    </div>
    <div className="field-pair">
      <Field id="phone" label="Phone number" type="tel" autoComplete="tel" value={request.phone} error={errors.phone} onChange={(event) => update({ phone: formatPhone(event.target.value) })} />
      <Field id="address" label="Street address" autoComplete="street-address" value={request.address} error={errors.address} onChange={(event) => update({ address: event.target.value })} />
    </div>
    <PhotoField request={request} update={update} />
    <div className="field"><label className="field-label" htmlFor="notes">Anything else? (optional)</label><textarea id="notes" rows="3" maxLength={400} value={request.notes} onChange={(event) => update({ notes: event.target.value })} /></div>
  </div>
}

function CalendarStep({ request, booked, onBooked }) {
  return <div className="calendar-step">
    {calendly.isTest && <p className="notice">Test calendar. Bookings made here do not reach {name}.</p>}
    {booked
      ? <div role="status" className="booked">
        <p>Your time is reserved. Text Berto {request.photos.length ? `your ${photoCount(request)}` : 'a few photos of the car'} so the final price can be confirmed.</p>
        <a className="button primary" href={`${text}?&body=${encodeURIComponent(photosMessageFor(request))}`}><MessageSquare aria-hidden="true" />Text photos</a>
      </div>
      : <p>Pick a day and time. Your car details are already filled in.</p>}
    <CalendlyBooking request={request} onBooked={onBooked} />
    {!booked && <p>Not ready to book? <Link className="inline-link" to="/quote" state={{ ready: true }}>Get a quote instead</Link></p>}
  </div>
}

export function Book() {
  const { request, update } = useRequest()
  const { state } = useLocation()
  // Coming from a finished quote, skip whatever is already answered.
  const flow = useSteps(steps, request, state?.ready && request.car.trim() && chosenPackage(request) ? 3 : 0)
  const { step, errors } = flow
  const [booked, setBooked] = useState(false)

  useEffect(() => {
    if (!booked) return
    window.scrollTo(0, 0)
    flow.heading.current.focus({ preventScroll: true })
  }, [booked])

  return <RequestFrame steps={steps} flow={flow} request={request} locked={booked} title={booked ? "You're booked" : undefined}
    onSubmit={() => { if (step < 4 && flow.check()) flow.go(step + 1) }}
    submitLabel={step === 4 ? null : step === 1 ? spotsLabel(request) : 'Continue'}>
    {step === 0 && <div className="stack">
      <Choice legend="Vehicle size" name="vehicle" options={vehicles} value={request.vehicle} onChange={(vehicle) => update({ vehicle })} />
      <Field id="car" label="Year, make and model" autoComplete="off" placeholder="2021 Toyota Camry" value={request.car} error={errors.car} onChange={(event) => update({ car: event.target.value })} />
    </div>}
    {step === 1 && <SpotPicker id="book" />}
    {step === 2 && <PackageChoice request={request} update={update} error={errors.package} />}
    {step === 3 && <DetailsStep request={request} update={update} errors={errors} />}
    {step === 4 && <CalendarStep request={request} booked={booked} onBooked={() => setBooked(true)} />}
  </RequestFrame>
}
