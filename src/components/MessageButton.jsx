import React, { useState } from 'react'
import { MessageSquare } from 'lucide-react'
import { name, text } from '../data/business'
import { TextOnPhone, isPhone } from './TextOnPhone'

const message = `Hi ${name}, I have a question about detailing my car.`
const href = `${text}?&body=${encodeURIComponent(message)}`

// Opens a started text on a phone, or the scan code on a computer.
export function MessageButton() {
  const [open, setOpen] = useState(false)
  return <>
    <a className="button secondary" href={href} onClick={(event) => { if (!isPhone()) { event.preventDefault(); setOpen(true) } }}><MessageSquare aria-hidden="true" />Message Us</a>
    {open && <TextOnPhone message={message} href={href} onClose={() => setOpen(false)} />}
  </>
}
