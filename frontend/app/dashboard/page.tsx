'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import {
  Sparkles,
  FlaskConical,
  Users,
  BarChart3,
  Plus,
  ArrowUpRight,
  Search,
  MapPin,
  BrainCircuit,
  Target,
  Zap,
  Lightbulb,
  Activity,
} from 'lucide-react';
import DashboardShell from '@/components/DashboardShell';
import { apiFetch, getAccessToken } from '@/lib/api';

interface SimulationItem {
  _id: string;
  title: string;
  scenario: string;
  status: string;
  mode: string;
  personaCount: number;
  result?: {
    adoptionScore?: number;
  };
  createdAt?: string;
}

const segmentData = [
  {
    name: 'Urban Tier-1',
    description: 'Metro consumers, high income',
    icon: '🏙️',
    tier: 'tier1',
  },
  {
    name: 'Tier-2 Cities',
    description: 'Growing middle class',
    icon: '🌆',
    tier: 'tier2',
  },
  {
    name: 'Tier-3 & Rural',
    description: 'Emerging value-conscious markets',
    icon: '🌾',
    tier: 'tier3',
  },
];

export default function DashboardPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [userCredits, setUserCredits] = useState<string | number>('--');
  const [simulations, setSimulations] = useState<SimulationItem[]>([]);
  const [totalPersonas, setTotalPersonas] = useState<string | number>('--');
  const [reportsCount, setReportsCount] = useState<number>(0);

  useEffect(() => {
    const token = getAccessToken();
    if (!token) return;

    Promise.allSettled([
      apiFetch<{ totalCredits?: number; planCredits?: number }>('/api/wallet'),
      apiFetch<{ simulations: SimulationItem[] }>('/api/simulations'),
      apiFetch<{ totalPersonas?: number; completedSimulations?: number }>('/api/analytics'),
    ]).then(([walletRes, simsRes, analyticsRes]) => {
      if (walletRes.status === 'fulfilled') {
        const w = walletRes.value;
        setUserCredits(w.totalCredits ?? w.planCredits ?? 0);
      }
      if (simsRes.status === 'fulfilled') {
        setSimulations(simsRes.value.simulations || []);
      }
      if (analyticsRes.status === 'fulfilled') {
        const a = analyticsRes.value;
        if (typeof a.totalPersonas === 'number') setTotalPersonas(a.totalPersonas);
        if (typeof a.completedSimulations === 'number') setReportsCount(a.completedSimulations);
      }
    });
  }, []);

  const filteredSimulations = simulations.filter((item) =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.scenario.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <DashboardShell
      breadcrumb="Overview"
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      searchPlaceholder="Search simulations..."
    >
      {/* WELCOME */}
      <div className="dashboard-welcome">
        <div>
          <span className="dashboard-eyebrow">
            <Sparkles size={14} />
            YOUR MARKET INTELLIGENCE HUB
          </span>
          <h1>Welcome to your workspace</h1>
          <p>
            Turn your business ideas into smarter market decisions.
            Start a new simulation or explore your workspace.
          </p>
        </div>

        <Link
          href="/dashboard/simulations/new"
          className="dashboard-primary-button"
        >
          <Plus size={18} />
          New simulation
        </Link>
      </div>

      {/* HERO BANNER */}
      <div className="dashboard-hero-banner">
        <div className="dashboard-hero-decoration" />
        <div className="dashboard-hero-content">
          <span>
            <BrainCircuit size={15} />
            AI-POWERED MARKET RESEARCH
          </span>

          <h2>
            Know what your customers
            <br />
            <strong>really think.</strong>
          </h2>

          <p>
            Simulate diverse Indian consumer personas, understand
            their preferences and explore your product&apos;s potential.
          </p>

          <Link href="/dashboard/simulations/new">
            Start your first simulation <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="dashboard-hero-art">
          <div className="dashboard-orbit dashboard-orbit-one" />
          <div className="dashboard-orbit dashboard-orbit-two" />
          <div className="dashboard-orbit-core">
            <BrainCircuit size={48} />
          </div>
          <span className="dashboard-orbit-icon orbit-icon-one">
            <Users size={21} />
          </span>
          <span className="dashboard-orbit-icon orbit-icon-two">
            <Target size={21} />
          </span>
          <span className="dashboard-orbit-icon orbit-icon-three">
            <BarChart3 size={21} />
          </span>
        </div>
      </div>

      {/* STATS */}
      <div className="dashboard-section-heading">
        <div>
          <h2>Workspace overview</h2>
          <p>Your activity at a glance.</p>
        </div>
      </div>

      <div className="dashboard-stats-grid">
        <article className="dashboard-stat-card">
          <div className="dashboard-stat-top">
            <span>Total simulations</span>
            <span className="dashboard-stat-icon purple">
              <FlaskConical size={19} />
            </span>
          </div>
          <strong>{simulations.length}</strong>
          <small>Start by creating your first simulation</small>
        </article>

        <article className="dashboard-stat-card">
          <div className="dashboard-stat-top">
            <span>Consumer personas</span>
            <span className="dashboard-stat-icon blue">
              <Users size={19} />
            </span>
          </div>
          <strong>{totalPersonas}</strong>
          <small>Explore different customer segments</small>
        </article>

        <article className="dashboard-stat-card">
          <div className="dashboard-stat-top">
            <span>Reports generated</span>
            <span className="dashboard-stat-icon green">
              <BarChart3 size={19} />
            </span>
          </div>
          <strong>{reportsCount}</strong>
          <small>Your generated insights will appear here</small>
        </article>

        <article className="dashboard-stat-card">
          <div className="dashboard-stat-top">
            <span>Available credits</span>
            <span className="dashboard-stat-icon orange">
              <Zap size={19} />
            </span>
          </div>
          <strong>{userCredits}</strong>
          <small>
            <Link href="/pricing" style={{ color: '#704de0', textDecoration: 'none', fontWeight: 600 }}>
              Manage credits &amp; plans →
            </Link>
          </small>
        </article>
      </div>

      {/* LOWER GRID */}
      <div className="dashboard-lower-grid">
        {/* SIMULATIONS */}
        <section className="dashboard-panel">
          <div className="dashboard-panel-heading">
            <div>
              <h2>Recent simulations</h2>
              <p>Your latest market research projects.</p>
            </div>
            <Link href="/dashboard/simulations">
              View all <ArrowUpRight size={15} />
            </Link>
          </div>

          {filteredSimulations.length > 0 ? (
            <div className="dashboard-simulation-list">
              {filteredSimulations.slice(0, 4).map((simulation) => (
                <Link
                  href={`/dashboard/simulations/${simulation._id}`}
                  className="dashboard-simulation-item"
                  key={simulation._id}
                  style={{ textDecoration: 'none' }}
                >
                  <span className="dashboard-simulation-icon purple">
                    📊
                  </span>

                  <div className="dashboard-simulation-info">
                    <strong>{simulation.title}</strong>
                    <span>
                      {simulation.personaCount} personas · {simulation.mode}
                      {simulation.result?.adoptionScore ? ` · ${simulation.result.adoptionScore}% fit` : ''}
                    </span>
                  </div>

                  <span className="dashboard-status">
                    {simulation.status}
                  </span>

                  <ArrowUpRight size={18} color="#704de0" />
                </Link>
              ))}
            </div>
          ) : (
            <div className="dashboard-empty-state">
              <span><Search size={23} /></span>
              <strong>No simulations found</strong>
              <p>Create your first simulation to get started.</p>
            </div>
          )}

          <div className="dashboard-create-prompt">
            <div>
              <strong>Ready to research a new idea?</strong>
              <p>Create a simulation and explore your market.</p>
            </div>
            <Link href="/dashboard/simulations/new">
              <Plus size={17} /> Create
            </Link>
          </div>
        </section>

        {/* MARKET SEGMENTS */}
        <section className="dashboard-panel">
          <div className="dashboard-panel-heading">
            <div>
              <h2>Indian market segments</h2>
              <p>Explore different consumer groups.</p>
            </div>
            <MapPin size={19} />
          </div>

          <div className="dashboard-segment-list">
            {segmentData.map((segment) => (
              <Link
                href={`/dashboard/simulations/new?tier=${segment.tier}`}
                className="dashboard-segment-item"
                key={segment.name}
                style={{ textDecoration: 'none' }}
              >
                <span className="dashboard-segment-emoji">
                  {segment.icon}
                </span>
                <div>
                  <strong>{segment.name}</strong>
                  <span>{segment.description}</span>
                </div>
                <ArrowUpRight size={17} />
              </Link>
            ))}
          </div>

          <div className="dashboard-market-note">
            <Lightbulb size={18} />
            <p>
              Compare consumer preferences across regions to understand
              potential market differences.
            </p>
          </div>
        </section>
      </div>

      {/* QUICK ACTIONS */}
      <section className="dashboard-quick-section">
        <div className="dashboard-section-heading">
          <div>
            <h2>Quick actions</h2>
            <p>Get started with your next research task.</p>
          </div>
        </div>

        <div className="dashboard-quick-grid">
          <Link href="/dashboard/simulations/new" className="dashboard-quick-card">
            <span className="dashboard-quick-icon purple">
              <BrainCircuit size={21} />
            </span>
            <div>
              <strong>Run a simulation</strong>
              <p>Test a product or business idea.</p>
            </div>
            <ArrowUpRight size={17} />
          </Link>

          <Link href="/dashboard/personas" className="dashboard-quick-card">
            <span className="dashboard-quick-icon blue">
              <Users size={21} />
            </span>
            <div>
              <strong>Explore personas</strong>
              <p>Understand your potential customers.</p>
            </div>
            <ArrowUpRight size={17} />
          </Link>

          <Link href="/dashboard/analytics" className="dashboard-quick-card">
            <span className="dashboard-quick-icon green">
              <Activity size={21} />
            </span>
            <div>
              <strong>View analytics</strong>
              <p>Review your market insights.</p>
            </div>
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </DashboardShell>
  );
}
