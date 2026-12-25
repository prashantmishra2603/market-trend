'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { User, Lock, Bell, Key, Trash2, CheckCircle, AlertCircle } from 'lucide-react';
import DashboardShell from '@/components/DashboardShell';
import { apiFetch, getAccessToken, setAccessToken } from '@/lib/api';

export default function SettingsPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [industry, setIndustry] = useState('');
  const [notify, setNotify] = useState(true);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [apiKey, setApiKey] = useState('mtai_live_••••••••••••984a');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!getAccessToken()) return;
    apiFetch<{ user: { name: string; email: string; profile?: { company?: string; industry?: string } } }>('/api/users/me')
      .then((res) => {
        if (res.user) {
          setName(res.user.name || '');
          setEmail(res.user.email || '');
          setCompany(res.user.profile?.company || '');
          setIndustry(res.user.profile?.industry || '');
        }
      })
      .catch(() => {});
  }, []);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    setError('');
    try {
      await apiFetch('/api/users/me', {
        method: 'PUT',
        body: JSON.stringify({ name, company, industry }),
      });
      setMessage('Profile settings saved successfully.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save profile.');
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');
    setError('');
    try {
      await apiFetch('/api/users/password', {
        method: 'PUT',
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      setCurrentPassword('');
      setNewPassword('');
      setMessage('Password updated successfully.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to update password.');
    }
  };

  const handleDeleteAccount = async () => {
    try {
      await apiFetch('/api/users/me', { method: 'DELETE' });
      setAccessToken(null);
      router.push('/signup');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to delete account.');
    }
  };

  return (
    <DashboardShell breadcrumb="Settings">
      <div className="ui-page-header">
        <div>
          <h1>Workspace Settings</h1>
          <p>Manage your profile, security credentials, API keys, and notification preferences.</p>
        </div>
      </div>

      {message && (
        <div className="ui-alert success">
          <CheckCircle size={18} />
          <span>{message}</span>
        </div>
      )}

      {error && (
        <div className="ui-alert error">
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      <div className="ui-grid-2" style={{ marginBottom: 20 }}>
        <form onSubmit={handleSaveProfile} className="ui-card">
          <h2 className="ui-card-title"><User size={18} color="#704de0" /> Profile information</h2>
          <p className="ui-card-subtitle">Update your personal and organization details.</p>

          <div className="ui-field">
            <label>Full name</label>
            <input className="ui-input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
          </div>
          <div className="ui-field">
            <label>Email address</label>
            <input className="ui-input" value={email} disabled style={{ background: '#f8f9fd', color: '#64748b' }} />
          </div>
          <div className="ui-grid-2">
            <div className="ui-field">
              <label>Company</label>
              <input className="ui-input" value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Company name" />
            </div>
            <div className="ui-field">
              <label>Industry</label>
              <input className="ui-input" value={industry} onChange={(e) => setIndustry(e.target.value)} placeholder="e.g. D2C, SaaS, FMCG" />
            </div>
          </div>

          <button type="submit" className="ui-btn-primary">Save profile</button>
        </form>

        <form onSubmit={handleChangePassword} className="ui-card">
          <h2 className="ui-card-title"><Lock size={18} color="#704de0" /> Security &amp; password</h2>
          <p className="ui-card-subtitle">Keep your account protected with a strong password.</p>

          <div className="ui-field">
            <label>Current password</label>
            <input
              type="password"
              className="ui-input"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="Enter current password"
            />
          </div>
          <div className="ui-field">
            <label>New password</label>
            <input
              type="password"
              className="ui-input"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Minimum 8 characters"
            />
          </div>

          <button type="submit" className="ui-btn-secondary">Update password</button>
        </form>
      </div>

      <div className="ui-grid-2">
        <div className="ui-card">
          <h2 className="ui-card-title"><Bell size={18} color="#704de0" /> Notifications</h2>
          <p className="ui-card-subtitle">Control when we notify you about completed research runs.</p>

          <label style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14, color: '#334155', cursor: 'pointer', marginBottom: 18 }}>
            <input type="checkbox" checked={notify} onChange={(e) => setNotify(e.target.checked)} style={{ accentColor: '#704de0' }} />
            Email me when AI simulations finish running
          </label>

          <h3 className="ui-card-title" style={{ marginTop: 12 }}><Key size={17} color="#704de0" /> API key</h3>
          <div style={{ display: 'flex', gap: 10, marginTop: 10 }}>
            <input readOnly value={apiKey} className="ui-input" />
            <button
              type="button"
              onClick={() => setApiKey(`mtai_live_${Math.random().toString(36).slice(2, 12)}`)}
              className="ui-btn-secondary"
            >
              Regenerate
            </button>
          </div>
        </div>

        <div className="ui-card" style={{ borderColor: '#fecaca', background: '#fffafa' }}>
          <h2 className="ui-card-title" style={{ color: '#dc2626' }}><Trash2 size={18} /> Danger zone</h2>
          <p className="ui-card-subtitle">Permanently delete your account, simulations, and persona history.</p>
          <button type="button" onClick={handleDeleteAccount} className="ui-btn-danger">
            Delete account permanently
          </button>
        </div>
      </div>
    </DashboardShell>
  );
}
