import React, { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { phone, phoneE164 } from '../data/business'

export const isPhone = () => window.matchMedia('(pointer: coarse)').matches

// Most computers cannot send texts, so this shows a code that opens the drafted text on the customer's phone.
export function TextOnPhone({ message, href, photos, onClose }) {
  const dialog = useRef(null)
  const [code, setCode] = useState(null)
  useEffect(() => {
    dialog.current.showModal()
    let open = true
    import('uqr').then(({ renderSVG }) => {
      // SMSTO is the form both iPhone and Android cameras read as a text with a number and a message.
      if (open) setCode('data:image/svg+xml,' + encodeURIComponent(renderSVG(`SMSTO:${phoneE164}:${message}`, { ecc: 'L', border: 3 })))
    }).catch(() => {})
    return () => { open = false }
  }, [])
  return <dialog ref={dialog} className="text-dialog" aria-labelledby="text-dialog-title" onClose={onClose}
    onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close() }}>
    <div>
      <button type="button" className="text-dialog-close" aria-label="Close" onClick={() => dialog.current.close()}><X aria-hidden="true" /></button>
      <h2 id="text-dialog-title">Scan to text Berto</h2>
      <p>Point your phone's camera at the code. Your text to {phone} opens already written{photos ? '.' : ', so just press send.'}</p>
      {photos && <p><strong>Attach your {photos} from your phone before you send.</strong></p>}
      <div className="media-frame text-code" data-loading="Loading code">{code && <img src={code} alt="QR code that opens your quote as a text message" />}</div>
      <a className="inline-link" href={href}>Use this computer's messaging app</a>
    </div>
  </dialog>
}
