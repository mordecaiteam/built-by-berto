import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource/saira/latin-400.css'
import '@fontsource/saira/latin-700.css'
import './styles.css'
import { App } from './App'

const root = document.getElementById('root')
const app = <BrowserRouter><App /></BrowserRouter>

// Built pages arrive prerendered, so hydrate them. The dev server sends an empty root.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
