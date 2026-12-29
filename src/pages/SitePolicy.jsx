import React from 'react'
import { Link } from 'react-router-dom'
import { call, fullName, name, phone } from '../data/business'

const updated = 'December 28, 2026'

function Privacy() {
  return <>
    <p>This policy explains what information the {name} website uses and why.</p>
    <h2 data-reveal>Quote requests</h2>
    <p data-reveal>The <Link to="/quote">quote form</Link> turns your answers into a text message on your own device. The website does not store what you type, and {name} receives it only if you send the message.</p>
    <h2 data-reveal>Photos</h2>
    <p data-reveal>Photos you add to the quote or booking form stay in your browser and are not uploaded. {name} gets them only if you attach them to a text.</p>
    <h2 data-reveal>Online booking</h2>
    <p data-reveal>The website does not store what you type in the <Link to="/book">booking form</Link>. The form passes your name, phone number, address, vehicle, package and notes to Calendly as its calendar opens. Calendly also asks for your email, sends the confirmation and may set cookies under the <a href="https://calendly.com/legal/privacy-notice" target="_blank" rel="noopener noreferrer">Calendly Privacy Notice</a>.</p>
    <h2 data-reveal>Other text links</h2>
    <p data-reveal>Other text links open a message on your own device. {name} receives it only if you choose to send it.</p>
    <h2 data-reveal>Google Maps</h2>
    <p data-reveal>The Contact page shows an embedded Google Map. When it loads, Google may collect your IP address and set cookies under the <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a>.</p>
    <h2 data-reveal>Cookies and analytics</h2>
    <p data-reveal>This website does not set its own cookies and does not use analytics or advertising trackers. Fonts, photos and videos are served from this website.</p>
    <h2 data-reveal>Other websites and hosting</h2>
    <p data-reveal>Instagram and TikTok links open those services, which have their own policies. Our hosting provider may keep standard server logs, such as IP address and pages requested, to keep the site running.</p>
  </>
}

function Terms() {
  return <>
    <p>By using the {name} website you agree to these terms.</p>
    <h2 data-reveal>Prices and estimates</h2>
    <p data-reveal>Prices are for the listed vehicle sizes. The final quote depends on the condition of your vehicle and is confirmed by {name} before work starts. Jobs outside Brooklyn may need a 2-car booking or a higher-tier detail.</p>
    <h2 data-reveal>Quotes and bookings</h2>
    <p data-reveal>Sending a quote request or text does not reserve a time. Booking through the online calendar reserves the time shown in your Calendly confirmation, which also has the links to reschedule or cancel. The price is still confirmed by {name} before work starts.</p>
    <h2 data-reveal>Your messages</h2>
    <p data-reveal>Do not send payment details or other sensitive information by text.</p>
    <h2 data-reveal>Photos and content</h2>
    <p data-reveal>Text, photos, video and logos on this website may not be reused without written permission from their owner.</p>
  </>
}

export function SitePolicy({ kind }) {
  const privacy = kind === 'privacy'
  return <section className="wrap section page-top policy">
    <h1>{privacy ? 'Privacy Policy' : 'Terms of Service'}</h1>
    <p className="fine-print">Last updated {updated}</p>
    {privacy ? <Privacy /> : <Terms />}
    <h2 data-reveal>Contact</h2>
    <p data-reveal>{fullName}, Brooklyn, NY. Phone <a href={call}>{phone}</a>.</p>
  </section>
}
