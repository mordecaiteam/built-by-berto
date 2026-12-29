import React, { useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, MessageSquare, Phone, X } from 'lucide-react'
import { siInstagram, siTiktok } from 'simple-icons'
import { call, fullName, handle, instagram, name, pages, phone, text, tiktok } from '../data/business'
import logo from '../assets/logo-mark.webp'

export function BrandIcon({ icon }) {
  return <svg className="brand-icon" viewBox="0 0 24 24" aria-hidden="true"><path d={icon.path} /></svg>
}

export function SocialLinks() {
  return <>
    <a href={instagram} target="_blank" rel="noopener noreferrer" aria-label={`Instagram ${handle}`}><BrandIcon icon={siInstagram} /><span>Instagram</span></a>
    <a href={tiktok} target="_blank" rel="noopener noreferrer" aria-label={`TikTok ${handle}`}><BrandIcon icon={siTiktok} /><span>TikTok</span></a>
  </>
}

function Brand() {
  return <Link to="/" className="brand"><img src={logo} alt="" width="360" height="137" /><span>{name}</span></Link>
}

function NavigationLinks() {
  return pages.filter((page) => page.nav).map(({ path, nav }) => <NavLink key={path} to={path} end>{nav}</NavLink>)
}

function MobileNavigation() {
  const details = useRef(null)
  const toggle = useRef(null)
  const close = () => { details.current.open = false }
  return <details ref={details} className="mobile-menu"
    onBlur={(event) => { if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close() }}
    onKeyDown={(event) => {
      if (event.key !== 'Escape' || !details.current.open) return
      close()
      toggle.current.focus()
    }}>
    <summary ref={toggle} aria-label="Navigation menu"><Menu className="menu-open" /><X className="menu-close" /></summary>
    <nav aria-label="Mobile navigation" onClick={(event) => { if (event.target.closest('a')) close() }}><NavigationLinks /><NavLink to="/quote">Get a quote</NavLink><NavLink to="/book">Book a time</NavLink></nav>
  </details>
}

export function SiteFrame({ children }) {
  const { pathname } = useLocation()
  const booking = ['/book', '/quote'].includes(pathname.replace(/\/+$/, ''))
  return <>
    <a className="skip" href="#main" onClick={(event) => { event.preventDefault(); document.getElementById('main').focus() }}>Skip to content</a>
    <header className="site-header">
      <div className="wrap header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation"><NavigationLinks /></nav>
        <div className="header-actions">
          <a className="header-phone" href={call}><Phone aria-hidden="true" />{phone}</a>
          {!booking && <><Link className="button primary" to="/quote">Get a quote</Link><Link className="button primary header-book" to="/book">Book now</Link></>}
          <MobileNavigation />
        </div>
      </div>
    </header>
    <main id="main" tabIndex={-1}>{children}</main>
    {!booking && <footer className="site-footer">
      <div className="wrap footer-inner" data-reveal="group">
        <div className="footer-brand"><Brand /></div>
        <nav className="footer-column" aria-labelledby="quick-links"><h2 id="quick-links">Quick Links</h2><NavigationLinks /></nav>
        <div className="footer-column">
          <h2>Contact Info</h2>
          <a href={call}><Phone aria-hidden="true" />{phone}</a>
          <a href={text}><MessageSquare aria-hidden="true" />Text Berto</a>
          <SocialLinks />
        </div>
      </div>
      <div className="wrap footer-legal"><span>{fullName}</span><nav aria-label="Site policies"><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms of Service</Link></nav></div>
    </footer>}
    {!booking && <a className="call-button" href={call} aria-label={`Call ${name}`}><Phone aria-hidden="true" /></a>}
  </>
}
