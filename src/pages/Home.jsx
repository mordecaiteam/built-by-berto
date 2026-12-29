import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Phone } from 'lucide-react'
import { call, outsideNote, packages } from '../data/business'
import { estimate, money, suggestedPackage } from '../data/quote'
import { beforeAfter } from '../data/gallery'
import { BoroughMap } from '../components/BoroughMap'
import { MessageButton } from '../components/MessageButton'
import { GalleryMarquee } from '../components/GalleryMarquee'
import { LazyVideo } from '../components/LazyVideo'
import { PackageTable } from '../components/PackageTable'
import { ReviewMarquee } from '../components/ReviewMarquee'
import { SpotPicker } from '../components/SpotPicker'
import { useRequest } from '../components/RequestContext'
import heroVideo from '../assets/hero.webm'
import heroPoster from '../assets/hero-poster.webp'

function Suggestion() {
  const { request } = useRequest()
  const suggested = packages.find((entry) => entry.id === suggestedPackage(request))
  return <div className="suggestion">
    {suggested && <p><strong>{suggested.name}, {money(estimate({ ...request, package: suggested.id }))}</strong><span>{suggested.best}</span></p>}
    <div className="actions">
      <Link className="button primary" to="/quote" state={{ ready: true }}>{suggested ? 'See my quote' : 'Get a quote'}<ArrowRight aria-hidden="true" /></Link>
      <Link className="button secondary" to="/book">Book a time</Link>
    </div>
  </div>
}

export function BeforeAfter() {
  return <div className="pairs">
    {beforeAfter.map(({ title, before, after }) => <figure key={title}>
      <div className="pair" data-reveal="wipe">
        {[['Before', before], ['After', after]].map(([label, item]) => <div key={label} className="media-frame" data-loading="Loading image">
          <img src={item.src} srcSet={`${item.src} 360w, ${item.full} 720w`} sizes="(min-width: 60rem) 24vw, 45vw" alt={item.alt} width={item.width} height={item.height} loading="lazy" decoding="async" />
          <span className="pair-label">{label}</span>
        </div>)}
      </div>
      <figcaption>{title}, Nissan Rogue</figcaption>
    </figure>)}
  </div>
}

export function Home() {
  return <>
    <section className="hero">
      <div className="hero-copy">
        <h1>Your car, detailed where it's parked.</h1>
        <p>Berto brings the power, the water and the full setup to you in Brooklyn and all 5 boroughs.</p>
        <div className="actions">
          <Link className="button primary" to="/book">Book a time</Link>
          <MessageButton />
        </div>
      </div>
      <div className="hero-media media-frame" data-loading="Loading video">
        <LazyVideo src={heroVideo} poster={heroPoster} alt="Red BMW covered in foam during a hand wash" width={540} height={960} />
      </div>
    </section>

    <section className="section" aria-labelledby="picker-heading">
      <div className="wrap">
        <div className="section-head" data-reveal><h2 id="picker-heading">Show us where it's dirty</h2><p>Pick a problem, then tap the spots on the car.</p></div>
        <div data-reveal><SpotPicker id="home" showVehicle><Suggestion /></SpotPicker></div>
      </div>
    </section>

    <section className="section light" aria-labelledby="packages-heading">
      <div className="wrap"><h2 id="packages-heading" data-reveal>Packages and prices</h2><PackageTable /></div>
    </section>

    <section className="section" aria-labelledby="results-heading">
      <div className="wrap"><h2 id="results-heading" data-reveal>Before and after</h2><BeforeAfter /></div>
    </section>

    <section className="section flush" aria-labelledby="gallery-heading">
      <div className="wrap section-row" data-reveal><h2 id="gallery-heading">Recent details</h2><Link className="button secondary" to="/gallery">View gallery</Link></div>
      <GalleryMarquee />
    </section>

    <section className="section flush" aria-labelledby="reviews-heading">
      <div className="wrap" data-reveal><h2 id="reviews-heading">What customers say</h2></div>
      <ReviewMarquee />
    </section>

    <section className="section light" aria-labelledby="area-heading">
      <div className="wrap split even">
        <BoroughMap />
        <div data-reveal="group">
          <h2 id="area-heading">Where Berto works</h2>
          <p>Based in Brooklyn, and on the road across all 5 boroughs. {outsideNote}</p>
          <div className="actions area-actions"><a className="button primary" href={call}><Phone aria-hidden="true" />Call Berto</a><Link className="button secondary" to="/quote">Get a quote</Link></div>
        </div>
      </div>
    </section>
  </>
}
