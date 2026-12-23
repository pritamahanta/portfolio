import { useEffect, useRef } from 'react'

/** Progressive enhancement: content stays visible unless the observer is available. */
export function useSectionReveal() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const element = root.current
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!element || !('IntersectionObserver' in window)) return

    const sections = [...element.querySelectorAll<HTMLElement>('[data-reveal]')]
    let observer: IntersectionObserver | undefined
    const reveal = (target: HTMLElement) => {
      target.classList.remove('reveal-pending')
      target.classList.add('reveal-visible')
      observer?.unobserve(target)
    }

    const update = () => {
      observer?.disconnect()
      for (const section of sections) {
        section.classList.remove('reveal-pending', 'reveal-visible')
      }
      if (preference.matches) return

      observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) reveal(entry.target as HTMLElement)
        }
      }, { threshold: 0, rootMargin: '0px 0px 0px 0px' })

      for (const section of sections) {
        // Never hide content already on screen (including hash-link targets).
        const rect = section.getBoundingClientRect()
        if (rect.top >= window.innerHeight) {
          section.classList.add('reveal-pending')
          observer.observe(section)
        }
      }
    }

    const onFocus = (event: FocusEvent) => {
      if (!(event.target instanceof HTMLElement)) return
      const section = event.target.closest<HTMLElement>('[data-reveal]')
      if (section?.classList.contains('reveal-pending')) reveal(section)
    }

    update()
    element.addEventListener('focusin', onFocus)
    preference.addEventListener('change', update)
    return () => {
      observer?.disconnect()
      element.removeEventListener('focusin', onFocus)
      preference.removeEventListener('change', update)
      for (const section of sections) {
        section.classList.remove('reveal-pending', 'reveal-visible')
      }
    }
  }, [])

  return root
}
