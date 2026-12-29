import React, { useEffect, useRef, useState } from 'react'
import { calendly } from '../data/business'
import { calendlyUrl } from '../data/quote'

// Calendly's booking page in a frame. It reports its height and a finished booking through window messages.
export function CalendlyBooking({ request, onBooked }) {
  const frame = useRef(null)
  const [src, setSrc] = useState(null)
  const [height, setHeight] = useState(720)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setSrc(calendlyUrl(calendly.url, request, window.location.hostname))
    function receive({ origin, source, data }) {
      if (origin !== 'https://calendly.com' || source !== frame.current?.contentWindow) return
      if (data?.event === 'calendly.event_scheduled') onBooked()
      const reported = data?.event === 'calendly.page_height' && parseInt(data.payload?.height, 10)
      if (reported) setHeight(Math.max(500, reported))
    }
    window.addEventListener('message', receive)
    return () => window.removeEventListener('message', receive)
    // The frame keeps the details it opened with, so it never reloads in the middle of a booking.
  }, [])

  return <>
    <div className="media-frame calendar" data-loading="Loading calendar" style={{ height }}>
      {src && <iframe ref={frame} src={src} title="Calendly booking calendar" style={{ opacity: loaded ? 1 : 0 }} onLoad={() => setLoaded(true)} />}
    </div>
    <p className="fine-print">Calendar not loading? <a href={calendly.url} target="_blank" rel="noopener noreferrer">Open it on Calendly</a></p>
  </>
}
