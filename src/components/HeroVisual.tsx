import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { assetPath } from '../routes'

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

export default function HeroVisual() {
  const stage = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)
  const [started, setStarted] = useState(false)
  const [failed, setFailed] = useState(false)
  const [ready, setReady] = useState(false)
  const [paused, setPaused] = useState(false)
  const [inView, setInView] = useState(false)
  const [pageVisible, setPageVisible] = useState(true)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => {
      setReady(false)
      const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
      setEnabled(!preference.matches && !connection?.saveData)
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

  // Do not even request the 3D chunk until the hero is visible and the browser is idle.
  useEffect(() => {
    if (!enabled || started || failed || !inView || !pageVisible) return
    const start = () => setStarted(true)
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(start, { timeout: 1500 })
      return () => window.cancelIdleCallback(id)
    }
    const id = globalThis.setTimeout(start, 200)
    return () => globalThis.clearTimeout(id)
  }, [enabled, started, failed, inView, pageVisible])

  const onReady = useCallback(() => setReady(true), [])
  const onFailure = useCallback(() => setFailed(true), [])
  const showCanvas = enabled && started && !failed
  const active = showCanvas && !paused && inView && pageVisible

  return (
    <div className="hero-visual">
      <div ref={stage} className="sculpture-stage" aria-hidden="true">
        <img className="sculpture-fallback" src={assetPath("sculpture.webp")} width={652} height={620} alt="" fetchPriority="high" decoding="async" />
        {showCanvas && (
          <VisualBoundary onFailure={onFailure}>
            <Suspense fallback={null}>
              <div className="sculpture-canvas" data-ready={ready}>
                <Sculpture active={active} onReady={onReady} onFailure={onFailure} />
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
