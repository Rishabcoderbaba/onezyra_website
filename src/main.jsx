import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource-variable/inter/wght.css'
import './index.css'
import App from './App.jsx'
import { initPWA } from './lib/pwa'

initPWA()

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Public pages are pre-rendered into #root at build time (for SEO); hydrate them.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
