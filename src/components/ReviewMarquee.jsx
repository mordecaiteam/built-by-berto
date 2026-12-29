import React from 'react'
import { Star } from 'lucide-react'
import { gallery } from '../data/gallery'
import { reviews } from '../data/reviews'

function Stars({ count }) {
  return <div className="stars" role="img" aria-label={`${count} out of 5 stars`}>
    {Array.from({ length: count }, (_, index) => <Star key={index} aria-hidden="true" />)}
  </div>
}

// The list is drawn twice so the belt can loop without a gap. It never stops, except for reduced motion.
export function ReviewMarquee() {
  return <div className="marquee-row" data-reveal="fade">
    <div className="marquee-track">
      {[0, 1].map((copy) => <ul key={copy} className="marquee-set" aria-hidden={copy === 1 || undefined}>
        {reviews.map(({ name, text, photo, stars }) => {
          const image = gallery.find((item) => item.id === photo)
          return <li key={name} className="review">
            {image && <div className="media-frame" data-loading="Loading image"><img src={image.src} alt={copy ? '' : image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" /></div>}
            <blockquote><Stars count={stars} /><p>{text}</p><footer>{name}</footer></blockquote>
          </li>
        })}
      </ul>)}
    </div>
  </div>
}
