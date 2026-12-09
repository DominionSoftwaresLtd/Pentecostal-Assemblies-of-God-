import React, { useState, useEffect, useMemo } from 'react';
import {
  Users,
  UserPlus,
  Search,
  Edit3,
  Trash2,
  CheckCircle2,
  XCircle,
  Mail,
  Phone,
  MapPin,
  Lock,
  EyeOff,
  AlertCircle,
  X,
  RefreshCw,
  Download,
  Sparkles,
  RotateCcw
} from 'lucide-react';

const DEPARTMENTS = [
  'All Departments',
  'Women Department',
  'Men Department',
  'Youth Department',
  'Sunday School Department',
  'Praise and Worship',
  'Instrumentalist',
  'Choir',
  'Ushering',
  'General Congregation'
];

const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

const isRecentSignup = (dateVal) => {
  if (!dateVal) return false;
  const ts = new Date(dateVal).getTime();
  return Number.isFinite(ts) && Date.now() - ts <= SEVEN_DAYS_MS;
};

const formatDateTime = (dateVal) => {
  if (!dateVal) return '';
  const d = new Date(dateVal);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleString([], {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit'
  });
};

const getDepartmentBadgeStyle = (dept) => {
  const key = (dept || '').toLowerCase();
  if (key.includes('praise') || key.includes('worship')) {
    return { bg: '#fff7ed', color: '#c2410c', border: '#fed7aa' };
  }
  if (key.includes('youth')) {
    return { bg: '#eff6ff', color: '#1d4ed8', border: '#bfdbfe' };
  }
  if (key.includes('women')) {
    return { bg: '#fdf2f8', color: '#be185d', border: '#fbcfe8' };
  }
  if (key.includes('men')) {
    return { bg: '#f0fdf4', color: '#15803d', border: '#bbf7d0' };
  }
  if (key.includes('sunday')) {
    return { bg: '#fefce8', color: '#a16207', border: '#fde68a' };
  }
  if (key.includes('instrument') || key.includes('choir')) {
    return { bg: '#f5f3ff', color: '#6d28d9', border: '#ddd6fe' };
  }
  return { bg: '#f8fafc', color: '#475569', border: '#e2e8f0' };
};

const inputStyle = {
  width: '100%',
  padding: '9px 12px',
  borderRadius: '8px',
  border: '1.5px solid #cbd5e1',
  outline: 'none',
  boxSizing: 'border-box',
  fontSize: '0.88rem',
  color: '#1e293b',
  backgroundColor: '#ffffff'
};

const AdminMembers = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [deptFilter, setDeptFilter] = useState('All Departments');
  const [searchFocused, setSearchFocused] = useState(false);

  // Modals state
  const [onboardModalOpen, setOnboardModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);

  // Form states
  const [onboardForm, setOnboardForm] = useState({
    name: '',
    email: '',
    phone: '',
    department: 'Praise and Worship',
    residence: '',
    role: 'Member',
    status: 'Active',
    password: ''
  });

  const [editForm, setEditForm] = useState({
    name: '',
    email: '',
    phone: '',
    department: '',
    residence: '',
    role: 'Member',
    status: 'Active',
    newPassword: ''
  });

  const [notification, setNotification] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const showNotification = (type, message) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 4000);
  };

  const fetchMembers = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/members?_t=${Date.now()}`, { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        setMembers(Array.isArray(data) ? data : []);
      }
    } catch {
      showNotification('error', 'Could not load members from server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  const sortedMembers = useMemo(() => {
    return [...members].sort((a, b) => {
      const ta = new Date(a.joinedAt || a.createdAt || 0).getTime();
      const tb = new Date(b.joinedAt || b.createdAt || 0).getTime();
      return tb - ta;
    });
  }, [members]);

  const filteredMembers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return sortedMembers.filter((m) => {
      const matchesSearch =
        !q ||
        (m.name || '').toLowerCase().includes(q) ||
        (m.email || '').toLowerCase().includes(q) ||
        (m.phone || '').toLowerCase().includes(q) ||
        (m.residence || '').toLowerCase().includes(q) ||
        (m.department || '').toLowerCase().includes(q);

      const matchesStatus =
        statusFilter === 'all'
          ? true
          : statusFilter === 'new'
            ? isRecentSignup(m.joinedAt || m.createdAt)
            : (m.status || '').toLowerCase() === statusFilter.toLowerCase();

      const matchesDept = deptFilter === 'All Departments' || m.department === deptFilter;

      return matchesSearch && matchesStatus && matchesDept;
    });
  }, [sortedMembers, search, statusFilter, deptFilter]);

  const activeCount = useMemo(() => members.filter((m) => m.status === 'Active').length, [members]);
  const inactiveCount = useMemo(() => members.filter((m) => m.status === 'Inactive').length, [members]);
  const newThisWeekCount = useMemo(
    () => members.filter((m) => isRecentSignup(m.joinedAt || m.createdAt)).length,
    [members]
  );

  const hasActiveFilters = search.trim() !== '' || statusFilter !== 'all' || deptFilter !== 'All Departments';

  const resetFilters = () => {
    setSearch('');
    setStatusFilter('all');
    setDeptFilter('All Departments');
  };

  const handleExportCsv = () => {
    const escapeCsv = (val) => `"${String(val || '').replace(/"/g, '""')}"`;
    const headers = ['Name', 'Email', 'Phone', 'Department', 'Residence', 'Role', 'Auth Provider', 'Status', 'Joined', 'Last Login'];
    const rows = filteredMembers.map((m) => [
      m.name,
      m.email,
      m.phone,
      m.department || 'General',
      m.residence || 'Kenya',
      m.role || 'Member',
      m.authProvider === 'google' ? 'Google' : 'Email',
      m.status || 'Active',
      m.joinedAt ? new Date(m.joinedAt).toISOString() : '',
      m.lastLoginAt ? new Date(m.lastLoginAt).toISOString() : ''
    ]);
    const csv = [headers, ...rows].map((row) => row.map(escapeCsv).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `pag-ngungo-members-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleOnboardSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await fetch('/api/members', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(onboardForm)
      });
      const data = await res.json();

      if (res.ok && data.success) {
        showNotification('success', `Member "${data.member.name}" successfully onboarded!`);
        setOnboardModalOpen(false);
        setOnboardForm({
          name: '',
          email: '',
          phone: '',
          department: 'Praise and Worship',
          residence: '',
          role: 'Member',
          status: 'Active',
          password: ''
        });
        fetchMembers();
      } else {
        showNotification('error', data.message || 'Failed to onboard member.');
      }
    } catch {
      showNotification('error', 'Network error while onboarding member.');
    } finally {
      setSubmitting(false);
    }
  };

  const openEditModal = (member) => {
    setSelectedMember(member);
    setEditForm({
      name: member.name || '',
      email: member.email || '',
      phone: member.phone || '',
      department: member.department || 'Praise and Worship',
      residence: member.residence || '',
      role: member.role || 'Member',
      status: member.status || 'Active',
      newPassword: ''
    });
    setEditModalOpen(true);
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    if (!selectedMember) return;
    setSubmitting(true);

    try {
      const res = await fetch(`/api/members/${selectedMember._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...editForm, notifyMember: true })
      });
      const data = await res.json();

      if (res.ok && data.success) {
        showNotification('success', `Details for "${data.member.name}" updated successfully.`);
        setEditModalOpen(false);
        fetchMembers();
      } else {
        showNotification('error', data.message || 'Failed to update member.');
      }
    } catch {
      showNotification('error', 'Error updating member details.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleStatus = async (member) => {
    const nextStatus = member.status === 'Active' ? 'Inactive' : 'Active';
    try {
      const res = await fetch(`/api/members/${member._id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus })
      });
      if (res.ok) {
        showNotification('success', `${member.name} status changed to ${nextStatus}.`);
        fetchMembers();
      }
    } catch {
      showNotification('error', 'Could not update status.');
    }
  };

  const handleDeleteMember = async (member) => {
    if (!window.confirm(`Are you sure you want to remove ${member.name} from the directory?`)) return;

    try {
      const res = await fetch(`/api/members/${member._id}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        showNotification('success', `Member ${member.name} has been removed.`);
        fetchMembers();
      }
    } catch {
      showNotification('error', 'Could not remove member.');
    }
  };

  const kpiCards = [
    {
      key: 'all',
      label: 'Total Members',
      hint: 'View complete directory',
      count: members.length,
      icon: Users,
      accent: '#E87D1E',
      bgActive: 'rgba(232,125,30,0.06)',
      iconBg: 'rgba(232,125,30,0.12)',
      active: statusFilter === 'all' && deptFilter === 'All Departments' && !search
    },
    {
      key: 'active',
      label: 'Active Accounts',
      hint: `${members.length ? Math.round((activeCount / members.length) * 100) : 0}% of congregation`,
      count: activeCount,
      icon: CheckCircle2,
      accent: '#10B981',
      bgActive: 'rgba(16,185,129,0.06)',
      iconBg: 'rgba(16,185,129,0.12)',
      active: statusFilter === 'active'
    },
    {
      key: 'new',
      label: 'New This Week',
      hint: 'Joined in last 7 days',
      count: newThisWeekCount,
      icon: Sparkles,
      accent: '#2563EB',
      bgActive: 'rgba(37,99,235,0.05)',
      iconBg: 'rgba(37,99,235,0.1)',
      active: statusFilter === 'new'
    },
    {
      key: 'inactive',
      label: 'Inactive Accounts',
      hint: 'Paused or archived',
      count: inactiveCount,
      icon: XCircle,
      accent: '#EF4444',
      bgActive: 'rgba(239,68,68,0.05)',
      iconBg: 'rgba(239,68,68,0.1)',
      active: statusFilter === 'inactive'
    }
  ];

  return (
    <div style={{ width: '100%' }}>
      {/* Page Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '24px',
          flexWrap: 'wrap',
          gap: '16px'
        }}
      >
        <div>
          <h1 className="admin-page-title" style={{ margin: 0, fontSize: '1.6rem' }}>
            Member Management &amp; Directory
          </h1>
          <p style={{ color: '#64748b', margin: '4px 0 0', fontSize: '0.88rem' }}>
            Manage congregation profiles, ministry assignments, onboarding, and account status.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
          <button
            onClick={handleExportCsv}
            disabled={filteredMembers.length === 0}
            title="Export current list to CSV"
            style={{
              padding: '9px 14px',
              backgroundColor: '#ffffff',
              border: '1.5px solid #e2e8f0',
              borderRadius: '8px',
              cursor: filteredMembers.length === 0 ? 'not-allowed' : 'pointer',
              color: '#334155',
              fontSize: '0.86rem',
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px'
            }}
          >
            <Download size={15} color="#64748b" />
            <span>Export CSV</span>
          </button>

          <button
            onClick={fetchMembers}
            title="Refresh Member List"
            style={{
              padding: '9px 12px',
              backgroundColor: '#ffffff',
              border: '1.5px solid #e2e8f0',
              borderRadius: '8px',
              cursor: 'pointer',
              color: '#64748b',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <RefreshCw size={16} />
          </button>

          <button
            onClick={() => setOnboardModalOpen(true)}
            style={{
              backgroundColor: '#E87D1E',
              color: '#ffffff',
              border: 'none',
              padding: '9px 18px',
              borderRadius: '8px',
              fontWeight: 600,
              fontSize: '0.88rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(232, 125, 30, 0.25)'
            }}
          >
            <UserPlus size={17} />
            <span>Onboard New Member</span>
          </button>
        </div>
      </div>

      {/* Notification Toast */}
      {notification && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '12px 18px',
            marginBottom: '20px',
            borderRadius: '10px',
            backgroundColor: notification.type === 'success' ? '#f0fdf4' : '#fef2f2',
            border: `1px solid ${notification.type === 'success' ? '#bbf7d0' : '#fecaca'}`,
            color: notification.type === 'success' ? '#166534' : '#dc2626',
            fontSize: '0.88rem',
            fontWeight: 600
          }}
        >
          {notification.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
          <span>{notification.message}</span>
        </div>
      )}

      {/* 4 Summary KPI Filter Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
          gap: '16px',
          marginBottom: '22px'
        }}
      >
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.key}
              onClick={() => {
                if (card.key === 'all') {
                  resetFilters();
                } else {
                  setStatusFilter(card.key);
                  setDeptFilter('All Departments');
                }
              }}
              style={{
                background: card.active ? card.bgActive : '#ffffff',
                padding: '18px 20px',
                borderRadius: '12px',
                border: card.active ? `2px solid ${card.accent}` : '1px solid #e2e8f0',
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                cursor: 'pointer',
                textAlign: 'left',
                fontFamily: 'inherit',
                boxShadow: card.active ? '0 4px 14px rgba(15, 23, 42, 0.05)' : '0 1px 3px rgba(15, 23, 42, 0.02)',
                transition: 'border-color 0.2s, box-shadow 0.2s'
              }}
            >
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '10px',
                  backgroundColor: card.iconBg,
                  color: card.accent,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}
              >
                <Icon size={21} />
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: '1.45rem', fontWeight: 800, color: '#1e293b', lineHeight: 1.15 }}>
                  {card.count}
                </div>
                <div style={{ fontSize: '0.82rem', color: '#475569', fontWeight: 700, marginTop: '2px' }}>
                  {card.label}
                </div>
                <div style={{ fontSize: '0.73rem', color: card.accent, fontWeight: 600, marginTop: '2px' }}>
                  {card.hint}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Organized Search, Filters & Directory Card */}
      <div
        style={{
          background: '#ffffff',
          borderRadius: '14px',
          border: '1px solid #e2e8f0',
          boxShadow: '0 2px 10px rgba(15, 23, 42, 0.03)',
          overflow: 'hidden'
        }}
      >
        {/* Filter Toolbar */}
        <div
          style={{
            padding: '16px 20px',
            borderBottom: '1px solid #f1f5f9',
            display: 'flex',
            gap: '12px',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: '#ffffff'
          }}
        >
          {/* Flex-aligned Search Input (prevents any icon-text overlap) */}
          <div
            style={{
              flex: '1 1 280px',
              minWidth: '220px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '0 12px',
              height: '40px',
              borderRadius: '9px',
              border: `1.5px solid ${searchFocused ? '#E87D1E' : '#e2e8f0'}`,
              backgroundColor: searchFocused ? '#ffffff' : '#f8fafc',
              transition: 'border-color 0.2s, background-color 0.2s'
            }}
          >
            <Search size={16} color={searchFocused ? '#E87D1E' : '#94a3b8'} style={{ flexShrink: 0 }} />
            <input
              className="admin-inline-input"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              placeholder="Search by name, email, phone, location..."
              style={{
                flex: 1,
                minWidth: 0,
                border: 'none',
                outline: 'none',
                background: 'transparent',
                fontSize: '0.88rem',
                color: '#1e293b',
                padding: 0,
                margin: 0
              }}
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                title="Clear search"
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: '#94a3b8',
                  padding: '2px',
                  display: 'flex',
                  alignItems: 'center',
                  flexShrink: 0
                }}
              >
                <X size={15} />
              </button>
            )}
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              style={{
                height: '40px',
                padding: '0 12px',
                borderRadius: '9px',
                border: '1.5px solid #e2e8f0',
                outline: 'none',
                fontSize: '0.85rem',
                fontWeight: 500,
                color: '#334155',
                backgroundColor: '#ffffff',
                cursor: 'pointer'
              }}
            >
              <option value="all">All Statuses</option>
              <option value="active">Active Only</option>
              <option value="new">New (Last 7 Days)</option>
              <option value="inactive">Inactive Only</option>
            </select>

            <select
              value={deptFilter}
              onChange={(e) => setDeptFilter(e.target.value)}
              style={{
                height: '40px',
                padding: '0 12px',
                borderRadius: '9px',
                border: '1.5px solid #e2e8f0',
                outline: 'none',
                fontSize: '0.85rem',
                fontWeight: 500,
                color: '#334155',
                backgroundColor: '#ffffff',
                cursor: 'pointer'
              }}
            >
              {DEPARTMENTS.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                style={{
                  height: '40px',
                  padding: '0 12px',
                  borderRadius: '9px',
                  border: '1px solid #fed7aa',
                  backgroundColor: '#fff7ed',
                  color: '#c2410c',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px'
                }}
              >
                <RotateCcw size={13} />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Result Count Strip */}
        <div
          style={{
            padding: '10px 20px',
            backgroundColor: '#f8fafc',
            borderBottom: '1px solid #e2e8f0',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '0.78rem',
            color: '#64748b'
          }}
        >
          <span>
            Showing <strong style={{ color: '#1e293b' }}>{filteredMembers.length}</strong> of{' '}
            <strong style={{ color: '#1e293b' }}>{members.length}</strong> members
          </span>
          <span>Click any status badge to toggle Active / Inactive</span>
        </div>

        {/* Table */}
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: '#f8fafc', borderBottom: '1.5px solid #e2e8f0' }}>
                <th style={{ padding: '12px 12px 12px 18px', color: '#64748b', fontSize: '0.73rem', fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
                  Member
                </th>
                <th style={{ padding: '12px 12px', color: '#64748b', fontSize: '0.73rem', fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
                  Contact Info
                </th>
                <th style={{ padding: '12px 12px', color: '#64748b', fontSize: '0.73rem', fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
                  Department
                </th>
                <th style={{ padding: '12px 12px', color: '#64748b', fontSize: '0.73rem', fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
                  Residence
                </th>
                <th style={{ padding: '12px 12px', color: '#64748b', fontSize: '0.73rem', fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
                  Status
                </th>
                <th style={{ padding: '12px 12px', color: '#64748b', fontSize: '0.73rem', fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
                  Joined &amp; Login
                </th>
                <th style={{ padding: '12px 18px 12px 12px', color: '#64748b', fontSize: '0.73rem', fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase', whiteSpace: 'nowrap', textAlign: 'right' }}>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={7} style={{ padding: '44px', textAlign: 'center', color: '#94a3b8', fontSize: '0.9rem' }}>
                    Loading member directory...
                  </td>
                </tr>
              ) : filteredMembers.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ padding: '44px', textAlign: 'center', color: '#94a3b8', fontSize: '0.9rem' }}>
                    No members found matching your search or filters.
                  </td>
                </tr>
              ) : (
                filteredMembers.map((member) => {
                  const isNew = isRecentSignup(member.joinedAt || member.createdAt);
                  const deptStyle = getDepartmentBadgeStyle(member.department);

                  return (
                    <tr
                      key={member._id}
                      style={{ borderBottom: '1px solid #f1f5f9', transition: 'background-color 0.15s' }}
                      onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#fffdfa'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
                    >
                      {/* Member Name */}
                      <td style={{ padding: '13px 12px 13px 18px', whiteSpace: 'nowrap' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <div
                            style={{
                              width: '36px',
                              height: '36px',
                              borderRadius: '50%',
                              backgroundColor: '#fff7ed',
                              border: '1.5px solid #fed7aa',
                              color: '#E87D1E',
                              fontWeight: 700,
                              fontSize: '0.8rem',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              flexShrink: 0
                            }}
                          >
                            {member.name ? member.name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase() : 'M'}
                          </div>
                          <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                              <span style={{ fontWeight: 700, color: '#1e293b', fontSize: '0.88rem', textTransform: 'capitalize' }}>
                                {member.name}
                              </span>
                              {isNew && (
                                <span
                                  style={{
                                    fontSize: '0.62rem',
                                    fontWeight: 700,
                                    padding: '1px 6px',
                                    borderRadius: '999px',
                                    backgroundColor: '#fff7ed',
                                    color: '#c2410c',
                                    border: '1px solid #fed7aa'
                                  }}
                                >
                                  NEW
                                </span>
                              )}
                            </div>
                            <div style={{ fontSize: '0.73rem', color: '#94a3b8', marginTop: '1px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                              <span>{member.role || 'Member'}</span>
                              {member.authProvider === 'google' && (
                                <span
                                  style={{
                                    fontSize: '0.62rem',
                                    fontWeight: 700,
                                    padding: '1px 6px',
                                    borderRadius: '999px',
                                    backgroundColor: '#eff6ff',
                                    color: '#1d4ed8',
                                    border: '1px solid #bfdbfe'
                                  }}
                                >
                                  Google
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Contact */}
                      <td style={{ padding: '13px 12px', maxWidth: '230px' }}>
                        <div style={{ fontSize: '0.82rem', color: '#334155', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                          <a
                            href={`mailto:${member.email}`}
                            title={member.email}
                            style={{
                              color: '#c2410c',
                              textDecoration: 'none',
                              fontWeight: 500,
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '5px',
                              maxWidth: '100%'
                            }}
                          >
                            <Mail size={12} color="#94a3b8" style={{ flexShrink: 0 }} />
                            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                              {member.email}
                            </span>
                          </a>
                          {member.phone && (
                            <span style={{ color: '#64748b', fontSize: '0.77rem', display: 'inline-flex', alignItems: 'center', gap: '5px', whiteSpace: 'nowrap' }}>
                              <Phone size={11} color="#94a3b8" style={{ flexShrink: 0 }} />
                              <span>{member.phone}</span>
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Department */}
                      <td style={{ padding: '13px 12px', whiteSpace: 'nowrap' }}>
                        <span
                          style={{
                            display: 'inline-block',
                            padding: '4px 10px',
                            borderRadius: '999px',
                            backgroundColor: deptStyle.bg,
                            border: `1px solid ${deptStyle.border}`,
                            color: deptStyle.color,
                            fontSize: '0.76rem',
                            fontWeight: 600,
                            whiteSpace: 'nowrap'
                          }}
                        >
                          {member.department || 'General'}
                        </span>
                      </td>

                      {/* Residence */}
                      <td style={{ padding: '13px 12px', color: '#64748b', fontSize: '0.82rem', whiteSpace: 'nowrap' }}>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', textTransform: 'capitalize' }}>
                          <MapPin size={12} color="#94a3b8" />
                          <span>{member.residence || 'Kenya'}</span>
                        </div>
                      </td>

                      {/* Status */}
                      <td style={{ padding: '13px 12px', whiteSpace: 'nowrap' }}>
                        <button
                          onClick={() => handleToggleStatus(member)}
                          title="Click to toggle status"
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px',
                            padding: '4px 10px',
                            borderRadius: '999px',
                            border: member.status === 'Active' ? '1px solid #bbf7d0' : '1px solid #fecaca',
                            backgroundColor: member.status === 'Active' ? '#f0fdf4' : '#fef2f2',
                            color: member.status === 'Active' ? '#166534' : '#dc2626',
                            fontSize: '0.74rem',
                            fontWeight: 700,
                            cursor: 'pointer',
                            whiteSpace: 'nowrap'
                          }}
                        >
                          {member.status === 'Active' ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                          <span>{member.status || 'Active'}</span>
                        </button>
                      </td>

                      {/* Joined & Last Login Date/Time */}
                      <td style={{ padding: '13px 12px', color: '#64748b', fontSize: '0.76rem', whiteSpace: 'nowrap' }}>
                        <div style={{ color: '#334155', fontWeight: 500 }}>
                          {formatDateTime(member.joinedAt) || 'Recently'}
                        </div>
                        {member.lastLoginAt && (
                          <div style={{ fontSize: '0.7rem', color: '#10B981', fontWeight: 600, marginTop: '2px' }}>
                            Login: {formatDateTime(member.lastLoginAt)}
                          </div>
                        )}
                      </td>

                      {/* Actions */}
                      <td style={{ padding: '13px 18px 13px 12px', textAlign: 'right', whiteSpace: 'nowrap' }}>
                        <div style={{ display: 'inline-flex', gap: '6px', alignItems: 'center' }}>
                          <button
                            onClick={() => openEditModal(member)}
                            title="Edit Member Details"
                            style={{
                              padding: '5px 10px',
                              borderRadius: '7px',
                              border: '1px solid #cbd5e1',
                              background: '#ffffff',
                              color: '#334155',
                              cursor: 'pointer',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px',
                              fontSize: '0.78rem',
                              fontWeight: 600
                            }}
                          >
                            <Edit3 size={13} color="#E87D1E" />
                            <span>Edit</span>
                          </button>

                          <button
                            onClick={() => handleDeleteMember(member)}
                            title="Delete Member"
                            style={{
                              padding: '6px 7px',
                              borderRadius: '7px',
                              border: '1px solid #fecaca',
                              background: '#fef2f2',
                              color: '#ef4444',
                              cursor: 'pointer',
                              display: 'inline-flex',
                              alignItems: 'center'
                            }}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── ONBOARD NEW MEMBER MODAL ── */}
      {onboardModalOpen && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(15, 23, 42, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            padding: '1rem'
          }}
        >
          <div
            style={{
              background: '#ffffff',
              borderRadius: '16px',
              width: '100%',
              maxWidth: '520px',
              boxShadow: '0 20px 40px rgba(0,0,0,0.18)',
              border: '1.5px solid #fed7aa',
              overflow: 'hidden'
            }}
          >
            <div
              style={{
                padding: '18px 24px',
                borderBottom: '1px solid #f1f5f9',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                backgroundColor: '#fff7ed'
              }}
            >
              <div>
                <h3 style={{ margin: 0, color: '#1e293b', fontSize: '1.2rem', fontWeight: 800 }}>
                  Onboard New Member
                </h3>
                <p style={{ margin: '2px 0 0', color: '#64748b', fontSize: '0.82rem' }}>
                  Register a new active member into the PAG Ngungo database.
                </p>
              </div>
              <button
                onClick={() => setOnboardModalOpen(false)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleOnboardSubmit} style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.85rem', fontWeight: 600, color: '#334155' }}>Full Name *</label>
                <input
                  type="text"
                  required
                  value={onboardForm.name}
                  onChange={(e) => setOnboardForm({ ...onboardForm, name: e.target.value })}
                  placeholder="e.g. Grace Wanjiku"
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.85rem', fontWeight: 600, color: '#334155' }}>Email Address *</label>
                <input
                  type="email"
                  required
                  value={onboardForm.email}
                  onChange={(e) => setOnboardForm({ ...onboardForm, email: e.target.value })}
                  placeholder="grace.wanjiku@gmail.com"
                  style={inputStyle}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.85rem', fontWeight: 600, color: '#334155' }}>Phone Number</label>
                  <input
                    type="tel"
                    value={onboardForm.phone}
                    onChange={(e) => setOnboardForm({ ...onboardForm, phone: e.target.value })}
                    placeholder="+254 712..."
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.85rem', fontWeight: 600, color: '#334155' }}>Residence / Area</label>
                  <input
                    type="text"
                    value={onboardForm.residence}
                    onChange={(e) => setOnboardForm({ ...onboardForm, residence: e.target.value })}
                    placeholder="e.g. Ngungo, Mbeere"
                    style={inputStyle}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.85rem', fontWeight: 600, color: '#334155' }}>Department</label>
                  <select
                    value={onboardForm.department}
                    onChange={(e) => setOnboardForm({ ...onboardForm, department: e.target.value })}
                    style={inputStyle}
                  >
                    {DEPARTMENTS.filter((d) => d !== 'All Departments').map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.85rem', fontWeight: 600, color: '#334155' }}>Status</label>
                  <select
                    value={onboardForm.status}
                    onChange={(e) => setOnboardForm({ ...onboardForm, status: e.target.value })}
                    style={inputStyle}
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.85rem', fontWeight: 600, color: '#334155' }}>
                  Initial Password (Optional)
                </label>
                <input
                  type="password"
                  value={onboardForm.password}
                  onChange={(e) => setOnboardForm({ ...onboardForm, password: e.target.value })}
                  placeholder="Defaults to: PAGmember2026"
                  style={inputStyle}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
                <button
                  type="button"
                  onClick={() => setOnboardModalOpen(false)}
                  style={{ padding: '9px 16px', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#fff', color: '#64748b', fontWeight: 600, cursor: 'pointer' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  style={{
                    padding: '9px 18px',
                    borderRadius: '8px',
                    border: 'none',
                    background: '#E87D1E',
                    color: '#fff',
                    fontWeight: 700,
                    cursor: submitting ? 'not-allowed' : 'pointer',
                    boxShadow: '0 4px 12px rgba(232, 125, 30, 0.25)'
                  }}
                >
                  {submitting ? 'Onboarding...' : 'Onboard Member'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── EDIT MEMBER DETAILS MODAL ── */}
      {editModalOpen && selectedMember && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(15, 23, 42, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            padding: '1rem'
          }}
        >
          <div
            style={{
              background: '#ffffff',
              borderRadius: '16px',
              width: '100%',
              maxWidth: '520px',
              boxShadow: '0 20px 40px rgba(0,0,0,0.18)',
              border: '1.5px solid #fed7aa',
              overflow: 'hidden'
            }}
          >
            <div
              style={{
                padding: '18px 24px',
                borderBottom: '1px solid #f1f5f9',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                backgroundColor: '#fff7ed'
              }}
            >
              <div>
                <h3 style={{ margin: 0, color: '#1e293b', fontSize: '1.2rem', fontWeight: 800 }}>
                  Edit Member Details
                </h3>
                <p style={{ margin: '2px 0 0', color: '#64748b', fontSize: '0.82rem' }}>
                  Update contact information, ministry department, or account status.
                </p>
              </div>
              <button
                onClick={() => setEditModalOpen(false)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleEditSubmit} style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.85rem', fontWeight: 600, color: '#334155' }}>Full Name *</label>
                <input
                  type="text"
                  required
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.85rem', fontWeight: 600, color: '#334155' }}>Email Address *</label>
                <input
                  type="email"
                  required
                  value={editForm.email}
                  onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                  style={inputStyle}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.85rem', fontWeight: 600, color: '#334155' }}>Phone Number</label>
                  <input
                    type="tel"
                    value={editForm.phone}
                    onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.85rem', fontWeight: 600, color: '#334155' }}>Residence / Area</label>
                  <input
                    type="text"
                    value={editForm.residence}
                    onChange={(e) => setEditForm({ ...editForm, residence: e.target.value })}
                    style={inputStyle}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.85rem', fontWeight: 600, color: '#334155' }}>Department</label>
                  <select
                    value={editForm.department}
                    onChange={(e) => setEditForm({ ...editForm, department: e.target.value })}
                    style={inputStyle}
                  >
                    {DEPARTMENTS.filter((d) => d !== 'All Departments').map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.85rem', fontWeight: 600, color: '#334155' }}>Status</label>
                  <select
                    value={editForm.status}
                    onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}
                    style={inputStyle}
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>

              {/* Password Privacy Notice & Optional Reset */}
              <div
                style={{
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  padding: '12px 14px',
                  marginTop: '4px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#475569', fontSize: '0.82rem', fontWeight: 700, marginBottom: '6px' }}>
                  <EyeOff size={15} color="#E87D1E" />
                  <span>Password Security &amp; Privacy</span>
                </div>
                <p style={{ margin: '0 0 8px', fontSize: '0.78rem', color: '#64748b', lineHeight: 1.5 }}>
                  Member passwords are cryptographically hashed with bcrypt and cannot be viewed by administrators. To reset their password, enter a new one below:
                </p>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '0 10px',
                    height: '36px',
                    borderRadius: '6px',
                    border: '1.5px solid #cbd5e1',
                    backgroundColor: '#ffffff'
                  }}
                >
                  <Lock size={14} color="#94a3b8" style={{ flexShrink: 0 }} />
                  <input
                    className="admin-inline-input"
                    type="password"
                    value={editForm.newPassword}
                    onChange={(e) => setEditForm({ ...editForm, newPassword: e.target.value })}
                    placeholder="New password (leave blank to keep current)"
                    autoComplete="new-password"
                    style={{
                      flex: 1,
                      minWidth: 0,
                      border: 'none',
                      outline: 'none',
                      background: 'transparent',
                      fontSize: '0.84rem',
                      color: '#1e293b'
                    }}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
                <button
                  type="button"
                  onClick={() => setEditModalOpen(false)}
                  style={{ padding: '9px 16px', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#fff', color: '#64748b', fontWeight: 600, cursor: 'pointer' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  style={{
                    padding: '9px 18px',
                    borderRadius: '8px',
                    border: 'none',
                    background: '#E87D1E',
                    color: '#fff',
                    fontWeight: 700,
                    cursor: submitting ? 'not-allowed' : 'pointer',
                    boxShadow: '0 4px 12px rgba(232, 125, 30, 0.25)'
                  }}
                >
                  {submitting ? 'Saving...' : 'Save Member Details'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminMembers;
