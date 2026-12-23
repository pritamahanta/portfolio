import { useEffect, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import type { Mesh } from 'three'
import { MathUtils } from 'three'

function Form({ active, onReady, onFailure }: {
  active: boolean
  onReady: () => void
  onFailure: () => void
}) {
  const mesh = useRef<Mesh>(null)
  const phase = useRef(0)
  const announced = useRef(false)
  const gl = useThree(state => state.gl)

  useEffect(() => {
    const canvas = gl.domElement
    const lost = (event: Event) => {
      event.preventDefault()
      onFailure()
    }
    canvas.addEventListener('webglcontextlost', lost)
    return () => canvas.removeEventListener('webglcontextlost', lost)
  }, [gl, onFailure])

  useFrame(({ pointer }, delta) => {
    if (!mesh.current) return
    if (!announced.current) {
      announced.current = true
      onReady()
    }
    if (!active) return

    // Track animated time separately so resuming never jumps ahead.
    const step = Math.min(delta, 0.05)
    phase.current += step * 0.14
    mesh.current.rotation.x = MathUtils.damp(mesh.current.rotation.x, 0.42 - pointer.y * 0.20, 3, step)
    mesh.current.rotation.y = MathUtils.damp(mesh.current.rotation.y, -0.3 + phase.current + pointer.x * 0.28, 3, step)
    mesh.current.rotation.z = MathUtils.damp(mesh.current.rotation.z, 0.14 + pointer.x * 0.06, 3, step)
  })

  return (
    <mesh ref={mesh} rotation={[0.42, -0.3, 0.14]}>
      <torusKnotGeometry args={[1.05, 0.32, 220, 40, 2, 3]} />
      <meshPhysicalMaterial color="#c8c8c5" metalness={1} roughness={0.23} clearcoat={0.5} envMapIntensity={1.25} />
    </mesh>
  )
}

export default function Sculpture({ active, onReady, onFailure }: {
  active: boolean
  onReady: () => void
  onFailure: () => void
}) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.6], fov: 43 }}
      dpr={[1, 1.5]}
      frameloop={active ? 'always' : 'demand'}
      gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
    >
      <ambientLight intensity={0.5} />
      <Environment resolution={128}>
        <Lightformer intensity={3} position={[0, 4, 4]} scale={[6, 2, 1]} target={[0, 0, 0]} color="#ffffff" />
        <Lightformer intensity={2.5} position={[-4, 0, 2]} scale={[2, 6, 1]} target={[0, 0, 0]} color="#f5eadd" />
        <Lightformer intensity={1.6} position={[4, 0, -3]} scale={[3, 5, 1]} target={[0, 0, 0]} color="#e1e6ee" />
        <Lightformer intensity={1} position={[0, -4, 0]} scale={[8, 3, 1]} target={[0, 0, 0]} color="#ffffff" />
      </Environment>
      <Form active={active} onReady={onReady} onFailure={onFailure} />
    </Canvas>
  )
}
