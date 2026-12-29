// Everything that changes from one detailer to the next lives in this file.
// Prices, packages and policies come from Built By Berto's own December 2026 posts.

export const name = 'Built By Berto'
export const fullName = 'Built By Berto Mobile Detailing'
export const tagline = 'Mobile detailing in Brooklyn and all 5 boroughs'
export const phone = '347-355-7965'
export const phoneE164 = '+13473557965'
export const call = 'tel:' + phoneE164
export const text = 'sms:' + phoneE164
export const instagram = 'https://www.instagram.com/bbbmobiledetailing/'
export const tiktok = 'https://www.tiktok.com/@bbbmobiledetailing'
export const handle = '@bbbmobiledetailing'
export const city = 'Brooklyn'
export const region = 'NY'
export const boroughs = ['Brooklyn', 'Queens', 'Manhattan', 'The Bronx', 'Staten Island']
export const mapEmbed = 'https://www.google.com/maps?q=Brooklyn,+NY&z=10&output=embed'

// Replace with the real domain at launch, then set noindex to false.
export const siteUrl = 'https://builtbyberto.example'
export const noindex = true

export const vehicles = [
  { id: 'sedan', label: 'Sedan', layout: 'sedan' },
  { id: 'suv', label: 'SUV', layout: 'suv' },
  { id: 'large', label: 'Large SUV / Minivan', layout: 'large' },
]

export const packages = [
  {
    id: 'basic', name: 'Basic', from: false,
    best: 'For regular upkeep on an already tidy car.',
    includes: ['Hand wash and wax', 'Wheels', 'Windows', 'Light vacuum', 'Wipe-down'],
    prices: { sedan: 65, suv: 75, large: 85 },
  },
  {
    id: 'gold', name: 'Gold', from: false,
    best: 'For daily drivers with crumbs and dirty mats.',
    includes: ['Everything in Basic', 'Thorough vacuum', 'Scrubbed mats', 'Detailed dash, doors and cupholders'],
    prices: { sedan: 115, suv: 135, large: 155 },
  },
  {
    id: 'diamond', name: 'Diamond', from: true,
    best: 'For spills, seat stains and built-up grime.',
    includes: ['Everything in Gold', 'Deeper seat cleaning', 'Targeted steam', 'Spot stain treatment'],
    prices: { sedan: 250, suv: 300, large: 350 },
  },
]

// What a customer can mark on the car. suggests is the package that covers it.
// Set pricePerSpot to a number to charge for each marked spot. null means Berto prices it from photos.
export const issues = [
  { id: 'crumbs', label: 'Crumbs and dust', short: 'Crumbs', suggests: 'gold', pricePerSpot: null },
  { id: 'stains', label: 'Stains and spills', short: 'Stains', suggests: 'diamond', pricePerSpot: null },
  { id: 'hair', label: 'Pet hair', short: 'Pet hair', suggests: 'gold', pricePerSpot: null },
  { id: 'grime', label: 'Built-up grime', short: 'Grime', suggests: 'diamond', pricePerSpot: null },
]

export const services = [
  'Interior and exterior detailing', 'Maintenance and deep cleaning', 'Hand wash and wax', 'Interior steam cleaning',
  'Upholstery extraction', 'Spot stain treatment', 'Pet hair removal', 'Leather care and conditioning',
]

export const priceNote = 'Final quote depends on condition.'
export const outsideNote = 'Outside Brooklyn, a 2-car booking or higher-tier detail may be required.'

// The Calendly event customers book. This is a test calendar, not Berto's.
// At launch, use the client's own event link and set isTest to false.
export const calendly = { url: 'https://calendly.com/mordecaiteam/mobile-car-detail', isTest: true }

export const pages = [
  { path: '/', nav: 'Home', title: 'Built By Berto | Mobile Car Detailing in Brooklyn, NY', description: 'Mobile car detailing that comes to you in Brooklyn and all 5 boroughs. Sedan packages from $65. Mark what needs cleaning, get a quote or book online.' },
  { path: '/services', nav: 'Services', title: 'Detailing Packages and Prices | Built By Berto', description: 'Basic, Gold and Diamond mobile detailing packages for sedans, SUVs, large SUVs and minivans, with prices for each size.' },
  { path: '/gallery', nav: 'Gallery', title: 'Detailing Gallery | Built By Berto', description: 'Photos and video of cars detailed by Built By Berto across Brooklyn and New York City.' },
  { path: '/contact', nav: 'Contact', title: 'Contact Built By Berto | Call or Text 347-355-7965', description: 'Call, text or message Built By Berto to book mobile detailing in Brooklyn and all 5 boroughs.' },
  { path: '/quote', title: 'Get a Quote | Built By Berto', description: 'Choose your vehicle size, tap the spots that need cleaning and see your detailing price. No commitment.' },
  { path: '/book', title: 'Book a Detail | Built By Berto', description: 'Tell Berto about your car, pick a package and book a time online.' },
  { path: '/privacy', title: 'Privacy Policy | Built By Berto', description: 'How the Built By Berto website handles your information.' },
  { path: '/terms', title: 'Terms of Service | Built By Berto', description: 'Terms for using the Built By Berto website.' },
]
export const notFoundPage = { title: 'Page Not Found | Built By Berto', description: 'This page does not exist.' }
