import React from 'react'
import { gallery } from '../data/gallery'
import { LazyVideo } from './LazyVideo'

function Row({ items, reverse }) {
  return <div className="marquee-row" data-reveal="fade" data-reverse={reverse || undefined}>
    <div className="marquee-track">
      {[0, 1].map((copy) => <ul key={copy} className="marquee-set" aria-hidden={copy === 1 || undefined}>
        {items.map((item) => {
          const video = item.type === 'video'
          return <li key={item.id} className="media-frame marquee-tile" data-loading={video ? 'Loading video' : 'Loading image'}>
            {video && copy === 0
              ? <LazyVideo src={item.src} poster={item.poster} alt={item.alt} width={item.width} height={item.height} />
              : <img src={video ? item.poster : item.src} alt={copy ? '' : item.alt} width={item.width} height={item.height} loading="lazy" decoding="async" />}
          </li>
        })}
      </ul>)}
    </div>
  </div>
}

export function GalleryMarquee() {
  return <><Row items={gallery.slice(0, 8)} /><Row items={gallery.slice(8)} reverse /></>
}
