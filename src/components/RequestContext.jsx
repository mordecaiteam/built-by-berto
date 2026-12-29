import React, { createContext, useContext, useState } from 'react'
import { emptyRequest } from '../data/quote'

const RequestContext = createContext(null)

// Shared so marks made on the home page carry over to the booking form. Kept in memory only.
export function RequestProvider({ children }) {
  const [request, setRequest] = useState(emptyRequest)
  const update = (changes) => setRequest((current) => ({ ...current, ...(typeof changes === 'function' ? changes(current) : changes) }))
  return <RequestContext.Provider value={{ request, update }}>{children}</RequestContext.Provider>
}

export const useRequest = () => useContext(RequestContext)
