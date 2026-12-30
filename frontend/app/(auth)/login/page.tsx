'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  Mail,
  Lock,
  ArrowRight,
  Sparkles,
  Eye,
  EyeOff,
  ShieldCheck,
  TrendingUp,
  AlertCircle,
} from 'lucide-react';
import { apiFetch, getAccessToken, setAccessToken } from '@/lib/api';

export default function LoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (getAccessToken()) {
      router.replace('/dashboard/simulations');
    }
  }, [router]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (!formData.email || !formData.password) {
      setError('Please enter your email and password.');
      return;
    }

    try {
      setLoading(true);

      const data = await apiFetch<{ accessToken?: string }>('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      });

      if (data.accessToken) {
        setAccessToken(data.accessToken);
      }

      router.push('/dashboard/simulations');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to login. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-shell">
      <div className="auth-content">

        {/* Left branding panel */}
        <section className="auth-brand">
          <div>
            <Link href="/" className="auth-logo">
              <span className="auth-logo-icon">
                <Sparkles size={23} />
              </span>
              <span>Market Trends</span>
            </Link>

            <div className="auth-brand-content">
              <span className="auth-eyebrow">
                <span className="auth-eyebrow-dot" />
                AI-POWERED MARKET INTELLIGENCE
              </span>

              <h2>
                Understand Your Market.
                <span> Before You Launch.</span>
              </h2>

              <p>
                Simulate Indian consumer behaviour, validate product ideas,
                test pricing and make smarter business decisions with AI.
              </p>
            </div>

            <div className="auth-feature-list">
              <div className="auth-feature">
                <span className="auth-feature-icon">
                  <TrendingUp size={19} />
                </span>
                <div>
                  <strong>Market Insights</strong>
                  <p>Understand customer preferences.</p>
                </div>
              </div>

              <div className="auth-feature">
                <span className="auth-feature-icon">
                  <ShieldCheck size={19} />
                </span>
                <div>
                  <strong>Smarter Decisions</strong>
                  <p>Validate ideas before investing.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="auth-brand-bottom">
            <span>© 2026 Market Trends</span>
            <span>Built for smarter business decisions.</span>
          </div>
        </section>

        {/* Right login section */}
        <section className="auth-form-area">
          <div className="auth-form-inner">

            <div className="auth-mobile-logo">
              <span className="auth-logo-icon">
                <Sparkles size={21} />
              </span>
              <span>Market Trends</span>
            </div>

            <div className="auth-heading">
              <span className="auth-welcome">WELCOME BACK</span>
              <h1>Sign in to your account</h1>
              <p>
                Enter your details to access your market intelligence
                dashboard.
              </p>
            </div>

            {error && (
              <div className="auth-alert auth-alert-error">
                <AlertCircle size={18} />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="auth-card">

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
                <div className="auth-label-row">
                  <label htmlFor="password">Password</label>

                  <Link href="/forgot-password">
                    Forgot password?
                  </Link>
                </div>

                <div className="auth-input-wrap">
                  <Lock size={18} className="auth-input-icon" />

                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        password: e.target.value,
                      })
                    }
                    autoComplete="current-password"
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
                    <span className="auth-spinner" />
                    Signing in...
                  </span>
                ) : (
                  <>
                    Sign in to your account
                    <ArrowRight size={18} />
                  </>
                )}
              </button>

              <div className="auth-security-note">
                <ShieldCheck size={15} />
                Your account information stays protected.
              </div>
            </form>

            <div className="auth-divider">
              <span>NEW TO MARKET TRENDS?</span>
            </div>

            <p className="auth-footer">
              Don't have an account?{' '}
              <Link href="/signup">Create an account</Link>
            </p>

            <p className="auth-terms">
              By continuing, you agree to our{' '}
              <Link href="/terms">Terms of Service</Link> and{' '}
              <Link href="/privacy">Privacy Policy</Link>.
            </p>

          </div>
        </section>
      </div>
    </main>
  );
}