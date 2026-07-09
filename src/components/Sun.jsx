import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

export default function Sun({ taskCount }) {
  const meshRef = useRef()
  const glowRef = useRef()

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.08
    }
    if (glowRef.current) {
      const pulse = 1 + Math.sin(t * 0.9) * 0.04
      glowRef.current.scale.setScalar(pulse)
    }
  })

  const size = Math.min(1.6, 1.1 + taskCount * 0.02)

  return (
    <group>
      <pointLight color="#ffd27a" intensity={220} distance={60} decay={2} />
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[size, 4]} />
        <meshStandardMaterial
          color="#ff9d3d"
          emissive="#ff7a1a"
          emissiveIntensity={2.2}
          roughness={0.4}
          metalness={0.1}
        />
      </mesh>
      <mesh ref={glowRef} scale={1.35}>
        <icosahedronGeometry args={[size, 2]} />
        <meshBasicMaterial color="#ff9d3d" transparent opacity={0.12} />
      </mesh>
    </group>
  )
}
