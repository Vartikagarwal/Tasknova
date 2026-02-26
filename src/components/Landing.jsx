import React from 'react';
import './Landing.css';

const FEATURES = [
  {
    icon: '◉',
    title: 'Smart Prioritization',
    description: 'Organize tasks by urgency, subject, and due date so you focus on what matters most.',
  },
  {
    icon: '🕐',
    title: 'Smart Scheduling',
    description: 'Track due dates and rotate subjects to keep your workload balanced and manageable.',
  },
  {
    icon: '✓',
    title: 'Instant Feedback',
    description: 'Mark tasks done and see your completion rate and progress update in real time.',
  },
  {
    icon: '📊',
    title: 'Progress Analytics',
    description: 'Comprehensive insights into your learning patterns and academic growth over time.',
  },
  {
    icon: '⚡',
    title: 'Subject Tracking',
    description: 'See how you perform per subject with charts and completion stats at a glance.',
  },
  {
    icon: '📋',
    title: 'Personalized Plans',
    description: 'Custom subjects and priorities tailored to your courses and study goals.',
  },
];

export default function Landing({ onGetStarted }) {
  return (
    <div className="landing">
      <header className="landing-header">
        <div className="landing-logo">
          <span className="landing-logo-icon">T</span>
          <span className="landing-logo-text">TaskNova</span>
        </div>
        <button type="button" className="landing-cta" onClick={onGetStarted}>
          Get Started
        </button>
      </header>

      <section className="landing-hero">
        <h1 className="landing-title">Powerful Features for Academic Success</h1>
        <p className="landing-subtitle">
          Everything you need to organize, prioritize, and master your studies.
        </p>
      </section>

      <section className="landing-features">
        <div className="features-grid">
          {FEATURES.map((f, i) => (
            <div key={i} className="feature-card">
              <div className="feature-icon-wrap">
                <span className="feature-icon">{f.icon}</span>
              </div>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="landing-footer">
        <span className="landing-footer-text">Made for students</span>
      </footer>
    </div>
  );
}
