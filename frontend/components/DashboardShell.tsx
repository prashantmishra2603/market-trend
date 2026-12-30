'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import {
  Sparkles,
  LayoutDashboard,
  FlaskConical,
  Users,
  BarChart3,
  Settings,
  HelpCircle,
  LogOut,
  Menu,
  X,
  ArrowUpRight,
  Search,
  Bell,
  ChevronDown,
  Zap,
  User,
  CreditCard,
  CheckCheck,
  Plus,
  MessageSquare,
} from 'lucide-react';
import { apiFetch, getAccessToken, setAccessToken } from '@/lib/api';

interface UserInfo {
  id?: string;
  name?: string;
  email?: string;
}

interface RecentSim {
  _id: string;
  title: string;
  status: string;
}

interface DashboardShellProps {
  breadcrumb: string;
  searchQuery?: string;
  onSearchChange?: (value: string) => void;
  searchPlaceholder?: string;
  children: React.ReactNode;
}

export default function DashboardShell({
  breadcrumb,
  searchQuery = '',
  onSearchChange,
  searchPlaceholder = 'Search simulations...',
  children,
}: DashboardShellProps) {
  const pathname = usePathname();
  const router = useRouter();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [user, setUser] = useState<UserInfo | null>(null);
  const [credits, setCredits] = useState<number | null>(null);
  const [recentSims, setRecentSims] = useState<RecentSim[]>([]);
  const [unreadCount, setUnreadCount] = useState(2);

  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const token = getAccessToken();
    if (!token) {
      window.location.replace('/login');
      return;
    }

    Promise.allSettled([
      apiFetch<{ user: UserInfo }>('/api/auth/me'),
      apiFetch<{ totalCredits?: number; planCredits?: number }>('/api/wallet'),
      apiFetch<{ simulations: RecentSim[] }>('/api/simulations'),
    ]).then(([uRes, wRes, sRes]) => {
      if (uRes.status === 'fulfilled' && uRes.value?.user) setUser(uRes.value.user);
      if (wRes.status === 'fulfilled') {
        setCredits(wRes.value.totalCredits ?? wRes.value.planCredits ?? 0);
      }
      if (sRes.status === 'fulfilled') {
        setRecentSims((sRes.value.simulations || []).slice(0, 5));
      }
    });
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchRef.current?.focus();
      }
      if (e.key === 'Escape') {
        setProfileOpen(false);
        setNotificationsOpen(false);
        setSidebarOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLogout = async () => {
    try {
      await apiFetch('/api/auth/logout', { method: 'POST' });
    } catch {
      // Ignore network error on logout
    }
    setAccessToken(null);
    router.push('/login');
  };

  const navWorkspace = [
    { href: '/dashboard/simulations', label: 'My Simulations', icon: FlaskConical },
    { href: '/dashboard', label: 'Overview', icon: LayoutDashboard, exact: true },
    { href: '/dashboard/personas', label: 'Consumer Personas', icon: Users },
    { href: '/dashboard/analytics', label: 'Analytics', icon: BarChart3 },
  ];

  const navPreferences = [
    { href: '/dashboard/settings', label: 'Settings', icon: Settings },
    { href: '/dashboard/help', label: 'Help & Support', icon: HelpCircle },
  ];

  const isActive = (href: string, exact?: boolean) => {
    if (exact) return pathname === href;
    return pathname === href || pathname?.startsWith(`${href}/`);
  };

  const initials = (user?.name || 'My Account')
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <main className="dashboard-layout">
      {/* MOBILE OVERLAY */}
      {sidebarOpen && (
        <button
          className="dashboard-overlay"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
        />
      )}

      {/* CHATGPT-STYLE SIDEBAR */}
      <aside className={`dashboard-sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
        <div className="dashboard-sidebar-header">
          <Link href="/dashboard/simulations" className="dashboard-logo">
            <span className="dashboard-logo-icon">
              <Sparkles size={19} />
            </span>
            <span>
              Market Trends
              <small>CONSUMER AI</small>
            </span>
          </Link>

          <button
            className="dashboard-close-sidebar"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        {/* New Simulation (ChatGPT "New Chat" button) */}
        <Link
          href="/dashboard/simulations/new"
          onClick={() => setSidebarOpen(false)}
          className="cgpt-new-chat-btn"
        >
          <Plus size={17} />
          <span>New Simulation</span>
        </Link>

        <div className="dashboard-nav-section">
          <span className="dashboard-nav-label">WORKSPACE</span>
          {navWorkspace.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`dashboard-nav-item ${isActive(item.href, item.exact) ? 'active' : ''}`}
              >
                <Icon size={17} />
                {item.label}
              </Link>
            );
          })}
        </div>

        {recentSims.length > 0 && (
          <div className="dashboard-nav-section">
            <span className="dashboard-nav-label">RECENT CHATS</span>
            {recentSims.map((sim) => (
              <Link
                key={sim._id}
                href={`/dashboard/simulations/${sim._id}`}
                onClick={() => setSidebarOpen(false)}
                className={`cgpt-history-item ${pathname === `/dashboard/simulations/${sim._id}` ? 'active' : ''}`}
              >
                <MessageSquare size={14} />
                <span>{sim.title}</span>
              </Link>
            ))}
          </div>
        )}

        <div className="dashboard-nav-section">
          <span className="dashboard-nav-label">PREFERENCES</span>
          {navPreferences.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`dashboard-nav-item ${isActive(item.href) ? 'active' : ''}`}
              >
                <Icon size={17} />
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="dashboard-sidebar-bottom">
          <Link href="/pricing" className="cgpt-plan-pill" onClick={() => setSidebarOpen(false)}>
            <span className="cgpt-plan-pill-icon">
              <Zap size={15} />
            </span>
            <div>
              <strong>{credits !== null ? `${credits} Credits Left` : 'Explore Plans'}</strong>
              <span>Upgrade workspace</span>
            </div>
            <ArrowUpRight size={15} />
          </Link>

          <Link href="/dashboard/profile" className="dashboard-workspace" style={{ textDecoration: 'none', marginBottom: 10 }}>
            <span className="dashboard-workspace-avatar" aria-hidden="true">
              {initials.slice(0, 1)}
            </span>
            <div>
              <strong>{user?.name || 'My Workspace'}</strong>
              <span>{user?.email || 'Personal account'}</span>
            </div>
            <ChevronDown size={15} />
          </Link>

          <button className="dashboard-logout" onClick={handleLogout}>
            <LogOut size={17} />
            Sign out
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <section className="dashboard-main">
        {/* TOPBAR */}
        <header className="dashboard-topbar">
          <div className="dashboard-topbar-left">
            <button
              className="dashboard-menu-button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
            >
              <Menu size={21} />
            </button>

            <div className="dashboard-breadcrumb">
              <Link href="/dashboard/simulations" style={{ color: 'inherit', textDecoration: 'none' }}>
                Market Trends
              </Link>
              <span>/</span>
              <strong>{breadcrumb}</strong>
            </div>
          </div>

          <div className="dashboard-topbar-right">
            {credits !== null && (
              <Link href="/pricing" className="ui-badge purple" style={{ textDecoration: 'none', padding: '6px 12px' }}>
                <Zap size={13} /> {credits} credits
              </Link>
            )}

            <label className="dashboard-search">
              <Search size={16} />
              <input
                ref={searchRef}
                type="search"
                placeholder={searchPlaceholder}
                value={searchQuery}
                onChange={(e) => {
                  if (onSearchChange) {
                    onSearchChange(e.target.value);
                  } else {
                    router.push(`/dashboard/simulations?search=${encodeURIComponent(e.target.value)}`);
                  }
                }}
              />
              <span>⌘ K</span>
            </label>

            {/* Notifications */}
            <div className="ui-dropdown-wrap">
              <button
                className="dashboard-icon-button"
                aria-label="Notifications"
                title="Notifications"
                onClick={() => {
                  setNotificationsOpen(!notificationsOpen);
                  setProfileOpen(false);
                }}
              >
                <Bell size={18} />
                {unreadCount > 0 && <span />}
              </button>

              {notificationsOpen && (
                <div className="ui-popover">
                  <div className="ui-popover-head">
                    <strong>Notifications</strong>
                    <button
                      type="button"
                      className="ui-link-btn"
                      onClick={() => setUnreadCount(0)}
                    >
                      <CheckCheck size={14} /> Mark read
                    </button>
                  </div>
                  <div className="ui-popover-list">
                    <div className="ui-popover-item">
                      <strong>Welcome to Market Trends</strong>
                      <span>Start a chat simulation with 5 free starter credits.</span>
                    </div>
                    <div className="ui-popover-item">
                      <strong>Indian Consumer AI Ready</strong>
                      <span>Test Tier-1, Tier-2, Tier-3 &amp; Rural segments interactively.</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Profile Dropdown */}
            <div className="ui-dropdown-wrap">
              <button
                type="button"
                className="dashboard-profile"
                onClick={() => {
                  setProfileOpen(!profileOpen);
                  setNotificationsOpen(false);
                }}
              >
                <span className="dashboard-profile-avatar">{initials.slice(0, 1)}</span>
                <div>
                  <strong>{user?.name || 'My Account'}</strong>
                  <span>Workspace</span>
                </div>
                <ChevronDown size={15} />
              </button>

              {profileOpen && (
                <div className="ui-popover ui-popover-sm">
                  <Link href="/dashboard/profile" className="ui-menu-link" onClick={() => setProfileOpen(false)}>
                    <User size={16} /> Profile
                  </Link>
                  <Link href="/dashboard/settings" className="ui-menu-link" onClick={() => setProfileOpen(false)}>
                    <Settings size={16} /> Settings
                  </Link>
                  <Link href="/pricing" className="ui-menu-link" onClick={() => setProfileOpen(false)}>
                    <CreditCard size={16} /> Plans &amp; Credits
                  </Link>
                  <div className="ui-menu-divider" />
                  <button type="button" className="ui-menu-link danger" onClick={handleLogout}>
                    <LogOut size={16} /> Sign out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <div className="dashboard-content">
          {children}

          <footer className="dashboard-footer">
            <span>© 2026 Market Trends</span>
            <span>AI Consumer Intelligence Platform</span>
          </footer>
        </div>
      </section>
    </main>
  );
}
