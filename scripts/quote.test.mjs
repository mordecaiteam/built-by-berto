import test from 'node:test'
import assert from 'node:assert/strict'
import { addPhotos, calendlyUrl, emptyRequest, errorsFor, estimate, formatPhone, groupedSpots, isBrooklyn, isNewYorkCity, messageFor, money, suggestedPackage, toggleSpot } from '../src/data/quote.js'
import { issues } from '../src/data/business.js'

const make = (changes) => ({ ...emptyRequest, ...changes })

test('every published price', () => {
  const prices = { basic: [65, 75, 85], gold: [115, 135, 155], diamond: [250, 300, 350] }
  for (const [id, list] of Object.entries(prices)) {
    ['sedan', 'suv', 'large'].forEach((vehicle, i) => assert.equal(estimate(make({ package: id, vehicle })).total, list[i]))
  }
  assert.equal(money(estimate(make({ package: 'diamond' }))), 'from $250')
  assert.equal(money(estimate(make({ package: 'gold' }))), '$115')
})

test('suggestion covers the worst marked issue', () => {
  assert.equal(suggestedPackage(emptyRequest), null)
  assert.equal(suggestedPackage(make({ spots: { dash: 'crumbs' } })), 'gold')
  assert.equal(suggestedPackage(make({ spots: { dash: 'crumbs', 'seat-rl': 'stains' } })), 'diamond')
})

test('marks toggle, and replace a different issue', () => {
  const once = toggleSpot({}, 'dash', 'crumbs')
  assert.deepEqual(toggleSpot(once, 'dash', 'crumbs'), {})
  assert.deepEqual(toggleSpot(once, 'dash', 'grime'), { dash: 'grime' })
})

test('third-row marks do not count on a sedan', () => {
  const request = make({ spots: { 'seat-3l': 'stains' } })
  assert.equal(suggestedPackage(request), null)
  assert.deepEqual(groupedSpots(request), [])
  assert.equal(suggestedPackage({ ...request, vehicle: 'large' }), 'diamond')
})

test('per-spot price is added when a client sets one', () => {
  const stains = issues.find((issue) => issue.id === 'stains')
  stains.pricePerSpot = 20
  assert.equal(estimate(make({ package: 'gold', spots: { 'seat-rl': 'stains', 'seat-rr': 'stains' } })).total, 155)
  stains.pricePerSpot = null
})

test('phone dashes', () => {
  const cases = { '': '', 347: '347', 3475: '347-5', 3475550100: '347-555-0100', '347-': '347', '+1 (347) 555-0100': '347-555-0100', 34755501009: '347-555-0100' }
  for (const [typed, shown] of Object.entries(cases)) assert.equal(formatPhone(typed), shown)
})

test('ZIP areas', () => {
  assert.ok(isBrooklyn('11220')); assert.ok(!isBrooklyn('11354'))
  for (const zip of ['11220', '11354', '10001', '10451', '10301', '11101', '11004', '11691']) assert.ok(isNewYorkCity(zip), zip)
  for (const zip of ['07030', '11501', '11021', '10701', '11701']) assert.ok(!isNewYorkCity(zip), zip)
})

const booking = make({ car: '2020 Honda Civic', customer: 'Sam', zip: '11220', phone: '718-555-0100', address: '1 Test St & Rear', spots: { 'seat-rl': 'stains', 'seat-rr': 'stains' } })

test('a booking needs every contact detail', () => {
  assert.deepEqual(errorsFor(booking), {})
  assert.deepEqual(Object.keys(errorsFor(emptyRequest)), ['car', 'package', 'customer', 'zip', 'phone', 'address'])
})

test('text message contains the whole request', () => {
  const text = messageFor(booking)
  for (const part of ['Sam', '2020 Honda Civic (Sedan)', '1 Test St & Rear, 11220', 'Diamond, from $250', 'Stains and spills: Rear left seat, Rear right seat']) assert.ok(text.includes(part), part)
})

test('a quote needs only the car and ZIP, and skips blank lines', () => {
  const text = messageFor(make({ car: '2020 Honda Civic', zip: '11220' }))
  assert.deepEqual(text.split('\n').slice(1), ['Vehicle: 2020 Honda Civic (Sedan)', 'ZIP: 11220', 'Package: not sure yet'])
})

test('photos stop at 10, skip repeats and are counted in the message', () => {
  const files = Array.from({ length: 12 }, (_, i) => ({ name: `car-${i}.jpg`, size: 1, lastModified: 1 }))
  const { next, leftOut } = addPhotos([], files)
  assert.deepEqual([next.length, leftOut], [10, 2])
  assert.deepEqual(addPhotos(next.slice(0, 3), files.slice(0, 3)), { next: next.slice(0, 3), leftOut: 0 })
  assert.ok(messageFor({ ...booking, photos: next.slice(0, 1) }).includes('Photos: 1, sending by text'))
  assert.ok(!messageFor(booking).includes('Photos'))
})

test('Calendly receives the name and job details intact', () => {
  const url = calendlyUrl('https://calendly.com/someone/event', booking, 'localhost')
  assert.ok(!url.includes('+'))
  const values = new URL(url).searchParams
  assert.equal(values.get('name'), 'Sam')
  for (const part of ['Phone: 718-555-0100', 'Address: 1 Test St & Rear, 11220', 'Diamond, from $250', 'Rear left seat']) assert.ok(values.get('a1').includes(part), part)
})
