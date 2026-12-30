'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  Mail,
  Lock,
  User,
  ArrowRight,
  Sparkles,
  Eye,
  EyeOff,
  CheckCircle,
  AlertCircle,
  Loader,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { apiFetch, getAccessToken, setAccessToken } from '@/lib/api';

export default function SignupPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (getAccessToken()) {
      router.replace('/dashboard/simulations');
    }
  }, [router]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.name.trim()) {
      setError('Please enter your full name.');
      return;
    }

    if (!formData.email.trim()) {
      setError('Please enter your email address.');
      return;
    }

    if (!formData.password || formData.password.length < 8) {
      setError('Password must contain at least 8 characters.');
      return;
    }

    try {
      setLoading(true);

      const data = await apiFetch<{ accessToken?: string }>('/api/auth/signup', {
        method: 'POST',
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
        }),
      });

      if (data.accessToken) {
        setAccessToken(data.accessToken);
      }

      setSuccess('Account created successfully! Redirecting...');

      setTimeout(() => {
        router.push('/dashboard/simulations');
      }, 700);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to create account.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-shell">
      <div className="auth-content">

        {/* Branding panel */}
        <section className="auth-brand">
          <div>
            <Link href="/" className="auth-logo">
              <span className="auth-logo-icon">
                <Sparkles size={23} />
              </span>
              <span>Market Trents</span>
            </Link>

            <div className="auth-brand-content">
              <span className="auth-eyebrow">
                <span className="auth-eyebrow-dot" />
                YOUR MARKET RESEARCH PARTNER
              </span>

              <h2>
                Turn Your Ideas Into
                <span> Smarter Decisions.</span>
              </h2>

              <p>
                Discover what Indian customers really want. Test your
                product ideas, understand buying behaviour and explore
                market opportunities before launch.
              </p>
            </div>

            <div className="auth-feature-list">
              <div className="auth-feature">
                <span className="auth-feature-icon">
                  <TrendingUp size={19} />
                </span>
                <div>
                  <strong>AI Consumer Simulation</strong>
                  <p>Explore different customer segments.</p>
                </div>
              </div>

              <div className="auth-feature">
                <span className="auth-feature-icon">
                  <ShieldCheck size={19} />
                </span>
                <div>
                  <strong>Data-Driven Insights</strong>
                  <p>Make informed business decisions.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="auth-brand-bottom">
            <span>© 2026 Market Trents</span>
            <span>Build. Validate. Launch.</span>
          </div>
        </section>

        {/* Signup section */}
        <section className="auth-form-area">
          <div className="auth-form-inner">

            <div className="auth-mobile-logo">
              <span className="auth-logo-icon">
                <Sparkles size={21} />
              </span>
              <span>Market Trents</span>
            </div>

            <div className="auth-heading">
              <span className="auth-welcome">GET STARTED FOR FREE</span>
              <h1>Create your account</h1>
              <p>
                Join Market Trents and start exploring your market.
              </p>
            </div>

            {/* Error and success */}
            {error && (
              <div className="auth-alert auth-alert-error">
                <AlertCircle size={18} />
                <span>{error}</span>
              </div>
            )}

            {success && (
              <div className="auth-alert auth-alert-success">
                <CheckCircle size={18} />
                <span>{success}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="auth-card">

              <div className="auth-field">
                <label htmlFor="name">Full name</label>

                <div className="auth-input-wrap">
                  <User size={18} className="auth-input-icon" />

                  <input
                    id="name"
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        name: e.target.value,
                      })
                    }
                    autoComplete="name"
                    required
                  />
                </div>
              </div>

              <div className="auth-field">
                <label htmlFor="email">Email address</label>

                <div className="auth-input-wrap">
                  <Mail size={18} className="auth-input-icon" />

                  <input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        email: e.target.value,
                      })
                    }
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              <div className="auth-field">
                <label htmlFor="password">Password</label>

                <div className="auth-input-wrap">
                  <Lock size={18} className="auth-input-icon" />

                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Create your password"
                    value={formData.password}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        password: e.target.value,
                      })
                    }
                    autoComplete="new-password"
                    required
                  />

                  <button
                    type="button"
                    className="auth-password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? 'Hide password' : 'Show password'
                    }
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>

              <label className="auth-remember">
                <input type="checkbox" />
                <span>Remember me</span>
              </label>

              <button
                type="submit"
                className="auth-submit"
                disabled={loading}
              >
                {loading ? (
                  <span className="auth-loading">
                    <Loader size={18} className="auth-spin" />
                    Creating account...
                  </span>
                ) : (
                  <>
                    Create account
                    <ArrowRight size={18} />
                  </>
                )}
              </button>

            </form>

            <p className="auth-footer">
              Already have an account?{' '}
              <Link href="/login">Sign in</Link>
            </p>

            <p className="auth-terms">
              By creating an account, you agree to our{' '}
              <Link href="/terms">Terms of Service</Link> and{' '}
              <Link href="/privacy">Privacy Policy</Link>.
            </p>

          </div>
        </section>
      </div>
    </main>
  );
}