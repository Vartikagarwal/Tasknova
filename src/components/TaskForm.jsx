import React, { useState, useEffect } from 'react';
import './TaskForm.css';

export default function TaskForm({ subjects, onAddSubject, onSubmit, editing, onEdit, onCancel }) {
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState(subjects[0] || '');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState('medium');
  const [newSubject, setNewSubject] = useState('');

  useEffect(() => {
    if (subjects.length && !subject) setSubject(subjects[0]);
  }, [subjects, subject]);

  useEffect(() => {
    if (editing) {
      setTitle(editing.title);
      setSubject(editing.subject || subjects[0]);
      setDueDate(editing.dueDate ? editing.dueDate.slice(0, 10) : '');
      setPriority(editing.priority || 'medium');
    } else {
      setTitle('');
      setDueDate('');
      setPriority('medium');
      setSubject(subjects[0] || '');
    }
  }, [editing, subjects]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    if (editing) {
      onEdit(editing.id, { title: title.trim(), subject, dueDate: dueDate || null, priority });
    } else {
      onSubmit({ title: title.trim(), subject, dueDate: dueDate || null, priority });
    }
    setTitle('');
    setDueDate('');
    setNewSubject('');
  };

  const addSubject = () => {
    if (newSubject.trim()) {
      onAddSubject(newSubject.trim());
      setSubject(newSubject.trim());
      setNewSubject('');
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h2 className="form-title">{editing ? 'Edit task' : 'Add task'}</h2>
      <div className="form-row">
        <input
          type="text"
          className="input"
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          autoFocus
        />
      </div>
      <div className="form-row form-row-multi">
        <select
          className="input select"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        >
          {subjects.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <div className="input-group">
          <input
            type="text"
            className="input input-small"
            placeholder="New subject"
            value={newSubject}
            onChange={(e) => setNewSubject(e.target.value)}
          />
          <button type="button" className="btn-add-subject" onClick={addSubject}>
            Add
          </button>
        </div>
      </div>
      <div className="form-row form-row-multi">
        <input
          type="date"
          className="input"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
        <select
          className="input select select-priority"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>
      <div className="form-actions">
        {editing && (
          <button type="button" className="btn-cancel" onClick={onCancel}>
            Cancel
          </button>
        )}
        <button type="submit" className="btn-primary">
          {editing ? 'Save' : 'Add task'}
        </button>
      </div>
    </form>
  );
}
