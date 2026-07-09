import { useMemo } from 'react'
import { Stars, OrbitControls } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import Sun from './Sun'
import Planet from './Planet'
import OrbitRing from './OrbitRing'
import { useTaskStore, orbitRadiusForDueDate } from '../store/useTaskStore'

export default function Scene() {
  const tasks = useTaskStore((s) => s.tasks)
  const categoryFilter = useTaskStore((s) => s.categoryFilter)
  const showCompleted = useTaskStore((s) => s.showCompleted)
  const selectedTaskId = useTaskStore((s) => s.selectedTaskId)
  const setSelectedTaskId = useTaskStore((s) => s.setSelectedTaskId)

  const visibleTasks = useMemo(
    () =>
      tasks.filter(
        (t) =>
          (categoryFilter === 'all' || t.category === categoryFilter) &&
          (showCompleted || t.status !== 'completed')
      ),
    [tasks, categoryFilter, showCompleted]
  )

  const orbitRadii = useMemo(() => {
    const set = new Map()
    visibleTasks.forEach((t) => {
      const r = orbitRadiusForDueDate(t.dueDate)
      set.set(r, set.get(r) || t.dueDate)
    })
    return Array.from(set.entries())
  }, [visibleTasks])

  return (
    <>
      <color attach="background" args={['#050510']} />
      <fog attach="fog" args={['#050510', 20, 45]} />
      <ambientLight intensity={0.25} />

      <Stars radius={80} depth={50} count={4000} factor={3} saturation={0} fade speed={0.6} />

      <Sun taskCount={visibleTasks.length} />

      {orbitRadii.map(([radius, dueDate]) => {
        const overdue = dueDate && new Date(dueDate) < new Date(new Date().setHours(0, 0, 0, 0))
        return <OrbitRing key={radius} radius={radius} urgent={overdue} />
      })}

      {visibleTasks.map((task) => (
        <Planet
          key={task.id}
          task={task}
          isSelected={selectedTaskId === task.id}
          onSelect={setSelectedTaskId}
        />
      ))}

      <OrbitControls
        enablePan={false}
        minDistance={4}
        maxDistance={30}
        autoRotate
        autoRotateSpeed={0.25}
      />

      <EffectComposer>
        <Bloom intensity={0.9} luminanceThreshold={0.15} luminanceSmoothing={0.9} mipmapBlur />
        <Vignette eskil={false} offset={0.15} darkness={0.9} />
      </EffectComposer>
    </>
  )
}
