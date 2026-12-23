import { renderToString } from 'react-dom/server'
import App from './App'
import { projects } from './data/projects'
import { base, pageMetadata } from './routes'
import type { Route } from './routes'

export const basePath = base
export const pageRoutes: Route[] = ['home', ...projects.map(project => project.id), 'not-found']

export function renderPage(route: Route) {
  return { ...pageMetadata(route), markup: renderToString(<App route={route} />) }
}
