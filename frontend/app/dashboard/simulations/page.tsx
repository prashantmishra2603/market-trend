'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  Plus,
  Trash2,
  Eye,
  Play,
  FlaskConical,
  Search,
  AlertCircle,
  Send,
  Sparkles,
} from 'lucide-react';
import DashboardShell from '@/components/DashboardShell';
import { apiFetch, getAccessToken } from '@/lib/api';

interface Simulation {
  _id: string;
  title: string;
  scenario: string;
  status: string;
  mode: string;
  personaCount: number;
  creditCost: number;
  result?: {
    adoptionScore?: number;
  };
  createdAt: string;
}

export default function SimulationsPage() {
  const router = useRouter();
  const [simulations, setSimulations] = useState<Simulation[]>([]);
  const [query, setQuery] = useState('');
  const [ideaInput, setIdeaInput] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const token = getAccessToken();
    if (!token) {
      setLoading(false);
      return;
    }

    setLoading(true);
    apiFetch<{ simulations: Simulation[] }>('/api/simulations')
      .then((data) => setSimulations(data.simulations || []))
      .catch((err) => setError(err instanceof Error ? err.message : 'Unable to load simulations.'))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id: string) => {
    try {
      await apiFetch(`/api/simulations/${id}`, { method: 'DELETE' });
      setSimulations((prev) => prev.filter((s) => s._id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete simulation.');
    }
  };

  const handleRun = async (id: string) => {
    try {
      const data = await apiFetch<{ simulation: Simulation }>(`/api/simulations/${id}/run`, {
        method: 'POST',
      });
      setSimulations((prev) => prev.map((s) => (s._id === id ? data.simulation : s)));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to run simulation.');
    }
  };

  const startIdeaChat = (idea: string) => {
    const trimmed = idea.trim();
    if (!trimmed) {
      router.push('/dashboard/simulations/new');
      return;
    }
    router.push(`/dashboard/simulations/new?idea=${encodeURIComponent(trimmed)}`);
  };

  const filtered = simulations.filter((s) => {
    const matchesSearch =
      s.title.toLowerCase().includes(query.toLowerCase()) ||
      s.scenario.toLowerCase().includes(query.toLowerCase());
    const matchesStatus = statusFilter === 'all' || s.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <DashboardShell
      breadcrumb="My Simulations"
      searchQuery={query}
      onSearchChange={setQuery}
      searchPlaceholder="Search simulations..."
    >
      {/* ChatGPT-style Prompt Hero */}
      <div className="cgpt-hero-box">
        <span className="ui-badge purple" style={{ marginBottom: 12 }}>
          <Sparkles size={13} /> MARKET TRENDS AI
        </span>
        <h1>What idea do you want to test today?</h1>
        <p>
          Start a step-by-step chat simulation and see how Indian consumers across Tier-1, Tier-2, and Tier-3 cities respond.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            startIdeaChat(ideaInput);
          }}
          className="cgpt-composer"
          style={{ position: 'static', maxWidth: 660, margin: '0 auto 14px' }}
        >
          <input
            type="text"
            value={ideaInput}
            onChange={(e) => setIdeaInput(e.target.value)}
            placeholder="e.g. Ayurvedic Sugar-Free Energy Drink at ₹45..."
          />
          <button type="submit" className="cgpt-send-btn" aria-label="Start simulation chat">
            <Send size={17} />
          </button>
        </form>

        <div className="cgpt-chips" style={{ justifyContent: 'center' }}>
          {[
            'Ayurvedic Sugar-Free Energy Drink',
            'Hindi AI Coding & Interview App',
            'Organic D2C Skincare Line',
          ].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => startIdeaChat(preset)}
              className="cgpt-chip"
            >
              {preset}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="ui-alert error">
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 14, marginBottom: 18 }}>
        <div className="ui-pill-tabs">
          {['all', 'completed', 'queued'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={`ui-pill-tab ${statusFilter === tab ? 'active' : ''}`}
            >
              {tab === 'all' ? 'All simulations' : tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        <Link href="/dashboard/simulations/new" className="ui-btn-primary">
          <Plus size={16} /> New Simulation Chat
        </Link>
      </div>

      {loading ? (
        <div className="ui-card" style={{ textAlign: 'center', padding: 48 }}>
          <p style={{ color: '#64748b', margin: 0 }}>Loading your simulations...</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="ui-card" style={{ textAlign: 'center', padding: '48px 24px' }}>
          <div style={{ width: 50, height: 50, borderRadius: 14, background: '#f3f0ff', color: '#704de0', display: 'grid', placeItems: 'center', margin: '0 auto 14px' }}>
            {simulations.length === 0 ? <FlaskConical size={23} /> : <Search size={23} />}
          </div>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: '#1e293b', margin: '0 0 6px' }}>
            {simulations.length === 0 ? 'No simulations yet' : 'No matching simulations'}
          </h2>
          <p style={{ fontSize: 14, color: '#64748b', margin: '0 0 20px' }}>
            {simulations.length === 0
              ? 'Type your product idea above or click a preset chip to launch your first simulation.'
              : 'Try adjusting your search query or status filter.'}
          </p>
          <Link href="/dashboard/simulations/new" className="ui-btn-primary">
            <Plus size={16} /> Start first simulation
          </Link>
        </div>
      ) : (
        <div className="ui-grid-3">
          {filtered.map((sim) => (
            <article key={sim._id} className="ui-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16 }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 12 }}>
                  <span className={`ui-badge ${sim.status === 'completed' ? 'green' : 'amber'}`}>
                    {sim.status}
                  </span>
                  <span style={{ fontSize: 12, color: '#64748b', fontWeight: 600 }}>
                    {sim.personaCount} personas
                  </span>
                </div>

                <h3 style={{ fontSize: 16, fontWeight: 700, color: '#1e293b', margin: '0 0 8px' }}>
                  {sim.title}
                </h3>
                <p style={{ fontSize: 13.5, color: '#64748b', lineHeight: 1.5, margin: 0 }}>
                  {sim.scenario.length > 110 ? `${sim.scenario.slice(0, 110)}...` : sim.scenario}
                </p>
              </div>

              <div>
                {sim.result?.adoptionScore !== undefined && (
                  <div style={{ padding: '10px 12px', borderRadius: 10, background: '#f8f9fd', marginBottom: 14, display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                    <span style={{ color: '#64748b' }}>Adoption score</span>
                    <strong style={{ color: '#704de0' }}>{sim.result.adoptionScore}%</strong>
                  </div>
                )}

                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Link href={`/dashboard/simulations/${sim._id}`} className="ui-btn-secondary" style={{ flex: 1 }}>
                    <Eye size={15} /> View report
                  </Link>
                  {sim.status !== 'completed' && (
                    <button type="button" onClick={() => handleRun(sim._id)} className="ui-btn-primary">
                      <Play size={15} /> Run
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleDelete(sim._id)}
                    className="ui-btn-danger"
                    aria-label={`Delete ${sim.title}`}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </DashboardShell>
  );
}
