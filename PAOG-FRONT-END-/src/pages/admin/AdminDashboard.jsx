import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  UserPlus,
  UserCheck,
  Mail,
  ArrowRight,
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
  const [recentMessages, setRecentMessages] = useState([]);
  const [recentMembers, setRecentMembers] = useState([]);
  const [recentNews, setRecentNews] = useState([]);
  const [galleryAlbumCount, setGalleryAlbumCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboardData = async () => {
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
          setRecentMessages(allMessages.slice(0, 4));
        }

        let allMembers = [];
        if (memRes.status === 'fulfilled' && memRes.value.ok) {
          allMembers = await memRes.value.json();
          const sortedMembers = [...allMembers].sort((a, b) => {
            const ta = new Date(a.joinedAt || a.createdAt || 0).getTime();
            const tb = new Date(b.joinedAt || b.createdAt || 0).getTime();
            return tb - ta;
          });
          setRecentMembers(sortedMembers.slice(0, 5));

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
          setRecentNews(allNews.slice(0, 3));
        }

        let leaderCount = 0;
        if (leaderRes.status === 'fulfilled' && leaderRes.value.ok) {
          const leaderData = await leaderRes.value.json();
          leaderCount = leaderData.count ?? (Array.isArray(leaderData.leaders) ? leaderData.leaders.length : 0);
        }

        const totalMembers = statsData.totalMembers ?? allMembers.length;
        const activeMembers = statsData.activeMembers ?? allMembers.filter(m => m.status === 'Active').length;
        const newMembers7d = statsData.newMembers7d ?? allMembers.filter(m => isWithinDays(m.joinedAt || m.createdAt, SEVEN_DAYS_MS)).length;
        const newMembers30d = statsData.newMembers30d ?? allMembers.filter(m => isWithinDays(m.joinedAt || m.createdAt, THIRTY_DAYS_MS)).length;
        const totalMessages = statsData.totalMessages ?? allMessages.length;
        const unreadMessages = statsData.unreadMessages ?? allMessages.filter(m => !m.isRead).length;
        const totalNews = statsData.totalNews ?? allNews.length;
        const totalLeaders = statsData.totalLeaders ?? leaderCount;

        setStats({
          totalMembers,
          activeMembers,
          newMembers7d,
          newMembers30d,
          totalNews,
          totalMessages,
          unreadMessages,
          totalLeaders
        });

        const cachedGallery = localStorage.getItem('kemt_gallery_cache');
        if (cachedGallery) {
          try {
            const parsedGallery = JSON.parse(cachedGallery);
            if (Array.isArray(parsedGallery)) setGalleryAlbumCount(parsedGallery.length);
          } catch {}
        }
      } catch {
        const cachedMsg = localStorage.getItem('kemt_messages_cache');
        if (cachedMsg) {
          try {
            const parsed = JSON.parse(cachedMsg);
            setRecentMessages(parsed.slice(0, 4));
          } catch {}
        }
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, []);

  const quickModules = [
    {
      label: 'Member Management',
      detail: `${stats.totalMembers} registered · ${stats.newMembers7d} new this week`,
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
      detail: `${stats.totalLeaders} district & assembly leaders listed`,
      to: '/admin/leadership',
      icon: Shield,
      pill: `${stats.totalLeaders} Active`,
      pillTone: 'neutral'
    },
    {
      label: 'Gallery & Albums',
      detail: galleryAlbumCount > 0 ? `${galleryAlbumCount} gallery albums cached` : 'Manage church photo gallery',
      to: '/admin/gallery',
      icon: Images,
      pill: 'Open',
      pillTone: 'neutral'
    }
  ];

  return (
    <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
      {/* Welcome & Quick Actions Header */}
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
            Live summary of congregation members, inquiries, news updates, and leadership.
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

      {/* Live Key Metrics */}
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
          subtitle={`${stats.totalMessages} total website messages`}
          badge={stats.unreadMessages > 0 ? 'Needs Review' : 'Up to Date'}
          badgeTone={stats.unreadMessages > 0 ? 'warning' : 'positive'}
          linkTo="/admin/messages"
        />
        <StatCard
          icon={Newspaper}
          value={loading ? '...' : `${stats.totalNews} Articles`}
          title="Published News & Updates"
          subtitle="Visible on main website"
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

      {/* Middle Section: Real Department Breakdown & Available Admin Modules */}
      <div className="admin-charts-grid">
        <div className="admin-chart-card">
          <div className="admin-chart-header" style={{ flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <h3 className="admin-chart-title" style={{ color: '#1e293b', marginBottom: '6px' }}>
                Members by Department &amp; Ministry
              </h3>
              <p style={{ margin: 0, fontSize: '0.82rem', color: '#64748b' }}>
                Live distribution across registered assembly departments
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
            <div style={{ height: 240, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', fontSize: '0.9rem' }}>
              No member department records available yet.
            </div>
          ) : (
            <div style={{ width: '100%', height: 255 }}>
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
                  <Bar dataKey="members" fill="#E87D1E" radius={[6, 6, 0, 0]} maxBarSize={48} name="Members" />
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
                Direct access to live system modules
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
                    padding: '10px 12px',
                    borderRadius: '8px',
                    backgroundColor: '#f8fafc',
                    border: '1px solid #e2e8f0'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                    <div
                      style={{
                        width: '32px',
                        height: '32px',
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

      {/* Lower Modules: Recent Members & Published News */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px', marginTop: '24px' }}>
        {/* Recent Members */}
        <div className="admin-card" style={{ background: '#ffffff', borderRadius: '12px', padding: '24px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', borderBottom: '1px solid #f1f5f9', paddingBottom: '12px', flexWrap: 'wrap', gap: '10px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <UserCheck size={18} color="#E87D1E" />
                <h3 style={{ margin: 0, color: '#1e293b', fontSize: '1.1rem', fontWeight: 700 }}>
                  Recent Members
                </h3>
              </div>
              <p style={{ margin: '4px 0 0', color: '#64748b', fontSize: '0.82rem' }}>
                Latest onboarded &amp; active congregation accounts
              </p>
            </div>

            <Link
              to="/admin/members"
              style={{
                color: '#E87D1E',
                fontSize: '0.84rem',
                fontWeight: 600,
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              <span>Directory</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', flex: 1 }}>
            {recentMembers.length === 0 ? (
              <p style={{ color: '#94a3b8', fontSize: '0.86rem', textAlign: 'center', padding: '20px 0' }}>No members registered yet.</p>
            ) : (
              recentMembers.map((m) => {
                const isNew = isWithinDays(m.joinedAt || m.createdAt, SEVEN_DAYS_MS);
                return (
                  <div
                    key={m._id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '10px',
                      padding: '10px 14px',
                      borderRadius: '8px',
                      backgroundColor: '#f8fafc',
                      border: isNew ? '1px solid #fed7aa' : '1px solid #e2e8f0'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                      <div
                        style={{
                          width: '34px',
                          height: '34px',
                          borderRadius: '50%',
                          backgroundColor: '#fff7ed',
                          border: '1.5px solid #fed7aa',
                          color: '#E87D1E',
                          fontWeight: 700,
                          fontSize: '0.78rem',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0
                        }}
                      >
                        {m.name ? m.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() : 'M'}
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span style={{ fontWeight: 700, fontSize: '0.88rem', color: '#1e293b', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {m.name}
                          </span>
                          {isNew && (
                            <span style={{ fontSize: '0.66rem', fontWeight: 700, padding: '1px 6px', borderRadius: '999px', backgroundColor: '#fff7ed', color: '#c2410c', border: '1px solid #fed7aa' }}>
                              NEW
                            </span>
                          )}
                        </div>
                        <div style={{ fontSize: '0.76rem', color: '#64748b', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {m.department || 'General'} · {m.residence || 'Kenya'}
                        </div>
                      </div>
                    </div>

                    <span
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        padding: '2px 8px',
                        borderRadius: '12px',
                        backgroundColor: m.status === 'Active' ? '#f0fdf4' : '#fef2f2',
                        color: m.status === 'Active' ? '#166534' : '#dc2626',
                        border: m.status === 'Active' ? '1px solid #bbf7d0' : '1px solid #fecaca',
                        flexShrink: 0
                      }}
                    >
                      {m.status || 'Active'}
                    </span>
                  </div>
                );
              })
            )}
          </div>

          <div style={{ marginTop: '16px', paddingTop: '12px', borderTop: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
            <span style={{ fontSize: '0.8rem', color: '#64748b' }}>
              <strong>{stats.totalMembers}</strong> total · <strong>{stats.activeMembers}</strong> active
            </span>
            <Link
              to="/admin/members"
              style={{
                backgroundColor: '#fff7ed',
                border: '1px solid #fed7aa',
                color: '#E87D1E',
                padding: '6px 12px',
                borderRadius: '6px',
                fontSize: '0.8rem',
                fontWeight: 600,
                textDecoration: 'none'
              }}
            >
              + Onboard New Member
            </Link>
          </div>
        </div>

        {/* News & Updates */}
        <div className="admin-card" style={{ background: '#ffffff', borderRadius: '12px', padding: '24px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', borderBottom: '1px solid #f1f5f9', paddingBottom: '12px', flexWrap: 'wrap', gap: '10px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Newspaper size={18} color="#E87D1E" />
                <h3 style={{ margin: 0, color: '#1e293b', fontSize: '1.1rem', fontWeight: 700 }}>
                  News &amp; Field Updates
                </h3>
              </div>
              <p style={{ margin: '4px 0 0', color: '#64748b', fontSize: '0.82rem' }}>
                Reports &amp; updates published to main website
              </p>
            </div>

            <Link
              to="/admin/news"
              style={{
                color: '#E87D1E',
                fontSize: '0.84rem',
                fontWeight: 600,
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              <span>Manage News</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', flex: 1 }}>
            {recentNews.length === 0 ? (
              <p style={{ color: '#94a3b8', fontSize: '0.86rem', textAlign: 'center', padding: '20px 0' }}>No news published yet.</p>
            ) : (
              recentNews.map((news) => (
                <div
                  key={news._id}
                  style={{
                    padding: '12px 14px',
                    borderRadius: '8px',
                    backgroundColor: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        padding: '2px 8px',
                        borderRadius: '12px',
                        backgroundColor: 'rgba(232, 125, 30, 0.12)',
                        color: '#E87D1E',
                        textTransform: 'uppercase'
                      }}
                    >
                      {news.category || 'Updates'}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                      {news.date || 'Recent'}
                    </span>
                  </div>

                  <div style={{ fontWeight: 700, color: '#1e293b', fontSize: '0.88rem' }}>
                    {news.title}
                  </div>

                  <div style={{ fontSize: '0.78rem', color: '#64748b', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {news.summary}
                  </div>
                </div>
              ))
            )}
          </div>

          <div style={{ marginTop: '16px', paddingTop: '12px', borderTop: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
            <span style={{ fontSize: '0.8rem', color: '#64748b' }}>
              <strong>{stats.totalNews}</strong> stories published online
            </span>
            <Link
              to="/admin/news"
              style={{
                backgroundColor: '#fff7ed',
                border: '1px solid #fed7aa',
                color: '#E87D1E',
                padding: '6px 12px',
                borderRadius: '6px',
                fontSize: '0.8rem',
                fontWeight: 600,
                textDecoration: 'none'
              }}
            >
              + Upload News Article
            </Link>
          </div>
        </div>
      </div>

      {/* Recent Contact Inquiries Panel */}
      <div className="admin-card" style={{ background: '#ffffff', borderRadius: '12px', padding: '24px', border: '1px solid #e2e8f0', marginTop: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px', borderBottom: '1px solid #f1f5f9', paddingBottom: '12px', flexWrap: 'wrap', gap: '10px' }}>
          <div>
            <h3 style={{ margin: 0, color: '#1e293b', fontSize: '1.15rem', fontWeight: 700 }}>
              Recent Contact Inquiries
            </h3>
            <p style={{ margin: '4px 0 0', color: '#64748b', fontSize: '0.85rem' }}>
              Messages forwarded to <strong>info@pagngungo.co.ke</strong> ({stats.unreadMessages} unread of {stats.totalMessages})
            </p>
          </div>

          <Link
            to="/admin/messages"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              color: '#E87D1E',
              fontSize: '0.88rem',
              fontWeight: 600,
              textDecoration: 'none'
            }}
          >
            <span>View All Messages</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        {recentMessages.length === 0 ? (
          <div style={{ padding: '24px', textAlign: 'center', color: '#94a3b8', fontSize: '0.9rem' }}>
            No contact inquiries yet. When visitors submit the Contact Us form, they will appear here.
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
            {recentMessages.map((msg) => (
              <Link
                key={msg._id}
                to="/admin/messages"
                style={{
                  textDecoration: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  padding: '16px',
                  borderRadius: '10px',
                  border: !msg.isRead ? '1.5px solid #fed7aa' : '1px solid #e2e8f0',
                  backgroundColor: !msg.isRead ? '#fffdfa' : '#f8fafc'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', gap: '8px' }}>
                  <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                    <span
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        padding: '2px 8px',
                        borderRadius: '12px',
                        backgroundColor: !msg.isRead ? '#fff7ed' : '#e2e8f0',
                        color: !msg.isRead ? '#c2410c' : '#64748b',
                        textTransform: 'uppercase'
                      }}
                    >
                      {!msg.isRead ? 'New' : 'Read'}
                    </span>
                    {msg.isUrgent && (
                      <span
                        style={{
                          fontSize: '0.7rem',
                          fontWeight: 700,
                          padding: '2px 7px',
                          borderRadius: '12px',
                          backgroundColor: '#fef2f2',
                          color: '#dc2626',
                          textTransform: 'uppercase'
                        }}
                      >
                        Urgent
                      </span>
                    )}
                  </div>
                  <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                    {new Date(msg.createdAt).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                  </span>
                </div>

                <div style={{ color: '#1e293b', fontWeight: 700, fontSize: '0.95rem', marginBottom: '4px' }}>
                  {msg.name}
                </div>

                <div style={{ color: '#475569', fontWeight: 600, fontSize: '0.84rem', marginBottom: '6px' }}>
                  {msg.subject || msg.category || 'General Inquiry'}
                </div>

                <div style={{ color: '#64748b', fontSize: '0.82rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {msg.message}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
