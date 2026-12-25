'use client';

import { useEffect, useState } from 'react';
import { BarChart3, Download, TrendingUp } from 'lucide-react';
import DashboardShell from '@/components/DashboardShell';
import { apiFetch, getAccessToken } from '@/lib/api';

interface SegmentRow {
  tier: string;
  count: number;
  avgIntent: number;
  positivePct: number;
}

interface AnalyticsData {
  totalSimulations: number;
  completedSimulations: number;
  totalPersonas: number;
  avgAdoptionScore: number;
  segmentBreakdown: SegmentRow[];
}

export default function AnalyticsPage() {
  const [range, setRange] = useState('30 days');
  const [data, setData] = useState<AnalyticsData>({
    totalSimulations: 0,
    completedSimulations: 0,
    totalPersonas: 0,
    avgAdoptionScore: 0,
    segmentBreakdown: [],
  });

  useEffect(() => {
    const token = getAccessToken();
    if (!token) return;
    apiFetch<AnalyticsData>('/api/analytics')
      .then((res) => setData(res))
      .catch(() => {});
  }, []);

  const handleExport = () => {
    const rows = [
      ['Segment', 'Personas Tested', 'Avg Purchase Intent', 'Positive Sentiment %'],
      ...data.segmentBreakdown.map((s) => [s.tier.toUpperCase(), String(s.count), `${s.avgIntent}%`, `${s.positivePct}%`]),
    ];
    const csv = rows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'market-trends-analytics.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const chartBars = data.segmentBreakdown.length
    ? data.segmentBreakdown.map((s) => ({ label: s.tier.toUpperCase(), value: s.avgIntent || 12 }))
    : [
        { label: 'TIER1', value: 78 },
        { label: 'TIER2', value: 64 },
        { label: 'TIER3', value: 46 },
        { label: 'RURAL', value: 32 },
      ];

  return (
    <DashboardShell breadcrumb="Analytics">
      <div className="ui-page-header">
        <div>
          <h1>Market Analytics</h1>
          <p>Aggregated consumer adoption scores, sentiment, and regional segment performance.</p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <div className="ui-pill-tabs">
            {['7 days', '30 days', '90 days'].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRange(r)}
                className={`ui-pill-tab ${range === r ? 'active' : ''}`}
              >
                {r}
              </button>
            ))}
          </div>
          <button type="button" onClick={handleExport} className="ui-btn-secondary">
            <Download size={16} /> Export CSV
          </button>
        </div>
      </div>

      <div className="ui-grid-4" style={{ marginBottom: 22 }}>
        <div className="ui-card">
          <span style={{ fontSize: 13, color: '#64748b' }}>Total Simulations</span>
          <strong style={{ display: 'block', fontSize: 28, color: '#1e293b', marginTop: 6 }}>{data.totalSimulations}</strong>
        </div>
        <div className="ui-card">
          <span style={{ fontSize: 13, color: '#64748b' }}>Avg Adoption Score</span>
          <strong style={{ display: 'block', fontSize: 28, color: '#704de0', marginTop: 6 }}>
            {data.avgAdoptionScore ? `${data.avgAdoptionScore}%` : '—'}
          </strong>
        </div>
        <div className="ui-card">
          <span style={{ fontSize: 13, color: '#64748b' }}>Personas Tested</span>
          <strong style={{ display: 'block', fontSize: 28, color: '#1e293b', marginTop: 6 }}>{data.totalPersonas}</strong>
        </div>
        <div className="ui-card">
          <span style={{ fontSize: 13, color: '#64748b' }}>Reports Generated</span>
          <strong style={{ display: 'block', fontSize: 28, color: '#059669', marginTop: 6 }}>{data.completedSimulations}</strong>
        </div>
      </div>

      <div className="ui-grid-2">
        <div className="ui-card">
          <h2 className="ui-card-title">
            <BarChart3 size={18} color="#704de0" /> Purchase Intent by Segment ({range})
          </h2>
          <p className="ui-card-subtitle">Average purchase intention across Indian consumer tiers.</p>

          <div className="ui-bar-chart">
            {chartBars.map((bar) => (
              <div key={bar.label} className="ui-bar-col">
                <span style={{ fontSize: 12, fontWeight: 700, color: '#704de0' }}>{bar.value}%</span>
                <div className="ui-bar-fill" style={{ height: `${Math.max(bar.value, 10)}%` }} />
                <span className="ui-bar-label">{bar.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="ui-card">
          <h2 className="ui-card-title">
            <TrendingUp size={18} color="#704de0" /> Market Segment Comparison
          </h2>
          <p className="ui-card-subtitle">Breakdown of tested personas and positive sentiment rate.</p>

          <div className="ui-table-wrap">
            <table className="ui-table">
              <thead>
                <tr>
                  <th>Segment</th>
                  <th>Personas</th>
                  <th>Avg Intent</th>
                  <th>Positive</th>
                </tr>
              </thead>
              <tbody>
                {data.segmentBreakdown.length > 0 ? (
                  data.segmentBreakdown.map((row) => (
                    <tr key={row.tier}>
                      <td style={{ fontWeight: 600 }}>{row.tier.toUpperCase()}</td>
                      <td>{row.count}</td>
                      <td>{row.avgIntent}%</td>
                      <td>
                        <span className="ui-badge green">{row.positivePct}%</span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} style={{ textAlign: 'center', color: '#64748b', padding: 24 }}>
                      Run a simulation to populate regional comparison metrics.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
