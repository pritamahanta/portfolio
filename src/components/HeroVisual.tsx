import { Component, lazy, Suspense, useEffect, useState } from 'react'
import type { ReactNode } from 'react'

const Sculpture = lazy(() => import('./Sculpture'))

class VisualBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}

function canRenderWebGL() {
  try {
    const canvas = document.createElement('canvas')
    const context = canvas.getContext('webgl2')
    if (!context) return false
    context.getExtension('WEBGL_lose_context')?.loseContext()
    return true
  } catch {
    return false
  }
}

export default function HeroVisual() {
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setEnabled(!preference.matches && canRenderWebGL())
    update()
    preference.addEventListener('change', update)
    return () => preference.removeEventListener('change', update)
  }, [])

  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="sculpture-fallback" />
      {enabled && (
        <VisualBoundary>
          <Suspense fallback={null}>
            <div className="sculpture-canvas">
              <Sculpture />
            </div>
          </Suspense>
        </VisualBoundary>
      )}
    </div>
  )
}
