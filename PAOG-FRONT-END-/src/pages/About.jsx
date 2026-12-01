import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logoImg from '../assets/logo ngungo.png';
import bishopPhoto from '../assets/Bishop Clement Simba Overseer.jpg';
import aboutUsPhoto from '../assets/about us.jpg';

const values = [
  { label: 'Biblical Authority', desc: 'Everything we do is rooted in and guided by the uncompromised Word of God.' },
  { label: 'Fervent Prayer', desc: 'We seek God earnestly in prayer before, during, and through every spiritual engagement.' },
  { label: 'Christlike Compassion', desc: 'We meet people at their point of need with the transformative love and grace of Jesus Christ.' },
  { label: 'Excellence in Service', desc: 'We offer our utmost best to God in ministry, worship, and church stewardship.' },
  { label: 'Integrity & Honor', desc: 'We uphold absolute honesty, moral purity, and transparent accountability before God and community.' },
  { label: 'Kingdom Unity', desc: 'We operate as one united body under Christ, honoring and uplifting one another across all assemblies.' },
];

const faith = [
  'We believe in one God, eternally existing in three Persons: Father, Son and Holy Spirit.',
  'We believe in the full inspiration and supreme authority of the Holy Scriptures as the infallible Word of God.',
  'We believe in the deity and humanity of Jesus Christ, His virgin birth, sinless life, atoning death, bodily resurrection, and imminent return.',
  'We believe in salvation by grace through faith in the Lord Jesus Christ alone.',
  'We believe in the present ministry of the Holy Spirit, by whose baptism and continuous filling believers are empowered for godly living and witness.',
  'We believe in the resurrection of the dead — eternal life and joy for the saved, and eternal judgment for the lost.',
  'We believe in the Great Commission — the sacred calling to proclaim the Gospel and make disciples of all nations.',
];

const About = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const timer = setTimeout(() => {
      const el = document.querySelector(hash);
      if (!el) return;
      const headerHeight = document.querySelector('.site-header-wrapper')?.offsetHeight || 80;
      const top = el.getBoundingClientRect().top + window.pageYOffset - headerHeight - 16;
      window.scrollTo({ top, behavior: 'smooth' });
    }, 120);
    return () => clearTimeout(timer);
  }, [hash]);

  return (
    <main className="about-page">

      {/* Page Banner — Bold Church Navy */}
      <section className="page-banner" style={{ background: 'linear-gradient(135deg, #000044 0%, #000066 100%)', minHeight: '200px', padding: '54px 0 46px' }}>
        <div className="banner-overlay" style={{ background: 'rgba(0, 0, 40, 0.45)' }}></div>
        <div className="container">
          <div className="banner-content" style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto' }}>
            <h1 style={{ color: '#ffffff', fontFamily: 'Poppins, sans-serif', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.02em', fontSize: 'clamp(2rem, 4.5vw, 3.2rem)', margin: '0 0 12px', lineHeight: 1.2 }}>
              About Us
            </h1>
            <p style={{ fontSize: '1.05rem', color: 'rgba(255, 255, 255, 0.9)', maxWidth: '720px', margin: '0 auto', lineHeight: 1.7 }}>
              Pentecostal Assemblies of God &mdash; Ngungo Assembly, Headquarter Church for Mbeere District &amp; Kyuso Circuit.
            </p>
          </div>
        </div>
      </section>

      {/* Mother Church Overview */}
      <section id="who-we-are" className="section about-intro-section" style={{ padding: '64px 0 54px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '48px', alignItems: 'center' }}>
            <div className="dept-content">
              <span style={{ color: '#E87D1E', fontWeight: 800, textTransform: 'uppercase', fontSize: '0.78rem', letterSpacing: '0.12em', display: 'inline-block', marginBottom: '8px' }}>
                MOTHER CHURCH
              </span>
              <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', color: '#000044', fontWeight: 800, margin: '0 0 18px', lineHeight: 1.25 }}>
                Pentecostal Assemblies of God &mdash; Ngungo Assembly
              </h2>
              <p style={{ fontSize: '1.05rem', color: '#334155', lineHeight: 1.7, marginBottom: '16px' }}>
                Pentecostal Assemblies of God - Ngungo Assembly is a thriving, Spirit-filled church family and the designated <strong>Headquarter Church for Mbeere District</strong>.
              </p>
              <p style={{ fontSize: '0.96rem', color: '#475569', lineHeight: 1.75, marginBottom: '16px' }}>
                As the district headquarters, Ngungo Assembly serves as the central pillar of administrative governance, pastoral fellowship, spiritual mentorship, and united missionary revivals across Mbeere District and our expanding circuit in Kyuso, Kitui County.
              </p>
              <p style={{ fontSize: '0.96rem', color: '#475569', lineHeight: 1.75, marginBottom: '24px' }}>
                Led by <strong>Bishop Rev. Clement Simba</strong> and the Ministerial Council, our mission is to glorify God by preaching the uncompromised Word, nurturing believers through dedicated departments, and winning souls into God's eternal Kingdom.
              </p>

              {/* Clean Squared Quick Stats */}
              <div className="about-quick-stats" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '14px', margin: '24px 0 0' }}>
                <div className="aq-stat" style={{ borderRadius: '4px', border: '1px solid #e2e8f0', background: '#f8fafc', padding: '16px 14px', textAlign: 'center', userSelect: 'none', cursor: 'default' }}>
                  <strong style={{ fontSize: '1.9rem', color: '#000055', fontWeight: 900, display: 'block' }}>8</strong>
                  <span style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Mbeere Assemblies</span>
                </div>
                <div className="aq-stat" style={{ borderRadius: '4px', border: '1px solid #e2e8f0', background: '#f8fafc', padding: '16px 14px', textAlign: 'center', userSelect: 'none', cursor: 'default' }}>
                  <strong style={{ fontSize: '1.9rem', color: '#000055', fontWeight: 900, display: 'block' }}>3</strong>
                  <span style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Kyuso Assemblies</span>
                </div>
                <div className="aq-stat" style={{ borderRadius: '4px', border: '1px solid #e2e8f0', background: '#f8fafc', padding: '16px 14px', textAlign: 'center', userSelect: 'none', cursor: 'default' }}>
                  <strong style={{ fontSize: '1.9rem', color: '#000055', fontWeight: 900, display: 'block' }}>4</strong>
                  <span style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Church Depts</span>
                </div>
                <div className="aq-stat" style={{ borderRadius: '4px', border: '1px solid #e2e8f0', background: '#f8fafc', padding: '16px 14px', textAlign: 'center', userSelect: 'none', cursor: 'default' }}>
                  <strong style={{ fontSize: '1.9rem', color: '#000055', fontWeight: 900, display: 'block' }}>4</strong>
                  <span style={{ fontSize: '0.74rem', color: '#64748b', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Ministries</span>
                </div>
              </div>
            </div>

            {/* Sanctuary Congregation Photo & Official District Seal */}
            <div>
              <div style={{
                background: '#ffffff',
                border: '1.5px solid #cbd5e1',
                borderTop: '4px solid #000055',
                borderRadius: '4px',
                overflow: 'hidden',
                boxShadow: '0 8px 24px rgba(0, 0, 68, 0.08)',
                userSelect: 'none'
              }}>
                <img
                  src={aboutUsPhoto}
                  alt="Congregation worship service inside PAG Ngungo Assembly Sanctuary"
                  style={{
                    width: '100%',
                    height: 'auto',
                    display: 'block',
                    objectFit: 'cover',
                    aspectRatio: '16 / 10'
                  }}
                />
                <div style={{
                  padding: '16px 20px',
                  background: '#ffffff',
                  borderTop: '1px solid #e2e8f0',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px'
                }}>
                  <img
                    src={logoImg}
                    alt="Pentecostal Assemblies of God - Ngungo Assembly Official Seal"
                    style={{
                      width: '54px',
                      height: '54px',
                      objectFit: 'contain',
                      borderRadius: '50%',
                      background: '#ffffff',
                      padding: '3px',
                      border: '1.5px solid #cbd5e1',
                      flexShrink: 0
                    }}
                  />
                  <div>
                    <div style={{ color: '#000055', fontWeight: 800, fontSize: '0.94rem', letterSpacing: '0.03em', textTransform: 'uppercase' }}>
                      PAG Ngungo Assembly Sanctuary
                    </div>
                    <div style={{ color: '#b45309', fontSize: '0.8rem', fontWeight: 700, marginTop: '2px' }}>
                      Mbeere District Headquarters &bull; Embu County
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* District Headquarters & Assemblies Circuit */}
      <section id="district-hq" className="section" style={{ background: '#f8fafc', borderTop: '1px solid #e2e8f0', borderBottom: '1px solid #e2e8f0', padding: '60px 0' }}>
        <div className="container">
          <div className="section-header" style={{ textAlign: 'center', marginBottom: '36px' }}>
            <span style={{ color: '#E87D1E', fontWeight: 800, textTransform: 'uppercase', fontSize: '0.76rem', letterSpacing: '0.12em', display: 'inline-block', marginBottom: '6px' }}>
              DISTRICT JURISDICTION
            </span>
            <h2 style={{ fontSize: 'clamp(1.7rem, 2.8vw, 2.2rem)', color: '#000044', fontWeight: 800, margin: 0 }}>
              Mbeere District &amp; Kyuso Circuit Assemblies
            </h2>
            <p style={{ maxWidth: '720px', margin: '8px auto 0', color: '#64748b', fontSize: '0.95rem' }}>
              Ngungo Assembly provides spiritual fellowship, episcopal covering, and administrative leadership to all constituent assemblies.
            </p>
          </div>

          {/* District Overseer Spotlight — Squared & Dignified */}
          <div style={{
            background: '#ffffff',
            borderRadius: '4px',
            border: '1px solid #e2e8f0',
            borderLeft: '4px solid #E87D1E',
            padding: '22px 28px',
            marginBottom: '32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '18px',
            boxShadow: '0 2px 10px rgba(0, 0, 50, 0.04)',
            userSelect: 'none',
            cursor: 'default'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <img
                src={bishopPhoto}
                alt="Bishop Rev. Clement Simba"
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '4px',
                  objectFit: 'cover',
                  objectPosition: 'top',
                  border: '2px solid #e2e8f0',
                  flexShrink: 0
                }}
              />
              <div>
                <span style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#E87D1E', fontWeight: 800 }}>Episcopal Leadership</span>
                <h3 style={{ margin: '2px 0 3px', fontSize: '1.25rem', color: '#000044', fontWeight: 800 }}>Bishop Rev. Clement Simba</h3>
                <p style={{ margin: 0, fontSize: '0.86rem', color: '#64748b', fontWeight: 600 }}>Presiding Bishop &amp; District Overseer &bull; Mbeere District &amp; Kyuso Circuit</p>
              </div>
            </div>
            <Link to="/leadership" className="btn btn-primary" style={{ padding: '9px 22px', fontSize: '0.84rem', borderRadius: '4px', fontWeight: 700 }}>
              Leadership Directory &rarr;
            </Link>
          </div>

          {/* Assemblies Grid — Squared Architectural Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
            {/* Mbeere District Card */}
            <div style={{ background: '#ffffff', borderRadius: '4px', border: '1px solid #e2e8f0', borderTop: '4px solid #E87D1E', padding: '26px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', userSelect: 'none', cursor: 'default' }}>
              <div style={{ marginBottom: '14px' }}>
                <span style={{ color: '#E87D1E', fontWeight: 800, fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Headquarter Jurisdiction</span>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, margin: '2px 0 0', color: '#000044' }}>Mbeere District Assemblies</h3>
              </div>
              <p style={{ fontSize: '0.88rem', color: '#64748b', marginBottom: '16px' }}>
                Presided over from <strong>Ngungo Assembly</strong> under Bishop Rev. Clement Simba:
              </p>
              <ul style={{ padding: 0, margin: 0, listStyle: 'none' }}>
                {[
                  { name: "Kiamachang'a Assembly", pastor: 'Rev. Rose Nyamwaro' },
                  { name: 'Rwika Assembly', pastor: 'Rev. Samuel Nderitu' },
                  { name: 'Kathera Assembly', pastor: 'Rev. John Ngochi' },
                  { name: 'Ngangari Assembly', pastor: 'Rev. Clement Simba' },
                  { name: 'Mugaari Assembly', pastor: 'Rev. Paul Nyaga' },
                  { name: 'Muumoni Assembly', pastor: 'Rev. Clement Simba' },
                  { name: 'Gikuru Assembly', pastor: 'Rev. David Kimanthi' },
                  { name: 'Ngungo Assembly', pastor: 'Bishop Rev. Clement Simba & Council (HQ)' },
                ].map((item, idx) => (
                  <li key={idx} style={{ padding: '8px 0', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '6px' }}>
                    <span style={{ fontWeight: 700, color: '#1e293b', fontSize: '0.9rem' }}>
                      {idx + 1}. {item.name}
                    </span>
                    <span style={{ color: '#000055', fontSize: '0.82rem', fontWeight: 700, background: '#f8fafc', border: '1px solid #e2e8f0', padding: '2px 8px', borderRadius: '4px' }}>
                      {item.pastor}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Kyuso Circuit Card */}
            <div style={{ background: '#ffffff', borderRadius: '4px', border: '1px solid #e2e8f0', borderTop: '4px solid #000055', padding: '26px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', userSelect: 'none', cursor: 'default' }}>
              <div style={{ marginBottom: '14px' }}>
                <span style={{ color: '#000055', fontWeight: 800, fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Outreach Jurisdiction</span>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, margin: '2px 0 0', color: '#000044' }}>Kyuso Circuit Assemblies (Kitui County)</h3>
              </div>
              <p style={{ fontSize: '0.88rem', color: '#64748b', marginBottom: '16px' }}>
                Missionary extension and church planting branches in Kitui County:
              </p>
              <ul style={{ padding: 0, margin: 0, listStyle: 'none' }}>
                {[
                  { name: 'Marisi Assembly', status: 'Active Circuit Assembly' },
                  { name: 'Matooni Assembly', status: 'Active Circuit Assembly' },
                  { name: 'Kyuso Assembly', status: 'Circuit Plant Center' },
                ].map((item, idx) => (
                  <li key={idx} style={{ padding: '12px 0', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontWeight: 700, color: '#1e293b', fontSize: '0.92rem' }}>
                      {idx + 1}. {item.name}
                    </span>
                    <span style={{ color: '#000044', fontSize: '0.78rem', fontWeight: 700, background: '#f1f5f9', border: '1px solid #e2e8f0', padding: '3px 9px', borderRadius: '4px' }}>
                      {item.status}
                    </span>
                  </li>
                ))}
              </ul>

              <div style={{ marginTop: '20px', background: '#f8fafc', padding: '14px', borderRadius: '4px', borderLeft: '3px solid #000044' }}>
                <p style={{ margin: 0, fontSize: '0.84rem', color: '#475569', lineHeight: 1.55 }}>
                  All assemblies participate in united general conferences, annual youth conventions, and leadership summits hosted at Ngungo District Headquarters.
                </p>
              </div>

              <div style={{ marginTop: '20px' }}>
                <Link to="/assemblies" className="btn btn-secondary" style={{ width: '100%', textAlign: 'center', display: 'block', borderRadius: '4px', padding: '10px 16px', fontSize: '0.85rem' }}>
                  Explore Assemblies Directory &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Official Order of Services — Unified & Professionally Squared */}
      <section id="order-of-services" className="section" style={{ padding: '60px 0', background: '#ffffff' }}>
        <div className="container">
          <div className="section-header" style={{ textAlign: 'center', marginBottom: '32px' }}>
            <span style={{ color: '#E87D1E', fontWeight: 800, textTransform: 'uppercase', fontSize: '0.74rem', letterSpacing: '0.12em', display: 'inline-block', padding: '4px 12px', borderRadius: '4px', background: 'rgba(232, 125, 30, 0.08)', border: '1px solid rgba(232, 125, 30, 0.2)', marginBottom: '8px' }}>
              SERVICE TIMES
            </span>
            <h2 style={{ fontSize: 'clamp(1.7rem, 2.8vw, 2.2rem)', color: '#000044', fontWeight: 800, margin: 0 }}>
              Official Order of Services
            </h2>
            <p style={{ maxWidth: '640px', margin: '8px auto 0', color: '#64748b', fontSize: '0.94rem' }}>
              We welcome all believers and visitors to our regular weekly fellowships at Ngungo Assembly Sanctuary.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
            <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '4px', padding: '22px 16px', textAlign: 'center', userSelect: 'none', cursor: 'default' }}>
              <span style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', color: '#E87D1E', letterSpacing: '0.08em', display: 'block', marginBottom: '8px' }}>Sunday</span>
              <h3 style={{ fontSize: '1.15rem', color: '#0f172a', margin: '0 0 10px', fontWeight: 700 }}>Sunday School</h3>
              <div style={{ background: '#f1f5f9', color: '#1e293b', fontSize: '0.82rem', fontWeight: 700, padding: '7px 12px', borderRadius: '4px', border: '1px solid #e2e8f0', marginBottom: '12px' }}>8:00 AM – 10:00 AM</div>
              <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', padding: '4px 10px', borderRadius: '4px', background: '#f8fafc', border: '1px solid #e2e8f0' }}>All Ages</span>
            </div>

            <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '4px', padding: '22px 16px', textAlign: 'center', userSelect: 'none', cursor: 'default' }}>
              <span style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', color: '#E87D1E', letterSpacing: '0.08em', display: 'block', marginBottom: '8px' }}>Sunday</span>
              <h3 style={{ fontSize: '1.15rem', color: '#0f172a', margin: '0 0 10px', fontWeight: 700 }}>English Service</h3>
              <div style={{ background: '#f1f5f9', color: '#1e293b', fontSize: '0.82rem', fontWeight: 700, padding: '7px 12px', borderRadius: '4px', border: '1px solid #e2e8f0', marginBottom: '12px' }}>8:00 AM – 10:00 AM</div>
              <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', padding: '4px 10px', borderRadius: '4px', background: '#f8fafc', border: '1px solid #e2e8f0' }}>Morning Worship</span>
            </div>

            <div style={{ background: '#ffffff', border: '1.5px solid #E87D1E', borderTop: '4px solid #E87D1E', borderRadius: '4px', padding: '22px 16px', textAlign: 'center', userSelect: 'none', cursor: 'default', boxShadow: '0 2px 8px rgba(232, 125, 30, 0.08)' }}>
              <span style={{ fontSize: '0.72rem', fontWeight: 900, textTransform: 'uppercase', color: '#E87D1E', letterSpacing: '0.08em', display: 'block', marginBottom: '8px' }}>Sunday &bull; Main</span>
              <h3 style={{ fontSize: '1.15rem', color: '#000044', margin: '0 0 10px', fontWeight: 800 }}>Main Service</h3>
              <div style={{ background: '#fff7ed', color: '#9a3412', border: '1px solid #fed7aa', fontSize: '0.82rem', fontWeight: 700, padding: '7px 12px', borderRadius: '4px', marginBottom: '12px' }}>10:30 AM – 1:30 PM</div>
              <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#000044', textTransform: 'uppercase', padding: '4px 10px', borderRadius: '4px', background: 'rgba(0, 0, 68, 0.06)', border: '1px solid rgba(0, 0, 68, 0.12)' }}>Bishop Clement Simba</span>
            </div>

            <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '4px', padding: '22px 16px', textAlign: 'center', userSelect: 'none', cursor: 'default' }}>
              <span style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', color: '#E87D1E', letterSpacing: '0.08em', display: 'block', marginBottom: '8px' }}>Friday</span>
              <h3 style={{ fontSize: '1.15rem', color: '#0f172a', margin: '0 0 10px', fontWeight: 700 }}>Friday Fellowship</h3>
              <div style={{ background: '#f1f5f9', color: '#1e293b', fontSize: '0.82rem', fontWeight: 700, padding: '7px 12px', borderRadius: '4px', border: '1px solid #e2e8f0', marginBottom: '12px' }}>7:00 PM – 9:00 PM</div>
              <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', padding: '4px 10px', borderRadius: '4px', background: '#f8fafc', border: '1px solid #e2e8f0' }}>Prayer &amp; Revival</span>
            </div>

            <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '4px', padding: '22px 16px', textAlign: 'center', userSelect: 'none', cursor: 'default' }}>
              <span style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', color: '#E87D1E', letterSpacing: '0.08em', display: 'block', marginBottom: '8px' }}>Saturday</span>
              <h3 style={{ fontSize: '1.15rem', color: '#0f172a', margin: '0 0 10px', fontWeight: 700 }}>Youth Fellowship</h3>
              <div style={{ background: '#f1f5f9', color: '#1e293b', fontSize: '0.82rem', fontWeight: 700, padding: '7px 12px', borderRadius: '4px', border: '1px solid #e2e8f0', marginBottom: '12px' }}>4:00 PM – 6:00 PM</div>
              <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', padding: '4px 10px', borderRadius: '4px', background: '#f8fafc', border: '1px solid #e2e8f0' }}>Teens &amp; Young Adults</span>
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission & Mandate — Squared Architectural Cards */}
      <section id="vision-mission" className="vision-mission-section" style={{ background: '#f8fafc', padding: '60px 0', borderTop: '1px solid #e2e8f0', borderBottom: '1px solid #e2e8f0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
            <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderTop: '3px solid #000044', borderRadius: '4px', padding: '28px 24px', userSelect: 'none', cursor: 'default' }}>
              <span style={{ color: '#E87D1E', fontWeight: 800, fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Future &amp; Purpose</span>
              <h3 style={{ fontSize: '1.25rem', color: '#000044', fontWeight: 800, margin: '4px 0 10px' }}>Our Vision</h3>
              <p style={{ fontSize: '0.92rem', color: '#475569', lineHeight: 1.65, margin: 0 }}>
                To see every person in Kenya and beyond encounter the transforming love of Jesus Christ and become a committed disciple who impacts their world for God's Kingdom.
              </p>
            </div>
            <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderTop: '3px solid #E87D1E', borderRadius: '4px', padding: '28px 24px', userSelect: 'none', cursor: 'default' }}>
              <span style={{ color: '#E87D1E', fontWeight: 800, fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Calling &amp; Ministry</span>
              <h3 style={{ fontSize: '1.25rem', color: '#000044', fontWeight: 800, margin: '4px 0 10px' }}>Our Mission</h3>
              <p style={{ fontSize: '0.92rem', color: '#475569', lineHeight: 1.65, margin: 0 }}>
                To glorify God by evangelizing the lost, discipling believers, equipping leaders and establishing communities of faith that reproduce and multiply across nations.
              </p>
            </div>
            <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderTop: '3px solid #000044', borderRadius: '4px', padding: '28px 24px', userSelect: 'none', cursor: 'default' }}>
              <span style={{ color: '#E87D1E', fontWeight: 800, fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Biblical Commission</span>
              <h3 style={{ fontSize: '1.25rem', color: '#000044', fontWeight: 800, margin: '4px 0 10px' }}>Our Mandate</h3>
              <p style={{ fontSize: '0.92rem', color: '#475569', lineHeight: 1.65, margin: 0 }}>
                The Great Commission &mdash; &ldquo;Therefore go and make disciples of all nations, baptizing them in the name of the Father, Son and Holy Spirit.&rdquo; &mdash; Matthew 28:19
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Core Values — Clean, Squared, No Icons */}
      <section className="section values-section" style={{ padding: '60px 0', background: '#ffffff' }}>
        <div className="container">
          <div className="section-header" style={{ textAlign: 'center', marginBottom: '36px' }}>
            <span style={{ color: '#E87D1E', fontWeight: 800, textTransform: 'uppercase', fontSize: '0.74rem', letterSpacing: '0.12em', display: 'inline-block', padding: '4px 12px', borderRadius: '4px', background: 'rgba(232, 125, 30, 0.08)', border: '1px solid rgba(232, 125, 30, 0.2)', marginBottom: '8px' }}>
              WHAT DRIVES US
            </span>
            <h2 style={{ fontSize: 'clamp(1.7rem, 2.8vw, 2.2rem)', color: '#000044', fontWeight: 800, margin: 0 }}>
              Our Core Values
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
            {values.map((v, i) => (
              <div key={i} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '4px', padding: '22px 20px', userSelect: 'none', cursor: 'default' }}>
                <span style={{ color: '#E87D1E', fontWeight: 800, fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Pillar {i + 1}</span>
                <h3 style={{ fontSize: '1.12rem', color: '#000044', fontWeight: 800, margin: '4px 0 8px' }}>{v.label}</h3>
                <p style={{ fontSize: '0.88rem', color: '#475569', lineHeight: 1.6, margin: 0 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statement of Faith — Clean Squared Numbers */}
      <section id="statement-of-faith" className="section faith-section" style={{ padding: '60px 0', background: '#f8fafc', borderTop: '1px solid #e2e8f0' }}>
        <div className="container">
          <div className="section-header" style={{ textAlign: 'center', marginBottom: '36px' }}>
            <span style={{ color: '#E87D1E', fontWeight: 800, textTransform: 'uppercase', fontSize: '0.74rem', letterSpacing: '0.12em', display: 'inline-block', padding: '4px 12px', borderRadius: '4px', background: 'rgba(232, 125, 30, 0.08)', border: '1px solid rgba(232, 125, 30, 0.2)', marginBottom: '8px' }}>
              WHAT WE BELIEVE
            </span>
            <h2 style={{ fontSize: 'clamp(1.7rem, 2.8vw, 2.2rem)', color: '#000044', fontWeight: 800, margin: 0 }}>
              Statement of Faith
            </h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', maxWidth: '860px', margin: '0 auto' }}>
            {faith.map((point, i) => (
              <div key={i} style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', padding: '16px 20px', background: '#ffffff', borderRadius: '4px', border: '1px solid #e2e8f0', borderLeft: '4px solid #000044', userSelect: 'none', cursor: 'default' }}>
                <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#E87D1E', background: '#fff7ed', border: '1px solid #ffedd5', padding: '3px 8px', borderRadius: '4px', flexShrink: 0 }}>
                  {String(i + 1).padStart(2, '0')}
                </div>
                <p style={{ fontSize: '0.94rem', color: '#334155', lineHeight: 1.7, margin: 0 }}>{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Clean Call To Action Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <span className="cta-badge">FELLOWSHIP WITH US</span>
            <h2>Join Our Church Family</h2>
            <p style={{ maxWidth: '640px', margin: '0 auto 24px' }}>
              Whether through Sunday worship, weekly prayer fellowship, or serving in our departments &mdash; there is a blessed place for you at Pentecostal Assemblies of God - Ngungo Assembly.
            </p>
            <div className="cta-buttons">
              <Link to="/contact" className="btn btn-primary" style={{ borderRadius: '4px', fontWeight: 700, padding: '12px 24px' }}>
                Connect With Pastors
              </Link>
              <Link to="/assemblies" className="btn btn-secondary" style={{ borderRadius: '4px', fontWeight: 700, padding: '12px 24px' }}>
                Find An Assembly
              </Link>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
};

export default About;