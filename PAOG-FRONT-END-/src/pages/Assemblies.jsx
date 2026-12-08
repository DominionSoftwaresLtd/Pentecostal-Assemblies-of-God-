import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import logoImg from '../assets/logo ngungo.png';
import bishopPhoto from '../assets/Bishop Clement Simba Overseer.jpg';
import { ArrowRight } from 'lucide-react';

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

  const cleanLabel = (text = '') =>
    text
      .replace(/\s*\(Assembly Name Placeholder\)/gi, '')
      .replace(/\s*\(Assembly Placeholder\)/gi, '')
      .replace(/\s*\(Placeholder\)/gi, '')
      .replace(/\s*\(To Be Updated\)/gi, '')
      .trim();

  const formatLeader = (leader = '') => {
    const cleaned = cleanLabel(leader)
      .replace(/\s*&\s*Ngungo Ministerial Council/gi, '')
      .replace(/\s*\(District Secretary\)/gi, '')
      .replace(/^Rev\. Clement Simba\s*\(Bishop & District Overseer\)$/gi, 'Bishop Rev. Clement Simba');
    return cleaned || leader;
  };

  const renderAssemblyTable = (list) => (
    <div className="asm-table-wrap">
      <table className="asm-table">
        <thead>
          <tr>
            <th className="asm-col-num">#</th>
            <th className="asm-col-name">Assembly</th>
            <th className="asm-col-leader">Minister In-Charge</th>
          </tr>
        </thead>
        <tbody>
          {list.map((asm, idx) => {
            const isHq = asm.isHeadquarter;
            const displayName = cleanLabel(asm.shortName || asm.name);
            return (
              <tr key={asm._id || idx} className={isHq ? 'asm-row-hq' : ''}>
                <td className="asm-col-num">{idx + 1}</td>
                <td className="asm-col-name">
                  {displayName}
                  {isHq && <span className="asm-row-hq-tag">HQ</span>}
                </td>
                <td className="asm-col-leader">{formatLeader(asm.leader)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );

  return (
    <main className="assemblies-page">
      {/* Compact Banner */}
      <section className="page-banner" style={{ background: 'linear-gradient(135deg, #000044 0%, #000066 100%)', minHeight: '130px', padding: 0 }}>
        <div className="banner-overlay" style={{ background: 'rgba(0, 0, 40, 0.42)' }}></div>
        <div className="container">
          <div className="banner-content" style={{ textAlign: 'center', maxWidth: '880px', margin: '0 auto', padding: '22px 16px' }}>
            <h1 style={{ color: '#ffffff', fontFamily: 'Poppins, sans-serif', fontSize: 'clamp(1.65rem, 3.2vw, 2.3rem)', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.02em', margin: '0 0 6px', lineHeight: 1.15 }}>
              Mbeere District &amp; Assemblies
            </h1>
            <p style={{ color: 'rgba(255, 255, 255, 0.92)', fontSize: '0.95rem', lineHeight: 1.5, margin: '0 auto', maxWidth: '680px' }}>
              Ngungo Assembly serves as District Headquarters, uniting Mbeere District churches and the Kyuso circuit in Kitui County.
            </p>
          </div>
        </div>
      </section>

      {/* Natural Editorial Overview Band */}
      <section className="asm-intro-band">
        <div className="container">
          <div className="asm-intro-inner">
            <div className="asm-intro-left">
              <img src={logoImg} alt="PAG Ngungo Assembly" className="asm-intro-logo" />
              <div>
                <h2 style={{ fontSize: '1.25rem', color: '#0f172a', margin: '0 0 4px', fontWeight: 800, fontFamily: 'Poppins, sans-serif' }}>
                  PAG Ngungo Assembly &mdash; District Headquarters
                </h2>
                <p style={{ color: '#475569', fontSize: '0.92rem', margin: 0, lineHeight: 1.5 }}>
                  Mother church and administrative seat for Mbeere District and Kyuso Extension Circuit.
                </p>
              </div>
            </div>

            <div className="asm-intro-right">
              <div className="asm-bishop-inline">
                <img src={bishopPhoto} alt="Bishop Rev. Clement Simba" className="asm-bishop-thumb" />
                <div>
                  <div style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 600 }}>Presiding Bishop</div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#0f172a' }}>Rev. Clement Simba</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Church Directory Listing */}
      <section className="asm-directory-section">
        <div className="container">
          <div className="asm-filter-bar">
            <h2 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 800, fontSize: '1.45rem', color: '#0f172a', margin: 0 }}>
              District Directory
            </h2>

            <div className="asm-filter-tabs">
              {[
                { id: 'all', label: 'All Assemblies' },
                { id: 'mbeere', label: 'Mbeere District' },
                { id: 'kyuso', label: 'Kyuso Circuit' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`asm-filter-tab ${activeTab === tab.id ? 'active' : ''}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {(activeTab === 'all' || activeTab === 'mbeere') && (
            <div className="asm-region-group">
              <h3 className="asm-region-heading">
                Mbeere District <span>&mdash; Embu County</span>
              </h3>
              {renderAssemblyTable(mbeereAssemblies)}
            </div>
          )}

          {(activeTab === 'all' || activeTab === 'kyuso') && (
            <div className="asm-region-group">
              <h3 className="asm-region-heading">
                Kyuso Extension Circuit <span>&mdash; Kitui County</span>
              </h3>
              {renderAssemblyTable(kyusoAssemblies)}
            </div>
          )}
        </div>
      </section>

      {/* Light, Natural District Executive Band — Separated Clearly from Footer */}
      <section className="asm-exec-section">
        <div className="container">
          <div className="asm-exec-header">
            <div>
              <div style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#E87D1E', marginBottom: '4px' }}>
                Governance
              </div>
              <h2 style={{ fontSize: '1.45rem', fontWeight: 800, margin: 0, color: '#0f172a', fontFamily: 'Poppins, sans-serif' }}>
                District Executive Committee
              </h2>
            </div>

            <Link
              to="/leadership"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                color: '#000055',
                fontWeight: 700,
                fontSize: '0.9rem',
                textDecoration: 'none'
              }}
            >
              View All District Leaders <ArrowRight size={15} />
            </Link>
          </div>

          <div className="asm-exec-list">
            {[
              { role: 'Bishop & Overseer', name: 'Rev. Clement Simba' },
              { role: 'District Secretary', name: 'Rev. John Ngochi' },
              { role: 'District Treasurer', name: 'Rev. Shem Mugo' },
              { role: 'District Layman', name: 'John Matu' },
              { role: 'District Clerk', name: 'Charles Njagi' },
              { role: 'HQ Deacon', name: 'David Robert' },
              { role: 'HQ Treasurer', name: 'Michael Robert' },
            ].map((leader, li) => (
              <div key={li} className="asm-exec-entry">
                <div className="asm-exec-role">{leader.role}</div>
                <div className="asm-exec-name">{leader.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Assemblies;
