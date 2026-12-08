import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  RefreshCw
} from 'lucide-react';

const deptConfig = {
  women: {
    title: 'Connect with Women Department',
    subtitle: 'Join the mothers and sisters of PAG Ngungo Assembly for prayer, family fellowship, and outreach.',
    category: 'Women Department',
    messagePlaceholder: 'Share how you would love to connect with the Women Department...'
  },
  men: {
    title: 'Join Men Fellowship',
    subtitle: 'Connecting Christian men for spiritual strength, brotherhood, and church service.',
    category: 'Men Department',
    messagePlaceholder: 'Tell us how you would like to fellowship with Christian brothers...'
  },
  youth: {
    title: 'Connect with Youth Fellowship',
    subtitle: 'Every Saturday 4:00 PM – 6:00 PM. Worship, mentorship, and spiritual growth for young people.',
    category: 'Youth Department',
    messagePlaceholder: 'Share your questions or interests in Youth Fellowship...'
  },
  sundayschool: {
    title: 'Sunday School Department',
    subtitle: 'Sundays 8:00 AM – 10:00 AM. Inquire about child enrollment or teaching ministry.',
    category: 'Sunday School Department',
    messagePlaceholder: 'Share your child\'s age group or how you would like to serve...'
  },
  worship: {
    title: 'Join Praise & Worship Team',
    subtitle: 'Serve the Lord through leading the church family into Spirit-filled worship.',
    category: 'Praise and Worship',
    messagePlaceholder: 'Share your singing experience, vocal range, and availability...'
  },
  instrumentalists: {
    title: 'Join Instrumentalist Ministry',
    subtitle: 'Serve on keyboards, drums, guitars, bass, or sanctuary sound engineering.',
    category: 'Instrumentalist',
    messagePlaceholder: 'Specify the instruments you play and your availability for rehearsals...'
  },
  choir: {
    title: 'Join Sanctuary Choir',
    subtitle: 'Lift up the name of Jesus through choral harmonies and special ministrations.',
    category: 'Choir',
    messagePlaceholder: 'Tell us your vocal part and interest in the Sanctuary Choir...'
  },
  ushering: {
    title: 'Volunteer as an Usher',
    subtitle: 'Serve with hospitality, guest reception, and order in sanctuary services.',
    category: 'Ushering',
    messagePlaceholder: 'Tell us about your heart to serve in hospitality and protocol...'
  },
  prayer: {
    title: 'Submit a Prayer Request',
    subtitle: 'Our pastoral team and intercessors pray for every need. Share your request in confidence.',
    category: 'Prayer Request',
    messagePlaceholder: 'Share your prayer request or praise report so we can stand in faith with you...'
  }
};

const Contact = () => {
  const [searchParams] = useSearchParams();
  const deptParam = searchParams.get('dept') || searchParams.get('type');
  const currentDept = deptConfig[deptParam] || null;

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    skills: '',
    message: '',
    isUrgent: false,
    category: currentDept ? currentDept.category : 'General Inquiry'
  });

  const [status, setStatus] = useState(null); // 'sending' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      category: currentDept ? currentDept.category : 'General Inquiry',
      subject: '',
      skills: ''
    }));
  }, [deptParam, currentDept]);

  const handle = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setErrorMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          category: currentDept ? currentDept.category : 'General Inquiry'
        })
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setStatus('success');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setForm({
          name: '',
          email: '',
          phone: '',
          subject: '',
          skills: '',
          message: '',
          isUrgent: false,
          category: currentDept ? currentDept.category : 'General Inquiry'
        });
      } else {
        setStatus('error');
        setErrorMessage(data.message || 'Unable to deliver message right now.');
      }
    } catch {
      setStatus('error');
      setErrorMessage('Connection paused. Direct email is available at info@pagngungo.co.ke.');
    }
  };

  return (
    <main className="contact-page contact-page-v2">
      {/* Compact Page Banner */}
      <section className="page-banner" style={{ background: 'linear-gradient(135deg, #000044 0%, #000066 100%)', minHeight: '130px', padding: 0 }}>
        <div className="banner-overlay" style={{ background: 'rgba(0, 0, 40, 0.42)' }}></div>
        <div className="container">
          <div className="banner-content" style={{ textAlign: 'center', maxWidth: '860px', margin: '0 auto', padding: '22px 16px' }}>
            <h1 style={{ color: '#ffffff', fontFamily: 'Poppins, sans-serif', fontSize: 'clamp(1.65rem, 3.2vw, 2.3rem)', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.02em', margin: '0 0 6px', lineHeight: 1.15 }}>
              {currentDept ? currentDept.title : 'Contact Church Office'}
            </h1>
            <p style={{ color: 'rgba(255, 255, 255, 0.92)', fontSize: '0.95rem', lineHeight: 1.5, margin: '0 auto', maxWidth: '680px' }}>
              {currentDept ? currentDept.subtitle : 'Reach out for prayer requests, pastoral counsel, or general inquiries at PAG Ngungo Assembly.'}
            </p>
          </div>
        </div>
      </section>

      {/* Direct Two-Column Contact Section */}
      <section className="section contact-section" style={{ padding: '44px 0 64px', background: '#f8fafc' }}>
        <div className="container">
          <div className="contact-grid" style={{ alignItems: 'start' }}>
            {/* Left Column: Direct Office Details */}
            <div className="contact-info-col">
              <h2 className="section-title" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 800, color: '#0f172a', marginBottom: '8px' }}>
                Get in Touch
              </h2>
              <p style={{ color: '#475569', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '26px' }}>
                {currentDept
                  ? `Your message goes directly to the ${currentDept.category} team and church office.`
                  : 'We welcome your calls, visits, and messages anytime during the week.'}
              </p>

              <div className="contact-details" style={{ gap: '18px', marginBottom: '28px' }}>
                <div className="contact-detail-item" style={{ alignItems: 'center', gap: '14px' }}>
                  <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: '#eef2ff', color: '#000055', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Phone size={18} />
                  </div>
                  <div>
                    <h4 style={{ margin: '0 0 2px', fontSize: '0.72rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                      Phone &amp; WhatsApp
                    </h4>
                    <a href="tel:+254720140213" style={{ fontSize: '0.96rem', fontWeight: 700, color: '#0f172a', textDecoration: 'none' }}>
                      +254 720 140 213
                    </a>
                  </div>
                </div>

                <div className="contact-detail-item" style={{ alignItems: 'center', gap: '14px' }}>
                  <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: '#eef2ff', color: '#000055', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Mail size={18} />
                  </div>
                  <div>
                    <h4 style={{ margin: '0 0 2px', fontSize: '0.72rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                      Church Email
                    </h4>
                    <a href="mailto:info@pagngungo.co.ke" style={{ fontSize: '0.96rem', fontWeight: 700, color: '#0f172a', textDecoration: 'none' }}>
                      info@pagngungo.co.ke
                    </a>
                  </div>
                </div>

                <div className="contact-detail-item" style={{ alignItems: 'center', gap: '14px' }}>
                  <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: '#eef2ff', color: '#000055', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h4 style={{ margin: '0 0 2px', fontSize: '0.72rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                      Sanctuary Location
                    </h4>
                    <p style={{ margin: 0, fontSize: '0.92rem', fontWeight: 600, color: '#0f172a' }}>
                      PAG Ngungo Assembly &mdash; Mbeere District HQ, Embu County
                    </p>
                  </div>
                </div>

                <div className="contact-detail-item" style={{ alignItems: 'flex-start', gap: '14px' }}>
                  <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: '#fff7ed', color: '#E87D1E', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Clock size={18} />
                  </div>
                  <div>
                    <h4 style={{ margin: '0 0 4px', fontSize: '0.72rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                      Worship Schedule
                    </h4>
                    <p style={{ margin: 0, fontSize: '0.86rem', color: '#475569', lineHeight: 1.55 }}>
                      Sundays: 8:00 AM &ndash; 1:30 PM<br />
                      Friday Fellowship: 7:00 PM &ndash; 9:00 PM<br />
                      Youth Fellowship: Saturday 4:00 PM &ndash; 6:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Clean Message Form */}
            <div className="contact-form-col">
              <div
                className="contact-form-card"
                style={{
                  background: '#ffffff',
                  borderRadius: '14px',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 6px 24px rgba(15, 23, 42, 0.05)',
                  padding: '28px 30px'
                }}
              >
                <h3 style={{ margin: '0 0 18px', color: '#0f172a', fontSize: '1.25rem', fontWeight: 800 }}>
                  {currentDept ? currentDept.title : 'Send Us a Message'}
                </h3>

                {status === 'success' ? (
                  <div className="form-success" style={{ padding: '2rem 1rem', textAlign: 'center' }}>
                    <div
                      style={{
                        width: '56px',
                        height: '56px',
                        borderRadius: '50%',
                        background: '#f0fdf4',
                        color: '#16a34a',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 14px'
                      }}
                    >
                      <CheckCircle2 size={32} />
                    </div>
                    <h4 style={{ color: '#166534', margin: '0 0 8px', fontSize: '1.2rem', fontWeight: 700 }}>
                      {deptParam === 'prayer' ? 'Prayer Request Received' : 'Message Sent'}
                    </h4>
                    <p style={{ color: '#475569', fontSize: '0.92rem', margin: '0 0 18px', lineHeight: 1.55 }}>
                      Thank you for reaching out to PAG Ngungo Assembly. Our office will respond promptly.
                    </p>
                    <button
                      onClick={() => setStatus(null)}
                      className="btn btn-primary"
                      style={{ padding: '10px 22px', fontSize: '0.88rem', borderRadius: '999px' }}
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="contact-form" style={{ gap: '14px' }}>
                    <div className="form-row" style={{ gap: '14px' }}>
                      <div className="form-group">
                        <label>Full Name *</label>
                        <input
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handle}
                          placeholder="Your full name"
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label>Email Address *</label>
                        <input
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handle}
                          placeholder="you@example.com"
                          required
                        />
                      </div>
                    </div>

                    <div className="form-row" style={{ gap: '14px' }}>
                      <div className="form-group">
                        <label>Phone (Optional)</label>
                        <input
                          type="tel"
                          name="phone"
                          value={form.phone}
                          onChange={handle}
                          placeholder="+254 700 000 000"
                        />
                      </div>
                      <div className="form-group">
                        <label>Subject *</label>
                        <input
                          type="text"
                          name="subject"
                          value={form.subject}
                          onChange={handle}
                          placeholder={deptParam === 'prayer' ? 'Prayer request topic' : 'How can we help you?'}
                          required
                        />
                      </div>
                    </div>

                    {deptParam === 'prayer' && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <input
                          type="checkbox"
                          id="isUrgent"
                          name="isUrgent"
                          checked={form.isUrgent}
                          onChange={handle}
                          style={{ width: '17px', height: '17px', accentColor: '#E87D1E' }}
                        />
                        <label htmlFor="isUrgent" style={{ color: '#c2410c', fontWeight: 600, fontSize: '0.86rem', margin: 0, textTransform: 'none', letterSpacing: 0 }}>
                          Mark as Urgent Prayer Request
                        </label>
                      </div>
                    )}

                    <div className="form-group">
                      <label>{deptParam === 'prayer' ? 'Prayer Request *' : 'Message *'}</label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handle}
                        rows={5}
                        placeholder={currentDept ? currentDept.messagePlaceholder : 'Write your message here...'}
                        required
                      ></textarea>
                    </div>

                    {status === 'error' && (
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          padding: '10px 14px',
                          borderRadius: '8px',
                          backgroundColor: '#fff7ed',
                          border: '1px solid #fed7aa',
                          color: '#c2410c',
                          fontSize: '0.85rem',
                          fontWeight: 500
                        }}
                      >
                        <AlertCircle size={18} style={{ flexShrink: 0 }} />
                        <span style={{ flex: 1 }}>{errorMessage}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      className="btn btn-primary btn-full"
                      disabled={status === 'sending'}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        padding: '13px',
                        fontWeight: 700,
                        borderRadius: '10px',
                        background: '#000055',
                        borderColor: '#000055',
                        marginTop: '4px'
                      }}
                    >
                      {status === 'sending' ? (
                        <>
                          <RefreshCw size={16} className="fa-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <Send size={16} />
                          <span>{deptParam === 'prayer' ? 'Submit Prayer Request' : 'Send Message'}</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
