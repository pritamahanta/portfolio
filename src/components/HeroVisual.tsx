import { Component, lazy, Suspense, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

const Sculpture = lazy(() => import('./Sculpture'))

class VisualBoundary extends Component<{ children: ReactNode; onFailure: () => void }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch() {
    this.props.onFailure()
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
  const stage = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)
  const [failed, setFailed] = useState(false)
  const [ready, setReady] = useState(false)
  const [paused, setPaused] = useState(false)
  const [inView, setInView] = useState(false)
  const [pageVisible, setPageVisible] = useState(() => !document.hidden)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => {
      setReady(false)
      setEnabled(!preference.matches && canRenderWebGL())
    }
    update()
    preference.addEventListener('change', update)
    return () => preference.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    const update = () => setPageVisible(!document.hidden)
    update()
    document.addEventListener('visibilitychange', update)
    return () => document.removeEventListener('visibilitychange', update)
  }, [])

  useEffect(() => {
    if (!stage.current || !('IntersectionObserver' in window)) {
      setInView(true)
      return
    }
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting)
    }, { threshold: 0.01 })
    observer.observe(stage.current)
    return () => observer.disconnect()
  }, [])

  const showCanvas = enabled && !failed
  const active = showCanvas && !paused && inView && pageVisible

  return (
    <div className="hero-visual">
      <div ref={stage} className="sculpture-stage" aria-hidden="true">
        <div className="sculpture-fallback" />
        {showCanvas && (
          <VisualBoundary onFailure={() => setFailed(true)}>
            <Suspense fallback={null}>
              <div className="sculpture-canvas" data-ready={ready}>
                <Sculpture active={active} onReady={() => setReady(true)} onFailure={() => setFailed(true)} />
              </div>
            </Suspense>
          </VisualBoundary>
        )}
      </div>
      {showCanvas && ready && (
        <button
          type="button"
          className="motion-toggle"
          onClick={() => setPaused(value => !value)}
          aria-label={paused ? 'Play sculpture animation' : 'Pause sculpture animation'}
        >
          <span className={paused ? 'motion-icon play-icon' : 'motion-icon pause-icon'} aria-hidden="true" />
          {paused ? 'Play' : 'Pause'}
        </button>
      )}
    </div>
  )
}
