import React, { useState, useEffect, useRef } from 'react';
import {
  Images,
  Plus,
  Trash2,
  Edit3,
  ExternalLink,
  Link as LinkIcon,
  Calendar,
  Search,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  X,
  Upload,
  FolderOpen
} from 'lucide-react';
import defaultAlbumCover from '../../assets/galary 13.jpg';

const CATEGORIES = [
  'Sunday Worship',
  'Outreach & Missions',
  'Youth & Schools',
  'District Fellowship'
];

const resolveImageUrl = (url) => {
  if (!url) return defaultAlbumCover;
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('blob:') || url.startsWith('data:')) {
    return url;
  }
  const apiUrl = import.meta.env.VITE_API_URL || '';
  return apiUrl ? `${apiUrl.replace(/\/$/, '')}${url.startsWith('/') ? '' : '/'}${url}` : url;
};

const AdminGallery = () => {
  const [albums, setAlbums] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchFocused, setSearchFocused] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    date: '',
    category: 'Sunday Worship',
    photosLink: '',
    coverImageUrl: ''
  });

  const [thumbnailFile, setThumbnailFile] = useState(null);
  const [thumbnailPreview, setThumbnailPreview] = useState('');
  const fileInputRef = useRef(null);

  const fetchAlbums = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/gallery?_t=${Date.now()}`, { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        const list = Array.isArray(data) ? data : [];
        setAlbums(list);
        localStorage.setItem('kemt_gallery_cache', JSON.stringify(list));
      } else {
        throw new Error('Failed to fetch');
      }
    } catch {
      const cached = localStorage.getItem('kemt_gallery_cache');
      if (cached) {
        try {
          setAlbums(JSON.parse(cached));
        } catch {}
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAlbums();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setThumbnailFile(file);
      setThumbnailPreview(URL.createObjectURL(file));
    }
  };

  const handleOpenAdd = () => {
    setEditingId(null);
    setFormData({
      title: '',
      date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
      category: 'Sunday Worship',
      photosLink: '',
      coverImageUrl: ''
    });
    setThumbnailFile(null);
    setThumbnailPreview('');
    if (fileInputRef.current) fileInputRef.current.value = '';
    setShowModal(true);
  };

  const handleOpenEdit = (album) => {
    setEditingId(album._id);
    setFormData({
      title: album.title || '',
      date: album.date || '',
      category: album.category || 'Sunday Worship',
      photosLink: album.photosLink || '',
      coverImageUrl: album.coverImage && !album.coverImage.startsWith('/uploads/') ? album.coverImage : ''
    });
    setThumbnailFile(null);
    setThumbnailPreview(album.coverImage ? resolveImageUrl(album.coverImage) : '');
    if (fileInputRef.current) fileInputRef.current.value = '';
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingId(null);
    setThumbnailFile(null);
    setThumbnailPreview('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      setStatus({ type: 'error', message: 'Album title is required.' });
      return;
    }
    if (!formData.photosLink.trim()) {
      setStatus({ type: 'error', message: 'Google Photos link is required.' });
      return;
    }

    setSaving(true);
    setStatus({ type: '', message: '' });

    const data = new FormData();
    data.append('title', formData.title.trim());
    data.append('date', formData.date.trim());
    data.append('category', formData.category);
    data.append('photosLink', formData.photosLink.trim());
    if (formData.coverImageUrl.trim()) {
      data.append('coverImageUrl', formData.coverImageUrl.trim());
    }
    if (thumbnailFile) {
      data.append('thumbnail', thumbnailFile);
    }

    try {
      const url = editingId ? `/api/gallery/${editingId}` : '/api/gallery';
      const method = editingId ? 'PUT' : 'POST';

      const res = await fetch(url, { method, body: data });
      const result = await res.json();

      if (res.ok && result.success) {
        setStatus({
          type: 'success',
          message: editingId ? 'Album updated.' : 'Album published to Gallery.'
        });
        handleCloseModal();
        fetchAlbums();
      } else {
        setStatus({ type: 'error', message: result.message || 'Failed to save album.' });
      }
    } catch {
      setStatus({ type: 'error', message: 'Connection error while saving album.' });
    } finally {
      setSaving(false);
      setTimeout(() => setStatus({ type: '', message: '' }), 4000);
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete "${title}" from the gallery?`)) return;

    try {
      const res = await fetch(`/api/gallery/${id}`, { method: 'DELETE' });
      if (res.ok) {
        const updated = albums.filter((a) => a._id !== id);
        setAlbums(updated);
        localStorage.setItem('kemt_gallery_cache', JSON.stringify(updated));
        setStatus({ type: 'success', message: 'Album deleted.' });
      } else {
        throw new Error();
      }
    } catch {
      setStatus({ type: 'error', message: 'Failed to delete album.' });
    } finally {
      setTimeout(() => setStatus({ type: '', message: '' }), 3000);
    }
  };

  const filteredAlbums = albums.filter((album) => {
    const matchesCat = selectedCategory === 'All' || album.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      (album.title || '').toLowerCase().includes(q) ||
      (album.date || '').toLowerCase().includes(q) ||
      (album.category || '').toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  const totalGoogleLinks = albums.filter(
    (a) => a.photosLink && (a.photosLink.includes('photos') || a.photosLink.includes('drive'))
  ).length;

  return (
    <div style={{ width: '100%' }}>
      {/* Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '22px',
          flexWrap: 'wrap',
          gap: '14px'
        }}
      >
        <div>
          <h1 className="admin-page-title" style={{ margin: 0, fontSize: '1.6rem' }}>
            Gallery &amp; Albums
          </h1>
          <p style={{ margin: '4px 0 0', color: '#64748b', fontSize: '0.88rem' }}>
            Add Google Photos album links to appear as clickable cards on the Gallery page.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <button
            onClick={fetchAlbums}
            title="Refresh"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: '#ffffff',
              border: '1.5px solid #e2e8f0',
              padding: '9px 14px',
              borderRadius: '8px',
              color: '#475569',
              fontWeight: 600,
              fontSize: '0.86rem',
              cursor: 'pointer'
            }}
          >
            <RefreshCw size={15} />
            <span>Refresh</span>
          </button>

          <button
            onClick={handleOpenAdd}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              backgroundColor: '#E87D1E',
              color: '#ffffff',
              border: 'none',
              padding: '9px 18px',
              borderRadius: '8px',
              fontWeight: 700,
              fontSize: '0.88rem',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(232, 125, 30, 0.25)'
            }}
          >
            <Plus size={17} />
            <span>Add Album Link</span>
          </button>
        </div>
      </div>

      {/* Status Toast */}
      {status.message && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '12px 18px',
            marginBottom: '20px',
            borderRadius: '10px',
            backgroundColor: status.type === 'success' ? '#f0fdf4' : '#fef2f2',
            border: `1px solid ${status.type === 'success' ? '#bbf7d0' : '#fecaca'}`,
            color: status.type === 'success' ? '#166534' : '#dc2626',
            fontSize: '0.88rem',
            fontWeight: 600
          }}
        >
          {status.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
          <span>{status.message}</span>
        </div>
      )}

      {/* Compact Stats */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '16px',
          marginBottom: '20px'
        }}
      >
        <div
          style={{
            background: '#ffffff',
            borderRadius: '12px',
            padding: '18px 20px',
            border: '1px solid #e2e8f0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <div>
            <div style={{ fontSize: '0.78rem', fontWeight: 600, color: '#64748b' }}>Published Albums</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#1e293b' }}>{albums.length}</div>
          </div>
          <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: '#fff7ed', color: '#E87D1E', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Images size={20} />
          </div>
        </div>

        <div
          style={{
            background: '#ffffff',
            borderRadius: '12px',
            padding: '18px 20px',
            border: '1px solid #e2e8f0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <div>
            <div style={{ fontSize: '0.78rem', fontWeight: 600, color: '#64748b' }}>Google Photos Links</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#1e293b' }}>{totalGoogleLinks}</div>
          </div>
          <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: '#eff6ff', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ExternalLink size={20} />
          </div>
        </div>
      </div>

      {/* Category Filter + Flex Search */}
      <div
        style={{
          background: '#ffffff',
          borderRadius: '12px',
          padding: '14px 18px',
          border: '1px solid #e2e8f0',
          marginBottom: '22px',
          display: 'flex',
          gap: '12px',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap'
        }}
      >
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {['All', ...CATEGORIES].map((cat) => {
            const count = cat === 'All' ? albums.length : albums.filter((a) => a.category === cat).length;
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: '6px 13px',
                  borderRadius: '999px',
                  border: active ? '1px solid #E87D1E' : '1px solid #e2e8f0',
                  background: active ? '#E87D1E' : '#f8fafc',
                  color: active ? '#ffffff' : '#475569',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>

        <div
          style={{
            flex: '1 1 240px',
            maxWidth: '340px',
            minWidth: '210px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '0 12px',
            height: '38px',
            borderRadius: '8px',
            border: `1.5px solid ${searchFocused ? '#E87D1E' : '#e2e8f0'}`,
            backgroundColor: searchFocused ? '#ffffff' : '#f8fafc'
          }}
        >
          <Search size={15} color={searchFocused ? '#E87D1E' : '#94a3b8'} style={{ flexShrink: 0 }} />
          <input
            className="admin-inline-input"
            type="text"
            placeholder="Search albums..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            style={{ flex: 1, minWidth: 0, fontSize: '0.86rem', color: '#1e293b' }}
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8', display: 'flex', alignItems: 'center' }}
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Albums Grid */}
      {loading ? (
        <div style={{ background: '#fff', borderRadius: '12px', padding: '56px', textAlign: 'center', color: '#94a3b8', border: '1px solid #e2e8f0' }}>
          <p style={{ margin: 0, fontWeight: 600 }}>Loading albums...</p>
        </div>
      ) : filteredAlbums.length === 0 ? (
        <div
          style={{
            background: '#ffffff',
            borderRadius: '12px',
            border: '1.5px dashed #cbd5e1',
            padding: '56px 24px',
            textAlign: 'center'
          }}
        >
          <FolderOpen size={44} color="#94a3b8" style={{ display: 'block', margin: '0 auto 12px' }} />
          <h3 style={{ margin: '0 0 6px', fontSize: '1.1rem', color: '#1e293b' }}>
            {searchQuery || selectedCategory !== 'All' ? 'No matching albums' : 'No albums published yet'}
          </h3>
          <p style={{ margin: '0 0 18px', color: '#64748b', fontSize: '0.86rem' }}>
            Add a Google Photos link to display it as a clickable card on the Gallery page.
          </p>
          <button
            onClick={handleOpenAdd}
            style={{
              backgroundColor: '#E87D1E',
              color: '#ffffff',
              border: 'none',
              padding: '9px 18px',
              borderRadius: '8px',
              fontWeight: 700,
              fontSize: '0.86rem',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px'
            }}
          >
            <Plus size={16} />
            <span>Add First Album Link</span>
          </button>
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))',
            gap: '20px'
          }}
        >
          {filteredAlbums.map((album) => (
            <div
              key={album._id}
              style={{
                background: '#ffffff',
                borderRadius: '12px',
                border: '1px solid #e2e8f0',
                overflow: 'hidden',
                boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              <div style={{ position: 'relative', height: '185px', backgroundColor: '#f1f5f9', overflow: 'hidden' }}>
                <img
                  src={resolveImageUrl(album.coverImage)}
                  alt={album.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = defaultAlbumCover;
                  }}
                />
                <span
                  style={{
                    position: 'absolute',
                    top: '10px',
                    left: '10px',
                    backgroundColor: 'rgba(15, 23, 42, 0.78)',
                    color: '#ffffff',
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    padding: '3px 9px',
                    borderRadius: '999px'
                  }}
                >
                  {album.category || 'Album'}
                </span>
              </div>

              <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ margin: '0 0 6px', fontSize: '1rem', fontWeight: 700, color: '#1e293b', lineHeight: 1.35 }}>
                  {album.title}
                </h3>

                {album.date && (
                  <p style={{ margin: '0 0 12px', fontSize: '0.78rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <Calendar size={12} color="#94a3b8" />
                    <span>{album.date}</span>
                  </p>
                )}

                {album.photosLink && (
                  <a
                    href={album.photosLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      margin: '0 0 14px',
                      background: '#f8fafc',
                      padding: '8px 10px',
                      borderRadius: '7px',
                      border: '1px solid #e2e8f0',
                      fontSize: '0.78rem',
                      color: '#2563eb',
                      textDecoration: 'none',
                      fontWeight: 600,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '8px'
                    }}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px', minWidth: 0, overflow: 'hidden' }}>
                      <LinkIcon size={12} style={{ flexShrink: 0 }} />
                      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {album.photosLink}
                      </span>
                    </span>
                    <ExternalLink size={12} style={{ flexShrink: 0 }} />
                  </a>
                )}

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingTop: '12px',
                    borderTop: '1px solid #f1f5f9',
                    marginTop: 'auto'
                  }}
                >
                  <button
                    onClick={() => handleOpenEdit(album)}
                    style={{
                      background: '#ffffff',
                      border: '1px solid #cbd5e1',
                      color: '#334155',
                      padding: '6px 12px',
                      borderRadius: '7px',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px'
                    }}
                  >
                    <Edit3 size={13} color="#E87D1E" />
                    <span>Edit</span>
                  </button>

                  <button
                    onClick={() => handleDelete(album._id, album.title)}
                    title="Delete album"
                    style={{
                      background: '#fef2f2',
                      border: '1px solid #fecaca',
                      color: '#ef4444',
                      padding: '7px 9px',
                      borderRadius: '7px',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center'
                    }}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal for Add / Edit Album */}
      {showModal && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(15, 23, 42, 0.6)',
            backdropFilter: 'blur(3px)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            overflowY: 'auto'
          }}
        >
          <div
            style={{
              background: '#ffffff',
              borderRadius: '16px',
              width: '100%',
              maxWidth: '580px',
              maxHeight: '92vh',
              overflowY: 'auto',
              boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
              border: '1px solid #e2e8f0'
            }}
          >
            <div
              style={{
                padding: '18px 22px',
                borderBottom: '1px solid #f1f5f9',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                backgroundColor: '#fff7ed'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Images size={20} color="#E87D1E" />
                <h2 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 700, color: '#1e293b' }}>
                  {editingId ? 'Edit Album' : 'Add Gallery Album Link'}
                </h2>
              </div>
              <button
                onClick={handleCloseModal}
                style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', padding: '4px' }}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} style={{ padding: '22px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, color: '#334155', marginBottom: '5px' }}>
                  Album Title *
                </label>
                <input
                  type="text"
                  name="title"
                  required
                  placeholder="e.g. Mbeere District Convocation"
                  value={formData.title}
                  onChange={handleInputChange}
                  style={{ width: '100%', boxSizing: 'border-box' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, color: '#334155', marginBottom: '5px' }}>
                  Google Photos / Album Link *
                </label>
                <input
                  type="url"
                  name="photosLink"
                  required
                  placeholder="https://photos.app.goo.gl/..."
                  value={formData.photosLink}
                  onChange={handleInputChange}
                  style={{ width: '100%', boxSizing: 'border-box' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, color: '#334155', marginBottom: '5px' }}>
                    Category
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    style={{ width: '100%', boxSizing: 'border-box' }}
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, color: '#334155', marginBottom: '5px' }}>
                    Date
                  </label>
                  <input
                    type="text"
                    name="date"
                    placeholder="e.g. Dec 2026"
                    value={formData.date}
                    onChange={handleInputChange}
                    style={{ width: '100%', boxSizing: 'border-box' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>
                  Cover Photo (Optional)
                </label>

                {thumbnailPreview && (
                  <div style={{ marginBottom: '10px', position: 'relative', width: '150px', height: '100px', borderRadius: '8px', overflow: 'hidden', border: '1.5px solid #E87D1E' }}>
                    <img src={thumbnailPreview} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <button
                      type="button"
                      onClick={() => {
                        setThumbnailFile(null);
                        setThumbnailPreview('');
                        setFormData((prev) => ({ ...prev, coverImageUrl: '' }));
                      }}
                      style={{
                        position: 'absolute',
                        top: '4px',
                        right: '4px',
                        background: 'rgba(0,0,0,0.6)',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '50%',
                        width: '22px',
                        height: '22px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <X size={12} />
                    </button>
                  </div>
                )}

                <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
                  <input
                    type="file"
                    ref={fileInputRef}
                    accept="image/*"
                    onChange={handleFileChange}
                    style={{ display: 'none' }}
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current && fileInputRef.current.click()}
                    style={{
                      background: '#ffffff',
                      border: '1.5px solid #cbd5e1',
                      padding: '8px 14px',
                      borderRadius: '8px',
                      fontSize: '0.83rem',
                      fontWeight: 600,
                      color: '#334155',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}
                  >
                    <Upload size={14} color="#E87D1E" />
                    <span>{thumbnailFile ? 'Change Image' : 'Upload Cover'}</span>
                  </button>

                  <input
                    type="url"
                    name="coverImageUrl"
                    placeholder="Or paste cover image URL (https://...)"
                    value={formData.coverImageUrl}
                    onChange={(e) => {
                      handleInputChange(e);
                      if (e.target.value.trim()) setThumbnailPreview(e.target.value.trim());
                    }}
                    style={{ flex: 1, minWidth: '180px', boxSizing: 'border-box' }}
                  />
                </div>
              </div>

              {/* Compact Gallery Card Preview */}
              <div style={{ background: '#f8fafc', borderRadius: '10px', padding: '12px', border: '1px solid #e2e8f0' }}>
                <div style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 700, textTransform: 'uppercase', marginBottom: '8px' }}>
                  Gallery Card Preview
                </div>
                <div style={{ maxWidth: '250px', borderRadius: '10px', overflow: 'hidden', background: '#ffffff', border: '1px solid #e2e8f0' }}>
                  <div style={{ height: '125px', background: '#e2e8f0', overflow: 'hidden' }}>
                    <img
                      src={thumbnailPreview || defaultAlbumCover}
                      alt="Card preview"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                  <div style={{ padding: '11px 12px' }}>
                    <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#0f172a', marginBottom: '3px' }}>
                      {formData.title.trim() || 'Album Title'}
                    </div>
                    {formData.date && (
                      <div style={{ fontSize: '0.74rem', color: '#64748b', marginBottom: '8px' }}>{formData.date}</div>
                    )}
                    <span style={{ fontSize: '0.76rem', fontWeight: 700, color: '#c2410c' }}>
                      View Photos →
                    </span>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', paddingTop: '8px', borderTop: '1px solid #f1f5f9' }}>
                <button
                  type="button"
                  onClick={handleCloseModal}
                  style={{
                    background: '#f8fafc',
                    border: '1px solid #cbd5e1',
                    color: '#475569',
                    padding: '9px 16px',
                    borderRadius: '8px',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  style={{
                    backgroundColor: '#E87D1E',
                    color: '#ffffff',
                    border: 'none',
                    padding: '9px 20px',
                    borderRadius: '8px',
                    fontSize: '0.86rem',
                    fontWeight: 700,
                    cursor: saving ? 'not-allowed' : 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '7px'
                  }}
                >
                  <CheckCircle2 size={15} />
                  <span>{saving ? 'Saving...' : editingId ? 'Update Album' : 'Publish Album'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminGallery;
