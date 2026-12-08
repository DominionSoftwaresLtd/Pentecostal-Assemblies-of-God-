import React from 'react';
import { Link } from 'react-router-dom';

const Programs = () => {
  return (
    <main className="programs-page">

      {/* Page Banner */}
      <section className="page-banner" style={{ background: 'linear-gradient(135deg, #000044 0%, #000066 100%)', minHeight: '200px', padding: '54px 0 46px' }}>
        <div className="banner-overlay" style={{ background: 'rgba(0, 0, 40, 0.45)' }}></div>
        <div className="container">
          <div className="banner-content" style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto' }}>
            <h1 style={{ color: '#ffffff', fontFamily: 'Poppins, sans-serif', fontSize: 'clamp(2rem, 4.5vw, 3.2rem)', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.02em', margin: '0 0 12px', lineHeight: 1.2 }}>
              Church Programs &amp; Gatherings
            </h1>
            <p style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '1.05rem', lineHeight: 1.7, margin: '0 auto', maxWidth: '720px' }}>
              Pentecostal Assemblies of God &mdash; Ngungo Assembly (Mbeere District Headquarters) &mdash; Transforming lives through regular worship, Spirit-filled fellowships, and district-wide revivals.
            </p>
          </div>
        </div>
      </section>

      {/* Official Order of Services Section */}
      <section style={{ background: '#f8fafc', padding: '48px 0', borderBottom: '1px solid #e2e8f0' }}>
        <div className="container">
          <div className="section-header" style={{ textAlign: 'center', marginBottom: '32px' }}>
            <span className="section-subtitle">Weekly Order of Services</span>
            <h2 className="section-title">Sanctuary Timetable</h2>
            <p className="section-description" style={{ maxWidth: '680px', margin: '0 auto' }}>
              Join us weekly at Ngungo Assembly Sanctuary for life-changing worship, systematic Bible teaching, and fervent prayer.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: '16px'
          }}>
            <div style={{ background: '#ffffff', borderRadius: '14px', padding: '24px 20px', borderTop: '4px solid #f59e0b', boxShadow: '0 4px 16px rgba(0,0,0,0.05)', textAlign: 'center' }}>
              <div style={{ color: '#b45309', fontWeight: 800, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Sunday 8:00 AM – 10:00 AM</div>
              <h3 style={{ fontSize: '1.2rem', color: '#1e293b', margin: '8px 0 6px', fontWeight: 800 }}>Sunday School</h3>
              <p style={{ fontSize: '0.84rem', color: '#64748b', margin: 0, lineHeight: 1.5 }}>Children &amp; youth classes with solid biblical foundations &amp; memory verses.</p>
            </div>

            <div style={{ background: '#ffffff', borderRadius: '14px', padding: '24px 20px', borderTop: '4px solid #3b82f6', boxShadow: '0 4px 16px rgba(0,0,0,0.05)', textAlign: 'center' }}>
              <div style={{ color: '#1d4ed8', fontWeight: 800, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Sunday 8:00 AM – 10:00 AM</div>
              <h3 style={{ fontSize: '1.2rem', color: '#1e293b', margin: '8px 0 6px', fontWeight: 800 }}>English Service</h3>
              <p style={{ fontSize: '0.84rem', color: '#64748b', margin: 0, lineHeight: 1.5 }}>Early morning worship, Scripture exposition, and spiritual teaching.</p>
            </div>

            <div style={{ background: '#ffffff', borderRadius: '14px', padding: '24px 20px', borderTop: '4px solid #10b981', boxShadow: '0 4px 16px rgba(0,0,0,0.05)', textAlign: 'center' }}>
              <div style={{ color: '#15803d', fontWeight: 800, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Sunday 10:30 AM – 1:30 PM</div>
              <h3 style={{ fontSize: '1.2rem', color: '#1e293b', margin: '8px 0 6px', fontWeight: 800 }}>Main Service</h3>
              <p style={{ fontSize: '0.84rem', color: '#64748b', margin: 0, lineHeight: 1.5 }}>Our main celebration service with Choir, Praise &amp; Worship, and preaching.</p>
            </div>

            <div style={{ background: '#ffffff', borderRadius: '14px', padding: '24px 20px', borderTop: '4px solid #8b5cf6', boxShadow: '0 4px 16px rgba(0,0,0,0.05)', textAlign: 'center' }}>
              <div style={{ color: '#6d28d9', fontWeight: 800, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Friday 7:00 PM – 9:00 PM</div>
              <h3 style={{ fontSize: '1.2rem', color: '#1e293b', margin: '8px 0 6px', fontWeight: 800 }}>Friday Fellowship</h3>
              <p style={{ fontSize: '0.84rem', color: '#64748b', margin: 0, lineHeight: 1.5 }}>Midweek fervent prayer, intercession, healing, and spiritual renewal.</p>
            </div>

            <div style={{ background: '#ffffff', borderRadius: '14px', padding: '24px 20px', borderTop: '4px solid #f43f5e', boxShadow: '0 4px 16px rgba(0,0,0,0.05)', textAlign: 'center' }}>
              <div style={{ color: '#be123c', fontWeight: 800, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Saturday 4:00 PM – 6:00 PM</div>
              <h3 style={{ fontSize: '1.2rem', color: '#1e293b', margin: '8px 0 6px', fontWeight: 800 }}>Youth Fellowship</h3>
              <p style={{ fontSize: '0.84rem', color: '#64748b', margin: 0, lineHeight: 1.5 }}>Youth-led praise, instrumental sessions, discussions &amp; talent mentorship.</p>
            </div>
          </div>
        </div>
      </section>

      {/* District Assemblies Link Banner */}
      <section style={{ background: '#0f172a', padding: '60px 0', color: '#ffffff' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <span style={{ color: '#E87D1E', textTransform: 'uppercase', letterSpacing: '1.5px', fontWeight: 800, fontSize: '0.82rem' }}>
            Episcopal Network
          </span>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, margin: '10px 0 16px', color: '#ffffff' }}>
            Explore All 8 Mbeere District &amp; Kyuso Circuit Assemblies
          </h2>
          <p style={{ maxWidth: '640px', margin: '0 auto 28px', color: '#cbd5e1', fontSize: '0.95rem', lineHeight: 1.6 }}>
            Connect with your local assembly, reverend pastor, and fellowship timetable across the district.
          </p>
          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/assemblies" className="btn btn-primary">
              View Assemblies Directory
            </Link>
            <Link to="/leadership" className="btn btn-secondary">
              District Leadership Council
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
};

export default Programs;
