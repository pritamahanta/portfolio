import { projects } from './data/projects'
import type { ProjectId } from './data/projects'

export type Route = 'home' | ProjectId | 'not-found'

export const base = import.meta.env.BASE_URL
export const homePath = (anchor = '') => base + anchor
export const assetPath = (file: string) => base + file
export const projectPath = (id: ProjectId) => base + 'projects/' + id + '/'

export function routeFromPath(pathname: string): Route {
  if (pathname === base.slice(0, -1) || pathname === base || pathname === base + 'index.html') return 'home'
  const project = projects.find(({ id }) => {
    const path = projectPath(id)
    return pathname === path || pathname === path.slice(0, -1) || pathname === path + 'index.html'
  })
  return project?.id ?? 'not-found'
}

// Preserve URLs shared before case studies became static pages.
export function legacyProjectPath(hash: string): string | undefined {
  if (!hash.startsWith('#/projects/')) return undefined
  const project = projects.find(({ id }) => hash === '#/projects/' + id)
  return project ? projectPath(project.id) : assetPath('404.html')
}

export function pageMetadata(route: Route) {
  const project = projects.find(({ id }) => id === route)
  if (project) return {
    title: project.name + ' — Pritam Mahanta',
    description: project.description,
    type: 'website',
    path: projectPath(project.id),
  }
  if (route === 'not-found') return {
    title: 'Page not found — Pritam Mahanta',
    description: 'Browse selected software engineering projects by Pritam Mahanta.',
    type: 'website',
    path: assetPath('404.html'),
  }
  return {
    title: 'Pritam Mahanta — Software Engineer',
    description: 'Pritam Mahanta — software engineer working across backend systems, applied AI, and developer tools.',
    type: 'profile',
    path: homePath(),
  }
}
