
'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { getAccessToken } from '@/lib/api';
import {
  ArrowRight,
  Sparkles,
  Menu,
  X,
  TrendingUp,
  Users,
  BrainCircuit,
  Target,
  BarChart3,
  ShieldCheck,
  CheckCircle2,
  ChevronRight,
  Lightbulb,
  IndianRupee,
  MessageSquareText,
  ChartNoAxesCombined,
  Zap,
  Globe2,
} from 'lucide-react';

const features = [
  {
    icon: Users,
    title: 'AI Consumer Personas',
    description:
      'Explore realistic customer profiles across Indian cities, income groups, age groups and occupations.',
    number: '01',
  },
  {
    icon: BrainCircuit,
    title: 'Consumer Behaviour Simulation',
    description:
      'Understand how different customer segments might respond to your product, brand and marketing.',
    number: '02',
  },
  {
    icon: IndianRupee,
    title: 'Pricing Validation',
    description:
      'Explore price sensitivity, willingness to pay and potential customer objections before launch.',
    number: '03',
  },
  {
    icon: BarChart3,
    title: 'Market Insights',
    description:
      'Turn simulation results into actionable insights, purchase intent indicators and recommendations.',
    number: '04',
  },
];

const steps = [
  {
    number: '01',
    title: 'Describe your idea',
    description:
      'Enter your product, service, pricing and target audience.',
    icon: Lightbulb,
  },
  {
    number: '02',
    title: 'Run AI simulation',
    description:
      'Let AI simulate reactions from diverse Indian consumer personas.',
    icon: BrainCircuit,
  },
  {
    number: '03',
    title: 'Discover insights',
    description:
      'Review customer feedback, objections and purchase predictions.',
    icon: ChartNoAxesCombined,
  },
];

const audiences = [
  {
    title: 'Startups & Founders',
    description: 'Validate product ideas before spending on development.',
    icon: Lightbulb,
  },
  {
    title: 'Marketing Teams',
    description: 'Explore customer reactions to campaigns and messaging.',
    icon: Target,
  },
  {
    title: 'Product Managers',
    description: 'Understand pricing, positioning and product feedback.',
    icon: TrendingUp,
  },
];

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    setLoggedIn(!!getAccessToken());
  }, []);

  return (
    <main className="home-page">

      {/* NAVBAR */}
      <header className="home-navbar">
        <div className="home-nav-inner">
          <Link href="/" className="home-logo">
            <span className="home-logo-icon">
              <Sparkles size={22} />
            </span>
            <span>Market Trents</span>
          </Link>

          <nav className={`home-nav-links ${menuOpen ? 'open' : ''}`}>
            <a href="#features" onClick={() => setMenuOpen(false)}>
              Features
            </a>
            <a href="#how-it-works" onClick={() => setMenuOpen(false)}>
              How it works
            </a>
            <a href="#solutions" onClick={() => setMenuOpen(false)}>
              Solutions
            </a>
            <Link href="/pricing" onClick={() => setMenuOpen(false)}>
              Pricing
            </Link>
          </nav>

          <div className="home-nav-actions">
            {loggedIn ? (
              <Link href="/dashboard/simulations" className="home-nav-cta">
                My Simulations <ArrowRight size={16} />
              </Link>
            ) : (
              <>
                <Link href="/login" className="home-login-link">
                  Sign in
                </Link>
                <Link href="/signup" className="home-nav-cta">
                  Get started <ArrowRight size={16} />
                </Link>
              </>
            )}
          </div>

          <button
            className="home-menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </header>

      {/* HERO */}
      <section className="home-hero">
        <div className="home-hero-grid" />

        <div className="home-container home-hero-layout">
          <div className="home-hero-content">
            <div className="home-announcement">
              <span className="home-live-dot" />
              AI-POWERED INDIAN MARKET RESEARCH
              <ChevronRight size={14} />
            </div>

            <h1>
              Know Your Customers
              <span> Before You Launch.</span>
            </h1>

            <p className="home-hero-description">
              Test product ideas, explore customer preferences and
              understand Indian consumer behaviour with AI-powered
              market simulations.
            </p>

            <div className="home-hero-actions">
              <Link href={loggedIn ? '/dashboard/simulations' : '/signup'} className="home-primary-btn">
                {loggedIn ? 'Open My Simulations' : 'Start exploring'} <ArrowRight size={18} />
              </Link>

              <a href="#how-it-works" className="home-secondary-btn">
                See how it works
              </a>
            </div>

            <div className="home-trust-row">
              <div className="home-trust-icon">
                <ShieldCheck size={17} />
              </div>
              <span>Designed for smarter market decisions</span>
            </div>
          </div>

          {/* Dashboard preview */}
          <div className="home-preview-wrapper">
            <div className="home-preview-glow" />

            <div className="home-preview-card">
              <div className="home-preview-header">
                <div>
                  <span className="home-preview-label">SIMULATION OVERVIEW</span>
                  <h3>Consumer Insights</h3>
                </div>
                <span className="home-preview-status">
                  <span /> Preview
                </span>
              </div>

              <div className="home-preview-product">
                <div className="home-product-icon">
                  <Sparkles size={24} />
                </div>
                <div>
                  <strong>New Product Concept</strong>
                  <p>Indian consumer simulation</p>
                </div>
              </div>

              <div className="home-preview-stats">
                <div className="home-preview-stat">
                  <span>Personas</span>
                  <strong>100</strong>
                  <small>Sample scenario</small>
                </div>
                <div className="home-preview-stat">
                  <span>Market segments</span>
                  <strong>03</strong>
                  <small>Tier 1, 2 & 3</small>
                </div>
              </div>

              <div className="home-preview-chart">
                <div className="home-chart-heading">
                  <div>
                    <strong>Consumer interest</strong>
                    <p>Illustrative visualization</p>
                  </div>
                  <TrendingUp size={19} />
                </div>

                <div className="home-chart-bars">
                  {[42, 68, 52, 86, 62, 95, 73, 82, 60, 100, 75, 90].map(
                    (height, index) => (
                      <div
                        key={index}
                        className="home-chart-bar"
                        style={{ height: `${height}%` }}
                      />
                    )
                  )}
                </div>

                <div className="home-chart-labels">
                  <span>Segment A</span>
                  <span>Segment B</span>
                  <span>Segment C</span>
                </div>
              </div>

              <div className="home-preview-insight">
                <span className="home-insight-icon">
                  <Lightbulb size={17} />
                </span>
                <div>
                  <strong>AI-generated insights</strong>
                  <p>Explore customer preferences and objections.</p>
                </div>
                <ArrowRight size={16} />
              </div>
            </div>

            <div className="home-floating-card home-floating-top">
              <span className="home-floating-icon">
                <BrainCircuit size={19} />
              </span>
              <div>
                <strong>AI Simulation</strong>
                <span>Consumer insights</span>
              </div>
            </div>

            <div className="home-floating-card home-floating-bottom">
              <span className="home-floating-icon">
                <Target size={19} />
              </span>
              <div>
                <strong>Market Validation</strong>
                <span>Before your launch</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO STRIP */}
      <section className="home-intro-strip">
        <div className="home-container home-intro-inner">
          <span>EXPLORE CUSTOMER BEHAVIOUR ACROSS</span>
          <div className="home-intro-items">
            <span><Globe2 size={17} /> Tier 1 Cities</span>
            <span><Users size={17} /> Tier 2 Cities</span>
            <span><TrendingUp size={17} /> Tier 3 & Rural Markets</span>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="home-section" id="features">
        <div className="home-container">
          <div className="home-section-heading">
            <span className="home-section-eyebrow">WHAT YOU CAN DO</span>
            <h2>
              Research smarter.
              <span> Launch with confidence.</span>
            </h2>
            <p>
              Everything you need to explore market opportunities and
              understand your potential customers.
            </p>
          </div>

          <div className="home-features-grid">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article className="home-feature-card" key={feature.number}>
                  <div className="home-feature-top">
                    <span className="home-feature-icon">
                      <Icon size={23} />
                    </span>
                    <span className="home-feature-number">
                      {feature.number}
                    </span>
                  </div>

                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>

                  <span className="home-feature-arrow">
                    <ArrowRight size={18} />
                  </span>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="home-work-section" id="how-it-works">
        <div className="home-container">
          <div className="home-section-heading">
            <span className="home-section-eyebrow">SIMPLE WORKFLOW</span>
            <h2>
              From idea to
              <span> market insights.</span>
            </h2>
            <p>
              A simple process to explore how your target audience
              could respond to your product.
            </p>
          </div>

          <div className="home-steps-grid">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <article className="home-step-card" key={step.number}>
                  <div className="home-step-number">{step.number}</div>
                  <div className="home-step-icon">
                    <Icon size={25} />
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SOLUTIONS */}
      <section className="home-section" id="solutions">
        <div className="home-container">
          <div className="home-section-heading">
            <span className="home-section-eyebrow">BUILT FOR YOUR NEEDS</span>
            <h2>
              Better insights for
              <span> every business.</span>
            </h2>
            <p>
              Whether you are launching a new product or planning your
              next campaign, explore your market with more clarity.
            </p>
          </div>

          <div className="home-audience-grid">
            {audiences.map((audience) => {
              const Icon = audience.icon;

              return (
                <article className="home-audience-card" key={audience.title}>
                  <span className="home-audience-icon">
                    <Icon size={23} />
                  </span>
                  <h3>{audience.title}</h3>
                  <p>{audience.description}</p>
                  <Link href="/signup">
                    Get started <ArrowRight size={15} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="home-cta-section">
        <div className="home-container">
          <div className="home-cta-card">
            <div className="home-cta-decoration" />
            <span className="home-cta-eyebrow">
              <Zap size={15} /> MAKE YOUR NEXT MOVE SMARTER
            </span>

            <h2>
              Your next big idea
              <span> deserves better research.</span>
            </h2>

            <p>
              Start exploring consumer behaviour and discover new
              possibilities for your business.
            </p>

            <Link href={loggedIn ? '/dashboard/simulations' : '/signup'} className="home-cta-button">
              Create your free account <ArrowRight size={18} />
            </Link>

            <span className="home-cta-note">
              <CheckCircle2 size={15} />
              Start exploring with your own account
            </span>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="home-footer">
        <div className="home-container">
          <div className="home-footer-main">
            <div className="home-footer-brand">
              <Link href="/" className="home-logo">
                <span className="home-logo-icon">
                  <Sparkles size={21} />
                </span>
                <span>Market Trents</span>
              </Link>

              <p>
                Understand customers, explore market opportunities and
                make smarter business decisions.
              </p>
            </div>

            <div className="home-footer-links">
              <div>
                <strong>Platform</strong>
                <a href="#features">Features</a>
                <a href="#how-it-works">How it works</a>
                <a href="#solutions">Solutions</a>
              </div>

              <div>
                <strong>Account</strong>
                <Link href="/login">Sign in</Link>
                <Link href="/signup">Create account</Link>
              </div>

              <div>
                <strong>Legal</strong>
                <Link href="/privacy">Privacy Policy</Link>
                <Link href="/terms">Terms of Service</Link>
              </div>
            </div>
          </div>

          <div className="home-footer-bottom">
            <span>© 2026 Market Trents. All rights reserved.</span>
            <span>Made for smarter market research.</span>
          </div>
        </div>
      </footer>

    </main>
  );
}
