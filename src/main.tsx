import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import { legacyProjectPath, pageMetadata, routeFromPath } from './routes'
import '@fontsource-variable/inter'
import './styles.css'

const root = document.getElementById('root')!
const route = routeFromPath(window.location.pathname)
function redirectLegacyProject() {
  if (route !== 'home') return false
  const path = legacyProjectPath(window.location.hash)
  if (!path) return false
  // Old bookmarks resolve to their new path without adding a history entry.
  window.location.replace(path)
  return true
}

if (!redirectLegacyProject()) {
  // A legacy link may also be opened while already viewing the homepage.
  if (route === 'home') window.addEventListener('hashchange', redirectLegacyProject)
  const app = <StrictMode><App route={route} /></StrictMode>
  const metadata = pageMetadata(route)
  document.title = metadata.title
  document.querySelector('meta[name="description"]')?.setAttribute('content', metadata.description)

  // Each static page is generated from this same React tree. The development
  // server has an empty root; an unknown path may use a host-supplied fallback.
  if (root.hasChildNodes() && root.dataset.route === route) hydrateRoot(root, app)
  else createRoot(root).render(app)
}
