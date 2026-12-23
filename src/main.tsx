import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import '@fontsource-variable/inter'
import './styles.css'

const root = document.getElementById('root')!
const initialHash = window.location.hash
const app = <StrictMode><App initialHash={initialHash} /></StrictMode>

// The built homepage already exists in HTML. Hash case studies render their own
// content instead; their route isn't available to the static server.
if (root.hasChildNodes() && !initialHash.startsWith('#/projects/')) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
