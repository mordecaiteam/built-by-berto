import React from 'react'
import { Link } from 'react-router-dom'

export function NotFound() {
  return <section className="wrap section page-top not-found">
    <h1>Page not found</h1>
    <p>This link may be old or mistyped.</p>
    <Link className="button primary" to="/">Go to the home page</Link>
  </section>
}
