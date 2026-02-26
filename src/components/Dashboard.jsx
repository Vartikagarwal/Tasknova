import React from 'react';
import './Dashboard.css';

export default function Dashboard({ tasks, growth, onRefresh }) {
  const todo = tasks.filter((t) => t.status === 'todo').length;
  const inProgress = tasks.filter((t) => t.status === 'in_progress').length;
  const done = tasks.filter((t) => t.status === 'done').length;

  return (
    <div className="dashboard">
      <div className="dashboard-grid">
        <div className="stat-card stat-todo">
          <span className="stat-value">{todo}</span>
          <span className="stat-label">To Do</span>
        </div>
        <div className="stat-card stat-progress">
          <span className="stat-value">{inProgress}</span>
          <span className="stat-label">In Progress</span>
        </div>
        <div className="stat-card stat-done">
          <span className="stat-value">{done}</span>
          <span className="stat-label">Completed</span>
        </div>
      </div>

      {growth && (
        <div className="growth-preview">
          <h2 className="section-title">Your progress at a glance</h2>
          <div className="completion-ring-wrap">
            <div
              className="completion-ring"
              style={{
                ['--pct']: growth.completionRate || 0,
              }}
            >
              <span className="completion-value">{growth.completionRate || 0}%</span>
              <span className="completion-label">Completion rate</span>
            </div>
          </div>
          <p className="growth-summary">
            You’ve completed <strong>{growth.completedCount}</strong> of{' '}
            <strong>{growth.totalTasks}</strong> tasks.
            {growth.bySubject?.length > 0 && (
              <> Top subject: <strong>{growth.bySubject[0]?.name}</strong> ({growth.bySubject[0]?.count} done).</>
            )}
          </p>
          <button type="button" className="btn-secondary" onClick={onRefresh}>
            Refresh stats
          </button>
        </div>
      )}

      {tasks.length === 0 && (
        <div className="empty-state">
          <p className="empty-icon">📚</p>
          <p>No tasks yet. Add your first task to start tracking your academic growth.</p>
        </div>
      )}
    </div>
  );
}
