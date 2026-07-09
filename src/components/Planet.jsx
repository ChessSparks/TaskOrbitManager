import { useRef, useState, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import * as THREE from 'three'
import { CATEGORIES, PRIORITIES, orbitRadiusForDueDate } from '../store/useTaskStore'

function isOverdue(task) {
  if (!task.dueDate || task.status === 'completed') return false
  const now = new Date()
  now.setHours(0, 0, 0, 0)
  return new Date(task.dueDate) < now
}

export default function Planet({ task, isSelected, onSelect }) {
  const groupRef = useRef()
  const meshRef = useRef()
  const [hovered, setHovered] = useState(false)

  const radius = useMemo(() => orbitRadiusForDueDate(task.dueDate), [task.dueDate])
  const priority = PRIORITIES[task.priority] ?? PRIORITIES.medium
  const category = CATEGORIES[task.category] ?? CATEGORIES.other
  const completed = task.status === 'completed'
  const overdue = isOverdue(task)

  const baseSpeed = (0.16 / Math.sqrt(radius)) * priority.speedMul * (completed ? 0.35 : 1)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    const angle = task.orbitSeed + t * baseSpeed
    const x = Math.cos(angle) * radius
    const z = Math.sin(angle) * radius
    const y = Math.sin(angle * 0.6 + task.orbitSeed) * (task.orbitTilt ?? 0) * radius * 0.15
    if (groupRef.current) {
      groupRef.current.position.set(x, y, z)
    }
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.6
      const targetScale =
        (hovered || isSelected ? 1.35 : 1) * (overdue ? 1 + Math.sin(t * 4) * 0.08 : 1)
      meshRef.current.scale.setScalar(
        THREE.MathUtils.lerp(meshRef.current.scale.x, targetScale, 0.15)
      )
    }
  })

  const color = completed ? '#5b6472' : category.color
  const emissiveIntensity = completed ? 0.3 : hovered || isSelected ? 1.6 : 0.85

  return (
    <group ref={groupRef}>
      <mesh
        ref={meshRef}
        onClick={(e) => {
          e.stopPropagation()
          onSelect(task.id)
        }}
        onPointerOver={(e) => {
          e.stopPropagation()
          setHovered(true)
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => {
          setHovered(false)
          document.body.style.cursor = 'auto'
        }}
      >
        <sphereGeometry args={[priority.size, 32, 32]} />
        <meshStandardMaterial
          color={color}
          emissive={overdue ? '#ff2d2d' : color}
          emissiveIntensity={emissiveIntensity}
          roughness={0.35}
          metalness={0.2}
          transparent
          opacity={completed ? 0.55 : 1}
        />
      </mesh>

      {completed && (
        <mesh rotation={[Math.PI / 2.4, 0.3, 0]}>
          <torusGeometry args={[priority.size * 1.6, 0.03, 8, 48]} />
          <meshBasicMaterial color="#9aa5b1" transparent opacity={0.5} />
        </mesh>
      )}

      {isSelected && (
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[priority.size * 1.7, priority.size * 1.85, 48]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.8} side={2} />
        </mesh>
      )}

      {(hovered || isSelected) && (
        <Html distanceFactor={10} position={[0, priority.size + 0.35, 0]} center occlude>
          <div className="planet-label">
            <span className={`dot cat-${task.category}`} />
            {task.title}
          </div>
        </Html>
      )}
    </group>
  )
}
