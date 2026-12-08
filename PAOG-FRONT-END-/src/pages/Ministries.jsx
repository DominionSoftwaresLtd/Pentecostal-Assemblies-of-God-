import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  CheckCircle2, 
  ArrowRight
} from 'lucide-react';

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
    num: '01',
    name: 'Praise and Worship',
    tagline: 'Leading the Congregation in Spirit and in Truth',
    schedule: 'Weekly Vocal Rehearsals & Sunday Services',
    verse: '"Yet a time is coming and has now come when the true worshipers will worship the Father in the Spirit and in truth, for they are the kind of worshipers the Father seeks." — John 4:23 (NIV)',
    themeColor: '#000066',
    accentColor: '#fbbf24',
    bgGradient: 'linear-gradient(145deg, #000045 0%, #000066 60%, #001f7a 100%)',
    lead: "The Praise and Worship team ushers the sanctuary congregation into the manifest, transformative presence of the Holy Spirit through anointed song leading, scriptural praise, and deep worship.",
    mission: 'To cultivate a sacred atmosphere where miracles happen, heavy hearts are liberated, and Jesus Christ is exalted with holy reverence.',
    activities: [
      'Leading worship during English Service (8:00 AM - 10:00 AM) and Main Service (10:30 AM - 1:30 PM)',
      'Midweek spiritual preparation, vocal harmony training, and prayer intercession',
      'Special praise explosion nights, Friday revival vigils, and district convocations',
      'Vocal coaching for young talent and aspiring song leaders',
      'Ministering during district conferences, evangelistic crusades, and joint rallies'
    ],
    contactParam: 'worship',
    btnText: 'Audition / Join Worship Team'
  },
  {
    id: 'instrumentalists',
    num: '02',
    name: 'Instrumentalist Ministry',
    tagline: 'Band, Acoustics & Audio Engineering Excellence',
    schedule: 'Weekly Band Practice & Technical Sound Checks',
    verse: '"Praise him with the sounding of the trumpet, praise him with the harp and lyre, praise him with timbrel and dancing, praise him with the strings and pipe..." — Psalm 150:3-4 (NIV)',
    themeColor: '#000066',
    accentColor: '#38bdf8',
    bgGradient: 'linear-gradient(145deg, #000033 0%, #000066 50%, #0b1f66 100%)',
    lead: "A disciplined collective of skilled Christian musicians serving on keyboards, drums, acoustic guitars, bass, lead guitars, and state-of-the-art sanctuary audio systems with musical mastery.",
    mission: 'To support the worship experience with high musical craftsmanship, spiritual sensitivity, and crisp sanctuary audio amplification.',
    activities: [
      'Keyboard, synthesizer, and piano accompaniment for all services',
      'Dynamic acoustic, electric, and bass guitar grooves',
      'Drumming and percussion sets providing steady, vibrant rhythm',
      'Sound engineering, live mixing, microphone equalization, and stage management',
      'Training and hands-on workshops for youth and beginner instrumentalists'
    ],
    contactParam: 'instrumentalists',
    btnText: 'Join Instrumentalist Band'
  },
  {
    id: 'choir',
    num: '03',
    name: 'Choir Ministry',
    tagline: 'Choral Anthems, Classic Hymns & Revival Melodies',
    schedule: 'Weekly Choir Rehearsals & Festive Presentations',
    verse: '"Let the message of Christ dwell among you richly as you teach and admonish one another with all wisdom through psalms, hymns, and songs from the Spirit, singing to God with gratitude in your hearts." — Colossians 3:16 (NIV)',
    themeColor: '#000066',
    accentColor: '#f472b6',
    bgGradient: 'linear-gradient(145deg, #000045 0%, #001254 50%, #000066 100%)',
    lead: "The Sanctuary Choir glorifies God through rich multi-part choral anthems, time-honored Christian hymns, festive Easter and Christmas cantatas, and vibrant revival melodies.",
    mission: 'To preserve sacred choral excellence, stir spiritual joy across all generations, and minister salvation through gospel music.',
    activities: [
      'Four-part harmony presentation songs (Soprano, Alto, Tenor, Bass) during Sunday services',
      'Special festive musical cantatas for Easter, Christmas, and Thanksgiving',
      'Participation in Mbeere District and national PAG music festivals',
      'Recording, song composition, and preserving indigenous gospel melodies',
      'Weekly fellowship, mutual prayer support, and vocal development'
    ],
    contactParam: 'choir',
    btnText: 'Join Sanctuary Choir'
  },
  {
    id: 'ushering',
    num: '04',
    name: 'Ushering Ministry',
    tagline: 'Sanctuary Hospitality, Protocol & Reverence',
    schedule: 'Every Sunday Service & Special District Convocations',
    verse: '"Better is one day in your courts than a thousand elsewhere; I would rather be a doorkeeper in the house of my God than dwell in the tents of the wicked." — Psalm 84:10 (NIV)',
    themeColor: '#000066',
    accentColor: '#34d399',
    bgGradient: 'linear-gradient(145deg, #00003b 0%, #000066 50%, #064e3b 100%)',
    lead: "The warm, welcoming face of PAG Ngungo Assembly. Our Ushering & Protocol ministry ensures every worshipper and visiting guest experiences Christian warmth, order, and reverence in the sanctuary.",
    mission: 'To maintain sacred sanctuary dignity, facilitate smooth congregation seating, receive guests, and coordinate offertory with utmost integrity.',
    activities: [
      'Warmly receiving, welcoming, and registering first-time visitors and guests',
      'Orderly sanctuary seating management and crowd navigation',
      'Reverent collection and safe handling of tithes and offerings',
      'Sanctuary preparation, bulletin distribution, and ventilation monitoring',
      'Protocol coordination during episcopal district meetings and ministerial convocations'
    ],
    contactParam: 'ushering',
    btnText: 'Volunteer as an Usher'
  }
];

const Ministries = () => {
  const { hash } = useLocation();
  const [activeTab, setActiveTab] = useState('worship');

  useEffect(() => {
    if (!hash) return;
    const timer = setTimeout(() => {
      scrollToHash(hash);
      setActiveTab(hash.replace('#', ''));
    }, 120);
    return () => clearTimeout(timer);
  }, [hash]);

  return (
    <main className="ministries-page" style={{ backgroundColor: '#f4f6fb', minHeight: '100vh', paddingBottom: '70px' }}>
      
      {/* Page Banner with Deep Navy Identity */}
      <section className="page-banner" style={{ background: 'linear-gradient(135deg, #000044 0%, #000066 100%)', minHeight: '130px', padding: 0 }}>
        <div className="banner-overlay" style={{ background: 'rgba(0, 0, 40, 0.42)' }}></div>
        <div className="container">
          <div className="banner-content" style={{ textAlign: 'center', maxWidth: '880px', margin: '0 auto', padding: '22px 16px' }}>
            <h1 style={{ color: '#ffffff', fontFamily: 'Poppins, sans-serif', fontSize: 'clamp(1.65rem, 3.2vw, 2.3rem)', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.02em', margin: '0 0 6px', lineHeight: 1.15 }}>
              Sanctuary Ministries
            </h1>
            <p style={{ color: 'rgba(255, 255, 255, 0.92)', fontSize: '0.95rem', lineHeight: 1.5, margin: '0 auto', maxWidth: '700px' }}>
              Elevating corporate worship through music, choral ministry, and hospitable protocol at PAG Ngungo Assembly.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Jump Bar */}
      <div
        className="dept-jump-bar"
        style={{
          background: '#ffffff',
          borderBottom: '2px solid #e2e8f0',
          boxShadow: '0 2px 8px rgba(0, 0, 85, 0.05)',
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
              gap: '10px',
              padding: '14px 0',
              scrollbarWidth: 'none'
            }}
          >
            {MINISTRIES.map(min => {
              const isActive = activeTab === min.id;
              return (
                <a
                  key={min.id}
                  href={`#${min.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveTab(min.id);
                    scrollToHash(`#${min.id}`);
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    padding: '9px 20px',
                    borderRadius: '4px',
                    fontSize: '0.88rem',
                    fontWeight: 700,
                    letterSpacing: '0.02em',
                    textDecoration: 'none',
                    whiteSpace: 'nowrap',
                    userSelect: 'none',
                    transition: 'none',
                    background: isActive ? '#000055' : '#ffffff',
                    color: isActive ? '#ffffff' : '#000055',
                    border: isActive ? '1.5px solid #000055' : '1.5px solid #cbd5e1'
                  }}
                >
                  {min.name}
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Ministries Grid — Wide, Spacious Cards */}
      <div className="container">
        <div className="dept-showcase-list">
          {MINISTRIES.map((min) => {
            return (
              <section
                id={min.id}
                key={min.id}
                className="dept-showcase-card"
                style={{
                  background: '#ffffff',
                  borderRadius: '10px',
                  boxShadow: '0 4px 16px rgba(0, 0, 85, 0.06)',
                  border: '1px solid #cbd5e1',
                  overflow: 'hidden'
                }}
              >
                {/* Header Strip with Deep Royal Navy */}
                <div
                  className="dept-showcase-header"
                  style={{
                    background: 'linear-gradient(135deg, #000044 0%, #000066 100%)',
                    color: '#ffffff',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '16px',
                    borderBottom: '3px solid #000033'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                      <span style={{
                        background: 'rgba(255, 255, 255, 0.15)',
                        color: '#ffffff',
                        fontWeight: 800,
                        fontSize: '0.74rem',
                        textTransform: 'uppercase',
                        padding: '4px 10px',
                        borderRadius: '3px',
                        letterSpacing: '0.08em',
                        border: '1px solid rgba(255, 255, 255, 0.3)'
                      }}>
                        Ministry {min.num}
                      </span>
                      <span style={{ color: 'rgba(255, 255, 255, 0.85)', fontSize: '0.85rem', fontWeight: 600 }}>PAG Ngungo Sanctuary</span>
                    </div>
                    <h2 style={{ margin: '2px 0 4px', fontSize: '1.75rem', fontWeight: 900, color: '#ffffff', fontFamily: 'Poppins, sans-serif', textTransform: 'uppercase', letterSpacing: '0.02em' }}>
                      {min.name}
                    </h2>
                    <p style={{ margin: 0, fontSize: '0.92rem', color: 'rgba(255, 255, 255, 0.9)', fontWeight: 500 }}>
                      {min.tagline}
                    </p>
                  </div>

                  <div style={{
                    background: 'rgba(255, 255, 255, 0.12)',
                    padding: '8px 16px',
                    borderRadius: '4px',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    fontSize: '0.86rem',
                    fontWeight: 700,
                    color: '#ffffff',
                    letterSpacing: '0.02em'
                  }}>
                    {min.schedule}
                  </div>
                </div>

                {/* Card Body */}
                <div className="dept-showcase-body">
                  <div className="dept-showcase-inner-grid">
                    
                    {/* Left Column: Description & Scripture */}
                    <div>
                      <h3 style={{ fontSize: '1.15rem', color: '#000055', fontWeight: 800, marginBottom: '10px' }}>
                        Ministry Calling &amp; Vision
                      </h3>
                      <p style={{ color: '#334155', fontSize: '0.98rem', lineHeight: 1.7, marginBottom: '16px' }}>
                        {min.lead}
                      </p>
                      
                      <div style={{
                        background: '#f8fafc',
                        borderLeft: '4px solid #000055',
                        padding: '16px 20px',
                        borderRadius: '0 4px 4px 0',
                        marginBottom: '20px'
                      }}>
                        <p style={{ fontStyle: 'italic', color: '#1e293b', fontSize: '0.92rem', margin: 0, lineHeight: 1.6 }}>
                          {min.verse}
                        </p>
                      </div>

                      <p style={{ color: '#475569', fontSize: '0.92rem', lineHeight: 1.6 }}>
                        <strong>Apostolic Purpose:</strong> {min.mission}
                      </p>
                    </div>

                    {/* Right Column: Roles & Action Button */}
                    <div
                      className="dept-showcase-programs"
                      style={{
                        background: '#f8fafc',
                        borderRadius: '8px',
                        border: '1px solid #e2e8f0'
                      }}
                    >
                      <h4 style={{
                        fontSize: '0.92rem',
                        fontWeight: 800,
                        color: '#000055',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px',
                        margin: '0 0 16px'
                      }}>
                        Core Responsibilities
                      </h4>

                      <ul style={{ padding: 0, margin: '0 0 24px', listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {min.activities.map((act, idx) => (
                          <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.9rem', color: '#334155' }}>
                            <CheckCircle2 size={16} color="#000055" style={{ flexShrink: 0, marginTop: '3px' }} />
                            <span>{act}</span>
                          </li>
                        ))}
                      </ul>

                      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                        <Link
                          to={`/contact?dept=${min.contactParam}`}
                          className="btn btn-primary"
                          style={{
                            background: '#000055',
                            border: '1.5px solid #000055',
                            color: '#ffffff',
                            fontWeight: 700,
                            padding: '11px 22px',
                            borderRadius: '4px',
                            fontSize: '0.9rem',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '8px'
                          }}
                        >
                          {min.btnText} <ArrowRight size={16} />
                        </Link>
                        <Link
                          to="/contact?dept=prayer"
                          className="btn btn-secondary"
                          style={{
                            borderColor: '#000055',
                            color: '#000055',
                            fontWeight: 700,
                            padding: '11px 20px',
                            borderRadius: '4px',
                            fontSize: '0.9rem'
                          }}
                        >
                          Contact Church
                        </Link>
                      </div>
                    </div>

                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </div>

      {/* Bottom CTA Card */}
      <section className="container" style={{ marginTop: '50px' }}>
        <div style={{
          background: 'linear-gradient(135deg, #000033 0%, #000055 100%)',
          borderRadius: '4px',
          padding: '40px 36px',
          color: '#ffffff',
          textAlign: 'center',
          boxShadow: '0 8px 24px rgba(0, 0, 85, 0.15)',
          border: '1px solid rgba(255, 255, 255, 0.15)'
        }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 900, margin: '0 0 12px', color: '#ffffff', fontFamily: 'Poppins, sans-serif', textTransform: 'uppercase', letterSpacing: '0.02em' }}>
            Looking for Church Departments?
          </h2>
          <p style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '1.05rem', maxWidth: '680px', margin: '0 auto 24px', lineHeight: 1.6 }}>
            Explore our foundational fellowship departments: <strong>Women Department</strong>, <strong>Men Department</strong>, 
            <strong>Youth Department</strong>, and <strong>Sunday School Department</strong>.
          </p>
          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link
              to="/departments"
              className="btn btn-primary"
              style={{
                background: '#ffffff',
                color: '#000055',
                border: 'none',
                fontWeight: 800,
                padding: '12px 28px',
                borderRadius: '4px',
                fontSize: '0.95rem'
              }}
            >
              Explore Church Departments &rarr;
            </Link>
            <Link
              to="/programs"
              className="btn btn-secondary"
              style={{
                borderColor: '#ffffff',
                color: '#ffffff',
                fontWeight: 700,
                padding: '12px 24px',
                borderRadius: '4px',
                fontSize: '0.95rem'
              }}
            >
              Order of Services
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
};

export default Ministries;
