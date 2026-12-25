'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { User, CreditCard, Shield, LogOut, CheckCircle } from 'lucide-react';
import DashboardShell from '@/components/DashboardShell';
import { apiFetch, getAccessToken, setAccessToken } from '@/lib/api';

export default function ProfilePage() {
  const router = useRouter();
  const [name, setName] = useState('My Account');
  const [email, setEmail] = useState('user@example.com');
  const [credits, setCredits] = useState<number | string>(5);
  const [simCount, setSimCount] = useState(0);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!getAccessToken()) return;
    Promise.allSettled([
      apiFetch<{ user: { name: string; email: string } }>('/api/auth/me'),
      apiFetch<{ totalCredits: number }>('/api/wallet'),
      apiFetch<{ totalSimulations: number }>('/api/analytics'),
    ]).then(([u, w, a]) => {
      if (u.status === 'fulfilled' && u.value.user) {
        setName(u.value.user.name);
        setEmail(u.value.user.email);
      }
      if (w.status === 'fulfilled') setCredits(w.value.totalCredits ?? 0);
      if (a.status === 'fulfilled') setSimCount(a.value.totalSimulations ?? 0);
    });
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiFetch('/api/users/me', {
        method: 'PUT',
        body: JSON.stringify({ name }),
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch {
      // Ignore if unauthenticated
    }
  };

  const handleLogout = async () => {
    try {
      await apiFetch('/api/auth/logout', { method: 'POST' });
    } catch {}
    setAccessToken(null);
    router.push('/login');
  };

  return (
    <DashboardShell breadcrumb="Profile">
      <div className="ui-page-header">
        <div>
          <h1>My Profile</h1>
          <p>View your account summary, active credits, and personal workspace info.</p>
        </div>
      </div>

      {saved && (
        <div className="ui-alert success">
          <CheckCircle size={18} />
          <span>Profile updated successfully.</span>
        </div>
      )}

      <div className="ui-card" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 20, marginBottom: 22 }}>
        <div style={{ width: 68, height: 68, borderRadius: 18, background: 'linear-gradient(135deg, #704de0, #5b38c9)', color: '#fff', display: 'grid', placeItems: 'center', fontSize: 24, fontWeight: 800 }}>
          {name.slice(0, 1).toUpperCase()}
        </div>
        <div style={{ flex: 1 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: '#1e293b', margin: '0 0 4px' }}>{name}</h2>
          <p style={{ fontSize: 14, color: '#64748b', margin: 0 }}>{email}</p>
        </div>
        <Link href="/pricing" className="ui-btn-primary">
          Upgrade plan
        </Link>
      </div>

      <div className="ui-grid-2">
        <form onSubmit={handleSave} className="ui-card">
          <h3 className="ui-card-title"><User size={18} color="#704de0" /> Personal details</h3>
          <p className="ui-card-subtitle">Update your display name.</p>

          <div className="ui-field">
            <label>Full name</label>
            <input className="ui-input" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="ui-field">
            <label>Email</label>
            <input className="ui-input" value={email} disabled style={{ background: '#f8f9fd', color: '#64748b' }} />
          </div>
          <button type="submit" className="ui-btn-primary">Save changes</button>
        </form>

        <div className="ui-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <h3 className="ui-card-title"><CreditCard size={18} color="#704de0" /> Account usage</h3>
            <p className="ui-card-subtitle">Your current workspace quota and activity.</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 14px', borderRadius: 10, background: '#f8f9fd' }}>
                <span style={{ color: '#64748b' }}>Available credits</span>
                <strong style={{ color: '#704de0' }}>{credits}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 14px', borderRadius: 10, background: '#f8f9fd' }}>
                <span style={{ color: '#64748b' }}>Simulations created</span>
                <strong style={{ color: '#1e293b' }}>{simCount}</strong>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 22, paddingTop: 16, borderTop: '1px solid #eef0f6' }}>
            <Link href="/dashboard/settings" className="ui-btn-secondary">
              <Shield size={15} /> Security settings
            </Link>
            <button type="button" onClick={handleLogout} className="ui-btn-danger">
              <LogOut size={15} /> Sign out
            </button>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
