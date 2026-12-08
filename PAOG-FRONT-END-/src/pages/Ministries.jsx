import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import worshipPhoto from '../assets/galary 6.jpg';
import instrumentalistsPhoto from '../assets/galary 10.jpg';
import choirPhoto from '../assets/galary 5.jpg';
import usheringPhoto from '../assets/galary 13.jpg';

const scrollToHash = (hash) => {
  if (!hash) return;
  const el = document.querySelector(hash);
  if (!el) return;
  const headerHeight = document.querySelector('.site-header-wrapper')?.offsetHeight || 80;
  const top = el.getBoundingClientRect().top + window.pageYOffset - headerHeight - 16;
  window.scrollTo({ top, behavior: 'smooth' });
};

const MINISTRIES = [
  {
    id: 'worship',
    name: 'Praise and Worship',
    summary: 'Leading the congregation in anointed song leading, scriptural praise, and Spirit-filled sanctuary worship.',
    image: worshipPhoto,
    imagePosition: 'center center',
    activities: [
      'English & Main Sunday service worship',
      'Vocal preparation & Friday revival nights',
      'District conferences & evangelistic rallies'
    ]
  },
  {
    id: 'instrumentalists',
    name: 'Instrumentalist Ministry',
    summary: 'Serving the sanctuary with disciplined live music on keyboards, guitars, drums, and audio sound mixing.',
    image: instrumentalistsPhoto,
    imagePosition: 'center 55%',
    activities: [
      'Keyboard, guitar & percussion accompaniment',
      'Sanctuary sound engineering & live mixing',
      'Instrumental training for upcoming musicians'
    ]
  },
  {
    id: 'choir',
    name: 'Choir Ministry',
    summary: 'Glorifying God through four-part choral anthems, sacred hymns, and seasonal gospel presentations.',
    image: choirPhoto,
    imagePosition: 'center center',
    activities: [
      'Four-part harmony Sunday ministrations',
      'Easter, Christmas & Thanksgiving cantatas',
      'District music festivals & choral rehearsals'
    ]
  },
  {
    id: 'ushering',
    name: 'Ushering Ministry',
    summary: 'Welcoming worshippers and guests with Christian warmth, orderly seating, and reverent sanctuary protocol.',
    image: usheringPhoto,
    imagePosition: 'center center',
    activities: [
      'Receiving & seating visitors warmly',
      'Orderly sanctuary & offertory stewardship',
      'Protocol coordination during district gatherings'
    ]
  }
];

const Ministries = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const timer = setTimeout(() => {
      scrollToHash(hash);
    }, 120);
    return () => clearTimeout(timer);
  }, [hash]);

  return (
    <main className="ministries-page" style={{ backgroundColor: '#f8fafc', minHeight: '100vh', paddingBottom: '48px' }}>
      {/* Compact Page Banner */}
      <section className="page-banner" style={{ background: 'linear-gradient(135deg, #000044 0%, #000066 100%)', minHeight: '130px', padding: 0 }}>
        <div className="banner-overlay" style={{ background: 'rgba(0, 0, 40, 0.42)' }}></div>
        <div className="container">
          <div className="banner-content" style={{ textAlign: 'center', maxWidth: '880px', margin: '0 auto', padding: '22px 16px' }}>
            <h1 style={{ color: '#ffffff', fontFamily: 'Poppins, sans-serif', fontSize: 'clamp(1.65rem, 3.2vw, 2.3rem)', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.02em', margin: '0 0 6px', lineHeight: 1.15 }}>
              Sanctuary Ministries
            </h1>
            <p style={{ color: 'rgba(255, 255, 255, 0.92)', fontSize: '0.95rem', lineHeight: 1.5, margin: '0 auto', maxWidth: '680px' }}>
              Worship, music, choral harmony, and hospitable service at PAG Ngungo Assembly.
            </p>
          </div>
        </div>
      </section>

      {/* Alternating Text & Photo Showcase */}
      <section className="section" style={{ padding: '32px 0' }}>
        <div className="container">
          <div className="ministry-alt-list">
            {MINISTRIES.map((min) => (
              <article id={min.id} key={min.id} className="ministry-alt-row">
                <div className="ministry-alt-text">
                  <h2 className="ministry-alt-title">{min.name}</h2>
                  <p className="ministry-alt-summary">{min.summary}</p>
                  <ul className="dept-card-activities">
                    {min.activities.map((act, idx) => (
                      <li key={idx}>
                        <CheckCircle2 size={15} color="#E87D1E" style={{ flexShrink: 0, marginTop: '3px' }} />
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="ministry-alt-media">
                  <img
                    src={min.image}
                    alt={min.name}
                    style={{ objectPosition: min.imagePosition }}
                    loading="lazy"
                  />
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
              Looking for Church Departments?
            </h2>
            <p style={{ color: '#64748b', fontSize: '0.94rem', maxWidth: '580px', margin: '0 auto 20px', lineHeight: 1.55 }}>
              Explore Women, Men, Youth, and Sunday School departments across PAG Ngungo Assembly.
            </p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link
                to="/departments"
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
                Church Departments <ArrowRight size={15} />
              </Link>
              <Link
                to="/programs"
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
                Weekly Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Ministries;
