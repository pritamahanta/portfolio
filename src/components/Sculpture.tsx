import { useEffect, useRef } from 'react'
import {
  ACESFilmicToneMapping, AmbientLight, Color, CubeCamera, DoubleSide,
  HalfFloatType, MathUtils, Mesh, MeshBasicMaterial, MeshPhysicalMaterial,
  PerspectiveCamera, PlaneGeometry, Scene, SRGBColorSpace, TorusKnotGeometry,
  WebGLCubeRenderTarget, WebGLRenderer,
} from 'three'

// The same procedural torus and four studio light panels, without a second React renderer.
export default function Sculpture({ active, onReady, onFailure }: {
  active: boolean
  onReady: () => void
  onFailure: () => void
}) {
  const host = useRef<HTMLDivElement>(null)
  const controls = useRef<{ setActive: (value: boolean) => void } | null>(null)

  useEffect(() => {
    const element = host.current
    if (!element) return
    let renderer: WebGLRenderer | undefined
    let environment: WebGLCubeRenderTarget | undefined
    let geometry: TorusKnotGeometry | undefined
    let material: MeshPhysicalMaterial | undefined
    let observer: ResizeObserver | undefined
    let frame = 0
    let disposed = false
    let running = false
    let previousTime = 0
    let phase = 0
    let pointerX = 0
    let pointerY = 0
    const environmentGeometry = new PlaneGeometry(1, 1)
    const environmentMaterials: MeshBasicMaterial[] = []

    const stop = () => {
      running = false
      cancelAnimationFrame(frame)
      previousTime = 0
    }
    const fail = () => {
      stop()
      if (!disposed) onFailure()
    }
    const lost = (event: Event) => {
      event.preventDefault()
      fail()
    }
    const pointer = (event: PointerEvent) => {
      const bounds = element.getBoundingClientRect()
      pointerX = ((event.clientX - bounds.left) / bounds.width) * 2 - 1
      pointerY = -((event.clientY - bounds.top) / bounds.height) * 2 + 1
    }
    const resetPointer = () => { pointerX = 0; pointerY = 0 }
    const cleanup = () => {
      disposed = true
      stop()
      controls.current = null
      observer?.disconnect()
      element.removeEventListener('pointermove', pointer)
      element.removeEventListener('pointerleave', resetPointer)
      renderer?.domElement.removeEventListener('webglcontextlost', lost)
      geometry?.dispose()
      material?.dispose()
      environment?.dispose()
      environmentGeometry.dispose()
      environmentMaterials.forEach(item => item.dispose())
      renderer?.dispose()
      renderer?.forceContextLoss()
      renderer?.domElement.remove()
    }

    try {
      const scene = new Scene()
      const camera = new PerspectiveCamera(43, 1, 0.1, 1000)
      camera.position.set(0, 0, 5.6)
      const gl = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' })
      renderer = gl
      gl.toneMapping = ACESFilmicToneMapping
      gl.outputColorSpace = SRGBColorSpace
      gl.domElement.style.display = 'block'
      gl.domElement.style.width = '100%'
      gl.domElement.style.height = '100%'
      gl.domElement.addEventListener('webglcontextlost', lost)
      element.appendChild(gl.domElement)

      const studio = new Scene()
      const panel = (color: string, intensity: number, position: [number, number, number], scale: [number, number, number]) => {
        const lightMaterial = new MeshBasicMaterial({
          color: new Color(color).multiplyScalar(intensity), toneMapped: false, side: DoubleSide,
        })
        environmentMaterials.push(lightMaterial)
        const light = new Mesh(environmentGeometry, lightMaterial)
        light.position.set(...position)
        light.scale.set(...scale)
        light.lookAt(0, 0, 0)
        studio.add(light)
      }
      panel('#ffffff', 3, [0, 4, 4], [6, 2, 1])
      panel('#f5eadd', 2.5, [-4, 0, 2], [2, 6, 1])
      panel('#e1e6ee', 1.6, [4, 0, -3], [3, 5, 1])
      panel('#ffffff', 1, [0, -4, 0], [8, 3, 1])
      environment = new WebGLCubeRenderTarget(128, { type: HalfFloatType })
      new CubeCamera(0.1, 1000, environment).update(gl, studio)
      scene.environment = environment.texture
      scene.add(new AmbientLight('#ffffff', 0.5))

      geometry = new TorusKnotGeometry(1.05, 0.32, 220, 40, 2, 3)
      material = new MeshPhysicalMaterial({
        color: '#c8c8c5', metalness: 1, roughness: 0.23, clearcoat: 0.5, envMapIntensity: 1.25,
      })
      const mesh = new Mesh(geometry, material)
      mesh.rotation.set(0.42, -0.3, 0.14)
      scene.add(mesh)

      const render = () => gl.render(scene, camera)
      const resize = () => {
        if (disposed) return
        const { width, height } = element.getBoundingClientRect()
        if (!width || !height) return
        gl.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
        gl.setSize(width, height, false)
        camera.aspect = width / height
        camera.updateProjectionMatrix()
        render()
      }
      const tick = (time: number) => {
        if (!running || disposed) return
        const step = previousTime ? Math.min((time - previousTime) / 1000, 0.05) : 0
        previousTime = time
        phase += step * 0.14
        mesh.rotation.x = MathUtils.damp(mesh.rotation.x, 0.42 - pointerY * 0.20, 3, step)
        mesh.rotation.y = MathUtils.damp(mesh.rotation.y, -0.3 + phase + pointerX * 0.28, 3, step)
        mesh.rotation.z = MathUtils.damp(mesh.rotation.z, 0.14 + pointerX * 0.06, 3, step)
        render()
        frame = requestAnimationFrame(tick)
      }
      controls.current = {
        setActive(value) {
          if (value && !running) { running = true; frame = requestAnimationFrame(tick) }
          else if (!value) stop()
        },
      }
      resize()
      observer = new ResizeObserver(resize)
      observer.observe(element)
      element.addEventListener('pointermove', pointer)
      element.addEventListener('pointerleave', resetPointer)
      onReady()
    } catch {
      fail()
      cleanup()
      return
    }
    return cleanup
  }, [onReady, onFailure])

  useEffect(() => { controls.current?.setActive(active) }, [active])

  return <div className="sculpture-renderer" ref={host} />
}
