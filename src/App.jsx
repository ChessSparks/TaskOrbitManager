import { Suspense, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import Scene from './components/Scene'
import Sidebar from './components/ui/Sidebar'
import TaskForm from './components/ui/TaskForm'
import TaskDetailPanel from './components/ui/TaskDetailPanel'
import { useTaskStore } from './store/useTaskStore'
import './App.css'

function App() {
  const [formOpen, setFormOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)

  const tasks = useTaskStore((s) => s.tasks)
  const selectedTaskId = useTaskStore((s) => s.selectedTaskId)
  const setSelectedTaskId = useTaskStore((s) => s.setSelectedTaskId)

  const selectedTask = tasks.find((t) => t.id === selectedTaskId) ?? null

  const openAddForm = () => {
    setEditingTask(null)
    setFormOpen(true)
  }

  const openEditForm = (task) => {
    setEditingTask(task)
    setFormOpen(true)
  }

  return (
    <div className="app">
      <Canvas
        camera={{ position: [0, 6, 16], fov: 50 }}
        onPointerMissed={() => setSelectedTaskId(null)}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>

      <Sidebar onAddTask={openAddForm} onSelectTask={setSelectedTaskId} />

      {selectedTask && (
        <TaskDetailPanel
          task={selectedTask}
          onEdit={openEditForm}
          onClose={() => setSelectedTaskId(null)}
        />
      )}

      {formOpen && <TaskForm editingTask={editingTask} onClose={() => setFormOpen(false)} />}
    </div>
  )
}

export default App
