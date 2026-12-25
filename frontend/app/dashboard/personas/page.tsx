'use client';

import { useEffect, useState } from 'react';
import { Users, Plus, Download, Trash2, AlertCircle } from 'lucide-react';
import DashboardShell from '@/components/DashboardShell';
import { apiFetch, getAccessToken } from '@/lib/api';

interface PersonaItem {
  _id: string;
  name: string;
  age: number;
  city: string;
  state: string;
  tier: string;
  occupation: string;
  monthlyIncome: string;
  purchaseIntention: number;
  sentiment: string;
  reasoning: string;
}

const segments = [
  { key: 'all', label: 'All Segments' },
  { key: 'tier1', label: 'Tier 1' },
  { key: 'tier2', label: 'Tier 2' },
  { key: 'tier3', label: 'Tier 3' },
  { key: 'rural', label: 'Rural' },
];

export default function PersonasPage() {
  const [personas, setPersonas] = useState<PersonaItem[]>([]);
  const [segment, setSegment] = useState('all');
  const [query, setQuery] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState('');

  const [name, setName] = useState('');
  const [age, setAge] = useState('28');
  const [city, setCity] = useState('Mumbai');
  const [tier, setTier] = useState('tier1');
  const [occupation, setOccupation] = useState('');
  const [income, setIncome] = useState('₹75,000');

  const loadPersonas = async () => {
    const token = getAccessToken();
    if (!token) return;
    try {
      const data = await apiFetch<{ personas: PersonaItem[] }>('/api/personas');
      setPersonas(data.personas || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to fetch personas.');
    }
  };

  useEffect(() => {
    loadPersonas();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim()) {
      setError('Persona name is required.');
      return;
    }

    try {
      const data = await apiFetch<{ persona: PersonaItem }>('/api/personas', {
        method: 'POST',
        body: JSON.stringify({
          name: name.trim(),
          age: Number(age) || 28,
          city: city.trim() || 'Mumbai',
          tier,
          occupation: occupation.trim() || 'Working Professional',
          monthlyIncome: income.trim() || '₹75,000',
        }),
      });
      setPersonas((prev) => [data.persona, ...prev]);
      setName('');
      setOccupation('');
      setShowForm(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create persona.');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await apiFetch(`/api/personas/${id}`, { method: 'DELETE' });
      setPersonas((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete persona.');
    }
  };

  const handleExportCSV = () => {
    const rows = [
      ['Name', 'Age', 'City', 'Tier', 'Occupation', 'Monthly Income', 'Purchase Intention'],
      ...personas.map((p) => [p.name, String(p.age), p.city, p.tier, p.occupation, p.monthlyIncome, `${p.purchaseIntention}%`]),
    ];
    const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'consumer-personas.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const filtered = personas.filter((p) => {
    const matchTier = segment === 'all' || p.tier === segment;
    const matchQuery =
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.city.toLowerCase().includes(query.toLowerCase()) ||
      p.occupation.toLowerCase().includes(query.toLowerCase());
    return matchTier && matchQuery;
  });

  return (
    <DashboardShell
      breadcrumb="Consumer Personas"
      searchQuery={query}
      onSearchChange={setQuery}
      searchPlaceholder="Search personas by name, city, role..."
    >
      <div className="ui-page-header">
        <div>
          <h1>Consumer Personas</h1>
          <p>Explore and manage Indian consumer profiles across Tier-1, Tier-2, and Tier-3 markets.</p>
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <button type="button" onClick={handleExportCSV} className="ui-btn-secondary">
            <Download size={16} /> Export CSV
          </button>
          <button type="button" onClick={() => setShowForm(!showForm)} className="ui-btn-primary">
            <Plus size={16} /> Add persona
          </button>
        </div>
      </div>

      {error && (
        <div className="ui-alert error">
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      <div style={{ marginBottom: 22 }} className="ui-pill-tabs">
        {segments.map((s) => (
          <button
            key={s.key}
            type="button"
            onClick={() => setSegment(s.key)}
            className={`ui-pill-tab ${segment === s.key ? 'active' : ''}`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className="ui-card" style={{ marginBottom: 24 }}>
          <h2 className="ui-card-title">Create custom persona</h2>
          <p className="ui-card-subtitle">Add a consumer profile to your research repository.</p>

          <div className="ui-grid-3">
            <div className="ui-field">
              <label>Full name</label>
              <input className="ui-input" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Ananya Verma" required />
            </div>
            <div className="ui-field">
              <label>Age</label>
              <input className="ui-input" type="number" value={age} onChange={(e) => setAge(e.target.value)} />
            </div>
            <div className="ui-field">
              <label>City</label>
              <input className="ui-input" value={city} onChange={(e) => setCity(e.target.value)} placeholder="e.g. Pune" />
            </div>
            <div className="ui-field">
              <label>Market tier</label>
              <select className="ui-select" value={tier} onChange={(e) => setTier(e.target.value)}>
                <option value="tier1">Tier 1</option>
                <option value="tier2">Tier 2</option>
                <option value="tier3">Tier 3</option>
                <option value="rural">Rural</option>
              </select>
            </div>
            <div className="ui-field">
              <label>Occupation</label>
              <input className="ui-input" value={occupation} onChange={(e) => setOccupation(e.target.value)} placeholder="e.g. Product Designer" />
            </div>
            <div className="ui-field">
              <label>Monthly income</label>
              <input className="ui-input" value={income} onChange={(e) => setIncome(e.target.value)} placeholder="e.g. ₹85,000" />
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10 }}>
            <button type="submit" className="ui-btn-primary">Save persona</button>
            <button type="button" onClick={() => setShowForm(false)} className="ui-btn-secondary">Cancel</button>
          </div>
        </form>
      )}

      {filtered.length === 0 ? (
        <div className="ui-card" style={{ textAlign: 'center', padding: '56px 24px' }}>
          <div style={{ width: 52, height: 52, borderRadius: 14, background: '#f3f0ff', color: '#704de0', display: 'grid', placeItems: 'center', margin: '0 auto 14px' }}>
            <Users size={24} />
          </div>
          <h2 style={{ fontSize: 18, fontWeight: 700, color: '#1e293b', margin: '0 0 6px' }}>No personas yet</h2>
          <p style={{ fontSize: 14, color: '#64748b', margin: '0 0 20px' }}>
            Run a simulation or add a custom persona to build your consumer library.
          </p>
          <button type="button" onClick={() => setShowForm(true)} className="ui-btn-primary">
            <Plus size={16} /> Add first persona
          </button>
        </div>
      ) : (
        <div className="ui-grid-3">
          {filtered.map((p) => (
            <article key={p._id} className="ui-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 42, height: 42, borderRadius: 12, background: '#eee9ff', color: '#704de0', display: 'grid', placeItems: 'center', fontWeight: 800 }}>
                      {p.name.slice(0, 1).toUpperCase()}
                    </div>
                    <div>
                      <strong style={{ display: 'block', fontSize: 15, color: '#1e293b' }}>{p.name}</strong>
                      <span style={{ fontSize: 12.5, color: '#64748b' }}>
                        {p.tier.toUpperCase()} · {p.city} · {p.age} yrs
                      </span>
                    </div>
                  </div>
                  <button type="button" onClick={() => handleDelete(p._id)} className="ui-btn-danger" style={{ padding: 7 }} aria-label={`Delete ${p.name}`}>
                    <Trash2 size={14} />
                  </button>
                </div>

                <p style={{ fontSize: 13.5, color: '#475569', lineHeight: 1.5, margin: '0 0 12px' }}>
                  {p.reasoning}
                </p>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTop: '1px solid #eef0f6', fontSize: 12.5 }}>
                <span style={{ color: '#64748b' }}>{p.occupation} · {p.monthlyIncome}</span>
                <span className={`ui-badge ${p.sentiment === 'positive' ? 'green' : p.sentiment === 'negative' ? 'red' : 'amber'}`}>
                  {p.purchaseIntention}% intent
                </span>
              </div>
            </article>
          ))}
        </div>
      )}
    </DashboardShell>
  );
}
