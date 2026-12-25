'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  HelpCircle,
  MessageSquare,
  FileText,
  Users,
  Activity,
  Mail,
  Send,
  CheckCircle,
  ChevronDown,
} from 'lucide-react';
import DashboardShell from '@/components/DashboardShell';

const faqs = [
  {
    q: 'How do AI consumer simulations work?',
    a: 'You describe your product, price point, and target segment. Our AI generates realistic Indian consumer personas across Tier-1, Tier-2, and Tier-3 cities and evaluates their purchase intent, objections, and feedback.',
  },
  {
    q: 'How many credits do I receive on the free workspace?',
    a: 'Every new account starts with 5 free credits. A standard simulation run consumes 1 credit.',
  },
  {
    q: 'Can I export persona and analytics reports?',
    a: 'Yes! You can export persona tables and segment analytics directly to CSV from the Consumer Personas and Analytics pages.',
  },
  {
    q: 'Is my product idea and research data private?',
    a: 'Yes. Your simulation briefs and generated consumer insights are scoped strictly to your authenticated workspace.',
  },
];

export default function HelpPage() {
  const [open, setOpen] = useState<number | null>(0);
  const [ticket, setTicket] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticket.trim()) return;
    setSubmitted(true);
    setTicket('');
  };

  return (
    <DashboardShell breadcrumb="Help & Support">
      <div className="ui-page-header">
        <div>
          <h1>Help &amp; Support</h1>
          <p>Find answers to common questions or reach out to our research support team.</p>
        </div>
      </div>

      <div className="ui-grid-3" style={{ marginBottom: 22 }}>
        <Link href="/dashboard/simulations/new" className="ui-card" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 14 }}>
          <span style={{ width: 42, height: 42, borderRadius: 12, background: '#eee9ff', color: '#704de0', display: 'grid', placeItems: 'center' }}>
            <FileText size={20} />
          </span>
          <div>
            <strong style={{ display: 'block', color: '#1e293b', fontSize: 15 }}>Quick Start Guide</strong>
            <span style={{ fontSize: 13, color: '#64748b' }}>Launch your first simulation</span>
          </div>
        </Link>

        <Link href="/dashboard/personas" className="ui-card" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 14 }}>
          <span style={{ width: 42, height: 42, borderRadius: 12, background: '#e0f2fe', color: '#0284c7', display: 'grid', placeItems: 'center' }}>
            <Users size={20} />
          </span>
          <div>
            <strong style={{ display: 'block', color: '#1e293b', fontSize: 15 }}>Persona Library</strong>
            <span style={{ fontSize: 13, color: '#64748b' }}>Explore Indian consumer tiers</span>
          </div>
        </Link>

        <div className="ui-card" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <span style={{ width: 42, height: 42, borderRadius: 12, background: '#ecfdf5', color: '#059669', display: 'grid', placeItems: 'center' }}>
            <Activity size={20} />
          </span>
          <div>
            <strong style={{ display: 'block', color: '#1e293b', fontSize: 15 }}>System Status</strong>
            <span style={{ fontSize: 13, color: '#059669', fontWeight: 600 }}>All services operational</span>
          </div>
        </div>
      </div>

      <div className="ui-grid-2">
        <div className="ui-card">
          <h2 className="ui-card-title">
            <HelpCircle size={18} color="#704de0" /> Frequently Asked Questions
          </h2>
          <p className="ui-card-subtitle">Quick answers about credits, simulations, and exports.</p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {faqs.map((f, i) => (
              <div key={i} style={{ border: '1px solid #e9ecf5', borderRadius: 12, overflow: 'hidden', background: '#fafbfe' }}>
                <button
                  type="button"
                  onClick={() => setOpen(open === i ? null : i)}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '13px 16px',
                    background: 'transparent',
                    border: 'none',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontSize: 14,
                    fontWeight: 600,
                    color: '#1e293b',
                    cursor: 'pointer',
                  }}
                >
                  {f.q}
                  <ChevronDown size={16} style={{ transform: open === i ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
                </button>
                {open === i && (
                  <div style={{ padding: '0 16px 14px', fontSize: 13.5, color: '#475569', lineHeight: 1.6 }}>
                    {f.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="ui-card">
          <h2 className="ui-card-title">
            <MessageSquare size={18} color="#704de0" /> Contact Support
          </h2>
          <p className="ui-card-subtitle">Send us a message and we&apos;ll get back within 24 hours.</p>

          {submitted && (
            <div className="ui-alert success">
              <CheckCircle size={18} />
              <span>Support ticket submitted! Our team will reply via email.</span>
            </div>
          )}

          <div className="ui-field">
            <label htmlFor="support-msg">How can we help?</label>
            <textarea
              id="support-msg"
              className="ui-textarea"
              rows={5}
              value={ticket}
              onChange={(e) => setTicket(e.target.value)}
              placeholder="Describe your question or issue..."
              required
            />
          </div>

          <button type="submit" className="ui-btn-primary">
            <Send size={16} /> Submit request
          </button>

          <div style={{ marginTop: 20, paddingTop: 14, borderTop: '1px solid #eef0f6', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13.5, color: '#64748b' }}>
            <Mail size={15} color="#704de0" /> support@markettrends.ai
          </div>
        </form>
      </div>
    </DashboardShell>
  );
}
