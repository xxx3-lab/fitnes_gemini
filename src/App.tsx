import React, { useState } from 'react';
import { 
  Activity, 
  Zap, 
  Heart, 
  Flame, 
  Compass, 
  User, 
  Settings, 
  Droplets,
  TrendingUp,
  Shield,
  ZapOff
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

const data = [
  { name: '06:00', pulse: 65, energy: 40 },
  { name: '09:00', pulse: 85, energy: 70 },
  { name: '12:00', pulse: 120, energy: 90 },
  { name: '15:00', pulse: 95, energy: 65 },
  { name: '18:00', pulse: 140, energy: 85 },
  { name: '21:00', pulse: 75, energy: 45 },
  { name: '00:00', pulse: 60, energy: 20 },
];

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('compass');

  const handleInject = () => {
    alert('PROTOCOL ACTIVATED: Neural-Hypertrophy Phase Initiated.');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'compass':
        return (
          <motion.div 
            key="dashboard"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="grid-container"
          >
            {/* Daily Injection Card */}
            <div className="daily-injection glass-panel neon-border">
              <div className="card-header">
                <h3>Daily Injection</h3>
                <span className="tag">Level 4</span>
              </div>
              <div className="injection-content">
                <h2>Neural-Hypertrophy Phase</h2>
                <p>Focus: High-intensity contractile stress + optimized recovery cycles.</p>
                <div className="stats-row">
                  <div className="mini-stat">
                    <Flame size={16} />
                    <span>750 kcal</span>
                  </div>
                  <div className="mini-stat">
                    <Activity size={16} />
                    <span>45 min</span>
                  </div>
                </div>
                <button className="inject-btn" onClick={handleInject}>Activate Protocol</button>
              </div>
            </div>

            {/* Biometrics Chart */}
            <div className="biometrics glass-panel">
              <h3>Live Biometrics</h3>
              <div className="chart-wrapper">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data}>
                    <defs>
                      <linearGradient id="colorPulse" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--accent-cyan)" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="var(--accent-cyan)" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'rgba(15, 23, 42, 0.9)', 
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '8px' 
                      }} 
                    />
                    <Area 
                      type="monotone" 
                      dataKey="pulse" 
                      stroke="var(--accent-cyan)" 
                      fillOpacity={1} 
                      fill="url(#colorPulse)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="small-stats">
              <div className="stat-card glass-panel">
                <Heart color="var(--accent-purple)" />
                <div className="stat-info">
                  <span className="label">Heart Rate</span>
                  <span className="value">72 BPM</span>
                </div>
              </div>
              <div className="stat-card glass-panel">
                <Droplets color="var(--accent-cyan)" />
                <div className="stat-info">
                  <span className="label">Hydration</span>
                  <span className="value">1.8 / 3L</span>
                </div>
              </div>
              <div className="stat-card glass-panel">
                <TrendingUp color="#4ade80" />
                <div className="stat-info">
                  <span className="label">Readiness</span>
                  <span className="value">94%</span>
                </div>
              </div>
            </div>
          </motion.div>
        );
      case 'activity':
        return (
          <motion.div 
            key="activity"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="full-panel glass-panel"
          >
            <h2>Activity Logs</h2>
            <div className="activity-list">
              {[1, 2, 3].map(i => (
                <div key={i} className="activity-item">
                  <Zap size={20} color="var(--accent-cyan)" />
                  <div className="activity-details">
                    <span className="time">Today, 08:30 AM</span>
                    <span className="desc">Strength Training - Session {i}</span>
                  </div>
                  <span className="points">+500 XP</span>
                </div>
              ))}
            </div>
          </motion.div>
        );
      case 'user':
        return (
          <motion.div 
            key="user"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="full-panel glass-panel profile-view"
          >
            <div className="profile-header">
              <div className="avatar-large">A</div>
              <div className="profile-info">
                <h2>Agent_2026</h2>
                <p>Cyber-Athlete | Level 12</p>
              </div>
            </div>
            <div className="achievements">
              <div className="achievement-card">
                <Shield color="var(--accent-cyan)" />
                <span>Unstoppable</span>
              </div>
              <div className="achievement-card">
                <Zap color="var(--accent-purple)" />
                <span>High Voltage</span>
              </div>
            </div>
          </motion.div>
        );
      case 'settings':
        return (
          <motion.div 
            key="settings"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="full-panel glass-panel"
          >
            <h2>Neural-Link Settings</h2>
            <div className="settings-list">
              <div className="setting-row">
                <span>Auto-Sync Biometrics</span>
                <div className="toggle active"></div>
              </div>
              <div className="setting-row">
                <span>Haptic Feedback</span>
                <div className="toggle"></div>
              </div>
              <div className="setting-row danger">
                <span>Emergency Disconnect</span>
                <ZapOff size={20} />
              </div>
            </div>
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="dashboard-container">
      <div className="bg-decorative-text">SYSTEM_ACTIVE_2026</div>
      
      <nav className="sidebar glass-panel">
        <div className="logo">
          <Zap size={32} color="var(--accent-cyan)" />
        </div>
        <div className="nav-items">
          <button 
            className={`nav-btn ${activeTab === 'compass' ? 'active' : ''}`}
            onClick={() => setActiveTab('compass')}
          >
            <Compass />
          </button>
          <button 
            className={`nav-btn ${activeTab === 'activity' ? 'active' : ''}`}
            onClick={() => setActiveTab('activity')}
          >
            <Activity />
          </button>
          <button 
            className={`nav-btn ${activeTab === 'user' ? 'active' : ''}`}
            onClick={() => setActiveTab('user')}
          >
            <User />
          </button>
          <button 
            className={`nav-btn ${activeTab === 'settings' ? 'active' : ''}`}
            onClick={() => setActiveTab('settings')}
          >
            <Settings />
          </button>
        </div>
      </nav>

      <main className="main-content">
        <header className="header">
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="poster-title"
          >
            Fitness<br />Injector
          </motion.h1>
          <div className="user-profile glass-panel">
            <span className="status-dot"></span>
            <span>Agent_2026</span>
          </div>
        </header>

        <AnimatePresence mode="wait">
          {renderContent()}
        </AnimatePresence>
      </main>
    </div>
  );
}

export default App;
