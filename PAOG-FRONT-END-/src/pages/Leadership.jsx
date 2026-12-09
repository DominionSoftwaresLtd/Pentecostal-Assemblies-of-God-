import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Church } from 'lucide-react';
import bishopPhoto from '../assets/Bishop Clement Simba Overseer.jpg';
import leadershipBannerPhoto from '../assets/galary 5.jpg';
import PageBanner from '../components/PageBanner';

const STATIC_LEADERS = [
  {
    _id: 'ldr-1',
    name: 'Rev. Clement Simba',
    role: 'Bishop & District Overseer',
    department: 'District Executive',
    category: 'District Executive',
    assembly: 'Ngangari & Muumoni Assemblies',
    email: 'bishop@pagngungo.org',
    phone: '+254 700 000 000',
    initials: 'CS',
    color: '#8e44ad',
    image: bishopPhoto,
    order: 1,
    status: 'Active Leadership',
    bio: 'Presiding Bishop and Overseer for Mbeere District and Assembly Pastor of Ngangari & Muumoni Assemblies, ministering with apostolic vision and spiritual authority.'
  },
  {
    _id: 'ldr-2',
    name: 'David Robert',
    role: 'Deacon',
    department: 'Ngungo Assembly Council',
    category: 'Assembly Leadership',
    assembly: 'Ngungo Assembly (HQ)',
    email: 'deacon@pagngungo.org',
    phone: '+254 700 000 000',
    initials: 'DR',
    color: '#2980b9',
    image: '',
    order: 2,
    status: 'Active Leadership',
    bio: 'Faithful Deacon at Pentecostal Assemblies of God - Ngungo Assembly, assisting in pastoral care, sanctuary administration, and spiritual order.'
  },
  {
    _id: 'ldr-3',
    name: 'Michael Robert',
    role: 'Treasurer',
    department: 'Ngungo Assembly Council',
    category: 'Assembly Leadership',
    assembly: 'Ngungo Assembly (HQ)',
    email: 'treasurer@pagngungo.org',
    phone: '+254 700 000 000',
    initials: 'MR',
    color: '#27ae60',
    image: '',
    order: 3,
    status: 'Active Leadership',
    bio: 'Assembly Treasurer stewarding church resources, financial accountability, and physical project developments at Ngungo Assembly.'
  },
  {
    _id: 'ldr-4',
    name: 'John Matu',
    role: 'District Layman',
    department: 'District Executive',
    category: 'District Executive',
    assembly: 'Mbeere District',
    email: 'layman@pagngungo.org',
    phone: '+254 700 000 000',
    initials: 'JM',
    color: '#e67e22',
    image: '',
    order: 4,
    status: 'Active Leadership',
    bio: 'District Layman representing and coordinating lay members, grassroots fellowship, and community ministry across all assemblies.'
  },
  {
    _id: 'ldr-5',
    name: 'Charles Njagi',
    role: 'District Clerk',
    department: 'District Executive',
    category: 'District Executive',
    assembly: 'Mbeere District',
    email: 'clerk@pagngungo.org',
    phone: '+254 700 000 000',
    initials: 'CN',
    color: '#16a085',
    image: '',
    order: 5,
    status: 'Active Leadership',
    bio: 'District Clerk responsible for district documentation, official registers, and administrative records across the circuit.'
  },
  {
    _id: 'ldr-6',
    name: 'Rev. John Ngochi',
    role: 'District Secretary & Pastor',
    department: 'District Executive',
    category: 'District Executive',
    assembly: 'Kathera Assembly',
    email: 'secretary@pagngungo.org',
    phone: '+254 700 000 000',
    initials: 'JN',
    color: '#e74c3c',
    image: '',
    order: 6,
    status: 'Active Leadership',
    bio: 'District Secretary for Mbeere District and Assembly Pastor at Kathera Assembly, providing executive secretarial guidance and pastoral ministry.'
  },
  {
    _id: 'ldr-7',
    name: 'Rev. Shem Mugo',
    role: 'District Treasurer',
    department: 'District Executive',
    category: 'District Executive',
    assembly: 'Mbeere District',
    email: 'districttreasurer@pagngungo.org',
    phone: '+254 700 000 000',
    initials: 'SM',
    color: '#d4ac0d',
    image: '',
    order: 7,
    status: 'Active Leadership',
    bio: 'District Treasurer overseeing district finances, mission treasury, and resource stewardship for all assemblies.'
  },
  {
    _id: 'ldr-8',
    name: 'Rev. Rose Nyamwaro',
    role: 'Pastor, Kiamachang\'a Assembly',
    department: 'District Pastors',
    category: 'District Pastors',
    assembly: "Kiamachang'a Assembly",
    email: 'pastor.kiamachanga@pagngungo.org',
    phone: '+254 700 000 000',
    initials: 'RN',
    color: '#9b59b6',
    image: '',
    order: 8,
    status: 'Active Leadership',
    bio: 'Resident Assembly Pastor guiding Kiamachang\'a Assembly in discipleship, evangelism, and community transformation.'
  },
  {
    _id: 'ldr-9',
    name: 'Rev. Samuel Nderitu',
    role: 'Pastor, Rwika Assembly',
    department: 'District Pastors',
    category: 'District Pastors',
    assembly: 'Rwika Assembly',
    email: 'pastor.rwika@pagngungo.org',
    phone: '+254 700 000 000',
    initials: 'SN',
    color: '#1abc9c',
    image: '',
    order: 9,
    status: 'Active Leadership',
    bio: 'Resident Assembly Pastor leading Rwika Assembly in dynamic worship, biblical teaching, and spiritual growth.'
  },
  {
    _id: 'ldr-10',
    name: 'Rev. Paul Nyaga',
    role: 'Pastor, Mugaari Assembly',
    department: 'District Pastors',
    category: 'District Pastors',
    assembly: 'Mugaari Assembly',
    email: 'pastor.mugaari@pagngungo.org',
    phone: '+254 700 000 000',
    initials: 'PN',
    color: '#34495e',
    image: '',
    order: 10,
    status: 'Active Leadership',
    bio: 'Resident Assembly Pastor shepherding Mugaari Assembly and community ministry in truth and grace.'
  },
  {
    _id: 'ldr-11',
    name: 'Rev. David Kimanthi',
    role: 'Pastor, Gikuru Assembly',
    department: 'District Pastors',
    category: 'District Pastors',
    assembly: 'Gikuru Assembly',
    email: 'pastor.gikuru@pagngungo.org',
    phone: '+254 700 000 000',
    initials: 'DK',
    color: '#e67e22',
    image: '',
    order: 11,
    status: 'Active Leadership',
    bio: 'Resident Assembly Pastor championing church outreach and spiritual revitalization in Gikuru Assembly.'
  }
];

const resolveLeaderImageUrl = (raw) => {
  if (!raw) return '';
  if (typeof raw !== 'string') return raw;
  if (raw.startsWith('http://') || raw.startsWith('https://') || raw.startsWith('data:') || raw.startsWith('blob:') || raw.startsWith('/assets')) {
    return raw;
  }
  const clean = raw.startsWith('/') ? raw : `/${raw}`;
  const apiUrl = import.meta.env.VITE_API_URL || '';
  return apiUrl ? `${apiUrl.replace(/\/$/, '')}${clean}` : clean;
};

const Leadership = () => {
  const [leaders, setLeaders] = useState(STATIC_LEADERS);
  const [categoryFilter, setCategoryFilter] = useState('all');

  useEffect(() => {
    const fetchLeaders = async () => {
      try {
        const apiUrl = import.meta.env.VITE_API_URL
          ? `${import.meta.env.VITE_API_URL.replace(/\/$/, '')}/api/leadership?_t=${Date.now()}`
          : `/api/leadership?_t=${Date.now()}`;
        const res = await fetch(apiUrl, { cache: 'no-store' });
        const data = await res.json();
        if (data.success && Array.isArray(data.leaders)) {
          const sorted = data.leaders
            .sort((a, b) => (Number(a.order) || 99) - (Number(b.order) || 99))
            .map((leader) => {
              const isBishop =
                leader._id === 'ldr-1' ||
                (leader.name && leader.name.toLowerCase().includes('clement simba'));
              const resolved = resolveLeaderImageUrl(leader.image);
              return {
                ...leader,
                image: resolved || (isBishop ? bishopPhoto : ''),
              };
            });
          setLeaders(sorted);
        }
      } catch (err) {
        console.warn('Leadership API unavailable, using fallback.', err);
      }
    };
    fetchLeaders();
  }, []);

  const filteredLeaders = leaders.filter(person => {
    if (categoryFilter === 'district') {
      return (person.category === 'District Executive') || 
             (person.department && person.department.includes('District Executive'));
    }
    if (categoryFilter === 'assembly') {
      return (person.category === 'Assembly Leadership') || 
             (person.department && person.department.includes('Ngungo Assembly'));
    }
    if (categoryFilter === 'pastors') {
      return (person.category === 'District Pastors') || 
             (person.role && person.role.includes('Pastor'));
    }
    return true;
  });

  return (
    <main className="leadership-page">

      {/* Narrow Page Banner */}
      <PageBanner
        title="Church & District Leadership"
        subtitle="Ngungo Assembly & Mbeere District leadership council shepherding our assemblies with faith and integrity."
        image={leadershipBannerPhoto}
        position="center 32%"
        className="leadership-banner"
      />

      {/* Category Filter Tabs */}
      <section style={{ background: '#ffffff', padding: '24px 0 12px', borderBottom: '1px solid #e2e8f0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="asm-filter-tabs" style={{ justifyContent: 'center' }}>
            {[
              { id: 'all', label: `All Leaders (${leaders.length})` },
              { id: 'district', label: 'District Executive' },
              { id: 'assembly', label: 'Ngungo Assembly Council' },
              { id: 'pastors', label: 'District Pastors' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setCategoryFilter(tab.id)}
                className={`asm-filter-tab ${categoryFilter === tab.id ? 'active' : ''}`}
                style={{ marginBottom: '-13px' }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Portrait Grid */}
      <section className="section" style={{ padding: '36px 0 56px', background: '#ffffff' }}>
        <div className="container">
          <div className="leader-grid">
            {filteredLeaders.map((person, i) => {
              const initials =
                person.initials ||
                (person.name
                  ? person.name
                      .replace(/^(Rev\.|Bishop)\s+/i, '')
                      .split(/\s+/)
                      .map((w) => w[0])
                      .join('')
                      .slice(0, 2)
                      .toUpperCase()
                  : 'LD');

              return (
                <div className="leader-card" key={person._id || i}>
                  <div className="leader-photo">
                    {person.image ? (
                      <img
                        src={person.image}
                        alt={person.name}
                        style={{
                          objectPosition: `${person.imagePosX ?? 50}% ${person.imagePosY ?? 15}%`,
                          transform: `scale(${person.imageZoom ?? 1})`,
                          transformOrigin: `${person.imagePosX ?? 50}% ${person.imagePosY ?? 15}%`
                        }}
                        onError={e => { e.currentTarget.style.display = 'none'; }}
                      />
                    ) : (
                      <div className="leader-photo-placeholder">
                        <div className="leader-placeholder-avatar">{initials}</div>
                      </div>
                    )}
                  </div>
                  <div className="leader-info">
                    <span style={{
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      color: '#64748b',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      marginBottom: '4px'
                    }}>
                      {person.department || person.category || 'Leadership'}
                    </span>
                    <h3 className="leader-name">{person.name}</h3>
                    <p className="leader-role">{person.role}</p>

                    {person.bio && (
                      <p style={{
                        fontSize: '0.82rem',
                        color: '#475569',
                        lineHeight: 1.5,
                        margin: '10px 0 0',
                        display: '-webkit-box',
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden'
                      }}>
                        {person.bio}
                      </p>
                    )}

                    {person.assembly && (
                      <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}>
                        <Church size={13} style={{ color: '#E87D1E', flexShrink: 0 }} />
                        <span>{person.assembly}</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Assemblies CTA */}
      <section className="section" style={{ background: '#f8fafc', padding: '44px 0', borderTop: '1px solid #e2e8f0' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto' }}>
          <span style={{ color: '#E87D1E', fontWeight: 800, textTransform: 'uppercase', fontSize: '0.76rem', letterSpacing: '0.08em' }}>
            Connected in Fellowship
          </span>
          <h2 style={{ fontSize: '1.65rem', color: '#0f172a', fontWeight: 800, margin: '6px 0 10px' }}>
            Explore Mbeere District Assemblies
          </h2>
          <p style={{ color: '#64748b', fontSize: '0.94rem', lineHeight: 1.6, marginBottom: '22px' }}>
            View all constituent assemblies across Mbeere District and Kyuso Extension Circuit along with their resident pastors.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/assemblies" className="btn btn-primary" style={{ borderRadius: '999px', background: '#000055', borderColor: '#000055', padding: '10px 24px' }}>
              View Assemblies Directory
            </Link>
            <Link to="/contact" className="btn btn-secondary" style={{ borderRadius: '999px', borderColor: '#000055', color: '#000055', padding: '10px 24px' }}>
              Contact Leadership Office
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
};

export default Leadership;
