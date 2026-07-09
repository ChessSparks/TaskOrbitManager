import { CATEGORIES, PRIORITIES, useTaskStore } from '../../store/useTaskStore'

function formatDate(dateStr) {
  if (!dateStr) return 'No due date'
  const d = new Date(dateStr)
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
}

export default function TaskDetailPanel({ task, onEdit, onClose }) {
  const toggleComplete = useTaskStore((s) => s.toggleComplete)
  const deleteTask = useTaskStore((s) => s.deleteTask)

  if (!task) return null

  const category = CATEGORIES[task.category] ?? CATEGORIES.other
  const priority = PRIORITIES[task.priority] ?? PRIORITIES.medium
  const completed = task.status === 'completed'

  return (
    <aside className="detail-panel glass">
      <button className="close-btn" onClick={onClose} aria-label="Close">
        ×
      </button>

      <div className="detail-header">
        <span className="dot" style={{ background: category.color }} />
        <span className="detail-category">{category.label}</span>
        <span className={`badge priority-${task.priority}`}>{priority.label}</span>
      </div>

      <h2 className={completed ? 'strike' : ''}>{task.title}</h2>
      {task.description && <p className="detail-desc">{task.description}</p>}

      <div className="detail-meta">
        <span>📅 {formatDate(task.dueDate)}</span>
        <span>{completed ? '✅ Completed' : '🪐 In orbit'}</span>
      </div>

      <div className="detail-actions">
        <button className="btn primary" onClick={() => toggleComplete(task.id)}>
          {completed ? 'Reopen Task' : 'Mark Complete'}
        </button>
        <button className="btn ghost" onClick={() => onEdit(task)}>
          Edit
        </button>
        <button className="btn danger" onClick={() => deleteTask(task.id)}>
          Delete
        </button>
      </div>
    </aside>
  )
}
