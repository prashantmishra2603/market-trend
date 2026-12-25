import Link from 'next/link';
import { ArrowLeft, Sparkles } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <main style={{ minHeight: '100vh', background: '#f7f8fc', padding: '48px 20px' }}>
      <div className="ui-card" style={{ maxWidth: 780, margin: '0 auto', padding: 36 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontWeight: 800, color: '#1e293b' }}>
            <Sparkles size={18} color="#704de0" /> Market Trends AI
          </span>
          <Link href="/" className="ui-btn-secondary">
            <ArrowLeft size={15} /> Home
          </Link>
        </div>
        <h1 style={{ fontSize: 28, fontWeight: 800, color: '#1e293b', margin: '0 0 12px' }}>Privacy Policy</h1>
        <p style={{ fontSize: 14.5, color: '#475569', lineHeight: 1.7 }}>
          We collect only the account details and product scenarios you submit to run consumer simulations.
          Your data is stored securely in your workspace and is never sold or shared with third-party advertisers.
          You may permanently delete your account and associated data at any time from Workspace Settings.
        </p>
      </div>
    </main>
  );
}
