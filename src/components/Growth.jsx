import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import './Growth.css';

const COLORS = ['#2563eb', '#16a34a', '#d97706', '#dc2626', '#7c3aed', '#0891b2'];

export default function Growth({ growth, onRefresh }) {
  if (!growth) {
    return (
      <div className="growth-loading">
        <p>Loading your growth data…</p>
        <button type="button" className="btn-secondary" onClick={onRefresh}>
          Refresh
        </button>
      </div>
    );
  }

  const hasCharts =
    (growth.last7Days && growth.last7Days.some((d) => d.count > 0)) ||
    (growth.bySubject && growth.bySubject.length > 0);

  return (
    <div className="growth">
      <div className="growth-header">
        <h2 className="growth-title">My academic growth</h2>
        <button type="button" className="btn-secondary" onClick={onRefresh}>
          Refresh
        </button>
      </div>

      <div className="growth-stats">
        <div className="growth-stat">
          <span className="growth-stat-value">{growth.totalTasks}</span>
          <span className="growth-stat-label">Total tasks</span>
        </div>
        <div className="growth-stat">
          <span className="growth-stat-value growth-stat-done">{growth.completedCount}</span>
          <span className="growth-stat-label">Completed</span>
        </div>
        <div className="growth-stat">
          <span className="growth-stat-value growth-stat-pct">{growth.completionRate}%</span>
          <span className="growth-stat-label">Completion rate</span>
        </div>
      </div>

      {hasCharts ? (
        <>
          {growth.last7Days && growth.last7Days.length > 0 && (
            <div className="chart-card">
              <h3 className="chart-title">Completed in the last 7 days</h3>
              <div className="chart-wrap chart-bar">
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={growth.last7Days} margin={{ top: 8, right: 8, left: 8, bottom: 8 }}>
                    <XAxis
                      dataKey="label"
                      tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
                      axisLine={{ stroke: 'var(--border)' }}
                    />
                    <YAxis
                      tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
                      axisLine={{ stroke: 'var(--border)' }}
                      allowDecimals={false}
                    />
                    <Tooltip
                      contentStyle={{
                        background: 'white',
                        border: '1px solid var(--border)',
                        borderRadius: 'var(--radius-sm)',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                      }}
                      labelStyle={{ color: 'var(--text)' }}
                      formatter={(value) => [value, 'Completed']}
                    />
                    <Bar dataKey="count" fill="var(--primary)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {growth.bySubject && growth.bySubject.length > 0 && (
            <div className="chart-card">
              <h3 className="chart-title">Completed by subject</h3>
              <div className="chart-wrap chart-pie">
                <ResponsiveContainer width="100%" height={260}>
                  <PieChart>
                    <Pie
                      data={growth.bySubject}
                      dataKey="count"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={90}
                      label={({ name, count }) => `${name}: ${count}`}
                      labelLine={{ stroke: 'var(--border)' }}
                    >
                      {growth.bySubject.map((_, i) => (
                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        background: 'white',
                        border: '1px solid var(--border)',
                        borderRadius: 'var(--radius-sm)',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                      }}
                      formatter={(value) => [value, 'Tasks done']}
                    />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {growth.weeklyTrend && growth.weeklyTrend.length > 0 && (
            <div className="chart-card">
              <h3 className="chart-title">Weekly trend (last 6 weeks)</h3>
              <div className="chart-wrap chart-bar">
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={growth.weeklyTrend} margin={{ top: 8, right: 8, left: 8, bottom: 8 }}>
                    <XAxis
                      dataKey="week"
                      tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
                      axisLine={{ stroke: 'var(--border)' }}
                    />
                    <YAxis
                      tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
                      axisLine={{ stroke: 'var(--border)' }}
                      allowDecimals={false}
                    />
                    <Tooltip
                      contentStyle={{
                        background: 'white',
                        border: '1px solid var(--border)',
                        borderRadius: 'var(--radius-sm)',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                      }}
                      formatter={(value) => [value, 'Completed']}
                    />
                    <Bar dataKey="count" fill="var(--success)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="growth-empty">
          <p className="growth-empty-icon">📊</p>
          <p>Complete more tasks to see your growth charts here.</p>
        </div>
      )}
    </div>
  );
}
