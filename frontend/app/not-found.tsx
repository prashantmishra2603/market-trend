import Link from 'next/link';
import { Sparkles, ArrowLeft, LayoutDashboard } from 'lucide-react';

export default function NotFound() {
  return (
    <main style={{ minHeight: '100vh', background: '#f7f8fc', display: 'grid', placeItems: 'center', padding: 24 }}>
      <div className="ui-card" style={{ maxWidth: 480, width: '100%', textAlign: 'center', padding: '44px 32px' }}>
        <div style={{ width: 56, height: 56, borderRadius: 16, background: '#eee9ff', color: '#704de0', display: 'grid', placeItems: 'center', margin: '0 auto 18px' }}>
          <Sparkles size={26} />
        </div>
        <span className="ui-badge purple" style={{ marginBottom: 12 }}>404 · PAGE NOT FOUND</span>
        <h1 style={{ fontSize: 28, fontWeight: 800, color: '#1e293b', margin: '0 0 10px' }}>
          We couldn&apos;t find that page
        </h1>
        <p style={{ fontSize: 14.5, color: '#64748b', lineHeight: 1.6, margin: '0 0 26px' }}>
          The link you followed may be outdated or moved. Head back to your workspace or the home page.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
          <Link href="/dashboard" className="ui-btn-primary">
            <LayoutDashboard size={16} /> Go to workspace
          </Link>
          <Link href="/" className="ui-btn-secondary">
            <ArrowLeft size={16} /> Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
