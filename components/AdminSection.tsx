
import React, { useState } from 'react';
import { DiscussionPost } from '../types';
import { LESSONS } from '../constants';

interface StatCardProps {
    value: number | string;
    label: string;
}

const StatCard: React.FC<StatCardProps> = ({ value, label }) => (
    <div className="bg-gradient-to-br from-brand-orange to-brand-red text-white p-6 rounded-lg text-center shadow-lg">
        <div className="text-4xl font-bold">{value}</div>
        <div className="text-sm opacity-90 mt-1">{label}</div>
    </div>
);


interface AdminSectionProps {
  isLoggedIn: boolean;
  onLogin: (success: boolean) => void;
  onLogout: () => void;
  discussions: DiscussionPost[];
  onDeleteDiscussion: (id: number) => void;
  quizStats: { attempts: number; totalScore: number };
  quizQuestionCount: number;
}

const AdminSection: React.FC<AdminSectionProps> = ({
  isLoggedIn,
  onLogin,
  onLogout,
  discussions,
  onDeleteDiscussion,
  quizStats,
  quizQuestionCount
}) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(username === 'admin' && password === 'admin123');
  };
  
  const avgScore = quizStats.attempts > 0 
    ? Math.round((quizStats.totalScore / (quizStats.attempts * quizQuestionCount)) * 100)
    : 0;

  if (!isLoggedIn) {
    return (
      <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md mx-auto">
        <h2 className="text-3xl font-bold text-brand-navy mb-6 text-center">🔐 Admin Login</h2>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
            <input type="text" value={username} onChange={e => setUsername(e.target.value)} required className="form-input" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} required className="form-input" />
          </div>
          <button type="submit" className="btn-post bg-brand-orange hover:bg-brand-red w-full">Login</button>
        </form>
        <p className="text-center text-xs text-gray-500 mt-4">Demo credentials: admin / admin123</p>
      </div>
    );
  }

  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-brand-navy">📊 Admin Dashboard</h2>
        <button onClick={onLogout} className="btn-logout bg-brand-red text-white">Logout</button>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard value={LESSONS.length} label="Lessons" />
          <StatCard value={quizQuestionCount} label="Quiz Questions" />
          <StatCard value={discussions.length} label="Discussions" />
          <StatCard value={1} label="Active Users" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="admin-section">
            <h3 className="admin-section-header">Recent Discussions</h3>
            <ul className="space-y-2">
                {discussions.length > 0 ? discussions.slice(0, 5).map(d => (
                    <li key={d.id} className="p-3 bg-white rounded-md flex justify-between items-center shadow-sm">
                        <div>
                            <strong className="text-gray-800">{d.topic}</strong> by <span className="text-brand-navy">{d.name}</span>
                            <br/><small className="text-gray-500">{d.date}</small>
                        </div>
                        <button onClick={() => onDeleteDiscussion(d.id)} className="btn-delete bg-brand-red text-white">Delete</button>
                    </li>
                )) : <li className="text-center text-gray-500 p-4">No discussions yet</li>}
            </ul>
        </div>
        <div className="admin-section">
            <h3 className="admin-section-header">Quiz Statistics</h3>
            <div className="p-4 bg-white rounded-md shadow-sm space-y-2">
                <p><strong>Average Score:</strong> <span className="text-brand-orange font-bold">{avgScore}%</span></p>
                <p><strong>Total Attempts:</strong> <span className="text-brand-orange font-bold">{quizStats.attempts}</span></p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSection;
