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
    leader: 'Bishop Rev. Clement Simba & Ngungo Ministerial Council',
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
    leader: 'Rev. John Ngochi (District Secretary)',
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
    leader: 'Rev. Clement Simba (Bishop & District Overseer)',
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
    leader: 'Rev. Clement Simba (Bishop & District Overseer)',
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
    name: 'Kyuso Assembly (Assembly Placeholder)',
    shortName: 'Kyuso Assembly (Placeholder)',
    district: 'Kyuso Circuit',
    county: 'Kitui County',
    isHeadquarter: false,
    status: 'Upcoming / Circuit Assembly (To Be Updated)',
    leader: 'Circuit Pastoral Team (To Be Updated)',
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

  const filteredAssemblies = assemblies.filter(item => {
    if (activeTab === 'mbeere') return (item.district || '').toLowerCase().includes('mbeere');
    if (activeTab === 'kyuso') return (item.district || '').toLowerCase().includes('kyuso') || (item.county || '').toLowerCase().includes('kitui');
    return true;
  });

  const hqAssembly = assemblies.find(a => a.isHeadquarter) || assemblies[0];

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

      {/* Open District Overview Strip (No Heavy Squared Container) */}
      <section style={{ background: '#f8fafc', padding: '32px 0', borderBottom: '1px solid #e2e8f0' }}>
        <div className="container">
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '24px'
          }}>
            {/* District HQ Identity */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '18px', flex: '1 1 420px' }}>
              <img
                src={logoImg}
                alt="PAG Ngungo Assembly"
                style={{
                  width: '64px',
                  height: '64px',
                  objectFit: 'contain',
                  borderRadius: '50%',
                  background: '#ffffff',
                  padding: '6px',
                  boxShadow: '0 4px 12px rgba(0, 0, 68, 0.08)',
                  flexShrink: 0
                }}
              />
              <div>
                <div style={{ fontSize: '0.74rem', fontWeight: 800, color: '#E87D1E', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>
                  Mbeere District Headquarters
                </div>
                <h2 style={{ fontSize: 'clamp(1.25rem, 2.4vw, 1.55rem)', color: '#0f172a', margin: '0 0 6px', fontWeight: 800, fontFamily: 'Poppins, sans-serif', lineHeight: 1.25 }}>
                  PAG Ngungo Assembly
                </h2>
                <p style={{ color: '#475569', fontSize: '0.92rem', margin: 0, lineHeight: 1.55, maxWidth: '580px' }}>
                  Administrative seat and spiritual hub led by <strong>Bishop Rev. Clement Simba</strong> and the District Executive.
                </p>
              </div>
            </div>

            {/* Presiding Bishop Pill & Quick Links */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                background: '#ffffff',
                padding: '8px 16px 8px 8px',
                borderRadius: '999px',
                boxShadow: '0 2px 10px rgba(15, 23, 42, 0.06)'
              }}>
                <img
                  src={bishopPhoto}
                  alt="Bishop Rev. Clement Simba"
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    objectPosition: 'top'
                  }}
                />
                <div>
                  <div style={{ fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.04em', color: '#E87D1E', fontWeight: 800 }}>
                    Presiding Bishop
                  </div>
                  <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#0f172a', lineHeight: 1.2 }}>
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
                  padding: '10px 18px',
                  borderRadius: '999px',
                  background: '#000055',
                  color: '#ffffff',
                  fontSize: '0.84rem',
                  fontWeight: 700,
                  textDecoration: 'none'
                }}
              >
                District Leadership <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Assemblies Filter & Directory */}
      <section className="section" style={{ padding: '44px 0 64px', background: '#ffffff' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: '28px', textAlign: 'center' }}>
            <h2 className="section-title" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 800, color: '#0f172a', marginBottom: '8px' }}>
              Constituent Assemblies &amp; Circuits
            </h2>

            {/* Soft Rounded Filter Pills */}
            <div style={{
              display: 'inline-flex',
              padding: '4px',
              borderRadius: '999px',
              background: '#f1f5f9',
              marginTop: '14px',
              gap: '4px',
              flexWrap: 'wrap',
              justifyContent: 'center'
            }}>
              {[
                { id: 'all', label: `All (${assemblies.length})` },
                { id: 'mbeere', label: 'Mbeere District (8)' },
                { id: 'kyuso', label: 'Kyuso Circuit (3)' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    border: 'none',
                    padding: '8px 18px',
                    borderRadius: '999px',
                    fontWeight: 700,
                    fontSize: '0.85rem',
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

          {/* Clean, Airy Assemblies Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '16px'
          }}>
            {filteredAssemblies.map((asm, idx) => {
              const isHq = asm.isHeadquarter;
              return (
                <div
                  key={asm._id || idx}
                  style={{
                    background: isHq ? '#f8faff' : '#ffffff',
                    borderRadius: '14px',
                    border: isHq ? '1.5px solid rgba(0, 0, 85, 0.25)' : '1px solid #e2e8f0',
                    boxShadow: '0 4px 16px rgba(15, 23, 42, 0.04)',
                    padding: '18px 20px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#64748b' }}>
                      <Church size={14} color="#000055" />
                      <span style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                        {asm.district} • {asm.county}
                      </span>
                    </div>
                    {isHq && (
                      <span style={{
                        background: '#000055',
                        color: '#ffffff',
                        fontSize: '0.66rem',
                        fontWeight: 800,
                        padding: '2px 8px',
                        borderRadius: '999px',
                        flexShrink: 0
                      }}>
                        HQ
                      </span>
                    )}
                  </div>

                  <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0f172a', margin: 0, lineHeight: 1.35 }}>
                    {asm.name}
                  </h3>

                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '7px',
                    fontSize: '0.84rem',
                    color: '#475569',
                    fontWeight: 600,
                    paddingTop: '4px'
                  }}>
                    <User size={14} color="#E87D1E" style={{ flexShrink: 0 }} />
                    <span>{asm.leader}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Clean District Executive Band */}
      <section style={{ background: '#000044', color: '#ffffff', padding: '44px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 28px' }}>
            <span style={{ color: '#E87D1E', fontWeight: 800, textTransform: 'uppercase', fontSize: '0.76rem', letterSpacing: '0.1em' }}>
              Mbeere District Governance
            </span>
            <h2 style={{ fontSize: 'clamp(1.4rem, 2.8vw, 1.85rem)', fontWeight: 800, margin: '6px 0 0', color: '#ffffff', fontFamily: 'Poppins, sans-serif' }}>
              District Executive Committee
            </h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: '12px'
          }}>
            {[
              { role: 'Bishop & Overseer', name: 'Rev. Clement Simba' },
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
