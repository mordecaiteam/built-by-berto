import { issues, name, packages, vehicles } from './business.js'
import { layouts } from './carParts.js'

export const emptyRequest = {
  vehicle: 'sedan', car: '', spots: {}, issue: issues[0].id, package: null,
  zip: '', customer: '', phone: '', address: '', notes: '', photos: [],
}

export const maxPhotos = 10
export const photoCount = ({ photos }) => `${photos.length} ${photos.length === 1 ? 'photo' : 'photos'}`

// Adds files up to the limit, skips repeats and reports how many did not fit.
export function addPhotos(photos, files) {
  const key = (file) => [file.name, file.size, file.lastModified].join('|')
  const seen = new Set(photos.map(({ file }) => key(file)))
  const fresh = files.filter((file) => !seen.has(key(file)) && seen.add(key(file)))
  const room = maxPhotos - photos.length
  return { next: [...photos, ...fresh.slice(0, room).map((file) => ({ file }))], leftOut: Math.max(0, fresh.length - room) }
}

const byId = (list, id) => list.find((entry) => entry.id === id)
export const partsFor = (vehicle) => layouts[byId(vehicles, vehicle).layout].parts

// Drops marks that do not exist on the current vehicle, such as third-row seats after switching to a sedan.
export function spotsOn(vehicle, spots) {
  const ids = new Set(partsFor(vehicle).map((part) => part.id))
  return Object.fromEntries(Object.entries(spots).filter(([id]) => ids.has(id)))
}

// Tapping a part marks it with the chosen issue. Tapping again with the same issue clears it.
export function toggleSpot(spots, partId, issueId) {
  const next = { ...spots }
  if (next[partId] === issueId) delete next[partId]
  else next[partId] = issueId
  return next
}

// The lowest package that covers every marked issue, or null when nothing is marked.
export function suggestedPackage(request) {
  const marked = Object.values(spotsOn(request.vehicle, request.spots))
  const rank = Math.max(-1, ...marked.map((id) => packages.findIndex((entry) => entry.id === byId(issues, id).suggests)))
  return rank < 0 ? null : packages[rank].id
}

export const chosenPackage = (request) => request.package ?? suggestedPackage(request)

// Marked parts grouped by issue, in the order the car is drawn.
export function groupedSpots(request) {
  const spots = spotsOn(request.vehicle, request.spots)
  return issues
    .map((issue) => ({ issue, parts: partsFor(request.vehicle).filter((part) => spots[part.id] === issue.id) }))
    .filter((group) => group.parts.length)
}

export function estimate(request) {
  const chosen = byId(packages, chosenPackage(request))
  if (!chosen) return null
  const groups = groupedSpots(request)
  const extras = groups.reduce((sum, { issue, parts }) => sum + (issue.pricePerSpot ?? 0) * parts.length, 0)
  return { name: chosen.name, from: chosen.from, total: chosen.prices[request.vehicle] + extras }
}

export const startingPrice = (vehicle) => Math.min(...packages.map((entry) => entry.prices[vehicle]))
export const money = ({ from, total }) => `${from ? 'from ' : ''}$${total}`
export const isBrooklyn = (zip) => /^112\d\d$/.test(zip)
export const isNewYorkCity = (zip) => /^(10[0-4]\d\d|1100[45]|11[12346]\d\d)$/.test(zip)

// Adds dashes as the visitor types: 347-555-0100. A leading country code 1 is dropped.
export function formatPhone(value) {
  const digits = value.replace(/\D/g, '').replace(/^1/, '').slice(0, 10)
  return [digits.slice(0, 3), digits.slice(3, 6), digits.slice(6)].filter(Boolean).join('-')
}

export function errorsFor(request) {
  const errors = {}
  if (!request.car.trim()) errors.car = 'Enter your year, make and model.'
  if (!chosenPackage(request)) errors.package = 'Choose a package.'
  if (!request.customer.trim()) errors.customer = 'Enter your name.'
  if (!/^\d{5}$/.test(request.zip)) errors.zip = 'Enter a 5-digit ZIP code.'
  if (request.phone.replace(/\D/g, '').length < 10) errors.phone = 'Enter a phone number with area code.'
  if (!request.address.trim()) errors.address = 'Enter the street address where the car is parked.'
  return errors
}

// Everything Berto needs to know about the job, one item per line. Blank answers are left out.
function detailsFor(request) {
  const price = estimate(request)
  return [
    request.phone.trim() && `Phone: ${request.phone.trim()}`,
    `Vehicle: ${request.car.trim()} (${byId(vehicles, request.vehicle).label})`,
    request.address.trim() ? `Address: ${request.address.trim()}, ${request.zip}` : `ZIP: ${request.zip}`,
    `Package: ${price ? `${price.name}, ${money(price)}` : 'not sure yet'}`,
    ...groupedSpots(request).map(({ issue, parts }) => `${issue.label}: ${parts.map((part) => part.label).join(', ')}`),
    request.photos.length > 0 && `Photos: ${request.photos.length}, sending by text`,
    request.notes.trim() && `Notes: ${request.notes.trim()}`,
  ].filter(Boolean)
}

// The text a customer sends for a quote. Nothing is sent by the website itself.
export const messageFor = (request) => [`Hi ${name}, I'd like a quote.`, request.customer.trim() && `Name: ${request.customer.trim()}`, ...detailsFor(request)].filter(Boolean).join('\n')

export const photosMessageFor = (request) => `Hi ${name}, I just booked a time online. Here are photos of my car.\nName: ${request.customer.trim()}\nVehicle: ${request.car.trim()}`

// Calendly fills in the name and its first question (a1) from the address of the embedded page.
export function calendlyUrl(link, request, domain) {
  const url = new URL(link)
  const values = { embed_domain: domain, embed_type: 'Inline', hide_event_type_details: '1', name: request.customer.trim(), a1: detailsFor(request).join('\n') }
  // Calendly expects %20 for spaces, not +.
  url.search = Object.entries(values).map(([key, value]) => `${key}=${encodeURIComponent(value)}`).join('&')
  return url.href
}
