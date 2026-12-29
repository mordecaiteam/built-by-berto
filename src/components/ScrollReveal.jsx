import { useEffect, useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'

const useClientLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect
const easing = 'cubic-bezier(0.23, 1, 0.32, 1)'
const edge = 0.94 // An element counts as reached once it is this far up from the bottom of the screen.

// How each kind of data-reveal enters. "group" and "wipe" act on the element's children, one after another.
const effects = {
  rise: { from: { opacity: 0, transform: 'translateY(28px)' }, duration: 700 },
  fade: { from: { opacity: 0 }, duration: 900 },
  group: { from: { opacity: 0, transform: 'translateY(28px)' }, duration: 700, stagger: 80 },
  zoom: { from: { opacity: 0, transform: 'scale(.94)' }, duration: 800 },
  wipe: { from: { opacity: 0, clipPath: 'inset(0 100% 0 0)' }, to: { opacity: 1, clipPath: 'inset(0 0 0 0)' }, duration: 900, stagger: 260 },
}

// Animates each [data-reveal] element the first time it scrolls into view. Anything already on screen is left
// to the CSS page entrance. Nothing is hidden for reduced motion, for printing or without JavaScript.
export function ScrollReveal() {
  const { pathname } = useLocation()
  useClientLayoutEffect(() => {
    if (!window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const effectOf = (node) => effects[node.dataset.reveal] ?? effects.rise
    const partsOf = (node) => (effectOf(node).stagger ? [...node.children] : [node])
    const waiting = [...document.querySelectorAll('[data-reveal]')].filter((node) => node.getBoundingClientRect().top >= innerHeight * edge)
    // The tall top margin means anything skipped by a fast scroll or a jump counts as reached too.
    const observer = new IntersectionObserver((entries) => entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return
      observer.unobserve(target)
      const { from, to = {}, duration, stagger = 0 } = effectOf(target)
      partsOf(target).forEach((part, index) => {
        part.removeAttribute('data-waiting')
        part.animate([from, to], { duration, easing, delay: Math.min(index, 6) * stagger, fill: 'backwards' })
      })
    }), { rootMargin: `100000px 0px -${Math.round((1 - edge) * 100)}% 0px` })
    waiting.forEach((node) => {
      partsOf(node).forEach((part) => part.setAttribute('data-waiting', ''))
      observer.observe(node)
    })
    return () => {
      observer.disconnect()
      document.querySelectorAll('[data-waiting]').forEach((part) => part.removeAttribute('data-waiting'))
    }
  }, [pathname])
  return null
}
