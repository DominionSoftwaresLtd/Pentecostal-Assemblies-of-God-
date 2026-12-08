import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import logoImg from '../assets/logo ngungo.png';
import bishopPhoto from '../assets/Bishop Clement Simba Overseer.jpg';
import {
  Church,
  User,
  ArrowRight
} from 'lucide-react';

const STATIC_ASSEMBLIES = [
  // Mbeere District Assemblies
  {
    _id: 'asm-ngungo',
    name: 'Pentecostal Assemblies of God - Ngungo Assembly',
    shortName: 'Ngungo Assembly',
    district: 'Mbeere District',
    county: 'Embu County',
    isHeadquarter: true,
    status: 'District Headquarters Assembly',
    leader: 'Bishop Rev. Clement Simba',
    services: [
      { name: 'Sunday School', time: '8:00 AM - 10:00 AM' },
      { name: 'English Service', time: '8:00 AM - 10:00 AM' },
      { name: 'Main Service', time: '10:30 AM - 1:30 PM' },
      { name: 'Friday Fellowship', time: '7:00 PM - 9:00 PM' },
      { name: 'Youth Fellowship', time: 'Saturday 4:00 PM - 6:00 PM' }
    ],
    contactPhone: '+254 700 000 000',
    description: 'The Headquarter Church for Mbeere District, serving as the central seat of district administration, pastoral fellowship, and spiritual revivals.',
    order: 1
  },
  {
    _id: 'asm-kiamachanga',
    name: "Kiamachang'a Assembly",
    shortName: "Kiamachang'a Assembly",
    district: 'Mbeere District',
    county: 'Embu County',
    isHeadquarter: false,
    status: 'Active Assembly',
    leader: 'Rev. Rose Nyamwaro',
    services: [
      { name: 'Sunday Main Service', time: '10:00 AM - 1:00 PM' },
      { name: 'Midweek Fellowship', time: 'Wednesday 5:00 PM - 7:00 PM' }
    ],
    contactPhone: '+254 700 000 000',
    description: 'Vibrant local assembly in Mbeere District actively transforming lives through fervent prayer, discipleship, and evangelism.',
    order: 2
  },
  {
    _id: 'asm-rwika',
    name: 'Rwika Assembly',
    shortName: 'Rwika Assembly',
    district: 'Mbeere District',
    county: 'Embu County',
    isHeadquarter: false,
    status: 'Active Assembly',
    leader: 'Rev. Samuel Nderitu',
    services: [
      { name: 'Sunday Main Service', time: '10:00 AM - 1:00 PM' },
      { name: 'Weekly Fellowship', time: 'Thursday 5:30 PM - 7:00 PM' }
    ],
    contactPhone: '+254 700 000 000',
    description: 'A growing Christian family committed to sound biblical doctrine and community fellowship in the Rwika area.',
    order: 3
  },
  {
    _id: 'asm-kathera',
    name: 'Kathera Assembly',
    shortName: 'Kathera Assembly',
    district: 'Mbeere District',
    county: 'Embu County',
    isHeadquarter: false,
    status: 'Active Assembly',
    leader: 'Rev. John Ngochi',
    services: [
      { name: 'Sunday Main Service', time: '10:00 AM - 1:00 PM' },
      { name: 'Prayer & Intercession', time: 'Friday 6:00 PM - 8:00 PM' }
    ],
    contactPhone: '+254 700 000 000',
    description: 'Pastored by District Secretary Rev. John Ngochi, Kathera Assembly is dedicated to nurturing disciples and evangelistic outreach.',
    order: 4
  },
  {
    _id: 'asm-ngangari',
    name: 'Ngangari Assembly',
    shortName: 'Ngangari Assembly',
    district: 'Mbeere District',
    county: 'Embu County',
    isHeadquarter: false,
    status: 'Active Assembly',
    leader: 'Bishop Rev. Clement Simba',
    services: [
      { name: 'Sunday Main Service', time: '10:00 AM - 1:00 PM' },
      { name: 'Midweek Revival', time: 'Wednesday 6:00 PM - 8:00 PM' }
    ],
    contactPhone: '+254 700 000 000',
    description: 'Shepherded by Bishop Rev. Clement Simba, this assembly stands as a beacon of holiness, Holy Spirit power, and church growth.',
    order: 5
  },
  {
    _id: 'asm-mugaari',
    name: 'Mugaari Assembly',
    shortName: 'Mugaari Assembly',
    district: 'Mbeere District',
    county: 'Embu County',
    isHeadquarter: false,
    status: 'Active Assembly',
    leader: 'Rev. Paul Nyaga',
    services: [
      { name: 'Sunday Main Service', time: '10:00 AM - 1:00 PM' },
      { name: 'Home Fellowships', time: 'Tuesday 5:00 PM - 6:30 PM' }
    ],
    contactPhone: '+254 700 000 000',
    description: 'Proclaiming the Gospel with power and compassionate care under Rev. Paul Nyaga in the Mugaari locality.',
    order: 6
  },
  {
    _id: 'asm-muumoni',
    name: 'Muumoni Assembly',
    shortName: 'Muumoni Assembly',
    district: 'Mbeere District',
    county: 'Embu County',
    isHeadquarter: false,
    status: 'Active Assembly',
    leader: 'Bishop Rev. Clement Simba',
    services: [
      { name: 'Sunday Main Service', time: '10:00 AM - 1:00 PM' },
      { name: 'Youth & Bible Study', time: 'Saturday 4:00 PM - 6:00 PM' }
    ],
    contactPhone: '+254 700 000 000',
    description: 'Faithfully overseen by Bishop Clement Simba, nurturing strong Christian families and passionate youth in Muumoni.',
    order: 7
  },
  {
    _id: 'asm-gikuru',
    name: 'Gikuru Assembly',
    shortName: 'Gikuru Assembly',
    district: 'Mbeere District',
    county: 'Embu County',
    isHeadquarter: false,
    status: 'Active Assembly',
    leader: 'Rev. David Kimanthi',
    services: [
      { name: 'Sunday Main Service', time: '10:00 AM - 1:00 PM' },
      { name: 'Prayer Service', time: 'Friday 5:30 PM - 7:30 PM' }
    ],
    contactPhone: '+254 700 000 000',
    description: 'Pastored by Rev. David Kimanthi, carrying the fire of evangelism and joyful praise in the Gikuru community.',
    order: 8
  },
  // Kyuso Kitui County Assemblies
  {
    _id: 'asm-marisi',
    name: 'Marisi Assembly',
    shortName: 'Marisi Assembly',
    district: 'Kyuso Circuit',
    county: 'Kitui County',
    isHeadquarter: false,
    status: 'Circuit Assembly',
    leader: 'Circuit Pastoral Team',
    services: [
      { name: 'Sunday Worship Service', time: '10:00 AM - 1:00 PM' }
    ],
    contactPhone: '+254 700 000 000',
    description: 'Serving believers in Marisi, Kyuso, Kitui County through passionate gospel outreach and community fellowship.',
    order: 9
  },
  {
    _id: 'asm-matooni',
    name: 'Matooni Assembly',
    shortName: 'Matooni Assembly',
    district: 'Kyuso Circuit',
    county: 'Kitui County',
    isHeadquarter: false,
    status: 'Circuit Assembly',
    leader: 'Circuit Pastoral Team',
    services: [
      { name: 'Sunday Worship Service', time: '10:00 AM - 1:00 PM' }
    ],
    contactPhone: '+254 700 000 000',
    description: 'Active assembly in Matooni, Kyuso, Kitui County, ministering hope, healing, and salvation to the surrounding region.',
    order: 10
  },
  {
    _id: 'asm-kyuso-placeholder',
    name: 'Kyuso Assembly',
    shortName: 'Kyuso Assembly',
    district: 'Kyuso Circuit',
    county: 'Kitui County',
    isHeadquarter: false,
    status: 'Circuit Assembly',
    leader: 'Circuit Pastoral Team',
    services: [
      { name: 'Sunday Worship Service', time: '10:00 AM - 1:00 PM' }
    ],
    contactPhone: '+254 700 000 000',
    description: 'Assembly location in Kyuso, Kitui County. Dedicated placeholder pending official assembly name confirmation.',
    order: 11
  }
];

const Assemblies = () => {
  const [assemblies, setAssemblies] = useState(STATIC_ASSEMBLIES);
  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'mbeere' | 'kyuso'
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAssemblies = async () => {
      try {
        const res = await fetch('/api/assemblies');
        if (res.ok) {
          const data = await res.json();
          if (data.success && Array.isArray(data.assemblies) && data.assemblies.length > 0) {
            setAssemblies(data.assemblies);
          }
        }
      } catch (err) {
        console.warn('Assemblies API unavailable, using bundled static dataset.', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAssemblies();
  }, []);

  const isKyusoAssembly = (item) =>
    (item.district || '').toLowerCase().includes('kyuso') ||
    (item.county || '').toLowerCase().includes('kitui');

  const mbeereAssemblies = assemblies.filter((item) => !isKyusoAssembly(item));
  const kyusoAssemblies = assemblies.filter(isKyusoAssembly);

  const renderAssemblyCard = (asm, idx) => {
    const isHq = asm.isHeadquarter;
    return (
      <div
        key={asm._id || idx}
        className={`asm-card ${isHq ? 'asm-card-hq' : ''}`}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '6px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#64748b' }}>
              <Church size={14} color={isHq ? '#000055' : '#64748b'} />
              <span style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                {asm.county}
              </span>
            </div>
            {isHq && (
              <span style={{
                background: '#000055',
                color: '#ffffff',
                fontSize: '0.64rem',
                fontWeight: 800,
                padding: '2px 8px',
                borderRadius: '999px',
                flexShrink: 0
              }}>
                HQ
              </span>
            )}
          </div>

          <h3 style={{ fontSize: '1.02rem', fontWeight: 800, color: '#0f172a', margin: 0, lineHeight: 1.3 }}>
            {asm.shortName || asm.name}
          </h3>
        </div>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '7px',
          fontSize: '0.83rem',
          color: '#475569',
          fontWeight: 600,
          paddingTop: '10px',
          borderTop: '1px solid #f1f5f9'
        }}>
          <User size={14} color="#E87D1E" style={{ flexShrink: 0 }} />
          <span>{asm.leader}</span>
        </div>
      </div>
    );
  };

  return (
    <main className="assemblies-page">
      {/* Compact Banner */}
      <section className="page-banner" style={{ background: 'linear-gradient(135deg, #000044 0%, #000066 100%)', minHeight: '190px', padding: '50px 0 42px' }}>
        <div className="banner-overlay" style={{ background: 'rgba(0, 0, 40, 0.42)' }}></div>
        <div className="container">
          <div className="banner-content" style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto' }}>
            <h1 style={{ color: '#ffffff', fontFamily: 'Poppins, sans-serif', fontSize: 'clamp(1.9rem, 4.2vw, 3rem)', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.02em', margin: '0 0 10px', lineHeight: 1.2 }}>
              Mbeere District &amp; Assemblies
            </h1>
            <p style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '1rem', lineHeight: 1.65, margin: '0 auto', maxWidth: '660px' }}>
              Ngungo Assembly serves as District Headquarters, uniting 8 Mbeere District assemblies and the Kyuso extension circuit in Kitui County.
            </p>
          </div>
        </div>
      </section>

      {/* Unified District HQ Overview Bar */}
      <section className="asm-overview-section">
        <div className="container">
          <div className="asm-overview-bar">
            <div className="asm-overview-hq">
              <img
                src={logoImg}
                alt="PAG Ngungo Assembly"
                className="asm-overview-logo"
              />
              <div>
                <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#E87D1E', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '2px' }}>
                  Mbeere District Headquarters
                </div>
                <h2 style={{ fontSize: '1.22rem', color: '#0f172a', margin: '0 0 3px', fontWeight: 800, fontFamily: 'Poppins, sans-serif', lineHeight: 1.25 }}>
                  PAG Ngungo Assembly
                </h2>
                <p style={{ color: '#64748b', fontSize: '0.86rem', margin: 0, lineHeight: 1.45 }}>
                  District seat uniting Mbeere District &amp; Kyuso Circuit.
                </p>
              </div>
            </div>

            <div className="asm-overview-actions">
              <div className="asm-bishop-chip">
                <img
                  src={bishopPhoto}
                  alt="Bishop Rev. Clement Simba"
                  className="asm-bishop-avatar"
                />
                <div>
                  <div style={{ fontSize: '0.64rem', textTransform: 'uppercase', letterSpacing: '0.04em', color: '#E87D1E', fontWeight: 800 }}>
                    Presiding Bishop
                  </div>
                  <div style={{ fontSize: '0.84rem', fontWeight: 800, color: '#0f172a', lineHeight: 1.2 }}>
                    Rev. Clement Simba
                  </div>
                </div>
              </div>

              <Link
                to="/leadership"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '9px 18px',
                  borderRadius: '999px',
                  background: '#000055',
                  color: '#ffffff',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  textDecoration: 'none',
                  whiteSpace: 'nowrap'
                }}
              >
                District Leadership <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Assemblies Filter & Symmetrical Directory */}
      <section className="section" style={{ padding: '44px 0 64px', background: '#ffffff' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: '32px', textAlign: 'center' }}>
            <h2 className="section-title" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 800, color: '#0f172a', marginBottom: '8px' }}>
              Constituent Assemblies &amp; Circuits
            </h2>

            {/* Soft Rounded Filter Pills */}
            <div style={{
              display: 'inline-flex',
              padding: '4px',
              borderRadius: '999px',
              background: '#f1f5f9',
              marginTop: '12px',
              gap: '4px',
              flexWrap: 'wrap',
              justifyContent: 'center'
            }}>
              {[
                { id: 'all', label: `All (${assemblies.length})` },
                { id: 'mbeere', label: `Mbeere District (${mbeereAssemblies.length})` },
                { id: 'kyuso', label: `Kyuso Circuit (${kyusoAssemblies.length})` }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    border: 'none',
                    padding: '8px 18px',
                    borderRadius: '999px',
                    fontWeight: 700,
                    fontSize: '0.84rem',
                    cursor: 'pointer',
                    userSelect: 'none',
                    transition: 'all 0.2s ease',
                    background: activeTab === tab.id ? '#000055' : 'transparent',
                    color: activeTab === tab.id ? '#ffffff' : '#475569',
                    boxShadow: activeTab === tab.id ? '0 2px 8px rgba(0, 0, 85, 0.2)' : 'none'
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Mbeere District — Symmetrical 4x2 Grid */}
          {(activeTab === 'all' || activeTab === 'mbeere') && (
            <div className="asm-group-block">
              <div className="asm-group-header">
                <h3 className="asm-group-title">Mbeere District &mdash; Embu County</h3>
                <span className="asm-group-count">{mbeereAssemblies.length} Assemblies</span>
              </div>
              <div className="asm-grid-mbeere">
                {mbeereAssemblies.map(renderAssemblyCard)}
              </div>
            </div>
          )}

          {/* Kyuso Circuit — Symmetrical 3-Column Row */}
          {(activeTab === 'all' || activeTab === 'kyuso') && (
            <div className="asm-group-block">
              <div className="asm-group-header">
                <h3 className="asm-group-title">Kyuso Extension Circuit &mdash; Kitui County</h3>
                <span className="asm-group-count">{kyusoAssemblies.length} Assemblies</span>
              </div>
              <div className="asm-grid-kyuso">
                {kyusoAssemblies.map(renderAssemblyCard)}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Symmetrical District Executive Band */}
      <section style={{ background: '#000044', color: '#ffffff', padding: '44px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 24px' }}>
            <span style={{ color: '#E87D1E', fontWeight: 800, textTransform: 'uppercase', fontSize: '0.76rem', letterSpacing: '0.1em' }}>
              Mbeere District Governance
            </span>
            <h2 style={{ fontSize: 'clamp(1.4rem, 2.8vw, 1.85rem)', fontWeight: 800, margin: '6px 0 0', color: '#ffffff', fontFamily: 'Poppins, sans-serif' }}>
              District Executive Committee
            </h2>
          </div>

          {/* Presiding Bishop Lead Card */}
          <div className="asm-exec-lead">
            <div style={{ color: '#E87D1E', fontSize: '0.7rem', fontWeight: 800, textTransform: 'uppercase', marginBottom: '4px', letterSpacing: '0.06em' }}>
              Presiding Bishop &amp; District Overseer
            </div>
            <div style={{ color: '#ffffff', fontWeight: 800, fontSize: '1.05rem' }}>
              Rev. Clement Simba
            </div>
          </div>

          {/* Symmetrical 3x2 Executive Officials Grid */}
          <div className="asm-exec-grid">
            {[
              { role: 'District Secretary', name: 'Rev. John Ngochi' },
              { role: 'District Treasurer', name: 'Rev. Shem Mugo' },
              { role: 'District Layman', name: 'John Matu' },
              { role: 'District Clerk', name: 'Charles Njagi' },
              { role: 'HQ Deacon', name: 'David Robert' },
              { role: 'HQ Treasurer', name: 'Michael Robert' },
            ].map((leader, li) => (
              <div key={li} style={{
                background: 'rgba(255, 255, 255, 0.06)',
                borderRadius: '12px',
                padding: '14px 16px',
                textAlign: 'center'
              }}>
                <div style={{ color: 'rgba(255, 255, 255, 0.68)', fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '4px', letterSpacing: '0.05em' }}>
                  {leader.role}
                </div>
                <div style={{ color: '#ffffff', fontWeight: 700, fontSize: '0.96rem' }}>
                  {leader.name}
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '26px' }}>
            <Link
              to="/leadership"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '10px 24px',
                borderRadius: '999px',
                background: '#ffffff',
                color: '#000044',
                fontWeight: 800,
                fontSize: '0.88rem',
                textDecoration: 'none'
              }}
            >
              View Full Leadership Council <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Assemblies;
