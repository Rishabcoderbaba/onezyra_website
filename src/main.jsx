import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/inter/wght.css'
import './index.css'
import App from './App.jsx'
import { initPWA } from './lib/pwa'

initPWA()

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <App path={window.location.pathname} />
  </StrictMode>
)

// The production build pre-renders the page into #root (for SEO); hydrate it.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
