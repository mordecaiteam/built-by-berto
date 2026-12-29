import React from 'react'
import { Link } from 'react-router-dom'
import { MessageSquare, Phone } from 'lucide-react'
import { siInstagram, siTiktok } from 'simple-icons'
import { call, handle, instagram, mapEmbed, outsideNote, phone, text, tiktok } from '../data/business'
import { BrandIcon } from '../components/SiteFrame'

export function Contact() {
  return <section className="section page-top"><div className="wrap split even">
    <div>
      <h1>Contact Berto</h1>
      <p className="lead">Get a quote, book online, or just text a question.</p>
      <ul className="contact-list">
        <li><a href={text}><MessageSquare aria-hidden="true" /><span>Text</span><strong>{phone}</strong></a></li>
        <li><a href={call}><Phone aria-hidden="true" /><span>Call</span><strong>{phone}</strong></a></li>
        <li><a href={instagram} target="_blank" rel="noopener noreferrer"><BrandIcon icon={siInstagram} /><span>Instagram</span><strong>{handle}</strong></a></li>
        <li><a href={tiktok} target="_blank" rel="noopener noreferrer"><BrandIcon icon={siTiktok} /><span>TikTok</span><strong>{handle}</strong></a></li>
      </ul>
      <div className="actions"><Link className="button primary" to="/quote">Get a quote</Link><Link className="button secondary" to="/book">Book a time</Link></div>
    </div>
    <div>
      <div className="media-frame map" data-reveal="zoom" data-loading="Loading Google Maps"><iframe src={mapEmbed} title="Google Maps showing Brooklyn and the surrounding boroughs" loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" /></div>
      <p className="map-note">Based in Brooklyn, serving all 5 boroughs. {outsideNote}</p>
    </div>
  </div></section>
}
