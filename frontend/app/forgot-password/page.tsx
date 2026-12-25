'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Mail, ArrowLeft, CheckCircle, Sparkles } from 'lucide-react';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
  };

  return (
    <main style={{ minHeight: '100vh', background: '#f7f8fc', display: 'grid', placeItems: 'center', padding: 24 }}>
      <div className="ui-card" style={{ maxWidth: 440, width: '100%', padding: 32 }}>
        <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, textDecoration: 'none', color: '#1e293b', fontWeight: 800, marginBottom: 24 }}>
          <span style={{ width: 32, height: 32, borderRadius: 9, background: '#704de0', color: '#fff', display: 'grid', placeItems: 'center' }}>
            <Sparkles size={17} />
          </span>
          Market Trends AI
        </Link>

        <h1 style={{ fontSize: 24, fontWeight: 800, color: '#1e293b', margin: '0 0 8px' }}>Reset your password</h1>
        <p style={{ fontSize: 14, color: '#64748b', margin: '0 0 20px' }}>
          Enter your account email and we&apos;ll send reset instructions.
        </p>

        {sent ? (
          <div className="ui-alert success">
            <CheckCircle size={18} />
            <span>If an account exists for {email}, reset instructions have been sent.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="ui-field">
              <label htmlFor="reset-email">Email address</label>
              <div style={{ position: 'relative' }}>
                <input
                  id="reset-email"
                  type="email"
                  className="ui-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>
            <button type="submit" className="ui-btn-primary" style={{ width: '100%' }}>
              <Mail size={16} /> Send reset link
            </button>
          </form>
        )}

        <div style={{ marginTop: 20, textAlign: 'center' }}>
          <Link href="/login" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#704de0', fontSize: 13.5, fontWeight: 600, textDecoration: 'none' }}>
            <ArrowLeft size={15} /> Back to sign in
          </Link>
        </div>
      </div>
    </main>
  );
}
