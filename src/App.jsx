import React, { useEffect, useLayoutEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { ScrollReveal } from './components/ScrollReveal'
import { Splash } from './components/Splash'
import { SiteFrame } from './components/SiteFrame'
import { RequestProvider } from './components/RequestContext'
import { Home } from './pages/Home'
import { Services } from './pages/Services'
import { Gallery } from './pages/Gallery'
import { Contact } from './pages/Contact'
import { Book } from './pages/Book'
import { Quote } from './pages/Quote'
import { SitePolicy } from './pages/SitePolicy'
import { NotFound } from './pages/NotFound'
import { notFoundPage, pages, siteUrl } from './data/business'

export function pageFor(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'
  return pages.find((page) => page.path === path) ?? { ...notFoundPage, path: null }
}

function ScrollToPage() {
  const { pathname, hash } = useLocation()
  useClientLayoutEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}
const useClientLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

// Keeps the head in step during client-side navigation. The prerendered HTML already has the same values.
function PageHead() {
  const { pathname } = useLocation()
  useEffect(() => {
    const { title, description, path } = pageFor(pathname)
    const set = (selector, attribute, value) => document.head.querySelector(selector)?.setAttribute(attribute, value)
    document.title = title
    set('meta[name="description"]', 'content', description)
    set('meta[property="og:title"]', 'content', title)
    set('meta[property="og:description"]', 'content', description)
    if (path) {
      set('link[rel="canonical"]', 'href', siteUrl + path)
      set('meta[property="og:url"]', 'content', siteUrl + path)
    }
  }, [pathname])
  return null
}

export function App() {
  return <RequestProvider><Splash /><SiteFrame>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/services" element={<Services />} />
      <Route path="/gallery" element={<Gallery />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/quote" element={<Quote />} />
      <Route path="/book" element={<Book />} />
      <Route path="/privacy" element={<SitePolicy kind="privacy" />} />
      <Route path="/terms" element={<SitePolicy kind="terms" />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
    <ScrollToPage />
    <ScrollReveal />
    <PageHead />
  </SiteFrame></RequestProvider>
}
