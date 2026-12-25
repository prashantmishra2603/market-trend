'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Check, Sparkles, ArrowLeft } from 'lucide-react';
import { getAccessToken } from '@/lib/api';

export default function PricingPage() {
  const [annual, setAnnual] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    setLoggedIn(!!getAccessToken());
  }, []);

  const plans = [
    {
      name: 'Free Starter',
      price: '₹0',
      period: 'forever',
      credits: '5 credits included',
      description: 'Perfect for validating your first idea.',
      features: ['25 personas per run', '3 runs per day', 'Basic market analytics', 'CSV persona export'],
      popular: false,
      cta: loggedIn ? 'Go to dashboard' : 'Get started free',
      href: loggedIn ? '/dashboard' : '/signup',
    },
    {
      name: 'Pro Growth',
      price: annual ? '₹1,199' : '₹1,499',
      period: annual ? 'per month, billed annually' : 'per month',
      credits: '25 credits / month',
      description: 'For founders, D2C brands, and product teams.',
      features: ['50 personas per run', '10 runs per day', 'Tier-1, Tier-2 & Tier-3 insights', 'Priority support', 'Full analytics & exports'],
      popular: true,
      cta: loggedIn ? 'Continue in workspace' : 'Start Pro trial',
      href: loggedIn ? '/dashboard/simulations/new' : '/signup',
    },
    {
      name: 'Enterprise',
      price: '₹11,699',
      period: 'per year',
      credits: 'Unlimited research',
      description: 'For agencies and large consumer brands.',
      features: ['100 personas per run', '450 runs per month', 'Custom persona segments', '24/7 priority support', 'Dedicated account manager'],
      popular: false,
      cta: loggedIn ? 'Contact from Help' : 'Get started',
      href: loggedIn ? '/dashboard/help' : '/signup',
    },
  ];

  return (
    <main style={{ minHeight: '100vh', background: '#f7f8fc', color: '#1e293b', padding: '48px 20px' }}>
      <div style={{ maxWidth: 1120, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 40 }}>
          <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, textDecoration: 'none', color: '#1e293b', fontWeight: 800, fontSize: 18 }}>
            <span style={{ width: 34, height: 34, borderRadius: 10, background: '#704de0', color: '#fff', display: 'grid', placeItems: 'center' }}>
              <Sparkles size={18} />
            </span>
            Market Trends AI
          </Link>

          <Link href={loggedIn ? '/dashboard' : '/login'} className="ui-btn-secondary">
            <ArrowLeft size={16} /> {loggedIn ? 'Back to workspace' : 'Sign in'}
          </Link>
        </div>

        <div style={{ textAlign: 'center', marginBottom: 44 }}>
          <span className="ui-badge purple" style={{ marginBottom: 12 }}>TRANSPARENT PRICING</span>
          <h1 style={{ fontSize: 38, fontWeight: 800, color: '#1e293b', margin: '0 0 12px', letterSpacing: '-0.02em' }}>
            Plans built for Indian market research
          </h1>
          <p style={{ fontSize: 16, color: '#64748b', maxWidth: 560, margin: '0 auto 24px' }}>
            Start free with 5 consumer simulation credits and scale as your product grows.
          </p>

          <div style={{ display: 'inline-flex', padding: 4, borderRadius: 999, background: '#ffffff', border: '1px solid #e2e6f2' }}>
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`ui-pill-tab ${!annual ? 'active' : ''}`}
              style={{ border: 'none' }}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`ui-pill-tab ${annual ? 'active' : ''}`}
              style={{ border: 'none' }}
            >
              Annual (Save 20%)
            </button>
          </div>
        </div>

        <div className="ui-grid-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className="ui-card"
              style={{
                borderColor: plan.popular ? '#704de0' : '#e6e9f4',
                boxShadow: plan.popular ? '0 16px 36px rgba(112, 77, 224, 0.12)' : undefined,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                  <h2 style={{ fontSize: 19, fontWeight: 700, margin: 0 }}>{plan.name}</h2>
                  {plan.popular && <span className="ui-badge purple">Most Popular</span>}
                </div>

                <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, margin: '14px 0 4px' }}>
                  <span style={{ fontSize: 34, fontWeight: 800, color: '#1e293b' }}>{plan.price}</span>
                  <span style={{ fontSize: 13, color: '#64748b' }}>{plan.period}</span>
                </div>
                <p style={{ fontSize: 13, fontWeight: 600, color: '#704de0', margin: '0 0 12px' }}>{plan.credits}</p>
                <p style={{ fontSize: 14, color: '#64748b', margin: '0 0 22px' }}>{plan.description}</p>

                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {plan.features.map((f) => (
                    <li key={f} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13.5, color: '#334155' }}>
                      <Check size={16} color="#704de0" /> {f}
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={plan.href}
                className={plan.popular ? 'ui-btn-primary' : 'ui-btn-secondary'}
                style={{ width: '100%' }}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
