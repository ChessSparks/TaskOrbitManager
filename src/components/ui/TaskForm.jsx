import { useState } from 'react'
import { CATEGORIES, PRIORITIES, useTaskStore } from '../../store/useTaskStore'

const emptyForm = {
  title: '',
  description: '',
  category: 'work',
  priority: 'medium',
  dueDate: '',
}

export default function TaskForm({ editingTask, onClose }) {
  const addTask = useTaskStore((s) => s.addTask)
  const updateTask = useTaskStore((s) => s.updateTask)
  const [form, setForm] = useState(
    editingTask
      ? {
          title: editingTask.title,
          description: editingTask.description,
          category: editingTask.category,
          priority: editingTask.priority,
          dueDate: editingTask.dueDate ?? '',
        }
      : emptyForm
  )

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.title.trim()) return
    if (editingTask) {
      updateTask(editingTask.id, { ...form, dueDate: form.dueDate || null })
    } else {
      addTask({ ...form, dueDate: form.dueDate || null })
    }
    onClose()
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <form className="modal glass" onClick={(e) => e.stopPropagation()} onSubmit={handleSubmit}>
        <h2>{editingTask ? 'Edit Task' : 'Launch a New Task'}</h2>

        <label>
          Title
          <input
            autoFocus
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="What needs to get done?"
            required
          />
        </label>

        <label>
          Description
          <textarea
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Add some details..."
            rows={3}
          />
        </label>

        <div className="form-row">
          <label>
            Category
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              {Object.entries(CATEGORIES).map(([key, c]) => (
                <option key={key} value={key}>
                  {c.label}
                </option>
              ))}
            </select>
          </label>

          <label>
            Priority
            <select
              value={form.priority}
              onChange={(e) => setForm({ ...form, priority: e.target.value })}
            >
              {Object.entries(PRIORITIES).map(([key, p]) => (
                <option key={key} value={key}>
                  {p.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label>
          Due date
          <input
            type="date"
            value={form.dueDate}
            onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
          />
        </label>

        <div className="modal-actions">
          <button type="button" className="btn ghost" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn primary">
            {editingTask ? 'Save Changes' : 'Send Into Orbit'}
          </button>
        </div>
      </form>
    </div>
  )
}
