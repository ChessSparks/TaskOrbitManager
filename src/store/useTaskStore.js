import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { v4 as uuid } from 'uuid'

export const CATEGORIES = {
  work: { label: 'Work', color: '#4f9dff' },
  personal: { label: 'Personal', color: '#ff6ec7' },
  health: { label: 'Health', color: '#4dffb8' },
  learning: { label: 'Learning', color: '#ffd24d' },
  other: { label: 'Other', color: '#b48dff' },
}

export const PRIORITIES = {
  low: { label: 'Low', size: 0.32, speedMul: 0.6 },
  medium: { label: 'Medium', size: 0.46, speedMul: 1 },
  high: { label: 'High', size: 0.62, speedMul: 1.6 },
}

// Orbit radius reflects due-date urgency: sooner due date = closer to the sun.
export function orbitRadiusForDueDate(dueDate) {
  if (!dueDate) return 11
  const now = new Date()
  now.setHours(0, 0, 0, 0)
  const due = new Date(dueDate)
  due.setHours(0, 0, 0, 0)
  const days = Math.round((due - now) / 86400000)
  if (days <= 0) return 3.2
  if (days <= 2) return 4.4
  if (days <= 7) return 6
  if (days <= 30) return 8.2
  return 11
}

export const useTaskStore = create(
  persist(
    (set, get) => ({
      tasks: [],
      selectedTaskId: null,
      categoryFilter: 'all',
      showCompleted: true,

      addTask: (task) =>
        set((state) => ({
          tasks: [
            ...state.tasks,
            {
              id: uuid(),
              title: task.title,
              description: task.description ?? '',
              category: task.category ?? 'other',
              priority: task.priority ?? 'medium',
              dueDate: task.dueDate || null,
              status: 'pending',
              createdAt: new Date().toISOString(),
              orbitSeed: Math.random() * Math.PI * 2,
              orbitTilt: (Math.random() - 0.5) * 0.6,
            },
          ],
        })),

      updateTask: (id, updates) =>
        set((state) => ({
          tasks: state.tasks.map((t) => (t.id === id ? { ...t, ...updates } : t)),
        })),

      deleteTask: (id) =>
        set((state) => ({
          tasks: state.tasks.filter((t) => t.id !== id),
          selectedTaskId: state.selectedTaskId === id ? null : state.selectedTaskId,
        })),

      toggleComplete: (id) =>
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === id
              ? { ...t, status: t.status === 'completed' ? 'pending' : 'completed' }
              : t
          ),
        })),

      setSelectedTaskId: (id) => set({ selectedTaskId: id }),
      setCategoryFilter: (category) => set({ categoryFilter: category }),
      setShowCompleted: (show) => set({ showCompleted: show }),

      clearCompleted: () =>
        set((state) => ({ tasks: state.tasks.filter((t) => t.status !== 'completed') })),
    }),
    {
      name: 'task-manager-sparks-storage',
    }
  )
)
