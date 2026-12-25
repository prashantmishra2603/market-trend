import Link from 'next/link';
import { ArrowLeft, Sparkles } from 'lucide-react';

export default function TermsPage() {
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
        <h1 style={{ fontSize: 28, fontWeight: 800, color: '#1e293b', margin: '0 0 12px' }}>Terms of Service</h1>
        <p style={{ fontSize: 14.5, color: '#475569', lineHeight: 1.7 }}>
          Market Trends AI provides AI-generated consumer simulations for market research and product validation.
          Simulation outputs are predictive insights intended to assist business decisions and do not guarantee commercial outcomes.
          You retain full ownership of your product briefs and generated reports.
        </p>
      </div>
    </main>
  );
}
