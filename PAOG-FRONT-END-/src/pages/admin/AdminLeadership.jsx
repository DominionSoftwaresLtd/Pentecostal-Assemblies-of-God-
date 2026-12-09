import React, { useState, useEffect, useRef } from 'react';
import {
  Plus,
  Edit2,
  Trash2,
  Save,
  X,
  Upload,
  Shield,
  User,
  ZoomIn,
  RotateCcw
} from 'lucide-react';
import bishopPhoto from '../../assets/Bishop Clement Simba Overseer.jpg';

const API_BASE = '/api/leadership';

const DEPARTMENTS = [
  'District Executive',
  'Ngungo Assembly Council',
  'District Pastors',
  'Women Department',
  'Men Department',
  'Youth Department',
  'Sunday School Department',
  'Praise and Worship',
  'Instrumentalist Ministry',
  'Choir Ministry',
  'Ushering Ministry'
];

const ROLES = [
  'Bishop & District Overseer',
  'Deacon',
  'Treasurer',
  'District Layman',
  'District Clerk',
  'District Secretary & Pastor',
  'District Treasurer',
  'Pastor',
  'Department Leader',
  'Ministry Leader'
];

const BLANK_FORM = {
  name: '',
  role: '',
  department: 'Ngungo Assembly Council',
  email: '',
  phone: '',
  bio: '',
  status: 'Active Leadership',
  order: '',
  imageZoom: 1,
  imagePosX: 50,
  imagePosY: 15
};

const resolveLeaderImg = (leader) => {
  const raw = leader?.image || '';
  if (!raw) {
    const isBishop =
      leader?._id === 'ldr-1' ||
      (leader?.name && leader.name.toLowerCase().includes('clement simba'));
    return isBishop ? bishopPhoto : '';
  }
  if (raw.startsWith('http://') || raw.startsWith('https://') || raw.startsWith('data:') || raw.startsWith('blob:') || raw.startsWith('/assets')) {
    return raw;
  }
  const clean = raw.startsWith('/') ? raw : `/${raw}`;
  const apiUrl = import.meta.env.VITE_API_URL || '';
  return apiUrl ? `${apiUrl.replace(/\/$/, '')}${clean}` : clean;
};

const getPortraitImgStyle = (zoom = 1, posX = 50, posY = 15) => ({
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  objectPosition: `${posX}% ${posY}%`,
  transform: `scale(${zoom})`,
  transformOrigin: `${posX}% ${posY}%`,
  display: 'block'
});

const AdminLeadership = () => {
  const [leaders, setLeaders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [form, setForm] = useState(BLANK_FORM);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [removeImage, setRemoveImage] = useState(false);
  const [toast, setToast] = useState(null);
  const [members, setMembers] = useState([]);
  const fileInputRef = useRef(null);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  const fetchLeaders = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}?_t=${Date.now()}`, { cache: 'no-store' });
      const data = await res.json();
      if (data.success) setLeaders(data.leaders || []);
    } catch {
      showToast('Failed to load leadership team.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const fetchMembers = async () => {
    try {
      const res = await fetch('/api/members');
      const data = await res.json();
      if (Array.isArray(data)) setMembers(data);
      else if (data?.members) setMembers(data.members);
    } catch {}
  };

  useEffect(() => {
    fetchLeaders();
    fetchMembers();
  }, []);

  const openNew = () => {
    setEditTarget(null);
    setForm({ ...BLANK_FORM, order: String(leaders.length + 1) });
    setImageFile(null);
    setImagePreview('');
    setRemoveImage(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
    setShowForm(true);
  };

  const openEdit = (leader) => {
    setEditTarget(leader._id);
    setForm({
      name: leader.name || '',
      role: leader.role || '',
      department: leader.department || '',
      email: leader.email || '',
      phone: leader.phone || '',
      bio: leader.bio || '',
      status: leader.status || 'Active Leadership',
      order: String(leader.order || ''),
      member_id: leader.member_id || '',
      imageZoom: Number(leader.imageZoom) || 1,
      imagePosX: leader.imagePosX !== undefined ? Number(leader.imagePosX) : 50,
      imagePosY: leader.imagePosY !== undefined ? Number(leader.imagePosY) : 15
    });
    setImageFile(null);
    setImagePreview(resolveLeaderImg(leader));
    setRemoveImage(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditTarget(null);
    setImageFile(null);
    setImagePreview('');
    setRemoveImage(false);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setRemoveImage(false);
    const reader = new FileReader();
    reader.onloadend = () => setImagePreview(reader.result);
    reader.readAsDataURL(file);
  };

  const handleClearImage = () => {
    setImageFile(null);
    setImagePreview('');
    setRemoveImage(true);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleResetCrop = () => {
    setForm((prev) => ({ ...prev, imageZoom: 1, imagePosX: 50, imagePosY: 15 }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return showToast('Name is required.', 'error');
    setSaving(true);

    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => {
      if (v !== undefined && v !== null) fd.append(k, String(v));
    });
    if (removeImage) fd.append('removeImage', 'true');
    if (imageFile) fd.append('image', imageFile);

    try {
      const url = editTarget ? `${API_BASE}/${editTarget}` : API_BASE;
      const method = editTarget ? 'PUT' : 'POST';
      const res = await fetch(url, { method, body: fd });
      const data = await res.json();
      if (data.success) {
        showToast(data.message || (editTarget ? 'Updated successfully!' : 'Added successfully!'));
        closeForm();
        await fetchLeaders();
      } else {
        showToast(data.message || 'Save failed.', 'error');
      }
    } catch {
      showToast('Network error. Check the backend is running.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Remove ${name} from the leadership team?`)) return;
    setDeleting(id);
    try {
      const res = await fetch(`${API_BASE}/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        showToast(`${name} removed from leadership.`);
        await fetchLeaders();
      } else {
        showToast(data.message || 'Delete failed.', 'error');
      }
    } catch {
      showToast('Network error.', 'error');
    } finally {
      setDeleting(null);
    }
  };

  return (
    <div style={{ width: '100%', padding: '0 0 60px' }}>
      {/* Toast */}
      {toast && (
        <div
          style={{
            position: 'fixed',
            top: '80px',
            right: '24px',
            zIndex: 9999,
            background: toast.type === 'error' ? '#dc2626' : '#10B981',
            color: '#fff',
            padding: '12px 22px',
            borderRadius: '10px',
            boxShadow: '0 6px 24px rgba(0,0,0,0.18)',
            fontSize: '0.9rem',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}
        >
          {toast.type === 'error' ? <X size={16} /> : <Save size={16} />}
          {toast.msg}
        </div>
      )}

      {/* Header Row */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '24px',
          flexWrap: 'wrap',
          gap: '12px'
        }}
      >
        <div>
          <h1 className="admin-page-title" style={{ margin: 0 }}>Leadership Council</h1>
          <p style={{ color: '#64748b', margin: '4px 0 0', fontSize: '0.88rem' }}>
            Edit names, roles, descriptions, and adjust portrait photo zoom &amp; framing for the Leadership page.
          </p>
        </div>
        <button
          onClick={openNew}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: '#E87D1E',
            color: '#fff',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '8px',
            fontWeight: 700,
            fontSize: '0.9rem',
            cursor: 'pointer',
            boxShadow: '0 2px 10px rgba(232,125,30,0.3)'
          }}
        >
          <Plus size={18} /> Add Leader
        </button>
      </div>

      {/* Add/Edit Form Modal */}
      {showForm && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.55)',
            backdropFilter: 'blur(3px)',
            zIndex: 2000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
            overflowY: 'auto'
          }}
        >
          <div
            style={{
              background: '#fff',
              borderRadius: '16px',
              width: '100%',
              maxWidth: '680px',
              maxHeight: '92vh',
              overflowY: 'auto',
              boxShadow: '0 20px 60px rgba(0,0,0,0.25)'
            }}
          >
            <div
              style={{
                padding: '18px 24px',
                borderBottom: '1px solid #e2e8f0',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: '#fff7ed'
              }}
            >
              <h2 style={{ margin: 0, fontSize: '1.18rem', fontWeight: 800, color: '#1e293b' }}>
                {editTarget ? 'Edit Leader Profile & Photo Fit' : 'Add New Leader'}
              </h2>
              <button onClick={closeForm} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}>
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleSubmit} style={{ padding: '22px 24px' }}>
              {/* Portrait Box Preview + Zoom/Position Controls */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '170px 1fr',
                  gap: '18px',
                  alignItems: 'center',
                  padding: '16px',
                  borderRadius: '12px',
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  marginBottom: '18px'
                }}
              >
                {/* Exact Allocated Portrait Slot Preview (aspect-ratio 4 / 4.5) */}
                <div>
                  <div
                    onClick={() => fileInputRef.current && fileInputRef.current.click()}
                    title="Click to upload photo"
                    style={{
                      width: '100%',
                      aspectRatio: '4 / 4.5',
                      borderRadius: '10px',
                      overflow: 'hidden',
                      border: '2px solid #E87D1E',
                      background: '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      position: 'relative',
                      cursor: 'pointer'
                    }}
                  >
                    {imagePreview ? (
                      <img
                        src={imagePreview}
                        alt="Portrait Preview"
                        style={getPortraitImgStyle(form.imageZoom, form.imagePosX, form.imagePosY)}
                      />
                    ) : (
                      <div style={{ textAlign: 'center', color: '#94a3b8', padding: '12px' }}>
                        <User size={36} style={{ margin: '0 auto 6px', display: 'block' }} />
                        <span style={{ fontSize: '0.72rem', fontWeight: 600 }}>Portrait Box (4:4.5)</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Upload + Zoom & Fit Controls */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      style={{ display: 'none' }}
                      onChange={handleImageChange}
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current && fileInputRef.current.click()}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '8px 14px',
                        borderRadius: '8px',
                        border: '1.5px solid #cbd5e1',
                        background: '#ffffff',
                        color: '#1e293b',
                        fontSize: '0.82rem',
                        fontWeight: 600,
                        cursor: 'pointer'
                      }}
                    >
                      <Upload size={14} color="#E87D1E" />
                      <span>{imagePreview ? 'Change Photo' : 'Upload Photo'}</span>
                    </button>

                    {imagePreview && (
                      <>
                        <button
                          type="button"
                          onClick={handleResetCrop}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '5px',
                            padding: '8px 11px',
                            borderRadius: '8px',
                            border: '1px solid #cbd5e1',
                            background: '#ffffff',
                            color: '#475569',
                            fontSize: '0.78rem',
                            fontWeight: 600,
                            cursor: 'pointer'
                          }}
                        >
                          <RotateCcw size={13} />
                          <span>Reset Fit</span>
                        </button>

                        <button
                          type="button"
                          onClick={handleClearImage}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '5px',
                            padding: '8px 11px',
                            borderRadius: '8px',
                            border: '1px solid #fecaca',
                            background: '#fef2f2',
                            color: '#dc2626',
                            fontSize: '0.78rem',
                            fontWeight: 600,
                            cursor: 'pointer'
                          }}
                        >
                          <X size={13} />
                          <span>Remove</span>
                        </button>
                      </>
                    )}
                  </div>

                  {imagePreview ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '4px' }}>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: 600, color: '#475569', marginBottom: '2px' }}>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                            <ZoomIn size={12} color="#E87D1E" /> Zoom to Fit
                          </span>
                          <span>{Number(form.imageZoom).toFixed(2)}x</span>
                        </div>
                        <input
                          className="admin-inline-input"
                          type="range"
                          min="1"
                          max="2.5"
                          step="0.05"
                          value={form.imageZoom}
                          onChange={(e) => setForm({ ...form, imageZoom: Number(e.target.value) })}
                          style={{ width: '100%', accentColor: '#E87D1E' }}
                        />
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                        <div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.73rem', fontWeight: 600, color: '#64748b' }}>
                            <span>Left ↔ Right</span>
                            <span>{form.imagePosX}%</span>
                          </div>
                          <input
                            className="admin-inline-input"
                            type="range"
                            min="0"
                            max="100"
                            value={form.imagePosX}
                            onChange={(e) => setForm({ ...form, imagePosX: Number(e.target.value) })}
                            style={{ width: '100%', accentColor: '#E87D1E' }}
                          />
                        </div>

                        <div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.73rem', fontWeight: 600, color: '#64748b' }}>
                            <span>Top ↕ Bottom</span>
                            <span>{form.imagePosY}%</span>
                          </div>
                          <input
                            className="admin-inline-input"
                            type="range"
                            min="0"
                            max="100"
                            value={form.imagePosY}
                            onChange={(e) => setForm({ ...form, imagePosY: Number(e.target.value) })}
                            style={{ width: '100%', accentColor: '#E87D1E' }}
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <p style={{ margin: 0, fontSize: '0.78rem', color: '#64748b', lineHeight: 1.45 }}>
                      Upload a leader portrait (JPG, PNG, WebP). After selecting an image, you can zoom and position it to fit the box cleanly.
                    </p>
                  )}
                </div>
              </div>

              {/* Name & Role */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '14px' }}>
                <div>
                  <label style={{ fontSize: '0.82rem', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '6px' }}>
                    Full Name <span style={{ color: '#ef4444' }}>*</span>
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Bishop Rev. Clement Simba"
                    required
                    style={{ width: '100%', boxSizing: 'border-box' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.82rem', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '6px' }}>
                    Role / Title
                  </label>
                  <input
                    type="text"
                    list="leader-roles-list"
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                    placeholder="e.g. Pastor, Rwika Assembly"
                    style={{ width: '100%', boxSizing: 'border-box' }}
                  />
                  <datalist id="leader-roles-list">
                    {ROLES.map((r) => (
                      <option key={r} value={r} />
                    ))}
                  </datalist>
                </div>
              </div>

              {/* Department & Order */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '14px' }}>
                <div>
                  <label style={{ fontSize: '0.82rem', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '6px' }}>
                    Department / Section
                  </label>
                  <input
                    type="text"
                    list="leader-depts-list"
                    value={form.department}
                    onChange={(e) => setForm({ ...form, department: e.target.value })}
                    placeholder="e.g. District Executive"
                    style={{ width: '100%', boxSizing: 'border-box' }}
                  />
                  <datalist id="leader-depts-list">
                    {DEPARTMENTS.map((d) => (
                      <option key={d} value={d} />
                    ))}
                  </datalist>
                </div>
                <div>
                  <label style={{ fontSize: '0.82rem', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '6px' }}>
                    Display Order
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={form.order}
                    onChange={(e) => setForm({ ...form, order: e.target.value })}
                    placeholder="1, 2, 3..."
                    style={{ width: '100%', boxSizing: 'border-box' }}
                  />
                </div>
              </div>

              {/* Description / Bio */}
              <div style={{ marginBottom: '14px' }}>
                <label style={{ fontSize: '0.82rem', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '6px' }}>
                  Description / Ministry Bio
                </label>
                <textarea
                  value={form.bio}
                  onChange={(e) => setForm({ ...form, bio: e.target.value })}
                  rows={3}
                  placeholder="Describe this leader's role, assembly, and ministry calling..."
                  style={{ width: '100%', resize: 'vertical', boxSizing: 'border-box' }}
                />
              </div>

              {/* Email & Phone */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '16px' }}>
                <div>
                  <label style={{ fontSize: '0.82rem', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '6px' }}>Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="info@pagngungo.co.ke"
                    style={{ width: '100%', boxSizing: 'border-box' }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.82rem', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '6px' }}>Phone</label>
                  <input
                    type="text"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+254 720 140 213"
                    style={{ width: '100%', boxSizing: 'border-box' }}
                  />
                </div>
              </div>

              {/* Link to Member (optional) */}
              {members.length > 0 && (
                <div style={{ marginBottom: '18px', padding: '12px', background: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                  <label style={{ fontSize: '0.8rem', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '6px' }}>
                    Link to Member Account (optional)
                  </label>
                  <select
                    value={form.member_id || ''}
                    onChange={(e) => setForm({ ...form, member_id: e.target.value })}
                    style={{ width: '100%', boxSizing: 'border-box' }}
                  >
                    <option value="">— Not linked —</option>
                    {members.map((m) => (
                      <option key={m._id || m.id} value={m._id || m.id}>{m.name} ({m.email})</option>
                    ))}
                  </select>
                </div>
              )}

              {/* Actions */}
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  onClick={closeForm}
                  style={{
                    padding: '9px 18px',
                    borderRadius: '8px',
                    border: '1.5px solid #e2e8f0',
                    background: '#fff',
                    color: '#64748b',
                    fontWeight: 600,
                    cursor: 'pointer',
                    fontSize: '0.88rem'
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  style={{
                    padding: '9px 22px',
                    borderRadius: '8px',
                    background: saving ? '#94a3b8' : '#E87D1E',
                    color: '#fff',
                    border: 'none',
                    fontWeight: 700,
                    cursor: saving ? 'not-allowed' : 'pointer',
                    fontSize: '0.88rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  <Save size={15} />
                  <span>{saving ? 'Saving...' : editTarget ? 'Save Changes' : 'Add Leader'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Leadership Grid */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '60px', color: '#94a3b8' }}>
          Loading leadership council...
        </div>
      ) : leaders.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px', background: '#fff', borderRadius: '16px', border: '1px solid #e2e8f0', color: '#94a3b8' }}>
          <Shield size={46} style={{ display: 'block', margin: '0 auto 14px' }} />
          <p style={{ fontWeight: 600, margin: '0 0 8px', color: '#1e293b' }}>No leadership members yet</p>
          <p style={{ margin: 0, fontSize: '0.88rem' }}>Click "Add Leader" above to add leaders.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
          {leaders.map((leader, idx) => {
            const imgSrc = resolveLeaderImg(leader);
            return (
              <div
                key={leader._id || idx}
                style={{
                  background: '#fff',
                  borderRadius: '14px',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                {/* Portrait Header Box matching allocated website framing */}
                <div style={{ display: 'flex', gap: '14px', padding: '18px 18px 14px', borderBottom: '1px solid #f1f5f9', alignItems: 'center' }}>
                  <div
                    style={{
                      width: '72px',
                      height: '81px',
                      borderRadius: '10px',
                      overflow: 'hidden',
                      background: leader.color ? `linear-gradient(145deg, ${leader.color}dd, ${leader.color}66)` : '#E87D1E',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#fff',
                      fontWeight: 800,
                      fontSize: '1.15rem',
                      flexShrink: 0,
                      border: '1px solid #e2e8f0'
                    }}
                  >
                    {imgSrc ? (
                      <img
                        src={imgSrc}
                        alt={leader.name}
                        style={getPortraitImgStyle(leader.imageZoom ?? 1, leader.imagePosX ?? 50, leader.imagePosY ?? 15)}
                        onError={(e) => { e.currentTarget.style.display = 'none'; }}
                      />
                    ) : (
                      leader.initials || leader.name?.slice(0, 2).toUpperCase()
                    )}
                  </div>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div style={{ fontWeight: 800, color: '#1e293b', fontSize: '0.98rem', marginBottom: '4px', lineHeight: 1.3 }}>
                      {leader.name}
                    </div>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        padding: '2px 9px',
                        borderRadius: '999px',
                        background: 'rgba(232,125,30,0.1)',
                        color: '#c2410c',
                        fontSize: '0.73rem',
                        fontWeight: 700
                      }}
                    >
                      {leader.role || 'Leader'}
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div style={{ padding: '14px 18px', flex: 1 }}>
                  <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '6px' }}>
                    <span style={{ fontWeight: 600 }}>Dept: </span>{leader.department || '—'}
                  </div>
                  {leader.bio && (
                    <p style={{ fontSize: '0.82rem', color: '#475569', margin: 0, lineHeight: '1.5', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {leader.bio}
                    </p>
                  )}
                </div>

                {/* Actions */}
                <div style={{ padding: '11px 18px', borderTop: '1px solid #f1f5f9', display: 'flex', justifyContent: 'flex-end', gap: '8px', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.74rem', color: '#94a3b8', marginRight: 'auto' }}>#{leader.order || idx + 1}</span>
                  <button
                    onClick={() => openEdit(leader)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      padding: '6px 13px',
                      borderRadius: '6px',
                      border: '1px solid #cbd5e1',
                      background: '#ffffff',
                      color: '#334155',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      cursor: 'pointer'
                    }}
                  >
                    <Edit2 size={13} color="#E87D1E" /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(leader._id, leader.name)}
                    disabled={deleting === leader._id}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      padding: '6px 12px',
                      borderRadius: '6px',
                      border: '1px solid #fecaca',
                      background: '#fef2f2',
                      color: '#dc2626',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      cursor: deleting === leader._id ? 'not-allowed' : 'pointer'
                    }}
                  >
                    <Trash2 size={13} />
                    <span>{deleting === leader._id ? 'Removing...' : 'Remove'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default AdminLeadership;
