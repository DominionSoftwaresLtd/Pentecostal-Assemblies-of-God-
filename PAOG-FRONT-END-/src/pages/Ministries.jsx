import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Users,
  Heart,
  Music,
import {
    Music,
    Award,
    Users,
    CheckCircle2,
    ArrowRight,
    Clock,
    Sparkles,
    Clock,
    Calendar,
    ShieldCheck,
    CheckCircle2,
    ChevronRight,
    BookOpen,
    Award
  Volume2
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
    icon: Music,
    bgGradient: 'linear-gradient(145deg, #000033 0%, #000066 50%, #1e1b4b 100%)',
    accentColor: '#fbbf24',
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
    icon: Award,
    bgGradient: 'linear-gradient(145deg, #000045 0%, #000066 50%, #075985 100%)',
    accentColor: '#38bdf8',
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
    icon: Users,
    bgGradient: 'linear-gradient(145deg, #00003b 0%, #000066 50%, #701a75 100%)',
    accentColor: '#f472b6',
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
    icon: CheckCircle2,
    bgGradient: 'linear-gradient(145deg, #000033 0%, #000066 50%, #064e3b 100%)',
    accentColor: '#34d399',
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
  const [activeSection, setActiveSection] = useState('women');
  const [activeTab, setActiveTab] = useState('worship');

  useEffect(() => {
    if (!hash) return;
    const timer = setTimeout(() => {
      scrollToHash(hash);
      setActiveSection(hash.replace('#', ''));
      setActiveTab(hash.replace('#', ''));
    }, 120);
    return () => clearTimeout(timer);
  }, [hash]);

  const navItems = [
    { id: 'women', label: 'Women Dept', icon: 'fas fa-female' },
    { id: 'men', label: 'Men Dept', icon: 'fas fa-male' },
    { id: 'youth', label: 'Youth Dept', icon: 'fas fa-bolt' },
    { id: 'sundayschool', label: 'Sunday School', icon: 'fas fa-child' },
    { id: 'worship', label: 'Praise & Worship', icon: 'fas fa-music' },
    { id: 'instrumentalists', label: 'Instrumentalists', icon: 'fas fa-guitar' },
    { id: 'choir', label: 'Sanctuary Choir', icon: 'fas fa-users' },
    { id: 'ushering', label: 'Ushering & Protocol', icon: 'fas fa-hands-helping' },
  ];

  return (
    <main className="ministries-page">

      {/* Page Banner */}
      <section className="page-banner" style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #292524 100%)' }}>
        <div className="banner-overlay"></div>
        <main className="ministries-page" style={{ backgroundColor: '#f4f6fb', minHeight: '100vh', paddingBottom: '70px' }}>

          {/* Page Banner with Deep Navy Identity */}
          <section className="page-banner" style={{ background: 'linear-gradient(135deg, #000033 0%, #000066 60%, #001f7a 100%)', padding: '60px 0 50px' }}>
            <div className="banner-overlay" style={{ opacity: 0.15 }}></div>
            <div className="container">
              <div className="banner-content">
                <span className="banner-tag">Pillars of the Church</span>
                <h1>Departments &amp; Sanctuary Ministries</h1>
                <p>
                  Pentecostal Assemblies of God - Ngungo Assembly (Mbeere District Headquarters) equips believers
                  for Christian maturity and fruitful ministry through dedicated departments and worship arms.
                  <div className="banner-content" style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto' }}>
                    <span style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      background: 'rgba(251, 191, 36, 0.18)',
                      color: '#fbbf24',
                      padding: '6px 18px',
                      borderRadius: '30px',
                      fontSize: '0.82rem',
                      fontWeight: 800,
                      textTransform: 'uppercase',
                      letterSpacing: '1.5px',
                      marginBottom: '16px',
                      border: '1px solid rgba(251, 191, 36, 0.35)'
                    }}>
                      <Sparkles size={16} /> Sanctuary Service Arms
                    </span>
                    <h1 style={{ color: '#ffffff', fontSize: 'clamp(2rem, 5vw, 3.2rem)', fontWeight: 800, margin: '0 0 16px', lineHeight: 1.2 }}>
                      Sanctuary Ministries
                    </h1>
                    <p style={{ color: '#cbd5e1', fontSize: '1.08rem', lineHeight: 1.7, margin: '0 auto 24px' }}>
                      At <strong>Pentecostal Assemblies of God - Ngungo Assembly</strong>, our sanctuary ministries
                      elevate the corporate worship experience through musical excellence, choral harmony, and hospitable protocol.
                    </p>
                  </div>
              </div>
          </section>

          {/* Internal Sticky-Subnav */}
          <div className="dept-subnav">
            {/* Quick Jump Bar */}
            <div style={{
              background: '#ffffff',
              borderBottom: '2px solid #e2e8f0',
              boxShadow: '0 4px 12px rgba(0, 0, 102, 0.05)',
              position: 'sticky',
              top: '116px',
              zIndex: 90
            }}>
              <div className="container">
                <div className="dept-subnav-items">
                  {navItems.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={`dept-subnav-link ${activeSection === item.id ? 'active' : ''}`}
                      onClick={(e) => {
                        e.preventDefault();
                        setActiveSection(item.id);
                        scrollToHash(`#${item.id}`);
                      }}
                    >
                      <i className={item.icon}></i> {item.label}
                    </a>
                  ))}
                  <div style={{
                    display: 'flex',
                    overflowX: 'auto',
                    gap: '10px',
                    padding: '12px 0',
                    scrollbarWidth: 'none'
                  }}>
                    {MINISTRIES.map(min => {
                      const IconComponent = min.icon;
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
                            gap: '8px',
                            padding: '8px 18px',
                            borderRadius: '25px',
                            fontSize: '0.88rem',
                            fontWeight: 700,
                            textDecoration: 'none',
                            whiteSpace: 'nowrap',
                            transition: 'all 0.25s ease',
                            background: isActive ? '#000066' : 'rgba(0, 0, 102, 0.05)',
                            color: isActive ? '#ffffff' : '#000066',
                            border: isActive ? '1.5px solid #000066' : '1.5px solid transparent',
                            boxShadow: isActive ? '0 4px 14px rgba(0, 0, 102, 0.25)' : 'none'
                          }}
                        >
                          <IconComponent size={16} color={isActive ? '#fbbf24' : '#000066'} />
                          {min.name}
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* ── 01 — Women Department ────────────────────────────── */}
              <section id="women" className="dept-section section">
                <div className="container">
                  <div className="dept-unified-grid">
                    <div className="dept-media-sleek" style={{
                      background: 'linear-gradient(145deg, #1e1b4b 0%, #312e81 60%, #4338ca 100%)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '40px 24px',
                      textAlign: 'center',
                      color: '#ffffff',
                      borderRadius: '16px',
                      boxShadow: '0 12px 30px rgba(49,46,129,0.18)',
                      border: '1.5px solid rgba(129,140,248,0.3)',
                      position: 'relative',
                      minHeight: '280px'
                    }}>
                      <div style={{
                        width: '76px',
                        height: '76px',
                        borderRadius: '50%',
                        background: 'rgba(255,255,255,0.12)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '16px',
                        color: '#f43f5e'
                      }}>
                        <Heart size={38} />
                      </div>
                      <h3 style={{ color: '#ffffff', fontSize: '1.3rem', fontWeight: 800, margin: '0 0 6px' }}>Women Department</h3>
                      <p style={{ color: '#c7d2fe', fontSize: '0.85rem', margin: '0 0 16px', maxWidth: '240px' }}>
                        PAG Ngungo Assembly • Mother's Fellowship &amp; Prayer
                      </p>
                      <div style={{ background: 'rgba(255,255,255,0.15)', padding: '6px 14px', borderRadius: '20px', fontSize: '0.78rem', fontWeight: 700, color: '#f8fafc' }}>
                        <i className="fas fa-calendar-check" style={{ marginRight: '6px' }}></i> Weekly Prayer &amp; Fellowship
                      </div>
                    </div>
                    {/* Ministries Grid — Distinct, Professional Cards */}
                    <div className="container" style={{ marginTop: '40px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}>
                        {MINISTRIES.map((min) => {
                          const IconComponent = min.icon;
                          return (
                            <section
                              id={min.id}
                              key={min.id}
                              style={{
                                background: '#ffffff',
                                borderRadius: '20px',
                                boxShadow: '0 12px 35px rgba(0, 0, 102, 0.08)',
                                border: '1.5px solid rgba(0, 0, 102, 0.12)',
                                overflow: 'hidden',
                                transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                              }}
                            >
                              {/* Header Strip with Deep Royal Navy */}
                              <div style={{
                                background: min.bgGradient,
                                padding: '28px 32px',
                                color: '#ffffff',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                flexWrap: 'wrap',
                                gap: '16px',
                                borderBottom: '3px solid #fbbf24'
                              }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
                                  <div style={{
                                    width: '64px',
                                    height: '64px',
                                    borderRadius: '50%',
                                    background: 'rgba(255, 255, 255, 0.12)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    border: '2px solid rgba(251, 191, 36, 0.5)',
                                    boxShadow: '0 4px 14px rgba(0,0,0,0.25)',
                                    flexShrink: 0
                                  }}>
                                    <IconComponent size={32} color="#fbbf24" />
                                  </div>
                                  <div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                      <span style={{
                                        background: 'rgba(251, 191, 36, 0.25)',
                                        color: '#fbbf24',
                                        fontWeight: 800,
                                        fontSize: '0.75rem',
                                        textTransform: 'uppercase',
                                        padding: '3px 10px',
                                        borderRadius: '12px',
                                        letterSpacing: '1px'
                                      }}>
                                        Ministry {min.num}
                                      </span>
                                      <span style={{ color: '#cbd5e1', fontSize: '0.85rem' }}>PAG Ngungo Sanctuary</span>
                                    </div>
                                    <h2 style={{ margin: '4px 0 2px', fontSize: '1.75rem', fontWeight: 800, color: '#ffffff' }}>
                                      {min.name}
                                    </h2>
                                    <p style={{ margin: 0, fontSize: '0.92rem', color: '#e2e8f0', fontWeight: 500 }}>
                                      {min.tagline}
                                    </p>
                                  </div>
                                </div>

                                <div className="dept-content-sleek">
                                  <div style={{ color: '#e67e22', fontWeight: 800, textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '0.05em', marginBottom: '6px' }}>
                                    Department 01
                                  </div>
                                  <h2 className="section-title">Women Department</h2>
                                  <p className="lead">
                                    PAG Women's Ministries unites mothers, sisters, and young women in prayer, spiritual mentorship,
                                    family enrichment, and compassionate community care.
                                  </p>
                                  <div style={{
                                    background: 'rgba(255, 255, 255, 0.1)',
                                    padding: '8px 16px',
                                    borderRadius: '12px',
                                    border: '1px solid rgba(255, 255, 255, 0.2)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '8px',
                                    fontSize: '0.86rem',
                                    fontWeight: 700,
                                    color: '#ffffff'
                                  }}>
                                    <Clock size={16} color="#fbbf24" />
                                    {min.schedule}
                                  </div>
                                </div>

                                <blockquote className="sleek-quote">
                                  "Charm is deceptive, and beauty is fleeting; but a woman who fears the Lord is to be praised."
                                  <div style={{ fontSize: '0.85rem', color: '#E87D1E', fontWeight: 700, marginTop: '6px' }}>— Proverbs 31:30 (NIV)</div>
                                </blockquote>
                                {/* Card Body */}
                                <div style={{ padding: '32px' }}>
                                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', alignItems: 'start' }}>

                                    {/* Left Column: Description & Scripture */}
                                    <div>
                                      <h3 style={{ fontSize: '1.15rem', color: '#000066', fontWeight: 800, marginBottom: '10px' }}>
                                        Ministry Calling &amp; Vision
                                      </h3>
                                      <p style={{ color: '#334155', fontSize: '0.98rem', lineHeight: 1.7, marginBottom: '16px' }}>
                                        {min.lead}
                                      </p>

                                      <div style={{
                                        background: '#f8fafc',
                                        borderLeft: '4px solid #000066',
                                        padding: '16px 20px',
                                        borderRadius: '0 12px 12px 0',
                                        marginBottom: '20px'
                                      }}>
                                        <p style={{ fontStyle: 'italic', color: '#1e293b', fontSize: '0.92rem', margin: 0, lineHeight: 1.6 }}>
                                          {min.verse}
                                        </p>
                                      </div>

                                      <div className="sleek-prayer-box">
                                        <h5><i className="fas fa-heart"></i> Spiritual Mentorship &amp; Fellowship</h5>
                                        <p>Equipping women through prayer intercession, marriage and parenting guidance, hospital visitation, and community compassion.</p>
                                      </div>
                                      <p style={{ color: '#475569', fontSize: '0.92rem', lineHeight: 1.6 }}>
                                        <strong>Apostolic Purpose:</strong> {min.mission}
                                      </p>
                                    </div>

                                    <div className="dept-actions" style={{ marginTop: '20px' }}>
                                      <Link to="/contact?dept=women" className="btn btn-primary">Join Women Department</Link>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </section>
                    {/* Right Column: Roles & Action Button */ }
                          <div style={{
                            background: 'rgba(0, 0, 102, 0.03)',
                            borderRadius: '16px',
                            padding: '24px 26px',
                            border: '1.5px solid rgba(0, 0, 102, 0.08)'
                          }}>
                            <h4 style={{
                              fontSize: '0.92rem',
                              fontWeight: 800,
                              color: '#000066',
                              textTransform: 'uppercase',
                              letterSpacing: '0.5px',
                              margin: '0 0 16px',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '8px'
                            }}>
                              <Calendar size={18} color="#000066" /> Core Responsibilities
                            </h4>

                            {/* ── 02 — Men Department ──────────────────────────────── */}
                            <section id="men" className="dept-section dept-section--alt section">
                              <div className="container">
                                <div className="dept-unified-grid">
                                  <div className="dept-media-sleek" style={{
                                    background: 'linear-gradient(145deg, #0f172a 0%, #1e293b 60%, #334155 100%)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    padding: '40px 24px',
                                    textAlign: 'center',
                                    color: '#ffffff',
                                    borderRadius: '16px',
                                    boxShadow: '0 12px 30px rgba(15,23,42,0.18)',
                                    border: '1.5px solid rgba(148,163,184,0.3)',
                                    position: 'relative',
                                    minHeight: '280px'
                                  }}>
                                    <div style={{
                                      width: '76px',
                                      height: '76px',
                                      borderRadius: '50%',
                                      background: 'rgba(255,255,255,0.12)',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      marginBottom: '16px',
                                      color: '#38bdf8'
                                    }}>
                                      <ShieldCheck size={38} />
                                    </div>
                                    <h3 style={{ color: '#ffffff', fontSize: '1.3rem', fontWeight: 800, margin: '0 0 6px' }}>Men Department</h3>
                                    <p style={{ color: '#94a3b8', fontSize: '0.85rem', margin: '0 0 16px', maxWidth: '240px' }}>
                                      PAG Ngungo Assembly • Men's Brotherhood &amp; Leadership
                                    </p>
                                    <div style={{ background: 'rgba(255,255,255,0.15)', padding: '6px 14px', borderRadius: '20px', fontSize: '0.78rem', fontWeight: 700, color: '#f8fafc' }}>
                                      <i className="fas fa-handshake" style={{ marginRight: '6px' }}></i> Brotherhood Breakfast &amp; Projects
                                    </div>
                                  </div>
                                  <ul style={{ padding: 0, margin: '0 0 24px', listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                    {min.activities.map((act, idx) => (
                                      <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.9rem', color: '#334155' }}>
                                        <CheckCircle2 size={16} color="#000066" style={{ flexShrink: 0, marginTop: '3px' }} />
                                        <span>{act}</span>
                                      </li>
                                    ))}
                                  </ul>

                                  <div className="dept-content-sleek">
                                    <div style={{ color: '#e67e22', fontWeight: 800, textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '0.05em', marginBottom: '6px' }}>
                                      Department 02
                                    </div>
                                    <h2 className="section-title">Men Department</h2>
                                    <p className="lead">
                                      PAG Men's Fellowship is dedicated to building godly men who lead their homes, church,
                                      and society with spiritual conviction, biblical authority, and sacrificial love.
                                    </p>
                                    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                                      <Link
                                        to={`/contact?dept=${min.contactParam}`}
                                        className="btn btn-primary"
                                        style={{
                                          background: 'linear-gradient(135deg, #000066 0%, #001f7a 100%)',
                                          border: 'none',
                                          color: '#ffffff',
                                          fontWeight: 700,
                                          padding: '12px 24px',
                                          borderRadius: '8px',
                                          fontSize: '0.92rem',
                                          display: 'inline-flex',
                                          alignItems: 'center',
                                          gap: '8px',
                                          boxShadow: '0 4px 14px rgba(0, 0, 102, 0.25)'
                                        }}
                                      >
                                        {min.btnText} <ArrowRight size={16} />
                                      </Link>
                                      <Link
                                        to="/contact?dept=prayer"
                                        className="btn btn-secondary"
                                        style={{
                                          borderColor: '#000066',
                                          color: '#000066',
                                          fontWeight: 700,
                                          padding: '12px 20px',
                                          borderRadius: '8px',
                                          fontSize: '0.92rem'
                                        }}
                                      >
                                        Contact Church
                                      </Link>
                                    </div>
                                  </div>

                                  <blockquote className="sleek-quote">
                                    "Be on your guard; stand firm in the faith; be courageous; be strong. Do everything in love."
                                    <div style={{ fontSize: '0.85rem', color: '#E87D1E', fontWeight: 700, marginTop: '6px' }}>— 1 Corinthians 16:13-14 (NIV)</div>
                                  </blockquote>

                                  <div className="sleek-prayer-box">
                                    <h5><i className="fas fa-shield-alt"></i> Brotherhood &amp; Church Leadership</h5>
                                    <p>Men actively champion sanctuary physical development, community projects, and mentoring youth into responsible Christian adulthood.</p>
                                  </div>

                                  <div className="dept-actions" style={{ marginTop: '20px' }}>
                                    <Link to="/contact?dept=men" className="btn btn-primary">Join Men Fellowship</Link>
                                  </div>
                                </div>
                              </div>
                          </div>
                </div>
                    </section>
                    );
          })}
                  </div>
              </section>
            </div>

            {/* ── 03 — Youth Department ────────────────────────────── */}
            <section id="youth" className="dept-section section">
              <div className="container">
                <div className="dept-unified-grid">
                  <div className="dept-media-sleek" style={{
                    background: 'linear-gradient(145deg, #451a03 0%, #78350f 60%, #9a3412 100%)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '40px 24px',
                    textAlign: 'center',
                    color: '#ffffff',
                    borderRadius: '16px',
                    boxShadow: '0 12px 30px rgba(120,53,15,0.18)',
                    border: '1.5px solid rgba(251,146,60,0.3)',
                    position: 'relative',
                    minHeight: '280px'
                  }}>
                    <div style={{
                      width: '76px',
                      height: '76px',
                      borderRadius: '50%',
                      background: 'rgba(255,255,255,0.12)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '16px',
                      color: '#fbbf24'
                    }}>
                      <Sparkles size={38} />
                    </div>
                    <h3 style={{ color: '#ffffff', fontSize: '1.3rem', fontWeight: 800, margin: '0 0 6px' }}>Youth Department</h3>
                    <p style={{ color: '#fed7aa', fontSize: '0.85rem', margin: '0 0 16px', maxWidth: '240px' }}>
                      Every Saturday • 4:00 PM – 6:00 PM
                    </p>
                    <div style={{ background: 'rgba(255,255,255,0.15)', padding: '6px 14px', borderRadius: '20px', fontSize: '0.78rem', fontWeight: 700, color: '#f8fafc' }}>
                      <i className="fas fa-bolt" style={{ marginRight: '6px' }}></i> Worship, Talent &amp; Mentorship
                    </div>
                  </div>

                  <div className="dept-content-sleek">
                    <div style={{ color: '#e67e22', fontWeight: 800, textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '0.05em', marginBottom: '6px' }}>
                      Department 03 • Saturdays 4:00 PM – 6:00 PM
                    </div>
                    <h2 className="section-title">Youth Department</h2>
                    <p className="lead">
                      An energetic, Spirit-led community of young believers meeting every Saturday from 4:00 PM to 6:00 PM
                      for explosive praise, talent discovery, life skills seminars, and biblical mentorship.
                    </p>

                    <blockquote className="sleek-quote">
                      "Don't let anyone look down on you because you are young, but set an example for the believers in speech, in conduct, in love, in faith and in purity."
                      <div style={{ fontSize: '0.85rem', color: '#E87D1E', fontWeight: 700, marginTop: '6px' }}>— 1 Timothy 4:12 (NIV)</div>
                    </blockquote>

                    <div className="sleek-prayer-box">
                      <h5><i className="fas fa-bolt"></i> Saturday Youth Fellowship (4:00 PM – 6:00 PM)</h5>
                      <p>Youth worship, instrumental practice, open forum discussions, career development, and district youth sports &amp; music rallies.</p>
                    </div>

                    <div className="dept-actions" style={{ marginTop: '20px' }}>
                      <Link to="/contact?dept=youth" className="btn btn-primary">Connect With Youth</Link>
                    </div>
                  </div>
                  {/* Bottom CTA Card */}
                  <section className="container" style={{ marginTop: '50px' }}>
                    <div style={{
                      background: 'linear-gradient(135deg, #000033 0%, #000066 50%, #001f7a 100%)',
                      borderRadius: '20px',
                      padding: '40px 36px',
                      color: '#ffffff',
                      textAlign: 'center',
                      boxShadow: '0 12px 36px rgba(0, 0, 102, 0.25)',
                      border: '2px solid rgba(251, 191, 36, 0.35)'
                    }}>
                      <h2 style={{ fontSize: '2rem', fontWeight: 800, margin: '0 0 12px', color: '#ffffff' }}>
                        Looking for Church Departments?
                      </h2>
                      <p style={{ color: '#cbd5e1', fontSize: '1.05rem', maxWidth: '680px', margin: '0 auto 24px', lineHeight: 1.6 }}>
                        Explore our foundational fellowship departments: <strong>Women Department</strong>, <strong>Men Department</strong>,
                        <strong>Youth Department</strong>, and <strong>Sunday School Department</strong>.
                      </p>
                      <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Link
                          to="/departments"
                          className="btn btn-primary"
                          style={{
                            background: '#fbbf24',
                            color: '#000045',
                            border: 'none',
                            fontWeight: 800,
                            padding: '12px 28px',
                            fontSize: '0.96rem'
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
                            fontSize: '0.96rem'
                          }}
                        >
                          Order of Services
                        </Link>
                      </div>
                    </div>
                  </section>

                  {/* ── 04 — Sunday School Department ────────────────────── */}
                  <section id="sundayschool" className="dept-section dept-section--alt section">
                    <div className="container">
                      <div className="dept-unified-grid">
                        <div className="dept-media-sleek" style={{
                          background: 'linear-gradient(145deg, #064e3b 0%, #047857 60%, #059669 100%)',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          padding: '40px 24px',
                          textAlign: 'center',
                          color: '#ffffff',
                          borderRadius: '16px',
                          boxShadow: '0 12px 30px rgba(4,120,87,0.18)',
                          border: '1.5px solid rgba(52,211,153,0.3)',
                          position: 'relative',
                          minHeight: '280px'
                        }}>
                          <div style={{
                            width: '76px',
                            height: '76px',
                            borderRadius: '50%',
                            background: 'rgba(255,255,255,0.12)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginBottom: '16px',
                            color: '#6ee7b7'
                          }}>
                            <BookOpen size={38} />
                          </div>
                          <h3 style={{ color: '#ffffff', fontSize: '1.3rem', fontWeight: 800, margin: '0 0 6px' }}>Sunday School</h3>
                          <p style={{ color: '#a7f3d0', fontSize: '0.85rem', margin: '0 0 16px', maxWidth: '240px' }}>
                            Every Sunday • 8:00 AM – 10:00 AM
                          </p>
                          <div style={{ background: 'rgba(255,255,255,0.15)', padding: '6px 14px', borderRadius: '20px', fontSize: '0.78rem', fontWeight: 700, color: '#f8fafc' }}>
                            <i className="fas fa-child" style={{ marginRight: '6px' }}></i> Children Discipleship &amp; Bible Fun
                          </div>
                        </div>

                        <div className="dept-content-sleek">
                          <div style={{ color: '#e67e22', fontWeight: 800, textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '0.05em', marginBottom: '6px' }}>
                            Department 04 • Sundays 8:00 AM – 10:00 AM
                          </div>
                          <h2 className="section-title">Sunday School Department</h2>
                          <p className="lead">
                            Our Sunday School ministers to children from toddlers to pre-teens every Sunday from 8:00 AM to 10:00 AM,
                            imparting God's Word through creative teaching, scripture memorization, Bible songs, and loving discipleship.
                          </p>

                          <blockquote className="sleek-quote">
                            "Start children off on the way they should go, and even when they are old they will not turn from it."
                            <div style={{ fontSize: '0.85rem', color: '#E87D1E', fontWeight: 700, marginTop: '6px' }}>— Proverbs 22:6 (NIV)</div>
                          </blockquote>

                          <div className="sleek-prayer-box">
                            <h5><i className="fas fa-child"></i> Graded Classes &amp; Loving Teachers</h5>
                            <p>Safe, joyful environments where children learn who Jesus is, build strong moral character, and develop a lifelong love for Scripture.</p>
                          </div>

                          <div className="dept-actions" style={{ marginTop: '20px' }}>
                            <Link to="/contact?dept=sundayschool" className="btn btn-primary">Enroll Child / Volunteer</Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* ── 05 — Praise and Worship Ministry ─────────────────── */}
                  <section id="worship" className="dept-section section">
                    <div className="container">
                      <div className="dept-unified-grid">
                        <div className="dept-media-sleek" style={{
                          background: 'linear-gradient(145deg, #581c87 0%, #7e22ce 60%, #9333ea 100%)',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          padding: '40px 24px',
                          textAlign: 'center',
                          color: '#ffffff',
                          borderRadius: '16px',
                          boxShadow: '0 12px 30px rgba(126,34,206,0.18)',
                          border: '1.5px solid rgba(216,180,254,0.3)',
                          position: 'relative',
                          minHeight: '280px'
                        }}>
                          <div style={{
                            width: '76px',
                            height: '76px',
                            borderRadius: '50%',
                            background: 'rgba(255,255,255,0.12)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginBottom: '16px',
                            color: '#e9d5ff'
                          }}>
                            <Music size={38} />
                          </div>
                          <h3 style={{ color: '#ffffff', fontSize: '1.3rem', fontWeight: 800, margin: '0 0 6px' }}>Praise &amp; Worship</h3>
                          <p style={{ color: '#f3e8ff', fontSize: '0.85rem', margin: '0 0 16px', maxWidth: '240px' }}>
                            Sanctuary Worship &amp; Holy Spirit Presence
                          </p>
                          <div style={{ background: 'rgba(255,255,255,0.15)', padding: '6px 14px', borderRadius: '20px', fontSize: '0.78rem', fontWeight: 700, color: '#f8fafc' }}>
                            <i className="fas fa-microphone" style={{ marginRight: '6px' }}></i> Anointed Praise &amp; Leading
                          </div>
                        </div>

                        <div className="dept-content-sleek">
                          <div style={{ color: '#e67e22', fontWeight: 800, textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '0.05em', marginBottom: '6px' }}>
                            Sanctuary Ministry 01
                          </div>
                          <h2 className="section-title">Praise and Worship</h2>
                          <p className="lead">
                            The Praise and Worship team ushers the church family into the manifest presence of God.
                            With anointed vocalists and passionate worshippers, we create an atmosphere where miracles,
                            healing, and divine encounters happen.
                          </p>

                          <blockquote className="sleek-quote">
                            "Yet a time is coming and has now come when the true worshipers will worship the Father in the Spirit and in truth, for they are the kind of worshipers the Father seeks."
                            <div style={{ fontSize: '0.85rem', color: '#E87D1E', fontWeight: 700, marginTop: '6px' }}>— John 4:23 (NIV)</div>
                          </blockquote>

                          <div className="dept-actions" style={{ marginTop: '20px' }}>
                            <Link to="/contact?dept=worship" className="btn btn-primary">Audition / Join Team</Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* ── 06 — Instrumentalist Ministry ────────────────────── */}
                  <section id="instrumentalists" className="dept-section dept-section--alt section">
                    <div className="container">
                      <div className="dept-unified-grid">
                        <div className="dept-media-sleek" style={{
                          background: 'linear-gradient(145deg, #0f172a 0%, #1e293b 60%, #0284c7 100%)',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          padding: '40px 24px',
                          textAlign: 'center',
                          color: '#ffffff',
                          borderRadius: '16px',
                          boxShadow: '0 12px 30px rgba(2,132,199,0.18)',
                          border: '1.5px solid rgba(56,189,248,0.3)',
                          position: 'relative',
                          minHeight: '280px'
                        }}>
                          <div style={{
                            width: '76px',
                            height: '76px',
                            borderRadius: '50%',
                            background: 'rgba(255,255,255,0.12)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginBottom: '16px',
                            color: '#38bdf8'
                          }}>
                            <Award size={38} />
                          </div>
                          <h3 style={{ color: '#ffffff', fontSize: '1.3rem', fontWeight: 800, margin: '0 0 6px' }}>Instrumentalists</h3>
                          <p style={{ color: '#bae6fd', fontSize: '0.85rem', margin: '0 0 16px', maxWidth: '240px' }}>
                            Band &amp; Audio Production Ministry
                          </p>
                          <div style={{ background: 'rgba(255,255,255,0.15)', padding: '6px 14px', borderRadius: '20px', fontSize: '0.78rem', fontWeight: 700, color: '#f8fafc' }}>
                            <i className="fas fa-guitar" style={{ marginRight: '6px' }}></i> Keyboards, Drums, Guitars &amp; Sound
                          </div>
                        </div>

                        <div className="dept-content-sleek">
                          <div style={{ color: '#e67e22', fontWeight: 800, textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '0.05em', marginBottom: '6px' }}>
                            Sanctuary Ministry 02
                          </div>
                          <h2 className="section-title">Instrumentalist Ministry</h2>
                          <p className="lead">
                            Dedicated musicians serving the Lord on keyboards, acoustic and electric guitars, bass,
                            drums, and sound engineering systems, providing rich musical accompaniment for all services and district rallies.
                          </p>

                          <blockquote className="sleek-quote">
                            "Praise him with the sounding of the trumpet, praise him with the harp and lyre, praise him with timbrel and dancing, praise him with the strings and pipe..."
                            <div style={{ fontSize: '0.85rem', color: '#E87D1E', fontWeight: 700, marginTop: '6px' }}>— Psalm 150:3-4 (NIV)</div>
                          </blockquote>

                          <div className="sleek-prayer-box">
                            <h5><i className="fas fa-music"></i> Instruments &amp; Technical Production</h5>
                            <p>We provide training for aspiring musicians and youth eager to develop skill and excellence in gospel music ministry.</p>
                          </div>

                          <div className="dept-actions" style={{ marginTop: '20px' }}>
                            <Link to="/contact?dept=instrumentalists" className="btn btn-primary">Join Instrumentalist Band</Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* ── 07 — Choir Ministry ──────────────────────────────── */}
                  <section id="choir" className="dept-section section">
                    <div className="container">
                      <div className="dept-unified-grid">
                        <div className="dept-media-sleek" style={{
                          background: 'linear-gradient(145deg, #831843 0%, #9d174d 60%, #be185d 100%)',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          padding: '40px 24px',
                          textAlign: 'center',
                          color: '#ffffff',
                          borderRadius: '16px',
                          boxShadow: '0 12px 30px rgba(157,23,77,0.18)',
                          border: '1.5px solid rgba(244,114,182,0.3)',
                          position: 'relative',
                          minHeight: '280px'
                        }}>
                          <div style={{
                            width: '76px',
                            height: '76px',
                            borderRadius: '50%',
                            background: 'rgba(255,255,255,0.12)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginBottom: '16px',
                            color: '#fbcfe8'
                          }}>
                            <Users size={38} />
                          </div>
                          <h3 style={{ color: '#ffffff', fontSize: '1.3rem', fontWeight: 800, margin: '0 0 6px' }}>Sanctuary Choir</h3>
                          <p style={{ color: '#fce7f3', fontSize: '0.85rem', margin: '0 0 16px', maxWidth: '240px' }}>
                            Choral Anthems &amp; Special Presentations
                          </p>
                          <div style={{ background: 'rgba(255,255,255,0.15)', padding: '6px 14px', borderRadius: '20px', fontSize: '0.78rem', fontWeight: 700, color: '#f8fafc' }}>
                            <i className="fas fa-users" style={{ marginRight: '6px' }}></i> Choral Harmony &amp; Anthems
                          </div>
                        </div>

                        <div className="dept-content-sleek">
                          <div style={{ color: '#e67e22', fontWeight: 800, textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '0.05em', marginBottom: '6px' }}>
                            Sanctuary Ministry 03
                          </div>
                          <h2 className="section-title">Choir Ministry</h2>
                          <p className="lead">
                            The Sanctuary Choir ministers through uplifting choral anthems, traditional hymns, revival choruses,
                            and special festive arrangements that stir faith and glorify Jesus Christ.
                          </p>

                          <blockquote className="sleek-quote">
                            "Let the message of Christ dwell among you richly as you teach and admonish one another with all wisdom through psalms, hymns, and songs from the Spirit, singing to God with gratitude in your hearts."
                            <div style={{ fontSize: '0.85rem', color: '#E87D1E', fontWeight: 700, marginTop: '6px' }}>— Colossians 3:16 (NIV)</div>
                          </blockquote>

                          <div className="dept-actions" style={{ marginTop: '20px' }}>
                            <Link to="/contact?dept=choir" className="btn btn-primary">Join The Choir</Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* ── 08 — Ushering Ministry ───────────────────────────── */}
                  <section id="ushering" className="dept-section dept-section--alt section">
                    <div className="container">
                      <div className="dept-unified-grid">
                        <div className="dept-media-sleek" style={{
                          background: 'linear-gradient(145deg, #14532d 0%, #166534 60%, #15803d 100%)',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          padding: '40px 24px',
                          textAlign: 'center',
                          color: '#ffffff',
                          borderRadius: '16px',
                          boxShadow: '0 12px 30px rgba(22,101,52,0.18)',
                          border: '1.5px solid rgba(74,222,128,0.3)',
                          position: 'relative',
                          minHeight: '280px'
                        }}>
                          <div style={{
                            width: '76px',
                            height: '76px',
                            borderRadius: '50%',
                            background: 'rgba(255,255,255,0.12)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginBottom: '16px',
                            color: '#86efac'
                          }}>
                            <CheckCircle2 size={38} />
                          </div>
                          <h3 style={{ color: '#ffffff', fontSize: '1.3rem', fontWeight: 800, margin: '0 0 6px' }}>Ushering &amp; Protocol</h3>
                          <p style={{ color: '#bbf7d0', fontSize: '0.85rem', margin: '0 0 16px', maxWidth: '240px' }}>
                            Sanctuary Hospitality &amp; Order
                          </p>
                          <div style={{ background: 'rgba(255,255,255,0.15)', padding: '6px 14px', borderRadius: '20px', fontSize: '0.78rem', fontWeight: 700, color: '#f8fafc' }}>
                            <i className="fas fa-door-open" style={{ marginRight: '6px' }}></i> Guest Reception &amp; Reverence
                          </div>
                        </div>

                        <div className="dept-content-sleek">
                          <div style={{ color: '#e67e22', fontWeight: 800, textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '0.05em', marginBottom: '6px' }}>
                            Sanctuary Ministry 04
                          </div>
                          <h2 className="section-title">Ushering Ministry</h2>
                          <p className="lead">
                            The first welcoming smile at the house of God. Our Ushering &amp; Protocol Ministry ensures
                            order, warmth, hospitality, and comfort for every member and first-time guest attending sanctuary services.
                          </p>

                          <blockquote className="sleek-quote">
                            "Better is one day in your courts than a thousand elsewhere; I would rather be a doorkeeper in the house of my God than dwell in the tents of the wicked."
                            <div style={{ fontSize: '0.85rem', color: '#E87D1E', fontWeight: 700, marginTop: '6px' }}>— Psalm 84:10 (NIV)</div>
                          </blockquote>

                          <div className="sleek-prayer-box">
                            <h5><i className="fas fa-door-open"></i> Service with Dignity &amp; Care</h5>
                            <p>Ushers manage sanctuary seating, receive guest contacts, coordinate tithe and offering collection, and maintain sanctuary reverence.</p>
                          </div>

                          <div className="dept-actions" style={{ marginTop: '20px' }}>
                            <Link to="/contact?dept=ushering" className="btn btn-primary">Volunteer as an Usher</Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>

                  {/* CTA */}
                  <section className="cta-section">
                    <div className="container">
                      <div className="cta-content">
                        <h2>Serve With Us In God's House</h2>
                        <p>Every member has a unique, God-given spiritual gift. Find your place of service in our departments and ministries.</p>
                        <div className="cta-buttons">
                          <Link to="/contact" className="btn btn-primary">Volunteer Today</Link>
                          <Link to="/assemblies" className="btn btn-secondary">District Assemblies</Link>
                        </div>
                      </div>
                    </div>
                  </section>

                </main>
                );
};

                export default Ministries;
