import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { CalendarDays, MessageSquare } from 'lucide-react'
import { phone, text, vehicles } from '../data/business'
import { chosenPackage, messageFor, photoCount } from '../data/quote'
import { Choice } from '../components/Choice'
import { Field, PackageChoice, RequestFrame, spotsLabel, useSteps } from '../components/RequestForm'
import { TextOnPhone, isPhone } from '../components/TextOnPhone'
import { PhotoField } from '../components/PhotoField'
import { SpotPicker } from '../components/SpotPicker'
import { useRequest } from '../components/RequestContext'

const steps = [
  { title: 'What size is your car?', short: 'Size', fields: [] },
  { title: 'What needs cleaning?', short: 'Spots', fields: [] },
  { title: 'Your quote', short: 'Quote', fields: ['car', 'zip'] },
]
const last = steps.length - 1

// The price shows without any contact details. Those are only for the text to Berto.
export function Quote() {
  const { request, update } = useRequest()
  const { state } = useLocation()
  const flow = useSteps(steps, request, state?.ready && chosenPackage(request) ? last : 0)
  const [sending, setSending] = useState(false)
  const [status, setStatus] = useState('')
  const message = messageFor(request)
  const photos = request.photos.length > 0 && photoCount(request)
  const href = `${text}?&body=${encodeURIComponent(message)}`

  function send() {
    if (flow.step < last) return flow.go(flow.step + 1)
    if (!flow.check()) return
    if (!isPhone()) return setSending(true)
    setStatus(`Your text to Berto is ready in your messages. ${photos ? `Attach your ${photos}, then press send.` : 'Just press send.'} If nothing opened, text ${phone}.`)
    window.location.href = href
  }

  return <RequestFrame steps={steps} flow={flow} request={request} onSubmit={send}
    submitLabel={flow.step === last ? null : flow.step === 1 ? spotsLabel(request) : 'Continue'}>
    {flow.step === 0 && <Choice legend="Vehicle size" hideLegend name="vehicle" className="choice-large" options={vehicles} value={request.vehicle} onChange={(vehicle) => update({ vehicle })} />}
    {flow.step === 1 && <SpotPicker id="quote" />}
    {flow.step === 2 && <div className="quote-result">
      <PackageChoice request={request} update={update} />
      <div className="stack">
        <div>
          <h2>Send it to Berto</h2>
          <p className="muted">Tap Send Message and your messages open with everything already written. {photos ? `Attach your ${photos} there, then press send.` : 'Just press send.'}</p>
        </div>
        <Field id="car" label="Year, make and model" autoComplete="off" placeholder="2021 Toyota Camry" value={request.car} error={flow.errors.car} onChange={(event) => update({ car: event.target.value })} />
        <div className="field-pair">
          <Field id="zip" label="ZIP code" inputMode="numeric" autoComplete="postal-code" maxLength={5} value={request.zip} error={flow.errors.zip} onChange={(event) => update({ zip: event.target.value.replace(/\D/g, '') })} />
          <Field id="customer" label="Name (optional)" autoComplete="name" value={request.customer} onChange={(event) => update({ customer: event.target.value })} />
        </div>
        <PhotoField request={request} update={update} />
        <div className="actions">
          <button type="submit" className="button primary"><MessageSquare aria-hidden="true" />Send Message</button>
          <Link className="button secondary" to="/book" state={{ ready: true }}><CalendarDays aria-hidden="true" />Book this instead</Link>
        </div>
        <p role="status" className="muted">{status}</p>
      </div>
    </div>}
    {sending && <TextOnPhone message={message} photos={photos} href={href} onClose={() => setSending(false)} />}
  </RequestFrame>
}
