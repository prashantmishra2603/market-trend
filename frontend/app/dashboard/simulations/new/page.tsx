'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useRef, useState } from 'react';
import {
  Sparkles,
  Send,
  RotateCcw,
  ArrowRight,
  AlertCircle,
  Loader,
} from 'lucide-react';
import DashboardShell from '@/components/DashboardShell';
import { apiFetch } from '@/lib/api';

type ChatStep = 'title' | 'scenario' | 'tier' | 'depth' | 'running' | 'done';

interface ChatMessage {
  id: string;
  role: 'ai' | 'user';
  text: string;
  chips?: Array<{ label: string; value: string }>;
  resultCard?: {
    id: string;
    title: string;
    adoptionScore: number;
    buyers: number;
    totalPersonas: number;
    topObjection: string;
    recommendation: string;
  };
}

function ChatSimulationContent() {
  const searchParams = useSearchParams();
  const initialIdea = searchParams?.get('idea')?.trim() || '';
  const initialTier = searchParams?.get('tier') || '';

  const [step, setStep] = useState<ChatStep>(initialIdea ? 'scenario' : 'title');
  const [title, setTitle] = useState(initialIdea);
  const [scenario, setScenario] = useState('');
  const [tier, setTier] = useState(initialTier || 'tier1');
  const [input, setInput] = useState('');
  const [error, setError] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    if (initialIdea) {
      return [
        {
          id: 'ai-1',
          role: 'ai',
          text: 'Hi! I’m Market Trends. What product, service, or business idea would you like to test today?',
        },
        { id: 'u-1', role: 'user', text: initialIdea },
        {
          id: 'ai-2',
          role: 'ai',
          text: `Great choice — "${initialIdea}". Tell me your pricing, sales channel (e.g. Blinkit, Amazon, offline), and key value proposition.`,
          chips: [
            {
              label: '₹45/can on Blinkit & Zepto, zero sugar',
              value: 'Priced at ₹45 per unit, sold via Blinkit, Zepto, and modern retail for busy urban professionals.',
            },
            {
              label: '₹199/month subscription with UPI Autopay',
              value: 'Mobile-first subscription at ₹199/month with UPI Autopay and vernacular support.',
            },
          ],
        },
      ];
    }

    return [
      {
        id: 'ai-1',
        role: 'ai',
        text: 'Hi! I’m Market Trends. What product, service, or business idea would you like to test today?',
        chips: [
          { label: 'Ayurvedic Sugar-Free Energy Drink', value: 'Ayurvedic Sugar-Free Energy Drink' },
          { label: 'Hindi AI Coding & Interview App', value: 'Hindi AI Coding & Interview App' },
          { label: 'Organic D2C Skincare Line', value: 'Organic D2C Skincare Line' },
        ],
      },
    ];
  });

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, step]);

  const resetChat = () => {
    setError('');
    setTitle('');
    setScenario('');
    setTier('tier1');
    setStep('title');
    setInput('');
    setMessages([
      {
        id: `ai-${Date.now()}`,
        role: 'ai',
        text: 'Hi! I’m Market Trends. What product, service, or business idea would you like to test today?',
        chips: [
          { label: 'Ayurvedic Sugar-Free Energy Drink', value: 'Ayurvedic Sugar-Free Energy Drink' },
          { label: 'Hindi AI Coding & Interview App', value: 'Hindi AI Coding & Interview App' },
          { label: 'Organic D2C Skincare Line', value: 'Organic D2C Skincare Line' },
        ],
      },
    ]);
  };

  const runSimulation = async (
    finalTitle: string,
    finalScenario: string,
    finalTier: string,
    depthKey: string
  ) => {
    setError('');
    setStep('running');

    const config =
      depthKey === 'enterprise'
        ? { mode: 'enterprise', personaCount: 25, label: '25 Personas · Enterprise (3 credits)' }
        : depthKey === 'deep'
          ? { mode: 'deep', personaCount: 15, label: '15 Personas · Deep (2 credits)' }
          : { mode: 'standard', personaCount: 10, label: '10 Personas · Standard (1 credit)' };

    setMessages((prev) => [
      ...prev,
      { id: `u-depth-${Date.now()}`, role: 'user', text: config.label },
      {
        id: `ai-run-${Date.now()}`,
        role: 'ai',
        text: `Got it! Interviewing ${config.personaCount} Indian consumer personas in ${finalTier.toUpperCase()} and calculating market adoption...`,
      },
    ]);

    try {
      const data = await apiFetch<{
        simulation: {
          _id: string;
          title: string;
          personaCount: number;
          result?: {
            adoptionScore: number;
            strongBuy: number;
            likelyBuy: number;
            topObjections?: string[];
            recommendations?: string[];
          };
        };
      }>('/api/simulations', {
        method: 'POST',
        body: JSON.stringify({
          title: finalTitle,
          scenario: finalScenario,
          personaCount: config.personaCount,
          mode: config.mode,
          runImmediately: true,
          filters: {
            locations: [{ type: finalTier, value: finalTier.toUpperCase() }],
          },
        }),
      });

      const sim = data.simulation;
      const r = sim.result;
      setStep('done');
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-done-${Date.now()}`,
          role: 'ai',
          text: `Your market simulation for "${sim.title}" is complete! Here is your executive summary:`,
          resultCard: {
            id: sim._id,
            title: sim.title,
            adoptionScore: r?.adoptionScore ?? 0,
            buyers: (r?.strongBuy || 0) + (r?.likelyBuy || 0),
            totalPersonas: sim.personaCount,
            topObjection: r?.topObjections?.[0] || 'Price sensitivity on first purchase',
            recommendation: r?.recommendations?.[0] || 'Launch an entry-level trial pack',
          },
        },
      ]);
    } catch (err) {
      setStep('depth');
      setError(err instanceof Error ? err.message : 'Unable to run simulation.');
    }
  };

  const handleAnswer = (value: string) => {
    const clean = value.trim();
    if (!clean) return;
    setInput('');
    setError('');

    if (step === 'title') {
      setTitle(clean);
      setStep('scenario');
      setMessages((prev) => [
        ...prev,
        { id: `u-${Date.now()}`, role: 'user', text: clean },
        {
          id: `ai-${Date.now() + 1}`,
          role: 'ai',
          text: `Nice! Now tell me about "${clean}" — what is your pricing, target channel, and main benefit?`,
          chips: [
            {
              label: '₹45/unit on Blinkit & Zepto',
              value: 'Priced at ₹45 per unit, distributed via Blinkit, Zepto, and modern retail.',
            },
            {
              label: '₹199/month subscription with UPI',
              value: 'Priced at ₹199/month with UPI Autopay and vernacular onboarding.',
            },
          ],
        },
      ]);
      return;
    }

    if (step === 'scenario') {
      setScenario(clean);
      setStep('tier');
      setMessages((prev) => [
        ...prev,
        { id: `u-${Date.now()}`, role: 'user', text: clean },
        {
          id: `ai-${Date.now() + 1}`,
          role: 'ai',
          text: 'Which Indian consumer market segment should I test first?',
          chips: [
            { label: '🏙️ Urban Tier-1 (Metros)', value: 'tier1' },
            { label: '🌆 Tier-2 Cities', value: 'tier2' },
            { label: '🏘️ Tier-3 Towns', value: 'tier3' },
            { label: '🌾 Rural Markets', value: 'rural' },
          ],
        },
      ]);
      return;
    }

    if (step === 'tier') {
      const normalized = clean.toLowerCase().includes('2')
        ? 'tier2'
        : clean.toLowerCase().includes('3')
          ? 'tier3'
          : clean.toLowerCase().includes('rural')
            ? 'rural'
            : clean === 'tier2' || clean === 'tier3' || clean === 'rural'
              ? clean
              : 'tier1';
      setTier(normalized);
      setStep('depth');
      setMessages((prev) => [
        ...prev,
        { id: `u-${Date.now()}`, role: 'user', text: normalized.toUpperCase() },
        {
          id: `ai-${Date.now() + 1}`,
          role: 'ai',
          text: 'Almost ready! How many Indian consumer personas should I interview?',
          chips: [
            { label: '10 Personas · Standard (1 credit)', value: 'standard' },
            { label: '15 Personas · Deep (2 credits)', value: 'deep' },
            { label: '25 Personas · Enterprise (3 credits)', value: 'enterprise' },
          ],
        },
      ]);
      return;
    }

    if (step === 'depth') {
      const depthKey = clean.toLowerCase().includes('enterprise') || clean.includes('25')
        ? 'enterprise'
        : clean.toLowerCase().includes('deep') || clean.includes('15')
          ? 'deep'
          : 'standard';
      runSimulation(title, scenario, tier, depthKey);
    }
  };

  const handleChipClick = (chipValue: string) => {
    if (step === 'depth') {
      runSimulation(title, scenario, tier, chipValue);
    } else {
      handleAnswer(chipValue);
    }
  };

  return (
    <DashboardShell breadcrumb="New Simulation">
      <div className="cgpt-chat-shell">
        <div className="cgpt-chat-header">
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 800, color: '#1e293b', margin: 0 }}>
              Market Trends Assistant
            </h1>
            <p style={{ fontSize: 13.5, color: '#64748b', margin: '3px 0 0' }}>
              Answer 4 quick questions one by one to simulate Indian consumer reactions.
            </p>
          </div>
          <button type="button" onClick={resetChat} className="ui-btn-secondary">
            <RotateCcw size={15} /> Reset chat
          </button>
        </div>

        {error && (
          <div className="ui-alert error">
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        <div className="cgpt-messages">
          {messages.map((msg, idx) => {
            const isLatest = idx === messages.length - 1;
            return (
              <div key={msg.id} className={`cgpt-msg-row ${msg.role}`}>
                {msg.role === 'ai' && (
                  <div className="cgpt-avatar ai">
                    <Sparkles size={16} />
                  </div>
                )}

                <div className={msg.role === 'ai' ? 'cgpt-bubble-ai' : 'cgpt-bubble-user'}>
                  <div>{msg.text}</div>

                  {msg.chips && isLatest && step !== 'running' && step !== 'done' && (
                    <div className="cgpt-chips">
                      {msg.chips.map((chip) => (
                        <button
                          key={chip.label}
                          type="button"
                          onClick={() => handleChipClick(chip.value)}
                          className="cgpt-chip"
                        >
                          {chip.label}
                        </button>
                      ))}
                    </div>
                  )}

                  {msg.resultCard && (
                    <div style={{ marginTop: 14, padding: 16, borderRadius: 12, background: '#f8f9fd', border: '1px solid #e5e8f4' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                        <span style={{ fontSize: 13, color: '#64748b', fontWeight: 600 }}>Adoption Score</span>
                        <strong style={{ fontSize: 22, color: '#704de0' }}>{msg.resultCard.adoptionScore}%</strong>
                      </div>
                      <p style={{ fontSize: 13.5, color: '#334155', margin: '0 0 6px' }}>
                        <strong>Likely buyers:</strong> {msg.resultCard.buyers} / {msg.resultCard.totalPersonas} personas
                      </p>
                      <p style={{ fontSize: 13.5, color: '#334155', margin: '0 0 6px' }}>
                        <strong>Key objection:</strong> {msg.resultCard.topObjection}
                      </p>
                      <p style={{ fontSize: 13.5, color: '#334155', margin: '0 0 14px' }}>
                        <strong>Recommendation:</strong> {msg.resultCard.recommendation}
                      </p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                        <Link href={`/dashboard/simulations/${msg.resultCard.id}`} className="ui-btn-primary">
                          Open Full Report <ArrowRight size={15} />
                        </Link>
                        <button type="button" onClick={resetChat} className="ui-btn-secondary">
                          New Simulation
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {step === 'running' && (
            <div className="cgpt-msg-row ai">
              <div className="cgpt-avatar ai">
                <Loader size={16} className="auth-spin" />
              </div>
              <div className="cgpt-bubble-ai" style={{ color: '#64748b' }}>
                Analyzing consumer personas &amp; generating report...
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleAnswer(input);
          }}
          className="cgpt-composer"
        >
          <input
            type="text"
            disabled={step === 'running' || step === 'done'}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              step === 'title'
                ? 'Type your product or business idea...'
                : step === 'scenario'
                  ? 'Describe pricing, channel, and key benefit...'
                  : step === 'tier'
                    ? 'Choose a segment above or type Tier-1 / Tier-2 / Tier-3...'
                    : step === 'depth'
                      ? 'Choose persona count above or type 10 / 15 / 25...'
                      : step === 'done'
                        ? 'Simulation complete — click Reset chat to start another'
                        : 'Running simulation...'
            }
          />
          <button
            type="submit"
            className="cgpt-send-btn"
            disabled={!input.trim() || step === 'running' || step === 'done'}
            aria-label="Send message"
          >
            <Send size={17} />
          </button>
        </form>
      </div>
    </DashboardShell>
  );
}

export default function NewSimulationPage() {
  return (
    <Suspense fallback={<div style={{ padding: 40, textAlign: 'center' }}>Loading Market Trends Assistant...</div>}>
      <ChatSimulationContent />
    </Suspense>
  );
}
