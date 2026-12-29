import React, { useEffect, useRef, useState } from 'react'

// Muted clip that loads and plays only while on screen. Shows its poster for reduced motion or if playback fails.
export function LazyVideo({ src, poster, alt, width, height, className }) {
  const video = useRef(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const player = video.current
    if (!player || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) player.play().catch((error) => { if (error.name !== 'AbortError') setFailed(true) })
      else player.pause()
    }, { rootMargin: '100px' })
    observer.observe(player)
    return () => observer.disconnect()
  }, [failed])

  if (failed) return <img className={className} src={poster} alt={alt} width={width} height={height} loading="lazy" />
  return <video ref={video} className={className} src={src} poster={poster} width={width} height={height}
    muted loop playsInline preload="none" aria-label={alt} onError={() => setFailed(true)} />
}
