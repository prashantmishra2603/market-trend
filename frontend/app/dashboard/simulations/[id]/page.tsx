'use client';

import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Play,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Users,
  Download,
} from 'lucide-react';
import DashboardShell from '@/components/DashboardShell';
import { apiFetch } from '@/lib/api';

interface PersonaDoc {
  _id: string;
  name: string;
  age: number;
  city: string;
  tier: string;
  occupation: string;
  monthlyIncome: string;
  decision: string;
  purchaseIntention: number;
  sentiment: string;
  reasoning: string;
}

interface SimulationDetail {
  _id: string;
  title: string;
  scenario: string;
  status: string;
  mode: string;
  creditCost: number;
  personaCount: number;
  result?: {
    adoptionScore: number;
    strongBuy: number;
    likelyBuy: number;
    hesitant: number;
    unlikelyBuy: number;
    reject: number;
    positiveSentiment: number;
    neutralSentiment: number;
    negativeSentiment: number;
    topObjections: string[];
    recommendations: string[];
    personas: PersonaDoc[];
  };
}

export default function SimulationDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = String(params?.id || '');

  const [simulation, setSimulation] = useState<SimulationDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [running, setRunning] = useState(false);
  const [error, setError] = useState('');

  const loadDetail = async () => {
    try {
      setLoading(true);
      const data = await apiFetch<{ simulation: SimulationDetail }>(`/api/simulations/${id}`);
      setSimulation(data.simulation);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load simulation.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) loadDetail();
  }, [id]);

  const handleRun = async () => {
    try {
      setError('');
      setRunning(true);
      const data = await apiFetch<{ simulation: SimulationDetail }>(`/api/simulations/${id}/run`, {
        method: 'POST',
      });
      setSimulation(data.simulation);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to run simulation.');
    } finally {
      setRunning(false);
    }
  };

  const handleDelete = async () => {
    try {
      await apiFetch(`/api/simulations/${id}`, { method: 'DELETE' });
      router.push('/dashboard/simulations');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete simulation.');
    }
  };

  const handleExportCSV = () => {
    const personas = simulation?.result?.personas || [];
    const header = ['Name', 'Age', 'City', 'Tier', 'Occupation', 'Income', 'Intention %', 'Sentiment', 'Reasoning'];
    const rows = personas.map((p) => [
      p.name,
      String(p.age),
      p.city,
      p.tier,
      p.occupation,
      p.monthlyIncome,
      String(p.purchaseIntention),
      p.sentiment,
      p.reasoning,
    ]);
    const csv = [header, ...rows]
      .map((r) => r.map((v) => `"${String(v || '').replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${simulation?.title || 'simulation'}-results.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <DashboardShell breadcrumb={simulation?.title || 'Simulation Details'}>
      <div className="ui-page-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Link href="/dashboard/simulations" className="ui-btn-secondary" style={{ padding: '9px 12px' }}>
            <ArrowLeft size={17} />
          </Link>
          <div>
            <h1>{simulation?.title || 'Simulation Details'}</h1>
            <p>{simulation?.scenario || 'Review AI consumer feedback and purchase intent metrics.'}</p>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          {simulation?.result && (
            <button type="button" onClick={handleExportCSV} className="ui-btn-secondary">
              <Download size={16} /> Export CSV
            </button>
          )}
          {simulation && simulation.status !== 'completed' && (
            <button type="button" disabled={running} onClick={handleRun} className="ui-btn-primary">
              <Play size={16} /> {running ? 'Running...' : 'Run simulation'}
            </button>
          )}
          <button type="button" onClick={handleDelete} className="ui-btn-danger">
            <Trash2 size={16} /> Delete
          </button>
        </div>
      </div>

      {error && <div className="ui-alert error">{error}</div>}

      {loading ? (
        <div className="ui-card" style={{ textAlign: 'center', padding: 48 }}>
          <p style={{ color: '#64748b', margin: 0 }}>Loading simulation results...</p>
        </div>
      ) : simulation?.result ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div className="ui-grid-4">
            <div className="ui-card">
              <span style={{ fontSize: 13, color: '#64748b' }}>Adoption Score</span>
              <strong style={{ display: 'block', fontSize: 28, color: '#704de0', marginTop: 6 }}>
                {simulation.result.adoptionScore}%
              </strong>
            </div>
            <div className="ui-card">
              <span style={{ fontSize: 13, color: '#64748b' }}>Likely / Strong Buyers</span>
              <strong style={{ display: 'block', fontSize: 28, color: '#059669', marginTop: 6 }}>
                {(simulation.result.strongBuy || 0) + (simulation.result.likelyBuy || 0)}
              </strong>
            </div>
            <div className="ui-card">
              <span style={{ fontSize: 13, color: '#64748b' }}>Positive Sentiment</span>
              <strong style={{ display: 'block', fontSize: 28, color: '#1e293b', marginTop: 6 }}>
                {simulation.result.positiveSentiment || 0}
              </strong>
            </div>
            <div className="ui-card">
              <span style={{ fontSize: 13, color: '#64748b' }}>Personas Tested</span>
              <strong style={{ display: 'block', fontSize: 28, color: '#1e293b', marginTop: 6 }}>
                {simulation.result.personas?.length || simulation.personaCount}
              </strong>
            </div>
          </div>

          <div className="ui-grid-2">
            <div className="ui-card">
              <h2 className="ui-card-title">
                <AlertTriangle size={18} color="#d97706" /> Top Consumer Objections
              </h2>
              <ul style={{ margin: '12px 0 0', paddingLeft: 18, color: '#334155', fontSize: 14, lineHeight: 1.7 }}>
                {simulation.result.topObjections?.map((obj, idx) => (
                  <li key={idx}>{obj}</li>
                ))}
              </ul>
            </div>

            <div className="ui-card">
              <h2 className="ui-card-title">
                <Lightbulb size={18} color="#704de0" /> Strategic Recommendations
              </h2>
              <ul style={{ margin: '12px 0 0', paddingLeft: 18, color: '#334155', fontSize: 14, lineHeight: 1.7 }}>
                {simulation.result.recommendations?.map((rec, idx) => (
                  <li key={idx}>{rec}</li>
                ))}
              </ul>
            </div>
          </div>

          {simulation.result.personas?.length > 0 && (
            <div className="ui-card">
              <h2 className="ui-card-title">
                <Users size={18} color="#704de0" /> Simulated Consumer Reactions
              </h2>
              <p className="ui-card-subtitle">Individual Indian consumer persona feedback generated for this simulation.</p>

              <div className="ui-grid-2">
                {simulation.result.personas.map((p) => (
                  <div key={p._id} style={{ padding: 16, borderRadius: 12, border: '1px solid #eceef6', background: '#fafbfe' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                      <div>
                        <strong style={{ fontSize: 14.5, color: '#1e293b' }}>{p.name}</strong>
                        <span style={{ display: 'block', fontSize: 12.5, color: '#64748b' }}>
                          {p.age} yrs · {p.city} ({p.tier.toUpperCase()}) · {p.occupation} · {p.monthlyIncome}
                        </span>
                      </div>
                      <span className={`ui-badge ${p.sentiment === 'positive' ? 'green' : p.sentiment === 'negative' ? 'red' : 'amber'}`}>
                        {p.purchaseIntention}% intent
                      </span>
                    </div>
                    <p style={{ fontSize: 13.5, color: '#475569', lineHeight: 1.5, margin: 0 }}>
                      {p.reasoning}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="ui-card" style={{ textAlign: 'center', padding: 48 }}>
          <CheckCircle2 size={32} color="#704de0" style={{ margin: '0 auto 12px' }} />
          <h2 style={{ fontSize: 18, fontWeight: 700, margin: '0 0 6px' }}>Draft simulation ready</h2>
          <p style={{ fontSize: 14, color: '#64748b', margin: '0 0 20px' }}>
            Click &ldquo;Run simulation&rdquo; to deduct {simulation?.creditCost || 1} credit(s) and generate Indian consumer insights.
          </p>
          <button type="button" disabled={running} onClick={handleRun} className="ui-btn-primary">
            <Play size={16} /> {running ? 'Running...' : 'Run simulation now'}
          </button>
        </div>
      )}
    </DashboardShell>
  );
}
