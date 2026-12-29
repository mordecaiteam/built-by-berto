import React, { useRef, useState } from 'react'
import { Play, X } from 'lucide-react'
import { LazyVideo } from '../components/LazyVideo'
import { gallery } from '../data/gallery'

const tileRatios = ['9 / 14', '1 / 1', '4 / 5', '9 / 13', '5 / 6']

export function Gallery() {
  const dialog = useRef(null)
  const [open, setOpen] = useState(null)
  const enlarge = (item) => { setOpen(item); dialog.current.showModal() }

  return <section className="wrap section page-top">
    <h1>Gallery</h1>
    <p className="lead">Cars Berto has detailed around the city. Select one to enlarge it.</p>
    <ul className="masonry">
      {gallery.map((item, index) => {
        const video = item.type === 'video'
        return <li key={item.id} data-reveal="rise">
          <button type="button" className="media-frame" onClick={() => enlarge(item)} aria-label={'Enlarge: ' + item.alt}
            data-loading={video ? 'Loading video' : 'Loading image'} style={{ aspectRatio: tileRatios[index % tileRatios.length] }}>
            {video
              ? <><LazyVideo src={item.src} poster={item.poster} alt="" width={item.width} height={item.height} /><span className="play-badge"><Play aria-hidden="true" /></span></>
              : <img src={item.src} alt="" width={item.width} height={item.height} loading="lazy" decoding="async" />}
          </button>
        </li>
      })}
    </ul>
    <dialog ref={dialog} className="lightbox" aria-label={open?.alt ?? 'Enlarged photo'} onClose={() => setOpen(null)}
      onClick={(event) => { if (event.target === event.currentTarget || event.target.classList.contains('lightbox-body')) event.currentTarget.close() }}>
      <form method="dialog"><button className="lightbox-close" aria-label="Close"><X /></button></form>
      <div className="lightbox-body">
        {open && <div className="media-frame" data-loading={open.type === 'video' ? 'Loading video' : 'Loading image'}>
          {open.type === 'video'
            ? <video src={open.full} poster={open.poster} controls autoPlay muted loop playsInline preload="metadata" aria-label={open.alt} />
            : <img src={open.full} alt={open.alt} width={open.width} height={open.height} />}
        </div>}
      </div>
    </dialog>
  </section>
}
