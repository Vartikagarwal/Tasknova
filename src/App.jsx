import React, { useState, useEffect, useCallback } from 'react';
import Auth from './components/Auth';
import Landing from './components/Landing';
import Dashboard from './components/Dashboard';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import Growth from './components/Growth';
import './App.css';

const API = '/api';
const TOKEN_KEY = 'tasknova_token';
const USER_KEY = 'tasknova_user';

function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

function getAuthHeaders() {
  const token = getToken();
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

export default function App() {
  const [user, setUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [started, setStarted] = useState(false);
  const [tasks, setTasks] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [growth, setGrowth] = useState(null);
  const [view, setView] = useState('dashboard');
  const [editingTask, setEditingTask] = useState(null);

  const authFetch = useCallback((url, options = {}) => {
    return fetch(url, { ...options, headers: { ...getAuthHeaders(), ...options.headers } });
  }, []);

  const handleAuthFailure = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setUser(null);
  }, []);

  useEffect(() => {
    const token = getToken();
    if (!token) {
      setAuthChecked(true);
      return;
    }
    const stored = localStorage.getItem(USER_KEY);
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {}
    }
    fetch(API + '/auth/me', { headers: getAuthHeaders() })
      .then((r) => {
        if (r.ok) return r.json();
        handleAuthFailure();
      })
      .then((data) => {
        if (data && data.user) setUser(data.user);
      })
      .catch(handleAuthFailure)
      .finally(() => setAuthChecked(true));
  }, [handleAuthFailure]);

  const fetchTasks = useCallback(() => {
    authFetch(API + '/tasks')
      .then((r) => {
        if (r.status === 401) handleAuthFailure();
        return r.json();
      })
      .then(setTasks)
      .catch(() => setTasks([]));
  }, [authFetch, handleAuthFailure]);

  const fetchSubjects = useCallback(() => {
    authFetch(API + '/subjects')
      .then((r) => {
        if (r.status === 401) handleAuthFailure();
        return r.json();
      })
      .then(setSubjects)
      .catch(() => setSubjects([]));
  }, [authFetch, handleAuthFailure]);

  const fetchGrowth = useCallback(() => {
    authFetch(API + '/growth')
      .then((r) => {
        if (r.status === 401) handleAuthFailure();
        return r.json();
      })
      .then(setGrowth)
      .catch(() => setGrowth(null));
  }, [authFetch, handleAuthFailure]);

  useEffect(() => {
    if (!user) return;
    fetchTasks();
    fetchSubjects();
    fetchGrowth();
  }, [user, fetchTasks, fetchSubjects, fetchGrowth]);

  const refresh = () => {
    fetchTasks();
    fetchGrowth();
  };

  const addTask = async (task) => {
    const res = await authFetch(API + '/tasks', {
      method: 'POST',
      body: JSON.stringify(task),
    });
    if (res.status === 401) return handleAuthFailure();
    const created = await res.json();
    setTasks((prev) => [...prev, created]);
    fetchGrowth();
    setEditingTask(null);
  };

  const updateTask = async (id, updates) => {
    const res = await authFetch(API + '/tasks/' + id, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
    if (res.status === 401) return handleAuthFailure();
    const updated = await res.json();
    setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
    fetchGrowth();
    setEditingTask(null);
  };

  const deleteTask = async (id) => {
    const res = await authFetch(API + '/tasks/' + id, { method: 'DELETE' });
    if (res.status === 401) return handleAuthFailure();
    setTasks((prev) => prev.filter((t) => t.id !== id));
    fetchGrowth();
    setEditingTask(null);
  };

  const addSubject = async (name) => {
    const res = await authFetch(API + '/subjects', {
      method: 'POST',
      body: JSON.stringify({ name }),
    });
    if (res.status === 401) return handleAuthFailure();
    const list = await res.json();
    setSubjects(list);
  };

  const logout = () => {
    handleAuthFailure();
  };

  const nav = [
    { id: 'dashboard', label: 'Dashboard', icon: '◉' },
    { id: 'tasks', label: 'Tasks', icon: '☑' },
    { id: 'growth', label: 'My Growth', icon: '📈' },
  ];

  if (!authChecked) {
    return (
      <div className="app app-loading">
        <p>Loading…</p>
      </div>
    );
  }

  if (!user) {
    return <Auth onSuccess={(u) => setUser(u)} />;
  }

  if (!started) {
    return <Landing onGetStarted={() => setStarted(true)} />;
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-left">
          <div className="logo-wrap">
            <span className="logo-icon">T</span>
            <span className="logo-text">TaskNova</span>
          </div>
          <p className="tagline">Track tasks. See growth.</p>
          <span className="header-email">{user.email}</span>
        </div>
        <nav className="nav">
          {nav.map((item) => (
            <button
              key={item.id}
              className={`nav-btn ${view === item.id ? 'active' : ''}`}
              onClick={() => setView(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
            </button>
          ))}
          <button type="button" className="nav-btn nav-btn-logout" onClick={logout}>
            Log out
          </button>
        </nav>
      </header>

      <main className="main">
        {view === 'dashboard' && (
          <Dashboard tasks={tasks} growth={growth} onRefresh={fetchGrowth} />
        )}
        {view === 'tasks' && (
          <>
            <TaskForm
              subjects={subjects}
              onAddSubject={addSubject}
              onSubmit={addTask}
              editing={editingTask}
              onEdit={updateTask}
              onCancel={() => setEditingTask(null)}
            />
            <TaskList
              tasks={tasks}
              subjects={subjects}
              onStatusChange={(id, status) => updateTask(id, { status })}
              onEdit={setEditingTask}
              onDelete={deleteTask}
            />
          </>
        )}
        {view === 'growth' && <Growth growth={growth} onRefresh={fetchGrowth} />}
      </main>
    </div>
  );
}
