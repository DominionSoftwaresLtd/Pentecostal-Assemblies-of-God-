import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  UserPlus,
  UserCheck,
  Mail,
  Newspaper,
  Shield,
  Images,
  Inbox
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;
const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;

const isWithinDays = (dateValue, windowMs) => {
  if (!dateValue) return false;
  const ts = new Date(dateValue).getTime();
  return Number.isFinite(ts) && Date.now() - ts <= windowMs;
};

const StatCard = ({ icon: Icon, value, title, subtitle, badge, badgeTone = 'neutral', linkTo }) => {
  const toneColors = {
    positive: { bg: '#f0fdf4', color: '#166534', border: '#bbf7d0' },
    warning: { bg: '#fff7ed', color: '#c2410c', border: '#fed7aa' },
    neutral: { bg: '#f8fafc', color: '#475569', border: '#e2e8f0' }
  }[badgeTone];

  const card = (
    <div className="admin-stat-card" style={{ cursor: linkTo ? 'pointer' : 'default', height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '14px' }}>
        <div className="admin-stat-icon-wrapper" style={{ marginBottom: 0 }}>
          <Icon size={22} strokeWidth={2.2} />
        </div>
        {badge && (
          <span
            style={{
              fontSize: '0.72rem',
              fontWeight: 700,
              padding: '3px 9px',
              borderRadius: '999px',
              backgroundColor: toneColors.bg,
              color: toneColors.color,
              border: `1px solid ${toneColors.border}`
            }}
          >
            {badge}
          </span>
        )}
      </div>

      <div className="admin-stat-content" style={{ flex: 1 }}>
        <div>
          <h3 className="admin-stat-value">{value}</h3>
          <p className="admin-stat-title">{title}</p>
          {subtitle && (
            <p style={{ margin: '4px 0 0', fontSize: '0.76rem', color: '#94a3b8' }}>
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </div>
  );

  return linkTo ? (
    <Link to={linkTo} style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
      {card}
    </Link>
  ) : card;
};

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalMembers: 0,
    activeMembers: 0,
    newMembers7d: 0,
    newMembers30d: 0,
    totalNews: 0,
    totalMessages: 0,
    unreadMessages: 0,
    totalLeaders: 0
  });
  const [departmentBreakdown, setDepartmentBreakdown] = useState([]);
  const [galleryAlbumCount, setGalleryAlbumCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboardSummary = async () => {
      try {
        const [statsRes, msgRes, memRes, newsRes, leaderRes] = await Promise.allSettled([
          fetch(`/api/admin/stats?_t=${Date.now()}`, { cache: 'no-store' }),
          fetch(`/api/messages?_t=${Date.now()}`, { cache: 'no-store' }),
          fetch(`/api/members?_t=${Date.now()}`, { cache: 'no-store' }),
          fetch(`/api/news?_t=${Date.now()}`, { cache: 'no-store' }),
          fetch(`/api/leadership?_t=${Date.now()}`, { cache: 'no-store' })
        ]);

        let statsData = {};
        if (statsRes.status === 'fulfilled' && statsRes.value.ok) {
          statsData = await statsRes.value.json();
        }

        let allMessages = [];
        if (msgRes.status === 'fulfilled' && msgRes.value.ok) {
          allMessages = await msgRes.value.json();
        }

        let allMembers = [];
        if (memRes.status === 'fulfilled' && memRes.value.ok) {
          allMembers = await memRes.value.json();

          const deptCounts = allMembers.reduce((acc, member) => {
            const dept = (member.department || 'General Assembly').trim();
            acc[dept] = (acc[dept] || 0) + 1;
            return acc;
          }, {});
          const breakdown = Object.entries(deptCounts)
            .map(([name, count]) => ({
              name: name.replace(/\s+Department$/i, ''),
              fullName: name,
              members: count
            }))
            .sort((a, b) => b.members - a.members);
          setDepartmentBreakdown(breakdown);
        }

        let allNews = [];
        if (newsRes.status === 'fulfilled' && newsRes.value.ok) {
          allNews = await newsRes.value.json();
        }

        let leaderCount = 0;
        if (leaderRes.status === 'fulfilled' && leaderRes.value.ok) {
          const leaderData = await leaderRes.value.json();
          leaderCount = leaderData.count ?? (Array.isArray(leaderData.leaders) ? leaderData.leaders.length : 0);
        }

        setStats({
          totalMembers: statsData.totalMembers ?? allMembers.length,
          activeMembers: statsData.activeMembers ?? allMembers.filter((m) => m.status === 'Active').length,
          newMembers7d: statsData.newMembers7d ?? allMembers.filter((m) => isWithinDays(m.joinedAt || m.createdAt, SEVEN_DAYS_MS)).length,
          newMembers30d: statsData.newMembers30d ?? allMembers.filter((m) => isWithinDays(m.joinedAt || m.createdAt, THIRTY_DAYS_MS)).length,
          totalMessages: statsData.totalMessages ?? allMessages.length,
          unreadMessages: statsData.unreadMessages ?? allMessages.filter((m) => !m.isRead).length,
          totalNews: statsData.totalNews ?? allNews.length,
          totalLeaders: statsData.totalLeaders ?? leaderCount
        });

        const cachedGallery = localStorage.getItem('kemt_gallery_cache');
        if (cachedGallery) {
          try {
            const parsedGallery = JSON.parse(cachedGallery);
            if (Array.isArray(parsedGallery)) setGalleryAlbumCount(parsedGallery.length);
          } catch {}
        }
      } catch {
        // Keep safe zero defaults if offline
      } finally {
        setLoading(false);
      }
    };

    loadDashboardSummary();
  }, []);

  const quickModules = [
    {
      label: 'Member Management',
      detail: `${stats.totalMembers} total · +${stats.newMembers7d} new this week`,
      to: '/admin/members',
      icon: UserCheck,
      pill: `${stats.activeMembers} Active`,
      pillTone: 'positive'
    },
    {
      label: 'Contact Messages',
      detail: stats.unreadMessages > 0 ? `${stats.unreadMessages} unread waiting for reply` : `${stats.totalMessages} total inquiries`,
      to: '/admin/messages',
      icon: Inbox,
      pill: stats.unreadMessages > 0 ? `${stats.unreadMessages} Unread` : 'All Read',
      pillTone: stats.unreadMessages > 0 ? 'warning' : 'neutral'
    },
    {
      label: 'News & Updates',
      detail: `${stats.totalNews} published field & assembly articles`,
      to: '/admin/news',
      icon: Newspaper,
      pill: `${stats.totalNews} Live`,
      pillTone: 'neutral'
    },
    {
      label: 'Leadership Council',
      detail: `${stats.totalLeaders} district & assembly leaders`,
      to: '/admin/leadership',
      icon: Shield,
      pill: `${stats.totalLeaders} Active`,
      pillTone: 'neutral'
    },
    {
      label: 'Gallery & Albums',
      detail: galleryAlbumCount > 0 ? `${galleryAlbumCount} gallery albums` : 'Manage church photo gallery',
      to: '/admin/gallery',
      icon: Images,
      pill: 'Open',
      pillTone: 'neutral'
    }
  ];

  return (
    <div style={{ width: '100%' }}>
      {/* Executive Overview Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '24px',
          flexWrap: 'wrap',
          gap: '14px'
        }}
      >
        <div>
          <h1 className="admin-page-title" style={{ margin: 0, fontSize: '1.6rem' }}>
            PAG Ngungo Assembly — Admin Overview
          </h1>
          <p style={{ margin: '4px 0 0', color: '#64748b', fontSize: '0.88rem' }}>
            Executive summary of congregation totals, new growth, inquiries, updates, and leadership.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <Link
            to="/admin/members"
            style={{
              backgroundColor: '#E87D1E',
              color: '#ffffff',
              textDecoration: 'none',
              padding: '9px 16px',
              borderRadius: '8px',
              fontWeight: 600,
              fontSize: '0.88rem',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              boxShadow: '0 2px 8px rgba(232, 125, 30, 0.25)'
            }}
          >
            <UserPlus size={16} />
            <span>Onboard Member</span>
          </Link>

          <Link
            to="/admin/news"
            style={{
              backgroundColor: '#ffffff',
              color: '#334155',
              border: '1.5px solid #cbd5e1',
              textDecoration: 'none',
              padding: '9px 15px',
              borderRadius: '8px',
              fontWeight: 600,
              fontSize: '0.88rem',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              boxShadow: '0 2px 6px rgba(0,0,0,0.02)'
            }}
          >
            <Newspaper size={16} color="#E87D1E" />
            <span>Upload News</span>
          </Link>

          <Link
            to="/admin/messages"
            style={{
              backgroundColor: '#ffffff',
              color: '#334155',
              border: '1.5px solid #cbd5e1',
              textDecoration: 'none',
              padding: '9px 15px',
              borderRadius: '8px',
              fontWeight: 600,
              fontSize: '0.88rem',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              boxShadow: '0 2px 6px rgba(0,0,0,0.02)'
            }}
          >
            <Mail size={16} color="#E87D1E" />
            <span>Inbox{stats.unreadMessages > 0 ? ` (${stats.unreadMessages})` : ''}</span>
          </Link>
        </div>
      </div>

      {/* Live Key Summary Metrics */}
      <div className="admin-stats-grid">
        <StatCard
          icon={Users}
          value={loading ? '...' : stats.totalMembers}
          title="Total Registered Members"
          subtitle={`${stats.activeMembers} currently active`}
          badge={`${stats.activeMembers} Active`}
          badgeTone="positive"
          linkTo="/admin/members"
        />
        <StatCard
          icon={UserPlus}
          value={loading ? '...' : `+${stats.newMembers7d}`}
          title="New Members (7 Days)"
          subtitle={`${stats.newMembers30d} joined in last 30 days`}
          badge={stats.newMembers7d > 0 ? 'Recent Growth' : 'Steady'}
          badgeTone={stats.newMembers7d > 0 ? 'positive' : 'neutral'}
          linkTo="/admin/members"
        />
        <StatCard
          icon={Mail}
          value={loading ? '...' : stats.unreadMessages > 0 ? `${stats.unreadMessages} Unread` : `${stats.totalMessages} Total`}
          title="Contact Inquiries"
          subtitle={`${stats.totalMessages} total messages received`}
          badge={stats.unreadMessages > 0 ? 'Needs Review' : 'Up to Date'}
          badgeTone={stats.unreadMessages > 0 ? 'warning' : 'positive'}
          linkTo="/admin/messages"
        />
        <StatCard
          icon={Newspaper}
          value={loading ? '...' : `${stats.totalNews} Articles`}
          title="Published News & Updates"
          subtitle="Live on main website"
          linkTo="/admin/news"
        />
        <StatCard
          icon={Shield}
          value={loading ? '...' : `${stats.totalLeaders} Leaders`}
          title="Leadership Council"
          subtitle="District & assembly council"
          linkTo="/admin/leadership"
        />
      </div>

      {/* Executive Summary Visuals: Department Distribution & Module Directory */}
      <div className="admin-charts-grid">
        <div className="admin-chart-card">
          <div className="admin-chart-header" style={{ flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <h3 className="admin-chart-title" style={{ color: '#1e293b', marginBottom: '6px' }}>
                Members by Department &amp; Ministry
              </h3>
              <p style={{ margin: 0, fontSize: '0.82rem', color: '#64748b' }}>
                Headcount summary across assembly departments
              </p>
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.76rem', fontWeight: 700, padding: '4px 10px', borderRadius: '999px', backgroundColor: '#f8fafc', color: '#334155', border: '1px solid #e2e8f0' }}>
                Total: {stats.totalMembers}
              </span>
              <span style={{ fontSize: '0.76rem', fontWeight: 700, padding: '4px 10px', borderRadius: '999px', backgroundColor: '#f0fdf4', color: '#166534', border: '1px solid #bbf7d0' }}>
                New (7d): +{stats.newMembers7d}
              </span>
            </div>
          </div>

          {departmentBreakdown.length === 0 ? (
            <div style={{ height: 280, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', fontSize: '0.9rem' }}>
              No member department records available yet.
            </div>
          ) : (
            <div style={{ width: '100%', height: 290 }}>
              <ResponsiveContainer>
                <BarChart data={departmentBreakdown} margin={{ top: 10, right: 16, left: -16, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} dy={8} />
                  <YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 12 }} />
                  <Tooltip
                    cursor={{ fill: 'rgba(232, 125, 30, 0.06)' }}
                    formatter={(value) => [`${value} Member${value === 1 ? '' : 's'}`, 'Registered']}
                    labelFormatter={(_, payload) => payload?.[0]?.payload?.fullName || ''}
                    contentStyle={{ backgroundColor: '#ffffff', borderRadius: '8px', border: '1px solid #fed7aa', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
                  />
                  <Bar dataKey="members" fill="#E87D1E" radius={[6, 6, 0, 0]} maxBarSize={52} name="Members" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="admin-chart-card" style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="admin-chart-header" style={{ marginBottom: '14px' }}>
            <div>
              <h3 className="admin-chart-title" style={{ color: '#1e293b', marginBottom: '4px' }}>
                Active Admin Sections
              </h3>
              <p style={{ margin: 0, fontSize: '0.8rem', color: '#64748b' }}>
                Open full pages to view or manage records
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', flex: 1 }}>
            {quickModules.map((mod) => {
              const Icon = mod.icon;
              const pillStyle = mod.pillTone === 'warning'
                ? { bg: '#fff7ed', color: '#c2410c', border: '#fed7aa' }
                : mod.pillTone === 'positive'
                  ? { bg: '#f0fdf4', color: '#166534', border: '#bbf7d0' }
                  : { bg: '#f8fafc', color: '#475569', border: '#e2e8f0' };

              return (
                <Link
                  key={mod.to}
                  to={mod.to}
                  style={{
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '10px',
                    padding: '11px 12px',
                    borderRadius: '8px',
                    backgroundColor: '#f8fafc',
                    border: '1px solid #e2e8f0'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                    <div
                      style={{
                        width: '34px',
                        height: '34px',
                        borderRadius: '8px',
                        backgroundColor: '#fff7ed',
                        color: '#E87D1E',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}
                    >
                      <Icon size={16} />
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontWeight: 700, fontSize: '0.86rem', color: '#1e293b' }}>{mod.label}</div>
                      <div style={{ fontSize: '0.75rem', color: '#64748b', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {mod.detail}
                      </div>
                    </div>
                  </div>
                  <span
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      padding: '2px 8px',
                      borderRadius: '999px',
                      backgroundColor: pillStyle.bg,
                      color: pillStyle.color,
                      border: `1px solid ${pillStyle.border}`,
                      whiteSpace: 'nowrap',
                      flexShrink: 0
                    }}
                  >
                    {mod.pill}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
