import React, { useState } from 'react'
import { ImagePlus, X } from 'lucide-react'
import { addPhotos, maxPhotos } from '../data/quote'

const isImage = (file) => file.type.startsWith('image/') || /\.(heic|heif)$/i.test(file.name)

function Thumbnail({ photo, onRemove }) {
  const [failed, setFailed] = useState(false)
  // Some browsers cannot draw iPhone HEIC photos, so those show their file name.
  return <li className="media-frame" data-loading={failed ? photo.file.name : 'Loading image'}>
    {!failed && <img src={photo.url} alt={photo.file.name} onError={() => setFailed(true)} />}
    <button type="button" onClick={onRemove} aria-label={`Remove ${photo.file.name}`}><X aria-hidden="true" /></button>
  </li>
}

// Photos stay in the browser for now. To send them, upload each photo.file here and add the link to detailsFor in quote.js.
export function PhotoField({ request, update }) {
  const { photos } = request
  const [note, setNote] = useState('')

  function add(event) {
    const chosen = [...event.target.files]
    event.target.value = '' // Lets the same photo be chosen again after it is removed.
    const images = chosen.filter(isImage)
    const { next, leftOut } = addPhotos(photos, images)
    next.forEach((photo) => { photo.url ??= URL.createObjectURL(photo.file) })
    update({ photos: next })
    setNote([
      images.length < chosen.length && 'Only photos can be added.',
      leftOut > 0 && `The limit is ${maxPhotos} photos, so ${leftOut} ${leftOut === 1 ? 'was' : 'were'} left out.`,
    ].filter(Boolean).join(' '))
  }
  function remove(photo) {
    URL.revokeObjectURL(photo.url)
    update({ photos: photos.filter((entry) => entry !== photo) })
    setNote('')
  }

  return <div className="field">
    <label className="field-label" htmlFor="photos">Photos of the car (optional)</label>
    {photos.length < maxPhotos && <div className="photo-drop">
      <input id="photos" type="file" accept="image/*,.heic,.heif" multiple onChange={add} aria-describedby="photos-help" />
      <span><ImagePlus aria-hidden="true" />{photos.length ? 'Add more photos' : 'Add photos'}</span>
    </div>}
    <p className="field-help" id="photos-help">{photos.length ? `${photos.length} of ${maxPhotos} photos added.` : `Up to ${maxPhotos} photos.`}</p>
    <p className="field-error" role="status">{note}</p>
    {photos.length > 0 && <ul className="photo-list">{photos.map((photo) => <Thumbnail key={photo.url} photo={photo} onRemove={() => remove(photo)} />)}</ul>}
  </div>
}
