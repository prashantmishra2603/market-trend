'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import { ArrowLeft, Play, Save, Sparkles, AlertCircle, Zap } from 'lucide-react';
import DashboardShell from '@/components/DashboardShell';
import { apiFetch, getAccessToken } from '@/lib/api';

function NewSimulationForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialTier = searchParams?.get('tier') || 'tier1';

  const [title, setTitle] = useState('');
  const [scenario, setScenario] = useState('');
  const [tier, setTier] = useState(initialTier);
  const [personaCount, setPersonaCount] = useState(10);
  const [mode, setMode] = useState<'standard' | 'deep' | 'enterprise'>('standard');
  const [credits, setCredits] = useState<number | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const token = getAccessToken();
    if (!token) {
      setIsLoggedIn(false);
      return;
    }
    apiFetch<{ totalCredits?: number; planCredits?: number }>('/api/wallet')
      .then((w) => setCredits(w.totalCredits ?? w.planCredits ?? 0))
      .catch(() => {});
  }, []);

  const creditCost = mode === 'enterprise' ? 3 : mode === 'deep' ? 2 : 1;

  const handleSubmit = async (runImmediately: boolean) => {
    setError('');
    if (!getAccessToken()) {
      setError('Please sign in to create or run a simulation.');
      return;
    }
    if (!title.trim() || !scenario.trim()) {
      setError('Please provide both a simulation title and a product scenario.');
      return;
    }

    try {
      setLoading(true);
      const data = await apiFetch<{ simulation: { _id: string } }>('/api/simulations', {
        method: 'POST',
        body: JSON.stringify({
          title: title.trim(),
          scenario: scenario.trim(),
          personaCount,
          mode,
          runImmediately,
          filters: {
            locations: [{ type: tier, value: tier.toUpperCase() }],
          },
        }),
      });

      if (data.simulation?._id) {
        router.push(`/dashboard/simulations/${data.simulation._id}`);
      } else {
        router.push('/dashboard/simulations');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create simulation.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardShell breadcrumb="New Simulation">
      <div className="ui-page-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Link href="/dashboard/simulations" className="ui-btn-secondary" style={{ padding: '9px 12px' }}>
            <ArrowLeft size={17} />
          </Link>
          <div>
            <h1>New Simulation</h1>
            <p>Describe your product idea and test how Indian consumers respond.</p>
          </div>
        </div>

        {credits !== null && (
          <div className="ui-badge purple" style={{ padding: '8px 14px', fontSize: 13 }}>
            <Zap size={15} /> {credits} credits available
          </div>
        )}
      </div>

      {!isLoggedIn && (
        <div className="ui-alert error" style={{ justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <AlertCircle size={18} />
            <span>Sign in to your workspace to run simulations and save results.</span>
          </div>
          <Link href="/login" className="ui-btn-primary" style={{ padding: '7px 14px', fontSize: 13 }}>
            Sign in
          </Link>
        </div>
      )}

      {error && (
        <div className="ui-alert error">
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      <div className="ui-grid-2">
        <div className="ui-card">
          <h2 className="ui-card-title">
            <Sparkles size={18} color="#704de0" /> Simulation parameters
          </h2>
          <p className="ui-card-subtitle">Configure your target market and sample size.</p>

          <div className="ui-field">
            <label htmlFor="sim-title">Simulation title</label>
            <input
              id="sim-title"
              className="ui-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Sugar-Free Ayurvedic Energy Drink"
            />
          </div>

          <div className="ui-field">
            <label htmlFor="sim-scenario">Product &amp; pricing scenario</label>
            <textarea
              id="sim-scenario"
              className="ui-textarea"
              rows={4}
              value={scenario}
              onChange={(e) => setScenario(e.target.value)}
              placeholder="Describe your product, price point (e.g. ₹45 per can), value proposition, and target channel..."
            />
          </div>

          <div className="ui-grid-2">
            <div className="ui-field">
              <label htmlFor="sim-tier">Target market segment</label>
              <select
                id="sim-tier"
                className="ui-select"
                value={tier}
                onChange={(e) => setTier(e.target.value)}
              >
                <option value="tier1">Urban Tier-1 (Metros)</option>
                <option value="tier2">Tier-2 Cities</option>
                <option value="tier3">Tier-3 Towns</option>
                <option value="rural">Rural Markets</option>
              </select>
            </div>

            <div className="ui-field">
              <label htmlFor="sim-mode">Simulation depth</label>
              <select
                id="sim-mode"
                className="ui-select"
                value={mode}
                onChange={(e) => setMode(e.target.value as 'standard' | 'deep' | 'enterprise')}
              >
                <option value="standard">Standard (1 credit)</option>
                <option value="deep">Deep Analysis (2 credits)</option>
                <option value="enterprise">Enterprise (3 credits)</option>
              </select>
            </div>
          </div>

          <div className="ui-field">
            <label htmlFor="sim-count">Consumer personas ({personaCount})</label>
            <input
              id="sim-count"
              type="range"
              min={5}
              max={25}
              step={5}
              value={personaCount}
              onChange={(e) => setPersonaCount(Number(e.target.value))}
              style={{ accentColor: '#704de0' }}
            />
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 8 }}>
            <button
              type="button"
              disabled={loading || !isLoggedIn}
              onClick={() => handleSubmit(false)}
              className="ui-btn-secondary"
            >
              <Save size={16} /> Save as draft
            </button>

            <button
              type="button"
              disabled={loading || !isLoggedIn}
              onClick={() => handleSubmit(true)}
              className="ui-btn-primary"
            >
              <Play size={16} /> {loading ? 'Running simulation...' : `Run simulation (${creditCost} credit${creditCost > 1 ? 's' : ''})`}
            </button>
          </div>
        </div>

        <div className="ui-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <h2 className="ui-card-title">Live preview</h2>
            <p className="ui-card-subtitle">Summary of what your AI consumer panel will evaluate.</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, padding: 16, borderRadius: 12, background: '#f8f9fd', border: '1px solid #eceff8' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5 }}>
                <span style={{ color: '#64748b' }}>Title</span>
                <strong style={{ color: '#1e293b' }}>{title || '—'}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5 }}>
                <span style={{ color: '#64748b' }}>Target Tier</span>
                <strong style={{ color: '#704de0' }}>{tier.toUpperCase()}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5 }}>
                <span style={{ color: '#64748b' }}>Sample Size</span>
                <strong style={{ color: '#1e293b' }}>{personaCount} Indian Personas</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13.5 }}>
                <span style={{ color: '#64748b' }}>Credit Cost</span>
                <strong style={{ color: '#1e293b' }}>{creditCost} credit(s)</strong>
              </div>
            </div>

            {scenario && (
              <div style={{ marginTop: 16, padding: 14, borderRadius: 12, background: '#fafaff', border: '1px solid #eee9ff' }}>
                <strong style={{ display: 'block', fontSize: 12, color: '#704de0', marginBottom: 6 }}>SCENARIO BRIEF</strong>
                <p style={{ fontSize: 13.5, color: '#334155', lineHeight: 1.55, margin: 0 }}>{scenario}</p>
              </div>
            )}
          </div>

          <div style={{ marginTop: 24, paddingTop: 16, borderTop: '1px solid #eef0f6', fontSize: 13, color: '#64748b' }}>
            Running a simulation deducts {creditCost} credit(s) from your wallet, records the transaction in your credit ledger, and generates persona-level feedback.
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}

export default function NewSimulationPage() {
  return (
    <Suspense fallback={<div style={{ padding: 40, textAlign: 'center' }}>Loading simulation builder...</div>}>
      <NewSimulationForm />
    </Suspense>
  );
}
