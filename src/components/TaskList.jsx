import React from 'react';
import './TaskList.css';

const statusOptions = [
  { value: 'todo', label: 'To do' },
  { value: 'in_progress', label: 'In progress' },
  { value: 'done', label: 'Done' },
];

const priorityColors = {
  low: 'priority-low',
  medium: 'priority-medium',
  high: 'priority-high',
};

export default function TaskList({ tasks, onStatusChange, onEdit, onDelete }) {
  const sorted = [...tasks].sort((a, b) => {
    const dateA = a.dueDate ? new Date(a.dueDate) : new Date(0);
    const dateB = b.dueDate ? new Date(b.dueDate) : new Date(0);
    return dateA - dateB;
  });

  if (tasks.length === 0) {
    return (
      <div className="task-list-empty">
        <p>No tasks yet. Use the form above to add one.</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      <h2 className="task-list-title">All tasks</h2>
      <ul className="task-list-ul">
        {sorted.map((task) => (
          <li
            key={task.id}
            className={`task-item ${task.status === 'done' ? 'task-done' : ''}`}
          >
            <div className="task-main">
              <select
                className="task-status-select"
                value={task.status}
                onChange={(e) => onStatusChange(task.id, e.target.value)}
                aria-label="Status"
              >
                {statusOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
              <div className="task-info">
                <span className="task-title">{task.title}</span>
                <div className="task-meta">
                  <span className={`task-priority ${priorityColors[task.priority] || ''}`}>
                    {task.priority}
                  </span>
                  <span className="task-subject">{task.subject}</span>
                  {task.dueDate && (
                    <span className="task-due">
                      Due {new Date(task.dueDate).toLocaleDateString()}
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div className="task-actions">
              <button
                type="button"
                className="task-action-btn"
                onClick={() => onEdit(task)}
                title="Edit"
              >
                ✎
              </button>
              <button
                type="button"
                className="task-action-btn task-action-delete"
                onClick={() => onDelete(task.id)}
                title="Delete"
              >
                ×
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
