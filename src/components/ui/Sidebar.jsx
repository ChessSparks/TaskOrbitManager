import { useMemo } from 'react'
import { CATEGORIES, useTaskStore } from '../../store/useTaskStore'

function isOverdue(task) {
  if (!task.dueDate || task.status === 'completed') return false
  const now = new Date()
  now.setHours(0, 0, 0, 0)
  return new Date(task.dueDate) < now
}

export default function Sidebar({ onAddTask, onSelectTask }) {
  const tasks = useTaskStore((s) => s.tasks)
  const categoryFilter = useTaskStore((s) => s.categoryFilter)
  const setCategoryFilter = useTaskStore((s) => s.setCategoryFilter)
  const showCompleted = useTaskStore((s) => s.showCompleted)
  const setShowCompleted = useTaskStore((s) => s.setShowCompleted)
  const selectedTaskId = useTaskStore((s) => s.selectedTaskId)

  const stats = useMemo(
    () => ({
      total: tasks.length,
      completed: tasks.filter((t) => t.status === 'completed').length,
      overdue: tasks.filter(isOverdue).length,
    }),
    [tasks]
  )

  const visibleTasks = useMemo(
    () =>
      tasks
        .filter(
          (t) =>
            (categoryFilter === 'all' || t.category === categoryFilter) &&
            (showCompleted || t.status !== 'completed')
        )
        .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt)),
    [tasks, categoryFilter, showCompleted]
  )

  return (
    <aside className="sidebar glass">
      <div className="sidebar-header">
        <h1>🌌 Task Orbit</h1>
        <button className="btn primary" onClick={onAddTask}>
          + New Task
        </button>
      </div>

      <div className="stats-row">
        <div className="stat">
          <strong>{stats.total}</strong>
          <span>Total</span>
        </div>
        <div className="stat">
          <strong>{stats.completed}</strong>
          <span>Done</span>
        </div>
        <div className="stat overdue">
          <strong>{stats.overdue}</strong>
          <span>Overdue</span>
        </div>
      </div>

      <div className="filter-chips">
        <button
          className={`chip ${categoryFilter === 'all' ? 'active' : ''}`}
          onClick={() => setCategoryFilter('all')}
        >
          All
        </button>
        {Object.entries(CATEGORIES).map(([key, c]) => (
          <button
            key={key}
            className={`chip ${categoryFilter === key ? 'active' : ''}`}
            style={{ '--chip-color': c.color }}
            onClick={() => setCategoryFilter(key)}
          >
            {c.label}
          </button>
        ))}
      </div>

      <label className="toggle-row">
        <input
          type="checkbox"
          checked={showCompleted}
          onChange={(e) => setShowCompleted(e.target.checked)}
        />
        Show completed
      </label>

      <div className="task-list">
        {visibleTasks.length === 0 && (
          <p className="empty-hint">No tasks here yet. Launch one into orbit!</p>
        )}
        {visibleTasks.map((task) => {
          const category = CATEGORIES[task.category] ?? CATEGORIES.other
          const overdue = isOverdue(task)
          return (
            <button
              key={task.id}
              className={`task-row ${selectedTaskId === task.id ? 'selected' : ''} ${
                task.status === 'completed' ? 'completed' : ''
              }`}
              onClick={() => onSelectTask(task.id)}
            >
              <span className="dot" style={{ background: category.color }} />
              <span className="task-row-title">{task.title}</span>
              {overdue && <span className="overdue-tag">overdue</span>}
            </button>
          )
        })}
      </div>
    </aside>
  )
}
