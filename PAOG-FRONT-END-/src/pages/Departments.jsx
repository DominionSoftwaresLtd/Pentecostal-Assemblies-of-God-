import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Clock } from 'lucide-react';

const scrollToHash = (hash) => {
  if (!hash) return;
  const el = document.querySelector(hash);
  if (!el) return;
  const headerHeight = document.querySelector('.site-header-wrapper')?.offsetHeight || 80;
  const top = el.getBoundingClientRect().top + window.pageYOffset - headerHeight - 16;
  window.scrollTo({ top, behavior: 'smooth' });
};

const DEPARTMENTS = [
  {
    id: 'women',
    name: 'Women Department',
    schedule: 'Weekly Prayer & Home Fellowship',
    summary: 'Uniting mothers, sisters, and young women in prayer intercession, godly home stewardship, and community outreach.',
    activities: [
      'Weekly intercessory prayer chains',
      'Family & godly parenting mentorship',
      'Home, maternity & hospital visitations'
    ],
    contactParam: 'women',
    btnText: 'Connect with Women Dept'
  },
  {
    id: 'men',
    name: 'Men Department',
    schedule: 'Monthly Brotherhood Fellowship',
    summary: 'Building men of spiritual integrity to lead their households faithfully and steward church growth projects.',
    activities: [
      'Monthly brotherhood prayer breakfast',
      'Sanctuary development & stewardship',
      'Fathers-and-sons mentorship & outreach'
    ],
    contactParam: 'men',
    btnText: 'Join Men Fellowship'
  },
  {
    id: 'youth',
    name: 'Youth Department',
    schedule: 'Saturdays 4:00 PM – 6:00 PM',
    summary: 'Empowering teens and young adults through vibrant worship, biblical truth, talent development, and mentorship.',
    activities: [
      'Saturday Youth Fellowship & Word sessions',
      'Music, vocals & creative media mentorship',
      'Evangelistic outreaches & district rallies'
    ],
    contactParam: 'youth',
    btnText: 'Connect with Youth Dept'
  },
  {
    id: 'sundayschool',
    name: 'Sunday School Department',
    schedule: 'Sundays 8:00 AM – 10:00 AM',
    summary: 'Grounding children from toddlers to pre-teens in Scripture, joyful worship, and foundational Christian character.',
    activities: [
      'Age-graded Sunday School Bible classes',
      'Scripture memory & children’s choir',
      'Dedicated teacher mentorship & care'
    ],
    contactParam: 'sundayschool',
    btnText: 'Enroll Child / Volunteer'
  }
];

const Departments = () => {
  const { hash } = useLocation();
  const [activeTab, setActiveTab] = useState('women');

  useEffect(() => {
    if (!hash) return;
    const timer = setTimeout(() => {
      scrollToHash(hash);
      setActiveTab(hash.replace('#', ''));
    }, 120);
    return () => clearTimeout(timer);
  }, [hash]);

  return (
    <main className="departments-page" style={{ backgroundColor: '#f8fafc', minHeight: '100vh', paddingBottom: '48px' }}>
      {/* Compact Page Banner */}
      <section className="page-banner" style={{ background: 'linear-gradient(135deg, #000044 0%, #000066 100%)', minHeight: '130px', padding: 0 }}>
        <div className="banner-overlay" style={{ background: 'rgba(0, 0, 40, 0.42)' }}></div>
        <div className="container">
          <div className="banner-content" style={{ textAlign: 'center', maxWidth: '880px', margin: '0 auto', padding: '22px 16px' }}>
            <h1 style={{ color: '#ffffff', fontFamily: 'Poppins, sans-serif', fontSize: 'clamp(1.65rem, 3.2vw, 2.3rem)', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.02em', margin: '0 0 6px', lineHeight: 1.15 }}>
              Church Departments
            </h1>
            <p style={{ color: 'rgba(255, 255, 255, 0.92)', fontSize: '0.95rem', lineHeight: 1.5, margin: '0 auto', maxWidth: '680px' }}>
              Every generation nurtured in faith through our four core church departments at PAG Ngungo Assembly.
            </p>
          </div>
        </div>
      </section>

      {/* Soft Pill Jump Bar */}
      <div
        className="dept-jump-bar"
        style={{
          background: '#ffffff',
          borderBottom: '1px solid #e2e8f0',
          position: 'sticky',
          top: '116px',
          zIndex: 90
        }}
      >
        <div className="container">
          <div
            className="dept-jump-inner"
            style={{
              display: 'flex',
              overflowX: 'auto',
              gap: '8px',
              padding: '12px 0',
              scrollbarWidth: 'none',
              justifyContent: 'center'
            }}
          >
            {DEPARTMENTS.map((dept) => {
              const isActive = activeTab === dept.id;
              return (
                <a
                  key={dept.id}
                  href={`#${dept.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveTab(dept.id);
                    scrollToHash(`#${dept.id}`);
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    padding: '7px 16px',
                    borderRadius: '999px',
                    fontSize: '0.84rem',
                    fontWeight: 700,
                    textDecoration: 'none',
                    whiteSpace: 'nowrap',
                    background: isActive ? '#000055' : '#f1f5f9',
                    color: isActive ? '#ffffff' : '#334155',
                    transition: 'all 0.2s ease'
                  }}
                >
                  {dept.name}
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Concise 2x2 Departments Grid */}
      <section className="section" style={{ padding: '32px 0' }}>
        <div className="container">
          <div className="dept-cards-grid">
            {DEPARTMENTS.map((dept) => (
              <article id={dept.id} key={dept.id} className="dept-card-clean">
                <div>
                  <div className="dept-card-clean-top" style={{ marginBottom: '10px' }}>
                    <h2 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', fontFamily: 'Poppins, sans-serif' }}>
                      {dept.name}
                    </h2>
                    <span className="dept-card-schedule-pill">
                      <Clock size={13} /> {dept.schedule}
                    </span>
                  </div>

                  <p style={{ color: '#475569', fontSize: '0.92rem', lineHeight: 1.55, margin: '0 0 14px' }}>
                    {dept.summary}
                  </p>

                  <ul className="dept-card-activities">
                    {dept.activities.map((act, idx) => (
                      <li key={idx}>
                        <CheckCircle2 size={15} color="#E87D1E" style={{ flexShrink: 0, marginTop: '3px' }} />
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <Link
                    to={`/contact?dept=${dept.contactParam}`}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '9px 20px',
                      borderRadius: '999px',
                      background: '#000055',
                      color: '#ffffff',
                      fontSize: '0.84rem',
                      fontWeight: 700,
                      textDecoration: 'none'
                    }}
                  >
                    {dept.btnText} <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Light Bottom Section — Distinct from Dark Footer */}
      <section className="section" style={{ padding: '8px 0 12px' }}>
        <div className="container">
          <div className="dept-cta-light-box">
            <h2 style={{ fontSize: 'clamp(1.3rem, 2.5vw, 1.65rem)', fontWeight: 800, margin: '0 0 8px', color: '#0f172a', fontFamily: 'Poppins, sans-serif' }}>
              Looking for Sanctuary Ministries?
            </h2>
            <p style={{ color: '#64748b', fontSize: '0.94rem', maxWidth: '580px', margin: '0 auto 20px', lineHeight: 1.55 }}>
              Explore Praise &amp; Worship, Instrumentalists Band, Sanctuary Choir, and Ushering &amp; Protocol.
            </p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link
                to="/ministries"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: '#000055',
                  color: '#ffffff',
                  fontWeight: 700,
                  padding: '10px 22px',
                  borderRadius: '999px',
                  fontSize: '0.88rem',
                  textDecoration: 'none'
                }}
              >
                Sanctuary Ministries <ArrowRight size={15} />
              </Link>
              <Link
                to="/assemblies"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  border: '1.5px solid #cbd5e1',
                  color: '#0f172a',
                  fontWeight: 700,
                  padding: '10px 20px',
                  borderRadius: '999px',
                  fontSize: '0.88rem',
                  textDecoration: 'none'
                }}
              >
                District Assemblies
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Departments;
